"""
The doors: varnished pine, and three kinds of glass. All drawn from scratch,
after the doors in the listing's tour; nothing is copied out of it.

Glass keeps its colour in RGB, and in alpha how much it hides what's behind.

  python3 tools/textures/doors.py
"""
import os
import cairocffi as cairo
import cv2
import numpy as np
from make import save, wrap_noise
from math import pi, cos, sin
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '../../public/textures')
rng = np.random.default_rng(1995)
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def keep(name, im, a, q=86):
    cv2.imwrite(os.path.join(OUT, name), np.dstack([im[..., ::-1], a]).clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q])
    print(name, im.shape[1], 'x', im.shape[0], os.path.getsize(os.path.join(OUT, name)) // 1024, 'KB')

# --- pine ----------------------------------------------------------------------
def pine(S=1024, name='pine.webp', light='#c08d4a', late_='#8f5626', near='#8c5424', heart='#6b3a17', knots=(1, 3)):
    """Growth rings cut lengthways. Knots push the rings aside. The grain runs up the picture."""
    y, x = np.mgrid[0:S, 0:S].astype(np.float32); out = np.zeros((S, S, 3), np.float32); n = 4; w = S // n
    for b in range(n):
        ix = slice(b * w, (b + 1) * w); X = x[:, :w] - w / 2 + rng.uniform(-.8, .8) * w; Y = y[:, :w]
        bend = 26 * np.sin(Y / S * 2 * pi + rng.uniform(0, 6)) + 9 * np.sin(Y / S * 4 * pi + rng.uniform(0, 6))
        r = np.abs(X + bend * .55) * 1.0; dark = np.zeros_like(r); core = np.zeros_like(r)
        for _ in range(int(rng.integers(*knots))):
            kx, ky, kr = rng.uniform(.15, .85) * w - w / 2 + (X[0, 0] + w / 2) * 0, rng.uniform(0, S), rng.uniform(4, 10)
            dx = x[:, :w] - w / 2 - kx; dy = (Y - ky + S / 2) % S - S / 2; d = np.sqrt(dx ** 2 + (dy * .55) ** 2)
            r += 46 * np.exp(-(d / (kr * 3.0)) ** 2) * np.sign(rng.random() - .5)
            core = np.maximum(core, np.clip((kr - d) / 3, 0, 1)); dark = np.maximum(dark, np.exp(-(d / (kr * 2.1)) ** 2) * .5)
        ring = (r / 15.5 + 1.1 * np.sin(r / 61) + wrap_noise(S, w, 90)[:, :w] * 1.2) % 1
        late = np.clip(ring ** 5 * 1.0, 0, 1) * (ring < .985)
        c = rgb(light) * (1 - late[..., None] * .42) + rgb(late_) * late[..., None] * .42
        c = c * (1 - dark[..., None] * .5) + rgb(near) * dark[..., None] * .5
        c = c * (1 - core[..., None] * .85) + rgb(heart) * core[..., None] * .85
        out[:, ix] = c * rng.uniform(.93, 1.05); out[:, b * w:b * w + 1] *= .86
    fibre = cv2.resize(rng.normal(0, 1, (24, S)).astype(np.float32), (S, S), interpolation=cv2.INTER_CUBIC)
    out *= (1 + fibre * .022 + wrap_noise(S, S, 200) * .06)[..., None]
    save(name, np.clip(out[..., ::-1], 0, 255).astype(np.uint8), 84)
pine()

# --- glass -----------------------------------------------------------------------
def canvas(w, h, k):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h); c = cairo.Context(s); c.scale(k, k); return s, c
def read(s): return np.frombuffer(bytes(s.get_data()), np.uint8).reshape(s.get_height(), s.get_stride() // 4, 4)[:, :s.get_width()].astype(np.float32)

def etched(W=365, H=1580, k=1.1):
    """Frosted glass with the pattern left clear: a diamond lattice in a stepped border, scrolls in the corners, a shell at the foot."""
    s, c = canvas(round(W * k), round(H * k), k); c.set_source_rgba(1, 1, 1, 1); c.set_line_cap(cairo.LINE_CAP_BUTT); c.set_line_join(cairo.LINE_JOIN_MITER)
    def line(w, *p):
        c.set_line_width(w); c.move_to(*p[0]); [c.line_to(*q) for q in p[1:]]; c.stroke()
    def box(i, w, top=0, bottom=H): c.set_line_width(w); c.rectangle(i, top + i, W - 2 * i, bottom - top - 2 * i); c.stroke()
    FOOT = 1205 # where the lattice ends and the shell's square begins
    box(20, 3); box(36, 4)
    for x in (0, 1):
        for y in (0, 1): c.rectangle(*( (20, W - 36)[x], (20, H - 36)[y], 16, 16)); c.set_line_width(3); c.stroke()
    line(3.5, (54, FOOT), (54, 58), (W / 2 - 14, 58)); line(3.5, (W / 2 + 14, 58), (W - 54, 58), (W - 54, FOOT)); line(4, (54, FOOT), (W - 54, FOOT))
    c.set_line_width(4); c.rectangle(54, FOOT + 24, W - 108, H - 54 - FOOT - 24); c.stroke()
    # Fat stripes up each side, with a little arrow let into them half way and again lower down
    for side in (1, -1):
        X = (lambda v: v) if side > 0 else (lambda v: W - v)
        for a, b in ((330, 640), (700, 1010)):
            line(7, (X(68), a), (X(68), b)); line(7, (X(84), a - 34), (X(84), b + 26))
        for m in (505, 860): line(4, (X(84), m - 46), (X(69), m), (X(84), m + 46))
        for m in (265, 1062):
            c.save(); c.translate(X(84), m); c.scale(1, 1.6); c.arc(0, 0, 9, 0, 2 * pi); c.restore(); c.set_line_width(3); c.stroke(); line(2, (X(84), m - 9), (X(84), m + 9))
    # The lattice: two wide, long and thin
    c.save(); c.rectangle(92, 74, W - 184, FOOT - 90); c.clip(); mid, half, tall, n = W / 2, 66, (FOOT - 88) / 8, 4
    for i in range(n + 1):
        y = 84 + i * tall * 2
        for f in (1, -1): line(4.5, (mid - half * 1.5 * f, y - tall * 1.5), (mid + half * 1.5 * f, y + tall * 1.5))
    c.restore()
    for y, d in ((84, 1), (FOOT - 4, -1)): line(4, (mid - 13, y + 36 * d), (mid, y - 10 * d), (mid + 13, y + 36 * d))
    def scroll(x, y, fx, fy, z=1.):
        """A curl of leaf: two hooks from one corner, with veins."""
        c.save(); c.translate(x, y); c.scale(fx * z, fy * z)
        for turn in (0, 1):
            c.save()
            if turn: c.transform(cairo.Matrix(0, 1, 1, 0, 0, 0))
            c.set_line_width(3.2)
            c.move_to(4, 4); c.curve_to(30, -6, 62, 0, 78, 22); c.curve_to(86, 36, 74, 48, 62, 42); c.curve_to(54, 37, 58, 28, 66, 30); c.curve_to(52, 14, 30, 16, 14, 22); c.close_path(); c.stroke()
            for q in (0, 1, 2): c.set_line_width(2); c.move_to(16 + q * 9, 9 + q); c.curve_to(34 + q * 7, 6 + q * 2, 48 + q * 5, 12 + q * 2, 58 + q * 4, 24 + q); c.stroke()
            c.restore()
        c.set_line_width(2.6); c.move_to(14, 14); c.curve_to(26, 20, 34, 30, 30, 38); c.curve_to(24, 42, 18, 36, 22, 30); c.stroke(); c.restore()
    for fx, x in ((1, 66), (-1, W - 66)):
        scroll(x + 4 * fx, 72, fx, 1, 1.0); scroll(x + 4 * fx, FOOT - 14, fx, -1, 1.0); scroll(x + 2 * fx, FOOT + 38, fx, 1, .82); scroll(x + 2 * fx, H - 68, fx, -1, .82)
    # The shell
    cx, cy = W / 2, FOOT + 24 + (H - 54 - FOOT - 24) / 2
    c.save(); c.translate(cx, cy); c.scale(60, 88); c.arc(0, 0, 1, 0, 2 * pi); c.restore(); c.set_line_width(3); c.stroke()
    for i in range(-4, 5):
        a = i * .31; tip = (cx + sin(a) * 53 * (1 if abs(i) < 4 else .92), cy + 28 - cos(a) * 104 + abs(i) * 5)
        c.set_line_width(5.2 - abs(i) * .4); c.move_to(cx + i * 3, cy + 42); c.curve_to(cx + i * 4, cy + 4, tip[0] - sin(a) * 6, tip[1] + 34, *tip); c.stroke()
    for f in (1, -1):
        c.set_line_width(4); c.move_to(cx, cy + 58); c.curve_to(cx + f * 16, cy + 44, cx + f * 44, cy + 56, cx + f * 38, cy + 36); c.curve_to(cx + f * 32, cy + 26, cx + f * 22, cy + 34, cx + f * 28, cy + 42); c.stroke()
    clear = read(s)[..., 3] / 255; h, w = clear.shape
    grain = wrap_noise(h, w, 2.2) * 3 + wrap_noise(h, w, 60) * 6
    keep('glass-etched.webp', np.dstack([233 + grain, 238 + grain, 236 + grain]), 232 - clear * 196)
etched()

def ripple(h, w, cell, strong):
    n = wrap_noise(h, w, cell) + wrap_noise(h, w, cell * .45) * .5; gy, gx = np.gradient(cv2.GaussianBlur(n.astype(np.float32), (0, 0), cell * .12)); g = (gx + gy) / (np.abs(gx + gy).std() * 3 + 1e-6)
    return np.clip(g, -1.4, 1.4) * strong

def stained(name, W, H, vine, k=1.5):
    """A garden in leaded glass: yellow and green leaves down one side, blue butterflies."""
    s, c = canvas(round(W * k), round(H * k), k); c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND); LEAD = (.16, .17, .17, 1)
    G, D, Y, B = (.10, .62, .30, 1), (.06, .45, .22, 1), (.95, .77, .12, 1), (.16, .20, .72, 1)
    c.set_source_rgba(*LEAD); c.set_line_width(4)
    for i in range(1, 4): c.move_to(W * i / 4, 0); c.line_to(W * i / 4, H); c.stroke()
    for y in np.arange(172, H, 172): c.move_to(0, y); c.line_to(W, y); c.stroke()
    def leaf(x, y, a, l, w, col):
        c.save(); c.translate(x, y); c.rotate(a); c.move_to(0, 0); c.curve_to(l * .15, -w, l * .7, -w * .9, l, 0); c.curve_to(l * .75, w * .75, l * .2, w, 0, 0); c.close_path(); c.set_source_rgba(*col); c.fill_preserve(); c.set_source_rgba(*LEAD); c.set_line_width(3); c.stroke(); c.restore()
    def stem(*p): c.set_source_rgba(*LEAD); c.set_line_width(3.2); c.move_to(*p[:2]); c.curve_to(*p[2:]); c.stroke()
    def fly(x, y, a, z):
        c.save(); c.translate(x, y); c.rotate(a); c.scale(z, z); c.set_source_rgba(*B)
        for f in (1, -1): c.move_to(0, 0); c.curve_to(f * 6, -20, f * 30, -18, f * 24, -2); c.curve_to(f * 26, 10, f * 8, 14, 0, 0); c.fill()
        c.restore()
    if vine:
        stem(110, 118, 118, 150, 140, 140, 152, 176); stem(250, 440, 205, 450, 235, 510, 200, 540); stem(105, 352, 112, 318, 132, 312, 144, 298); stem(270, 60, 300, 100, 340, 90, 380, 104); stem(290, 170, 330, 190, 350, 200, 380, 224)
        for q in ((78, 18, 1.5, 62, 24, D), (104, 14, 1.45, 60, 22, G), (62, 40, 2.4, 54, 17, G), (92, 72, 1.2, 40, 15, Y), (98, 100, 1.15, 38, 13, Y),
                  (250, 10, 1.9, 92, 30, G), (296, 4, 1.7, 74, 26, Y), (272, 44, 2.1, 70, 22, D), (300, 62, .9, 48, 15, G), (258, 92, 1.9, 44, 14, Y), (250, 122, 1.6, 56, 18, D), (272, 128, 1.0, 50, 17, G),
                  (308, 172, .7, 58, 17, G), (238, 158, 1.8, 62, 15, Y), (244, 190, .95, 74, 20, G), (252, 226, .8, 62, 17, D), (264, 252, .7, 48, 14, Y), (220, 222, 2.5, 50, 15, G), (190, 256, 2.5, 46, 15, D), (174, 274, 2.4, 48, 14, Y),
                  (288, 268, 1.7, 54, 19, G), (262, 300, 2.7, 40, 17, Y), (284, 322, .9, 40, 15, D), (272, 344, 1.9, 60, 20, G), (290, 352, 1.2, 54, 15, Y), (276, 398, 1.4, 48, 17, Y),
                  (262, 452, 1.5, 56, 13, Y), (260, 512, 1.55, 50, 13, G), (256, 566, 1.45, 50, 11, Y), (262, 604, .85, 46, 13, Y), (252, 604, 1.95, 58, 14, D)): leaf(*q)
        fly(112, 214, -.12, 1.); fly(66, 344, .5, 1.); fly(128, 486, .2, .55)
    else:
        for q in ((60, 0, 1.4, 70, 22, G), (92, 0, 1.7, 60, 18, D), (82, 58, 1.3, 40, 13, Y), (250, 0, 1.6, 74, 22, G), (286, 8, 1.2, 66, 18, Y), (262, 66, 1.3, 58, 18, D), (240, 100, 2.4, 60, 16, Y), (276, 116, 1.1, 60, 17, G), (300, 158, .7, 50, 14, Y), (262, 168, 1.9, 58, 15, G)): leaf(*q)
        fly(110, 210, -.2, .9)
    im = read(s); a = im[..., 3:] / 255; col = im[..., 2::-1] / np.maximum(a, 1e-3); h, w = a.shape[:2]
    r = ripple(h, w, 13, 14); base = np.dstack([232 + r, 238 + r, 235 + r]); out = base * (1 - a) + (col + r[..., None] * .5) * a
    keep(name, out, (196 + np.abs(r) * 1.8) * (1 - a[..., 0]) + 246 * a[..., 0])
stained('glass-vine.webp', 380, 684, True); stained('glass-vine-low.webp', 380, 344, False)

def rippled(w=640, h=1024):
    r = ripple(h, w, 34, 17) + ripple(h, w, 15, 8); keep('glass-rippled.webp', np.dstack([226 + r, 233 + r, 234 + r]), 214 + np.clip(r, -20, 20), 80)
rippled()

# The lining of the opening between the two living rooms (last, so the pine above stays as it was)
pine(name='darkwood.webp', light='#6b4e3c', late_='#41291d', near='#462c1f', heart='#2c1a12', knots=(0, 1))
pine(512, name='chestnut.webp', light='#7c4327', late_='#4a2313', near='#4f2715', heart='#35180d', knots=(0, 1))
