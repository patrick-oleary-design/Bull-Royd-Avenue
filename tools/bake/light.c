/* The light in the house: sun (or moon), sky, lamps, and everything they bounce off.
 * Reads the scene bake.mjs wrote, works out how much light lands on each texel,
 * writes it back. First the sun, then the bounces, one pass at a time: each
 * texel looks round, and wherever it looks it sees the light the last pass
 * left there. That's far less grainy than following every ray to its end.
 *   cc -O3 -march=native -ffast-math light.c -o light -lm -lpthread
 *   ./light scene.bin light.bin [samples]                                       */
#include <math.h>
#include <pthread.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
typedef struct { float x, y, z; } V;
static inline V v(float x, float y, float z) { V r = {x, y, z}; return r; }
static inline V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline V sub(V a, V b) { return v(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline V mul(V a, float s) { return v(a.x * s, a.y * s, a.z * s); }
static inline V had(V a, V b) { return v(a.x * b.x, a.y * b.y, a.z * b.z); }
static inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V cross(V a, V b) { return v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline V unit(V a) { return mul(a, 1.f / sqrtf(dot(a, a))); }
typedef struct { V a, e1, e2, n, col; float uv[6]; } Tri;
typedef struct { V lo, hi; int left, count; } Node;
static Tri *T; static Node *N; static int nt, nn = 1; static int *I; static V *C;
typedef struct { V p, n, du, dv; } Tex;
static Tex *X; static int nx, spp; static V sun, sunCol, skyLo, skyHi, glow; static int nextRow;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static void bound(Node *n) {
  n->lo = v(1e9, 1e9, 1e9); n->hi = v(-1e9, -1e9, -1e9);
  for (int i = 0; i < n->count; i++) { Tri *t = &T[I[n->left + i]]; V p[3] = {t->a, add(t->a, t->e1), add(t->a, t->e2)};
    for (int k = 0; k < 3; k++) { n->lo = v(fminf(n->lo.x, p[k].x), fminf(n->lo.y, p[k].y), fminf(n->lo.z, p[k].z)); n->hi = v(fmaxf(n->hi.x, p[k].x), fmaxf(n->hi.y, p[k].y), fmaxf(n->hi.z, p[k].z)); } }
}
static float ax(V a, int k) { return k == 0 ? a.x : k == 1 ? a.y : a.z; }
static float area(V lo, V hi) { V d = sub(hi, lo); return d.x < 0 ? 0 : d.x * d.y + d.y * d.z + d.z * d.x; }
static void split(int id) {
  Node *n = &N[id]; if (n->count <= 2) return;
  float best = area(n->lo, n->hi) * n->count, cut = 0; int axis = -1;
  for (int k = 0; k < 3; k++) {
    float lo = 1e9, hi = -1e9; for (int i = 0; i < n->count; i++) { float c = ax(C[I[n->left + i]], k); lo = fminf(lo, c); hi = fmaxf(hi, c); }
    if (hi - lo < 1e-5) continue;
    for (int b = 1; b < 12; b++) { float at = lo + (hi - lo) * b / 12; Node l = {{1e9,1e9,1e9},{-1e9,-1e9,-1e9},0,0}, r = l;
      for (int i = 0; i < n->count; i++) { int q = I[n->left + i]; Tri *t = &T[q]; Node *s = ax(C[q], k) < at ? &l : &r; s->count++; V p[3] = {t->a, add(t->a, t->e1), add(t->a, t->e2)};
        for (int j = 0; j < 3; j++) { s->lo = v(fminf(s->lo.x, p[j].x), fminf(s->lo.y, p[j].y), fminf(s->lo.z, p[j].z)); s->hi = v(fmaxf(s->hi.x, p[j].x), fmaxf(s->hi.y, p[j].y), fmaxf(s->hi.z, p[j].z)); } }
      if (!l.count || !r.count) continue;
      float c = area(l.lo, l.hi) * l.count + area(r.lo, r.hi) * r.count; if (c < best) { best = c; axis = k; cut = at; } } }
  if (axis < 0) return;
  int i = n->left, j = i + n->count - 1; while (i <= j) { if (ax(C[I[i]], axis) < cut) i++; else { int t = I[i]; I[i] = I[j]; I[j--] = t; } }
  int l = nn; nn += 2; N[l].left = n->left; N[l].count = i - n->left; N[l + 1].left = i; N[l + 1].count = n->count - N[l].count; n->left = l; n->count = 0;
  bound(&N[l]); bound(&N[l + 1]); split(l); split(l + 1);
}
static inline float hitbox(Node *n, V o, V inv, float far) {
  float a = (n->lo.x - o.x) * inv.x, b = (n->hi.x - o.x) * inv.x, lo = fminf(a, b), hi = fmaxf(a, b);
  a = (n->lo.y - o.y) * inv.y; b = (n->hi.y - o.y) * inv.y; lo = fmaxf(lo, fminf(a, b)); hi = fminf(hi, fmaxf(a, b));
  a = (n->lo.z - o.z) * inv.z; b = (n->hi.z - o.z) * inv.z; lo = fmaxf(lo, fminf(a, b)); hi = fminf(hi, fmaxf(a, b));
  return hi >= fmaxf(lo, 0) && lo < far ? lo : 1e30f;
}
static __thread float hu, hv;
static int trace(V o, V d, float *far, int any) {
  V inv = v(1 / (fabsf(d.x) < 1e-9f ? 1e-9f : d.x), 1 / (fabsf(d.y) < 1e-9f ? 1e-9f : d.y), 1 / (fabsf(d.z) < 1e-9f ? 1e-9f : d.z));
  int st[64], sp = 0, hit = -1, cur = 0; if (hitbox(&N[0], o, inv, *far) > 1e29f) return -1;
  for (;;) { Node *n = &N[cur];
    if (n->count) { for (int i = 0; i < n->count; i++) { int q = I[n->left + i]; Tri *t = &T[q]; V p = cross(d, t->e2); float det = dot(t->e1, p); if (fabsf(det) < 1e-12f) continue;
        float f = 1 / det; V s = sub(o, t->a); float u = f * dot(s, p); if (u < 0 || u > 1) continue; V r = cross(s, t->e1); float w = f * dot(d, r); if (w < 0 || u + w > 1) continue;
        float k = f * dot(t->e2, r); if (k > 1e-5f && k < *far) { *far = k; hit = q; hu = u; hv = w; if (any) return q; } }
      if (!sp) break; cur = st[--sp]; continue; }
    int a = n->left, b = a + 1; float da = hitbox(&N[a], o, inv, *far), db = hitbox(&N[b], o, inv, *far);
    if (da > db) { float t = da; da = db; db = t; int i = a; a = b; b = i; }
    if (da > 1e29f) { if (!sp) break; cur = st[--sp]; } else { cur = a; if (db < 1e29f) st[sp++] = b; } }
  return hit;
}
static inline float rnd(uint64_t *s) { *s ^= *s << 13; *s ^= *s >> 7; *s ^= *s << 17; return (float)(*s >> 40) * (1.f / 16777216.f); }
static V around(V n, float a, float r) { V t = fabsf(n.y) < .9f ? unit(cross(n, v(0, 1, 0))) : v(1, 0, 0), b = cross(n, t); if (fabsf(n.y) >= .9f) { t = unit(cross(b, n)); }
  float z = sqrtf(fmaxf(0, 1 - r * r)); return unit(add(add(mul(t, cosf(a) * r), mul(b, sinf(a) * r)), mul(n, z))); }
static V sky(V d) { float t = fmaxf(0, d.y); t = sqrtf(t); float g = dot(d, sun); g = g > 0 ? g * g : 0; g = g * g * g; return add(add(mul(skyLo, 1 - t), mul(skyHi, t)), mul(glow, g)); }
static float lit(V p, V n, uint64_t *s) { float c = dot(n, sun); if (c <= 0) return 0; V d = around(sun, 6.2831853f * rnd(s), .02f * sqrtf(rnd(s))); float f = 1e9; return trace(p, d, &f, 1) < 0 ? c : 0; }
static int *where, *chart, W, H, pass, passes; static V *E, *B, *L; typedef struct { V p; float r; V col, n; } Lamp; static Lamp *bulb; static int bulbs; static uint8_t *good, *real; static float *direct, *first;
static void *work(void *arg) { (void)arg;
  for (;;) { pthread_mutex_lock(&lock); int from = nextRow; nextRow += 512; pthread_mutex_unlock(&lock); if (from >= nx) return 0;
    for (int i = from; i < nx && i < from + 512; i++) { Tex *x = &X[i]; uint64_t s = 88172645463325252ull ^ ((uint64_t)(i + 1) * 0x9E3779B97F4A7C15ull) ^ ((uint64_t)pass << 40); for (int k = 0; k < 4; k++) rnd(&s);
      if (x->n.x > 15) continue; /* not there this time */
      int rough = x->n.y > 5; /* only here for what bounces off it: nobody's going to keep it */
      int bounce = x->n.x < 5; V n = x->n; if (rough) n.y -= 10; if (!bounce) n.x -= 10; /* bake.mjs adds 10 where the bounced light can be filled in from the neighbours */
      V o = add(x->p, mul(n, .0012f)); int at = where[i];
      if (pass == -3) { V sum = v(0, 0, 0); /* each lamp, a soft-edged ball of light */
        for (int j = 0; j < bulbs; j++) { Lamp *b = &bulb[j]; V to = sub(b->p, o); float d2 = dot(to, to), d = sqrtf(d2), c = dot(n, to) / d; if (c <= 0) continue; if (dot(b->n, b->n) > .5f) { c *= fmaxf(0, -dot(b->n, to) / d); }
          float k = c / fmaxf(d2, .01f); if (k * fmaxf(b->col.x, fmaxf(b->col.y, b->col.z)) < 3e-4f) continue; int m = rough ? 6 : 20, seen = 0; float jx = rnd(&s), jy = rnd(&s);
          for (int q = 0; q < m; q++) { float z = 1 - 2 * (q + .5f) / m, a = 6.2831853f * fmodf(q * .61803399f + jx, 1), r = sqrtf(1 - z * z), R = b->r * cbrtf(fmodf(q * .7548777f + jy, 1)); V t = sub(add(b->p, v(cosf(a) * r * R, z * R, sinf(a) * r * R)), o); float f = .999f; if (trace(o, t, &f, 1) < 0) seen++; }
          sum = add(sum, mul(b->col, k * seen / m)); }
        L[at] = sum; continue; }
      if (pass < 0) { float c = dot(n, sun); if (c <= 0) continue;
        if (pass == -2) { float all = 0; /* nine looks at the sun, a little wider than the texel */
          for (int k = 0; k < 9; k++) { V p = add(o, add(mul(x->du, (k % 3 - 1) * 1.2f), mul(x->dv, (k / 3 - 1) * 1.2f))); all += lit(p, n, &s); }
          direct[at] = all / 9; continue; }
        if (rough) continue;
        /* near the edge of a shadow, look again, properly: the eye is very good at edges */
        int px = at % W, py = at / W, edge = 0; for (int dy = -3; dy <= 3 && !edge; dy++) for (int dx = -3; dx <= 3; dx++) { int u = px + dx, w = py + dy; if (u < 0 || w < 0 || u >= W || w >= H || chart[w * W + u] != chart[at] || !real[w * W + u]) continue; float q = first[w * W + u] / c; if (q > .002f && q < .998f) { edge = 1; break; } if (fabsf(first[w * W + u] - first[at]) > c * .01f) { edge = 1; break; } }
        if (!edge) continue; float all = 0; int m = spp < 40 ? 40 : 220; float jx = rnd(&s), jy = rnd(&s);
        for (int k = 0; k < m; k++) { float a = fmodf(jx + k * .7548776662f, 1) + rnd(&s) * .02f, b = fmodf(jy + k * .5698402910f, 1) + rnd(&s) * .02f; V p = add(o, add(mul(x->du, (a - .5f) * 2.2f), mul(x->dv, (b - .5f) * 2.2f))); all += lit(p, n, &s); }
        direct[at] = all / m; continue; }
      if (!bounce || (rough && pass == passes - 1)) continue;
      int rays = rough ? 14 : pass == passes - 1 ? spp : spp / 4 > 48 ? spp / 4 : spp < 48 ? spp : 48, back = 0; V sum = v(0, 0, 0); float jx = rnd(&s), jy = rnd(&s);
      for (int k = 0; k < rays; k++) { V d = around(n, 6.2831853f * fmodf(k * .61803399f + jy, 1), sqrtf(fmodf((k + .5f) / rays + jx, 1))); float f = 1e9; int q = trace(o, d, &f, 0);
        if (q < 0) { sum = add(sum, sky(d)); continue; } Tri *t = &T[q]; if (dot(t->n, d) > 0) { back++; continue; }
        int px = (int)(t->uv[0] * (1 - hu - hv) + t->uv[2] * hu + t->uv[4] * hv), py = (int)(t->uv[1] * (1 - hu - hv) + t->uv[3] * hu + t->uv[5] * hv);
        if (px < 0) px = 0; if (py < 0) py = 0; if (px >= W) px = W - 1; if (py >= H) py = H - 1; sum = add(sum, had(E[py * W + px], mul(t->col, 1 / 3.14159265f))); }
      B[at] = mul(sum, 3.14159265f / rays); good[at] = back > rays * .35f ? 0 : 1; } }
}
static void run(void) { int cores = (int)sysconf(_SC_NPROCESSORS_ONLN); if (cores < 1) cores = 1; if (cores > 32) cores = 32; pthread_t h[32]; nextRow = 0; for (int i = 0; i < cores; i++) pthread_create(&h[i], 0, work, 0); for (int i = 0; i < cores; i++) pthread_join(h[i], 0); }
int main(int c, char **a) {
  FILE *f = fopen(a[1], "rb"); int head[4]; float env[15]; if (!f || fread(head, 4, 4, f) != 4 || fread(env, 4, 15, f) != 15) return 1;
  nt = head[0]; nx = head[1]; W = head[2]; H = head[3]; spp = c > 3 ? atoi(a[3]) : 256; passes = spp < 40 ? 3 : 6;
  sun = unit(v(env[0], env[1], env[2])); sunCol = v(env[3], env[4], env[5]); skyLo = v(env[6], env[7], env[8]); skyHi = v(env[9], env[10], env[11]); glow = v(env[12], env[13], env[14]);
  if (fread(&bulbs, 4, 1, f) != 1) return 1; bulb = malloc(sizeof(Lamp) * (bulbs + 1)); if (fread(bulb, sizeof(Lamp), bulbs, f) != (size_t)bulbs) return 1;
  T = malloc(sizeof(Tri) * nt); I = malloc(4 * nt); C = malloc(sizeof(V) * nt); N = calloc(nt * 2 + 2, sizeof(Node)); X = malloc(sizeof(Tex) * nx); where = malloc(4 * nx); int px = W * H; chart = malloc(4 * px);
  E = calloc(px, sizeof(V)); B = calloc(px, sizeof(V)); L = calloc(px, sizeof(V)); good = calloc(px, 1); direct = calloc(px, 4);
  for (int i = 0; i < nt; i++) { float r[18]; if (fread(r, 4, 18, f) != 18) return 1; V p = v(r[0], r[1], r[2]), q = v(r[3], r[4], r[5]), s = v(r[6], r[7], r[8]); T[i].a = p; T[i].e1 = sub(q, p); T[i].e2 = sub(s, p); T[i].n = unit(cross(T[i].e1, T[i].e2)); T[i].col = v(r[9], r[10], r[11]); memcpy(T[i].uv, r + 12, 24); I[i] = i; C[i] = mul(add(p, add(q, s)), 1 / 3.f); }
  if (fread(X, sizeof(Tex), nx, f) != (size_t)nx || fread(where, 4, nx, f) != (size_t)nx || fread(chart, 4, px, f) != (size_t)px) return 1; fclose(f);
  N[0].left = 0; N[0].count = nt; bound(&N[0]); split(0);
  real = calloc(px, 1); for (int i = 0; i < nx; i++) real[where[i]] = 1;
  first = calloc(px, 4); pass = -3; if (bulbs) run(); pass = -2; run(); memcpy(first, direct, 4 * px); pass = -1; run();
  uint8_t *g2 = malloc(px); V *b2 = malloc(sizeof(V) * px);
  for (pass = 0; pass < passes; pass++) { run(); if (pass == passes - 1) break;
    /* fill the gaps from the same patch, soften, and add the sun back: that's what the next pass sees */
    memcpy(g2, good, px); memcpy(b2, B, sizeof(V) * px);
    for (int r = 0; r < 6; r++) { uint8_t *g3 = malloc(px); memcpy(g3, g2, px);
      for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { int i = y * W + x; if (chart[i] < 0 || (g2[i] && r != 1)) continue; V s = v(0, 0, 0); int m = 0;
        for (int dy = -1; dy <= 1; dy++) for (int dx = -1; dx <= 1; dx++) { int u = x + dx, w = y + dy; if (u < 0 || w < 0 || u >= W || w >= H) continue; int j = w * W + u; if (chart[j] == chart[i] && g2[j]) { s = add(s, b2[j]); m++; } }
        if (m) { E[i] = mul(s, 1.f / m); g3[i] = 1; } }
      for (int i = 0; i < px; i++) if (chart[i] >= 0 && g3[i] && (!g2[i] || r == 1)) b2[i] = E[i];
      memcpy(g2, g3, px); free(g3); }
    for (int i = 0; i < px; i++) E[i] = chart[i] < 0 ? v(0, 0, 0) : add(add(b2[i], L[i]), mul(sunCol, direct[i])); }
  f = fopen(a[2], "wb"); for (int i = 0; i < px; i++) { float o[8] = {B[i].x, B[i].y, B[i].z, direct[i], good[i], L[i].x, L[i].y, L[i].z}; fwrite(o, 4, 8, f); } fclose(f); return 0;
}
