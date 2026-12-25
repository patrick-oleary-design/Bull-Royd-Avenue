"""The same trick from outside: eaves, ridge, gable, ground and step heights. Run solve.py first."""
import json, os, sys
import numpy as np
from scipy.optimize import least_squares
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from solve import project, val
F1 = 2.78
D = {'gf': (-.5, .3), 'gb': (-.6, .3), 'eave': (5.0, .4), 'apex': (6.2, .6), 'ridge': (7.8, .8), 'rx': (3.5, .6), 'plinth': (-.05, .2),
     'doorh': (2.05, .1), 'canopy': (2.3, .3), 'cw0': (.28, .15), 'cw1': (.82, .15), 'cws': (1.3, .4), 'cwh': (1.95, .3),
     'b1s': (.74, .1), 'b1h': (2.0, .2), 'rx0': (3.38, .1), 'rx1': (4.94, .1), 'b2h': (1.95, .1), 'b3h': (1.87, .1), 'chim': (8.8, 1.), 'eo': (.35, .15), 'canz': (.45, .2)}
P = {
 'front': ((-.6, 1.0, 13.5, 20), [
   ((-.22, 'gf', 7.64), (425, 1105)), ((2.41, 0, 7.64), (928, 985)), ((-.22, 'eave', 7.64), (508, 150)), ((2.41, 'eave', 7.64), (945, 240)), ((1.10, 'apex', 7.64), (757, 14)),
   ((.53, F'{F1}+.66', 7.60), (640, 403)), ((1.57, F'{F1}+.66', 7.60), (825, 433)), ((.53, F'{F1}+b3h', 7.60), (650, 212)), ((1.57, F'{F1}+b3h', 7.60), (832, 255)),
   ((3.44, F'{F1}+.65', 7.19), (1035, 490)), ((5.04, F'{F1}+.65', 7.19), (1195, 508)), ((3.44, F'{F1}+b2h', 7.19), (1037, 337)), ((5.04, F'{F1}+b2h', 7.19), (1197, 374)),
   ((1.27, 0, 7.60), (712, 1000)), ((2.06, 0, 7.60), (862, 992)), ((1.27, 'doorh', 7.60), (722, 655)), ((2.06, 'doorh', 7.60), (868, 664)),
   (('cw0', 'cws', 7.60), (543, 742)), (('cw1', 'cws', 7.60), (634, 742)), (('cw0', 'cwh', 7.60), (548, 638)), (('cw1', 'cwh', 7.60), (636, 642)),
   ((-.10, 'canopy', '7.64+canz'), (505, 588)), ((2.36, 'canopy', '7.64+canz'), (940, 630)), ((-.22, 'plinth', 7.64), (437, 1008)),
 ]),
 'back': ((1.0, 1.0, -9.5, 160), [
   ((1.62, 1.02, -.18), (1047, 681)), ((.63, 1.02, -.18), (1170, 681)), ((1.62, 1.99, -.18), (1047, 575)), ((.63, 1.99, -.18), (1168, 575)),
   (('rx1', .70, -.18), (718, 704)), (('rx0', .70, -.18), (868, 706)), (('rx1', 2.04, -.18), (720, 578)), (('rx0', 2.04, -.18), (868, 578)),
   (('rx1', F'{F1}+b1s', -.18), (716, 423)), (('rx0', F'{F1}+b1s', -.18), (868, 415)), (('rx1', F'{F1}+b1h', -.18), (720, 308)), (('rx0', F'{F1}+b1h', -.18), (868, 294)),
   ((-.22, 'gb', -.22), (1278, 845)), ((-.22, 'eave', -.22), (1266, 232)), (('-.22-eo', 'eave', '-.22-eo'), (1320, 206)), (('rx', 'ridge', 3.5), (905, 190)),
   ((6.0, 'chim', 3.5), (745, 100)),
 ]),
}
names, photos = list(D), list(P)
def resid(v, detail=False):
    d = dict(zip(names, v)); cams = v[len(names):].reshape(len(photos), 7); out = [(d[k] - g) / w * .5 for k, (g, w) in D.items()]; rep = {}
    for n, c in zip(photos, cams):
        es = [project(c, [val(q, d) for q in pt]) - px for pt, px in P[n][1]]
        rep[n] = es; out += list(np.concatenate(es) / 6) + [c[4] / 10, c[5] / 2, (c[6] - 860) / 60]
    return rep if detail else np.array(out)
v0 = [g for g, _ in D.values()] + [-.6, 1., 13.5, -18, 5, 0, 860] + [1.5, 1., -9.5, 200, 0, 0, 860]
s = least_squares(resid, v0, loss='soft_l1', x_scale='jac', max_nfev=3000)
cov = np.linalg.pinv(s.jac.T @ s.jac)
for i, k in enumerate(names): print(f'{k:7s} {s.x[i]:6.3f} ±{cov[i, i] ** .5:.3f}')
cams = s.x[len(names):].reshape(-1, 7)
for (n, e), c in zip(resid(s.x, True).items(), cams): print(n, np.round(c, 2), ' '.join(f'{a:.0f},{b:.0f}' for a, b in e))
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cameras.json'); j = json.load(open(p))
j['outside'] = {k: round(float(x), 3) for k, x in zip(names, s.x)}
for n, c in zip(photos, cams): j['cameras'][n] = dict(at=[round(float(x), 3) for x in c[:3]], yaw=round(float(c[3]), 2), pitch=round(float(c[4]), 2), roll=round(float(c[5]), 2), f=round(float(c[6]), 1))
json.dump(j, open(p, 'w'), indent=1)
