"""
Repeating textures out of ordinary pictures.

  python3 tools/textures/make.py carpet.jpg stone.png

carpet: finds how often the pattern repeats, and cuts out exactly two repeats.
stone:  borrows the faces of real stones from a photo, evens out the room's
        lighting, and lays them in courses with mortar between. The photo is far
        too small to use as it is (3 mm a pixel), so the grit is added.
crt:    a television that's switched off, reflecting a window.
"""
import os, sys
import cv2
import numpy as np
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/textures')
rng = np.random.default_rng(16)

SPARE_IN = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'spare')
SPARE = ('carpet', 'lilies', 'bouquets', 'darkwood', 'gritstone', 'slab') # not in the house just now, or only used to make others
def save(name, im, q=88):
    OUT = SPARE_IN if name.split('.')[0] in SPARE else globals()['OUT']
    cv2.imwrite(os.path.join(OUT, name), im, [cv2.IMWRITE_WEBP_QUALITY, q])
    m = ((im.reshape(-1, 3) / 255.) ** 2.2).mean(0) ** (1 / 2.2) * 255
    print(name, im.shape[1], 'x', im.shape[0], 'average #%02x%02x%02x' % tuple(int(v) for v in m[::-1]), os.path.getsize(os.path.join(OUT, name)) // 1000, 'KB')

def wrap_noise(h, w, cell):
    """Smooth noise that meets itself at the edges."""
    gh, gw = max(2, round(h / cell)), max(2, round(w / cell))
    g = rng.random((gh, gw), dtype=np.float32)
    g = np.pad(g, ((2, 2), (2, 2)), mode='wrap')
    sy, sx = h / gh, w / gw
    M = np.float32([[sx, 0, (-2 + .5) * sx - .5], [0, sy, (-2 + .5) * sy - .5]])
    return cv2.warpAffine(g, M, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE) - .5

def carpet(path):
    im = cv2.imread(path); g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32); g -= g.mean()
    h, w = g.shape
    def period(axis):
        best = []
        for lag in range(150, 260):
            a = g[:, :-lag] if axis else g[:-lag]; b = g[:, lag:] if axis else g[lag:]
            best.append(((a * b).mean(), lag))
        return max(best)[1]
    px, py = period(1), period(0); print('carpet repeats every', px, 'x', py, 'pixels')
    W, H, m = px * 2, py * 2, 26
    x0, y0 = (w - W - m) // 2, (h - H - m) // 2
    p = im[y0:y0 + H + m, x0:x0 + W + m].astype(np.float32)
    # Even out the photo's own light, then cross-fade the last few pixels into the first
    light = cv2.GaussianBlur(im.astype(np.float32), (0, 0), 90)[y0:y0 + H + m, x0:x0 + W + m]
    p *= light.mean((0, 1)) / light
    k = np.linspace(0, 1, m, dtype=np.float32)
    t = p[:H, :W].copy()
    t[:, :m] = p[:H, W:W + m] * (1 - k)[None, :, None] + t[:, :m] * k[None, :, None]
    q = p[H:H + m, :W].copy(); q[:, :m] = p[H:H + m, W:W + m] * (1 - k)[None, :, None] + q[:, :m] * k[None, :, None]
    t[:m] = q * (1 - k)[:, None, None] + t[:m] * k[:, None, None]
    big = cv2.resize(np.pad(t, ((4, 4), (4, 4), (0, 0)), mode='wrap'), None, fx=2.5, fy=2.5, interpolation=cv2.INTER_CUBIC)[10:-10, 10:-10]
    H2, W2 = big.shape[:2]
    pile = wrap_noise(H2, W2, 2.2) * .16 + wrap_noise(H2, W2, 5) * .08
    save('carpet.webp', np.clip(big * (1 + pile[..., None]), 0, 255).astype(np.uint8), 84)

# faces of single stones in the reference photo: left, top, right, bottom
FACES = [(80, 54, 152, 84), (278, 77, 350, 102), (198, 106, 273, 141), (283, 111, 343, 143), (437, 92, 478, 116), (143, 106, 183, 131), (333, 53, 373, 71),
         (78, 229, 138, 245), (55, 304, 142, 317), (58, 367, 95, 387), (107, 366, 143, 384), (83, 328, 110, 355), (433, 235, 473, 248), (457, 259, 488, 274), (428, 357, 453, 371), (127, 399, 144, 412)]
# buff, honey and weathered grey, as they'd be in plain daylight (blue, green, red)
HUES = [(132, 163, 186), (124, 158, 188), (138, 162, 176), (116, 146, 172), (128, 150, 166), (108, 126, 142), (142, 168, 188), (100, 116, 128), (122, 153, 180)]

def stone(path):
    src = cv2.imread(path); W, H = 1536, 1024  # 1.32 m by 0.88 m
    colour = np.zeros((H, W, 3), np.float32); height = np.zeros((H, W), np.float32); inside = np.zeros((H, W), np.float32)
    wx, wy = wrap_noise(H, W, 70) * 20 + wrap_noise(H, W, 18) * 11, wrap_noise(H, W, 70) * 14 + wrap_noise(H, W, 18) * 10
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    grit = wrap_noise(H, W, 2.2) * .5 + wrap_noise(H, W, 4.5) * .5 + wrap_noise(H, W, 11) * .45
    lumps = wrap_noise(H, W, 34) + wrap_noise(H, W, 85) * 1.3
    rows = [150, 132, 158, 140, 128, 164, 152]; assert sum(rows) == H
    y, last = 0, -1
    for r, rh in enumerate(rows):
        widths = []
        while sum(widths) < W - 170: widths.append(int(rng.integers(190, 430)))
        widths = [int(v * W / sum(widths)) for v in widths]; widths[-1] += W - sum(widths)
        x = int(rng.integers(0, 250))
        for w in widths:
            j = int(rng.integers(0, len(FACES)));
            while j == last: j = int(rng.integers(0, len(FACES)))
            last = j; a, b, c, d = FACES[j]; f = src[b:d, a:c]
            if rng.random() < .5: f = f[:, ::-1]
            f = cv2.resize(f, (w, rh), interpolation=cv2.INTER_CUBIC).astype(np.float32)
            lum = f.mean(2); lum = lum - cv2.GaussianBlur(lum, (0, 0), rh * .55); lum /= lum.std() + 1e-3
            hue = np.array(HUES[int(rng.integers(0, len(HUES)))], np.float32) * rng.uniform(.9, 1.08)
            xs = (np.arange(w) + x) % W; ix = np.ix_(np.arange(y, y + rh), xs)
            # how far inside the stone's own wobbly outline
            u = np.arange(w, dtype=np.float32)[None, :] + wx[ix]; v = np.arange(rh, dtype=np.float32)[:, None] + wy[ix]
            gap, rad = 7.5, 12
            qx = np.maximum(np.abs(u - w / 2) - (w / 2 - gap - rad), 0); qy = np.maximum(np.abs(v - rh / 2) - (rh / 2 - gap - rad), 0)
            din = rad - np.hypot(qx, qy)
            m = np.clip(din / 2.5 + .5, 0, 1); face = 1 - np.exp(-np.maximum(din, 0) / 13)
            hh = m * (.55 + face * .38 + lumps[ix] * .5 + lum * .1 + grit[ix] * .22 + rng.uniform(-.12, .12))
            col = hue * (1 + np.clip(lum, -2.4, 2.4) * .1 + grit[ix] * .3 + lumps[ix] * .1)[..., None]
            col[..., 2] *= 1 + lumps[ix] * .05  # rust and grey, wandering
            better = m > inside[ix]
            colour[ix] = np.where(better[..., None], col, colour[ix]); height[ix] = np.where(better, hh, height[ix]); inside[ix] = np.maximum(m, inside[ix])
            x += w
        y += rh
    mortar = np.array((150, 178, 196), np.float32) * (.96 + grit * .3 + lumps * .12)[..., None]
    colour = colour * inside[..., None] + mortar * (1 - inside[..., None])
    height += grit * .07 + (1 - inside) * .1
    # Its own little shadows: light from above and a bit to the left, darker down in the joints
    p = np.pad(height, 60, mode='wrap')
    soft = cv2.GaussianBlur(p, (0, 0), 1.3)
    gx, gy = cv2.Sobel(soft, cv2.CV_32F, 1, 0, ksize=3) / 8, cv2.Sobel(soft, cv2.CV_32F, 0, 1, ksize=3) / 8
    relief = np.clip(1 + (gx * 2.2 + gy * 3.8), .55, 1.3)
    deep = np.clip(1 - np.maximum(cv2.GaussianBlur(p, (0, 0), 9) - p, 0) * .42, .6, 1)
    shade = (relief * deep)[60:-60, 60:-60]
    save('gritstone.webp', np.clip(colour * shade[..., None], 0, 255).astype(np.uint8), 84)
    # The sawn slabs: hearths, shelves
    S = 768
    g = wrap_noise(S, S, 2) * .11 + wrap_noise(S, S, 6) * .07 + wrap_noise(S, S, 60) * .1 + wrap_noise(S, S, 190) * .1
    slab = np.array((150, 176, 196), np.float32) * (1 + g)[..., None]; slab[..., 0] *= 1 - wrap_noise(S, S, 120) * .1
    save('slab.webp', np.clip(slab, 0, 255).astype(np.uint8), 84)

def crt():
    W, H = 512, 384; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); u, v = (xx / W - .5) * 2, (yy / H - .5) * 2
    im = np.zeros((H, W, 3), np.float32) + (38, 42, 40)
    im *= (1.15 - .38 * (u ** 2 + v ** 2))[..., None]
    # a bay window, bent by the glass
    bu, bv = u * (1 + .22 * v * v), v * (1 + .25 * u * u)
    win = np.zeros((H, W), np.float32)
    for k in range(3): win = np.maximum(win, ((np.abs(bu - (-.62 + k * .17)) < .07) & (np.abs(bv + .42) < .24)).astype(np.float32))
    im += cv2.GaussianBlur(win, (0, 0), 3)[..., None] * np.array((62, 58, 52), np.float32)
    im += np.exp(-((u + .45) ** 2 / .5 + (v + .4) ** 2 / .35))[..., None] * 12
    # rounded corners show the case behind
    q = np.hypot(np.maximum(np.abs(u) * W / 2 - (W / 2 - 34), 0), np.maximum(np.abs(v) * H / 2 - (H / 2 - 34), 0))
    edge = np.clip((q - 31) / 2, 0, 1)[..., None]; im = im * (1 - edge) + np.array((30, 29, 28), np.float32) * edge
    save('crt.webp', np.clip(im, 0, 255).astype(np.uint8), 88)

if __name__ == "__main__":
    carpet(sys.argv[1]); stone(sys.argv[2]); crt()
