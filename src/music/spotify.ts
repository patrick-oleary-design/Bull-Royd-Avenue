import { create } from 'zustand'

/**
 * Playing records through your own Spotify, with our own controls. Their Web
 * Playback SDK makes this page one of your Spotify devices; their Web API
 * tells it what to play. It needs Premium, and an app registered in your name
 * (free: the hi-fi shows how). Nothing goes through any server of ours: the
 * sign-in is between this browser and Spotify, and stays in this browser.
 *
 * Their rules, which the design has to keep: personal use only, never
 * commercial; show the cover, the title and a link back while it plays.
 */
export interface Track { title: string; artist: string; album: string; art?: string; link: string; long: number }
interface Music {
  /** How far along you are. `off`: not connected yet. */
  state: 'off' | 'connecting' | 'ready'
  problem: string | null
  clientId: string
  disc: string | null
  track: Track | null
  playing: boolean
  /** Where in the track it was, and when that was true. */
  at: number; since: number
  volume: number
}
const KEY = 'bra-spotify', SCOPES = 'streaming user-read-email user-read-private user-modify-playback-state user-read-playback-state'
const kept = (): Record<string, string | undefined> => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') } catch { return {} } }
const keep = (v: Record<string, string | undefined>) => { try { localStorage.setItem(KEY, JSON.stringify({ ...kept(), ...v })) } catch { /* private window: it lasts until you close it */ } }

export const useMusic = create<Music>(() => ({ state: 'off', problem: null, clientId: kept().clientId ?? (import.meta.env.VITE_SPOTIFY_ID as string | undefined) ?? '', disc: null, track: null, playing: false, at: 0, since: 0, volume: Number(kept().volume ?? 0.7) }))
const set = useMusic.setState

/** Where Spotify sends you back to. It has to be typed into your Spotify app exactly like this. */
export const RETURN = new URL('callback.html', location.href.split(/[?#]/)[0]).href
/** Spotify won't talk to a page inside another page, and won't send you back to the word "localhost". */
export const place: 'fine' | 'localhost' | 'no' = window.top !== window || !location.protocol.startsWith('http') ? 'no' : location.hostname === 'localhost' ? 'localhost' : window.isSecureContext ? 'fine' : 'no'

// --- signing in (the "PKCE" way, which needs no secret) ----------------------------
let token = { value: '', until: 0 }, verifier = '', state = ''
const random = (n: number) => [...crypto.getRandomValues(new Uint8Array(n))].map((v) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'[v % 62]).join('')
export function setClientId(id: string) { const clientId = id.trim(); keep({ clientId }); set({ clientId, problem: null }) }

export async function connect() {
  const { clientId } = useMusic.getState()
  set({ problem: null, state: 'connecting' })
  if (kept().refresh && await renew()) return start()
  // The window has to open during the click itself, so it opens first and is told where to go after
  const w = window.open('', 'spotify', 'width=480,height=760')
  if (!w) return set({ state: 'off', problem: 'Your browser stopped the Spotify window opening. Allow pop-ups for this page and try again.' })
  verifier = random(64); state = random(16)
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))), challenge = btoa(String.fromCharCode(...hash)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  w.location.href = `https://accounts.spotify.com/authorize?${new URLSearchParams({ response_type: 'code', client_id: clientId, scope: SCOPES, code_challenge_method: 'S256', code_challenge: challenge, redirect_uri: RETURN, state })}`
}
if (place === 'fine') new BroadcastChannel('spotify').onmessage = async ({ data }) => {
  if (!verifier || data.state !== state) return
  if (!data.code) return set({ state: 'off', problem: data.error === 'access_denied' ? 'You said no to Spotify. Try again whenever you like.' : 'Spotify didn’t let that through. Try again.' })
  if (await exchange({ grant_type: 'authorization_code', code: data.code, redirect_uri: RETURN, code_verifier: verifier })) void start(); else set({ state: 'off', problem: 'Spotify didn’t accept that sign-in. Check the Client ID, then try again.' })
  verifier = ''
}
async function exchange(body: Record<string, string>) {
  try {
    const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: useMusic.getState().clientId, ...body }) })
    if (!r.ok) return false
    const t = await r.json(); token = { value: t.access_token, until: Date.now() + (t.expires_in - 60) * 1000 }; if (t.refresh_token) keep({ refresh: t.refresh_token }); return true
  } catch { return false }
}
let renewing: Promise<boolean> | null = null
const renew = () => (renewing ??= exchange({ grant_type: 'refresh_token', refresh_token: kept().refresh ?? '' }).then((ok) => { renewing = null; if (!ok) keep({ refresh: undefined }); return ok }))
const pass = async () => { if (Date.now() > token.until) await renew(); return token.value }

// --- playing ----------------------------------------------------------------------
interface Shown { paused: boolean; position: number; duration: number; track_window: { current_track: { name: string; uri: string; id: string | null; artists: { name: string }[]; album: { name: string; images: { url: string }[] } } } }
interface Player { connect(): Promise<boolean>; disconnect(): void; addListener(e: string, f: (v: never) => void): void; togglePlay(): Promise<void>; nextTrack(): Promise<void>; previousTrack(): Promise<void>; pause(): Promise<void>; seek(ms: number): Promise<void>; setVolume(v: number): Promise<void>; activateElement?(): Promise<void> }
let player: Player | null = null, device = ''
const sdk = () => new Promise<void>((ok, no) => {
  const w = window as unknown as { Spotify?: unknown; onSpotifyWebPlaybackSDKReady?: () => void }; if (w.Spotify) return ok()
  w.onSpotifyWebPlaybackSDKReady = ok; const s = document.createElement('script'); s.src = 'https://sdk.scdn.co/spotify-player.js'; s.onerror = () => { s.remove(); no(new Error('blocked')) }; document.head.append(s)
})
async function start() {
  try { await sdk() } catch { return set({ state: 'off', problem: 'Spotify’s player wouldn’t load. An ad blocker may be stopping it.' }) }
  if (player) return set({ state: 'ready' })
  const P = (window as unknown as { Spotify: { Player: new (o: object) => Player } }).Spotify.Player
  const p = new P({ name: 'The hi-fi, Bull Royd Avenue', getOAuthToken: (give: (t: string) => void) => { void pass().then(give) }, volume: heard }), fail = (problem: string) => () => { player?.disconnect(); player = null; set({ state: 'off', playing: false, problem }) }
  p.addListener('ready', (({ device_id }: { device_id: string }) => { device = device_id; set({ state: 'ready', problem: null }) }) as never)
  p.addListener('not_ready', (() => set({ playing: false, problem: 'Spotify lost touch with the hi-fi. It should come back by itself.' })) as never)
  p.addListener('account_error', fail('This needs Spotify Premium, and that account doesn’t have it.') as never)
  p.addListener('authentication_error', fail('Spotify has signed you out. Connect again.') as never)
  p.addListener('initialization_error', fail('This browser can’t play Spotify. Chrome, Safari, Firefox and Edge can.') as never)
  p.addListener('playback_error', (() => set({ problem: 'That one wouldn’t play. Try another track.' })) as never)
  p.addListener('player_state_changed', ((s: Shown | null) => {
    if (!s) return set({ playing: false, track: null, disc: null }) // it's playing somewhere else now
    const c = s.track_window.current_track
    set({ playing: !s.paused, at: s.position, since: Date.now(), track: { title: c.name, artist: c.artists.map((a) => a.name).join(', '), album: c.album.name, art: c.album.images[0]?.url, link: c.id ? `https://open.spotify.com/track/${c.id}` : 'https://open.spotify.com', long: s.duration } })
  }) as never)
  player = p
  if (!(await p.connect())) fail('Spotify wouldn’t connect. Try again in a minute.')()
}
/** Put a record on. `uri` is an album or a playlist. */
export async function play(disc: string, uri: string) {
  void player?.activateElement?.(); set({ problem: null, disc })
  const go = async () => fetch(`https://api.spotify.com/v1/me/player/play?device_id=${device}`, { method: 'PUT', headers: { authorization: `Bearer ${await pass()}`, 'content-type': 'application/json' }, body: JSON.stringify({ context_uri: uri, offset: { position: 0 } }) })
  try {
    let r = await go(); if (r.status === 404) { await new Promise((ok) => setTimeout(ok, 1200)); r = await go() } // it takes Spotify a moment to notice a new device
    if (!r.ok) set({ disc: null, problem: r.status === 403 ? 'Spotify says no. Your account may not be on your app’s user list, or it isn’t Premium.' : r.status === 429 ? 'Spotify wants a rest. Try again in a minute.' : 'Spotify couldn’t find that one.' })
  } catch { set({ disc: null, problem: 'Couldn’t reach Spotify. Are you online?' }) }
}
export const toggle = () => { void player?.activateElement?.(); void player?.togglePlay() }
export const next = () => void player?.nextTrack()
export const back = () => void player?.previousTrack()
export const stop = () => { void player?.pause(); void player?.seek(0) }
export function disconnect() { player?.disconnect(); player = null; token = { value: '', until: 0 }; keep({ refresh: undefined }); set({ state: 'off', playing: false, track: null, disc: null, problem: null }) }

/** The knob, and how far you are from the speakers. */
let heard = 0.7, last = -1
export const turnKnob = (volume: number) => { keep({ volume: String(volume) }); set({ volume }) }
export function hearFrom(share: number) { heard = Math.max(0.0001, useMusic.getState().volume * share); if (Math.abs(heard - last) > 0.012 && player) { last = heard; void player.setVolume(heard) } }
