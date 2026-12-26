"""
The alphabet that ran along the top of the boys' bedroom, their A to Z
patchwork bedcovers, and the old concrete outside. All drawn from scratch: the
animals and things on the cards are our own, not any real set's.

  python3 tools/textures/letters.py
"""
from math import pi, cos, sin
import cairocffi as cairo
import cv2
import numpy as np
from make import save, wrap_noise
rng = np.random.default_rng(26)
h = lambda c: tuple(int(c[i:i + 2], 16) / 255 for i in (1, 3, 5))
def surface(W, H): s = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); return s, cairo.Context(s)
def pixels(s, W, H): return np.frombuffer(bytes(s.get_data()), np.uint8).reshape(H, W, 4)[..., :3].astype(np.float32)

K = '#2b2a33'; W_ = '#fffdf5'
class Pen:
    """Paper 100 wide and 100 high, with the middle at 50, 50."""
    def __init__(s, c): s.c = c
    def ink(s, col, line=True):
        c = s.c; c.set_source_rgb(*h(col))
        if line: c.fill_preserve(); c.set_source_rgb(*h(K)); c.set_line_width(2.2); c.stroke()
        else: c.fill()
    def o(s, x, y, r, col, sq=1., line=True, a=0): s.c.save(); s.c.translate(x, y); s.c.rotate(a); s.c.scale(1, sq); s.c.arc(0, 0, r, 0, 2 * pi); s.c.restore(); s.ink(col, line)
    def p(s, pts, col, line=True): s.c.move_to(*pts[0]); [s.c.line_to(*q) for q in pts[1:]]; s.c.close_path(); s.ink(col, line)
    def r(s, x, y, w, hh, col, line=True): s.c.rectangle(x, y, w, hh); s.ink(col, line)
    def b(s, start, *cur, col, line=True): s.c.move_to(*start); [s.c.curve_to(*q) for q in cur]; s.c.close_path(); s.ink(col, line)
    def l(s, *pts, w=2.4, col=K):
        s.c.set_source_rgb(*h(col)); s.c.set_line_width(w); s.c.move_to(*pts[0]); [s.c.line_to(*q) if len(q) == 2 else s.c.curve_to(*q) for q in pts[1:]]; s.c.stroke()
    def eye(s, x, y, r=2.2): s.o(x, y, r, K, line=False)

def apple(p): p.b((50, 32), (30, 18, 12, 34, 18, 58), (22, 82, 40, 90, 50, 82), (60, 90, 78, 82, 82, 58), (88, 34, 70, 18, 50, 32), col='#d8322c'); p.l((50, 32), (52, 24, 54, 18, 58, 14), w=4, col='#6b4326'); p.b((56, 24), (62, 12, 76, 12, 80, 16), (76, 26, 64, 28, 56, 24), col='#5da845')
def ball(p): p.o(50, 52, 34, '#f3c62f'); p.b((50, 18), (22, 34, 22, 70, 50, 86), (36, 68, 36, 36, 50, 18), col='#d8322c'); p.b((50, 18), (78, 34, 78, 70, 50, 86), (64, 68, 64, 36, 50, 18), col='#2f7fd0'); p.o(50, 19, 5, W_)
def cat(p): p.p([(24, 44), (22, 14), (44, 28)], '#e8923a'); p.p([(76, 44), (78, 14), (56, 28)], '#e8923a'); p.o(50, 52, 31, '#e8923a', .92); p.eye(38, 46, 4); p.eye(62, 46, 4); p.p([(46, 57), (54, 57), (50, 62)], '#d76a78'); p.l((50, 62), (48, 70, 40, 70, 38, 66)); p.l((50, 62), (52, 70, 60, 70, 62, 66)); [p.l((50 + s * 14, 60 + k), (50 + s * 40, 56 + 2 * k), w=1.6) for s in (-1, 1) for k in (0, 5)]
def duck(p): p.b((16, 56), (30, 60, 40, 50, 50, 56), (70, 60, 84, 52, 90, 42), (94, 70, 76, 86, 48, 86), (22, 86, 12, 72, 16, 56), col='#f6d23c'); p.o(34, 36, 19, '#f6d23c'); p.p([(18, 32), (2, 39), (18, 44)], '#ec7f2c'); p.eye(30, 31, 3); p.b((48, 66), (60, 60, 72, 62, 76, 58), (74, 76, 56, 80, 48, 66), col='#e3b524')
def elephant(p): p.o(60, 52, 29, '#8fa3b5', .86); [p.r(x, 66, 11, 22, '#8fa3b5') for x in (42, 72)]; p.o(32, 42, 20, '#8fa3b5'); p.b((20, 48), (10, 60, 14, 78, 6, 84), (16, 92, 28, 80, 26, 58), col='#8fa3b5'); p.o(43, 40, 13, '#c9a7b4', 1.25); p.eye(26, 38, 3); p.l((88, 48), (96, 54, 92, 62, 95, 66))
def fish(p): p.p([(70, 52), (94, 30), (92, 74)], '#ec7f2c'); p.o(44, 52, 34, '#f39a3c', .7); p.l((56, 32), (48, 44, 48, 60, 56, 72)); p.b((40, 30), (46, 14, 60, 18, 62, 32), (54, 28, 48, 28, 40, 30), col='#ec7f2c'); p.eye(26, 46, 4); p.l((12, 58), (18, 62, 22, 62, 26, 60))
def goat(p): p.b((36, 24), (30, 4, 12, 10, 14, 22), (20, 16, 26, 20, 32, 32), col='#c9b58c'); p.b((64, 24), (70, 4, 88, 10, 86, 22), (80, 16, 74, 20, 68, 32), col='#c9b58c'); p.o(18, 42, 12, '#ddd8cc', .5, a=.3); p.o(82, 42, 12, '#ddd8cc', .5, a=-.3); p.p([(44, 78), (56, 78), (50, 97)], '#b9b3a4'); p.b((30, 28), (40, 18, 60, 18, 70, 28), (74, 50, 66, 82, 50, 84), (34, 82, 26, 50, 30, 28), col='#f2efe6'); p.eye(39, 42, 3); p.eye(61, 42, 3); p.o(50, 73, 6, '#d99aa0', .6)
def hat(p): p.o(50, 76, 42, '#3a3f8f', .24); p.b((26, 74), (28, 50, 24, 30, 28, 16), (42, 20, 58, 20, 72, 16), (76, 30, 72, 50, 74, 74), (60, 80, 40, 80, 26, 74), col='#3a3f8f'); p.p([(26, 60), (74, 60), (74, 72), (26, 72)], '#d8322c')
def igloo(p): p.b((8, 80), (8, 20, 92, 20, 92, 80), col='#e6f3fb'); [p.l((x0, y), (x1, y), w=1.8, col='#7aa4bf') for y, x0, x1 in ((66, 10, 90), (52, 15, 85), (40, 26, 74))]; [p.l((x, y0), (x, y1), w=1.8, col='#7aa4bf') for x, y0, y1 in ((50, 35, 40), (36, 40, 52), (64, 40, 52), (24, 52, 66), (76, 52, 66), (16, 66, 80), (84, 66, 80))]; p.b((34, 82), (34, 48, 66, 48, 66, 82), col='#cfe6f4'); p.b((41, 82), (41, 58, 59, 58, 59, 82), col='#31465c')
def jug(p): p.c.set_line_width(7); p.l((68, 34), (94, 30, 92, 66, 66, 66), w=7, col='#2f7fd0'); p.b((26, 20), (34, 24, 58, 24, 72, 16), (66, 34, 80, 52, 72, 86), (58, 90, 36, 90, 26, 86), (16, 60, 32, 40, 26, 20), col='#6cb1e4'); p.b((24, 56), (40, 62, 58, 50, 75, 58), (77, 68, 74, 80, 72, 86), (58, 90, 36, 90, 26, 86), (22, 76, 21, 66, 24, 56), col=W_)
def kite(p): p.p([(50, 6), (76, 38), (50, 74), (24, 38)], '#d8322c'); p.p([(50, 6), (76, 38), (50, 38)], '#f3c62f'); p.p([(24, 38), (50, 38), (50, 74)], '#5da845'); p.l((50, 74), (60, 82, 36, 86, 50, 96)); p.p([(48, 84), (40, 78), (41, 88)], '#2f7fd0'); p.p([(48, 84), (57, 80), (56, 90)], '#2f7fd0')
def lion(p): [p.o(50 + 30 * cos(a), 50 + 30 * sin(a), 12, '#b8612a') for a in np.arange(0, 2 * pi, pi / 6)]; p.o(50, 50, 27, '#f0b444'); p.eye(40, 45, 3); p.eye(60, 45, 3); p.p([(44, 54), (56, 54), (50, 60)], K); p.l((50, 60), (48, 68, 42, 68, 40, 64)); p.l((50, 60), (52, 68, 58, 68, 60, 64))
def moon(p): p.o(50, 50, 44, '#26336b', line=False); p.b((62, 14), (20, 14, 14, 76, 60, 86), (38, 70, 38, 32, 62, 14), col='#f6e27a'); [p.p([(x + r * k * cos(a), y + r * k * sin(a)) for a, k in ((i * pi / 5 - pi / 2, 1 if i % 2 == 0 else .45) for i in range(10))], '#fff6c4', False) for x, y, r in ((70, 32, 7), (78, 58, 5), (62, 54, 4))]
def nest(p): [p.o(x, y, 13, col, 1.2) for x, y, col in ((34, 46, '#9fd3dc'), (66, 46, '#9fd3dc'), (50, 42, '#b8e0e6'))]; p.b((8, 50), (30, 62, 70, 62, 92, 50), (90, 80, 70, 88, 50, 88), (30, 88, 10, 80, 8, 50), col='#8a5a33'); [p.l((14 + i * 9, 60 + (i % 3) * 6), (24 + i * 8, 70 + (i % 2) * 8), w=2, col='#c08d4a') for i in range(8)]
def orange(p): p.o(50, 54, 34, '#f28a22'); p.b((50, 22), (56, 8, 74, 8, 80, 14), (74, 26, 60, 28, 50, 22), col='#5da845'); [p.o(x, y, 1.3, '#c96a10', line=False) for x, y in ((36, 46), (44, 66), (62, 58), (58, 40), (32, 62), (68, 70), (50, 78))]
def penguin(p): p.o(50, 52, 30, '#2c3140', 1.36); p.o(50, 60, 20, W_, 1.35); p.o(40, 30, 6, W_, line=False); p.o(60, 30, 6, W_, line=False); p.eye(41, 31, 3); p.eye(59, 31, 3); p.p([(43, 37), (57, 37), (50, 47)], '#f39a3c'); p.o(38, 94, 10, '#f39a3c', .4); p.o(62, 94, 10, '#f39a3c', .4)
def queen(p): p.b((22, 90), (22, 40, 78, 40, 78, 90), col='#7b4a26'); p.o(50, 56, 23, '#f0c5a0', 1.05); p.p([(26, 38), (22, 10), (37, 23), (50, 6), (63, 23), (78, 10), (74, 38)], '#f3c62f'); p.o(50, 29, 4, '#d8322c'); p.eye(41, 54, 2.8); p.eye(59, 54, 2.8); p.l((41, 66), (46, 72, 54, 72, 59, 66), col='#c0392b')
def rainbow(p):
    for r, col in ((42, '#d8322c'), (35, '#f28a22'), (28, '#f3c62f'), (21, '#5da845'), (14, '#2f7fd0')): p.c.arc(50, 70, r, pi, 2 * pi); p.c.set_source_rgb(*h(col)); p.c.set_line_width(7.4); p.c.stroke()
    [p.o(x, y, r, W_) for x, y, r in ((12, 72, 9), (24, 76, 8), (76, 76, 8), (88, 72, 9))]
def sun(p): [p.p([(50 + 27 * cos(a - .17), 50 + 27 * sin(a - .17)), (50 + 45 * cos(a), 50 + 45 * sin(a)), (50 + 27 * cos(a + .17), 50 + 27 * sin(a + .17))], '#f28a22') for a in np.arange(0, 2 * pi, pi / 6)]; p.o(50, 50, 26, '#f8d53a'); p.eye(41, 46, 3); p.eye(59, 46, 3); p.l((38, 56), (44, 66, 56, 66, 62, 56))
def tree(p): p.p([(44, 60), (56, 60), (60, 94), (40, 94)], '#8a5a33'); [p.o(x, y, r, '#4d9a3f') for x, y, r in ((30, 48, 19), (70, 48, 19), (50, 28, 21))]; p.o(50, 48, 20, '#4d9a3f', line=False); [p.o(x, y, 3.4, '#d8322c') for x, y in ((34, 44), (52, 26), (66, 50), (50, 54))]
def umbrella(p):
    p.l((50, 46), (50, 82), (50, 94, 66, 94, 66, 84), w=4)
    for x0, x1, col in ((8, 29, '#d8322c'), (29, 50, '#f3c62f'), (50, 71, '#2f7fd0'), (71, 92, '#5da845')): p.b((50, 10), (50 + (x0 - 50) * .75, 14, x0, 30, x0, 50), (x0 + 5, 43, x1 - 5, 43, x1, 50), (x1, 30, 50 + (x1 - 50) * .75, 14, 50, 10), col=col)
def van(p): p.b((6, 74), (6, 60, 6, 44, 6, 26), (24, 24, 50, 24, 62, 26), (72, 30, 78, 44, 82, 50), (92, 52, 94, 60, 94, 74), col='#d8322c'); p.p([(60, 32), (66, 34), (75, 50), (60, 50)], '#bfe2f2'); p.r(14, 32, 36, 18, '#bfe2f2'); [(p.o(x, 74, 11, K), p.o(x, 74, 5, '#cfcfd6', line=False)) for x in (26, 74)]
def whale(p): p.b((6, 56), (8, 28, 48, 26, 66, 48), (76, 58, 84, 52, 84, 38), (74, 34, 72, 26, 74, 20), (82, 22, 86, 26, 88, 30), (90, 24, 96, 22, 99, 22), (99, 32, 96, 36, 92, 40), (94, 74, 70, 84, 44, 84), (18, 84, 6, 74, 6, 56), col='#3b84c4'); p.b((8, 64), (30, 74, 56, 72, 74, 74), (64, 82, 54, 84, 44, 84), (24, 84, 12, 76, 8, 64), col='#dcecf6'); p.eye(24, 54, 3.2); p.l((36, 30), (36, 14, 24, 14, 24, 20), col='#6cb1e4', w=4); p.l((36, 30), (36, 14, 48, 14, 48, 20), col='#6cb1e4', w=4)
def xylophone(p): p.l((14, 34), (88, 44), w=5, col='#8a5a33'); p.l((14, 74), (88, 64), w=5, col='#8a5a33'); [p.r(12 + i * 13, 22 + i * 2.6, 10, 64 - i * 5.2, col) for i, col in enumerate(('#d8322c', '#f28a22', '#f3c62f', '#5da845', '#2f7fd0', '#7a4fb0'))]; p.l((56, 98), (84, 74), w=3); p.o(86, 72, 5, W_)
def yoyo(p): p.l((58, 10), (74, 22, 60, 30, 52, 34), w=2.4); p.o(50, 60, 32, '#5da845'); p.o(50, 60, 21, '#f3c62f'); p.o(50, 60, 9, '#d8322c')
def zebra(p):
    p.b((34, 26), (30, 4, 18, 8, 20, 24), (24, 28, 28, 30, 34, 26), col=W_); p.b((66, 26), (70, 4, 82, 8, 80, 24), (76, 28, 72, 30, 66, 26), col=W_)
    p.b((26, 26), (38, 14, 62, 14, 74, 26), (76, 48, 68, 66, 66, 82), (60, 94, 40, 94, 34, 82), (32, 66, 24, 48, 26, 26), col=W_)
    [p.p([(50 + s * 25, y), (50 + s * 8, y + 5), (50 + s * 24.5, y + 6)], K, False) for s in (-1, 1) for y in (30, 42, 54)]; p.p([(44, 16), (56, 16), (50, 34)], K, False); p.b((34, 80), (40, 70, 60, 70, 66, 80), (62, 94, 38, 94, 34, 80), col='#4b4954'); p.eye(39, 42, 3.4); p.eye(61, 42, 3.4)
DRAW = [apple, ball, cat, duck, elephant, fish, goat, hat, igloo, jug, kite, lion, moon, nest, orange, penguin, queen, rainbow, sun, tree, umbrella, van, whale, xylophone, yoyo, zebra]
CARD = ['#8fd0ea', '#f7d154', '#a7d67a', '#f29bb0', '#f6b25a', '#b9a4e0']

def alphabet(w=256, H=320, across=7, down=4):
    s, c = surface(w * across, H * down); c.set_source_rgb(*h('#f4f1e6')); c.paint(); c.set_line_join(cairo.LINE_JOIN_ROUND); c.set_line_cap(cairo.LINE_CAP_ROUND)
    for i, d in enumerate(DRAW):
        c.save(); c.translate(i % across * w, i // across * H); c.rectangle(0, 0, w, H); c.clip()
        c.set_source_rgb(*h('#faf7ec')); c.paint(); c.rectangle(9, 9, w - 18, H - 18); c.set_source_rgb(*h(CARD[i % 6])); c.fill()
        c.save(); c.translate(38, 20); c.scale(1.8, 1.8); d(Pen(c)); c.restore()
        c.rectangle(9, 214, w - 18, H - 223); c.set_source_rgb(*h(W_)); c.fill()
        t = chr(65 + i) + chr(97 + i); c.select_font_face('Andika' if False else 'DejaVu Sans', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); c.set_font_size(82); x, y, tw, th, dx, dy = c.text_extents(t); c.move_to(w / 2 - tw / 2 - x, 287 if t[1] not in 'gjpqy' else 280); c.set_source_rgb(*h('#c8322c' if i % 2 else '#23418f')); c.show_text(t)
        c.restore()
    save('alphabet.webp', pixels(s, w * across, H * down).astype(np.uint8), 86)

def quilt(S=170, across=6, down=5):
    """Patchwork: a letter on every patch, and four patches of plain check to finish the row."""
    W, H = S * across, S * down; s, c = surface(W, H); cols = ['#c8433b', '#2f5fa8', '#e7b93c', '#4c935a', '#efe6d0', '#d97a35', '#7a5aa0', '#5fa9c4']
    for i in range(across * down):
        x, y = i % across * S, i // across * S; bg = cols[(i * 3 + i // across) % 8]; fg = '#fbf6e8' if bg not in ('#efe6d0', '#e7b93c') else ('#c8433b' if i % 2 else '#2f5fa8')
        c.rectangle(x, y, S, S); c.set_source_rgb(*h(bg)); c.fill()
        if i < 26:
            c.select_font_face('DejaVu Serif', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); c.set_font_size(118); t = chr(65 + i); a, b, tw, th, *_ = c.text_extents(t); c.move_to(x + S / 2 - tw / 2 - a, y + S / 2 - th / 2 - b); c.set_source_rgb(*h(fg)); c.show_text(t)
        else:
            for k in range(6):
                for j in range(6):
                    if (k + j) % 2: c.rectangle(x + k * S / 6, y + j * S / 6, S / 6, S / 6); c.set_source_rgb(*h(fg)); c.fill()
        c.rectangle(x + 9, y + 9, S - 18, S - 18); c.set_dash([7, 6]); c.set_source_rgba(*h(fg), .8); c.set_line_width(2); c.stroke(); c.set_dash([])
    im = pixels(s, W, H); yy, xx = np.mgrid[0:H, 0:W]; seam = np.minimum(np.minimum(xx % S, S - xx % S), np.minimum(yy % S, S - yy % S)) # it dips where it's sewn
    weave = 1 + .03 * np.sin(xx * pi / 2) * np.sin(yy * pi / 2) + wrap_noise(H, W, 60) * .06
    save('quilt.webp', np.clip(im * (weave * (.68 + .32 * np.clip(seam / 9, 0, 1)))[..., None], 0, 255).astype(np.uint8), 84)

def concrete(S=1024):
    """Poured a long time ago: grey, blotchy, a bit of grit showing, and cracked a little."""
    n = wrap_noise(S, S, 330) * .13 + wrap_noise(S, S, 90) * .09 + wrap_noise(S, S, 14) * .05 + rng.normal(0, .022, (S, S)).astype(np.float32)
    im = np.array([0x86, 0x90, 0x93], np.float32) * (1 + n)[..., None]
    grit = cv2.GaussianBlur((rng.random((S, S)) > .9965).astype(np.float32), (0, 0), 1.3) * 5; im *= (1 - .3 * np.clip(grit, 0, 1))[..., None]
    crack = np.zeros((S, S), np.float32)
    def walk(x, y, a, steps, w, kids=2):
        for i in range(steps):
            a += rng.normal(0, .3); nx, ny = x + 9 * cos(a), y + 9 * sin(a)
            for ox in (-S, 0, S):
                for oy in (-S, 0, S): cv2.line(crack, (int((x + ox) * 8), int((y + oy) * 8)), (int((nx + ox) * 8), int((ny + oy) * 8)), 1., max(1, int(round(w * (1 - .6 * i / steps)))), cv2.LINE_AA, 3)
            x, y = nx % S, ny % S
            if kids and rng.random() < .035: walk(x, y, a + rng.choice([-1, 1]) * .9, steps // 2, w * .6, kids - 1)
    walk(120, 200, .55, 88, 3); walk(800, 640, 2.1, 46, 2)
    soft = cv2.GaussianBlur(crack, (0, 0), .8); wide = cv2.GaussianBlur(crack, (0, 0), 5)
    im *= (1 - .62 * np.clip(soft, 0, 1) - .14 * np.clip(wide * 2, 0, 1))[..., None]
    moss = np.clip(wide * 2.2, 0, 1) * np.clip(wrap_noise(S, S, 120) * 3, 0, 1); im = im * (1 - .4 * moss[..., None]) + np.array([0x35, 0x62, 0x5a], np.float32) * .4 * moss[..., None]
    save('concrete.webp', np.clip(im, 0, 255).astype(np.uint8), 78)

if __name__ == '__main__': alphabet(); quilt(); concrete()
