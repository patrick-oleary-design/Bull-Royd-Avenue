"""
What the outside of the house is made of. Colours are read off the old street
pictures, which are far too coarse to use themselves; the surfaces are laid
here a pebble, a tile and a blade at a time.

  python3 tools/textures/outside.py
"""
import os
import cv2
import numpy as np
from make import save, wrap_noise
rng = np.random.default_rng(1936)
bgr = lambda h: np.array([int(h[i:i + 2], 16) for i in (5, 3, 1)], np.float32)

def pebbles(S, gap, colours, weights, bed, dome, bury=0., squash=1.):
    """Stones thrown at a wall: one to a cell of a wobbly grid, each its own colour, lit from above."""
    n = round(S / gap); g = S / n; P = 48
    jx, jy = rng.random((n, n)) * .9, rng.random((n, n)) * .9
    pts = np.ones((S + 2 * P, S + 2 * P), np.uint8); who = {}
    pick = rng.choice(len(colours), (n, n), p=np.array(weights) / sum(weights)); vary = rng.normal(1, .1, (n, n)); hide = rng.random((n, n)) < bury
    cells = np.zeros((S + 2 * P, S + 2 * P), np.int32)
    for i in range(-P // int(g) - 1, n + P // int(g) + 2):
        for j in range(-P // int(g) - 1, n + P // int(g) + 2):
            a, b = i % n, j % n; x, y = int((j + jx[a, b]) * g) + P, int((i + jy[a, b]) * g) + P
            if 0 <= x < S + 2 * P and 0 <= y < S + 2 * P: pts[y, x] = 0; cells[y, x] = a * n + b
    d, lab = cv2.distanceTransformWithLabels(pts, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    ys, xs = np.where(pts == 0); table = np.zeros(lab.max() + 1, np.int32); table[lab[ys, xs]] = cells[ys, xs]
    own = table[lab]; r = g * .56
    up = np.clip(1 - (d / r) ** 2, 0, 1); inside = np.clip((r - d) / 1.2, 0, 1) * (~hide.ravel()[own])
    pal = np.array([bgr(c) for c in colours]); col = pal[pick.ravel()[own]] * vary.ravel()[own][..., None]
    h = np.sqrt(up) * inside; gy, gx = np.gradient(cv2.GaussianBlur(h.astype(np.float32), (0, 0), .8))
    lit = np.clip(1 + (gy * 1.0 + gx * .5) * dome, .45, 1.6)
    out = col * inside[..., None] + bgr(bed) * (1 - inside[..., None])
    return (out * lit[..., None])[P:-P, P:-P]

def finish(name, im, cell=260, much=.035, q=80):
    S, W = im.shape[:2]; save(name, np.clip(im * (1 + wrap_noise(S, W, cell) * much * 2 + wrap_noise(S, W, cell / 4) * much)[..., None], 0, 255).astype(np.uint8), q)

# Pebble-dash: buff, grey, pink-brown and the odd near-white, in a grey-buff render
finish('pebbledash.webp', pebbles(1024, 7.6, ['#b3a899', '#a09689', '#8d8278', '#c9c0b2', '#7a6f68', '#a8938a', '#5f5754', '#d8d1c5'], [24, 24, 18, 11, 9, 9, 3, 4], '#857b70', 1.5, .1))
# The drive: concrete with the small stones showing through
finish('drive.webp', pebbles(1024, 8.5, ['#8f8a82', '#7b766f', '#a39d94', '#68645f', '#918377', '#bab4aa'], [26, 24, 18, 14, 10, 8], '#827e76', .8, .38), 300, .06)
finish('tarmac.webp', pebbles(1024, 6.5, ['#5f5f61', '#545456', '#6b6a6b', '#4a4a4c', '#7a7876'], [30, 28, 20, 16, 6], '#4d4d4f', .8, .25), 340, .05)

def roof():
    W, H, across, down = 1200, 1020, 6, 6; tw, th = W // across, H // down
    im = np.zeros((H, W, 3), np.float32); yy, xx = np.mgrid[0:H, 0:W]
    grit = wrap_noise(H, W, 2.5) * .22 + wrap_noise(H, W, 9) * .16
    for r in range(down):
        for c in range(across):
            x0 = c * tw + (tw // 2 if r % 2 else 0) + int(rng.integers(-3, 4)); hue = bgr(['#7c6b69', '#786868', '#80706c', '#746566', '#7a6c6c', '#827370'][int(rng.integers(0, 6))]) * rng.uniform(.94, 1.06)
            xs = np.arange(x0, x0 + tw) % W; ix = np.ix_(np.arange(r * th, (r + 1) * th), xs)
            v = np.linspace(0, 1, th)[:, None]; u = np.arange(tw)[None, :]
            shade = np.ones((th, tw), np.float32) * (.93 + .1 * v)
            shade *= np.where(v < .1, .42 + v * 5.2, 1)                        # in the shadow of the course above
            shade *= np.where((u < 3) | (u > tw - 3), .5, 1); shade *= np.where(v > .965, 1.18, 1)
            im[ix] = hue * shade[..., None]
    lichen = np.clip(wrap_noise(H, W, 26) * 2 + wrap_noise(H, W, 130) * 2 - .72, 0, 1)[..., None]
    im = im * (1 + grit[..., None]); im = im * (1 - lichen * .5) + bgr('#9a968a') * lichen * .5
    finish('rooftiles.webp', im, 400, .04)
roof()

def scatter(S, n, base, tones, draw):
    """Lots of little marks, wrapped round the edges, dark ones first."""
    im = np.zeros((S, S, 3), np.uint8); im[:] = bgr(base)
    order = np.sort(rng.random(n))
    for t in order:
        c = bgr(tones[min(len(tones) - 1, int(t * len(tones)))]) * rng.uniform(.82, 1.18); x, y = rng.random(2) * S
        for ox in ((0, S) if x < 24 else (0, -S) if x > S - 24 else (0,)):
            for oy in ((0, S) if y < 24 else (0, -S) if y > S - 24 else (0,)): draw(im, x + ox, y + oy, tuple(float(min(255, v)) for v in c), t)
    return im.astype(np.float32)
state = {}
def blade(im, x, y, c, t):
    k = (round(x) * 7919 + round(y) * 104729) % 1024; a = -1.57 + (rng.random() - .5) * 2.4; l = 6 + rng.random() * 11
    cv2.line(im, (int(x * 16), int(y * 16)), (int((x + np.cos(a) * l) * 16), int((y + np.sin(a) * l) * 16)), c, 1, cv2.LINE_AA, 4)
finish('lawn.webp', scatter(1024, 95000, '#39441f', ['#3f4b22', '#4a5828', '#56652e', '#617234', '#6d7e3c', '#7c8a48'], blade), 330, .07, 72)
def leaf(im, x, y, c, t):
    a, l = rng.random() * 360, 5 + rng.random() * 6
    cv2.ellipse(im, (int(x * 16), int(y * 16)), (int(l * 16), int(l * 8)), a, 0, 360, c, -1, cv2.LINE_AA, 4)
    d = np.radians(a); cv2.line(im, (int((x - np.cos(d) * l * .8) * 16), int((y - np.sin(d) * l * .8) * 16)), (int((x + np.cos(d) * l * .8) * 16), int((y + np.sin(d) * l * .8) * 16)), tuple(min(255, v * 1.25) for v in c), 1, cv2.LINE_AA, 4)
finish('hedge.webp', scatter(1024, 26000, '#141a0b', ['#192010', '#232c15', '#2e391b', '#3a4822', '#48572a', '#5a6a35'], leaf), 200, .1, 76)

def boards(name, hue, n, S=512, groove=5, grain=.12):
    w = S / n; im = np.zeros((S, S, 3), np.float32); x = np.arange(S)
    tone = np.repeat(rng.uniform(1 - grain, 1 + grain, n), int(np.ceil(w)))[:S] if grain else np.ones(S)
    f = (x % w) / w; edge = np.clip(np.minimum(f, 1 - f) * w / groove, 0, 1)
    im[:] = (bgr(hue)[None] * (tone * (.55 + .45 * edge))[:, None])[None]
    streak = cv2.resize(rng.random((8, S)).astype(np.float32), (S, S), interpolation=cv2.INTER_CUBIC) - .5
    save(name, np.clip(im * (1 + streak * grain * 1.6)[..., None], 0, 255).astype(np.uint8), 82)
boards('fence.webp', '#97897a', 8)
boards('ribbed.webp', '#e4e6e6', 8, groove=9, grain=.0)

def weathered(src, name, to, calm):
    """The same stone as indoors, after sixty years of Bradford: greyer, darker, less contrast."""
    im = cv2.imread(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/textures', src)).astype(np.float32)
    g = im.mean(2, keepdims=True); im = g + (im - g) * .45; m = im.reshape(-1, 3).mean(0); im = bgr(to) * (1 + (im / m - 1) * calm)
    save(name, np.clip(im, 0, 255).astype(np.uint8), 80)
weathered('gritstone.webp', 'walling.webp', '#8a7d69', .8); weathered('slab.webp', 'dressing.webp', '#9f947b', .9)
# Indoors: the real fireplaces were smoother and more golden than the picture they were first made from
weathered('gritstone.webp', 'buffstone.webp', '#b3966a', .62); weathered('slab.webp', 'buffslab.webp', '#b89d74', .7)
