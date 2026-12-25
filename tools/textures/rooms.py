"""
Wallpapers, carpets, crazy paving and upholstery. The navy papers are redrawn from a family photo (which isn't in here).

  python3 tools/textures/rooms.py
"""
import cairocffi as cairo
import cv2
import numpy as np
from math import cos, pi, sin
from make import save, wrap_noise
rng = np.random.default_rng(1994)
rgb = lambda h: tuple(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
def mix(a, b, t): return tuple(x * (1 - t) + y * t for x, y in zip(a, b))

def lilies(S=1536, M=520., name='lilies.webp', trails=True):
    """Navy, with trails of cream lilies climbing between faint beaded stripes. 52 cm: one width of a roll, and one repeat."""
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); c = cairo.Context(s); c.scale(S / M, S / M); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.set_source_rgb(*rgb('#23283b')); c.paint()
    def wrapped(draw, x, y, r):
        for ox in (-M, 0, M):
            for oy in (-M, 0, M):
                if -r < x + ox < M + r and -r < y + oy < M + r: c.save(); c.translate(x + ox, y + oy); draw(); c.restore()
    def petal(l, w, a, base, tip, vein=None):
        c.save(); c.rotate(a); c.move_to(0, 0); c.curve_to(l * .2, -w, l * .62, -w * 1.05, l, 0); c.curve_to(l * .62, w * 1.05, l * .2, w, 0, 0)
        g = cairo.LinearGradient(0, 0, l, 0); g.add_color_stop_rgb(0, *base); g.add_color_stop_rgb(.45, *mix(base, tip, .75)); g.add_color_stop_rgb(1, *tip); c.set_source(g); c.fill_preserve()
        c.set_source_rgba(.16, .13, .12, .5); c.set_line_width(.35); c.stroke()
        if vein: c.set_source_rgba(*vein); c.set_line_width(.5); c.move_to(l * .08, 0); c.line_to(l * .82, 0); c.stroke()
        c.restore()
    # Shadowy leaves, only just lighter than the ground
    for _ in range(330):
        x, y, a, l = rng.random() * M, rng.random() * M, rng.random() * 6.3, rng.uniform(12, 26); col = mix(rgb('#23283b'), rgb('#4b5468'), rng.uniform(.12, .4))
        wrapped(lambda: petal(l, l * .22, a, col, col), x, y, 30)
    cols = 3; gap = M / cols
    if trails:
     # The stripes: brushed grey-blue, with a ladder of beads up the middle
     for i in range(cols):
        x = (i + .5) * gap
        for _ in range(70):
            u = rng.normal(0, 15); c.set_source_rgba(.47, .5, .58, rng.uniform(.03, .13) * np.exp(-(u / 18) ** 2)); c.set_line_width(rng.uniform(.4, 1.6)); y0 = rng.random() * M; h = rng.uniform(80, 400)
            for oy in (-M, 0): c.move_to(x + u, y0 + oy); c.line_to(x + u, y0 + oy + h); c.stroke()
        for f in (-1, 1): c.set_source_rgba(.62, .62, .62, .3); c.set_line_width(.5); c.move_to(x + f * 4.6, 0); c.line_to(x + f * 4.6, M); c.stroke()
        n = 80
        for k in range(n): c.set_source_rgba(.72, .70, .66, .42 + .16 * (k % 2)); c.rectangle(x - 3.4, (k + .2) * M / n, 6.8, M / n * .52); c.fill()
    CREAM, PEACH, ROSE = rgb('#efe2c4'), rgb('#d9b591'), rgb('#b98468'); SAGE, PALE = rgb('#7d8876'), rgb('#b9bd9f')
    def lily(z, turn, side):
        def d():
            c.rotate(turn); c.scale(z, z * (.8 if side else 1))
            for ring in (0, 1):
                for q in range(3): petal(30 - ring * 2, 7.6 if ring else 8.8, q * 2 * pi / 3 + ring * pi / 3, mix(PEACH, ROSE, .35), CREAM if ring else mix(CREAM, PEACH, .25), (.55, .33, .24, .4))
            for q in range(6):
                a = q * pi / 3 + .3; c.set_source_rgb(*mix(PALE, CREAM, .4)); c.set_line_width(.6); c.move_to(0, 0); c.line_to(cos(a) * 11, sin(a) * 11); c.stroke(); c.set_source_rgb(*rgb('#8a4f2c')); c.arc(cos(a) * 11.5, sin(a) * 11.5, 1.15, 0, 2 * pi); c.fill()
        return d
    def bud(z, a): return lambda: (c.rotate(a), petal(20 * z, 4.2 * z, 0, PALE, CREAM), petal(8 * z, 3.2 * z, 0, SAGE, PALE))
    def leafy(l, a, k): return lambda: petal(l, l * .19, a, mix(SAGE, rgb('#4d5a50'), k), mix(PALE, SAGE, k), (.3, .36, .3, .5))
    if trails:
        for i in range(cols):
            x0 = i * gap + 2; phase = [0, .41, .74][i] * M; wave = lambda y: x0 + 11 * sin(y / M * 4 * pi + i * 2)
            c.set_source_rgb(*mix(SAGE, rgb('#4d5a50'), .4)); c.set_line_width(1.3)
            for ox in (0, M):
                c.move_to(wave(0) + ox, 0); [c.line_to(wave(y) + ox, y) for y in range(4, int(M) + 1, 4)]; c.stroke()
            for k in range(13):
                y = (phase + k * M / 13) % M; x = wave(y); f = 1 if k % 2 else -1
                for q in range(2): wrapped(leafy(rng.uniform(20, 31), (pi / 2 - f * (1.0 + q * .75)) + rng.normal(0, .15), rng.random() * .7), x, y + rng.uniform(-8, 8), 40)
            for k in range(8):
                y = (phase + 9 + k * M / 8) % M; f = 1 if k % 2 else -1; x = wave(y) + f * rng.uniform(5, 12)
                wrapped(leafy(24, rng.random() * 6.3, .2), x, y, 40); wrapped(lily(rng.uniform(.82, 1.02), rng.random() * 6.3, k % 3 == 2), x, y, 40)
                if k % 2: wrapped(bud(1, -pi / 2 - f * .8), x - f * 20, y - 24, 40)
                else: # a spray of tiny flowers
                    for q in range(9): X, Y = x - f * rng.uniform(22, 40), y + rng.uniform(-16, 16); wrapped(lambda: (c.set_source_rgb(*mix(PALE, CREAM, rng.random())), c.arc(0, 0, rng.uniform(1.2, 2.2), 0, 2 * pi), c.fill()), X % M, Y % M, 6)
    else: # the same flowers in loose bunches, all over
        spots = []
        while len(spots) < 15:
            q = rng.random(2) * M; gap2 = min([np.hypot(*((q - o + M / 2) % M - M / 2)) for o in spots] or [M])
            if gap2 > 98 * .985 ** len(spots): spots.append(q)
            elif rng.random() < .0005: break
        for x, y in spots:
            for q in range(11): a = q * 2 * pi / 11 + rng.normal(0, .15); wrapped(leafy(rng.uniform(34, 54), a, rng.random() * .8), x + cos(a) * 14, y + sin(a) * 14, 70)
            for q in range(16): a, r = rng.random() * 2 * pi, rng.uniform(44, 66); X, Y = x + cos(a) * r, y + sin(a) * r; w = rng.uniform(1.2, 2.4); wrapped(lambda: (c.set_source_rgb(*mix(PALE, CREAM, .6)), c.arc(0, 0, w, 0, 2 * pi), c.fill()), X % M, Y % M, 6)
            for q in range(3): a = rng.random() * 2 * pi; wrapped(bud(1.15, a), x + cos(a) * 36, y + sin(a) * 36, 50)
            for q in range(int(rng.integers(3, 5))): a = q * 2 * pi / 3.6 + rng.normal(0, .3); r = 0 if q == 3 else 25; wrapped(lily(rng.uniform(.95, 1.25), rng.random() * 6.3, q == 1), x + cos(a) * r, y + sin(a) * r, 50)
    im = np.frombuffer(bytes(s.get_data()), np.uint8).reshape(S, S, 4)[..., :3].astype(np.float32)
    im *= (1 + wrap_noise(S, S, 2) * .05 + wrap_noise(S, S, 14) * .05)[..., None]
    save(name, np.clip(im, 0, 255).astype(np.uint8), 84)
lilies()
rng = np.random.default_rng(1991); lilies(name='bouquets.webp', trails=False)

def crazy(S=1280, M=1.25):
    """Crazy paving: flat slabs of sandstone, split and fitted by eye, with pale mortar in between. A repeat of 1.25 m."""
    k = S / M; pts = []; tries = 0
    while tries < 6000:
        q = rng.random(2) * M; tries += 1; size = rng.choice([.13, .2, .27], p=[.3, .45, .25])
        if all(np.hypot(*((q - o[0] + M / 2) % M - M / 2)) > (size + o[1]) / 2 for o in pts): pts.append((q, size))
    P = np.array([(p[0][0] + ox, p[0][1] + oy) for ox in (-M, 0, M) for oy in (-M, 0, M) for p in pts]); weigh = np.array([p[1] for p in pts] * 9); who = np.tile(np.arange(len(pts)), 9)
    near = [i for i in range(len(P)) if -.35 < P[i][0] < M + .35 and -.35 < P[i][1] < M + .35]; P, weigh, who = P[near], weigh[near], who[near]
    y, x = np.mgrid[0:S, 0:S].astype(np.float32) / k; x = x + wrap_noise(S, S, 60) * .012 + wrap_noise(S, S, 11) * .0035; y = y + wrap_noise(S, S, 60) * .012 + wrap_noise(S, S, 11) * .0035
    best = np.full((S, S), 9., np.float32); nxt = best.copy(); own = np.zeros((S, S), np.int32)
    D = [(x - p[0]) ** 2 + (y - p[1]) ** 2 - (w * .34) ** 2 for p, w in zip(P, weigh)]
    for i, d in enumerate(D): own = np.where(d < best, i, own); best = np.minimum(best, d)
    edge = np.full((S, S), 9., np.float32) # how far to the nearest joint: exact, since the edges are straight
    for i, d in enumerate(D): gap = np.hypot(P[i][0] - P[own][..., 0], P[i][1] - P[own][..., 1]); e = (d - best) / (2 * np.maximum(gap, 1e-6)); edge = np.where((own == i), edge, np.minimum(edge, e))
    tones = ['#a8855f', '#97805f', '#b09373', '#8d7156', '#a57a5c', '#7f7681', '#6f6f7c', '#8a6a68', '#74565c', '#9b8f80', '#a06a48', '#7f7466']; veins = ['#9c5534', '#7a4350', '#b5a58d', '#5d5a66', '#b0713c', '#6f5238']
    pick = rng.permutation(np.tile(np.arange(len(tones)), 9))[:len(pts)]; pick2 = rng.integers(0, len(veins), len(pts)); turn = rng.random(len(pts)) * pi; light = rng.uniform(.86, 1.12, len(pts))
    col = np.array([[int(t[i:i + 2], 16) for i in (5, 3, 1)] for t in tones], np.float32)[pick][who[own]]; vein = np.array([[int(t[i:i + 2], 16) for i in (5, 3, 1)] for t in veins], np.float32)[pick2][who[own]]
    a = turn[who[own]]; stain = wrap_noise(S, S, 46) + .6 * wrap_noise(S, S, 15); t = (np.clip(stain * 1.5 + .06, 0, 1) ** 1.3 * .5)[..., None]
    col = col * (1 - t) + vein * t; g = col.mean(2, keepdims=True); col = g + (col - g) * .74
    lines = np.sin((x * np.cos(a) + y * np.sin(a)) * 150 + wrap_noise(S, S, 40) * 14 + wrap_noise(S, S, 12) * 5); relief = lines * .16 + wrap_noise(S, S, 20) * 1.3 + wrap_noise(S, S, 5) * .7
    round_ = np.clip(edge / .012, 0, 1) ** .5; h = (relief + round_ * 2.4).astype(np.float32); h = cv2.GaussianBlur(h, (0, 0), 1.1); gy, gx = np.gradient(h)
    col = col * (light[who[own]] * np.clip(1 + (gy + .6 * gx) * 1.15, .62, 1.4) * (1 + wrap_noise(S, S, 2) * .1))[..., None]
    joint = .0052 + wrap_noise(S, S, 34) * .0035; m = np.clip((edge - joint) * k / 1.6, 0, 1)[..., None]; mortar = np.array([0x9c, 0xab, 0xb4], np.float32) * (1 + wrap_noise(S, S, 3) * .22)[..., None] * (.78 + .22 * np.clip(1 - edge / .004, 0, 1))[..., None]
    save('crazypaving.webp', np.clip((col * m + mortar * (1 - m)) * .9, 0, 255).astype(np.uint8), 84)
rng = np.random.default_rng(77); crazy()

def ditsy(S=768, M=260.):
    """White, with tiny pink flowers."""
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); c = cairo.Context(s); c.scale(S / M, S / M); c.set_source_rgb(*rgb('#f4f1ec')); c.paint(); n = 6
    for i in range(n):
        for j in range(n):
            x, y, a = (j + (.5 if i % 2 else 0) + .25) * M / n + rng.normal(0, 4.2), (i + .5) * M / n + rng.normal(0, 4.2), rng.random() * 6.3
            for ox, oy in [(p, q) for p in (-M, 0, M) for q in (-M, 0, M)]:
                c.save(); c.translate(x + ox, y + oy); c.rotate(a); c.scale(1.1, 1.1)
                for f in (-1, 1): c.save(); c.rotate(f * 1.2 + 1.57); c.scale(1, .42); c.arc(8.2, 0, 4, 0, 2 * pi); c.restore(); c.set_source_rgb(*rgb('#a9bc9a')); c.fill()
                for q in range(5): c.arc(cos(q * 1.2566) * 3.1, sin(q * 1.2566) * 3.1, 2.5, 0, 2 * pi); c.set_source_rgb(*rgb('#e8a3b4' if (i + j) % 3 else '#dd8da3')); c.fill()
                c.arc(0, 0, 1.5, 0, 2 * pi); c.set_source_rgb(*rgb('#f3dc9a')); c.fill(); c.restore()
    im = np.frombuffer(bytes(s.get_data()), np.uint8).reshape(S, S, 4)[..., :3].astype(np.float32) * (1 + wrap_noise(S, S, 2) * .02)[..., None]
    save('ditsy.webp', np.clip(im, 0, 255).astype(np.uint8), 84)
ditsy()

def pile(S=768):
    """Plain cream twist-pile carpet."""
    n = wrap_noise(S, S, 3.2) * .34 + wrap_noise(S, S, 7) * .2; n = np.clip(n, -.3, .2) + wrap_noise(S, S, 120) * .05
    save('pile.webp', np.clip(np.array([0xb4, 0xcb, 0xd9], np.float32) * (1 + n)[..., None], 0, 255).astype(np.uint8), 72)
pile()

# --- the later nineties: blue-green papers, a sprigged carpet, velvet and tapestry ------------
def cv(s, S, H=None): return np.frombuffer(bytes(s.get_data()), np.uint8).reshape(H or S, S, 4)[..., :3].astype(np.float32)
hexed = lambda h: np.array([int(h[i:i + 2], 16) for i in (5, 3, 1)], np.float32)

def sponged(S, streak=1.):
    """Colour dabbed on over colour. `streak` pulls it out downwards."""
    n = lambda c: cv2.resize(wrap_noise(S, S, c), (S, S)) if streak == 1 else cv2.resize(np.tile(wrap_noise(S, S, c), (1, 1))[:int(S / streak)], (S, S), interpolation=cv2.INTER_CUBIC)
    a, b, c = n(30), n(13), n(5); t = np.clip(.5 + a * .55 + b * .7 + c * .3, 0, 1)[..., None]; u = np.clip(b * 1.3 - .25 + c * .4, 0, 1)[..., None]
    return (hexed('#4f7480') * (1 - t) + hexed('#8fa9a6') * t) * (1 - u * .5) + hexed('#b9c3b4') * u * .5

def teal(S=1024, M=520.):
    """The plain one: sponged blue-green, with a tiny dark sprig now and then."""
    im = sponged(S); s = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); c = cairo.Context(s); c.scale(S / M, S / M)
    for i in range(6):
        for j in range(4):
            x, y = (j + (.5 if i % 2 else 0) + .25) * M / 4, (i + .5) * M / 6; c.set_source_rgba(.16, .24, .25, .55)
            for q in range(5):
                a = -pi / 2 + (q - 2) * .55; c.save(); c.translate(x % M, y); c.rotate(a); c.scale(1, .36); c.arc(5.2, 0, 3.6, 0, 2 * pi); c.restore(); c.fill()
            c.rectangle(x % M - .5, y, 1, 7); c.fill()
    p = np.frombuffer(bytes(s.get_data()), np.uint8).reshape(S, S, 4).astype(np.float32); a = p[..., 3:] / 255
    save('teal.webp', np.clip(im * (1 - a) + p[..., :3], 0, 255).astype(np.uint8), 78)
rng = np.random.default_rng(1998); teal()

def lace(S=1040, M=520.):
    """The patterned one: the same colours pulled into streaks, and stripes of pale strapwork, like ironwork or lace."""
    im = sponged(S, 3.4); s = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); c = cairo.Context(s); c.scale(S / M, S / M); c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND); n = 4; w = M / n; unit = 130.
    def both(x, f):
        for k in (1, -1): c.save(); c.translate(x, 0); c.scale(k, 1); f(); c.restore()
    for i in range(n):
        x = (i + .5) * w
        for r in range(-1, 5):
            y = r * unit; c.save(); c.translate(0, y)
            def half():
                line = lambda W, *p: (c.set_line_width(W), c.move_to(*p[0]), [c.line_to(*q) for q in p[1:]], c.stroke())
                curve = lambda W, *p: (c.set_line_width(W), c.move_to(*p[0]), c.curve_to(*p[1], *p[2], *p[3]), c.stroke())
                line(1.7, (31, 8), (31, 58), (23, 66), (31, 74), (31, 122)); line(1.2, (27, 14), (27, 54)); line(1.2, (27, 78), (27, 116))
                curve(2.0, (0, 0), (30, 22), (30, 44), (0, 65)); curve(2.0, (0, 65), (-24, 84), (-24, 108), (0, 130))
                curve(1.5, (0, 30), (12, 34), (16, 44), (9, 52)); curve(1.5, (0, 100), (12, 96), (16, 86), (9, 78)); curve(1.4, (31, 20), (20, 22), (15, 14), (20, 5)); curve(1.4, (31, 110), (20, 108), (15, 116), (20, 125))
                line(1.3, (0, 58), (10, 65), (0, 72)); line(1.2, (12, 65), (23, 66)); c.arc(20, 36, 3.2, 0, 2 * pi); c.set_line_width(1.2); c.stroke(); c.arc(20, 94, 3.2, 0, 2 * pi); c.stroke()
            c.set_source_rgba(.86, .89, .82, .82); both(x, half); c.restore()
        c.set_source_rgba(.86, .89, .82, .16); c.rectangle(x - 32, 0, 64, M); c.fill()
    p = np.frombuffer(bytes(s.get_data()), np.uint8).reshape(S, S, 4).astype(np.float32); worn = np.clip(.82 + wrap_noise(S, S, 9) * .7, .25, 1)[..., None]; a = p[..., 3:] / 255 * worn
    save('lace.webp', np.clip(im * (1 - a) + p[..., :3] * worn, 0, 255).astype(np.uint8), 80)
lace()

def sprigs(S=1280, M=800.):
    """Navy, almost black, with little tied sprays of flowers scattered over it."""
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); c = cairo.Context(s); c.scale(S / M, S / M); c.set_source_rgb(*rgb('#232a38')); c.paint(); c.set_line_cap(cairo.LINE_CAP_ROUND)
    def bloom(x, y, r, col):
        for q in range(5): c.arc(x + cos(q * 1.2566 + .3) * r, y + sin(q * 1.2566 + .3) * r, r * .72, 0, 2 * pi); c.set_source_rgb(*col); c.fill()
        c.arc(x, y, r * .5, 0, 2 * pi); c.set_source_rgb(*rgb('#7a6a4c')); c.fill()
    def spray(x, y, turn, z, full):
        for ox in (-M, 0, M):
            for oy in (-M, 0, M):
                if not (-80 < x + ox < M + 80 and -80 < y + oy < M + 80): continue
                c.save(); c.translate(x + ox, y + oy); c.rotate(turn); c.scale(z, z)
                if full:
                    c.set_source_rgb(*rgb('#8d8a72')); c.set_line_width(1.7)
                    for ex, ey in ((-24, -14), (-6, -24), (16, -20), (30, -6)): c.move_to(0, 16); c.curve_to(ex * .2, 4, ex * .6, ey * .4, ex, ey); c.stroke()
                    for ex in (-9, -3, 5, 11): c.move_to(0, 16); c.line_to(ex, 34); c.stroke()
                    for f in (1, -1): c.move_to(0, 16); c.curve_to(f * 9, 8, f * 15, 14, 0, 17); c.stroke()
                    bloom(-6, -24, 5.6, rgb('#d9c9a4')); bloom(-24, -14, 4.6, rgb('#c6b48d')); bloom(16, -20, 6.2, rgb('#dccfae')); bloom(30, -5, 4.2, rgb('#b9a47c')); bloom(6, -8, 4.6, rgb('#c9b88f'))
                else: bloom(0, 0, 3.1, rgb('#b3a27e')); bloom(8, 4, 2.3, rgb('#8f8468'))
                c.restore()
    for i in range(32):
        for j in range(16): c.arc((j + (.5 if i % 2 else 0)) * M / 16, i * M / 32, 1.1, 0, 2 * pi); c.set_source_rgb(*rgb('#454e60')); c.fill()
    n = 4
    for i in range(n):
        for j in range(n):
            x, y = (j + (.5 if i % 2 else 0) + .25) * M / n, (i + .5) * M / n; spray(x + rng.normal(0, 9), y + rng.normal(0, 9), rng.normal(0, .5) + (pi if (i + j) % 3 == 0 else 0), rng.uniform(.95, 1.15), True); spray(x + M / n / 2 + rng.normal(0, 14), y + rng.normal(0, 14), rng.random() * 6, 1, False); spray(x + rng.normal(0, 12), y + M / n / 2, rng.random() * 6, .8, False)
    im = cv(s, S) * (1 + wrap_noise(S, S, 2.2) * .5 + wrap_noise(S, S, 5) * .25)[..., None]; save('sprigs.webp', np.clip(im, 0, 255).astype(np.uint8), 78)
sprigs()

def velvet(S=512, name='velvet.webp', col='#8f938a', much=.07):
    n = wrap_noise(S, S, 90) * much + wrap_noise(S, S, 26) * much * .6 + wrap_noise(S, S, 1.8) * .07; save(name, np.clip(hexed(col) * (1 + n)[..., None], 0, 255).astype(np.uint8), 74)
velvet(); velvet(name='throw.webp', col='#1e2333', much=.3)

def tapestry(S=768, M=480.):
    """Upholstery: dark, crowded with faded roses and leaves, woven."""
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); c = cairo.Context(s); c.scale(S / M, S / M); c.set_source_rgb(*rgb('#403f38')); c.paint(); items = []
    for q in range(330): items.append(('leaf', rng.random() * M, rng.random() * M, rng.random() * 6.3, rng.uniform(16, 38)))
    for q in range(26): items.append(('rose', *(((q % 5) + .5 + rng.uniform(-.3, .3)) * M / 5, ((q // 5) + .5 + rng.uniform(-.3, .3)) * M / 5.2), rng.random() * 6.3, rng.uniform(17, 27)))
    for kind, x, y, a, z in items:
        for ox in (-M, 0, M):
            for oy in (-M, 0, M):
                if not (-40 < x + ox < M + 40 and -40 < y + oy < M + 40): continue
                c.save(); c.translate(x + ox, y + oy); c.rotate(a)
                if kind == 'leaf': c.move_to(0, 0); c.curve_to(z * .3, -z * .32, z * .75, -z * .25, z, 0); c.curve_to(z * .7, z * .2, z * .3, z * .3, 0, 0); k = (x * 7 + y * 3) % 1; c.set_source_rgb(*mix(rgb('#5a5d50'), rgb('#a39d84'), k * .9)); c.fill()
                else:
                    for q in range(5): # five open petals, folded at the edge, and a dark throat
                        c.save(); c.rotate(q * 1.2566); c.move_to(0, 0); c.curve_to(z * .35, -z * .75, z * 1.1, -z * .7, z * 1.05, 0); c.curve_to(z * 1.1, z * .5, z * .4, z * .55, 0, 0)
                        g = cairo.LinearGradient(0, 0, z, 0); g.add_color_stop_rgb(0, *rgb('#8a6350')); g.add_color_stop_rgb(.4, *rgb('#c4a184')); g.add_color_stop_rgb(1, *rgb('#e2ceae')); c.set_source(g); c.fill_preserve(); c.set_source_rgba(.25, .2, .16, .5); c.set_line_width(.8); c.stroke(); c.restore()
                    c.arc(0, 0, z * .16, 0, 2 * pi); c.set_source_rgb(*rgb('#d8bd84')); c.fill()
                c.restore()
    im = cv(s, S); y, x = np.mgrid[0:S, 0:S]; save('tapestry.webp', np.clip(im * (.93 + .1 * ((x // 2 + y // 2) % 2))[..., None] * (1 + wrap_noise(S, S, 3) * .16)[..., None], 0, 255).astype(np.uint8), 78)
tapestry()

def folds(name, col, S=512, n=9, deep=.55):
    """Gathered cloth: curtains, and the ruched front of the sofa."""
    x = np.arange(S) / S; w = np.zeros(S)
    for k, amp in ((n, 1), (n * 2 + 1, .4), (n - 3, .5)): w += amp * np.sin(2 * pi * k * x + rng.random() * 6)
    w = w / np.abs(w).max(); g = np.gradient(w) * S / n / 6; im = hexed(col) * (1 + w * deep * .45 + g * deep * .35)[None, :, None] * (1 + wrap_noise(S, S, 60) * .12 + wrap_noise(S, S, 2) * .05)[..., None]
    save(name, np.clip(im, 0, 255).astype(np.uint8), 76)
folds('curtain.webp', '#20232f', deep=1.1); folds('ruched.webp', '#969a90', n=22, deep=.8)
folds('fringe.webp', '#b9b09a', n=48, deep=.9)

def spines(name, S, H, thick, tall, lying=False):
    """A shelf of books or a stack of CDs, seen from the edge. No titles you could read."""
    cols = ['#7e2f28', '#23344f', '#d8d0bc', '#2e4a3c', '#c28f35', '#1d1d20', '#5a3527', '#ece7da', '#35588a', '#a34a2c', '#4c4c50', '#8f8a7c', '#d9b04c', '#6a2a45']; im = np.zeros((H, S, 3), np.float32) + 16; x = 0
    while x < S - 3:
        w = int(rng.uniform(*thick)); w = min(w, S - x); h = int(H * rng.uniform(*tall)); col = hexed(cols[int(rng.integers(len(cols)))]) * rng.uniform(.8, 1.1); u = np.linspace(-1, 1, w); shade = (1 - .45 * np.abs(u) ** 3)[None, :, None]
        im[H - h:, x:x + w] = col * shade
        light = hexed('#e9dfc4') if col.mean() < 120 else hexed('#33302c')
        if w > 9:
            a = int(H - h * rng.uniform(.82, .9)); b = int(H - h * rng.uniform(.4, .6)); q = max(2, int(w * .22))
            for y in range(a, b, 7): im[y:y + 4, x + w // 2 - q // 2 - 1:x + w // 2 + q // 2 + 1] = light * rng.uniform(.6, 1) * .8 + im[y:y + 4, x + w // 2 - q // 2 - 1:x + w // 2 + q // 2 + 1] * .2
            if rng.random() < .5: im[H - int(h * .14):H - int(h * .1), x + 1:x + w - 1] = light * .8
        x += w
    im *= (1 + wrap_noise(max(S, H), max(S, H), 3)[:H, :S] * .08)[..., None]
    save(name, np.clip(np.rot90(im) if lying else im, 0, 255).astype(np.uint8), 82)
spines('books.webp', 1024, 256, (13, 44), (.72, .98)); spines('cds.webp', 768, 192, (8, 11), (.985, 1.), lying=True); spines('videos.webp', 512, 192, (26, 32), (.9, .93))

def fruity(S=512, M=400.):
    """The oilcloth on the table: a white ground with fruit and vegetables."""
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); c = cairo.Context(s); c.scale(S / M, S / M); c.set_source_rgb(*rgb('#efeade')); c.paint(); cols = ['#c23a2c', '#e0a52c', '#4f7d3a', '#7a3f6a', '#d9772b']
    for i in range(5):
        for j in range(5):
            x, y, z = (j + (.5 if i % 2 else 0) + .3) * M / 5, (i + .5) * M / 5, rng.uniform(12, 17); k = int(rng.integers(5))
            for ox in (-M, 0): 
                c.save(); c.translate(x + ox, y); c.rotate(rng.random()); c.save(); c.scale(1, [1, .6, 1.2, 1, .8][k]); c.arc(0, 0, z, 0, 2 * pi); c.restore(); c.set_source_rgb(*rgb(cols[k])); c.fill(); c.arc(-z * .3, -z * .3, z * .3, 0, 2 * pi); c.set_source_rgba(1, 1, 1, .25); c.fill()
                c.set_source_rgb(*rgb('#3f6a34')); c.move_to(0, -z * .8); c.curve_to(6, -z - 10, 16, -z - 8, 18, -z + 2); c.curve_to(10, -z + 2, 4, -z + 2, 0, -z * .8); c.fill(); c.restore()
    save('oilcloth.webp', np.clip(cv(s, S), 0, 255).astype(np.uint8), 80)
fruity()
