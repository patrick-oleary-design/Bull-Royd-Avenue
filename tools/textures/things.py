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
