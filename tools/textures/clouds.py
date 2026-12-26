"""
The background on the computer: a blue sky with clouds, painted from noise.

  python3 tools/textures/clouds.py
"""
import os
import cv2
import numpy as np
rng = np.random.default_rng(1998); W, H = 640, 530
def noise(cell, stretch=1.6):
    g = rng.random((int(H / cell * 1.0) + 4, int(W / cell / stretch) + 4)).astype(np.float32); return cv2.resize(g, (W + 2 * int(cell * stretch), H + 2 * int(cell)), interpolation=cv2.INTER_CUBIC)[int(cell):int(cell) + H, int(cell * stretch):int(cell * stretch) + W]
f = sum(noise(c) * a for c, a in ((190, .5), (95, .27), (46, .13), (22, .065), (11, .035))); f = (f - f.min()) / (f.max() - f.min())
y = np.linspace(0, 1, H)[:, None]; sky = np.array([46, 104, 184], np.float32) * (1 - y[..., None]) + np.array([132, 180, 226], np.float32) * y[..., None]
c = np.clip((f - .47) / .27, 0, 1) ** 1.15; lit = np.clip(.5 + (f - np.roll(cv2.GaussianBlur(f.astype(np.float32), (0, 0), 7), 9, 0)) * 5, 0, 1)
cloud = np.array([196, 210, 232], np.float32) * (1 - lit[..., None]) + np.array([255, 255, 255], np.float32) * lit[..., None]
im = sky * (1 - c[..., None] * .93) + cloud * c[..., None] * .93
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/computer/clouds.webp'); cv2.imwrite(out, np.clip(im[..., ::-1], 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82]); print(os.path.getsize(out) // 1024, 'KB')
