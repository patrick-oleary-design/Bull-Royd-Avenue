"""
Works out what a floor plan can't tell you: heights.

Each listing photo is a camera standing somewhere in the house. Points in the
photo that we can also find on the plan (corners, door edges, chimney breasts)
pin the camera down; once it is pinned, everything else in the picture can be
measured. All photos are solved together, so they have to agree on the ceiling.

Plan coordinates, metres: x from the inner face of the left (drive) wall,
z from the inner face of the back wall, so +z is towards the street. y is up
from the ground-floor carpet.

  python3 tools/measure/solve.py            prints the heights and writes cameras.json
"""
import json, os
import numpy as np
from scipy.optimize import least_squares

W, H = 1809, 1206            # each photo, cropped out of its screenshot
CX, CY = W / 2, H / 2

# --- shared unknowns: name -> (first guess, how far it may reasonably be from that)
D = {
    'H0': (2.60, .3), 'F1': (2.85, .3), 'H1': (2.45, .3), 'rail1': (2.0, .3), 'eave1': (2.2, .3),
    'arch': (2.1, .3), 'door0': (1.98, .015), 'bay_sill': (.7, .3), 'bay_head': (1.9, .3), 'bay_x0': (3.45, .25), 'bay_x1': (5.35, .25),
    'din_sill': (.8, .3), 'din_head': (2.0, .3),
    'kit_sill': (1.0, .3), 'kit_head': (2.0, .3), 'b2_sill': (.75, .3), 'b2_head': (2.0, .3), 'b2_x0': (3.36, .2), 'b2_x1': (5.05, .2),
    'b3_sill': (.75, .3), 'b3_head': (2.0, .3), 'b3_x0': (.41, .25), 'b3_x1': (1.48, .25), 'b1_sill': (.75, .3), 'wr': (5.45, .15), 'b1_head': (2.0, .3),
    'R': (.2, .03), 'G': (.24, .03), 'st0': (5.26, .15), 'breastD': (5.60, .1), 'ward1': (2.15, .3),
    'lw_z1': (4.6, .8), 'lw_y0': (2.1, .5), 'sw_z0': (3.36, .3), 'sw_y0': (3.2, .6),
    'dz0': (2.90, .1), 'dz1': (3.68, .1), 'ax0': (3.04, .1), 'ax1': (5.20, .1), 'kx0': (.64, .15), 'kx1': (1.66, .15), 'b1_x1': (4.79, .15), 'cz0': (4.83, .1), 'cz1': (6.10, .1),
    'wz1': (1.24, .1), 'wz2': (2.49, .1), 'hdx0': (.94, .06), 'lens': (850, 80), 'nz': (3.34, .1), 'ny': (1.2, .5), 'nx1': (1.29, .12), 'lx': (1.29, .06), 'wcz': (2.54, .06), 'sw_z1': (4.0, .3), 'sw_h': (4.3, .5),
    'post0': (1.1, .25), 'topnewel': (1.05, .25),
}
# --- photo: rough camera (x, height, z, yaw in degrees; 0 looks to the back of the house, 180 to the street, 90 to the drive side) and points
P = {
 'through': ((5.2, 1.3, .6, 150), [
    ((2.29, 0, 3.75), (1023, 802)), ((2.29, 'H0', 3.75), (1020, 268)),
    (('ax0', 0, 3.75), (926, 812)), (('ax0', 'arch', 3.75), (923, 392)), (('ax1', 'arch', 3.75), (192, 254)),
    ((2.29, 'H0', 7.07), (750, 408)),
    (('bay_x1', 'bay_head', 7.07), (371, 438)), (('bay_x0', 'bay_head', 7.07), (625, 460)),
    (('bay_x1', 'bay_sill', 7.07), (371, 655)), (('bay_x0', 'bay_sill', 7.07), (625, 648)),
    ((2.29, 'door0', 'dz0'), (1143, 370)), ((2.29, 0, 'dz0'), (1143, 838)), ((2.29, 'door0', 'dz1'), (1023, 405)),
 ]),
 'living': ((3.0, 1.3, 4.0, 215), [
    ((6.08, 'H0', 7.07), (858, 272)), ((5.56, 'H0', 'cz1'), (757, 205)), ((5.56, 'H0', 'cz0'), (357, 62)), ((6.08, 'H0', 'cz0'), (332, 108)),
    (('bay_x1', 'bay_head', 7.07), (1020, 335)), (('bay_x0', 'bay_head', 7.07), (1470, 203)),
    (('bay_x1', 'bay_sill', 7.07), (1020, 672)), (('bay_x0', 'bay_sill', 7.07), (1470, 703)),
 ]),
 'dining': ((3.0, 1.3, 3.4, 325), [
    ((6.08, 'H0', 0), (900, 300)), ((6.08, 0, 0), (893, 782)), (('breastD', 'H0', 1.04), (980, 225)), (('breastD', 'H0', 2.71), (1440, 48)),
    ((6.08, 'H0', 2.71), (1482, 108)), ((6.08, 0, 2.71), (1480, 905)),
    ((5.09, 'din_head', 0), (738, 372)), ((5.09, 'din_sill', 0), (730, 664)),
 ]),
 'kitchen': ((.55, 1.4, 1.9, 340), [
    ((2.19, 'H0', 0), (918, 68)), (('kx0', 'kit_head', 0), (205, 85)), (('kx1', 'kit_head', 0), (738, 230)), (('kx0', 'kit_sill', 0), (212, 650)), (('kx1', 'kit_sill', 0), (735, 637)),
    ((2.19, .91, 0), (935, 668)), ((1.62, .91, .60), (880, 703)),
 ]),
 'bed1': ((2.9, 'F1+1.3', 3.3, 325), [
    (('wr', 'F1', 0), (895, 825)), (('wr', 'F1', 3.70), None), (('wr', 'F1+ward1', 0), (885, 330)),
    (('b1_x1', 'F1+b1_sill', 0), (758, 690)), (('b1_x1', 'F1+b1_head', 0), (758, 378)), (('wr', 'F1+ward1', 'wz1'), (1050, 283)), (('wr', 'F1', 'wz1'), (1050, 868)), (('wr', 'F1', 'wz2'), (1395, 950)), (('wr', 'F1+ward1', 'wz2'), (1395, 140)),
 ]),
 'bed2': ((2.8, 'F1+1.3', 4.1, 215), [
    ((6.06, 'F1', 7.07), (878, 790)), ((6.06, 'F1+rail1', 7.07), (878, 412)), ((6.06, 'F1+eave1', 7.07), (878, 320)),
    ((5.56, 'F1', 'cz1'), (768, 842)), ((5.56, 'F1+rail1', 'cz1'), (764, 358)), ((5.56, 'F1+H1', 'cz1'), (764, 198)),
    ((5.56, 'F1', 'cz0'), (420, 922)), ((5.56, 'F1+rail1', 'cz0'), (422, 283)), ((5.56, 'F1+H1', 'cz0'), (400, 57)), ((6.06, 'F1+H1', 'cz0'), (372, 100)),
    (('b2_x1', 'F1+b2_head', 7.07), (1030, 368)), (('b2_x1', 'F1+b2_sill', 7.07), (1030, 672)), (('b2_x0', 'F1+b2_head', 7.07), (1450, 262)), (('b2_x0', 'F1+b2_sill', 7.07), (1450, 702)),
 ]),
 'bed3': ((1.6, 'F1+1.4', 5.4, 145), [
    ((0, 'F1', 7.42), (852, 893)), ((0, 'F1+rail1', 7.42), (852, 312)), ((0, 'F1+eave1', 7.42), (855, 185)),
    (('b3_x0', 'F1+b3_head', 7.42), (712, 290)), (('b3_x0', 'F1+b3_sill', 7.42), (712, 702)), (('b3_x1', 'F1+b3_head', 7.42), (288, 163)), (('b3_x1', 'F1+b3_sill', 7.42), (288, 735)),
 ]),
 'hall': ((1.75, 1.3, 6.1, 20), [
    ((.90, 0, 2.80), (1360, 908)), ((1.62, 0, 2.80), (1682, 968)), (('hdx0', 'door0', 2.80), (1378, 306)), ((1.62, 'door0', 2.80), (1682, 232)),
    ((0, 'R', 'st0'), (505, 1040)), ((0, 'R*2', 'st0-G'), (605, 893)), ((0, 'R*3', 'st0-G*2'), (688, 780)), ((0, 'R*4', 'st0-G*3'), (757, 683)), ((0, 'R*5', 'st0-G*4'), (820, 595)), ((0, 'R*6', 'st0-G*5'), (875, 520)),
    ((0, 'lw_y0', 'lw_z1'), (725, 170)), ((0, 'sw_y0', 'sw_z0'), (1125, 92)), ((.79, 'post0', 'st0'), (935, 315)), ((0, 0, 'st0'), (516, 1134)), ((.79, 'ny', 'nz'), (1308, 357)),
 ]),
 'landing': ((1.9, 'F1+1.35', 4.5, 45), [
    ((0, 'F1+rail1', 'wcz'), (855, 278)), (('lx', 'F1+rail1', 'wcz'), (1395, 92)), (('nx1', 'F1+topnewel', 'nz'), (1125, 575)), ((.79, 'F1+topnewel-R*2', 'nz'), (868, 862)), (('lx', 'F1', 'wcz'), (1402, 1115)),
    ((0, 'sw_y0', 'sw_z0'), (800, 895)), ((0, 'sw_h', 'sw_z0'), (800, 440)), ((0, 'sw_h', 'sw_z1'), (565, 385)), ((0, 'sw_y0', 'sw_z1'), (565, 965)),
 ]),
}
names = list(D); photos = list(P)
def val(e, d):
    return e if isinstance(e, (int, float)) else float(eval(e, {}, d))
def rot(yaw, pitch, roll):
    y, p, r = np.radians([yaw, pitch, roll])
    # yaw 0 looks along -z; positive turns left (towards -x), as in Three.js
    Ry = np.array([[np.cos(y), 0, np.sin(y)], [0, 1, 0], [-np.sin(y), 0, np.cos(y)]])
    Rx = np.array([[1, 0, 0], [0, np.cos(p), -np.sin(p)], [0, np.sin(p), np.cos(p)]])
    Rz = np.array([[np.cos(r), -np.sin(r), 0], [np.sin(r), np.cos(r), 0], [0, 0, 1]])
    return Ry @ Rx @ Rz
def project(cam, pt):
    c = rot(*cam[3:6]).T @ (np.array(pt) - cam[:3])
    z = -c[2]
    if z < .05: z = .05
    return np.array([CX + cam[6] * c[0] / z, CY - cam[6] * c[1] / z])
F0 = 800.
def unpack(v):
    d = dict(zip(names, v[:len(names)]))
    return d, v[len(names):].reshape(len(photos), 7)
def resid(v, detail=False):
    d, cams = unpack(v); out = []; rep = {}
    for k, (g, w) in D.items(): out.append((d[k] - g) / w * .5)
    for name, cam in zip(photos, cams):
        errs = []
        for pt, px in P[name][1]:
            if px is None: continue
            e = project(cam, [val(q, d) for q in pt]) - px
            errs.append(e if detail else 0); out += list(e / 6)
        out += [cam[4] / 2, cam[5] / 1, (cam[6] - d['lens']) / 4]
        rep[name] = errs
    return rep if detail else np.array(out)
if __name__ == '__main__':
    d0 = {k: g for k, (g, _) in D.items()}
    v0 = [g for g, _ in D.values()]
    for name in photos:
        x, y, z, yaw = P[name][0]
        # the guess above is written clockwise from the back wall; Three.js turns the other way
        v0 += [x, val(y, d0), z, {'through': 160, 'living': 215, 'dining': -35, 'kitchen': -20, 'bed1': -35, 'bed2': 215, 'bed3': 145, 'hall': 25, 'landing': 40}[name], 0, 0, F0]
    s = least_squares(resid, v0, loss='soft_l1', x_scale='jac', max_nfev=3000)
    d, cams = unpack(s.x)
    J = s.jac; cov = np.linalg.pinv(J.T @ J)
    for i, k in enumerate(names): print(f'{k:9s} {d[k]:6.3f}  ±{np.sqrt(cov[i, i]):.3f}')
    for (n, e), cam in zip(resid(s.x, True).items(), cams):
        print(f'{n:8s} cam {np.round(cam, 2)}  px error: median {np.median(np.hypot(*np.array(e).T)):.1f}  each (right, down):', ' '.join(f'{a:.0f},{b:.0f}' for a, b in e))
    here = os.path.dirname(os.path.abspath(__file__))
    json.dump({'size': [W, H], 'heights': {k: round(v, 3) for k, v in d.items()},
               'cameras': {n: dict(at=[round(float(x), 3) for x in c[:3]], yaw=round(float(c[3]), 2), pitch=round(float(c[4]), 2), roll=round(float(c[5]), 2), f=round(float(c[6]), 1)) for n, c in zip(photos, cams)}},
              open(os.path.join(here, 'cameras.json'), 'w'), indent=1)
