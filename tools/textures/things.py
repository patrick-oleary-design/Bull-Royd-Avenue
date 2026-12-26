"""
Wood and a screen, for things that came later or went earlier: the stained
pine table, the teak-effect television, the computer desk and what was on its
monitor. All drawn from scratch.

  python3 tools/textures/things.py
"""
import cairocffi as cairo
import cv2
import numpy as np
from make import save, wrap_noise
rng = np.random.default_rng(2000)
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)

def wood(name, base, dark, S=768, rings=16., depth=.55, streak=.05, planks=0, sharp=3., bend=1.):
    """Cathedral grain, running up the picture, that repeats both ways."""
    y, x = np.mgrid[0:S, 0:S].astype(np.float32) / S
    warp = wrap_noise(S, S, S / 2.2) * .055 * bend + wrap_noise(S, S, S / 6) * .012 * bend
    arch = .10 * bend * np.cos(2 * np.pi * (y + .13 * np.sin(2 * np.pi * x))) * np.cos(2 * np.pi * x)
    u = np.abs(((x + warp + arch) % 1) - .5) * 2
    ring = (u * rings + wrap_noise(S, S, S / 4) * .5) % 1
    late = np.clip(ring, 0, 1) ** sharp * (ring < .97)
    pores = cv2.resize(rng.normal(0, 1, (S // 28, S)).astype(np.float32), (S, S), interpolation=cv2.INTER_CUBIC)
    fine = (pores > 1.25).astype(np.float32) * (.4 + .6 * late)
    t = np.clip(late * depth + fine * depth * .55, 0, 1)[..., None]
    c = rgb(base) * (1 - t) + rgb(dark) * t
    c *= (1 + pores * streak * .4 + wrap_noise(S, S, S / 3) * .05)[..., None]
    c = np.clip(c, 0, 255); save(name, c[..., ::-1].astype(np.uint8), 84)
    print('   average', '#%02x%02x%02x' % tuple(int(v) for v in c.reshape(-1, 3).mean(0)))

wood('stained.webp', '#a86a3a', '#5d2f17', rings=22, depth=.5, bend=.55)
wood('teak.webp', '#a5683a', '#3a1d10', S=512, rings=34, depth=.6, sharp=4, streak=.09, bend=.35)
wood('beech.webp', '#c2875a', '#9a5f39', S=512, rings=20, depth=.3, sharp=2, streak=.04, bend=.45)

def desktop(W=640, H=480):
    """A computer that's just been left on: a plain green-blue desktop, a few icons, a card game."""
    s = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); c = cairo.Context(s); f = lambda h: tuple(v / 255 for v in rgb(h))
    def box(x, y, w, h, col): c.set_source_rgb(*f(col)); c.rectangle(x, y, w, h); c.fill()
    def raised(x, y, w, h, col='#c3c1ba', up=True):
        box(x, y, w, h, col); a, b = ('#ffffff', '#6f6d68') if up else ('#6f6d68', '#ffffff')
        box(x, y, w, 2, a); box(x, y, 2, h, a); box(x, y + h - 2, w, 2, b); box(x + w - 2, y, 2, h, b)
    def text(x, y, t, size=13, col='#ffffff', bold=False): c.select_font_face('DejaVu Sans', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL); c.set_font_size(size); c.set_source_rgb(*f(col)); c.move_to(x, y); c.show_text(t)
    box(0, 0, W, H, '#2f7f80')
    for i, (label, col) in enumerate([('Computer', '#d8d4c4'), ('Homework', '#e9cf6a'), ('Games', '#c75b4a'), ('Paint', '#6f8fd0'), ('Rubbish', '#cfd6d8')]):
        y = 16 + i * 78; raised(28, y, 34, 30, col); box(33, y + 6, 24, 13, '#3c5a86' if i == 0 else col); text(45 - len(label) * 3.7, y + 48, label, 12)
    raised(150, 60, 440, 330); box(154, 64, 432, 22, '#23367e'); text(162, 80, 'Cards', 13, bold=True)
    for i in range(3): raised(530 + i * 18, 67, 16, 16)
    box(154, 90, 432, 296, '#1f6b3b')
    def card(x, y, back=False, red=False, face='7'):
        box(x, y, 48, 66, '#f6f4ec'); c.set_source_rgb(.2, .2, .2); c.set_line_width(1); c.rectangle(x + .5, y + .5, 47, 65); c.stroke()
        if back: box(x + 4, y + 4, 40, 58, '#3b4fa0')
        else: text(x + 5, y + 16, face, 13, '#b3261e' if red else '#1c1c1c', True); c.set_source_rgb(*f('#b3261e' if red else '#1c1c1c')); c.arc(x + 24, y + 38, 8, 0, 6.3); c.fill()
    card(168, 100, True); card(224, 100, red=True, face='4')
    for i in range(4): c.set_source_rgb(.3, .6, .4); c.set_line_width(2); c.rectangle(352 + i * 56, 101, 46, 64); c.stroke()
    card(352, 100, red=True, face='A')
    for i, (n, face, red) in enumerate([(0, 'K', False), (1, '9', True), (2, '3', False), (3, 'J', True), (4, '6', False), (5, 'Q', True), (6, '8', False)]):
        for k in range(n): card(168 + i * 58, 186 + k * 9, True)
        card(168 + i * 58, 186 + n * 9, red=red, face=face)
    raised(0, H - 30, W, 30); raised(4, H - 26, 62, 22); text(14, H - 10, 'Menu', 13, '#1a1a1a', True); raised(76, H - 26, 130, 22, up=False); text(86, H - 10, 'Cards', 12, '#1a1a1a'); raised(W - 74, H - 26, 68, 22, up=False); text(W - 62, H - 10, '16:10', 12, '#1a1a1a')
    im = np.ndarray((H, W, 4), np.uint8, s.get_data())[..., :3].astype(np.float32)
    im *= (.965 + .035 * (np.arange(H) % 2))[:, None, None]
    save('desktop.webp', np.clip(im, 0, 255).astype(np.uint8), 88)
desktop()

def gravel(S=768, gap=9.5):
    """Small pale stones, all sorts, lit from the upper left. 75 cm of it."""
    n = int(S / gap); g = np.stack(np.meshgrid(np.arange(n), np.arange(n)), -1).reshape(-1, 2).astype(np.float32); p = (g + rng.uniform(.0, 1., g.shape)) * S / n
    pts = np.concatenate([p + [ox * S, oy * S] for ox in (-1, 0, 1) for oy in (-1, 0, 1)]); keep = ((pts > -40) & (pts < S + 40)).all(1); ids = np.tile(np.arange(len(p)), 9)[keep]; pts = pts[keep]
    import scipy.spatial as sp
    y, x = np.mgrid[0:S, 0:S]; q = np.stack([x.ravel(), y.ravel()], 1); (d, i) = sp.cKDTree(pts).query(q, 2)
    edge = ((d[:, 1] - d[:, 0]) / gap).reshape(S, S).astype(np.float32); who = ids[i[:, 0]].reshape(S, S)
    dome = np.sqrt(np.clip(edge * 1.5, 0, 1)); gx = cv2.Sobel(dome, cv2.CV_32F, 1, 0, borderType=cv2.BORDER_REFLECT); gy = cv2.Sobel(dome, cv2.CV_32F, 0, 1, borderType=cv2.BORDER_REFLECT)
    tones = np.stack([rgb(h) for h in ('#b9ad98', '#a59a88', '#cbbfa8', '#8f8778', '#c4a98a', '#d6cdbb', '#9c8c7c', '#7f7a72')]); c = tones[rng.integers(0, len(tones), len(p))] * rng.uniform(.85, 1.1, (len(p), 1))
    im = c[who] * (.36 + .64 * dome + .2 * np.clip(-(gx + gy), -1, 1))[..., None]
    save('gravel.webp', np.clip(im[..., ::-1], 0, 255).astype(np.uint8), 78); print('   average', '#%02x%02x%02x' % tuple(int(v) for v in im.reshape(-1, 3).mean(0)))
gravel()

def patio(S=1024, n=2):
    """Riven concrete slabs, 45 cm square, laid in a half bond; weathered, with mortar between. 90 cm of it."""
    w = S // n; im = np.zeros((S, S, 3), np.float32); y, x = np.mgrid[0:w, 0:w].astype(np.float32); tones = ['#a69e8f', '#9d9688', '#aea38f', '#98938a']
    for r in range(n):
        for k in range(n):
            u = wrap_noise(w, w, 90) * .5 + wrap_noise(w, w, 28) * .3 + wrap_noise(w, w, 9) * .2; gx = cv2.Sobel(u.astype(np.float32), cv2.CV_32F, 1, 0, ksize=5) / 40; gy = cv2.Sobel(u.astype(np.float32), cv2.CV_32F, 0, 1, ksize=5) / 40
            e = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, w - 1 - y)); slab = np.clip((e - 7) / 3, 0, 1)[..., None]; soft = np.clip((e - 7) / 16, 0, 1)
            c = rgb(tones[(r * 2 + k) % 4]) * (1 + u * .1 - np.clip(gx + gy, -.5, .5) * .16)[..., None] * (.86 + .14 * soft)[..., None]
            t = c * slab + rgb('#6f6a60') * (.9 + rng.normal(0, .05, (w, w, 1))) * (1 - slab); im[r * w:(r + 1) * w] += np.roll(np.pad(t, ((0, 0), (0, S - w), (0, 0))), k * w + (r % 2) * w // 2, 1)
    stain = wrap_noise(S, S, 300); im *= (1 + stain * .06 + rng.normal(0, .018, (S, S)))[..., None]
    save('patio.webp', np.clip(im[..., ::-1], 0, 255).astype(np.uint8), 80); print('   average', '#%02x%02x%02x' % tuple(int(v) for v in im.reshape(-1, 3).mean(0)))
patio()

def moor(W=800, H=584):
    """A painting for the hall: open moor under a big sky, late on. Ours, not after anybody's."""
    im = np.zeros((H, W, 3), np.float32); y, x = np.mgrid[0:H, 0:W].astype(np.float32); t = (y / H)[..., None]
    sky = rgb('#8fa9bd') * (1 - np.clip(t * 2.1, 0, 1)) + rgb('#ecdcb6') * np.clip(t * 2.1, 0, 1); im[:] = sky
    def dab(cx, cy, l, w, a, col, k=.8):
        c = tuple(float(v) for v in col[::1]); over = im.copy(); cv2.ellipse(over, (int(cx), int(cy)), (max(1, int(l)), max(1, int(w))), a, 0, 360, c, -1, cv2.LINE_AA); x0, x1, y0, y1 = [int(np.clip(v, 0, m)) for v, m in ((cx - l - 3, W), (cx + l + 3, W), (cy - l - 3, H), (cy + l + 3, H))]; im[y0:y1, x0:x1] = im[y0:y1, x0:x1] * (1 - k) + over[y0:y1, x0:x1] * k
    for _ in range(420): # cloud
        cy = rng.uniform(0, .42) * H; s = .5 + .5 * np.sin(cy / 31 + 2); dab(rng.uniform(0, W), cy, rng.uniform(18, 60), rng.uniform(3, 9), rng.uniform(-8, 6), rgb(['#f4ead2', '#cfd4d3', '#aebccb', '#e9cfa9'][rng.integers(4)]) * rng.uniform(.95, 1.03), .35 * s + .12)
    ridge = lambda base, amp, f, p: base * H + amp * (np.sin(np.arange(W) / W * f + p) + .45 * np.sin(np.arange(W) / W * f * 2.7 + p * 2))
    for base, amp, f, p, tones in [(.44, 11, 5, .4, ['#8d9bab', '#97a0aa', '#8492a4']), (.52, 15, 4, 2.2, ['#76808a', '#7d7f86', '#6d7a76']), (.62, 17, 3.4, 4.1, ['#7c6f79', '#8a7480', '#6c6f5b', '#90806f']), (.77, 15, 2.7, 1.1, ['#7d7f49', '#8f8a50', '#6b6d3e', '#8a5f6d', '#a08f58'])]:
        r = ridge(base, amp, f, p); hill = y > r[None, :]; im[hill] = rgb(tones[0])
        for _ in range(900):
            cx = rng.uniform(0, W - 1); cy = r[int(cx)] + rng.uniform(3, .3 * H); 
            if cy < H: dab(cx, cy, rng.uniform(7, 24), rng.uniform(1.5, 4.5), rng.uniform(-16, 12), rgb(tones[rng.integers(len(tones))]) * rng.uniform(.86, 1.14), .7)
    for pts in ([(90, 350), (210, 372), (330, 368), (460, 392), (640, 384), (800, 402)], [(330, 368), (300, 420), (250, 480), (170, 584)]): # dry-stone walls
        for a, b in zip(pts, pts[1:]):
            n = int(np.hypot(b[0] - a[0], b[1] - a[1]) / 5)
            for i in range(n): q = i / n; dab(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 4 + a[1] * .004, 3 + (a[1] - 340) * .012, 0, rgb(['#4f4b48', '#6d675f', '#5b5650'][rng.integers(3)]), .9)
    for sx, sy in [(520, 440), (548, 447), (610, 432), (420, 470), (700, 455)]: dab(sx, sy, 6, 3.6, 0, rgb('#ece6d6'), .95); dab(sx + 6, sy - 2, 2.2, 1.8, 0, rgb('#3a3532'), .95)
    weave = 1 + .025 * np.sin(x * 2.1) * np.sin(y * 2.1) + wrap_noise(H, W, 60)[:H, :W] * .03; im *= weave[..., None]
    save('moor.webp', np.clip(im[..., ::-1], 0, 255).astype(np.uint8), 84); print('   average', '#%02x%02x%02x' % tuple(int(v) for v in im.reshape(-1, 3).mean(0)))
moor()
