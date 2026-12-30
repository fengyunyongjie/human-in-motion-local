/*! Human in Motion. (c) 2026 @eichiyorozu. All rights reserved.
Terms of use: https://human-in-motion.ai/terms.html
You may not copy, change, re-upload or sell our parts of the page: the code, the 3D body, the clothes, the hair, the pictures and the motion data. You may not take them out of the page to use them in another product, or to train an AI model, and you may not remove the credits or the license notes.
Parts made by others keep their own licenses, and those licenses win over these terms: see Credits on the page and licenses/. The muscle and bone shapes and the soft body data are CC BY-SA 4.0: licenses/muscles-and-bones.txt */
/**
 * Main application entry point.
 *
 * This module creates the Three.js scene, loads body and motion assets, wires
 * the controls, and drives the render/update loop. The original short local
 * identifiers are preserved so the downloaded bundle keeps the same runtime
 * behavior; the file is formatted and documented for source-level reading.
 */
import { b as si, c as ii, e as li } from "./part-YGWLDYU4.js";
import {
  a as Fe,
  b as va,
  c as ei,
  d as ni,
  e as xa,
  f as oi,
  g as so,
  h as ga,
  i as ya,
  j as ai,
  k as Fn,
  l as ri,
} from "./part-PKHAJ34E.js";
import {
  a as $,
  b as q,
  c as rt,
  d as It,
  e as Jt,
  f as ti,
  g as Gt,
  h as mt,
  i as te,
} from "./part-BX47ENXK.js";
var oc = async (r) =>
  new Uint8Array(
    await new Response(
      new Blob([r])
        .stream()
        .pipeThrough(new DecompressionStream("deflate-raw")),
    ).arrayBuffer(),
  );
async function wr({ size: r, list: t, same: e = [] }, n) {
  let a = new ArrayBuffer(r),
    o = new Uint8Array(a),
    s = 0,
    i = t.map((c) => {
      let f = n.subarray(s, s + c[5]);
      return ((s += c[5]), oc(f));
    });
  for (let [c, [f, l, h, u, m, , v, w, p = 0]] of t.entries()) {
    let d = await i[c],
      M = f === "q2" ? 2 : +f[1];
    if (p > 1) {
      ac(d, o.subarray(l, l + h), u, p, w);
      continue;
    }
    if (p) {
      let x = new Uint8Array(d.length),
        b = h / u;
      for (let y = 0, F = 0; y < M; y++)
        for (let O = 0; O < u; O++)
          for (let z = 0, S = y * h + O; z < b; z++, S += u) x[S] = d[F++];
      d = x;
    }
    if (M === 1 && !m) {
      o.set(d, l);
      continue;
    }
    let k =
        M === 1
          ? new Uint8Array(h)
          : M === 2
            ? new Uint16Array(h)
            : new Uint32Array(h),
      g = 2 * h,
      A = 3 * h;
    if (M === 1)
      for (let x = 0; x < h; x++) {
        let b = d[x];
        k[x] = ((b >>> 1) ^ -(b & 1)) + (x < u ? 0 : k[x - u]);
      }
    else if (M === 2)
      if (m)
        for (let x = 0; x < h; x++) {
          let b = d[x] | (d[h + x] << 8);
          k[x] = ((b >>> 1) ^ -(b & 1)) + (x < u ? 0 : k[x - u]);
        }
      else for (let x = 0; x < h; x++) k[x] = d[x] | (d[h + x] << 8);
    else if (m)
      for (let x = 0; x < h; x++) {
        let b = d[x] | (d[h + x] << 8) | (d[g + x] << 16) | (d[A + x] << 24);
        k[x] = ((b >>> 1) ^ -(b & 1)) + (x < u ? 0 : k[x - u]);
      }
    else
      for (let x = 0; x < h; x++)
        k[x] = d[x] | (d[h + x] << 8) | (d[g + x] << 16) | (d[A + x] << 24);
    for (let x = 1; x < m; x++) for (let b = u; b < h; b++) k[b] += k[b - u];
    if (f === "q2") {
      let x = new Float32Array(h);
      for (let b = 0; b < h; b++) x[b] = v + w * k[b];
      o.set(new Uint8Array(x.buffer), l);
    } else o.set(new Uint8Array(k.buffer), l);
  }
  for (let { to: c, n: f, idx: l, from: h, skip: u } of e) {
    let m = new Uint32Array(a, c, f),
      v = new Uint32Array(a, l[0], l[1]),
      w = new Uint32Array(a, h[0], h[1]),
      p = 0,
      d = 0;
    for (let M = 0; M < f; M += 3)
      if (!(m[M] | m[M + 1] | m[M + 2])) {
        for (; d < u.length && u[d][0] === p; ) p += u[d++][1];
        for (let k = 0; k < 3; k++) m[M + k] = w[v[3 * p + k]];
        p++;
      }
  }
  return a;
}
function ac(r, t, e, n, a) {
  let o = t.length / e;
  for (let s = 0; s < e; s++)
    for (let i = s, c = s * o; i < t.length; i += e, c++) {
      let f = i % n >= e,
        l = f ? t[i - e] : i >= n ? t[i - n] : 128,
        h = i >= n ? t[i - n] : l,
        u = f && i >= n ? t[i - n - e] : h,
        m = r[c],
        v =
          (u >= l && u >= h
            ? Math.min(l, h)
            : u <= l && u <= h
              ? Math.max(l, h)
              : l + h - u) +
          ((m >>> 1) ^ -(m & 1)) * a;
      t[i] = a === 1 ? v : v < 0 ? 0 : v > 255 ? 255 : v;
    }
}
var rc = (r) => {
  if (r.toBase64) return r.toBase64();
  let t = "";
  for (let e = 0; e < r.length; e += 32768)
    t += String.fromCharCode.apply(null, r.subarray(e, e + 32768));
  return btoa(t);
};
async function ci(r, t) {
  let e = await wr(r, t),
    n = (a, o) =>
      typeof o == "string" && o[0] === ""
        ? (([s, i]) => rc(new Uint8Array(e, s, i)))(r.segs[+o.slice(1)])
        : o;
  return JSON.stringify(r.json, n);
}
var kr = async (r) => {
    for (let t = 0; ; t++)
      try {
        return await r();
      } catch (e) {
        if (t === 2) throw e;
        await new Promise((n) => setTimeout(n, 700 << t));
      }
  },
  io = { n: 0 },
  sc = globalThis.fetch.bind(globalThis),
  Ar = (r) => new URL(r?.url ?? r, document.baseURI).href,
  hi = (r) => /\.(bin|clip)$/.test(r),
  fi = (r, t) =>
    kr(async () => {
      let e = await sc(r, t);
      if (e.status > 499 || e.status === 429)
        throw new Error(Ar(r).split("/").pop() + " " + e.status);
      if (!e.ok || !e.body) return e;
      let n = e.body.getReader(),
        a = [],
        o = 0;
      try {
        for (;;) {
          let { done: s, value: i } = await n.read();
          if (s) break;
          (a.push(i), (o += i.length), (io.n += i.length));
        }
      } catch (s) {
        throw ((io.n -= o), s);
      }
      return new Response(new Blob(a), {
        status: e.status,
        headers: e.headers,
      });
    }),
  Mr = new Map(),
  prefetchAssets = (r) => {
    for (let t of r) {
      let e = Ar(hi(t) ? t + ".json" : t);
      Mr.set(
        e,
        fi(e, { priority: "low" }).catch(() => null),
      );
    }
  },
  br = async (r, t) => {
    let e = Ar(r),
      n = Mr.get(e);
    return (Mr.delete(e), (await n) ?? fi(r, t));
  },
  ic = (r) => {
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64(r);
    let t = atob(r),
      e = new Uint8Array(t.length);
    for (let n = 0; n < e.length; n++) e[n] = t.charCodeAt(n);
    return e;
  };
globalThis.fetch = async (r, t) => {
  let e = String(r?.url ?? r),
    n = hi(e);
  if (!n && !/face_v\d+\.json$/.test(e)) return br(r, t);
  let a = await br(n ? e + ".json" : e, t);
  if (!a.ok) return n ? br(r, t) : a;
  let o = await a.json(),
    s = Array.isArray(o) && o[0];
  if (!s) return new Response(JSON.stringify(o));
  let i = ic(s.base64);
  return new Response(
    s.head ? (s.head.json ? await ci(s.head, i) : await wr(s.head, i)) : i,
    { status: 200 },
  );
};
import * as G0 from "three";
function di(r, t) {
  let e = (o, s) => (s ? new o(t, ...s) : new o(0)),
    n = (o) => o.map((s, i) => (i % 3 ? -s : s)),
    a = [];
  for (let o of r) {
    let s = e(Uint32Array, o.verts),
      i = a[o.mirror ?? o.at];
    if (o.mirror === void 0) {
      a.push({
        ...(i && {
          joint: i.joint,
          centers: i.centers,
          eps: i.eps,
          lo: i.lo,
          hi: i.hi,
        }),
        ...o,
        verts: s,
        delta: e(Int16Array, o.delta),
        fine: e(Int8Array, o.fine),
      });
      continue;
    }
    let c = a.find((l) => l.of?.centers && l.of.centers === i.centers),
      f = {
        ...i,
        joint: [i.joint].flat().map((l) => l.replace("left", "right")),
        verts: s,
        flip: !0,
        of: i,
      };
    for (let l of ["axis", "twist"]) i[l] && (f[l] = n(i[l]));
    (i.centers &&
      ((f.centers = c?.centers ?? n(i.centers)),
      (f.lo = i.lo.map((l, h) => (h % 3 ? -i.hi[h] : l))),
      (f.hi = i.hi.map((l, h) => (h % 3 ? -i.lo[h] : l)))),
      a.push(f));
  }
  return a;
}
function mi([r, t, e, n]) {
  n < 0 && ((r = -r), (t = -t), (e = -e), (n = -n));
  let a = Math.hypot(r, t, e),
    o = a < 1e-12 ? 2 : (2 * Math.atan2(a, n)) / a;
  return [r * o, t * o, e * o];
}
function lc([r, t, e, n], a) {
  let o = r * a[0] + t * a[1] + e * a[2],
    s = Math.hypot(o, n) || 1,
    i = n / s,
    c = -o / s;
  return [
    i * r + n * c * a[0] + c * (a[1] * e - a[2] * t),
    i * t + n * c * a[1] + c * (a[2] * r - a[0] * e),
    i * e + n * c * a[2] + c * (a[0] * t - a[1] * r),
    i * n - c * o,
  ];
}
var vi = (r, t) => {
  let e = r.twist ? (n) => mi(lc(n, r.twist)) : mi;
  return typeof t[0] == "number" ? e(t) : t.flatMap((n) => e(n));
};
function zr(r, t) {
  let e = vi(r, t),
    n = e.length,
    a = r.centers.length / n,
    o = new Float64Array(a + 1),
    s = r.eps;
  for (let i = 0; i < n; i++) e[i] = Math.min(r.hi[i], Math.max(r.lo[i], e[i]));
  for (let i = 0; i < a; i++) {
    let c = s * s;
    for (let f = 0; f < n; f++) c += (e[f] - r.centers[n * i + f]) ** 2;
    o[i] = Math.sqrt(c) - s;
  }
  return ((o[a] = 1), o);
}
function xi(r, t, e = r.centers && zr(r, t)) {
  if (!r.axis && !r.centers) return [1];
  if (r.axis) {
    let i = vi(r, t),
      c = r.angles,
      f = c.length,
      l = new Float64Array(f),
      h = Math.min(
        c[f - 1],
        Math.max(
          c[0],
          ((i[0] * r.axis[0] + i[1] * r.axis[1] + i[2] * r.axis[2]) * 180) /
            Math.PI,
        ),
      ),
      u = 0;
    for (; u < f - 2 && c[u + 1] <= h; ) u++;
    let m = (h - c[u]) / (c[u + 1] - c[u]);
    return ((l[u] = 1 - m), (l[u + 1] = m), l);
  }
  let n = e.length,
    a = r.coef.length / n,
    o = new Float64Array(a),
    s = r.coef;
  for (let i = 0, c = 0; i < a; i++) {
    let f = 0;
    for (let l = 0; l < n; l++) f += s[c++] * e[l];
    o[i] = f;
  }
  return o;
}
var cc = 5e-6,
  pi = 2e-7,
  Oo = 256,
  wa = class {
    constructor(t, e, n = new Set(), a = null) {
      let o = t.length,
        s = new Int32Array(e),
        i = new Int32Array(e),
        c = new Map(),
        f = [[]],
        l = t.map((b, y) =>
          b.flip ? t.findIndex((F) => F.delta === b.delta && !F.flip) : y,
        ),
        h = new Set(l.filter((b, y) => b !== y));
      ((this.V = e),
        (this.pt = []),
        t.forEach((b, y) => {
          let { verts: F } = b,
            O = h.has(l[y]);
          for (let z = 0; z < F.length; z++) {
            let S = F[z],
              _ = s[S] * o + y,
              L = c.get(_);
            if (L === void 0) {
              let D = [...f[s[S]], y];
              (c.set(_, (L = f.length)),
                (D.twin = f[s[S]].twin || O),
                f.push(D));
            }
            (O && !f[s[S]].twin && (i[S] = z), (s[S] = L));
          }
        }));
      let u = new Map();
      for (let b = 0; b < e; b++)
        if (s[b]) {
          let y = 4 * s[b] + 2 * (a && !a[b] ? 1 : 0) + n.has(b);
          u.has(y) ? u.get(y).push(b) : u.set(y, [b]);
        }
      this.all = t.map((b) => {
        let y = Math.ceil((3 * b.verts.length) / 8) * 8,
          F = b.delta.length / y,
          O = F + (b.fine?.length ?? 0) / y,
          z = new Float64Array(O);
        for (let S = 0; S < O; S++) {
          let _ = S < F ? b.delta : b.fine,
            L = (S < F ? S : S - F) * y,
            D = 0;
          for (let U = L; U < L + y; U++) D = Math.max(D, Math.abs(_[U]));
          z[S] = S < F ? D : 256 * D;
        }
        return {
          c: b,
          m: y,
          K: O,
          ve: F,
          top: z,
          n: b.coef ? b.coef.length / O : 0,
          wide: (F + 1) >> 1,
          fine: (O - F + 1) >> 1,
          last: new Float64Array(O),
          big: 0,
          Ht: !0,
        };
      });
      let m = new Int32Array(e),
        v = t.map((b, y) => null),
        w = (b) => {
          let { verts: y } = t[b];
          for (let F = 0; F < y.length; F++) m[y[F]] = F;
        },
        p = new Map(),
        d = 0,
        M = 0,
        k = 0;
      for (let [b, y] of u) {
        let F = f[b >> 2],
          O = F.some((z) => t[z].flip) ? 1 : 0;
        F.twin && y.sort((z, S) => i[z] - i[S]);
        for (let z = 0; z < y.length; z += Oo) {
          let S = y.slice(z, z + Oo);
          for (; S.length % 4; ) S.push(S[S.length - 1]);
          let _ = {
            p: S,
            set: F,
            own: b & 1,
            flip: O,
            rest: (b >> 1) & 1,
            name:
              (b & 2 ? "b" : "a") +
              F.map((L) => l[L]).join() +
              (b & 1 ? "o" : " ") +
              z,
          };
          (this.pt.push(_), (k += S.length), (M += F.length));
        }
      }
      (this.pt.sort((b, y) =>
        b.name < y.name ? -1 : b.name > y.name ? 1 : b.flip - y.flip,
      ),
        (this.split = this.pt.filter((b) => !b.rest).length));
      let g = t.map(() => []);
      (this.pt.forEach((b, y) => {
        ((b.Vt = b.set.map((F) => {
          let O = { l: F, t: b, i: null, twin: null };
          return (g[F].push(O), O);
        })),
          (b.mate =
            y &&
            this.pt[y - 1].name === b.name &&
            b.flip &&
            !this.pt[y - 1].flip
              ? this.pt[y - 1]
              : null));
      }),
        g.forEach((b, y) => {
          w(y);
          for (let F of b) {
            let { p: O, mate: z } = F.t,
              S = (F.i = new Int32Array(O.length));
            for (let _ = 0; _ < O.length; _++) S[_] = m[O[_]];
          }
        }));
      for (let b of this.pt)
        for (let y of b.Vt) {
          let F = this.all[y.l],
            O =
              b.mate && t[y.l].flip
                ? b.mate.Vt.find((z) => z.l === l[y.l])
                : null;
          O && O.i.length === y.i.length && O.i.every((z, S) => z === y.i[S])
            ? (y.twin = O)
            : (d += b.p.length * (12 * F.wide + 6 * F.fine) + 64);
        }
      let A = new Set(),
        x = this.all.reduce(
          (b, y) =>
            y.n && !A.has(y.c.coef)
              ? (A.add(y.c.coef), b + y.K * ((y.n + 3) & -4) + 8)
              : b,
          0,
        );
      this.bytes =
        d +
        16 * k +
        24 * this.pt.length +
        12 * M +
        this.all.reduce((b, y) => b + 48 + 8 * (y.wide + y.fine), 0) +
        4 * x +
        24 * Oo +
        8192;
    }
    lay(t, e, n) {
      let a = t,
        { all: o, pt: s } = this,
        i = Int32Array;
      ((this.f = new WebAssembly.Instance(e, {
        env: { memory: a.memory },
      }).exports),
        (this.S = a.put(Float32Array, 3 * Oo)),
        (this.T = a.put(Float32Array, 3 * Oo)),
        (this.unit = 0));
      let c = s.reduce((g, A) => g + A.set.length, 0),
        f = s.reduce((g, A) => g + A.p.length, 0),
        l = (this.table = a.put(i, 6 * s.length)),
        h = a.put(i, 3 * c),
        u = a.put(i, f),
        m = a.put(Float32Array, 3 * f),
        v = (this.info = a.put(i, 4 * o.length));
      o.forEach((g, A) => {
        ((g.q = a.put(i, 2 * (g.wide + g.fine))),
          (v[4 * A + 3] = g.q.byteOffset));
      });
      let w = 0,
        p = 0,
        d = (g, A, x, b, y, F) => {
          let O = 0;
          for (let z = 0; z < x; z += 2) {
            let S = z * b,
              _ = z + 1 < x ? S + b : -1;
            for (let L = 0; L < y.length; L++)
              for (let D = 0, U = 3 * y[L]; D < 3; D++, U++) {
                let I = D ? 1 : F;
                ((g[O++] = I * A[S + U]), (g[O++] = _ < 0 ? 0 : I * A[_ + U]));
              }
          }
        };
      s.forEach((g, A) => {
        (l.set(
          [
            g.p.length,
            g.own + 2 * g.flip,
            u.byteOffset + 4 * p,
            m.byteOffset + 12 * p,
            h.byteOffset + 12 * w,
            h.byteOffset + 12 * (w + g.set.length),
          ],
          6 * A,
        ),
          g.p.forEach((x, b) => {
            u[p + b] = 12 * x;
            for (let y = 0; y < 3; y++) m[3 * (p + b) + y] = n[3 * x + y];
          }),
          (p += g.p.length));
        for (let x of g.Vt) {
          let { c: b, m: y, ve: F, K: O, wide: z, fine: S } = o[x.l],
            _ = 3 * g.p.length,
            L = !!b.flip == !!g.flip ? 1 : -1;
          (x.twin
            ? ((x.W = x.twin.W), (x.E = x.twin.E))
            : ((x.W = a.put(Int16Array, 2 * _ * z)),
              (x.E = a.put(Int8Array, 2 * _ * S)),
              d(x.W, b.delta, F, y, x.i, L),
              O > F && d(x.E, b.fine, O - F, y, x.i, L)),
            h.set(
              [v.byteOffset + 16 * x.l, x.W.byteOffset, x.E.byteOffset],
              3 * w++,
            ));
        }
      });
      let M = new Map(),
        k = 4;
      for (let g of o) {
        let {
            n: A,
            K: x,
            c: { coef: b },
          } = g,
          y = (A + 3) & -4;
        if (A) {
          if (((k = Math.max(k, y)), !M.has(b))) {
            let F = a.put(Float32Array, y * x);
            for (let O = 0; O < x; O++)
              for (let z = 0; z < A; z++) F[O * y + z] = b[O * A + z];
            M.set(b, F);
          }
          g.rows = M.get(b);
        }
      }
      ((this.x = a.put(Float32Array, k)),
        (this.y = a.put(Float32Array, Math.max(...o.map((g) => g.K)))),
        (this.pt = null),
        (this.ct = new Uint8Array(o.length)));
    }
    shares(t, e) {
      let n = this.all[t],
        { x: a, y: o } = this;
      return (
        a.fill(0, n.n),
        a.set(e),
        this.f.rows(n.K, n.n, n.rows.byteOffset, a.byteOffset, o.byteOffset),
        o
      );
    }
    Gt(t, e, n = 1) {
      let a = this.all[t],
        { K: o, top: s, last: i } = a,
        c = e ? a.c.scale * n : 0,
        f = 0;
      for (let l = 0; l < o; l++) f += Math.abs((c && e[l] * c) - i[l]) * s[l];
      if (f > cc) {
        let l = 0;
        for (let h = 0; h < o; h++)
          ((i[h] = c && e[h] * c), (l = Math.max(l, Math.abs(i[h]))));
        ((a.big = l), (a.Ht = !0));
      }
    }
    put(t, e) {
      let { all: n, info: a, table: o } = this,
        s = Math.max(
          n.reduce((c, f) => Math.max(c, f.big), 0) / 32767,
          0.15 / 2 ** 31,
        ),
        i = s === this.unit;
      return (
        (this.unit = s),
        n.forEach((c, f) => {
          if (((a[4 * f] = c.Ht), e && c.Ht && (this.ct[f] = 1), i && !c.Ht))
            return;
          c.Ht = !1;
          let { q: l, last: h, top: u, K: m, ve: v } = c,
            w = 0,
            p = (d, M) => {
              let k = w;
              for (let g = d; g < M; g += 2) {
                let A = h[g],
                  x = g + 1 < M ? h[g + 1] : 0;
                (Math.abs(A) * u[g] > pi ||
                  (x && Math.abs(x) * u[g + 1] > pi)) &&
                  ((l[w++] = (g - d) >> 1),
                  (l[w++] =
                    (Math.round(x / s) << 16) | (Math.round(A / s) & 65535)));
              }
              return (w - k) >> 1;
            };
          ((a[4 * f + 1] = p(0, v)), (a[4 * f + 2] = p(v, m)));
        }),
        this.f.lay(
          o.byteOffset,
          e ? o.byteOffset + 24 * this.split : o.byteOffset + o.byteLength,
          s,
          t,
          this.S.byteOffset,
          this.T.byteOffset,
        )
      );
    }
    rest(t) {
      let { info: e, table: n, ct: a } = this;
      (a.forEach((o, s) => {
        e[4 * s] = o;
      }),
        a.fill(0),
        this.f.lay(
          n.byteOffset + 24 * this.split,
          n.byteOffset + n.byteLength,
          this.unit,
          t,
          this.S.byteOffset,
          this.T.byteOffset,
        ));
    }
  };
var ba = {
    left_arm: "arm",
    right_arm: "arm",
    left_chest: "chest",
    right_chest: "chest",
    left_shank: "calf",
    right_shank: "calf",
    left_leg: "thigh",
    right_leg: "thigh",
    left_hip: "hip",
    right_hip: "hip",
  },
  hc = {
    arm: 0.022,
    chest: 0.04,
    hip: 0.032,
    thigh: 0.026,
    calf: 0.018,
    trunk: 0.026,
  },
  Ma = class {
    constructor(t, e, n, a) {
      let o = {
          f4: Float32Array,
          i2: Int16Array,
          u4: Uint32Array,
          i1: Int8Array,
        },
        s = ([L, D, U]) => new o[L](e, D, U),
        i = t.n,
        c = (L) => (L + 3) & -4,
        f = c(i),
        l = t.w,
        h = t.bones.length;
      ((this.groups = t.groups ?? []), (this.on = !1));
      let u = (L, D, U) => {
          let I = Array.from(L.verts.keys()).filter((W) => U(L.verts[W]) > 0),
            V = Math.ceil((3 * I.length) / 8) * 8,
            B = (W) => {
              let H = new W.constructor((W.length / L.m) * V);
              for (let t0 = 0; t0 < W.length / L.m; t0++)
                I.forEach((e0, o0) => {
                  let X = U(L.verts[e0]);
                  for (let Y = 0; Y < 3; Y++)
                    H[t0 * V + 3 * o0 + Y] = Math.round(
                      W[t0 * L.m + 3 * e0 + Y] * X,
                    );
                });
              return H;
            };
          return {
            ...L,
            name: D,
            m: V,
            at: I,
            delta: B(L.delta),
            fine: B(L.fine),
            verts: Uint32Array.from(I, (W) => L.verts[W]),
            tight: L.tight?.[ba[D]] ?? L.tight,
          };
        },
        m = t.blocks.map((L) => {
          let D = s(L.verts);
          return L.mirror
            ? { ...L, verts: D }
            : {
                ...L,
                verts: D,
                delta: s(L.delta),
                fine: L.fine ? s(L.fine) : new Int8Array(0),
                mix: s(L.mix),
              };
        }),
        v = (L) =>
          n && ba[L.name] === "thigh"
            ? [
                u(L, L.name.replace("leg", "hip"), n),
                u(L, L.name, (D) => 1 - n(D)),
              ]
            : [L],
        w = new Map(),
        p = m
          .flatMap((L) => {
            if (!L.mirror) {
              let D = v(L);
              return (w.set(L.name, D), D);
            }
            return w.get(L.mirror).map((D) => {
              let U = D.name.replace("left", "right");
              return {
                ...D,
                name: U,
                flip: !0,
                verts: D.at
                  ? Uint32Array.from(D.at, (I) => L.verts[I])
                  : L.verts,
                mix: D.mix.map((I, V) => I * t.par[V % i]),
                tight: L.tight?.[ba[U]] ?? L.tight,
              };
            });
          })
          .map((L) => {
            let D = Array.from({ length: i }, (W, H) => {
                let t0 = 0;
                for (let e0 = 0; e0 < L.K; e0++) t0 += L.mix[e0 * i + H] ** 2;
                return Math.sqrt(t0) / l[H];
              }),
              U = Math.max(...D),
              I = Uint16Array.from(D.keys()).filter((W) => D[W] > 0.01 * U),
              V = 0,
              B = 0;
            for (let W of I) ((V += (D[W] * l[W]) ** 2), (B += D[W] ** 2));
            return {
              ...L,
              use: I,
              rows: L.tight?.rows ?? [],
              Q0: Math.sqrt(V / B),
              part: ba[L.name] ?? "trunk",
            };
          }),
        d =
          4 * (12 * h * f + 4 * f + 264 * 12 + 4 * h + 64) +
          p.reduce((L, D) => {
            let U = c(D.use.length),
              I = D.rows.length;
            return (
              L +
              4 * (12 * U + U * (D.K + I) + 5 * I * c(I) + D.K + I + 60) +
              512
            );
          }, 0) +
          4096,
        M = new WebAssembly.Memory({ initial: Math.ceil(d / 65536) + 3 }),
        g = (this.f = new WebAssembly.Instance(a, {
          env: { memory: M },
        }).exports).heap(),
        A = (L, D) => {
          g = (g + 15) & -16;
          let U = new L(M.buffer, g, typeof D == "number" ? D : D.length);
          return (typeof D != "number" && U.set(D), (g += U.byteLength), U);
        },
        x = (L) => A(Float32Array, L),
        b = (L, D, U = 1) => {
          let I = new Float64Array(U * c(D));
          for (let V = 0; V < U; V++)
            for (let B = 0; B < D; B++) I[V * c(D) + B] = L(V, B);
          return I;
        },
        y = s(t.P),
        F = s(t.Q),
        O = (L, D) =>
          x(
            b(
              (U, I) => L[D * i * Math.floor(U / D) + D * I + (U % D)],
              i,
              D * h,
            ),
          ),
        z = A(Int32Array, 20 * p.length),
        S = (this.B = A(Int32Array, 20)),
        _ = (this.G = new Float32Array(M.buffer, S.byteOffset, 20));
      ((this.M = x(1056)),
        (this.old = x(1056)),
        (this.blocks = p.map((L, D) => {
          let { use: U, K: I, rows: V } = L,
            B = U.length,
            W = c(B),
            H = V.length,
            t0 = new Float32Array(M.buffer, z.byteOffset + 80 * D, 20),
            e0 = H ? s(L.tight.V) : null,
            o0 = {
              use: A(
                Int32Array,
                Int32Array.from({ length: W }, (n0, G) => U[G] ?? f),
              ),
              w: x(new Float32Array(W).fill(1)),
              z: x(b((n0, G) => t.z[U[G]], B)),
              q: x(W),
              v: x(W),
              p: x(W),
              mix: x(b((n0, G) => L.mix[n0 * i + U[G]], B, I)),
              tie: x(b((n0, G) => e0[n0 * i + U[G]], B, H)),
              pull: x(c(H)),
            },
            [X, Y] = H ? this.Je(U, l, t.z, o0.tie, H) : [[], []];
          return (
            (o0.near = x(X)),
            (o0.by = x(Y)),
            (o0.s = x(I)),
            z.set(
              [
                W,
                I,
                H,
                c(H),
                ...[
                  "use",
                  "w",
                  "z",
                  "q",
                  "v",
                  "p",
                  "mix",
                  "tie",
                  "pull",
                  "near",
                  "by",
                  "s",
                ].map((n0) => o0[n0].byteOffset),
              ],
              20 * D,
            ),
            (t0[17] = L.Q0),
            (t0[18] = hc[L.part]),
            {
              ...L,
              ...o0,
              use: U,
              Ee: t0,
              get far() {
                return t0[19];
              },
            }
          );
        })),
        S.set([
          f,
          p.length,
          h,
          z.byteOffset,
          A(Int32Array, t.bones).byteOffset,
          O(y, 3).byteOffset,
          O(F, 9).byteOffset,
          x(b((L, D) => t.rest[D], i)).byteOffset,
          x(t.centre.flat()).byteOffset,
          x(f + 4).byteOffset,
          x(f + 4).byteOffset,
          this.M.byteOffset,
          this.old.byteOffset,
          x(1056).byteOffset,
        ]),
        (_[14] = t.g),
        (_[15] = t.most),
        (this.base = l),
        (this.soft = {
          soft: 1,
          calm: 1,
          arm: 1,
          chest: 1,
          hip: 1,
          thigh: 1,
          calf: 1,
        }),
        this.set({}));
    }
    set(t) {
      let e = Object.assign(this.soft, t);
      this.G[16] = e.calm;
      for (let n of this.blocks) {
        let a = (n.Ee[16] = Math.sqrt(e.soft * (e[n.part] ?? 1)));
        n.use.forEach((o, s) => {
          n.w[s] = this.base[o] / a;
        });
      }
    }
    Bt(t) {
      this.G[17] = t;
    }
    work(t) {
      for (let { rows: e, pull: n } of this.blocks)
        e.forEach(([a, o], s) => {
          n[s] = Math.sqrt(t[a][o]);
        });
    }
    Je(t, e, n, a, o) {
      let s = t.length,
        i = a.length / o,
        c = (o + 3) & -4,
        f = Float64Array.from(t, (v) => e[v]),
        l = new Float64Array(s),
        h = [],
        u = new Float64Array(5 * o * c),
        m = new Float64Array(5 * i);
      for (let v = 0; v < o; v++)
        for (let w = 0; w < s; w++) l[w] += a[v * i + w] ** 2;
      return (
        [1 / 2e3, 1 / 200, 1 / 100, 1 / 60, 1 / 35].forEach((v, w) => {
          let p = f.map((k, g) => {
              let A = n[t[g]] * k,
                x = k * k - A * A,
                b = Math.sqrt(Math.abs(x)) + 1e-12,
                [y, F] =
                  x > 0
                    ? [Math.cos(b * v), Math.sin(b * v)]
                    : [Math.cosh(b * v), Math.sinh(b * v)];
              return (
                (1 - Math.exp(-A * v) * (y + (A * F) / b)) / (k * k * v * v)
              );
            }),
            d = (k) => {
              let g = 0;
              for (let A = 0; A < s; A++) g += l[A] * k[A] * p[A];
              return g;
            };
          for (let k = 0; k < 2; k++)
            for (let g of h) {
              let A = d(g);
              for (let x = 0; x < s; x++) p[x] -= A * g[x];
            }
          let M = Math.sqrt(d(p));
          for (let k = 0; k < s; k++)
            ((p[k] /= M), (m[w * i + k] = p[k] * l[k]));
          h.push(p);
          for (let k = 0; k < o; k++)
            for (let g = 0; g <= k; g++) {
              let A = 0;
              for (let x = 0, b = k * i, y = g * i; x < s; x++)
                A += a[b + x] * a[y + x] * p[x];
              u[(w * o + k) * c + g] = A;
            }
        }),
        [u, m]
      );
    }
    settle(t) {
      (this.M.set(t.subarray(0, 1056)),
        (this.on = !0),
        this.f.settle(this.B.byteOffset));
    }
    step(t, e) {
      if (!this.on) return this.settle(t);
      e > 0 &&
        (this.M.set(t.subarray(0, 1056)), this.f.step(this.B.byteOffset, e));
    }
  };
var Fr = Math.PI / 180,
  Or = { T: 4.1, chest: 0.28, collar: 0.45 },
  dn = {
    chest: 0.5,
    collar: 3.6,
    arm: 0.6,
    skin: [3, 2.5],
    fast: 2.03,
    on: 9,
    off: 16,
  },
  ka = class {
    constructor() {
      ((this.hard = 0), (this.more = 0), (this.out = new Jt(0, 0.35)));
    }
    step(t, e, { hard: n, free: a }) {
      this.hard +=
        (n - this.hard) * (1 - Math.exp(-t / (n > this.hard ? dn.on : dn.off)));
      let o = this.hard * rt(this.out.step(a ? 1 : 0, t), 0, 1);
      this.more += dn.fast * o * t;
      let s = (e * 2 * Math.PI) / Or.T + 0.4 * Math.sin(e * 0.31) + this.more,
        i = Math.sin(s),
        c = i * o * Fr;
      return {
        chest: Or.chest * i * Fr + dn.chest * c,
        up: Or.collar * i * Fr,
        lift: dn.collar * c,
        open: dn.arm * c,
        back: 2 * dn.chest * c,
        skin: [
          i * (1 + dn.skin[0] * o),
          Math.sin(s + 0.3) * (1 + dn.skin[1] * o),
        ],
      };
    }
  },
  So = {
    He: [
      [1.02, 0],
      [1.1, 1.3],
      [1.18, 2],
      [1.28, 1.9],
      [1.34, 1.2],
      [1.39, 0.35],
      [1.43, 0],
    ],
    up: [
      [1.08, 0],
      [1.16, 0.5],
      [1.24, 1],
      [1.31, 1.2],
      [1.37, 0.8],
      [1.43, 0],
    ],
    side: [
      [0.98, 0],
      [1.06, 0.9],
      [1.13, 1.6],
      [1.19, 1.5],
      [1.26, 0.7],
      [1.32, 0],
    ],
    belly: [
      [0.87, 0],
      [0.94, 1.1],
      [1, 2.3],
      [1.05, 2.4],
      [1.11, 1.1],
      [1.18, 0],
    ],
  },
  _o = (r, t) => {
    if (t <= r[0][0]) return r[0][1];
    for (let e = 1; e < r.length; e++)
      if (t < r[e][0]) {
        let [n, a] = r[e - 1],
          [o, s] = r[e],
          i = (t - n) / (o - n);
        return a + (s - a) * i * i * (3 - 2 * i);
      }
    return r[r.length - 1][1];
  };
function gi(r) {
  let t = [],
    e = [[], []];
  for (let s = 0; s < r.length; s += 3) {
    let i = r[s],
      c = r[s + 1],
      f = r[s + 2],
      l = Math.abs(i);
    if (c < 0.87 || c > 1.43 || l > 0.19) continue;
    let h = 1 - mt((l - 0.115 - 0.02 * rt((c - 1.1) / 0.1, 0, 1)) / 0.05),
      u = mt((f + 0.03) / 0.12),
      m = Math.tanh(i / 0.09),
      v = [_o(So.side, c) * m * h, _o(So.up, c) * u * h, _o(So.He, c) * u * h],
      w = [0.35 * _o(So.belly, c) * m * u * h, 0, _o(So.belly, c) * u * h];
    Math.hypot(...v) + Math.hypot(...w) < 0.02 ||
      (t.push(s / 3), e[0].push(...v), e[1].push(...w));
  }
  let a = Math.ceil((3 * t.length) / 8) * 8,
    o = new Int16Array(2 * a);
  return (
    e.forEach((s, i) =>
      s.forEach((c, f) => {
        o[i * a + f] = Math.round((c * 0.001) / 1e-7);
      }),
    ),
    {
      joint: "spine_3",
      drive: "breath",
      scale: 1e-7,
      verts: Uint32Array.from(t),
      delta: o,
    }
  );
}
function yi(r) {
  let t = r.b,
    e = r.nV,
    n = r.nC,
    a = ["bodyFar", "bodyLow"].filter((M) => t[M]);
  if (!r.low || !t.bodyFar) return null;
  let o = new Int32Array(t.bSrc.length).fill(-1),
    s = [];
  for (let M of a)
    for (let k of t[M]) o[k] < 0 && ((o[k] = s.length), s.push(k));
  let i = new Uint8Array(e).fill(1, 0, n),
    c = new Uint8Array(e);
  for (let M of s) i[t.bSrc[M]] = c[t.bSrc[M]] = 1;
  let f = [];
  for (let M = 0; M < t.seam.length; M += 3)
    i[t.seam[M]] && f.push(t.seam[M], t.seam[M + 1], t.seam[M + 2]);
  for (let M of f) i[M] = 1;
  let l = Array.from(t.bodyFar, (M) => t.bSrc[M]),
    h = t.tri;
  for (let M = 0; M < h.length; M += 3) {
    let k = [h[M], h[M + 1], h[M + 2]];
    k.every((g) => i[g]) && k.some((g) => !c[g]) && l.push(...k);
  }
  let u = new Uint8Array(e);
  for (let M of l) u[M] = 1;
  for (let M of s) u[t.bSrc[M]] = 1;
  let m = [],
    v = [],
    w = [];
  for (let M = 0; M < e; M++)
    (u[M] && m.push(M), c[M] && v.push(M), i[M] && M >= n && w.push(M));
  let p = s.length,
    d =
      4 * (l.length + m.length + 6 * v.length + w.length + f.length + 8 * p) +
      24 * p +
      34 * p +
      4 * t.bodyFar.length +
      4096;
  return {
    at: o,
    tt: s,
    on: i,
    tri: l,
    ids: m,
    lean: v,
    more: w,
    seam: f,
    bytes: d,
  };
}
var Aa = class {
  constructor(t, e) {
    let { room: n, rig: a } = t,
      o = a.b,
      s = a.t0,
      i = Uint32Array.from(s.tt, (u) => o.bSrc[u]),
      c = i.length,
      f = (u) => n.put(Uint32Array, Uint32Array.from(u));
    ((this.body = t),
      (this.f = new WebAssembly.Instance(a.tn, {
        env: { memory: n.memory },
      }).exports),
      (this.tt = s.tt),
      (this.at = s.at),
      (this.src = f(i)),
      (this.tri = f(s.tri)),
      (this.ids = f(s.ids)),
      (this.more = f(s.more)),
      (this.seam = f(s.seam)),
      (this.id = f(s.lean)),
      (this.bone = f(
        s.lean.map((u) => {
          let m = 0;
          for (let v = 1; v < 5; v++)
            t.skinW[5 * u + v] > t.skinW[5 * u + m] && (m = v);
          return 12 * t.skinI[5 * u + m];
        }),
      )),
      (this.D = n.put(Float32Array, 4 * s.lean.length)),
      (this.pos = n.put(Float32Array, 3 * c)),
      (this.nrm = n.put(Float32Array, 3 * c)),
      (this.Tt = n.put(
        Float32Array,
        Float32Array.from(s.tt, (u) => t.draw.Tt[u]),
      )),
      (this.under = e(n, {
        bSrc: i,
        bIdx: Uint32Array.from(o.bodyFar, (u) => s.at[u]),
        bTuck: Int16Array.from(s.tt, (u) => o.bTuck[u]),
        bEdge: Uint8Array.from(s.tt, (u) => o.bEdge[u]),
      })),
      t.P.set(o.rest),
      t.fine());
    let l = t.N,
      h = l.slice();
    (this.sums(),
      s.lean.forEach((u, m) => {
        for (let v = 0; v < 3; v++)
          this.D[4 * m + v] = h[3 * u + v] - l[3 * u + v];
      }));
  }
  sums() {
    let {
      f: t,
      tri: e,
      ids: n,
      body: { P: a, N: o, sum: s },
    } = this;
    t.normals_at(
      e.length / 3,
      e.byteOffset,
      a.byteOffset,
      n.length,
      n.byteOffset,
      s.byteOffset,
      o.byteOffset,
    );
  }
  skin() {
    let { f: t, more: e, body: n } = this;
    t.skin_at(
      e.length,
      e.byteOffset,
      n.shape.byteOffset,
      n.skinI.byteOffset,
      n.skinW.byteOffset,
      n.M.byteOffset,
      n.P.byteOffset,
    );
  }
  normals() {
    let { f: t, id: e, bone: n, D: a, seam: o, body: s } = this;
    (this.sums(),
      t.lean(
        e.length,
        e.byteOffset,
        n.byteOffset,
        a.byteOffset,
        s.M.byteOffset,
        s.N.byteOffset,
      ),
      s.room.f.seam(
        o.length / 3,
        o.byteOffset,
        s.P.byteOffset,
        s.N.byteOffset,
      ));
  }
};
/** Load the body rig, geometry, and deformation runtimes. */
async function loadBodyAssets(r, t = () => {}) {
  let e = async (m) => {
      let v = await fetch(m);
      if (!v.ok) throw new Error(m + " " + v.status);
      return v;
    },
    n = Promise.all(
      ["body_rt.wasm", "flesh.wasm", "low.wasm"].map((m) =>
        e(m)
          .then((v) => v.arrayBuffer())
          .then((v) => WebAssembly.compile(v)),
      ),
    ),
    a = Promise.all(
      ["corr", "wobble"].flatMap((m) => [
        e(r + m + ".json").then((v) => v.json()),
        e(r + m + ".bin").then((v) => v.arrayBuffer()),
      ]),
    ),
    o = e(r + "low.bin").then((m) => m.arrayBuffer()),
    s = await (await e(r + "rig.json")).json(),
    i = (await e(r + "body.bin")).body.getReader(),
    c = [],
    f = 0;
  for (;;) {
    let { done: m, value: v } = await i.read();
    if (m) break;
    (c.push(v), (f += v.length), t(f));
  }
  let l = uc(s, await new Blob(c).arrayBuffer(), await n, ...(await a)),
    h = await o,
    u = 0;
  for (let [m, v] of Object.entries(s.low))
    ((s.b[m] = new Uint32Array(h, 4 * u, v)), (s.far[m] = [[0, v]]), (u += v));
  return ((s.t0 = yi(s)), l);
}
var fc = (r) => (t) => {
  let e = (n) => ((n = Math.min(Math.max(n, 0), 1)), n * n * (3 - 2 * n));
  return e((r[3 * t + 1] - 0.752) / 0.05) * e((0.03 - r[3 * t + 2]) / 0.06);
};
function uc(r, t, e, n = [], a, o, s) {
  let i = {
    float32: Float32Array,
    uint16: Uint16Array,
    uint8: Uint8Array,
    uint32: Uint32Array,
    int16: Int16Array,
  };
  r.b = {};
  for (let [c, [f, l, h]] of Object.entries(r.bins)) r.b[c] = new i[f](t, l, h);
  return (
    ([r.code, r.flesh, r.tn] = e),
    (r.O0 = [...di(n, a), gi(r.b.rest)]),
    (r.soft = o ? new Ma(o, s, fc(r.b.rest), r.flesh) : null),
    r
  );
}
var Sr = class {
    constructor(t, e) {
      ((this.memory = new WebAssembly.Memory({
        initial: Math.ceil(e / 65536) + 2,
      })),
        (this.f = new WebAssembly.Instance(t, {
          env: { memory: this.memory },
        }).exports),
        (this.at = this.f.heap()));
    }
    put(t, e) {
      this.at = (this.at + 15) & -16;
      let n = new t(
        this.memory.buffer,
        this.at,
        typeof e == "number" ? e : e.length,
      );
      return (
        typeof e != "number" && n.set(e),
        (this.at += n.byteLength + 16),
        n
      );
    }
  },
  za = class {
    constructor(t, e = []) {
      ((this.own = new Set(e)), (this.rig = t));
      let n = t.nV,
        a = t.b,
        o = a.bSrc.length,
        s = (this.layers = new wa(
          [...t.O0, ...(t.soft?.blocks ?? [])],
          n,
          this.own,
          t.t0?.on,
        ));
      ((this.J = t.J),
        (this.parent = t.parent),
        (this.index = Object.fromEntries(t.names.map((c, f) => [c, f]))),
        (this.local = t.names.map(q.id)),
        (this.root = [...t.J[0]]),
        (this.G = t.names.map(q.id)),
        (this.pos = t.J.map((c) => [...c])));
      let i = (this.room = new Sr(
        t.code,
        4 *
          (3 * n * 3 +
            4 * n +
            5 * n +
            (88 + (t.toes?.length ?? 0)) * 12 +
            a.tri.length +
            a.seam.length +
            o * 8 +
            10 * o) +
          5 * n +
          4096 +
          4 * a.bIdx.length +
          29 * o +
          s.bytes +
          (t.t0?.bytes ?? 0),
      ));
      ((this.shape = i.put(Float32Array, a.rest)),
        (this.P = i.put(Float32Array, 3 * n)),
        (this.N = i.put(Float32Array, 3 * n)),
        (this.kt = this.P.subarray(0, 3 * t.nC)),
        (this.Z0 = this.N.subarray(0, 3 * t.nC)),
        (this.M = i.put(Float32Array, (88 + (t.toes?.length ?? 0)) * 12)),
        (this.bones = new Float32Array(1024)),
        (this.skinI = i.put(Uint8Array, a.skinI)),
        (this.skinW = i.put(
          Float32Array,
          Float32Array.from(a.skinW, (c) => c / 65535),
        )),
        (this.tri = i.put(Uint32Array, a.tri)),
        (this.sum = i.put(Float32Array, 4 * n)),
        (this.seam = i.put(Uint32Array, a.seam)),
        (this.draw = {
          src: i.put(Uint32Array, a.bSrc),
          pos: i.put(Float32Array, 3 * o),
          nrm: i.put(Float32Array, 3 * o),
          Tt: i.put(
            Float32Array,
            Float32Array.from(a.bTuck, (c) => c * 1e-5),
          ),
        }),
        (this.under = wi(i, a)),
        (this.far = !1),
        (this.low = t.t0 ? new Aa(this, wi) : null),
        (this.en = this.O0()));
    }
    O0() {
      let { O0: t, soft: e } = this.rig;
      return (
        this.layers.lay(this.room, this.rig.flesh, this.rig.b.rest),
        {
          list: t.map((n) => ({
            c: n,
            joints: [n.joint].flat().map((a) => this.index[a]),
            side: [n.joint].flat()[0].startsWith("right") ? 1 : 0,
          })),
          soft: e?.blocks ?? [],
        }
      );
    }
    correct() {
      let { list: t, soft: e } = this.en,
        n = this.layers,
        a,
        o;
      (t.forEach(({ c: s, joints: i, side: c }, f) => {
        if (s.drive === "breath") return n.Gt(f, this.breath);
        let l = s.drive ? (this.effort?.now[c][s.drive] ?? 0) : 1;
        if (l < 0.004) return n.Gt(f, null);
        let h = i.map((u) => this.local[u]);
        (s.centers && s.centers !== a && ((a = s.centers), (o = zr(s, h))),
          n.Gt(f, s.centers ? n.shares(f, o) : xi(s, h), l));
      }),
        e.forEach((s, i) => n.Gt(t.length + i, s.s)),
        n.put(this.shape.byteOffset, this.far));
    }
    sway(t, e) {
      let n = this.rig.soft;
      (n &&
        this.effort &&
        n.groups.length &&
        n.work(this.effort.work(n.groups, t)),
        n && (e ? n.settle(this.M) : n.step(this.M, t)));
    }
    fk() {
      let { J: t, parent: e, G: n, pos: a, local: o } = this;
      ((n[0] = o[0]), (a[0] = this.root));
      for (let s = 1; s < 64; s++) {
        let i = e[s];
        ((n[s] = q.mul(n[i], o[s])),
          (a[s] = $.add(a[i], q.O(n[i], $.sub(t[s], t[i])))));
      }
    }
    matrices() {
      let { ctrl: t, drv: e, frac: n, axis: a } = this.rig,
        { M: o, J: s, G: i, pos: c, local: f, bones: l } = this;
      for (let h = 0; h < 88; h++) {
        let u = t[h],
          m = e[h],
          v = i[u];
        if (m >= 0) {
          let x = f[m],
            b = x[3] < 0 ? -1 : 1,
            y = a[u],
            F =
              2 *
              Math.atan2(
                b * (x[0] * y[0] + x[1] * y[1] + x[2] * y[2]),
                b * x[3],
              );
          v = q.mul(v, q.axis(y, (n[h] - (m === u ? 1 : 0)) * F));
        }
        let [w, p, d, M] = v,
          k = h * 12,
          g = s[u],
          A = c[u];
        ((o[k] = 1 - 2 * (p * p + d * d)),
          (o[k + 1] = 2 * (w * p - d * M)),
          (o[k + 2] = 2 * (w * d + p * M)),
          (o[k + 4] = 2 * (w * p + d * M)),
          (o[k + 5] = 1 - 2 * (w * w + d * d)),
          (o[k + 6] = 2 * (p * d - w * M)),
          (o[k + 8] = 2 * (w * d - p * M)),
          (o[k + 9] = 2 * (p * d + w * M)),
          (o[k + 10] = 1 - 2 * (w * w + p * p)));
        for (let x = 0; x < 3; x++)
          o[k + 4 * x + 3] =
            A[x] -
            (o[k + 4 * x] * g[0] +
              o[k + 4 * x + 1] * g[1] +
              o[k + 4 * x + 2] * g[2]);
        if (h < 64) {
          let x = h * 16;
          for (let b = 0; b < 3; b++)
            for (let y = 0; y < 4; y++) l[x + 4 * y + b] = o[k + 4 * b + y];
          l[x + 15] = 1;
        }
      }
      for (let {
        bone: h,
        parent: u,
        drive: m,
        pivot: v,
        axis: w,
        bend: p,
      } of this.rig.toes ?? []) {
        let d = f[m],
          M = d[3] < 0 ? -1 : 1,
          k = q.axis(
            w,
            p *
              2 *
              Math.atan2(
                M * (d[0] * w[0] + d[1] * w[1] + d[2] * w[2]),
                M * d[3],
              ),
          ),
          g = $.sub(v, q.O(k, v)),
          A = [0, 1, 2].map((y) =>
            q.O(k, [+(y === 0), +(y === 1), +(y === 2)]),
          ),
          x = 12 * h,
          b = 12 * u;
        for (let y = 0; y < 12; y += 4) {
          let F = o[b + y],
            O = o[b + y + 1],
            z = o[b + y + 2];
          for (let S = 0; S < 3; S++)
            o[x + y + S] = F * A[S][0] + O * A[S][1] + z * A[S][2];
          o[x + y + 3] = F * g[0] + O * g[1] + z * g[2] + o[b + y + 3];
        }
      }
      for (let h = 0; h < o.length; h++) Math.abs(o[h]) < 1e-20 && (o[h] = 0);
    }
    skin(t, e, n, a) {
      let o = this.M;
      for (let s = 0, i = 0, c = t.length; s < c; s += 3, i += 5) {
        let f = 0,
          l = 0,
          h = 0,
          u = 0,
          m = 0,
          v = 0,
          w = 0,
          p = 0,
          d = 0,
          M = 0,
          k = 0,
          g = 0;
        for (let y = i; y < i + 5; y++) {
          let F = n[y];
          if (F === 0) continue;
          let O = e[y] * 12;
          ((f += F * o[O]),
            (l += F * o[O + 1]),
            (h += F * o[O + 2]),
            (u += F * o[O + 3]),
            (m += F * o[O + 4]),
            (v += F * o[O + 5]),
            (w += F * o[O + 6]),
            (p += F * o[O + 7]),
            (d += F * o[O + 8]),
            (M += F * o[O + 9]),
            (k += F * o[O + 10]),
            (g += F * o[O + 11]));
        }
        let A = t[s],
          x = t[s + 1],
          b = t[s + 2];
        ((a[s] = f * A + l * x + h * b + u),
          (a[s + 1] = m * A + v * x + w * b + p),
          (a[s + 2] = d * A + M * x + k * b + g));
      }
    }
    skinAll() {
      (this.far && this.low.skin(),
        this.room.f.skin(
          this.far ? this.rig.nC : this.rig.nV,
          this.shape.byteOffset,
          this.skinI.byteOffset,
          this.skinW.byteOffset,
          this.M.byteOffset,
          this.P.byteOffset,
        ));
    }
    use(t) {
      return this.far === t
        ? !1
        : ((this.far = t),
          t || (this.layers.rest(this.shape.byteOffset), this.skinAll()),
          this.normals(),
          !0);
    }
    normals() {
      this.far ? this.low.normals() : this.fine();
    }
    fine() {
      let {
        tri: t,
        P: e,
        N: n,
        sum: a,
        seam: o,
        room: { f: s },
      } = this;
      (s.normals(
        t.length / 3,
        t.byteOffset,
        e.byteOffset,
        this.rig.nV,
        a.byteOffset,
        n.byteOffset,
      ),
        s.seam(o.length / 3, o.byteOffset, e.byteOffset, n.byteOffset));
    }
    spread(t) {
      let e = this.far ? this.low : this.draw,
        { f: n } = this.room;
      if (
        (n.gather(
          e.src.length,
          e.src.byteOffset,
          this.P.byteOffset,
          this.N.byteOffset,
          t ? e.Tt.byteOffset : 0,
          e.pos.byteOffset,
          e.nrm.byteOffset,
        ),
        !t)
      )
        return;
      let {
        from: a,
        P: o,
        N: s,
        tri: i,
        sum: c,
        at: f,
        to: l,
        w: h,
        n: u,
      } = this.far ? this.low.under : this.under;
      (n.pull(u, a.byteOffset, e.pos.byteOffset, o.byteOffset),
        n.normals(
          i.length / 3,
          i.byteOffset,
          o.byteOffset,
          u,
          c.byteOffset,
          s.byteOffset,
        ),
        n.turn(
          f.length,
          f.byteOffset,
          l.byteOffset,
          h.byteOffset,
          s.byteOffset,
          e.nrm.byteOffset,
        ));
    }
    ko() {
      (this.matrices(), this.correct(), this.skinAll(), this.normals());
    }
  };
function wi(r, { bSrc: t, bIdx: e, bTuck: n, bEdge: a }) {
  let o = new Map(),
    s = [],
    i = [],
    c = [],
    f = [],
    l = [],
    h = (m) => {
      let v = o.get(t[m]);
      return (v === void 0 && (o.set(t[m], (v = s.length)), s.push(3 * m)), v);
    };
  for (let m = 0; m < e.length; m += 3)
    (n[e[m]] || n[e[m + 1]] || n[e[m + 2]]) &&
      i.push(h(e[m]), h(e[m + 1]), h(e[m + 2]));
  for (let m = 0; m < t.length; m++) {
    let v = Math.min(Math.max((a[m] - 3) / 20, 0), 1);
    v > 0 &&
      o.has(t[m]) &&
      (c.push(3 * m), f.push(3 * o.get(t[m])), l.push(v * v * (3 - 2 * v)));
  }
  let u = s.length;
  return {
    n: u,
    from: r.put(Uint32Array, s),
    at: r.put(Uint32Array, c),
    to: r.put(Uint32Array, f),
    w: r.put(Float32Array, l),
    tri: r.put(Uint32Array, Uint32Array.from(i)),
    P: r.put(Float32Array, 3 * u),
    N: r.put(Float32Array, 3 * u),
    sum: r.put(Float32Array, 4 * u),
  };
}
function Fa(r, t, e) {
  e.fill(0);
  for (let n = 0; n < t.length; n += 3) {
    let a = 3 * t[n],
      o = 3 * t[n + 1],
      s = 3 * t[n + 2],
      i = r[a],
      c = r[a + 1],
      f = r[a + 2],
      l = r[o] - i,
      h = r[o + 1] - c,
      u = r[o + 2] - f,
      m = r[s] - i,
      v = r[s + 1] - c,
      w = r[s + 2] - f,
      p = h * w - u * v,
      d = u * m - l * w,
      M = l * v - h * m;
    ((e[a] += p),
      (e[a + 1] += d),
      (e[a + 2] += M),
      (e[o] += p),
      (e[o + 1] += d),
      (e[o + 2] += M),
      (e[s] += p),
      (e[s + 1] += d),
      (e[s + 2] += M));
  }
  for (let n = 0; n < e.length; n += 3) {
    let a =
      1 /
      (Math.sqrt(e[n] * e[n] + e[n + 1] * e[n + 1] + e[n + 2] * e[n + 2]) || 1);
    ((e[n] *= a), (e[n + 1] *= a), (e[n + 2] *= a));
  }
}
var Mi = 0.013,
  ki = 0.008,
  co = 0.1,
  mc = 0.01,
  pc = 1.6,
  Oa = 0.05,
  Sa = 30,
  dc = 1.2,
  vc = 0.05,
  xc = 0.07,
  gc = 0.03,
  yc = 0,
  wc = 0.002,
  _r = 0.1,
  Ai = 0.004,
  zi = 0.001,
  bc = 0.25,
  Lo = 0.5,
  Mc = ["index", "middle", "ring", "pinky"],
  Fi = 84;
function kc(r, t, e) {
  let n = t - r.x,
    a = Sa * Oa * Oa,
    o = Math.abs(n),
    s = Math.sign(n) * (o < a ? o / Oa : Math.sqrt(2 * Sa * (o - a / 2))),
    i = Math.max(
      -Sa * e,
      Math.min(Sa * e, (s - r.v) * (1 - Math.exp((-3 * e) / Oa))),
    );
  ((r.x += (r.v + i / 2) * e), (r.v += i));
}
var lo = { h: 0, far: 0, x: 0, y: 0, z: 0 };
function Oi({ p: r, q: t, n: e }, n, a, o) {
  let s = 0,
    i = 0,
    c = 0,
    f = 0,
    l = 0,
    h = 1e9;
  for (let u = 0; u < 3 * e; u += 3) {
    let m = n - r[u],
      v = a - r[u + 1],
      w = o - r[u + 2],
      p = m * m + v * v + w * w;
    p < h && (h = p);
    let d = 1e-4 / (p + 2e-5);
    ((d *= d * d),
      (d *= d),
      (l += d),
      (s += d * t[u]),
      (i += d * t[u + 1]),
      (c += d * t[u + 2]),
      (f += d * (m * t[u] + v * t[u + 1] + w * t[u + 2])));
  }
  return ((lo.h = f / l), (lo.far = h), (lo.x = s), (lo.y = i), (lo.z = c), lo);
}
function Lr(r, t, e, n = co * 0.7) {
  let a = [1e9, 1e9, 1e9],
    o = [-1e9, -1e9, -1e9];
  for (let s = 0; s < 3 * r.n; s++) {
    let i = s % 3;
    (r.p[s] < a[i] && (a[i] = r.p[s]), r.p[s] > o[i] && (o[i] = r.p[s]));
  }
  e.n = 0;
  for (let s = 0; s < t.n; s++) {
    let i = !0;
    for (let c = 0; c < 3; c++)
      i &&= t.p[3 * s + c] > a[c] - n && t.p[3 * s + c] < o[c] + n;
    if (i) {
      for (let c = 0; c < 3; c++)
        ((e.p[3 * e.n + c] = t.p[3 * s + c]),
          (e.q[3 * e.n + c] = t.q[3 * s + c]));
      e.n++;
    }
  }
  return e;
}
var _a = class {
  constructor(t) {
    this.body = t;
    let { rig: e } = t,
      { rest: n, skinI: a, tri: o } = e.b,
      s = t.skinW,
      i = e.nC,
      c = new Float32Array(n.length),
      f = new Int16Array(e.nV);
    Fa(n, o, c);
    for (let M = 0; M < e.nV; M++) {
      let k = 0;
      for (let g = 1; g < 5; g++) s[5 * M + g] > s[5 * M + k] && (k = g);
      f[M] = e.ctrl[a[5 * M + k]];
    }
    let l = (M) => e.names[f[M]],
      h = (M) => {
        let k = [];
        for (let g = 0; g < i; g++) M(l(g), g) && k.push(g);
        return k;
      },
      u = (M, k) => {
        let g = new Float32Array(M.length).fill(1e9),
          A = [],
          x = 0;
        for (let b = 0; b < k && b < M.length; b++) {
          let y = 3 * M[x];
          A.push(M[x]);
          let F = -1,
            O = 0;
          for (let z = 0; z < M.length; z++) {
            let S = 3 * M[z],
              _ =
                (n[y] - n[S]) ** 2 +
                (n[y + 1] - n[S + 1]) ** 2 +
                (n[y + 2] - n[S + 2]) ** 2;
            (_ < g[z] && (g[z] = _), g[z] > F && ((F = g[z]), (O = z)));
          }
          x = O;
        }
        return A;
      },
      m = (M) => {
        let k = M.length,
          g = new Float32Array(3 * k),
          A = new Float32Array(3 * k),
          x = new a.constructor(5 * k),
          b = new Float32Array(5 * k);
        return (
          M.forEach((y, F) => {
            for (let O = 0; O < 3; O++)
              ((g[3 * F + O] = n[3 * y + O]),
                (A[3 * F + O] = n[3 * y + O] + 0.01 * c[3 * y + O]));
            for (let O = 0; O < 5; O++)
              ((x[5 * F + O] = a[5 * y + O]), (b[5 * F + O] = s[5 * y + O]));
          }),
          {
            n: k,
            at: M,
            src: g,
            tip: A,
            base: [g.slice(), A.slice()],
            I: x,
            w: b,
            p: new Float32Array(3 * k),
            q: new Float32Array(3 * k),
          }
        );
      };
    ((this.trunk = m(
      u(
        h((M) => /^(hips|spine_[123]|(left|right)_(leg|knee))$/.test(M)),
        640,
      ),
    )),
      (this.arms = ["left", "right"].map((M) => ({
        j: t.index[M + "_arm"],
        hand: t.index[M + "_hand"],
        up: t.index[M + "_shoulder"],
        e: null,
        d: null,
        t: null,
        k: [0, 0, 0],
        x: [0, 1, 2].map(() => ({ x: 0, v: 0 })),
        goal: new Float32Array(120),
        ...m([
          ...u(
            h((k) => k.startsWith(M + "_hand")),
            Fi,
          ),
          ...u(
            h((k) => k === M + "_elbow"),
            36,
          ),
        ]),
      }))));
    let v = e.names.map(() => []);
    for (let M = i; M < e.nV; M++) v[f[M]].push(M);
    this.arms.forEach((M, k) => {
      let g = ["left_hand", "right_hand"][k],
        A = [...Mc, "thumb"],
        x = (F) => F.flatMap((O) => v[t.index[g + O]]),
        b = (F) => e.J[t.index[g + F]],
        y = $.mul(
          $.cross($.sub(b("_index_1"), b("")), $.sub(b("_pinky_1"), b(""))),
          k ? 1 : -1,
        );
      ((M.L0 = m(
        u(
          x(["", "_thumb_1"]).filter(
            (F) => $.dot([c[3 * F], c[3 * F + 1], c[3 * F + 2]], y) > 0,
          ),
          48,
        ),
      )),
        (M.n0 = m(
          A.flatMap((F) => [
            ...u(x([`_${F}_3`, `_${F}_4`]), 22),
            ...u(x(F === "thumb" ? ["_thumb_2"] : [`_${F}_1`, `_${F}_2`]), 6),
          ]),
        )),
        (M.root = A.map((F) => t.index[`${g}_${F}_1`])));
    });
    let [, w] = e.J[t.index.left_leg],
      [, p] = e.J[t.index.left_knee],
      d = h(
        (M, k) =>
          /_(leg|knee)$/.test(M) &&
          c[3 * k + 2] > -0.2 &&
          n[3 * k + 1] < w &&
          n[3 * k + 1] > p - 0.1,
      );
    ((this.thigh = m(d)),
      (this.chest = t.index.spine_3),
      (this.cut = {
        p: new Float32Array(1920),
        q: new Float32Array(1920),
        n: 0,
      }),
      (this.top = {
        p: new Float32Array(3 * d.length),
        q: new Float32Array(3 * d.length),
        n: 0,
      }));
  }
  reset() {
    for (let t of this.arms) t.e = t.d = null;
    this.rt = this.own = null;
  }
  step(t, e = 0, n = null, a = 0) {
    this.rt =
      this.rt == null ? e : this.rt + (e - this.rt) * (1 - Math.exp(-t / _r));
    let o = (this.own =
        this.own == null
          ? a
          : this.own + (a - this.own) * (1 - Math.exp(-t / _r))),
      s = (u, m) => u + (m - u) * o;
    ((this.gap = s(Mi, Ai) + (yc - s(Mi, Ai)) * this.rt),
      (this.soft = s(ki, zi) + (wc - s(ki, zi)) * this.rt));
    let { body: i, trunk: c, chest: f } = this;
    if (this.rt > 0.01 || this.full) {
      this.full = this.rt > 0.01;
      for (let u of [this.thigh, ...this.arms.flatMap((m) => [m.L0, m.n0])])
        this.fill(u, this.full ? this.rt : 0);
    }
    i.matrices();
    for (let u of n ? [c, this.thigh] : [c]) {
      (i.skin(u.src, u.I, u.w, u.p), i.skin(u.tip, u.I, u.w, u.q));
      for (let m = 0; m < 3 * u.n; m++) u.q[m] = (u.q[m] - u.p[m]) * 100;
    }
    let l = i.G[f],
      h = q.$(l);
    (this.arms.forEach((u, m) => {
      for (let A of n ? [u, u.L0, u.n0] : [u]) i.skin(A.src, A.I, A.w, A.p);
      let v = q.O(h, this.solve(u, i.pos[u.j], q.O(l, [1, 0, 0]), !!n)),
        w = !u.e,
        p = (u.e ??= [...v]),
        d = (u.d ??= [0, 0, 0]),
        M = this.rt > 0.5,
        k =
          w || M
            ? v
            : v.map(
                (A, x) =>
                  A +
                  (d[x] +=
                    ((A - u.t[x]) / t - d[x]) * (1 - Math.exp(-t / gc))) *
                    xc *
                    (1 - o),
              );
      ((u.t = v),
        u.x.forEach((A, x) => {
          if (w) {
            ((A.x = v[x]), (A.v = 0), (u.k[x] = 0));
            return;
          }
          let b = k[x] * p[x] > 0,
            y = b ? Math.abs(k[x]) > Math.abs(p[x]) : Math.abs(k[x]) > 1e-4;
          ((u.k[x] =
            y || (b && Math.abs(k[x]) > 0.85 * Math.abs(p[x]))
              ? 0
              : u.k[x] + t),
            (p[x] +=
              (k[x] - p[x]) *
              (y
                ? 1 - Math.exp(-t / mc)
                : M
                  ? 1 - Math.exp(-t / _r)
                  : (1 - Math.exp(-t / s(pc, bc))) *
                    Math.max(
                      o,
                      Math.min(1, Math.max(0, (u.k[x] - dc) / 0.5)),
                    ))),
            kc(A, p[x], t));
        }));
      let g = q.vec(
        q.O(
          l,
          u.x.map((A) => A.x),
        ),
      );
      (Math.abs(u.x[0].x) + Math.abs(u.x[1].x) + Math.abs(u.x[2].x) > 1e-5 &&
        (i.local[u.j] = q.mul(q.$(i.G[u.up]), q.mul(g, i.G[u.j]))),
        n && n(m, this.room(u, i.pos[u.j], g)));
    }),
      i.fk());
  }
  fill({ at: t, src: e, tip: n, base: [a, o] }, s) {
    let { shape: i, rig: c } = this.body,
      { rest: f } = c.b;
    t.forEach((l, h) => {
      for (let u = 0; u < 3; u++) {
        let m = s * (i[3 * l + u] - f[3 * l + u]);
        ((e[3 * h + u] = a[3 * h + u] + m), (n[3 * h + u] = o[3 * h + u] + m));
      }
    });
  }
  room({ n0: t, root: e }, n, a) {
    let o = Lr(t, this.thigh, this.top, 0.05),
      s = t.n / e.length,
      i = (l, h, u) => $.add(n, q.O(a, [l - n[0], h - n[1], u - n[2]])),
      c = e.map((l) => i(...this.body.pos[l])),
      f = e.map(() => Lo);
    for (let l = 0; l < t.n; l++) {
      let h = Math.floor(l / s),
        u = i(t.p[3 * l], t.p[3 * l + 1], t.p[3 * l + 2]),
        { h: m, far: v } = Oi(o, ...u);
      v < co * co &&
        (f[h] = Math.min(f[h], m / Math.max(0.03, $.len($.sub(u, c[h])))));
    }
    return f;
  }
  solve(t, e, n, a) {
    let { gap: o, soft: s } = this,
      i = this.push(
        t,
        e,
        n,
        t,
        Lr(t, this.trunk, this.cut),
        (l) => (l < Fi ? o - 0.05 * this.rt : o),
        s,
        [0, 0, 0],
      );
    a &&
      (i = this.push(
        t,
        e,
        n,
        t.L0,
        Lr(t.L0, this.thigh, this.top, 0.05),
        () => o,
        s,
        i,
      ));
    let c = Math.hypot(...i),
      f = Math.min(1, 0.6 / (c || 1));
    return i.map((l) => l * f);
  }
  push({ hand: t, goal: e }, n, a, o, s, i, c, f) {
    let l = [];
    if (!s.n) return f;
    for (let h = 0; h < 4; h++) {
      let u = q.vec(f),
        m = [0, 0, 0, 0, 0, 0],
        v = [0, 0, 0],
        w = !1,
        p = 0;
      for (let I = 0, V = h ? l.length : o.n; I < V; I++) {
        let B = h ? l[I] : I,
          W = q.O(u, [
            o.p[3 * B] - n[0],
            o.p[3 * B + 1] - n[1],
            o.p[3 * B + 2] - n[2],
          ]),
          {
            h: H,
            far: t0,
            x: e0,
            y: o0,
            z: X,
          } = Oi(s, n[0] + W[0], n[1] + W[1], n[2] + W[2]);
        if (t0 > co * co) continue;
        let Y = 1 / Math.hypot(e0, o0, X);
        if (((e0 *= Y), (o0 *= Y), (X *= Y), !h)) {
          let d0 = i(B);
          if (H > d0 + 4 * c) continue;
          l.push(B);
          let tt = Math.min(1, (co - Math.sqrt(t0)) / 0.03);
          e[B] = H + tt * c * Math.log(1 + Math.exp((d0 - H) / c));
        }
        let n0 = e[B] - H;
        if (n0 <= 1e-4) continue;
        w = !0;
        let G = W[1] * X - W[2] * o0,
          J = W[2] * e0 - W[0] * X,
          a0 = W[0] * o0 - W[1] * e0,
          c0 = n0 + 0.001,
          m0 = c0 * n0;
        ((p += c0),
          (m[0] += c0 * G * G),
          (m[1] += c0 * G * J),
          (m[2] += c0 * G * a0),
          (m[3] += c0 * J * J),
          (m[4] += c0 * J * a0),
          (m[5] += c0 * a0 * a0),
          (v[0] += m0 * G),
          (v[1] += m0 * J),
          (v[2] += m0 * a0));
      }
      if (!w) break;
      let d = q.O(u, $.U($.sub(this.body.pos[t], n)));
      [
        [0, 0],
        [0, 1],
        [0, 2],
        [1, 1],
        [1, 2],
        [2, 2],
      ].forEach(([I, V], B) => {
        m[B] +=
          p * ((I === V ? 0.001 : 0) + 0.1 * d[I] * d[V] + vc * a[I] * a[V]);
      });
      let [M, k, g, A, x, b] = m,
        y = A * b - x * x,
        F = g * x - k * b,
        O = k * x - g * A,
        z = M * y + k * F + g * O,
        S = (y * v[0] + F * v[1] + O * v[2]) / z,
        _ = (F * v[0] + (M * b - g * g) * v[1] + (k * g - M * x) * v[2]) / z,
        L = (O * v[0] + (k * g - M * x) * v[1] + (M * A - k * k) * v[2]) / z,
        D = Math.hypot(S, _, L),
        U = Math.min(1, 0.25 / (D || 1));
      ((f[0] += S * U), (f[1] += _ * U), (f[2] += L * U));
    }
    return f;
  }
};
var La = () => ({ x: 0, v: 0 }),
  Ca = class {
    arm = [0, 1].map(() => Array.from({ length: 7 }, La));
    twist = La();
    C0 = La();
    lean = La();
    nn = [0, 0];
    step() {}
  };
var On = Math.PI / 180,
  Ac = { index: 8, middle: 1, ring: -7, pinky: -16 },
  Cr = { heel: 0.006, ball: 0.0025, pad: 0.0015 },
  zc = [
    [1, 46, 0.001],
    [2, 40, 0.001],
    [3, 34, 0.0015],
  ],
  Co = class {
    constructor(t, e) {
      let n = t.local.map((o) => o),
        a = t.root;
      ((this.of = e.map((o) => Fc(t, o))),
        n.forEach((o, s) => {
          t.local[s] = o;
        }),
        (t.root = a),
        t.fk());
    }
  };
function Fc(r, t) {
  let { rig: e, index: n, J: a, local: o } = r,
    { rest: s, skinI: i, bSrc: c, bIdx: f } = e.b,
    l = r.skinW,
    h = (X) => n[t.n + "_hand" + (X ? "_" + X : "")],
    u = (X) => a[h(X)];
  for (let X = 0; X < 64; X++) o[X] = q.id();
  r.root = [...a[0]];
  let m = u(),
    v = $.U($.sub(u("middle_1"), m)),
    w = $.sub(u("index_1"), u("pinky_1"));
  w = $.U($.sub(w, $.mul(v, $.dot(w, v))));
  let p = $.U($.cross(v, w));
  $.dot(p, $.sub(u("thumb_4"), m)) > 0 && (p = $.mul(p, -1));
  let d = (X) => {
      let Y = $.sub(X, m);
      return [$.dot(Y, v), $.dot(Y, p), $.dot(Y, w)];
    },
    M = (X, Y) =>
      $.U(
        $.add(
          $.mul(
            $.add($.mul(v, Math.cos(X)), $.mul(w, Math.sin(X))),
            Math.cos(Y),
          ),
          $.mul(p, Math.sin(Y)),
        ),
      ),
    k = new Set(f.length ? Array.from(f, (X) => c[X]) : c),
    g = {};
  for (let X of k) {
    let Y = 0;
    for (let G = 1; G < 5; G++) l[5 * X + G] > l[5 * X + Y] && (Y = G);
    let n0 = e.names[e.ctrl[i[5 * X + Y]]];
    (n0 === t.n + "_elbow" || n0?.startsWith(t.n + "_hand")) &&
      (g[n0.slice(t.n.length + 1)] ??= []).push(X);
  }
  let A = (X) => {
      let Y = X.length,
        n0 = {
          n: Y,
          src: new Float32Array(3 * Y),
          I: new i.constructor(5 * Y),
          w: new Float32Array(5 * Y),
          p: new Float32Array(3 * Y),
        };
      return (
        X.forEach((G, J) => {
          for (let a0 = 0; a0 < 3; a0++) n0.src[3 * J + a0] = s[3 * G + a0];
          for (let a0 = 0; a0 < 5; a0++)
            ((n0.I[5 * J + a0] = i[5 * G + a0]),
              (n0.w[5 * J + a0] = l[5 * G + a0]));
        }),
        n0
      );
    },
    x = Object.keys(g)
      .filter((X) => X.startsWith("hand") || X === "elbow")
      .flatMap((X) => g[X])
      .filter((X) => d([s[3 * X], s[3 * X + 1], s[3 * X + 2]])[0] > -0.012),
    b = A(x),
    y = Object.fromEntries(
      Object.entries(g)
        .filter(([X]) => /_(thumb|index|middle|ring|pinky)_/.test(X))
        .map(([X, Y]) => [X.slice(5), A(Y)]),
    ),
    F = (X) => {
      r.skin(X.src, X.I, X.w, X.p);
      let Y = [];
      for (let n0 = 0; n0 < X.n; n0++)
        Y.push(d([X.p[3 * n0], X.p[3 * n0 + 1], X.p[3 * n0 + 2]]));
      return Y;
    },
    O = () => {
      (r.fk(), r.matrices());
    },
    z = d(u("index_1")),
    S = d(u("pinky_1")),
    _ = (X) =>
      z[0] +
      (S[0] - z[0]) * Math.min(Math.max((z[2] - X) / (z[2] - S[2]), 0), 1),
    L = [-0.026, 0.1, 0],
    D = (X) => X[1] - L[0] - L[1] * X[0] - L[2] * X[2],
    U = (X) => X.reduce((Y, n0) => Math.min(Y, D(n0)), 1),
    I = () => {
      let X = F(b),
        Y = [
          (n0) => n0[0] > 0 && n0[0] < 0.035 && n0[2] > -0.035 && n0[2] < 0.026,
          (n0) =>
            Math.abs(n0[0] - _(n0[2])) < 0.012 &&
            n0[2] > 0.005 &&
            n0[2] < 0.026,
          (n0) =>
            Math.abs(n0[0] - _(n0[2])) < 0.012 &&
            n0[2] > -0.046 &&
            n0[2] < -0.025,
        ].map((n0, G) =>
          X.filter(n0).map((J) => [J[0], J[1] + (G ? Cr.ball : Cr.heel), J[2]]),
        );
      for (let n0 = 0; n0 < 40; n0++) {
        let G = Y.map((T) => T.reduce((r0, f0) => (D(f0) < D(r0) ? f0 : r0))),
          [J, a0, c0] = G,
          m0 = a0[0] - J[0],
          d0 = a0[2] - J[2],
          tt = a0[1] - J[1],
          X0 = c0[0] - J[0],
          i0 = c0[2] - J[2],
          K0 = c0[1] - J[1],
          g0 = m0 * i0 - X0 * d0 || 1e-9,
          D0 = (tt * i0 - K0 * d0) / g0,
          T0 = (m0 * K0 - X0 * tt) / g0;
        L = [
          L[0] + 0.5 * (J[1] - D0 * J[0] - T0 * J[2] - L[0]),
          L[1] + 0.5 * (D0 - L[1]),
          L[2] + 0.5 * (T0 - L[2]),
        ];
      }
    },
    V = (X, Y, n0) => {
      let G = r.parent[h(X)],
        J = r.G[G];
      o[h(X)] = q.between($.U($.sub(u(Y), u(X))), q.O(q.$(J), n0));
    },
    B = (X, Y, n0, G, J, a0, c0) => {
      for (let m0 = 0; m0 < 18; m0++) {
        let d0 = (a0 + c0) / 2;
        (V(X, Y, M(n0, d0)), O(), U(F(G)) > -J ? (c0 = d0) : (a0 = d0));
      }
    },
    W = (X, Y) => {
      let n0 = [
        ...(g["hand_thumb_" + X] ?? []),
        ...(g["hand_thumb_" + (X - 1)] ?? []),
      ].filter(
        (G) =>
          Math.hypot(
            s[3 * G] - u("thumb_" + X)[0],
            s[3 * G + 1] - u("thumb_" + X)[1],
            s[3 * G + 2] - u("thumb_" + X)[2],
          ) < Y,
      );
      return A(n0);
    },
    H = [W(2, 0.015), W(3, 0.013), y.thumb_3];
  O();
  for (let X = 0; X < 3; X++)
    (zc.forEach(([Y, n0, G], J) =>
      B("thumb_" + Y, "thumb_" + (Y + 1), n0 * On, H[J], G, -40 * On, 30 * On),
    ),
      I());
  for (let [X, Y] of Object.entries(Ac)) {
    let n0 = $.sub(u(X + "_4"), u(X + "_1")),
      G = Math.atan2($.dot(n0, w), $.dot(n0, v)) + Y * On,
      J = y[X + "_3"];
    ((o[h(X + "_2")] = q.id()), (o[h(X + "_3")] = q.id()));
    for (let a0 = 0, c0 = -35 * On, m0 = 35 * On; a0 < 18; a0++) {
      let d0 = (c0 + m0) / 2,
        tt = M(G, d0);
      ((o[h(X + "_1")] = q.between($.U(n0), tt)),
        O(),
        U(F(J)) > -Cr.pad ? (m0 = d0) : (c0 = d0));
    }
  }
  let t0 = $.U($.add($.mul(v, -L[1]), $.add(p, $.mul(w, -L[2])))),
    e0 = -L[0] / Math.hypot(1, L[1], L[2]),
    o0 = {};
  for (let X of ["thumb", "index", "middle", "ring", "pinky"])
    for (let Y = 1; Y < 4; Y++) o0[h(X + "_" + Y)] = o[h(X + "_" + Y)];
  return {
    up: t0,
    high: e0,
    q: o0,
    tilt: Math.atan(L[1]) / On,
    roll: Math.atan(L[2]) / On,
  };
}
var Ua = class {
  on = !1;
  ge = !1;
  reset() {}
  step() {}
  put(t) {
    return t;
  }
};
var Ur = 9.81,
  R0 = Math.PI / 180,
  Ge = [0, 1, 0],
  vn = (r) => {
    let t = r[3] < 0 ? -1 : 1,
      e = Math.hypot(r[0], r[1], r[2]),
      n = 2 * Math.atan2(e, t * r[3]),
      a = e < 1e-9 ? 2 : n / e;
    return [r[0] * t * a, r[1] * t * a, r[2] * t * a];
  };
var Oc = 12,
  Sc = { wave: [48, 24] },
  Ue = class {
    constructor(t = 0) {
      ((this.x = t),
        (this.v = 0),
        (this.a = 0),
        (this.to = t),
        (this.t = 1),
        (this.T = 1),
        (this.k = [t, 0, 0, 0, 0, 0]));
    }
    et(t, e) {
      if (t === this.to) return;
      ((this.to = t), (this.t = 0), (this.T = e));
      let { x: n, v: a, a: o } = this,
        s = t - n - a * e - (o * e * e) / 2,
        i = -a - o * e,
        c = -o;
      this.k = [
        n,
        a,
        o / 2,
        (10 * s - 4 * i * e + (c * e * e) / 2) / e ** 3,
        (-15 * s + 7 * i * e - c * e * e) / e ** 4,
        (6 * s - 3 * i * e + (c * e * e) / 2) / e ** 5,
      ];
    }
    step(t) {
      this.t = Math.min(this.T, this.t + t);
      let e = this.t,
        n = this.k;
      return (
        e >= this.T
          ? ((this.x = this.to), (this.v = this.a = 0))
          : ((this.x =
              n[0] +
              e * (n[1] + e * (n[2] + e * (n[3] + e * (n[4] + e * n[5]))))),
            (this.v =
              n[1] +
              e * (2 * n[2] + e * (3 * n[3] + e * (4 * n[4] + e * 5 * n[5])))),
            (this.a =
              2 * n[2] + e * (6 * n[3] + e * (12 * n[4] + e * 20 * n[5])))),
        this.x
      );
    }
  },
  qa = {
    index: [-5, 31, 42, 26],
    middle: [0, 37, 44, 27],
    ring: [5, 34, 44, 26],
    pinky: [15, 26, 38, 26],
  },
  _c = {
    index: [-6, 76, 71, 64],
    middle: [0, 79, 73, 65],
    ring: [5, 81, 75, 66],
    pinky: [13, 84, 77, 68],
  },
  Lc = {
    index: [-4, 2.6, 2, 1.2],
    middle: [0, 2.9, 2.2, 1.3],
    ring: [3.5, 3.2, 2.4, 1.4],
    pinky: [10, 3.6, 2.8, 1.6],
  },
  Cc = {
    index: [2, 8, 13, 7],
    middle: [0, 9, 15, 8],
    ring: [-1.5, 11, 17, 9],
    pinky: [-5, 13, 18, 10],
  },
  Uo = { open: [[0.72, 0.28, 0.63], 2, 4], flat: [[0.62, -0.06, 0.78], 8, 6] },
  Uc = [
    [0, 0.66, 0.2, 0.72, 10, 14, 18],
    [0.5, 0.631, 0.173, 0.756, 3.3, 7.6, 8.8],
    [1.1, 0.724, 0.23, 0.651, 2.5, 12.5, 13.4],
  ],
  qo = {
    way: [0.72, 0.567, 0.401],
    turn: 16.3,
    open: [7, 7],
    shut: [30.7, 34.4],
    wt: 1.6,
  },
  qc = (r, t) => {
    let e = 0;
    for (; e < r.length - 2 && t > r[e + 1][0]; ) e++;
    let n = r[e],
      a = r[e + 1],
      o = a[0] - n[0],
      s = rt((t - n[0]) / o, 0, 1),
      i = (c, f) => {
        let l = r[Math.max(c - 1, 0)],
          h = r[Math.min(c + 1, r.length - 1)];
        return ((h[f] - l[f]) / (h[0] - l[0])) * o;
      };
    return n.slice(1).map((c, f) => {
      let l = f + 1,
        h = a[l] - c,
        u = i(e, l),
        m = i(e + 1, l);
      return c + s * (u + s * (3 * h - 2 * u - m + s * (u + m - 2 * h)));
    });
  },
  Do = { hz: 4.6, damp: 0.38, arm: 11.7, most: 24, tail: 0.25, back: 8 },
  Dc = { hz: 5, damp: 0.55, arm: 11.7, cap: 80 },
  qr = {
    hz: { index: 5, middle: 4.6, ring: 4.7, pinky: 5.3 },
    damp: 0.5,
    arm: 19,
    cap: 130,
    lean: 60,
    hang: 0.5,
    share: [0, 1, 0.7, 0.35],
    thumb: 0.4,
  },
  Ic = { twist: 3 },
  Da = class {
    constructor(t, e) {
      this.body = t;
      let n = t.J,
        a = t.index,
        o = (c) => n[a[c]],
        s = (c) => (c ? [...s(t.parent[c]), c] : []);
      ((this.ix = a),
        (this.names = e.names),
        (this.ot = ["left", "right"].map((c, f) => ({
          n: c,
          s: f ? -1 : 1,
          ...e.side[f],
          rv: q.id(),
          L: $.len(e.side[f].a) + $.len(e.side[f].b),
          j: ["_leg", "_knee", "_foot", "_toe_base"].map((l) => a[c + l]),
        }))));
      for (let c of this.ot) {
        e.valgus &&
          ((c.rv = q.axis([0, 0, 1], c.s * e.valgus * R0)),
          (c.b = q.O(c.rv, c.b)));
        let { a: f, b: l, hn: h } = c,
          u = $.mul(h, $.dot(l, h)),
          m = $.sub(l, u);
        ((c.c0 = $.dot(f, u)),
          (c.c1 = $.dot(f, m)),
          (c.c2 = $.dot(f, $.cross(h, l))),
          (c.am = Math.hypot(c.c1, c.c2)),
          (c.ph = Math.atan2(c.c2, c.c1)),
          (c.sq = $.dot(f, f) + $.dot(l, l)),
          (c.max = Math.sqrt(c.sq + 2 * (c.c0 + c.am))));
      }
      this.arms = [
        ["left", 1],
        ["right", -1],
      ].map(([c, f]) => {
        let l = o(c + "_arm"),
          h = o(c + "_elbow"),
          u = o(c + "_hand"),
          m = $.U($.sub(h, l)),
          v = $.U($.sub(u, h)),
          w = $.U($.sub(o(c + "_hand_index_1"), o(c + "_hand_pinky_1"))),
          p = $.U($.sub(o(c + "_hand_middle_2"), o(c + "_hand_middle_1"))),
          d = $.U($.cross(w, p));
        d[0] * f > 0 && (d = $.mul(d, -1));
        let M = $.U($.sub(o(c + "_hand_thumb_2"), o(c + "_hand_thumb_1"))),
          k = $.U($.sub(o(c + "_hand_index_1"), u)),
          g = [
            $.U($.cross(M, $.U($.add(k, $.mul(d, 0.35))))),
            $.U($.cross(M, $.mul(w, -1))),
          ],
          A = $.U($.sub(o(c + "_hand_middle_1"), u)),
          x = vn(q.between($.U($.add(A, p)), v)),
          b = $.U($.cross(d, w)),
          y = $.dot(b, p) < 0 ? $.mul(b, -1) : b,
          F = ([O, z, S], _ = 0) => {
            let L = $.U($.add($.add($.mul(w, O), $.mul(d, z)), $.mul(y, S)));
            return q.mul(q.axis(L, f * _ * R0), q.between(M, L));
          };
        return {
          n: c,
          s: f,
          u: m,
          seg: [$.sub(h, l), $.sub(u, h)],
          th: g,
          tb: M,
          line: x,
          base: F,
          rn: Uc,
          flat: F(Uo.flat[0]),
          open: F(Uo.open[0]),
          bar: F(qo.way, qo.turn),
          mid: A,
          way: s(a[c + "_hand"]),
          side: d,
          fd: v,
          hinge: e.elbow ? $.U(e.elbow[c]) : $.U($.cross(m, v)),
          curl: $.U($.cross(p, d)),
          el: new Ue(0),
          fg: new Ue(0),
          gb: new Ue(0),
          rz: new Ue(0),
          hf: {},
          hw: {},
        };
      });
      let i = (c, f, l, h, u, m = [0, 0, 0]) => ({
        f,
        j: a[c],
        r: $.sub(
          $.add(h ? $.add($.mul(o(l), 1 - u), $.mul(o(h), u)) : o(l), m),
          o(c),
        ),
      });
      this.Dt = [
        i("head", 0.0668, "head", 0, 0, [0, 0.075, 0.015]),
        i("spine_3", 0.1545, "spine_3", "neck", 0.45, [0, 0, 0.01]),
        i("spine_1", 0.1465, "spine_1", "spine_3", 0.45, [0, 0, 0.015]),
        i("hips", 0.1247, "hips", 0, 0, [0, 0.005, -0.005]),
      ];
      for (let c of ["left", "right"])
        this.Dt.push(
          i(c + "_arm", 0.0255, c + "_arm", c + "_elbow", 0.5754),
          i(c + "_elbow", 0.0138, c + "_elbow", c + "_hand", 0.4559),
          i(c + "_hand", 0.0056, c + "_hand", c + "_hand_middle_1", 0.75),
          i(c + "_leg", 0.1478, c + "_leg", c + "_knee", 0.3612),
          i(c + "_knee", 0.0481, c + "_knee", c + "_foot", 0.4352),
          i(c + "_foot", 0.0129, c + "_foot", c + "_toe_base", 0.35),
        );
      ((this.sp = ["spine_1", "spine_2", "spine_3"].map((c) =>
        this.names.indexOf(c),
      )),
        (this.level = 7.5 * R0),
        (this.lean = -11 * R0),
        (this.eye0 = -8.35 * R0),
        (this.eyeX0 = 1.45 * R0),
        (this.o0 = 4 * R0));
    }
    leg(t, e, n, a, o, s, i = 0, c = 0, f = 0, l = 0) {
      let h = this.ot[t],
        u = (U) => Math.sqrt(h.sq + 2 * (h.c0 + h.am * Math.cos(U))),
        m = $.sub(n, e),
        v = $.len(m),
        w = null,
        p = h.max * 0.9995,
        d = It(rt(s, p * 0.975, p - 0.002), p, i);
      if (s && v > d) {
        let U = d + (p - d) * Math.tanh((v - d) / (p - d)),
          I = Math.hypot(m[0], m[2]),
          V = I > 1e-6 && U > -m[1] ? Math.sqrt(U * U - m[1] * m[1]) / I : 0,
          B = (V - 1) * (1 - i) * (1 - f);
        ((w = [m[0] * B, 0, m[2] * B]), (m = $.add(m, w)), (v = $.len(m)));
      }
      let M = 0.001,
        k =
          l && v > h.max - M
            ? h.max - M * Math.exp((h.max - M - v) / M)
            : Math.min(v, h.max * 0.99995),
        g = (U) => Math.acos(rt(((U * U - h.sq) / 2 - h.c0) / h.am, -1, 1)),
        A = It(g(k), c, f);
      l &&
        f > 0 &&
        (A +=
          (g(k + l * Math.tanh((u(A) - k) / l)) - Math.abs(A)) *
          Math.tanh(A / R0));
      let x = h.ph + A,
        b = q.axis(h.hn, x),
        y = $.U($.add(h.a, q.O(b, h.b))),
        F = $.U(m),
        O = (U, I) => $.U($.it(U, I, -$.dot(U, I))),
        z = q.O(q.axis(F, a.sw), O(a.ax, F));
      ((a.u = F), (a.ax = z));
      let S = q.frame(y, O(h.hn, y), F, z),
        _ = q.mul(b, h.rv),
        L = q.mul(S, _),
        D = this.body.local;
      return (
        (D[h.j[0]] = q.mul(q.$(o), S)),
        (D[h.j[1]] = _),
        (D[h.j[2]] = q.mul(q.$(L), a.q)),
        (this.stat[h.n + "Knee"] = x / R0),
        (this.stat[h.n + "Gap"] = v - It(k, u(c), f)),
        w
      );
    }
    girdle(t) {
      let e = this.body.local,
        n = this.body.rig.collar,
        a = this.ix[t.n + "_shoulder"],
        o = this.ix[t.n + "_arm"],
        s = q.mul(e[a], e[o]),
        i = q.O(s, [t.s * n.rest[0], n.rest[1], n.rest[2]]),
        c = i[0] * t.s,
        f = [0, 0, 0];
      (n.powers.forEach(([h, u, m], v) => {
        let w = c ** h * i[1] ** u * i[2] ** m;
        for (let p = 0; p < 3; p++) f[p] += n.coef[v][p] * w;
      }),
        (e[a] = q.vec([f[0], f[1] * t.s, f[2] * t.s])));
      let l = this.q0?.[t.s > 0 ? 0 : 1];
      (l && (e[a] = q.mul(l, e[a])), (e[o] = q.mul(q.$(e[a]), s)));
    }
    raise(t) {
      let { body: e, ix: n } = this,
        a = e.local,
        o = 0,
        s = (i, c, f) =>
          q.mul(
            q.axis(Ge, -i * f),
            q.mul(q.axis([0, 0, 1], c * f), q.axis(Ge, i * f)),
          );
      for (let i of this.arms) {
        let c = i.s,
          f = this.xe();
        i.rz.et(f ? 1 : 0, (f ? 1.3 : 1.2) + (c > 0 ? 0.06 : 0));
        let l = i.rz.step(t);
        if (((o = Math.max(o, l)), l < 1e-4)) {
          i.tw = null;
          continue;
        }
        let [h, u, m, v] = ["_shoulder", "_arm", "_elbow", "_hand"].map(
            (_) => n[i.n + _],
          ),
          w = q.mul(a[h], a[u]),
          p = q.O(w, i.u),
          d = q.between(i.u, p),
          M = q.mul(q.$(d), w),
          k = 2 * Math.atan2($.dot(M, i.u), M[3]);
        i.tw =
          i.tw == null ? k : i.tw + Gt(k - i.tw) * (1 - Math.exp(-t / 0.5));
        let g = q.mul(d, q.axis(i.u, k + Gt(i.tw - k) * mt(l / 0.5))),
          A = 26 * R0,
          x = [c * Math.cos(A), 0, Math.sin(A)],
          b = Math.atan2($.dot(p, x), -p[1]),
          y = q.slerp(
            q.id(),
            q.between(p, [
              x[0] * Math.sin(b),
              -Math.cos(b),
              x[2] * Math.sin(b),
            ]),
            mt(l / 0.5),
          ),
          F = It(b, (168 + 1.2 * Math.sin(this.t * 0.9 + c)) * R0, l),
          O = 72 * R0 * mt((F - 35 * R0) / (105 * R0)) * mt(l / 0.3),
          z = q.mul(
            s(A, F, c),
            q.mul(q.axis(Ge, c * O), q.mul(q.$(s(A, b, c)), q.mul(y, g))),
          ),
          S = mt((F - 20 * R0) / (120 * R0)) * mt(l / 0.3);
        ((a[h] = q.mul(
          q.axis([0, 0, 1], c * 25 * R0 * S),
          q.mul(q.axis(Ge, c * 7 * R0 * S), a[h]),
        )),
          (a[u] = q.mul(q.$(a[h]), z)),
          (a[m] = q.slerp(a[m], q.axis(i.hinge, 11 * R0), mt(l))),
          (a[v] = q.slerp(a[v], q.axis(i.fd, -c * 34 * R0), mt(l * 1.1))));
      }
      if (o > 1e-4) {
        let i = q.axis([1, 0, 0], -2.6 * R0 * mt(o));
        for (let c of ["spine_2", "spine_3"]) a[n[c]] = q.mul(i, a[n[c]]);
      }
      return (this.hi = o);
    }
    xe() {
      return this.Z.raise;
    }
    extra(t, e) {
      let { body: n, ix: a, Z: o } = this,
        s = n.local,
        i = this.raise(t);
      this.J0 = It(
        Ic[this.now?.film?.clip.key] ?? 1,
        this.J0 ?? 1,
        Math.exp(-t / 0.3),
      );
      let c = (this.B0 = (this.breath ??= new ka()).step(t, this.t, this.ye())),
        f = (l) => {
          s[a[l]] = q.mul(q.axis([1, 0, 0], -c.chest), s[a[l]]);
        };
      (f("spine_2"), f("spine_3"), (n.breath = c.skin));
      for (let l of this.arms) {
        let h = a[l.n + "_shoulder"],
          u = a[l.n + "_arm"],
          m = a[l.n + "_elbow"],
          v = a[l.n + "_hand"];
        l.el.et(o.curl ? 1 : 0, (o.curl ? 0.82 : 0.92) + (l.s > 0 ? 0.05 : 0));
        let w = l.el.step(t),
          p = l.fg.step(t);
        l.fg.et(o.curl && w > 0.12 ? 1 : (this.wt ?? 0), 0.75);
        let d = !o.curl && this.wt > 1.3;
        l.gb.et(d || (l.gb.to && p > 1.35) ? 1 : 0, d ? 0.28 : 0.5);
        let M = l.gb.step(t),
          k = Math.min(p / qo.wt, 1),
          g = $.dot(vn(s[m]), l.hinge),
          A = It(g, 118 * R0, w);
        if (
          (w > 1e-4 &&
            ((s[m] = q.axis(l.hinge, A)),
            (s[u] = q.mul(q.axis([1, 0, 0], -7 * R0 * w), s[u])),
            (s[v] = q.slerp(s[v], q.axis(l.curl, 9 * R0), 0.8 * p))),
          this.girdle(l),
          (s[h] = q.mul(q.axis([0, 0, 1], l.s * c.up), s[h])),
          c.lift)
        ) {
          let U = (V) => q.axis([0, 0, 1], l.s * V),
            I = q.mul(
              U(c.open),
              q.mul(q.axis([1, 0, 0], c.back), q.mul(s[h], s[u])),
            );
          ((s[h] = q.mul(U(c.lift), s[h])), (s[u] = q.mul(q.$(s[h]), I)));
        }
        let x = i * 0.55 + (this.open?.[l.s > 0 ? 0 : 1] ?? 0),
          b = this.spread(l.hf, this.flat?.[l.s > 0 ? 0 : 1] ?? 0, t),
          y = this.spread(l.hw, this.wide?.[l.s > 0 ? 0 : 1] ?? 0, t),
          F = (1 - b) * (1 - M) * (1 - mt(k)),
          O = this.vt(l, t);
        (b > 1e-4 || y > 1e-4) &&
          (s[v] = q.mul(s[v], q.vec($.mul(l.line, Math.max(b, y)))));
        let [z, S] = this.sn(l, y, F, O, t),
          _ = this.ln(l, F, O, t);
        for (let U in qa) {
          let I = qa[U].map(
              (B, W) =>
                It(
                  It(It(W ? B * (1 - x) : B, _c[U][W], k), Lc[U][W], b),
                  Cc[U][W],
                  y,
                ) *
                  R0 +
                qr.share[W] * _[U],
            ),
            V = (B) => q.axis(l.curl, I[B] + (B > 1 ? 0 : Do.tail * S));
          for (let B = 1; B <= 3; B++)
            s[a[`${l.n}_hand_${U}_${B}`]] =
              B > 1
                ? V(B)
                : q.mul(V(1), q.axis(l.side, l.s * (I[0] + Do.tail * z)));
        }
        let L = qc(l.rn, p),
          D = rt(x, 0, 1);
        s[a[l.n + "_hand_thumb_1"]] = q.mul(
          q.axis(l.curl, qr.thumb * _.index),
          q.slerp(
            q.slerp(
              q.slerp(q.slerp(l.base(L, L[3]), l.open, D), l.bar, M),
              l.flat,
              b,
            ),
            l.open,
            y,
          ),
        );
        for (let U of [2, 3])
          s[a[`${l.n}_hand_thumb_${U}`]] = q.axis(
            l.th[1],
            It(
              It(
                It(
                  It(L[U + 2], Uo.open[U - 1], D),
                  It(qo.open[U - 2], qo.shut[U - 2], k),
                  M,
                ),
                Uo.flat[U - 1],
                b,
              ),
              Uo.open[U - 1],
              y,
            ) * R0,
          );
      }
      this.cn(t);
    }
    ye() {
      return { hard: 0, free: !0 };
    }
    spread(t, e, n) {
      let a = e - (t.to ?? e);
      return (
        Math.abs(a - (t.step ?? 0)) > Math.max(0.1, 6 * n) &&
          ((t.gap = t.x - e), (t.since = 0)),
        (t.to = e),
        (t.step = a),
        (t.since = Math.min((t.since ?? 0.45) + n, 0.45)),
        (t.x = e + (t.gap ?? 0) * (1 - mt(t.since / 0.45)))
      );
    }
    vt(t, e) {
      let { J: n, parent: a, local: o, root: s } = this.body,
        i = t.sw,
        c = o[0],
        f = c,
        l = s;
      for (let p of t.way)
        ((l = $.add(l, q.O(c, $.sub(n[p], n[a[p]])))),
          (f = c),
          (c = q.mul(c, o[p])));
      let h = !i || $.len($.sub(l, i.p)) > 0.2,
        u = (p, d) => $.mul($.sub(p, d), 1 / e),
        m = h ? (i?.v ?? [0, 0, 0]) : u(l, i.p),
        v = i ? $.mul(vn(q.mul(f, q.$(i.e))), 1 / e) : [0, 0, 0],
        w = h || i.n < 2;
      return (t.sw = {
        p: l,
        e: f,
        g: c,
        v: m,
        w: v,
        a: w ? [0, 0, 0] : u(m, i.v),
        r: w ? [0, 0, 0] : u(v, i.w),
        n: (i?.n ?? 0) + 1,
      });
    }
    we(t, e, n, a, o) {
      let s = a * n,
        i = n * Math.sqrt(1 - a ** 2),
        c = Math.exp(-s * o),
        f = Math.cos(i * o),
        l = Math.sin(i * o) / i,
        h = (t?.[0] ?? e) - e,
        u = t?.[1] ?? 0;
      return [
        e + c * (h * f + (u + s * h) * l),
        c * (u * f - (n * n * h + s * u) * l),
      ];
    }
    sn(t, e, n, { g: a, a: o, r: s }, i) {
      let c = this.body.local,
        f = t.way[t.way.length - 1],
        l = q.O(a, t.mid),
        h = [$.mul(t.side, t.s), t.curl].map((M) => q.O(a, M)),
        u = (M, k, g) =>
          h.map((A, x) => {
            let b = 2 * Math.PI * M.hz,
              y = M.cap * (x ? 1 : this.J0),
              F =
                $.dot(s, A) +
                M.arm * $.dot([o[0], o[1] + g, o[2]], $.cross(A, l));
            return this.we(
              k?.[x],
              -(M.cap ? y * Math.tanh(F / y) : F) / b ** 2,
              b,
              M.damp,
              i,
            );
          }),
        m = (M, k) => {
          c[f] = q.mul(c[f], q.mul(q.axis(t.side, t.s * M), q.axis(t.curl, k)));
        };
      t.sp = u(Dc, t.sp, 0);
      let v = n * (1 - e);
      if ((v > 1e-4 && m(v * t.sp[0][0], v * t.sp[1][0]), e < 1e-4))
        return ((t.lp = null), [0, 0]);
      t.lp = u(Do, t.lp, Ur);
      let w = Do.most * R0,
        [p, d] = t.lp.map((M) => e * w * Math.tanh(M[0] / w));
      return (m(p, d - e * Do.back * R0), [p, d]);
    }
    ln(t, e, { g: n, a, r: o }, s) {
      let i = qr,
        c = q.O(n, t.curl),
        f = $.cross(c, q.O(n, q.O(q.axis(t.curl, i.lean * R0), t.fd))),
        l = $.dot(o, c) + i.arm * $.dot(a, f),
        h = i.cap * this.J0,
        u =
          h * Math.tanh(l / h) +
          i.arm * i.hang * Ur * (f[1] - Math.sin(i.lean * R0)),
        m = {};
      t.dg ??= {};
      for (let v in i.hz) {
        let w = 2 * Math.PI * i.hz[v];
        ((t.dg[v] = this.we(t.dg[v], -u / w ** 2, w, i.damp, s)),
          (m[v] = e * t.dg[v][0]));
      }
      return m;
    }
    cn(t) {
      let { body: e, ix: n, gz: a, look: o, names: s } = this,
        i = e.local,
        c = Math.random,
        f = this.mode === "walk",
        l = Math.abs,
        h = this.S?.film,
        u = this.gh;
      for (let r0 of ["spine_1", "spine_2", "spine_3"]) u = q.mul(u, i[n[r0]]);
      let m = q.O(u, [0, 0, 1]),
        v = Math.atan2(m[0], m[2]),
        w = Math.asin(rt(q.O(u, [1, 0, 0])[1], -1, 1)),
        p = e.pos[n.head] ?? e.root;
      a.cy =
        a.cy === void 0 ? v : a.cy + Gt(v - a.cy) * (1 - Math.exp(-t / 0.2));
      let d = a.cy,
        M = 2 * R0;
      if (f) {
        let r0 = this.ahead();
        r0 &&
          ((d = Math.atan2(
            r0[0] - p[0] + 0.8 * Math.sin(a.cy),
            r0[1] - p[2] + 0.8 * Math.cos(a.cy),
          )),
          (M = 6 * R0));
      }
      let k = d,
        g = M,
        A = M,
        x = 0;
      if (o) {
        let r0 = $.U([o[0] - p[0], o[1] - p[1] - 0.07, o[2] - p[2]]);
        if (
          ((k = Math.atan2(r0[0], r0[2])),
          (g = A = -Math.asin(rt(r0[1], -1, 1))),
          this.a0)
        ) {
          let f0 = this.a0;
          A = -Math.asin(
            rt(
              $.U([f0[0] - p[0], f0[1] - p[1] - 0.07, f0[2] - p[2]])[1],
              -1,
              1,
            ),
          );
        }
        x =
          l(Gt(k - a.cy)) < (a.can ? 78 : 62) * R0 &&
          A > (a.can ? -40 : -34) * R0
            ? 1
            : 0;
      }
      if (((a.can = x), h)) {
        this.held = this.B0?.back
          ? [q.mul(q.axis([1, 0, 0], this.B0.back), this.S.nk[0]), this.S.nk[1]]
          : this.S.nk;
        let r0 = q.mul(u, q.mul(...this.held)),
          f0 = q.O(r0, q.O(q.axis([1, 0, 0], -this.level), [0, 0, 1]));
        ((d = Math.atan2(f0[0], f0[2])), (M = -Math.asin(rt(f0[1], -1, 1))));
        let Z0 = this.be(),
          S0 = Gt(k - d),
          u0 = A - M;
        ((x = a.can =
          x && Z0
            ? l(S0) < (Z0[0] + (a.own ? 26 : 20)) * R0 &&
              u0 > -Z0[1] * R0 - this.o0 * (a.own ? 1.2 : 0.8) &&
              u0 < (a.own ? 42 : 36) * R0
              ? 1
              : 0
            : x &&
                Math.acos(
                  rt(
                    $.dot(f0, [
                      Math.sin(k) * Math.cos(A),
                      -Math.sin(A),
                      Math.cos(k) * Math.cos(A),
                    ]),
                    -1,
                    1,
                  ),
                ) <
                  (a.own ? 28 : 20) * R0 &&
                M - A < this.o0 * (a.own ? 1.2 : 0.8)
              ? 1
              : 0),
          (a.own = x));
      }
      ((a.t -= t),
        a.t < 0 &&
          (f || h
            ? ((a.mode = a.mode === "cam" ? "path" : "cam"),
              (a.t = a.mode === "cam" ? 1.2 + 1.8 * c() : 1.8 + 3 * c()),
              (a.dx = a.dy = 0))
            : a.mode === "cam"
              ? ((a.mode = "away"),
                (a.t = 0.7 + 1.4 * c()),
                (a.dx = (c() < 0.5 ? -1 : 1) * (9 + 17 * c()) * R0),
                (a.dy = (1 + 9 * c()) * R0))
              : ((a.mode = "cam"), (a.t = 3.5 + 4.5 * c()), (a.dx = a.dy = 0)),
          this.still && (a.dx = a.dy = 0)),
        h &&
          this.now?.film?.clip.key === "wave" &&
          ((a.mode = "cam"), (a.t = 0.5), (a.dx = a.dy = 0)));
      let b = x && ((!f && !h) || (a.mode === "cam" && !this.still)) ? 1 : 0,
        y = (b ? k : d) + a.dx,
        F = (b ? g : M) + a.dy,
        O = l(Gt(y - (a.ty ?? y))) + l(F - (a.tp ?? F));
      ((a.ty = y),
        (a.tp = F),
        O > 14 * R0 && c() < 0.6 && (this.bt = 0),
        (this.bt += t));
      let z = rt(0.36 + 0.5 * O, 0.36, 0.85);
      (a.w.et(b, z), a.x.et(a.dx, z), a.y.et(a.dy, z));
      let S = a.w.step(t),
        _ = a.x.step(t),
        L = a.y.step(t),
        D = a.cy + Gt(d - a.cy) * 0.9,
        U = a.cy + 0.74 * Gt(k - a.cy),
        I = (r0, f0) =>
          Math.sin(this.t * r0) * 0.6 + Math.sin(this.t * f0 + 1.7) * 0.4,
        V =
          a.cy +
          rt(Gt(D + S * Gt(U - D) + 0.7 * _ - a.cy), -62 * R0, 62 * R0) +
          I(0.83, 1.91) * 0.9 * R0,
        B =
          rt(
            It(0.7 * M, Math.min(0.62 * A, A + 0.7 * this.o0), S) + 0.6 * L,
            -36 * R0,
            35 * R0,
          ) +
          I(0.67, 1.57) * 0.7 * R0;
      a.hy ??= new Jt(V, 0.09);
      let W = a.hy.step(a.hy.x + Gt(V - a.hy.x), t),
        H = a.hp.step(B, t),
        t0 = 0.14 * w + I(0.51, 1.27) * 1.3 * R0,
        e0 = q.mul(
          q.axis(Ge, W),
          q.mul(q.axis([1, 0, 0], H + this.level), q.axis([0, 0, 1], t0)),
        ),
        o0 = q.mul(q.$(u), e0),
        X = this.C0(t);
      X && (o0 = q.mul(o0, X));
      let Y = q.mul(
        q.$(u),
        q.mul(
          q.axis(Ge, v + 0.45 * Gt(W - v)),
          q.mul(
            q.axis([1, 0, 0], this.lean + 0.3 * H),
            q.axis([0, 0, 1], w + 0.45 * (t0 - w)),
          ),
        ),
      );
      ((i[n.neck] = Y),
        (i[n.head] = q.mul(q.$(Y), o0)),
        h && this.face(t, u, b, Gt(k - d), A - M));
      let n0 = (a.film ??= new Ue(0)),
        G = h ? !!this.now?.film?.clip.line : a.line;
      if (n0.to !== (h ? 1 : 0)) {
        let r0 = this.S?.nk ?? [Y, i[n.head]],
          f0 = Math.min(1, l(q.mul(q.$(o0), q.mul(...r0))[3]));
        a.go = G ? Math.max(0.6, (1.875 * 2 * Math.acos(f0)) / R0 / Oc) : 0.6;
      }
      ((a.line = G), n0.et(h ? 1 : 0, a.go));
      let J = n0.step(t);
      J > 0 &&
        ((i[n.neck] = q.slerp(Y, this.held[0], J)),
        (i[n.head] = q.slerp(i[n.head], this.held[1], J)),
        (o0 = q.mul(i[n.neck], i[n.head])));
      let a0 = this.fn(t, p, d, M, b, h, f),
        c0 = y + a0[0],
        m0 = F + a0[1],
        d0 = q.O(q.$(q.mul(u, o0)), [
          Math.sin(c0) * Math.cos(m0),
          -Math.sin(m0),
          Math.cos(c0) * Math.cos(m0),
        ]),
        tt = rt(Math.atan2(d0[0], d0[2]) + this.eyeX0, -0.5, 0.5),
        X0 = -Math.asin(rt(d0[1], -1, 1)) - this.eye0,
        i0 = X0 < 0 ? this.o0 * Math.tanh(X0 / this.o0) : Math.min(X0, 0.35),
        K0 = 7.5 * t,
        g0 = tt - this.eye[0],
        D0 = i0 - this.eye[1],
        T0 = Math.hypot(g0, D0),
        T = T0 > K0 ? K0 / T0 : 1;
      this.eye = [this.eye[0] + g0 * T, this.eye[1] + D0 * T];
    }
    be() {
      return Sc[(this.now?.film?.clip.key ?? "").split("_")[0]] ?? null;
    }
    face(t, e, n, a, o) {
      let s = this.gz,
        i = n ? this.be() : null,
        c = (A, x, b) =>
          Math.sign(A) *
          Math.min(b * R0, Math.max(0, Math.abs(A) - x * R0) * 0.8),
        f = i ? c(a, 6, i[0]) : 0,
        l = i ? (o < 0 ? c(o, 1.5, i[1]) : c(o, 12, i[1])) : 0;
      ((s.fy ??= new Jt(0, 0.2)),
        (s.fp ??= new Jt(0, 0.2)),
        s.film?.x || ((s.fy = new Jt(f, 0.2)), (s.fp = new Jt(l, 0.2))));
      let h = s.fy.step(f, t),
        u = s.fp.step(l, t);
      if (Math.abs(h) + Math.abs(u) < 1e-5) return;
      let [m, v] = this.held,
        w = q.mul(e, m),
        p = q.mul(w, v),
        d = q.O(p, [0, 0, 1]),
        M = Math.atan2(d[0], d[2]),
        k = (A) =>
          q.mul(
            q.axis(Ge, A * h),
            q.axis([Math.cos(M), 0, -Math.sin(M)], A * u),
          ),
        g = q.mul(q.$(e), q.mul(k(0.45), w));
      this.held = [g, q.mul(q.$(q.mul(e, g)), q.mul(k(1), p))];
    }
    fn(t, e, n, a, o, s, i) {
      let c = this.gz,
        f = (c.spot ??= { t: 0, at: null, x: 0, y: 0, k: "", seed: 7 }),
        l = () => (f.seed = (f.seed * 16807) % 2147483647) / 2147483647,
        h = (M, k) => M + (k - M) * l(),
        u = s ? this.now?.film : null,
        m = !!u?.clip.line,
        v = o && c.mode === "cam" ? "eye" : m ? "road" : "room";
      if (this.still) return [0, 0];
      let w = (M) => [
        Gt(Math.atan2(M[0] - e[0], M[2] - e[2]) - n),
        Math.atan2(e[1] + 0.07 - M[1], Math.hypot(M[0] - e[0], M[2] - e[2])) -
          a,
      ];
      f.t -= t;
      let p = f.at && w(f.at),
        d = p && (Math.abs(p[0]) > 20 * R0 || p[1] > 18 * R0);
      if (f.t < 0 || v !== f.k || d) {
        let M = v === "eye" && f.k === "eye" && !f.off && l() < 0.3;
        if (
          ((f.k = v),
          (f.off = M),
          (f.t = M ? h(0.5, 1) : 0.5 + 2.5 * l() ** 1.6),
          (f.at = null),
          (p = null),
          v === "road")
        ) {
          let k = u.T[2],
            g = l() < 0.3,
            A = g ? h(3.5, 5.5) : h(5, 9),
            x = g ? h(-0.4, 0.4) : h(-1.4, 1.4);
          ((f.at = [
            e[0] + A * Math.sin(k) + x * Math.cos(k),
            g ? (u.alt ?? 0) : h(0.8, 1.9),
            e[2] + A * Math.cos(k) - x * Math.sin(k),
          ]),
            (p = w(f.at)));
        } else if (M)
          ((f.x = (l() < 0.5 ? -1 : 1) * h(4, 9) * R0),
            (f.y = h(-1.5, 4) * R0));
        else {
          let k = v === "eye" ? [1.1, 1] : [7, 4];
          ((f.x = h(-k[0], k[0]) * R0), (f.y = h(-k[1], k[1]) * R0));
        }
      }
      return p
        ? [rt(p[0], -20 * R0, 20 * R0), rt(p[1], -10 * R0, 18 * R0)]
        : [f.x, f.y];
    }
    C0() {
      return null;
    }
    ahead() {
      return null;
    }
    lid(t = this.eye[1]) {
      let e = this.bt,
        n =
          e < 0.08
            ? e / 0.08
            : e < 0.11
              ? 1
              : Math.max(0, 1 - (e - 0.11) / 0.17),
        a = t > 0 ? t * 1.05 : t * 0.7;
      return a + (1 - a) * n * n * (3 - 2 * n);
    }
    com() {
      let t = [0, 0, 0],
        { G: e, pos: n } = this.body;
      for (let { f: a, j: o, r: s } of this.Dt) {
        let i = q.O(e[o], s),
          c = n[o];
        for (let f = 0; f < 3; f++) t[f] += a * (c[f] + i[f]);
      }
      return t;
    }
    measure(t) {
      let e = this.com(),
        n = (this.E0 ??= []);
      (n.length &&
        Math.hypot(e[0] - n[n.length - 1][0], e[2] - n[n.length - 1][2]) >
          0.2 &&
        (n.length = 0),
        n.push(e),
        n.length > 9 && n.shift());
      let a = this.out.q[0],
        o = q.O(a, [0, 0, 1]);
      if (
        ((this.heading = Math.atan2(o[0], o[2])), (this.Me = e), n.length === 9)
      ) {
        let s = 4 * t,
          i = [0, 1, 2].map((l) => (n[8][l] - 2 * n[4][l] + n[0][l]) / (s * s)),
          c = [0, 2].map((l) => (n[8][l] - n[0][l]) / (2 * s));
        ((this.un = c), (this.speed = Math.hypot(...c)));
        let f = n[4];
        this.p = [0, 2].map((l, h) => f[l] - (f[1] / (Ur + i[1])) * i[l]);
      } else ((this.p = [e[0], e[2]]), (this.speed = 0));
    }
  };
var Ia = Math.PI / 180,
  Et = (r, t) => r + (t - r) * Math.random(),
  $a = (r) => ((r = rt(r, 0, 1)), r * r * r * (10 - r * (15 - 6 * r))),
  $c = (r, t, e, n) => (r < e ? $a((r - t) / (e - t)) : $a((n - r) / (n - e))),
  ho = {
    up: [0.65436, -0.75095, -0.08885],
    bend: [-0.70763, -0.70003, 0.096],
    turn: [-0.7111, 0.66008, -0.24213],
    wrist: [-0.03621, -0.50882, -0.86011],
  },
  Dr = (r, t, e) => q.axis(t > 0 ? r : [r[0], -r[1], -r[2]], e),
  Ba = class {
    constructor({ arms: t }) {
      let e = Et(0.5, 1.15),
        n = Et(0.45, 1.2),
        a = Et(-1.5, 1.5);
      this.a = t;
      let o = (s) => [s(1), s(-1)];
      ((this.pn = [
        [
          2,
          t.front,
          t.front + 13,
          ...o((s) => ({
            f: s > 0 ? 6 * e : -9 * e,
            o: Et(-3, 4),
            e: s > 0 ? Et(-4, 7) : Et(-8, 3),
            p: Et(-8, 8),
            w: Et(-7, 5),
          })),
        ],
        [
          t.front + 9,
          t.back,
          t.off - 5,
          ...o(() => ({
            f: Et(-6, 6),
            o: Et(-3, 4),
            e: Et(-5, 10),
            p: Et(-9, 9),
            w: Et(-4, 6),
          })),
        ],
        [
          t.back + 10,
          t.top,
          t.land + 9,
          ...o((s) =>
            s > 0
              ? {
                  f: 5 * n,
                  o: Et(-2, 5),
                  e: -11 * n + Et(-3, 3),
                  p: Et(-8, 10),
                  w: Et(-6, 4),
                }
              : {
                  f: -10 * n,
                  o: Et(0, 8),
                  e: 13 * n + Et(-4, 4),
                  p: Et(-10, 8),
                  w: Et(-9, 3),
                },
          ),
        ],
        [
          t.top + 5,
          t.land + 7,
          t.down + 24,
          ...o(() => ({
            f: Et(-7, 7),
            o: Et(-3, 6),
            e: Et(-9, 9),
            p: Et(-8, 8),
            w: Et(-5, 5),
          })),
        ],
      ]),
        (this.ct = o((s) => s * a + Et(-0.5, 0.5))),
        (this.lean = Et(1.2, 3) * n),
        (this.twist = [Et(-2.2, 2.2), Et(-2.5, 2.5)]),
        (this.face = { up: Et(1, 6), turn: Et(-3, 3), tip: Et(-2, 2) }));
    }
    apply(t, e, n, a, o) {
      let { a: s, pn: i, ct: c } = this,
        f = (k) => e.names.indexOf(k),
        l = $a((n - 1) / 14) * $a((e.n - 1 - n) / 40),
        h = i.map(([k, g, A]) => $c(n, k, g, A)),
        u = (k, g) => i.reduce((A, x, b) => A + h[b] * x[3 + k][g], 0) * l * Ia;
      ["left", "right"].forEach((k, g) => {
        let A = g ? -1 : 1,
          [x, b, y] =
            Math.abs(c[g] * l) > 0.001
              ? e.i0(g, n, c[g] * l, a, o)
              : ["_arm", "_elbow", "_hand"].map((z) => t.q[f(k + z)]),
          F = q.O(x, [A * ho.up[0], ho.up[1], ho.up[2]]),
          O = Math.atan2(F[2], -F[1]);
        ((t.q[f(k + "_arm")] = q.mul(
          q.axis([1, 0, 0], -O - u(g, "f")),
          q.mul(
            q.axis([0, 0, 1], A * u(g, "o")),
            q.mul(q.axis([1, 0, 0], O), x),
          ),
        )),
          (t.q[f(k + "_elbow")] = q.mul(Dr(ho.bend, A, u(g, "e")), b)),
          (t.q[f(k + "_hand")] = q.mul(
            Dr(ho.turn, A, u(g, "p")),
            q.mul(y, Dr(ho.wrist, A, u(g, "w"))),
          )));
      });
      let m = h[1] * l,
        v = h[2] * l,
        w = (k, g, A, x) => {
          let b = f(k);
          t.q[b] = q.mul(
            t.q[b],
            q.mul(
              q.axis([0, 1, 0], A * Ia),
              q.mul(q.axis([0, 0, 1], x * Ia), q.axis([1, 0, 0], g * Ia)),
            ),
          );
        },
        p = this.twist[0] * m + this.twist[1] * v,
        d = this.lean * v,
        M = this.face;
      for (let k of ["spine_1", "spine_2", "spine_3"]) w(k, 0, p / 3, d / 3);
      return (
        w("neck", (-M.up * v) / 2, (M.turn * v - p) / 2, (M.tip * v - d) / 2),
        w("head", (-M.up * v) / 2, (M.turn * v - p) / 2, (M.tip * v - d) / 2),
        t
      );
    }
  };
var Bc = [0, 1, 0],
  Pc = (r) =>
    r.startsWith("left")
      ? "right" + r.slice(4)
      : r.startsWith("right")
        ? "left" + r.slice(5)
        : r,
  Wc = {
    jump: { high: 0.6 },
    balance: { high: 0.75 },
    side: { high: 0.75 },
    twist: {},
    run: { wt: 0.5 },
    hop: { wt: 1.6, turn: -42 },
    curl: { wt: 1.6, turn: 50, bend: !0, open: 3.5 },
    both: { wt: 1.6, turn: 50, bend: !0, open: 3.5, ct: !0 },
    each: { wt: 1.6, turn: 50, bend: !0, open: 3.5 },
    push: { flat: 1, lay: [40, 36] },
    wave: { wide: 1 },
  },
  Wa = 1.5,
  Nc = {
    both: { ft: 1, l0: 0.07, bend: 0.06 },
    each: { ft: 2, l0: 0.07, bend: 0.06 },
    twist: { ft: 2, l0: 0.04 },
    side: { ft: 2, l0: 0.06 },
    wave: { ft: 1, l0: 0.06 },
  },
  Sn = 0.4,
  Vc = 0.17,
  jc = (r) => (r < 0.2 ? (r * r) / 0.4 : r - 0.1) / 0.9;
async function Si(r) {
  let t = async (i) => {
      let c = await fetch(r + i);
      if (!c.ok) throw new Error(i + " " + c.status);
      return c;
    },
    [e, n] = await Promise.all([
      t("clips.json").then((i) => i.json()),
      t("clips.bin").then((i) => i.arrayBuffer()),
    ]),
    a = Object.fromEntries(
      Object.entries(e.clips).map(([i, c]) => [i, new Ir(i, c, e.names, n)]),
    ),
    { walk_lo: o, walk_hi: s } = a;
  return (
    delete a.walk_lo,
    delete a.walk_hi,
    a.walk && o && s && (a.walk.sides = [o, s]),
    a
  );
}
var Ir = class {
  constructor(t, e, n, a) {
    (Object.assign(this, {
      key: t,
      names: n,
      label: e.label,
      n: e.n,
      loop: e.loop ?? null,
      Mt: e.contact,
      begin: e.begin ?? "stand",
      end: e.end ?? "stand",
      stage: e.stage ?? (e.seat ? "seat" : null),
      H0: e.H0 ?? (e.seat ? [0, e.seat.z] : null),
      top: e.top,
      reach: e.reach,
      u0: Wc[t.split("_")[0]] ?? {},
      D0: Nc[t.split("_")[0]] ?? null,
      load: e.load ?? 0,
      marks: e.marks ?? null,
      press: e.contact.some((o) => o.part[0] === "H"),
      way: e.way ?? null,
      seat: e.seat ?? null,
      rt: e.rt ?? null,
      close: e.close ?? null,
      from: e.from ?? null,
      line: !!e.line,
      arms: e.arms ?? null,
    }),
      (this.root = new Float32Array(a, ...e.root)),
      (this.q = new Int16Array(a, ...e.q)),
      (this.m = new Uint8Array(a, ...e.M)),
      (this.f = e.F && new Int16Array(a, ...e.F)),
      (this.cut = e.cut && new Int16Array(a, ...e.cut)),
      (this.cutT = e.cut && new Uint8Array(a, ...e.cutT)),
      (this.swap = n.map((o) => n.indexOf(Pc(o)))));
  }
  side(t = 0) {
    return this.sides && Math.abs(t) > 1e-4
      ? [this.sides[t > 0 ? 1 : 0], jc(Math.min(1, Math.abs(t)))]
      : null;
  }
  pose(t, e, n = 0) {
    let a = (w, p, d) => ({
        p: w.p.map((M, k) => It(M, p.p[k], d)),
        q: w.q.map((M, k) => q.slerp(M, p.q[k], d)),
      }),
      o = this.side(n),
      s = Math.floor(t),
      i = t - s;
    if (o) {
      let w = this.pose(t, e),
        p = o[0].pose(t, e);
      return { ...a(w, p, o[1]), of: [w, p, o[1]] };
    }
    if (i > 1e-6 && s < this.n - 1)
      return a(this.pose(s, e), this.pose(s + 1, e), i);
    t = s;
    let { root: c, q: f, names: l, swap: h } = this,
      u = 3 * t,
      m = l.length * 4 * t,
      v = l.map((w, p) => {
        let d = m + 4 * (e ? h[p] : p),
          M = [
            f[d] / 32767,
            f[d + 1] / 32767,
            f[d + 2] / 32767,
            f[d + 3] / 32767,
          ];
        return e ? [M[0], -M[1], -M[2], M[3]] : M;
      });
    return { p: [e ? -c[u] : c[u], c[u + 1], c[u + 2]], q: v };
  }
  i0(t, e, n, a, o) {
    let s = this.loop,
      i = e - n;
    i = s && o && i < s[0] ? i + s[1] - s[0] : Math.max(0, i);
    let c = Math.min(Math.floor(i), this.n - 2),
      [f, l] = [c, c + 1].map((h) => this.pose(h, a).q);
    return ["_arm", "_elbow", "_hand"].map((h) => {
      let u = this.names.indexOf(["left", "right"][t] + h);
      return q.slerp(f[u], l[u], i - c);
    });
  }
  touch(t, e, n, a = 0) {
    let o = t === 0 ? "L" : t === 1 ? "R" : t,
      s = n ? o.replace(/[LR]$/, (f) => (f === "L" ? "R" : "L")) : o,
      i = null;
    for (let f of this.Mt)
      f.part === s && e >= f.f0 - 0.02 && e <= f.f1 + 0.02 && (i = f);
    let c = i && this.side(a);
    if (c) {
      let f = c[0].Mt[this.Mt.indexOf(i)];
      i = {
        kind: i.kind,
        p: i.p.map((l, h) => It(l, f.p[h], c[1])),
        yaw: It(i.yaw, f.yaw, c[1]),
      };
    }
    return (
      i && {
        kind: i.kind,
        p: [n ? -i.p[0] : i.p[0], i.p[1], i.p[2]],
        yaw: n ? -i.yaw : i.yaw,
      }
    );
  }
  vn(t, e, n) {
    let a = "LR"[n ? 1 - t : t],
      o = e;
    for (let s = !0; s; ) {
      s = !1;
      for (let i of this.Mt)
        i.part === a &&
          i.f0 <= o + 0.02 &&
          i.f1 > o + 0.02 &&
          ((o = i.f1), (s = !0));
    }
    return o - e;
  }
  sole(t, e, n) {
    let a = "LR"[n ? 1 - t : t],
      o = 1 / 0;
    for (let s of this.Mt)
      s.part === a &&
        (s.kind === "F" || s.kind === "T") &&
        s.f1 >= e &&
        (o = Math.min(o, Math.max(0, s.f0 - e)));
    return o;
  }
  B0(t, e, n) {
    let a = "LR"[n ? 1 - t : t],
      o = 20;
    for (let s of this.Mt)
      s.part === a &&
        s.f0 >= e &&
        (o = Math.min(o === 20 ? 1 / 0 : o, s.f0 - e));
    return o;
  }
  heel(t, e, n) {
    let a = "LR"[n ? 1 - t : t],
      o = (i, c) =>
        this.Mt.find(
          (f) =>
            f.part === a && f.kind === i && c >= f.f0 - 0.1 && c <= f.f1 + 0.1,
        ),
      s = o("T", e);
    return s ? (o("F", s.f1) ? mt((s.f1 - e) / 12) : 1) : 0;
  }
  floor(t) {
    let e = null,
      n = null,
      a = null;
    for (let o of this.Mt)
      o.part[0] !== "H" &&
        (t < o.f0
          ? (a = a && a.f0 < o.f0 ? a : o)
          : t > o.f1
            ? (n = n && n.f1 > o.f1 ? n : o)
            : (e = Math.min(e ?? 9, o.p[1])));
    return (
      e ??
      (n && a
        ? It(n.p[1], a.p[1], mt((t - n.f1) / (a.f0 - n.f1)))
        : (n ?? a).p[1])
    );
  }
  force(t, e, n) {
    let a = this.f;
    if (!a) return null;
    let o = 6 * e + 3 * (n ? 1 - t : t);
    return [((n ? -1 : 1) * a[o]) / 10, a[o + 1] / 10, a[o + 2] / 10];
  }
  gn(t, e, n, a = "") {
    let o = a + "LR"[n ? 1 - t : t],
      s = 1 / 0,
      i = e;
    for (let c of this.Mt)
      if (c.part === o) {
        let f = rt(e, Math.ceil(c.f0 - 0.02), Math.floor(c.f1 + 0.02)),
          l = Math.abs(f - e);
        l < s && ((s = l), (i = f));
      }
    return i;
  }
  near(t, e, n, a = "", o = 8) {
    let s = a + "LR"[n ? 1 - t : t],
      i = o;
    for (let c of this.Mt)
      c.part === s && (i = Math.min(i, Math.max(0, c.f0 - e, e - c.f1)));
    return 1 - mt(i / o);
  }
  xn(t) {
    let e = this.rt;
    return e ? 1 - mt(Math.min(12, Math.max(0, e[0] - t, t - e[1])) / 12) : 0;
  }
  clear(t) {
    let e = this.close;
    return e ? 1 - mt(Math.min(12, Math.max(0, e[0] - t, t - e[1])) / 12) : 0;
  }
  effort(t, e, n, a = 0) {
    t = Math.round(t);
    let o = n.length,
      s = o / 2,
      i = this.side(a);
    for (let c = 0; c < o; c++) {
      let f = o * t + (e ? (c + s) % o : c);
      n[c] = (i ? It(this.m[f], i[0].m[f], i[1]) : this.m[f]) / 255;
    }
    return n;
  }
  stride(t) {
    let [e, n] = this.loop.map((a) => this.pose(a, !1, t).p);
    return n.map((a, o) => a - e[o]);
  }
};
function Gc(r, t) {
  let e = r.map((l, h) => (l && t[h] ? h : -1)).filter((l) => l >= 0),
    n = (l) => {
      let h = l[e[0]],
        u = l[e[1]] ?? h;
      return [
        (h.p[0] + u.p[0]) / 2,
        (h.p[2] + u.p[2]) / 2,
        u === h ? h.yaw : Math.atan2(h.p[0] - u.p[0], h.p[2] - u.p[2]),
      ];
    };
  if (!e.length) return null;
  let a = n(r),
    o = n(t),
    s = Gt(a[2] - o[2]),
    [i, c] = te.on([0, 0, s], o[0], o[1]),
    f = [a[0] - i, a[1] - c, s];
  return e.every((l) => {
    let [h, u] = te.on(f, t[l].p[0], t[l].p[2]);
    return (
      Math.hypot(h - r[l].p[0], t[l].p[1] - r[l].p[1], u - r[l].p[2]) < 0.004 &&
      Math.abs(Gt(t[l].yaw + s - r[l].yaw)) < 0.02
    );
  })
    ? f
    : null;
}
var Pa = class r {
  constructor(
    t,
    e,
    { flip: n = !1, alt: a = 0, again: o = !1, vt: s = !1 } = {},
  ) {
    Object.assign(this, {
      clip: t,
      T: e,
      flip: n,
      alt: a - t.touch(0, 0).p[1],
      again: o,
      vt: s,
      i: 0,
      ut: -1,
      off: !1,
      turns: 0,
      gap: null,
      Q0: null,
      bend: null,
      hip: new Jt(0, Vc),
      whim: t.arms && new Ba(t),
    });
  }
  keep(t) {
    let e = t.map((n, a) => {
      let o = this.clip.touch(a, this.i, this.flip, this.hip.x);
      if (!o) return null;
      let [s, i] = te.on(this.T, o.p[0], o.p[2]);
      return {
        d: [n[0] - s, n[1] - i, Gt(n[2] - this.T[2] - o.yaw)],
        w: 1,
        t: 0,
        n: 0,
      };
    });
    return (
      (this.gap = e.some(
        (n) =>
          n && (Math.hypot(n.d[0], n.d[1]) > 0.002 || Math.abs(n.d[2]) > 0.01),
      )
        ? e
        : null),
      this
    );
  }
  Ut(t, e) {
    let { clip: n, hip: a, i: o, flip: s, T: i } = this,
      c = t > Sn ? (t - Sn) / (1 - Sn) : (t - Sn) / Sn,
      f = a.x;
    if (!n.sides || (f === c && !a.v)) return this;
    (!e || (Math.abs(a.step(c, e) - c) < 0.001 && Math.abs(a.v) < 0.01)) &&
      ((a.x = c), (a.v = 0));
    let l = [0, 1].map((h) => {
      let u = this.gap?.[h] ?? null,
        [m, v] = [f, a.x].map((M) => n.touch(h, o, s, M));
      if (!m) return u;
      let [w, p] = [m, v].map((M) => te.on(i, M.p[0], M.p[2])),
        d = u?.d ?? [0, 0, 0];
      return {
        d: [d[0] + w[0] - p[0], d[1] + w[1] - p[1], Gt(d[2] + m.yaw - v.yaw)],
        r: u?.r,
        w: 1,
        t: 0,
        n: 0,
      };
    });
    return (l.some((h) => h) && (this.gap = l), this);
  }
  Ao(t, e) {
    let {
        clip: n,
        i: a,
        flip: o,
        T: s,
        hip: { x: i },
      } = this,
      [, , c] = s,
      f = n.pose(a, o, i).p,
      [l, h] = te.on(s, f[0], f[2]),
      u = [0, 0, c + t],
      m = te.on(u, f[0], f[2]);
    ((u[0] = l - m[0]), (u[1] = h - m[1]));
    let v = [0, 1].map((w) => {
      let p = this.gap?.[w] ?? null,
        d = n.touch(w, a, o, i);
      if (!d) return p;
      let [M, k] = [s, u].map((A) => te.on(A, d.p[0], d.p[2])),
        g = p?.d ?? [0, 0, 0];
      return {
        d: [g[0] + M[0] - k[0], g[1] + M[1] - k[1], Gt(g[2] - t)],
        r: te.on([0, 0, u[2] + d.yaw], e[w][0], e[w][2]),
        w: 1,
        t: 0,
        n: 0,
      };
    });
    ((this.T = u), v.some((w) => w) && (this.gap = v));
  }
  fade() {
    let { clip: t, i: e, flip: n } = this;
    ((this.gap = this.gap.map((a, o) => {
      if (!a || (!a.n && t.touch(o, e, n))) return a;
      let s = a.n || Math.max(5, Math.round(0.9 * t.B0(o, e, n))),
        i = a.t + 1;
      return i >= s ? null : { ...a, n: s, t: i, w: 1 - mt(i / s) };
    })),
      this.gap.some((a) => a) || (this.gap = null));
  }
  next(t = !0) {
    let e = this.clip;
    if (
      ((this.ut = this.i),
      (this.i += e.D0 && t ? this.D0() : 1),
      this.i > e.n - 1)
    )
      return ((this.i = e.n - 1), !1);
    if (e.loop && !this.off && this.i >= e.loop[1]) {
      let n = e.stride(this.hip.x),
        a = this.flip ? -n[0] : n[0];
      ((this.i += e.loop[0] - e.loop[1]),
        (this.ut = this.i - 1),
        (this.T = [...te.on(this.T, a, n[2]), this.T[2]]),
        (this.alt += n[1]),
        this.turns++);
    }
    return (this.gap && this.fade(), !0);
  }
  yn(t) {
    return t > this.ut && t <= this.i;
  }
  D0() {
    let {
        clip: {
          loop: [t, e],
          D0: n,
        },
        i: a,
      } = this,
      o = (this.Q0 ??= {
        r: new Jt(1, 0.1),
        to: 1,
        k: -1,
        b: [0, 1].map(() => new Jt(1, 0.35)),
        low: [1, 1],
      }),
      s = Math.random,
      i = !this.off && a >= t;
    if (i) {
      let f = this.turns * n.ft + Math.floor(((a - t) / (e - t)) * n.ft);
      if (
        f !== o.k &&
        ((o.k = f), (o.to = 1 + n.l0 * (s() + s() - 1)), n.bend)
      ) {
        let l = s();
        o.low = [0, 1].map(() => 1 - n.bend * rt(l + 0.3 * (s() - 0.5), 0, 1));
      }
    } else o.low = [1, 1];
    n.bend && (this.bend = o.b.map((f, l) => f.step(o.low[l], 1 / 60)));
    let c = a - Math.round(a);
    return i
      ? o.r.step(o.to, 1 / 60)
      : Math.abs(c) < 0.01 && Math.abs(o.r.x - 1) < 0.01
        ? ((o.r.x = 1), (o.r.v = 0), 1 - c)
        : o.r.step(1 - 0.06 * c, 1 / 60);
  }
  jump() {
    let { clip: t } = this,
      { cut: e, cutT: n } = t.side(this.hip.x)?.[0] ?? t,
      a = Math.round(this.i),
      o = e?.[a];
    if (!o) return null;
    let s = Math.abs(o),
      i = o < 0 ? !this.flip : this.flip,
      c = (l, h) => [0, 1, "HL", "HR"].map((u) => t.touch(u, l, h, this.hip.x)),
      f = Gc(c(a, this.flip), c(s, i));
    return f
      ? Object.assign(
          new r(t, te.mul(this.T, f), {
            flip: i,
            again: this.again,
            vt: this.vt,
          }),
          {
            alt: this.alt,
            i: s,
            ut: s - 1,
            off: !0,
            turns: this.turns,
            seam: n[a] / 60,
            gap: this.gap,
            hip: this.hip,
            whim: this.whim,
          },
        )
      : null;
  }
  U0(t, e, n, a = this.i, o = e) {
    let { hip: s } = this,
      i = [0, 1]
        .map((h) => [
          this.clip.touch(h, a, this.flip, s.x),
          t.touch(h, e, n),
          t.vn(h, e, n) + 1,
        ])
        .filter(([h, u]) => h && u),
      c = (h, u, m, v) => {
        let [w, , p] = h.pose(u, m, v).p;
        return [w, 0, p];
      };
    i.length ||
      i.push([{ p: c(this.clip, a, this.flip, s.x) }, { p: c(t, o, n) }, 1]);
    let f = i.reduce((h, u) => h + u[2], 0),
      l = (h) => i.reduce((u, [m, v, w]) => u + w * (m.p[h] - v.p[h]), 0) / f;
    return Object.assign(
      new r(t, [...te.on(this.T, l(0), l(2)), this.T[2]], { flip: n }),
      { alt: this.alt, i: e, ut: e - 1, gap: this.gap },
    );
  }
  match(t) {
    let e = this.clip.marks,
      n = t.marks;
    if (e.length !== n.length || e.some((i, c) => i[1] !== n[c][1]))
      return null;
    let a = [0, ...e.map((i) => i[0]), this.clip.n - 1],
      o = [0, ...n.map((i) => i[0]), t.n - 1],
      s = 0;
    for (; s < a.length - 2 && this.i >= a[s + 1]; ) s++;
    return Math.round(
      o[s] +
        ((this.i - a[s]) / Math.max(a[s + 1] - a[s], 1)) * (o[s + 1] - o[s]),
    );
  }
  wn() {
    return {
      clip: this.clip,
      i: this.i,
      T: this.T,
      alt: this.alt,
      flip: this.flip,
      play: this,
      gap: this.gap,
      turns: this.turns,
      bend: this.bend,
      k: this.hip.x,
    };
  }
  feet() {
    let { clip: t, flip: e, T: n } = this;
    return [0, 1].map((a) => {
      let o = t.touch(a, t.n - 1, e, this.hip.x),
        { d: s, w: i } = this.gap?.[a] ?? { d: [0, 0, 0], w: 0 },
        [c, f] = te.on(n, o.p[0], o.p[2]);
      return [c + i * s[0], f + i * s[1], n[2] + o.yaw + i * s[2]];
    });
  }
  floor() {
    return this.alt + this.clip.touch(0, this.clip.n - 1, this.flip).p[1];
  }
};
function $r({ clip: r, i: t, T: e, alt: n, flip: a, k: o, play: s, turns: i }) {
  let c = r.pose(t, a, o),
    [f, l] = te.on(e, c.p[0], c.p[2]);
  return (
    (c.p = [f, c.p[1] + n, l]),
    (c.q[0] = q.mul(q.axis(Bc, e[2]), c.q[0])),
    s?.whim ? s.whim.apply(c, r, t, a, i) : c
  );
}
async function _i(r) {
  let t = async (e) => {
    let n = await fetch(r + e);
    if (!n.ok) throw new Error(e + " " + n.status);
    return n;
  };
  return new Br(await t("gait.json").then((e) => e.json()), null);
}
function Kc(r, [t, e, n, a, o]) {
  let s = new Int16Array(r, t, e),
    i = new Float32Array(r, n, a),
    c = new Float32Array(e),
    f = o ? e / a : a;
  for (let l = 0; l < e; l++) c[l] = s[l] * i[o ? (l / f) | 0 : l % f];
  return c;
}
var Br = class {
  constructor(t, e) {
    ((this.m = t), (this.geo = t.geo), (this.n = t.dims), (this.k = t.kinds));
    for (let n of Object.values(this.k))
      for (let [a, o] of Object.entries(n.bin))
        n[a] = o.length > 2 ? Kc(e, o) : new Float32Array(e, o[0], o[1]);
  }
  has(t) {
    return !!this.k[t];
  }
};
function He(r, t, e, n) {
  let { K: a, Y: o } = r,
    s = e * (a - 1),
    i = Math.min(a - 2, Math.max(0, Math.floor(s))),
    c = s - i;
  for (let f = 0; f < t; f++) {
    let l = o[i * t + f],
      h = o[(i + 1) * t + f],
      u = i
        ? (h - o[(i - 1) * t + f]) / 2
        : h - l - (a > 2 ? (o[(i + 2) * t + f] - 2 * h + l) / 2 : 0),
      m =
        i < a - 2
          ? (o[(i + 2) * t + f] - l) / 2
          : h - l + (a > 2 ? (h - 2 * l + o[(i - 1) * t + f]) / 2 : 0);
    n[f] =
      c < 0
        ? l + u * c
        : c > 1
          ? h + m * (c - 1)
          : l +
            c * (u + c * (3 * (h - l) - 2 * u - m + c * (u + m - 2 * (h - l))));
  }
  return n;
}
var $n = Math.PI / 180,
  Io = 9 * $n,
  uo = 0.15,
  Bo = 5 * $n,
  Po = 0.028,
  _n = 0.565,
  Pr = 0.78,
  Wr = 0.8,
  Se = (r) => (r ? -1 : 1),
  rn = (r) => [Math.sin(r), Math.cos(r)],
  mo = (r) => [Math.cos(r), -Math.sin(r)],
  Bn = (r, t) => r[0] * t[0] + r[1] * t[1],
  Ke = (r, t, e) => [r[0] + t[0] * e, r[1] + t[1] * e],
  Ci = (r) => {
    ((uo = r.SW ?? uo),
      (Po = r.HW ?? Po),
      (_n = r.SL ?? _n),
      (Pr = r.K0 ?? Pr),
      (Wr = r.KL ?? Wr));
  },
  Ui = (r, t) =>
    [0, 1].map((e) => [...Ke(r, mo(t), (Se(e) * uo) / 2), t + Se(e) * Io]);
function sn(r) {
  let t = r[0][2] - Bo,
    e = r[1][2] + Bo;
  return {
    m: [(r[0][0] + r[1][0]) / 2, (r[0][1] + r[1][1]) / 2],
    y: t + Gt(e - t) / 2,
  };
}
var $o = [0.012, -0.012, 0.036],
  Nr = [0.017, 0.142, 0.045],
  Tc = 0.015,
  Li = (r, t) =>
    [$o, Nr].map(([e, n]) => Ke(Ke(r, mo(r[2]), Se(t) * e), rn(r[2]), n)),
  fo = (r, t) => [r[0] - t[0], r[1] - t[1]];
function Rc(r, t, e) {
  for (let n = 0; n < 6; n++) {
    let a = Li(r, t),
      o = Li(e, 1 - t),
      s = fo(a[1], a[0]),
      i = fo(o[1], o[0]),
      c = null,
      f = (w, p) => {
        let d = Ke(a[0], s, w),
          M = Ke(o[0], i, p),
          k = fo(d, M),
          g = Math.hypot(...k),
          A =
            g -
            ($o[2] + (Nr[2] - $o[2]) * w) -
            ($o[2] + (Nr[2] - $o[2]) * p) -
            Tc;
        (!c || A < c.g) && (c = { g: A, d: k, l: g });
      };
    for (let w of [0, 1])
      (f(w, rt(Bn(fo(Ke(a[0], s, w), o[0]), i) / Bn(i, i), 0, 1)),
        f(rt(Bn(fo(Ke(o[0], i, w), a[0]), s) / Bn(s, s), 0, 1), w));
    let l = s[0] * i[1] - s[1] * i[0],
      h = fo(o[0], a[0]),
      u = (h[0] * i[1] - h[1] * i[0]) / l,
      m = (h[0] * s[1] - h[1] * s[0]) / l;
    if (
      (Math.abs(l) > 1e-9 &&
        u >= 0 &&
        u <= 1 &&
        m >= 0 &&
        m <= 1 &&
        (c = { g: -0.1, d: Ke([0, 0], mo(e[2]), Se(t)), l: 1 }),
      c.g > -1e-4)
    )
      break;
    let v = Math.min(-c.g, 0.05) / Math.max(c.l, 1e-6);
    r = [r[0] + c.d[0] * v, r[1] + c.d[1] * v, r[2]];
  }
  return r;
}
function Xc(r, t, e, n, a) {
  let o = [n[0] - r[0], n[1] - r[1]],
    s = Math.hypot(...o),
    i = s > 0.12 ? Gt(Math.atan2(o[0], o[1]) - t) : 0,
    c = Math.sign(i) === Se(e),
    f = (a === 0 || Math.abs(i) > 70 * $n ? (c ? 52 : 34) : c ? 40 : 30) * $n,
    l = rt(i, -f, f),
    h = Math.abs(Gt(i - l)),
    u =
      _n *
      rt(1.08 - Math.abs(l) / (75 * $n) - h / (130 * $n), 0.12, 1) *
      (a === 0 ? Pr : 1);
  return { t: l, L: u, n: t + l, h: t + l * 0.6, r: s, Z: i };
}
function Vr(r, t, { k0: e = 0, ke: n = null, max: a = 14 } = {}) {
  let { m: o, y: s } = sn(r),
    i = s,
    c = e,
    f = Gt(Math.atan2(t[0] - o[0], t[1] - o[1]) - i),
    l = n ?? (f > 0 ? 0 : 1),
    h = [];
  r = r.map((d) => [...d]);
  let u = Ke(r[1 - l], mo(i), -Se(1 - l) * (n === null ? uo / 2 : Po));
  for (; h.length < a; ) {
    let { t: d, L: M, n: k, h: g, r: A, Z: x } = Xc(u, i, l, t, c),
      b = Bn([t[0] - u[0], t[1] - u[1]], rn(k)),
      y = Math.abs(Gt(x - d)) < 12 * $n || A < 0.15,
      F = M;
    y &&
      b <= _n * 1.57 &&
      (F = b <= _n * Wr ? Math.max(b, 0) : b <= _n * 1.6 ? (b / 2) * 1.12 : _n);
    let O = Ke(u, rn(y ? i + d * 0.75 : g), F),
      z = rt(1 - F / (0.6 * _n), 0, 1),
      S = r[1 - l],
      _ = k + Se(l) * (Bo + (Io - Bo) * z),
      L = Rc([...Ke(O, mo(k), Se(l) * (Po + (uo / 2 - Po) * z)), _], l, S),
      D = Bn([L[0] - S[0], L[1] - S[1]], rn(k)),
      U = {
        f: l,
        x: L[0],
        z: L[1],
        yaw: _,
        land: D > 0.24 ? "H" : "F",
        low: D < 0.24,
      };
    (h.push(U), (r[l] = [U.x, U.z, U.yaw]));
    let I = Bn([t[0] - O[0], t[1] - O[1]], rn(k));
    if (((u = O), (i = k), c++, (l = 1 - l), y && I < 0.06)) break;
  }
  let m = 1 - l,
    v = h[h.length - 1],
    w = r[m][2] - Se(m) * (v.land === "H" ? Bo : Io);
  v.yaw = w + Se(m) * Io;
  let p = Ke([v.x, v.z], mo(w), Se(l) * uo);
  return (
    h.push({ f: l, x: p[0], z: p[1], yaw: w + Se(l) * Io, land: "F", low: !1 }),
    h
  );
}
var Yc = (r, t) => {
  let e = t[0] - r[0],
    n = t[1] - r[1],
    a = Math.cos(r[2]),
    o = Math.sin(r[2]);
  return [e * a - n * o, e * o + n * a, Gt(t[2] - r[2])];
};
function jr(r, t, e) {
  let n = r.length,
    a = r[e].f,
    o = 1 - a,
    s = t[e][o],
    i = (l, h) => Yc(s, t[rt(l, 0, n)][h]),
    c = o ? -1 : 1;
  return {
    x: [
      ...[
        i(e, a),
        i(e > 0 ? e - 1 : 0, o),
        i(e + 1, a),
        i(e + 2, o),
        i(e + 3, a),
      ].flatMap((l) => [l[0] * c, l[1], l[2] * c]),
      ...[
        e === 0,
        e === 1,
        e === n - 1,
        e === n - 2,
        r[e].land === "H",
        r[e].low,
        e > 0 && r[e - 1].land === "H",
      ].map(Number),
    ],
    A: o,
    B: a,
    o: s,
    first: e === 0,
    last: e === n - 1,
    flat: e === n - 1 || r[e].low,
  };
}
var ie = 40,
  ja = 3,
  Qc = 4,
  Pn = 6,
  Wo = 9,
  _e = [12, 16],
  ye = [20, 30];
var qe = 3,
  fe = 4,
  Te = 5,
  xn = 6,
  Go = 7,
  Gr = 8,
  Vn = 9,
  qi = [ja, ye[0] + qe, ye[0] + Go, ye[1] + qe, ye[1] + Go],
  Zc = [
    "hips",
    "spine_1",
    "spine_2",
    "spine_3",
    "neck",
    "head",
    ...["left", "right"].flatMap((r) =>
      [
        "_shoulder",
        "_arm",
        "_elbow",
        "_hand",
        "_leg",
        "_knee",
        "_foot",
        "_toe_base",
      ].map((t) => r + t),
    ),
  ],
  tn = (r) => q.axis([1, 0, 0], r),
  Xe = (r) => q.axis(Ge, r),
  Wn = (r) => q.axis([0, 0, 1], r),
  Di = (r) => [r[0], -r[1], -r[2], r[3]],
  Re = 1 / 60,
  Jc = 0.0179,
  No = 8,
  Ii = 3e3,
  Nn = 1,
  Kr = 0.4,
  $i = { walk: 0.4, run: 0.15, drop: 0.15 },
  Ec = { walk: !0, run: !0, twist: !0 },
  Vo = (r) => 1 - mt((Math.abs(r) - 6 * R0) / (14 * R0)),
  Bi = 1.2 * R0,
  Pi = (r) => {
    for (let t of ye) r[t + Vn] = Bi * Math.log1p(Math.exp(r[t + Vn] / Bi));
  },
  Xr = class {
    constructor(t) {
      ((this.x = new Float64Array(t)),
        (this.v = new Float64Array(t)),
        (this.h = new Float64Array(t).fill(0.09)));
    }
    step(t) {
      let { x: e, v: n, h: a } = this;
      for (let o = 0; o < e.length; o++) {
        let s = 1.3862943611 / a[o],
          i = Math.exp(-s * t),
          c = n[o] + e[o] * s;
        ((e[o] = i * (e[o] + c * t)), (n[o] = i * (n[o] - c * s * t)));
      }
    }
  },
  Ko = class {
    constructor(t, e, n, a = []) {
      ((this.t = 0),
        (this.T = n),
        (this.own = a),
        (this.k = t.map((o, s) => {
          let i = this.end(s),
            c = -o - e[s] * i,
            f = -e[s] * i;
          return [
            o,
            e[s],
            0,
            (10 * c - 4 * f) / i ** 3,
            (-15 * c + 7 * f) / i ** 4,
            (6 * c - 3 * f) / i ** 5,
          ];
        })));
    }
    end(t) {
      return this.own[t] ?? this.T;
    }
    x(t, e = 0) {
      let n = this.t + e,
        a = this.k[t];
      return n >= this.end(t)
        ? 0
        : a[0] + n * (a[1] + n * n * (a[3] + n * (a[4] + n * a[5])));
    }
    v(t) {
      let e = this.t,
        n = this.k[t];
      return e >= this.end(t)
        ? 0
        : n[1] + e * e * (3 * n[3] + e * (4 * n[4] + e * 5 * n[5]));
    }
  },
  ji = 10,
  Yr = 3 + 3 * ji,
  Gi = Yr + 8,
  jo = Gi + 6,
  Hc = jo + 18,
  Tr = (r) => [r.gh, ...r.sp, ...r.arm[0], ...r.arm[1]],
  Na = (r, t) => vn(q.mul(r, q.$(t))),
  th = ({ w: r, d: t, r: e }, n, a) => {
    let o = te.on([0, 0, t[2]], ...e),
      s = $.sub(n, a),
      i = q.O(Xe(r * t[2]), s);
    return [
      r * (t[0] + o[0] - e[0]) + s[0] - i[0],
      0,
      r * (t[1] + o[1] - e[1]) + s[2] - i[2],
    ];
  },
  Ga = (r, t) => $.add(r.an, q.O(q.mul(r.q, q.$(t.nf)), t.ball)),
  Ka = (r) => q.mul(r.q, r.direct[3]),
  Qr = class extends Ko {
    constructor(t, e, n, a, o, s, i, c, f = [], l = [], h = [n, n]) {
      let u = (M, k) => {
          let g = Tr(M),
            A = Tr(k),
            x = $.sub(M.p, k.p);
          for (let b = 0; b < ji; b++) x.push(...Na(g[b], A[b]));
          if (
            (M.leg.forEach((b, y) => {
              let F = k.leg[y];
              x.push(b.k - F.k, ...vn(q.between(F.ax, b.ax)));
            }),
            !s)
          )
            return x;
          for (let b = 0; b < 2; b++) x.push(...Na(M.nk[b], k.nk[b]));
          return (
            M.leg.forEach((b, y) => {
              let F = k.leg[y];
              x.push(
                ...$.sub(Ga(b, c[y]), Ga(F, c[y])),
                ...Na(b.q, F.q),
                ...Na(Ka(b), Ka(F)),
              );
            }),
            x
          );
        },
        [m, v] = s || h,
        w = u(t, m),
        p = u(e, v);
      if (i) for (let M = 15; M < Yr; M++) w[M] = p[M] = 0;
      let d = (M) => {
        let k = M - jo,
          g = k % 9,
          A = k < 0 ? null : l[Math.floor(k / 9)];
        return A === "F" || (A === "T" && (g < 3 || g > 5));
      };
      (super(
        w,
        w.map((M, k) =>
          d(k) ? 0 : rt((M - p[k]) / a, k < 3 ? -2 : -12, k < 3 ? 2 : 12),
        ),
        o,
        w.map((M, k) => {
          let g = k >= jo ? f[Math.floor((k - jo) / 9)] : null;
          return g > 0 && g < o ? Math.max(g, 0.05) : o;
        }),
      ),
        (this.ot = c));
    }
    fold(t, e) {
      let [n, a] = this.knee[t];
      return It(
        n + a * 0.08 * (1 - Math.exp(-this.t / 0.08)),
        e,
        mt(this.t / this.T),
      );
    }
    put(t) {
      let e = (o) => [this.x(o), this.x(o + 1), this.x(o + 2)],
        n = (o, s) => q.mul(q.vec(e(o)), s),
        a = Tr(t).map((o, s) => n(3 + 3 * s, o));
      ((t.p = $.add(t.p, e(0))),
        (t.gh = a[0]),
        (t.sp = a.slice(1, 4)),
        (t.arm = [a.slice(4, 7), a.slice(7, 10)]),
        t.leg.forEach((o, s) => {
          let i = Yr + 4 * s;
          ((o.k += this.x(i)), (o.ax = q.O(q.vec(e(i + 1)), o.ax)));
        }),
        (t.solve = !0),
        !(this.k.length < Hc || !t.film) &&
          ((t.nk = t.nk.map((o, s) => n(Gi + 3 * s, o))),
          t.leg.forEach((o, s) => {
            let i = jo + 9 * s,
              c = this.ot[s],
              f = $.add(Ga(o, c), e(i)),
              l = n(i + 6, Ka(o));
            ((o.q = n(i + 3, o.q)),
              (o.an = $.sub(f, q.O(q.mul(o.q, q.$(c.nf)), c.ball))),
              (o.direct = [...o.direct.slice(0, 3), q.mul(q.$(o.q), l)]));
          })));
    }
  },
  eh = 2.6,
  Wi = 2.02,
  Va = 0.6,
  nh = 2.7,
  Ni = { arms: { in: 0.6, out: 0.2 } },
  oh = { arms: !0, squat: !0 },
  ah = ["index", "middle", "ring", "pinky"],
  rh = -0.005,
  sh = {
    n0: [
      ["index", 28],
      ["middle", 24],
      ["ring", 21],
      ["pinky", 21],
    ],
    from: 12,
    bend: [18, 9],
    thumb: [
      [1, 8, 0],
      [2, 4, 1],
      [3, 10, 1],
    ],
  },
  Rr = 1.5,
  Vi = {
    run: 9.3,
    stairs: 9.3,
    hop: 9,
    skip: 8,
    jump: 7.5,
    push: 7.5,
    w2r: 6,
    r2w: 6,
    squat: 5,
    lunge: 5,
    drop: 4,
    walk: 3.5,
    Fo: 3.5,
    both: 3,
    each: 3,
    calf: 2.8,
    twist: 2.8,
    side: 2.3,
  },
  Ta = class extends Da {
    te = [];
    constructor(t, e) {
      let n = e.geo,
        { J: a, index: o } = t;
      Ci(n);
      let s = ["left", "right"].map((i, c) => {
        let [f, l, h] = ["_leg", "_knee", "_foot"].map((m) => a[o[i + m]]),
          u = Se(c);
        return {
          hip: $.sub(f, a[0]),
          a: $.sub(l, f),
          b: $.sub(h, l),
          H: n.H[c],
          hn: $.U([n.hn[0], u * n.hn[1], u * n.hn[2]]),
        };
      });
      (super(t, {
        names: Zc,
        side: s,
        elbow: { left: n.el, right: [n.el[0], -n.el[1], -n.el[2]] },
        valgus: n.valgus,
      }),
        (this.book = e),
        (this.g = n),
        this.ot.forEach((i, c) => {
          let f = Se(c),
            l = c ? Di(n.Nfoot) : n.Nfoot;
          ((i.heel = [f * n.heel[0], n.RH - i.H, n.heel[1]]),
            (i.ball = [f * n.mtp[0], n.mtp[1] + n.HA - i.H, n.mtp[2]]),
            (i.nf = q.mul(Xe(-n.ty * f), l)),
            (i.tx = q.O(q.$(i.nf), [1, 0, 0])));
        }),
        (this.nu = [n.Nua, Di(n.Nua)]),
        (this.tmp = new Float64Array(ie)),
        (this.sway = new Ua(this)),
        this.reset());
    }
    get ct() {
      return No;
    }
    reset() {
      (this.touch?.reset(), (this.collar = null), (this.q0 = null));
      for (let t of this.arms) ((t.lp = null), (t.hf = {}), (t.hw = {}));
      ((this.breath = null),
        (this.Ae = 1),
        (this.laid = 0),
        (this.I0 = null),
        this.sway.reset(),
        (this.t = 0),
        (this.dt = Re),
        (this.Z = { squat: 0, raise: 0, curl: 0 }),
        (this.xt = !1),
        (this.talk = !1),
        (this.look = this.a0 = null),
        (this.eye = [0, 0]),
        (this.bt = 9),
        (this.hi = 0),
        (this.stat = {}),
        (this.E0 = null),
        (this.un = [0, 0]),
        (this.speed = 0),
        (this.heading = 0),
        (this.p = [0, 0]),
        (this.gz = {
          w: new Ue(0),
          x: new Ue(0),
          y: new Ue(0),
          hy: null,
          hp: new Jt(0, 0.09),
          k: new Jt(0, 0.2),
          t: 4,
          mode: "cam",
          dx: 0,
          dy: 0,
          on: 0,
        }),
        (this.sh = new Ue(0)),
        (this.heel = [0, 0]),
        (this.up = [0, 0]),
        (this.ns = 5),
        (this.tk = new Ca()),
        (this.open = [0, 0]),
        (this.pr = new Jt(0, 0.07)),
        (this.wr = new Jt(0, 0.07)),
        (this.fl = new Jt(0, 0.07)),
        (this.flat = [0, 0]),
        (this.wide = [0, 0]),
        (this.layer = !1),
        (this.next = null),
        (this.queue = null),
        (this.film =
          this.cue =
          this.lt =
          this.lift =
          this.seam =
          this.src =
          this.S =
          this.S1 =
            null),
        (this.alt = 0),
        (this.At = null),
        (this.Kt = []),
        (this.far = [null, null]),
        (this.fade = new Xr(ie)));
      for (let t of ye) for (let e = 0; e < 10; e++) this.fade.h[t + e] = 0.055;
      ((this.F = Ui([0, 0], 0)),
        (this.mode = "stand"),
        (this.st = []),
        (this.H = []),
        (this.i = 0),
        (this.seg = null),
        (this.goal = null),
        (this.c = this.w = null),
        this.pose(Re));
    }
    P0() {
      this.press ??= new Co(this.body, this.arms);
    }
    Ut = Sn;
    play(t, e = {}) {
      ((this.cue = { clip: t, o: e }),
        (this.goal = this.next = this.lt = null),
        (this.xt = !1),
        t.key !== "walk" && this.mode !== "act" && (this.Z.raise = 0),
        this.film
          ? (this.film.off ||= !this.way(t))
          : this.mode === "walk"
            ? this.stop()
            : this.mode === "act" && this.Ft());
    }
    way(t) {
      let e = this.film,
        n = e.then?.clip ?? e.clip,
        a =
          !e.off &&
          this.te.find((o) => o.way[0] === n.key && o.way[1] === t.key);
      return a && (n.loop ? e.then || e.i <= n.loop[1] : e.i <= a.from + Nn)
        ? a
        : null;
    }
    hop() {
      let t = this.film;
      if (t.Fe) {
        let c = t.Fe,
          f =
            t.match(c) ??
            (t.clip.marks.some(([l, h]) => h === "down" && t.yn(l))
              ? c.marks[0][0]
              : null);
        if (f !== null)
          return Object.assign(t.U0(c, f, t.flip), {
            again: t.again,
            vt: t.vt,
            turns: t.turns,
            off: t.off,
            seam: 0.4,
          });
      }
      if (t.then && t.i >= t.clip.n - 1) {
        let { clip: c, o: f } = t.then,
          l = c.loop[0],
          h = t.clip.n - 1,
          u = (d, M) => {
            let k = d.clip.pose(M, d.flip, d.hip.x).p;
            return te.on(d.T, k[0], k[2]);
          },
          m = u(t, h),
          v = u(t, h - 1),
          w = (d) => {
            let M = u(d, d.i);
            return Math.hypot(M[0] - 2 * m[0] + v[0], M[1] - 2 * m[1] + v[1]);
          },
          p = [l, l + 1, l + 2]
            .map((d) => t.U0(c, d, t.flip, h, l))
            .reduce((d, M) => (w(M) < w(d) ? M : d));
        return Object.assign(p, {
          again: !!f.again,
          vt: !!f.vt,
          off: t.off,
          seam: 0.15,
        });
      }
      let e = this.cue && !t.then && this.way(this.cue.clip);
      if (!e) return null;
      if (!t.clip.loop) {
        if (t.i !== e.from + Nn) return null;
        let c = t.U0(e, Nn + 1, t.flip, t.i, Nn);
        return (
          (c.then = this.cue),
          (c.seam = $i[e.way[0]]),
          (this.cue = null),
          (this.alt = t.alt + t.clip.floor(t.i)),
          c
        );
      }
      let [n, a] = t.clip.loop,
        o = (a - n) / 2,
        s = t.i - n - Nn;
      if (s !== 0 && s !== o) return null;
      let i = t.U0(e, Nn + 1, s ? !t.flip : t.flip, t.i, Nn);
      return (
        (i.then = this.cue),
        (i.seam = $i[e.way[0]]),
        (this.cue = null),
        i
      );
    }
    swap(t) {
      let e = this.film;
      return !e || e.off || !e.clip.marks || !t.marks
        ? !1
        : ((this.cue = null), (e.Fe = t === e.clip ? null : t), !0);
    }
    Ft() {
      if (((this.Z.squat = 0), this.seg.name !== "arms")) {
        this.Z.raise = 0;
        return;
      }
      (this.shake(), this.done());
    }
    halt() {
      ((this.cue = null), this.film && (this.film.off = !0));
    }
    roll(t, e) {
      !this.still &&
      t.key === "run" &&
      this.te.find((a) => a.way[0] === "walk" && a.way[1] === "run") &&
      this.clips?.walk
        ? (this.start(this.clips.walk, { again: !0 }),
          (this.cue = { clip: t, o: e }))
        : this.start(t, e);
    }
    start(t, e) {
      let { m: n, y: a } = sn(this.F);
      ((this.cue = null),
        (this.seg = null),
        (this.mode = "clip"),
        (this.film = new Pa(t, [...n, a], { alt: this.alt, ...e })
          .Ut(this.Ut)
          .keep(this.F)));
    }
    playing() {
      let t = this.film,
        { Z: e } = this;
      (t.Ut(
        this.cue &&
          !t.then &&
          this.way(this.cue.clip) &&
          !(t.i < t.clip.loop?.[0] - 34)
          ? Sn
          : this.Ut,
        Re,
      ),
        (this.lt || this.next || e.squat || (e.raise && !this.layer)) &&
          (t.off = !0));
      let n = this.hop();
      if (n) {
        this.film = n;
        return;
      }
      let a = t.clip.loop,
        o =
          !Ec[t.clip.key] ||
          this.cue ||
          this.next ||
          this.lt ||
          this.xt ||
          e.squat ||
          (e.raise && !this.layer),
        s = t.next(!this.still),
        i =
          s &&
          t.off &&
          (o || !a || t.i <= a[1]) &&
          (t.wait = (t.wait ?? 0) - Re) <= 0 &&
          t.jump();
      (i && ((this.film = i), (i.wait = i.seam)),
        !s &&
          ((this.F = t.feet()),
          (this.alt = t.floor()),
          (this.c = this.w = null),
          this.fade.x.fill(0),
          this.fade.v.fill(0),
          (this.far = [null, null]),
          (this.sh = new Ue(0)),
          (this.ns = this.t + 4),
          (this.film = null),
          (this.mode = "stand"),
          (this.ended = t),
          !(this.alt > 0.001) &&
            (this.cue
              ? this.roll(this.cue.clip, this.cue.o)
              : t.again &&
                !t.off &&
                this.roll(t.clip, {
                  again: !0,
                  vt: t.vt,
                  flip: t.vt ? !t.flip : t.flip,
                }))));
    }
    bn(t, e = 1.2) {
      (this.lift ? this.lift.to !== t : this.alt !== t) &&
        (this.lift = { from: this.alt, to: t, t: 0, T: e });
    }
    shift(t, e) {
      let n = new Map(),
        a = (l, h = 0, u = 1) => {
          if (!l) return l;
          let m = n.get(l);
          return (
            m || ((m = l.slice()), (m[h] += t), (m[u] += e), n.set(l, m)),
            m
          );
        },
        o = (l) => l.map((h) => a(h)),
        s = (l) => {
          if (!l || n.has(l)) return n.get(l);
          let h = l.slice();
          for (let u of [0, ...ye]) ((h[u] += t), (h[u + 2] += e));
          return (n.set(l, h), h);
        },
        i = (l) => ({ ...l, x: l.x + t, z: l.z + e }),
        c = (l) => {
          l.f = { ...l.f, o: a(l.f.o) };
        };
      for (let l of ["goal", "next", "rc", "p"]) this[l] = a(this[l]);
      ((this.F = o(this.F)),
        (this.H = this.H.map(o)),
        (this.st = this.st.map(i)),
        this.queue && (this.queue.st = this.queue.st.map(i)),
        this.lt?.o && (this.lt.o = a(this.lt.o)),
        this.seg && (c(this.seg), this.seg.next && c(this.seg.next)),
        this.film && (this.film.T = a(this.film.T)),
        (this.c = s(this.c)),
        (this.w = s(this.w)),
        (this.line = this.line.map((l) => ({
          ...l,
          c: l.film ? l.c : s(l.c),
          F: l.F && o(l.F),
          film: l.film && { ...l.film, T: a(l.film.T) },
        }))),
        (this.now = this.line[0]));
      let f = (l) =>
        l && !n.has(l)
          ? (n.set(l, l),
            (l.p = a(l.p, 0, 2)),
            l.leg.forEach((h) => {
              h.an = a(h.an, 0, 2);
            }))
          : 0;
      (f(this.S),
        f(this.S1),
        (this.E0 = this.E0?.map((l) => a(l, 0, 2))),
        (this.Me = a(this.Me, 0, 2)));
    }
    Mn(t, e) {
      ((this.xt = !1), (this.cue = this.lt = null), this.head([t, e]));
    }
    kn() {
      ((this.xt = !1),
        (this.cue = this.next = null),
        (this.lt = {}),
        this.film
          ? (this.film.off = !0)
          : this.mode === "act" && this.seg.name === "squat"
            ? (this.Z.squat = 0)
            : this.lift || this.along());
    }
    along() {
      let { m: t, y: e } = sn(
          this.mode === "walk"
            ? this.H[Math.min(this.i + 1, this.H.length - 1)]
            : this.F,
        ),
        n = this.lt;
      ((n.o ??= t), (n.y ??= e));
      let a = rn(n.y),
        o = (t[0] - n.o[0]) * a[0] + (t[1] - n.o[1]) * a[1] + 6;
      this.head([n.o[0] + o * a[0], n.o[1] + o * a[1]]);
    }
    get Rt() {
      return (
        this.lt?.y ??
        this.film?.T[2] ??
        sn(this.mode === "walk" ? this.H[this.i] : this.F).y
      );
    }
    get ground() {
      let t = this.now.film;
      return t
        ? t.clip.stage === "steps"
          ? Math.max(0, this.body.root[1] - this.body.J[0][1])
          : t.alt + t.clip.floor(t.i)
        : this.now.alt;
    }
    get busy() {
      return (
        this.xt ||
        !!this.lt ||
        !!this.film ||
        !!this.cue ||
        !!this.lift ||
        this.mode === "walk"
      );
    }
    get idle() {
      return (
        this.mode === "stand" &&
        !(this.film || this.cue || this.next || this.lift || this.xt || this.lt)
      );
    }
    stop() {
      if (
        ((this.goal = this.lt = null),
        this.film && (this.film.off = !0),
        this.mode === "walk" && this.st.length - this.i > 2)
      ) {
        let { m: t, y: e } = sn(this.H[this.i + 1]),
          n = rn(e);
        this.head([t[0] + 0.32 * n[0], t[1] + 0.32 * n[1]]);
      }
    }
    ze(t, e, n = [t]) {
      let a = n[n.length - 1];
      for (let o of e)
        ((a = a.map((s, i) => (i === o.f ? [o.x, o.z, o.yaw] : s))), n.push(a));
      return n;
    }
    head(t) {
      if (this.sway.ge) {
        this.next = t;
        return;
      }
      if (this.film || this.lift) {
        (this.film && (this.film.off = !0), (this.next = t));
        return;
      }
      this.goal = t;
      let e = this.seg;
      if (this.mode !== "walk") {
        if (this.mode === "act" && this.seg.name === "squat") {
          ((this.next = t), (this.Z.squat = 0));
          return;
        }
        (this.mode === "act" && this.shake(),
          (this.st = Vr(this.F, t)),
          this.begin());
        return;
      }
      if (e.kind === "E") {
        this.next = t;
        return;
      }
      let n = e.kind === "D" || e.t < 0.25 * e.T,
        a = n ? this.i : this.i + 1,
        o = this.st.slice(0, a),
        s = n ? this.st[this.i].f : 1 - this.st[this.i].f;
      if (!n) {
        let i = o[a - 1],
          c = this.H[a - 1][1 - i.f],
          f = rn(i.yaw);
        this.i === this.st.length - 1 && (i.low = !0);
      }
      ((this.st = [...o, ...Vr(this.H[a], t, { ke: s, k0: a })]),
        (this.H = this.ze(null, this.st.slice(a), this.H.slice(0, a + 1))),
        this.again());
    }
    begin() {
      ((this.H = this.ze(this.F, this.st)),
        (this.i = 0),
        (this.mode = "walk"),
        this.sh.et(0, 0.35),
        (this.ns = this.t + 6),
        this.hold(),
        this._t("D"),
        this.join());
    }
    zo({ st: t, wait: e = 0 }) {
      this.queue = { st: t, at: this.t + e };
      for (let n = 0; n < No; n++) this.$t(Re);
    }
    again() {
      let t = this.seg,
        e = t.t / t.T;
      (this.hold(),
        this._t(t.kind),
        (this.seg.t = e * this.seg.T),
        this.join());
    }
    Xt() {
      return null;
    }
    _t(t, e) {
      let n = e?.f ?? jr(this.st, this.H, this.i),
        a = e?.q ?? this.Xt(n, t === "E"),
        o = t === "S" ? a.S : a.D,
        s = (this.seg = {
          kind: t,
          f: n,
          q: a,
          p: o,
          t: 0,
          T: o.T,
          ev: o.ev * o.T,
          end: null,
          roll: null,
        });
      if (
        (t === "D" &&
          !n.first &&
          this.st[this.i - 1].land !== "H" &&
          (s.ev = 0),
        t === "S" && n.flat && (s.ev = s.T),
        t === "D" && !n.first && s.ev > 0)
      ) {
        let i = n.A,
          c = ye[i],
          f = this.at(s, s.ev);
        s.roll = [
          [c + fe, f[c + fe]],
          [c + Te, f[c + Te]],
          [c + qe, Gt(f[c + qe] - this.H[this.i][i][2])],
        ];
      }
      if (t === "S") {
        let i = this.i === this.st.length - 1,
          c = i ? n : jr(this.st, this.H, this.i + 1),
          f = (s.next = { f: c, q: this.Xt(c, i) }),
          l = this.at(s, s.T),
          h = this.$0(He(f.q.D, ie, 0, this.tmp), c.A, c.o);
        s.end = new Float64Array(ie);
        for (let g = 0; g < ie; g++) s.end[g] = h[g] - l[g];
        let u = n.B,
          m = this.H[this.i + 1][u],
          v = ye[u],
          w = this.st[this.i].land === "H",
          p = w ? Math.max(h[v + fe], 2 * R0) : 0,
          d = w ? m[2] + rt(Gt(h[v + qe] - m[2]), -5 * R0, 5 * R0) : m[2],
          M = w ? rt(h[v + Te], -4 * R0, 4 * R0) : 0,
          k = this.Yt(u, m, p, d, M);
        ([k[0], k[1], k[2], d, p, M].forEach((g, A) => {
          s.end[v + A] = g - l[v + A];
        }),
          w || (s.end[v + xn] = -l[v + xn]));
        for (let g of qi) s.end[g] = Gt(s.end[g]);
      }
      return s;
    }
    advance(t) {
      let e = this.seg,
        n = e.t + t - e.T;
      if (n < 0) {
        e.t += t;
        return;
      }
      if (
        (this.fade.step(e.T - e.t),
        (e.t = e.T),
        this.hold(),
        e.kind === "D"
          ? this._t("S", e)
          : e.kind === "S"
            ? (this.i++,
              (this.F = this.H[this.i]),
              this.i < this.st.length
                ? this._t("D", e.next)
                : (this.i--, this._t("E", e.next)))
            : ((this.mode = "stand"), (this.seg = null), (this.goal = null)),
        this.join(),
        this.fade.step(n),
        (this.Se = !0),
        this.seg && (this.seg.t = n),
        e.kind === "S" &&
          this.lt &&
          this.st.length - this.i <= 5 &&
          this.along(),
        !this.seg && this.next)
      ) {
        let a = this.next;
        ((this.next = null), this.head(a));
      }
    }
    $0(t, e, n, a = new Float64Array(ie)) {
      let o = Se(e),
        s = Math.cos(n[2]),
        i = Math.sin(n[2]),
        c = (f, l) => {
          let h = o * t[l],
            u = t[l + 2];
          ((a[f] = n[0] + s * h + i * u),
            (a[f + 1] = t[l + 1]),
            (a[f + 2] = n[1] - i * h + s * u));
        };
      (c(0, 0), (a[ja] = n[2] + o * t[ja]), (a[4] = t[4]), (a[5] = o * t[5]));
      for (let f of [Pn, Wo])
        ((a[f] = t[f]), (a[f + 1] = o * t[f + 1]), (a[f + 2] = o * t[f + 2]));
      for (let f = 0; f < 2; f++) {
        let l = f ^ e;
        for (let v = 0; v < 4; v++) a[_e[l] + v] = t[_e[f] + v];
        let h = ye[l],
          u = ye[f],
          m = this.ot[l];
        (c(h, u),
          (a[h + 1] += m.H - this.g.HA),
          (a[h + qe] = n[2] + o * t[u + qe]),
          (a[h + fe] = t[u + fe]),
          (a[h + Te] = o * t[u + Te]),
          (a[h + xn] = t[u + xn]),
          (a[h + Go] = n[2] + o * t[u + Go]),
          (a[h + Gr] = o * t[u + Gr]),
          (a[h + Vn] = t[u + Vn]));
      }
      if (this.c) for (let f of qi) a[f] = this.c[f] + Gt(a[f] - this.c[f]);
      return a;
    }
    at(t, e) {
      return this.$0(He(t.p, ie, e / t.T, this.tmp), t.f.A, t.f.o);
    }
    _e(t, e = new Float64Array(ie)) {
      let n = this.book.m.lean;
      return He(
        (this.So ??= {
          K: n.length,
          Y: Float64Array.from(n.flatMap((a) => Array.from(a))),
        }),
        ie,
        Math.abs(t),
        e,
      );
    }
    Oe(t) {
      let { x: e, v: n } = this.sh,
        a = e < 0 ? 1 : 0,
        o = Math.abs(e),
        s = 0.15 * Math.abs(n),
        i = (m, v) => this.$0(this._e(m, this.tmp), v, t),
        c = i(o, a);
      if (o >= s) return c;
      let f = i(o, 1 - a),
        l = (o * o + s * s) / (2 * s),
        h = i(l, 0),
        u = i(l, 1);
      for (let m = 0; m < ie; m++) c[m] = (c[m] - f[m] + h[m] + u[m]) / 2;
      return c;
    }
    rest() {
      let { m: t, y: e } = sn(this.F),
        n = this.Oe([...t, e]),
        a = (f, l, h) =>
          0.5 * Math.sin(this.t * f) +
          0.3 * Math.sin(this.t * l + 1.3) +
          0.2 * Math.sin(this.t * h + 4.1),
        o = 0.0022 * a(1.37, 2.41, 0.61),
        s = 0.0038 * a(1.13, 2.09, 0.47),
        i = Math.cos(e),
        c = Math.sin(e);
      return (
        (n[0] += i * o + c * s),
        (n[2] += i * s - c * o),
        (n[Qc] += 0.0025 * a(0.91, 1.73, 0.39)),
        n
      );
    }
    act(
      t,
      e,
      n = 0,
      a = n || this.still ? 0 : (Ni[t]?.[e] ?? 0),
      o = new Jt(1, 0.11),
      s = null,
    ) {
      let { m: i, y: c } = sn(this.F),
        f = this.book.m.acts[t][e][n];
      (this.hold(),
        (this.seg = {
          kind: "A",
          name: t,
          part: e,
          i: n,
          f: { A: 0, B: 1, o: [...i, c], first: !1 },
          p: f,
          t: a,
          lo: n || this.still ? 0 : (Ni[t]?.[e] ?? 0),
          T: f.T,
          rate: o,
          N0: s,
          ev: 0,
          end: null,
        }),
        (this.mode = "act"),
        this.join());
    }
    _o(t) {
      ((this.Z.raise = 1),
        this.act(t, "in"),
        (this.seg.t = this.seg.T),
        this.fade.x.fill(0),
        this.fade.v.fill(0),
        (this.far = [null, null]),
        this.pose(Re));
    }
    later(t, e) {
      return He(
        t.p,
        ie,
        (e - Wa * Re) / t.p.T,
        (this.Oo ??= new Float64Array(ie)),
      ).subarray(_e[0], _e[0] + 4);
    }
    finish(t, e, n) {
      let a = t.N0,
        o = (i) => He(a, ie, rt(i, 0, Wi) / a.T, new Float64Array(ie)),
        s = o(Wi);
      _e.forEach((i, c) => {
        let f = o(Va + e - (c ? 0 : Wa * Re));
        for (let l = i; l < i + 4; l++) n[l] += f[l] - s[l];
      });
    }
    ee(t, e) {
      let n = this.Oe(t.f.o),
        a = this.$0(this._e(0, this.tmp), 0, t.f.o);
      for (let o = 0; o < ie; o++) e[o] += n[o] - a[o];
    }
    et(t, e) {
      let n = this.at(t, e);
      if (
        (oh[t.name] && n.set(this.later(t, e), _e[0]),
        t.N0 && this.finish(t, e, n),
        t.kind === "A" && (this.sh.x || this.sh.v) && this.ee(t, n),
        t.end)
      ) {
        let a = mt(e / t.T);
        for (let o = 0; o < ie; o++) n[o] += t.end[o] * a;
      }
      if (t.roll && e < t.ev) {
        let a = mt(e / t.ev);
        for (let [o, s] of t.roll) n[o] -= s * a;
      }
      return n;
    }
    qt(t = 0) {
      let e = this.seg,
        n = e ? this.et(e, e.t + t * (e.rate?.x ?? 1)) : this.rest(),
        { x: a, v: o } = this.fade;
      for (let s = 0; s < ie; s++) n[s] += a[s] + o[s] * t;
      (Pi(n), this.away(n, t));
      for (let s = 0; s < 2; s++) {
        let i = this.contact(s, t);
        (i === "T" && (n[ye[s] + fe] += this.heel[s]), this.settle(n, s, i, t));
      }
      return n;
    }
    hold() {
      let e = (this.o = this.qt()),
        n = (this.ov = new Float64Array(ie));
      if (this.seg) {
        let a = this.qt(-0.001);
        for (let o = 0; o < ie; o++) n[o] = (e[o] - a[o]) / 0.001;
      } else if (this.w)
        for (let a = 0; a < ie; a++) n[a] = (this.c[a] - this.w[a]) / this.dt;
    }
    join() {
      let e = this.seg,
        { o: n, ov: a, fade: o } = this,
        s = e ? this.et(e, e.t) : this.rest(),
        i = e ? this.et(e, e.t + 0.001 * (e.rate?.x ?? 1)) : s;
      this.alike(n, a, s);
      for (let c = 0; c < ie; c++)
        ((o.x[c] = n[c] - s[c]),
          (o.v[c] = rt(
            a[c] - (i[c] - s[c]) / 0.001,
            c < 3 ? -2 : -12,
            c < 3 ? 2 : 12,
          )));
      if (this.At && !this.At[0].u) {
        this.far = [null, null];
        for (let c of _e)
          for (let f = 0; f < 4; f++) o.x[c + f] = o.v[c + f] = 0;
        return;
      }
      _e.forEach((c, f) => {
        let l = [0, 1, 2, 3],
          h = this.far[f],
          u = l.map((v) => o.x[c + v] - (h?.x(v) ?? 0)),
          m = Math.hypot(u[0], u[1], u[2]);
        if (m > 0.6) {
          this.far[f] = new Ko(
            l.map((v) => o.x[c + v]),
            l.map((v) => o.v[c + v]),
            0.5 + 0.35 * Math.min(3, m),
          );
          for (let v of l) o.x[c + v] = o.v[c + v] = 0;
        } else if (h)
          for (let v of l) ((o.x[c + v] = u[v]), (o.v[c + v] -= h.v(v)));
      });
    }
    away(t, e = 0) {
      _e.forEach((n, a) => {
        let o = this.far[a];
        if (o) for (let s = 0; s < 4; s++) t[n + s] += o.x(s, e);
      });
    }
    alike(t, e, n) {
      for (let a of _e) {
        let o = (l, h) => n[a + h] + Gt(l - n[a + h]),
          s = [o(t[a], 0), o(t[a + 1], 1), o(t[a + 2], 2)],
          i = [
            o(t[a] + Math.PI, 0),
            o(Math.PI - t[a + 1], 1),
            o(t[a + 2] + Math.PI, 2),
          ],
          c = (l) => Math.hypot(l[0] - n[a], l[1] - n[a + 1], l[2] - n[a + 2]),
          f = c(i) < c(s);
        ((f ? i : s).forEach((l, h) => {
          t[a + h] = l;
        }),
          f && (e[a + 1] *= -1));
      }
    }
    reach(t, e) {
      let n = this.ot[t];
      return Math.sqrt(n.sq + 2 * (n.c0 + n.am * Math.cos(e)));
    }
    tilt(t, e, n) {
      return q.mul(Xe(t), q.mul(tn(-e), Wn(n)));
    }
    Yt(t, e, n, a = e[2], o = 0) {
      let s = this.ot[t],
        i = n > 0 ? s.heel : s.ball,
        c = $.add([e[0], s.H, e[1]], q.O(Xe(e[2]), i));
      if (n > 0) {
        let f = rn(a),
          l = this.g.RH * n;
        ((c[0] -= l * f[0]), (c[2] -= l * f[1]));
      }
      return $.sub(c, q.O(this.tilt(a, n, o), i));
    }
    contact(t, e = 0) {
      let n = this.seg;
      if (!n || (n.kind !== "S" && n.kind !== "D")) return "F";
      let a = t === n.f.A,
        o = n.t + e;
      return n.kind === "S"
        ? a
          ? o < n.ev
            ? "F"
            : "T"
          : "S"
        : n.f.first
          ? a || o < n.ev
            ? "F"
            : "T"
          : a
            ? o < n.ev
              ? "H"
              : "F"
            : "T";
    }
    settle(t, e, n, a = 0) {
      let o = ye[e],
        s = this.F[e],
        i = this.ot[e],
        c = this.seg,
        f;
      if (n === "F")
        ((t[o + qe] = s[2]),
          (t[o + fe] = t[o + Te] = t[o + xn] = 0),
          (f = this.Yt(e, s, 0)));
      else if (n === "T")
        ((t[o + fe] = Math.min(0, t[o + fe])),
          (t[o + qe] = s[2]),
          (t[o + Te] = 0),
          (t[o + xn] = -t[o + fe]),
          (f = this.Yt(e, s, t[o + fe])));
      else if (n === "H") {
        let l = 1 - mt(((c.t + a) / c.ev - 0.5) / 0.5);
        ((t[o + fe] = Math.max(0, t[o + fe]) * l),
          (t[o + Te] *= l),
          (t[o + qe] = s[2] + Gt(t[o + qe] - s[2]) * l),
          (f = this.Yt(e, s, t[o + fe], t[o + qe], t[o + Te])));
      } else {
        let l = this.tilt(t[o + qe], t[o + fe], t[o + Te]),
          h = i.ball[1] + i.H,
          u = q.O(l, i.ball)[1],
          m = q.O(this.tilt(t[o + qe], t[o + fe] + t[o + xn], t[o + Te]), [
            0,
            -h,
            0.055,
          ])[1],
          v = Math.min(q.O(l, i.heel)[1] - this.g.RH, u - h, u + m) + t[o + 1];
        v < 0 && (t[o + 1] -= v);
      }
      if (f) for (let l = 0; l < 3; l++) t[o + l] = f[l];
    }
    step(t) {
      (this.sway.step(t), this.$t(t), this.show(t));
    }
    $t(t) {
      ((this.t += t),
        (this.dt = t),
        this.mode === "walk"
          ? (this.Z.raise && (this.layer = !0), this.advance(t))
          : this.mode === "act"
            ? this.An(t)
            : this.film
              ? (this.Z.raise &&
                  this.film.clip.key === "walk" &&
                  (this.layer = !0),
                this.playing())
              : this.stand(t));
      let e = this.At && this.lower(t),
        n = this.frame(t);
      (e && (n.over = e), this.line.push(n), this.line.shift());
    }
    pose(t) {
      let e = this.frame(t);
      ((this.line = Array.from({ length: No + 1 }, () => ({
        ...e,
        d: [0, 0, 0],
        e: [0, 0],
      }))),
        (this.mt = null),
        this.show(t));
    }
    stand(t) {
      if (this.sway.ge) {
        this.sh.step(t);
        return;
      }
      if (this.lift) {
        let e = this.lift;
        if (
          ((e.t = Math.min(e.T, e.t + t)),
          (this.alt = It(e.from, e.to, mt(e.t / e.T))),
          this.sh.step(t),
          e.t < e.T)
        )
          return;
        this.lift = null;
      }
      if (this.next) {
        let e = this.next;
        ((this.next = null), this.head(e));
        return;
      }
      if (
        this.cue &&
        ((this.cue.clip.key === "walk" && this.layer && this.Z.raise) ||
          (this.hi < 0.001 && (!this.At || this.cue.clip.line)))
      ) {
        this.roll(this.cue.clip, this.cue.o);
        return;
      }
      if (this.queue && this.t >= this.queue.at) {
        ((this.st = this.queue.st.map((e) => ({ ...e }))),
          (this.queue = null),
          this.begin());
        return;
      }
      if (
        ((this.layer &&= this.Z.raise || this.hi > 0.001),
        this.Z.squat
          ? this.hi < 0.001 && !this.At
          : this.Z.raise && !this.layer && !this.xt && !this.lt)
      ) {
        (this.sh.et(0, 0.7), this.act(this.Z.squat ? "squat" : "arms", "in"));
        return;
      }
      if (this.lt) {
        this.along();
        return;
      }
      if (!this.still && this.t > this.ns) {
        let e = Math.random,
          n =
            Math.abs(this.sh.to) > 0.1 && e() < 0.35
              ? 0
              : (this.sh.to > 0.1
                  ? -1
                  : this.sh.to < -0.1 || e() < 0.5
                    ? 1
                    : -1) *
                (0.7 + 0.3 * e());
        (this.sh.et(n, 1.2 + 0.6 * e()), (this.ns = this.t + 5 + 8 * e()));
      }
      this.sh.step(t);
    }
    An(t) {
      let e = this.seg,
        { squat: n, raise: a } = this.Z,
        o = e.name === "squat" ? n : a,
        s = this.book.m.acts[e.name][e.part],
        i = e.i === s.length - 1,
        c = e.part === "rep",
        f = e.part === "out" || o || e.t > (c ? 0.42 : 0.85) * e.T,
        l =
          e.name === "squat" &&
          !o &&
          (this.cue || this.next || this.xt || this.lt || a)
            ? eh
            : 1;
      if ((this.sh.step(t), e.name === "arms" && n)) {
        (this.shake(), this.done());
        return;
      }
      let h = e.t + e.rate.step(f ? l * (c && o ? this.Ae : 1) : -l, t) * t;
      if (
        (c && o && h >= e.T
          ? ((e.t = h - e.T),
            (e.N0 = null),
            this.still ||
              (this.Ae = 1 + 0.06 * (Math.random() + Math.random() - 1)))
          : (e.t = rt(h, e.lo, e.T)),
        e.part === "in" &&
          o &&
          !this.still &&
          e.t >= Va &&
          this.book.m.acts[e.name].rep)
      ) {
        this.act(e.name, "rep", 0, e.t - Va, e.rate, e.p);
        return;
      }
      if (c) {
        !o &&
          (f ? e.t >= e.T : e.t <= 0) &&
          (!f && e.N0
            ? ((e.t = h), this.act(e.name, "in", 0, Va + h, e.rate))
            : this.act(e.name, "out", 0, nh, f ? e.rate : void 0));
        return;
      }
      e.t >= e.T
        ? i
          ? e.part === "out"
            ? this.done()
            : o ||
              (e.name === "arms" && !this.still
                ? (this.shake(), this.done())
                : this.act(e.name, "out"))
          : this.act(e.name, e.part, e.i + 1)
        : e.t <= e.lo && !f && this.done();
    }
    shake() {
      this.Z.raise = 0;
      let t = {
          ...this.seg,
          u: 0,
          hand: [this.pr, this.wr, this.fl].map((n) =>
            Object.assign(new Jt(n.x, n._0), { v: n.v }),
          ),
        },
        e = He(t.p, ie, t.t / t.T, this.tmp);
      ((t.span = _e.map(
        (n, a) =>
          0.55 +
          0.32 * Math.acos(Math.cos(e[n]) * Math.cos(e[n + 1])) +
          (a ? 0 : 0.06),
      )),
        (this.At = [t, ...(this.At ?? [])]));
    }
    lower(t) {
      let e = this.At.filter((n) => (n.u += t) < Math.max(...n.span));
      return (
        (this.At = e.length ? e : null),
        this.At &&
          e
            .map((n) => this.Fn(n, t))
            .reduceRight(
              (n, a) => a.map((o, s) => ({ ...o, zn: n[s] })),
              [null, null],
            )
      );
    }
    Fn(t, e) {
      t.t = rt(t.t + t.rate.step(0, e) * e, 0, t.T);
      let n = He(t.p, ie, t.t / t.T, new Float64Array(ie)),
        a = Array.from(
          He({ K: t.p.K, Y: t.p.X }, 3, t.t / t.T, [0, 0, 0]),
          (o, s) => t.hand[s].step(o, e),
        );
      return _e.map((o, s) => ({
        a: Array.from(
          s || t.name !== "arms" ? n.subarray(o, o + 4) : this.later(t, t.t),
        ),
        x: a,
        e: 1 - mt(t.u / t.span[s]),
      }));
    }
    lay(t, e) {
      let n = (a, o, s) => q.mul(Xe(-a * s), q.mul(Wn(o * s), Xe(a * s)));
      return (
        this.arms.forEach((a, o) => {
          for (let s = e[o]; s; s = s.zn) {
            let { a: i, x: c, e: f } = s;
            if (f < 1e-5) continue;
            let l = a.s,
              [h, u, m] = this.i0(a, o, i, c),
              [v, w, p] = t.arm[o],
              d = q.O(h, a.u),
              M = Math.acos(rt(-d[1], -1, 1)),
              k = It(
                rt(Math.atan2(d[2], l * d[0]), 0, Math.PI / 2),
                26 * R0,
                mt((M - 120 * R0) / (40 * R0)),
              ),
              g = [l * Math.cos(k), 0, Math.sin(k)],
              A = q.O(v, a.u),
              x = Math.atan2($.dot(A, g), -A[1]),
              b = q.between(A, [
                g[0] * Math.sin(x),
                -Math.cos(x),
                g[2] * Math.sin(x),
              ]),
              y = (F) => {
                let O = It(x, M, F),
                  z =
                    72 *
                    R0 *
                    mt((O - 35 * R0) / (105 * R0)) *
                    mt(F / 0.3) *
                    mt((M - 60 * R0) / (80 * R0));
                return q.mul(
                  n(k, O, l),
                  q.mul(
                    Xe(l * z),
                    q.mul(
                      q.$(n(k, x, l)),
                      q.mul(q.slerp(q.id(), b, mt(F / 0.5)), v),
                    ),
                  ),
                );
              };
            ((t.arm[o] = [
              q.mul(y(f), q.slerp(q.id(), q.mul(q.$(y(1)), h), mt(f))),
              q.slerp(w, u, f),
              q.slerp(p, m, f),
            ]),
              (this.flat[o] = It(this.flat[o], c[2], f)),
              (this.wide[o] *= 1 - f));
          }
        }),
        t
      );
    }
    i0(t, e, [n, a, o, s], [i, c]) {
      let f = Se(e);
      return [
        q.mul(tn(-n), q.mul(Wn(f * a), q.mul(Xe(f * o), this.nu[e]))),
        q.axis(t.hinge, s - this.g.EL0),
        q.mul(q.axis(t.fd, f * i), q.axis(t.curl, c)),
      ];
    }
    done() {
      if (
        (this.hold(),
        (this.seg = null),
        (this.mode = "stand"),
        this.join(),
        this.next)
      ) {
        let t = this.next;
        ((this.next = null), this.head(t));
      }
    }
    ye() {
      let { film: t, walk: e } = this.now,
        n = t
          ? t.clip.key.split("_")[0]
          : e
            ? "walk"
            : this.mode === "act"
              ? this.seg.name
              : null,
        a = n ? (Vi[n] ?? 2) + 0.15 * (t?.clip.load ?? 0) : Rr;
      return {
        hard: Math.max(0, (a - Rr) / (Vi.run - Rr)),
        free: !this.still && !e && !t?.clip.line && !t?.clip.press,
      };
    }
    xe() {
      return this.Z.raise && this.layer && !this.Z.squat;
    }
    ahead() {
      let t = this.H[Math.min(this.i + 3, this.H.length - 1)];
      return t ? [(t[0][0] + t[1][0]) / 2, (t[0][1] + t[1][1]) / 2] : null;
    }
    Sn(t) {
      let e = this.seg,
        n = 2 * this.book.m.muscles.length,
        a = (this.tm ??= new Float64Array(n)),
        o = (this.effort ??= new Float64Array(n)),
        s = 1 - Math.exp(-t / 0.04),
        i = 0;
      if (e?.p.M) (He({ K: e.p.K, Y: e.p.M }, n, e.t / e.T, a), (i = e.f.A));
      else {
        let c = this.book.m.leanM,
          f = Math.abs(this.sh.x) * (c.length - 1),
          l = Math.min(c.length - 2, Math.floor(f));
        for (let h = 0; h < n; h++)
          a[h] = c[l][h] + (c[l + 1][h] - c[l][h]) * (f - l);
        i = this.sh.x < 0 ? 1 : 0;
      }
      for (let c = 0; c < n; c++)
        o[c] += (rt(a[i ? (c + n / 2) % n : c], 0, 1) - o[c]) * s;
    }
    frame(t) {
      if (this.film) {
        let p = this.film.wn(),
          d = 2 * this.book.m.muscles.length,
          M = p.clip.effort(
            p.i,
            p.flip,
            (this.tm ??= new Float64Array(d)),
            p.k,
          ),
          k = (this.effort ??= new Float64Array(d)),
          g = 1 - Math.exp(-t / 0.02);
        for (let x = 0; x < d; x++) k[x] += (M[x] - k[x]) * g;
        let A = [0, 1].map((x) => p.clip.touch(x, p.i, p.flip)?.kind ?? "S");
        return (
          (this.Le = A),
          {
            film: p,
            kind: A,
            c: new Float64Array(ie),
            effort: Float64Array.from(k),
            hand: [0, 0, 0],
            walk: !1,
            act: !0,
          }
        );
      }
      (this.Sn(t),
        this.far.forEach((p, d) => {
          p && (p.t += t) >= p.T && (this.far[d] = null);
        }));
      let { ot: e, seg: n, fade: a } = this;
      this.Se ? (this.Se = !1) : a.step(t);
      let o = n ? this.et(n, n.t) : this.rest();
      for (let p = 0; p < ie; p++) o[p] += a.x[p];
      (Pi(o), this.away(o));
      let s = [7, 7],
        i = [1, 1],
        c = [],
        f = [0, 0],
        l = this.F;
      for (let p = 0; p < 2; p++) {
        let d = ye[p],
          M = (c[p] = this.contact(p));
        if (M === "T" && this.Le?.[p] === "F") {
          let x = this.et(n, n.t)[d + fe],
            b = this.et(n, n.t - 0.001)[d + fe];
          ((a.x[d + fe] = -x),
            (a.v[d + fe] = -(x - b) / 0.001),
            (o[d + fe] = 0));
        }
        (this.settle(o, p, M),
          (f[p] = this.up[p] = M === "T" ? this.up[p] + t : 0),
          ((this.Le ??= [])[p] = M));
        let k = n ? n.t / n.T : 1,
          g = n && p === n.f.A;
        ((i[p] = M === "S" ? mt((k - 0.45) / 0.5) ** 2 : 1),
          (s[p] =
            !n || (n.kind !== "S" && n.kind !== "D" && n.kind !== "E")
              ? 7
              : n.kind === "S"
                ? g
                  ? 7
                  : 0.8 * mt((k - 0.55) / 0.45) ** 2
                : n.kind === "E"
                  ? g
                    ? 7
                    : 0.8 + 6.2 * mt(n.t / 0.12)
                  : n.f.first
                    ? g
                      ? 7
                      : 7 * (1 - mt((n.t - n.ev) / (n.T - n.ev))) ** 2
                    : g
                      ? 0.8 + 6.2 * mt(k)
                      : 7 * (1 - mt(k)) ** 2));
      }
      let h = ye.map((p) => Vo(o[p + Vn]));
      ((this.w = this.c), (this.c = o.slice()));
      let u = n?.p.X
        ? He({ K: n.p.K, Y: n.p.X }, 3, n.t / n.T, [0, 0, 0])
        : [0, 0, 0];
      (this.pr.step(u[0], t), this.wr.step(u[1], t), this.fl.step(u[2], t));
      let m = this.hips(o),
        v = n?.kind === "S" || n?.kind === "D",
        w = s.map((p, d) => p + h[d] * (v ? 8 * p + 40 * i[d] : 2 * p));
      return {
        c: o,
        kind: c,
        near: i,
        load: s,
        Ot: h,
        Nt: w,
        F: l,
        gh: m,
        ho: e.map((p) => q.O(m, p.hip)),
        len: ye.map((p, d) => this.reach(d, o[p + Vn])),
        lift: f.map((p, d) =>
          c[d] === "T"
            ? (0.0084 * Math.max(s[d] / 7, 0.001)) /
              Math.max(1e-4, mt(p / 0.1) ** 2)
            : 0,
        ),
        effort: Float64Array.from(this.effort),
        hand: [this.pr.x, this.wr.x, this.fl.x],
        alt: this.alt,
        walk: this.mode === "walk",
        act: this.mode === "act",
        d: [0, 0, 0],
        e: [0, 0],
      };
    }
    show(t) {
      this.steady();
      let e = (this.now = this.line[0]),
        n = e.film?.play ?? null,
        a =
          this.S?.film &&
          this.S1?.film &&
          n !== this.src &&
          n?.seam &&
          e.film.i > 1 &&
          [1, 2].map((w) => {
            let p = this.Ce({
                ...e,
                c: new Float64Array(ie),
                film: { ...e.film, i: e.film.i - w },
              }),
              d = this.Kt[w - 1];
            return d ? this.lay(p, d) : p;
          }),
        o = e.film ? this.Ce(e) : this._n(e, t),
        s =
          !a && n !== this.src && this.Kt.some((w) => w)
            ? this.Kt.map((w) => {
                let p = { ...o, arm: [...o.arm] },
                  { flat: d, wide: M } = this;
                return (
                  (this.flat = [...d]),
                  (this.wide = [...M]),
                  w && this.lay(p, w),
                  (this.flat = d),
                  (this.wide = M),
                  p
                );
              })
            : void 0,
        { body: i, ix: c, ot: f } = this,
        l = i.local,
        h = e.over ? this.lay(o, e.over) : o;
      this.Kt = [e.over, this.Kt[0]];
      {
        let w = o.q0?.map(vn) ?? [
            [0, 0, 0],
            [0, 0, 0],
          ],
          p = (this.collar ??= { x: w, d: null, t: Kr });
        (n !== this.src &&
          ((p.d = p.x.map((M, k) => $.sub(M, w[k]))), (p.t = 0)),
          (p.t += t));
        let d = p.t < Kr && p.d ? 1 - mt(p.t / Kr) : 0;
        ((p.x = d ? w.map((M, k) => $.it(M, p.d[k], d)) : w),
          (this.q0 = p.x.map(q.vec)));
      }
      if (n !== this.src) {
        if (this.S) {
          let w = e.kind.map(
            (p, d) =>
              (a || !n) &&
              p === "F" &&
              this.kind?.[d] === "F" &&
              this.seam?.Nt[d] !== !1 &&
              Math.min(Vo(this.bends[d][0]), Vo(h.leg[d].k)) > 0.9,
          );
          ((this.seam = new Qr(
            this.S,
            this.S1 ?? this.S,
            h,
            t,
            n?.seam ?? 0.6,
            a,
            e.over?.every((p) => p.e > 0.95),
            f,
            a
              ? [0, 1].map((p) => n.clip.sole(p, e.film.i, e.film.flip) / 60)
              : [],
            a ? e.kind : [],
            s,
          )),
            (this.seam.from = this.S.leg.map((p) => p.free ?? this.S.W0 ?? 0)),
            (this.seam.Nt = w),
            (this.seam.hold = [0, 0]),
            (this.seam.knee = this.bends),
            (this.seam.ramp = a ? 0.12 : 0.3),
            (this.tip = [null, null]));
        }
        this.src = n;
      }
      if (this.seam)
        if (((this.seam.t += t), this.seam.t >= this.seam.T)) this.seam = null;
        else {
          let w = h.leg.map((M) => M.k);
          (this.seam.put(h),
            h.leg.forEach((M, k) => {
              this.seam.Nt[k] && (M.k = this.seam.fold(k, w[k]));
            }));
          let p = this.seam.t / this.seam.T,
            d = this.seam.ramp;
          ((h.W0 = mt(p / d) * (1 - mt((p - 1 + d) / d))),
            h.leg.forEach((M, k) => {
              M.free = this.seam.Nt[k]
                ? 0
                : It(this.seam.from[k], 1, mt(p / d)) *
                  (1 - mt((p - 1 + d) / d));
            }),
            this.stretch(h, e.kind),
            this.On(h, e));
        }
      ((this.S1 = this.S),
        (this.S = h),
        (this.kind = e.kind),
        (h = this.sway.put(h, e)),
        (this.gh = l[c.hips] = h.gh),
        (i.root = h.p),
        h.sp.forEach((w, p) => {
          l[c["spine_" + (p + 1)]] = w;
        }),
        (l[c.neck] = h.nk[0]),
        (l[c.head] = h.nk[1]),
        this.arms.forEach((w, p) => {
          ((l[c[w.n + "_shoulder"]] = q.id()),
            ["_arm", "_elbow", "_hand"].forEach((d, M) => {
              l[c[w.n + d]] = h.arm[p][M];
            }));
        }),
        f.forEach((w, p) => {
          let d = h.leg[p];
          if (d.direct && !h.solve) {
            (d.direct.forEach((k, g) => {
              l[w.j[g]] = k;
            }),
              (this.stat[w.n + "Knee"] = (d.k + w.ph) / R0),
              (this.stat[w.n + "Gap"] = 0));
            return;
          }
          let M = this.leg(
            p,
            $.add(h.p, q.O(h.gh, w.hip)),
            d.an,
            { ax: d.ax, sw: 0, q: d.q },
            h.gh,
            d.dm,
            d.near,
            d.k,
            h.solve ? Vo(d.k) * (1 - (d.free ?? h.W0)) : d.Ot,
            h.solve ? 0.0015 : 0,
          );
          if (M) for (let k = 0; k < 3; k++) e.c[ye[p] + k] += M[k];
          l[w.j[3]] = d.direct ? d.direct[3] : d.toe;
        }),
        (this.bends = f.map((w, p) => {
          let d = this.stat[w.n + "Knee"] * R0 - w.ph,
            M = this.bends?.[p];
          return [d, M ? (d - M[0]) / t : 0];
        })),
        (this.out = { p: [...h.p], q: [h.gh] }),
        this.extra(t),
        i.fk());
      let u = e.film?.clip.xn(e.film.i) ?? 0;
      this.laid = rt(u, (this.laid ?? 0) - t / 0.2, (this.laid ?? 0) + t / 0.2);
      let m = mt(this.laid),
        v = m ? this.Ln(h, m, t) : (this.I0 = null);
      ((this.touch ??= new _a(i)).step(
        t,
        m,
        v,
        e.film?.clip.clear(e.film.i) ?? 0,
      ),
        e.film?.clip.press && this.Cn(e.film),
        this.measure(t));
    }
    Cn({ clip: t, i: e, T: n, alt: a, flip: o }) {
      this.press ??= new Co(this.body, this.arms);
      let { body: s, ix: i } = this,
        { pos: c, local: f } = s,
        l = !1,
        h = (m, v) => this.qn(t, v, m, n, a, o);
      if (
        (this.arms.forEach((m, v) => {
          let w = t.near(v, e, o, "H", 15);
          if (!w) return;
          let p = i[m.n + "_hand"],
            d = this.press.of[v],
            M = t.gn(v, e, o, "H"),
            k = t.touch(v ? "HR" : "HL", M, o),
            [g, A] = te.on(n, k.p[0], k.p[2]),
            { p: x, g: b } = h(m, e);
          ((x =
            M === e
              ? [g, k.p[1] + a, A]
              : $.add([g, k.p[1] + a, A], $.sub(x, h(m, M).p))),
            (b = q.mul(
              q.between(q.O(t.u0.lay && e > M ? h(m, M).g : b, d.up), Ge),
              b,
            )),
            this.ne(
              m,
              $.add(
                c[p],
                $.mul($.sub([x[0], x[1] + d.high - Jc, x[2]], c[p]), w),
              ),
              b,
              w,
              0.08 * w * (1 - w) + (0.007 + 0.005 * (this.S.W0 ?? 0)) * w,
            ));
          for (let y in d.q) f[y] = q.slerp(f[y], d.q[y], w);
          l = !0;
        }),
        l && s.fk(),
        !t.u0.lay)
      )
        return;
      this.arms
        .map((m, v) => {
          let w = 1 - t.near(v, e, o, "H", 15),
            p =
              a +
              rh -
              Math.min(...ah.map((k) => c[i[`${m.n}_hand_${k}_4`]][1])),
            d = w * 0.004 * Math.log1p(Math.exp(Math.min(p / 0.004, 40)));
          if (d < 1e-4) return !1;
          let M = i[m.n + "_hand"];
          return (this.ne(m, $.add(c[M], [0, d, 0]), s.G[M], 1, 0), !0);
        })
        .some((m) => m) && s.fk();
    }
    qn(t, e, n, a, o, s) {
      let { J: i } = this.body,
        { ix: c } = this,
        { p: f, q: l } = $r({ clip: t, i: e, T: a, alt: o, flip: s }),
        h = l[0],
        u = f,
        m = i[0];
      for (let v of [
        "spine_1",
        "spine_2",
        "spine_3",
        n.n + "_shoulder",
        n.n + "_arm",
        n.n + "_elbow",
        n.n + "_hand",
      ]) {
        let w = i[c[v]];
        ((u = $.add(u, q.O(h, $.sub(w, m)))),
          (m = w),
          (h = q.mul(h, l[t.names.indexOf(v)])));
      }
      return { p: u, g: h };
    }
    ne(t, e, n, a, o = 0.08 * a * (1 - a)) {
      let {
          body: { J: s, G: i, pos: c, local: f },
          ix: l,
        } = this,
        [h, u, m, v] = ["_shoulder", "_arm", "_elbow", "_hand"].map(
          (I) => l[t.n + I],
        ),
        w = c[u],
        p = $.sub(c[m], w),
        d = $.sub(c[v], c[m]),
        M = q.O(i[m], t.hinge),
        k = $.dot(p, p) + $.dot(d, d),
        g = $.dot(p, M) * $.dot(d, M),
        A = $.dot(p, d) - g,
        x = $.dot(p, $.cross(M, d)),
        b = Math.hypot(A, x),
        y = $.sub(e, w),
        F = $.len(y),
        O = 0.9999 * Math.sqrt(k + 2 * (g + b)),
        z =
          o > 1e-6 && F > O - o
            ? O - o * Math.exp((O - o - F) / o)
            : Math.min(F, O),
        S = q.axis(
          t.hinge,
          Math.atan2(x, A) + Math.acos(rt(((z * z - k) / 2 - g) / b, -1, 1)),
        ),
        _ = i[u],
        L = q.mul(i[m], S),
        D = $.add(c[m], q.O(L, $.sub(s[v], s[m]))),
        U = q.between($.U($.sub(D, w)), $.U(y));
      ((f[m] = q.mul(f[m], S)),
        (f[u] = q.mul(q.$(i[h]), q.mul(U, _))),
        (f[v] = q.mul(q.$(q.mul(U, L)), q.slerp(i[v], n, a))));
    }
    Ln(t, e, n) {
      let { body: a, ix: o } = this,
        { J: s, pos: i, local: c } = a,
        { n0: f, from: l, bend: h, thumb: u } = sh;
      this.I0 ??= [0, 1].map(() =>
        [...f.map(() => l * R0), 0].map((v) => ({ a: v, left: Lo })),
      );
      let m = this.arms.map((v, w) => {
        let p = t.gh,
          d = t.p,
          M = s[o.hips],
          k = i[o[v.n + "_hand"]],
          [g, A, x] = t.arm[w],
          b = (S) =>
            [1, 2, 3].map((_) => {
              let L = o[`${v.n}_hand_${S}_${_}`];
              return [L, c[L]];
            });
        for (let [S, _] of [
          ["spine_1", t.sp[0]],
          ["spine_2", t.sp[1]],
          ["spine_3", t.sp[2]],
          [v.n + "_shoulder", null],
          [v.n + "_arm", g],
          [v.n + "_elbow", A],
          [v.n + "_hand", x],
        ]) {
          let L = s[o[S]];
          ((d = $.add(d, q.O(p, $.sub(L, M)))),
            (M = L),
            _ && (p = q.mul(p, _)));
        }
        this.ne(v, $.add(k, $.mul($.sub(d, k), e)), p, e);
        let y = [...f.map(([S]) => S), "thumb"].map(b),
          F = $.U($.cross(v.side, v.tb)),
          O = (S, _) => {
            let { a: L } = this.I0[w][S];
            if (y[S + 1])
              return _
                ? q.axis(v.curl, h[_ - 1] * R0)
                : q.mul(
                    q.axis(v.curl, L),
                    q.axis(v.side, v.s * qa[f[S][0]][0] * R0),
                  );
            let [, D, U] = u[_],
              I = q.axis(v.th[U], D * R0);
            return _ ? I : q.mul(q.axis(F, -L), I);
          },
          z = (S) =>
            y[S].forEach(([_, L], D) => {
              c[_] = q.slerp(L, O(S, D), e);
            });
        return (y.forEach((S, _) => z(_)), z);
      });
      return (
        a.fk(),
        (v, w) => {
          let p = mt(2 - (2 * Math.min(...w.slice(0, 4))) / Lo);
          [...f.map(([, d]) => [l, d, -10]), [0, 0, -20]].forEach(
            ([d, M, k], g) => {
              let A = this.I0[v][g],
                x = Math.min(Lo, w[g] / Math.max(e, 0.3)),
                b = It(d * R0, Math.min(A.a + x, M * R0), p),
                y = rt(
                  Math.min(
                    A.a + (b - A.a) * (1 - Math.exp(-n / 0.35)),
                    A.a + x - Math.max(0, A.left) * Math.exp(-n / 0.05),
                  ),
                  k * R0,
                  M * R0,
                );
              ((A.left = A.a + x - y), (A.a = y), m[v](g));
            },
          );
        }
      );
    }
    Ce(t) {
      let { clip: e } = t.film,
        { p: n, q: a, of: o } = $r(t.film),
        s = (y) => a[e.names.indexOf(y)],
        i = a[0],
        c = [1, 2, 3].map((y) => s("spine_" + y)),
        f = vn(q.mul(c[0], q.mul(c[1], c[2]))),
        l = vn(q.mul(s("neck"), s("head")));
      ((this.It = [0, 0, 0]),
        (this.heel = [0, 0]),
        (this.Ot = [0, 0]),
        (this.near = [1, 1]));
      let { flat: h = 0, high: u = 0, wide: m = 0, wt: v = 0, lay: w } = e.u0;
      ([f[0], f[2], f[1]].forEach((y, F) => {
        t.c[Pn + F] = y;
      }),
        [l[0], l[2], l[1]].forEach((y, F) => {
          t.c[Wo + F] = y;
        }));
      let p = this.ot.map((y, F) => {
        let O = ["_leg", "_knee", "_foot", "_toe_base"].map((D) => s(y.n + D)),
          z = q.mul(i, O[0]),
          S = q.mul(z, O[1]),
          _ = $.add(n, q.O(i, y.hip)),
          L = q.mul(O[1], q.$(y.rv));
        return {
          direct: O,
          k: 2 * Math.atan2($.dot(L, y.hn), L[3]) - y.ph,
          ax: q.O(z, y.hn),
          an: $.add($.add(_, q.O(z, y.a)), q.O(q.mul(S, q.$(y.rv)), y.b)),
          q: q.mul(S, O[2]),
          dm: 0,
          near: e.near(F, t.film.i, t.film.flip),
        };
      });
      o &&
        this.ot.forEach((y, F) => {
          let { T: O, alt: z } = t.film,
            S = this.body.J,
            _ = $.sub(S[y.j[3]], S[y.j[2]]),
            L = q.axis(Ge, O[2]),
            [D, U] = o.slice(0, 2).map((o0) => {
              let X = ["_leg", "_knee", "_foot", "_toe_base"].map(
                  (J) => o0.q[e.names.indexOf(y.n + J)],
                ),
                Y = q.mul(o0.q[0], X[0]),
                n0 = q.mul(Y, X[1]),
                G = q.mul(n0, X[2]);
              return {
                r: G,
                u: q.mul(G, X[3]),
                t: $.add(
                  $.add(
                    $.add(o0.p, q.O(o0.q[0], y.hip)),
                    $.add(q.O(Y, y.a), q.O(q.mul(n0, q.$(y.rv)), y.b)),
                  ),
                  q.O(G, _),
                ),
              };
            }),
            I = D.t.map((o0, X) => It(o0, U.t[X], o[2])),
            [V, B] = te.on(O, I[0], I[2]),
            W = q.slerp(D.r, U.r, o[2]),
            H = p[F],
            t0 = q.mul(L, W),
            e0 = $.sub([V, I[1] + z, B], q.O(t0, _));
          ((H.an = H.an.map((o0, X) => It(o0, e0[X], H.near))),
            (H.q = q.slerp(H.q, t0, H.near)),
            (H.direct[3] = q.slerp(
              H.direct[3],
              q.mul(q.$(W), q.slerp(D.u, U.u, o[2])),
              H.near,
            )));
        });
      let d = t.film.gap;
      d?.forEach((y, F) => {
        if (!y) return;
        let O = p[F],
          z = $.add(n, q.O(i, this.ot[F].hip)),
          S = $.sub(O.an, z),
          _ = $.add(
            S,
            y.r
              ? th(y, Ga(O, this.ot[F]), O.an)
              : [y.w * y.d[0], 0, y.w * y.d[1]],
          );
        ((O.an = $.add(z, $.mul(_, It(1, $.len(S) / $.len(_), mt(y.t / 6))))),
          (O.q = q.mul(Xe(y.w * y.d[2]), O.q)));
      });
      let M = ["left", "right"].map((y) =>
        ["_arm", "_elbow", "_hand"].map((F) => s(y + F)),
      );
      (e.u0.ct && (M[0] = e.i0(0, t.film.i, Wa, t.film.flip, t.film.turns)),
        (this.wt = v),
        (this.flat = this.arms.map((y, F) =>
          Math.max(
            w
              ? h *
                  Math.max(
                    ...[0, w[1]].map((O) =>
                      e.near(F, t.film.i - O, t.film.flip, "H", w[0]),
                    ),
                  )
              : h,
            u *
              mt(
                (Math.acos(rt(-q.O(M[F][0], y.u)[1], -1, 1)) - 35 * R0) /
                  (45 * R0),
              ),
          ),
        )),
        (this.wide = this.arms.map(
          (y, F) =>
            m *
            mt(
              (q.O(M[F][0], $.add(y.seg[0], q.O(M[F][1], y.seg[1])))[1] + 0.3) /
                0.42,
            ),
        )));
      let k = t.film.bend;
      k &&
        this.arms.forEach((y, F) => {
          M[F][1] = q.slerp(q.id(), M[F][1], k[t.film.flip ? 1 - F : F]);
        });
      let { turn: g = 0, bend: A = !1, open: x = 0 } = e.u0;
      (g || x) &&
        this.arms.forEach((y, F) => {
          let [O, z, S] = M[F],
            _ = (2 * Math.atan2($.dot(z, y.hinge), z[3])) / R0;
          M[F] = [
            q.mul(Wn(y.s * x * R0), O),
            z,
            q.mul(
              q.axis(y.fd, y.s * g * R0 * (A ? 1 - mt((_ + 5) / 75) : 1)),
              S,
            ),
          ];
        });
      let b = ["left", "right"].map((y) => s(y + "_shoulder"));
      return {
        p: n,
        gh: i,
        sp: c,
        q0: b,
        nk:
          e.key === "push"
            ? [s("neck"), s("head")]
            : this.oe(
                q.mul(i, q.mul(c[0], q.mul(c[1], c[2]))),
                s("neck"),
                s("head"),
                !!e.press,
              ),
        arm: M,
        leg: p,
        film: !0,
        ...(d || o ? { solve: !0, W0: 0 } : {}),
      };
    }
    oe(t, e, n, a) {
      let o = mt((q.O(t, Ge)[1] + 0.05) / 0.35),
        s = (l, h, u) => {
          let m = Math.asin(rt(-q.O(l, [0, 0, 1])[1], -1, 1));
          return m > h && !a ? q.mul(l, tn((h - m) * (1 - u) * o)) : l;
        },
        i = q.mul(t, e),
        c = s(q.mul(i, tn(this.lean + 2.3 * R0)), 10 * R0, 0.45),
        f = s(q.mul(q.mul(i, n), tn(this.level + 1.5 * R0)), 25 * R0, 0.25);
      return [q.mul(q.$(t), c), q.mul(q.$(c), f)];
    }
    _n(t, e) {
      let { ot: n } = this,
        a = (t.c = t.c.slice()),
        { gh: o, ho: s, near: i, alt: c } = t,
        f = [0, 1, 2].map((w) => a[w] + t.d[w]);
      if (
        ((this.It = t.d),
        (this.heel = t.e),
        (this.Ot = t.Ot),
        (this.near = i),
        t.kind.forEach((w, p) => {
          if (w !== "T") return;
          let d = ye[p],
            M = this.Yt(p, t.F[p], (a[d + fe] += t.e[p]));
          a[d + xn] = -a[d + fe];
          for (let k = 0; k < 3; k++) a[d + k] = M[k];
        }),
        this.g.ab)
      ) {
        this.ab =
          (this.ab ?? 0) +
          ((t.walk ? 1 : 0) - (this.ab ?? 0)) * (1 - Math.exp(-e / 0.25));
        for (let w of _e) a[w + 1] += this.g.ab * this.ab;
      }
      let l = this.tk;
      l.step(e, this.talk && !t.act);
      for (let w = 0; w < 2; w++) {
        let p = _e[w],
          d = l.arm[w],
          M = l.nn[w],
          k = this.book.m.stand;
        for (let g = 0; g < 4; g++)
          a[p + g] = a[p + g] + (k[_e[w] + g] - a[p + g]) * 0.8 * M + d[g].x;
        this.open[w] = d[6].x;
      }
      ((a[Pn + 2] += l.twist.x),
        (a[Pn] += l.lean.x),
        (this.flat = [t.hand[2], t.hand[2]]),
        (this.wide = [0, 0]),
        (this.wt = 0));
      let h = [1, 2, 3].map(() =>
          q.mul(tn(a[Pn] / 3), q.mul(Wn(a[Pn + 1] / 3), Xe(a[Pn + 2] / 3))),
        ),
        u = q.mul(tn(a[Wo] / 2), q.mul(Wn(a[Wo + 1] / 2), Xe(a[Wo + 2] / 2))),
        m = this.arms.map((w, p) =>
          this.i0(w, p, a.subarray(_e[p], _e[p] + 4), [
            t.hand[0] - l.arm[p][4].x,
            t.hand[1] - l.arm[p][5].x,
          ]),
        ),
        v = n.map((w, p) => {
          let d = ye[p],
            M = a[d + Gr],
            k = a[d + Go];
          return {
            k: a[d + Vn],
            ax: [
              Math.cos(M) * Math.cos(k),
              Math.sin(M),
              -Math.cos(M) * Math.sin(k),
            ],
            an: [a[d], a[d + 1] + c, a[d + 2]],
            q: q.mul(this.tilt(a[d + qe], a[d + fe], a[d + Te]), w.nf),
            dm: t.kind[p] === "S" ? t.len[p] : 0,
            near: i[p],
            Ot: t.Ot[p],
            toe: q.axis(w.tx, -a[d + xn]),
          };
        });
      return ((f[1] += c), { p: f, gh: o, sp: h, nk: [u, u], arm: m, leg: v });
    }
    stretch(t, e) {
      let { Nt: n, hold: a } = this.seam,
        o = (l) => $.sub($.add(t.p, q.O(t.gh, this.ot[l].hip)), t.leg[l].an),
        s = a.map((l, h) =>
          mt((a[h] = e[h] === "F" ? 1 : Math.max(0, l - Re / 0.17))),
        ),
        i = t.leg.map((l, h) => (n[h] ? Vo(l.k) * s[h] : 0)),
        c = i[0] + i[1];
      if (c > 0.001) {
        let l = t.leg.map((h, u) => {
          let m = $.len(o(u)),
            v = m - this.reach(u, h.k);
          return m - i[u] * (v - 6e-4 * Math.tanh(v / 6e-4));
        });
        for (let h = 0; h < 6; h++) {
          let u = t.leg.map((m, v) => {
            let w = o(v),
              p = $.len(w);
            return $.mul(w, (i[v] * (l[v] - p)) / p / c);
          });
          t.p = $.add($.add(t.p, u[0]), u[1]);
        }
      }
      let f = t.leg.map((l, h) => {
        let u = Math.max(this.ot[h].max * 0.9995, this.reach(h, l.k)),
          m = $.len(o(h)),
          v = m - u - 3e-4;
        return n[h]
          ? m - (v < 0 ? 0 : v < 6e-4 ? (v * v) / 0.0012 : v - 3e-4)
          : u;
      });
      for (let l = 0; l < 6; l++)
        t.leg.forEach((h, u) => {
          if (!s[u]) return;
          let m = o(u),
            v = $.len(m),
            w = v - f[u];
          w > 0 && (t.p = $.it(t.p, m, (-w / v) * (n[u] ? 1 : h.free) * s[u]));
        });
    }
    On(t, { kind: e, film: n }) {
      t.leg.forEach((a, o) => {
        let s = this.ot[o],
          i = Math.min(this.reach(o, a.k), s.max * 0.9995),
          c = this.tip[o];
        if (
          (e[o] === "S" && (a.dm = i),
          !a.direct || e[o] === "F" || (e[o] !== "T" && !c))
        ) {
          this.tip[o] = null;
          return;
        }
        let f = $.add(t.p, q.O(t.gh, s.hip)),
          l = Ka(a),
          h = q.mul(a.q, q.$(s.nf)),
          u = $.add(a.an, q.O(h, s.ball)),
          m = (p) => $.sub(u, q.O(q.mul(h, tn(p)), s.ball)),
          v = (p) => $.len($.sub(f, m(p))) - i,
          w = 0;
        if (e[o] === "T") {
          let p = Math.min(0, -Math.asin(rt(-q.O(h, [0, 0, 1])[1], -1, 1)));
          for (let M = 0; M < 6; M++) {
            let k = v(w),
              g = (v(w + 0.001) - k) / 0.001;
            if (g > -0.001) break;
            w = rt(w - k / g, p, 0.6);
          }
          let d = c ? c.n + 1 : this.seam.t > 1.5 * Re ? 0 : 12;
          ((w *= mt(d / 12) * n.clip.heel(o, n.i, n.flip)),
            (this.tip[o] = { e: w, n: d, v: c ? (w - c.e) / Re : 0 }));
        } else
          ((c.out ??= new Ko([c.e], [c.v], 0.2)),
            (c.out.t += Re),
            (w = c.out.x(0)),
            c.out.t >= 0.2 && (this.tip[o] = null));
        ((a.an = m(w)),
          (a.q = q.mul(q.mul(h, tn(w)), s.nf)),
          (a.direct = [...a.direct.slice(0, 3), q.mul(q.$(a.q), l)]));
      });
    }
    C0() {
      let t = this.tk.C0.x;
      return Math.abs(t) > 1e-5 ? tn(t) : null;
    }
    hips(t) {
      return q.mul(Xe(t[ja]), q.mul(tn(t[4]), Wn(t[5])));
    }
    steady() {
      let { ot: t } = this,
        e = this.line.findIndex((m) => m.film);
      if (e === 0) {
        this.mt = null;
        return;
      }
      let n = e > 0 ? this.line.slice(0, e) : this.line,
        { mt: a } = this,
        o = n.length,
        s = 3 * o,
        i = 9,
        c = (this.A ??= new Float64Array(3 * (No + 1) * i)),
        f = (this.b ??= new Float64Array(3 * (No + 1))),
        l = [0.64, 1, 0.64],
        h = 0.001,
        u = (m, v, w) => {
          m >= v && (c[m * i + m - v] += w);
        };
      for (let m = 0; m < 2; m++) {
        (c.fill(0), f.fill(0));
        let v = n.map((w, p) =>
          w.kind.map((d, M) => {
            let k = ye[M],
              g = d === "T",
              A = w.c[k + fe],
              x = (B) => this.Yt(M, w.F[M], Math.min(0, B)),
              b = g ? x(A + w.e[M]) : [w.c[k], w.c[k + 1], w.c[k + 2]],
              y = [0, 1, 2].map((B) => w.c[B] + w.d[B] + w.ho[M][B] - b[B]),
              F = $.len(y),
              O = $.mul(y, 1 / F),
              z = t[M].max * 0.9995,
              S = g ? Math.max(w.Nt[M], 0.5) : w.Nt[M],
              _ = F - w.len[M],
              L = 0;
            if (w.near[M] && F > z) {
              let B = 400 * w.near[M] * (1 - w.Ot[M]),
                W = S * _ + B * (F - z);
              ((S += B), (_ = W / S));
            }
            g && (L = -$.dot(O, $.sub(x(A + w.e[M]), x(A + w.e[M] - h))) / h);
            let D = w.lift[M],
              U = S * L * L + D,
              I = g ? (S * D) / U : S,
              V = _ - L * w.e[M] - $.dot(O, w.d);
            for (let B = 0; B < 3; B++) {
              f[3 * p + B] -= I * V * O[B];
              for (let W = 0; W <= B; W++)
                u(3 * p + B, 3 * p + W, I * O[B] * O[W]);
            }
            return { u: O, g: L, w: S, S: U, q: V, P: A };
          }),
        );
        for (let w = 0; w < o; w++)
          for (let p = 0; p < 3; p++) {
            if ((u(3 * w + p, 3 * w + p, l[p]), w < 2 && !a)) continue;
            let d = [
                [w, 1],
                [w - 1, -2],
                [w - 2, 1],
              ],
              M = 0;
            for (let [k, g] of d) k < 0 && (M += g * a[-k - 1][p]);
            for (let [k, g] of d)
              if (k >= 0) {
                f[3 * k + p] -= Ii * g * M;
                for (let [A, x] of d)
                  A >= 0 && u(3 * k + p, 3 * A + p, Ii * g * x);
              }
          }
        (ih(c, f, s, i),
          n.forEach((w, p) => {
            ((w.d = [f[3 * p], f[3 * p + 1], f[3 * p + 2]]),
              w.kind.forEach((d, M) => {
                if (d !== "T") return;
                let { u: k, g, w: A, S: x, q: b, P: y } = v[p][M];
                w.e[M] = Math.min(
                  -y,
                  rt((-A * g * (b + $.dot(k, w.d))) / x, -1.2, 0.3),
                );
              }));
          }));
      }
      this.mt = [n[0].d, a ? a[0] : n[0].d];
    }
  };
function ih(r, t, e, n) {
  for (let a = 0; a < e; a++) {
    for (let s = a; s < Math.min(e, a + n); s++) {
      let i = r[s * n + s - a];
      for (let c = Math.max(0, s - n + 1); c < a; c++)
        i -= r[s * n + s - c] * r[a * n + a - c];
      r[s * n + s - a] = s === a ? Math.sqrt(i) : i / r[a * n];
    }
    let o = t[a];
    for (let s = Math.max(0, a - n + 1); s < a; s++)
      o -= r[a * n + a - s] * t[s];
    t[a] = o / r[a * n];
  }
  for (let a = e - 1; a >= 0; a--) {
    let o = t[a];
    for (let s = a + 1; s < Math.min(e, a + n); s++)
      o -= r[s * n + s - a] * t[s];
    t[a] = o / r[a * n];
  }
}
var Ki = [0.5, 1, 1.2],
  Ti = 0.549,
  lh = 1.57;
function To(r, t, e = null, { mm: n = 1e3, sigma: a = lh } = {}) {
  let o = r.length / 3,
    s = new Int32Array(o),
    i = new Int32Array(o),
    c = (S) => Math.round(S * n * 50) + 262144,
    f = 0,
    l = 1024;
  for (; l < 2 * o; ) l *= 2;
  let h = new Float64Array(l).fill(-1),
    u = new Int32Array(l);
  for (let S = 0; S < o; S++) {
    let _ = c(r[3 * S]),
      L = c(r[3 * S + 1]),
      D = (c(r[3 * S + 2]) * 7919) & 1023,
      U = (_ * 524288 + L) * 1024 + D,
      I =
        Math.imul(_, 73856093) ^
        Math.imul(L, 19349663) ^
        Math.imul(D, 83492791);
    for (I = (I ^ (I >>> 15)) & (l - 1); h[I] !== U && h[I] !== -1; )
      I = (I + 1) & (l - 1);
    (h[I] === -1 && ((h[I] = U), (u[I] = f), (i[f++] = S)), (s[S] = u[I]));
  }
  let m = new Float64Array(4 * f),
    v = new Int32Array(t.length),
    w = new Int32Array(t.length),
    p = new Uint8Array(t.length),
    d = new Int32Array(f).fill(-1),
    M = new Int32Array(t.length),
    k = 0,
    g = (S, _) => {
      let L = Math.min(S, _),
        D = 4 * Math.max(S, _);
      for (let U = d[L]; U >= 0; U = M[U])
        if (w[U] === D) {
          p[U]++;
          return;
        }
      ((v[k] = 4 * L), (w[k] = D), (p[k] = 1), (M[k] = d[L]), (d[L] = k++));
    };
  for (let S = 0; S < t.length; S += 3) {
    let _ = s[t[S]],
      L = s[t[S + 1]],
      D = s[t[S + 2]];
    if (_ === L || L === D || D === _) continue;
    let U = 3 * i[_],
      I = 3 * i[L],
      V = 3 * i[D],
      B = r[I] - r[U],
      W = r[I + 1] - r[U + 1],
      H = r[I + 2] - r[U + 2],
      t0 = r[V] - r[U],
      e0 = r[V + 1] - r[U + 1],
      o0 = r[V + 2] - r[U + 2],
      X = W * o0 - H * e0,
      Y = H * t0 - B * o0,
      n0 = B * e0 - W * t0,
      G = 4 * _,
      J = 4 * L,
      a0 = 4 * D;
    ((m[G] += X),
      (m[G + 1] += Y),
      (m[G + 2] += n0),
      (m[J] += X),
      (m[J + 1] += Y),
      (m[J + 2] += n0),
      (m[a0] += X),
      (m[a0 + 1] += Y),
      (m[a0 + 2] += n0),
      g(_, L),
      g(L, D),
      g(D, _));
  }
  for (let S = 0; S < f; S++) {
    let _ = Math.hypot(m[4 * S], m[4 * S + 1], m[4 * S + 2]) || 1;
    ((m[4 * S] /= _),
      (m[4 * S + 1] /= _),
      (m[4 * S + 2] /= _),
      (m[4 * S + 3] = e ? e[i[S]] : 1));
  }
  let A = new Float64Array(k),
    x = new Float64Array(f).fill(a * a),
    b = new Float64Array(f),
    y = new Float64Array(f),
    F = m.slice(),
    O = new Float64Array(4 * f);
  for (let S = 0; S < k; S++) {
    let _ = v[S] >> 2,
      L = w[S] >> 2,
      D = 3 * i[_],
      U = 3 * i[L],
      I = r[D] - r[U],
      V = r[D + 1] - r[U + 1],
      B = r[D + 2] - r[U + 2],
      W = (I * I + V * V + B * B) * n * n,
      H = (A[S] = p[S] * Math.exp(-W / (2 * a * a)));
    ((b[_] += H), (b[L] += H), (y[_] += (H * W) / 2), (y[L] += (H * W) / 2));
  }
  for (let S = 0, _ = !0; S < 40 && _; S++) {
    (O.fill(0), (_ = !1));
    for (let D = 0; D < k; D++) {
      let U = v[D],
        I = w[D],
        V = A[D];
      ((O[U] += V * F[I]),
        (O[U + 1] += V * F[I + 1]),
        (O[U + 2] += V * F[I + 2]),
        (O[U + 3] += V * F[I + 3]),
        (O[I] += V * F[U]),
        (O[I + 1] += V * F[U + 1]),
        (O[I + 2] += V * F[U + 2]),
        (O[I + 3] += V * F[U + 3]));
    }
    for (let D = 0; D < f; D++) {
      let U = b[D],
        I = U > 1e-9 ? y[D] / U : 0,
        V = I ? Math.min(x[D] / I, 0.7) : 0,
        B = 4 * D,
        W = 1 - V;
      V
        ? ((O[B] = F[B] * W + (O[B] / U) * V),
          (O[B + 1] = F[B + 1] * W + (O[B + 1] / U) * V),
          (O[B + 2] = F[B + 2] * W + (O[B + 2] / U) * V),
          (O[B + 3] = F[B + 3] * W + (O[B + 3] / U) * V),
          (x[D] -= V * I),
          x[D] > 0.02 && (_ = !0))
        : ((O[B] = F[B]),
          (O[B + 1] = F[B + 1]),
          (O[B + 2] = F[B + 2]),
          (O[B + 3] = F[B + 3]));
    }
    let L = F;
    ((F = O), (O = L));
  }
  let z = new Float32Array(2 * o);
  for (let S = 0; S < o; S++) {
    let _ = 4 * s[S];
    ((z[2 * S] = 1 - (F[_] * m[_] + F[_ + 1] * m[_ + 1] + F[_ + 2] * m[_ + 2])),
      (z[2 * S + 1] = F[_ + 3] - m[_ + 3]));
  }
  return z;
}
var Zr = (r) => `vec3( ${r.map((t) => t.toFixed(3)).join(", ")} )`,
  Ln = [0.62, 0.36, 0.26],
  ch = ({ mul: r = "1.0", bounce: t = Ln } = {}) => ({
    common: `uniform float skinK; varying vec2 vSkinB; vec3 skinNs;
vec3 skinOpen( float o, float pit ) { float k = skinK * ${r}; vec3 g = vec3( clamp( o + ${Ti.toFixed(3)} * vSkinB.y * k, 0.0, 1.2 ), o, o ) * pow( vec3( max( pit, 0.02 ) ), mix( vec3( 1.0 ), ${Zr(Ki)}, k ) ); return g / ( 1.0 - ${Zr(t)} * clamp( 1.0 - g, 0.0, 1.0 ) ); }`,
    normal: "skinNs = normal;",
    light: `#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
{ float k = skinK * ${r}; vec3 s = getIBLIrradiance( skinNs ); float back = getIBLIrradiance( - skinNs ).r;
  iblIrradiance = max( s + ( iblIrradiance - s ) * mix( vec3( 1.0 ), ${Zr(Ki)}, k ) - vec3( ${(Ti / 2).toFixed(4)} * vSkinB.x * ( s.r - back ) * k, 0.0, 0.0 ), 0.0 ); }
#endif`,
  });
function Ro(
  r,
  t,
  { k: e = { value: 1 }, mul: n = "1.0", bounce: a = Ln, spread: o = !0 } = {},
) {
  let s = t.onBeforeCompile,
    i = t.customProgramCacheKey,
    c = ch({ mul: n, bounce: a });
  return (
    (t.onBeforeCompile = function (f, l) {
      (s?.call(this, f, l),
        (f.uniforms.skinK = e),
        (f.vertexShader = f.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
${o ? "attribute vec2 skinB; " : ""}varying vec2 vSkinB;`,
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
vSkinB = ${o ? "skinB" : "vec2( 0.0 )"};`,
          )),
        (f.fragmentShader = f.fragmentShader
          .replace(
            "#include <clipping_planes_pars_fragment>",
            `#include <clipping_planes_pars_fragment>
${c.common}`,
          )
          .replace(
            "#include <normal_fragment_begin>",
            `#include <normal_fragment_begin>
${c.normal}`,
          )
          .replace(
            "#include <lights_fragment_maps>",
            `#include <lights_fragment_maps>
${c.light}`,
          )));
    }),
    (t.customProgramCacheKey = function () {
      return (i ? i.call(this) : "") + "skin" + n + a + o;
    }),
    (t.needsUpdate = !0),
    e
  );
}
var ln = [
    { dots: 2, near: !0, h0: !0, hair: 1, film: 2 },
    { dots: 2, near: !1, h0: !0, hair: 0.7, film: 1 },
    { dots: 1.5, near: !1, h0: !0, hair: 0.5, film: 1 },
    { dots: 1.25, near: !1, h0: !0, hair: 0.35, film: 1 },
    { dots: 1, near: !1, h0: !1, hair: 0.25, film: 0 },
  ],
  po = [
    { zt: !1, cloth: 1 },
    { zt: !0, cloth: 1 },
    { zt: !0, cloth: 0.4 },
  ],
  Ra = 2,
  Qi = 1e3 / 60,
  vo = 2 * Qi,
  Jr = 60,
  hh = 960,
  Ri = 9,
  fh = 900,
  Xi = 15e3,
  uh = 24e4,
  mh = 8,
  Yi = (r) => r.sort((t, e) => t - e)[r.length >> 1],
  we = () =>
    matchMedia("(pointer: coarse)").matches &&
    Math.min(screen.width, screen.height) < 900,
  Xa = class {
    constructor(t, e = we(), n = () => performance.now()) {
      ((this.set = t),
        (this.Wt = n),
        (this.next = 0),
        (this.pause = Xi),
        (this.re = null),
        (this.mt = []),
        (this.j0 = !1),
        (this.ae = 0),
        (this.phone = e),
        (this.goal = e ? 28 : 45),
        (this.draw = e ? 2 : 0),
        (this.work = e ? 1 : 0),
        (this.gaps = []),
        (this.V0 = []),
        (this.sum = 0),
        (this.slow = this.zt = 0),
        (this.skip = 6),
        (this.last = null),
        (this.fps = this.ms = 0),
        (this.of = ""),
        (this.qe = new Map()),
        (this.ct = this.free = this.m0 = 0),
        (this.p0 = Ri),
        (this.ft = 2),
        (this.short = this.test = 0),
        (this.Qt = Jr),
        (this.G0 = 0),
        (this.se = !0),
        (this.calm = this.back = 0),
        (this.wait = 15),
        this.apply());
    }
    scene(t) {
      if (!this.phone || t === this.of) return;
      (this.of &&
        this.qe.set(this.of, [this.draw, this.work, this.p0, this.ft, this.Qt]),
        (this.of = t));
      let e = this.qe.get(t),
        [n, a, o, s, i] = e ?? [
          Math.max(this.draw, 2),
          this.work,
          Ri,
          this.ft,
          Jr,
        ],
        c = n === this.draw && a === this.work && s === this.ft;
      ((this.ft = s),
        (this.Qt = i),
        (this.short = this.test = this.calm = 0),
        (this.draw = n),
        (this.work = a),
        (this.p0 = o),
        this.Bn(),
        c ? (this.skip = 6) : this.apply());
    }
    Bn() {
      ((this.gaps = []),
        (this.V0 = []),
        (this.sum = this.ct = this.free = this.slow = this.m0 = 0));
    }
    Dn(t, e) {
      let n = this.draw > Ra;
      return !n && this.work <= 1
        ? !1
        : t > 0.05 || this.fps < 29 || e > (n ? 0.67 : 0.6) * vo
          ? ((this.calm = 0), !1)
          : ++this.calm < this.wait
            ? !1
            : ((this.calm = 0),
              (this.back = 30),
              n ? this.draw-- : this.work--,
              this.apply(),
              !0);
    }
    fall(t, e) {
      if (this.ft === 3)
        return t > 0.12 &&
          this.fps < 19 &&
          e < 0.9 * 1.5 * vo &&
          this.draw < ln.length - 1
          ? ((this.calm = 0),
            ++this.slow >= 3 && (this.draw++, this.apply()),
            !0)
          : ((this.slow = 0),
            t > 0.05 || e > 0.75 * vo
              ? ((this.calm = 0), !0)
              : (++this.calm < this.Qt ||
                  ((this.calm = 0),
                  (this.test = 300),
                  (this.ft = 2),
                  this.apply()),
                !0));
      let n =
          this.work === po.length - 1 &&
          (this.draw === ln.length - 1 || e > 0.9 * vo),
        a = this.test > 0;
      return (
        a && !--this.test && (this.Qt = Jr),
        n
          ? ((this.short = this.fps < 27 ? this.short + 1 : 0),
            this.short < (this.test > 270 ? 2 : 5)
              ? this.short > 0 && this.draw < ln.length - 1
              : (a && (this.Qt = Math.min(2 * this.Qt, hh)),
                (this.short = this.test = this.calm = this.slow = 0),
                (this.ft = 3),
                this.apply(),
                !0))
          : ((this.short = 0), !1)
      );
    }
    steady(t, e) {
      let n = this.ct / t,
        a = this.free / t;
      if (((this.ct = this.free = 0), this.p0--, !this.fall(n, e))) {
        if (n > 0.12 && this.fps < this.goal) {
          if (((this.m0 = 0), ++this.slow >= 3)) {
            if (
              ((this.p0 = 0),
              this.back && (this.wait = Math.min(2 * this.wait, 240)),
              (this.back = this.calm = 0),
              e > 0.55 * vo && this.work < po.length - 1)
            )
              this.work++;
            else if (this.draw < ln.length - 1) this.draw++;
            else if (this.work < po.length - 1) this.work++;
            else return;
            this.apply();
          }
          return;
        }
        ((this.slow = 0),
          this.back && this.back--,
          !this.Dn(n, e) &&
            (this.p0 > 0 && a > 0.95 && e < 0.4 * vo
              ? ++this.m0 >= 3 &&
                this.draw > Ra &&
                (this.draw--, (this.m0 = 0), this.apply())
              : (this.m0 = 0)));
      }
    }
    get now() {
      return ln[this.draw];
    }
    get level() {
      return this.draw + this.work ? ` (${this.draw}-${this.work})` : "";
    }
    apply() {
      (this.set(ln[this.draw], po[this.work], this.ft),
        (this.skip = 6),
        (this.slow = this.zt = this.G0 = 0));
    }
    add(t, e, n = !1) {
      if (this.skip) return (this.skip--, !1);
      if (
        (this.gaps.push(t),
        this.V0.push(e),
        (this.sum += t),
        t > (this.ft + 0.6) * Qi && this.ct++,
        n && this.free++,
        this.sum < fh || this.gaps.length < mh)
      )
        return !1;
      this.G0++;
      let a = this.gaps.length,
        o = Yi(this.gaps),
        s = Yi(this.V0);
      ((this.fps = (1e3 * a) / this.sum),
        (this.ms = s),
        (this.gaps = []),
        (this.V0 = []),
        (this.sum = 0));
      let i = 1e3 / o;
      if (this.se) return ((this.G0 = this.ct = this.free = 0), !0);
      if (this.phone) return (this.steady(a, s), !0);
      let c = this.Wt();
      if (this.last && i < 0.85 * this.ut) {
        let f = this.last;
        return ((this.re = f), this.hold(c), this.down(!1, f), !0);
      }
      if (i < this.goal) {
        if (((this.zt = 0), ++this.slow < (i < this.goal / 2 ? 2 : 3)))
          return !0;
        let f = [this.draw, this.work, i];
        if (this.down(s > 0.6 * o)) return (this.mt.push(f), !0);
        let l =
          !this.j0 &&
          this.bottom &&
          s < 0.5 * o &&
          this.mt.find((h) => h[2] > 0.9 * i);
        return (
          l &&
            ((this.j0 = !0),
            (this.goal = 0.85 * i),
            ([this.draw, this.work] = l),
            (this.mt = []),
            this.apply()),
          !0
        );
      }
      if (
        ((this.slow = 0),
        (this.mt = []),
        this.j0 && i > 55 && ((this.j0 = !1), (this.goal = 45)),
        i <= 55)
      )
        this.zt = 0;
      else if (this.due && this.zt++ >= 4)
        return ((this.ut = i), this.up(s < 8), !0);
      return (this.due && ++this.ae > 8 && this.hold(c), !0);
    }
    get bottom() {
      return this.work === po.length - 1 && this.draw === ln.length - 1;
    }
    hold(t) {
      ((this.ae = 0),
        (this.next = t + this.pause),
        (this.pause = Math.min(2 * this.pause, uh)));
    }
    get due() {
      return !this.phone && this.draw + this.work > 0 && this.Wt() >= this.next;
    }
    down(t, e) {
      ((this.slow = 0), (this.last = null));
      let n = this.work < po.length - 1,
        a = this.draw < ln.length - 1;
      return !n && !a
        ? !1
        : (this[e ?? (n && (t || !a) ? "work" : "draw")]++, this.apply(), !0);
    }
    up(t) {
      ((this.zt = 0), this.last && (this.pause = Xi));
      let e = (t ? ["work", "draw"] : ["draw"]).filter((a) => this[a] > 0),
        n = e.find((a) => a !== this.re) ?? e[0];
      if (((this.re = null), !n)) {
        this.hold(this.Wt());
        return;
      }
      ((this.last = n), (this.ae = 0), this[n]--, this.apply());
    }
  };
var Xo = we(),
  ue = (r, t) => {
    let e = atob(r),
      n = new Uint8Array(e.length);
    for (let a = 0; a < e.length; a++) n[a] = e.charCodeAt(a);
    return new t(n.buffer);
  };
function Zi(r, t = {}) {
  let e = ue(r.pos, Float32Array),
    n = ue(r.tri, Uint16Array),
    a = ue(r.lid, Uint16Array),
    o = new Float32Array(e),
    s = r.headR,
    i = r.eyeV.map((T) => ue(T, Uint16Array)),
    c = (T) => ({
      k: T.scale / 32767,
      d: ue(T.d, Int16Array),
      idx: ue(T.idx, Uint16Array),
    }),
    f = r.morphs.map((T) => ({
      name: T.name,
      k: T.scale / 32767,
      d: ue(T.d, Int16Array),
      keys: T.keys,
      idx: T.idx && ue(T.idx, Uint16Array),
      measured: T.measured && c(T.measured),
      docc: T.docc && ue(T.docc, Int8Array),
      expr: T.expr,
      lips: T.lips,
      like: T.like,
      open: T.open,
      blink: T.blink,
    })),
    l = (r.pairs ?? []).map((T) => ({ a: T.a, b: T.b, ...c(T) })),
    h = r.seat && c(r.seat),
    u = f.filter((T) => T.keys),
    m = r.sub && t.smooth !== !1,
    v = r.parts.map((T) => {
      let r0 = m ? T : (T.coarse ?? T);
      return {
        name: T.name,
        src: ue(r0.src, Uint16Array),
        uv: ue(r0.uv, Uint16Array),
        index: ue(r0.idx, Uint16Array),
        keep: r0.keep,
        rim: r0.rim && ue(r0.rim, Uint8Array),
        inner: r0.inner && ue(r0.inner, Uint16Array),
      };
    }),
    w =
      m &&
      (() => {
        let { n: T } = r.sub,
          r0 = ue(r.sub.Lo, Uint16Array),
          f0 = ue(r.sub.idx, Uint16Array),
          Z0 = Float64Array.from(ue(r.sub.w, Int16Array), (S0) => S0 / 16384);
        for (let S0 = 0; S0 < T; S0++) {
          let u0 = 0,
            et = r0[S0];
          for (let it = r0[S0]; it < r0[S0 + 1]; it++)
            ((u0 += Z0[it]), Z0[it] > Z0[et] && (et = it));
          Z0[et] += 1 - u0;
        }
        return {
          n: T,
          near: r.Un && ue(r.Un, Uint16Array),
          spread(S0, u0, et = new Float32Array(T * u0)) {
            for (let it = 0; it < T; it++)
              for (let E0 = 0; E0 < u0; E0++) {
                let x0 = 0;
                for (let v0 = r0[it]; v0 < r0[it + 1]; v0++)
                  x0 += Z0[v0] * S0[u0 * f0[v0] + E0];
                et[u0 * it + E0] = x0;
              }
            return et;
          },
        };
      })();
  function p(T, r0) {
    let f0 = T.idx,
      Z0 = T.d;
    r0 *= T.k;
    for (let S0 = 0, u0 = 0; S0 < f0.length; S0++, u0 += 3) {
      let et = 3 * f0[S0];
      ((o[et] += r0 * Z0[u0]),
        (o[et + 1] += r0 * Z0[u0 + 1]),
        (o[et + 2] += r0 * Z0[u0 + 2]));
    }
  }
  let d = 1.4;
  function M(T, r0) {
    let f0 = [0, ...T.keys],
      Z0 = f0.length - 1,
      S0 = Math.min(Math.max(r0, 0), f0[Z0]),
      u0 = 0;
    for (; u0 < Z0 - 1 && S0 > f0[u0 + 1]; ) u0++;
    let et = f0[u0 + 1] - f0[u0],
      it = (S0 - f0[u0]) / et,
      E0 = it * it,
      x0 = E0 * it,
      v0 = new Float64Array(Z0 + 1),
      b0 = x0 - 2 * E0 + it,
      C0 = x0 - E0;
    ((v0[u0] += 2 * x0 - 3 * E0 + 1), (v0[u0 + 1] += 3 * E0 - 2 * x0));
    let W0 = (H0, _0) => {
      if (H0 > 0 && H0 < Z0) {
        let Ft = f0[H0] - f0[H0 - 1],
          ct = f0[H0 + 1] - f0[H0],
          $t = (_0 * et) / (Ft + ct);
        ((v0[H0 + 1] += ($t * Ft) / ct),
          (v0[H0] += $t * (ct / Ft - Ft / ct)),
          (v0[H0 - 1] -= ($t * ct) / Ft));
        return;
      }
      let Mt = H0 ? -1 : 1,
        bt = f0[H0 + Mt] - f0[H0],
        zt = f0[H0 + 2 * Mt] - f0[H0 + Mt],
        Ht = _0 * et;
      ((v0[H0] -= (Ht * (2 * bt + zt)) / (bt * (bt + zt))),
        (v0[H0 + Mt] += (Ht * (bt + zt)) / (bt * zt)),
        (v0[H0 + 2 * Mt] -= (Ht * bt) / (zt * (bt + zt))));
    };
    (W0(u0, b0),
      W0(u0 + 1, C0),
      T.blink && r0 > f0[Z0] && (v0[Z0] += r0 - f0[Z0]),
      T.blink && r0 < 0 && (v0[1] += (d * Math.max(r0, -0.12)) / f0[1]));
    let ht = T.idx,
      dt = ht.length,
      yt = T.d;
    for (let H0 = 1; H0 <= Z0; H0++) {
      let _0 = v0[H0] * T.k;
      if (_0)
        for (let Mt = 0, bt = (H0 - 1) * dt * 3; Mt < dt; Mt++, bt += 3) {
          let zt = 3 * ht[Mt];
          ((o[zt] += _0 * yt[bt]),
            (o[zt + 1] += _0 * yt[bt + 1]),
            (o[zt + 2] += _0 * yt[bt + 2]));
        }
    }
  }
  let k = r.zip,
    [g, A] = k?.gate ?? [0.25, 1],
    x = k ? k.s.length : 0,
    b = new Float64Array(x),
    y = new Float64Array(x),
    F = new Float64Array(x),
    O = 1e3 / r.headScale,
    z =
      k &&
      [
        [0, k.m],
        [k.m, x],
      ].map(([T, r0]) => {
        let f0 = T;
        for (let Z0 = T; Z0 < r0; Z0++) k.s[Z0] > k.s[f0] && (f0 = Z0);
        return [T, r0, f0];
      });
  function S() {
    for (let T = 0; T < x; T++) {
      let r0 = k.h[T].map((f0) => o[3 * f0 + 1]);
      b[T] = T < k.m ? Math.min(...r0) : Math.max(...r0);
    }
    for (let T = 0; T < x; T++) {
      let r0 = k.t[T],
        [f0, Z0] = k.o[T],
        S0 = b[T] - b[f0] * (1 - r0) - b[Z0] * r0;
      F[T] = y[T] = Math.max((T < k.m ? S0 : -S0) * O, 0);
    }
    for (let [T, r0, f0] of z) {
      let Z0 = 1e9;
      for (let S0 = f0; S0 >= T; S0--)
        k.s[S0] < 15 && (F[S0] = Z0 = Math.min(Z0, F[S0]));
      Z0 = 1e9;
      for (let S0 = f0; S0 < r0; S0++)
        k.s[S0] < 15 && (F[S0] = Z0 = Math.min(Z0, F[S0]));
    }
    for (let T = 0; T < x; T++) {
      let r0 = Math.min(Math.max((F[T] - g) / (A - g), 0), 1);
      y[T] =
        ((T < k.m ? -0.5 : 0.5) * (y[T] - F[T] * r0 * r0 * (3 - 2 * r0))) / O;
    }
    for (let T = 0; T < k.f.length; T++)
      o[3 * k.f[T] + 1] += k.w[T] * y[k.c[T]];
  }
  let _ =
      k && r.lips
        ? r.lips.v
            .map((T, r0) => [T, r.lips.k[r0], r.lips.d[r0]])
            .filter(([, T, r0]) => r0 > k.l[T][3] + 0.01 && r0 < 16)
            .map(([T, r0, f0]) => [T, r0, Math.min((16 - f0) / 6, 1)])
        : [],
    L = new Float64Array(x),
    D = new Float64Array(x);
  function U() {
    for (let r0 = 0; r0 < x; r0++) {
      let f0 = r0 < k.m ? -1 : 1,
        Z0 = -1e9;
      for (let S0 of k.h[r0]) {
        let u0 = f0 * o[3 * S0 + 1];
        u0 > Z0 &&
          ((Z0 = u0),
          (b[r0] = f0 * u0),
          (L[r0] = o[3 * S0 + 2]),
          (D[r0] = o[3 * S0]));
      }
    }
    let T = k.m > 1 && D[k.m - 1] < D[0] ? -1 : 1;
    for (let [r0, f0, Z0] of _) {
      let S0 = f0 < k.m ? -1 : 1,
        u0 = f0 < k.m ? 0 : k.m,
        et = f0 < k.m ? k.m - 1 : x - 1,
        it = o[3 * r0],
        E0 = f0;
      for (; E0 > u0 && (D[E0] - it) * T > 0; ) E0--;
      for (; E0 < et - 1 && (D[E0 + 1] - it) * T < 0; ) E0++;
      let x0 = Math.min(E0 + 1, et),
        v0 =
          x0 > E0 && D[x0] != D[E0]
            ? Math.min(Math.max((it - D[E0]) / (D[x0] - D[E0]), 0), 1)
            : 0,
        b0 = b[E0] * (1 - v0) + b[x0] * v0,
        C0 = L[E0] * (1 - v0) + L[x0] * v0,
        W0 = S0 * (o[3 * r0 + 1] - b0) + 0.25 * Math.max(C0 - o[3 * r0 + 2], 0);
      W0 > 0 && (o[3 * r0 + 1] -= S0 * Z0 * W0);
    }
  }
  let I = (T) => {
      let r0 = T;
      for (let f0 in r.mix ?? {})
        if (T[f0]) {
          r0 === T && (r0 = { ...T });
          for (let Z0 in r.mix[f0])
            r0[Z0] = (r0[Z0] || 0) + T[f0] * r.mix[f0][Z0];
          r0[f0] = 0;
        }
      return r0;
    },
    V = r.eyes.map(([T, r0, f0, Z0, S0]) => {
      let u0 = [],
        et = [];
      for (let it of a) {
        let E0 = e[3 * it + 2] - f0,
          x0 = Math.hypot(e[3 * it] - T, e[3 * it + 1] - r0, E0);
        x0 > S0 + 0.012 ||
          E0 < 0.002 ||
          (u0.push(3 * it), et.push(Math.min(x0, Z0 + 7e-4)));
      }
      return { at: Uint32Array.from(u0), mn: Float64Array.from(et) };
    }),
    B = 2.58,
    W = r.Be ?? [0, 0],
    H = (r.eyes[0][0] + r.eyes[1][0]) / 2,
    t0 = f.filter((T) => T.blink),
    e0 = f.filter((T) => !T.blink),
    o0 = new Set(t0.map((T) => T.name)),
    X = (T) => o0.has(T.a) || o0.has(T.b),
    Y = t0.every((T) => T.lips === 0 && !T.like),
    n0 = Y ? l.filter((T) => !X(T)) : l,
    G = l.filter(X),
    J = Y && new Float32Array(o.length),
    a0 = new Float64Array(e0.length + 3),
    c0 = !0;
  function m0(T = {}, r0 = 0, f0 = 0, Z0 = B) {
    T = I(T);
    let S0 = Y && !c0;
    c0 = !1;
    let u0 = [T0.measured ? 1 : 0, T0.zip ? 1 : 0, T0.Tt ? 1 : 0];
    for (let E0 = 0; E0 < a0.length; E0++)
      Math.abs(
        (E0 < e0.length ? T[e0[E0].name] || 0 : u0[E0 - e0.length]) - a0[E0],
      ) < 1e-5 || (S0 = !1);
    if (S0) o.set(J);
    else {
      (o.set(e), T0.turn++);
      for (let E0 = 0; E0 < a0.length; E0++)
        a0[E0] = E0 < e0.length ? T[e0[E0].name] || 0 : u0[E0 - e0.length];
    }
    let et = 1;
    for (let E0 of u)
      E0.open &&
        !E0.blink &&
        (et += Math.max(T[E0.name] || 0, 0) * (E0.open - 1));
    et = Math.min(Math.max(et, 0.3), 1.6);
    let it = (E0, x0, v0) => {
      for (let b0 of E0) {
        let C0 = (T[b0.name] || 0) * (b0.blink ? et : 1),
          W0 = b0.d;
        if (!C0) continue;
        if (b0.keys) {
          M(b0, C0);
          continue;
        }
        let ht = C0 * b0.k;
        for (let dt = 0; dt < W0.length; dt++) o[dt] += ht * W0[dt];
      }
      if (x0) {
        let b0 = 1;
        for (let C0 of u) {
          if (C0.lips === 0) continue;
          let W0 = Math.min(Math.max((T[C0.name] || 0) * 4, 0), 1);
          b0 *= 1 - W0 * W0 * (3 - 2 * W0);
        }
        h && b0 < 1 && p(h, 1 - b0);
      }
      for (let b0 of v0) {
        let C0 = 4 * Math.max(T[b0.a] || 0, 0) * Math.max(T[b0.b] || 0, 0);
        C0 && p(b0, C0);
      }
      if (T0.measured)
        for (let b0 of E0) {
          let C0 = Math.max(T[b0.name] || 0, 0) * (b0.blink ? et : 1);
          b0.keys && C0 && b0.measured && p(b0.measured, C0 * T0.measured);
        }
    };
    return (
      S0 || (it(Y ? e0 : f, !0, n0), Y && J.set(o)),
      Y && it(t0, !1, G),
      r.zip && T0.zip && (S(), T0.Tt && U()),
      r.eyes.forEach(([E0, x0, v0, b0, C0], W0) => {
        let ht =
            r0 +
            W[0] +
            Math.atan((E0 - H) / B) -
            Math.atan((E0 - H) / Math.max(Z0, 0.2)),
          dt = f0 + W[1],
          yt = Math.cos(ht),
          H0 = Math.sin(ht),
          _0 = Math.cos(dt),
          Mt = Math.sin(dt),
          bt = [
            [yt, H0 * Mt, H0 * _0],
            [0, _0, -Mt],
            [-H0, yt * Mt, yt * _0],
          ],
          zt = [0, 1, 2].map((ct) =>
            [0, 1, 2].map(($t) => {
              let Ct = 0;
              for (let Kt = 0; Kt < 3; Kt++)
                for (let Ot = 0; Ot < 3; Ot++)
                  Ct += s[ct][Kt] * bt[Kt][Ot] * s[$t][Ot];
              return Ct;
            }),
          );
        for (let ct of i[W0]) {
          let $t = e[3 * ct] - E0,
            Ct = e[3 * ct + 1] - x0,
            Kt = e[3 * ct + 2] - v0;
          ((o[3 * ct] = E0 + zt[0][0] * $t + zt[0][1] * Ct + zt[0][2] * Kt),
            (o[3 * ct + 1] =
              x0 + zt[1][0] * $t + zt[1][1] * Ct + zt[1][2] * Kt),
            (o[3 * ct + 2] =
              v0 + zt[2][0] * $t + zt[2][1] * Ct + zt[2][2] * Kt));
        }
        let { at: Ht, mn: Ft } = V[W0];
        for (let ct = 0; ct < Ht.length; ct++) {
          let $t = Ht[ct],
            Ct = o[$t] - E0,
            Kt = o[$t + 1] - x0,
            Ot = o[$t + 2] - v0,
            Dt = Ct * Ct + Kt * Kt + Ot * Ot;
          if (Dt < Ft[ct] * Ft[ct]) {
            let at = Ft[ct] / Math.sqrt(Dt);
            ((o[$t] = E0 + Ct * at),
              (o[$t + 1] = x0 + Kt * at),
              (o[$t + 2] = v0 + Ot * at));
          }
        }
      }),
      o
    );
  }
  let d0 = r.occ && ue(r.occ, Uint8Array),
    tt = d0 && new Uint8Array(d0),
    X0 = d0 && new Uint8Array(d0),
    i0 = (T, r0) => {
      let { docc: f0 } = T;
      for (let Z0 = 0; Z0 < tt.length; Z0++) {
        let S0 = f0[Z0];
        S0 && (tt[Z0] = Math.min(255, Math.max(0, tt[Z0] + r0 * S0)));
      }
    },
    K0 = -1,
    g0 = Y && d0 && new Uint8Array(d0.length);
  if (g0)
    for (let T of t0)
      T.docc?.forEach((r0, f0) => {
        r0 && (g0[f0] = 255);
      });
  function D0(T = {}) {
    if (((T = I(T)), !tt)) return;
    let r0 = (f0) => {
      if (T0.measured)
        for (let Z0 of f0) {
          let S0 = (Math.max(T[Z0.name] || 0, 0) * T0.measured * 255) / 127;
          Z0.keys && S0 && Z0.docc && i0(Z0, S0);
        }
    };
    return (
      Y && K0 === T0.turn
        ? tt.set(X0)
        : (tt.set(d0), r0(Y ? e0 : f), X0.set(tt), (K0 = T0.turn)),
      Y && r0(t0),
      tt
    );
  }
  let T0 = {
    base: r.base ?? {},
    rest: e,
    positions: o,
    tri: n,
    parts: v,
    eyes: r.eyes,
    names: [...f.map((T) => T.name), ...Object.keys(r.mix ?? {})],
    mix: I,
    bodyIndex: ue(r.bodyIndex, Uint16Array),
    sub: w || null,
    ring: ue(r.ring, Uint16Array),
    band: ue(r.band, Uint16Array),
    mouth: r.mouth,
    lips: r.lips,
    De: r.zip,
    lipline: r.lipline,
    brow: r.brow,
    mm: 1e3 / r.headScale,
    occ: d0,
    expr: r.expr,
    rimUV: r.rimUV,
    dense: r.dense,
    Zt: ue,
    ear: r.ear,
    pore: r.skin.pore,
    cave: r.cave && {
      ...r.cave,
      v: ue(r.cave.v, Uint16Array),
      ...Object.fromEntries(
        ["r", "b"].map((T) => [
          T,
          Object.fromEntries(
            Object.entries(r.cave[T]).map(([r0, f0]) => [
              r0,
              ue(f0, Uint8Array),
            ]),
          ),
        ]),
      ),
    },
    skin: r.skin,
    wrinkle: r.wrinkle,
    teethMap: r.teethMap,
    lids: r.lids,
    lidAxes: r.lidAxes,
    cornea: r.cornea,
    eyeball: r.eyeball,
    front: [0, 1, 2].map((T) => s[T][2]),
    Be: W,
    lash: r.lash,
    tear: r.tear,
    fold: r.fold,
    fem: u,
    measured: 1,
    zip: 1,
    Tt: 1,
    turn: 0,
    Ue: g0,
    evaluate: m0,
    shadow: D0,
  };
  return T0;
}
var Ya = [
  [32, 0, 5, 4, 0.23],
  [-32, 0, 5, 4, 0.23],
  [0, 30, 8, 12, 0.12],
  [0, 74, 16, 7, 0.27],
  [0, 28, 50, 50, 0.15],
];
function Ji(r = Math.random) {
  let t = Math.PI / 180,
    e = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()),
    n = (g, A, x, b) => Math.min(Math.max(g * Math.exp(A * e()), x), b),
    a = (g) =>
      g <= 0 ? 0 : g >= 1 ? 1 : g * g * g * (10 - 15 * g + 6 * g * g),
    o = (g, A, x) => {
      let b = {
        x: 0,
        y: 0,
        u: 0,
        v: 0,
        step(y) {
          let F = y / A,
            O = g * Math.sqrt(2 * F);
          ((b.u += O * e() - F * b.u - x * x * b.x * y),
            (b.v += O * e() - F * b.v - x * x * b.y * y),
            (b.x += b.u * y),
            (b.y += b.v * y));
        },
      };
      return b;
    },
    s = o(14, 0.5, 1.4),
    i = o(1.04, 0.12, 3),
    c = 1.5,
    f = -1,
    l = 0,
    h = 0,
    u = [0, 0],
    m = [0, 0],
    v = -1,
    w = 0.03,
    p = 0.6,
    d = null,
    M = 0.5,
    k = (g, A) => {
      let x = r() * (1 - Ya[h][4]),
        b = 0;
      for (; b < Ya.length - 1 && !(b !== h && ((x -= Ya[b][4]), x < 0)); b++);
      (b === h && (b = h ? 0 : 1), (h = b));
      let [y, F, O, z] = Ya[b],
        S = a((g - v) / w);
      ((u = [0, 1].map((_) => u[_] + (m[_] - u[_]) * S)),
        (m = [
          y + O * Math.max(-2, Math.min(2, e())),
          F + z * Math.max(-1.6, Math.min(1.6, e())),
        ]),
        (v = g),
        (w =
          0.021 +
          (0.0022 * Math.atan(Math.hypot(m[0] - u[0], m[1] - u[1]) / 1e3 / A)) /
            t),
        (p = g + w + n(0.55, 0.5, 0.18, 2.2)));
    };
  return (g, A = 1.2) => {
    let x = Math.max(0, Math.min(0.1, g - l)),
      b = Math.min(Math.max(A, 0.45), 1.6);
    l = g;
    let y = 0;
    if (
      (f < 0 && g > c && ((f = g), r() < 0.5 && (p = Math.min(p, g + 0.06))),
      f >= 0)
    ) {
      let z = g - f;
      ((y =
        z < 0.08
          ? z / 0.08
          : z < 0.11
            ? 1
            : Math.max(0, 1 - (z - 0.11) / 0.17)),
        (y = y * y * (3 - 2 * y)),
        z > 0.28 && ((f = -1), (c = g + 1.2 - 3 * Math.log(1 - r()))));
    }
    g > p && k(g, b);
    for (let z = Math.ceil(x / 0.01), S = 0; S < z; S++)
      (s.step(x / z), i.step(x / z));
    if (!d && g > M) {
      let z = n(0.45, 0.35, 0.2, 0.9),
        S = r() < 0.65,
        _ = Math.hypot(i.x, i.y) || 1,
        L = 2 * Math.PI * r();
      ((d = {
        t: g,
        T: 0.021 + 0.0022 * z,
        d: S
          ? [(-z * i.x) / _, (-z * i.y) / _]
          : [z * Math.cos(L), 0.6 * z * Math.sin(L)],
        u: 0,
      }),
        (M = g + 0.25 - 0.62 * Math.log(1 - r())));
    }
    if (d) {
      let z = a((g - d.t) / d.T);
      ((i.x += (z - d.u) * d.d[0]),
        (i.y += (z - d.u) * d.d[1]),
        (d.u = z),
        z >= 1 && (d = null));
    }
    let F = a((g - v) / w),
      O = (z) => (u[z] + (m[z] - u[z]) * F + (z ? s.y : s.x)) / 1e3 / b;
    return {
      blink: y,
      T0: Math.atan(O(0)) + i.x * t,
      v0: Math.atan(O(1)) + i.y * t + 1.2 * t * y,
    };
  };
}
function Ei(r, t, e, n = "env") {
  let [a, o] = e.size,
    s = new Float32Array(a * o * 4);
  (e[n] ?? e.env).forEach((l, h) => s.set([l, l, l, 1], 4 * h));
  let i = new r.DataTexture(s, a, o, r.RGBAFormat, r.FloatType);
  ((i.mapping = r.EquirectangularReflectionMapping),
    (i.magFilter = i.minFilter = r.LinearFilter),
    (i.wrapS = r.RepeatWrapping),
    (i.needsUpdate = !0));
  let c = new r.PMREMGenerator(t),
    f = c.fromEquirectangular(i).texture;
  return (c.dispose(), i.dispose(), f);
}
function ph(r, t, e, n) {
  let a = t.tear,
    o = t.Zt,
    s = o(a.at, Uint16Array),
    i = o(a.up, Uint16Array),
    c = o(a.w, Float32Array),
    f = a.n,
    l = 5,
    h = 1 / t.mm,
    u = new Float32Array(2 * f * l * 3),
    m = new Float32Array(2 * f * l * 3),
    v = new Float32Array(2 * f * l),
    w = new Float32Array(2 * f * l * 3),
    [p, d, M] = [0, 0, 0].map(() => new Float32Array(2 * f * l * 3)),
    k = [];
  for (let z = 0; z < 2; z++)
    for (let S = 0; S < f; S++)
      for (let _ = 0; _ < l; _++) {
        let L = (z * f + S) * l + _,
          D =
            Math.sin(
              Math.PI * Math.min(1, Math.max(0, (S / (f - 1) - 0.02) / 0.96)),
            ) ** 0.35;
        (w.set([z, _ / (l - 1), D], 3 * L),
          (v[L] = D * [0, 1, 1, 1, 0][_]),
          S < f - 1 &&
            _ < l - 1 &&
            k.push(L, L + 1, L + l, L + l, L + 1, L + l + 1));
      }
  let g = new r.BufferGeometry();
  (g.setAttribute(
    "position",
    new r.BufferAttribute(u, 3).setUsage(r.DynamicDrawUsage),
  ),
    g.setAttribute(
      "normal",
      new r.BufferAttribute(m, 3).setUsage(r.DynamicDrawUsage),
    ),
    g.setAttribute("fade", new r.BufferAttribute(v, 1)),
    g.setAttribute("span", new r.BufferAttribute(w, 3)));
  for (let [z, S] of Object.entries({ end0: p, end1: d, rib: M }))
    g.setAttribute(z, new r.BufferAttribute(S, 3).setUsage(r.DynamicDrawUsage));
  g.setIndex(k);
  let A = new r.MeshPhysicalMaterial({
    color: 0,
    roughness: 0.1,
    ior: 1.336,
    specularIntensity: a.k ?? 0.55,
    transparent: !0,
    depthWrite: !1,
    side: r.DoubleSide,
    forceSinglePass: Xo,
    blending: r.AdditiveBlending,
  });
  A.onBeforeCompile = (z) => {
    if (
      ((z.uniforms.forward = e),
      (z.vertexShader = z.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
attribute float fade; varying float vFade; uniform vec3 forward; varying vec3 vFwd;`,
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
vFade = fade; vFwd = normalize( normalMatrix * forward );`,
        )),
      (z.fragmentShader = z.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
varying float vFade; varying vec3 vFwd;`,
        )
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
diffuseColor.a = vFade;`,
        )
        .replace(
          "#include <aomap_fragment>",
          "{ float q = smoothstep( 0.5, 0.92, dot( reflect( - normalize( vViewPosition ), normal ), normalize( vFwd ) ) ); reflectedLight.directSpecular *= q; reflectedLight.indirectSpecular *= q; }",
        )),
      n)
    ) {
      ((z.uniforms.eyeMap = { value: n.map }), (z.uniforms.eyeLight = n.light));
      let S = (0.5 / n.size).toFixed(5);
      ((z.vertexShader = z.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
attribute vec3 span, end0, end1, rib; varying vec3 vSpan, vEnd0, vEnd1;`,
        )
        .replace(
          "#include <project_vertex>",
          `#include <project_vertex>
{ vec2 a = ( modelViewMatrix * vec4( rib, 0.0 ) ).xy; float l = max( length( a ), 5e-6 ), edge = step( 0.99, span.y ) - step( span.y, 0.01 ), grow = - 0.0043 * mvPosition.z / projectionMatrix[ 1 ][ 1 ];
  vSpan = vec3( span.x, span.y + edge * grow / l, span.z ); vEnd0 = normalMatrix * end0; vEnd1 = normalMatrix * end1; mvPosition.xyz += grow * vec3( edge * a / l, 0.5 + abs( edge ) ); gl_Position = projectionMatrix * mvPosition; }`,
        )),
        (z.fragmentShader = z.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vSpan, vEnd0, vEnd1; uniform sampler2D eyeMap; uniform float eyeLight;
vec3 tearLight( vec3 d, vec3 n, vec3 front ) { vec3 r = reflect( d, n ), h = normalize( inverseTransformDirection( r, viewMatrix ) + vec3( 0.0, 0.0, 1.0 ) ); vec2 e = h.xy * ${S}, m = 1.0 - smoothstep( 0.4, 0.5, abs( e ) );
  return textureLod( eyeMap, vec2( ( clamp( e.x + 0.5, 0.01, 0.99 ) + step( 0.5, vSpan.x ) ) * 0.5, clamp( e.y + 0.5, 0.0, 1.0 ) ), 0.0 ).rgb * ( ${(n.scale / 0.025).toFixed(3)} * ( 0.025 + 0.975 * pow( clamp( 1.0 + dot( d, n ), 0.0, 1.0 ), 5.0 ) ) * eyeLight * smoothstep( 0.68, 0.92, dot( r, front ) ) * m.x * m.y ); }`,
          )
          .replace(
            "#include <opaque_fragment>",
            `{ vec3 d = - normalize( vViewPosition ), front = normalize( vFwd ), sum = vec3( 0.0 ); float w = max( 1.5 * ( abs( dFdx( vSpan.y ) ) + abs( dFdy( vSpan.y ) ) ), 1e-5 ), lo = max( vSpan.y - 0.5 * w, 0.0 ), hi = min( vSpan.y + 0.5 * w, 1.0 );
  for ( int k = 0; k < 8; k ++ ) { float u = mix( lo, hi, ( float( k ) + 0.5 ) * 0.125 ); sum += clamp( 4.0 * min( u, 1.0 - u ), 0.0, 1.0 ) * tearLight( d, normalize( mix( vEnd0, vEnd1, u ) ), front ); }
  outgoingLight = outgoingLight * ( ${(n.old ?? 0.06).toFixed(2)} * vFade ) + sum * ( 0.125 * vSpan.z * max( hi - lo, 0.0 ) / w ); diffuseColor.a = 1.0; }
#include <opaque_fragment>`,
          )));
    }
  };
  let x = new r.Mesh(g, A),
    b = (z, S) => z[0] * S[0] + z[1] * S[1] + z[2] * S[2],
    y = (z) => {
      let S = 1 / Math.hypot(z[0], z[1], z[2]);
      return [z[0] * S, z[1] * S, z[2] * S];
    },
    F = (z, S) => [
      z[1] * S[2] - z[2] * S[1],
      z[2] * S[0] - z[0] * S[2],
      z[0] * S[1] - z[1] * S[0],
    ];
  ((x.name = "涙の線"), (x.frustumCulled = !1), (x.renderOrder = 1));
  function O(z) {
    for (let S = 0; S < 2; S++) {
      let _ = [0, 0, 0],
        L = a.r[S] * h,
        D = a.h * h,
        U = [],
        I = [];
      a.c[S].at.forEach((W, H) => {
        for (let t0 = 0; t0 < 3; t0++) _[t0] += a.c[S].w[H] * z[3 * W + t0];
      });
      for (let W = 0; W < f; W++) {
        let H = [0, 0, 0],
          t0 = [0, 0, 0];
        for (let e0 = 0; e0 < 4; e0++) {
          let o0 = 4 * (S * f + W) + e0;
          for (let X = 0; X < 3; X++)
            ((H[X] += c[o0] * z[3 * s[o0] + X]),
              (t0[X] += c[o0] * z[3 * i[o0] + X]));
        }
        (U.push(H), I.push(t0));
      }
      let V = U[f >> 1],
        B = y([0, 1, 2].map((W) => V[W] - I[f >> 1][W]));
      for (let W = 0; W < f; W++) {
        let H = U[Math.max(W - 1, 0)],
          t0 = U[Math.min(W + 1, f - 1)],
          e0 = y([t0[0] - H[0], t0[1] - H[1], t0[2] - H[2]]),
          o0 = U[W],
          X = I[W],
          Y = [o0[0] - _[0], o0[1] - _[1], o0[2] - _[2]],
          n0 = Math.hypot(...Y),
          G = y(Y),
          J = y(F(e0, G));
        b(J, B) < 0 && (J = J.map((g0) => -g0));
        let a0 = y([
            G[0] * L + J[0] * D,
            G[1] * L + J[1] * D,
            G[2] * L + J[2] * D,
          ]),
          c0 = a0.map((g0, D0) => _[D0] + g0 * (L + 0.02 * h)),
          m0 = y([X[0] - o0[0], X[1] - o0[1], X[2] - o0[2]]),
          d0 = [0, 1, 2].map(
            (g0) =>
              o0[g0] + m0[g0] * 0.16 * h + (G[g0] * 0.03 + J[g0] * 0.03) * h,
          ),
          tt = [0, 1, 2].map(
            (g0) => _[g0] + G[g0] * (L + 0.3 * (n0 - L)) + J[g0] * 0.02 * h,
          ),
          X0 = F(
            [0, 1, 2].map((g0) => tt[g0] - c0[g0]),
            e0,
          ),
          i0 = F(
            [0, 1, 2].map((g0) => d0[g0] - tt[g0]),
            e0,
          ),
          K0 =
            Math.sign(
              b(
                [0, 1, 2].map((g0) => X0[g0] + i0[g0]),
                [G[0] + J[0], G[1] + J[1], G[2] + J[2]],
              ),
            ) /
            (Math.hypot(...X0) + Math.hypot(...i0));
        for (let g0 = 0; g0 < l; g0++) {
          let D0 = g0 / (l - 1),
            T0 = 3 * ((S * f + W) * l + g0),
            T = [0, 1, 2].map(
              (f0) =>
                2 * (1 - D0) * (tt[f0] - c0[f0]) + 2 * D0 * (d0[f0] - tt[f0]),
            ),
            r0 = y(F(T, e0));
          b(r0, [G[0] + J[0], G[1] + J[1], G[2] + J[2]]) < 0 &&
            (r0 = r0.map((f0) => -f0));
          for (let f0 = 0; f0 < 3; f0++)
            ((u[T0 + f0] = (1 - D0) * c0[f0] + D0 * d0[f0]),
              (m[T0 + f0] = r0[f0]),
              (p[T0 + f0] = X0[f0] * K0),
              (d[T0 + f0] = i0[f0] * K0),
              (M[T0 + f0] = d0[f0] - c0[f0]));
        }
      }
    }
    for (let S of ["position", "normal", "end0", "end1", "rib"])
      g.attributes[S].needsUpdate = !0;
  }
  return {
    mesh: x,
    update: O,
    gt: [...new Set([...s, ...i, ...a.c.flatMap((z) => z.at)])],
  };
}
function dh(r, t, e, n, a) {
  let o = t.ear,
    s = t.Zt,
    i = o.n,
    c = s(o.pos, Int16Array),
    f = s(o.nrm, Int16Array),
    l = s(o.ring, Uint16Array),
    h = s(o.open, Uint8Array),
    u = s(o.head, Uint16Array),
    m = s(o.fv, Uint16Array),
    v = s(o.fr, Uint8Array),
    w = s(o.fw, Uint8Array),
    p = l.length / 2,
    d = t.rest,
    M = new Float32Array(3 * i),
    k = new Float32Array(3 * i),
    g = new Float32Array(3 * i);
  for (let t0 = 0; t0 < 3 * i; t0++)
    ((M[t0] = o.c[t0 % 3] + (c[t0] / 32767) * o.s), (g[t0] = f[t0] / 32767));
  for (let t0 = 0; t0 < p; t0++)
    for (let e0 = 0; e0 < 3; e0++)
      M[3 * l[2 * t0] + e0] = d[3 * l[2 * t0 + 1] + e0];
  let A = g.slice(),
    x = new r.BufferGeometry(),
    b = s(o.idx, Uint16Array),
    y = s(o.occ, Uint8Array),
    F = (t0, e0) => new r.BufferAttribute(t0, e0).setUsage(r.DynamicDrawUsage);
  (x.setAttribute("position", F(k, 3)),
    x.setAttribute("normal", F(g, 3)),
    x.setAttribute("uv", new r.BufferAttribute(s(o.uv, Uint16Array), 2, !0)),
    x.setIndex(new r.BufferAttribute(b, 1)),
    x.setAttribute("occ", new r.BufferAttribute(y, 1, !0)),
    x.setAttribute(
      "skinB",
      new r.BufferAttribute(
        To(
          M,
          b,
          Float32Array.from(y, (t0) => (t0 / 255) * 1.2),
          { mm: t.mm },
        ),
        2,
      ),
    ),
    t.pore &&
      x.setAttribute(
        "pore",
        new r.BufferAttribute(
          new Uint8Array(i).fill(Math.round((o.pore / t.pore.k) * 255)),
          1,
          !0,
        ),
      ));
  let O = new r.Mesh(x, e);
  ((O.name = "耳"), (O.frustumCulled = !1));
  let z = new Map();
  t.parts
    .find((t0) => t0.name == "skin")
    .src.forEach((t0, e0) => {
      z.has(t0) || z.set(t0, e0);
    });
  let S = Array.from({ length: p }, (t0, e0) => z.get(l[2 * e0 + 1])),
    _ = u.length,
    L = [0, 0, 0],
    D = [0, 0, 0, 1],
    U = new Float64Array(9),
    I = new Float64Array(9),
    V = new Float64Array(3 * p);
  for (let t0 of u) for (let e0 = 0; e0 < 3; e0++) L[e0] += d[3 * t0 + e0] / _;
  let B = () => {
    let [t0, e0, o0, X] = D;
    ((U[0] = 1 - 2 * (e0 * e0 + o0 * o0)),
      (U[1] = 2 * (t0 * e0 - o0 * X)),
      (U[2] = 2 * (t0 * o0 + e0 * X)),
      (U[3] = 2 * (t0 * e0 + o0 * X)),
      (U[4] = 1 - 2 * (t0 * t0 + o0 * o0)),
      (U[5] = 2 * (e0 * o0 - t0 * X)),
      (U[6] = 2 * (t0 * o0 - e0 * X)),
      (U[7] = 2 * (e0 * o0 + t0 * X)),
      (U[8] = 1 - 2 * (t0 * t0 + e0 * e0)));
  };
  function W(t0, e0) {
    I.fill(0);
    for (let o0 of u)
      for (let X = 0; X < 3; X++)
        for (let Y = 0; Y < 3; Y++)
          I[3 * X + Y] += (t0[3 * o0 + X] - e0[X]) * (d[3 * o0 + Y] - L[Y]);
    for (let o0 = 0; o0 < 80; o0++) {
      B();
      let X = 0,
        Y = 0,
        n0 = 0,
        G = 0;
      for (let T = 0; T < 3; T++) {
        let r0 = U[T],
          f0 = U[3 + T],
          Z0 = U[6 + T],
          S0 = I[T],
          u0 = I[3 + T],
          et = I[6 + T];
        ((X += f0 * et - Z0 * u0),
          (Y += Z0 * S0 - r0 * et),
          (n0 += r0 * u0 - f0 * S0),
          (G += r0 * S0 + f0 * u0 + Z0 * et));
      }
      let J = 1 / (Math.abs(G) + 1e-12);
      ((X *= J), (Y *= J), (n0 *= J));
      let a0 = Math.hypot(X, Y, n0);
      if (a0 < 1e-7) {
        if (G >= 0) break;
        Y = a0 = 1;
      }
      let c0 = Math.sin(a0 / 2) / a0,
        m0 = Math.cos(a0 / 2),
        d0 = X * c0,
        tt = Y * c0,
        X0 = n0 * c0,
        [i0, K0, g0, D0] = D;
      ((D[0] = m0 * i0 + d0 * D0 + tt * g0 - X0 * K0),
        (D[1] = m0 * K0 - d0 * g0 + tt * D0 + X0 * i0),
        (D[2] = m0 * g0 + d0 * K0 - tt * i0 + X0 * D0),
        (D[3] = m0 * D0 - d0 * i0 - tt * K0 - X0 * g0));
      let T0 = 1 / Math.hypot(...D);
      for (let T = 0; T < 4; T++) D[T] *= T0;
    }
    B();
  }
  function H(t0) {
    let e0 = [0, 0, 0],
      o0 = n.attributes;
    for (let Y of u)
      for (let n0 = 0; n0 < 3; n0++) e0[n0] += t0[3 * Y + n0] / _;
    W(t0, e0);
    for (let Y = 0; Y < 3 * i; Y += 3) {
      let n0 = M[Y] - L[0],
        G = M[Y + 1] - L[1],
        J = M[Y + 2] - L[2],
        a0 = A[Y],
        c0 = A[Y + 1],
        m0 = A[Y + 2];
      for (let d0 = 0; d0 < 3; d0++)
        ((k[Y + d0] =
          e0[d0] + U[3 * d0] * n0 + U[3 * d0 + 1] * G + U[3 * d0 + 2] * J),
          (g[Y + d0] =
            U[3 * d0] * a0 + U[3 * d0 + 1] * c0 + U[3 * d0 + 2] * m0));
    }
    for (let Y = 0; Y < p; Y++) {
      let n0 = 3 * l[2 * Y],
        G = 3 * S[Y];
      for (let J = 0; J < 3; J++)
        ((V[3 * Y + J] = o0.position.array[G + J] - k[n0 + J]),
          (k[n0 + J] = o0.position.array[G + J]),
          (g[n0 + J] = o0.normal.array[G + J]));
    }
    for (let Y = 0; Y < m.length; Y++)
      for (let n0 = 0; n0 < 3; n0++) {
        let G = w[3 * Y + n0] / 255,
          J = 3 * m[Y],
          a0 = 3 * v[3 * Y + n0];
        if (G) for (let c0 = 0; c0 < 3; c0++) k[J + c0] += G * V[a0 + c0];
      }
    x.attributes.position.needsUpdate = x.attributes.normal.needsUpdate = !0;
    for (let Y in o0)
      if (!x.attributes[Y]) {
        let n0 = o0[Y],
          G = n0.itemSize,
          J = new (a == Y ? Float32Array : n0.array.constructor)(i * G);
        if (
          (x.setAttribute(
            Y,
            new r.BufferAttribute(J, G, a != Y && n0.normalized),
          ),
          a != Y)
        )
          continue;
        for (let c0 = 0; c0 < i; c0++)
          ((J[2 * c0] = 100), (J[2 * c0 + 1] = 328 - (h[c0] / 255) * 200));
        let a0 = new Float32Array(2 * p);
        for (let c0 = 0; c0 < p; c0++)
          for (let m0 = 0; m0 < 2; m0++)
            J[2 * l[2 * c0] + m0] = a0[2 * c0 + m0] = n0.array[2 * S[c0] + m0];
        for (let c0 = 0; c0 < m.length; c0++) {
          let m0 = 0,
            d0 = 0,
            tt = 0;
          for (let K0 = 0; K0 < 3; K0++) {
            let g0 = w[3 * c0 + K0],
              D0 = 2 * v[3 * c0 + K0];
            ((m0 += g0), (d0 += g0 * a0[D0]), (tt += g0 * a0[D0 + 1]));
          }
          if (!m0) continue;
          let X0 = Math.max((m0 / 255 - 0.6) / 0.4, 0);
          X0 = Math.min(X0 * X0 * (3 - 2 * X0), 1);
          let i0 = 2 * m[c0];
          ((J[i0] += (d0 / m0 - J[i0]) * X0),
            (J[i0 + 1] += (tt / m0 - J[i0 + 1]) * X0));
        }
      }
    let X = O.parent;
    X &&
      ((O.castShadow = X.castShadow),
      (O.receiveShadow = X.receiveShadow),
      (O.customDepthMaterial = X.customDepthMaterial));
  }
  return {
    mesh: O,
    update: H,
    gt: [...new Set([...u, ...l.filter((t0, e0) => e0 & 1)])],
  };
}
var vh = null;
function xh(r, t = 512, e = 7) {
  let n = e,
    a = () => (
      (n =
        Math.imul(n ^ (n >>> 15), n | 1) ^
        (n + Math.imul(n ^ (n >>> 7), n | 61))),
      ((n ^ (n >>> 14)) >>> 0) / 4294967296
    ),
    o = new Float32Array(t * t),
    s = (p, d, M) => {
      let k = new Float32Array(p * d * 3);
      for (let b = 0; b < k.length; b++)
        k[b] = ((n = (n + 1831565813) | 0), a());
      let g = t / p,
        A = t / d,
        x = 37 / t;
      for (let b = 0; b < t; b++)
        for (let y = 0; y < t; y++) {
          let F = Math.floor(y / g),
            O = Math.floor(b / A),
            z = 1e9,
            S = 1e9,
            _ = 0;
          for (let L = -1; L < 2; L++)
            for (let D = -1; D < 2; D++) {
              let U = 3 * (((O + L + d) % d) * p + ((F + D + p) % p)),
                I = (F + D + k[U]) * g - y,
                V = (O + L + k[U + 1]) * A - b,
                B = I * I + V * V;
              B < z ? ((S = z), (z = B), (_ = k[U + 2])) : B < S && (S = B);
            }
          o[b * t + y] -= M(
            Math.sqrt(z) * x,
            (Math.sqrt(S) - Math.sqrt(z)) * x,
            _,
          );
        }
    },
    i = (p, d) => Math.exp((-p * p) / (d * d));
  (s(37, 47, (p, d) => 0.55 * i(d, 0.15)),
    s(64, 80, (p, d) => 0.6 * i(d, 0.115)),
    s(30, 30, (p, d, M) => (M > 0.3 ? 0.9 * M * i(p, 0.2) : 0)));
  let c = (p, d) => o[((d + t) % t) * t + ((p + t) % t)],
    f = new Float32Array(t * t),
    l = new Float32Array(t * t),
    h = 0;
  for (let p = 0; p < t; p++)
    for (let d = 0; d < t; d++) {
      let M = p * t + d;
      ((f[M] =
        3 * (c(d + 1, p) - c(d - 1, p)) +
        c(d + 1, p + 1) -
        c(d - 1, p + 1) +
        c(d + 1, p - 1) -
        c(d - 1, p - 1)),
        (l[M] =
          3 * (c(d, p + 1) - c(d, p - 1)) +
          c(d + 1, p + 1) -
          c(d + 1, p - 1) +
          c(d - 1, p + 1) -
          c(d - 1, p - 1)),
        (h += f[M] * f[M] + l[M] * l[M]));
    }
  let u = 1 / Math.sqrt(h / (t * t)),
    m = new Uint8Array(4 * t * t),
    v = (p) =>
      Math.min(Math.max(Math.round(127.5 + ((p * u) / 8) * 255), 0), 255);
  for (let p = 0; p < t * t; p++)
    ((m[4 * p] = v(-f[p])),
      (m[4 * p + 1] = v(-l[p])),
      (m[4 * p + 2] = 128),
      (m[4 * p + 3] = 255));
  let w = new r.DataTexture(m, t, t, r.RGBAFormat);
  return (
    (w.wrapS = w.wrapT = r.RepeatWrapping),
    (w.magFilter = r.LinearFilter),
    (w.minFilter = r.LinearMipmapLinearFilter),
    (w.generateMipmaps = !0),
    (w.anisotropy = 8),
    (w.needsUpdate = !0),
    w
  );
}
function Hi(r, t, e, n, a = 0.35, o = null) {
  let s = { value: 0.001 },
    i = { value: 1 },
    c = new r.MeshPhysicalMaterial({
      color: new r.Color().setRGB(...e, r.LinearSRGBColorSpace),
      roughness: 0.5,
      specularIntensity: a,
      transparent: !0,
      depthWrite: !1,
      side: r.DoubleSide,
      forceSinglePass: Xo,
    });
  c.onBeforeCompile = (u) => {
    ((u.uniforms.lashPx = s),
      (u.uniforms.lashGain = i),
      (u.vertexShader = u.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
attribute vec3 along; attribute vec3 wide; uniform float lashPx, lashGain; varying vec3 vLash; varying vec3 vSide;`,
        )
        .replace(
          "#include <project_vertex>",
          `#include <project_vertex>
{ vec3 T = normalize( ( modelViewMatrix * vec4( along, 0.0 ) ).xyz ), V = normalize( mvPosition.xyz ); vec3 S = cross( T, V ); float l = length( S ); S = l > 1e-4 ? S / l : vec3( 1.0, 0.0, 0.0 );
  float p = - mvPosition.z * lashPx / projectionMatrix[1][1], r = wide.x * length( modelViewMatrix[0].xyz ), R = max( r, 0.5 * p ) + 0.5 * p; mvPosition.xyz += S * wide.y * R; gl_Position = projectionMatrix * mvPosition; vLash = vec3( wide.y * R / p, r / p, wide.z * min( lashGain * r / ( 0.5 * p ), 1.0 ) ); vSide = S; }`,
        )),
      (u.fragmentShader = u.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
#define LINEAR 0.4545
varying vec3 vLash; varying vec3 vSide;`,
        )
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
diffuseColor.a = vLash.z * clamp( max( vLash.y, 0.5 ) + 0.5 - abs( vLash.x ), 0.0, 1.0 ); if ( diffuseColor.a < 0.004 ) discard; diffuseColor.a = 1.0 - pow( 1.0 - min( diffuseColor.a, 0.9999 ), LINEAR );`,
        )
        .replace(
          "#include <normal_fragment_begin>",
          `#include <normal_fragment_begin>
{ float u = clamp( vLash.x / max( vLash.y, 0.5 ), -0.95, 0.95 ); normal = normalize( normalize( vSide ) * u + normalize( vViewPosition ) * sqrt( 1.0 - u * u ) ); }`,
        )));
  };
  let f = new r.Mesh(t, c),
    l = new r.Vector2(),
    h = new r.Vector3();
  return (
    (f.name = n),
    (f.frustumCulled = !1),
    (f.renderOrder = 1),
    (f.onBeforeRender = (u, m, v) => {
      let w = u.getRenderTarget();
      if (((s.value = 2 / (w ? w.height : u.getDrawingBufferSize(l).y)), o)) {
        let p =
          (h.setFromMatrixPosition(f.matrixWorld).distanceTo(v.position) *
            s.value) /
          v.projectionMatrix.elements[5];
        Xo && p <= 0.0015 && (o.b0 = 2);
        let d = Xo && (p > 0.0015 || !o.full);
        ((i.value = d ? o[2] : 1),
          d ? t.setDrawRange(o[0], o[1]) : t.setDrawRange(0, o[0]));
      }
    }),
    f
  );
}
var tl = (r, t) => {
    let e = [
        ...t,
        ...Array.from({ length: r }, (a, o) => o).filter((a) => !t.includes(a)),
      ],
      n = new Int32Array(r);
    return (
      e.forEach((a, o) => {
        n[a] = o;
      }),
      n
    );
  },
  el = (r) => ((r.full = !Xo || r.b0 > 0), r.b0--, r.full),
  nl = (r, t) => {
    for (let e of ["position", "along"]) {
      let n = r.attributes[e];
      (n.clearUpdateRanges(),
        t.full || n.addUpdateRange(0, t.used),
        (n.needsUpdate = !0));
    }
  };
function ol(r, t, e, n, a, o) {
  let s = r.length,
    i = 6 * t * (n.length - 1),
    c = new Uint32Array(s + i);
  c.set(r);
  let f = s;
  for (let h = 0; h < t; h++)
    for (let u = 0; u + 1 < n.length; u++) {
      let m = 2 * (o[n[u]] * t + h),
        v = 2 * (o[n[u + 1]] * t + h);
      (c.set([m, m + 1, v, v, m + 1, v + 1], f), (f += 6));
    }
  let l = (h) => {
    let u = 0;
    for (let m = 0; m < t; m++)
      for (let v = 0; v + 1 < h.length; v++)
        u +=
          (a[6 * (o[h[v]] * t + m)] + a[6 * (o[h[v + 1]] * t + m)]) *
          (h[v + 1] - h[v]);
    return u;
  };
  return [
    c,
    Object.assign([s, i, l(Array.from({ length: e }, (h, u) => u)) / l(n)], {
      b0: 2,
      full: !0,
      used: 6 * t * n.length,
    }),
  ];
}
function gh(r, t) {
  let e = t.brow,
    n = t.Zt,
    a = e.n,
    o = e.seg + 1,
    s = n(e.tri, Uint16Array),
    i = n(e.w, Uint16Array),
    c = n(e.o, Int16Array),
    f = n(e.r, Uint8Array),
    l = 1 / t.mm,
    h = (e.scale / 32767) * l,
    u = new r.BufferGeometry(),
    m = new Float32Array(a * o * 6),
    v = new Float32Array(a * o * 6),
    w = new Float32Array(a * o * 6),
    p = new Uint32Array(a * e.seg * 6),
    d = new Float32Array(a * o * 6),
    M = [0, Math.round(e.seg / 2), e.seg],
    k = tl(o, M),
    g = 0;
  for (let y = 0; y < a; y++)
    for (let F = 0; F < o; F++) {
      let O = y * o + F,
        z = 3 * (y * o + Math.min(F + 1, o - 1)),
        S = 3 * (y * o + Math.max(F - 1, 0));
      for (let L = 0; L < 3; L++)
        ((d[6 * O + L] = c[3 * O + L] * h),
          (d[6 * O + 3 + L] = (c[z + L] - c[S + L]) * h));
      let _ = 2 * (k[F] * a + y);
      for (let L = 0; L < 2; L++)
        w.set([(f[O] / 255) * e.rmax * l, L ? 1 : -1, e.alpha], 3 * (_ + L));
      if (F < e.seg) {
        let L = 2 * (k[F + 1] * a + y);
        (p.set([_, _ + 1, L, L, _ + 1, L + 1], g), (g += 6));
      }
    }
  (u.setAttribute(
    "position",
    new r.BufferAttribute(m, 3).setUsage(r.DynamicDrawUsage),
  ),
    u.setAttribute(
      "along",
      new r.BufferAttribute(v, 3).setUsage(r.DynamicDrawUsage),
    ),
    u.setAttribute("wide", new r.BufferAttribute(w, 3)),
    u.setAttribute(
      "normal",
      new r.BufferAttribute(new Float32Array(a * o * 6).fill(1), 3),
    ));
  let [A, x] = ol(p, a, o, M, w, k);
  u.setIndex(new r.BufferAttribute(A, 1));
  function b(y) {
    let F = el(x) ? k.map((O, z) => z) : M;
    for (let O = 0; O < a; O++) {
      let z = 3 * s[3 * O],
        S = 3 * s[3 * O + 1],
        _ = 3 * s[3 * O + 2],
        L = i[2 * O] / 65535,
        D = i[2 * O + 1] / 65535,
        U = 1 - D - L,
        I = y[S] - y[z],
        V = y[S + 1] - y[z + 1],
        B = y[S + 2] - y[z + 2],
        W = 1 / Math.hypot(I, V, B);
      ((I *= W), (V *= W), (B *= W));
      let H = y[_] - y[z],
        t0 = y[_ + 1] - y[z + 1],
        e0 = y[_ + 2] - y[z + 2],
        o0 = V * e0 - B * t0,
        X = B * H - I * e0,
        Y = I * t0 - V * H;
      ((W = 1 / Math.hypot(o0, X, Y)), (o0 *= W), (X *= W), (Y *= W));
      let n0 = X * B - Y * V,
        G = Y * I - o0 * B,
        J = o0 * V - X * I,
        a0 = U * y[z] + L * y[S] + D * y[_],
        c0 = U * y[z + 1] + L * y[S + 1] + D * y[_ + 1],
        m0 = U * y[z + 2] + L * y[S + 2] + D * y[_ + 2];
      for (let d0 = 0; d0 < F.length; d0++) {
        let tt = F[d0],
          X0 = 6 * (O * o + tt),
          i0 = 6 * (k[tt] * a + O),
          K0 = d[X0],
          g0 = d[X0 + 1],
          D0 = d[X0 + 2],
          T0 = d[X0 + 3],
          T = d[X0 + 4],
          r0 = d[X0 + 5];
        ((m[i0] = m[i0 + 3] = a0 + K0 * I + g0 * n0 + D0 * o0),
          (m[i0 + 1] = m[i0 + 4] = c0 + K0 * V + g0 * G + D0 * X),
          (m[i0 + 2] = m[i0 + 5] = m0 + K0 * B + g0 * J + D0 * Y),
          (v[i0] = v[i0 + 3] = T0 * I + T * n0 + r0 * o0),
          (v[i0 + 1] = v[i0 + 4] = T0 * V + T * G + r0 * X),
          (v[i0 + 2] = v[i0 + 5] = T0 * B + T * J + r0 * Y));
      }
    }
    nl(u, x);
  }
  return {
    mesh: Hi(r, u, e.color, "まゆ毛", e.shine, x),
    update: b,
    ct: () => x.b0 > 0 && !x.full,
    gt: [...new Set(s)],
  };
}
function yh(r, t) {
  let e = t.lash,
    n = t.Zt,
    a = e.n,
    o = e.seg,
    s = n(e.at, Uint16Array),
    i = n(e.w, Float32Array),
    c = n(e.tab, Uint16Array),
    f = n(e.op, Uint16Array),
    l = n(e.eye, Uint8Array),
    h = n(e.lo, Uint8Array),
    u = n(e.q, Float32Array),
    m = o + 1,
    v = 1 / t.mm,
    w = e.taper ?? [0.72, 1.6],
    p = e.alpha ?? [1, 1],
    d = new r.BufferGeometry(),
    M = new Float32Array(a * m * 6),
    k = new Float32Array(a * m * 6),
    g = new Float32Array(a * m * 6),
    A = new Uint32Array(a * o * 6),
    x = [0, Math.round(o / 3), Math.round((2 * o) / 3), o],
    b = tl(m, x),
    y = 0;
  for (let U = 0; U < a; U++)
    for (let I = 0; I < m; I++) {
      let V = I / o,
        B = u[8 * U + 5] * v * (1 - w[0] * V ** w[1]) * (I == o ? 0.35 : 1);
      for (let W = 0; W < 2; W++)
        g.set([B, W ? 1 : -1, p[h[U]]], 6 * (b[I] * a + U) + 3 * W);
      if (I < o) {
        let W = 2 * (b[I] * a + U),
          H = 2 * (b[I + 1] * a + U);
        (A.set([W, W + 1, H, H, W + 1, H + 1], y), (y += 6));
      }
    }
  (d.setAttribute(
    "position",
    new r.BufferAttribute(M, 3).setUsage(r.DynamicDrawUsage),
  ),
    d.setAttribute(
      "along",
      new r.BufferAttribute(k, 3).setUsage(r.DynamicDrawUsage),
    ),
    d.setAttribute("wide", new r.BufferAttribute(g, 3)),
    d.setAttribute(
      "normal",
      new r.BufferAttribute(new Float32Array(a * m * 6).fill(1), 3),
    ));
  let [F, O] = ol(A, a, m, x, g, b);
  d.setIndex(new r.BufferAttribute(F, 1));
  let z = Hi(r, d, e.color ?? [0.011, 0.0075, 0.0065], "まつ毛", e.shine, O),
    S = [
      [0, 0, 0],
      [0, 0, 0],
    ],
    _ = new Int8Array(a),
    L = new Float64Array(4 * a * m);
  for (let U = 0; U < a; U++)
    for (let I = 0; I < m; I++) {
      let V = Math.min((I + 0.5) / o, 1),
        B = 8 * U,
        W = u[B + 1] + (u[B + 2] - u[B + 1]) * V,
        H = u[B + 3] + (u[B + 4] - u[B + 3]) * V;
      L.set(
        [Math.cos(W), Math.sin(W), Math.cos(H), Math.sin(H)],
        4 * (U * m + I),
      );
    }
  function D(U) {
    let I = el(O),
      V = x.length;
    t.cornea.forEach(({ at: B, w: W }, H) => {
      for (let t0 = 0; t0 < 3; t0++)
        ((S[H][t0] = 0),
          B.forEach((e0, o0) => {
            S[H][t0] += W[o0] * U[3 * e0 + t0];
          }));
    });
    for (let B = 0; B < a; B++) {
      let W = 3 * s[2 * B],
        H = 3 * s[2 * B + 1],
        t0 = i[B],
        e0 = S[l[B]],
        o0 = 3 * c[2 * B],
        X = 3 * c[2 * B + 1],
        Y = 3 * f[B],
        n0 = U[W] * (1 - t0) + U[H] * t0,
        G = U[W + 1] * (1 - t0) + U[H + 1] * t0,
        J = U[W + 2] * (1 - t0) + U[H + 2] * t0,
        a0 = U[X] - U[o0],
        c0 = U[X + 1] - U[o0 + 1],
        m0 = U[X + 2] - U[o0 + 2],
        d0 = 1 / Math.sqrt(a0 * a0 + c0 * c0 + m0 * m0);
      ((a0 *= d0), (c0 *= d0), (m0 *= d0));
      let tt = n0 - e0[0],
        X0 = G - e0[1],
        i0 = J - e0[2];
      ((d0 = tt * a0 + X0 * c0 + i0 * m0),
        (tt -= d0 * a0),
        (X0 -= d0 * c0),
        (i0 -= d0 * m0),
        (d0 = 1 / Math.sqrt(tt * tt + X0 * X0 + i0 * i0)),
        (tt *= d0),
        (X0 *= d0),
        (i0 *= d0));
      let K0 = U[Y] - e0[0],
        g0 = U[Y + 1] - e0[1],
        D0 = U[Y + 2] - e0[2];
      ((d0 = K0 * a0 + g0 * c0 + D0 * m0),
        (K0 -= d0 * a0),
        (g0 -= d0 * c0),
        (D0 -= d0 * m0),
        (d0 = 1 / Math.sqrt(K0 * K0 + g0 * g0 + D0 * D0)),
        (K0 *= d0),
        (g0 *= d0),
        (D0 *= d0));
      let T0 = X0 * m0 - i0 * c0,
        T = i0 * a0 - tt * m0,
        r0 = tt * c0 - X0 * a0;
      _[B] || (_[B] = T0 * K0 + T * g0 + r0 * D0 > 0 ? -1 : 1);
      let f0 = _[B];
      ((T0 *= f0), (T *= f0), (r0 *= f0));
      let Z0 = Math.atan2(
          -(T0 * K0 + T * g0 + r0 * D0),
          tt * K0 + X0 * g0 + i0 * D0,
        ),
        S0 = 8 * B,
        u0 = (u[S0] * v) / o,
        et = h[B] ? 0 : (e.k - 1) * (u[S0 + 7] - Z0),
        it = Math.cos(et),
        E0 = Math.sin(et),
        x0 = u[S0 + 6] * v,
        v0 = -0.1 * v,
        b0 = n0 + T0 * x0 + tt * v0,
        C0 = G + T * x0 + X0 * v0,
        W0 = J + r0 * x0 + i0 * v0;
      for (let ht = 0; ht < m; ht++) {
        let dt = 4 * (B * m + ht),
          yt = L[dt] * it + L[dt + 1] * E0,
          H0 = L[dt + 1] * it - L[dt] * E0,
          _0 = H0 * L[dt + 2],
          Mt = H0 * L[dt + 3],
          bt = yt * tt + _0 * T0 + Mt * a0,
          zt = yt * X0 + _0 * T + Mt * c0,
          Ht = yt * i0 + _0 * r0 + Mt * m0,
          Ft = 6 * (b[ht] * a + B);
        ((I || b[ht] < V) &&
          ((M[Ft] = M[Ft + 3] = b0),
          (M[Ft + 1] = M[Ft + 4] = C0),
          (M[Ft + 2] = M[Ft + 5] = W0),
          (k[Ft] = k[Ft + 3] = bt),
          (k[Ft + 1] = k[Ft + 4] = zt),
          (k[Ft + 2] = k[Ft + 5] = Ht)),
          (b0 += bt * u0),
          (C0 += zt * u0),
          (W0 += Ht * u0));
      }
    }
    nl(d, O);
  }
  return (
    D(t.rest),
    {
      mesh: z,
      update: D,
      ct: () => O.b0 > 0 && !O.full,
      gt: [...new Set([...s, ...c, ...f])],
    }
  );
}
function al(r, t, e, n = {}) {
  let a = { value: n.baked ?? 0 },
    o = !!e.relief,
    s = `uniform float baked;
vec3 unshade( vec3 e ) { float s = dot( e, vec3( 1.58, -0.41, -0.16 ) ); e -= ( 1.0 - baked ) * ( s - min( s + 0.35, 0.0 ) ); vec3 c = e; c.r = max( c.r, 0.6 * min( c.g, 0.0 ) ); c.b = min( c.b, c.g + 0.04 ); c = min( c, vec3( 0.10, 0.05, 0.05 ) ); return mix( c, e, baked ); }`,
    i = t.skin,
    c = i && e.gloss && { value: e.gloss },
    f = (j) =>
      new r.MeshPhysicalMaterial(Object.assign({ side: r.DoubleSide }, j)),
    l = (j) => f({ map: j, roughness: 0.6, specularIntensity: 0 }),
    h = "1.200",
    u = e.lipRelief && t.skin?.lipRelief,
    m = { value: n.lipRelief ?? (u ? 1 : 3) },
    v = { value: 1 },
    w = { value: n.relief ?? 1 },
    p = { value: 1 },
    d = { value: n.pore ?? 1 },
    M = { value: new r.Vector2(1, 1) },
    k = { value: new r.Vector2(...(t.fold?.s ?? [1, 1])) },
    g = o && e.wrinkle && t.wrinkle,
    A = g && { value: new Array(g.names.length).fill(0) },
    x = { value: new r.Vector3(...(t.front ?? [0, 0, 1])) },
    b = {
      skin: f({
        map: e.skin,
        roughness: i?.roughness ?? 0.52,
        ior: i?.ior ?? 1.4,
        specularIntensity: i ? 1 : 0.55,
      }),
      eyeL: l(e.eyeL),
      eyeR: l(e.eyeR),
      cornea: f({
        color: 0,
        transparent: !0,
        blending: r.AdditiveBlending,
        roughness: 0.05,
        ior: 1.376,
        side: r.FrontSide,
        depthWrite: !1,
      }),
      mouth: f({
        color: 8206904,
        roughness: 0.4,
        ior: i?.ior ?? 1.5,
        map: t.rimUV ? e.skin : null,
        side: r.FrontSide,
        shadowSide: r.DoubleSide,
      }),
      teeth: f(
        e.teeth
          ? { map: e.teeth, roughness: 0.25 }
          : { color: 14274492, roughness: 0.25 },
      ),
      gums: f(
        e.teeth
          ? { map: e.teeth, roughness: 0.35 }
          : { color: 11034716, roughness: 0.4 },
      ),
      tongue: f({ color: 13668762, roughness: 0.42 }),
    },
    y = t.expr?.range ? (t.expr.range / t.expr.scale - 1).toFixed(4) : "0.0",
    F = (j) => `cube( ( ${j} * 255.0 - 128.0 ) / 127.0 )`,
    O = `vec3 cube( vec3 t ) { return t * ( 1.0 + ${y} * t * t ); }`,
    z = t.fem.filter((j) => j.expr != null).length,
    [S, _] = t.expr?.grid ?? [1, 1],
    L = e.expr && z && { value: new Array(z).fill(0) },
    D = (j) => {
      let R = e.exprLip && t.expr.lip?.rect,
        y0 = (I0) =>
          `( vec2( ${I0}.x + float( i % ${S} ), 0.0 ) + vec2( 0.0, 1.0 - ${I0}.y + float( i / ${S} ) ) ) / vec2( ${S}.0, ${_}.0 )`;
      return (
        (j.uniforms.exprMap = { value: e.expr }),
        (j.uniforms.exprW = L),
        (j.uniforms.baked = a),
        R && (j.uniforms.exprLip = { value: e.exprLip }),
        j.fragmentShader.replace(
          "#include <common>",
          `#include <common>
uniform sampler2D exprMap; uniform float exprW[${z}]; ${R ? "uniform sampler2D exprLip;" : ""}
${O}
${s}
vec3 exprAt( vec2 uv ) {
  vec3 e = vec3( 0.0 ); for ( int i = 0; i < ${z}; i ++ ) if ( exprW[i] > 0.0 ) { vec2 c = ${y0("uv")}; e += exprW[i] * ${F("texture2D( exprMap, vec2( c.x, 1.0 - c.y ) ).rgb")}; }
  ${
    R
      ? `vec2 q = ( uv - vec2( ${R[0].toFixed(6)}, ${R[1].toFixed(6)} ) ) / vec2( ${(R[2] - R[0]).toFixed(6)}, ${(R[3] - R[1]).toFixed(6)} ), d = min( q, 1.0 - q ); float k = smoothstep( 0.005, 0.09, min( d.x, d.y ) );
  if ( k > 0.0 ) { vec3 f = vec3( 0.0 ); for ( int i = 0; i < ${z}; i ++ ) if ( exprW[i] > 0.0 ) { vec2 c = ${y0("q")}; f += exprW[i] * ${F("texture2D( exprLip, vec2( c.x, 1.0 - c.y ) ).rgb")}; } e = mix( e, f, k ); }`
      : ""
  }
  return unshade( e * ${t.expr.scale.toFixed(3)} );
}`,
        )
      );
    },
    U = e.inner && L ? t.expr.inner.n : 0,
    I = (j) => (
      (j.uniforms.innerMap = { value: e.inner }),
      `
uniform sampler2D innerMap; varying vec2 vInner;
vec3 innerAt( vec2 q ) { vec3 e = vec3( 0.0 ); float y = clamp( q.y, 0.016, 0.984 ); for ( int i = 0; i < ${z}; i ++ ) if ( exprW[i] > 0.0 ) e += exprW[i] * ${F("texture2D( innerMap, vec2( q.x, 1.0 - ( float( i ) + y ) / " + U + ".0 ) ).rgb")}; return unshade( e * ${t.expr.scale.toFixed(3)} ) * smoothstep( 1.0, 0.7, q.y ); }`
    ),
    V = (j) => {
      let R = 4 / Math.max(j, 0.001);
      return Math.sqrt(1 + R * R) - R;
    },
    B = {
      lip: { value: [] },
      bite: { value: [] },
      area: 0,
      bounce: { value: 0 },
      Ie: { value: 1 },
      Pe: { value: 1 },
      $e: { value: 1 },
      hue: { value: new r.Vector3(1, 1, 1) },
    },
    W = (t.cave?.tint ?? [1, 1, 1]).map((j) => j.toFixed(3));
  for (let j of ["lip", "bite"])
    B[j].value = (t.mouth?.[j] ?? []).map(() => new r.Vector3());
  let H = ["vec3( 0.75, 0.87, 0.87 )", "0.6"],
    t0 = `
{ float x = vSeal.x, c = exp( - vSeal.z / 0.9 ); sealF = ( x > 0.0 ? 1.0 - x / sqrt( x * x + vSeal.z * vSeal.z + 1e-6 ) : 1.0 ) * ( 1.0 - vSeal.w ); seamF = ( 1.0 - 0.95 * c * exp( - abs( x ) / 1.2 ) ) * ( 1.0 - 0.9 * c * vSeal.y ); crev = ( 1.0 - ${H[0]} * c * exp( - abs( x ) / ${H[1]} ) ) * ( 1.0 - vec3( 0.50, 0.58, 0.58 ) * c * vSeal.y ); }`,
    e0 = ["0.110", "0.90", "0.45"],
    o0 = [..."ABCD"].slice(
      0,
      Math.max(Math.ceil(Object.keys(t.cave?.r ?? {}).length / 4), 1),
    ),
    X = { value: o0.map((j, R) => new r.Vector4(R ? 0 : 1, 0, 0, 0)) },
    Y = (
      j,
      R,
      y0 = "",
      I0 = {
        caveA: { value: new r.Matrix4() },
        caveM: { value: new r.Matrix4() },
      },
      s0 = !1,
    ) => {
      j.userData.place = I0;
      let L0 = B.lip.value.length;
      if (!L0) return;
      let U0 = /teeth|gums/.test(R),
        Y0 = (A0) =>
          `v = vec3( 0.0 ); a = normalize( ${A0}[${L0 - 1}] - vCaveP ); for ( int i = 0; i < ${L0}; i ++ ) { b = normalize( ${A0}[i] - vCaveP ); v += caveEdge( a, b ); a = b; } e = v.z < -0.02 ? 1.0 : max( dot( v, m ), 0.0 ) / 6.2831853; ${A0 == "caveLip" ? "caveF = min( e, 1.0 ); caveD = v;" : "{ float p = caveF * caveF, q = e * e; p *= p; q *= q; caveD = ( caveD * q + v * p ) / ( p + q + 1e-12 ); caveF = pow( p * q / ( p + q + 1e-12 ), 0.25 ); }"}`;
      if (
        ((j.onBeforeCompile = (A0) => {
          (R == "mouth" &&
            t.rimUV &&
            L &&
            (A0.fragmentShader = D(A0).replace(
              `
vec3 exprAt(`,
              () =>
                (U ? I(A0) : "") +
                `
vec3 exprAt(`,
            )),
            (A0.uniforms.caveLip = B.lip),
            (A0.uniforms.caveBite = B.bite),
            (A0.uniforms.caveBounce = B.bounce),
            (A0.uniforms.caveSlit = /Up$/.test(y0)
              ? B.Pe
              : /Low$/.test(y0)
                ? B.$e
                : B.Ie),
            (A0.uniforms.forward = x),
            (A0.uniforms.reachW = X),
            (A0.uniforms.caveHue = B.hue),
            Object.assign(A0.uniforms, I0),
            (A0.vertexShader = A0.vertexShader
              .replace(
                "#include <common>",
                `#include <common>
varying vec3 vCaveP; varying vec3 vCaveN; varying vec4 vRim; ${R == "mouth" && t.occ ? "attribute float occ; varying float vOcc;" : ""} uniform mat4 caveA; ${s0 ? o0.map((M0) => `attribute vec4 reach${M0}; attribute vec4 bounce${M0};`).join(" ") + ` uniform vec4 reachW[${o0.length}]; ` : "attribute vec2 reach;"} varying vec2 vReach; ${R == "mouth" ? "attribute vec4 rim; attribute vec4 seal; varying vec4 vSeal;" + (U ? "attribute vec2 inner; varying vec2 vInner;" : "") : "const vec4 rim = vec4( 1.0 );"}`,
              )
              .replace(
                "#include <begin_vertex>",
                `#include <begin_vertex>
vCaveP = ( caveA * vec4( position, 1.0 ) ).xyz; vCaveN = mat3( caveA ) * normal; vRim = rim; vReach = ` +
                  (s0
                    ? `vec2( ${o0.map((M0, Q0) => `dot( reach${M0} * reach${M0}, reachW[${Q0}] )`).join(" + ")}, ${o0.map((M0, Q0) => `dot( bounce${M0} * bounce${M0}, reachW[${Q0}] )`).join(" + ")} );`
                    : "reach;") +
                  (R == "mouth"
                    ? " vSeal = seal;" +
                      (U ? " vInner = inner * vec2( 1.0, 2.0 );" : "") +
                      (t.occ ? " vOcc = occ * 1.2;" : "")
                    : ""),
              )),
            (A0.fragmentShader = A0.fragmentShader
              .replace(
                "#include <common>",
                `#include <common>
varying vec3 vCaveP; varying vec3 vCaveN; varying vec4 vRim; varying vec2 vReach; ${R == "mouth" ? "varying vec4 vSeal; float sealF = 1.0, seamF = 1.0, gOver = 1.0; vec3 crev = vec3( 1.0 );" + (t.occ ? "varying float vOcc;" : "") : ""} uniform vec3 caveLip[${L0}]; uniform vec3 caveBite[${L0}]; uniform float caveBounce; uniform float caveSlit; uniform vec3 forward; uniform mat4 caveM; uniform vec3 caveHue;
float caveF = 1.0; vec3 caveD = vec3( 0.0, 0.0, 1.0 ), caveB = vec3( 0.0 );
vec3 caveEdge( vec3 a, vec3 b ) { vec3 c = cross( a, b ); float s = length( c ); return s > 1e-5 ? c * atan( s, dot( a, b ) ) / s : vec3( 0.0 ); }`,
              )
              .replace(
                "#include <map_fragment>",
                R == "mouth" && t.rimUV ? "" : "#include <map_fragment>",
              )
              .replace(
                "#include <color_fragment>",
                `#include <color_fragment>${R == "mouth" ? t0 : ""}
float caveK = smoothstep( 0.0, 1.0, vRim.w ), caveW = smoothstep( 0.0, 0.35, ${R == "mouth" && t.rimUV ? "vRim.x" : "vRim.w"} )${R == "mouth" && t.De ? " * smoothstep( -1.2, 0.3, vSeal.x )" : ""}; ${R == "mouth" && U ? "vec3 innerE = innerAt( vInner ); diffuseColor.rgb *= exp( innerE );" : ""} vec3 rimC = ${R == "mouth" && t.rimUV ? "texture2D( map, vMapUv ).rgb" + (L ? " * exp( " + (U ? "mix( exprAt( vMapUv ), innerE, smoothstep( 0.0, 0.12, vInner.y ) )" : "exprAt( vMapUv )") + " )" : "") : "vRim.rgb"}; diffuseColor.rgb = mix( rimC, diffuseColor.rgb, caveK );`,
              )
              .replace(
                "#include <lights_physical_fragment>",
                "#include <lights_physical_fragment>" +
                  (R == "mouth" && i?.gloss.lip
                    ? `
{ material.roughness = mix( ${(i.gloss.lipRough ?? i.roughness).toFixed(3)}, material.roughness, caveK ); float gk = mix( ${i.gloss.lip.toFixed(3)}, 0.667, caveK ); gOver = max( gk, 1.0 ); gk /= gOver; material.specularColor *= gk; material.specularColorBlended *= gk; material.specularF90 *= gk; }`
                    : ""),
              )
              .replace(
                "#include <lights_fragment_maps>",
                `{ vec3 v, a, b, m = normalize( ${U0 ? "normalize( vCaveN ) + 0.5 * forward" : "vCaveN"} ); float e; ${Y0("caveLip")} ${R == "tongue" && t.cave?.bite !== 0 ? Y0("caveBite") : ""} caveF = clamp( caveF * vReach.x * caveSlit * ${(t.cave?.max ?? 1).toFixed(3)}, 0.0, 1.0 ); float g = max( vReach.y * caveBounce, 1e-5 ); caveB = vec3( ${W[0]} * pow( g, ${W[1]} ), g, ${W[2]} * g )${R == "mouth" ? " + vec3( 0.16, 0.055, 0.045 ) * smoothstep( 0.05, 0.5, caveK )" : U0 ? " + vec3( 0.045, 0.032, 0.026 )" : ""}; }
#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
{
  vec3 far = iblIrradiance; float q = clamp( length( caveD ) / 3.14159, 0.0, 1.0 );
  vec3 open = PI * textureLod( envMap, envMapRotation * normalize( mat3( caveM ) * caveD ), roughnessToMip( mix( 0.45, 1.0, sqrt( q ) ) ) ).rgb * envMapIntensity, front = PI * textureLod( envMap, envMapRotation * normalize( mat3( caveM ) * forward ), ENVMAP_MAX_LOD ).rgb * envMapIntensity;
  iblIrradiance = mix( far, mix( open, far, caveF * caveF * caveF ) * caveF + front * caveB, caveW );
}
#endif`,
              )
              .replace(
                "#include <aomap_fragment>",
                `#include <aomap_fragment>
{ float f = mix( 1.0, caveF, caveW ); ${R == "mouth" ? "reflectedLight.indirectDiffuse *= sealF * crev; f *= sealF * crev.g;" : ""} ${/mouth|tongue/.test(R) ? "vec3 hue = mix( vec3( 1.0 ), caveHue, caveK ); reflectedLight.directDiffuse *= hue; reflectedLight.indirectDiffuse *= hue;" : ""}
  reflectedLight.directDiffuse *= mix( vec3( 1.0 ), caveF + caveB, caveW )${R == "mouth" ? " * sealF * crev" : ""}; float so = f * mix( 1.0, min( vReach.x * ${(t.cave?.max ?? 1).toFixed(3)}, 1.0 ), caveW ), hz = smoothstep( -0.2, 0.5, dot( reflect( - normalize( vViewPosition ), normal ), normalize( mat3( viewMatrix ) * mat3( caveM ) * forward ) ) ); so *= ${R == "mouth" ? "gOver * seamF * mix( hz, 1.0, smoothstep( 3.0, 7.0, - vSeal.x ) )" : "hz"}; reflectedLight.directSpecular *= so; reflectedLight.indirectSpecular *= so;
  ${R == "mouth" && t.occ ? "vec3 g = mix( skinOpen( vOcc, 1.0 ), vec3( 1.0 ), caveK ); reflectedLight.directDiffuse *= g; reflectedLight.indirectDiffuse *= g; float g2 = mix( vOcc, 1.0, caveK ); reflectedLight.directSpecular *= g2; reflectedLight.indirectSpecular *= g2;" : ""} }`,
              )));
        }),
        R == "tongue")
      ) {
        let A0 = j.onBeforeCompile;
        j.onBeforeCompile = (M0) => {
          (A0(M0),
            (M0.vertexShader = M0.vertexShader
              .replace(
                "#include <common>",
                `#include <common>
attribute vec3 rest; varying vec3 vRest;`,
              )
              .replace(
                "#include <begin_vertex>",
                `#include <begin_vertex>
vRest = rest;`,
              )),
            (M0.fragmentShader = M0.fragmentShader
              .replace(
                "#include <common>",
                `#include <common>
varying vec3 vRest;
float tongHash( vec3 p ) { p = fract( p * 0.1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
float tongNoise( vec3 p ) { vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); vec2 o = vec2( 0.0, 1.0 );
  return mix( mix( mix( tongHash( i ), tongHash( i + o.yxx ), f.x ), mix( tongHash( i + o.xyx ), tongHash( i + o.yyx ), f.x ), f.y ), mix( mix( tongHash( i + o.xxy ), tongHash( i + o.yxy ), f.x ), mix( tongHash( i + o.xyy ), tongHash( i + o.yyy ), f.x ), f.y ), f.z ); }
float tongH( vec3 p ) { return ${e0[0]} * ( 0.6 * tongNoise( p / ${e0[1]} ) + 0.4 * tongNoise( p / ${e0[2]} + 17.0 ) ); }`,
              )
              .replace(
                "#include <normal_fragment_maps>",
                `#include <normal_fragment_maps>
{ vec3 sx = dFdx( - vViewPosition ), sy = dFdy( - vViewPosition ), r1 = cross( sy, normal ), r2 = cross( normal, sx ); vec3 px = dFdx( vRest ), py = dFdy( vRest ); float h0 = tongH( vRest ), hx = tongH( vRest + px ) - h0, hy = tongH( vRest + py ) - h0, det = dot( sx, r1 ) * faceDirection, k = length( sx ) / max( length( px ), 1e-5 );
  normal = normalize( abs( det ) * normal - sign( det ) * k * ( hx * r1 + hy * r2 ) ); }`,
              )));
        };
      }
      j.customProgramCacheKey = () => "cave" + L0 + R + y0 + (s0 ? "f" : "");
    };
  for (let j of ["mouth", "teeth", "gums", "tongue"]) Y(b[j], j);
  let n0 = e.lipline && t.lips && t.lipline,
    G = t.lids,
    J = e.eyeball && t.eyeball && t.cornea,
    a0 = { value: [new r.Vector3(), new r.Vector3()] },
    c0 = { value: 1 },
    [m0, d0, tt, X0, ...i0] = t.eyeball?.shade ?? [0.8, 1.5, 0.3, 1.5],
    K0 = [{ value: 1 }, { value: 1 }],
    g0 = t.eyeball?.iris,
    D0 = J && {
      key: { value: new r.Vector3(0, 1, 0) },
      deep: { value: 1 },
      eyeL: {
        C: { value: new r.Vector3() },
        at: { value: new r.Vector3() },
        u: { value: new r.Vector3(1, 0, 0) },
        v: { value: new r.Vector3(0, 1, 0) },
        map: { value: new Array(13).fill(0) },
        M0: { value: new r.Vector2() },
        lid: { value: Array.from({ length: 6 }, () => new r.Vector2()) },
      },
      eyeR: {
        C: { value: new r.Vector3() },
        at: { value: new r.Vector3() },
        u: { value: new r.Vector3(1, 0, 0) },
        v: { value: new r.Vector3(0, 1, 0) },
        map: { value: new Array(13).fill(0) },
        M0: { value: new r.Vector2() },
        lid: { value: Array.from({ length: 6 }, () => new r.Vector2()) },
      },
    },
    T0 = ["0.74", "0.61"],
    T =
      D0 &&
      `uniform vec2 irDome; const vec3 RIM = vec3( 0.25, 0.22, 0.20 );
vec3 irisHit( vec3 a, vec3 d, vec3 ax, out float cs, out float re ) { float b = dot( d, a ), D = irDome.y * irDome.y - dot( a, a ) + b * b; vec3 e = a - d * ( b + sqrt( max( D, 0.0 ) ) ), n = normalize( e ), r = refract( d, n, 1.0 / 1.336 ); cs = clamp( - dot( d, n ), 0.0, 1.0 ); b = dot( e, ax ); re = D < 0.0 || b < 0.0 ? 1.0 : length( e - ax * b ); e -= ax * irDome.x; return e - r * ( dot( e, ax ) / min( dot( r, ax ), - 0.02 ) ); }

vec2 irisUv( inout vec3 x ) { float h = min( length( x ), ${(5.75 / t.mm).toFixed(7)} ), sag = ${(t.cornea[0].r / t.mm).toFixed(7)} - sqrt( ${((t.cornea[0].r / t.mm) ** 2).toExponential(6)} - h * h ); x *= h / max( length( x ), 1e-7 ) / ( 1.0 - max( ${(3.1 / t.mm).toFixed(7)} - sag, 0.0 ) / ${(31 / t.mm).toFixed(7)} );
  float c = clamp( length( x ) * ${(2 * t.mm).toFixed(1)}, 0.0, 11.99 ); int i = int( c ); return vec2( 0.5 ) + normalize( vec2( dot( x, vIrU ), dot( x, vIrV ) ) + 1e-12 ) * mix( irMap[i], irMap[i + 1], c - float( i ) ); }`,
    r0 = (j, R) => {
      let y0 = D0[R],
        I0 = 1 / t.mm,
        s0 = (U0) => (U0 * I0).toFixed(7),
        L0 = t.cornea[0].r;
      (Object.assign(j.uniforms, {
        irC: y0.C,
        irAt: y0.at,
        irU: y0.u,
        irV: y0.v,
        irMap: y0.map,
        irKey: D0.key,
        irDeep: D0.deep,
        irDome: y0.M0,
      }),
        (j.vertexShader = j.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
uniform vec3 irC, irAt, irU, irV; varying vec3 vIrC, vIrAt, vIrU, vIrV;`,
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
vIrC = ( modelViewMatrix * vec4( irC, 1.0 ) ).xyz; vIrAt = ( modelViewMatrix * vec4( irAt, 1.0 ) ).xyz; vIrU = mat3( modelViewMatrix ) * irU; vIrV = mat3( modelViewMatrix ) * irV;`,
          )),
        (j.fragmentShader = j.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vIrC, vIrAt, vIrU, vIrV; uniform vec3 irKey; uniform float irDeep, irMap[13]; float irW = 0.0; vec3 irN = vec3( 0.0 );
` + T,
          )
          .replace(
            "#include <normal_fragment_maps>",
            `#include <normal_fragment_maps>
if ( irW > 0.0 ) normal = normalize( mix( normal, irN, irW ) );`,
          )
          .replace(
            "#include <map_fragment>",
            `
{ vec2 uv = vMapUv; float glow = 1.0; vec3 d = - normalize( vViewPosition ), ax = normalize( cross( vIrU, vIrV ) ); ax *= sign( dot( ax, vIrAt - vIrC ) ); float b = dot( d, vIrC ), D = ${s0(L0)} * ${s0(L0)} - dot( vIrC, vIrC ) + b * b;
  if ( D > 0.0 && irDeep > 0.0 ) {
    vec3 e = d * ( b - sqrt( D ) ), n = ( e - vIrC ) / ${s0(L0)}, r = refract( d, n, 1.0 / 1.336 ), q = e - vIrC; q -= ax * dot( q, ax ); float w = irDeep * ( 1.0 - smoothstep( ${s0(5.1)}, ${s0(5.8)}, length( q ) ) ) * step( 0.0, dot( n, ax ) ), dn = dot( r, ax );
    if ( w > 0.0 && dn < - 0.05 ) {
      vec3 x = e + r * ( dot( vIrAt - e, ax ) / dn ) - vIrAt; float h = min( length( x ), ${s0(5.75)} ), sag = ${s0(L0)} - sqrt( ${s0((L0 * L0) / t.mm)} - h * h ); x *= h / max( length( x ), 1e-7 ) / ( 1.0 - max( ${s0(3.1)} - sag, 0.0 ) / ${s0(31)} );
      h = length( x ); float c = clamp( h * ${(2 * t.mm).toFixed(1)}, 0.0, 11.99 ); int i = int( c ); uv = mix( uv, vec2( 0.5 ) + normalize( vec2( dot( x, vIrU ), dot( x, vIrV ) ) + 1e-12 ) * mix( irMap[i], irMap[i + 1], c - float( i ) ), w ); vec3 l = normalize( ( viewMatrix * vec4( irKey, 0.0 ) ).xyz ); glow = 1.0 - 0.35 * w * dot( x, l ) / ${s0(5.8)};
    }
  }

  float side = irDeep * ( 1.0 - smoothstep( ${T0[1]}, ${T0[0]}, - dot( d, ax ) ) ), edge = 0.0, glowS = glow, rim = 0.0; vec2 uvS = uv; if ( side > 0.0 ) { float cs, re; vec3 x = irisHit( - vViewPosition - vIrAt + ax * irDome.x, d, ax, cs, re ); edge = 1.0 - smoothstep( ${s0(5.6)}, ${s0(6.2)}, re );
    if ( edge > 0.0 ) { irN = ax; irW = side * edge; uvS = mix( uv, irisUv( x ), side ); glowS = mix( glow, 1.0 - 0.35 * dot( x, normalize( ( viewMatrix * vec4( irKey, 0.0 ) ).xyz ) ) / ${s0(5.8)}, side ); } uv = mix( uv, vMapUv, side ); glow = mix( glow, 1.0, side ); rim = irW * pow( 1.0 - cs, 5.0 ); }
  diffuseColor *= mix( texture2D( map, uv ) * vec4( vec3( glow ), 1.0 ), vec4( mix( texture2D( map, uvS ).rgb * glowS, RIM, rim ), 1.0 ), edge ); }`,
          )));
    },
    f0 = (j, R) => {
      let y0 = D0[R],
        I0 = 1 / t.mm,
        s0 = (L0) => (L0 * I0).toFixed(7);
      (Object.assign(j.uniforms, {
        irC: y0.C,
        irAt: y0.at,
        irU: y0.u,
        irV: y0.v,
        irMap: y0.map,
        irKey: D0.key,
        irDeep: D0.deep,
        irDome: y0.M0,
        irLid: y0.lid,
      }),
        (j.vertexShader = j.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
uniform vec3 irC, irAt, irU, irV; uniform vec2 irDome; varying vec3 vIrC, vIrAt, vIrU, vIrV; varying vec2 vPz;`,
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
{ vec3 n = normalize( cross( irU, irV ) ); n *= sign( dot( n, irAt - irC ) ); vec2 q = position.xy * ${s0(6.3)}; transformed = irAt + normalize( irU ) * q.x + normalize( irV ) * q.y + n * ( sqrt( irDome.y * irDome.y - dot( q, q ) ) - irDome.x ); }
vIrC = ( modelViewMatrix * vec4( irC, 1.0 ) ).xyz; vIrAt = ( modelViewMatrix * vec4( irAt, 1.0 ) ).xyz; vIrU = mat3( modelViewMatrix ) * irU; vIrV = mat3( modelViewMatrix ) * irV; vPz = vec2( projectionMatrix[2][2], projectionMatrix[3][2] );`,
          )),
        (j.fragmentShader = j.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vIrC, vIrAt, vIrU, vIrV; varying vec2 vPz; uniform vec3 irKey; uniform float irDeep, irMap[13]; uniform vec2 irLid[6]; vec2 tLid, tUv; vec3 tN;
${T}`,
          )
          .replace(
            "#include <map_fragment>",
            `
{ vec3 p = - vViewPosition, d = normalize( p ), ax = normalize( cross( vIrU, vIrV ) ), o = p - vIrAt; ax *= sign( dot( ax, vIrAt - vIrC ) ); float c = - dot( d, ax ), lidE = min( vLid.x, vLid.y ); if ( irDeep <= 0.0 || c > ${T0[1]} || min( lidE, vLid.z ) < 0.0 ) discard;

  float cs, re; vec3 a = o + ax * irDome.x, x = irisHit( a, d, ax, cs, re ), oh = o - ax * dot( o, ax ), dh = d - ax * dot( d, ax ); float A = max( dot( dh, dh ), 1e-6 ), B = dot( oh, dh ), f = ( sqrt( max( B * B - A * ( dot( oh, oh ) - ${s0(6.2)} * ${s0(6.2)} ), 0.0 ) ) - B ) / A, up = dot( o + d * f, ax ), t = smoothstep( ${s0(0.24)}, ${s0(1.44)}, up );
  x *= min( 1.0, mix( ${s0(5.2)}, ${s0(9)}, smoothstep( 0.0, 0.2, c ) ) / length( x ) );

  if ( up < mix( - ${s0(10)}, ${s0(0.5)}, smoothstep( 0.5, 0.61, c ) ) || up < ${s0(0.1)} && re > ${s0(5.6)} ) discard;
  vec3 q = oh + dh * ( up < ${s0(0.24)} && c > 0.0 ? ( dot( o, ax ) - ${s0(0.24)} ) / c : f );

  float z = p.z + d.z * ${s0(0.4)}; gl_FragDepth = 0.5 - 0.5 * ( vPz.x * z + vPz.y ) / z; tUv = irisUv( x ); tN = ax;

  q = mix( q, x, t ) * ${t.mm.toFixed(1)}; vec2 g = vec2( dot( q, normalize( vIrU ) ), dot( q, normalize( vIrV ) ) ); tLid = irLid[0] + irLid[1] * g.x + irLid[2] * g.y + irLid[3] * g.x * g.x + irLid[4] * g.x * g.y + irLid[5] * g.y * g.y;
  vec3 k = texture2D( map, tUv ).rgb * ( 1.0 - 0.35 * dot( x, normalize( ( viewMatrix * vec4( irKey, 0.0 ) ).xyz ) ) / ${s0(5.8)} ); diffuseColor.rgb *= mix( k, RIM, pow( 1.0 - cs, 5.0 ) ); }`,
          )
          .replace(
            "#include <normal_fragment_maps>",
            `#include <normal_fragment_maps>
normal = tN;`,
          )));
    },
    Z0 = {};
  if (t.occ)
    for (let j of ["skin", "eyeL", "eyeR", "cornea"])
      ((b[j].onBeforeCompile = Z0[j] =
        (R, y0, I0) => {
          if (
            (D0?.[j] && /^eye/.test(j) && (I0 === !0 ? f0 : r0)(R, j),
            (R.vertexShader = R.vertexShader
              .replace(
                "#include <common>",
                `#include <common>
attribute float occ; varying float vOcc;`,
              )
              .replace(
                "#include <begin_vertex>",
                `#include <begin_vertex>
vOcc = occ * 1.2;`,
              )),
            G &&
              j != "skin" &&
              ((R.vertexShader = R.vertexShader
                .replace(
                  "#include <common>",
                  `#include <common>
attribute vec3 lid; varying vec3 vLid;` +
                    (J && j == "cornea"
                      ? `
uniform vec3 eyeC[2]; varying vec3 vEyeC; varying float vEyeQ;`
                      : ""),
                )
                .replace(
                  "#include <begin_vertex>",
                  `#include <begin_vertex>
vLid = lid;` +
                    (J && j == "cornea"
                      ? `
vEyeQ = distance( position, eyeC[0] ) < distance( position, eyeC[1] ) ? 0.0 : 1.0; vEyeC = ( modelViewMatrix * vec4( vEyeQ < 0.5 ? eyeC[0] : eyeC[1], 1.0 ) ).xyz;`
                      : ""),
                )),
              (R.fragmentShader = R.fragmentShader.replace(
                "#include <common>",
                `#include <common>
varying vec3 vLid;`,
              ))),
            j == "skin" &&
              L &&
              (R.fragmentShader = D(R).replace(
                "#include <map_fragment>",
                `#include <map_fragment>
diffuseColor.rgb *= exp( exprAt( vMapUv ) );`,
              )),
            j == "skin" && n0)
          ) {
            let s0 = n0.rect.map((L0) => L0.toFixed(6));
            ((R.uniforms.lipMap = { value: e.lipline }),
              (R.vertexShader = R.vertexShader
                .replace(
                  "#include <common>",
                  `#include <common>
attribute vec3 seal; varying vec3 vSeal;`,
                )
                .replace(
                  "#include <begin_vertex>",
                  `#include <begin_vertex>
vSeal = seal; vFwd = normalize( normalMatrix * forward );`,
                )
                .replace(
                  "#include <common>",
                  `#include <common>
uniform vec3 forward; varying vec3 vFwd;`,
                )),
              (R.uniforms.forward = x),
              (R.fragmentShader = R.fragmentShader
                .replace(
                  "#include <common>",
                  `#include <common>
uniform sampler2D lipMap; varying vec3 vSeal; varying vec3 vFwd; vec3 crev = vec3( 1.0 ); float seamS = 1.0;`,
                )
                .replace(
                  "#include <color_fragment>",
                  `{ vec2 q = ( vMapUv - vec2( ${s0[0]}, ${s0[1]} ) ) / vec2( ${(n0.rect[2] - n0.rect[0]).toFixed(6)}, ${(n0.rect[3] - n0.rect[1]).toFixed(6)} );
  if ( q.x > 0.0 && q.y > 0.0 && q.x < 1.0 && q.y < 1.0 ) { vec3 t = ( texture2D( lipMap, q ).rgb * 255.0 - 128.0 ) / 127.0 * ${n0.scale.toFixed(3)} * vSeal.x; diffuseColor.rgb *= exp( ${L ? "mix( min( t, 0.0 ), t, baked )" : "t"} ); seamS = exp( min( t.g, 0.0 ) ); } }
  crev = 1.0 - ${H[0]} * vSeal.z * exp( - abs( vSeal.y ) / ${H[1]} ); diffuseColor.rgb *= crev;
#include <color_fragment>`,
                )));
          }
          if (j == "skin" && o) {
            let s0 = t.fold,
              L0 = t.pore;
            (L0 &&
              ((R.uniforms.poreMap = { value: (vh ??= xh(r)) }),
              (R.uniforms.poreK = d),
              (R.vertexShader = R.vertexShader
                .replace(
                  "#include <common>",
                  `#include <common>
attribute float pore; varying float vPore;`,
                )
                .replace(
                  "#include <begin_vertex>",
                  `#include <begin_vertex>
vPore = pore;`,
                ))),
              (R.uniforms.foldW = M),
              (R.uniforms.foldS = k),
              g &&
                ((R.uniforms.wrMap = { value: e.wrinkle }),
                (R.uniforms.wrW = A)),
              u && (R.uniforms.lipRelMap = { value: e.lipRelief }),
              (R.uniforms.reliefMap = { value: e.relief }),
              (R.uniforms.reliefK = w),
              (R.uniforms.lipK = m),
              (R.uniforms.lipS = v),
              (R.uniforms.cavityK = p),
              (R.uniforms.baked ??= a),
              (R.fragmentShader = R.fragmentShader
                .replace(
                  "#include <common>",
                  `#include <common>
${L0 ? "uniform sampler2D poreMap; uniform float poreK; varying float vPore; " : ""}uniform sampler2D reliefMap; uniform float reliefK, lipK, lipS; uniform float cavityK; float cavity = 1.0, wrC = 1.0, lipC = 1.0; vec2 wrS = vec2( 0.0 );${g ? ` uniform sampler2D wrMap; uniform float wrW[${g.names.length}];` : ""}${u ? " uniform sampler2D lipRelMap;" : ""} uniform vec2 foldW, foldS; vec3 foldC = vec3( 1.0 );${L ? "" : " uniform float baked;"}`,
                )
                .replace(
                  "#include <normal_fragment_maps>",
                  `#include <normal_fragment_maps>
{ vec3 t = texture2D( reliefMap, vMapUv ).xyz, p0 = dFdx( - vViewPosition ), p1 = dFdy( - vViewPosition );${s0 ? ` if ( vMapUv.y > ${s0.v.toFixed(4)} ) { float fo = ${s0.scale.toFixed(3)} * max( t.z - 0.12, 0.0 ) * 1.1364; ${s0.lo ? `if ( vMapUv.y < ${s0.lo.v.toFixed(4)} + ${s0.lo.k.toFixed(4)} * abs( vMapUv.x - ${s0.u.toFixed(4)} ) ) foldC = exp( - fo * foldS.y * vec3( ${s0.lo.tint.map((U0) => U0.toFixed(3)).join(", ")} ) ); else ` : ""}{ fo *= foldS.x * ( vMapUv.x > ${s0.u.toFixed(4)} ? foldW.${s0.hi ? "y" : "x"} : foldW.${s0.hi ? "x" : "y"} ); vec3 ft = vec3( ${(s0.tint ?? [0.85, 1.05, 1.15]).map((U0) => U0.toFixed(3)).join(", ")} );${s0.deep ? ` ft = mix( ft, vec3( ${s0.deep.map((U0) => U0.toFixed(3)).join(", ")} ), smoothstep( 0.8, 1.7, fo ) );` : ""} foldC = exp( - fo * ft ); } t.z = 0.0; }` : ""} vec2 q = ( t.xy * 255.0 - 127.5 ) / 127.0, w = q * abs( q ) * ( ${h} * reliefK * ( 1.0 - baked ) * mix( 1.0, lipK * lipS, t.z ) ), s0 = dFdx( vMapUv ), s1 = dFdy( vMapUv );${
                    u
                      ? `
  { vec2 c = ( vMapUv - vec2( ${u.rect[0].toFixed(6)}, ${u.rect[1].toFixed(6)} ) ) / vec2( ${(u.rect[2] - u.rect[0]).toFixed(6)}, ${(u.rect[3] - u.rect[1]).toFixed(6)} ); if ( t.z > 0.0 && c.x > 0.004 && c.y > 0.004 && c.x < 0.996 && c.y < 0.996 ) { vec3 r = ( texture2D( lipRelMap, c ).rgb * 255.0 - 128.0 ) / 127.0; r *= abs( r ) * ( lipK * lipS * ( 1.0 - baked ) ); w = mix( q * abs( q ) * ( ${h} * reliefK * ( 1.0 - baked ) ), r.xy * ${u.slope.toFixed(3)}, t.z ); lipC = exp( r.z * ${u.cavity.toFixed(3)} * t.z ); } }`
                      : ""
                  }${
                    g
                      ? `
  { vec2 c = ( vMapUv - vec2( ${g.rect[0].toFixed(6)}, ${g.rect[1].toFixed(6)} ) ) / vec2( ${(g.rect[2] - g.rect[0]).toFixed(6)}, ${(g.rect[3] - g.rect[1]).toFixed(6)} ); if ( c.x > 0.004 && c.y > 0.004 && c.x < 0.996 && c.y < 0.996 ) { vec3 e = vec3( 0.0 ); for ( int i = 0; i < ${g.names.length}; i ++ ) if ( wrW[i] > 0.0 ) { vec3 r = ( texture2D( wrMap, vec2( c.x + float( i % ${g.grid[0]} ), float( ${g.grid[1] - 1} - i / ${g.grid[0]} ) + c.y ) / vec2( ${g.grid[0]}.0, ${g.grid[1]}.0 ) ).rgb * 255.0 - 128.0 ) / 127.0; e += wrW[i] * r * abs( r ); } wrS = e.xy * ( ${g.slope.toFixed(3)} * ( 1.0 - baked ) ); w += wrS; wrC = exp( e.z * ${g.cavity.toFixed(3)} * ( 1.0 - baked ) ); } }`
                      : ""
                  } wrC *= lipC;${L0 ? ` w += ( texture2D( poreMap, vMapUv * ${L0.n.toFixed(1)} ).xy - 0.5 ) * ( 8.0 * ${L0.k.toFixed(3)} * vPore * poreK * reliefK * ( 1.0 - baked ) );` : ""}
  vec3 a = cross( p1, normal ), b = cross( normal, p0 ), T = a * s0.x + b * s1.x, B = a * s0.y + b * s1.y; float m = max( dot( T, T ), dot( B, B ) ); if ( m > 0.0 ) { ${g ? "skinNs = normalize( skinNs + ( T * wrS.x + B * wrS.y ) * ( 0.36 * inversesqrt( m ) * faceDirection ) ); " : ""}normal = normalize( normal + ( T * w.x + B * w.y ) * inversesqrt( m ) * faceDirection ); } }`,
                )));
          }
          if (
            (j == "skin" &&
              c &&
              ((R.uniforms.glossMap = c),
              (R.fragmentShader = R.fragmentShader
                .replace(
                  "#include <common>",
                  `#include <common>
uniform sampler2D glossMap; float gOver = 1.0;`,
                )
                .replace(
                  "#include <lights_physical_fragment>",
                  `#include <lights_physical_fragment>
{ vec3 t = texture2D( glossMap, vMapUv ).rgb; float g = t.r * ${i.gloss.scale.toFixed(3)}; ${o ? "cavity = mix( 1.0, t.g, cavityK * ( 1.0 - baked ) ); material.roughness = mix( t.b, material.roughness, baked ); " : ""}material.specularColor *= g; material.specularColorBlended *= g; material.specularF90 *= g; gOver = max( g, 1.0 ); material.specularColor /= gOver; material.specularColorBlended /= gOver; material.specularF90 /= gOver; }`,
                ))),
            j == "cornea" && G && J)
          ) {
            let s0 = t.eyeball,
              L0 = (t.cornea[0].r / t.mm).toFixed(7);
            ((R.uniforms.eyeMap = { value: e.eyeball }),
              (R.uniforms.eyeC = a0),
              (R.uniforms.eyeLight = c0),
              (R.uniforms.forward = x),
              (R.vertexShader = R.vertexShader
                .replace(
                  "#include <common>",
                  `#include <common>
uniform vec3 forward; varying vec3 vFwd;`,
                )
                .replace(
                  "#include <begin_vertex>",
                  `#include <begin_vertex>
vFwd = normalize( normalMatrix * forward );`,
                )),
              (R.fragmentShader = R.fragmentShader
                .replace(
                  "#include <common>",
                  `#include <common>
varying vec3 vFwd; varying vec3 vEyeC; varying float vEyeQ; uniform sampler2D eyeMap; uniform float eyeLight;`,
                )
                .replace(
                  "#include <aomap_fragment>",
                  `#include <aomap_fragment>
{ vec3 d = - normalize( vViewPosition ); float b = dot( d, vEyeC ), h2 = dot( vEyeC, vEyeC ) - b * b, D = ${L0} * ${L0} - h2; vec3 n = normal; if ( D > 0.0 ) n = normalize( mix( normalize( d * ( b - sqrt( D ) ) - vEyeC ), normal, smoothstep( 0.76, 0.9, sqrt( h2 ) / ${L0} ) ) );
  vec3 r0 = reflect( d, n ), h = normalize( inverseTransformDirection( r0, viewMatrix ) + vec3( 0.0, 0.0, 1.0 ) ); float f = 0.025 + 0.975 * pow( clamp( 1.0 + dot( d, n ), 0.0, 1.0 ), 5.0 );
  reflectedLight.directSpecular = vec3( 0.0 ); reflectedLight.indirectSpecular = texture2D( eyeMap, vec2( ( clamp( h.x * ${(0.5 / s0.size).toFixed(5)} + 0.5, 0.01, 0.99 ) + vEyeQ ) * 0.5, h.y * ${(0.5 / s0.size).toFixed(5)} + 0.5 ) ).rgb * ( ${s0.scale.toFixed(4)} / 0.025 * f * eyeLight * smoothstep( -0.2, 0.5, dot( r0, vFwd ) ) * smoothstep( 0.0, 0.25, vLid.x ) * smoothstep( 0.0, 0.25, vLid.y ) ); }`,
                )));
          } else
            j == "cornea" &&
              ((R.uniforms.forward = x),
              (R.vertexShader = R.vertexShader
                .replace(
                  "#include <common>",
                  `#include <common>
uniform vec3 forward; varying vec3 vFwd;`,
                )
                .replace(
                  "#include <begin_vertex>",
                  `#include <begin_vertex>
vFwd = normalize( normalMatrix * forward );`,
                )),
              (R.fragmentShader = R.fragmentShader
                .replace(
                  "#include <common>",
                  `#include <common>
varying vec3 vFwd;`,
                )
                .replace(
                  "#include <aomap_fragment>",
                  `{ float q = smoothstep( -0.2, 0.5, dot( reflect( - normalize( vViewPosition ), normal ), vFwd ) ); reflectedLight.directSpecular *= q; reflectedLight.indirectSpecular *= q; }
#include <aomap_fragment>`,
                )));
          if (G && j != "skin") {
            let s0 = t.eyeball?.plica;
            s0 &&
              j != "cornea" &&
              (R.fragmentShader = R.fragmentShader.replace(
                "#include <color_fragment>",
                `#include <color_fragment>
{ float c = smoothstep( 0.0, 1.0, vLid.z / ${s0.d.toFixed(3)} ); diffuseColor.rgb *= mix( vec3( ${s0.tint.map((U0) => U0.toFixed(4)).join(", ")} ), vec3( 1.0 ), c ); }`,
              ));
            let L0 = i0.length == 4 && /^eye/.test(j);
            if (L0) {
              let U0 = t.parts.find((A0) => A0.name == j).src[0],
                Y0 = (A0) =>
                  Math.hypot(
                    ...[0, 1, 2].map(
                      (M0) => t.rest[3 * U0 + M0] - t.eyes[A0][M0],
                    ),
                  );
              ((R.uniforms.openW = K0[+(Y0(0) > Y0(1))]),
                (R.fragmentShader = R.fragmentShader.replace(
                  "#include <common>",
                  `#include <common>
uniform float openW;`,
                )));
            }
            (!J || j != "cornea") &&
              (R.fragmentShader = R.fragmentShader.replace(
                "#include <aomap_fragment>",
                `#include <aomap_fragment>
{ vec2 d = max( vLid.xy, 0.0 ), w = ${L0 ? `mix( vec2( ${i0[0].toFixed(3)}, ${i0[2].toFixed(3)} ), vec2( ${m0.toFixed(3)}, ${tt.toFixed(3)} ), openW )` : `vec2( ${m0.toFixed(3)}, ${tt.toFixed(3)} )`} * ( 1.0 - d / sqrt( d * d + ${L0 ? `mix( vec2( ${(i0[1] ** 2).toFixed(4)}, ${(i0[3] ** 2).toFixed(4)} ), vec2( ${(d0 * d0).toFixed(4)}, ${(X0 * X0).toFixed(4)} ), openW )` : `vec2( ${(d0 * d0).toFixed(4)}, ${(X0 * X0).toFixed(4)} )`} ) ); float g = ( 1.0 - w.x ) * ( 1.0 - w.y );${g0 && j != "cornea" ? ` g *= 1.0 - ${g0.k.toFixed(3)} * ( 1.0 - smoothstep( 0.93, 1.03, distance( vMapUv, vec2( ${g0.at.map((U0) => U0.toFixed(4)).join(", ")} ) ) / ${g0.r.toFixed(4)} ) ) * exp( - pow( d.x / ${g0.d.toFixed(3)}, ${g0.p.toFixed(2)} ) );` : ""} reflectedLight.directDiffuse *= g; reflectedLight.indirectDiffuse *= g; reflectedLight.directSpecular *= g; reflectedLight.indirectSpecular *= g; }`,
              ));
            return;
          }
          R.fragmentShader = R.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>
varying float vOcc;`,
            )
            .replace(
              "#include <aomap_fragment>",
              `#include <aomap_fragment>
{ float o = vOcc${j == "skin" && o && c ? " * cavity * wrC" : ""}; vec3 g = ${j == "skin" ? `skinOpen( vOcc, ${o && c ? "cavity" : "1.0"} )` : "o / ( 1.0 - vec3( 0.62, 0.36, 0.26 ) * clamp( 1.0 - o, 0.0, 1.0 ) )"}; ${j == "skin" && o ? "g *= foldC * pow( vec3( wrC ), vec3( 0.68, 1.0, 1.17 ) ); o *= foldC.g; " : ""}reflectedLight.directDiffuse *= g; reflectedLight.indirectDiffuse *= g; float g2 = o${j == "skin" && c ? " * gOver" : ""}${j == "skin" && n0 ? " * crev.g * seamS * mix( smoothstep( -0.2, 0.5, dot( reflect( - normalize( vViewPosition ), normal ), normalize( vFwd ) ) ), 1.0, smoothstep( 3.0, 7.0, vSeal.y ) )" : ""};
  reflectedLight.directSpecular *= g2; reflectedLight.indirectSpecular *= g2; }`,
            );
        }),
        (b[j].customProgramCacheKey = () =>
          "occ" +
          (j == "cornea" ? "c" : "") +
          (j != "skin" && G ? "l" + !!J + i0.length : "") +
          (j == "skin"
            ? (o ? "r" : "") +
              (g ? "w" : "") +
              (L ? "x" : "") +
              (c ? "g" : "") +
              (n0 ? "l" : "") +
              (t.pore ? "p" : "")
            : "")));
  let S0 = [],
    u0 =
      D0 && G && t.occ
        ? ["eyeL", "eyeR"].map((j) => {
            let R = l(e[j]);
            return (
              (R.color = b[j].color),
              (R.side = r.FrontSide),
              (R.customProgramCacheKey = () =>
                "through " + b[j].customProgramCacheKey()),
              (R.onBeforeCompile = (y0) => {
                Z0[j](y0, null, !0);
                for (let [I0, s0] of [
                  ["max( vLid.xy, 0.0 )", "max( tLid, 0.0 )"],
                  ["distance( vMapUv, ", "distance( tUv, "],
                ])
                  y0.fragmentShader = y0.fragmentShader.replace(I0, s0);
              }),
              R
            );
          })
        : [],
    et = { value: n.In ?? 1 },
    it = "( 1.0 - baked )",
    E0 = To(
      t.rest,
      t.tri,
      t.occ && Float32Array.from(t.occ, (j) => (j / 255) * 1.2),
      { mm: t.mm },
    );
  (Ro(r, b.skin, { k: et, mul: o || L ? it : "1.0" }),
    Ro(r, b.mouth, { k: et, mul: t.rimUV && L ? it : "1.0" }));
  let x0 = new r.Group(),
    v0 = t.tri,
    b0 = new Float32Array(t.rest.length),
    C0 = t.sub,
    W0 = t.rest.length / 3,
    ht = C0 && new Float32Array(C0.n * 3),
    dt = C0 && new Float32Array(C0.n * 3),
    yt = C0 && new Float32Array(C0.n),
    H0 = (j) => (
      C0 && C0.spread(j, 1, yt),
      (R) =>
        R < W0 ? j[R] : Math.min(255, Math.max(0, Math.round(yt[R - W0])))
    ),
    _0 = t.parts.map((j) => {
      let R = new r.BufferGeometry(),
        y0 = j.src.length * 3;
      if (
        (R.setAttribute(
          "position",
          new r.BufferAttribute(new Float32Array(y0), 3),
        ),
        R.setAttribute(
          "normal",
          new r.BufferAttribute(new Float32Array(y0), 3),
        ),
        R.setAttribute("uv", new r.BufferAttribute(j.uv, 2, !0)),
        R.setIndex(new r.BufferAttribute(j.index, 1)),
        j.rim)
      ) {
        let s0 = new r.Color(),
          L0 = new Float32Array(j.rim.length);
        for (let U0 = 0; U0 < L0.length; U0 += 4)
          (s0.setRGB(
            j.rim[U0] / 255,
            j.rim[U0 + 1] / 255,
            j.rim[U0 + 2] / 255,
            r.SRGBColorSpace,
          ),
            L0.set(
              [
                t.rimUV ? j.rim[U0] / 255 : s0.r,
                s0.g,
                s0.b,
                j.rim[U0 + 3] / 255,
              ],
              U0,
            ));
        R.setAttribute("rim", new r.BufferAttribute(L0, 4));
      }
      if ((j.keep && R.setDrawRange(0, j.keep), t.pore && j.name == "skin")) {
        let s0 = Float32Array.from(t.Zt(t.pore.v, Uint8Array)),
          L0 = C0 ? C0.spread(s0, 1) : null;
        R.setAttribute(
          "pore",
          new r.BufferAttribute(
            Uint8Array.from(j.src, (U0) => (U0 < W0 ? s0[U0] : L0[U0 - W0])),
            1,
            !0,
          ),
        );
      }
      if (
        (t.lips &&
          (j.name == "skin" || j.name == "mouth") &&
          R.setAttribute(
            "seal",
            j.name == "skin"
              ? new r.BufferAttribute(new Float32Array(j.src.length * 3), 3)
              : new r.BufferAttribute(new Float32Array(j.src.length * 4), 4),
          ),
        j.inner &&
          R.setAttribute("inner", new r.BufferAttribute(j.inner, 2, !0)),
        j.name == "tongue")
      ) {
        let s0 = new Float32Array(j.src.length * 3),
          L0 = t.mm;
        (j.src.forEach((U0, Y0) => {
          for (let A0 = 0; A0 < 3; A0++)
            s0[Y0 * 3 + A0] = t.rest[U0 * 3 + A0] * L0;
        }),
          R.setAttribute("rest", new r.BufferAttribute(s0, 3)));
      }
      if (
        (/mouth|teeth|gums|tongue/.test(j.name) &&
          R.setAttribute(
            "reach",
            new r.BufferAttribute(
              new Float32Array(j.src.length * 2).fill(1),
              2,
            ),
          ),
        G &&
          /eye|cornea/.test(j.name) &&
          R.setAttribute(
            "lid",
            new r.BufferAttribute(
              new Float32Array(j.src.length * 3).fill(9),
              3,
            ),
          ),
        /skin|mouth/.test(j.name))
      ) {
        let s0 = C0 ? C0.spread(E0, 2) : null,
          L0 = new Float32Array(j.src.length * 2);
        (j.src.forEach((U0, Y0) => {
          for (let A0 = 0; A0 < 2; A0++)
            L0[2 * Y0 + A0] =
              U0 < W0 ? E0[2 * U0 + A0] : s0[2 * (U0 - W0) + A0];
        }),
          R.setAttribute("skinB", new r.BufferAttribute(L0, 2)));
      }
      if (t.occ) {
        let s0 = Uint8Array.from(j.src, H0(t.occ));
        R.setAttribute("occ", new r.BufferAttribute(s0, 1, !0));
      }
      let I0 = new r.Mesh(R, b[j.name]);
      return (
        (I0.name = j.name),
        (I0.frustumCulled = !1),
        x0.add(I0),
        { g: R, src: j.src }
      );
    });
  if (u0.length) {
    let y0 = [0, 0, 1],
      I0 = [],
      s0 = new r.BufferGeometry(),
      L0 = x0.children[t.parts.findIndex((U0) => U0.name == "cornea")];
    for (let U0 = 1; U0 <= 12; U0++)
      for (let Y0 = 0; Y0 < 64; Y0++) {
        let A0 = Math.sin((U0 / 12) * 0.97) / Math.sin(0.97),
          M0 = (Y0 / 64) * 2 * Math.PI,
          Q0 = (wt) => 1 + (U0 - 1) * 64 + (wt % 64);
        (y0.push(A0 * Math.cos(M0), A0 * Math.sin(M0), 1),
          U0 == 1
            ? I0.push(0, Q0(Y0), Q0(Y0 + 1))
            : I0.push(
                Q0(Y0) - 64,
                Q0(Y0),
                Q0(Y0 + 1),
                Q0(Y0) - 64,
                Q0(Y0 + 1),
                Q0(Y0 + 1) - 64,
              ));
      }
    (s0.setAttribute(
      "position",
      new r.BufferAttribute(new Float32Array(y0), 3),
    ),
      s0.setAttribute(
        "normal",
        new r.BufferAttribute(new Float32Array(y0.length).fill(1), 3),
      ),
      s0.setAttribute(
        "uv",
        new r.BufferAttribute(new Float32Array((y0.length / 3) * 2), 2),
      ),
      s0.setIndex(I0),
      u0.forEach((U0, Y0) => {
        let A0 = s0.clone(),
          M0 = new r.Mesh(A0, U0);
        (A0.setAttribute(
          "lid",
          new r.BufferAttribute(
            new Float32Array(y0.length).fill(-9),
            3,
          ).setUsage(r.DynamicDrawUsage),
        ),
          S0.push(A0),
          (M0.name = "黒目 " + "LR"[Y0]),
          (M0.frustumCulled = !1),
          L0.add(M0),
          (b["eye" + "LR"[Y0] + "Through"] = U0));
      }));
  }
  x0.userData.cave = B;
  let Mt = t.lash && yh(r, t);
  Mt &&
    ((b.lash = Mt.mesh.material),
    x0.children[t.parts.findIndex((j) => j.name == "skin")].add(Mt.mesh));
  let bt = t.brow && gh(r, t);
  bt &&
    ((b.brow = bt.mesh.material),
    x0.children[t.parts.findIndex((j) => j.name == "skin")].add(bt.mesh));
  let zt =
    t.tear &&
    ph(
      r,
      t,
      x,
      J && {
        map: e.eyeball,
        light: c0,
        size: t.eyeball.size,
        scale: t.eyeball.scale * 3,
      },
    );
  zt &&
    ((b.tear = zt.mesh.material),
    x0.children[t.parts.findIndex((j) => j.name == "skin")].add(zt.mesh));
  let Ht = x0.children[t.parts.findIndex((j) => j.name == "skin")],
    Ft = t.ear && dh(r, t, b.skin, Ht.geometry, "aOpen");
  Ft && Ht.add(Ft.mesh);
  let ct = (j) =>
      j.map((R) => {
        for (let { g: y0, src: I0 } of _0) {
          let s0 = I0.indexOf(R);
          if (s0 >= 0) return [y0, s0];
        }
      }),
    $t = t.mouth && { lip: ct(t.mouth.lip), bite: ct(t.mouth.bite) },
    Ct = (j) => {
      for (let l0 in $t)
        $t[l0].forEach(([J0, z0], k0) =>
          B[l0].value[k0].fromBufferAttribute(J0.attributes.position, z0),
        );
      let R = B.lip.value,
        y0 = new r.Vector3(),
        I0 = new r.Vector3(),
        s0 = new r.Vector3();
      for (let l0 = 1; l0 < R.length - 1; l0++)
        s0.add(
          y0.subVectors(R[l0], R[0]).cross(I0.subVectors(R[l0 + 1], R[0])),
        );
      B.area = s0.length() * 5e3 * (t.mm / 1e3) ** 2;
      let L0 = 0;
      for (let l0 = 0; l0 < R.length; l0++)
        for (let J0 = 0; J0 < l0; J0++)
          L0 = Math.max(L0, R[l0].distanceToSquared(R[J0]));
      let U0 = (B.area * 100) / (Math.sqrt(L0) * t.mm + 1e-6),
        Y0 = B.h ? Math.min(V(U0) / B.h, 2) : 1,
        [A0, M0, Q0] = B.gain ?? [1, 1, 1],
        [wt, P, Q] = t.cave.thin ?? [0, 0, 5.5],
        p0 = 1 - Yt(U0 / Q);
      ((B.Ie.value = Y0 * A0),
        B.hue.value.set(B.gain?.[3] ?? 1, 1, B.gain?.[4] ?? 1),
        (B.Pe.value = Y0 * M0 * Math.exp(wt * p0)),
        (B.$e.value = Y0 * Q0 * Math.exp(P * p0)),
        (B.bounce.value = B.ref
          ? Math.min(B.area / B.ref, 1.5) * Y0 * (t.cave.bmax ?? 0)
          : 0),
        j.material.userData.place.caveM.value.copy(x0.matrixWorld));
    };
  if ($t)
    for (let j of x0.children)
      /mouth|teeth|gums|tongue/.test(j.name) &&
        (j.onBeforeRender = () => Ct(j));
  let Kt = t.cave ? Object.keys(t.cave.r) : [];
  if (t.dense && $t)
    for (let j of t.dense) {
      let R = new r.BufferGeometry(),
        y0 = t.Zt,
        I0 = y0(j.pos, Uint16Array),
        s0 = new Float32Array(I0.length),
        L0 = x0.children[t.parts.findIndex((l0) => l0.name == j.name)];
      for (let l0 = 0; l0 < I0.length; l0++)
        s0[l0] =
          j.lo[l0 % 3] + (I0[l0] / 65535) * (j.hi[l0 % 3] - j.lo[l0 % 3]);
      let U0 = y0(j.nor, Int8Array),
        Y0 = (l0) => {
          let J0 = o0.map(() => new Uint8Array(j.n * 4));
          if (
            (Kt.forEach((z0, k0) => {
              let N0 = l0?.[z0] && y0(l0[z0], Uint8Array),
                q0 = J0[k0 >> 2];
              for (let B0 = 0; B0 < j.n; B0++)
                q0[4 * B0 + (k0 % 4)] = N0 ? N0[B0] : 255;
            }),
            !Kt.length)
          )
            for (let z0 = 0; z0 < j.n; z0++) J0[0][4 * z0] = 255;
          return J0.map((z0) => new r.BufferAttribute(z0, 4, !0));
        };
      (R.setAttribute("position", new r.BufferAttribute(s0, 3)),
        R.setAttribute("normal", new r.BufferAttribute(U0, 3, !0)),
        R.setAttribute(
          "uv",
          new r.BufferAttribute(y0(j.uv, Uint16Array), 2, !0),
        ));
      for (let [l0, J0] of [
        ["reach", j.reach],
        ["bounce", j.bounce],
      ])
        Y0(J0).forEach((z0, k0) => R.setAttribute(l0 + o0[k0], z0));
      R.setIndex(new r.BufferAttribute(y0(j.idx, Uint16Array), 1));
      let A0 = b[j.name].clone();
      ((A0.visible = !0), Y(A0, j.name, j.up ? "Up" : "Low", void 0, !0));
      let M0 = new r.Mesh(R, A0),
        Q0 = ct(j.anchor),
        wt = A0.userData.place.caveA.value,
        P = new r.Matrix4(),
        Q = new r.Matrix4(),
        p0 = (l0, J0) =>
          l0.set(
            ...[0, 1, 2].flatMap((z0) => J0.map((k0) => k0[z0])),
            1,
            1,
            1,
            1,
          );
      (p0(
        P,
        j.anchor.map((l0) => [0, 1, 2].map((J0) => t.rest[3 * l0 + J0])),
      ).invert(),
        (M0.name = j.name + (j.up ? " 上" : " 下")),
        (M0.frustumCulled = !1),
        (b[j.name + (j.up ? "Up" : "Low")] = A0),
        (L0.material.visible = !1),
        L0.add(M0),
        (M0.onBeforeRender = () => {
          (Ct(M0),
            p0(
              Q,
              Q0.map(([l0, J0]) => [
                l0.attributes.position.getX(J0),
                l0.attributes.position.getY(J0),
                l0.attributes.position.getZ(J0),
              ]),
            ),
            wt.multiplyMatrices(Q, P),
            M0.matrixWorld.multiplyMatrices(x0.matrixWorld, wt));
        }));
    }
  let Ot = t.lips && t.De,
    Dt = Ot ? Ot.s.length : 0,
    at = new Float64Array(Dt),
    Vt = new Float64Array(Dt),
    Tt = new Float64Array(Dt),
    Bt = new Float64Array(Dt),
    _t = Ot && {
      skin: new Float32Array(W0 * 3),
      mouth: new Float32Array(W0 * 4),
    },
    Yt = (j) => ((j = Math.min(Math.max(j, 0), 1)), j * j * (3 - 2 * j));
  if (Ot) {
    for (let j = 0; j < W0; j++)
      ((_t.skin[3 * j] = 1), (_t.skin[3 * j + 1] = 9));
    t.lips.v.forEach((j, R) => {
      _t.mouth[4 * j] = t.lips.d[R];
    });
  }
  let kt =
    Ot &&
    _0
      .filter((j) => j.g.attributes.seal)
      .map(({ g: j, src: R }) => {
        let y0 = j.attributes.seal.itemSize;
        return {
          attr: j.attributes.seal,
          src: R,
          n: y0,
          A: y0 == 3 ? _t.skin : _t.mouth,
          S: C0 && new Float32Array(C0.n * y0),
        };
      });
  function ce() {
    if (!Ot) return;
    let j = t.positions,
      R = Ot.m,
      y0 = new Float64Array(4);
    for (let M0 = 0; M0 < Dt; M0++) {
      let Q0 = M0 < R ? 1 : -1,
        wt = Ot.h[M0].map((l0) => Q0 * j[3 * l0 + 1] * t.mm),
        P = Math.min(...wt),
        Q = 0,
        p0 = 0;
      for (let l0 = 0; l0 < 4; l0++)
        ((y0[l0] = Math.exp(-(wt[l0] - P) / 0.15)),
          (Q += y0[l0] * Ot.l[M0][l0]),
          (p0 += y0[l0]));
      ((at[M0] = Q0 * P),
        (Vt[M0] = Math.max(wt[1] - P - (Ot.e0?.[M0] ?? 0), 0)),
        (Bt[M0] = Math.max(Q / p0, 0)));
    }
    for (let M0 = 0; M0 < Dt; M0++) {
      let Q0 = Ot.t[M0],
        [wt, P] = Ot.o[M0],
        Q = at[M0] - at[wt] * (1 - Q0) - at[P] * Q0;
      Tt[M0] = Math.max((M0 < R ? Q : -Q) - Ot.g0[M0], 0);
    }
    let { v: I0, k: s0 } = t.lips,
      L0 = 3 * Ot.h[0][1],
      U0 = 3 * Ot.h[R - 1][1],
      Y0 =
        (Math.hypot(
          j[L0] - j[U0],
          j[L0 + 1] - j[U0 + 1],
          j[L0 + 2] - j[U0 + 2],
        ) *
          t.mm) /
        Ot.w0,
      A0 = Yt((Y0 - 0.9) / 0.08);
    v.value = Math.min(Y0 ** -3, 1.3);
    for (let M0 = 0; M0 < I0.length; M0++) {
      let Q0 = s0[M0],
        wt = 1 - Yt(Ot.s[Q0] / 7.5),
        P = 0;
      for (
        let p0 = Math.max(Q0 - 2, Q0 < R ? 0 : R);
        p0 < Math.min(Q0 + 3, Q0 < R ? R : Dt);
        p0++
      )
        P = Math.max(P, Tt[p0]);
      let Q = (1 - wt) * Math.exp(-P / 0.9) * (1 - Yt(Vt[Q0] / 0.6)) + wt * A0;
      ((_t.skin[3 * I0[M0]] = Q),
        (_t.skin[3 * I0[M0] + 1] = Bt[Q0] - t.lips.d[M0]),
        (_t.skin[3 * I0[M0] + 2] = (1 - Q) * Math.exp(-Tt[Q0] / 0.9)),
        (_t.mouth[4 * I0[M0]] = t.lips.d[M0] - Bt[Q0]),
        (_t.mouth[4 * I0[M0] + 1] = Q),
        (_t.mouth[4 * I0[M0] + 2] = Tt[Q0]),
        (_t.mouth[4 * I0[M0] + 3] = 0.8 * wt * A0));
    }
    for (let { attr: M0, src: Q0, n: wt, A: P, S: Q } of kt) {
      C0 && C0.spread(P, wt, Q);
      for (let p0 = 0; p0 < Q0.length; p0++) {
        let l0 = Q0[p0],
          J0 = l0 < W0 ? P : Q,
          z0 = wt * (l0 < W0 ? l0 : l0 - W0);
        for (let k0 = 0; k0 < wt; k0++) M0.array[wt * p0 + k0] = J0[z0 + k0];
      }
      M0.needsUpdate = !0;
    }
  }
  let Xt = t.cave,
    re =
      Xt &&
      (() => {
        let j = new Map();
        return (
          Xt.v.forEach((R, y0) => j.set(R, y0)),
          _0
            .filter((R) => R.g.attributes.reach)
            .map(({ g: R, src: y0 }) => ({
              attr: R.attributes.reach,
              ix: Array.from(y0, (I0) => j.get(I0) ?? -1),
            }))
        );
      })(),
    xe = Xt && new Float32Array(Xt.v.length * 2);
  function Ne(j) {
    if (!Xt) return;
    let R = 0,
      y0 = 0,
      I0 = 0,
      s0 = [0, 0, 0, 0, 0];
    xe.fill(0);
    let L0 = Kt.map((A0) =>
        t.fem.reduce(
          (M0, Q0) =>
            M0 +
            (Kt.includes(Q0.name) ? 0 : Q0.like?.[A0] || 0) *
              Math.max(j[Q0.name] || 0, 0),
          Math.max(j[A0] || 0, 0),
        ),
      ),
      U0 = L0.some((A0) => A0 > 0.01),
      Y0 = U0 ? L0 : Kt.map(() => 1);
    (Kt.forEach((A0, M0) => {
      let Q0 = Y0[M0],
        wt = Xt.r[A0],
        P = Xt.b[A0];
      if (Q0) {
        ((R += Q0), (y0 += Q0 * Xt.area[A0]), (I0 += Q0 * V(Xt.h[A0])));
        for (let Q = 0; Q < 5; Q++) s0[Q] += Q0 * (Xt.g?.[A0]?.[Q] ?? 1);
        for (let Q = 0; Q < wt.length; Q++)
          ((xe[2 * Q] += Q0 * (wt[Q] / 255) ** 2),
            (xe[2 * Q + 1] += Q0 * (P[Q] / 255) ** 2));
      }
    }),
      Y0.forEach((A0, M0) => X.value[M0 >> 2].setComponent(M0 % 4, A0 / R)),
      (B.ref = y0 / R),
      (B.h = I0 / R),
      (B.gain = s0.map((A0) => A0 / R)));
    for (let { attr: A0, ix: M0 } of re) {
      for (let Q0 = 0; Q0 < M0.length; Q0++)
        ((A0.array[2 * Q0] = M0[Q0] < 0 ? 1 / Xt.max : xe[2 * M0[Q0]] / R),
          (A0.array[2 * Q0 + 1] = M0[Q0] < 0 ? 0 : xe[2 * M0[Q0] + 1] / R));
      A0.needsUpdate = !0;
    }
  }
  let de = 96,
    K =
      G &&
      _0
        .filter((j) => j.g.attributes.lid)
        .map(({ g: j, src: R }) => ({
          attr: j.attributes.lid,
          src: R,
          eye: Array.from(
            R,
            (y0) =>
              +(
                Math.hypot(
                  ...[0, 1, 2].map((I0) => t.rest[3 * y0 + I0] - t.eyes[0][I0]),
                ) >
                Math.hypot(
                  ...[0, 1, 2].map((I0) => t.rest[3 * y0 + I0] - t.eyes[1][I0]),
                )
              ),
          ),
        }));
  function E() {
    if (!G) return;
    let j = t.positions,
      [R, y0] = t.lidAxes,
      I0 = (U0, Y0) =>
        U0[0] * j[3 * Y0] + U0[1] * j[3 * Y0 + 1] + U0[2] * j[3 * Y0 + 2],
      s0 = G.map(({ up: U0, lo: Y0 }, A0) => {
        let M0 =
            R[0] * t.eyes[A0][0] + R[1] * t.eyes[A0][1] + R[2] * t.eyes[A0][2],
          Q0 = M0 - 16 / t.mm,
          wt = ((de - 1) * t.mm) / 32,
          P = [
            [U0, 1],
            [Y0, -1],
          ].map(([z0, k0]) => {
            let N0 = new Float64Array(de).fill(1e9);
            for (let V0 = 0; V0 < z0.length; V0 += 2) {
              let nt = (I0(R, z0[V0]) - Q0) * wt,
                ft = (I0(R, z0[V0 + 1]) - Q0) * wt,
                xt = k0 * I0(y0, z0[V0]),
                At = k0 * I0(y0, z0[V0 + 1]);
              nt > ft && ([nt, ft, xt, At] = [ft, nt, At, xt]);
              for (
                let ot = Math.max(Math.ceil(nt - 0.2), 0);
                ot <= Math.min(ft + 0.2, de - 1);
                ot++
              ) {
                let ut = Math.min(
                  Math.max((ot - nt) / Math.max(ft - nt, 1e-9), 0),
                  1,
                );
                N0[ot] = Math.min(N0[ot], xt + (At - xt) * ut);
              }
            }
            let q0 = N0.findIndex((V0) => V0 < 1e8),
              B0 = de - 1;
            for (; B0 > 0 && N0[B0] > 1e8; ) B0--;
            if (q0 >= 0)
              for (let V0 = 0, nt = N0[q0]; V0 < de; V0++)
                (N0[V0] > 1e8 && (N0[V0] = nt), (nt = N0[V0]));
            return N0;
          }),
          Q = G[A0].in,
          p0 =
            Q &&
            Q.map((z0) => [I0(y0, z0), I0(R, z0)]).sort(
              (z0, k0) => z0[0] - k0[0],
            ),
          l0 = p0 && Math.sign(M0 - p0[0][1]);
        return {
          x0: Q0,
          k: wt,
          F: P,
          edge:
            p0 &&
            ((z0) => {
              let k0 = 0;
              for (; k0 < p0.length - 2 && p0[k0 + 1][0] < z0; ) k0++;
              let N0 = Math.min(
                Math.max(
                  (z0 - p0[k0][0]) / (p0[k0 + 1][0] - p0[k0][0] || 1e-9),
                  0,
                ),
                1,
              );
              return p0[k0][1] + (p0[k0 + 1][1] - p0[k0][1]) * N0;
            }),
          dir: l0,
        };
      }),
      L0 = (U0, Y0, { x0: A0, k: M0, F: Q0, edge: wt, dir: P }, Q, p0) => {
        let l0 = Math.min(Math.max((Q - A0) * M0, 0), de - 1.001),
          J0 = Math.floor(l0),
          z0 = l0 - J0;
        for (let k0 = 0; k0 < 2; k0++) {
          let N0 = Q0[k0][J0],
            q0 = Q0[k0][J0 + 1],
            B0 = N0 > 1e8 || q0 > 1e8 ? Math.min(N0, q0) : N0 + (q0 - N0) * z0;
          U0[3 * Y0 + k0] =
            B0 > 1e8 ? -9 : Math.max((k0 ? p0 + B0 : B0 - p0) * t.mm, -9);
        }
        U0[3 * Y0 + 2] = wt ? (Q - wt(p0)) * P * t.mm : 9;
      };
    for (let { attr: U0, src: Y0, eye: A0 } of K) {
      for (let M0 = 0; M0 < Y0.length; M0++)
        L0(U0.array, M0, s0[A0[M0]], I0(R, Y0[M0]), I0(y0, Y0[M0]));
      U0.needsUpdate = !0;
    }
    S0.forEach((U0, Y0) => {
      let A0 = "eye" + "LR"[Y0],
        M0 = D0[A0],
        Q0 = M0.fit;
      if (!Q0) return;
      let { src: wt } = _0[t.parts.findIndex((St) => St.name == A0)],
        P = Q0.w.map((St) => {
          let st = new r.Vector3();
          return (
            Q0.at.forEach((Zt, ne) => {
              let oe = 3 * wt[Zt];
              ((st.x += St[ne] * j[oe]),
                (st.y += St[ne] * j[oe + 1]),
                (st.z += St[ne] * j[oe + 2]));
            }),
            st
          );
        }),
        Q = P[0].clone().cross(P[1]).normalize();
      Q.dot((M0.front ??= new r.Vector3(...(t.front ?? [0, 0, 1])))) < 0 &&
        Q.negate();
      let [p0, l0] = M0.M0.value.toArray(),
        J0 = 6.3 / t.mm,
        z0 = P[0].normalize(),
        k0 = P[1].normalize(),
        N0 = U0.attributes.position,
        q0 = U0.attributes.lid,
        B0 = s0[K.find((St) => St.src == wt).eye[0]],
        V0 = (St, st) => St[0] * st.x + St[1] * st.y + St[2] * st.z,
        [nt, ft, xt, At, ot, ut, Pt, vt] = [P[2], z0, k0, Q].flatMap((St) => [
          V0(R, St),
          V0(y0, St),
        ]);
      for (let St = 0; St < N0.count; St++) {
        let st = N0.getX(St) * J0,
          Zt = N0.getY(St) * J0,
          ne = Math.sqrt(l0 * l0 - st * st - Zt * Zt) - p0;
        L0(
          q0.array,
          St,
          B0,
          nt + st * xt + Zt * ot + ne * Pt,
          ft + st * At + Zt * ut + ne * vt,
        );
      }
      q0.needsUpdate = !0;
    });
    for (let U0 of u0.length ? ["eyeL", "eyeR"] : []) {
      let Y0 = D0[U0].fit?.lid,
        A0 =
          Y0 &&
          _0[t.parts.findIndex((M0) => M0.name == U0)].g.attributes.lid.array;
      Y0?.w.forEach((M0, Q0) => {
        let wt = 0,
          P = 0;
        (Y0.at.forEach((Q, p0) => {
          ((wt += M0[p0] * A0[3 * Q]), (P += M0[p0] * A0[3 * Q + 1]));
        }),
          D0[U0].lid.value[Q0].set(wt, P));
      });
    }
  }
  let F0 = -1,
    O0 = null;
  function $0(j = {}) {
    if (((j = t.mix(j)), L))
      for (let s0 of t.fem)
        s0.expr != null &&
          (L.value[s0.expr] =
            Math.min(Math.max(j[s0.name] || 0, 0), 1.2) * t.measured);
    g &&
      g.names.forEach((s0, L0) => {
        A.value[L0] =
          Math.min(Math.max(j[s0] || 0, 0), 1.2) *
          t.measured *
          (s0 === "まゆを上げる" ? 0.72 : 1);
      });
    let R = t.turn === F0;
    (R || ((F0 = t.turn), ce(), Ne(j)), E());
    let y0 = t.shadow(j);
    if (!y0) return;
    O0 ??=
      t.Ue &&
      ((s0) =>
        _0.map(({ src: L0 }) =>
          Uint32Array.from(L0.keys()).filter((U0) => s0(L0[U0]) > 0),
        ))(H0(t.Ue));
    let I0 = H0(y0);
    _0.forEach(({ g: s0, src: L0 }, U0) => {
      let Y0 = s0.attributes.occ,
        A0 = R && O0 ? O0[U0] : null,
        M0 = A0 ? A0.length : L0.length,
        Q0 = !1;
      for (let wt = 0; wt < M0; wt++) {
        let P = A0 ? A0[wt] : wt,
          Q = I0(L0[P]);
        Y0.array[P] != Q && ((Y0.array[P] = Q), (Q0 = !0));
      }
      Q0 && (Y0.needsUpdate = !0);
    });
  }
  let j0 = _0[t.parts.findIndex((j) => j.name == "skin")].g,
    pt = [
      ...new Set([
        ...(t.cornea ?? []).flatMap((j) => j.at),
        ...(t.fold ? [...t.fold.a, ...t.fold.b].flat() : []),
        ...(Mt?.gt ?? []),
        ...(bt?.gt ?? []),
        ...(zt?.gt ?? []),
        ...(Ft?.gt ?? []),
      ]),
    ],
    Ut = ct(pt),
    Nt = new Float32Array(W0 * 3),
    Rt = null,
    Wt = -1,
    ve = (j, R) => {
      let y0 = j.attributes.uv,
        I0 = [],
        s0 = [0, 0, 0, 0, 0, 0];
      for (let z0 = 0; z0 < y0.count; z0++) {
        let k0 = y0.getX(z0) - 0.5,
          N0 = y0.getY(z0) - 0.5;
        Math.hypot(k0, N0) < 0.17 &&
          (I0.push(z0),
          (s0[0] += k0 * k0),
          (s0[1] += k0 * N0),
          (s0[2] += k0),
          (s0[3] += N0 * N0),
          (s0[4] += N0),
          s0[5]++);
      }
      let L0 = new r.Matrix3()
          .set(s0[0], s0[1], s0[2], s0[1], s0[3], s0[4], s0[2], s0[4], s0[5])
          .invert().elements,
        U0 = {
          at: I0,
          w: [0, 1, 2].map((z0) =>
            I0.map(
              (k0) =>
                L0[z0] * (y0.getX(k0) - 0.5) +
                L0[3 + z0] * (y0.getY(k0) - 0.5) +
                L0[6 + z0],
            ),
          ),
        },
        Y0 = j.attributes.position,
        A0 = new r.Vector3(),
        M0 = [0, 1, 2].map((z0) =>
          I0.reduce(
            (k0, N0, q0) =>
              k0.addScaledVector(A0.fromBufferAttribute(Y0, N0), U0.w[z0][q0]),
            new r.Vector3(),
          ),
        ),
        Q0 = M0[0].clone().cross(M0[1]).normalize(),
        wt = [];
      for (let z0 = 0; z0 < y0.count; z0++) {
        let k0 = Math.hypot(y0.getX(z0) - 0.5, y0.getY(z0) - 0.5);
        k0 < 0.27 &&
          (A0.fromBufferAttribute(Y0, z0).sub(M0[2]),
          A0.addScaledVector(Q0, -A0.dot(Q0)),
          wt.push([A0.length() * t.mm, k0]));
      }
      R.map.value = Array.from({ length: 13 }, (z0, k0) => {
        let N0 = 0,
          q0 = 0,
          B0 = 0,
          V0 = 0,
          nt = 0;
        if (!k0) return 0;
        for (let [xt, At] of wt) {
          let ot = (xt - k0 / 2) / 0.35,
            ut = Math.exp((-ot * ot) / 2) + 1e-9;
          ((N0 += ut),
            (q0 += ut * xt),
            (B0 += ut * At),
            (V0 += ut * xt * xt),
            (nt += ut * xt * At));
        }
        let ft = (N0 * nt - q0 * B0) / (N0 * V0 - q0 * q0);
        return B0 / N0 + ft * (k0 / 2 - q0 / N0);
      });
      let P = (z0) => {
        let k0 = z0.attributes.position,
          N0 = [];
        for (let q0 = 0; q0 < k0.count; q0++) {
          let B0 = new r.Vector3().fromBufferAttribute(k0, q0).sub(M0[2]),
            V0 = B0.dot(Q0),
            nt = Math.sqrt(Math.max(B0.lengthSq() - V0 * V0, 0));
          nt * t.mm < 6.4 &&
            Math.abs(V0) * t.mm < 6 &&
            N0.push([q0, B0, V0, nt]);
        }
        return N0;
      };
      {
        let z0 = P(_0[t.parts.findIndex((At) => At.name == "cornea")].g).filter(
            ([, , , At]) => At * t.mm < 5.9,
          ),
          k0 = z0.reduce((At, [, , ot]) => At + ot, 0) < 0 ? -1 : 1,
          N0 = 0,
          q0 = 0,
          B0 = 0,
          V0 = 0,
          nt = 0;
        for (let [, , At, ot] of z0) {
          let ut = At * At + ot * ot;
          (N0++,
            (q0 += k0 * At),
            (B0 += ut),
            (V0 += At * At),
            (nt += k0 * At * ut));
        }
        let ft = (N0 * nt - q0 * B0) / (N0 * V0 - q0 * q0),
          xt = ft / 2;
        R.M0.value.set(-xt, Math.sqrt((B0 - ft * q0) / N0 + xt * xt));
      }
      let Q = M0[0].clone().normalize(),
        p0 = M0[1].clone().normalize(),
        l0 = P(j).map(([z0, k0]) => {
          let N0 = k0.dot(Q) * t.mm,
            q0 = k0.dot(p0) * t.mm;
          return [z0, [1, N0, q0, N0 * N0, N0 * q0, q0 * q0]];
        }),
        J0 = Array.from({ length: 6 }, (z0, k0) =>
          Array.from({ length: 12 }, (N0, q0) =>
            q0 < 6
              ? l0.reduce((B0, [, V0]) => B0 + V0[k0] * V0[q0], 0)
              : +(q0 - 6 == k0),
          ),
        );
      for (let z0 = 0; z0 < 6; z0++) {
        let k0 = z0;
        for (let q0 = z0; q0 < 6; q0++)
          Math.abs(J0[q0][z0]) > Math.abs(J0[k0][z0]) && (k0 = q0);
        [J0[z0], J0[k0]] = [J0[k0], J0[z0]];
        let N0 = J0[z0][z0];
        J0[z0] = J0[z0].map((q0) => q0 / N0);
        for (let q0 = 0; q0 < 6; q0++)
          if (q0 != z0) {
            let B0 = J0[q0][z0];
            J0[q0] = J0[q0].map((V0, nt) => V0 - B0 * J0[z0][nt]);
          }
      }
      return (
        (U0.lid = {
          at: l0.map(([z0]) => z0),
          w: J0.map((z0) =>
            l0.map(([, k0]) =>
              k0.reduce((N0, q0, B0) => N0 + q0 * z0[6 + B0], 0),
            ),
          ),
        }),
        U0
      );
    };
  function se() {
    let j = j0.attributes.position;
    if (j == Rt && j.version == Wt && !Mt?.ct() && !bt?.ct()) return;
    ((Rt = j), (Wt = j.version));
    let R = Nt;
    if (
      (pt.forEach((y0, I0) => {
        let [s0, L0] = Ut[I0],
          U0 = s0.attributes.position.array;
        ((R[3 * y0] = U0[3 * L0]),
          (R[3 * y0 + 1] = U0[3 * L0 + 1]),
          (R[3 * y0 + 2] = U0[3 * L0 + 2]));
      }),
      J &&
        t.cornea.forEach(({ at: y0, w: I0 }, s0) => {
          (a0.value[s0].set(0, 0, 0),
            y0.forEach((L0, U0) => {
              ((a0.value[s0].x += I0[U0] * R[3 * L0]),
                (a0.value[s0].y += I0[U0] * R[3 * L0 + 1]),
                (a0.value[s0].z += I0[U0] * R[3 * L0 + 2]));
            }));
        }),
      D0)
    )
      for (let y0 of ["eyeL", "eyeR"]) {
        let I0 = _0[t.parts.findIndex((A0) => A0.name == y0)].g,
          s0 = I0.attributes.position.array,
          L0 = D0[y0],
          U0 = (L0.fit ??= ve(I0, L0));
        ([L0.u.value, L0.v.value, L0.at.value].forEach((A0, M0) => {
          (A0.set(0, 0, 0),
            U0.at.forEach((Q0, wt) => {
              let P = U0.w[M0][wt];
              ((A0.x += P * s0[3 * Q0]),
                (A0.y += P * s0[3 * Q0 + 1]),
                (A0.z += P * s0[3 * Q0 + 2]));
            }));
        }),
          L0.C.value.copy(
            a0.value[
              L0.at.value.distanceTo(a0.value[0]) <
              L0.at.value.distanceTo(a0.value[1])
                ? 0
                : 1
            ],
          ));
      }
    if (t.fold) {
      let { a: y0, b: I0, d0: s0, d1: L0 } = t.fold,
        U0 = (Y0, A0) =>
          Math.hypot(
            R[3 * Y0] - R[3 * A0],
            R[3 * Y0 + 1] - R[3 * A0 + 1],
            R[3 * Y0 + 2] - R[3 * A0 + 2],
          );
      for (let Y0 = 0; Y0 < 2; Y0++) {
        let A0 = 0;
        y0[Y0].forEach((Q0, wt) => {
          A0 += U0(Q0, I0[Y0][wt]) / y0[Y0].length;
        });
        let M0 = 1 - Yt((A0 * t.mm - s0[Y0]) / (0.45 * (L0[Y0] - s0[Y0])));
        (Y0 ? (M.value.y = M0) : (M.value.x = M0), (K0[Y0].value = M0));
      }
    }
    (Mt?.update(R), bt?.update(R), zt?.update(R), Ft?.update(R));
  }
  for (let j of [Mt, bt, zt, Ft])
    j &&
      (j.mesh.updateMatrixWorld = function (R) {
        (se(), r.Mesh.prototype.updateMatrixWorld.call(this, R));
      });
  function ge(j, R) {
    (R && $0(R), b0.fill(0));
    for (let y0 = 0; y0 < v0.length; y0 += 3) {
      let I0 = 3 * v0[y0],
        s0 = 3 * v0[y0 + 1],
        L0 = 3 * v0[y0 + 2],
        U0 = j[s0] - j[I0],
        Y0 = j[s0 + 1] - j[I0 + 1],
        A0 = j[s0 + 2] - j[I0 + 2],
        M0 = j[L0] - j[I0],
        Q0 = j[L0 + 1] - j[I0 + 1],
        wt = j[L0 + 2] - j[I0 + 2],
        P = Y0 * wt - A0 * Q0,
        Q = A0 * M0 - U0 * wt,
        p0 = U0 * Q0 - Y0 * M0;
      ((b0[I0] += P),
        (b0[I0 + 1] += Q),
        (b0[I0 + 2] += p0),
        (b0[s0] += P),
        (b0[s0 + 1] += Q),
        (b0[s0 + 2] += p0),
        (b0[L0] += P),
        (b0[L0 + 1] += Q),
        (b0[L0 + 2] += p0));
    }
    for (let y0 = 0; y0 < b0.length; y0 += 3) {
      let I0 = Math.hypot(b0[y0], b0[y0 + 1], b0[y0 + 2]) || 1;
      ((b0[y0] /= I0), (b0[y0 + 1] /= I0), (b0[y0 + 2] /= I0));
    }
    if (C0) {
      (C0.spread(j, 3, ht), C0.spread(b0, 3, dt));
      for (let y0 = 0; y0 < dt.length; y0 += 3) {
        let I0 = Math.hypot(dt[y0], dt[y0 + 1], dt[y0 + 2]) || 1;
        ((dt[y0] /= I0), (dt[y0 + 1] /= I0), (dt[y0 + 2] /= I0));
      }
    }
    for (let { g: y0, src: I0 } of _0) {
      let s0 = y0.attributes.position,
        L0 = y0.attributes.normal;
      for (let U0 = 0; U0 < I0.length; U0++) {
        let Y0 = I0[U0],
          A0 = Y0 < W0,
          M0 = A0 ? j : ht,
          Q0 = A0 ? b0 : dt,
          wt = 3 * (A0 ? Y0 : Y0 - W0);
        for (let P = 0; P < 3; P++)
          ((s0.array[3 * U0 + P] = M0[wt + P]),
            (L0.array[3 * U0 + P] = Q0[wt + P]));
      }
      s0.needsUpdate = L0.needsUpdate = !0;
    }
    se();
  }
  return (
    ge(t.rest, {}),
    u0.length &&
      (E(),
      u0.forEach((j, R) => {
        let y0 = D0["eye" + "LR"[R]];
        j.side =
          y0.u.value
            .clone()
            .cross(y0.v.value)
            .dot(y0.at.value.clone().sub(y0.C.value)) < 0
            ? r.BackSide
            : r.FrontSide;
      })),
    {
      group: x0,
      materials: b,
      apply: ge,
      Pn: $0,
      follow: se,
      forward: x.value,
      eyeLight: c0,
      iris: D0,
      baked: a,
      relief: w,
      lipRelief: m,
      cavity: p,
      gloss: c,
      In: et,
      foldS: k,
      pore: d,
    }
  );
}
var rl = new Set([
    "walk",
    "run",
    "w2r",
    "r2w",
    "both",
    "each",
    "hop",
    "side",
    "calf",
    "twist",
  ]),
  wh = [3.8, 5],
  sl = Math.PI / 180,
  bh = (r, t, e) => Math.min(Math.max(r, t), e),
  Mh = (r, t) => {
    let e = Math.imul(r + 1, 2654435761) ^ Math.imul(t + 1, 2246822507);
    return (
      (e = Math.imul(e ^ (e >>> 15), 739982445)),
      (e = Math.imul(e ^ (e >>> 12), 695872825)),
      ((e ^ (e >>> 15)) >>> 0) / 4294967296
    );
  };
function il() {
  let r = new Ue(0),
    t = () => Mh(n, a++),
    e = (x, b) => x + (b - x) * t(),
    n = 0,
    a = 0,
    o = 20,
    s = !1,
    i = !1,
    c = 0,
    f = 0,
    l = [],
    h = 0,
    u = new Set(["jump", "hop", "wave", "push"]),
    m = "",
    v = !1,
    w = 0,
    p = !1,
    d = 0,
    M = 0,
    k = (x, b, y) => (F) =>
      Object.assign(F, {
        mode: b || y ? "away" : "cam",
        t: x,
        dx: b * sl,
        dy: y * sl,
      });
  function g(x, b, y = 0) {
    let F = x.gz,
      O = e(0.6, 0.85),
      z = e(1.1, 1.5),
      S = e(0.38, 0.52),
      _ = F.mode === "away" && F.dx ? Math.sign(F.dx) : t() < 0.63 ? 1 : -1,
      L = e(7, 13),
      D = e(8, 13),
      U = (I, V) => [
        [I, () => r.et(S, O)],
        [I + O + V, () => r.et(0, z)],
      ];
    if (((h = o = 0), (m = b), b === "peek")) {
      let I = y + e(0.8, 1.15),
        V = I + e(0.1, 0.35),
        B = e(0.4, 0.8);
      ((l = [
        [y, k(9, 0, 0)],
        [I, k(V - I + O + B + e(0.3, 0.7), _ * L, D)],
        ...U(V, B),
      ]),
        (F.t = Math.max(F.t, y + 0.1)));
    } else if (b === "aside") {
      let I = y + e(0.1, 0.3),
        V = e(0.5, 0.9);
      ((l = [
        [y, k(I - y + O + V + e(0.4, 0.9), _ * e(11, 18), D)],
        ...U(I, V),
      ]),
        (F.t = Math.max(F.t, y + 0.1)));
    } else {
      let I = b === "bow",
        V = e(0, 0.15),
        B = e(0.8, 1.2),
        W = I ? V + B + e(0.1, 0.3) : e(0.5, 0.9);
      ((l = U(y, W)),
        I && l.splice(1, 0, [y + O + V, k(B, _ * L, D)]),
        F.mode !== "cam" && k(9, 0, 0)(F),
        (F.t = Math.max(F.t, y + O + (I ? V + 0.1 : W + 0.6 * z))));
    }
  }
  let A = (...x) => {
    let b = x.filter((y) => y !== m);
    return b[Math.floor(t() * b.length)];
  };
  return {
    of: { 笑顔: 1, 目を細める: 0.3 },
    get x() {
      return r.x;
    },
    get kind() {
      return m;
    },
    play: g,
    step(x, b, y, F, O, z = F) {
      let S = y.gz,
        _ = F && !!S.can && S.mode === "cam" && S.w.x > 0.9;
      ((n = Math.round(b * 60)),
        (a = 0),
        (o += x),
        (f -= x),
        (c = c ? c + (O - c) * (1 - Math.exp(-x / 1.5)) : O),
        O > 1.33 * c && O > 0.12 && (f = 2.5),
        (w = O > 0.25 ? w + x : 0));
      let L = F && !!S.can && S.mode === "away",
        D = y.film?.clip?.key;
      F ? p && ((p = !1), (d = e(0.7, 1.6))) : D && (p = u.has(D));
      let U = !F && z ? (y.now?.film?.clip.key ?? "").split("_")[0] : "",
        I = !!U && !!S.can && S.mode === "cam" && S.w.x > 0.8;
      if (
        (v &&
          !(U === "wave" && S.can) &&
          ((v = !1), (o = 0), (l = []), r.et(0, e(1.1, 1.5))),
        U === "wave")
      )
        (I &&
          !v &&
          ((v = !0), (m = "soft"), (l = []), r.et(e(0.44, 0.52), e(0.6, 0.85))),
          (d = 0));
      else if (rl.has(U)) {
        if (((d = 0), M || (M = b + e(1.2, 2.2)), b >= M && !l.length)) {
          let V = e(0.6, 0.85),
            B = e(0.8, 1.3),
            W = e(0.42, 0.52),
            H = e(1.1, 1.5);
          ((M = b + e(...wh)),
            (h = o = 0),
            (m = "soft"),
            (l = [
              [0, () => r.et(W, V)],
              [V + B, () => r.et(0, H)],
            ]));
        }
      } else if (!F)
        ((d = 0),
          (o = Math.min(o, 30)),
          (l.length || r.to) && ((l = []), r.et(0, 0.6)));
      else if (!l.length && !r.x && !y.still && S.can) {
        let V =
          bh((o - 4) / 12, 0, 0.8) * (O < 0.09 ? 0.8 : 1) +
          (w > 4 && o > 5 ? 0.15 : 0);
        d > 0 && (d -= x) <= 0
          ? o > 5 && t() < 0.7 && g(y, A("bow", "peek", "aside"))
          : _ && f > 0
            ? ((f = 0),
              o > 5 && t() < 0.7 && g(y, A("bow", "soft"), e(0.35, 0.9)))
            : _ && !s
              ? t() < V && g(y, A("bow", "bow", "soft"), e(0.35, 0.9))
              : L &&
                !i &&
                t() < V &&
                g(y, A("peek", "peek", "aside"), e(0.3, 0.8));
      }
      for (
        rl.has(U) || (M = 0), i = L, s = _, h += x;
        l.length && h >= l[0][0];

      )
        l.shift()[1](S);
      r.step(x);
    },
  };
}
var Yo = 128,
  gn = 10,
  go = 12,
  xo = (go + 1) ** 2,
  Be = 28,
  Cn = 8,
  yo = Be + Cn,
  ll = [128, 64];
function Er([r, t, e], n, a = new Float64Array((n + 1) ** 2)) {
  for (
    let o = 0, s = 1, i = 0, c = 1;
    o <= n;
    o++, [s, i] = [s * r - i * e, s * e + i * r]
  ) {
    o && (c *= Math.sqrt((2 * o + 1) / (2 * o)));
    for (let f = o, l = c * (o ? Math.SQRT2 : 1), h = 0; f <= n; f++)
      (f > o &&
        ([l, h] = [
          Math.sqrt((4 * f * f - 1) / (f * f - o * o)) *
            (t * l -
              (f > o + 1
                ? Math.sqrt(((f - 1) ** 2 - o * o) / (4 * (f - 1) ** 2 - 1)) * h
                : 0)),
          l,
        ]),
        (a[f * f + f + o] = l * s),
        o && (a[f * f + f - o] = l * i));
  }
  return a;
}
var Qa = Array.from({ length: go + 1 }, (r, t) => {
  let e = go + 1,
    n = Math.cos((Math.PI * (t + 0.75)) / (e + 0.5)),
    a = 1;
  for (let c = 0; c < 8; c++) {
    let f = 1,
      l = 0;
    for (let h = 1; h <= e; h++)
      [f, l] = [((2 * h - 1) * n * f - (h - 1) * l) / h, f];
    ((a = (e * (n * f - l)) / (n * n - 1)), (n -= f / a));
  }
  let o = 2 * go + 1,
    s = Math.sqrt(1 - n * n),
    i = 1 / ((1 - n * n) * a * a * o);
  return Array.from({ length: o }, (c, f) => {
    let l = (2 * Math.PI * f) / o;
    return { d: [s * Math.cos(l), n, s * Math.sin(l)], w: i };
  });
}).flat();
async function cl(r) {
  let t = await fetch(r);
  if (!t.ok) throw new Error(r + " " + t.status);
  let e = await t.arrayBuffer(),
    n = new DataView(e).getUint32(0, !0),
    a = 4,
    o = (d, M) => {
      let k = new d(e, a, M);
      return ((a += k.byteLength), k);
    },
    s = o(Float32Array, xo),
    i = o(Float32Array, Be * xo),
    c = o(Float32Array, Cn * 9),
    f = [...o(Float32Array, 4)],
    l = [...o(Float32Array, 4)],
    [h, u] = ll,
    m = new Float32Array(h * u),
    v = new Float32Array(yo * Qa.length),
    w = new Float64Array(xo),
    p = (d, M, k) => {
      let g = 0;
      for (let A = 0; A < k; A++) g += d[M + A] * w[A];
      return g;
    };
  for (let d = 0; d < u; d++)
    for (let M = 0; M < h; M++) {
      let k = ((d + 0.5) / u - 0.5) * Math.PI,
        g = (2 * Math.PI * M) / h,
        A = Math.cos(k);
      (Er([A * Math.cos(g), Math.sin(k), A * Math.sin(g)], go, w),
        (m[d * h + M] = p(s, 0, xo)));
    }
  return (
    Qa.forEach(({ d, w: M }, k) => {
      Er(d, go, w);
      for (let g = 0; g < Be; g++) v[yo * k + g] = M * p(i, g * xo, xo);
      for (let g = 0; g < Cn; g++)
        v[yo * k + Be + g] = (M * p(c, g * 9, 9)) / 4;
    }),
    {
      n,
      sky: m,
      Gt: v,
      bounced: c,
      head: f,
      neck: l,
      at: o(Uint16Array, n),
      tv: o(Int8Array, Be * n),
      tb: o(Int8Array, Cn * n),
      rest: o(Uint8Array, 4 * n),
    }
  );
}
var kh = (r, t, e, n) => {
  let [a, o] = ll,
    s = (Math.atan2(n, t) / (2 * Math.PI) + 1) * a,
    i = Math.min(
      Math.max(
        (Math.asin(Math.min(Math.max(e, -1), 1)) / Math.PI + 0.5) * o - 0.5,
        0,
      ),
      o - 1.001,
    ),
    c = Math.floor(s),
    f = Math.floor(i),
    l = s - c,
    h = i - f,
    u = f * a + (c % a),
    m = f * a + ((c + 1) % a);
  return (
    (r[u] * (1 - l) + r[m] * l) * (1 - h) +
    (r[u + a] * (1 - l) + r[m + a] * l) * h
  );
};
function hl(r, t, e) {
  let n = new Float32Array(8 * gn),
    a = { uUnder: { value: null }, uUnderK: { value: n } },
    o = new Float64Array(yo),
    s = new Float64Array(9),
    i = null;
  return {
    uniforms: a,
    Ke(c, f, l) {
      (a.uUnder.value?.dispose(), (i = l));
      let h = Math.ceil(l.n / Yo),
        u = new Uint8Array(4 * gn * Yo * h),
        m = new Map(),
        v = new Float32Array(f.length);
      for (let p = 0; p < l.n; p++) {
        let d = 4 * gn * p;
        for (let M = 0; M < Be; M++) u[d + M] = l.tv[Be * p + M] + 128;
        for (let M = 0; M < 4; M++) u[d + Be + M] = l.rest[4 * p + M];
        for (let M = 0; M < Cn; M++) u[d + Be + 4 + M] = l.tb[Cn * p + M] + 128;
        m.set(l.at[p], p);
      }
      for (let p = 0; p < f.length; p++) {
        let d = m.get(f[p]);
        d !== void 0 && (v[p] = d + 1);
      }
      let w = new r.DataTexture(
        u,
        gn * Yo,
        h,
        r.RGBAFormat,
        r.UnsignedByteType,
      );
      ((w.minFilter = w.magFilter = r.NearestFilter),
        (w.needsUpdate = !0),
        (a.uUnder.value = w),
        c.setAttribute("aUnder", new r.BufferAttribute(v, 1)));
    },
    update(c, f, l) {
      if (!i) return;
      let [h, u] = t.uRoomTurn.value,
        m = e.uKeyCol.value.x / 4;
      [
        [c, i.head],
        [f, i.neck],
      ].forEach(([v, w], p) => {
        let d = q.mul(v, q.$(w)),
          [M, k, g] = [
            [1, 0, 0],
            [0, 1, 0],
            [0, 0, 1],
          ].map((x) => q.O(d, x));
        o.fill(0);
        for (let x = 0; x < Qa.length; x++) {
          let [b, y, F] = Qa[x].d,
            O = b * M[0] + y * k[0] + F * g[0],
            z = b * M[1] + y * k[1] + F * g[1],
            S = b * M[2] + y * k[2] + F * g[2],
            _ = kh(i.sky, h * O - u * S, z, u * O + h * S),
            L = yo * x;
          for (let D = 0; D < yo; D++) o[D] += _ * i.Gt[L + D];
        }
        Er(q.O(q.$(d), l), 2, s);
        for (let x = 0; x < Cn; x++)
          for (let b = 0; b < 9; b++)
            o[Be + x] += m * i.bounced[9 * x + b] * s[b];
        let A = 4 * gn * p;
        for (let x = 0; x < Be; x++) n[A + x] = 255 * o[x];
        for (let x = 0; x < Cn; x++) n[A + Be + 4 + x] = 255 * o[Be + x];
      });
    },
  };
}
var fl = `attribute float aUnder; uniform highp sampler2D uUnder; uniform vec4 uUnderK[${2 * gn}]; varying vec4 vUnder;
void underAt( vec3 n, float raw ) {
  vUnder = vec4( 0.0 ); int i = int( aUnder + 0.5 ) - 1; if ( i < 0 ) return; ivec2 o = ivec2( i % ${Yo} * ${gn}, i / ${Yo} ); vec4 m = texelFetch( uUnder, o + ivec2( 7, 0 ), 0 ); float a = 0.0, b = 0.0;
  for ( int k = 0; k < ${gn}; k ++ ) { if ( k == 7 ) continue; float s = dot( texelFetch( uUnder, o + ivec2( k, 0 ), 0 ) - 0.5019608, mix( uUnderK[k + ${gn}], uUnderK[k], m.z ) ); if ( k < 7 ) a += s; else b += s; }
  float e = max( roomSum( roomDir( n ), 2.0 / 3.0, 0.25 ), 0.05 ), r = clamp( raw / max( m.y, 0.02 ), 0.3, 1.15 ); vUnder = vec4( vec3( max( a, 0.0 ) * r / e, max( b, 0.0 ) / e, m.x * r ) * m.w, m.w );
}`,
  ul = "vec3( 1.400, 0.909, 0.730 )",
  ml = "vec3( 1.415, 0.908, 0.684 )";
var Pe = Math.PI / 180,
  Za = (r, t, e) => Math.min(Math.max(r, t), e),
  jn = Fe.dir.slice(),
  Ah = Math.tan(12 * Pe),
  pl = Math.atan2(jn[0], jn[2]) / Pe,
  Qo = {
    fill: 1,
    wall: 1,
    key: 1,
    flesh: 1,
    az: 0,
    el: 38,
    size: 15.1,
    P0: 0,
    back: 0,
    side: 0,
    floor: 0.44,
    crease: 1,
    skin: 1,
    cloth: 1,
    exp: 1,
    contrast: 0,
    pool: null,
    dim: 1,
    blur: 1,
    R0: 400,
    mm: 0,
    bow: 0,
    room: !1,
  },
  en = { on: !0, mm: 24, back: 0.4, bow: 0.06, blur: 1, phone: 1, steady: !0 },
  Hr = en.on
    ? {
        ...Qo,
        key: 0.74,
        flesh: 0.88,
        az: 16,
        size: 9.6,
        back: en.back,
        crease: 1.4,
        skin: 0.6,
        contrast: -0.32,
        pool: 0.05,
        dim: 2.3,
        blur: en.blur,
        mm: en.mm,
        bow: en.bow,
        room: !0,
      }
    : Qo,
  le = { sun: 0, wall: 1, lens: 1, mm: 0, bow: 0, film: !1 },
  zh = [
    [0, 0],
    [0.12, 0.085],
    [0.4, 0.37],
    [0.7, 0.735],
    [0.88, 0.92],
    [1, 1],
  ];
function Fh(r) {
  let t = r.length,
    e = r.slice(1).map((s, i) => s[0] - r[i][0]),
    n = Array(t).fill(0),
    a = [],
    o = [];
  for (let s = 1; s < t - 1; s++) {
    let i =
        6 *
        ((r[s + 1][1] - r[s][1]) / e[s] - (r[s][1] - r[s - 1][1]) / e[s - 1]),
      c = 2 * (e[s - 1] + e[s]) - (s > 1 ? e[s - 1] * a[s - 1] : 0);
    ((a[s] = e[s] / c), (o[s] = (i - (s > 1 ? e[s - 1] * o[s - 1] : 0)) / c));
  }
  for (let s = t - 2; s > 0; s--)
    n[s] = o[s] - (s < t - 2 ? a[s] * n[s + 1] : 0);
  return (s) => {
    let i = 0;
    for (; i < t - 2 && s > r[i + 1][0]; ) i++;
    let c = s - r[i][0],
      f = e[i];
    return Za(
      r[i][1] +
        c * ((r[i + 1][1] - r[i][1]) / f - (f * (2 * n[i] + n[i + 1])) / 6) +
        (c * c * n[i]) / 2 +
        (c ** 3 * (n[i + 1] - n[i])) / 6 / f,
      0,
      1,
    );
  };
}
function dl(r) {
  let t = r.lamp.uniforms,
    e = r.film,
    n = r.fine.amount,
    a = r.back.uniforms.uK.value.x,
    o = new Float32Array(1024),
    s = r.THREE,
    i = "",
    c = null,
    f = Qo;
  e.uniforms.tLut.value = new s.DataTexture(
    o,
    1024,
    1,
    s.RedFormat,
    s.FloatType,
  );
  let l = (h) => [
    Math.sin(h * Pe) * Math.cos(35 * Pe),
    Math.sin(35 * Pe),
    Math.cos(h * Pe) * Math.cos(35 * Pe),
  ];
  return {
    get now() {
      return f;
    },
    set(h) {
      f = h = { ...Qo, ...h };
      let u = h.el * Pe,
        m = Math.cos(u) / Math.hypot(jn[0], jn[2]),
        v = Math.tan(h.size * Pe),
        w = h.P0,
        p = h.el === Qo.el;
      ((Fe.dir = p ? jn.slice() : [jn[0] * m, Math.sin(u), jn[2] * m]),
        (Fe.size = h.size * Pe),
        (Fe.amount = 0.65 * h.key),
        (Fe.tint = [1 + 0.12 * w, 1, 1 - 0.2 * w]),
        (le.sun = h.az * Pe),
        (le.wall = h.wall));
      let d = r.inner;
      if (
        (d.near.uKeyCol.value.set(...Fe.tint).multiplyScalar(1.1 * h.flesh),
        d.same !== h.room && d.match(h.room),
        h.room
          ? d.key.value.set(...Fe.tint).multiplyScalar(Fe.amount)
          : d.key.value.copy(d.near.uKeyCol.value),
        (d.gloss.value = h.room ? 0.4 : 1),
        t.uKeyCol.value.set(...Fe.tint).multiplyScalar(Fe.amount),
        t.uLab.value.set((v * v) / 4, Math.sin(h.size * Pe), h.skin, h.cloth),
        (r.ground.material.uniforms.uW.value = h.floor),
        (r.fine.amount = Za(n * h.crease, 0, 1)),
        (r.occ.uniforms.uOpenAmt.value = Za(0.62 * h.crease, 0, 1)),
        (r.renderer.toneMappingExposure = h.exp),
        (r.back.uniforms.uK.value.x = h.pool ?? a),
        (e.k.dim = h.dim),
        (e.k.move = h.blur),
        (e.k.R0 = h.R0),
        (e.uniforms.uGrade.value = +(h.contrast !== 0)),
        (le.bow = h.bow),
        (le.mm = h.mm),
        (le.lens = h.mm ? (Ah * h.mm) / 12 : 1),
        h.contrast !== c)
      ) {
        c = h.contrast;
        let M = Fh(zh.map(([k, g]) => [k, Za(k + (g - k) * h.contrast, 0, 1)]));
        for (let k = 0; k < 1024; k++) o[k] = M(k / 1023);
        e.uniforms.tLut.value.needsUpdate = !0;
      }
      this.update();
    },
    update() {
      let h = f,
        u = (va + le.sun + (r.sun?.x ?? 0)) / Pe;
      t.uRim.value.set(...l(pl + 180 + h.side + u), h.back);
      let m = [h.fill, h.key, h.el, h.size, h.P0, h.back, h.side].join();
      m !== i &&
        ((i = m),
        r.room.$n(h.fill, { dir: l(pl + 180 + h.side), amount: h.back }));
    },
  };
}
var Oh = (r, t, e) => [
    1,
    t,
    e,
    r,
    r * t,
    t * e,
    3 * e * e - 1,
    r * e,
    r * r - t * t,
  ],
  Sh = [1, 1 / 3, 1 / 3, 1 / 3, 1 / 15, 1 / 15, 4 / 5, 1 / 15, 4 / 15],
  vl = () => ({
    uRoomK: { value: new Float32Array(9) },
    uRoomTurn: { value: [1, 0] },
  });
function ts(r, t, e, n, a) {
  a.fill(0);
  for (let o = 0; o < e; o++) {
    let s = ((o + 0.5) / e - 0.5) * Math.PI,
      i = Math.cos(s),
      c = (i * Math.PI) / 2 / t / e;
    for (let f = 0; f < t; f++) {
      let l = ((f + 0.5) / t - 0.5) * 2 * Math.PI,
        h = Oh(i * Math.cos(l), Math.sin(s), i * Math.sin(l)),
        u = r[n * (o * t + f)] * c;
      for (let m = 0; m < 9; m++) a[m] += (u * h[m]) / Sh[m];
    }
  }
}
var xl = `uniform float uRoomK[9]; uniform vec2 uRoomTurn;
vec3 roomDir( vec3 d ) { return vec3( uRoomTurn.x * d.x - uRoomTurn.y * d.z, d.y, uRoomTurn.y * d.x + uRoomTurn.x * d.z ); }
float roomSum( vec3 d, float a, float b ) { return uRoomK[0] + a * ( uRoomK[1] * d.y + uRoomK[2] * d.z + uRoomK[3] * d.x ) + b * ( uRoomK[4] * d.x * d.y + uRoomK[5] * d.y * d.z + uRoomK[6] * ( 3.0 * d.z * d.z - 1.0 ) + uRoomK[7] * d.x * d.z + uRoomK[8] * ( d.x * d.x - d.y * d.y ) ); }
float roomFrom( vec3 d ) { return clamp( roomSum( roomDir( d ), 1.0, 1.0 ), 0.05, 3.0 ); }
float roomOn( vec3 n ) { return max( roomSum( roomDir( n ), 2.0 / 3.0, 0.25 ), 0.2 ); }
`,
  gl = { F0: 0.028 },
  Ja = 50,
  _h = { k: 0.035, side: 0.6, keep: 0.955 };
function es(r, { Ne: t = null, fuzz: e = _h } = {}) {
  let n = r.onBeforeCompile,
    a = r.customProgramCacheKey;
  return (
    (r.onBeforeCompile = function (o, s) {
      (n?.call(this, o, s),
        t && (o.uniforms.uSlopeLoss = { value: t.table }),
        (o.fragmentShader = o.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
float fuzzK = 1.0;`,
          )
          .replace(
            "vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;",
            `vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
{ float white = dot( totalDiffuse / max( diffuseColor.rgb, vec3( 0.03 ) ), vec3( 0.3333 ) ), side = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ); totalDiffuse = totalDiffuse * mix( 1.0, ${e.keep.toFixed(3)}, fuzzK ) + white * ${e.k.toFixed(3)} * fuzzK * ( 1.0 + ${e.side.toFixed(2)} * side * side ); }`,
          )),
        (o.fragmentShader = o.fragmentShader
          .replace(
            "#include <envmap_physical_pars_fragment>",
            `#include <envmap_physical_pars_fragment>
${t ? `uniform float uSlopeLoss[${t.table.length}];` : ""}
`,
          )
          .replace(
            "#include <lights_fragment_begin>",
            `{ vec3 dx = dFdx( normal ), dy = dFdy( normal ); float a2 = pow2( pow2( material.roughness ) ), lost = min( 0.5 * ( dot( dx, dx ) + dot( dy, dy ) ), 0.18 );
${t ? `vec2 tx = vec2( textureSize( ${t.map}, 0 ) ), ux = dFdx( ${t.uv} ) * tx, uy = dFdy( ${t.uv} ) * tx; float lod = clamp( 0.5 * log2( max( max( dot( ux, ux ), dot( uy, uy ) ), 1e-6 ) ), 0.0, ${(t.table.length - 1).toFixed(1)} ); int l0 = int( lod ); lost += 2.0 * mix( uSlopeLoss[l0], uSlopeLoss[min( l0 + 1, ${t.table.length - 1} )], fract( lod ) );` : ""}
material.roughness = min( sqrt( sqrt( a2 + lost ) ), 1.0 ); }
#include <lights_fragment_begin>`,
          )));
    }),
    (r.customProgramCacheKey = function () {
      return "spec2 " + (t ? t.map : "") + (a ? a.call(this) : "");
    }),
    (r.needsUpdate = !0),
    r
  );
}
var Lh = `{ vec3 gv = normalize( vViewPosition ); float gp = 0.5 * ( length( dFdx( vViewPosition.xy ) ) + length( dFdy( vViewPosition.xy ) ) ), gn = 1.0 - clamp( dot( normal, gv ), 0.0, 1.0 ), gk = uGraze * smoothstep( 0.0004, 0.0022, gp ) * gn * gn;
  normal = normalize( normal + gk * gv ); skinNs = normalize( skinNs + gk * gv ); }
`,
  Ch = (
    r,
    t,
  ) => `{ float bn = dot( geometryNormal, geometryViewDir ), bo = nearOpen( vViewPosition.z )${r === "1.0" ? "" : ` * min( ${r}, 1.0 )`}, bs = uBackAmt * clamp( vWall, 0.0, 1.0 ) * bo * bo;${t ? " { float w = clamp( vUnder.w, 0.0, 1.0 ), z = clamp( vUnder.z / max( w, 0.001 ), 0.0, 1.0 ); bs *= mix( 1.0, z * z, w ); }" : ""}
iblIrradiance += PI * bs * uBackFill * max( 1.0 + dot( uBackSide, geometryNormal.xy ), 0.0 ) * ( 0.5 - 0.5 * bn ); radiance = mix( radiance, max( radiance, uBack ), bs * smoothstep( 0.0, 0.8, 1.0 - 2.0 * bn * bn ) ); }
`;
function kl(r) {
  return (
    (r.ShaderChunk.tonemapping_pars_fragment =
      r.ShaderChunk.tonemapping_pars_fragment.replace(
        "vec3 CustomToneMapping( vec3 color ) { return color; }",
        "vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float p = max( color.r, max( color.g, color.b ) ); if ( p < 0.8 ) return color; float d = 0.2, n = 1.0 - d * d / ( p + d - 0.8 ); color *= n / p; float g = 1.0 - 1.0 / ( 0.15 * ( p - n ) + 1.0 ); return mix( color, vec3( n ), g ); }",
      )),
    r.CustomToneMapping
  );
}
var ns = [0.688, 0.22, 0.307, -0.016, 0.007, 0.118, 0.002, 0.029, 0.03];
var O2 = [1, 1 / 3, 1 / 3, 1 / 3, 1 / 15, 1 / 15, 4 / 5, 1 / 15, 4 / 15],
  S2 = [1, 2 / 3, 2 / 3, 2 / 3, 0.25, 0.25, 0.25, 0.25, 0.25],
  Al = `float roomAt( vec3 n ) { return dot( vec3( 1.0, n.yz ), vec3( ${ns.slice(0, 3)} ) ) + dot( vec3( n.x, n.x * n.y, n.y * n.z ), vec3( ${ns.slice(3, 6)} ) ) + dot( vec3( 3.0 * n.z * n.z - 1.0, n.x * n.z, n.x * n.x - n.y * n.y ), vec3( ${ns.slice(6)} ) ); }`;
function zl(r, t, e, n) {
  t.background = new r.Color(10591138);
  let { w: a, h: o } = ei,
    s = vl(),
    i = (F) => {
      let O = new r.DataTexture(F, a, o, r.RGBAFormat, r.FloatType);
      return (
        (O.mapping = r.EquirectangularReflectionMapping),
        (O.magFilter = O.minFilter = r.LinearFilter),
        (O.wrapS = r.RepeatWrapping),
        O
      );
    },
    c = new r.PMREMGenerator(e),
    f = [0, 1].map(() => {
      let F = new Float32Array(4 * a * o).fill(1);
      return { px: F, tx: i(F), target: null };
    }),
    l = [];
  (f.forEach((F, O) => {
    let z = O ? n : xa(n, a, o, Fe.amount);
    for (let S = 0; S < a * o; S++)
      for (let _ = 0; _ < 3; _++) F.px[4 * S + _] = z[3 * S + _];
    ((F.tx.needsUpdate = !0), (F.target = c.fromEquirectangular(F.tx)));
  }),
    ts(f[1].px, a, o, 4, s.uRoomK.value),
    (t.environment = f[0].target.texture));
  let h = 32,
    u = 16,
    m = new Float32Array(7 * h * u),
    v = () => {
      for (let F = 0, O = 0; F < u; F++)
        for (let z = 0; z < h; z++, O += 7) {
          let S = ((F + 0.5) / u - 0.5) * Math.PI,
            _ = ((z + 0.5) / h - 0.5) * 2 * Math.PI,
            L = Math.cos(S),
            D = a / h,
            U = o / u;
          ((m[O] = L * Math.cos(_)),
            (m[O + 1] = Math.sin(S)),
            (m[O + 2] = L * Math.sin(_)),
            (m[O + 3] = (L * 2 * Math.PI) / (h * u)),
            (m[O + 4] = m[O + 5] = m[O + 6] = 0));
          for (let I = 0; I < U; I++)
            for (let V = 0; V < D; V++)
              for (let B = 0; B < 3; B++)
                m[O + 4 + B] +=
                  f[1].px[4 * ((F * U + I) * a + z * D + V) + B] / (D * U);
        }
    };
  v();
  let w = (F, O, z, S) => {
      let _ = 0,
        L = 0,
        D = 0,
        U = 0,
        I = 0;
      for (let V = 0; V < m.length; V += 7) {
        let B = m[V],
          W = m[V + 1],
          H = m[V + 2],
          t0 = B * O.x + W * O.y + H * O.z;
        if (t0 <= 0) continue;
        let e0 = 0.7 + 0.3 * t0,
          o0 = Math.max(e0 * F.g - m[V + 5], 0);
        if (!o0) continue;
        let X = (B * z.x + W * z.y + H * z.z) * m[V + 3],
          Y = (B * S.x + W * S.y + H * S.z) * m[V + 3],
          n0 = (Math.abs(X) + Math.abs(Y)) / 2;
        ((_ += n0 * Math.max(e0 * F.r - m[V + 4], 0)),
          (L += n0 * o0),
          (D += n0 * Math.max(e0 * F.b - m[V + 6], 0)),
          (U += X * o0),
          (I += Y * o0));
      }
      return [_, L, D, L ? U / L : 0, L ? I / L : 0];
    },
    p = new r.DirectionalLight(16775926, 1.5);
  ((p.visible = !1), t.add(p, p.target));
  let d = new r.Mesh(new r.PlaneGeometry(60, 60).rotateX(-Math.PI / 2));
  ((d.visible = !1), t.add(d));
  let M = new r.ShaderMaterial({
    uniforms: { uC: { value: new r.Color(8288640) }, uFar: { value: 1 } },
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1,
    vertexShader:
      "varying vec3 vP; void main() { vec4 p = modelMatrix * vec4( position, 1.0 ); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",
    fragmentShader: `uniform vec3 uC; uniform float uFar; varying vec3 vP;
void main() { vec2 p = vP.xz, w = max( fwidth( p ), 1e-5 ), g = abs( fract( p + 0.5 ) - 0.5 ), l = ( 1.0 - smoothstep( 0.5, 1.5, g / w ) ) * min( 0.006 / w, 1.0 ); gl_FragColor = vec4( uC, max( l.x, l.y ) * smoothstep( 10.0, 4.0, distance( vP, cameraPosition ) / uFar ) );
#include <colorspace_fragment>
}`,
  });
  M.color = M.uniforms.uC.value;
  let k = new r.Mesh(new r.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), M);
  ((k.position.y = 0.001), t.add(k));
  let g = null,
    A = 0,
    x = 0,
    b = (F) => {
      if (((x = F), !A)) {
        A = 1;
        let O = f[1].px.slice();
        for (let S = 0; S < 4 * a * o; S += 4) {
          let _ = 0.2126 * O[S] + 0.7152 * O[S + 1] + 0.0722 * O[S + 2],
            L = Math.min(Math.max((_ - 1.2) / 1.8, 0), 1),
            D = F + (1 - F) * L * L * (3 - 2 * L);
          for (let U = 0; U < 3; U++) O[S + U] *= D;
        }
        let z = i(O);
        ((z.needsUpdate = !0), (g = c.fromEquirectangular(z, g)), z.dispose());
      }
      return g.texture;
    };
  return {
    key: p,
    floor: d,
    grid: k,
    lit: s,
    gap: w,
    dim: b,
    $n(F, O, z = n, S = 0) {
      let _ = z.map((L) => L * F);
      if (S) {
        let L = _.slice(),
          D = ((((S / 360) * a) % a) + a) % a,
          U = Math.floor(D),
          I = D - U;
        for (let V = 0; V < o; V++)
          for (let B = 0; B < a; B++)
            for (let W = 0; W < 3; W++)
              _[3 * (V * a + B) + W] =
                L[3 * (V * a + ((B + U) % a)) + W] * (1 - I) +
                L[3 * (V * a + ((B + U + 1) % a)) + W] * I;
      }
      (f.forEach((L, D) => {
        let U = D ? _ : xa(_, a, o, Fe.amount);
        !D &&
          O.amount > 0 &&
          (U = xa(U, a, o, O.amount, O.dir, 0.2, [1, 1, 1]));
        for (let I = 0; I < a * o; I++)
          for (let V = 0; V < 3; V++) L.px[4 * I + V] = U[3 * I + V];
        ((L.tx.needsUpdate = !0), c.fromEquirectangular(L.tx, L.target));
      }),
        ts(f[1].px, a, o, 4, s.uRoomK.value),
        v(),
        g && ((A = 0), b(x)));
    },
    far(F) {
      M.uniforms.uFar.value = Math.max(1, F / 5);
    },
    use(F) {
      return ((F.envMap = f[1].target.texture), l.push(F), F);
    },
    drop(F) {
      let O = l.indexOf(F);
      O >= 0 && l.splice(O, 1);
    },
    turn(F) {
      t.environmentRotation.y = F;
      for (let D of l) D.envMapRotation.y = F;
      let [O, z, S] = Fe.dir,
        _ = Math.cos(F),
        L = Math.sin(F);
      return ((s.uRoomTurn.value = [_, L]), [O * _ + S * L, z, S * _ - O * L]);
    },
  };
}
var Gn = [0.78, 0.62, 0.5],
  Uh = 0.4,
  wo = { wide: 0.62, near: 0.45, fold: 0.5, inner: 0.7 },
  qh = 2.2,
  yl = { rough: 0.3, F0: 0.045 },
  Dh = [-0.772, 0.621, 1.151],
  Zo = { mean: 0.085, at: 0.15, share: 0.6, edge: 0.4 },
  Ih = 1.25,
  Ye = {
    ie: 0.6,
    shade: 2,
    rms: 0.089,
    far: 0.7,
    pt: [
      [37, 48],
      [60, 64],
      [50, 54],
    ],
    arm: [0.75, 1.2],
    leg: 1.1,
  },
  os = (r, t) =>
    `vec3( ${Ye.pt[r].map((e) => e.toFixed(1)).join(", ")}, ${t} )`,
  $h = `{ vec3 part = vNormalMapUv.y > 0.6 ? ${os(0, `mix( ${Ye.arm.map((r) => r.toFixed(2)).join(", ")}, smoothstep( 0.7, 0.88, vNormalMapUv.y ) )`)} : vNormalMapUv.x > 0.5 ? ${os(1, Ye.leg.toFixed(2))} : ${os(2, "1.0")}; vec2 q = vNormalMapUv * part.xy, qx = dFdx( q ), qy = dFdy( q ); float mm = 500.0 * ( length( dFdx( vViewPosition.xy ) ) + length( dFdy( vViewPosition.xy ) ) );
if ( uGrain > 0.0 && mm < ${Ye.far.toFixed(2)} ) { float k = uGrain * part.z * ( 0.4 + 0.6 * min( vFold, 1.4 ) ) * ( 1.0 - smoothstep( 0.5, ${Ye.far.toFixed(2)}, mm ) ); vec3 g = ( textureGrad( tGrain, q, qx, qy ).xyz * 255.0 - 128.0 ) / 127.0 * k;
  normal = normalize( normal + ${(Ye.ie / 4).toFixed(3)} * ( normalize( tbn[0] ) * g.x + normalize( tbn[1] ) * g.y ) ); diffuseColor.rgb *= exp( ${(Ye.shade / 24).toFixed(4)} * g.z * vec3( -0.29, -1.0, -1.5 ) );
  k *= ${(Ye.ie * Ye.rms).toFixed(4)}; float r4 = pow4( roughnessFactor ); roughnessFactor = sqrt( sqrt( max( r4 - k * k / ( 1.0 + pow( mm / 0.28, 2.6 ) ), 0.3 * r4 ) ) ); } }`,
  Bh = `
vec3 gFree = skinOpen( cavW, cavity / cavW ) / max( skinOpen( vOcc * cavW, cavity / cavW ), vec3( 0.02 ) );`,
  as = (r) => `vec3( ${r.map((t) => t.toFixed(3)).join(", ")} )`,
  Ph = `
float seamK = smoothstep( 0.3, 0.75, vNeck ), bare = clamp( vBare, 0.0, 1.3 ); bare *= min( nearOpen( vViewPosition.z ) / clamp( bare, 0.02, 1.0 ), 1.0 ); vec3 seamW; { vec3 g = skinOpen( mix( mix( 1.0, bare, uOpenAmt ), bare, 0.5 ), 1.0 ); g = min( g * ( 1.0 - ${as(Ln)} ) / ( 1.0 - ${as(Ln)} * min( g, 1.0 ) ), g ); seamW = reflectedLight.indirectDiffuse * gFree * g / ( 1.0 - ${as(Gn)} * clamp( 1.0 - g, 0.0, 1.0 ) ); } open = mix( open, bare, seamK );`,
  Fl = `{ vec2 q = vMapUv * vec2( 15.0, 16.0 ), qx = dFdx( q ), qy = dFdy( q ); float mm = 500.0 * ( length( dFdx( vViewPosition.xy ) ) + length( dFdy( vViewPosition.xy ) ) ), k = uGrain * 0.4 * smoothstep( 0.02, 0.35, vNeck ) * ( 1.0 - smoothstep( 0.5, ${Ye.far.toFixed(2)}, mm ) );
if ( k > 0.0 ) { vec3 g = ( textureGrad( tGrain, q, qx, qy ).xyz * 255.0 - 128.0 ) / 127.0 * k; normal = normalize( normal + ${(Ye.ie / 4).toFixed(3)} * ( normalize( T ) * g.x + normalize( B ) * g.y ) * faceDirection ); diffuseColor.rgb *= exp( ${(Ye.shade / 24).toFixed(4)} * g.z * vec3( -0.29, -1.0, -1.5 ) ); } }`;
function Ol(r, t, e, n = null) {
  let o = [
      ["knee", 0.12],
      ["elbow", 0.09],
      ["arm", 0.24],
      ["hand", 0.22],
      ["foot", 0.24],
    ],
    s = t.rig.nV,
    i = t.rig.b.rest,
    c = t.draw.src,
    f = new Float32Array(s),
    l = new Uint8Array(s).fill(128),
    h = t.sum,
    u = (z) => h[4 * z] ** 2 + h[4 * z + 1] ** 2 + h[4 * z + 2] ** 2;
  (t.P.set(i), t.normals());
  for (let z = 0; z < s; z++) f[z] = 1 / Math.max(u(z), 1e-20);
  let m = o.flatMap(([z, S]) =>
      ["left_", "right_"].map((_) => [t.J[t.index[_ + z]], S * S]),
    ),
    v = Uint32Array.from({ length: c.length }, (z, S) => S).filter((z) => {
      let S = 3 * c[z];
      return m.some(
        ([_, L]) =>
          (i[S] - _[0]) ** 2 + (i[S + 1] - _[1]) ** 2 + (i[S + 2] - _[2]) ** 2 <
          L,
      );
    }),
    { room: w } = t,
    p = new r.BufferAttribute(
      w.put(Uint8Array, c.length).fill(128),
      1,
      !0,
    ).setUsage(r.DynamicDrawUsage),
    d = w.put(
      Uint32Array,
      Uint32Array.from(v, (z) => c[z]),
    ),
    M = w.put(Uint32Array, v),
    k = w.put(
      Float32Array,
      Float32Array.from(d, (z) => f[z]),
    ),
    g = (z) => ((z = Math.min(Math.max(z, 0), 1)), z * z * (3 - 2 * z)),
    A = [
      ["elbow", "arm", "hand", 0.09, 60],
      ["knee", "leg", "foot", 0.12, 75],
    ].flatMap(([z, S, _, L, D]) =>
      ["left_", "right_"].map((U) => {
        let [I, V, B] = [z, S, _].map((G) => t.index[U + G]),
          W = t.J[I],
          H = $.U($.sub(t.J[V], W)),
          t0 = $.U($.sub(t.J[B], W)),
          e0 = $.U($.sub(t0, H)),
          o0 = $.add(H, t0),
          X =
            Math.hypot(...o0) > 0.12
              ? $.U(o0.map((G) => -G))
              : [0, 0, z === "knee" ? 1 : -1],
          Y = [],
          n0 = [];
        return (
          v.forEach((G, J) => {
            let a0 = 3 * d[J],
              c0 = [i[a0] - W[0], i[a0 + 1] - W[1], i[a0 + 2] - W[2]],
              m0 = Math.hypot(...c0);
            if (m0 > L) return;
            let d0 = $.dot(c0, e0),
              tt = $.U(c0.map((i0, K0) => i0 - d0 * e0[K0])),
              X0 = g($.dot(tt, X) / 0.6) * g((1 - m0 / L) / 0.3);
            X0 > 0.01 && (Y.push(J), n0.push(X0));
          }),
          {
            j: I,
            u: V,
            v: B,
            id: Uint32Array.from(Y),
            w: Float32Array.from(n0),
            Kn: $.dot(H, t0),
            flat: (D * Math.PI) / 180,
            k: 1,
          }
        );
      }),
    ),
    x = (z) => Math.acos(Math.min(Math.max(-z, -1), 1)),
    b = { a: p, on: v, at: d, who: M, ut: k },
    y = t.low && {
      n: t.low.src.length,
      ut:
        (t.P.set(i),
        t.low.sums(),
        Float32Array.from(t.low.src, (z) => 1 / Math.max(u(z), 1e-20))),
    },
    F = () => {
      let z = t.low,
        S = new Map();
      v.forEach((D, U) => {
        z.at[D] >= 0 && S.set(U, 0);
      });
      let _ = [...S.keys()];
      _.forEach((D, U) => S.set(D, U));
      let L = _.map((D) => z.at[v[D]]);
      for (let D of A) {
        let U = [],
          I = [];
        (D.id.forEach((V, B) => {
          S.has(V) && (U.push(S.get(V)), I.push(D.w[B]));
        }),
          (D.far = { id: U, w: I }));
      }
      return {
        a: new r.BufferAttribute(
          w.put(
            Uint8Array,
            Uint8Array.from(z.tt, (D) => p.array[D]),
          ),
          1,
          !0,
        ).setUsage(r.DynamicDrawUsage),
        on: Uint32Array.from(L),
        at: w.put(
          Uint32Array,
          L.map((D) => z.src[D]),
        ),
        who: w.put(Uint32Array, L),
        ut: w.put(
          Float32Array,
          L.map((D) => y.ut[D]),
        ),
      };
    };
  ((e.anisotropy = 8),
    n && ((n.wrapS = n.wrapT = r.RepeatWrapping), (n.anisotropy = 8)));
  let O = { tGrain: { value: n }, uGrain: { value: 1 } };
  return {
    fine: O,
    attach(z) {
      z.setAttribute("aFold", p);
    },
    calm(z, S) {
      for (let _ = 0; _ < c.length; _++) {
        let L = 3 * c[_],
          D = 1;
        for (let U of z)
          D = Math.min(
            D,
            (i[L] - i[3 * U]) ** 2 +
              (i[L + 1] - i[3 * U + 1]) ** 2 +
              (i[L + 2] - i[3 * U + 2]) ** 2,
          );
        D < S * S && (p.array[_] = Math.round(128 * g(Math.sqrt(D) / S)));
      }
      p.needsUpdate = !0;
    },
    get low() {
      return (this.t0 ??= F());
    },
    update() {
      let z = t.far ? this.low : null,
        S = z ? z.a : b.a,
        _ = z ? z.on : b.on,
        L = z ? z.at : b.at,
        D = z ? z.who : b.who,
        U = z ? z.ut : b.ut,
        I = S.array;
      w.f.crease(
        _.length,
        L.byteOffset,
        D.byteOffset,
        U.byteOffset,
        h.byteOffset,
        0.12,
        I.byteOffset,
      );
      for (let V of A) {
        let B = t.pos[V.j],
          W =
            x($.dot($.U($.sub(t.pos[V.u], B)), $.U($.sub(t.pos[V.v], B)))) -
            x(V.Kn);
        V.k = 128 * Math.sqrt(Math.min(Math.max(1 - W / V.flat, 0), 1));
        let H = z ? V.far.id : V.id,
          t0 = z ? V.far.w : V.w;
        for (let e0 = 0; e0 < H.length; e0++) {
          let o0 = _[H[e0]];
          I[o0] += (V.k - I[o0]) * t0[e0];
        }
      }
      S.needsUpdate = !0;
    },
    ht(z, S = e, _ = !!n && S === e) {
      let L = S,
        D = z.onBeforeCompile,
        U = z.customProgramCacheKey();
      return (
        (L.anisotropy = 8),
        (z.normalMap = L),
        (z.onBeforeCompile = (I, V) => {
          (D.call(z, I, V),
            _ && Object.assign(I.uniforms, O),
            (I.vertexShader = I.vertexShader
              .replace(
                "#include <common>",
                `#include <common>
attribute float aFold, aNail; varying float vFold, vNail;`,
              )
              .replace(
                "#include <begin_vertex>",
                `#include <begin_vertex>
vFold = aFold * 1.9922; vNail = aNail;`,
              )),
            (I.fragmentShader = I.fragmentShader
              .replace(
                "#include <common>",
                `#include <common>
${_ ? "uniform sampler2D tGrain; uniform float uGrain; " : ""}varying float vFold, vNail; float gPit = 1.0, gWide = 1.0;`,
              )
              .replace(
                "#include <roughnessmap_fragment>",
                `#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, ${yl.rough}, vNail );`,
              )
              .replace(
                "#include <normal_fragment_maps>",
                `{ vec2 du = dFdx( vNormalMapUv ) * ${L.image.width.toFixed(1)}, dv = dFdy( vNormalMapUv ) * ${L.image.width.toFixed(1)}; float wrap = min( vFold, 1.0 );
vec3 r = texture2D( normalMap, vNormalMapUv ).xyz, w = textureLod( normalMap, vNormalMapUv, max( 0.5 * log2( max( max( dot( du, du ), dot( dv, dv ) ), 1e-6 ) ), ${qh.toFixed(2)} ) ).xyz;
skinNs = normalize( tbn * vec3( ( w.xy * 255.0 - 128.0 ) / 127.0 * vFold, 1.0 ) ); normal = normalize( tbn * vec3( ( r.xy * 255.0 - 128.0 ) / 127.0 * vFold, 1.0 ) );
gWide = 1.0 - ( 1.0 - w.z ) * wrap; gPit = ( 1.0 - ( 1.0 - r.z ) * wrap ) / max( gWide, 0.05 ); }${
                  _
                    ? `
` + $h
                    : ""
                }`,
              )
              .replace(
                /reflectedLight\.indirectDiffuse \*= max\( vec3\( o \)[^;]*;/,
                "reflectedLight.indirectDiffuse *= skinOpen( mix( o, open * face, 0.5 ) * gWide, gPit ); o *= gWide * gPit;",
              )
              .replace(
                "#include <map_fragment>",
                `#include <map_fragment>
diffuseColor.rgb *= ${Ih.toFixed(3)}; float gloss = ${Zo.share} * ( dot( diffuseColor.rgb, vec3( ${Dh.join(", ")} ) ) - ${Zo.at} ); gloss = ${(gl.F0 / Zo.mean).toFixed(4)} * min( ${Zo.mean} * exp( min( gloss, 0.0 ) / ${Zo.mean} ) + max( gloss, 0.0 ), 0.17 ); diffuseColor.rgb = max( diffuseColor.rgb - gloss, 0.0 );`,
              )
              .replace(
                "#include <lights_physical_fragment>",
                `#include <lights_physical_fragment>
gloss = mix( gloss, ${yl.F0}, vNail ); material.specularColor = material.specularColorBlended = vec3( gloss ); material.specularF90 = min( gloss * ${Ja.toFixed(1)}, 1.0 );`,
              )));
        }),
        (z.customProgramCacheKey = () =>
          (_ ? "fold4 " : "fold3 ") + L.image.width + U),
        z
      );
    },
  };
}
var wl = [0.29, 0.285, 0.34],
  bl = [1.333, -6.667],
  Wh = (r, t) =>
    t.va !== void 0
      ? [1, 0]
      : ({
          spine_1: [1, 0],
          hips: [1, 0],
          left_leg: bl,
          right_leg: bl,
          spine_3: [t.a[1] > 1.2 ? 0.4 : 1, 0],
        }[r] ?? [0, 0]),
  Ml = (r) => `vec3( ${r.map((t) => t.toFixed(3)).join(", ")} )`,
  rs = (r, t, e, n) => `
${xl}uniform vec4 uCapA[${r}], uCapB[${r}];
${
  t
    ? `uniform vec2 uWorn[${r}]; varying float vCloth; vec2 shut = vec2( 1e-3, 0.0 );
`
    : ""
}${
    e
      ? `float openRaw = 1.0;
`
      : ""
  }${
    n
      ? `varying float vWall; vec3 wallN = vec3( 0.0 ); float wallOpen = 1.0;
`
      : ""
  }float openAs( vec3 p, vec3 n, float room ) {
  float v = 1.0, on = roomOn( n );
  for ( int i = 0; i < ${r}; i ++ ) {
    vec3 a = uCapA[ i ].xyz - p, w = uCapB[ i ].xyz - uCapA[ i ].xyz; float L = max( length( w ), 1e-5 ); w /= L;
    float s0 = dot( a, w ), s1 = s0 + L, l = length( a + clamp( - s0, 0.0, L ) * w ), h = clamp( - s0 + 0.6 * l * dot( w, n ), 0.0, L );
    vec3 q = a + h * w; float m = max( length( q ), 1e-5 ), s = min( mix( uCapA[ i ].w, uCapB[ i ].w, h / L ) / m, 1.0 ), c = dot( q, n ) / m;
    c = c >= s ? c : c <= - s ? 0.0 : ( c + s ) * ( c + s ) / ( 4.0 * s );
    float e = 0.5 * ( s1 * inversesqrt( l * l + s1 * s1 + 1e-9 ) - s0 * inversesqrt( l * l + s0 * s0 + 1e-9 ) );
    float b = c * s * ( s + ( 1.0 - s ) * e );${e ? " openRaw *= max( 1.0 - b, 0.03 );" : ""}${n ? " { float k = dot( q, wallN ) / m; k = k >= s ? k : k <= - s ? 0.0 : ( k + s ) * ( k + s ) / ( 4.0 * s ); wallOpen *= max( 1.0 - k * s * ( s + ( 1.0 - s ) * e ), 0.03 ); }" : ""} b *= room > 0.5 ? roomFrom( q / m ) / on : 1.0; v *= max( 1.0 - b, 0.03 );${
      t
        ? `
    shut += b * vec2( 1.0, clamp( uWorn[ i ].x + uWorn[ i ].y * h / L, 0.0, 1.0 ) );`
        : ""
    }
  }
  return v;
}
float openTo( vec3 p, vec3 n ) { return openAs( p, n, 0.0 ); }
`;
function Sl(r, t, e, n = null) {
  let a = t.rig.occ,
    o = a.length,
    s = new Float32Array(4 * o).fill(1),
    i = new Float32Array(4 * o).fill(1),
    c = {
      uCapA: { value: s },
      uCapB: { value: i },
      uOpenAmt: { value: wo.wide },
      uInner: { value: wo.inner },
      uFoldAmt: { value: wo.fold },
      uGraze: { value: 0.7 },
      uBack: { value: new r.Color() },
      uBackFill: { value: new r.Vector3() },
      uBackSide: { value: new r.Vector2() },
      uBackAmt: { value: 0 },
      uWorn: {
        value: Float32Array.from(a.flatMap((k) => Wh(t.rig.names[k.bone], k))),
      },
      ...e,
    },
    f = t.rig.b.occ,
    l = t.rig.b.rest,
    h = (k, g) => [k[3 * g], k[3 * g + 1], k[3 * g + 2]],
    u = (k) => {
      let g = Math.hypot(...k) || 1;
      return k.map((A) => A / g);
    },
    m = new Map(),
    v = (k, [g, A, x]) => {
      let b = h(k, g),
        y = u($.sub(h(k, A), b)),
        F = u($.cross(y, $.sub(h(k, x), b)));
      return [y, $.cross(F, y), F];
    },
    w = (k, g) => {
      let A = k + "," + g;
      if (m.has(A)) return m.get(A);
      let x = h(l, k),
        b = [];
      for (let L = 0; L < t.rig.nC; L++) {
        let D = $.sub(h(l, L), x),
          U = Math.hypot(...D);
        U > 0.011 && U < 0.019 && b.push([L, D.map((I) => I / U)]);
      }
      let [y, F] = b[0],
        O = y,
        z = 2;
      for (let [L, D] of b) {
        let U = Math.abs($.dot(F, D));
        U < z && ((z = U), (O = L));
      }
      let S = { t: [k, y, O], a: null },
        _ = $.sub(g, x);
      return ((S.a = v(l, S.t).map((L) => $.dot(L, _))), m.set(A, S), S);
    },
    p = (k, g, A, x, b, y) => {
      let F;
      if (y === void 0) F = $.add(t.pos[A], q.O(t.G[A], $.sub(x, t.J[A])));
      else {
        let O = w(y, x),
          z = v(t.P, O.t);
        F = h(t.P, y).map(
          (S, _) => S + O.a[0] * z[0][_] + O.a[1] * z[1][_] + O.a[2] * z[2][_],
        );
      }
      ((k[g] = F[0]), (k[g + 1] = F[1]), (k[g + 2] = F[2]), (k[g + 3] = b));
    },
    d = new r.Color(),
    M = new r.Mesh(
      new r.PlaneGeometry(2.8, 2.8).rotateX(-Math.PI / 2),
      new r.ShaderMaterial({
        uniforms: { ...c, uBg: { value: d } },
        depthWrite: !1,
        transparent: !0,
        toneMapped: !1,
        blending: r.CustomBlending,
        blendSrc: r.ZeroFactor,
        blendDst: r.SrcColorFactor,
        vertexShader:
          "varying vec3 vP; varying vec2 vE; void main() { vE = uv * 2.0 - 1.0; vec4 p = modelMatrix * vec4( position, 1.0 ); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",
        fragmentShader: `uniform vec3 uBg; varying vec3 vP; varying vec2 vE;${rs(o)}void main() { float t = max( 0.7 - 0.7 * openTo( vec3( vP.x, 0.0, vP.z ), vec3( 0.0, 1.0, 0.0 ) ) - 0.12, 0.0 ), r = length( vE ); gl_FragColor = vec4( ( 1.0 - t * t / ( t + 0.06 ) * vec3( 1.0, 1.03, 1.03 ) ), 1.0 );
#include <colorspace_fragment>
}`,
      }),
    );
  return (
    (M.position.y = 5e-4),
    (M.frustumCulled = !1),
    (M.renderOrder = -1),
    (M.onBeforeRender = (k, g) => {
      g.background?.isColor && d.copy(g.background);
    }),
    {
      foot: M,
      uniforms: c,
      Nn: rs(o),
      update() {
        (a.forEach((k, g) => {
          (p(s, 4 * g, k.bone, k.a, k.ra, k.va),
            p(i, 4 * g, k.bone, k.b, k.rb, k.vb));
        }),
          (M.position.x = t.pos[0][0]),
          (M.position.z = t.pos[0][2]));
      },
      behind(k, g) {
        if (((c.uBackAmt.value = g && n ? le.wall : 0), !c.uBackAmt.value))
          return;
        let A = k.matrixWorld.elements,
          [x, b] = e.uRoomTurn.value,
          y = (O, z) => ({
            x: z * (x * A[O] - b * A[O + 2]),
            y: z * A[O + 1],
            z: z * (b * A[O] + x * A[O + 2]),
          }),
          F = n(g, y(8, -1), y(0, 1), y(4, 1));
        (c.uBack.value.copy(g).multiplyScalar(0.93),
          c.uBackFill.value.set(F[0], F[1], F[2]),
          c.uBackSide.value.set(F[3], F[4]));
      },
      attach(k, g, A) {
        let x = A
          ? new Float32Array(2 * g.length)
          : new Uint8Array(2 * g.length);
        for (let b = 0; b < g.length; b++) {
          let y = A ? A[b] : 1;
          ((x[2 * b] = f[2 * g[b]] * y),
            (x[2 * b + 1] = (f[2 * g[b] + 1] - 128) * y + 128));
        }
        k.setAttribute("aOpen", new r.BufferAttribute(x, 2));
      },
      rest() {
        let k = t.shape,
          g = new Float32Array(k.length),
          A = new Float32Array(k.length / 3),
          x = new Float64Array(9 * o);
        (Fa(k, t.tri, g),
          a.forEach((b, y) => {
            let F = $.sub(b.b, b.a),
              O = Math.max(Math.hypot(...F), 1e-5);
            x.set([...b.a, ...F.map((z) => z / O), O, b.ra, b.rb], 9 * y);
          }));
        for (let b = 0; b < A.length; b++) {
          let y = k[3 * b],
            F = k[3 * b + 1],
            O = k[3 * b + 2],
            z = g[3 * b],
            S = g[3 * b + 1],
            _ = g[3 * b + 2],
            L = 1;
          for (let D = 0; D < x.length; D += 9) {
            let U = x[D] - y,
              I = x[D + 1] - F,
              V = x[D + 2] - O,
              B = x[D + 3],
              W = x[D + 4],
              H = x[D + 5],
              t0 = x[D + 6],
              e0 = U * B + I * W + V * H,
              o0 = e0 + t0,
              X = Math.min(Math.max(-e0, 0), t0),
              Y = U + B * X,
              n0 = I + W * X,
              G = V + H * X,
              J = Y * Y + n0 * n0 + G * G,
              a0 = Math.min(
                Math.max(-e0 + 0.6 * Math.sqrt(J) * (B * z + W * S + H * _), 0),
                t0,
              ),
              c0 = U + B * a0,
              m0 = I + W * a0,
              d0 = V + H * a0,
              tt = Math.max(Math.sqrt(c0 * c0 + m0 * m0 + d0 * d0), 1e-5),
              X0 = Math.min(
                (x[D + 7] + ((x[D + 8] - x[D + 7]) * a0) / t0) / tt,
                1,
              ),
              i0 = (c0 * z + m0 * S + d0 * _) / tt;
            if (i0 <= -X0) continue;
            i0 < X0 && (i0 = (i0 + X0) ** 2 / (4 * X0));
            let K0 =
              0.5 *
              (o0 / Math.sqrt(J + o0 * o0 + 1e-9) -
                e0 / Math.sqrt(J + e0 * e0 + 1e-9));
            L *= Math.max(1 - i0 * X0 * (X0 + (1 - X0) * K0), 0.03);
          }
          A[b] = Math.min(
            Math.max(f[2 * b] * 0.01 * L + (f[2 * b + 1] - 128) * 0.005, 0.05),
            1,
          );
        }
        return A;
      },
      Wn(k) {
        let g = k.attributes.position.array,
          A = t.P,
          x = 0.02,
          b = (O, z, S) =>
            (Math.floor(O / x) + 512) * 1048576 +
            (Math.floor(z / x) + 512) * 1024 +
            Math.floor(S / x) +
            512,
          y = new Map(),
          F = new Uint32Array(g.length / 3);
        for (let O = 0; O < A.length; O += 3) {
          let z = b(A[O], A[O + 1], A[O + 2]),
            S = y.get(z);
          S ? S.push(O) : y.set(z, [O]);
        }
        for (let O = 0; O < F.length; O++) {
          let z = 1e9,
            S = 0,
            [_, L, D] = g.subarray(3 * O, 3 * O + 3);
          for (let U = 1; U < 4 && z > (U - 1) * (U - 1) * x * x; U++)
            for (let I = -U; I <= U; I++)
              for (let V = -U; V <= U; V++)
                for (let B = -U; B <= U; B++)
                  if (
                    !(
                      U > 1 &&
                      Math.max(Math.abs(I), Math.abs(V), Math.abs(B)) < U
                    )
                  )
                    for (let W of y.get(b(_ + I * x, L + V * x, D + B * x)) ??
                      []) {
                      let H =
                        (A[W] - _) ** 2 +
                        (A[W + 1] - L) ** 2 +
                        (A[W + 2] - D) ** 2;
                      H < z && ((z = H), (S = W / 3));
                    }
          F[O] = S;
        }
        this.attach(k, F);
      },
      ht(
        k,
        { near: g = null, own: A = "1.0", skin: x = !1, under: b = null } = {},
      ) {
        let y = k.onBeforeCompile,
          F = k.customProgramCacheKey(),
          O =
            g &&
            (x
              ? [Gn, wl, "vCloth"]
              : A === "cOpen"
                ? [wl, Gn, "1.0 - vCloth"]
                : null);
        return (
          (k.onBeforeCompile = (z, S) => {
            (y.call(k, z, S),
              Object.assign(z.uniforms, c, g, b?.uniforms),
              (z.fragmentShader = z.fragmentShader.replace(
                "vec2 o = 1. - texture2D(foldOpen, vPlace).rg,",
                "vec2 o = uFoldAmt * (1. - texture2D(foldOpen, vPlace).rg),",
              )),
              (z.vertexShader = z.vertexShader
                .replace(
                  "#include <common>",
                  `#include <common>
attribute vec2 aOpen; varying float vOpen;${A === "vOcc" ? " attribute vec2 aNeck; varying float vNeck, vBare;" : ""}${rs(o, O, !!b, !!g)}${b ? fl : ""}`,
                )
                .replace(
                  "#include <begin_vertex>",
                  `#include <begin_vertex>
` +
                    (A === "vOcc" ? "vNeck = aNeck.x;" : "") +
                    "{ vec3 p = ( modelMatrix * vec4( position, 1.0 ) ).xyz, wn = normalize( mat3( modelMatrix ) * normal );" +
                    (g
                      ? ` wallN = normalize( wn - 0.64 * normalize( cameraPosition - p ) );
`
                      : "") +
                    " float all = aOpen.x * 0.01 * openAs( p, wn, 1.0 ) + ( aOpen.y - 128.0 ) * 0.005; vOpen = clamp( all, - 1.0, 1.3 );" +
                    (g ? " vWall = wallOpen * wallOpen;" : "") +
                    (A === "vOcc"
                      ? " vBare = clamp( all / aNeck.y, - 1.0, 1.3 );"
                      : "") +
                    (O ? " vCloth = shut.y / shut.x;" : "") +
                    (b
                      ? " underAt( normalize( mat3( modelMatrix ) * normal ), openRaw );"
                      : "") +
                    " }",
                )),
              b &&
                (z.vertexShader = z.vertexShader.replace(
                  "#include <project_vertex>",
                  `vOcc = mix( vOcc, 1.0, vUnder.w );
#include <project_vertex>`,
                )),
              (z.fragmentShader = z.fragmentShader
                .replace(
                  "#include <common>",
                  `#include <common>
#define RIM_OPEN clamp( vOpen, 0.0, 1.0 )
varying float vOpen;${A === "vOcc" ? " varying float vNeck, vBare;" : ""}${O ? " varying float vCloth;" : ""}${b ? " varying vec4 vUnder;" : ""} uniform float uOpenAmt, uInner, uFoldAmt, uGraze, uBackAmt; uniform vec3 uBack, uBackFill; uniform vec2 uBackSide;${g ? " varying float vWall;" + Fn + so : ""}`,
                )
                .replace(
                  "#include <lights_fragment_begin>",
                  (x ? Lh : "") + "#include <lights_fragment_begin>",
                )
                .replace(
                  "#include <lights_fragment_maps>",
                  (g
                    ? ga(x) +
                      `
`
                    : "") + "#include <lights_fragment_maps>",
                )
                .replace(
                  "#include <lights_fragment_end>",
                  (g ? Ch(A, b) : "") + "#include <lights_fragment_end>",
                )
                .replace(
                  "#include <aomap_fragment>",
                  `#include <aomap_fragment>${g ? ya(x) : ""}
float open = max( vOpen, 0.0 ); ${g ? `open *= min( nearOpen( vViewPosition.z ) / clamp( ${A} * open, 0.02, 1.0 ), 1.0 );` : ""}${A === "vOcc" ? Bh : ""}${
                    b
                      ? `
float under = clamp( vUnder.w, 0.0, 1.0 ); vec3 un = max( vUnder.xyz, 0.0 ) / max( under, 0.001 ); float underO = un.z * min( nearOpen( vViewPosition.z ) / max( un.z, 0.02 ), 1.0 ); vec3 underW = reflectedLight.indirectDiffuse * gFree * un.x * underO / max( un.z, 0.02 ); { vec3 k = max( diffuseColor.rgb, 0.01 ); underW += k * ${ul} * un.y * dot( reflectedLight.indirectDiffuse / k, vec3( 0.2126, 0.7152, 0.0722 ) ); } open = mix( open, underO, under );`
                      : ""
                  }${A === "vOcc" ? Ph : ""}
#ifdef FACE_INSIDE
float face = mix( 1.0, uInner, FACE_INSIDE );
#else
float face = gl_FrontFacing ? 1.0 : uInner;
#endif
{ float o = mix( 1.0, open, uOpenAmt ) * face; vec3 c = diffuseColor.rgb; reflectedLight.indirectDiffuse *= max( vec3( o ), ( ( o * ( 2.0404 * c - 0.3324 ) - 4.7951 * c + 0.6417 ) * o + 2.7552 * c + 0.6903 ) * o );${A === "vOcc" ? " reflectedLight.indirectDiffuse = mix( reflectedLight.indirectDiffuse, seamW, seamK );" : ""}
  float nv = saturate( dot( geometryNormal, geometryViewDir ) ), so = saturate( pow( nv + o, exp2( - 16.0 * material.roughness - 1.0 ) ) - 1.0 + o ); reflectedLight.indirectSpecular *= so${A === "vOcc" ? ` * mix( mix( 0.85, ${Uh.toFixed(2)}, smoothstep( 0.25, 0.4, material.roughness ) ), 1.0 / max( vOcc, 0.3 ), vNeck )` : ""};${
    b
      ? `
  reflectedLight.indirectSpecular *= mix( vec3( 1.0 ), ${ml}, under * ( 1.0 - min( underO, 1.0 ) ) );`
      : ""
  }
  #ifdef USE_SHEEN
    sheenSpecularIndirect *= o;
  #endif
}${
                    O
                      ? `
{ float u = ( 1.0 - min( open, 1.0 ) ) * uOpenAmt; const vec3 a = ${Ml(O[0])}, b = ${Ml(O[1])}; vec3 c = mix( vec3( 1.0 ), ( 1.0 + u * b ) * ( 1.0 - u * a ) / ( 1.0 - u * u * a * b ), ${O[2]} ); reflectedLight.indirectDiffuse *= c / dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }`
                      : ""
                  }${
                    b
                      ? `
reflectedLight.indirectDiffuse = mix( reflectedLight.indirectDiffuse, underW * face, under );`
                      : ""
                  }${g && x ? ai(A) : ""}`,
                )));
          }),
          (k.customProgramCacheKey = () =>
            "occ2 " + (g ? "near " + A + x : "") + (b ? "under " : "") + F),
          k
        );
      },
    }
  );
}
var Jo = {
  color: [0.042, 0.0301, 0.0232],
  sheen: [0.86, 0.94, 1.23],
  room: 0.86,
  key: 0.6,
  wisp: [5e3, 2, 0.55, 0.14],
};
function _l(r) {
  let t = r.uniforms;
  (t.uColor.value.fromArray(Jo.color),
    t.uSheen.value.fromArray(Jo.sheen),
    (t.uRoom.value = Jo.room),
    (t.uKeyShare.value = Jo.key),
    r.object.traverse((e) => {
      let n = e.material?.uniforms?.uWisp?.value;
      n?.x && n.fromArray(Jo.wisp);
    }));
}
var Nh = [1.278, 1.2, 1.248];
async function ss(r, t, e = () => {}, n = "face/") {
  let a = [],
    o = (x) => (a.includes(x) ? n : r) + x,
    s = async (x, b) => {
      let y = await fetch(o(x));
      if (!y.ok) throw new Error(x + " " + y.status);
      let F = y.body.getReader(),
        O = [],
        z = 0;
      for (;;) {
        let { done: S, value: _ } = await F.read();
        if (S) break;
        (O.push(_), b?.((z += _.length)));
      }
      return JSON.parse(await new Blob(O).text());
    },
    i = new t.TextureLoader(),
    c = (x) => i.loadAsync(o(x)),
    f = async (x) => {
      let b = await c(x);
      return ((b.colorSpace = t.SRGBColorSpace), (b.anisotropy = 8), b);
    },
    l = async (x) => {
      let b = await c(x);
      return ((b.generateMipmaps = !1), (b.minFilter = t.LinearFilter), b);
    },
    h = s("face_v4.json", e).then(
      (x) => (
        (a = x.share ?? []),
        {
          gain: x.gain ?? Nh,
          hair: x.hair ?? null,
          face: Zi(x, { smooth: !1 }),
        }
      ),
    );
  r !== n && (await h);
  let [{ face: u, gain: m, hair: v }, w, p, d, M, k] = await Promise.all([
      h,
      s("light.json"),
      f("skin_v4.jpg"),
      f("eyeL.jpg"),
      f("eyeR.jpg"),
      cl(o("under_v5.bin")),
    ]),
    g = { skin: p, eyeL: d, eyeR: M },
    A = u.expr;
  return (
    ([
      g.gloss,
      g.relief,
      g.teeth,
      g.eyeball,
      g.lipline,
      g.expr,
      g.exprLip,
      g.inner,
    ] = await Promise.all([
      c(u.skin.gloss.image),
      c("relief_v4.jpg"),
      f(u.teethMap),
      f(u.eyeball.image),
      l(u.lipline.image),
      l(A.image),
      l(A.lip.image),
      l(A.inner.image),
    ])),
    (g.relief.anisotropy = 8),
    u.wrinkle &&
      r === n &&
      (g.wrinkle = await l(u.wrinkle.image).catch(() => null)),
    u.skin.lipRelief &&
      ((g.lipRelief = await c(u.skin.lipRelief.image)),
      (g.lipRelief.anisotropy = 8)),
    { face: u, tex: g, light: w, gain: m, hair: v, under: k }
  );
}
var Ll = [0.5, 0.34],
  Cl = [0.42, 0.34],
  Vh = 1.25,
  jh = null;
function Ul(r, t, { face: e, tex: n, light: a, gain: o }, s) {
  let i = al(r, e, n),
    c = i.materials,
    f = new r.Color().setRGB(...o);
  for (let d of ["mouth", "gums", "tongue", "gumsUp", "gumsLow"])
    c[d]?.color.multiply(f);
  for (let d of ["eyeL", "eyeR", "teeth", "teethUp", "teethLow"])
    c[d]?.color.multiplyScalar((o[0] + o[1] + o[2]) / 3);
  let l = c.skin,
    h = l.onBeforeCompile,
    u = l.customProgramCacheKey;
  ((l.onBeforeCompile = (d, M) => {
    (h.call(l, d, M),
      (d.fragmentShader = d.fragmentShader.replace(
        "material.specularF90 *= g;",
        `material.specularF90 = min( material.specularColorBlended.r * ${Ja.toFixed(1)}, 1.0 );`,
      )));
  }),
    (l.customProgramCacheKey = () => "edge " + u.call(l)));
  let m = (d, M, ...k) =>
    k.map((g) => (g + Math.log2(d.image.width / M)).toFixed(3));
  l.defines.FACE_INSIDE = "skinIn";
  let v = l.onBeforeCompile,
    w = (d, M) =>
      `textureLod( ${d}, vMapUv, max( 0.5 * log2( max( max( dot( s0, s0 ), dot( s1, s1 ) ), 1e-12 ) ) + ${M[0]}, ${M[1]} ) )`;
  l.onBeforeCompile = (d, M) => {
    v.call(l, d, M);
    let k = (g, A) => {
      (d.fragmentShader.includes(g) ||
        console.error("顔のシェーダーの書き替え先が無い", g),
        (d.fragmentShader = d.fragmentShader.replace(g, A)));
    };
    (k(
      "#include <common>",
      `#include <common>
float cavW = 1.0; uniform sampler2D tGrain; uniform float uGrain;`,
    ),
      Object.assign(d.uniforms, s),
      k(
        "normal = normalize( normal + ( T * w.x + B * w.y ) * inversesqrt( m ) * faceDirection ); }",
        `{ vec3 n0 = normal, tw = ${w("reliefMap", m(n.relief, 4096, 12, 5.6))}.xyz; vec2 qw = ( tw.xy * 255.0 - 127.5 ) / 127.0; float calm = 1.0 - smoothstep( 0.68, 1.0, vNeck ); w *= calm; qw *= calm * abs( qw ) * ( 1.2 * reliefK * ( 1.0 - baked ) * mix( 1.0, lipK, tw.z ) ); fuzzK = 1.0 - tw.z; normal = normalize( n0 + ( T * w.x + B * w.y ) * inversesqrt( m ) * faceDirection ); skinNs = normalize( n0 + ( T * qw.x + B * qw.y ) * inversesqrt( m ) * faceDirection );
${Fl} } }`,
      ),
      k(
        "cavity = mix( 1.0, t.g, cavityK * ( 1.0 - baked ) );",
        `cavity = mix( 1.0, t.g, cavityK * ( 1.0 - baked ) ); { vec2 s0 = dFdx( vMapUv ), s1 = dFdy( vMapUv ); cavW = max( mix( 1.0, ${w("glossMap", m(n.gloss, 1024, 10, 3.6))}.g, cavityK * ( 1.0 - baked ) ), 0.05 ); float calm = 1.0 - smoothstep( 0.68, 1.0, vNeck ); cavity = mix( 1.0, cavity, calm ); cavW = mix( 1.0, cavW, calm ); }`,
      ),
      k(
        `float g = t.r * ${e.skin.gloss.scale.toFixed(3)};`,
        `float g = t.r * ${e.skin.gloss.scale.toFixed(3)} * mix( 1.0, ${Ll[0].toFixed(3)}, faceK ) + ${Ll[1].toFixed(3)} * faceK;`,
      ),
      k(
        "material.roughness = mix( t.b, material.roughness, baked );",
        `material.roughness = max( mix( t.b, material.roughness, baked ), mix( ${Cl[1].toFixed(3)}, ${Cl[0].toFixed(3)}, fuzzK ) * faceK );`,
      ),
      k(
        "#include <map_fragment>",
        `#include <map_fragment>
float faceK = 1.0 - smoothstep( 0.2, 0.9, vNeck );`,
      ),
      k("skinOpen( vOcc, cavity )", "skinOpen( vOcc * cavW, cavity / cavW )"),
      k(
        "reflectedLight.directDiffuse *= g; reflectedLight.indirectDiffuse *= g; float g2",
        "reflectedLight.directDiffuse *= mix( g, vec3( 1.0 ), smoothstep( 0.68, 1.0, vNeck ) ); reflectedLight.indirectDiffuse *= g; float g2",
      ),
      k(
        "#include <normal_fragment_begin>",
        `float skinIn = gl_FrontFacing ? 0.0 : smoothstep( 0.1, 0.35, - dot( normalize( vNormal ), normalize( vViewPosition ) ) );
` +
          r.ShaderChunk.normal_fragment_begin.replace(
            "gl_FrontFacing ? 1.0 : - 1.0",
            "skinIn > 0.5 ? - 1.0 : 1.0",
          ),
      ));
  };
  let p = l.customProgramCacheKey;
  return (
    (l.customProgramCacheKey = () => "broad2 " + p.call(l)),
    (i.relief.value = e.skin.fine ?? Vh),
    (c.cornea.envMap = jh ??= Ei(r, t, a, "eye")),
    i
  );
}
var Gh = {
  z: 0.04,
  a: 0.072,
  b: 0.085,
  k: 0.35,
  y: [1.508, 1.53, 1.576],
  back: [-0.066, -0.04],
  front: [0.03, 0.052],
};
function ql(r) {
  let { z: t, a: e, b: n, k: a, y: o, back: s, front: i } = Gh,
    c = (f, l, h) => (
      (h = Math.min(Math.max((h - f) / (l - f), 0), 1)),
      h * h * (3 - 2 * h)
    );
  for (let f of [r.still, r.baby])
    if (f)
      for (let l = 0; l < f.length; l += 3) {
        let h = f[l + 1],
          u = f[l + 2];
        if (h < o[0] || h > o[2] || u < s[0] || u > i[1]) continue;
        let m = Math.hypot(f[l] / e, (u - t) / n),
          v =
            c(o[0], o[1], h) *
            (1 - c(o[1], o[2], h)) *
            c(...s, u) *
            (1 - c(...i, u));
        if (m <= 1) continue;
        let w = (1 + (m - 1) * (1 - v * (1 - a))) / m;
        ((f[l] *= w), (f[l + 2] = t + (u - t) * w));
      }
}
function Dl(r, t) {
  if (!t) return;
  let e = Int8Array.from(atob(t.d), (i) => (i.charCodeAt(0) << 24) >> 24),
    [n, a, o] = t.n,
    s = (i, c) => {
      for (let f = 0; f < c; f += 3) {
        let l = [0, 1, 2].map((p) =>
            Math.min(
              Math.max((i[f + p] - t.lo[p]) / t.step, 0),
              t.n[p] - 1.001,
            ),
          ),
          h = l.map(Math.floor),
          u = l.map((p, d) => p - h[d]),
          m = 0,
          v = 0,
          w = 0;
        for (let p = 0; p < 8; p++) {
          let d = (p >> 2) & 1,
            M = (p >> 1) & 1,
            k = p & 1,
            g =
              (d ? u[0] : 1 - u[0]) *
              (M ? u[1] : 1 - u[1]) *
              (k ? u[2] : 1 - u[2]),
            A = 3 * (((h[0] + d) * a + h[1] + M) * o + h[2] + k);
          ((m += g * e[A]), (v += g * e[A + 1]), (w += g * e[A + 2]));
        }
        ((i[f] += m * t.k), (i[f + 1] += v * t.k), (i[f + 2] += w * t.k));
      }
    };
  (s(r.still, r.still.length),
    r.baby && s(r.baby, r.baby.length),
    r.tie && s(r.tie, 3));
}
function is({ tex: r }, { group: t, materials: e = {} } = {}) {
  t?.traverse((n) => {
    n.geometry?.dispose();
    for (let a of [n.material].flat()) a?.dispose();
  });
  for (let n of Object.values(e)) n?.dispose?.();
  for (let n of Object.values(r)) n?.dispose?.();
}
function Kh(r) {
  let { src: t, index: e } = r.parts.find((f) => f.name === "skin"),
    n = r.rest,
    a = new Map(),
    o = new Map(),
    s = new Set(),
    i = null,
    c = 1 / 0;
  for (let f = 0; f < e.length; f += 3)
    for (let l = 0; l < 3; l++) {
      let h = t[e[f + l]],
        u = t[e[f + ((l + 1) % 3)]],
        m = Math.min(h, u) * 65536 + Math.max(h, u);
      a.set(m, (a.get(m) ?? 0) + 1);
    }
  for (let [f, l] of a)
    if (l === 1) {
      let h = Math.floor(f / 65536),
        u = f % 65536;
      for (let [m, v] of [
        [h, u],
        [u, h],
      ])
        (o.get(m) ?? o.set(m, []).get(m)).push(v);
    }
  for (let f of o.keys()) {
    if (s.has(f)) continue;
    let l = [f];
    s.add(f);
    for (let u of l) for (let m of o.get(u)) s.has(m) || (s.add(m), l.push(m));
    let h = l.reduce((u, m) => u + n[3 * m + 1], 0) / l.length;
    h < c && ((c = h), (i = l));
  }
  return i;
}
function Il(r, t, e) {
  let n = r.index.array,
    a = new Map(),
    o = [],
    s = 0;
  for (let h of t) h > s && (s = h);
  let i = new Uint8Array(s + 1);
  for (let h of e) i[h] = 1;
  for (let h = 0; h < n.length; h += 3)
    for (let u = 0; u < 3; u++) {
      let m = n[h + u],
        v = n[h + ((u + 1) % 3)],
        w = i[t[m]];
      if (w === i[t[v]]) continue;
      let [p, d] = w ? [v, m] : [m, v],
        M = t[d],
        k = a.get(t[p]) ?? a.set(t[p], new Map()).get(t[p]);
      k.set(M, [(k.get(M)?.[0] ?? 0) + 1, p, d]);
    }
  for (let h of a.values()) {
    let u = [...h].filter((m) => m[1][0] === 1);
    if (u.length === 2) {
      let [[, [, m, v]], [, [, , w]]] = u;
      o.push(v, w, m, w, v, m);
    }
  }
  let c = r.groups,
    f = c.length ? c[0].start + c[0].count : n.length,
    l = new n.constructor(n.length + o.length);
  if (
    (l.set(n.subarray(0, f)),
    l.set(o, f),
    l.set(n.subarray(f), f + o.length),
    r.setIndex(new r.index.constructor(l, 1)),
    c.length)
  ) {
    c[0].count += o.length;
    for (let h of c.slice(1)) h.start += o.length;
  }
  return o.length / 6;
}
var Th = (r) => {
  let t = r / (1 - Gn[1] * (1 - r));
  return (t * (1 - Ln[1])) / (1 - Ln[1] * t);
};
function $l(r, t, e, n = Kh(r)) {
  let a = r.rest,
    o = a.length / 3,
    s = new Float32Array(o),
    i = new Float32Array(o),
    c = (f) => ((f = Math.min(Math.max(f, 0), 1)), f * f * (3 - 2 * f));
  for (let f = 0; f < o; f++) {
    let l = 1;
    for (let w of n)
      l = Math.min(
        l,
        (a[3 * f] - a[3 * w]) ** 2 +
          (a[3 * f + 1] - a[3 * w + 1]) ** 2 +
          (a[3 * f + 2] - a[3 * w + 2]) ** 2,
      );
    let h = Math.max((r.occ[f] / 255) * 1.2, 0.05),
      u = t[r.bodyIndex[f]],
      m = 1 - ((1 + e) / 2) * (1 - u),
      v = c(Math.sqrt(l) / 0.03);
    ((s[f] = (1 - ((1 - v) * (1 - Th(m) / h)) / e) / u),
      (i[f] = 1 - c(Math.sqrt(l) / 0.08)));
  }
  return { gain: s, neck: i, hem: n };
}
var Rh = {
  float32: Float32Array,
  uint16: Uint16Array,
  uint32: Uint32Array,
  uint8: Uint8Array,
  int16: Int16Array,
  int8: Int8Array,
};
async function Bl(r) {
  let t =
      new Uint8Array(r, 4, 1)[0] === 123
        ? r
        : await new Response(
            new Blob([r])
              .stream()
              .pipeThrough(new DecompressionStream("deflate")),
          ).arrayBuffer(),
    e = new DataView(t).getUint32(0, !0),
    n = JSON.parse(new TextDecoder().decode(new Uint8Array(t, 4, e))),
    a = { ...n };
  for (let [o, { type: s, shape: i, at: c }] of Object.entries(n.arrays)) {
    let f = new Rh[s](
      t,
      4 + e + c,
      i.reduce((l, h) => l * h, 1),
    );
    a[o] = f;
  }
  return a;
}
var $2 = new Int32Array(1 << 18);
var Eo = class {
    constructor(
      t,
      e,
      n,
      {
        A0: a = 2,
        drag: o = 0.3,
        share: s = 0,
        gap: i = 1,
        mu: c = 0.13,
        skin: f = 0.001,
        dt: l = 1 / 60,
      } = {},
    ) {
      (Object.assign(this, {
        n: e,
        m: n,
        A0: a,
        drag: o,
        share: s,
        gap: i,
        mu: c,
        skin: f,
        dt: l,
      }),
        (this.x = Float64Array.from(t)),
        (this.p = this.x.slice()),
        (this.v = new Float64Array(this.x.length)),
        (this.y = this.x.slice()),
        (this.len = new Float64Array(e * n)),
        (this.hold = new Float64Array(e * 6)),
        (this.X0 = new Float64Array(e * 6)),
        (this.rest = this.x.slice()));
      for (let h = 0; h < e; h++)
        for (let u = 0; u < n - 1; u++) {
          let m = 3 * (h * n + u);
          this.len[h * n + u] = Math.hypot(
            t[m + 3] - t[m],
            t[m + 4] - t[m + 1],
            t[m + 5] - t[m + 2],
          );
        }
      for (let h = 0; h < e; h++)
        for (let u = 0; u < 6; u++)
          this.hold[6 * h + u] = this.X0[6 * h + u] = t[3 * h * n + u];
      (this.factor(),
        this.jn(6),
        (this.l = new Float64Array(n)),
        (this.d = new Float64Array(n)),
        (this.Vn = new Float64Array(n)),
        (this.g = new Float64Array(3 * n)),
        (this.tmp = new Float64Array(this.x.length)));
    }
    factor() {
      let { n: t, m: e } = this,
        n = this.dt / this.A0;
      ((this.D = new Float64Array(t * e)),
        (this.L1 = new Float64Array(t * e)),
        (this.L2 = new Float64Array(t * e)),
        (this.C = new Float64Array(t)));
      for (let a = 0; a < t; a++) {
        let o = 0;
        for (let h = 0; h < e - 1; h++) o += this.len[a * e + h];
        let s = (n * n * 0.00127) / (o / (e - 1)) ** 4,
          i = new Float64Array(e).fill(1),
          c = new Float64Array(e),
          f = new Float64Array(e);
        this.C[a] = s;
        for (let h = 1; h < e - 1; h++)
          ((i[h - 1] += s),
            (i[h] += 4 * s),
            (i[h + 1] += s),
            (c[h - 1] -= 2 * s),
            (c[h] -= 2 * s),
            (f[h - 1] += s));
        let l = a * e;
        for (let h = 2; h < e; h++) {
          let u = i[h],
            m = c[h - 1],
            v = h >= 4 ? f[h - 2] : 0;
          (h < 3 && (m = 0),
            (v = h >= 4 ? v / this.D[l + h - 2] : 0),
            (m =
              h >= 3
                ? (m -
                    (h >= 4 ? v * this.D[l + h - 2] * this.L1[l + h - 1] : 0)) /
                  this.D[l + h - 1]
                : 0),
            h >= 4 && (u -= v * v * this.D[l + h - 2]),
            h >= 3 && (u -= m * m * this.D[l + h - 1]),
            (this.D[l + h] = u),
            (this.L1[l + h] = m),
            (this.L2[l + h] = v));
        }
      }
    }
    jn(t) {
      let { n: e, m: n, x: a } = this,
        o = [],
        s = [],
        i = [n >> 2, n >> 1, n - 1];
      for (let f = 0; f < e; f++) {
        let l = [];
        for (let h = 0; h < e; h++)
          if (h !== f) {
            let u = 0;
            for (let m of i)
              for (let v = 0; v < 3; v++)
                u += (a[3 * (f * n + m) + v] - a[3 * (h * n + m) + v]) ** 2;
            l.push([u, h]);
          }
        l.sort((h, u) => h[0] - u[0]);
        for (let [, h] of l.slice(0, t))
          o.push(Math.min(f, h) * e + Math.max(f, h));
      }
      this.pairs = Int32Array.from(
        [...new Set(o)]
          .sort((f, l) => f - l)
          .flatMap((f) => [Math.floor(f / e), f % e]),
      );
      let c = this.pairs.length / 2;
      ((this.d0 = new Float64Array(c * n)), (this.count = new Float64Array(e)));
      for (let f = 0; f < c; f++) {
        let l = this.pairs[2 * f],
          h = this.pairs[2 * f + 1];
        (this.count[l]++, this.count[h]++);
        for (let u = 0; u < n; u++)
          this.d0[f * n + u] = Math.hypot(
            ...[0, 1, 2].map(
              (m) => a[3 * (l * n + u) + m] - a[3 * (h * n + u) + m],
            ),
          );
      }
    }
    step(t, e, n = !1) {
      let { n: a, m: o, hold: s, X0: i, rest: c } = this,
        f = t;
      i.set(s);
      for (let l = 0; l < a; l++)
        for (let h = 0; h < 2; h++) {
          let u = 3 * (l * o + h),
            m = c[u],
            v = c[u + 1],
            w = c[u + 2],
            p = 6 * l + 3 * h;
          ((s[p] = f[0] * m + f[4] * v + f[8] * w + f[12]),
            (s[p + 1] = f[1] * m + f[5] * v + f[9] * w + f[13]),
            (s[p + 2] = f[2] * m + f[6] * v + f[10] * w + f[14]));
        }
      if (n) {
        (i.set(s), this.v.fill(0));
        for (let l = 0; l < a * o * 3; l += 3) {
          let h = c[l],
            u = c[l + 1],
            m = c[l + 2];
          ((this.x[l] = f[0] * h + f[4] * u + f[8] * m + f[12]),
            (this.x[l + 1] = f[1] * h + f[5] * u + f[9] * m + f[13]),
            (this.x[l + 2] = f[2] * h + f[6] * u + f[10] * m + f[14]));
        }
      }
      for (let l = 1; l <= this.A0; l++) this.small(l / this.A0, e);
    }
    small(t, e) {
      let {
          n,
          m: a,
          x: o,
          p: s,
          v: i,
          y: c,
          hold: f,
          X0: l,
          len: h,
          D: u,
          L1: m,
          L2: v,
          C: w,
        } = this,
        p = this.dt / this.A0,
        d = 1 / (1 + p * this.drag),
        M = -9.81 * p;
      s.set(o);
      for (let g = 0; g < n; g++) {
        let A = g * a;
        for (let b = 0; b < 6; b++)
          o[3 * A + b] = l[6 * g + b] * (1 - t) + f[6 * g + b] * t;
        for (let b = 2; b < a; b++) {
          let y = 3 * (A + b);
          ((o[y] += p * i[y] * d),
            (o[y + 1] += p * (i[y + 1] + M) * d),
            (o[y + 2] += p * i[y + 2] * d));
        }
        let x = w[g];
        for (let b = 0; b < 3; b++) {
          let y = 3 * A + b,
            F = o[y],
            O = o[y + 3];
          ((o[y + 6] += x * (4 * O - F)), (o[y + 9] -= x * O));
          for (let z = 3; z < a; z++)
            o[y + 3 * z] -=
              m[A + z] * o[y + 3 * z - 3] +
              (z > 3 ? v[A + z] * o[y + 3 * z - 6] : 0);
          for (let z = 2; z < a; z++) o[y + 3 * z] /= u[A + z];
          for (let z = a - 2; z >= 2; z--)
            o[y + 3 * z] -=
              m[A + z + 1] * o[y + 3 * z + 3] +
              (z + 2 < a ? v[A + z + 2] * o[y + 3 * z + 6] : 0);
        }
      }
      (this.Gn(), this.body(e), this.lengths(), this.body(e));
      let k = 1 / p;
      for (let g = 0; g < o.length; g++) i[g] = (o[g] - s[g]) * k;
      this.blend();
    }
    Gn() {
      let { m: t, x: e, pairs: n, d0: a, gap: o } = this;
      for (let s = 0; s < n.length / 2; s++) {
        let i = 3 * n[2 * s] * t,
          c = 3 * n[2 * s + 1] * t;
        for (let f = 2; f < t; f++) {
          let l = i + 3 * f,
            h = c + 3 * f,
            u = e[l] - e[h],
            m = e[l + 1] - e[h + 1],
            v = e[l + 2] - e[h + 2],
            w = u * u + m * m + v * v,
            p = a[s * t + f] * o;
          if (w < p * p && w > 1e-14) {
            let d = Math.sqrt(w),
              M = (0.15 * (p - d)) / d;
            ((e[l] += M * u),
              (e[l + 1] += M * m),
              (e[l + 2] += M * v),
              (e[h] -= M * u),
              (e[h + 1] -= M * m),
              (e[h + 2] -= M * v));
          }
        }
      }
    }
    blend() {
      let { m: t, v: e, pairs: n, share: a, tmp: o } = this;
      if (!a) return;
      o.set(e);
      let s = a / 6;
      for (let i = 0; i < n.length / 2; i++) {
        let c = 3 * n[2 * i] * t,
          f = 3 * n[2 * i + 1] * t;
        for (let l = 6; l < 3 * t; l++) {
          let h = s * (o[f + l] - o[c + l]);
          ((e[c + l] += h), (e[f + l] -= h));
        }
      }
    }
    body(t) {
      if (!t) return;
      let { n: e, m: n, x: a, p: o, mu: s, skin: i } = this,
        c = e * n;
      for (let {
        phi: f,
        n: [l, h, u],
        lo: m,
        dx: v,
        M: w,
        cover: p,
      } of t) {
        let d = p?.on ? p : null,
          M = 1 / v,
          k = u,
          g = h * u;
        for (let A = 0; A < c; A++) {
          if (A % n < 2) continue;
          let x = 3 * A,
            b = a[x] - w[12],
            y = a[x + 1] - w[13],
            F = a[x + 2] - w[14],
            O = (w[0] * b + w[1] * y + w[2] * F - m[0]) * M,
            z = (w[4] * b + w[5] * y + w[6] * F - m[1]) * M,
            S = (w[8] * b + w[9] * y + w[10] * F - m[2]) * M;
          if (
            !(O >= 0 && z >= 0 && S >= 0 && O < l - 1 && z < h - 1 && S < u - 1)
          )
            continue;
          let _ = O | 0,
            L = z | 0,
            D = S | 0,
            U = O - _,
            I = z - L,
            V = S - D,
            B = _ * g + L * k + D,
            W = f[B] * (1 - V) + f[B + 1] * V,
            H = f[B + k] * (1 - V) + f[B + k + 1] * V,
            t0 = f[B + g] * (1 - V) + f[B + g + 1] * V,
            e0 = f[B + g + k] * (1 - V) + f[B + g + k + 1] * V,
            o0 = W * (1 - I) + H * I,
            X = t0 * (1 - I) + e0 * I,
            Y = o0 * (1 - U) + X * U,
            n0 = i;
          if (
            (d &&
              Y < d.top &&
              (n0 += d.at(m[0] + O * v, m[1] + z * v, m[2] + S * v)),
            Y >= n0)
          )
            continue;
          let G = X - o0,
            J = (H - W) * (1 - U) + (e0 - t0) * U,
            a0 =
              ((f[B + 1] - f[B]) * (1 - I) + (f[B + k + 1] - f[B + k]) * I) *
                (1 - U) +
              ((f[B + g + 1] - f[B + g]) * (1 - I) +
                (f[B + g + k + 1] - f[B + g + k]) * I) *
                U,
            c0 = 1 / (Math.sqrt(G * G + J * J + a0 * a0) || 1),
            m0 = (w[0] * G + w[4] * J + w[8] * a0) * c0,
            d0 = (w[1] * G + w[5] * J + w[9] * a0) * c0,
            tt = (w[2] * G + w[6] * J + w[10] * a0) * c0,
            X0 = n0 - Y;
          ((a[x] += X0 * m0), (a[x + 1] += X0 * d0), (a[x + 2] += X0 * tt));
          let i0 = a[x] - o[x],
            K0 = a[x + 1] - o[x + 1],
            g0 = a[x + 2] - o[x + 2],
            D0 = i0 * m0 + K0 * d0 + g0 * tt;
          ((i0 -= D0 * m0), (K0 -= D0 * d0), (g0 -= D0 * tt));
          let T0 = Math.sqrt(i0 * i0 + K0 * K0 + g0 * g0),
            T = T0 > 0 ? Math.min(1, (s * X0) / T0) : 0;
          ((a[x] -= T * i0), (a[x + 1] -= T * K0), (a[x + 2] -= T * g0));
        }
      }
    }
    lengths() {
      let { n: t, m: e, x: n, len: a, g: o, d: s, l: i, Vn: c } = this;
      for (let f = 0; f < t; f++)
        for (let l = 0; l < 2; l++) {
          let h = 3 * f * e,
            u = 0,
            m = 0;
          for (let w = 1; w < e - 1; w++) {
            let p = h + 3 * w,
              d = n[p + 3] - n[p],
              M = n[p + 4] - n[p + 1],
              k = n[p + 5] - n[p + 2],
              g = Math.sqrt(d * d + M * M + k * k),
              A = 3 * w;
            ((o[A] = d / g), (o[A + 1] = M / g), (o[A + 2] = k / g));
            let x = w === 1 ? 1 : 2,
              b = g - a[f * e + w];
            if (w > 1) {
              let y = -(
                  o[A] * o[A - 3] +
                  o[A + 1] * o[A - 2] +
                  o[A + 2] * o[A - 1]
                ),
                F = y / u;
              ((x -= F * y), (b -= F * m), (s[w - 1] = y));
            }
            ((u = x), (m = b), (i[w] = b), (c[w] = x));
          }
          let v = 0;
          for (let w = e - 2; w >= 1; w--)
            ((v = (i[w] - (w < e - 2 ? s[w] * v : 0)) / c[w]), (i[w] = v));
          for (let w = 1; w < e - 1; w++) {
            let p = h + 3 * w,
              d = 3 * w,
              M = i[w];
            (w > 1 &&
              ((n[p] += M * o[d]),
              (n[p + 1] += M * o[d + 1]),
              (n[p + 2] += M * o[d + 2])),
              (n[p + 3] -= M * o[d]),
              (n[p + 4] -= M * o[d + 1]),
              (n[p + 5] -= M * o[d + 2]));
          }
        }
    }
  },
  Pl = (r, t) => {
    let e = r / (Math.abs(r) + Math.abs(t) + 1e-12);
    return t >= 0 ? 0.5 + 0.25 * e : r >= 0 ? 1 - 0.25 * e : -0.25 * e;
  },
  Ea = class {
    constructor({
      nt: t = 96,
      ny: e = 36,
      y0: n = 0.88,
      y1: a = 1.32,
      z: o = -0.02,
    } = {}) {
      (Object.assign(this, {
        nt: t,
        ny: e,
        y0: n,
        y1: a,
        z: o,
        on: !1,
        top: 0,
      }),
        (this.a = new Float32Array(t * e)),
        (this.b = new Float32Array(t * e)));
    }
    read(t, e, n = null, a = null) {
      let { nt: o, ny: s, a: i, b: c } = this;
      (c.fill(-1), t && this.We(t, e, null), n && a && this.We(n, e, a));
      let f = 0;
      for (let l = 0; l < s; l++)
        for (let h = 0; h < o; h++) {
          let u = c[l * o + h];
          if (u < 0)
            for (let m = -1; m <= 1; m++)
              for (let v = -1; v <= 1; v++) {
                let w = l + m;
                w >= 0 &&
                  w < s &&
                  (u = Math.max(u, c[w * o + ((h + v + o) % o)]));
              }
          ((i[l * o + h] = u = Math.max(0, u)), u > f && (f = u));
        }
      ((this.top = f + 0.003), (this.on = !0));
    }
    We(t, { phi: e, n: [n, a, o], lo: s, dx: i, M: c }, f) {
      let { nt: l, ny: h, y0: u, y1: m, z: v, b: w } = this,
        p = 1 / i;
      for (let d = 0, M = f ? f.length : t.length / 3; d < M; d++) {
        let k = 3 * (f ? f[d] : d),
          g = t[k] - c[12],
          A = t[k + 1] - c[13],
          x = t[k + 2] - c[14],
          b = c[4] * g + c[5] * A + c[6] * x;
        if (b < u || b >= m) continue;
        let y = c[0] * g + c[1] * A + c[2] * x,
          F = c[8] * g + c[9] * A + c[10] * x,
          O = (y - s[0]) * p,
          z = (b - s[1]) * p,
          S = (F - s[2]) * p;
        if (
          !(O >= 0 && z >= 0 && S >= 0 && O < n - 1 && z < a - 1 && S < o - 1)
        )
          continue;
        let _ = O | 0,
          L = z | 0,
          D = S | 0,
          U = O - _,
          I = z - L,
          V = S - D,
          B = (_ * a + L) * o + D,
          W = o,
          H = a * o,
          t0 =
            ((e[B] * (1 - V) + e[B + 1] * V) * (1 - I) +
              (e[B + W] * (1 - V) + e[B + W + 1] * V) * I) *
              (1 - U) +
            ((e[B + H] * (1 - V) + e[B + H + 1] * V) * (1 - I) +
              (e[B + H + W] * (1 - V) + e[B + H + W + 1] * V) * I) *
              U,
          e0 = Math.min(l - 1, Math.floor(Pl(y, F - v) * l)),
          o0 = Math.min(h - 1, Math.floor(((b - u) / (m - u)) * h)),
          X = o0 * l + e0;
        t0 > w[X] && (w[X] = t0);
      }
    }
    at(t, e, n) {
      let { nt: a, ny: o, y0: s, y1: i, z: c, a: f } = this,
        l = ((e - s) / (i - s)) * o - 0.5;
      if (l < -0.5 || l > o - 0.5) return 0;
      let h = Pl(t, n - c) * a - 0.5 + a,
        u = Math.floor(h),
        m = Math.max(0, Math.min(o - 2, Math.floor(l))),
        v = h - u,
        w = Math.max(0, Math.min(1, l - m)),
        p = u % a,
        d = (u + 1) % a;
      return (
        (f[m * a + p] * (1 - v) + f[m * a + d] * v) * (1 - w) +
        (f[m * a + a + p] * (1 - v) + f[m * a + a + d] * v) * w
      );
    }
  };
function Wl(r, t, e, n) {
  let a = t.length,
    o = e - n + 1,
    s = new Float32Array(a * o * 3);
  for (let i = 0; i < a; i++) {
    let c = 3 * i * o,
      f = 3 * (t[i] * e + n);
    for (let m = 0; m < 3 * (o - 1); m++) s[c + 3 + m] = r[f + m];
    let l = Math.hypot(
        r[f + 3] - r[f],
        r[f + 4] - r[f + 1],
        r[f + 5] - r[f + 2],
      ),
      h = [0, 1, 2].map((m) => r[f + m] - r[f - 3 + m]),
      u = Math.hypot(...h);
    for (let m = 0; m < 3; m++) s[c + m] = r[f + m] - (l * h[m]) / u;
  }
  return s;
}
var Xh = 0.0005522727272727273,
  Nl = 38,
  Ha = class {
    constructor(t, e, n, a) {
      ((this.n = e),
        (this.root = new Float64Array(3 * e)),
        (this.out = new Float64Array(3 * e)),
        (this.w2 = new Float64Array(e)),
        (this.len = new Float64Array(e)),
        (this.x = new Float64Array(3 * e)),
        (this.v = new Float64Array(3 * e)),
        (this.tip = new Float32Array(4 * e)),
        (this.mt = null));
      for (let o = 0; o < e; o++) {
        let s = 3 * o * n,
          i = 0;
        for (let l = 0; l < n - 1; l++) {
          let h = s + 3 * l;
          i += Math.hypot(
            t[h + 3] - t[h],
            t[h + 4] - t[h + 1],
            t[h + 5] - t[h + 2],
          );
        }
        let c = [0, 1, 2].map((l) => t[s + l] - a[l]),
          f = Math.hypot(...c);
        ((this.len[o] = i), (this.w2[o] = (3.516 / (i * i)) ** 2 * Xh));
        for (let l = 0; l < 3; l++)
          ((this.root[3 * o + l] = t[s + l]), (this.out[3 * o + l] = c[l] / f));
      }
    }
    step(t, e, n = !1) {
      let { n: a, root: o, out: s, w2: i, len: c, x: f, v: l, tip: h } = this,
        u = Float64Array.from(t);
      (n || !this.mt) && ((this.mt = [u, u]), f.fill(0), l.fill(0));
      let [m, v] = this.mt,
        w = 1 / e,
        p = w * w,
        d = 2,
        M = e / d,
        k = new Float64Array(12),
        g = new Float64Array(12),
        A = [0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 13, 14],
        x = new Float64Array(12);
      A.forEach((H, t0) => {
        ((k[t0] = (u[H] - m[H]) * w), (g[t0] = (u[H] - 2 * m[H] + v[H]) * p));
      });
      for (let H = 0; H < 4; H++)
        for (let t0 = 0; t0 < 3; t0++) {
          let e0 = 0;
          for (let o0 = 0; o0 < 3; o0++)
            e0 -= u[4 * t0 + o0] * (g[3 * H + o0] + Nl * k[3 * H + o0]);
          x[3 * H + t0] = e0;
        }
      for (let H = 0; H < 3; H++)
        x[9 + H] += -9.81 * (u[4 * H + 1] - (H === 1 ? 1 : 0));
      this.mt = [u, m];
      let b = 1.566,
        y = x[0],
        F = x[1],
        O = x[2],
        z = x[3],
        S = x[4],
        _ = x[5],
        L = x[6],
        D = x[7],
        U = x[8],
        I = x[9],
        V = x[10],
        B = x[11],
        W = this.map?.dt === e ? this.map : (this.map = this.solve(e, d, M));
      for (let H = 0, t0 = 0, e0 = 0; H < a; H++, t0 += 3, e0 += 6) {
        let o0 = o[t0],
          X = o[t0 + 1],
          Y = o[t0 + 2],
          n0 = b * (y * o0 + z * X + L * Y + I),
          G = b * (F * o0 + S * X + D * Y + V),
          J = b * (O * o0 + _ * X + U * Y + B),
          a0 = W[e0],
          c0 = W[e0 + 1],
          m0 = W[e0 + 2],
          d0 = W[e0 + 3],
          tt = W[e0 + 4],
          X0 = W[e0 + 5],
          i0 = f[t0],
          K0 = f[t0 + 1],
          g0 = f[t0 + 2],
          D0 = l[t0],
          T0 = l[t0 + 1],
          T = l[t0 + 2];
        ((f[t0] = a0 * i0 + c0 * D0 + m0 * n0),
          (f[t0 + 1] = a0 * K0 + c0 * T0 + m0 * G),
          (f[t0 + 2] = a0 * g0 + c0 * T + m0 * J),
          (l[t0] = d0 * i0 + tt * D0 + X0 * n0),
          (l[t0 + 1] = d0 * K0 + tt * T0 + X0 * G),
          (l[t0 + 2] = d0 * g0 + tt * T + X0 * J));
      }
    }
    solve(t, e, n) {
      let { n: a, w2: o } = this,
        s = new Float64Array(6 * a);
      for (let i = 0; i < a; i++)
        for (let c = 0; c < 3; c++) {
          let f = +(c === 0),
            l = +(c === 1),
            h = +(c === 2),
            u = o[i],
            m = 1 / (1 + n * Nl + n * n * u);
          for (let v = 0; v < e; v++)
            ((l = (l + n * (h - u * f)) * m), (f += n * l));
          ((s[6 * i + c] = f), (s[6 * i + 3 + c] = l));
        }
      return ((s.dt = t), s);
    }
    show() {
      let { n: t, out: e, len: n, x: a, tip: o } = this;
      for (let s = 0, i = 0, c = 0; s < t; s++, i += 3, c += 4) {
        let f = a[i],
          l = a[i + 1],
          h = a[i + 2],
          u = e[i],
          m = e[i + 1],
          v = e[i + 2],
          w = Math.min(0, f * u + l * m + h * v),
          p = Math.sqrt(f * f + l * l + h * h),
          d = 0.5 * n[s],
          M = p > d ? (d * Math.tanh(p / d)) / p : 1;
        ((o[c] = (f - w * u) * M),
          (o[c + 1] = (l - w * m) * M),
          (o[c + 2] = (h - w * v) * M));
      }
    }
  };
var Ho = 8,
  Yh = [0, -1e6, 0, 0.001, 0.001, 0.001];
async function Qh(r, t) {
  let e = await (
      await fetch(new URL(r, new URL(t, document.baseURI)))
    ).arrayBuffer(),
    n = new Uint32Array(e, 0, 1)[0],
    a = new Uint32Array(e, 4, 3 * n),
    o = new Uint8Array(e, 4 + 12 * n),
    s = [],
    i = new Uint32Array(
      Array.from({ length: n }, (l, h) => a[3 * h + 2]).reduce(
        (l, h) => l + h,
        0,
      ),
    ),
    c = 0,
    f = 0;
  for (let l = 0; l < n; l++) {
    s.push([a[3 * l], a[3 * l + 1], a[3 * l + 2]]);
    let h = 0;
    for (let u = 0; u < a[3 * l + 2]; u++) {
      let m = 0,
        v = 0,
        w;
      do ((w = o[f++]), (m |= (w & 127) << v), (v += 7));
      while (w > 127);
      ((h += m), (i[c++] = (h % 8 << 17) | (h >> 3)));
    }
  }
  return { head: s, list: i };
}
var Kn = 2048,
  Zh = `precision highp float; precision highp sampler2D;
uniform sampler2D uLock, uHair; uniform int uK, uKa, uW;
#ifdef BAKE
uniform sampler2D uNeckW; uniform vec3 uLo; uniform float uUnit; out uvec4 outP;
#else
out vec4 outP;
#endif
vec3 P(int g, int k) { return texelFetch(uLock, ivec2(k, 3 * g), 0).xyz; }
vec4 hair(int h, int c) { return texelFetch(uHair, ivec2((h % 512) * 4 + c, h / 512), 0); }
vec3 at(int k, vec4 a, vec4 b, vec4 c, vec4 d) {
  int o = int(a.x), m = int(a.y); float K = float(uK), ka = float(uKa), f = float(k);
  vec4 T = texelFetch(uLock, ivec2(k, 3 * o + 1), 0), U = texelFetch(uLock, ivec2(k, 3 * o + 2), 0); vec3 V = cross(T.xyz, U.xyz), g = P(o, k), w = P(m, k) - g;
  float grow = f < 3. ? 0. : min(1., (f - 3.) / (ka - 4.)), s = min(1., f / (ka - 1.)), mx = s * s * (3. - 2. * s), q = f / (K - 1.), env = f < ka ? .5 * f / (ka - 1.) : mix(.35, 1.3, (f - ka) / (K - ka - 1.));
  vec3 x = g + a.z * grow * w * min(1., .006 / max(length(w), 1e-6));
  vec2 r = mix(b.xy, T.w * vec2(1., U.w) * c.xy, mx) + b.w * env * sin(6.2831853 * c.zw * q + d.xy);
  float up = k == 0 ? 1. : k == 1 ? .5 : k == 2 ? .2 : 0.;
  return x + r.x * U.xyz + r.y * V + up * b.z * T.xyz;
}
void main() {
  int id = int(gl_FragCoord.y) * uW + int(gl_FragCoord.x), h = id / uK, k = id % uK; vec4 a = hair(h, 0), b = hair(h, 1), c = hair(h, 2), d = hair(h, 3);
  float q = float(k) * (1. - a.w); int j = min(int(q), uK - 2); vec3 x = mix(at(j, a, b, c, d), at(j + 1, a, b, c, d), q - float(j));
#ifdef BAKE
  float e = mix(texelFetch(uNeckW, ivec2(j, int(a.x)), 0).r, texelFetch(uNeckW, ivec2(j + 1, int(a.x)), 0).r, q - float(j));
  outP = uvec4(uvec3(clamp((x - uLo) / uUnit, 0., 65535.) + .5), uint(e * 255. + .5) * 256u + uint(d.z * 255. + .5));
#else
  outP = vec4(x, d.z);
#endif
}`,
  Vl = `
#ifdef BAKE
uniform highp usampler2D uPoint; uniform vec3 uLo; uniform float uUnit;
#else
uniform highp sampler2D uPoint;
#endif
uniform highp usampler2D uSeen; uniform bool uList;
uniform highp usampler2D uPick; uniform int uPicks; uniform bool uSelf;
uniform highp sampler2D uHair;
uniform int uPiece;
int entry() { return uList ? int(texelFetch(uSeen, ivec2(gl_InstanceID % 512, gl_InstanceID / 512), 0).r) : gl_InstanceID; }
uniform int uK, uW, uSkip, uPart; uniform float uRadius, uWiden, uTall, uPixel; uniform vec3 uRoot; uniform mat4 uMove;
uniform highp sampler2D uSway; uniform bool uSoft; uniform mat4 uNeck;
#ifdef BAKE
vec4 point(int h, int k) { int i = h * uK + k; uvec4 q = texelFetch(uPoint, ivec2(i % uW, i / uW), 0); vec3 p = uLo + uUnit * vec3(q.xyz); uint e = q.w >> 8u; if (e > 0u) p += float(e) / 255. * ((uNeck * vec4(p, 1.)).xyz - p); return vec4(p, float(q.w & 255u) / 255.); }
#else
vec4 point(int h, int k) { int i = h * uK + k; vec4 p = texelFetch(uPoint, ivec2(i % uW, i / uW), 0); if (uSoft) { p.xyz += p.w * ((uNeck * vec4(p.xyz, 1.)).xyz - p.xyz); p.w = .5; float s = float(k) / float(uK - 1); p.xyz += texelFetch(uSway, ivec2(h, 0), 0).xyz * s * s * (6. - 4. * s + s * s) / 3.; } return p; }
#endif
`,
  jl = `
  int en = entry(), me = uPiece > 0 ? en & 131071 : en, nth = gl_VertexID / 2 + (uPiece > 0 ? (en >> 17) * uPiece : 0); vec4 who = texelFetch(uHair, ivec2((me % 512) * 4, me / 512), 0); int k = uPicks > 0 ? min(int(float(texelFetch(uPick, ivec2(min(nth, uPicks - 1), uSelf ? me : int(who.x)), 0).r) / (uSelf ? 1. : 1. - who.w) + .5), uK - 1) : min(nth * uSkip, uK - 1);   float side = float(gl_VertexID % 2) * 2. - 1., slim = uSelf ? 1. : texelFetch(uHair, ivec2((me % 512) * 4 + 3, me / 512), 0).w, thin = 1.; if (uPart == 1 && slim < 1.) k = max(k, uK / 2); if (uPart == 2) k = min(k, uK / 2); vec4 c = point(me, k); vec3 a = point(me, max(k - 1, 0)).xyz, b = point(me, min(k + 1, uK - 1)).xyz;
  vec3 pw = (uMove * vec4(c.xyz, 1.)).xyz, tw = normalize(mat3(uMove) * (b - a)); vec3 vw = isOrthographic ? vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(cameraPosition - pw);
  vec2 root = mix(vec2(.3, 20.), uRoot.xy, step(point(me, 0).y, uRoot.z));
  float s = float(k) / float(uK - 1), tip = s > .82 ? mix(1., .45, (s - .82) / .18) : min(1., root.x + root.y * s);   tip *= mix(slim, 1., smoothstep(.1, .5, s)); if (uPart == 2) { float w = max(tip, min(uPixel, 1.)); thin = tip / w; tip = w; } vec3 across = normalize(cross(tw, vw)); vec3 wp = pw + across * side * uRadius * uWiden * tip;`,
  Jh = `uniform vec3 uColor, uKeyDir, uKey, uSky, uGround; uniform highp sampler2D uDeep; uniform mat4 uDeepMat; uniform float uDense, uSpan, uGain, uRoom, uKeyShare; uniform vec3 uInside, uSheen;
#include <common>
#ifdef ROOM_MAP
uniform samplerCube uEnv; uniform mat3 uEnvTurn; uniform float uEnvGain, uEnvLod;
vec3 sky(vec3 d, float rough) { return textureLod(uEnv, uEnvTurn * d, uEnvLod * rough * (2. - rough)).rgb * uEnvGain; }
#endif
float g(float b, float x) { return exp(-.5 * x * x / (b * b)) / (b * 2.5066283); }
float fres(float c) { return .0465 + .9535 * pow(1. - clamp(c, 0., 1.), 5.); }
float spread = 0.;
vec3 fibre(vec3 T, vec3 L, vec3 V, vec3 col, float shift, float open) {
  float sl = dot(T, L), sv = dot(T, V), ct = cos(.5 * abs(asin(clamp(sv, -1., 1.)) - asin(clamp(sl, -1., 1.)))); vec3 Lp = L - sl * T, Vp = V - sv * T; float cp = dot(Lp, Vp) / sqrt(dot(Lp, Lp) * dot(Vp, Vp) + 1e-4), ch = sqrt(clamp(.5 + .5 * cp, 0., 1.)), vl = clamp(dot(V, L), -1., 1.);
  vec3 s = vec3(g(sqrt(.0225 + 4. * spread), sl + sv + 2. * shift) * .25 * ch * fres(sqrt(clamp(.5 + .5 * vl, 0., 1.))));
  float a = 1. / 1.55 / ct, f = fres(ct * sqrt(1. - .75)); s += g(sqrt(.0484 + 16. * spread), sl + sv - 4. * shift) * exp(17. * cp - 16.78) * (1. - f) * (1. - f) * f * pow(col, vec3(.8 / ct));
  float hh = ch * (1. + a * (.6 - .8 * cp)); f = fres(ct * sqrt(clamp(1. - hh * hh, 0., 1.))); s += open * g(sqrt(.003025 + spread), sl + sv + shift) * exp(-3.65 * cp - 3.98) * (1. - f) * (1. - f) * pow(col, vec3(.5 * sqrt(clamp(1. - hh * hh * a * a, 0., 1.)) / ct));
  return s;
}
vec3 soften(vec3 c) { return c * 1.3 / (1. + 24. * dot(c, vec3(.3, .59, .11))); }
float deep(vec3 p) {
  vec4 q = uDeepMat * vec4(p, 1.); float s = 0.; vec2 e = 1.5 / vec2(textureSize(uDeep, 0));
  for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { float d = textureLod(uDeep, q.xy + vec2(i, j) * e, 0.).r; s += exp(-max(0., (q.z - d) * uSpan - .0008) * uDense); } return s / 9.;
}
vec3 lit(vec3 vW, vec3 vT, float vRand, vec4 vOut, vec4 vWisp) {
  vec3 T = normalize(vT), V = normalize(cameraPosition - vW), L = uKeyDir; vec3 col = uColor * mix(.75, 1.3, vRand) * mix(vec3(2.6, 2., 1.7), vec3(1.), vWisp.w);    float tr = deep(vW) * min(vWisp.x, 1.), shift = .052 + .07 * (vRand - .5) + vWisp.y;
  vec3 N = normalize(V - dot(V, T) * T); float dif = mix(1. - abs(dot(T, L)), clamp((dot(N, L) + 1.) * .25, 0., 1.), .33);
  vec3 many = sqrt(col) * .3183 * dif * pow(col / max(dot(col, vec3(.3, .59, .11)), 1e-3), vec3(1. - tr));
  vec3 c = tr < .002 ? vec3(0.) : uKey * tr * uGain * (fibre(T, L, V, col, shift, tr) + many * .2);

  float sv = clamp(dot(T, V) + shift * 2., -1., 1.), cv = sqrt(1. - sv * sv); vec3 B = cross(T, N), room = vec3(0.);
  vec3 O = uShade > 0 ? normalize(vOut.xyz + 1e-4) : normalize(vW - uInside); float seen = (uShade > 0 ? vOut.w : 1.) * vWisp.x;
  for (int i = -2; i <= 2; i++) {
    float a = float(i) * 1.1; vec3 D = -sv * T + cv * (cos(a) * N + sin(a) * B); float h = cos(.5 * a), f = h * min(fres(h * cv), .12);
#ifdef ROOM_MAP
    float open = smoothstep(-.25, .55, dot(D, O)); if (open > 0.) room += sky(D, .3) * f * open;
#else
    room += mix(uGround, uSky, smoothstep(-.6, 1., D.y)) * f;
#endif
  }
#ifdef ROOM_MAP
  c = c * uKeyShare + uRoom * seen * (soften(room * uSheen * .277 * mix(.6, 1.5, vRand) * vWisp.z) + sky(normalize(O + .5 * N), 1.) * col * .9);
#else
  c += uRoom * (room * .22 * mix(.6, 1.5, vRand) + mix(uGround, uSky, N.y * .5 + .5) * col * .9) * mix(.2, 1., tr);
#endif
  return c;
}`,
  Eh = `${Vl}
invariant gl_Position;
varying vec3 vW, vT; varying float vRand, vThin; varying vec4 vOut;
uniform highp sampler2D uOut; uniform int uShade; uniform mat4 uTurn; uniform vec4 uWisp, uFar; uniform float uPair; varying vec4 vWisp;

float h1(float i) { return fract(sin(i * 12.9898 + 4.1) * 43758.5453); }
float n1(float x) { float i = floor(x), f = x - i; return mix(h1(i), h1(i + 1.), f * f * (3. - 2. * f)) * 2. - 1.; }



void main() { ${jl} vThin = thin; vOut = vec4(0.); if (uShade > 0) { int g = int(texelFetch(uHair, ivec2((me % 512) * 4, me / 512), 0).x); vOut = texelFetch(uOut, ivec2(k, g), 0); vOut.xyz = mat3(uTurn) * (vOut.xyz * 2. - 1.); } vW = wp; vT = tw; vRand = .5 + ((side > 0. ? mix(c.w, fract(c.w + .618), uPair) : c.w) - .5) * uFar.x; vWisp = vec4(1., 0., 1., uSelf ? .55 : mix(slim, 1., smoothstep(.1, .5, s)));
  if (uWisp.x > 0.) { ivec2 at = ivec2((me % 512) * 4, me / 512); float own = texelFetch(uHair, at, 0).x, s = float(k) / float(uK), x = (texelFetch(uHair, at + ivec2(2, 0), 0).x + uPair * side * uRadius * uWiden) * uWisp.x + own * 17.31; float a = n1(x + 2.2 * n1(s * 5. + own * 3.7)), b = n1(x * .43 + 1.7 * n1(s * 7. + own * 1.9) + 91.), c2 = n1(x * 1.9 + 37. + s * 6.); a *= uFar.y; b *= uFar.z; c2 *= uFar.w;
    float v = .55 * a + .17 * b + .97 * c2; vec3 left = uFar.yzw * uFar.yzw; float X = exp(uWisp.y * v - .5 * uWisp.y * uWisp.y * dot(left, vec3(.0747, .0071, .2324))); X /= pow(1. + X * X * X / 91., 1. / 3.);   vWisp = vec4(X, uWisp.w * (.7 * b + .7 * c2), exp(uWisp.z * (.8 * c2 + .5 * b) + .5 * uWisp.z * uWisp.z * dot(1. - left.yz, vec2(.062, .158))) * mix(.45, 1., vWisp.w), vWisp.w); }
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.); }`,
  tr = `uniform float uSee, uSpread;
varying vec3 vW, vT; varying vec4 vWisp; varying float vRand, vThin; varying vec4 vOut; uniform int uShade;
${Jh}
void main() {
  spread = uSpread; gl_FragColor = vec4(lit(vW, vT, vRand, vOut, vWisp), uSee * vThin);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  Hh = `#include <packing>
void main() { gl_FragColor = packDepthToRGBA(gl_FragCoord.z); }`,
  tf = "void main() { gl_FragColor = vec4(gl_FragCoord.z, 0., 0., 1.); }";
async function Gl(
  r,
  {
    THREE: t,
    file: e = "tied.bin",
    rest: n = null,
    bend: a = null,
    seen: o = null,
  } = {},
) {
  let s = await Bl(
      await (
        await fetch(new URL(e, new URL(r, document.baseURI)))
      ).arrayBuffer(),
    ).then((P) => (a?.(P), P)),
    { k: i, ka: c, bend: f = c, guides: l, hairs: h } = s,
    u = s.still,
    m = t.FloatType,
    v = t.NearestFilter,
    w = s.live || [],
    p = w.length,
    d = i - c + 1,
    M = p ? Wl(u, w, i, c) : new Float32Array(0),
    k = new Eo(M, p, d),
    g = (P, Q, p0) => {
      let l0 = new t.DataTexture(P, Q, p0, t.RGBAFormat, m);
      return ((l0.minFilter = l0.magFilter = v), (l0.needsUpdate = !0), l0);
    },
    A = Math.ceil(h / 512),
    x = new Float32Array(2048 * A * 4),
    b = 7,
    y = () => (b = (b * 16807) % 2147483647) / 2147483647;
  for (let P = 0; P < h; P++)
    x.set(
      [
        s.own[P],
        s.mate[P],
        s.beta[P],
        s.cut[P],
        s.root[3 * P],
        s.root[3 * P + 1],
        s.root[3 * P + 2],
        s.wave[5 * P],
        s.off[2 * P],
        s.off[2 * P + 1],
        s.wave[5 * P + 1],
        s.wave[5 * P + 2],
        s.wave[5 * P + 3],
        s.wave[5 * P + 4],
        y(),
        s.slim ? s.slim[P] / 255 : 1,
      ],
      16 * P,
    );
  let F = new Float32Array(i * l * 3 * 4),
    O = g(F, i, l * 3),
    z = g(x, 2048, A),
    S = Math.ceil((h * i) / Kn),
    _ = !p,
    L = { lo: new t.Vector3(), unit: 1 };
  if (_) {
    let P = [1e9, 1e9, 1e9],
      Q = [-1e9, -1e9, -1e9];
    for (let p0 = 0; p0 < u.length; p0++)
      ((P[p0 % 3] = Math.min(P[p0 % 3], u[p0])),
        (Q[p0 % 3] = Math.max(Q[p0 % 3], u[p0])));
    (L.lo.set(P[0] - 0.02, P[1] - 0.02, P[2] - 0.02),
      (L.unit =
        (Math.max(Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]) + 0.04) / 65535));
  }
  let D = _
    ? new t.DataTexture(
        s.neck ? new Uint8Array(s.neck) : new Uint8Array(i * l),
        i,
        l,
        t.RedFormat,
        t.UnsignedByteType,
      )
    : null;
  D && ((D.unpackAlignment = 1), (D.needsUpdate = !0));
  let U = new t.WebGLRenderTarget(Kn, S, {
      type: _ ? t.UnsignedShortType : m,
      format: _ ? t.RGBAIntegerFormat : t.RGBAFormat,
      minFilter: v,
      magFilter: v,
      depthBuffer: !1,
      generateMipmaps: !1,
    }),
    I = new t.Mesh(
      new t.PlaneGeometry(2, 2),
      new t.RawShaderMaterial({
        glslVersion: t.GLSL3,
        vertexShader:
          "in vec3 position; void main() { gl_Position = vec4(position, 1.); }",
        defines: _ ? { BAKE: "" } : {},
        fragmentShader: Zh,
        depthTest: !1,
        depthWrite: !1,
        uniforms: {
          uLock: { value: O },
          uHair: { value: z },
          uK: { value: i },
          uKa: { value: f },
          uW: { value: Kn },
          uNeckW: { value: D },
          uLo: { value: L.lo },
          uUnit: { value: L.unit },
        },
      }),
    );
  I.frustumCulled = !1;
  let V = new t.Scene(),
    B = new t.Camera();
  V.add(I);
  let W = new t.Matrix4(),
    H = new t.Matrix4(),
    t0 = s.out
      ? new t.DataTexture(
          new Uint8Array(s.out.buffer, s.out.byteOffset, s.out.length),
          i,
          l,
          t.RGBAFormat,
          t.UnsignedByteType,
        )
      : null;
  t0 && (t0.needsUpdate = !0);
  let e0 = new t.WebGLRenderTarget(1024, 1024, {
      type: m,
      format: t.RedFormat,
      minFilter: v,
      magFilter: v,
    }),
    o0 = new t.OrthographicCamera(-0.3, 0.3, 0.3, -0.3, 0, 1),
    Y = {
      uLo: { value: L.lo },
      uUnit: { value: L.unit },
      uK: { value: i },
      uW: { value: Kn },
      uRadius: { value: s.radius },
      uWiden: { value: 1 },
      uTall: { value: 1 },
      uRoot: { value: new t.Vector3(...(s.tip || [0.3, 20, -1e3])) },
      uColor: { value: new t.Color(...(s.color || [0.0075, 0.0056, 0.0048])) },
      uKeyDir: { value: new t.Vector3(0, 1, 0) },
      uKey: { value: new t.Color(1, 1, 1) },
      uSky: { value: new t.Color(0.5, 0.5, 0.5) },
      uGround: { value: new t.Color(0.25, 0.25, 0.25) },
      uDeep: { value: e0.texture },
      uDeepMat: { value: new t.Matrix4() },
      uDense: { value: 420 },
      uSpan: { value: 1 },
      uGain: { value: Math.PI },
      uRoom: { value: s.room || 1 },
      uKeyShare: { value: s.keyShare ?? 0.3 },
      uSheen: { value: new t.Color(...(s.sheen || [1, 1, 1])) },
      uInside: { value: new t.Vector3() },
      uTurn: { value: W },
      uNeck: { value: H },
      uHair: { value: z },
      uOut: { value: t0 },
      uEnv: { value: null },
      uEnvTurn: { value: new t.Matrix3() },
      uEnvGain: { value: 1 },
      uEnvLod: { value: 0 },
    },
    n0 = new t.DataTexture(
      new Uint32Array(1),
      1,
      1,
      t.RedIntegerFormat,
      t.UnsignedIntType,
    );
  ((n0.internalFormat = "R32UI"), (n0.needsUpdate = !0));
  let G = new t.DataTexture(
    new Uint8Array(4),
    1,
    1,
    t.RedIntegerFormat,
    t.UnsignedByteType,
  );
  ((G.internalFormat = "R8UI"), (G.needsUpdate = !0));
  let J = new t.Group(),
    a0 = new t.Scene();
  J.name = "hair";
  let c0 = [];
  function m0(P, Q, p0, l0, J0 = null, z0 = null) {
    let k0 = new t.InstancedBufferGeometry(),
      N0 = [];
    for (let vt = 0; vt < i - 1; vt++) {
      let St = 2 * vt;
      N0.push(St, St + 1, St + 2, St + 2, St + 1, St + 3);
    }
    (k0.setIndex(N0),
      k0.setAttribute(
        "position",
        new t.BufferAttribute(new Float32Array(2 * i * 3), 3),
      ),
      (k0.instanceCount = Q));
    let q0 = {
        ...Y,
        uPoint: { value: P },
        uMove: { value: p0 },
        uRadius: { value: s.radius * l0 },
        uWiden: { value: 1 },
        uSee: { value: 1 },
        uWisp: {
          value: new t.Vector4(
            ...(J0 ? [0, 0, 0, 0] : s.wisp || [5e3, 1.35, 0.8, 0.14]),
          ),
        },
        uSway: { value: J0 },
        uSoft: { value: !!J0 },
        uShade: { value: t0 && !J0 ? 1 : 0 },
        uSkip: { value: 1 },
        uPick: { value: G },
        uPicks: { value: 0 },
        uSelf: { value: !!J0 },
        uSeen: { value: z0 ?? n0 },
        uList: { value: !!z0 },
        uPart: { value: z0 ? 2 : 0 },
        uPiece: { value: 0 },
        uPixel: { value: 1 },
        uPair: { value: 0 },
        uFar: { value: new t.Vector4(1, 1, 1, 1) },
        uSpread: { value: 0 },
      },
      B0 = l0 < 1 || !!z0,
      V0 = !B0,
      nt = _ && !J0,
      ft = (vt, St = q0) =>
        new t.ShaderMaterial({
          defines: { ...(nt && { BAKE: "" }) },
          transparent: B0 && vt === tr,
          depthWrite: !(B0 && vt === tr),
          vertexShader:
            vt === tr
              ? Eh
              : `${Vl} invariant gl_Position; void main() { ${jl} gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.); }`,
          fragmentShader: vt,
          uniforms: St,
          side: t.DoubleSide,
        }),
      xt = new t.Mesh(k0, ft(tr));
    ((xt.frustumCulled = !1),
      (xt.castShadow = V0),
      (xt.customDepthMaterial = ft(Hh)),
      J.add(xt));
    let At = {
        ...q0,
        uWiden: { value: 1 },
        uSkip: { value: 1 },
        uPick: { value: G },
        uPicks: { value: 0 },
        uList: { value: !1 },
        uPart: { value: 0 },
        uPiece: { value: 0 },
      },
      ot = k0.clone(),
      ut = new t.Mesh(ot, ft(tf, At));
    ((ut.frustumCulled = !1), V0 && a0.add(ut), (xt.renderOrder = 1));
    let Pt = { mesh: xt, g: k0, count: Q, u: q0, dg: ot, du: At, all: Q };
    return (
      c0.push(Pt),
      (xt.onBeforeRender = (vt, St, st) => {
        Ot(st) ? V0 && Ut(st) : (k0.instanceCount = 0);
      }),
      (xt.onAfterRender = () => {
        ((k0.instanceCount = Pt.all), V0 && (q0.uList.value = !1));
      }),
      xt
    );
  }
  let d0 = [1, 2, 3, 4, 6, 8],
    tt = d0.map((P) => {
      if (P === 1) return 0;
      let Q = [];
      for (let p0 = 0; p0 < l; p0 += 7)
        for (let l0 = 0; l0 < i - 1; l0 += P) {
          let J0 = 3 * (p0 * i + l0),
            z0 = Math.min(l0 + P, i - 1),
            k0 = 3 * (p0 * i + z0),
            N0 = 3 * (p0 * i + ((l0 + z0) >> 1)),
            q0 = (((l0 + z0) >> 1) - l0) / (z0 - l0);
          Q.push(
            Math.hypot(
              ...[0, 1, 2].map(
                (B0) => u[N0 + B0] - u[J0 + B0] * (1 - q0) - u[k0 + B0] * q0,
              ),
            ),
          );
        }
      return (Q.sort((p0, l0) => p0 - l0), Q[Math.floor(Q.length * 0.98)]);
    }),
    X0 = (P) => {
      let Q = 1;
      return (
        d0.forEach((p0, l0) => {
          tt[l0] <= P && (Q = p0);
        }),
        Q
      );
    },
    i0 = (P, Q, p0) => {
      ((Q.uSkip.value = p0), P.setDrawRange(0, 6 * Math.ceil((i - 1) / p0)));
    },
    K0 = [6, 8, 12, 16, 24, 32, 40, 48, 64, 80].filter((P) => P < i);
  function g0(P, Q, p0 = null) {
    let l0 = new Float32Array(i),
      J0 = new Uint8Array(i),
      z0 = new Map(),
      k0 = (B0, V0) => {
        if (!p0) return 1;
        let nt = 0;
        for (let ft = Math.max(0, V0 - 2); ft <= Math.min(i - 1, V0 + 2); ft++)
          nt = Math.max(nt, p0[4 * (B0 * i + ft) + 3]);
        return Math.min(1, Math.max(0, (nt - 2) / 8));
      },
      N0 = (B0, V0, nt, ft) => {
        l0[0] = 0;
        for (let ot = 1; ot < i; ot++) {
          let ut = 0;
          for (let Pt = Math.max(1, ot - 1); Pt <= Math.min(i - 2, ot); Pt++) {
            let vt = 3 * (B0 * i + Pt),
              St = P[vt - 3] - 2 * P[vt] + P[vt + 3],
              st = P[vt - 2] - 2 * P[vt + 1] + P[vt + 4],
              Zt = P[vt - 1] - 2 * P[vt + 2] + P[vt + 5];
            ut += Math.sqrt(St * St + st * st + Zt * Zt);
          }
          l0[ot] = Math.sqrt(ut) * (0.12 + 0.88 * k0(B0, ot));
        }
        let xt = 0;
        for (let ot = 1; ot < i; ot++) xt += l0[ot];
        let At = (0.15 * xt) / (i - 1) + 1e-9;
        for (let ot = 1; ot < i; ot++) l0[ot] += l0[ot - 1] + At;
        for (let ot = 0, ut = 0; ot < V0; ot++) {
          let Pt = (l0[i - 1] * ot) / (V0 - 1);
          for (; ut < i - 1 && l0[ut] < Pt; ) ut++;
          (ut && Pt - l0[ut - 1] < l0[ut] - Pt && ut--,
            ot === V0 - 1 && (ut = i - 1),
            (ut = Math.max(ut, ot ? nt[ft + ot - 1] + 1 : 0)),
            (ut = Math.min(ut, i - V0 + ot)),
            (nt[ft + ot] = ut));
        }
      },
      q0 = K0.map((B0) => {
        let V0 = Math.max(1, Math.floor(Q / 200)),
          nt = new Float32Array(Math.ceil(Q / V0) * (B0 - 1)),
          ft = 0;
        for (let xt = 0; xt < Q; xt += V0) {
          N0(xt, B0, J0, 0);
          for (let At = 1; At < B0; At++) {
            let ot = J0[At - 1],
              ut = J0[At],
              Pt = (ot + ut) >> 1;
            if (k0(xt, Pt) < 0.3) continue;
            if (ut - ot < 2) {
              ft++;
              continue;
            }
            let vt = (Pt - ot) / (ut - ot),
              St = 3 * (xt * i + ot),
              st = 3 * (xt * i + ut),
              Zt = 3 * (xt * i + Pt),
              ne = 0;
            for (let oe = 0; oe < 3; oe++)
              ne += (P[Zt + oe] - P[St + oe] * (1 - vt) - P[st + oe] * vt) ** 2;
            nt[ft++] = Math.sqrt(ne);
          }
        }
        return nt.subarray(0, ft).sort()[Math.floor(ft * 0.95)];
      });
    return {
      Co: q0,
      gt: (B0) => K0.find((V0, nt) => q0[nt] <= B0) || 0,
      rows(B0) {
        let V0 = z0.get(B0);
        if (!V0) {
          let nt = new Uint8Array(B0 * Q);
          for (let ft = 0; ft < Q; ft++) N0(ft, B0, nt, ft * B0);
          ((V0 = new t.DataTexture(
            nt,
            B0,
            Q,
            t.RedIntegerFormat,
            t.UnsignedByteType,
          )),
            (V0.internalFormat = "R8UI"),
            (V0.unpackAlignment = 1),
            (V0.needsUpdate = !0),
            z0.set(B0, V0));
        }
        return V0;
      },
      dispose() {
        for (let B0 of z0.values()) B0.dispose();
      },
    };
  }
  let D0 = (P) => {
      let Q = Math.max(1, P.uWiden.value / (1 + P.uPair.value)),
        p0 = P.uWisp.value,
        l0 = (2 * P.uRadius.value * (Q - 1) * p0.x) / 1.35,
        J0 = (k0) => (1 + (l0 * k0) ** 2) ** -0.25,
        z0 = P.uFar.value.set(Q ** -0.5, J0(1), J0(0.43), J0(1.9));
      P.uSpread.value =
        (0.0049 / 12) * (1 - z0.x * z0.x) +
        (0.7 * p0.w) ** 2 * 0.2476 * (2 - z0.z * z0.z - z0.w * z0.w);
    },
    T0 = (P, Q, p0, l0, J0) => {
      ((Q.uPicks.value = l0),
        l0
          ? ((Q.uPick.value = p0.rows(l0)), P.setDrawRange(0, 6 * (l0 - 1)))
          : i0(P, Q, X0(J0)));
    },
    T = !1,
    r0 = null,
    f0 = null,
    Z0 = null;
  if (
    (m0(U.texture, h, _ ? W : new t.Matrix4(), 1),
    (c0[0].tt = _ ? g0(u, l, s.out) : null),
    s.baby)
  ) {
    let P = s.baby.length / 3 / i,
      Q = Math.ceil((P * i) / Kn),
      p0 = new Float32Array(Kn * Q * 4);
    for (let l0 = 0; l0 < P * i; l0++)
      ((p0[4 * l0] = s.baby[3 * l0]),
        (p0[4 * l0 + 1] = s.baby[3 * l0 + 1]),
        (p0[4 * l0 + 2] = s.baby[3 * l0 + 2]),
        (p0[4 * l0 + 3] = s.baby_neck ? s.baby_neck[l0] / 255 : 0));
    ((r0 = new Ha(s.baby, P, i, s.inside || s.centre || [0, 1.45, 0.02])),
      (f0 = g(r0.tip, P, 1)),
      m0((Z0 = g(p0, Kn, Q)), P, W, s.fine || 0.45, f0),
      (c0[1].tt = g0(s.baby, P)));
  }
  let S0 = [];
  if (s.slim) for (let P = 0; P < h; P++) s.slim[P] < 255 && S0.push(P);
  let u0 = null,
    et = null;
  if (S0.length) {
    let P = Math.ceil(S0.length / 512),
      Q = new Uint32Array(512 * P);
    (Q.set(S0),
      (et = new t.DataTexture(
        Q,
        512,
        P,
        t.RedIntegerFormat,
        t.UnsignedIntType,
      )),
      (et.internalFormat = "R32UI"),
      (et.needsUpdate = !0),
      m0(U.texture, S0.length, c0[0].u.uMove.value, 1, null, et),
      (u0 = c0.pop()),
      (c0[0].u.uPart.value = 1));
  }
  let it = s.tie,
    E0 = new t.Mesh(
      new t.TorusGeometry(1, 0.16, 16, 64),
      new t.MeshStandardMaterial({ color: 328966, roughness: 0.8 }),
    ),
    x0 = new t.Matrix4().compose(
      new t.Vector3(it[0], it[1], it[2]),
      new t.Quaternion().setFromUnitVectors(
        new t.Vector3(0, 0, 1),
        new t.Vector3(it[3], it[4], it[5]).normalize(),
      ),
      new t.Vector3(it[6], it[6], it[6]),
    );
  ((E0.matrixAutoUpdate = !1),
    (E0.castShadow = E0.receiveShadow = !0),
    s.tied && J.add(E0));
  let v0 = new t.Matrix4().elements,
    b0 = (P) => {
      let Q = s["grid_" + P],
        p0 = s["grid_" + P + "_lo"];
      return {
        phi: Q,
        n: s.arrays["grid_" + P].shape,
        lo: [p0[0], p0[1], p0[2]],
        dx: p0[3],
        M: v0,
      };
    },
    C0 = p ? [b0("head"), b0("torso")] : [{}, {}],
    W0 = new Float64Array(16),
    ht = new Ea(s.cover ? { y0: s.cover[0], y1: s.cover[1] } : {});
  C0[1].cover = ht;
  let dt = 1,
    yt = 1,
    H0 = !0,
    _0 = new Float32Array(l * i * 3),
    Mt = new Float32Array(l * (i - c) * 3);
  for (let P = 0; P < l; P++)
    for (let Q = c; Q < i; Q++)
      for (let p0 = 0; p0 < 3; p0++) {
        let l0 = u[3 * (P * i + Q) + p0];
        for (let J0 = 0; J0 < 4; J0++)
          l0 -=
            s.weight[4 * P + J0] *
            M[3 * (s.follow[4 * P + J0] * d + Q - c + 1) + p0];
        Mt[3 * (P * (i - c) + Q - c) + p0] = l0;
      }
  let bt = null;
  if (p && s.arrays.grid_torso) {
    let P = [],
      Q = s.cover ? s.cover[1] : 1.32;
    for (let p0 = 0; p0 < l; p0++)
      for (let l0 = c; l0 < i; l0++) {
        let J0 = 3 * (p0 * i + l0);
        if (u[J0 + 1] < Q && u[J0 + 2] > -0.02) {
          P.push(p0);
          break;
        }
      }
    P.length &&
      (bt = {
        ids: P,
        n: P.length,
        m: i,
        x: new Float32Array(3 * i * P.length),
        p: new Float32Array(3 * i * P.length),
        mu: 0,
        skin: 0.004,
      });
  }
  function zt(P) {
    let Q = H.elements,
      p0 = k.x,
      l0 = s.weight,
      J0 = s.follow,
      z0 = s.lo;
    for (let k0 = 0; k0 < l; k0++)
      for (let N0 = 0; N0 < i; N0++) {
        let q0 = 3 * (k0 * i + N0),
          B0,
          V0,
          nt;
        if (N0 < c) {
          if (
            ((B0 = u[q0]),
            (V0 = u[q0 + 1]),
            (nt = u[q0 + 2]),
            s.neck?.[k0 * i + N0])
          ) {
            let ut = s.neck[k0 * i + N0] / 255,
              Pt = B0,
              vt = V0,
              St = nt;
            ((B0 += ut * (Q[0] * Pt + Q[4] * vt + Q[8] * St + Q[12] - Pt)),
              (V0 += ut * (Q[1] * Pt + Q[5] * vt + Q[9] * St + Q[13] - vt)),
              (nt += ut * (Q[2] * Pt + Q[6] * vt + Q[10] * St + Q[14] - St)));
          }
          ((_0[q0] = P[0] * B0 + P[4] * V0 + P[8] * nt + P[12]),
            (_0[q0 + 1] = P[1] * B0 + P[5] * V0 + P[9] * nt + P[13]),
            (_0[q0 + 2] = P[2] * B0 + P[6] * V0 + P[10] * nt + P[14]));
          continue;
        }
        let ft = 3 * (k0 * (i - c) + N0 - c);
        ((B0 = Mt[ft]), (V0 = Mt[ft + 1]), (nt = Mt[ft + 2]));
        let xt = P[0] * B0 + P[4] * V0 + P[8] * nt,
          At = P[1] * B0 + P[5] * V0 + P[9] * nt,
          ot = P[2] * B0 + P[6] * V0 + P[10] * nt;
        for (let ut = 0; ut < 4; ut++) {
          let Pt = l0[4 * k0 + ut],
            vt = 3 * (J0[4 * k0 + ut] * d + N0 - c + 1);
          ((xt += Pt * p0[vt]),
            (At += Pt * p0[vt + 1]),
            (ot += Pt * p0[vt + 2]));
        }
        ((_0[q0] = xt), (_0[q0 + 1] = At), (_0[q0 + 2] = ot));
      }
    if (bt) {
      let { ids: k0, x: N0 } = bt;
      (k0.forEach((q0, B0) =>
        N0.set(_0.subarray(3 * q0 * i, 3 * (q0 + 1) * i), 3 * B0 * i),
      ),
        bt.p.set(N0),
        Eo.prototype.body.call(bt, [C0[1]]),
        k0.forEach((q0, B0) => {
          for (let V0 = c + 1; V0 < i; V0++)
            for (let nt = 0; nt < 3; nt++) {
              let ft = 3 * (B0 * i + V0) + nt,
                xt = ft - 3,
                At = V0 < i - 1 ? ft + 3 : ft;
              _0[3 * (q0 * i + V0) + nt] =
                N0[ft] +
                0.25 *
                  (N0[xt] -
                    bt.p[xt] +
                    (N0[At] - bt.p[At]) -
                    2 * (N0[ft] - bt.p[ft]));
            }
        }));
    }
    for (let k0 = 0; k0 < l; k0++) {
      let N0 = 0,
        q0 = 0,
        B0 = 0;
      for (let V0 = 0; V0 < i; V0++) {
        let nt = 3 * (k0 * i + V0),
          ft = V0 ? nt - 3 : nt,
          xt = V0 < i - 1 ? nt + 3 : nt,
          At = _0[xt] - _0[ft],
          ot = _0[xt + 1] - _0[ft + 1],
          ut = _0[xt + 2] - _0[ft + 2],
          Pt = 1 / (Math.sqrt(At * At + ot * ot + ut * ut) || 1);
        if (((At *= Pt), (ot *= Pt), (ut *= Pt), V0 === 0)) {
          let oe = u[nt + 3] - u[nt],
            Me = u[nt + 5] - u[nt + 2],
            Ve = 1 / (Math.sqrt(oe * oe + Me * Me) || 1),
            Ce = -Me * Ve,
            $e = oe * Ve;
          ((N0 = P[0] * Ce + P[8] * $e),
            (q0 = P[1] * Ce + P[9] * $e),
            (B0 = P[2] * Ce + P[10] * $e));
        }
        let vt = N0 * At + q0 * ot + B0 * ut;
        ((N0 -= vt * At), (q0 -= vt * ot), (B0 -= vt * ut));
        let St = 1 / (Math.sqrt(N0 * N0 + q0 * q0 + B0 * B0) || 1);
        if (((N0 *= St), (q0 *= St), (B0 *= St), s.side)) {
          let oe = s.side[nt] / 127,
            Me = s.side[nt + 1] / 127,
            Ve = s.side[nt + 2] / 127,
            Ce = P[0] * oe + P[4] * Me + P[8] * Ve,
            $e = P[1] * oe + P[5] * Me + P[9] * Ve,
            fn = P[2] * oe + P[6] * Me + P[10] * Ve,
            un = Ce * At + $e * ot + fn * ut;
          ((N0 = Ce - un * At), (q0 = $e - un * ot), (B0 = fn - un * ut));
          let Zn = 1 / (Math.sqrt(N0 * N0 + q0 * q0 + B0 * B0) || 1);
          ((N0 *= Zn), (q0 *= Zn), (B0 *= Zn));
        }
        let st = 4 * (3 * k0 * i + V0),
          Zt = st + 4 * i,
          ne = Zt + 4 * i;
        ((F[st] = _0[nt]),
          (F[st + 1] = _0[nt + 1]),
          (F[st + 2] = _0[nt + 2]),
          (F[Zt] = At),
          (F[Zt + 1] = ot),
          (F[Zt + 2] = ut),
          (F[Zt + 3] = z0[k0 * i + V0]),
          (F[ne + 3] = s.flat ? s.flat[k0 * i + V0] : 1),
          (F[ne] = N0),
          (F[ne + 1] = q0),
          (F[ne + 2] = B0));
      }
    }
    O.needsUpdate = !0;
  }
  let Ht = new t.Vector3(...(s.centre || [0, 1.36, -0.02])),
    Ft = (P, Q) => {
      let p0 = 0;
      for (let l0 = 0; l0 < P.length; l0 += 3)
        p0 = Math.max(
          p0,
          (P[l0] - Q.x) ** 2 + (P[l0 + 1] - Q.y) ** 2 + (P[l0 + 2] - Q.z) ** 2,
        );
      return Math.sqrt(p0);
    },
    ct = Math.max(Ft(u, Ht), Ft(s.baby || [], Ht)) + 0.05,
    $t = new t.Sphere(),
    Ct = new t.Frustum(),
    Kt = new t.Matrix4(),
    Ot = (P) =>
      Ct.setFromProjectionMatrix(
        Kt.multiplyMatrices(P.projectionMatrix, P.matrixWorldInverse),
      ).intersectsSphere($t),
    Dt = null,
    at = null;
  if (o && _) {
    let { head: P, list: Q } = await Qh(o, r),
      p0 = 0;
    Dt = P.map(([l0, J0, z0]) => {
      let k0 = Q.subarray(p0, p0 + z0);
      return ((p0 += z0), { n: l0, list: k0 });
    });
  }
  let Vt = new Map(),
    Tt = (P) => (P & 131071) * Ho + (P >> 17),
    Bt = (P) => {
      let Q = Vt.get(P);
      if (Q) return Q;
      let p0 = Dt[Math.max(P - 1, 0)].list,
        l0 = Dt[P].list,
        J0 = new Uint32Array(p0.length + l0.length),
        z0 = 0,
        k0 = 0,
        N0 = 0;
      for (; z0 < p0.length || k0 < l0.length; ) {
        let q0 = z0 < p0.length ? Tt(p0[z0]) : 1e9,
          B0 = k0 < l0.length ? Tt(l0[k0]) : 1e9;
        ((J0[N0++] = q0 <= B0 ? p0[z0] : l0[k0]),
          q0 <= B0 && z0++,
          B0 <= q0 && k0++);
      }
      return (Vt.set(P, (Q = J0.slice(0, N0))), Q);
    },
    _t = 80,
    Yt = null,
    kt = (P) => {
      if (Yt?.i === P) return Yt.list;
      let Q = Bt(P),
        p0 = c0[0].tt.rows(_t).image.data,
        l0 = Math.ceil((_t - 1) / Ho),
        J0 = Math.ceil((i - 1) / Ho),
        z0 = new Uint32Array(Q.length * 2),
        k0 = 0,
        N0 = -1,
        q0 = 0,
        B0 = () => {
          for (let V0 = 0; V0 < Ho; V0++)
            (q0 >> V0) & 1 && (z0[k0++] = N0 | (V0 << 17));
          q0 = 0;
        };
      for (let V0 of Q) {
        let nt = V0 & 131071,
          ft = V0 >> 17;
        nt !== N0 && (B0(), (N0 = nt));
        let xt = _t * s.own[nt],
          At = 1 / (1 - s.cut[nt]),
          ot = (vt) =>
            Math.min(Math.round(p0[xt + Math.min(vt, _t - 1)] * At), i - 1),
          ut = ot(ft * l0),
          Pt = ot((ft + 1) * l0);
        if (Pt > ut)
          for (let vt = Math.floor(ut / J0); vt * J0 < Pt; vt++) q0 |= 1 << vt;
      }
      return (B0(), (Yt = { i: P, list: z0.slice(0, k0) }), Yt.list);
    },
    ce = null,
    Xt = 0,
    re = 0,
    xe = 0,
    Ne = new Uint8Array(l),
    de = new t.Vector3(),
    K = new t.Matrix4(),
    E = new Map(),
    F0 = (P) => {
      let Q = E.get(P);
      return (
        Q ||
          ((Q = {
            rows: 0,
            eye: new t.Vector3(1e9, 0, 0),
            of: -1,
            drawn: 0,
            turn: -1,
          }),
          E.set(P, Q)),
        Q
      );
    },
    O0 = (P) => {
      if (P) {
        for (let Q of c0) Q.u.uSeen.value === P && (Q.u.uSeen.value = n0);
        P.dispose();
      }
    },
    $0 = (P) => {
      let Q = Math.ceil((at ? at.list.length : re) / 512) || 1;
      (P.rows >= Q && P.rows <= 4 * Q) ||
        (O0(P.tex),
        (P.rows = at
          ? 2 ** Math.ceil(Math.log2(Q))
          : Math.min(A, 2 ** Math.ceil(Math.log2(Q)))),
        (P.list = new Uint32Array(512 * P.rows)),
        (P.tex = new t.DataTexture(
          P.list,
          512,
          P.rows,
          t.RedIntegerFormat,
          t.UnsignedIntType,
        )),
        (P.tex.internalFormat = "R32UI"),
        (P.tex.needsUpdate = !0));
    };
  function j0(P, Q) {
    if (
      ((Q.turn = xe),
      de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K.copy(W).invert()),
      !Xt &&
        re === Q.of &&
        at?.list === Q.set &&
        de.distanceTo(Q.eye) < 0.006 * de.distanceTo(I0))
    )
      return;
    (Q.eye.copy(de), (Q.of = re), (Q.set = at?.list), $0(Q));
    let [p0, l0, J0, z0, k0, N0] = ce ?? Yh,
      q0 = (de.x - p0) / z0,
      B0 = (de.y - l0) / k0,
      V0 = (de.z - J0) / N0,
      nt = q0 * q0 + B0 * B0 + V0 * V0,
      ft = K.elements;
    for (let ot = 0; ot < l; ot++) {
      let ut = 1;
      for (let Pt = 0; Pt < i + 3; Pt += 4) {
        let vt = 3 * (ot * i + Math.min(Pt, i - 1)),
          St,
          st,
          Zt;
        if (_) ((St = u[vt]), (st = u[vt + 1]), (Zt = u[vt + 2]));
        else {
          let $e = _0[vt],
            fn = _0[vt + 1],
            un = _0[vt + 2];
          ((St = ft[0] * $e + ft[4] * fn + ft[8] * un + ft[12]),
            (st = ft[1] * $e + ft[5] * fn + ft[9] * un + ft[13]),
            (Zt = ft[2] * $e + ft[6] * fn + ft[10] * un + ft[14]));
        }
        let ne = (St - p0) / z0 - q0,
          oe = (st - l0) / k0 - B0,
          Me = (Zt - J0) / N0 - V0,
          Ve = ne * ne + oe * oe + Me * Me,
          Ce = -(q0 * ne + B0 * oe + V0 * Me);
        if (Ce >= Ve || Ce <= 0 || nt - (Ce * Ce) / Ve >= 1) {
          ut = 0;
          break;
        }
      }
      Ne[ot] = ut;
    }
    let xt = 0,
      At = !0;
    if (at) {
      let ot = at.list;
      for (let ut = 0; ut < ot.length; ut++) {
        let Pt = ot[ut],
          vt = Pt & 131071;
        if (vt >= re) break;
        (Ne[s.own[vt]] && Ne[s.mate[vt]]) ||
          (Q.list[xt] !== Pt && ((Q.list[xt] = Pt), (At = !1)), xt++);
      }
    } else
      for (let ot = 0; ot < re; ot++)
        (Ne[s.own[ot]] && Ne[s.mate[ot]]) ||
          (Q.list[xt] !== ot && ((Q.list[xt] = ot), (At = !1)), xt++);
    ((Q.drawn = xt), !At && (Q.tex.needsUpdate = !0));
  }
  function pt(P) {
    if ((xe++, ce || at))
      for (let [Q, p0] of E) {
        if (xe - p0.used > 60) {
          (O0(p0.tex), E.delete(Q));
          continue;
        }
        (j0(Q, p0), P.initTexture(p0.tex));
      }
  }
  function Ut(P) {
    let Q = c0[0];
    if (!at && (!ce || !P.isPerspectiveCamera)) {
      ((Q.u.uList.value = !1), (Q.g.instanceCount = re));
      return;
    }
    let p0 = F0(P);
    ((p0.used = xe),
      de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K.copy(W).invert()),
      (p0.turn !== xe || de.distanceTo(p0.eye) > 0.03 * de.distanceTo(I0)) &&
        j0(P, p0),
      (Q.u.uSeen.value = p0.tex),
      (Q.u.uList.value = !0),
      (Q.g.instanceCount = wt.drawn = p0.drawn));
  }
  let Nt = !1,
    Rt = new t.Matrix4();
  function Wt() {
    let P = J;
    for (; P.parent; ) P = P.parent;
    let Q = P.environment?.isPMREMTexture ? P.environment : null;
    if (
      ((Y.uEnv.value = Q),
      Q &&
        ((Y.uEnvLod.value = Q.mipmaps.length - 1),
        Y.uEnvTurn.value
          .setFromMatrix4(Rt.makeRotationFromEuler(P.environmentRotation))
          .transpose(),
        (Y.uEnvGain.value = P.environmentIntensity ?? 1)),
      !!Q !== Nt)
    ) {
      Nt = !!Q;
      for (let { mesh: p0 } of u0 ? [...c0, u0] : c0)
        (Nt
          ? (p0.material.defines.ROOM_MAP = "")
          : delete p0.material.defines.ROOM_MAP,
          (p0.material.needsUpdate = !0));
    }
  }
  let ve = new t.Vector2(),
    se = new t.Vector3(),
    ge = new t.Vector3(),
    j = new t.Vector3(),
    R = new t.Vector3(),
    y0 = new t.Matrix4().set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1,
    ),
    I0 = new t.Vector3(),
    s0 = !1,
    L0 = 0,
    U0 = new t.Vector3(),
    Y0 = new t.Vector3(),
    A0 = new t.Matrix4(),
    M0 = new t.Matrix4(),
    Q0 = new t.Matrix4(),
    wt = {
      object: J,
      Tn: _ ? null : a0,
      tail: k,
      wisps: r0,
      over: bt,
      data: s,
      uniforms: Y,
      line: _0,
      step(P) {
        n && (P = { ...P, skull: Q0.multiplyMatrices(P.skull, n) });
        let Q = P.skull.elements;
        C0[0].M = Q;
        let p0 = wt.chest ?? 3;
        if (P.bones) {
          for (let l0 = 0; l0 < 16; l0++) W0[l0] = P.bones[16 * p0 + l0];
          C0[1].M = W0;
        } else C0[1].M = v0;
        if (
          (r0 &&
            (r0.step(P.skull.elements, P.dt || 1 / 60, P.reset || H0),
            (T = !0)),
          !p)
        ) {
          H0 = !1;
          return;
        }
        if ((k.step(Q, C0, P.reset || H0), H0 || P.reset))
          for (let l0 = 0; l0 < 90; l0++) k.step(Q, C0);
        H0 = !1;
      },
      update(P) {
        T && (r0.show(), (f0.needsUpdate = !0), (T = !1));
        let { renderer: Q, camera: p0, key: l0 } = P;
        (W.copy(P.skull), n && W.multiply(n));
        let J0 = s.skin && P.kt?.length ? P.kt : null;
        if (
          (p && (P.cloth?.length || J0)
            ? ht.read(P.cloth, C0[1], J0, s.skin)
            : (ht.on = !1),
          P.bones && !n
            ? H.copy(W)
                .invert()
                .multiply(Q0.fromArray(P.bones, 16 * (wt.neck ?? 4)))
            : H.identity(),
          !_)
        )
          zt(W.elements);
        else if (!s0) {
          let st = H.elements.slice();
          (H.identity(), zt(v0), H.fromArray(st));
        }
        (E0.matrix.multiplyMatrices(W, x0),
          (E0.matrixWorldNeedsUpdate = !0),
          se.fromArray(s.centre || [0, 1.36, -0.02]).applyMatrix4(W),
          l0 &&
            (l0.getWorldPosition(j),
            l0.target.getWorldPosition(R),
            j.sub(R).normalize(),
            Y.uKeyDir.value.copy(j),
            Y.uKey.value.copy(l0.color).multiplyScalar(l0.intensity / Math.PI)),
          $t.set(Ht, ct).applyMatrix4(W),
          p && ($t.radius = Math.max($t.radius, Ft(_0, se) + 0.02)),
          Wt(),
          Y.uInside.value
            .fromArray(s.inside || s.centre || [0, 1.36, -0.02])
            .applyMatrix4(W),
          Q.getDrawingBufferSize(ve),
          p0.getWorldPosition(ge));
        let z0 = Math.max(0.1, ge.distanceTo(se) - 0.1),
          k0 = (2 * z0) / (p0.projectionMatrix.elements[5] * ve.y),
          N0 = (2 * s.radius) / k0,
          q0 = Math.min(1, Math.max(0.05, Math.min(1, N0 / 1.2) * dt)) * yt,
          B0 = k0 * (yt < 1 ? Math.min(1.2, 0.5 / yt) : 0.7),
          V0 = Math.min(1, 1 / yt - 1),
          nt = Math.min(q0, (2 * s.radius * 1024) / 0.6),
          ft = q0,
          xt = Dt ? c0[0].tt.gt(B0) : 0,
          At = Dt ? Dt.findIndex((st) => st.n >= ft * h - 1) : -1;
        if (
          ((at = null),
          At >= 0 &&
            (xt || i > _t) &&
            (at = {
              m: xt,
              size: Math.ceil(((xt || i) - 1) / Ho),
              list: xt ? Bt(At) : kt(At),
            }),
          (c0[0].u.uPiece.value = at ? at.size : 0),
          c0.forEach((st, Zt) => {
            if (Zt) {
              let oe = Math.max(1, (0.5 * k0) / st.u.uRadius.value),
                Me = Math.max(yt, 1 / oe);
              ((st.all = Math.floor(st.count * Me)),
                (st.u.uWiden.value = oe),
                (st.u.uSee.value = 1 / oe / Me));
            } else
              ((st.all = re = Math.floor(st.count * ft)),
                (st.u.uWiden.value = 1 / ft),
                (st.u.uPair.value = V0),
                D0(st.u),
                (st.dg.instanceCount = Math.floor(st.count * nt)),
                (st.du.uWiden.value = 1 / nt),
                T0(
                  st.dg,
                  st.du,
                  st.tt,
                  st.tt ? st.tt.gt(Math.max(4e-4, k0)) : 0,
                  1e-4,
                ));
            ((st.g.instanceCount = st.all), Zt || (st.u.uList.value = !1));
            let ne = Zt ? B0 / 2 : B0;
            !Zt && at
              ? ((st.u.uPicks.value = at.m),
                at.m
                  ? (st.u.uPick.value = st.tt.rows(at.m))
                  : (st.u.uSkip.value = 1),
                st.g.setDrawRange(0, 6 * at.size))
              : T0(st.g, st.u, st.tt, st.tt ? st.tt.gt(ne) : 0, ne);
          }),
          u0)
        ) {
          let st = 0,
            Zt = S0.length;
          for (; st < Zt; ) {
            let ne = (st + Zt) >> 1;
            S0[ne] < re ? (st = ne + 1) : (Zt = ne);
          }
          ((u0.g.instanceCount = u0.all = st),
            (u0.u.uPair.value = V0),
            (u0.u.uWiden.value = 1 / ft),
            D0(u0.u),
            (u0.u.uPixel.value = ft / N0),
            T0(u0.g, u0.u, c0[0].tt, c0[0].u.uPicks.value, B0));
        }
        ((wt.drawn = re),
          (ce = (!n && P.solid) || null),
          (Xt = _ ? 0 : 1),
          I0.fromArray(s.centre || [0, 1.45, 0]),
          pt(Q),
          f0 && Q.initTexture(f0));
        for (let st of c0) st.u.uPicks.value && Q.initTexture(st.u.uPick.value);
        let ot = Q.getRenderTarget(),
          ut = Q.autoClear,
          Pt = Q.shadowMap.autoUpdate;
        if (
          ((Q.shadowMap.autoUpdate = !1),
          (!_ || !s0) &&
            (Q.setRenderTarget(U),
            Q.render(V, B),
            (s0 = !0),
            _ && (O.dispose(), D.dispose())),
          M0.copy(W).invert(),
          Y0.copy(Y.uKeyDir.value).transformDirection(M0),
          _ &&
            L0 &&
            Y0.dot(U0) >
              Math.cos(
                yt < 1 ? 0.035 : Math.min(0.035, Math.max(0.0058, k0 / 0.05)),
              ) &&
            Math.abs(nt / L0 - 1) < 0.1)
        ) {
          (Y.uDeepMat.value.multiplyMatrices(A0, M0),
            Q.setRenderTarget(ot),
            (Q.shadowMap.autoUpdate = Pt));
          return;
        }
        (U0.copy(Y0),
          (L0 = nt),
          o0.position.copy(se).addScaledVector(Y.uKeyDir.value, 0.5),
          o0.up.set(
            0,
            Math.abs(Y.uKeyDir.value.y) > 0.95 ? 0 : 1,
            Math.abs(Y.uKeyDir.value.y) > 0.95 ? 1 : 0,
          ),
          o0.lookAt(se),
          o0.updateMatrixWorld(),
          Y.uDeepMat.value
            .copy(y0)
            .multiply(o0.projectionMatrix)
            .multiply(o0.matrixWorldInverse),
          A0.multiplyMatrices(Y.uDeepMat.value, W));
        let vt = Q.getClearColor(new t.Color()),
          St = Q.getClearAlpha();
        (Q.setClearColor(16777215, 1),
          (Q.autoClear = !0),
          Q.setRenderTarget(e0),
          Q.render(a0, o0),
          Q.setClearColor(vt, St),
          Q.setRenderTarget(ot),
          (Q.autoClear = ut),
          (Q.shadowMap.autoUpdate = Pt));
      },
      Jt(P) {
        dt = P;
      },
      get le() {
        return Dt;
      },
      set le(P) {
        ((Dt = P), Vt.clear(), (Yt = null));
      },
      gt: (P) => c0[0].tt?.gt(P) ?? 0,
      ce(P) {
        yt = Math.min(1, Math.max(0.1, P));
      },
      dispose() {
        (c0.forEach((P) => {
          (P.g.dispose(),
            P.dg.dispose(),
            P.mesh.material.dispose(),
            P.mesh.customDepthMaterial.dispose(),
            P.tt?.dispose());
        }),
          u0?.g.dispose(),
          u0?.mesh.material.dispose(),
          et?.dispose(),
          U.dispose(),
          e0.dispose(),
          O.dispose(),
          f0?.dispose(),
          z.dispose(),
          E.forEach((P) => P.tex.dispose()),
          n0.dispose(),
          G.dispose(),
          t0?.dispose(),
          Z0?.dispose(),
          I.geometry.dispose(),
          I.material.dispose(),
          E0?.geometry.dispose(),
          E0?.material.dispose());
      },
    };
  return wt;
}
var ta = [2, 2.8, 5.6],
  er = 20,
  Kl = 0.56,
  ea = [
    {
      d: 0,
      eps: [31399e-9, 0, -11245e-8],
      rows: [
        [
          -38625e-10, 6713e-8, -92063e-9, 95733e-11, -12956e-9, -18712e-10,
          -61633e-12, 43717e-12, 17299e-13, -41872e-12, -12957e-9, 25909e-9,
          84489e-13, 0.25001, -0.0013887, -33764e-10, -14568e-10, 6208e-13, 0,
          9,
        ],
        [
          -14632e-9, 72627e-9, -8754e-8, -3697e-8, -23658e-9, 45798e-9,
          -18669e-9, 11646e-9, 24888e-9, -41122e-10, -23616e-9, 11296e-9,
          71899e-10, 0.25002, -0.0013808, -0.0010453, -43027e-8, 21898e-9, 0, 9,
        ],
        [
          -44456e-9, 91186e-9, -87029e-9, -82225e-9, -56541e-9, 10489e-8,
          -33761e-9, 19098e-9, 89335e-9, -40846e-10, -5782e-8, 71769e-11,
          42636e-9, 0.25003, -0.0013481, -0.0020876, -86646e-8, 88424e-9, 0, 9,
        ],
        [
          -96204e-9, 13976e-8, -96215e-9, -11041e-8, -1294e-7, 13259e-8,
          -40341e-9, 19258e-9, 19601e-8, -46692e-10, -13223e-8, 1229e-8,
          13489e-8, 0.25007, -0.0013081, -0.0031269, -0.0013136, 19719e-8, 0, 9,
        ],
        [
          -15991e-8, 17904e-8, -87813e-9, -13484e-8, -21545e-8, 1625e-7,
          -34003e-9, 97004e-10, 33225e-8, -12263e-9, -22052e-8, 19658e-9,
          31312e-8, 0.25011, -0.0012486, -0.004157, -0.0017783, 34537e-8, 0, 9,
        ],
        [
          -23463e-8, 21835e-8, -63493e-9, -14736e-8, -33164e-8, 17969e-8,
          -14148e-9, -95995e-10, 49207e-8, -27079e-9, -33842e-8, 56719e-9,
          60745e-8, 0.25016, -0.0011734, -0.0051678, -0.0022649, 5319e-7, 0, 9,
        ],
        [
          -31006e-8, 2123e-7, 24951e-9, -15321e-8, -45756e-8, 18361e-8,
          16881e-9, -39725e-9, 66767e-8, -38215e-9, -463e-6, 7933e-8, 0.0010495,
          0.25023, -0.0010885, -0.0061701, -0.0027756, 75314e-8, 0, 9,
        ],
        [
          -38814e-8, 20773e-8, 11817e-8, -15765e-8, -60136e-8, 20068e-8,
          57194e-9, -73541e-9, 83725e-8, -58919e-9, -61051e-8, 15854e-8,
          0.0016726, 0.2503, -97667e-8, -0.007155, -0.0033222, 0.0010017, 0, 9,
        ],
        [
          -47881e-8, 25579e-8, 19161e-8, -12089e-8, -77067e-8, 15341e-8,
          10396e-8, -10939e-8, 0.0010072, -92435e-9, -77665e-8, 23669e-8,
          0.0025132, 0.25035, -80096e-8, -0.0081005, -0.003903, 0.0012878,
          -0.37136, 1.32,
        ],
        [
          -54791e-8, 22249e-8, 36582e-8, -80174e-9, -95008e-8, 10233e-8,
          14871e-8, -14266e-8, 0.0011431, -126e-6, -95093e-8, 36656e-8,
          0.0036109, 0.25043, -66865e-8, -0.0090053, -0.0045194, 0.0015738,
          -0.36623, 1.28,
        ],
        [
          -61816e-8, 25291e-8, 49745e-8, -19556e-9, -0.0011447, 27231e-9,
          18447e-8, -16169e-8, 0.0012388, -17408e-8, -0.001139, 53835e-8,
          0.0050102, 0.25049, -4635e-7, -0.0098764, -0.005184, 0.0018808,
          -0.37314, 1.26,
        ],
        [
          -66813e-8, 26374e-8, 68039e-8, 55654e-9, -0.0013597, -69653e-9,
          20489e-8, -16544e-8, 0.0012807, -23e-5, -0.0013501, 77718e-8,
          0.0067618, 0.25055, -23769e-8, -0.010691, -0.0058935, 0.0021823,
          -0.41987, 1.28,
        ],
        [
          -70933e-8, 35801e-8, 80066e-8, 1505e-7, -0.00159, -19781e-8, 20475e-8,
          -14693e-8, 0.0012589, -30173e-8, -0.0015847, 0.0010849, 0.0089248,
          0.2506, 24498e-9, -0.011406, -0.0066644, 0.0024589, -0.41391, 1.24,
        ],
        [
          -70507e-8, 36599e-8, 0.0010457, 20387e-8, -0.0018066, -23386e-8,
          16585e-8, -82615e-9, 0.0011486, -37049e-8, -0.001783, 0.0014495,
          0.011569, 0.25067, 24955e-8, -0.012095, -0.0074771, 0.0027194,
          -0.37834, 1.18,
        ],
        [
          -69289e-8, 50785e-8, 0.0012173, 23028e-8, -0.0020625, -22088e-8,
          99485e-9, 63828e-10, 99888e-8, -44007e-8, -0.0020244, 0.0018627,
          0.014777, 0.25077, 44971e-8, -0.012639, -0.0083462, 0.0029074,
          -0.41402, 1.18,
        ],
        [
          -64925e-8, 69665e-8, 0.0013781, 20126e-8, -0.0023202, -67308e-9,
          -69767e-12, 13693e-8, 80351e-8, -50257e-8, -0.0022771, 0.0023724,
          0.018649, 0.25084, 70752e-8, -0.013049, -0.0092941, 0.0030503,
          -0.4516, 1.18,
        ],
        [
          -5835e-7, 97991e-8, 0.0015249, 14205e-8, -0.0026319, 20991e-8,
          -95721e-9, 2868e-7, 64462e-8, -60563e-8, -0.002592, 0.0029053,
          0.023301, 0.25094, 95523e-8, -0.01332, -0.010288, 0.003133, -0.51564,
          1.2,
        ],
        [
          -47606e-8, 0.0012402, 0.0017463, 58666e-9, -0.0029813, 61822e-8,
          -1883e-7, 46064e-8, 53344e-8, -65696e-8, -0.0029617, 0.0036874,
          0.028866, 0.25101, 0.0012481, -0.013479, -0.011329, 0.0032142,
          -0.55289, 1.2,
        ],
        [
          -3713e-7, 0.0016365, 0.0018592, -39691e-9, -0.0034398, 0.0012132,
          -20325e-8, 57292e-8, 5306e-7, -63723e-8, -0.0034694, 0.0049025,
          0.035475, 0.25112, 0.0015411, -0.013422, -0.012412, 0.0032986,
          -0.58057, 1.18,
        ],
        [
          -29584e-8, 0.0020912, 0.0018472, -49461e-9, -0.0038977, 0.0017609,
          -11242e-8, 61302e-8, 58879e-8, -43336e-8, -0.0040592, 0.0067404,
          0.043227, 0.25128, 0.0017312, -0.013254, -0.013488, 0.0035144,
          -0.73612, 1.28,
        ],
      ],
      stops: [
        [
          [-2e-6, -1624e-7, 272e-6, 0.9962743],
          [59e-7, -1792e-7, 2657e-7, 0.9959186],
          [-123e-7, -1821e-7, 2725e-7, 0.9923692],
          [-327e-7, -1833e-7, 2701e-7, 0.9829642],
          [-585e-7, -1836e-7, 2747e-7, 0.9740113],
          [-731e-7, -1861e-7, 2769e-7, 0.9639619],
          [-749e-7, -1891e-7, 2785e-7, 0.9461829],
          [-42e-6, -1908e-7, 285e-6, 0.9264269],
          [382e-7, -1894e-7, 2849e-7, 0.8980525],
          [1865e-7, -1901e-7, 2862e-7, 0.8678609],
          [4211e-7, -1924e-7, 2941e-7, 0.8349909],
          [7691e-7, -1989e-7, 3062e-7, 0.8006697],
          [0.0012585, -2095e-7, 3224e-7, 0.7627211],
          [0.0019101, -2258e-7, 3499e-7, 0.7270859],
          [0.0027403, -2398e-7, 3695e-7, 0.6805995],
          [0.003726, -2531e-7, 3903e-7, 0.6270329],
          [0.004782, -2693e-7, 4126e-7, 0.5646453],
          [0.0057159, -2824e-7, 4335e-7, 0.500271],
          [0.006178, -2892e-7, 4425e-7, 0.4310887],
          [0.0055926, -2673e-7, 3992e-7, 0.3518488],
        ],
        [
          [37e-7, -421e-7, 616e-7, 0.9989729],
          [1e-7, -422e-7, 619e-7, 0.9984275],
          [-126e-7, -419e-7, 613e-7, 0.9930271],
          [-309e-7, -41e-6, 609e-7, 0.9845837],
          [-505e-7, -409e-7, 608e-7, 0.9759978],
          [-631e-7, -406e-7, 603e-7, 0.9611297],
          [-606e-7, -412e-7, 615e-7, 0.9466679],
          [-287e-7, -416e-7, 623e-7, 0.9273517],
          [467e-7, -44e-6, 658e-7, 0.9085369],
          [1864e-7, -47e-6, 706e-7, 0.885675],
          [413e-6, -523e-7, 787e-7, 0.8619072],
          [751e-6, -609e-7, 915e-7, 0.838484],
          [0.0012287, -727e-7, 1094e-7, 0.8141071],
          [0.0018679, -885e-7, 133e-6, 0.7865457],
          [0.0026783, -11e-5, 1642e-7, 0.7611897],
          [0.0036411, -1362e-7, 2039e-7, 0.7316225],
          [0.0046804, -1663e-7, 2493e-7, 0.7025916],
          [0.0056098, -1943e-7, 2917e-7, 0.6604415],
          [0.0060661, -2156e-7, 328e-6, 0.6071514],
          [0.0054673, -2071e-7, 3116e-7, 0.5294943],
        ],
        [
          [53e-7, 387e-7, -576e-7, 0.9974118],
          [2e-7, 387e-7, -58e-6, 0.9969739],
          [-195e-7, 393e-7, -586e-7, 0.9922393],
          [-486e-7, 401e-7, -598e-7, 0.984752],
          [-82e-6, 41e-6, -611e-7, 0.9748454],
          [-1115e-7, 419e-7, -623e-7, 0.960606],
          [-1273e-7, 43e-6, -633e-7, 0.9433016],
          [-1147e-7, 431e-7, -639e-7, 0.9249261],
          [-563e-7, 429e-7, -627e-7, 0.9043578],
          [687e-7, 408e-7, -602e-7, 0.8840306],
          [2819e-7, 376e-7, -549e-7, 0.8603566],
          [6123e-7, 315e-7, -459e-7, 0.8357333],
          [0.0010846, 227e-7, -322e-7, 0.8095902],
          [0.0017234, 99e-7, -13e-6, 0.783736],
          [0.0025369, -73e-7, 127e-7, 0.7576354],
          [0.0035026, -288e-7, 447e-7, 0.7287883],
          [0.0045395, -531e-7, 808e-7, 0.7001316],
          [0.0054566, -766e-7, 1148e-7, 0.6665816],
          [0.0058919, -893e-7, 1341e-7, 0.6289019],
          [0.0052471, -776e-7, 1162e-7, 0.5825162],
        ],
      ],
    },
    {
      d: 0.012602,
      eps: [14957e-8, 0, -21066e-8],
      rows: [
        [
          23688e-9, -22853e-10, -12404e-8, 75828e-11, 25576e-10, -17634e-10,
          -10264e-11, 43409e-12, 20871e-13, -22369e-12, 25565e-10, -51187e-10,
          8354e-12, 0.24711, -0.0012063, -34549e-10, -14489e-10, 61705e-14, 0,
          9,
        ],
        [
          14242e-9, 32418e-10, -12339e-8, -65401e-9, -10257e-9, 54996e-9,
          -31374e-9, 12309e-9, 21666e-9, 47118e-11, -1083e-8, -28906e-10,
          71125e-10, 0.24712, -0.0011971, -0.0010381, -42804e-8, 20932e-9, 0, 9,
        ],
        [
          -1404e-8, 19182e-9, -11715e-8, -12489e-8, -51767e-9, 10294e-8,
          -57353e-9, 20528e-9, 87585e-9, -20279e-10, -53788e-9, 42198e-10,
          42185e-9, 0.24713, -0.0011712, -0.0020721, -86174e-8, 83056e-9, 0, 9,
        ],
        [
          -6278e-8, 57683e-9, -11689e-8, -17568e-8, -12007e-8, 13674e-8,
          -74659e-9, 21499e-9, 19581e-8, -54667e-10, -12423e-8, 10744e-9,
          13348e-8, 0.24717, -0.0011343, -0.0031021, -0.0013065, 18529e-8, 0, 9,
        ],
        [
          -12472e-8, 94525e-9, -10389e-8, -22291e-8, -20636e-8, 17234e-8,
          -79545e-9, 12655e-9, 33626e-8, -13059e-9, -21313e-8, 17252e-9,
          30986e-8, 0.2472, -0.0010712, -0.0041222, -0.0017681, 32609e-8, 0, 9,
        ],
        [
          -19793e-8, 13384e-8, -81986e-9, -25944e-8, -30974e-8, 19313e-8,
          -71717e-9, -64792e-10, 50018e-8, -21814e-9, -32119e-8, 34064e-9,
          6012e-7, 0.24725, -99425e-8, -0.0051311, -0.0022517, 50213e-8, 0, 9,
        ],
        [
          -27206e-8, 13764e-8, -39457e-10, -28655e-8, -44081e-8, 20352e-8,
          -51636e-9, -35323e-9, 67924e-8, -32932e-9, -45286e-8, 75321e-9,
          0.0010388, 0.24731, -90827e-8, -0.0061277, -0.0027604, 70986e-8, 0, 9,
        ],
        [
          -34858e-8, 13806e-8, 8898e-8, -30375e-8, -58656e-8, 2108e-7,
          -20785e-9, -6912e-8, 85669e-8, -54525e-9, -60002e-8, 14685e-8,
          0.0016559, 0.24737, -79076e-8, -0.0071025, -0.003303, 94552e-8, 0, 9,
        ],
        [
          -42438e-8, 13138e-8, 21107e-8, -29168e-8, -74293e-8, 17436e-8,
          15982e-9, -10698e-8, 0.0010245, -8016e-8, -75734e-8, 23197e-8,
          0.0024886, 0.24743, -65647e-8, -0.0080338, -0.0038782, 0.0012005,
          -0.20978, 1.16,
        ],
        [
          -5036e-7, 17006e-8, 31132e-8, -25326e-8, -91941e-8, 10385e-8,
          51879e-9, -13896e-8, 0.0011702, -11614e-8, -93419e-8, 35134e-8,
          0.0035765, 0.24748, -48511e-8, -0.0089314, -0.0044957, 0.0014747,
          -0.23619, 1.16,
        ],
        [
          -56966e-8, 20346e-8, 44181e-8, -20091e-8, -0.0011169, 11387e-9,
          80252e-9, -16286e-8, 0.001273, -15834e-8, -0.0011298, 52942e-8,
          0.004964, 0.24754, -29066e-8, -0.0097761, -0.0051557, 0.0017485,
          -0.28353, 1.18,
        ],
        [
          -61534e-8, 21926e-8, 61909e-8, -12281e-8, -0.001319, -11154e-8,
          94769e-9, -16755e-8, 0.0013229, -21916e-8, -0.0013178, 7169e-7,
          0.0067021, 0.24759, -95478e-9, -0.010588, -0.0058571, 0.0020221,
          -0.31054, 1.18,
        ],
        [
          -6396e-7, 25851e-8, 80406e-8, -59175e-9, -0.0015549, -21222e-8,
          80401e-9, -14718e-8, 0.0013, -26874e-8, -0.0015549, 0.0010557,
          0.0088502, 0.24764, 15173e-8, -0.011317, -0.0066147, 0.0022671,
          -0.34626, 1.18,
        ],
        [
          -64086e-8, 34312e-8, 972e-6, 11009e-9, -0.0017894, -30352e-8,
          41782e-9, -95058e-9, 0.0012068, -34564e-8, -0.0017801, 0.0014213,
          0.011479, 0.24766, 44106e-8, -0.011958, -0.0074378, 0.0024818,
          -0.37192, 1.18,
        ],
        [
          -61295e-8, 45585e-8, 0.0011748, 10027e-9, -0.0020423, -25475e-8,
          -38817e-9, -33644e-11, 0.0010578, -40171e-8, -0.002013, 0.0018497,
          0.014673, 0.24774, 6331e-7, -0.012502, -0.0083036, 0.0026291,
          -0.42861, 1.2,
        ],
        [
          -55474e-8, 62782e-8, 0.0013762, -43127e-9, -0.0023114, -62555e-9,
          -14496e-8, 13331e-8, 88125e-8, -47324e-8, -0.0022729, 0.0023662,
          0.018534, 0.24781, 86107e-8, -0.012917, -0.0092346, 0.0027126,
          -0.48836, 1.22,
        ],
        [
          -43754e-8, 7164e-7, 0.0017563, -16408e-8, -0.0026256, 34152e-8,
          -27115e-8, 31113e-8, 72379e-8, -53513e-8, -0.0025858, 0.0030629,
          0.023184, 0.24786, 0.0011661, -0.013209, -0.010218, 0.0027555,
          -0.5482, 1.24,
        ],
        [
          -32697e-8, 0.0010771, 0.0018802, -26632e-8, -0.0029769, 82982e-8,
          -36676e-8, 4827e-7, 68362e-8, -60772e-8, -0.0029687, 0.0038678,
          0.02876, 0.24795, 0.0013826, -0.013341, -0.011239, 0.0027509,
          -0.62091, 1.26,
        ],
        [
          -19723e-8, 0.0015031, 0.0019524, -30646e-8, -0.0034418, 0.0013162,
          -38623e-8, 60166e-8, 82516e-8, -60798e-8, -0.0034578, 0.0049701,
          0.035398, 0.24802, 0.0016712, -0.013281, -0.012322, 0.0027923,
          -0.57475, 1.18,
        ],
        [
          -97679e-9, 0.002007, 0.001893, -27799e-8, -0.00385, 0.0018179,
          -26523e-8, 60442e-8, 0.0010724, -44523e-8, -0.0040482, 0.0068876,
          0.0432, 0.24811, 0.0019378, -0.013163, -0.013407, 0.0030333, -0.63066,
          1.18,
        ],
      ],
      stops: [
        [
          [98e-7, -1779e-7, 2279e-7, 0.9944549],
          [27e-7, -1817e-7, 2625e-7, 0.9967634],
          [-1e-7, -175e-6, 2609e-7, 0.9937634],
          [93e-7, -178e-6, 2659e-7, 0.9853444],
          [241e-7, -1774e-7, 264e-6, 0.9703535],
          [59e-6, -179e-6, 2713e-7, 0.9607832],
          [124e-6, -1831e-7, 2747e-7, 0.9458438],
          [2376e-7, -1879e-7, 2807e-7, 0.9268611],
          [4211e-7, -1903e-7, 2862e-7, 0.902865],
          [6914e-7, -1925e-7, 2906e-7, 0.870404],
          [0.0010697, -1964e-7, 3021e-7, 0.8388527],
          [0.001588, -2053e-7, 3147e-7, 0.8027598],
          [0.0022767, -2191e-7, 3385e-7, 0.7673584],
          [0.0031628, -2408e-7, 3728e-7, 0.7336296],
          [0.0042816, -2604e-7, 4e-4, 0.6851554],
          [0.0056104, -2777e-7, 4261e-7, 0.628219],
          [0.0070585, -3016e-7, 4597e-7, 0.5689183],
          [0.0084365, -3245e-7, 4931e-7, 0.501584],
          [0.0093716, -3388e-7, 5132e-7, 0.4297251],
          [0.009253, -3238e-7, 4869e-7, 0.3504253],
        ],
        [
          [-6e-7, -374e-7, 552e-7, 0.9985301],
          [9e-7, -373e-7, 557e-7, 0.9972085],
          [41e-7, -371e-7, 551e-7, 0.9927763],
          [133e-7, -369e-7, 553e-7, 0.9854449],
          [338e-7, -372e-7, 557e-7, 0.975886],
          [73e-6, -374e-7, 566e-7, 0.9625963],
          [142e-6, -387e-7, 584e-7, 0.9465785],
          [2554e-7, -405e-7, 612e-7, 0.9285407],
          [4295e-7, -438e-7, 662e-7, 0.9089528],
          [6874e-7, -484e-7, 738e-7, 0.8873509],
          [0.0010544, -558e-7, 857e-7, 0.8650593],
          [0.0015612, -669e-7, 1014e-7, 0.8404191],
          [0.0022375, -819e-7, 1238e-7, 0.8164078],
          [0.0031135, -1019e-7, 153e-6, 0.788674],
          [0.0042027, -1275e-7, 1923e-7, 0.7640101],
          [0.0054942, -1603e-7, 2412e-7, 0.7383362],
          [0.0069156, -1976e-7, 2957e-7, 0.7063762],
          [0.0082748, -2341e-7, 3533e-7, 0.6656881],
          [0.009188, -2648e-7, 4009e-7, 0.6126777],
          [0.0090399, -262e-6, 3968e-7, 0.5291817],
        ],
        [
          [9e-7, 428e-7, -624e-7, 0.9983684],
          [0, 427e-7, -634e-7, 0.9975362],
          [-37e-7, 431e-7, -637e-7, 0.9919602],
          [-63e-7, 435e-7, -643e-7, 0.9830338],
          [-12e-7, 441e-7, -648e-7, 0.974074],
          [197e-7, 445e-7, -652e-7, 0.960903],
          [688e-7, 446e-7, -649e-7, 0.9448534],
          [1609e-7, 437e-7, -641e-7, 0.9259496],
          [3157e-7, 419e-7, -609e-7, 0.9055393],
          [5553e-7, 392e-7, -566e-7, 0.8831435],
          [9081e-7, 337e-7, -481e-7, 0.8615636],
          [0.001404, 254e-7, -358e-7, 0.8370235],
          [0.0020742, 132e-7, -18e-6, 0.8125969],
          [0.0029471, -28e-7, 68e-7, 0.7863474],
          [0.0040395, -248e-7, 392e-7, 0.7595368],
          [0.0053356, -521e-7, 797e-7, 0.7335354],
          [0.0067582, -836e-7, 1262e-7, 0.703668],
          [0.0081128, -1145e-7, 173e-6, 0.6725135],
          [0.009018, -1365e-7, 2054e-7, 0.6340243],
          [0.008827, -1327e-7, 1991e-7, 0.5871098],
        ],
      ],
    },
    {
      d: 0.033079,
      eps: [30006e-8, 0, -34836e-8],
      rows: [
        [
          73182e-9, -15514e-8, -10563e-8, 55062e-11, 41989e-10, -16103e-10,
          -17057e-11, 48073e-12, 19757e-13, -41749e-13, 41977e-10, -84009e-10,
          82043e-13, 0.24252, -92949e-8, -34032e-10, -14341e-10, 60372e-14, 0,
          9,
        ],
        [
          60293e-9, -13164e-8, -11883e-8, -93727e-9, -16796e-9, 45562e-9,
          -49382e-9, 13576e-9, 24968e-9, -17402e-10, -17187e-9, 18844e-10,
          6991e-9, 0.24253, -92316e-8, -0.001025, -42358e-8, 18779e-9, 0, 9,
        ],
        [
          27365e-9, -87419e-9, -1419e-7, -19864e-8, -5793e-8, 11538e-8,
          -93929e-9, 2298e-8, 93668e-9, -37571e-10, -60425e-9, 72461e-10,
          41479e-9, 0.24254, -89321e-8, -0.0020501, -85307e-8, 76224e-9, 0, 9,
        ],
        [
          -19131e-9, -51735e-9, -14089e-8, -28728e-8, -12142e-8, 15588e-8,
          -1301e-7, 24914e-9, 2033e-7, -40003e-10, -1265e-7, 1046e-8, 13126e-8,
          0.24256, -8531e-7, -0.0030684, -0.0012933, 16958e-8, 0, 9,
        ],
        [
          -79823e-9, -10616e-9, -1312e-7, -36948e-8, -20761e-8, 19533e-8,
          -15326e-8, 1707e-8, 34783e-8, -98767e-10, -2159e-7, 18779e-9,
          30477e-8, 0.24259, -7905e-7, -0.0040797, -0.0017502, 29825e-8, 0, 9,
        ],
        [
          -14598e-8, 50982e-10, -82603e-9, -43654e-8, -30978e-8, 21466e-8,
          -16229e-8, -21021e-10, 51654e-8, -18658e-9, -32194e-8, 33075e-9,
          59142e-8, 0.24263, -71144e-8, -0.0050687, -0.0022281, 45803e-8, 0, 9,
        ],
        [
          -21777e-8, 15315e-9, -12992e-9, -4908e-7, -4365e-7, 2208e-7,
          -15851e-8, -30743e-9, 69952e-8, -29983e-9, -45149e-8, 75385e-9,
          0.0010221, 0.24268, -62849e-8, -0.0060487, -0.0027319, 64341e-8, 0, 9,
        ],
        [
          -29062e-8, 15688e-9, 83143e-9, -53648e-8, -58304e-8, 2235e-7,
          -14647e-8, -64775e-9, 88328e-8, -39626e-9, -60267e-8, 15577e-8,
          0.0016298, 0.24273, -51969e-8, -0.0070214, -0.0032664, 85497e-8, 0, 9,
        ],
        [
          -36304e-8, 12855e-9, 20802e-8, -5481e-7, -74453e-8, 18075e-8,
          -12572e-8, -10209e-8, 0.0010599, -61831e-9, -76211e-8, 23832e-8,
          0.0024501, 0.24278, -38425e-8, -0.0079454, -0.0038343, 0.0010848,
          -0.062246, 1.02,
        ],
        [
          -435e-6, 42376e-9, 31971e-8, -52908e-8, -92113e-8, 99746e-9,
          -10197e-8, -13766e-8, 0.0012104, -98795e-9, -93976e-8, 35791e-8,
          0.0035226, 0.24281, -19062e-8, -0.0088196, -0.0044458, 0.0013233,
          -0.37165, 1.3,
        ],
        [
          -48156e-8, 76938e-10, 51913e-8, -50933e-8, -0.0011123, 21951e-9,
          -91959e-9, -15729e-8, 0.0013099, -12786e-8, -0.0011209, 53875e-8,
          0.0048917, 0.24286, -38041e-9, -0.0096748, -0.0050916, 0.0015608,
          -0.38627, 1.28,
        ],
        [
          -52289e-8, 43335e-9, 67085e-8, -45643e-8, -0.001311, -96535e-9,
          -92118e-9, -16465e-8, 0.0013536, -17301e-8, -0.0013215, 77203e-8,
          0.0066086, 0.24288, 1823e-7, -0.010456, -0.0057925, 0.001783,
          -0.39597, 1.26,
        ],
        [
          -53716e-8, 69845e-9, 88158e-8, -40718e-8, -0.0015569, -20468e-8,
          -11658e-8, -14824e-8, 0.0013343, -21969e-8, -0.0015637, 0.0011155,
          0.0087335, 0.2429, 4366e-7, -0.011168, -0.0065423, 0.0019742,
          -0.40358, 1.24,
        ],
        [
          -52193e-8, 11158e-8, 0.0011013, -37733e-8, -0.0017745, -25543e-8,
          -17537e-8, -89837e-9, 0.0012346, -27664e-8, -0.0017639, 0.0014619,
          0.011338, 0.24294, 63709e-8, -0.011812, -0.0073393, 0.0021215,
          -0.41593, 1.22,
        ],
        [
          -49292e-8, 28984e-8, 0.0012354, -38393e-8, -0.0020302, -22268e-8,
          -26162e-8, -44765e-10, 0.0010919, -34196e-8, -0.002012, 0.0018993,
          0.014511, 0.24297, 89166e-8, -0.012305, -0.0082161, 0.0021938,
          -0.45133, 1.22,
        ],
        [
          -41292e-8, 4358e-7, 0.0014667, -45926e-8, -0.0022895, -12957e-9,
          -38795e-8, 13432e-8, 92003e-8, -39911e-8, -0.0022624, 0.0024402,
          0.018357, 0.24301, 0.0011009, -0.012719, -0.0091311, 0.0021951,
          -0.44438, 1.18,
        ],
        [
          -31842e-8, 78468e-8, 0.0015511, -53472e-8, -0.0026158, 28658e-8,
          -50494e-8, 28653e-8, 83298e-8, -53059e-8, -0.0025956, 0.0030416,
          0.023004, 0.24305, 0.0013274, -0.012989, -0.010109, 0.0021352,
          -0.48465, 1.18,
        ],
        [
          -17643e-8, 0.0011658, 0.0016491, -61779e-8, -0.0030074, 70515e-8,
          -60408e-8, 43962e-8, 90468e-8, -63273e-8, -0.0030187, 0.0038731,
          0.028599, 0.24308, 0.0015926, -0.013077, -0.011158, 0.0020363,
          -0.57688, 1.22,
        ],
        [
          -38385e-10, 0.0015861, 0.0017374, -70913e-8, -0.0034714, 0.0013439,
          -64407e-8, 5738e-7, 0.0012444, -62659e-8, -0.0035036, 0.0050299,
          0.035287, 0.24314, 0.0018077, -0.013032, -0.012219, 0.001987,
          -0.65778, 1.26,
        ],
        [
          16229e-8, 0.0020155, 0.001767, -64253e-8, -0.0038656, 0.0018642,
          -53639e-8, 5995e-7, 0.0018175, -44251e-8, -0.004095, 0.007157,
          0.043174, 0.24318, 0.0020761, -0.012948, -0.013275, 0.0022052,
          -0.69001, 1.24,
        ],
      ],
      stops: [
        [
          [-107e-7, -1647e-7, 2142e-7, 1.0004093],
          [-95e-7, -1681e-7, 2584e-7, 0.999516],
          [235e-7, -1697e-7, 2519e-7, 0.9942616],
          [737e-7, -1699e-7, 2563e-7, 0.9869422],
          [1554e-7, -1746e-7, 2539e-7, 0.9767666],
          [2719e-7, -1781e-7, 2612e-7, 0.9606425],
          [4429e-7, -1761e-7, 2679e-7, 0.9465947],
          [6826e-7, -1838e-7, 2795e-7, 0.931339],
          [0.001029, -1914e-7, 2874e-7, 0.9079033],
          [0.0014945, -1961e-7, 2988e-7, 0.8787126],
          [0.0021077, -2063e-7, 3127e-7, 0.8458878],
          [0.0029012, -2192e-7, 3346e-7, 0.8140687],
          [0.0039144, -2402e-7, 366e-6, 0.7774753],
          [0.0051873, -2601e-7, 4108e-7, 0.7410163],
          [0.0067881, -2917e-7, 4392e-7, 0.687242],
          [0.0086678, -3143e-7, 4872e-7, 0.6343326],
          [0.0107629, -3511e-7, 5358e-7, 0.5711117],
          [0.0128675, -3926e-7, 591e-6, 0.5061311],
          [0.0145839, -4225e-7, 6362e-7, 0.4333876],
          [0.0152403, -4172e-7, 6305e-7, 0.3479651],
        ],
        [
          [-84e-7, -296e-7, 443e-7, 0.9975706],
          [-7e-7, -29e-6, 449e-7, 0.9975682],
          [296e-7, -296e-7, 452e-7, 0.9921111],
          [823e-7, -302e-7, 462e-7, 0.9855156],
          [166e-6, -309e-7, 473e-7, 0.97486],
          [2882e-7, -324e-7, 501e-7, 0.9624382],
          [4616e-7, -349e-7, 538e-7, 0.9471241],
          [7048e-7, -386e-7, 594e-7, 0.9296907],
          [0.001036, -437e-7, 675e-7, 0.9094091],
          [0.0014831, -513e-7, 789e-7, 0.8890827],
          [0.0020773, -614e-7, 948e-7, 0.8647164],
          [0.0028511, -764e-7, 1164e-7, 0.8422321],
          [0.0038472, -951e-7, 1466e-7, 0.8187507],
          [0.0051011, -1226e-7, 1859e-7, 0.7946238],
          [0.0066439, -1558e-7, 2353e-7, 0.7672707],
          [0.008468, -198e-6, 2996e-7, 0.7437787],
          [0.0105134, -2478e-7, 3739e-7, 0.712714],
          [0.0125802, -3006e-7, 4532e-7, 0.6733499],
          [0.0142406, -3466e-7, 5289e-7, 0.6197356],
          [0.0148649, -3599e-7, 5355e-7, 0.527718],
        ],
        [
          [-49e-7, 49e-6, -714e-7, 1.0001464],
          [-2e-7, 49e-6, -715e-7, 1.0000909],
          [215e-7, 491e-7, -715e-7, 0.9946188],
          [619e-7, 491e-7, -715e-7, 0.9859121],
          [1277e-7, 489e-7, -711e-7, 0.9759887],
          [2283e-7, 482e-7, -694e-7, 0.9625325],
          [3801e-7, 47e-6, -68e-6, 0.9470316],
          [5978e-7, 447e-7, -643e-7, 0.9301296],
          [9057e-7, 41e-6, -586e-7, 0.9078905],
          [0.0013293, 356e-7, -504e-7, 0.886405],
          [0.0019027, 273e-7, -374e-7, 0.864906],
          [0.0026631, 154e-7, -197e-7, 0.8407207],
          [0.0036494, -16e-7, 52e-7, 0.8157611],
          [0.0048997, -234e-7, 387e-7, 0.7913976],
          [0.0064429, -525e-7, 819e-7, 0.7655131],
          [0.0082749, -899e-7, 1367e-7, 0.740688],
          [0.0103258, -1325e-7, 2008e-7, 0.7126127],
          [0.0123992, -1779e-7, 2684e-7, 0.6809329],
          [0.0140749, -2149e-7, 3233e-7, 0.6434531],
          [0.0146211, -2231e-7, 3377e-7, 0.5951299],
        ],
      ],
    },
    {
      d: 0.066159,
      eps: [60523e-8, 0, -51994e-8],
      rows: [
        [
          12315e-8, -29009e-8, -14998e-8, 33667e-11, -14503e-12, -15382e-10,
          -27145e-11, 54419e-12, 1805e-12, 6354e-12, -15656e-12, 26334e-12,
          79733e-13, 0.23547, -51308e-8, -33239e-10, -14101e-10, 57699e-14, 0,
          9,
        ],
        [
          1149e-7, -28981e-8, -14276e-8, -15626e-8, -98649e-10, 61411e-9,
          -78669e-9, 15322e-9, 23512e-9, -11688e-11, -10974e-9, -40992e-10,
          68022e-10, 0.23548, -50722e-8, -0.0010047, -41646e-8, 16253e-9, 0, 9,
        ],
        [
          85329e-9, -25813e-8, -15367e-8, -3141e-7, -47951e-9, 13027e-8,
          -15216e-8, 26514e-9, 92792e-9, -13122e-10, -51436e-9, 21967e-13,
          40378e-9, 0.23549, -48052e-8, -0.002007, -83851e-8, 65126e-9, 0, 9,
        ],
        [
          38009e-9, -21298e-8, -15816e-8, -45859e-8, -11463e-8, 18272e-8,
          -21559e-8, 30052e-9, 20743e-8, -60793e-10, -12099e-8, 47428e-10,
          12781e-8, 0.23551, -43827e-8, -0.003005, -0.0012713, 14471e-8, 0, 9,
        ],
        [
          -18992e-9, -18185e-8, -13615e-8, -59759e-8, -19963e-8, 22901e-8,
          -26761e-8, 23244e-9, 35578e-8, -69119e-10, -21028e-8, 13561e-9,
          29681e-8, 0.23552, -37132e-8, -0.0039908, -0.0017194, 25705e-8, 0, 9,
        ],
        [
          -87824e-9, -13816e-8, -11364e-8, -71397e-8, -30808e-8, 24755e-8,
          -30464e-8, 56128e-10, 52979e-8, -12638e-9, -32279e-8, 3914e-8,
          57614e-8, 0.23555, -30105e-8, -0.0049688, -0.0021889, 39163e-8, 0, 9,
        ],
        [
          -15789e-8, -12163e-8, -50968e-9, -81371e-8, -42916e-8, 25212e-8,
          -32736e-8, -22019e-9, 71661e-8, -22283e-9, -44962e-8, 77477e-9,
          99603e-8, 0.23558, -20521e-8, -0.0059297, -0.0026847, 54783e-8, 0, 9,
        ],
        [
          -22034e-8, -15807e-8, 8351e-8, -8956e-7, -56819e-8, 23561e-8,
          -33971e-8, -5811e-8, 90252e-8, -27764e-9, -59265e-8, 14622e-8,
          0.0015888, 0.23564, -13768e-8, -0.0068607, -0.0032066, 71199e-8, 0, 9,
        ],
        [
          -28759e-8, -16428e-8, 20776e-8, -95071e-8, -72218e-8, 19243e-8,
          -34446e-8, -95545e-9, 0.0010775, -41248e-9, -74811e-8, 23098e-8,
          0.0023898, 0.23566, -19613e-10, -0.007766, -0.0037644, 8973e-7,
          -0.076886, 1.04,
        ],
        [
          -35115e-8, -15476e-8, 34209e-8, -97463e-8, -89994e-8, 11055e-8,
          -34744e-8, -13035e-8, 0.0012246, -59991e-9, -92522e-8, 36174e-8,
          0.003438, 0.23567, 18035e-8, -0.0086415, -0.0043602, 0.0010915,
          -0.060285, 1,
        ],
        [
          -39967e-8, -15474e-8, 50925e-8, -97662e-8, -0.0010912, 73174e-10,
          -35634e-8, -15674e-8, 0.0013219, -82589e-9, -0.0011189, 55104e-8,
          0.004778, 0.23567, 37674e-8, -0.0094538, -0.0050003, 0.0012656,
          -0.37773, 1.28,
        ],
        [
          -42687e-8, -16545e-8, 71092e-8, -97796e-8, -0.0012802, -85234e-9,
          -38342e-8, -16195e-8, 0.0013491, -1009e-7, -0.0012983, 77136e-8,
          0.0064613, 0.23571, 51157e-8, -0.010218, -0.0056792, 0.0014089,
          -0.30404, 1.18,
        ],
        [
          -44294e-8, -86311e-9, 85747e-8, -93298e-8, -0.0015134, -24239e-8,
          -42481e-8, -14964e-8, 0.00131, -14678e-8, -0.00153, 0.0010974,
          0.0085492, 0.23568, 79065e-8, -0.010894, -0.0064224, 0.0015215,
          -0.38085, 1.22,
        ],
        [
          -42487e-8, -12594e-9, 0.0010529, -93037e-8, -0.0017441, -30297e-8,
          -50063e-8, -99516e-9, 0.0011906, -19421e-8, -0.0017447, 0.001463,
          0.011116, 0.23568, 98581e-8, -0.011499, -0.0072101, 0.0015636,
          -0.34681, 1.16,
        ],
        [
          -38037e-8, 14209e-8, 0.0012187, -95735e-8, -0.0019958, -27756e-8,
          -60768e-8, -14659e-9, 0.0010274, -26408e-8, -0.0019806, 0.0018729,
          0.014253, 0.23568, 0.0011833, -0.011999, -0.0080534, 0.0015269,
          -0.42711, 1.2,
        ],
        [
          -30862e-8, 44059e-8, 0.0012952, -0.0010505, -0.0022999, -93239e-9,
          -7562e-7, 12289e-8, 85424e-8, -33752e-8, -0.0022872, 0.0024937,
          0.018074, 0.2357, 0.0013521, -0.012377, -0.0089573, 0.0013844,
          -0.50973, 1.24,
        ],
        [
          -18326e-8, 7697e-7, 0.0014041, -0.0011724, -0.0026351, 26153e-8,
          -90642e-8, 28489e-8, 79008e-8, -48572e-8, -0.0026245, 0.0031765,
          0.022716, 0.23568, 0.0015632, -0.012635, -0.009924, 0.0011715,
          -0.59187, 1.28,
        ],
        [
          37213e-10, 0.0011105, 0.001572, -0.0012977, -0.0030553, 79191e-8,
          -0.0010242, 44072e-8, 0.0010158, -69551e-8, -0.0030646, 0.0040011,
          0.028342, 0.23565, 0.0018383, -0.01272, -0.010948, 91141e-8, -0.56585,
          1.22,
        ],
        [
          22724e-8, 0.0015702, 0.001619, -0.0013647, -0.0035429, 0.0014314,
          -0.0010643, 56088e-8, 0.0016747, -82455e-8, -0.0035793, 0.0053298,
          0.035113, 0.23562, 0.002056, -0.012735, -0.01199, 7547e-7, -0.58887,
          1.2,
        ],
        [
          48265e-8, 0.0018787, 0.0018025, -0.0013139, -0.0038462, 0.0021156,
          -98094e-8, 61695e-8, 0.0028489, -62695e-8, -0.0040984, 0.0075907,
          0.043136, 0.23556, 0.0023711, -0.012746, -0.013037, 98184e-8,
          -0.71117, 1.26,
        ],
      ],
      stops: [
        [
          [-1e-6, -1696e-7, 223e-6, 1.0028153],
          [-217e-7, -1416e-7, 2224e-7, 1.0022842],
          [672e-7, -1594e-7, 2288e-7, 0.9951024],
          [1853e-7, -1645e-7, 2341e-7, 0.9887049],
          [3533e-7, -1606e-7, 246e-6, 0.9807318],
          [6066e-7, -1671e-7, 2555e-7, 0.9678464],
          [942e-6, -174e-6, 2667e-7, 0.9528827],
          [0.0013879, -1793e-7, 2765e-7, 0.9345682],
          [0.0019893, -1938e-7, 2859e-7, 0.9107833],
          [0.0027614, -2053e-7, 3062e-7, 0.8832783],
          [0.0037396, -2154e-7, 3343e-7, 0.8533887],
          [0.0049704, -2398e-7, 3662e-7, 0.8216778],
          [0.0065116, -2681e-7, 4061e-7, 0.7848277],
          [0.0084193, -3065e-7, 4645e-7, 0.7485072],
          [0.0107773, -3323e-7, 5199e-7, 0.6974226],
          [0.0135646, -3808e-7, 5861e-7, 0.6399279],
          [0.0167092, -4399e-7, 6623e-7, 0.5774949],
          [0.0199984, -4971e-7, 7635e-7, 0.5100678],
          [0.0230128, -5594e-7, 8468e-7, 0.432391],
          [0.0249587, -5752e-7, 8618e-7, 0.3435464],
        ],
        [
          [-196e-7, -177e-7, 281e-7, 1.0006038],
          [-7e-7, -177e-7, 286e-7, 0.9976497],
          [696e-7, -184e-7, 293e-7, 0.9941983],
          [1911e-7, -197e-7, 324e-7, 0.9871302],
          [3717e-7, -218e-7, 35e-6, 0.9769834],
          [622e-6, -25e-6, 408e-7, 0.9653574],
          [9609e-7, -286e-7, 467e-7, 0.9489176],
          [0.0014066, -352e-7, 561e-7, 0.9312585],
          [0.0019844, -427e-7, 689e-7, 0.9117168],
          [0.0027248, -555e-7, 868e-7, 0.8921844],
          [0.0036709, -71e-6, 1101e-7, 0.8708843],
          [0.0048677, -92e-6, 142e-6, 0.8489658],
          [0.0063696, -12e-5, 1827e-7, 0.825467],
          [0.0082278, -1557e-7, 2371e-7, 0.8020463],
          [0.0104908, -2022e-7, 3073e-7, 0.7793452],
          [0.0131757, -2595e-7, 3947e-7, 0.7539354],
          [0.0162324, -3317e-7, 5013e-7, 0.726981],
          [0.0194595, -4044e-7, 6201e-7, 0.6882556],
          [0.0223802, -4826e-7, 7464e-7, 0.6301183],
          [0.0242925, -5206e-7, 7714e-7, 0.5261076],
        ],
        [
          [-155e-7, 587e-7, -848e-7, 0.9993348],
          [-7e-7, 588e-7, -842e-7, 0.9986785],
          [596e-7, 583e-7, -837e-7, 0.9927709],
          [1654e-7, 576e-7, -824e-7, 0.9862928],
          [3245e-7, 562e-7, -804e-7, 0.9759766],
          [5502e-7, 542e-7, -772e-7, 0.9615269],
          [8595e-7, 51e-6, -725e-7, 0.9466457],
          [0.0012726, 46e-6, -653e-7, 0.9300297],
          [0.0018195, 391e-7, -552e-7, 0.9102427],
          [0.0025304, 302e-7, -41e-6, 0.890231],
          [0.003449, 172e-7, -212e-7, 0.8650595],
          [0.004622, -4e-7, 56e-7, 0.8444305],
          [0.0061057, -246e-7, 411e-7, 0.8199088],
          [0.0079535, -561e-7, 887e-7, 0.7975118],
          [0.0102157, -974e-7, 15e-5, 0.7742684],
          [0.0129089, -1497e-7, 2285e-7, 0.7499863],
          [0.0159812, -2121e-7, 3221e-7, 0.7236305],
          [0.0192307, -2811e-7, 4255e-7, 0.6939515],
          [0.0221772, -3436e-7, 523e-6, 0.6567751],
          [0.0239326, -3772e-7, 5668e-7, 0.6061461],
        ],
      ],
    },
    {
      d: 0.11762,
      eps: [94599e-8, 0, -72079e-8],
      rows: [
        [
          1786e-7, -44388e-8, -18199e-8, -54807e-12, 42902e-10, -13021e-10,
          -41275e-11, 63187e-12, 16522e-13, -46673e-13, 42894e-10, -85832e-10,
          76387e-13, 0.22533, 50713e-9, -31997e-10, -13699e-10, 53543e-14, 0, 9,
        ],
        [
          16639e-8, -4214e-7, -1948e-7, -24999e-8, -15684e-9, 90785e-9,
          -12111e-8, 17948e-9, 25216e-9, -59583e-12, -16477e-9, 25361e-10,
          65262e-10, 0.22533, 62654e-9, -97426e-8, -40468e-8, 13451e-9, 0, 9,
        ],
        [
          13803e-8, -39569e-8, -19785e-8, -48565e-8, -54784e-9, 15906e-8,
          -23677e-8, 31772e-9, 95029e-9, -14888e-10, -58831e-9, 10776e-9,
          38763e-9, 0.22533, 84287e-9, -0.0019429, -81452e-8, 50943e-9, 0, 9,
        ],
        [
          94031e-9, -36627e-8, -18807e-8, -71096e-8, -11489e-8, 21476e-8,
          -34301e-8, 37423e-9, 20841e-8, -85393e-11, -12238e-8, 93883e-10,
          12274e-8, 0.22534, 12262e-8, -0.0029067, -0.0012343, 11254e-8, 0, 9,
        ],
        [
          33892e-9, -31544e-8, -1891e-7, -92387e-8, -1967e-7, 26354e-8,
          -4352e-7, 32837e-9, 35528e-8, -41956e-10, -20981e-8, 19797e-9,
          28513e-8, 0.22535, 18402e-8, -0.0038634, -0.0016703, 19595e-8, 0, 9,
        ],
        [
          -30591e-9, -29624e-8, -13741e-8, -0.0011173, -30377e-8, 2909e-7,
          -51214e-8, 16098e-9, 52894e-8, -7075e-9, -3227e-7, 43594e-9, 55367e-8,
          0.22536, 25871e-8, -0.0048017, -0.0021255, 29695e-8, 0, 9,
        ],
        [
          -98212e-9, -29524e-8, -58106e-9, -0.0012801, -41756e-8, 27732e-8,
          -57447e-8, -11993e-9, 71225e-8, -62796e-10, -44321e-8, 69676e-9,
          95764e-8, 0.22538, 3357e-7, -0.0057187, -0.0026037, 40802e-8, 0, 9,
        ],
        [
          -16284e-8, -31956e-8, 64659e-9, -0.001431, -5613e-7, 26388e-8,
          -62502e-8, -47267e-9, 89089e-8, -34864e-10, -59232e-8, 1494e-7,
          0.0015285, 0.2254, 42604e-8, -0.0066378, -0.0031105, 52821e-8, 0, 9,
        ],
        [
          -22553e-8, -34927e-8, 21107e-8, -0.0015489, -71596e-8, 21666e-8,
          -66652e-8, -85912e-9, 0.0010495, -3035e-9, -75107e-8, 24909e-8,
          0.0023008, 0.22539, 55716e-8, -0.0075137, -0.0036508, 6534e-7, 0, 9,
        ],
        [
          -28315e-8, -38085e-8, 38926e-8, -0.0016259, -88628e-8, 12187e-8,
          -70306e-8, -1259e-7, 0.001174, -33386e-10, -92541e-8, 376e-6,
          0.003313, 0.22538, 71894e-8, -0.0083391, -0.0042271, 76457e-8,
          -0.36416, 1.3,
        ],
        [
          -32789e-8, -41036e-8, 58222e-8, -0.0016813, -0.0010655, 12583e-9,
          -74725e-8, -15208e-8, 0.0012327, -32898e-10, -0.001106, 55881e-8,
          0.0046096, 0.22536, 87899e-8, -0.0091256, -0.0048425, 85491e-8, -0.37,
          1.28,
        ],
        [
          -35273e-8, -44917e-8, 82681e-8, -0.0017136, -0.0012755, -11592e-8,
          -80076e-8, -16697e-8, 0.0012157, -78151e-10, -0.0013096, 81249e-8,
          0.0062425, 0.22533, 0.0010613, -0.0098524, -0.0054987, 90369e-8,
          -0.43547, 1.32,
        ],
        [
          -36262e-8, -41946e-8, 0.0010279, -0.0017176, -0.0015029, -2712e-7,
          -87505e-8, -15576e-8, 0.0011034, -28422e-9, -0.0015317, 0.0011494,
          0.0082745, 0.22527, 0.0013021, -0.010496, -0.0062109, 89509e-8,
          -0.325, 1.18,
        ],
        [
          -35805e-8, -29649e-8, 0.0011799, -0.0017753, -0.0017319, -30395e-8,
          -98087e-8, -11101e-8, 90263e-8, -58435e-9, -0.0017486, 0.0015127,
          0.010783, 0.22523, 0.0014775, -0.011042, -0.0069786, 78818e-8,
          -0.41712, 1.24,
        ],
        [
          -3382e-7, -12205e-9, 0.0012314, -0.0018361, -0.0020239, -30324e-8,
          -0.0011193, -2598e-8, 65785e-8, -14269e-8, -0.0020341, 0.0019612,
          0.013866, 0.2252, 0.0016035, -0.011493, -0.0077851, 56795e-8,
          -0.41511, 1.2,
        ],
        [
          -2547e-7, 24284e-8, 0.0013691, -0.0019926, -0.0023371, -52267e-9,
          -0.0012967, 10852e-8, 39693e-8, -28165e-8, -0.0023477, 0.0026066,
          0.017648, 0.22513, 0.0018087, -0.011827, -0.0086683, 22269e-8,
          -0.47385, 1.22,
        ],
        [
          -11265e-8, 57341e-8, 0.0014808, -0.0021598, -0.0026973, 33658e-8,
          -0.0014842, 27301e-8, 29042e-8, -56802e-8, -0.0027095, 0.0034509,
          0.022283, 0.22502, 0.0020488, -0.012062, -0.0096188, -2215e-7,
          -0.50063, 1.2,
        ],
        [
          9211e-8, 0.0010171, 0.0015311, -0.0023078, -0.0031571, 87252e-8,
          -0.0016378, 42861e-8, 66381e-8, -0.0010159, -0.0031632, 0.0044217,
          0.027958, 0.22491, 0.0022638, -0.012162, -0.010637, -72378e-8,
          -0.52392, 1.18,
        ],
        [
          37953e-8, 0.0014555, 0.0015943, -0.0024253, -0.0036509, 0.0016557,
          -0.0017065, 53179e-8, 0.0018656, -0.0014481, -0.0036772, 0.0058392,
          0.034861, 0.22478, 0.0024614, -0.012238, -0.011685, -0.0010667,
          -0.69584, 1.3,
        ],
        [
          71552e-8, 0.0018215, 0.0016928, -0.0022824, -0.0039332, 0.002251,
          -0.0016516, 57171e-8, 0.0042383, -0.0014012, -0.004165, 0.0078607,
          0.043096, 0.22461, 0.0027462, -0.012275, -0.012768, -86569e-8,
          -0.66984, 1.22,
        ],
      ],
      stops: [
        [
          [-41e-6, -1372e-7, 2688e-7, 1.0046393],
          [-59e-7, -1289e-7, 196e-6, 1.0016582],
          [1206e-7, -1319e-7, 2066e-7, 0.9972257],
          [3426e-7, -1327e-7, 2225e-7, 0.9905859],
          [6703e-7, -1414e-7, 2315e-7, 0.9794688],
          [0.0011155, -1614e-7, 2315e-7, 0.9663201],
          [0.0016879, -166e-6, 2432e-7, 0.9536174],
          [0.0024243, -1739e-7, 274e-6, 0.9396954],
          [0.0033934, -1935e-7, 2974e-7, 0.9187309],
          [0.0046358, -2161e-7, 3253e-7, 0.8922191],
          [0.0061775, -2376e-7, 3642e-7, 0.8628807],
          [0.0080769, -2704e-7, 411e-6, 0.8326133],
          [0.0104158, -3094e-7, 4842e-7, 0.7992062],
          [0.0133402, -3512e-7, 5511e-7, 0.7548989],
          [0.0168869, -4141e-7, 6284e-7, 0.7032594],
          [0.0210699, -4893e-7, 7353e-7, 0.6455328],
          [0.0258459, -5743e-7, 8704e-7, 0.584671],
          [0.0310262, -6618e-7, 0.00103, 0.515944],
          [0.0361308, -7762e-7, 0.0011843, 0.4332093],
          [0.0401475, -8411e-7, 0.0012437, 0.3333258],
        ],
        [
          [-326e-7, -2e-7, 32e-7, 0.9977728],
          [-14e-7, -7e-7, 61e-7, 0.996902],
          [1309e-7, -19e-7, 8e-6, 0.9924042],
          [3524e-7, -27e-7, 121e-7, 0.9850314],
          [6691e-7, -68e-7, 207e-7, 0.9781356],
          [0.0011173, -134e-7, 261e-7, 0.9625754],
          [0.0016917, -21e-6, 374e-7, 0.9505059],
          [0.0024331, -309e-7, 526e-7, 0.9325347],
          [0.0033727, -441e-7, 719e-7, 0.9148207],
          [0.0045504, -602e-7, 995e-7, 0.8951651],
          [0.0060245, -846e-7, 1329e-7, 0.8740009],
          [0.0078513, -1152e-7, 179e-6, 0.8545822],
          [0.0101112, -155e-6, 2383e-7, 0.8336096],
          [0.0128867, -205e-6, 3151e-7, 0.8109457],
          [0.0162504, -2721e-7, 4154e-7, 0.7913974],
          [0.020259, -3601e-7, 5444e-7, 0.7705335],
          [0.0248926, -4669e-7, 7072e-7, 0.7464354],
          [0.0299682, -5845e-7, 8902e-7, 0.7084225],
          [0.0349824, -712e-6, 0.0010802, 0.636095],
          [0.0389616, -775e-6, 0.0011664, 0.5206019],
        ],
        [
          [-301e-7, 73e-6, -1029e-7, 1.0000678],
          [-13e-7, 727e-7, -1028e-7, 0.9982304],
          [1159e-7, 716e-7, -1012e-7, 0.9929683],
          [3169e-7, 694e-7, -98e-6, 0.985834],
          [6127e-7, 668e-7, -941e-7, 0.9764608],
          [0.0010191, 622e-7, -87e-6, 0.9643688],
          [0.0015586, 568e-7, -786e-7, 0.9492745],
          [0.0022584, 487e-7, -653e-7, 0.9308888],
          [0.0031538, 376e-7, -498e-7, 0.9133378],
          [0.0042889, 223e-7, -269e-7, 0.8927813],
          [0.0057191, 28e-7, 24e-7, 0.8716264],
          [0.0075088, -239e-7, 423e-7, 0.8515266],
          [0.0097371, -592e-7, 956e-7, 0.8302052],
          [0.0124896, -1055e-7, 1643e-7, 0.8078537],
          [0.0158502, -1658e-7, 2547e-7, 0.7863192],
          [0.0198778, -244e-6, 3706e-7, 0.7663574],
          [0.0245534, -3389e-7, 5145e-7, 0.7438212],
          [0.0296697, -4486e-7, 68e-5, 0.7165443],
          [0.034649, -5572e-7, 8407e-7, 0.6774871],
          [0.0382859, -6219e-7, 9403e-7, 0.6221007],
        ],
      ],
    },
    {
      d: 0.21171,
      eps: [0.0011795, 0, -85809e-8],
      rows: [
        [
          19624e-8, -4487e-7, -29796e-8, -61095e-11, -46411e-10, -10761e-10,
          -65159e-11, 77509e-12, 12948e-13, 98647e-13, -46417e-10, 928e-8,
          70949e-13, 0.20872, 88019e-8, -29839e-10, -1295e-9, 45612e-14, 0, 9,
        ],
        [
          18713e-8, -44763e-8, -29185e-8, -39089e-8, -14213e-9, 11094e-8,
          -1912e-7, 22211e-9, 22004e-9, 32258e-10, -15253e-9, 53536e-10,
          60823e-10, 0.20872, 8889e-7, -91553e-8, -38244e-8, 80743e-10, 0, 9,
        ],
        [
          15744e-8, -42848e-8, -29091e-8, -76437e-8, -46633e-9, 19771e-8,
          -37626e-8, 40068e-9, 8624e-8, 45072e-10, -50494e-9, 20121e-10,
          36175e-9, 0.20872, 91177e-8, -0.001825, -76961e-8, 29681e-9, 0, 9,
        ],
        [
          11206e-8, -41627e-8, -26289e-8, -0.0011254, -10303e-8, 27734e-8,
          -54969e-8, 49665e-9, 19099e-8, 26525e-10, -111e-6, -52549e-10,
          11461e-8, 0.20871, 95023e-8, -0.0027294, -0.0011659, 64296e-9, 0, 9,
        ],
        [
          4919e-8, -38411e-8, -24214e-8, -0.0014595, -18895e-8, 32138e-8,
          -70938e-8, 48113e-9, 32398e-8, 57441e-10, -20289e-8, 13692e-9,
          2664e-7, 0.20871, 99718e-8, -0.0036226, -0.0015761, 10774e-8, 0, 9,
        ],
        [
          -2266e-8, -37216e-8, -18631e-8, -0.0017691, -28826e-8, 3441e-7,
          -85215e-8, 34069e-9, 47578e-8, 1105e-8, -30911e-8, 25848e-9, 51765e-8,
          0.2087, 0.0010617, -0.0045044, -0.0020046, 15616e-8, 0, 9,
        ],
        [
          -10295e-8, -36048e-8, -11947e-8, -0.0020476, -40925e-8, 33665e-8,
          -97834e-8, 83831e-10, 62772e-8, 22605e-9, -43958e-8, 70791e-9,
          89606e-8, 0.20868, 0.0011537, -0.0053681, -0.0024575, 20816e-8, 0, 9,
        ],
        [
          -18259e-8, -38634e-8, 16324e-10, -0.0022912, -5438e-7, 29522e-8,
          -0.0010893, -26692e-9, 76394e-8, 40361e-9, -58095e-8, 12443e-8,
          0.0014317, 0.20866, 0.0012371, -0.0062058, -0.0029341, 25298e-8, 0, 9,
        ],
        [
          -25317e-8, -4715e-7, 20789e-8, -0.0025052, -70303e-8, 23167e-8,
          -0.0011891, -70017e-9, 86054e-8, 72795e-9, -74854e-8, 2318e-7,
          0.0021577, 0.20864, 0.0013276, -0.0070187, -0.0034378, 27523e-8, 0, 9,
        ],
        [
          -31688e-8, -58273e-8, 45808e-8, -0.0026646, -86765e-8, 11011e-8,
          -0.0012811, -11263e-8, 88846e-8, 10621e-8, -91911e-8, 36808e-8,
          0.0031119, 0.20858, 0.001468, -0.007797, -0.0039732, 27935e-8,
          -1.2341, 2.18,
        ],
        [
          -38484e-8, -63925e-8, 68415e-8, -0.0027804, -0.0010536, -51116e-9,
          -0.0013742, -14733e-8, 82726e-8, 14479e-8, -0.0011064, 54491e-8,
          0.0043383, 0.20851, 0.0016142, -0.0085082, -0.0045456, 23665e-8,
          -0.14055, 1.08,
        ],
        [
          -44935e-8, -64619e-8, 88743e-8, -0.0028939, -0.001256, -18459e-8,
          -0.0014778, -168e-6, 63939e-8, 19312e-8, -0.0013129, 80202e-8,
          0.0058896, 0.20843, 0.0017736, -0.0091469, -0.0051643, 11941e-8,
          -0.28977, 1.2,
        ],
        [
          -50316e-8, -60554e-8, 0.0010877, -0.0029879, -0.001487, -31172e-8,
          -0.0015978, -16462e-8, 3051e-7, 22047e-8, -0.0015414, 0.0011397,
          0.0078313, 0.20832, 0.0019413, -0.009709, -0.0058256, -91073e-9,
          -0.35136, 1.22,
        ],
        [
          -5569e-7, -41753e-8, 0.0011901, -0.003105, -0.0017576, -36963e-8,
          -0.0017493, -12552e-8, -17889e-8, 21564e-8, -0.001817, 0.0015908,
          0.010247, 0.20822, 0.0020816, -0.010165, -0.0065323, -44328e-8,
          -0.31794, 1.16,
        ],
        [
          -58362e-8, -15061e-8, 0.0012739, -0.0032638, -0.0020746, -30666e-8,
          -0.0019348, -47462e-9, -79e-5, 10445e-8, -0.00213, 0.0021732,
          0.013244, 0.20806, 0.0022729, -0.010537, -0.0072966, -94564e-8,
          -0.41938, 1.22,
        ],
        [
          -56567e-8, 19825e-8, 0.0013253, -0.0034797, -0.0024344, -69211e-9,
          -0.0021655, 91153e-9, -0.0014424, -2284e-7, -0.0024939, 0.0030365,
          0.016969, 0.20788, 0.0024347, -0.010806, -0.0081201, -0.001649,
          -0.43408, 1.2,
        ],
        [
          -46897e-8, 55894e-8, 0.0014343, -0.0037487, -0.0028688, 39489e-8,
          -0.0024183, 26369e-8, -0.001825, -99258e-8, -0.0029164, 0.0041382,
          0.021611, 0.20765, 0.0026423, -0.010978, -0.0090183, -0.0025388,
          -0.56646, 1.28,
        ],
        [
          -26249e-8, 91789e-8, 0.0015895, -0.0040453, -0.003372, 0.0011088,
          -0.0026856, 46101e-8, -0.0013363, -0.0022879, -0.0033601, 0.0054693,
          0.027408, 0.20737, 0.0028621, -0.011143, -0.010018, -0.0034915,
          -0.61449, 1.28,
        ],
        [
          59323e-9, 0.0013252, 0.0016739, -0.0041719, -0.0038149, 0.0017643,
          -0.0028799, 6011e-7, 0.0010843, -0.0039629, -0.0037803, 0.0067915,
          0.034593, 0.20707, 0.003043, -0.011481, -0.011102, -0.004114,
          -0.64892, 1.26,
        ],
        [
          50239e-8, 0.0017081, 0.0016983, -0.0041197, -0.0041852, 0.0026612,
          -0.0029961, 67366e-8, 0.0065081, -0.004392, -0.0041128, 0.0078251,
          0.043235, 0.20677, 0.0031463, -0.011879, -0.012194, -0.0037868,
          -0.72012, 1.26,
        ],
      ],
      stops: [
        [
          [-51e-7, -1303e-7, 849e-7, 1.0005726],
          [-59e-7, -1002e-7, 1473e-7, 0.9998021],
          [2365e-7, -106e-6, 1686e-7, 0.9952947],
          [6105e-7, -952e-7, 1894e-7, 0.9908395],
          [0.0011834, -1093e-7, 1901e-7, 0.9804059],
          [0.001945, -1402e-7, 2149e-7, 0.9688711],
          [0.0029467, -1582e-7, 2377e-7, 0.9548454],
          [0.0042122, -1757e-7, 2528e-7, 0.938495],
          [0.0057796, -1976e-7, 3075e-7, 0.9253838],
          [0.0078102, -2365e-7, 3441e-7, 0.9014915],
          [0.0103191, -2712e-7, 4211e-7, 0.8758467],
          [0.0134078, -3258e-7, 5064e-7, 0.8493642],
          [0.017246, -3835e-7, 5991e-7, 0.8128212],
          [0.0219374, -4604e-7, 7149e-7, 0.7676355],
          [0.0275956, -5563e-7, 8455e-7, 0.7137828],
          [0.0342964, -6688e-7, 0.0010111, 0.6557926],
          [0.0420667, -8296e-7, 0.0012552, 0.5945044],
          [0.050779, -0.0010146, 0.0015365, 0.5210045],
          [0.0598501, -0.0012063, 0.0018244, 0.4271941],
          [0.0676736, -0.0013222, 0.0020174, 0.3144369],
        ],
        [
          [-6e-5, 271e-7, -313e-7, 0.9997483],
          [-25e-7, 265e-7, -299e-7, 0.9988852],
          [2254e-7, 24e-6, -261e-7, 0.9942529],
          [6137e-7, 195e-7, -191e-7, 0.9876108],
          [0.0011723, 128e-7, -93e-7, 0.9786328],
          [0.0019268, 36e-7, 5e-6, 0.9677577],
          [0.0029031, -89e-7, 262e-7, 0.9541942],
          [0.0041442, -265e-7, 5e-5, 0.9379062],
          [0.0056928, -458e-7, 793e-7, 0.9217984],
          [0.0076132, -738e-7, 1212e-7, 0.9044232],
          [0.0099829, -1113e-7, 1751e-7, 0.886415],
          [0.012897, -1572e-7, 2477e-7, 0.8684045],
          [0.0164909, -218e-6, 3386e-7, 0.8496408],
          [0.0208769, -2999e-7, 4612e-7, 0.8326546],
          [0.0262157, -4064e-7, 6199e-7, 0.816067],
          [0.0326388, -5423e-7, 8297e-7, 0.7999721],
          [0.0401653, -7104e-7, 0.0010978, 0.7820188],
          [0.0486789, -9301e-7, 0.0014219, 0.7452248],
          [0.0576717, -0.001137, 0.0017265, 0.6482012],
          [0.0654941, -0.0012711, 0.001912, 0.5053026],
        ],
        [
          [-526e-7, 958e-7, -1331e-7, 0.9994133],
          [-24e-7, 951e-7, -1326e-7, 0.9985252],
          [2082e-7, 935e-7, -1294e-7, 0.9935517],
          [5646e-7, 894e-7, -1237e-7, 0.9865052],
          [0.0010848, 839e-7, -1159e-7, 0.9778105],
          [0.0017911, 762e-7, -1041e-7, 0.9664486],
          [0.0027116, 654e-7, -892e-7, 0.9511278],
          [0.0038863, 511e-7, -679e-7, 0.9349124],
          [0.0053619, 339e-7, -399e-7, 0.9186148],
          [0.0072056, 99e-7, -42e-7, 0.8993423],
          [0.0094967, -22e-6, 431e-7, 0.8812564],
          [0.0123365, -637e-7, 1056e-7, 0.8624987],
          [0.0158482, -1189e-7, 1886e-7, 0.844792],
          [0.0201785, -1923e-7, 2973e-7, 0.8276583],
          [0.0254949, -2888e-7, 4412e-7, 0.81165],
          [0.031945, -4157e-7, 6327e-7, 0.7963304],
          [0.039598, -5781e-7, 8783e-7, 0.779421],
          [0.0482486, -7734e-7, 0.0011754, 0.7576397],
          [0.0570635, -9732e-7, 0.0014827, 0.7177356],
          [0.0640577, -0.0011081, 0.0016759, 0.6493185],
        ],
      ],
    },
  ];
var Tn = 32,
  cs = 7,
  ls = { Qn: 9, Zn: 0.35, rotation: 0.2 },
  nr = { s: 2.3, r0: 0.06 },
  hs = (r) => Math.min(24, 36 / r) / 2,
  ef = (r) =>
    r < 2.2 ? 1.0391 + ((r - 2) / 0.2) * (0.9335 - 1.0391) : 2.0536 / r;
function nf(r, t) {
  let e = (2 * Math.PI) / ls.Qn,
    n = ((((t + ls.rotation) % e) + e) % e) - e / 2,
    a = (r * Math.cos(e / 2)) / Math.cos(n);
  return Math.min(1, a + (r - a) * ls.Zn);
}
function Tl({ THREE: r, Jn: t = 32 }) {
  let e = new Uint16Array(4 * Tn * cs),
    n = new r.DataTexture(e, Tn, cs, r.RGBAFormat, r.HalfFloatType),
    a = Array.from({ length: t }, () => new r.Vector4()),
    o = r.DataUtils.toHalfFloat,
    s = { d: -1, N: -1 };
  n.minFilter = n.magFilter = r.LinearFilter;
  let i = (l, h, u) => {
      for (let m = 0; m < 4; m++) e[4 * (h * Tn + l) + m] = o(u[m]);
    },
    c = (l, h, u) => l + (h - l) * u,
    f = (l, h) => {
      let u = Math.min(Math.floor(h), er - 2),
        m = h - u,
        v = l(Math.max(u - 1, 0)),
        w = l(u),
        p = l(u + 1),
        d = l(Math.min(u + 2, er - 1));
      return (
        w +
        0.5 *
          m *
          (p - v + m * (2 * v - 5 * w + 4 * p - d + m * (3 * (w - p) + d - v)))
      );
    };
  return {
    map: n,
    Bt: a,
    wide: 0,
    set(l, h, u) {
      u = Math.max(u, 2);
      let m = l / h;
      if (Math.abs(m / s.d - 1) < 0.002 && Math.abs(u / s.N - 1) < 0.002)
        return;
      ((s.d = m), (s.N = u));
      let v = 0;
      for (; v < ea.length - 2 && m > ea[v + 1].d; ) v++;
      let w = ea[v],
        p = ea[v + 1],
        d = Math.min((m - w.d) / (p.d - w.d), 1),
        M = u < ta[1] ? 0 : 1,
        k = Math.min(Math.log(u / ta[M]) / Math.log(ta[M + 1] / ta[M]), 1),
        g = (y, F, O) => c(w.rows[F][O], p.rows[F][O], d),
        A = c(c(w.eps[M], w.eps[M + 1], k), c(p.eps[M], p.eps[M + 1], k), d),
        x = ef(u),
        b = 0;
      for (let y = 0; y < t; y++) {
        let F = Math.sqrt((y + 0.5) / t),
          O = y * 2.39996323,
          z = nf(x, O);
        (a[y].set(F * z * Math.cos(O), F * z * Math.sin(O), F, z * z),
          (b += z * z));
      }
      for (let y of a) y.w *= t / b;
      this.wide = x * g(0, 0, 13);
      for (let y = 0; y < Tn; y++) {
        let F = (y / (Tn - 1)) * (er - 1),
          O = Array.from({ length: 20 }, (L, D) => f((U) => g(0, U, D), F)),
          z = Array.from({ length: 4 }, (L, D) =>
            f(
              (U) =>
                c(
                  c(w.stops[M][U][D], w.stops[M + 1][U][D], k),
                  c(p.stops[M][U][D], p.stops[M + 1][U][D], k),
                  d,
                ),
              F,
            ),
          );
        O[0] += A * O[13];
        let S = 0,
          _ = 0;
        for (let L of a) {
          let [D, U] = this.land(O, L.x, L.y);
          ((S += (L.w * D) / t), (_ += (L.w * (D * D + U * U)) / t));
        }
        for (let L = 0; L < 5; L++) i(y, L, O.slice(4 * L, 4 * L + 4));
        (i(y, 5, [S, Math.sqrt(Math.max(_ - S * S, 0)), 0, 0]), i(y, 6, z));
      }
      n.needsUpdate = !0;
    },
    land(l, h, u) {
      let m = h * h + u * u,
        v = h,
        w = l[0] + m * (l[1] + m * l[2] + v * l[5]) + v * (l[3] + v * l[4]),
        p =
          m * (l[6] + m * l[7] + v * l[10]) +
          v * (l[8] + v * (l[9] + v * l[11]));
      return [w * h + p, w * u];
    },
  };
}
var Rl = `
uniform sampler2D tLens;
vec4 lensAt( float t, float l ) { return texture2D( tLens, vec2( ( min( t / ${Kl.toFixed(2)}, 1.0 ) * ${(Tn - 1).toFixed(1)} + 0.5 ) / ${Tn.toFixed(1)}, ( l + 0.5 ) / ${cs.toFixed(1)} ) ); }`;
function Xl(r, t, e, n, a) {
  let o = (nr.s - 2) / (2 * Math.PI * nr.r0 ** 2),
    s = 1789e-8 * e,
    i = (f) => a * o * Math.pow(1 + (f / nr.r0) ** 2, -nr.s / 2) + s / f ** 3,
    c = [];
  for (let f = 1; f <= n; f++) {
    let l = (0.75 * 2 ** f) / r,
      h = f === n ? t : 2 * l,
      u = 64,
      m = 0;
    for (let v = 0; v < u; v++) {
      let w = l * Math.pow(h / l, v / u),
        p = l * Math.pow(h / l, (v + 1) / u),
        d = Math.sqrt(w * p);
      m += i(d) * 2 * Math.PI * d * (p - w);
    }
    c.push(Math.max(0, m));
  }
  return c;
}
var Yl = (r) => [125e-9 * r, 22e-6 * Math.sqrt(r)];
var of = `vec3 lin( vec3 c ) { return mix( c / 12.92, pow( ( c + 0.055 ) / 1.055, vec3( 2.4 ) ), step( 0.04045, c ) ); }
vec3 enc( vec3 c ) { c = max( c, 0.0 ); return mix( c * 12.92, 1.055 * pow( c, vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); }

vec3 light( vec3 c ) { c = lin( c ); float n = min( max( c.r, max( c.g, c.b ) ), 0.99 ); if ( n <= 0.8 ) return c; float p = 0.6 + 0.04 / ( 1.0 - n ), g = 1.0 - 1.0 / ( 0.15 * ( p - n ) + 1.0 ); return max( min( c, vec3( n ) ) - n * g, 0.0 ) / ( 1.0 - g ) * p / n; }
vec3 print( vec3 c ) { c = max( c, 0.0 ); float p = max( c.r, max( c.g, c.b ) ); if ( p > 0.8 ) { float n = 1.0 - 0.04 / ( p - 0.6 ); c *= n / p; float g = 1.0 - 1.0 / ( 0.15 * ( p - n ) + 1.0 ); c = mix( c, vec3( n ), g ); } return enc( c ); }`,
  af = Math.tan((13.5 * Math.PI) / 180);
function Ql({ THREE: r, renderer: t, ao: e, caps: n, direct: a = !1 }) {
  let c = r.LinearFilter,
    f = !!t.extensions.get("EXT_color_buffer_float"),
    l = [],
    h = n.uCapA.value.length / 4,
    u = new r.Camera(),
    m = new r.Vector2(),
    v = new r.Vector2(),
    w = new r.Matrix4(),
    p = (i0 = {}) =>
      new r.WebGLRenderTarget(1, 1, {
        depthBuffer: !1,
        type: r.HalfFloatType,
        format: r.RGBAFormat,
        minFilter: c,
        magFilter: c,
        ...i0,
      }),
    d = {
      tFull: { value: null },
      tNear: { value: null },
      tHair: { value: null },
      uHair: { value: new r.Vector2() },
      tHalf: { value: null },
      tSoft: { value: null },
      tGlow: { value: null },
      tGo: { value: null },
      uW: { value: new Float32Array(10) },
      tMove: { value: null },
      tMirror: { value: null },
      tFill: { value: null },
      tMost: { value: null },
      tLens: { value: null },
      tGrain: { value: null },
      uTap: { value: null },
      uRay: { value: new r.Vector4() },
      uHalo: { value: new r.Vector4() },
      uBall: { value: [new r.Matrix4(), new r.Matrix4()] },
      uEye: { value: [new r.Vector4(), new r.Vector4(), new r.Vector4()] },
      uSize: { value: new r.Vector2() },
      uAt: { value: new r.Vector2() },
      uP: { value: new r.Vector4() },
      uWorld: { value: new r.Matrix4() },
      uPV: { value: new r.Matrix4() },
      uLens: { value: new r.Vector4() },
      uFx: { value: new r.Vector4() },
      uFloor: { value: new r.Vector4() },
      uSeed: { value: 0 },
      uDrift: { value: new r.Vector4() },
      uP2: { value: new r.Vector2() },
      uPlain: { value: 0 },
      uStep: { value: new r.Vector2() },
      tLut: { value: null },
      uGrade: { value: 0 },
      uBow: { value: new r.Vector2() },
      uStreak: { value: 24 },
      uVig: { value: new r.Vector2(1, 1e6) },
      uCapA: n.uCapA,
      uCapB: n.uCapB,
      uWasA: { value: new Float32Array(4 * h) },
      uWasB: { value: new Float32Array(4 * h) },
    },
    M = `uniform float uStreak; uniform vec2 uVig; float vig( vec2 T ) { float x = length( T ) * uVig.x / uVig.y; return uVig.y * ( x < 1.0 ? x : 1.0 + 0.15 * ( 1.0 - exp( ( 1.0 - x ) / 0.15 ) ) ); }
uniform sampler2D tFull, tNear, tHair, tHalf, tSoft, tGlow, tGo, tMove, tMirror, tFill, tMost, tGrain; uniform vec4 uRay, uHalo; uniform mat4 uBall[2]; uniform vec4 uEye[3]; uniform vec2 uSize, uAt, uStep, uHair; uniform vec4 uP, uLens, uFx, uFloor; uniform vec2 uP2; uniform float uPlain; uniform mat4 uWorld, uPV; uniform float uSeed;
${of}${Rl}
vec2 slope( vec2 uv ) { return ( uv * 2.0 - 1.0 + uP.zw ) * uP.xy; }
vec3 viewAt( vec2 uv, float z ) { return vec3( ( uv * 2.0 - 1.0 + uP.zw ) * uP.xy * z, - z ); }

bool plain( vec2 uv ) { return uPlain > 0.5 && texture2D( tFill, uv ).b < 1e-4; }
float coc( float z ) { return z > 900.0 ? 0.0 : clamp( uLens.x * ( 1.0 - uLens.y / z ), - uLens.z, uLens.z ); }`,
    k = (i0) =>
      new r.ShaderMaterial({
        uniforms: d,
        vertexShader:
          "void main() { gl_Position = vec4( position.xy, 0.0, 1.0 ); }",
        fragmentShader: M + i0,
        depthTest: !1,
        depthWrite: !1,
        toneMapped: !1,
        blending: r.NoBlending,
      }),
    g = k(`
void main() { ivec2 m = textureSize( tNear, 0 ) - 1, i = ivec2( gl_FragCoord.xy ) * 8; vec2 s = vec2( 0.0 ); float body = 0.0; for ( int k = 0; k < 16; k ++ ) { vec4 a = texelFetch( tNear, min( i + 2 * ivec2( k & 3, k >> 2 ) + 1, m ), 0 ); if ( a.g < 900.0 ) { s += vec2( a.g, 1.0 ); if ( a.a >= 0.0 ) body = 1.0; } }

  vec3 v = mat3( uWorld ) * viewAt( gl_FragCoord.xy * uP2, 1.0 ); for ( int k = 0; k < 2; k ++ ) { vec3 o = ( uBall[k] * vec4( uWorld[3].xyz, 1.0 ) ).xyz, d = mat3( uBall[k] ) * v; float c = dot( o, d ); if ( dot( d, d ) > 0.0 && c * c > dot( d, d ) * ( dot( o, o ) - 1.21 ) ) body = 1.0; }
  gl_FragColor = vec4( s / 16.0, body, 1.0 ); }`),
    A = `
bool onHair = false;
float far( vec2 uv, float z ) {

  if ( uHair.y != 0.0 ) { ivec2 m = textureSize( tHair, 0 ) - 1, i = ivec2( uv * vec2( m + 1 ) ); float d = 1.0; for ( int y = - 2; y <= 2; y ++ ) for ( int x = - 2; x <= 2; x ++ ) d = min( d, texelFetch( tHair, clamp( i + ivec2( x, y ), ivec2( 0 ), m ), 0 ).r ); if ( d < 1.0 ) { d = uHair.y / ( d * 2.0 - 1.0 + uHair.x ); if ( d < z ) { onHair = true; return d; } } }
  bool none = z > 900.0; if ( none ) { vec2 f = texture2D( tFill, uv ).rg; if ( f.g > 0.002 ) z = f.r / f.g; } vec3 v = mat3( uWorld ) * viewAt( uv, 1.0 );
  for ( int k = 0; k < 2; k ++ ) { vec3 o = ( uBall[k] * vec4( uWorld[3].xyz, 1.0 ) ).xyz, d = mat3( uBall[k] ) * v; float a = dot( d, d ), b = dot( o, d ), q = b * b - a * ( dot( o, o ) - 1.0 ); if ( q > 0.0 ) { float t = ( - b - ( k == 0 ? 0.0 : sqrt( q ) ) ) / a; if ( t > 0.05 && ( none || t < z - ( k == 0 ? 0.05 : 0.03 ) ) ) { z = t; none = false; } } }
  for ( int k = 0; k < 3; k ++ ) { vec3 o = uWorld[3].xyz - uEye[k].xyz; float a = dot( v, v ), b = dot( o, v ), R = uEye[k].w * uEye[k].w, h = dot( o, o ) - b * b / a; if ( h < R ) { float t = ( - b - ( k < 2 ? sqrt( a * ( R - h ) ) : 0.0 ) ) / a; if ( t > 0.05 && t < z - 0.001 ) z = k < 2 || z > 900.0 ? t : mix( t, z, smoothstep( 0.5, 1.0, h / R ) ); } }
  return z;
}
`,
    x = k(
      A +
        `void main() { ivec2 i = ivec2( gl_FragCoord.xy ), m = textureSize( tFull, 0 ) - 1; vec3 c = vec3( 0.0 ); for ( int k = 0; k < 4; k ++ ) c += light( texelFetch( tFull, min( 2 * i + ivec2( k & 1, k >> 1 ), m ), 0 ).rgb );

  ivec2 e = textureSize( tNear, 0 ) - 1; float z = texelFetch( tNear, min( i, e ), 0 ).g, o = z; for ( int y = - 1; y <= 1; y ++ ) for ( int x = - 1; x <= 1; x ++ ) o = min( o, texelFetch( tNear, clamp( i + ivec2( x, y ), ivec2( 0 ), e ), 0 ).g );
  z = far( gl_FragCoord.xy * uStep, z ); float a = coc( z ), b = coc( o ); if ( z - o > 0.03 && abs( b ) < abs( a ) && ! onHair ) a = b; gl_FragColor = vec4( c * 0.25, a ); }`,
    ),
    b = k(`
void main() { ivec2 m = textureSize( tHalf, 0 ) - 1, i = ivec2( gl_FragCoord.xy ) * 8; vec2 b = vec2( 0.0 ); for ( int k = 0; k < 16; k ++ ) { float a = texelFetch( tHalf, min( i + 2 * ivec2( k & 3, k >> 2 ) + 1, m ), 0 ).a; b = max( b, vec2( - a, a ) ); } gl_FragColor = vec4( b, 0.0, 1.0 ); }`),
    y = k(`
void main() { ivec2 i = ivec2( gl_FragCoord.xy ), m = textureSize( tGo, 0 ) - 1; vec2 b = vec2( 0.0 ); for ( int y = - 2; y <= 2; y ++ ) for ( int x = - 2; x <= 2; x ++ ) { vec2 a = texelFetch( tGo, clamp( i + ivec2( x, y ), ivec2( 0 ), m ), 0 ).rg; b = max( b, a * step( 8.0 * float( max( abs( x ), abs( y ) ) - 1 ), a ) ); } gl_FragColor = vec4( b, 0.0, 1.0 ); }`),
    F = k(`uniform vec4 uTap[32];
void main() {
  vec2 at = gl_FragCoord.xy * uStep, T = slope( at ), b = texture2D( tMost, at ).rg; vec4 c = texture2D( tHalf, at ); float h = length( T ), wide = min( max( b.r, b.g ), uLens.z ), way = b.r > b.g ? - 1.0 : 1.0, blur = lensAt( h, 5.0 ).g * uRay.x;
  if ( wide + blur < 0.3 ) { gl_FragColor = vec4( c.rgb, abs( c.a ) ); return; } if ( plain( at ) ) { gl_FragColor = vec4( c.rgb, max( abs( c.a ), blur ) ); return; }
  vec2 e = h > 1e-5 ? T / h : vec2( 1.0, 0.0 ); vec4 A = lensAt( h, 0.0 ), B = lensAt( h, 1.0 ), C = lensAt( h, 2.0 ), D = lensAt( h, 3.0 ), E = lensAt( h, 4.0 ); float M = lensAt( h, 5.0 ).r, far = way * wide * uRay.y; vec3 s = c.rgb; float t = 1.0, near = 0.0; int N = int( uRay.z );
  for ( int k = 0; k < N; k ++ ) {
    vec4 p = uTap[k]; vec2 o = p.xy; float r = dot( o, o ), q = dot( o, e );
    vec2 L = o * ( A.x + r * ( A.y + r * A.z + q * B.y ) + q * ( A.w + q * B.x ) ) + e * ( r * ( B.z + r * B.w + q * C.z ) + q * ( C.x + q * ( C.y + q * C.w ) ) - M );
    vec2 P = o * ( D.y + r * D.z + q * D.w ) + e * ( D.x + r * E.x + q * E.y ); vec4 f = texture2D( tHalf, at + ( uRay.x * L - far * P ) * uStep );
    float d = p.z * wide, a = f.a > c.a ? min( abs( f.a ), abs( c.a ) ) : abs( f.a ), w = p.w * smoothstep( d - 0.8, d + 0.8, a + 0.3 ) * ( 1.0 - smoothstep( E.w - 0.03, E.w + 0.03, length( o - E.z * e ) ) ); s += w * f.rgb; t += w; if ( f.a < c.a ) near = max( near, w * min( abs( f.a ), 2.0 ) );
  }
  gl_FragColor = vec4( s / t, max( max( abs( c.a ), near ), blur ) );
}`),
    O = k(`
void main() { vec2 p = gl_FragCoord.xy * uStep, h = 0.25 * uStep; gl_FragColor = 0.25 * ( texture2D( tHalf, p + h ) + texture2D( tHalf, p - h ) + texture2D( tHalf, p + vec2( h.x, - h.y ) ) + texture2D( tHalf, p + vec2( - h.x, h.y ) ) ) * vec4( vec3( mix( 1.0, lensAt( vig( slope( p ) ), 6.0 ).w, uRay.w ) ), 1.0 ); }`),
    z = k(`uniform float uW[10];
void main() { vec2 p = gl_FragCoord.xy * uStep; vec3 s = vec3( 0.0 ); int n = int( uHalo.z ); for ( int k = 1; k < n; k ++ ) { float l = float( k - 1 ); vec2 h = 0.5 / vec2( textureSize( tGo, k - 1 ) ); s += uW[k] * 0.25 * ( textureLod( tGo, p + h, l ) + textureLod( tGo, p - h, l ) + textureLod( tGo, p + vec2( h.x, - h.y ), l ) + textureLod( tGo, p + vec2( - h.x, h.y ), l ) ).rgb; } gl_FragColor = vec4( s, 1.0 ); }`),
    S = k(`
void main() { vec4 s = vec4( 0.0 ); float t = 0.0; for ( int k = - 8; k <= 8; k ++ ) { float w = exp( - float( k * k ) / 24.0 ); s += w * texture2D( tGo, gl_FragCoord.xy * uP.xy + float( k ) * uStep ); t += w; } gl_FragColor = s / t; }`),
    _ = k(
      A +
        `uniform vec4 uCapA[${h}], uCapB[${h}], uWasA[${h}], uWasB[${h}]; uniform vec4 uDrift;
void main() {
  ivec2 i = ivec2( gl_FragCoord.xy ) * 4 + 2; float z = texelFetch( tNear, min( i, textureSize( tNear, 0 ) - 1 ), 0 ).g; z = far( ( vec2( i ) + 0.5 ) / uSize * 2.0, z ); if ( z > 900.0 ) { gl_FragColor = vec4( 0.0, 0.0, 1000.0, 1.0 ); return; }
  vec3 p = ( uWorld * vec4( viewAt( ( vec2( i ) + 0.5 ) / uSize * 2.0, z ), 1.0 ) ).xyz, v = vec3( 0.0 ); float t = 1e-9, best = 1.0;
  for ( int k = 0; k < ${h}; k ++ ) { vec3 a = uCapA[k].xyz, b = uCapB[k].xyz - a; float s = clamp( dot( p - a, b ) / max( dot( b, b ), 1e-8 ), 0.0, 1.0 ), d = max( distance( p, a + s * b ) - mix( uCapA[k].w, uCapB[k].w, s ), 0.0 ), w = exp( - d * 60.0 ) + 1e-6; best = min( best, d ); v += w * ( a + s * b - mix( uWasA[k].xyz, uWasB[k].xyz, s ) ); t += w; }


  float on = 1.0 - smoothstep( 0.06, 0.12, best ); v /= t; vec3 u = v - uDrift.xyz; v = mix( dot( u, u ) < dot( v, v ) ? u : v, u, uDrift.w ) * on - uDrift.xyz * uDrift.w * ( 1.0 - on ) * step( 0.012, p.y ); vec4 q = uPV * vec4( p, 1.0 ), r = uPV * vec4( p - v, 1.0 ); vec2 d = ( q.xy / q.w - r.xy / r.w ) * 0.5 * uSize * uLens.w; float l = length( d ); gl_FragColor = vec4( d * min( 1.0, uStreak / max( l, 1e-4 ) ), z, 1.0 );
}`,
    ),
    L = k(`
void main() { ivec2 i = ivec2( gl_FragCoord.xy ), m = textureSize( tGo, 0 ) - 1; vec4 b = vec4( 0.0 ); float l = - 1.0; int R = int( ceil( ( uStreak * 0.5 + 8.0 ) / 8.0 ) ); R = uStreak > 24.0 ? R : 2; for ( int y = - R; y <= R; y ++ ) for ( int x = - R; x <= R; x ++ ) { vec4 a = texelFetch( tGo, clamp( i + ivec2( x, y ), ivec2( 0 ), m ), 0 ); float d = dot( a.xy, a.xy ), r = length( vec2( x, y ) ) * 8.0; if ( d > l && sqrt( d ) * 0.5 + 8.0 > r ) { l = d; b = a; } } gl_FragColor = b; }`),
    D = `
vec4 floorAt( vec2 uv ) { vec3 q = viewAt( uv, 1.0 ), d = normalize( mat3( uWorld ) * q ), o = uWorld[3].xyz; if ( d.y > - 0.02 ) return vec4( 0.0 ); float t = - o.y / d.y, zf = t / length( q ); return vec4( o + d * t, t < 9.0 && texture2D( tNear, uv ).g > zf - 0.02 ? 1.0 : 0.0 ); }`,
    U = k(
      D +
        `
void main() {
  vec2 uv = gl_FragCoord.xy * uStep; vec4 q = floorAt( uv ); gl_FragColor = vec4( 0.0 ); if ( q.w < 0.5 ) return; vec3 d = normalize( q.xyz - uWorld[3].xyz ), r = vec3( d.x, - d.y, d.z ); ivec2 i = ivec2( gl_FragCoord.xy ) & 3; float j = fract( ( float( i.x + 4 * i.y ) + 0.5 ) * 0.618034 );
  for ( int k = 0; k < 16; k ++ ) {
    float m = ( float( k ) + j ) / 16.0; m = 0.01 + 1.4 * m * m; vec4 a = uPV * vec4( q.xyz + r * m, 1.0 ); vec2 e = a.xy / a.w * 0.5 + 0.5; if ( e.x < 0.0 || e.y < 0.0 || e.x > 1.0 || e.y > 1.0 ) return;
    float y = texture2D( tNear, e ).g; if ( y < a.w - 0.004 && y > a.w - 0.25 ) { float f = 0.04 + 0.96 * pow( 1.0 + d.y, 5.0 ), w = min( uFloor.x * f * 2.5, 0.6 ) * exp( - m * 1.6 ); gl_FragColor = vec4( texture2D( tHalf, e ).rgb * w, w ); return; }
  }
}`,
    ),
    I = k(
      D +
        `uniform sampler2D tLut; uniform float uGrade; uniform vec2 uBow;
float cu( float x ) { x = clamp( x, 0.0, 1.0 ) * 1023.0; int i = int( x ); return mix( texelFetch( tLut, ivec2( i, 0 ), 0 ).r, texelFetch( tLut, ivec2( min( i + 1, 1023 ), 0 ), 0 ).r, fract( x ) ); }
vec3 curve( vec3 c ) { return uGrade > 0.5 ? vec3( cu( c.r ), cu( c.g ), cu( c.b ) ) : c; }
vec3 sharp( vec2 p ) { return light( texture2D( tFull, p / uSize ).rgb ); }
void main() {
  vec2 p = gl_FragCoord.xy - uAt, T = slope( p / uSize ), px = T * 2.0 * uRay.x; vec4 W = lensAt( length( T ), 6.0 ); vec3 c;

  vec2 d = px * W.x * uFx.y, r = px * W.y * uFx.y, b = px * W.z * uFx.y; if ( uBow.x > 0.0 ) { vec2 q = px / uBow.y; d += px * ( ( 1.0 + uBow.x * dot( q, q ) ) / ( 1.0 + uBow.x ) - 1.0 ); }
  if ( dot( d, d ) > 0.12 ) { p += d; c = sharp( p ); } else c = light( texelFetch( tFull, ivec2( p ), 0 ).rgb ); vec2 uv = p / uSize; if ( dot( b, b ) > 0.02 && ! plain( uv ) ) { c.r = sharp( p + r ).r; c.b = sharp( p + b ).b; }
  if ( uLens.w > 0.0 ) { vec2 v = texture2D( tMove, uv ).xy; float l = length( v ); if ( l > 1.0 ) { vec3 s = vec3( 0.0 ); float j = texelFetch( tGrain, ( ivec2( gl_FragCoord.xy ) + ivec2( uSeed * 997.0, uSeed * 613.0 ) * 2 ) & 255, 0 ).a - 0.5; int N = int( clamp( ceil( l / 3.0 ), 9.0, 21.0 ) ); for ( int k = 0; k < N; k ++ ) s += sharp( p + v * ( ( float( k ) + 0.5 + j ) / float( N ) - 0.5 ) ); c = mix( c, s / float( N ), min( l - 1.0, 1.0 ) ); } }
  if ( uFx.x > 0.0 ) { vec4 s = texture2D( tSoft, uv ); c = mix( c, s.rgb, smoothstep( 0.35, 1.1, s.a ) ); }
  if ( uFloor.x > 0.0 && floorAt( uv ).w > 0.0 ) { vec4 m = texture2D( tMirror, uv ); c = c * ( 1.0 - m.a ) + m.rgb; }

  float k = mix( 1.0, lensAt( vig( T ), 6.0 ).w, uRay.w ); c = c * k * uHalo.x + texture2D( tHalf, uv ).rgb * k * uHalo.y + texture2D( tGlow, uv ).rgb;

  { ivec2 g = ivec2( gl_FragCoord.xy / max( 1.0, floor( uSize.y / 1080.0 + 0.5 ) ) ) + ivec2( uSeed * 997.0, uSeed * 613.0 ) * 2; c += ( texelFetch( tGrain, g & 255, 0 ).rgb * 2.0 - 1.0 ) * 3.6 * sqrt( uFx.z * max( c, 0.0 ) + uFx.w * uFx.w ) * vec3( 1.2, 1.0, 1.45 ); }
  gl_FragColor = vec4( curve( print( c ) ) + ( fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) / 255.0, 1.0 );
}`,
    ),
    V = (() => {
      let i0 = (T0) => T0 - Math.floor(T0),
        K0 = (T0, T) => {
          let r0 = i0(T0 * 0.1031),
            f0 = i0(T * 0.103),
            Z0 = i0(T0 * 0.0973),
            S0 = r0 * (f0 + 33.33) + f0 * (Z0 + 33.33) + Z0 * (r0 + 33.33);
          return ((r0 += S0), (f0 += S0), (Z0 += S0), i0((r0 + f0) * Z0));
        },
        g0 = new Uint8Array(262144);
      for (let T0 = 0; T0 < 256; T0++)
        for (let T = 0; T < 256; T++) {
          let r0 = T >> 1,
            f0 = T0 >> 1,
            Z0 = K0(T + 31.7, T0 + 31.7) + K0(T * 1.7 + 3, T0 * 1.7 + 3) - 1,
            S0 = (et, it, E0) =>
              (K0(T + et, T0 + et) + K0(T * 1.3 + it, T0 * 1.3 + it) - 1) *
                1.2 +
              (K0(r0 + E0, f0 + E0) - 0.5) * 1.6 +
              Z0 * 1.6,
            u0 = 4 * (T0 * 256 + T);
          ([
            S0(3.3, 7.1, 23.3),
            S0(5.9, 11.3, 25.9),
            S0(9.1, 17.9, 29.1),
          ].forEach((et, it) => {
            g0[u0 + it] = Math.round(((et / 3.6) * 0.5 + 0.5) * 255);
          }),
            (g0[u0 + 3] = 255 * K0(T + 91.7, T0 + 13.1)));
        }
      let D0 = new r.DataTexture(g0, 256, 256);
      return ((D0.needsUpdate = !0), D0);
    })();
  d.tGrain.value = V;
  let B = k(
      "void main() { gl_FragColor = vec4( texelFetch( tFull, ivec2( gl_FragCoord.xy - uAt ), 0 ).rgb, 1.0 ); }",
    ),
    W = null,
    H = null,
    t0 = new r.Color(),
    e0 = new r.Mesh(
      new r.BufferGeometry().setAttribute(
        "position",
        new r.BufferAttribute(
          new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
          3,
        ),
      ),
      x,
    ),
    o0 = new r.Scene();
  ((e0.frustumCulled = !1), o0.add(e0));
  let X = () => {
      let i0 = new r.WebGLRenderTarget(1, 1, {
        samples: 4,
        type: r.UnsignedByteType,
        colorSpace: r.SRGBColorSpace,
        internalFormat: "RGBA8",
        minFilter: c,
        magFilter: c,
        resolveDepthBuffer: !1,
        storeMultisampledDepthBuffer: !1,
      });
      return ((i0.isXRRenderTarget = !0), i0);
    },
    Y = () => ({
      main: X(),
      half: p(),
      soft: p(),
      a: p({ generateMipmaps: !0, minFilter: r.LinearMipmapNearestFilter }),
      b: p(),
      lens: Tl({ THREE: r, Jn: 32 }),
      m1: p({ minFilter: r.NearestFilter, magFilter: r.NearestFilter }),
      m2: p(),
      r1: p(),
      r2: p(),
      f1: p(),
      f2: p(),
      f3: p(),
    });
  if (f && !a) {
    let i0 = t.getContext(),
      K0 = i0.blitFramebuffer.bind(i0);
    i0.blitFramebuffer = (...g0) => {
      (g0[8] === i0.COLOR_BUFFER_BIT &&
        i0.invalidateFramebuffer(i0.READ_FRAMEBUFFER, [i0.DEPTH_ATTACHMENT]),
        K0(...g0));
    };
  }
  let n0 = !1,
    G = 0,
    J = 0,
    a0 = 1 / 60,
    c0 = 0,
    m0 = new Float32Array(4 * h),
    d0 = new Float32Array(4 * h),
    tt = (i0) => {
      let K0 = t.autoClear,
        g0 = t.shadowMap.autoUpdate;
      ((t.autoClear = t.shadowMap.autoUpdate = !1),
        (e0.material = i0),
        t.setRenderTarget(null),
        t.render(o0, u),
        (t.autoClear = K0),
        (t.shadowMap.autoUpdate = g0));
    },
    X0 = {
      on: f,
      can: f,
      Ve: f && !a,
      uniforms: d,
      slots: l,
      light: !1,
      k: {
        stop: 2.8,
        me: 1 / 120,
        R0: 400,
        Ge: 0.01,
        blur: 1,
        move: 1,
        warp: 1,
        dim: 1,
        floor: 1,
      },
      radius(i0) {
        return (
          (((X0.k.blur * 0.001 * hs(i0.aspect)) /
            Math.tan((i0.fov * Math.PI) / 360)) *
            0.2452 *
            2.0536) /
          X0.k.stop
        );
      },
      ball(i0, K0, g0, D0) {
        let T0 = d.uBall.value[i0];
        D0
          ? T0.makeScale(...D0)
              .setPosition(...g0)
              .premultiply(K0)
              .invert()
          : T0.elements.fill(0);
      },
      hair(i0, K0 = null) {
        ((W = i0), (H = K0));
      },
      open([i0, K0, g0, D0], T0, T) {
        if (!X0.Ve) return !1;
        let r0 = t.getPixelRatio();
        t.getSize(m);
        let f0 = Math.round(i0 * r0),
          Z0 = Math.round((m.y - K0 - D0) * r0),
          S0 = Math.min(Math.floor(g0 * r0), t.domElement.width - f0),
          u0 = Math.min(Math.floor(D0 * r0), t.domElement.height - Z0);
        if (S0 < 8 || u0 < 8) return !1;
        let et = (l[T0] ??= Y());
        if (
          ((et.Te = [f0, Z0]), et.main.width !== S0 || et.main.height !== u0)
        ) {
          et.main.setSize(S0, u0);
          let it = [Math.ceil(S0 / 2), Math.ceil(u0 / 2)],
            E0 = [Math.ceil(S0 / 16), Math.ceil(u0 / 16)],
            x0 = [Math.ceil(S0 / 8), Math.ceil(u0 / 8)],
            v0 = [Math.ceil(S0 / 4), Math.ceil(u0 / 4)];
          (et.half.setSize(...it), et.soft.setSize(...it));
          for (let b0 of [et.f1, et.f2, et.f3]) b0.setSize(...E0);
          (et.m1.setSize(...x0), et.m2.setSize(...x0));
          for (let b0 of [et.r1, et.r2, et.a, et.b]) b0.setSize(...v0);
          et.n = Math.min(
            Math.max(Math.floor(Math.log2(Math.min(S0, u0))) - 2, 3),
            10,
          );
        }
        e.uniforms.uNearAt.value.x = e.uniforms.uNearAt.value.y = 0;
        {
          let it = et.main;
          (it.viewport.set(0, 0, S0, u0),
            (it.scissorTest = !!T),
            T &&
              it.scissor.set(
                Math.floor(T[0] * r0),
                0,
                Math.ceil((T[1] - T[0]) * r0) + 1,
                u0,
              ),
            t.setRenderTarget(it));
        }
        return !0;
      },
      plain(i0) {
        let K0 = l[i0];
        ((d.tFull.value = K0.main.texture), d.uAt.value.set(...K0.Te), tt(B));
      },
      render(
        i0,
        K0,
        {
          focus: g0 = 1,
          gloss: D0 = 0,
          target: T0 = null,
          lens: T = 1,
          me: r0 = 1,
          bare: f0 = !1,
          still: Z0 = !1,
        } = {},
      ) {
        let S0 = X0.k,
          u0 = l[K0],
          et = u0.main.width,
          it = u0.main.height,
          [E0, x0] = u0.Te,
          v0 = i0.projectionMatrix.elements,
          b0 = d.uP.value,
          C0 = u0.half.width,
          W0 = u0.half.height,
          ht = hs(i0.aspect),
          dt = Math.tan((i0.fov * Math.PI) / 360),
          yt = (ht / dt) * 0.001,
          H0 = it * v0[5] * dt,
          _0 = S0.stop / Math.max(T * S0.blur, 0.001),
          Mt = u0.lens,
          bt = (v0[5] / 2) * W0;
        Mt.set(yt, Math.max(g0, 0.05), _0);
        let zt = X0.light ? 0 : (bt * Mt.wide * yt) / Math.max(g0, 0.05),
          Ht = Math.min(zt, (10 * W0) / 540),
          Ft = zt * 0.35 > 0.4;
        ((d.tFull.value = u0.main.texture),
          (d.tNear.value = e.uniforms.uNear.value),
          d.uSize.value.set(et, it));
        {
          let at = (et * (1 - v0[8])) / 2,
            Vt = (it * (1 - v0[9])) / 2;
          d.uBow.value.set(
            le.bow,
            Math.hypot(Math.max(at, et - at), Math.max(Vt, it - Vt)),
          );
          let Tt = le.mm
            ? ((af / dt) *
                Math.hypot(
                  i0.aspect < 1 ? 1.5 : Math.min(i0.aspect, 16 / 9),
                  1,
                )) /
              Math.hypot(i0.aspect, 1)
            : 1;
          (d.uVig.value.set(
            Tt,
            le.mm ? Tt * dt * Math.hypot(i0.aspect, 1) : 1e6,
          ),
            (d.uStreak.value = le.mm ? Math.max(24, (72 * it) / 1080) : 24));
        }
        (d.uAt.value.set(E0, x0),
          d.uWorld.value.copy(i0.matrixWorld),
          d.uPV.value.copy(
            w.multiplyMatrices(i0.projectionMatrix, i0.matrixWorldInverse),
          ),
          (d.uSeed.value = Z0 ? 0.5 : (G = (G + 0.61803) % 1)));
        let ct = !X0.light && S0.move > 0 && n0 && !Z0;
        if (T0 && !J) {
          let at = (u0.at ??= T0.clone()),
            Vt = (u0.eye ??= i0.position.clone()),
            Tt = T0.clone().sub(at),
            Bt = Tt.length();
          ((u0.Re = [
            Tt.x,
            Tt.y,
            Tt.z,
            Math.max(
              1 - (2 * Tt.sub(i0.position).add(Vt).length()) / (Bt + 1e-4),
              0,
            ),
          ]),
            at.copy(T0),
            Vt.copy(i0.position));
        }
        (J > 3 && (u0.Re = null),
          d.uDrift.value.set(...(u0.Re ?? [0, 0, 0, 0])),
          d.uLens.value.set(
            zt,
            g0,
            Ht,
            ct ? 0.5 * r0 * S0.move * Math.min(1, (2 * S0.me) / a0) : 0,
          ),
          (d.tLens.value = Mt.map),
          (d.uTap.value = Mt.Bt),
          d.uRay.value.set(bt, 1 / Mt.wide, 32, S0.dim),
          d.uFx.value.set(Ft ? 1 : 0, S0.warp, ...Yl(S0.R0)),
          d.uFloor.value.set(D0 * S0.floor, 0, 0, 0));
        let $t = t.autoClear,
          Ct = (at, Vt) => {
            ((e0.material = at), t.setRenderTarget(Vt), t.render(o0, u));
          },
          Kt = t.shadowMap.autoUpdate;
        if (
          ((t.shadowMap.autoUpdate = !1),
          (t.autoClear = !1),
          d.uHair.value.set(0, 0),
          Ft && (W || H))
        ) {
          let at = (u0.hair ??= p({
              depthBuffer: !0,
              type: r.FloatType,
              format: r.RedFormat,
              minFilter: r.NearestFilter,
              magFilter: r.NearestFilter,
            })),
            Vt = t.getClearAlpha();
          (at.setSize(C0, W0),
            t.getClearColor(t0),
            t.setRenderTarget(at),
            t.setClearColor(16777215, 1),
            t.clear(),
            t.setClearColor(t0, Vt));
          for (let Tt of [W, H]) Tt && t.render(Tt, i0);
          ((d.tHair.value = at.texture), d.uHair.value.set(v0[10], v0[14]));
        }
        let Ot = () => b0.set(1 / v0[0], 1 / v0[5], v0[8], v0[9]);
        if (
          (Ot(),
          (d.uPlain.value = +(Ft && f0 && !d.uHair.value.y)),
          d.uP2.value.set(1 / u0.f1.width, 1 / u0.f1.height),
          Ft)
        ) {
          Ct(g, u0.f1);
          let at = 1 / u0.f1.width,
            Vt = 1 / u0.f1.height;
          b0.set(at, Vt, 0, 0);
          for (let [Tt, Bt, _t, Yt] of [
            [u0.f1, u0.f2, at, 0],
            [u0.f2, u0.f1, 0, Vt],
          ])
            ((d.tGo.value = Tt.texture), d.uStep.value.set(_t, Yt), Ct(S, Bt));
          Ot();
        }
        if (
          ((d.tFill.value = u0.f1.texture),
          d.uStep.value.set(1 / C0, 1 / W0),
          Ct(x, u0.half),
          (d.tHalf.value = u0.half.texture),
          Ft &&
            (Ct(b, u0.f2),
            (d.tGo.value = u0.f2.texture),
            Ct(y, u0.f3),
            (d.tMost.value = u0.f3.texture),
            Ct(F, u0.soft)),
          (d.tSoft.value = Ft ? u0.soft.texture : u0.half.texture),
          ct &&
            (Ct(_, u0.m1),
            (d.tGo.value = u0.m1.texture),
            Ct(L, u0.m2),
            (d.tMove.value = u0.m2.texture)),
          d.uFloor.value.x > 0)
        ) {
          let at = u0.r1.width,
            Vt = u0.r1.height;
          (d.uStep.value.set(1 / at, 1 / Vt),
            Ct(U, u0.r1),
            b0.set(1 / at, 1 / Vt, 0, 0));
          for (let [Tt, Bt, _t, Yt] of [
            [u0.r1, u0.r2, 1 / at, 0],
            [u0.r2, u0.r1, 0, 1 / Vt],
          ])
            ((d.tGo.value = Tt.texture), d.uStep.value.set(_t, Yt), Ct(S, Bt));
          ((d.tMirror.value = u0.r1.texture), Ot());
        }
        let Dt = [H0, ht, _0, S0.Ge, u0.n].join();
        (u0.key !== Dt &&
          ((u0.key = Dt),
          (u0.w = Xl(
            H0 / (2 * ht),
            ((2 * ht * it) / H0) * Math.hypot(et / it, 1),
            Math.min(_0, 22),
            u0.n,
            S0.Ge,
          ))),
          d.uW.value.set(u0.w),
          d.uHalo.value.set(
            1 - u0.w.reduce((at, Vt) => at + Vt, 0),
            u0.w[0],
            u0.n,
            0,
          ),
          d.uStep.value.set(1 / u0.a.width, 1 / u0.a.height),
          Ct(O, u0.a),
          (d.tGo.value = u0.a.texture),
          Ct(z, u0.b),
          (d.tGlow.value = u0.b.texture),
          (t.autoClear = $t),
          (t.shadowMap.autoUpdate = Kt),
          tt(I));
      },
      ready() {
        let i0 = l.find((D0) => D0);
        if (!i0) return;
        let K0 = t.getRenderTarget(),
          g0 = (D0, T0) => {
            ((e0.material = D0), t.setRenderTarget(T0), t.compile(o0, u));
          };
        for (let D0 of [g, S, x, b, y, F, _, L, U, O, z]) g0(D0, i0.f1);
        (g0(B, null), g0(I, null), t.setRenderTarget(K0));
      },
      shift(i0, K0) {
        for (let g0 of [m0, d0])
          for (let D0 = 0; D0 < g0.length; D0 += 4)
            ((g0[D0] += i0), (g0[D0 + 2] += K0));
        for (let g0 of l)
          for (let D0 of [g0?.at, g0?.eye]) D0 && ((D0.x += i0), (D0.z += K0));
      },
      begin(i0) {
        let K0 = n.uCapA.value,
          g0 = n.uCapB.value;
        K0.some((D0, T0) => D0 !== m0[T0]) || !n0
          ? ((J = 0),
            (a0 = Math.max(i0 - c0, 1 / 120)),
            (c0 = i0),
            d.uWasA.value.set(n0 ? m0 : K0),
            d.uWasB.value.set(n0 ? d0 : g0),
            m0.set(K0),
            d0.set(g0),
            (n0 = !0))
          : ++J > 3 && (d.uWasA.value.set(K0), d.uWasB.value.set(g0));
      },
      dispose() {
        for (let i0 of l)
          if (i0) {
            for (let K0 of [
              i0.main,
              i0.half,
              i0.soft,
              i0.a,
              i0.b,
              i0.m1,
              i0.m2,
              i0.r1,
              i0.r2,
              i0.f1,
              i0.f2,
              i0.f3,
              i0.lens.map,
              i0.hair,
            ])
              K0?.dispose();
            V.dispose();
          }
        for (let i0 of [B, g, x, b, y, F, O, z, S, _, L, U, I]) i0.dispose();
        e0.geometry.dispose();
      },
    };
  return X0;
}
var fs = (r) =>
  Math.tan((r.fov * Math.PI) / 360) / Math.tan((12 * Math.PI) / 180);
function Zl(r) {
  let t = [];
  function e(o, s, i) {
    let c = r.P,
      f = r.far ? 3 * r.rig.nC : c.length,
      l = r.far ? 3 : 6,
      h = 1e9,
      u = 1e9;
    for (let v = 0; v < f; v += l) {
      let w = c[v],
        p = c[v + 1],
        d = c[v + 2],
        M = -(o[2] * w + o[6] * p + o[10] * d + o[14]);
      if (M < 0.06) continue;
      let k = (o[0] * w + o[4] * p + o[8] * d + o[12]) / M - s,
        g = (o[1] * w + o[5] * p + o[9] * d + o[13]) / M - i,
        A = k * k + g * g;
      A < h && (h = A);
    }
    let m = (Math.sqrt(h) * 1.15 + 0.012) ** 2;
    for (let v = 0; v < f; v += l) {
      let w = c[v],
        p = c[v + 1],
        d = c[v + 2],
        M = -(o[2] * w + o[6] * p + o[10] * d + o[14]);
      if (M < 0.06 || M > u) continue;
      let k = (o[0] * w + o[4] * p + o[8] * d + o[12]) / M - s,
        g = (o[1] * w + o[5] * p + o[9] * d + o[13]) / M - i;
      k * k + g * g < m && (u = M);
    }
    return u < 1e9 ? u : 0;
  }
  function n(o, s, i, c) {
    let f = o.matrixWorld.elements,
      l = 1e9;
    for (let { elements: h } of c) {
      let u = (g, A, x, b) =>
          [0, 1, 2].map(
            (y) => h[y] * g + h[y + 4] * A + h[y + 8] * x + h[y + 12] * b,
          ),
        m = u(f[12], f[13], f[14], 1),
        v = u(...[0, 1, 2].map((g) => f[g] * s + f[g + 4] * i - f[g + 8]), 0),
        w = (g, A) => g[0] * A[0] + g[1] * A[1] + g[2] * A[2],
        p = w(v, v),
        d = w(m, v),
        M = d * d - p * (w(m, m) - 1),
        k = M > 0 ? (-d - Math.sqrt(M)) / p : 0;
      k > 0.06 && (l = Math.min(l, k));
    }
    return l;
  }
  let a = (o, s, i, c) => {
    let f = 13.177777777777777,
      l = o[s] - i,
      h = (o[s + "v"] ?? 0) + f * l,
      u = Math.exp(-f * c);
    ((o[s] = i + (l + h * c) * u),
      (o[s + "v"] = (o[s + "v"] ?? 0) * u - h * f * c * u));
  };
  return (o, s, i = 0, c = 0, f = [], l = !1) => {
    let h = o.matrixWorldInverse.elements,
      u = (t[i] ??= { d: 0, open: 1, at: 0, n: 0, Z: 0 }),
      m = performance.now() / 1e3,
      v = Math.min(m - u.at, 9);
    if (((u.at = m), !c && (u.n++ % 2 === 0 || v > 0.1 || !u.Z))) {
      let { x: M, y: k, z: g } = s,
        A = -(h[2] * M + h[6] * k + h[10] * g + h[14]),
        x = A > 0.05 ? (h[0] * M + h[4] * k + h[8] * g + h[12]) / A : 0,
        b = A > 0.05 ? (h[1] * M + h[5] * k + h[9] * g + h[13]) / A : 0;
      u.Z = Math.min(e(h, x, b) || Math.max(A - 0.08, 0.1), n(o, x, b, f));
    }
    let w = Math.max(c || u.Z, 0.1),
      p = Math.min(1, (w * fs(o)) / (l ? 2.5 : 1.1)) ** 2,
      d = l ? Math.max(p, 0.175) : p;
    return (
      u.d || ((u.d = 1 / w), (u.open = d)),
      a(u, "d", 1 / w, v),
      a(u, "open", d, v),
      [1 / u.d, u.open]
    );
  };
}
var Un = Math.PI / 180,
  rf = 1.25,
  sf = 1.12,
  lf = 1.62,
  cf = { r: 0.025, near: 0.06, from: -45, to: 110, low: -0.019, high: 0.03 },
  or = {
    r: 0.056,
    near: 0.105,
    x0: 0.0196,
    s0: 0.008,
    tilt: -39.3 * Un,
    long: 0.082,
    low: -0.032,
    high: 0.034,
    back: 0.0066,
    bend: [35, 90],
  },
  hf = {
    at: [0.1537, 1.36167, -0.03388],
    u: [-0.01233, -0.51028, -0.85992],
    v: [-0.95962, 0.24774, -0.13325],
    n: [0.28103, 0.82356, -0.49273],
    x: [-0.064, 0.054],
    y: [-0.036, 0.072],
    near: 0.092,
    under: -0.04,
    bend: [105, 160],
  },
  ff = {
    at: [0.164, 0.075, -0.07],
    r: 0.018,
    near: 0.062,
    x: 0.04,
    low: -0.052,
    high: 0.044,
    bend: [10, 38],
  },
  Jl = {
    m: [
      [-0.5374, 0.7808, -0.1456, 0.523],
      [0.8262, 0.5658, -0.0333, 0.0223],
    ],
    back: [0.0587, -0.1438, -0.9879],
    x: [-46, 54],
    y: [-34, 38.5],
    near: 0.078,
    behind: 0.001,
    bend: [12, 75],
    tint: [0.69, 1.15, 1.43],
  },
  ar = {
    up: [-0.6919, 0.7184, -0.072],
    front: [-0.0083, 0.0917, 0.9957],
    out: [0.7219, 0.6896, -0.0575],
    near: 0.074,
    from: -100,
    to: 100,
    low: -0.036,
    high: 0.04,
    bend: [35, 88],
  },
  na = { near: 0.14, ee: 0.49, fade: 0.6, En: [0.14, 1.14, 1.02] },
  uf = 8,
  oa = (r, t) => r.map((e, n) => e - t[n]),
  Oe = (r, t) => r[0] * t[0] + r[1] * t[1] + r[2] * t[2],
  aa = (r) => {
    let t = Math.hypot(...r);
    return r.map((e) => e / t);
  },
  mf = (r, t) => [
    r[1] * t[2] - r[2] * t[1],
    r[2] * t[0] - r[0] * t[2],
    r[0] * t[1] - r[1] * t[0],
  ];
function El(r, t, e) {
  let n = t.rig.b.rest,
    a = t.draw.src,
    o = a.length,
    s = new Float32Array(4 * o),
    i = (g) => [...t.J[t.index[g]]],
    c = { value: [1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0] };
  for (let g = 0; g < o; g++) {
    let A = 3 * a[g],
      x = n[A + 1] < 0.8,
      b = (x ? 2 : 0) + (n[A] < 0 ? 1 : 0);
    s.set([-1, -1, x ? 1 : 0, b], 4 * g);
  }
  let f = (g, A, x, b, y, F, O, z) => {
    for (let S = 0; S < o; S++) {
      let _ = 3 * a[S],
        L = [n[_] - g[0], n[_ + 1] - g[1], n[_ + 2] - g[2]];
      if (s[4 * S + 3] !== z || Oe(L, L) > F * F) continue;
      let D = Math.atan2(Oe(L, b), Oe(L, x)) / Un,
        U = O(D, y * D * Un, Oe(L, A));
      U && ((s[4 * S] = U[0]), (s[4 * S + 1] = U[1]));
    }
  };
  (["left", "right"].forEach((g, A) => {
    let x = A ? -1 : 1,
      b = i(g + "_hand"),
      y = aa(oa(i(g + "_elbow"), b)),
      F = oa(i(g + "_hand_index_1"), i(g + "_hand_pinky_1")),
      O = aa(F.map((U, I) => U - Oe(F, y) * y[I])),
      z = cf;
    f(
      b,
      y,
      mf(y, O).map((U) => x * U),
      O,
      z.r,
      z.near,
      (U, I, V) =>
        U > z.from - 25 &&
        U < z.to + 25 && [
          (U - z.from) / (z.to - z.from),
          (V - z.low) / (z.high - z.low),
        ],
      A,
    );
    let S = i(g + "_knee"),
      _ = or,
      L = Math.cos(_.tilt),
      D = Math.sin(_.tilt);
    ((S[2] += _.back),
      f(
        S,
        [0, 1, 0],
        [0, 0, -1],
        [-x, 0, 0],
        _.r,
        _.near,
        (U, I, V) =>
          U > -40 &&
          U < 125 && [
            ((I - _.x0) * L + (V - _.s0) * D) / _.long,
            ((V - _.s0) * L - (I - _.x0) * D - _.low) / (_.high - _.low),
          ],
        2 + A,
      ));
  }),
    ["left", "right"].forEach((g, A) => {
      let x = i(g + "_knee"),
        b = (y) => ((y = Math.min(Math.max(y, 0), 1)), y * y * (3 - 2 * y));
      for (let y = 0; y < o; y++) {
        if (s[4 * y + 3] !== 2 + A || s[4 * y] !== -1) continue;
        let F = 3 * a[y],
          O = [n[F] - x[0], n[F + 1] - x[1], n[F + 2] - x[2]],
          z = Math.hypot(...O);
        z < na.near &&
          (s[4 * y] =
            -1 -
            b(O[2] / Math.max(Math.hypot(O[0], O[2]), 1e-6) / 0.6) *
              b((1 - z / na.near) / 0.3));
      }
    }));
  let l = hf;
  for (let g = 0; g < o; g++) {
    let A = 3 * a[g],
      x = n[A] < 0 ? 1 : 0,
      b = [Math.abs(n[A]) - l.at[0], n[A + 1] - l.at[1], n[A + 2] - l.at[2]];
    Oe(b, b) > l.near ** 2 ||
      Oe(b, l.n) < l.under ||
      s.set(
        [
          (Oe(b, l.u) - l.x[0]) / (l.x[1] - l.x[0]),
          (Oe(b, l.v) - l.y[0]) / (l.y[1] - l.y[0]),
          2 + x,
          4 + x,
        ],
        4 * g,
      );
  }
  let h = ff;
  for (let g = 0; g < o; g++) {
    let A = 3 * a[g],
      x = n[A] < 0 ? 1 : 0,
      b = x ? -1 : 1,
      y = [n[A] * b - h.at[0], n[A + 1] - h.at[1], n[A + 2] - h.at[2]];
    Oe(y, y) > h.near ** 2 ||
      y[2] > 0.022 ||
      s.set(
        [
          0.5 + (0.5 * h.r * Math.atan2(y[0], -y[2])) / h.x,
          (y[1] - h.low) / (h.high - h.low),
          4,
          6 + x,
        ],
        4 * g,
      );
  }
  let u = Jl,
    m = ["left", "right"].map((g, A) => {
      let x = A ? -1 : 1,
        b = i(g + "_elbow");
      for (let y = 0; y < o; y++) {
        let F = 3 * a[y],
          O = [(n[F] - b[0]) * x, n[F + 1] - b[1], n[F + 2] - b[2]];
        if (Oe(O, O) > u.near ** 2) continue;
        if (Oe(O, u.back) < u.behind) {
          let _ = ar,
            L = Math.atan2(Oe(O, _.out), Oe(O, _.front)) / Un;
          Oe(O, O) < _.near ** 2 &&
            s.set(
              [
                (L - _.from) / (_.to - _.from),
                (Oe(O, _.up) - _.low) / (_.high - _.low),
                7,
                10 + A,
              ],
              4 * y,
            );
          continue;
        }
        let [z, S] = u.m.map((_) => 1e3 * Oe(_, O) + _[3]);
        s.set(
          [
            (z - u.x[0]) / (u.x[1] - u.x[0]),
            (S - u.y[0]) / (u.y[1] - u.y[0]),
            5 + A,
            8 + A,
          ],
          4 * y,
        );
      }
      return ["_arm", "_elbow", "_hand"].map((y) => t.index[g + y]);
    }),
    v = ["left", "right"].map((g) => {
      let [A, x, b] = ["_shoulder", "_arm", "_elbow"].map(
        (y) => t.index[g + y],
      );
      return { a: A, b: x, d: aa(oa(t.J[b], t.J[x])) };
    }),
    w = ["left_knee", "right_knee"].map((g) => t.index[g]),
    p = ["left_foot", "right_foot"].map((g) => t.index[g]),
    d = (g) => ((g = Math.min(Math.max(g, 0), 1)), g * g * (3 - 2 * g));
  e.anisotropy = 8;
  let M = { value: e },
    k = { value: 1 };
  return {
    strength: k,
    bend: c.value,
    attach(g) {
      g.setAttribute("aCrease", new r.BufferAttribute(s, 4));
    },
    update() {
      (m.forEach(([g, A, x], b) => {
        let y = t.pos,
          F =
            Math.acos(
              Math.min(
                1,
                Math.max(-1, Oe(aa(oa(y[A], y[g])), aa(oa(y[x], y[A])))),
              ),
            ) / Un;
        ((c.value[8 + b] = Math.min(
          Math.max((u.bend[1] - F) / (u.bend[1] - u.bend[0]), 0),
          1,
        )),
          (c.value[10 + b] = d((F - ar.bend[0]) / (ar.bend[1] - ar.bend[0]))));
      }),
        p.forEach((g, A) => {
          let x = t.local[g],
            b = (2 * Math.atan2(x[3] < 0 ? -x[0] : x[0], Math.abs(x[3]))) / Un,
            y = Math.min(
              Math.max((b - h.bend[0]) / (h.bend[1] - h.bend[0]), 0),
              1,
            );
          c.value[6 + A] = y;
        }),
        w.forEach((g, A) => {
          let x = t.local[g];
          c.value[2 + A] = d(
            ((2 * Math.acos(Math.min(1, Math.abs(x[3])))) / Un - or.bend[0]) /
              (or.bend[1] - or.bend[0]),
          );
        }),
        v.forEach(({ a: g, b: A, d: x }, b) => {
          let y =
            Math.acos(
              Math.min(
                1,
                Math.max(-1, -q.O(t.local[g], q.O(t.local[A], x))[1]),
              ),
            ) / Un;
          c.value[4 + b] = d((y - l.bend[0]) / (l.bend[1] - l.bend[0]));
        }));
    },
    ht(g) {
      let A = g.onBeforeCompile,
        x = g.customProgramCacheKey();
      return (
        (g.onBeforeCompile = (b, y) => {
          (A.call(g, b, y),
            Object.assign(b.uniforms, {
              tCrease: M,
              uCrease: k,
              uCreaseBend: c,
            }),
            (b.vertexShader = b.vertexShader
              .replace(
                "#include <common>",
                `#include <common>
attribute vec4 aCrease; varying vec4 vCrease; uniform float uCreaseBend[12];`,
              )
              .replace(
                "#include <begin_vertex>",
                `#include <begin_vertex>
vCrease = vec4( aCrease.xyz, uCreaseBend[ int( aCrease.w + 0.5 ) ] );`,
              )),
            (b.fragmentShader = b.fragmentShader
              .replace(
                "#include <common>",
                `#include <common>
varying vec4 vCrease; uniform sampler2D tCrease; uniform float uCrease;`,
              )
              .replace(
                "#include <clearcoat_normal_fragment_begin>",
                `{ float taut = 1.0 - min( vFold, 1.0 ) * min( vFold, 1.0 ), red = max( log( max( diffuseColor.r, 1e-3 ) / max( diffuseColor.g, 1e-3 ) ) - ${na.ee.toFixed(2)}, 0.0 ); diffuseColor.rgb *= exp( ${na.fade.toFixed(2)} * clamp( - 1.0 - vCrease.x, 0.0, 1.0 ) * taut * red * vec3( ${na.En.map((F) => F.toFixed(2)).join(", ")} ) ); }
{ float k = max( smoothstep( ${sf.toFixed(2)}, ${lf.toFixed(2)}, vFold ), step( 1.5, vCrease.z ) ) * vCrease.w * uCrease * step( fwidth( vCrease.z ), 1e-4 ); vec2 cx = dFdx( vCrease.xy ), cy = dFdy( vCrease.xy ), m = step( vec2( 0.0 ), vCrease.xy ) * step( vCrease.xy, vec2( 1.0 ) ), h = vec2( ${(1 / uf).toFixed(6)}, 1.0 ); mat3 F = getTangentFrame( - vViewPosition, nonPerturbedNormal, vCrease.xy );
if ( m.x * m.y * k > 0.004 ) { vec3 c = textureGrad( tCrease, ( vCrease.xy + vec2( vCrease.z, 0.0 ) ) * h, cx * h, cy * h ).xyz; vec3 d = F * vec3( ( c.xy * 255.0 - 128.0 ) / 127.0 * ${rf.toFixed(2)} * k, 0.0 ); float p = mix( 1.0, c.z * 1.25, k );
normal = normalize( normal + d ); skinNs = normalize( skinNs + 0.7 * d ); if ( abs( vCrease.z - 2.5 ) < 1.0 ) diffuseColor.rgb *= pow( vec3( p ), vec3( 1.95, 2.55, 3.05 ) ); else if ( vCrease.z > 4.5 ) diffuseColor.rgb *= pow( vec3( p ), vec3( ${Jl.tint.map((F) => F.toFixed(2)).join(", ")} ) ); else { gPit *= p; diffuseColor.rgb *= mix( vec3( 0.93, 0.80, 0.76 ), vec3( 1.0 ), p ); } } }
#include <clearcoat_normal_fragment_begin>`,
              )));
        }),
        (g.customProgramCacheKey = () => "crease8 " + x),
        g
      );
    },
  };
}
var pf = {
  paper: {
    wall: 14209738,
    floor: 13617343,
    pool: 0.3,
    Hn: 0.012,
    grain: 0.012,
    size: 2.2,
    eo: 0,
    gloss: 0.1,
  },
};
function df(r, t, e = 512) {
  let n = (u) => {
      let m = Math.imul(u ^ 2654435769, 2246822507);
      return (
        (m ^= m >>> 13),
        (m = Math.imul(m, 3266489909)),
        ((m ^ (m >>> 16)) >>> 0) / 4294967296
      );
    },
    a = (u, m) => {
      let v = new Float32Array(e * e),
        w = (p) => p * p * p * (p * (p * 6 - 15) + 10);
      for (let p = 0; p < e; p++)
        for (let d = 0; d < e; d++) {
          let M = (d * u) / e,
            k = (p * u) / e,
            g = Math.floor(M),
            A = Math.floor(k),
            x = w(M - g),
            b = w(k - A),
            y = (F, O) => n(m * 7919 + (O % u) * 1031 + (F % u));
          v[p * e + d] =
            (y(g, A) * (1 - x) + y(g + 1, A) * x) * (1 - b) +
            (y(g, A + 1) * (1 - x) + y(g + 1, A + 1) * x) * b -
            0.5;
        }
      return v;
    },
    o = [
      [3, 0.42],
      [6, 0.3],
      [13, 0.2],
      [29, 0.12],
    ].map(([u, m], v) => [a(u, v + 1), m]),
    s = [
      [90, 0.5],
      [181, 0.5],
    ].map(([u, m], v) => [a(u, v + 9), m]),
    i = new Uint8Array(4 * e * e),
    c = a(4, 21),
    f = a(4, 22),
    l = (u, m, v) =>
      u[(((Math.round(v) % e) + e) % e) * e + (((Math.round(m) % e) + e) % e)];
  for (let u = 0; u < e; u++)
    for (let m = 0; m < e; m++) {
      let v = u * e + m,
        w = m + 90 * c[v],
        p = u + 45 * f[v],
        d = 0,
        M = 0;
      for (let [k, g] of o) d += g * l(k, w, p);
      for (let [k, g] of s) M += g * k[v];
      ((i[4 * v] = Math.max(0, Math.min(255, 128 + 255 * d))),
        (i[4 * v + 1] = 128 + 255 * M),
        (i[4 * v + 3] = 255));
    }
  let h = new r.DataTexture(i, e, e);
  return (
    (h.wrapS = h.wrapT = r.RepeatWrapping),
    (h.minFilter = r.LinearMipmapLinearFilter),
    (h.magFilter = r.LinearFilter),
    (h.generateMipmaps = !0),
    (h.anisotropy = t),
    (h.needsUpdate = !0),
    h
  );
}
function Hl({
  THREE: r,
  scene: t,
  look: e = "paper",
  R: n = 6.5,
  sharp: a = 8,
}) {
  let o = {
      uWall: { value: new r.Color() },
      uFloor: { value: new r.Color() },
      uK: { value: new r.Vector4() },
      uL: { value: new r.Vector4() },
      uAt: { value: new r.Vector3() },
      uTurn: { value: 0 },
      uLens: { value: new r.Vector2() },
      uTex: { value: df(r, a) },
    },
    s = new r.Mesh(
      new r.BufferGeometry().setAttribute(
        "position",
        new r.BufferAttribute(
          new Float32Array([-1, -1, 1, 3, -1, 1, -1, 3, 1]),
          3,
        ),
      ),
      new r.ShaderMaterial({
        uniforms: o,
        depthTest: !1,
        depthWrite: !1,
        toneMapped: !1,
        vertexShader:
          "varying vec3 vD; void main() { vec4 p = inverse( projectionMatrix ) * vec4( position.xy, 1.0, 1.0 ); vD = mat3( inverse( viewMatrix ) ) * ( p.xyz / p.w ); gl_Position = vec4( position.xy, 1.0, 1.0 ); }",
        fragmentShader: `uniform vec3 uWall, uFloor, uAt; uniform vec4 uK, uL; uniform vec2 uLens; uniform float uTurn; uniform sampler2D uTex; varying vec3 vD;
const float R = ${n.toFixed(2)}, C = 2.6;
void main() {
  vec3 d = normalize( vD ), o = cameraPosition - vec3( uAt.x, 0.0, uAt.z ); float a = dot( d.xz, d.xz ), b = dot( o.xz, d.xz ), c = dot( o.xz, o.xz ) - R * R, tw = ( - b + sqrt( max( b * b - a * c, 0.0 ) ) ) / max( a, 1e-5 ), tf = d.y < - 1e-4 ? - o.y / d.y : 1e5, t = min( tw, tf );
  vec3 p = o + d * t; float r = length( p.xz ), h = max( p.y, 0.0 );

  float s = tf < tw ? r - R : h; if ( tf < tw ) s = mix( s, min( s, - C ), smoothstep( 0.0, 2.0, dot( p.xz, o.xz ) / max( length( o.xz ), 1e-3 ) ) );
  float up = smoothstep( - C, C, s ), g = atan( p.x, p.z );
  vec2 qf = ( p.xz + uAt.xz ) / uK.z, qw = vec2( g * 0.1591549 * floor( 6.2831853 * R / uK.z + 0.5 ), ( h + R ) / uK.z );

  float bl = uLens.y > 0.0 ? 1.6 * uLens.x * abs( t / uLens.y - 1.0 ) : 0.0; vec2 gx = dFdx( qf ), gy = dFdy( qf ); gx *= max( 1.0, bl / uK.z / max( length( gx ), 1e-6 ) ); gy *= max( 1.0, bl / uK.z / max( length( gy ), 1e-6 ) );

  vec2 wx = vec2( max( length( dFdx( p ) ), bl ), 0.0 ) / uK.z, wy = vec2( 0.0, max( length( dFdy( p ) ), bl ) ) / uK.z; float m = smoothstep( - 0.9, 0.9, s ); vec2 n = vec2( 0.0 ); if ( m < 1.0 ) n = ( 1.0 - m ) * textureGrad( uTex, qf, gx, gy ).rg; if ( m > 0.0 ) n += m * textureGrad( uTex, qw, wx, wy ).rg; n = n * 2.0 - 1.0;

  float w = cos( g - uTurn - 3.14159 ), v = h - 1.7; float pool = exp( - ( 2.2 * ( 1.0 - w ) + v * v / 18.0 ) ), fl = exp( - r * r / 26.0 );
  float l = mix( 1.0 - uK.x + uK.x * fl, 1.0 - uK.x + uK.x * pool, up ); l *= 1.0 - 0.10 * exp( - s * s / 1.6 );
  vec3 col = mix( uFloor, uWall, up ) * l * ( 1.0 + uK.y * n.r * 2.0 + uK.w * n.g );

  if ( uL.x > 0.0 ) { vec2 e = ( p.xz + uAt.xz ) / uL.x, f = max( fwidth( e ), bl / uL.x + 1e-5 ), k = abs( fract( e + 0.5 ) - 0.5 ), z = ( 1.0 - smoothstep( 0.5, 1.5, k / f ) ) * min( 0.0035 / uL.x / f, 1.0 ); col *= 1.0 - 0.4 * max( z.x, z.y ) * ( 1.0 - m ) * exp( - r * r / 30.0 ); }

  float fr = 0.04 + 0.96 * pow( 1.0 - clamp( - d.y, 0.0, 1.0 ), 5.0 ); col = mix( col, uWall * ( 1.0 - 0.3 * uK.x ), ( 1.0 - m ) * min( uL.y * fr * 2.5, 0.6 ) );
  gl_FragColor = vec4( col, 1.0 );
#include <colorspace_fragment>
  gl_FragColor.rgb += ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) - 0.5 ) / 255.0;
}`,
      }),
    );
  ((s.frustumCulled = !1), (s.renderOrder = -10), t.add(s));
  let i = null,
    c = new r.Color(10591138),
    f = {
      mesh: s,
      uniforms: o,
      get look() {
        return i;
      },
      set(l) {
        if (((i = l), l)) {
          let h = pf[l];
          (o.uWall.value.set(h.wall),
            o.uFloor.value.set(h.floor),
            o.uK.value.set(h.pool, h.Hn, h.size, h.grain),
            o.uL.value.set(h.eo, h.gloss, 0, 0));
        }
        document.documentElement.style.setProperty(
          "--back",
          "#" + (l ? o.uWall.value : c).getHexString(),
        );
      },
      lens(l, h) {
        o.uLens.value.set(l, h);
      },
      update(l, h) {
        (o.uAt.value.set(l[0], 0, l[2]), (o.uTurn.value = h));
      },
      jt(l, h) {
        ((s.visible = !!i && l),
          (h.visible = !s.visible),
          l && t.background.copy(i ? o.uFloor.value : c));
      },
    };
  return (f.set(e), f);
}
var Rn = 0.5333333333333333,
  t1 = 2,
  ms = 49 / 60 / Rn,
  e1 = 128,
  vf = 21,
  us = [
    [-ms, "go", "walk"],
    [4, "spin"],
    [24, "raise", 1],
    [24, "part", "neck"],
    [36, "part", "chest"],
    [40, "raise", 0],
    [48, "part", "hip"],
    [60, "part", "thigh"],
    [68, "part", "calf"],
    [76, "part", "foot"],
    [84, "part", "full"],
    [88, "go", "run"],
    [88 + 3 / Rn, "view", "upper"],
    [124, "view", "full"],
    [e1 - ms, "end"],
  ];
function n1({
  acts: r,
  Lt: t,
  motion: e,
  view: n,
  press: a,
  ready: o,
  stand: s,
}) {
  let i = !1,
    c = 0,
    f = 0,
    l = 0,
    h = !1,
    u = 0,
    m = !1,
    v = !1,
    w = matchMedia("(prefers-reduced-motion: reduce)"),
    p = e1 * Rn,
    d = (A) => {
      r.now !== A && r.tt(A);
    };
  function M([, A, x]) {
    A === "go"
      ? d(x)
      : A === "raise"
        ? ((e.Z.raise = x), (v = !!x))
        : A === "end"
          ? ((c -= p), l++, (f = 0), (h = !1))
          : w.matches ||
            ((t.spin = A !== "view"),
            A !== "spin" && n(x, t1, { keep: A === "part" }));
  }
  let k = () => {
    let A = e.film;
    return A?.clip.key === "walk" && !A.off && !A.then && !e.cue;
  };
  function g() {
    let A = e.film,
      x = k() && A.clip.loop;
    if (!x || A.i < x[0]) return;
    let b = (A.i - x[0] - vf) / ((x[1] - x[0]) / 2) - c / Rn;
    ((c += (b - Math.round(b)) * Rn), (h = !0));
  }
  return {
    get on() {
      return i;
    },
    get t() {
      return c;
    },
    get rt() {
      return l;
    },
    get Ot() {
      return h;
    },
    get rate() {
      return u;
    },
    Xe: p,
    start(A = 0) {
      let x = e.idle && !e.Z.squat && !e.Z.raise;
      (o(),
        (i = t.Ye = !0),
        (l = 0),
        (c = -ms * Rn - A),
        (f = 0),
        (h = x),
        (m = !x),
        !x && r.now === "walk" && g(),
        r.camera("follow"),
        (t.spin = !1),
        n("full", t1),
        a());
    },
    Ft(A = !1) {
      i &&
        (v && !A && (e.Z.raise = 0), (v = !1), (i = t.Ye = t.spin = !1), a());
    },
    stop() {
      (this.Ft(), s());
    },
    open() {
      w.matches || (n("full", 0), this.start(0.25));
    },
    step(A, x = 1) {
      if (((u = x), !i || !A)) return;
      if (m && f) {
        if (!k()) return;
        ((m = !1), (h = e.film.i < 3));
      }
      ((c += A), h || g());
      let b = f;
      for (; i && us[f] && c >= us[f][0] * Rn - 1e-6; ) {
        let y = us[f++];
        if ((M(y), y[1] === "end")) break;
      }
      f !== b && a();
    },
  };
}
var xf = [
    [38, 57, 62, 64, 69],
    [42, 57, 62, 66, 69],
    [43, 59, 62, 66, 69],
    [45, 59, 62, 64, 69],
    [47, 57, 62, 66, 69],
    [45, 57, 62, 64, 69],
    [43, 59, 62, 66, 71],
    [45, 57, 61, 64, 69],
  ],
  gf = [
    [
      [
        [0, 78],
        [6, 81],
      ],
      [[0, 76]],
      [
        [0, 78],
        [6, 81],
      ],
      [
        [0, 83],
        [4, 81],
      ],
      [
        [0, 78],
        [6, 81],
      ],
      [[0, 76]],
      [
        [0, 74],
        [6, 78],
      ],
      [[0, 76]],
    ],
    [
      [
        [0, 81],
        [4, 78],
      ],
      [[0, 74]],
      [
        [2, 74],
        [6, 78],
      ],
      [[0, 76]],
      [
        [0, 78],
        [4, 74],
      ],
      [[0, 76]],
      [
        [2, 71],
        [6, 74],
      ],
      [[0, 73]],
    ],
  ],
  yf = [0, 2, 4, 5, 7, 9, 11],
  rr = {
    0: { tones: [2, 4, 5, 8], to: { 3: 5, 5: 4, 1: 3, 2: 1, 4: 1 } },
    1: { tones: [2, 4, 6, 8], to: { 3: 3, 0: 2, 4: 3, 5: 3 } },
    2: { tones: [2, 4, 6], to: { 3: 4, 5: 4 } },
    3: { tones: [2, 4, 5, 8], to: { 0: 5, 1: 3, 5: 3, 4: 1, 2: 1 } },
    4: { tones: [3, 4, 7, 8], to: { 0: 3, 5: 3, 3: 4 } },
    5: { tones: [2, 4, 6, 7], to: { 3: 5, 1: 3, 0: 3, 4: 1 } },
  },
  wf = [0, -5, -2, 3, -7],
  o1 = 5.9;
function a1(r = Math.random) {
  let t = (b, y) => b + (y - b) * r(),
    e = (b) => r() < b,
    n = (b) => b[Math.floor(r() * b.length)],
    a = (b) => {
      let y = Object.entries(b),
        F = r() * y.reduce((O, [, z]) => O + z, 0);
      for (let [O, z] of y) if ((F -= z) < 0) return O;
      return y[y.length - 1][0];
    },
    o = 0,
    s = 0,
    i = 0,
    c = [57, 62, 66],
    f = 0,
    l = "",
    h = 0,
    u = 4,
    m = "",
    v = [],
    w = (b, y) => y + yf[((b % 7) + 7) % 7] + 12 * Math.floor(b / 7),
    p = (b, y) => {
      for (; b < y; ) b += 12;
      for (; b >= y + 12; ) b -= 12;
      return b;
    };
  function d(b, y, F) {
    let O = 50 + i,
      z = p(w(b, O), 36),
      S = rr[b].tones,
      _ = null,
      L = 1e9;
    for (let D = 0; D < 60; D++) {
      let U = [...S]
          .sort(() => r() - 0.5)
          .slice(0, y)
          .map((B) => {
            let W = p(w(b + B, O), 52);
            return (W + 12 <= F && e(0.5) && (W += 12), W);
          })
          .sort((B, W) => B - W),
        I = r() * 5,
        V = [z, ...U];
      for (let B = 0; B < V.length; B++)
        for (let W = B + 1; W < V.length; W++) {
          let H = V[W] - V[B];
          H < 2 || H === 13
            ? (I += 60)
            : H === 2 && V[B] < 57
              ? (I += 12)
              : H === 11 && B && (I += 2);
        }
      for (let B of U)
        ((I += Math.min(...c.map((W) => Math.abs(W - B))) * 0.8),
          B > F && (I += 40));
      (U[U.length - 1] - U[0] > 17 && (I += 6), I < L && ((L = I), (_ = U)));
    }
    return ((c = _), { Y0: z, keys: _ });
  }
  function M(b) {
    let y, F;
    for (let O = 0; O < 40; O++) {
      for (y = [f]; y.length <= b; ) {
        let z = { ...rr[y[y.length - 1]].to },
          S = y[y.length - 2];
        (S in z && (z[S] *= 0.25), y.push(+a(z)));
      }
      if ((y.shift(), (F = y.join("")), !v.includes(F))) break;
    }
    return (v.push(F), v.length > 24 && v.shift(), (f = y[y.length - 1]), y);
  }
  let k = {
      rest(b) {
        let y = 0,
          F = M(n([2, 3, 3, 4]));
        return (
          F.forEach((O, z) => {
            let S = z === F.length - 1,
              _ = t(5.6, 8) * (S ? 1.25 : 1),
              L = d(O, n([2, 3, 3]), 71),
              D = t(0.05, 0.16);
            b(y, L.Y0, _, 0.42);
            let U = y;
            (L.keys.forEach((I, V) =>
              b(
                (U += D * t(0.7, 1.4)),
                I,
                _ - (U - y),
                0.38 + 0.05 * (V === L.keys.length - 1),
              ),
            ),
              !S &&
                e(0.55) &&
                b(
                  y + _ * t(0.5, 0.68),
                  n(L.keys) + (e(0.3) && L.keys[0] < 60 ? 12 : 0),
                  _ * 0.4,
                  0.28,
                ),
              (y += _));
          }),
          y
        );
      },
      wave(b) {
        let y = 0;
        return (
          M(n([2, 3, 4])).forEach((O, z) => {
            let S = d(O, 3, 74),
              _ = t(0.5, 0.82),
              L = n([
                [0, 1, 2],
                [0, 2, 1],
                [1, 0, 2],
                [0, 1, 2, 1],
                [0, 1, 2, 0],
              ]),
              D = _ * (L.length + 1) + t(2.4, 4.6);
            (b(y, S.Y0, D, 0.42),
              L.forEach((U, I) => {
                let V = y + _ * (I + 1) * (1 + 0.05 * I);
                b(
                  V,
                  S.keys[U],
                  y + D - V,
                  0.32 + 0.05 * Math.sin((Math.PI * (I + 1)) / (L.length + 1)),
                );
              }),
              (y += D));
          }),
          y
        );
      },
      no(b) {
        let y = 0;
        for (let F of M(n([1, 2, 2]))) {
          let O = d(F, 3, 73),
            z = n([3, 4, 4, 5]),
            S = Array.from({ length: z }, () => t(1.5, 3.4)),
            _ = S.reduce((U, I) => U + I, 0),
            L = Math.floor(r() * 3),
            D = y;
          e(0.7) && b(y, O.Y0, _, 0.36);
          for (let U of S)
            (b(
              D + (D === y ? 0.12 : 0),
              O.keys[L],
              Math.min(_ - (D - y), 6),
              t(0.32, 0.42),
            ),
              (L = Math.max(0, Math.min(2, L + n([-1, 1, 1, -1, 2])))),
              (D += U));
          y += _;
        }
        return y;
      },
      voice(b) {
        let y = 0,
          F = M(n([2, 3])),
          O = n([4, 5, 6, 7]);
        for (let z of F) {
          let S = t(5, 7.2),
            _ = d(z, 2, 64),
            L = 62 + i;
          (b(y, _.Y0, S, 0.4),
            _.keys.forEach((I, V) => b(y + 0.09 * (V + 1), I, S, 0.3)));
          let D = n([1, 2, 2, 3]),
            U = y + t(0.5, 1.1);
          for (let I = 0; I < D; I++) {
            let V = [-1, 0, 1]
              .map((W) => O + W)
              .filter(
                (W) =>
                  rr[z].tones.includes((((W - z) % 7) + 7) % 7) ||
                  rr[z].tones.includes(((((W - z) % 7) + 7) % 7) + 7),
              );
            ((O = V.length ? n(V) : O + n([-1, 1])),
              (O = Math.max(0, Math.min(7, O))));
            let B = w(O, L);
            for (; B > 76; ) B -= 12;
            (Math.min(..._.keys.map((W) => Math.abs(W - B))) >= 2 &&
              b(U, B, y + S - U, 0.44 - 0.04 * I),
              (U += t(1, 1.9)));
          }
          y += S;
        }
        return y;
      },
      theme(b) {
        let y, F, O, z;
        do
          ((y = n([0, 0, 2, 4, 4])),
            (F = n([3, 4, 4])),
            (O = h === 0 ? 0 : n([0, 0, 1])),
            h === 0 && ((y = 0), (F = 4)),
            (z = `${O}${y}`));
        while (z === m);
        ((m = z), (h = o || 1));
        let S = t(3.7, 4.7),
          _ = i <= 0 && e(0.25) ? 0 : -12,
          L = 0;
        for (let D = 0; D < F; D++) {
          let U = (y + D) % 8,
            I = D === F - 1,
            [V, ...B] = xf[U],
            W = gf[O][U].map(([X, Y]) => [X, Y + _ + i]),
            H = S * (I ? 1.5 : 1 + 0.04 * D),
            t0 = Math.min(...W.map((X) => X[1]));
          b(L, p(V + i, 36), H, 0.42);
          let e0 = B.map((X) => X + i).filter((X) => X < t0 - 2);
          (e0.length > 1
            ? e0.slice(0, 2)
            : [
                ...e0,
                ...B.map((X) => X + i - 12).filter(
                  (X) => X >= 50 && X < t0 - 2,
                ),
              ].slice(0, 2)
          ).forEach((X, Y) => {
            X !== p(V + i, 36) &&
              b(L + S * (0.25 + 0.25 * Y), X, H - S * (0.25 + 0.25 * Y), 0.27);
          });
          for (let [X, Y] of I ? W.slice(0, 1) : W)
            b(L + (S * X) / 8 + 0.02, Y, H - (S * X) / 8, _ ? 0.46 : 0.36);
          L += H;
        }
        return (
          (f = [0, 2, 3, 4, 5, 4, 3, 4][(y + F - 1) % 8]),
          (c = [57 + i, 62 + i, 66 + i]),
          L
        );
      },
    },
    g = new Map(),
    A = 1200;
  function x(b) {
    let y = { hand: c, oo: f, theme: h, ro: m },
      F;
    for (let O = 0; O < 30; O++) {
      ({ hand: c, oo: f, theme: h, ro: m } = y);
      let z = [],
        S = t(-0.05, 0.04),
        _ = t(0, 6.28),
        L = k[b]((I, V, B, W) =>
          z.push({
            t: Math.max(0, I + t(-0.012, 0.018)),
            key: V,
            hold: B,
            soft: Math.max(
              0.2,
              Math.min(
                0.52,
                W +
                  S +
                  0.03 * Math.sin(I / 7 + _) +
                  t(-0.025, 0.025) -
                  Math.max(0, V - 70) * 0.008,
              ),
            ),
          }),
        );
      z.sort((I, V) => I.t - V.t);
      let D = !1;
      for (let [I, V] of z.entries())
        for (let B of z.slice(I + 1))
          [1, 13].includes(Math.abs(V.key - B.key)) &&
            B.t < V.t + V.hold &&
            (B.t - V.t < 0.6 ? (D = !0) : (V.hold = B.t - V.t - 0.15));
      let U = z.slice(5).map((I, V) =>
        z
          .slice(V, V + 6)
          .map((B) => B.key)
          .join(),
      );
      if (
        ((F = { de: z, length: L, lines: U }),
        !D &&
          new Set(U).size === U.length &&
          !U.some((I) => o - (g.get(I) ?? -1e9) < A))
      )
        break;
    }
    for (let O of F.lines) g.set(O, o);
    for (let [O, z] of g) o - z > A && g.delete(O);
    return F;
  }
  return function () {
    let y;
    if (!s || o - h > t(420, 840)) y = "theme";
    else
      do y = a({ rest: 4, wave: 3, no: 3, voice: 2.5 });
      while (y === l);
    l = y;
    let { de: F } = x(y);
    s++;
    let O = 0;
    for (let L = 1; L < F.length; L++) {
      let D = F[L].t - O - F[L - 1].t - o1;
      if (D > 0) {
        for (let U of F.slice(0, L))
          U.hold = Math.min(U.hold, Math.max(0.3, F[L].t - O - D - U.t));
        O += D;
      }
      F[L].t -= O;
    }
    let z = F[F.length - 1].t,
      S = z + t(4, o1 - 0.15),
      _ = 0;
    for (let L of F) L.hold = Math.min(L.hold, S - L.t);
    return (
      --u <= 0 &&
        ((u = n([3, 4, 5, 6])),
        e(0.6) &&
          ((i = n(wf.filter((L) => L !== i))),
          (f = n([0, 3, 5])),
          (c = [57, 62, 66].map((L) => L + (i < -4 ? 0 : i))))),
      (o += S + _),
      { kind: y, length: S, rest: _, de: F }
    );
  };
}
var r1 = [36, 42, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 81],
  bf = 32e3,
  Mf = 1.6;
/** Play the nearest piano sample for one generated note. */
function playPianoNote(r, t, e, n, a) {
  let o = r1.reduce((h, u) =>
      Math.abs(u - n.key) < Math.abs(h - n.key) ? u : h,
    ),
    s = e.get(o),
    i = 2 ** ((n.key - o) / 12),
    c = r.createBufferSource(),
    f = r.createGain();
  ((c.buffer = s), (c.playbackRate.value = i));
  let l = a + Math.max(0.3, n.hold) + 0.12;
  return (
    f.gain.setValueAtTime(10 ** (((n.soft - 1) * 20) / 20), a),
    f.gain.setTargetAtTime(0, l, 0.75),
    c.connect(f).connect(t),
    c.start(a),
    c.stop(Math.min(a + s.duration / i, l + 5)),
    (c.onended = () => f.disconnect()),
    c
  );
}
/** Load the piano sample set used for generated movement music. */
async function loadPianoSamples(r, t) {
  return new Map(
    await Promise.all(
      r1.map(async (e) => {
        let n = await fetch(new URL(`${e}.mp3`, t));
        if (!n.ok) throw new Error(`piano ${e}: ${n.status}`);
        return [e, await r.decodeAudioData(await n.arrayBuffer())];
      }),
    ),
  );
}
/** Create the audio controller used by the music button and movement loop. */
function createPianoPlayer({
  button: r,
  begin: t = !1,
  base: e = new URL("piano/", document.baseURI),
  level: n = Mf,
  auto: a = null,
  song: o = null,
}) {
  let s = !1,
    i = null,
    c,
    f = null,
    l,
    h,
    u,
    m,
    v,
    w,
    p = null,
    d = !1,
    M,
    k,
    g,
    A = !1,
    x = 0,
    b = 0,
    y = new Set(),
    F = [],
    O = () => l?.state === "running",
    z = () => {
      let G = A && !O();
      (r.setAttribute("aria-pressed", A || t),
        r.classList.toggle("wait", G),
        (r.title = G ? "Music is on. Tap the page to hear it" : "Music"));
    },
    S = (G, J, a0) => {
      let c0 = l.currentTime;
      (G.gain.cancelScheduledValues(c0), G.gain.setTargetAtTime(J, c0, a0));
    },
    _ = () => l.outputLatency || l.baseLatency || 0,
    L = () => !!(a?.on && o && w !== !1 && (a.rt === 0 || !d));
  function D() {
    if (!A || !m || !O() || p || (L() && a.rate !== 0.5)) return;
    let G = l.currentTime,
      J = F.length ? G + 0.05 - F[0].at : 0;
    if (J > 0) {
      for (let a0 of F) a0.at += J;
      x += J;
    }
    for (x < G && ((x = G), S(u, 1, 0.05)); x < G + 3; ) {
      let a0 = M(),
        c0 = Math.max(x, G + 0.15);
      for (let m0 of a0.de) F.push({ n: m0, at: c0 + m0.t });
      x = c0 + a0.length + a0.rest;
    }
    for (; F.length && F[0].at < G + 3; ) {
      let { n: a0, at: c0 } = F.shift(),
        m0 = playPianoNote(l, u, m, a0, Math.max(c0, G)),
        d0 = m0.onended;
      (y.add(m0),
        (m0.onended = () => {
          (d0(), y.delete(m0));
        }));
    }
  }
  function U(G) {
    S(u, 0, G);
    for (let J of y) J.stop(l.currentTime + 6 * G);
    (y.clear(), (F.length = 0), (x = 0));
  }
  function I(G, J) {
    f && (S(f.gain, 0, 0.01), f.src.stop(l.currentTime + 0.05), (f = null));
    let a0 = l.createBufferSource(),
      c0 = l.createGain(),
      m0 = l.currentTime + 0.03;
    ((a0.buffer = w),
      c0.gain.setValueAtTime(0, m0),
      c0.gain.linearRampToValueAtTime(o.level, m0 + J),
      a0.connect(c0).connect(h),
      a0.start(m0, Math.max(0, G + 0.03 + _())),
      (a0.onended = () => c0.disconnect()),
      (p = {
        src: a0,
        gain: c0,
        at: m0,
        p: G + 0.03 + _(),
        rate: 1,
        rt: a.rt,
        off: 0,
        pull: 0,
      }));
  }
  function V(G) {
    let { src: J, gain: a0 } = p;
    (S(a0, 0, G), J.stop(l.currentTime + 6 * G), (f = p), (p = null));
  }
  let B = () => p.p + (l.currentTime - p.at) * p.rate - _();
  function W() {
    if (!A || !O()) return;
    if (
      (p &&
        B() >= w.duration - 0.05 &&
        ((d = !0), (p = null), (x = l.currentTime + 1), S(u, 1, 0.05)),
      p)
    ) {
      if (!a.on || a.rate === 0.5) {
        (V(1.5), (x = l.currentTime + 4.5), S(u, 1, 1));
        return;
      }
      if (!a.rate) {
        (V(0.03), a.t >= a.Xe - 3 && (d = !0));
        return;
      }
      if (a.rt > p.rt) {
        d = !0;
        return;
      }
      let J = a.rt < p.rt || Math.abs(a.t - b) > 0.5;
      if (((b = a.t), J)) {
        V(0.1);
        return;
      }
      let a0 = a.t + o.land - B();
      p.off += (a0 - p.off) * 0.1;
      let c0 = Math.abs(p.off);
      p.pull = c0 > 0.05 || (p.pull && c0 > 0.015) ? -Math.sign(p.off) : 0;
      let m0 =
        Math.abs(p.off) > 0.015
          ? 1 + Math.sign(p.off) * 0.003
          : Math.abs(p.off) < 0.004
            ? 1
            : p.rate;
      if (m0 !== p.rate) {
        let d0 = l.currentTime;
        ((p.p += (d0 - p.at) * p.rate),
          (p.at = d0),
          (p.rate = m0),
          p.src.playbackRate.setValueAtTime(m0, d0));
      }
      return;
    }
    let G = a ? a.t + (o?.land ?? 0) : 0;
    w &&
      L() &&
      a.Ot &&
      a.rate === 1 &&
      G >= 0 &&
      a.t < a.Xe - 3 &&
      (U(0.2), (b = a.t), I(G, G < 0.4 ? 0.02 : 0.5));
  }
  let H = () => {
      l &&
        (clearTimeout(g),
        A && !document.hidden
          ? l.resume().then(
              () => {
                (S(h, n, 0.15), D(), z());
              },
              () => {},
            )
          : (S(h, 0, 0.12),
            (g = setTimeout(() => l.suspend(), document.hidden ? 0 : 700))));
    },
    t0 = (G) =>
      fetch(new URL(G, document.baseURI))
        .then((J) => (J.ok ? J.arrayBuffer() : Promise.reject(J.status)))
        .then((J) => l.decodeAudioData(J));
  async function e0(G) {
    if (!(G === A && !t)) {
      if (((A = G), (t = !1), !A)) {
        (clearInterval(k), p && V(0.1), l && U(0.1), H(), z());
        return;
      }
      try {
        navigator.so && (navigator.so.type = "ambient");
      } catch {}
      (z(), clearInterval(k), (k = setInterval(D, 500)), o0());
    }
  }
  function o0() {
    try {
      X();
    } catch (G) {
      ((s = !0), console.warn(G));
      return;
    }
    (H(),
      (i ??= Y().finally(() => {
        i = null;
      })));
  }
  function X() {
    if (!l) {
      try {
        l = new AudioContext({ sampleRate: bf, latencyHint: "playback" });
      } catch {
        l = new AudioContext();
      }
      ((h = l.createGain()),
        (h.gain.value = 0),
        h.connect(l.destination),
        (u = l.createGain()),
        u.connect(h),
        (M = a1()),
        (l.onstatechange = () => {
          (z(), D());
        }));
    }
  }
  async function Y() {
    if (((s = !1), o && !w))
      try {
        w = await t0(o.url);
      } catch (G) {
        ((w = !1), (s = !0), console.warn("song", G));
      }
    try {
      m = await (v ??= loadPianoSamples(l, e));
    } catch (G) {
      ((v = null), (s = !0), console.warn(G));
      return;
    }
    D();
  }
  let n0 = !1;
  (r.addEventListener("pointerdown", () => {
    n0 = A && !O();
  }),
    r.addEventListener("keydown", () => {
      n0 = A && !O();
    }),
    r.addEventListener("click", () => {
      n0 ? ((n0 = !1), l ? H() : o0()) : e0(!(A || t));
    }),
    z());
  for (let G of ["pointerup", "touchend", "click", "keydown"])
    addEventListener(
      G,
      (J) => {
        !A ||
          document.hidden ||
          (O() || (c ??= J), !l || s ? o0() : O() || H());
      },
      !0,
    );
  return (
    document.addEventListener("visibilitychange", H),
    addEventListener("pageshow", H),
    {
      get on() {
        return A;
      },
      get state() {
        return l?.state ?? "none";
      },
      get song() {
        return !!p;
      },
      get off() {
        return p ? a.t + o.land - B() : null;
      },
      get Uo() {
        return d;
      },
      get pull() {
        return p?.pull ?? 0;
      },
      turn: e0,
      follow: W,
      opened: (G) => G === c,
      begin() {
        t && e0(!0);
      },
    }
  );
}
var zf = { url: "piano/song.mp3", land: 16 / 15, level: 0.4 },
  Ff = !0;
/** Create and mount the music control button. */
function createMusicControl({ auto: r = null } = {}) {
  let t = document.createElement("style");
  ((t.textContent =
    ".cmp #tools{display:grid}.cmp #tools button:not(#tool-music){display:none}#tool-music.wait svg{animation:waiting 1.6s ease-in-out infinite}@keyframes waiting{50%{opacity:.3}}@media(prefers-reduced-motion:reduce){#tool-music.wait svg{animation:none;opacity:.5}}@media(pointer:coarse){#tool-music.wait svg{animation:none;opacity:1}}"),
    document.head.append(t));
  let e = document.createElement("button");
  ((e.id = "tool-music"),
    (e.type = "button"),
    e.setAttribute("aria-label", "Music"),
    (e.title = "Music"),
    (e.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 17.5V5.5l10-2v12M9 17.5a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 0 1 5.5 0M19 15.5a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 0 1 5.5 0"/></svg>'));
  let n = createPianoPlayer({ button: e, begin: Ff, auto: r, song: r && zf }),
    a = () => {
      let o = document.getElementById("tools");
      return (o && o.prepend(e), !!o);
    };
  if (!a()) {
    let o = new MutationObserver(() => {
      a() && o.disconnect();
    });
    o.observe(document.getElementById("stage") ?? document.body, {
      childList: !0,
    });
  }
  return n;
}
var Of = ["Max", "Med", "Low"],
  Sf = ["Max", "High", "Med", "Low", "Min"];
var _f = /apple|mali|adreno|powervr|immortalis|xclipse|videocore/i,
  l1 = (r) => [...r].sort((t, e) => t - e)[r.length >> 1],
  c1 = (r, t, e) => {
    (r.push(t), r.length > e && r.shift());
  },
  sr = class {
    constructor(t, e) {
      let n = e.getExtension("WEBGL_debug_renderer_info"),
        a = String(e.getParameter(n ? n.UNMASKED_RENDERER_WEBGL : e.RENDERER));
      ((this.gl = e),
        (this.Wt = _f.test(a)
          ? null
          : e.getExtension("EXT_disjoint_timer_query_webgl2")),
        (this.Qe = []),
        (this.timed = []),
        (this.Xt = []),
        (this.query = this.before = null),
        (this.from = this.last = 0),
        (this.still = ""),
        (this.cells = [
          "top",
          "top",
          "top",
          "",
          "",
          "",
          "low",
          "low",
          "low",
        ].map((o) => {
          let s = document.createElement("div");
          return ((s.className = o), t.append(s), s);
        })));
    }
    get gpu() {
      return this.timed.length
        ? l1(this.timed)
        : this.Xt.length
          ? l1(this.Xt)
          : null;
    }
    get exact() {
      return this.timed.length > 0;
    }
    begin() {
      ((this.from = performance.now()),
        this.Wt &&
          this.Qe.length < 8 &&
          ((this.query = this.gl.createQuery()),
          this.gl.beginQuery(this.Wt.io, this.query)));
    }
    end() {
      let { gl: t, Wt: e, Qe: n } = this;
      if (e)
        for (
          this.query &&
          (t.endQuery(e.io), n.push(this.query), (this.query = null));
          n.length && t.getQueryParameter(n[0], t.QUERY_RESULT_AVAILABLE);

        ) {
          let a = n.shift(),
            o = t.getQueryParameter(a, t.QUERY_RESULT);
          (o && !t.getParameter(e.Io) && c1(this.timed, o / 1e6, 60),
            t.deleteQuery(a));
        }
      if (this.before) {
        let a = this.before,
          o = this.mark();
        ((this.before = null),
          (o.done = () => {
            let s = o.end - Math.max(o.from, a.end);
            a.end && o.end && s > 1 && c1(this.Xt, s, 5);
          }));
      } else
        !this.timed.length &&
          this.from > this.last + 3e3 &&
          ((this.last = this.from), (this.before = this.mark()));
    }
    mark() {
      let { gl: t } = this,
        e = {
          sync: t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0),
          from: this.from,
          end: 0,
        },
        n = new MessageChannel(),
        a = performance.now() + 200;
      return (
        t.flush(),
        (n.port1.onmessage = () => {
          let o = performance.now();
          (t.getSyncParameter(e.sync, t.SYNC_STATUS) === t.SIGNALED &&
            (e.end = o),
            e.end || o > a
              ? (t.deleteSync(e.sync), n.port1.close(), e.done?.())
              : n.port2.postMessage(0));
        }),
        setTimeout(() => n.port2.postMessage(0), 3),
        e
      );
    }
    show(t, e = "") {
      let n = (a) => (a === null ? "–" : a.toFixed(1) + " ms");
      ((this.still = e),
        [
          "fps",
          "CPU",
          "GPU",
          ...(e ? ["–", "–", "–"] : [t.fps.toFixed(1), n(t.ms), n(this.gpu)]),
          e || (t.phone ? `Limit ${t.ft === 3 ? 20 : 30}` : ""),
          "Calc " + Of[t.work],
          "Draw " + Sf[t.draw],
        ].forEach((a, o) => {
          this.cells[o].textContent !== a && (this.cells[o].textContent = a);
        }));
    }
  };
function h1() {
  let r = new Float32Array(0),
    t = new Float32Array(0),
    e = 0,
    n = 0,
    a = new Float64Array(16),
    o = (s, i) => {
      for (let c = 0; c < 4; c++)
        for (let f = 0; f < 4; f++)
          a[4 * c + f] =
            s[f] * i[4 * c] +
            s[4 + f] * i[4 * c + 1] +
            s[8 + f] * i[4 * c + 2] +
            s[12 + f] * i[4 * c + 3];
    };
  return {
    get held() {
      return n;
    },
    It(s, i) {
      let c = 0;
      for (let [u, m] of i) c += Math.ceil(u.length / (3 * m));
      ((c *= 2 * s.length),
        r.length < c &&
          ((r = new Float32Array(c)), (t = new Float32Array(c)), (e = 0)));
      let f = e !== c;
      e = c;
      let l = 0,
        h = 0;
      for (let [u, m, v] of s) {
        o(u.projectionMatrix.elements, u.matrixWorldInverse.elements);
        for (let [w, p] of i)
          for (let d = 0; d < w.length; d += 3 * p, l += 2) {
            let M = w[d],
              k = w[d + 1],
              g = w[d + 2],
              A = a[3] * M + a[7] * k + a[11] * g + a[15];
            if (!(A > 0.05)) {
              r[l] = r[l + 1] = 0;
              continue;
            }
            let x = (r[l] =
                (0.5 * m * (a[0] * M + a[4] * k + a[8] * g + a[12])) / A),
              b = (r[l + 1] =
                (0.5 * v * (a[1] * M + a[5] * k + a[9] * g + a[13])) / A);
            if (Math.abs(x) > 0.55 * m || Math.abs(b) > 0.55 * v) continue;
            let y = Math.hypot(x - t[l], b - t[l + 1]);
            y > h && (h = y);
          }
      }
      return f ? 1e9 : h;
    },
    small: (s) => (s * (n + 2)) / (n + 1) < 0.75,
    skip() {
      n++;
    },
    co(s) {
      ((n = 0), s ? ([r, t] = [t, r]) : (e = 0));
    },
  };
}
var Lf = [
    137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0,
    0, 0, 2, 8, 2, 0, 0, 0, 22, 227, 33, 112, 0, 0, 0, 13, 73, 68, 65, 84, 120,
    218, 99, 248, 207, 0, 2, 255, 1, 8, 0, 1, 255, 6, 206, 169, 37, 0, 0, 0, 0,
    73, 69, 78, 68, 174, 66, 96, 130,
  ],
  ps = {
    imageOrientation: "flipY",
    premultiplyAlpha: "none",
    colorSpaceConversion: "none",
  },
  Cf = async (r) => {
    let t = new DataView(await r.slice(0, 65536).arrayBuffer());
    for (
      let e = 2;
      e + 9 < t.byteLength && t.getUint8(e) === 255;
      e += 2 + t.getUint16(e + 2)
    )
      if ([192, 193, 194].includes(t.getUint8(e + 1)))
        return [t.getUint16(e + 7), t.getUint16(e + 5)];
    return [0, 0];
  };
function f1(r, t = 1 / 0) {
  let e = new Map(),
    n = [],
    a = new Set(),
    o = 0,
    s = async (u) => {
      o < 2 ? o++ : await new Promise((m) => n.push(m));
      try {
        return await u();
      } finally {
        n.length ? n.shift()() : o--;
      }
    },
    i = (async () => {
      let u = await createImageBitmap(
          new Blob([new Uint8Array(Lf)], { type: "image/png" }),
          ps,
        ),
        m = document.createElement("canvas");
      ((m.width = 1), (m.height = 2));
      let v = m.getContext("2d", { willReadFrequently: !0 });
      return (v.drawImage(u, 0, 0), v.getImageData(0, 0, 1, 1).data[2] > 200);
    })().catch(() => !1),
    c = (u) =>
      kr(
        () =>
          new Promise((m, v) => {
            let w = new Image();
            ((w.crossOrigin = "anonymous"),
              (w.onload = () => {
                ((io.n +=
                  performance.getEntriesByName(w.src)[0]?.decodedBodySize ?? 0),
                  m(w));
              }),
              (w.onerror = () => v(new Error("Could not open " + u))),
              (w.src = u));
          }),
      );
  function f(u) {
    let m = t / Math.max(u.width, u.height);
    if (!(m < 1)) return u;
    let v = document.createElement("canvas");
    ((v.width = Math.round(u.width * m)),
      (v.height = Math.round(u.height * m)));
    let w = v.getContext("2d");
    return (
      (w.imageSmoothingQuality = "high"),
      w.drawImage(u, 0, 0, v.width, v.height),
      u.close?.(),
      "src" in u && (u.src = ""),
      v
    );
  }
  let l = (u) =>
    t <= 2048 && /(face\d*\/(skin|relief)_v\d+|data\/body_skin)\.jpg$/.test(u)
      ? u.replace(".jpg", "_2k.jpg")
      : u;
  async function h(u, m) {
    if (((u = l(u)), !(await i))) return { image: f(await c(u)), flip: !0 };
    let v = await fetch(u, { priority: m });
    if (!v.ok) throw new Error(u + " " + v.status);
    let w = await v.blob(),
      [p, d] = t < 1 / 0 ? await Cf(w) : [0, 0],
      M = t / Math.max(p, d);
    return s(async () => ({
      image: f(
        await createImageBitmap(
          w,
          M < 1
            ? {
                ...ps,
                resizeWidth: Math.round(p * M),
                resizeHeight: Math.round(d * M),
                resizeQuality: "high",
              }
            : ps,
        ),
      ),
      flip: !1,
    }));
  }
  return (
    (r.TextureLoader.prototype.loadAsync = async (u) => {
      let m = e.get(u) ?? h(u);
      e.delete(u);
      let { image: v, flip: w } = await m,
        p = new r.Texture(v),
        { width: d, height: M } = v;
      ((p.name = u), (p.flipY = w), (p.needsUpdate = !0), a.add(p));
      let k = () => {
        a.delete(p) &&
          ((p.image = { width: d, height: M }),
          v.close?.(),
          v.getContext && (v.width = v.height = 0));
      };
      return ((p.onUpdate = k), p.addEventListener("dispose", k), p);
    }),
    {
      max: t,
      ahead(u) {
        for (let m of u) {
          let v = h(m, "low");
          (v.catch(() => {}), e.set(m, v));
        }
      },
      send(u) {
        for (let m of [...a]) u.initTexture(m);
      },
    }
  );
}
var ds = new WeakMap(),
  Uf = (r) => ((r = Math.min(1, Math.max(0, r))), r ** 3 - r ** 4 / 2),
  Qe = (r, t) => r.pose(t, !1).p[2];
function vs(r) {
  let [t, e] = r.loop,
    n = (Qe(r, e) - Qe(r, t)) / (e - t),
    a = 0;
  for (let o = t; o < e; o++) a += Qe(r, o) - n * (o - t);
  return ((a /= e - t), { a: t, b: e, v: n, at: (o) => a + n * (o - t) });
}
function u1(r, t, e, n, a) {
  let o = null;
  for (let s = 4; s <= Math.min(e, n - e); s++) {
    let i = (f) =>
        f >= e + s ? r.at(f) : t + r.v * 2 * s * Uf((f - e + s) / (2 * s)),
      c = 0;
    for (let f = 0; f < n; f++) c = Math.max(c, Math.abs(i(f) - a(f)));
    (!o || c < o.w) && (o = { w: c, g: i });
  }
  return o?.g;
}
function m1(r, t) {
  if (ds.has(r)) return ds.get(r);
  let e = null,
    n = r.n - 1;
  if (r.line && r.loop) {
    let a = vs(r),
      o = a.a - (a.at(a.a) - Qe(r, 0)) / a.v,
      s = u1(a, Qe(r, 0), o, a.a, (l) => Qe(r, l)),
      i = Qe(r, n),
      c = { v: a.v, at: (l) => i - a.at(n - l) },
      f = u1(
        c,
        0,
        n - (a.a + (i - a.at(a.a)) / a.v),
        n - a.b,
        (l) => i - Qe(r, n - l),
      );
    s && f && (e = (l) => (l < a.a ? s(l) : l <= a.b ? a.at(l) : i - f(n - l)));
  } else if (r.way && t[r.way[0]]?.loop && t[r.way[1]]?.loop) {
    let a = t[r.way[0]],
      o = t[r.way[1]],
      s = vs(a),
      i = vs(o),
      c = n - 1,
      f = Qe(r, 1) - (Qe(a, s.a + 1) - s.at(s.a + 1)),
      l = Qe(r, n) - (Qe(o, i.a) - i.at(i.a));
    e = (h) => {
      let u = (h - 1) / c,
        m = u * u * (3 - 2 * u);
      return (
        f + c * s.v * u * (1 - u) ** 2 + (l - f) * m - c * i.v * u * u * (1 - u)
      );
    };
  }
  return (ds.set(r, e), e);
}
var wn = Math.PI / 180,
  xs = 1.72,
  Xn = 0.05,
  p1 = 0.25,
  d1 = 14,
  qf = 86 * wn,
  Df = [0.93, 0.55],
  If = 0.95,
  $f = 1.5,
  Bf = (r) => {
    let t = $f / r,
      e = 0.3;
    return t <= 1 - e ? 1 : t >= 1 + e ? t : 1 + (t - 1 + e) ** 2 / (4 * e);
  },
  Pf = 15 * wn,
  v1 = 0.065,
  ir = 0.045,
  De = {
    full: { name: "Full", y: 0.8, az: 17.2, el: 3.3, far: 4.404, wide: !0 },
    side: {
      name: "Side",
      y: 0.8,
      az: 90,
      el: 3.3,
      far: 4.404,
      wide: !0,
      lens: 3,
    },
    back: { name: "Back", y: 0.8, az: -158.2, el: 4, far: 4.318, wide: !0 },
    front: { name: "Front", y: 0.8, az: 0, el: 3.3, far: 4.404, wide: !0 },
    low: { name: "Low", y: 0.8, et: 0.7, az: 28, low: !0, far: 4.2, wide: !0 },
    high: { name: "High", y: 0.78, az: 28, el: 36, far: 4.6, wide: !0 },
    face: {
      name: "Face",
      part: ["head", null, 0, [0, 0.039, 0.024]],
      az: 15.6,
      el: 1.4,
      far: 1.039,
    },
    upper: {
      name: "Upper body",
      part: ["spine_3", null, 0, [0, 0.017, 0.1]],
      yt: [0, 1.185, 0.095],
      az: 14.5,
      el: 3.4,
      far: 2.5,
      slim: 0.8,
    },
    arm: {
      name: "Arms",
      part: ["left_arm", "left_elbow", 0.55, [0, 0, 0]],
      yt: [0.175, 1.14],
      az: 124,
      el: 6,
      far: 1.6,
    },
    chest: {
      name: "Torso",
      part: ["spine_3", null, 0, [0, 0.048, 0.03]],
      az: 32,
      el: 5,
      far: 1.85,
    },
    hip: {
      name: "Hips",
      part: ["hips", null, 0, [0, -0.03, -0.043]],
      az: 142,
      el: 3,
      far: 2.1,
    },
    thigh: {
      name: "Thighs",
      part: ["left_leg", "left_knee", 0.62, [0, 0, 0]],
      yt: [0, 0.64],
      az: 58,
      el: 3,
      far: 1.9,
    },
    calf: {
      name: "Calves",
      part: ["left_knee", "left_foot", 0.42, [0, 0, -0.005]],
      yt: [0, 0.3],
      az: 138,
      el: 5,
      far: 1.45,
    },
    foot: {
      name: "Feet",
      path: !0,
      at: 0.12,
      z: 0.05,
      az: 39.8,
      el: 10.9,
      far: 1.591,
    },
    neck: {
      name: "Neck",
      part: ["neck", null, 0, [0, 0.02, 0]],
      az: -158,
      el: 4,
      far: 1.35,
    },
  },
  g1 = ["full", "front", "side", "back", "low", "high"],
  lr = ["face", "upper", "arm", "chest", "hip", "thigh", "calf", "foot"],
  x1 = [
    ["neck", "head", 0.07, "face"],
    ["spine_2", "neck", 0.13, "chest"],
    ["hips", "spine_2", 0.14, "hip"],
    ...["left", "right"].flatMap((r) => [
      [r + "_arm", r + "_elbow", 0.05, "arm"],
      [r + "_elbow", r + "_hand", 0.045, "arm"],
      [r + "_leg", r + "_knee", 0.085, "thigh"],
      [r + "_knee", r + "_foot", 0.06, "calf"],
      [r + "_foot", r + "_toe_base", 0.05, "foot"],
    ]),
  ],
  yn = ["x", "y", "z", "az", "el", "lf"];
function cr({
  THREE: r,
  camera: t,
  z0: e,
  body: n,
  motion: a,
  height: o,
  room: s,
  stage: i,
  pe: c,
}) {
  let f = o / 1.375,
    l = [0, 0, 0],
    h = [0, 0, 0],
    u = [0, 0, 0],
    m = [0, 0, 0],
    v = { k: new Jt(0, 0.45), y: new Jt(0, 0.45) },
    w = new r.Vector3(),
    p = new r.Vector3(),
    d = new r.Vector3(),
    M = { at: new r.Vector3(), eye: new r.Vector3() },
    k = new r.Vector3(),
    g = Object.fromEntries(yn.map((K) => [K, new Jt(0, ir)])),
    A = Object.fromEntries(yn.map((K) => [K, new Jt()])),
    x = { x: 0, y: 0, z: 0, az: 0, el: 0, lf: 0 },
    b = new Jt(0, 0.22),
    y = new Jt(0, 0.12),
    F = [0, 1].map(() => new Jt(0, 0.05)),
    O = new Jt(0, 0.11),
    z = null,
    S = "follow",
    _ = "full",
    L = 1,
    D = !1,
    U = 0,
    I = ir,
    V = 0,
    B = !1,
    W = !1,
    H = !1,
    t0 = !1,
    e0 = !1,
    o0 = !1,
    X = !1,
    Y = !1,
    n0 = 9,
    G = 0,
    J = 0,
    a0 = 0,
    c0 = !1,
    m0 = { slow: [0, 0, 0], turn: new Jt(0, 0.35), yt: new Jt(0, 0.3), on: !1 },
    d0 = { p: [0, 0, 0], v: [0, 0, 0], ut: [0, 0, 0] },
    tt = (K) => n.index[K],
    X0 = matchMedia("(prefers-reduced-motion: reduce)"),
    i0 = ["hips", "left_knee", "right_knee", "left_foot", "right_foot"].map(tt),
    K0 = () => !!a.lt || !!a.film?.clip.line,
    g0 = Math.tan((t.fov / 2) * wn),
    D0 = (K) => ((K = rt(K / 40, 0, 1)), K * K * (3 - 2 * K));
  function T0() {
    let K = a.now?.film,
      E = K?.k ?? 0;
    return E > 0 && K.clip.loop
      ? te.on(
          [0, 0, K.T[2]],
          E *
            D0(K.i) *
            D0(K.clip.n - 1 - K.i) *
            K.clip.pose(K.i, K.flip, E).p[0],
          0,
        )
      : [0, 0];
  }
  function T(K) {
    let E = n.pos[0],
      F0 = T0(),
      O0 = [E[0] - F0[0], a.ground, E[2] - F0[1]],
      $0 = r0(O0);
    if (!D || Math.hypot(O0[0] - l[0], O0[2] - l[2]) > 1.5) {
      ((D = !0), (m0.on = !1));
      for (let j0 = 0; j0 < 3; j0++)
        ((l[j0] = u[j0] = O0[j0]),
          (h[j0] = 0),
          (d0.p[j0] = d0.ut[j0] = $0[j0]),
          (d0.v[j0] = 0));
      if (!K) return;
    }
    K &&
      ((U += ((K0() ? 1 : 0) - U) * (1 - Math.exp(-K / 0.3))),
      f0(l, h, u, O0, K, U),
      f0(d0.p, d0.v, d0.ut, $0, K, $0 === O0 ? U : 1));
  }
  function r0(K) {
    let E = a.now?.film,
      F0 = E && m1(E.clip, a.clips);
    if (!F0) return K;
    let O0 = E.clip.loop ? D0(E.i) * D0(E.clip.n - 1 - E.i) : 1,
      [$0, j0] = te.on(E.T, 0, F0(E.i));
    return [It(K[0], $0, O0), K[1], It(K[2], j0, O0)];
  }
  function f0(K, E, F0, O0, $0, j0) {
    for (let pt = 0; pt < 3; pt++) {
      let Ut = pt === 1,
        Nt = Ut ? (a.now.film?.clip.stage === "steps" ? 0 : 1) : j0,
        Rt = Ut ? 4.95 : It(4.95, 2.8, U),
        Wt = (O0[pt] - F0[pt]) / $0;
      ((F0[pt] = O0[pt]),
        (E[pt] +=
          (Rt * Rt * (O0[pt] - K[pt]) + 2 * Rt * (Nt * Wt - E[pt])) * $0),
        (K[pt] += E[pt] * $0));
    }
  }
  function Z0(K, E = L) {
    let [F0, O0, $0, j0] = K.part,
      pt = (Wt) => tt(E < 0 ? Wt.replace("left", "right") : Wt),
      Ut = pt(F0),
      Nt = n.pos[Ut],
      Rt = q.O(
        n.G[Ut],
        j0.map(
          (Wt, ve) => Wt + (O0 ? $0 * (n.J[pt(O0)][ve] - n.J[Ut][ve]) : 0),
        ),
      );
    return Nt.map((Wt, ve) => Wt + Rt[ve] - l[ve]);
  }
  let S0 = (K) => {
    let E = Math.hypot(...K),
      F0 = E - v1,
      O0 = 0.055;
    return E > v1 ? (F0 < O0 ? (F0 * F0) / (2 * O0) : F0 - O0 / 2) / E : 0;
  };
  function u0(K) {
    let E = De[_];
    if (!E.part) return ((m0.on = !1), E.path ? [...d0.p] : [...l]);
    let F0 = Z0(E),
      O0 = m0.slow,
      $0 = 1 - Math.exp(-K / 0.5);
    m0.on ||
      ((m0.on = !0),
      (m0.turn.x = a.Rt),
      (m0.turn.v = 0),
      (m0.yt.x = et(E)),
      (m0.yt.v = 0),
      F0.forEach((ge, j) => {
        O0[j] = ge;
      }));
    let j0 = m0.turn.x,
      pt = m0.turn.step(j0 + Gt(a.Rt - j0), K) - j0;
    (S === "follow" && !W && it(pt),
      F0.forEach((ge, j) => {
        O0[j] += (ge - O0[j]) * $0;
      }));
    let Ut = F0.map((ge, j) => ge - O0[j]),
      Nt = S0(Ut),
      Rt = Ut.map((ge, j) => l[j] + O0[j] + Nt * ge),
      Wt = E.yt ? m0.yt.step(et(E), K) : 0;
    if (!Wt) return Rt;
    let [ve, se] = te.on(
      [d0.p[0], d0.p[2], m0.turn.x],
      L * E.yt[0],
      E.yt[2] ?? 0,
    );
    return [
      It(Rt[0], ve, Wt),
      It(Rt[1], d0.p[1] + E.yt[1], Wt),
      It(Rt[2], se, Wt),
    ];
  }
  let et = (K) => {
      let E = (a.film ?? a.cue)?.clip;
      return K.yt &&
        !(E && !E.line && !E.way) &&
        !a.Z.squat &&
        !(K.part[0] === "left_arm" && a.Z.raise)
        ? 1
        : 0;
    },
    it = (K) => {
      ((x.az += K), (g.az.x += K), (A.az.x += K));
    };
  function E0(K) {
    yn.slice(0, 3).forEach((E, F0) => {
      let O0 = m[F0] - K[F0];
      ((g[E].x += O0), (A[E].x += O0), (x[E] += O0), (m[F0] = K[F0]));
    });
  }
  function x0() {
    let K = a.film ?? a.cue,
      E = K?.clip;
    return S === "fixed"
      ? s
      : E
        ? a.Z.raise && !(E.top > 2.12)
          ? { ...E, top: 2.12, reach: Math.max(E.reach ?? 0.5, 0.5) }
          : E
        : a.Z.raise
          ? { top: 2.12, reach: 0.5 }
          : { top: xs, reach: 0.4 };
  }
  function v0(K) {
    let E = De.full.far * f * b0(De.full),
      F0 = Math.max(
        1,
        (K.top + 0.31) / (2 * g0 * E),
        (((K.reach + 0.12) / (g0 * t.aspect) + 0.6 * K.reach) / E) *
          (C0() ? 0.75 : 1),
      );
    return { k: Math.log(F0), y: (Math.max(K.top, xs) - xs) / 2 };
  }
  let b0 = (K) =>
      Math.max(
        1,
        (K.wide ? 0.62 : (K.slim ?? (K.part ? 0.52 : 0.75))) / t.aspect,
      ),
    C0 = () => De[_].low && le.lens < 1,
    W0 = () => {
      if (!De[_].wide || B) return { k: 0, y: 0 };
      let K = v0(x0()),
        E = C0() ? (i.up > 0 ? 0.16 : a.Z.squat ? 0.1 : 0) : 0;
      return { k: K.k + E, y: K.y + E / 2 };
    };
  function ht(K) {
    let E = De[K],
      F0 = a.Rt,
      O0 = E.z ?? 0,
      $0 = E.far * (E.wide ? f : 1) * b0(E),
      j0 = E.part ? 0 : (E.at ?? (E.low && C0() ? E.et : E.y) * f),
      pt = W0(),
      Ut = E.az * wn;
    return (
      E.part
        ? (Ut *= E.part[1] ? L : Gt(g.az.x - F0) < 0 ? -1 : 1)
        : E.az === 90 && Gt(g.az.x - F0) < 0 && (Ut = -Ut),
      {
        x: Math.sin(F0) * O0,
        y: j0,
        z: Math.cos(F0) * O0,
        az: F0 + Ut,
        el: E.low
          ? -Math.asin(
              rt(
                (j0 + pt.y - Xn - 0.02) / ($0 * Math.exp(pt.k) * le.lens),
                0,
                1,
              ),
            )
          : E.el * wn,
        lf: Math.log($0),
      }
    );
  }
  function dt(K, E) {
    if (
      ((c0 = !1),
      Object.assign(x, K),
      (x.az = g.az.x + Gt(K.az - g.az.x)),
      E && !X0.matches)
    ) {
      if (((I = E / 8), !e0))
        for (let O0 of yn) ((A[O0].x = g[O0].x), (A[O0].v = g[O0].v));
      e0 = !0;
      return;
    }
    ((I = ir), (e0 = !1));
    for (let O0 of yn) ((g[O0].x = x[O0]), (g[O0].v = 0));
    let F0 = W0();
    ((v.k.x = F0.k), (v.y.x = F0.y), (v.k.v = v.y.v = y.x = y.v = 0));
    for (let O0 of F) O0.x = O0.v = 0;
    ((b.x = bt()), (b.v = 0), zt(0), (J = Ht() ? 1 : 0));
  }
  function yt(K, E = 0, { keep: F0 = !1, near: O0 = 0 } = {}) {
    let $0 = K === _;
    ((_ = K), (B = W = H = t0 = !1), D || T(0));
    let j0 = De[K];
    if (j0.part?.[1] && (!$0 || O0)) {
      let Ut =
        O0 ||
        [1, -1].map((Nt) => {
          let Rt = Z0(j0, Nt);
          return Math.hypot(
            ...Rt.map((Wt, ve) => Wt + l[ve] - t.position.getComponent(ve)),
          );
        });
      L = O0 || (Ut[0] <= Ut[1] ? 1 : -1);
    }
    ((m0.on = !1), E0(u0(0)));
    let pt = ht(K);
    dt(
      F0
        ? {
            ...pt,
            az: g.az.x,
            el: Y ? -Math.asin(Math.sin(-g.el.x) * le.lens) : g.el.x,
          }
        : pt,
      E,
    );
  }
  function H0(K = 0.9) {
    (S === "fixed" && (m0.on = !1), E0(u0(0)));
    let E = W && !B;
    B = !1;
    let F0 = ht(_);
    if (
      (E && Object.assign(F0, { az: x.az, el: x.el, lf: x.lf }),
      S === "fixed" && !a.xt && K0())
    ) {
      let O0 = a.Rt,
        $0 = 0.7 * g0 * Math.exp(F0.lf) * t.aspect;
      ((F0.x += $0 * Math.sin(O0)), (F0.z += $0 * Math.cos(O0)));
    }
    dt(F0, K);
  }
  function _0(
    K,
    E,
    F0,
    { T: O0 = 0.9, az: $0 = g.az.x, el: j0 = 7 * wn } = {},
  ) {
    B = !0;
    let pt =
      Math.max((E + 0.25) / (g0 * t.aspect), (F0 + 0.4) / (2 * g0)) + 0.6 * E;
    dt(
      {
        x: K[0] - m[0],
        y: K[1] + F0 * 0.46 - m[1],
        z: K[2] - m[2],
        az: $0,
        el: j0,
        lf: Math.log(pt),
      },
      O0,
    );
  }
  function Mt(K) {
    let [E, F0, O0, $0, j0] = z,
      pt = O.step(j0, K);
    ((e.px = [E - pt, F0]),
      (t.aspect = (E - pt) / F0),
      t.setViewOffset(E - pt, F0, -pt, 0, O0, $0));
  }
  let bt = () => (De[_].lens && !H && !B ? Math.log(De[_].lens) : 0);
  function zt(K) {
    let E = e.target.set(m[0] + g.x.x, m[1] + g.y.x + v.y.x, m[2] + g.z.x),
      F0 = g.el.x;
    ((E.y = Math.max(E.y, Xn)), b.step(bt(), K));
    let O0 = F0 < 0 ? (E.y - Xn) / Math.sin(-F0) : 1e9,
      $0 = rt(Math.exp(g.lf.x + v.k.x), p1, d1);
    Y = !!De[_].low || (Y && $0 > O0);
    let j0 = Math.max(Math.min($0, Y ? O0 / le.lens : O0), 0.05),
      pt = j0 * Math.exp(b.x) * (c0 ? 1 : Bf(j0)),
      Ut = Math.min(
        Math.max(pt * le.lens, Math.min(pt, If)),
        Y ? O0 : Math.max(O0, j0),
      ),
      Nt = (2 * Math.atan(((g0 * j0) / Ut) * (1 + le.bow))) / wn;
    Math.abs(t.fov - Nt) > 1e-6 && ((t.fov = Nt), t.updateProjectionMatrix());
    let Rt = Math.cos(F0) * Ut,
      Wt = t.position.set(
        E.x + Rt * Math.sin(g.az.x),
        E.y + Math.sin(F0) * Ut,
        E.z + Rt * Math.cos(g.az.x),
      );
    (y.step(
      Math.max(0, i.above(Wt.x, Wt.z, 0.2) + (i.up > 0 ? Xn : 0) - Wt.y),
      K,
    ),
      (Wt.y += y.x));
    let ve = 0,
      se = 0;
    for (let [ge, j, R] of x1) {
      (Ft(ge, j, Wt), d.copy(Wt).sub(p));
      let y0 = d.length() || 1e-6,
        I0 = R + 0.15 - y0,
        s0 = Math.hypot(d.x, d.z) || 1e-6;
      if (I0 > 0) {
        let L0 = (d.x / s0) * I0,
          U0 = (d.z / s0) * I0;
        Math.hypot(L0, U0) > Math.hypot(ve, se) && ((ve = L0), (se = U0));
      }
    }
    (F[0].step(ve, K),
      F[1].step(se, K),
      (Wt.x += F[0].x),
      (Wt.z += F[1].x),
      k.copy(E).lerp(Wt, pt / Ut),
      Y && (k.y = Math.max(k.y, Xn + 0.02)),
      t.lookAt(E),
      t.updateMatrixWorld(),
      M.at.copy(E),
      M.eye.copy(Wt));
  }
  function Ht() {
    if (!(i.up > 0)) return !1;
    let K = t.position,
      E = 0;
    for (let F0 of i0) {
      let O0 = n.pos[F0],
        $0 = Math.hypot(K.x - O0[0], K.z - O0[2]);
      for (let j0 = 0.08; j0 < Math.min($0, 3.6); j0 += 0.08) {
        let pt = j0 / $0;
        if (
          It(O0[1], K.y, pt) <
          i.above(It(O0[0], K.x, pt), It(O0[2], K.z, pt)) - 0.02
        ) {
          E++;
          break;
        }
      }
    }
    return E > 1;
  }
  function Ft(K, E, F0) {
    let O0 = n.pos[tt(K)],
      $0 = n.pos[tt(E)],
      j0 = 0,
      pt = 0;
    for (let Nt = 0; Nt < 3; Nt++) {
      let Rt = $0[Nt] - O0[Nt];
      ((j0 += Rt * Rt), (pt += Rt * (F0.getComponent(Nt) - O0[Nt])));
    }
    let Ut = rt(pt / j0, 0, 1);
    p.set(It(O0[0], $0[0], Ut), It(O0[1], $0[1], Ut), It(O0[2], $0[2], Ut));
  }
  function ct() {
    let K = t.position,
      E = e.target;
    if (K.distanceToSquared(M.eye) + E.distanceToSquared(M.at) < 1e-12) return;
    ((b.x = b.v = 0), (H = c0 = !0));
    let F0 = K.distanceTo(E);
    Object.assign(x, {
      x: E.x - m[0],
      y: E.y - m[1] - v.y.x,
      z: E.z - m[2],
      az: Math.atan2(K.x - E.x, K.z - E.z),
      el: Math.asin(rt((K.y - E.y) / F0, -1, 1)),
      lf: Math.log(F0) - v.k.x,
    });
    for (let O0 of yn) ((g[O0].x = x[O0]), (g[O0].v = 0));
    y.x = y.v = 0;
    for (let O0 of F) O0.x = O0.v = 0;
    W = !0;
  }
  function $t() {
    let K = m[1] + x.y + v.y.x,
      E = Math.exp(x.lf + v.k.x);
    ((x.lf = rt(x.lf, Math.log(p1) - v.k.x, Math.log(d1) - v.k.x)),
      (x.el = rt(
        x.el,
        -Math.asin(
          rt(
            (K - Xn) / (Df[De[_].wide ? 0 : 1] * E * (Y ? le.lens : 1)),
            0,
            0.95,
          ),
        ),
        qf,
      )));
  }
  let Ct = [
    "head",
    "hips",
    "left_hand",
    "right_hand",
    "left_toe_base",
    "right_toe_base",
  ].map(tt);
  function Kt(K = 0, E = 0) {
    return Ct.some((F0, O0) => {
      let $0 = n.pos[F0];
      return (
        w
          .set($0[0] + K, $0[1] + (O0 ? 0 : 0.15), $0[2] + E)
          .applyMatrix4(t.matrixWorldInverse),
        w.z > -0.1
          ? !1
          : (w.applyMatrix4(t.projectionMatrix),
            Math.abs(w.x) < 1.04 && Math.abs(w.y) < 1.04)
      );
    });
  }
  function Ot() {
    if (n0 < 0.5 || Kt()) {
      V = 0;
      return;
    }
    if (a.xt || !K0()) {
      ++V > 30 && ((V = 0), H0());
      return;
    }
    if (++V < 4) return;
    let K = a.Rt,
      E = [Math.sin(K), Math.cos(K)],
      F0 = 0.5;
    for (; F0 < 12 && !Kt(-F0 * E[0], -F0 * E[1]); ) F0 += 0.25;
    if (F0 >= 12) {
      V > 30 && ((V = 0), H0());
      return;
    }
    for (; F0 < 9 && Kt(-F0 * E[0], -F0 * E[1]); ) F0 += 0.1;
    F0 += 0.1;
    let O0 = null,
      $0 = Math.ceil(F0) + 2;
    for (let j0 = -$0; j0 <= $0; j0++)
      for (let pt = -$0; pt <= $0; pt++) {
        let Ut = j0 * E[0] + pt * E[1],
          Nt = Math.abs(j0 * E[1] - pt * E[0]),
          Rt = Math.max(3 * (Ut - F0), F0 - Ut) + 4 * Nt;
        Ut > 1 && (!O0 || Rt < O0.c) && (O0 = { c: Rt, i: j0, j: pt });
      }
    ((V = 0), (m[0] += O0.i), (m[2] += O0.j), zt(0));
  }
  let Dt = new Map(),
    at = { az: 0, el: 0, t: 0 },
    Vt = 0,
    Tt = () => {
      if (((n0 = 0), (W = !0), e0)) for (let K of yn) x[K] = g[K].x;
      ((e0 = !1), (I = ir));
    },
    Bt = () => Math.max(1, e.px?.[1] ?? c.clientHeight * e.box[1]),
    _t = (K) =>
      e.px
        ? [K.left + O.x + e.px[0] / 2, K.top + e.px[1] / 2]
        : [
            K.left + (K.width * e.box[0]) / 2,
            K.top + (K.height * e.box[1]) / 2,
          ],
    Yt = () => Math.exp(x.lf + v.k.x),
    kt = (K, E) => {
      (Tt(), (H = !0), (x.az += K), (x.el += E), $t());
    },
    ce = () => {
      let K = De[_],
        E = a.Rt,
        F0 = K.z ?? 0;
      return B
        ? null
        : [Math.sin(E) * F0, K.part ? 0 : (K.at ?? K.y * f), Math.cos(E) * F0];
    };
  function Xt(K, E) {
    Tt();
    let F0 = (2 * g0 * Yt()) / Bt(),
      O0 = x.az;
    if (
      ((x.x -= K * F0 * Math.cos(O0)),
      (x.z += K * F0 * Math.sin(O0)),
      (x.y += E * F0),
      !B)
    ) {
      let $0 = Math.hypot(x.x, x.z),
        j0 = Math.min(1, 1.6 / Math.max($0, 1e-6));
      ((x.x *= j0), (x.z *= j0));
    }
    ((x.y = rt(x.y, 0.06 - m[1] - v.y.x, 2.6 - m[1] - v.y.x)), $t());
  }
  function re(K, E, F0) {
    (Tt(), (t0 = !0));
    let O0 = Yt();
    ((x.lf += Math.log(K)), $t());
    let $0 = Yt(),
      [j0, pt] = _t(c.getBoundingClientRect()),
      Ut = ce();
    if ($0 < O0) {
      let Nt = 1 - $0 / O0;
      Xt((-(E - j0) * Nt * O0) / $0, (-(F0 - pt) * Nt * O0) / $0);
    } else if (Ut) {
      let Nt = 1 - O0 / $0;
      ((x.x += (Ut[0] - x.x) * Nt),
        (x.y += (Ut[1] - x.y) * Nt),
        (x.z += (Ut[2] - x.z) * Nt),
        $t());
    }
  }
  let xe = (K) => re(K, ..._t(c.getBoundingClientRect())),
    Ne = () => {
      let K = [...Dt.values()],
        [E, F0] = K;
      return [
        (E.x + F0.x) / 2,
        (E.y + F0.y) / 2,
        Math.hypot(E.x - F0.x, E.y - F0.y),
      ];
    };
  ((c.style.touchAction = "none"),
    c.addEventListener("contextmenu", (K) => K.preventDefault()),
    c.addEventListener("pointerdown", (K) => {
      e.enabled &&
        (c.setPointerCapture(K.pointerId),
        Dt.set(K.pointerId, {
          x: K.clientX,
          y: K.clientY,
          Bt: !0,
          pan: K.button > 0 || K.shiftKey || K.ctrlKey || K.metaKey,
        }),
        (at.az = at.el = 0),
        e0 || ((x.az = g.az.x), (x.el = g.el.x)));
    }),
    c.addEventListener("pointermove", (K) => {
      let E = Dt.get(K.pointerId);
      if (!E) return;
      let F0 = K.clientX - E.x,
        O0 = K.clientY - E.y;
      if ((!F0 && !O0) || (E.Bt && Dt.size === 1 && Math.hypot(F0, O0) < 6))
        return;
      if (E.Bt && ((E.Bt = !1), Dt.size === 1)) {
        ((E.x = K.clientX), (E.y = K.clientY));
        return;
      }
      if (Dt.size === 2) {
        let Nt = Ne();
        ((E.x = K.clientX), (E.y = K.clientY));
        let Rt = Ne();
        (Xt(Rt[0] - Nt[0], Rt[1] - Nt[1]),
          Nt[2] > 10 && Rt[2] > 10 && re(Nt[2] / Rt[2], Rt[0], Rt[1]));
        return;
      }
      if (((E.x = K.clientX), (E.y = K.clientY), Dt.size > 1)) return;
      if (E.pan) {
        Xt(F0, O0);
        return;
      }
      let $0 = (2 * Math.PI) / Bt(),
        j0 = K.timeStamp / 1e3,
        pt = Math.max(j0 - at.t, 0.001),
        Ut = Math.min(1, pt / 0.05);
      (kt(-F0 * $0, O0 * $0),
        (at.az += ((-F0 * $0) / pt - at.az) * Ut),
        (at.el += ((O0 * $0) / pt - at.el) * Ut),
        (at.t = j0));
    }));
  let de = (K) => {
    let E = Dt.get(K.pointerId);
    E &&
      (Dt.delete(K.pointerId),
      K.type === "pointerup" &&
        !Dt.size &&
        !E.pan &&
        K.timeStamp / 1e3 - at.t < 0.06 &&
        ((x.az += rt(at.az, -9, 9) * 0.11),
        (x.el += rt(at.el, -6, 6) * 0.07),
        (I = 0.09),
        $t()),
      (at.az = at.el = 0));
  };
  return (
    c.addEventListener("pointerup", de),
    c.addEventListener("pointercancel", de),
    c.addEventListener(
      "wheel",
      (K) => {
        if (!e.enabled) return;
        K.preventDefault();
        let E = rt(
          K.deltaY *
            (K.deltaMode === 1 ? 24 : K.deltaMode === 2 ? 400 : 1) *
            (K.ctrlKey ? 7 : 1),
          -240,
          240,
        );
        E && (re(Math.exp(E * 0.0014), K.clientX, K.clientY), (I = 0.07));
      },
      { passive: !1 },
    ),
    c.addEventListener("gesturestart", (K) => {
      (K.preventDefault(), (Vt = K.scale));
    }),
    c.addEventListener("gesturechange", (K) => {
      (K.preventDefault(),
        !(Dt.size || !e.enabled) &&
          (re(Vt / K.scale, K.clientX, K.clientY), (Vt = K.scale)));
    }),
    (c.tabIndex = 0),
    c.setAttribute("role", "application"),
    c.setAttribute(
      "aria-label",
      "3D view. Arrow keys turn the camera. Shift and arrow keys move it. Plus and minus zoom. Zero resets.",
    ),
    c.addEventListener("keydown", (K) => {
      if (!e.enabled || K.ctrlKey || K.metaKey || K.altKey) return;
      let E = { Po: [-1, 0], $o: [1, 0], Ko: [0, 1], No: [0, -1] }[K.key],
        F0 = { "+": 0.88, "=": 0.88, "-": 1.14, _: 1.14 }[K.key];
      if (E)
        K.shiftKey
          ? Xt(-E[0] * 40, E[1] * 40)
          : kt(E[0] * 8 * wn, E[1] * 5 * wn);
      else if (F0) xe(F0);
      else if (K.key === "0") yt(_, 0.8);
      else return;
      ((E || F0) && (I = 0.1), K.preventDefault());
    }),
    (e.enabled = !0),
    (e.box ??= [1, 1]),
    (e.update = () => {
      (t.lookAt(e.target), t.updateMatrixWorld());
    }),
    {
      fo: De,
      view: yt,
      frame: _0,
      get side() {
        return De[_].part?.[1] ? L : 0;
      },
      zoom(K) {
        (xe(K), (I = 0.12));
      },
      get veil() {
        return J;
      },
      get mode() {
        return S;
      },
      get now() {
        return De[_].as ?? _;
      },
      get ke() {
        return e0 && yn.some((K) => Math.abs(g[K].x - x[K]) > 0.002);
      },
      get far() {
        return t.position.distanceTo(e.target);
      },
      set mode(K) {
        K !== S && ((S = K), (V = 0), K === "follow" && ((m0.on = !1), H0()));
      },
      get a0() {
        return k;
      },
      get held() {
        return !X && (Dt.size > 0 || n0 < 1.2);
      },
      set Ye(K) {
        X = K;
      },
      get spin() {
        return o0;
      },
      set spin(K) {
        ((o0 = !!K), (n0 = 9));
      },
      fill(K, E, F0, O0, $0 = 0) {
        ((z = [K, E, F0, O0, $0]), Mt(0));
      },
      begin(K) {
        S === "fixed" &&
          (K
            ? _0(
                K[0],
                K[1],
                K[2],
                _ === "full" && !W && !o0 ? { az: ht("full").az } : {},
              )
            : H0());
      },
      tt(K) {
        let E = null,
          F0 = 1,
          O0 = new r.Vector3(),
          $0 = new r.Vector3(),
          j0 = new r.Vector3(),
          pt = new r.Vector3();
        for (let [Ut, Nt, Rt, Wt] of x1) {
          let ve = K.distanceSqToSegment(
              O0.fromArray(n.pos[tt(Ut)]),
              $0.fromArray(n.pos[tt(Nt)]),
              j0,
              pt,
            ),
            se = K.origin.distanceTo(j0),
            ge =
              Math.sqrt(Math.max(ve, 0)) /
              (Rt + 0.004 * se + (Nt === "head" ? 0.05 : 0));
          ge < F0 &&
            ((F0 = ge),
            (E = {
              k: Wt,
              near: Ut.startsWith("right") ? -1 : Ut.startsWith("left") ? 1 : 0,
            }));
        }
        return E;
      },
      update(K, E = K) {
        if (
          ((E = Math.min(E, 0.1)),
          z && Math.abs(O.x - z[4]) > 0.02 && Mt(E),
          ct(),
          T(K),
          S === "follow")
        ) {
          let $0 = u0(K);
          for (let j0 = 0; j0 < 3; j0++) m[j0] = $0[j0];
        }
        let F0 = Dt.size && !X;
        ((n0 = F0 ? 0 : n0 + E),
          (G +=
            ((o0 && n0 > 1.2 ? 1 : 0) - G) *
            (1 - Math.exp(-E / (F0 ? 0.05 : 0.5)))),
          G > 0.001 && it(Pf * G * E));
        let O0 = t0 ? { k: v.k.x, y: v.y.x } : W0();
        (v.k.step(O0.k, K),
          v.y.step(O0.y, K),
          W
            ? $t()
            : C0() &&
              !B &&
              !t0 &&
              (x.el = -Math.asin(
                rt(
                  (x.y + v.y.x - Xn - 0.02) /
                    (Math.exp(x.lf + v.k.x) * le.lens),
                  0,
                  1,
                ),
              )));
        for (let $0 of yn)
          ((g[$0]._0 = A[$0]._0 = I),
            g[$0].step(e0 ? A[$0].step(x[$0], E) : x[$0], E));
        (zt(E),
          (a0 = Ht() ? 0.4 : a0 - K),
          (J += ((a0 > 0 ? 1 : 0) - J) * (1 - Math.exp(-K / 0.14))),
          S === "fixed" && Ot());
      },
      shift(K, E) {
        for (let F0 of [l, u, d0.p, d0.ut, m]) ((F0[0] += K), (F0[2] += E));
        for (let F0 of [t.position, e.target, M.at, M.eye])
          ((F0.x += K), (F0.z += E));
      },
    }
  );
}
var Wf = {
    walk: "thigh",
    run: "thigh",
    twist: "chest",
    side: "chest",
    balance: "foot",
    lunge: "thigh",
    calf: "calf",
    jump: "calf",
    hop: "calf",
    curl: "arm",
    both: "arm",
    each: "arm",
    push: "arm",
    stairs: "thigh",
    drop: "thigh",
  },
  Nf = {
    pause: "M7 5v14M17 5v14",
    play: "M7 4.5l12 7.5-12 7.5z",
    lamp: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M20.5 12a8.5 8.5 0 0 0-8.5-8.5M14.6 1.2 12 3.5l2.6 2.4M3.5 12h1.2M12 19.3v1.2M6 18l.9-.9M18 18l-.9-.9M6 6l.9.9",
  };
function y1({
  THREE: r,
  stage: t,
  renderer: e,
  scene: n,
  Lt: a,
  _t: o,
  lamp: s,
}) {
  let i = document.createElement("div"),
    c = document.createElement("div"),
    f = new r.PerspectiveCamera(24, 1, 0.05, 60),
    l = { target: new r.Vector3() };
  ((i.id = "pane2"), (i.hidden = !0), (c.id = "tools"), t.append(i, c));
  let h = cr({ ...o, THREE: r, camera: f, z0: l, pe: i }),
    u = { w: 1, h: 1, a: [0, 0, 1, 1], b: null, A: [0, 0, 1, 1], B: null },
    m = !1,
    v = 1,
    w = 0,
    p = !1,
    d = (A, x, b, y, F) => {
      let O = document.createElement("button");
      ((O.id = "tool-" + A), (O.onclick = b), c.append(O));
      let z = (S, _) => {
        (O.setAttribute("aria-label", S),
          (O.title = S),
          (O.innerHTML = _
            ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Nf[_]}"/></svg>`
            : F));
      };
      return (z(x, y), { b: O, set: z });
    },
    M = d(
      "pause",
      "Pause",
      () => {
        g.paused = !p;
      },
      "pause",
    ),
    k = d(
      "slow",
      "Half speed",
      () => {
        ((v = v === 1 ? 0.5 : 1), k.b.setAttribute("aria-pressed", v < 1));
      },
      null,
      "1/2",
    );
  (k.b.setAttribute("aria-pressed", !1),
    d("light", "Turn the light", s, "lamp"),
    addEventListener("keydown", (A) => {
      A.code !== "Space" ||
        A.repeat ||
        A.target.closest?.("button,input,select,a") ||
        (A.preventDefault(), (g.paused = !p));
    }));
  let g = {
    Lt: h,
    camera: f,
    z0: l,
    el: i,
    box: u,
    get on() {
      return m;
    },
    get rate() {
      return p ? 0 : v;
    },
    get paused() {
      return p;
    },
    set paused(A) {
      ((p = A), M.set(A ? "Play" : "Pause", A ? "play" : "pause"));
    },
    split(A, x) {
      if (
        A !== m &&
        ((m = A),
        (i.hidden = !A),
        document.body.classList.toggle("split", A),
        A)
      ) {
        h.update(0, 0);
        let b = a.now;
        o.close.includes(b)
          ? (h.view(b, 0, a.side ? { near: a.side } : {}), a.view("full", 0.8))
          : h.view(Wf[x] ?? "thigh");
      }
    },
    view(A, x, b) {
      m && o.close.includes(A) ? h.view(A, x, b) : a.view(A, x, b);
    },
    layout(A, x, b = 0, y = 0) {
      let F = (u.w = A + b),
        O = (u.h = x + y),
        z = ([L, D, U, I]) => [
          L,
          D,
          L + U >= A ? F - L : U,
          D + I >= x ? O - D : I,
        ],
        S = A >= x * 0.95,
        _ = Math.round(S ? A * 0.56 : x * 0.54);
      if (
        ((u.a = m ? (S ? [0, 0, _, x] : [0, 0, A, _]) : [0, 0, A, x]),
        (u.b = m
          ? S
            ? [_ + 1, 0, A - _ - 1, x]
            : [0, _ + 1, A, x - _ - 1]
          : null),
        (u.A = z(u.a)),
        (u.B = u.b && z(u.b)),
        m)
      ) {
        let [L, D, U, I] = u.b;
        (Object.assign(i.style, {
          left: L + "px",
          top: D + "px",
          width: U + "px",
          height: I + "px",
        }),
          (i.dataset.side = S ? "right" : "below"));
      }
      return u.a;
    },
    render(A) {
      if (!m) {
        A(0);
        return;
      }
      let { w: x, h: b, A: y, B: F } = u,
        O = e.shadowMap,
        z = ([_, L, D, U]) => {
          (e.setViewport(_, b - L - U, D, U), e.setScissor(_, b - L - U, D, U));
        };
      (e.setScissorTest(!0), z(y), A(0));
      let S = O.autoUpdate;
      ((O.autoUpdate = !1),
        z(F),
        A(1),
        (O.autoUpdate = S),
        e.setScissorTest(!1),
        e.setViewport(0, 0, x, b));
    },
    update(A, x) {
      m && h.update(A, x);
    },
    shift(A, x) {
      h.shift(A, x);
    },
    steps(A) {
      if (p) return 0;
      w += A * v;
      let x = Math.floor(w + 1e-9);
      return ((w -= x), x);
    },
  };
  return g;
}
var qn = 0.16,
  We = 0.3,
  nn = 5,
  Vf = 0.55,
  bn = {
    steps: { W: 0.8, BACK: 2.6, Et: qn * nn },
    seat: { W: 0.225, BACK: 0.42, Et: 0.44 },
  },
  w1 = (r, t, e) => {
    let n = Math.hypot(t, e);
    return (Math.atan(r / t) - (t / n) * Math.atan(r / n)) / (2 * Math.PI);
  },
  Yn = (r, t, e, n) => ((r = Math.max(r, 1e-4)), w1(n, r, t) - w1(e, r, t)),
  b1 = (r, t, e) => {
    let { W: n } = bn.steps,
      a = 0;
    for (let o = 1; o <= t; o++)
      a = Math.max(a, Yn(r + We * (o - 1), qn * o, -n - e, n - e));
    return a;
  },
  jf = {
    steps(r, t) {
      let { W: e, BACK: n, Et: a } = bn.steps,
        o = t < 0 ? b1(-t, nn, r) : 0;
      t > n && (o += Yn(t - n, a, -e - r, e - r));
      let s = Math.abs(r) - e;
      if (s > 0) {
        for (let i = 1; i < nn; i++)
          o += Yn(s, qn * i, We * (i - 1) - t, We * i - t);
        o += Yn(s, a, We * (nn - 1) - t, n - t);
      }
      return o;
    },
    seat(r, t) {
      let { W: e, BACK: n, Et: a } = bn.seat,
        o = Math.abs(r) - e,
        s = t < 0 ? Yn(-t, a, -e - r, e - r) : 0;
      return (
        t > n && (s += Yn(t - n, a, -e - r, e - r)),
        o > 0 ? s + Yn(o, a, -t, n - t) : s
      );
    },
  },
  Gf = `
uniform mat4 modelMatrix; varying float vH;
float part( vec3 a, vec3 d ) { float h = dot( a, d ); vec3 q = a - h * d; float l = max( length( q ), 1e-5 ), s = clamp( h / ( l * ${Math.tan(Fe.size).toFixed(4)} ), - 1.0, 1.0 ), c = sqrt( 1.0 - s * s ); return clamp( 0.5 + ( asin( s ) + s * c ) / 3.141593 + ${((Math.tan(Fe.size) * 2) / 3 / Math.PI).toFixed(4)} * c * c * c * q.y / ( l * d.y ), 0.0, 1.0 ); }
float own( vec3 n ) {
  if ( n.y < 0.9 ) return 1.0; vec3 d = uKeyDir * mat3( modelMatrix ), p = vL; d = normalize( vec3( d.x, uKeyDir.y, d.z ) ); float shut = 0.0;
  for ( int i = 1; i <= ${nn}; i ++ ) { float y = ( ${qn.toFixed(2)} * float( i ) - p.y ) * vH, z = ${We.toFixed(2)} * float( i - 1 ) - p.z; if ( y < 0.001 || z <= 0.0 ) continue; shut = max( shut, ( 1.0 - part( vec3( 0.0, z, - y ), d ) ) * part( vec3( z, 0.0, p.x + ${bn.steps.W.toFixed(2)} ), d ) * part( vec3( - z, 0.0, ${bn.steps.W.toFixed(2)} - p.x ), d ) ); }
  return 1.0 - shut;
}
`;
function M1({ THREE: r, scene: t, occ: e, near: n }) {
  let a = new r.Color(),
    o = {
      ...e.uniforms,
      uBg: { value: a },
      uTurn: { value: 0 },
      uUp: { value: 0 },
      uGlass: { value: 0 },
      uDark: { value: 0 },
      uAt: { value: new r.Vector3() },
      ...n,
    },
    s =
      "float bounce( float x ) { return max( x, ( ( 0.8918 * x - 2.2354 ) * x + 2.3434 ) * x ); }",
    i = (p) => {
      let { W: d, BACK: M, Et: k } = bn[p],
        g = [],
        A = [],
        x = [],
        b = [],
        y = [],
        F = (G, J, a0, c0, m0, d0, tt) => {
          let X0 = Math.hypot(...J),
            i0 = Math.hypot(...a0),
            K0 = [
              J[1] * a0[2] - J[2] * a0[1],
              J[2] * a0[0] - J[0] * a0[2],
              J[0] * a0[1] - J[1] * a0[0],
            ].map((T) => T / X0 / i0),
            g0 = g.length / 3,
            D0 = m0.length,
            T0 = (T, r0) => T * r0;
          for (let T of d0)
            for (let r0 of m0) {
              for (let f0 = 0; f0 < 3; f0++)
                g.push(G[f0] + J[f0] * r0 + a0[f0] * T);
              (A.push(...K0),
                x.push(c0(T0(r0, X0), T0(T, i0))),
                b.push(
                  tt[0] ? r0 * X0 : 9,
                  tt[1] ? (1 - r0) * X0 : 9,
                  tt[2] ? T * i0 : 9,
                  tt[3] ? (1 - T) * i0 : 9,
                ));
            }
          for (let T = 0; T + 1 < d0.length; T++)
            for (let r0 = 0; r0 + 1 < D0; r0++) {
              let f0 = g0 + T * D0 + r0;
              y.push(f0, f0 + 1, f0 + D0 + 1, f0, f0 + D0 + 1, f0 + D0);
            }
        },
        O = (G) => Array.from({ length: G + 1 }, (J, a0) => a0 / G),
        z = (G, J) => 0.35 * (1 - G / Math.hypot(G, J)),
        S = [0, 0.02, 0.06, 0.14, 0.3, 0.5, 0.7, 0.86, 0.94, 0.98, 1],
        _ = [0, 0.04, 0.1, 0.2, 0.35, 0.55, 0.8, 1],
        L = _.map((G) => 1 - G).reverse(),
        D = (G) => [
          0,
          ...Array.from({ length: G }, (J, a0) =>
            _.slice(1).map((c0) => (a0 + c0) / G),
          ).flat(),
        ],
        U = (G) => 0.18 * Math.exp(-G / 0.12);
      if (p === "seat") {
        (F(
          [d, 0, 0],
          [-2 * d, 0, 0],
          [0, k, 0],
          (G, J) => U(J),
          S,
          _,
          [1, 1, 0, 1],
        ),
          F(
            [-d, 0, M],
            [2 * d, 0, 0],
            [0, k, 0],
            (G, J) => U(J),
            S,
            _,
            [1, 1, 0, 1],
          ),
          F(
            [-d, k, M],
            [2 * d, 0, 0],
            [0, 0, -M],
            () => 0,
            S,
            O(6),
            [1, 1, 1, 1],
          ));
        for (let G of [1, -1])
          F(
            [G * d, 0, G > 0 ? M : 0],
            [0, 0, -G * M],
            [0, k, 0],
            (J, a0) => U(a0),
            O(6),
            _,
            [1, 1, 0, 1],
          );
      } else
        for (let G = 1; G <= nn; G++) {
          let J = qn * G,
            a0 = We * (G - 1),
            c0 = G === nn;
          (F(
            [d, J - qn, a0],
            [-2 * d, 0, 0],
            [0, qn, 0],
            (m0, d0) => z(d0, G > 1 ? We : 0.6),
            S,
            _,
            [1, 1, 0, 1],
          ),
            c0
              ? F(
                  [-d, J, M],
                  [2 * d, 0, 0],
                  [0, 0, a0 - M],
                  () => 0,
                  S,
                  O(6),
                  [1, 1, 1, 1],
                )
              : F(
                  [-d, J, a0 + We],
                  [2 * d, 0, 0],
                  [0, 0, -We],
                  (m0, d0) => b1(Math.max(d0, 1e-4), nn - G, m0 - d),
                  S,
                  _,
                  [1, 1, 0, 1],
                ));
          for (let m0 of [1, -1])
            F(
              m0 > 0 ? [d, 0, c0 ? M : a0 + We] : [-d, 0, a0],
              [0, 0, (c0 ? a0 - M : -We) * m0],
              [0, J, 0],
              (d0, tt) => U(tt),
              c0 ? O(6) : m0 > 0 ? _ : L,
              D(G),
              [c0 && m0 > 0, c0 && m0 < 0, 0, 1],
            );
        }
      p === "steps" &&
        F(
          [-d, 0, M],
          [2 * d, 0, 0],
          [0, k, 0],
          (G, J) => U(J),
          S,
          D(nn),
          [1, 1, 0, 1],
        );
      let I = (G, J, a0, c0, m0) => {
          let d0 = new r.BufferGeometry();
          return (
            d0.setAttribute("position", new r.Float32BufferAttribute(G, 3)),
            d0.setAttribute("normal", new r.Float32BufferAttribute(J, 3)),
            d0.setAttribute("aShade", new r.Float32BufferAttribute(a0, 1)),
            c0 && d0.setAttribute("aEdge", new r.Float32BufferAttribute(c0, 4)),
            d0.setIndex(m0),
            d0
          );
        },
        V = new r.Mesh(
          I(g, A, x, b, y),
          new r.ShaderMaterial({
            uniforms: o,
            toneMapped: !1,
            vertexShader:
              "attribute float aShade; attribute vec4 aEdge; varying vec3 vP, vN; varying float vS, vZ; varying vec4 vE; varying vec3 vL; varying float vH; void main() { vS = aShade; vE = aEdge; vL = position; vH = length( modelMatrix[1].xyz ); vN = mat3( modelMatrix ) * normal; vec4 p = modelMatrix * vec4( position, 1.0 ); vP = p.xyz; p = viewMatrix * p; vZ = - p.z; gl_Position = projectionMatrix * p; }",
            fragmentShader: `${Fn}${so} varying float vZ; uniform vec3 uBg, uAt; uniform float uTurn, uUp, uGlass, uDark; varying vec3 vP, vN, vL; varying float vS; varying vec4 vE;${e.Nn}${Al}${s}${p === "steps" ? Gf : ""}
void main() {
  vec3 n = normalize( vN ); float c = cos( uTurn ), s = sin( uTurn ), l = roomAt( vec3( c * n.x - s * n.z, n.y, s * n.x + c * n.z ) ) / roomAt( vec3( 0.0, 1.0, 0.0 ) ), o = 1.0;
  if ( distance( vP, uAt ) < 1.5 ) { float t = max( 0.7 - 0.7 * openTo( vP + 0.002 * n, n ) - 0.12, 0.0 ); o = 1.0 - t * t / ( t + 0.06 ); }
  { float t = roomAt( vec3( c * n.x - s * n.z, n.y, s * n.x + c * n.z ) ), k = min( uKeyCol.x * max( dot( n, uKeyDir ), 0.0 ) / t, 0.8 ); vec4 near = nearAll( - vZ );
    l *= ( 1.0 - k * ( 1.0 - near.z${p === "steps" ? " * own( n )" : ""} ) ) * ( 1.0 - ( 1.0 - k ) * ( 1.0 - near.x ) / max( uNearOn, 0.01 ) ); }
  float e = min( min( vE.x, vE.y ), min( vE.z, vE.w ) ), w = max( fwidth( e ), 1e-5 ), k = ( 1.0 - smoothstep( 0.0025, 0.0025 + 1.5 * w, e ) ) * min( 0.004 / w, 1.0 );
  float r = 1.0 - smoothstep( 0.6 * w, 1.6 * w, e );
  float a = l * o * bounce( 1.0 - vS * uUp ); vec3 q = mix( uBg * 1.12 * a * ( 1.0 + 0.14 * k + 0.22 * uGlass * r ), uBg * ( 1.0 + 2.2 * a ) + vec3( 0.075, 0.09, 0.115 ) * r, uDark );
  gl_FragColor = vec4( q, mix( 1.0, 0.2 + 0.6 * r, uGlass ) );
#include <colorspace_fragment>
}`,
          }),
        ),
        B = [
          1e-4, 0.01, 0.03, 0.06, 0.1, 0.16, 0.25, 0.4, 0.6, 0.9, 1.25, 1.65,
        ],
        W = [
          ...B.map((G) => -d - G).reverse(),
          ...(p === "seat" ? [0] : [-0.4, 0, 0.4]),
          ...B.map((G) => d + G),
        ],
        H = [
          ...B.map((G) => -G).reverse(),
          ...(p === "seat"
            ? [0.14, 0.28]
            : [0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1.05, 1.2, 1.55, 1.9, 2.25]),
          ...B.map((G) => M + G),
        ],
        t0 = [],
        e0 = [],
        o0 = [],
        X = [],
        Y = (G) => mt((1.65 - G) / Vf);
      H.forEach((G) =>
        W.forEach((J) => {
          (t0.push(J, 0, G), e0.push(0, 1, 0));
          let a0 = Math.hypot(
            Math.max(0, Math.abs(J) - d),
            Math.max(0, -G, G - M),
          );
          o0.push(jf[p](J, G) * Y(a0));
        }),
      );
      for (let G = 0; G + 1 < H.length; G++)
        for (let J = 0; J + 1 < W.length; J++) {
          let a0 = G * W.length + J;
          X.push(
            a0,
            a0 + W.length,
            a0 + W.length + 1,
            a0,
            a0 + W.length + 1,
            a0 + 1,
          );
        }
      let n0 = new r.Mesh(
        I(t0, e0, o0, null, X),
        new r.ShaderMaterial({
          uniforms: o,
          transparent: !0,
          depthWrite: !1,
          toneMapped: !1,
          blending: r.CustomBlending,
          blendSrc: r.ZeroFactor,
          blendDst: r.SrcColorFactor,
          vertexShader:
            "attribute float aShade; varying float vS; void main() { vS = aShade; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
          fragmentShader: `uniform float uUp; varying float vS;${s} void main() { gl_FragColor = vec4( vec3( bounce( 1.0 - 0.8 * vS * uUp ) ), 1.0 );
#include <colorspace_fragment>
}`,
        }),
      );
      return (
        (n0.position.y = 7e-4),
        (n0.renderOrder = -0.5),
        (V.frustumCulled = n0.frustumCulled = !1),
        (V.userData.form = [d, M, k / nn, p === "steps" ? We : 0]),
        { solid: V, ground: n0 }
      );
    },
    c = new r.Group(),
    f = { steps: i("steps"), seat: i("seat") };
  ((c.visible = !1), t.add(c));
  let l = null,
    h = 0,
    u = 0,
    m = [0, 0, 0],
    v = (p) => {
      ((f[l].solid.scale.y = Math.max(p, 0.001)),
        (o.uUp.value = p),
        (c.visible = p > 0));
    },
    w = (p) => {
      p !== l && ((l = p), c.clear(), c.add(f[p].solid, f[p].ground));
    };
  return (
    w("steps"),
    {
      object: c,
      get solid() {
        return f[l].solid;
      },
      get kind() {
        return l;
      },
      get shape() {
        return bn[l];
      },
      get Ze() {
        return bn[l].Et;
      },
      get on() {
        return u > 0;
      },
      get up() {
        return h;
      },
      get T() {
        return m;
      },
      above(p, d, M = 0) {
        if (!c.visible) return 0;
        let { W: k, BACK: g, Et: A } = bn[l],
          [x, b] = te.on(te.$(m), p, d);
        return Math.abs(x) > k + M || b < -M || b > g + M
          ? 0
          : f[l].solid.scale.y *
              (l === "seat"
                ? A
                : qn * Math.min(nn, Math.floor(Math.max(b + M, 0) / We) + 1));
      },
      place(p, d = "steps") {
        (w(d),
          (m = [...p]),
          c.position.set(p[0], 0, p[1]),
          (c.rotation.y = p[2]),
          (u = 1));
      },
      hide() {
        u = 0;
      },
      set glass(p) {
        let d = p > 0.004;
        o.uGlass.value = d ? p : 0;
        let { solid: M } = f[l];
        ((M.material.transparent = d), (M.renderOrder = d ? 60 : 0));
      },
      ride(p) {
        ((h = u = p >= 1 - 1e-6 ? 1 : p), v(p));
      },
      step(p) {
        h !== u &&
          ((h = u ? Math.min(1, h + p / 0.7) : Math.max(0, h - p / 0.5)),
          v(mt(h)));
      },
      light(p, d) {
        ((o.uTurn.value = p), o.uAt.value.set(...d));
      },
      jt(p, d) {
        (p?.isColor && a.copy(p), (o.uDark.value = +d));
      },
      shift(p, d) {
        ((m[0] += p), (m[1] += d), (c.position.x += p), (c.position.z += d));
      },
    }
  );
}
function k1() {
  return { most: 0, step() {} };
}
var hr = {
    walk: {
      name: "Walk",
      see: "Walks straight on. The hips turn, and the thighs and calves shake.",
    },
    run: {
      name: "Run",
      see: "Runs straight on. Thighs, hips and chest shake at each landing.",
    },
  },
  cn = {
    side: { name: "Side bend", see: "the waist and the raised arm." },
    balance: {
      name: "One leg",
      see: "hips, back of the thigh, and the ankle that keeps the balance.",
    },
    lunge: { name: "Lunge", see: "front of the thighs, and hips." },
    calf: { name: "Tiptoe", see: "calves and the tendon above the heel." },
    both: {
      name: "Two-arm curl",
      Ct: !0,
      see: "both arms lift the dumbbells together.",
    },
    each: {
      name: "One-arm curl",
      Ct: !0,
      see: "one arm lifts a dumbbell while the other waits.",
    },
    push: { name: "Push-up", see: "back of the arms, shoulders and chest." },
    jump: {
      name: "Jump",
      see: "thighs and calves push off. Chest and hips shake on landing.",
    },
    hop: {
      name: "Jump rope",
      see: "calves, arms and chest shake again and again.",
    },
    wave: {
      name: "Wave",
      see: "the shoulder and upper arm hold the hand up, and the elbow swings it.",
    },
  };
function A1({ motion: r, clips: t, stage: e, Lt: n, uo: a = !0 }) {
  ((r.clips = t), (r.te = Object.values(t).filter((y) => y.way)));
  let o = 5,
    s = (y) =>
      cn[y]?.Ct
        ? Object.values(t)
            .filter((F) => F.key.startsWith(y + "_"))
            .map((F) => F.load)
            .sort((F, O) => F - O)
        : [],
    i = (y) => {
      if (!cn[y]?.Ct) return t[y];
      let F = s(y),
        O = F.reduce(
          (z, S) => (Math.abs(S - o) < Math.abs(z - o) ? S : z),
          F[0],
        );
      return t[y + "_" + O];
    },
    c = ["stairs", "drop", "sit"],
    f = (y) => hr[y] ?? cn[y],
    l = () => {
      let {
        m: [y, F],
        y: O,
      } = sn(r.F);
      return [y, F, O];
    },
    h = null,
    u = null,
    m = !1,
    v = !1,
    w = !1,
    p = () => {
      (r.halt(), (r.xt = !1), r.stop());
    },
    d = () => {
      (p(), (r.Z.squat = r.Z.raise = 0));
    },
    M = {
      walk: () => (t.walk ? r.play(t.walk, { again: !0 }) : r.kn()),
      stairs: d,
      drop: d,
      sit: d,
    },
    k = (y) => {
      let F = (z, S, _, L, D) => {
          let U = te.on(z, S, _);
          return [[U[0], 0, U[1]], L, D];
        },
        O = l();
      return c.includes(y) && e.on
        ? e.kind === "seat"
          ? F(e.T, 0, 0.1, 0.9, 1.75)
          : F(e.T, 0, 1.45, 2.2, 2.5)
        : null;
    },
    g = () =>
      r.film && !r.film.clip.stage
        ? r.film.clip === i(h)
        : h === "walk"
          ? !!r.lt && r.mode === "walk"
          : c.includes(h) && e.on,
    A = (y, F) => {
      (r.bn(y, F), (v = !0));
    };
  function x(y) {
    let [F, O, z] = l();
    if (y && !a) {
      ((m = !1), A(0, 1.8));
      return;
    }
    if (y) {
      m = !1;
      let L = -t.drop.H0[1];
      Math.abs(te.on(te.$(e.T), F, O)[1] - L) < 0.04
        ? r.play(t.drop)
        : r.Mn(...te.on(e.T, 0, L));
      return;
    }
    if (m) {
      e.up >= 1 && ((m = !1), r.play(t[h === "sit" ? "sit" : "stairs"]));
      return;
    }
    if (e.up > 0) return;
    let S = h === "sit",
      _ = [...te.on([F, O, z], ...t[h].H0), S ? z + Math.PI : z];
    (e.place(_, S ? "seat" : "steps"),
      (m = !0),
      h === "drop" && A(e.Ze),
      n.begin(k(h)));
  }
  return {
    info: f,
    Ct: s,
    has: (y) => !!i(y),
    get now() {
      return h;
    },
    get kg() {
      return i(h)?.load ?? o;
    },
    set kg(y) {
      ((o = y), cn[h]?.Ct && !r.swap(i(h)) && r.cue && (r.cue.clip = i(h)));
    },
    tt(y) {
      if (cn[y]?.Ct && cn[h]?.Ct && r.swap(i(y))) {
        ((h = y), (u = null));
        return;
      }
      ((h = y),
        r.alt > 0.001 && r.mode === "walk" && r.stop(),
        (u = y
          ? (M[y] ??
            (() =>
              r.play(i(y), {
                again: !0,
                vt: y === "balance" || y === "lunge",
              })))
          : p),
        (w = !!y && !c.includes(y)),
        (r.ring = n.mode === "fixed" ? 2.6 : 5),
        b());
    },
    camera(y) {
      ((n.mode = y), (r.ring = y === "fixed" ? 2.6 : 5));
      let F = y === "fixed" && k(h);
      F && g() && n.begin(F);
    },
    step: b,
    clear() {
      ((h = u = null), (m = v = !1), e.ride(0));
    },
    after(y) {
      if (v) {
        let F = r.now.alt / e.Ze;
        (e.ride(F), !r.lift && Math.abs(r.now.alt - r.alt) < 1e-9 && (v = !1));
      } else e.step(y);
    },
  };
  function b() {
    w && g() && ((w = !1), n.begin(k(h)));
    let y = r.alt > 0.001;
    if (u && !(y && r.mode === "walk")) {
      let F = u;
      ((u = null), F());
    }
    (y &&
      r.mode === "stand" &&
      !r.lift &&
      (r.xt || r.lt || r.next || (r.cue && r.cue.clip.begin !== "top")) &&
      A(0),
      c.includes(h) || (m = !1),
      e.on && !m && !v && !y && !(r.film ?? r.cue)?.clip.stage && e.hide(),
      r.idle && !u && c.includes(h) && x(y));
  }
}
var Kf = { color: [0.031, 0.03, 0.032], rough: 0.56 },
  gs = { color: [0.549, 0.556, 0.554], rough: 0.2 },
  z1 = { color: [0.025, 0.02, 0.02], rough: 0.42 },
  Tf = [
    [900, 0.075],
    [330, 0.04],
  ],
  Mn = {
    turns: 50,
    along: 1963,
    slope: 0.5,
    rough: 0.42,
    half: 0.041,
    step: 0.0016,
  },
  ra = { size: 256, relief: 7e-4, fe: [0.36, 0.355, 0.345] },
  ys = (r) => `vec3( ${r.map((t) => t.toFixed(4)).join(", ")} )`,
  Rf = `float hash31( vec3 p ) { p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) ); p += dot( p, p.yxz + 33.33 ); return fract( ( p.x + p.y ) * p.z ); }
vec4 grainAt( vec3 p ) {
  vec3 i = floor( p ), f = fract( p ), u = f * f * ( 3.0 - 2.0 * f ), d = 6.0 * f * ( 1.0 - f ); vec2 o = vec2( 0.0, 1.0 );
  float a = hash31( i ), b = hash31( i + o.yxx ), c = hash31( i + o.xyx ), e = hash31( i + o.yyx ), g = hash31( i + o.xxy ), h = hash31( i + o.yxy ), k = hash31( i + o.xyy ), l = hash31( i + o.yyy );
  float x0 = mix( a, b, u.x ), x1 = mix( c, e, u.x ), x2 = mix( g, h, u.x ), x3 = mix( k, l, u.x ), y0 = mix( x0, x1, u.y ), y1 = mix( x2, x3, u.y );
  return vec4( mix( y0, y1, u.z ) - 0.5, d.x * mix( mix( b - a, e - c, u.y ), mix( h - g, l - k, u.y ), u.z ), d.y * mix( x1 - x0, x3 - x2, u.z ), d.z * ( y1 - y0 ) );
}`;
function Xf(r, t) {
  let e = ra.size,
    n = document.createElement("canvas");
  n.width = n.height = e;
  let a = n.getContext("2d", { willReadFrequently: !0 }),
    o = (w, p) => `${w} ${p}px Inter, "Helvetica Neue", Arial, sans-serif`,
    s = String(t);
  ((a.fillStyle = "#000"),
    a.fillRect(0, 0, e, e),
    (a.fillStyle = "#fff"),
    (a.textBaseline = "alphabetic"),
    (a.textAlign = "left"),
    (a.font = o(700, 0.46 * e)));
  let i = a.measureText(s).width;
  a.font = o(600, 0.17 * e);
  let c = a.measureText("kg").width,
    f = (e - i - c - 0.03 * e) / 2;
  (a.fillText("kg", f + i + 0.03 * e, 0.665 * e),
    (a.font = o(700, 0.46 * e)),
    a.fillText(s, f, 0.665 * e));
  let l = a.getImageData(0, 0, e, e).data,
    h = new Uint8Array(4 * e * e),
    u = new Float32Array(e * e),
    m = new Float32Array(e * e);
  for (let w = 0; w < e * e; w++) u[w] = h[4 * w] = l[4 * w];
  for (let w of [1, e, 1, e]) {
    for (let p = 0; p < e * e; p++)
      m[p] =
        (u[Math.max(p - 2 * w, p % w)] +
          u[Math.max(p - w, p % w)] +
          u[p] +
          u[Math.min(p + w, e * e - 1)] +
          u[Math.min(p + 2 * w, e * e - 1)]) /
        5;
    [u, m] = [m, u];
  }
  for (let w = 0; w < e * e; w++) ((h[4 * w + 1] = u[w]), (h[4 * w + 3] = 255));
  let v = new r.DataTexture(h, e, e);
  return (
    (v.magFilter = r.LinearFilter),
    (v.minFilter = r.LinearMipmapLinearFilter),
    (v.generateMipmaps = !0),
    (v.anisotropy = 8),
    (v.needsUpdate = !0),
    v
  );
}
var F1 = (
    r,
  ) => `attribute vec3 aDir, aGo; attribute vec2 aEnd; varying vec3 vSmear;
vec4 bandAt( mat4 M ) {
  vec4 a = M * vec4( position - 0.5 * aGo, 1.0 ), b = M * vec4( position + 0.5 * aGo, 1.0 ), c = M * vec4( position, 1.0 ), d = M * vec4( position + 0.002 * aDir, 1.0 ), e = aEnd.x < 0.5 ? a : b; vec2 k = vec2( projectionMatrix[1][1] / projectionMatrix[0][0], 1.0 ), t = ( d.xy / d.w - c.xy / c.w ) * k, n = vec2( - t.y, t.x ) / max( length( t ), 1e-9 );
  float l = dot( ( b.xy / b.w - a.xy / a.w ) * k, n ), r = ${r.toFixed(5)} * projectionMatrix[1][1] / c.w; if ( l < 0.0 ) { n = - n; l = - l; } e.xy += ( aEnd.x * 2.0 - 1.0 ) * r * n / k * e.w; vSmear = vec3( aEnd.x * ( l / r + 2.0 ), l / r, aEnd.y ); return e;
}`,
  O1 = `varying vec3 vSmear;
float held() { float q = vSmear.x, l = max( vSmear.y, 1e-3 ), x = q / ( l + 2.0 ), w = min( min( x, 1.0 - x ) / 0.3, 1.0 ); return vSmear.z * clamp( ( min( q, l ) - max( q - 2.0, 0.0 ) ) / l, 0.0, 1.0 ) * mix( 1.0, w * w * ( 3.0 - 2.0 * w ) / 0.7, smoothstep( 2.0, 8.0, l ) ); }`;
function S1({ THREE: r, lit: t, head: [e, n, a, o], thick: s }) {
  let i = { tMark: { value: null }, uFat: { value: 1 } },
    c = new Map(),
    f = {
      rubber: `{ vec3 p = vGo * vGs; ${Tf.map(([d, M], k) => `{ float k = 1.0 - smoothstep( 0.3, 0.8, mpp * ${d.toFixed(1)} ); if ( k > 0.0 ) gSlope += k * ${M.toFixed(3)} * grainAt( p * ${d.toFixed(1)} + ${k}.5 ).yzw; }`).join(" ")}
  float worn = grainAt( p * 55.0 ).x + 0.5 * grainAt( p * 140.0 ).x; diffuseColor.rgb *= 1.0 + 0.5 * worn; gRough = 0.12 * worn;
  float s = vGo.y > 0.0 ? 1.0 : - 1.0; vec2 q = vec2( vGo.x, s * vGo.z ) / ${(2 * o).toFixed(4)} + 0.5, qx = dFdx( q ), qy = dFdy( q );
  if ( abs( vGo.y ) > ${(n - 0.0025).toFixed(4)} && max( abs( q.x - 0.5 ), abs( q.y - 0.5 ) ) < 0.5 ) { vec2 e = vec2( ${(1 / ra.size).toFixed(6)}, 0.0 ); float m = textureGrad( tMark, q, qx, qy ).r, hx = textureGrad( tMark, q + e.xy, qx, qy ).g - textureGrad( tMark, q - e.xy, qx, qy ).g, hy = textureGrad( tMark, q + e.yx, qx, qy ).g - textureGrad( tMark, q - e.yx, qx, qy ).g;
    gSlope += ${((ra.relief * ra.size) / 2 / (2 * o)).toFixed(4)} * vec3( hx, 0.0, s * hy ); diffuseColor.rgb = mix( diffuseColor.rgb, ${ys(ra.fe)} * ( 1.0 + 0.3 * worn ), 0.9 * m ); } }`,
      chrome: `{ float r = max( length( vGo.xz ), 1e-4 ), a = atan( vGo.z, vGo.x ) * ${Mn.turns}.0, b = vGo.y * ${Mn.along}.0, on = 1.0 - smoothstep( ${(Mn.half - 4e-4).toFixed(4)}, ${Mn.half.toFixed(4)}, abs( vGo.y ) ), k = on * ( 1.0 - smoothstep( 0.1, 0.4, mpp / ${Mn.step} ) ), u = sin( a + b ), w = sin( a - b );
  gSlope -= k * ${(Mn.slope / 2).toFixed(3)} * ( ( u + w ) * vec3( - vGo.z, 0.0, vGo.x ) / r + ${(Mn.along / (Mn.turns / 0.0145)).toFixed(3)} * ( u - w ) * vec3( 0.0, 1.0, 0.0 ) ); gRough = ( on - 0.7 * k ) * ${(Mn.rough - gs.rough).toFixed(3)}; }`,
      vinyl: "",
    },
    l = { skin: [0.3, 0.19, 0.14], rubber: [0.05, 0.05, 0.05] },
    h = `{ vec3 o = reflect( - geometryViewDir, geometryNormal ) * mat3( vGx, vGy, vGz ); float t = ( ${a.toFixed(4)} - vGo.y * sign( o.y ) ) / max( abs( o.y ), 1e-3 ), d = length( vGo.xz + o.xz * t ) / ( ${e.toFixed(4)} * uFat ), w = 0.1 + 0.5 * material.roughness; float l = dot( getIBLIrradiance( geometryNormal ), vec3( 0.2126, 0.7152, 0.0722 ) ) * RECIPROCAL_PI * ${gs.color[1].toFixed(2)}; reflectedLight.indirectSpecular = mix( l * ${ys(l.rubber)}, mix( l * ${ys(l.skin)}, reflectedLight.indirectSpecular, so ), t < 0.0 ? 0.0 : smoothstep( 1.0 - w, 1.0 + w, d ) ); }`,
    u = (d, M, { near: k, use: g }) => (
      (d.onBeforeCompile = (A) => {
        (Object.assign(A.uniforms, k, i),
          (A.vertexShader = A.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vGo, vGx, vGy, vGz; varying float vGs;`,
            )
            .replace(
              "#include <begin_vertex>",
              `#include <begin_vertex>
vGo = position; vGs = length( modelMatrix[ 0 ].xyz ); vGx = normalize( normalMatrix[ 0 ] ); vGy = normalize( normalMatrix[ 1 ] ); vGz = normalize( normalMatrix[ 2 ] );`,
            )),
          (A.fragmentShader = A.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vGo, vGx, vGy, vGz; varying float vGs; uniform sampler2D tMark; uniform float uFat; vec3 gSlope = vec3( 0.0 ); float gRough = 0.0;
${Rf}
${Fn}${so}`,
            )
            .replace(
              "#include <color_fragment>",
              `#include <color_fragment>
float mpp = 0.5 * ( length( dFdx( vViewPosition ) ) + length( dFdy( vViewPosition ) ) );
${f[M]}`,
            )
            .replace(
              "#include <roughnessmap_fragment>",
              `#include <roughnessmap_fragment>
roughnessFactor = clamp( roughnessFactor + gRough, 0.05, 1.0 );`,
            )
            .replace(
              "#include <normal_fragment_maps>",
              `#include <normal_fragment_maps>
{ vec3 g = mat3( vGx, vGy, vGz ) * gSlope; normal = normalize( normal - g + dot( g, normal ) * normal ); }`,
            )
            .replace(
              "#include <lights_fragment_maps>",
              `${ga(!1)}
#include <lights_fragment_maps>`,
            )
            .replace(
              "#include <aomap_fragment>",
              `#include <aomap_fragment>${ya(!1)}
{ float o = 1.0 - ( 1.0 - nearOpen( vViewPosition.z ) ) / max( uNearOn, 0.01 ); o = clamp( o, 0.0, 1.0 );${
                M === "chrome"
                  ? ` if ( uNearOn <= 0.0 ) o = mix( 0.4, 1.0, smoothstep( 0.03, 0.05, abs( vGo.y ) ) );
`
                  : ""
              } reflectedLight.indirectDiffuse *= o; float nv = saturate( dot( geometryNormal, geometryViewDir ) ), so = saturate( pow( nv + o, exp2( - 16.0 * material.roughness - 1.0 ) ) - 1.0 + o );
${M === "chrome" ? h : "reflectedLight.indirectSpecular *= so;"} }`,
            )));
      }),
      (d.customProgramCacheKey = () => "gear " + M),
      g(d)
    ),
    m = (d) => {
      let M = d.onBeforeCompile;
      return (
        (d.onBeforeCompile = (k, g) => {
          (M(k, g),
            (k.vertexShader = k.vertexShader
              .replace(
                "#include <common>",
                `#include <common>
varying vec3 vFace;
${F1(s)}`,
              )
              .replace(
                "#include <project_vertex>",
                `#include <project_vertex>
gl_Position = bandAt( projectionMatrix * modelViewMatrix ); { vec3 t = normalize( mat3( modelViewMatrix ) * aDir ), v = - normalize( mvPosition.xyz ); vFace = v - dot( v, t ) * t; }`,
              )),
            (k.fragmentShader = k.fragmentShader
              .replace(
                "#include <common>",
                `#include <common>
varying vec3 vFace;
${O1}`,
              )
              .replace(
                "#include <color_fragment>",
                `#include <color_fragment>
diffuseColor.a *= held();`,
              )
              .replace(
                "#include <normal_fragment_begin>",
                `#include <normal_fragment_begin>
normal = normalize( vFace + 1e-6 );`,
              )));
        }),
        (d.customProgramCacheKey = () => "gear smear"),
        (d.veil = !0),
        d
      );
    },
    v = ({ color: d, rough: M }, k = {}) =>
      new r.MeshStandardMaterial({
        color: new r.Color().setRGB(...d),
        roughness: M,
        ...k,
      }),
    w = (d) => [
      u(v(Kf), "rubber", d),
      u(v(gs, { metalness: 1 }), "chrome", d),
      u(v(z1), "vinyl", d),
      m(
        u(
          v(z1, {
            transparent: !0,
            depthWrite: !1,
            side: r.DoubleSide,
            forceSinglePass: !0,
          }),
          "vinyl",
          d,
        ),
      ),
    ],
    p = [w(t[0])];
  return {
    trace: new r.ShaderMaterial({
      vertexShader: `${F1(s)}
void main() { gl_Position = bandAt( projectionMatrix * modelViewMatrix ); }`,
      fragmentShader: `${O1}
void main() { if ( held() < 0.02 ) discard; gl_FragColor = vec4( gl_FragCoord.z ); }`,
      side: r.DoubleSide,
      blending: r.NoBlending,
    }),
    le: p,
    set: (d) => (p[d] ??= w(t[d])),
    mark(d, M) {
      (c.has(d) || c.set(d, Xf(r, d)),
        (i.tMark.value = c.get(d)),
        (i.uFat.value = M));
    },
  };
}
var on = 0.0145,
  hn = 0.047,
  Qn = 0.044,
  _1 = 0.062,
  Yf = 0.0085,
  Ie = 72,
  an = 7,
  kn = 0.0026,
  ws = 0.075,
  Qf = 0.22,
  L1 = 1 / 120,
  Zf = 0.07,
  Jf = ["index", "middle", "ring", "pinky"],
  bs = 8,
  Ef = 0.145,
  C1 = [1.2, 0.4],
  Hf = 0.03,
  tu = 0.45,
  fr = 26,
  eu = 30,
  nu = 9,
  ou = 0.6,
  au = [0.056, 0.042],
  U1 = 0.04;
function ru(r, t = 160) {
  let e = 0,
    n = 1,
    a = 0,
    o = 0,
    s = [[0, 1, 0]],
    i = 3 / t;
  for (let c = 0; c < 4 * t && n > 0; c++) {
    let f = (v, w) => {
        let p = 1 / Math.hypot(1, w);
        return [p, w * p, -r * v];
      },
      l = f(n, a),
      h = f(n + (l[1] * i) / 2, a + (l[2] * i) / 2),
      u = n + h[1] * i,
      m = u < 0 ? n / (n - u) : 1;
    ((e += h[0] * i * m),
      (n = u < 0 ? 0 : u),
      (a += h[2] * i * m),
      (o += i * m),
      s.push([e, n, o]));
  }
  return { P: s, x: e, l: o };
}
function su(r, t) {
  let e = 3 * (r + 1),
    n = new Float64Array(e),
    a = new Float64Array(e),
    o = new Float64Array(e),
    s = new Float64Array(3 * r),
    i = new Float64Array(r),
    c = new Float64Array(r),
    f = new Float64Array(r);
  function l() {
    for (let m = 0; m < r; m++) {
      let v = 3 * m,
        w = n[v + 3] - n[v],
        p = n[v + 4] - n[v + 1],
        d = n[v + 5] - n[v + 2],
        M = Math.hypot(w, p, d) || 1e-9;
      ((s[v] = w / M), (s[v + 1] = p / M), (s[v + 2] = d / M), (i[m] = M - t));
    }
    for (let m = 0; m < r; m++) {
      let v = 3 * m,
        w = m === r - 1,
        p = m
          ? -(s[v] * s[v - 3] + s[v + 1] * s[v - 2] + s[v + 2] * s[v - 1])
          : 0,
        d = (m ? 1 : 0) + (w ? 0 : 1) + 1e-6 - (m ? p * c[m - 1] : 0);
      ((f[m] = (i[m] - (m ? p * f[m - 1] : 0)) / d),
        (c[m] = w
          ? 0
          : -(s[v] * s[v + 3] + s[v + 1] * s[v + 4] + s[v + 2] * s[v + 5]) /
            d));
    }
    for (let m = r - 2; m >= 0; m--) f[m] -= c[m] * f[m + 1];
    for (let m = 1; m < r; m++)
      for (let v = 0; v < 3; v++)
        n[3 * m + v] += f[m] * s[3 * m + v] - f[m - 1] * s[3 * m - 3 + v];
  }
  function h(m, v, w, p, d, M) {
    let k = 1 - Math.exp(-m * eu);
    for (let g = 1; g < r; g++) {
      let A = 3 * g,
        x = 1 / (1 + Ef * m * Math.hypot(a[A], a[A + 1], a[A + 2]));
      a[A + 1] -= 9.81 * m;
      for (let b = 0; b < 3; b++) a[A + b] *= x;
      if (M) {
        let { M: b, dn: y, fw: F, w: O } = M,
          z = 0,
          S = 0;
        for (let L = 0; L < 3; L++) {
          let D = n[A + L] - b[L];
          ((z += D * y[L]), (S -= D * F[L]));
        }
        let _ = Math.hypot(z, S);
        if (_ > 0.02) {
          let L = 0;
          for (let D = 0; D < 3; D++)
            L += (a[A + D] * (-S * y[D] - z * F[D])) / _;
          L = (k * (O * _ - L)) / _;
          for (let D = 0; D < 3; D++) a[A + D] += L * (-S * y[D] - z * F[D]);
        }
      }
      for (let b = 0; b < 3; b++)
        ((o[A + b] = n[A + b]), (n[A + b] += m * a[A + b]));
    }
    for (let g = 0; g < 3; g++) ((n[g] = v[g]), (n[3 * r + g] = w[g]));
    for (let g = 2; g < r - 1; g++)
      for (let A = 0; A < 3; A++) {
        let x = 3 * g + A;
        n[x] += Hf * ((n[x - 3] + n[x + 3]) / 2 - n[x]);
      }
    (l(), l());
    for (let g = 1; g < r; g++) {
      let A = 3 * g;
      for (let [b, y, F, O] of d) {
        let z = y[0] - b[0],
          S = y[1] - b[1],
          _ = y[2] - b[2],
          L = rt(
            ((n[A] - b[0]) * z +
              (n[A + 1] - b[1]) * S +
              (n[A + 2] - b[2]) * _) /
              (z * z + S * S + _ * _),
            0,
            1,
          ),
          D = n[A] - b[0] - L * z,
          U = n[A + 1] - b[1] - L * S,
          I = n[A + 2] - b[2] - L * _,
          V = Math.hypot(D, U, I),
          B = It(F, O, L) + kn - V;
        B > 0 && V > 1e-6 && u(A, B, D / V, U / V, I / V, C1[1]);
      }
      let x = p + kn - n[A + 1];
      x > 0 && u(A, x, 0, 1, 0, C1[0]);
      for (let b = 0; b < 3; b++) a[A + b] = (n[A + b] - o[A + b]) / m;
    }
  }
  function u(m, v, w, p, d, M) {
    ((n[m] += v * w), (n[m + 1] += v * p), (n[m + 2] += v * d));
    let k = n[m] - o[m],
      g = n[m + 1] - o[m + 1],
      A = n[m + 2] - o[m + 2],
      x = k * w + g * p + A * d,
      b = Math.min(
        1,
        (M * v) / (Math.hypot(k - x * w, g - x * p, A - x * d) || 1),
      );
    ((n[m] -= b * (k - x * w)),
      (n[m + 1] -= b * (g - x * p)),
      (n[m + 2] -= b * (A - x * d)));
  }
  return {
    x: n,
    step: h,
    set(m, v = m) {
      for (let w = 0; w < e; w++) ((n[w] = m[w]), (a[w] = (m[w] - v[w]) * 60));
      for (let w = 0; w < 6; w++) l();
    },
    shift(m) {
      for (let v = 0; v < e; v++) n[v] += m[v % 3];
    },
  };
}
function q1({ THREE: r, scene: t, body: e, motion: n, clips: a, lit: o }) {
  let s = e.index,
    i = new r.Group();
  t.add(i);
  let c = S1({ THREE: r, lit: o, head: [hn, Qn, _1, hn - 0.013], thick: kn }),
    [f, l, h] = c.set(0),
    u = [],
    m = (x0, v0) => {
      let b0 = new r.Mesh(
        new r.LatheGeometry(
          x0.map(([C0, W0]) => new r.Vector2(C0, W0)),
          40,
        ),
        v0,
      );
      return (
        (b0.frustumCulled = !1),
        (b0.castShadow = !0),
        u.push([b0, c.set(0).indexOf(v0)]),
        b0
      );
    },
    v = (x0, v0) =>
      [1, -1].map((b0) =>
        m(b0 > 0 ? x0 : x0.map(([C0, W0]) => [C0, -W0]).reverse(), v0),
      ),
    w = () => {
      let x0 = new r.Group(),
        v0 = 0.005,
        b0 = _1,
        C0 = v(
          [
            [1e-4, 0],
            [hn - v0, 0],
            [hn - v0 * 0.3, v0 * 0.3],
            [hn, v0],
            [hn, Qn - v0],
            [hn - v0 * 0.3, Qn - v0 * 0.3],
            [hn - v0, Qn],
            [hn - 0.012, Qn],
            [hn - 0.013, Qn - 0.002],
            [1e-4, Qn - 0.002],
          ],
          f,
        );
      return (
        C0.forEach((W0, ht) => {
          W0.position.y = ht ? -b0 : b0;
        }),
        x0.add(
          m(
            [
              [on, -b0 - 0.004],
              [on, -0.045],
              [on + 8e-4, -0.02],
              [on + 8e-4, 0.02],
              [on, 0.045],
              [on, b0 + 0.004],
            ],
            l,
          ),
          ...v(
            [
              [on - 5e-4, b0 - 0.006],
              [on + 0.0025, b0 - 0.0045],
              [on + 0.0042, b0 - 0.0025],
              [on + 0.0045, b0 + 0.001],
            ],
            l,
          ),
          ...C0,
        ),
        (x0.mo = C0),
        i.add(x0),
        x0
      );
    },
    p = [w(), w()],
    d = [0, 1].map(() => {
      let x0 = m(
        [
          [1e-4, -0.055],
          [0.011, -0.055],
          [0.0125, -0.05],
          [0.0115, 0],
          [0.0125, 0.045],
          [0.008, 0.062],
          [0.0035, ws],
          [1e-4, ws],
        ],
        f,
      );
      return (i.add(x0), x0);
    }),
    M = new r.BufferGeometry(),
    k = new Float32Array((Ie + 1) * an * 3),
    g = new Float32Array(k.length),
    A = [];
  for (let x0 = 0; x0 < Ie; x0++)
    for (let v0 = 0; v0 < an; v0++) {
      let b0 = x0 * an + v0,
        C0 = x0 * an + ((v0 + 1) % an);
      A.push(b0, b0 + an, C0, C0, b0 + an, C0 + an);
    }
  (M.setAttribute(
    "position",
    new r.BufferAttribute(k, 3).setUsage(r.DynamicDrawUsage),
  ),
    M.setAttribute(
      "normal",
      new r.BufferAttribute(g, 3).setUsage(r.DynamicDrawUsage),
    ),
    M.setIndex(A));
  let x = new r.Mesh(M, h);
  ((x.frustumCulled = !1), (x.castShadow = !0), i.add(x), u.push([x, 2]));
  let b = Ie + 1,
    y = new r.BufferGeometry(),
    F = new Float32Array(k.length);
  (y.setAttribute(
    "position",
    new r.BufferAttribute(F, 3).setUsage(r.DynamicDrawUsage),
  ),
    y.setAttribute("normal", M.attributes.normal),
    y.setIndex(M.index));
  let O = new r.Mesh(new r.BufferGeometry(), c.set(0)[3]),
    z = Object.fromEntries(
      [
        ["position", 3],
        ["aDir", 3],
        ["aGo", 3],
        ["aEnd", 2],
      ].map(([x0, v0]) => {
        let b0 = new r.BufferAttribute(
          new Float32Array(2 * b * v0),
          v0,
        ).setUsage(r.DynamicDrawUsage);
        return (O.geometry.setAttribute(x0, b0), [x0, b0]);
      }),
    );
  (O.geometry.setIndex(
    Array.from({ length: Ie }, (x0, v0) => [
      2 * v0,
      2 * v0 + 1,
      2 * v0 + 2,
      2 * v0 + 2,
      2 * v0 + 1,
      2 * v0 + 3,
    ]).flat(),
  ),
    (O.frustumCulled = !1),
    (O.renderOrder = 5),
    i.add(O),
    u.push([O, 3]));
  let S = new r.Scene(),
    _ = new r.Mesh(O.geometry, c.trace);
  ((_.frustumCulled = !1), S.add(_));
  let L = new Float64Array(3 * b),
    D = new Float64Array(3 * b),
    U = new Float64Array(3 * b),
    I = 9,
    V = L1,
    B = !1;
  function W(x0, v0) {
    if (v0 <= 0) {
      ++I > 3 && D.fill(0);
      return;
    }
    let b0 = 0;
    for (let W0 = 0; W0 < 3 * b; W0++)
      b0 = Math.max(b0, Math.abs(x0[W0] - L[W0]));
    let C0 = I > 3 || b0 > 0.9;
    V = Math.min(L1, v0 / 2);
    for (let W0 = 0; W0 < 3 * b; W0++) {
      let ht = C0 ? 0 : (x0[W0] - L[W0]) / v0;
      ((D[W0] = C0 || I === 3 ? ht : 1.5 * ht - 0.5 * U[W0]),
        (U[W0] = ht),
        (L[W0] = x0[W0]));
    }
    I = C0 ? 3 : 0;
  }
  function H(x0) {
    let v0 = Jf.map((b0) => {
      let [C0, W0, ht] = [1, 2, 3].map(
          (Mt) => e.pos[s[`${x0}_hand_${b0}_${Mt}`]],
        ),
        dt = $.U($.sub(C0, W0)),
        yt = $.U($.sub(ht, W0)),
        H0 = $.add(dt, yt),
        _0 = Math.acos(rt($.dot(dt, yt), -1, 1)) / 2;
      return $.it(W0, $.U(H0), (on + Yf) / Math.max(Math.sin(_0), 0.5));
    });
    return {
      c: $.mul($.add(v0[1], v0[2]), 0.5),
      a: $.U($.sub($.add(v0[0], v0[1]), $.add(v0[2], v0[3]))),
    };
  }
  let t0 = [0, 1, 0],
    e0 = (x0, { c: v0, a: b0 }) => {
      (x0.position.set(...v0), x0.quaternion.set(...q.between(t0, b0)));
    },
    o0 = a.hop,
    X = null;
  if (o0) {
    let [x0, v0] = o0.loop,
      b0 = v0 - x0,
      C0 = (_0) =>
        o0.Mt.some((Mt) => Mt.part[0] !== "H" && _0 >= Mt.f0 && _0 <= Mt.f1),
      W0 = [],
      ht = -1;
    for (let _0 = 0; _0 < o0.n; _0 += 0.25)
      C0(_0)
        ? ht >= 0 && (W0.push((ht + _0) / 2), (ht = -1))
        : ht < 0 && (ht = _0);
    let dt = W0.filter((_0) => _0 > x0 && _0 <= v0),
      yt = (2 * Math.PI * dt.length) / b0,
      H0 = dt.at(-1) - b0;
    X = {
      w: yt,
      L: b0,
      Kt: dt,
      first: H0,
      last: W0.at(-1),
      full: H0 + fr / 2 - (2 * Math.PI - tu) / yt,
    };
  }
  let Y = (x0) => {
      let { L: v0, Kt: b0 } = X,
        C0 = b0.length,
        W0 = (_0) => b0[((_0 % C0) + C0) % C0] + Math.floor(_0 / C0) * v0,
        ht = C0 * Math.floor((x0 - b0[0]) / v0);
      for (; W0(ht + 1) <= x0; ) ht++;
      let dt = W0(ht + 1) - W0(ht),
        yt = (x0 - W0(ht)) / dt,
        H0 = (_0) => (2 * dt) / (W0(_0 + 1) - W0(_0 - 1));
      return (
        2 *
        Math.PI *
        (ht +
          yt * yt * (3 - 2 * yt) +
          H0(ht) * yt * (1 - yt) ** 2 -
          H0(ht + 1) * yt * yt * (1 - yt))
      );
    },
    n0 = (x0) => {
      let { w: v0, first: b0, last: C0, full: W0 } = X;
      if (x0 > C0) return v0 * (x0 - C0);
      if (x0 >= b0) return Y(x0);
      let ht = rt(W0 - x0, 0, fr);
      return v0 * (Math.max(x0, W0) - b0 - ht + (ht * ht) / 2 / fr);
    },
    G = null,
    J = 0,
    a0 = 0,
    c0 = (x0, v0) => {
      let b0 = n0(x0);
      return (
        v0.play !== G
          ? ((J = G && v0.play.seam ? Gt(a0 + X.w - b0) : 0), (G = v0.play))
          : (J *= Math.exp(-1 / 60 / 0.15)),
        (a0 = b0 + J)
      );
    },
    m0 = 0,
    d0 = Array.from({ length: 60 }, (x0, v0) => ru(1.2 * 1.09 ** v0)),
    tt = d0.map((x0) => x0.x / x0.l);
  {
    let v0 = 9;
    for (let b0 of d0) {
      let C0 = Math.abs(b0.x * 1.105 - 0.44);
      C0 < v0 && ((v0 = C0), (m0 = 2 * b0.l * 1.105));
    }
  }
  let X0 = (x0) => {
      let v0 = $.U($.sub(x0[0], x0[1])),
        b0 = $.U($.cross(v0, t0));
      return {
        M: $.mul($.add(x0[0], x0[1]), 0.5),
        u: v0,
        fw: b0,
        dn: $.mul($.cross(b0, v0), -1),
      };
    },
    i0 = 3 * (Ie + 1);
  function K0(x0, v0, b0, C0) {
    let { M: W0, u: ht, fw: dt, dn: yt } = X0(x0),
      H0 = $.len($.sub(x0[0], x0[1])),
      _0 = H0 / m0,
      Mt = 0;
    for (; Mt < tt.length - 1 && tt[Mt] > _0; ) Mt++;
    let bt = d0[Mt],
      zt = m0 / 2 / bt.l,
      Ht = H0 / 2 / (bt.x * zt);
    for (let Ft = 0; Ft <= Ie; Ft++) {
      let ct = (2 * Ft) / Ie - 1,
        $t = Math.abs(ct) * bt.l,
        Ct = 0;
      for (; Ct < bt.P.length - 2 && bt.P[Ct + 1][2] < $t; ) Ct++;
      let Kt = bt.P[Ct],
        Ot = bt.P[Ct + 1],
        Dt = rt(($t - Kt[2]) / (Ot[2] - Kt[2] || 1), 0, 1),
        at = Math.sign(ct) * (Kt[0] + (Ot[0] - Kt[0]) * Dt) * zt * Ht,
        Vt = (Kt[1] + (Ot[1] - Kt[1]) * Dt) * zt,
        Tt = v0 + Qf * (1 - Vt / zt);
      for (let _t = 0; _t < 3; _t++)
        C0[3 * Ft + _t] =
          W0[_t] +
          ht[_t] * at +
          Vt * (Math.cos(Tt) * yt[_t] - Math.sin(Tt) * dt[_t]);
      let Bt = b0 + kn - C0[3 * Ft + 1];
      C0[3 * Ft + 1] += 0.006 * Math.log1p(Math.exp(rt(Bt / 0.006, -40, 40)));
    }
    return C0;
  }
  function g0(x0, v0, b0) {
    let { M: C0, u: W0, fw: ht } = X0(x0),
      dt = $.len($.sub(x0[0], x0[1])) / 2,
      yt = C0[1] - v0 - kn,
      H0 = Math.max(0, m0 / 2 - yt - (Math.PI * dt) / 2);
    for (let _0 = 0; _0 <= Ie; _0++) {
      let Mt = (2 * _0) / Ie - 1,
        bt = ((1 - Math.abs(Mt)) * m0) / 2,
        zt = rt((bt - yt - H0) / dt, 0, Math.PI / 2),
        Ht = rt(bt - yt, 0, H0) + dt * Math.sin(zt),
        Ft = Math.max(0, yt - bt);
      for (let ct = 0; ct < 3; ct++)
        b0[3 * _0 + ct] =
          C0[ct] + W0[ct] * Math.sign(Mt) * dt * Math.cos(zt) - ht[ct] * Ht;
      b0[3 * _0 + 1] = v0 + kn + Ft;
    }
    return b0;
  }
  let D0 = () =>
      ["left", "right"].flatMap((x0) => {
        let [v0, b0, C0] = ["knee", "foot", "toe_base"].map(
            (ht) => e.pos[s[`${x0}_${ht}`]],
          ),
          W0 = $.sub(C0, b0);
        return [
          [v0, b0, ...au],
          [
            $.it($.it(b0, $.U($.sub(b0, v0)), 0.035), W0, -0.2),
            $.it(C0, W0, 0.35),
            U1,
            U1,
          ],
        ];
      }),
    T0 = su(Ie, m0 / Ie),
    T = new Float64Array(i0),
    r0 = new Float64Array(i0),
    f0 = !1,
    Z0 = !1,
    S0 = null;
  function u0(x0, v0, b0) {
    let C0 = ["left", "right"].map(H),
      W0 = C0.map((ct) => $.it(ct.c, ct.a, ws)),
      ht = n.now.alt ?? 0,
      { w: dt, first: yt, last: H0 } = X,
      _0 = c0(x0, v0),
      Mt = H0 + 5,
      bt = x0 > Mt,
      { u: zt, fw: Ht } = X0(W0);
    if (
      (C0.forEach((ct, $t) => e0(d[$t], ct)),
      K0(W0, _0, ht, T),
      !bt && x0 > yt - 4)
    )
      f0 = !1;
    else {
      let ct = D0();
      f0 ||
        (bt ? T0.set(T, K0(W0, _0 - dt, ht, r0)) : T0.set(g0(W0, ht, r0)),
        (f0 = !0),
        (Z0 = !bt),
        (S0 = { tip: W0, ot: ct }));
      let $t = $.sub(W0[0], S0.tip[0]);
      $.len($t) > 0.5 && (T0.shift($t), (S0 = { tip: W0, ot: ct }));
      let Ct = Math.round(b0 * 60) * bs,
        Kt = 1 / 60 / bs,
        Ot = (at, Vt, Tt) => $.add($.mul(at, 1 - Tt), $.mul(Vt, Tt));
      for (let at = 1; at <= Ct; at++) {
        let Vt = at / Ct,
          Tt = [0, 1].map((Yt) => Ot(S0.tip[Yt], W0[Yt], Vt)),
          Bt = x0 - ((1 - Vt) * Ct) / bs,
          _t = null;
        if (bt ? !Z0 : x0 > yt - fr - 14) {
          _t = X0(Tt);
          let Yt = $.sub(
              [...T0.x.subarray((3 * Ie) / 2, (3 * Ie) / 2 + 3)],
              _t.M,
            ),
            kt = $.dot(Yt, _t.dn),
            ce = -$.dot(Yt, _t.fw);
          bt
            ? ((_t.w =
                dt *
                60 *
                (1 - ou * mt(Math.atan2(Math.max(ce, 0), kt) / Math.PI))),
              (Z0 = ce < -0.2 && kt < 0))
            : (_t.w = Math.max(
                0,
                (n0(Bt) - n0(Bt - 1)) * 60 +
                  nu * Gt(n0(Bt) - Math.atan2(ce, kt)),
              ));
        }
        T0.step(
          Kt,
          Tt[1],
          Tt[0],
          ht,
          ct.map(([Yt, kt, ce, Xt], re) => [
            Ot(S0.ot[re][0], Yt, Vt),
            Ot(S0.ot[re][1], kt, Vt),
            ce,
            Xt,
          ]),
          _t,
        );
      }
      S0 = { tip: W0, ot: ct };
      let Dt = bt ? mt(1 - (x0 - Mt) / 8) : mt((x0 - yt + 14) / 10);
      for (let at = 0; at < i0; at++) T[at] = It(T0.x[at], T[at], Dt);
    }
    let Ft = (ct) => T.subarray(3 * ct, 3 * ct + 3);
    (W(T, b0), (B = !1));
    for (let ct = 0; ct <= Ie; ct++) {
      let $t = $.mul(D.subarray(3 * ct, 3 * ct + 3), V),
        Ct = $.len($t),
        Kt = 1 / Math.hypot(1, Ct / Zf),
        Ot = mt((Ct / kn - 1) / 2);
      B ||= Ot > 0;
      for (let Bt = 0; Bt < 2; Bt++) {
        let _t = 2 * ct + Bt;
        (z.position.array.set(Ft(ct), 3 * _t),
          z.aGo.array.set($.mul($t, Kt), 3 * _t),
          z.aEnd.array.set([Bt, Ot], 2 * _t));
      }
      let Dt = Ft(ct),
        at = $.U($.sub(Ft(Math.min(ct + 1, Ie)), Ft(Math.max(ct - 1, 0)))),
        Vt = $.U($.cross(at, Math.abs($.dot(at, Ht)) < 0.9 ? Ht : zt)),
        Tt = $.cross(at, Vt);
      (z.aDir.array.set(at, 6 * ct), z.aDir.array.set(at, 6 * ct + 3));
      for (let Bt = 0; Bt < an; Bt++) {
        let _t = (2 * Math.PI * Bt) / an,
          Yt = Math.cos(_t),
          kt = Math.sin(_t),
          ce = 3 * (ct * an + Bt);
        for (let Xt = 0; Xt < 3; Xt++)
          ((g[ce + Xt] = Vt[Xt] * Yt + Tt[Xt] * kt),
            (k[ce + Xt] = Dt[Xt] + kn * g[ce + Xt]),
            (F[ce + Xt] = Dt[Xt] + kn * (1 - Ot) * g[ce + Xt]));
      }
    }
    for (let ct of [
      M.attributes.position,
      M.attributes.normal,
      y.attributes.position,
      ...Object.values(z),
    ])
      ct.needsUpdate = !0;
  }
  let et = 0,
    it = 0,
    E0 = (x0) => {
      for (let v0 of c.le.flat())
        ((v0.opacity = x0),
          !v0.veil &&
            v0.transparent !== x0 < 1 &&
            ((v0.transparent = x0 < 1), (v0.needsUpdate = !0)));
    };
  return {
    group: i,
    fade: E0,
    wisp: () => (i.visible && O.visible && B ? S : null),
    jt(x0) {
      if (i.visible) {
        let v0 = c.set(+x0);
        for (let [b0, C0] of u) b0.material = v0[C0];
        ((x.geometry = x0 ? M : y), (O.visible = x.visible && !x0));
      }
    },
    update() {
      let x0 = n.now?.film,
        v0 = x0?.clip.key,
        b0 = x0?.i ?? 0,
        C0 = x0?.clip.load ?? 0,
        W0 = !!C0 || v0 === "hop",
        ht = W0 ? Math.min(mt(b0 / 22), mt((x0.clip.n - 1 - b0) / 22)) : 0,
        dt = Math.max(0, n.t - it);
      if (((it = n.t), (i.visible = ht > 0.01), !i.visible)) {
        ((et = 0), (f0 = !1), (I = 9));
        return;
      }
      if (
        (E0(ht),
        p.forEach((H0) => {
          H0.visible = !!C0;
        }),
        d.forEach((H0) => {
          H0.visible = v0 === "hop";
        }),
        (x.visible = v0 === "hop"),
        !C0)
      ) {
        u0(b0, x0, Math.min(dt, 0.1));
        return;
      }
      let yt = Math.cbrt(C0 / 5);
      ((et = et ? et + (yt - et) * (1 - Math.exp(-dt / 0.12)) : yt),
        ["left", "right"].forEach((H0, _0) => {
          e0(p[_0], H(H0));
          for (let Mt of p[_0].mo) Mt.scale.setScalar(et);
        }),
        c.mark(C0, et));
    },
  };
}
function D1() {
  return { hint: "", on: !1, draw() {} };
}
var I1 = 9.81,
  sa = 52.9,
  $1 = 0.6,
  iu =
    (((1060 ** 2 * 0.036 ** 2 + 987 ** 2 * 0.023 ** 2 + 261 ** 2 * 0.05 ** 2) /
      (1060 * 0.036)) *
      $1) /
    sa,
  lu = (2047 * 0.021 * $1) / sa,
  Ms = (r, t, e) => {
    let n = Math.max(0, (r - t) / (1 - t));
    return (1 - Math.exp(-n / e)) / (1 - Math.exp(-1 / e));
  },
  cu = 32 / sa,
  hu = { flex: 0, ext: 0, calf: 0, quad: 0, ham: 0, delt: 0 },
  fu = {
    GMAX: (r) => r("GMAX"),
    GMED: (r) => (r("GMEa") + r("GMEp")) / 2,
    QUAD: (r) => 0.8 * r("VAS") + 0.2 * r("RF"),
    HAM: (r) => r("HAM", "BFS"),
    ADD: (r) => r("ADL", "ADM"),
    GAS: (r) => r("GAS"),
    SOL: (r) => r("SOL"),
    TA: (r) => r("TA"),
    PER: (r) => r("PER", "TP"),
    FLEX: (r, t) => t.flex,
    EXT: (r, t) => t.ext,
    DELT: (r, t) => t.delt,
  },
  uu = 0.15,
  ur = class {
    constructor(t) {
      ((this.m = t),
        (this.gain = 1),
        (this.held = 0),
        (this.now = [0, 1].map(() => ({ ...hu }))),
        (this.raw = this.now.map((e) => ({ ...e }))),
        (this.z = [[], []]));
    }
    show(t = 1) {
      this.held = t;
    }
    work(t, e) {
      let n = this.m,
        a = (n.now ?? n).effort,
        o = n.book.m.muscles,
        s = o.length,
        i = (this.w ??= [0, 1].map(() => new Float64Array(t.length)));
      for (let c = 0; c < 2; c++) {
        let f = (...l) =>
          a
            ? Math.min(1, Math.max(...l.map((h) => a[c * s + o.indexOf(h)])))
            : 0;
        t.forEach((l, h) => {
          let u = fu[l](f, this.raw[c]);
          i[c][h] +=
            (u - i[c][h]) * (1 - Math.exp(-e / (u > i[c][h] ? 0.06 : 0.18)));
        });
      }
      return i;
    }
    reset() {
      this.h = null;
    }
    step(t) {
      let { m: e } = this,
        { body: n, ix: a } = e,
        o = e.now ?? e,
        s = o.film,
        i = e.book.m.muscles,
        c = i.length,
        f = o.effort,
        l = (u, ...m) =>
          f ? Math.max(...m.map((v) => f[u * c + i.indexOf(v)])) : 0,
        h = [];
      this.held = Math.max(0, this.held - t);
      for (let u = 0; u < 2; u++) {
        let m = u ? "right" : "left",
          v = 4 + 6 * u,
          w = n.pos[a[m + "_arm"]],
          p = n.pos[a[m + "_elbow"]],
          d = n.pos[a[m + "_hand"]],
          M = s?.clip.force(u, s.i, s.flip),
          k = s?.clip.load
            ? s.clip.load *
              Math.min(mt(s.i / 22), mt((s.clip.n - 1 - s.i) / 22))
            : 0,
          g = $.it(d, $.sub(n.pos[a[m + "_hand_middle_1"]], d), M ? 0.25 : 1),
          A = [
            [e.Dt[v + 1], e.Dt[v + 1].f],
            [e.Dt[v + 2], e.Dt[v + 2].f],
          ].map(([W, H]) => [$.add(n.pos[W.j], q.O(n.G[W.j], W.r)), H]);
        k && A.push([g, k / sa]);
        let x = A.map((W) => W[0]),
          b = this.h?.[u],
          y =
            b?.[0]?.length === x.length &&
            x.every((W, H) => $.len($.sub(W, b[0][H])) < 0.25)
              ? b
              : null,
          F = [0, 0, 0],
          O = $.cross($.mul($.sub(p, w), 0.5754), [0, I1 * e.Dt[v].f, 0]);
        if (
          ((h[u] = [x, y?.[0]]),
          A.forEach(([W, H], t0) => {
            let e0 =
              y?.[1]?.length === x.length
                ? [0, 1, 2].map((Y) =>
                    rt((W[Y] - 2 * y[0][t0][Y] + y[1][t0][Y]) / t / t, -40, 40),
                  )
                : [0, 0, 0];
            e0[1] += I1;
            let o0 = $.cross($.sub(W, p), e0),
              X = $.cross($.sub(W, w), e0);
            for (let Y = 0; Y < 3; Y++)
              ((F[Y] += H * o0[Y]), (O[Y] += H * X[Y]));
          }),
          M)
        ) {
          let W = $.mul(q.O(q.axis([0, 1, 0], s.T[2]), M), -1 / sa),
            H = $.cross($.sub(g, p), W),
            t0 = $.cross($.sub(g, w), W);
          for (let e0 = 0; e0 < 3; e0++) ((F[e0] += H[e0]), (O[e0] += t0[e0]));
        }
        let z = $.dot(F, q.O(n.G[a[m + "_arm"]], e.arms[u].hinge)),
          S = $.U($.sub(p, w)),
          _ = $.sub(O, $.mul(S, $.dot(O, S))),
          L =
            $.len(_) *
            ($.dot(_, $.cross($.sub(d, w), [0, 1, 0])) < 0 ? 0.4 : 1),
          D = this.z[u];
        y?.[1] || ((D[0] = D[1] = D[1] ?? z), (D[2] = D[3] = D[3] ?? L));
        let U = 1 - Math.exp(-t / (0.04 + 0.005 * k));
        ((D[0] += (z - D[0]) * U),
          (D[1] += (D[0] - D[1]) * U),
          (D[2] += (L - D[2]) * U),
          (D[3] += (D[2] - D[3]) * U));
        let I = {
            flex: rt(D[1] / iu, 0, 1),
            ext: rt(-D[1] / lu, 0, 1),
            calf: rt(0.6 * l(u, "SOL") + 0.4 * l(u, "GAS"), 0, 1),
            quad: rt(0.8 * l(u, "VAS") + 0.2 * l(u, "RF"), 0, 1),
            ham: rt(l(u, "HAM", "BFS"), 0, 1),
            delt: rt(D[3] / cu, 0, 1),
          },
          V = this.raw[u],
          B = this.now[u];
        for (let W in I) {
          (this.held && (I[W] = Math.max(I[W], 0.5)),
            (V[W] +=
              (I[W] - V[W]) *
              (1 - Math.exp(-t / (I[W] > V[W] ? 0.06 : 0.18)))));
          let H =
            W === "calf"
              ? Ms(V[W], 0.08, 0.1)
              : W === "quad" || W === "ham"
                ? Ms(V[W], 0.1, 0.3)
                : Ms(V[W], W === "delt" ? 0.08 : 0.04, 0.2);
          B[W] = this.gain * H + uu * Math.max(0, this.gain - 1) * (1 - H);
        }
      }
      this.h = h;
    }
  };
var mr = class {
  w = {};
  text = "";
  step() {}
};
function B1() {
  return {
    kind: void 0,
    turn: 0,
    camera: null,
    open() {},
    close() {},
    size() {
      return !1;
    },
    advance() {
      return 0;
    },
    draw() {},
  };
}
var ee = (r) => document.getElementById(r),
  Dn = ee("msg"),
  Le = ee("stage"),
  pe = 1 / 60,
  In = [];
/** Bootstrap the scene, controls, asset runtimes, and animation loop. */
async function startApplication() {
  let r,
    t = document.createElement("canvas").getContext("webgl2");
  if (!t)
    return halt(
      "This page draws in 3D with WebGL 2, and this browser has it off. Turn on graphics acceleration, or try another browser.",
    );
  t.getExtension("WEBGL_lose_context")?.loseContext();
  let e = f1(G0, we() ? 2048 : 1 / 0),
    n = ee("got"),
    a = +n.dataset[we() ? "less" : "all"],
    o = (C) => (C / 1e6).toFixed(0),
    s = setInterval(() => {
      let C = io.n,
        N = Math.min(1, C / a);
      ((n.firstChild.style.transform = `scaleX(${N})`),
        n.setAttribute("aria-valuenow", Math.round(100 * N)),
        ee("halt").hidden &&
          (n.nextSibling.textContent =
            N > 0.995 ? "Getting ready" : `Loading ${o(C)} of ${o(a)} MB`));
    }, 100);
  (e.ahead(
    [
      "face/relief_v4",
      "face/expr_v4",
      "face/lips_v4",
      "data/body_skin",
      "data/body_relief",
      "data/grain",
      "data/hand_skin",
      "data/hand_relief",
      "data/foot_skin",
      "data/foot_relief",
      "data/crease",
    ].map((C) => C + ".jpg"),
  ),
    prefetchAssets([
      "cloth/tank_shorts.bin",
      "cloth/cloth_rt.wasm",
      "hair/bun.bin",
    ]));
  let [i, c, f, l, h] = await Promise.all([
      loadBodyAssets("data/"),
      _i("data/"),
      Si("data/"),
      ss("face/", G0),
      fetch("data/slopes.json").then((C) => C.json()),
    ]),
    u = (C) => Float32Array.from(h[C.name][+(e.max === 2048)]),
    m = new G0.WebGLRenderer({
      antialias: we(),
      powerPreference: "high-performance",
    });
  (m.setPixelRatio(Math.min(devicePixelRatio, 2)),
    (m.toneMapping = kl(G0)),
    (m.toneMappingExposure = 1),
    (m.shadowMap.enabled = !0),
    (m.shadowMap.type = G0.PCFShadowMap),
    Le.append(m.domElement),
    m.domElement.addEventListener("webglcontextlost", () => {
      (r?.(), halt("The 3D view stopped. This can happen when memory is low."));
    }),
    e.send(m));
  let v = new G0.Scene(),
    w = new G0.PerspectiveCamera(24, 1, 0.05, 60),
    p = zl(G0, v, m, await ni("data/studio.jpg")),
    { key: d, floor: M, grid: k } = p,
    g = { target: new G0.Vector3() },
    A = new G0.TextureLoader(),
    [x, b, y] = await Promise.all(
      ["data/body_skin.jpg", "data/body_relief.jpg", "data/grain.jpg"].map(
        (C) => A.loadAsync(C),
      ),
    );
  ((x.colorSpace = G0.SRGBColorSpace), (x.anisotropy = 8));
  let F = await Promise.all(
      (i.groups ?? []).slice(1).map(async (C) => {
        let [N, Z] = await Promise.all(
          ["skin", "relief"].map((w0) =>
            A.loadAsync(`data/${C.part}_${w0}.jpg`),
          ),
        );
        return (
          (N.colorSpace = G0.SRGBColorSpace),
          (N.anisotropy = 8),
          { bo: N, Mo: Z }
        );
      }),
    ),
    O = l,
    z = O.face,
    S = null,
    _ = new za(i, z.bodyIndex),
    L = new Ta(_, c),
    D = Ji(),
    U = i.b,
    I = L;
  (I.P0(), (_.effort = new ur(I)));
  let V = new G0.Group(),
    B = [],
    W = Sl(G0, _, p.lit, p.gap),
    H = Ol(G0, _, b, y),
    t0 = oi({ THREE: G0, renderer: m, size: we() ? 1024 : 2048 }),
    e0 = ri({ THREE: G0, renderer: m, key: t0 }),
    o0 = e0.uniforms,
    X = hl(G0, p.lit, o0),
    Y = t0.ground(o0, Fn, 0.44);
  v.add(Y);
  let n0 = new G0.Mesh(
    Y.geometry,
    new G0.MeshBasicMaterial({ colorWrite: !1 }),
  );
  ((n0.position.y = -2e-4 - Y.position.y),
    (n0.renderOrder = -9),
    (n0.frustumCulled = !1),
    Y.add(n0));
  let G = Hl({ THREE: G0, scene: v, sharp: we() ? 2 : 8 });
  ((e0.amount = wo.near), v.add(V, W.foot));
  let J = (C, N, Z, w0) => {
      for (let h0 of ["position", "normal"]) {
        let P0 = new G0.BufferAttribute(new Float32Array(C.length * 3), 3);
        (P0.setUsage(G0.DynamicDrawUsage), N.setAttribute(h0, P0));
      }
      (W.attach(N, C, Z), B.push({ src: C, geo: N, mesh: w0 }));
    },
    a0 = (C, N, { src: Z, geo: w0 }) => {
      let h0 = w0.attributes.position,
        P0 = w0.attributes.normal,
        lt = h0.array,
        gt = P0.array;
      for (let jt = 0, qt = 0; jt < Z.length; jt++, qt += 3) {
        let Qt = Z[jt] * 3;
        ((lt[qt] = C[Qt]),
          (lt[qt + 1] = C[Qt + 1]),
          (lt[qt + 2] = C[Qt + 2]),
          (gt[qt] = N[Qt]),
          (gt[qt + 1] = N[Qt + 1]),
          (gt[qt + 2] = N[Qt + 2]));
      }
      h0.needsUpdate = P0.needsUpdate = !0;
    },
    c0 = (C) =>
      p.use(
        W.ht(
          new G0.MeshPhysicalMaterial({
            map: C,
            roughness: z.skin.roughness,
            ior: z.skin.ior,
            specularIntensity: 0.35,
          }),
          { near: o0, skin: !0 },
        ),
      ),
    m0 = await si("cloth/", { THREE: G0 }),
    d0 = m0.object.getObjectByName("cloth");
  (d0.material.forEach((C) => p.use(W.ht(C, { near: o0, own: "cOpen" }))),
    v.add(m0.object),
    In.push(m0));
  let tt = ii(_, m0.live),
    X0 = li(m0, _, tt),
    i0 = U.bIdx,
    K0 = Float32Array.from(U.bEdge, (C) => {
      let N = Math.min(Math.max((C - 5) / 35, 0), 1);
      return 1 - 0.8 * N * N * (3 - 2 * N);
    }),
    g0 = new G0.BufferGeometry();
  for (let [C, N] of [
    ["position", _.draw.pos],
    ["normal", _.draw.nrm],
  ])
    g0.setAttribute(
      C,
      new G0.BufferAttribute(N, 3).setUsage(G0.DynamicDrawUsage),
    );
  (g0.setAttribute("uv", new G0.BufferAttribute(U.bUv, 2, !0)),
    g0.setIndex(new G0.BufferAttribute(i0, 1)),
    W.attach(g0, U.bSrc, K0));
  let D0 = El(G0, _, await A.loadAsync("data/crease.jpg"));
  (H.attach(g0),
    D0.attach(g0),
    g0.setAttribute(
      "aNail",
      new G0.BufferAttribute(U.bNail ?? new Uint8Array(U.bSrc.length), 1, !0),
    ),
    (i.groups ?? []).forEach((C, N) => g0.addGroup(C.start, C.count, N)));
  let T0 = D0.ht(H.ht(c0(x))),
    T = W.rest(),
    r0 = (C, N) => {
      let Z = new Float32Array(U.bSrc.length * C);
      return (
        U.bSrc.forEach((w0, h0) => {
          for (let P0 = 0; P0 < C; P0++) Z[C * h0 + P0] = N(w0, P0);
        }),
        Z
      );
    };
  g0.setAttribute(
    "skinB",
    new G0.BufferAttribute(
      To(
        r0(3, (C, N) => U.rest[3 * C + N]),
        i0,
        r0(1, (C) => T[C]),
      ),
      2,
    ),
  );
  let f0 = (C, N) => (
    Ro(G0, C, { bounce: Gn }),
    es(C, { Ne: { map: "normalMap", uv: "vNormalMapUv", table: u(N) } }),
    C
  );
  f0(T0, b);
  let Z0 = F.length
    ? [T0, ...F.map(({ bo: C, Mo: N }) => f0(D0.ht(H.ht(c0(C), N)), N))]
    : T0;
  for (let C of [Z0].flat()) m0.cover?.(C, g0, U.bEdge);
  let S0 = new G0.Mesh(g0, Z0);
  ((S0.frustumCulled = !1), V.add(S0), e.send(m));
  function u0(C) {
    let N = S,
      Z = O;
    ((O = C), (z = C.face), (S = Ul(G0, m, O, H.fine)));
    for (let h0 of S.group.children)
      for (let P0 of h0.children) P0.renderOrder = 3;
    let w0 = $l(z, T, wo.wide);
    if (
      ((S.eyeLight.value = (O.gain[0] + O.gain[1] + O.gain[2]) / 3),
      p.use(
        W.ht(S.materials.skin, { near: o0, own: "vOcc", skin: !0, under: X }),
      ),
      es(S.materials.skin, {
        Ne: { map: "reliefMap", uv: "vMapUv", table: u(O.tex.relief) },
      }),
      N)
    ) {
      V.remove(N.group);
      for (let h0 of N.group.children) {
        let P0 = B.findIndex((lt) => lt.mesh === h0);
        P0 >= 0 && B.splice(P0, 1);
      }
    }
    if (
      (S.group.children.forEach((h0, P0) => {
        let lt = z.parts[P0].src;
        (J(
          Uint16Array.from(lt, (gt) => z.bodyIndex[gt]),
          h0.geometry,
          Float32Array.from(lt, (gt) => w0.gain[gt]),
          h0,
        ),
          h0.name === "skin" && X.Ke(h0.geometry, lt, C.under),
          h0.name === "skin" &&
            h0.geometry.setAttribute(
              "aNeck",
              new G0.BufferAttribute(
                Float32Array.from({ length: 2 * lt.length }, (gt, jt) =>
                  jt % 2
                    ? Math.max(w0.gain[lt[jt >> 1]], 0.05)
                    : w0.neck[lt[jt >> 1]],
                ),
                2,
              ),
            ));
      }),
      V.add(S.group),
      !N)
    ) {
      let h0 = w0.hem.map((P0) => z.bodyIndex[P0]);
      (H.calm(h0, 0.03), Il(g0, U.bSrc, h0));
      return;
    }
    ((Yt[1] = et()),
      Bt?.yo(1, it()),
      (V0 = B0()),
      (k0 = ""),
      p.drop(N.materials.skin),
      is(Z, N));
  }
  let et = () => S.group.children.find((C) => C.name === "skin"),
    it = () => ({
      mesh: Yt[1],
      src: Uint16Array.from(
        z.parts[S.group.children.indexOf(Yt[1])].src,
        (C) => z.bodyIndex[C],
      ),
    });
  u0(l);
  let E0 = null,
    x0 = () => {
      if (E0) return E0;
      let C = _.low,
        N = {};
      for (let [Z, w0] of Object.entries(g0.attributes)) {
        if (Z === "position" || Z === "normal") {
          N[Z] = new G0.BufferAttribute(
            Z === "position" ? C.pos : C.nrm,
            3,
          ).setUsage(G0.DynamicDrawUsage);
          continue;
        }
        if (Z === "aFold") {
          N[Z] = H.low.a;
          continue;
        }
        let h0 = w0.itemSize,
          P0 = new w0.array.constructor(h0 * C.tt.length);
        (C.tt.forEach((lt, gt) => {
          for (let jt = 0; jt < h0; jt++)
            P0[h0 * gt + jt] = w0.array[h0 * lt + jt];
        }),
          (N[Z] = new G0.BufferAttribute(P0, h0, w0.normalized)));
      }
      return (E0 = {
        A: N,
        geo: {},
        set needsUpdate(Z) {
          N.position.needsUpdate = N.normal.needsUpdate = Z;
        },
      });
    },
    v0 = (C) =>
      (x0().geo[C] ??= (() => {
        let N = new G0.BufferGeometry();
        ((N.attributes = x0().A),
          N.setIndex(
            new G0.BufferAttribute(
              Uint16Array.from(U[C], (w0) => _.low.at[w0]),
              1,
            ),
          ));
        let Z = 0;
        for (let [w0, h0] of i.far[C]) (N.addGroup(Z, h0, w0), (Z += h0));
        return N;
      })()),
    b0 = {},
    C0 = (C, N) => {
      if (_.far && C === S0 && i.far?.[N]) return v0(N);
      let Z = C.geometry,
        w0 = i.far?.[N];
      if (!w0) return Z;
      let h0 = (b0[N] ??= new WeakMap()),
        P0 = h0.get(Z);
      if (P0) return P0;
      ((P0 = new G0.BufferGeometry()),
        (P0.attributes = Z.attributes),
        P0.setIndex(new G0.BufferAttribute(U[N], 1)));
      let lt = 0;
      for (let [gt, jt] of w0) (P0.addGroup(lt, jt, gt), (lt += jt));
      return (
        Z.addEventListener("dispose", () => P0.dispose()),
        h0.set(Z, P0),
        P0
      );
    },
    W0 = {},
    ht = (C, N) => {
      let Z = (W0[N] ??= new G0.Mesh());
      return (
        (Z.geometry = C0(C, N)),
        (Z.matrixWorld = C.matrixWorld),
        (Z.updateWorldMatrix = (...w0) => C.updateWorldMatrix(...w0)),
        Z
      );
    },
    dt = async (C) => {
      let N = O.hair,
        Z = await Gl("hair/", {
          THREE: G0,
          file: C,
          seen:
            C !== yt.tied ? null : we() ? "bun_seen.bin" : "bun_seen_all.bin",
          bend: (w0) => {
            (C === yt.tied && ql(w0), Dl(w0, N));
          },
        });
      return (
        (Z.fit = N),
        _l(Z),
        (Z.object.visible = !1),
        Z.object.traverse((w0) => {
          w0.material?.transparent && (w0.renderOrder = 3);
        }),
        v.add(Z.object),
        Z
      );
    },
    yt = { tied: "bun.bin" },
    H0 = { tied: await dt(yt.tied) },
    _0 = H0.tied;
  ((_0.object.visible = !0), In.push(_0));
  async function Mt() {
    if (_0.fit === O.hair) return;
    let C = Object.keys(H0).find((h0) => H0[h0] === _0),
      N = _0,
      Z = await dt(yt[C]);
    Z.ce(Ee.now.hair);
    for (let h0 in H0)
      H0[h0] !== N &&
        (v.remove(H0[h0].object), H0[h0].dispose(), delete H0[h0]);
    let w0 = N.object.visible;
    ((H0[C] = Z),
      (In[In.indexOf(N)] = Z),
      (_0 = Z),
      _0.step({ ...$0, reset: !0 }),
      (_0.object.visible = w0),
      v.remove(N.object),
      N.dispose());
  }
  async function bt(C) {
    if (!H0[C]) {
      Dn.textContent = "Loading hair";
      try {
        ((H0[C] = await dt(yt[C])), H0[C].ce(Ee.now.hair));
      } finally {
        Dn.textContent = "";
      }
    }
    let N = _0.object.visible;
    ((_0.object.visible = !1),
      (In[In.indexOf(_0)] = H0[C]),
      (_0 = H0[C]),
      _0.step({ ...$0, reset: !0 }),
      (_0.object.visible = N),
      Je());
  }
  let zt = new G0.Group();
  ((zt.visible = !1), v.add(zt));
  let Ht = (C) =>
      new G0.MeshBasicMaterial({ color: C, depthTest: !1, transparent: !0 }),
    Ft = (C, N) => {
      let Z = new G0.Mesh(new G0.SphereGeometry(C, 20, 14), Ht(N));
      return ((Z.renderOrder = 6), zt.add(Z), Z);
    },
    ct = Ft(0.022, 13910815),
    $t = Ft(0.014, 1534417),
    Ct = new G0.InstancedMesh(
      new G0.CylinderGeometry(1, 1, 1, 10).translate(0, 0.5, 0),
      Ht(1315087),
      63,
    ),
    Kt = new G0.Mesh(Ct.geometry, Ht(13910815));
  for (let C of [Ct, Kt])
    ((C.frustumCulled = !1), (C.renderOrder = 5), zt.add(C));
  let Ot = {
      up: new G0.Vector3(0, 1, 0),
      a: new G0.Vector3(),
      d: new G0.Vector3(),
      q: new G0.Quaternion(),
      s: new G0.Vector3(),
      m: new G0.Matrix4(),
    },
    Dt = null,
    at = null,
    Vt = () => {};
  function Tt() {
    if (Dt) Dt.update();
    else
      for (let N = 1; N < 64; N++) {
        if (/eye/.test(i.names[N])) {
          Ct.setMatrixAt(N - 1, Ot.m.makeScale(0, 0, 0));
          continue;
        }
        (Ot.a.fromArray(_.pos[i.parent[N]]),
          Ot.d.fromArray(_.pos[N]).sub(Ot.a));
        let Z = Math.max(Ot.d.length(), 1e-4),
          w0 = Math.min(0.0035, 0.05 * Z);
        Ct.setMatrixAt(
          N - 1,
          Ot.m.compose(
            Ot.a,
            Ot.q.setFromUnitVectors(Ot.up, Ot.d.divideScalar(Z)),
            Ot.s.set(w0, Z, w0),
          ),
        );
      }
    Ct.instanceMatrix.needsUpdate = !0;
    let C = I.com();
    (ct.position.set(...C),
      Kt.position.set(C[0], 0, C[2]),
      Kt.scale.set(0.0025, C[1], 0.0025),
      $t.position.set(I.p[0], 0.004, I.p[1]));
  }
  let Bt = null,
    _t = null,
    Yt = [S0, et()],
    kt = {
      tt: [null, null],
      now: [null],
      flesh: !1,
      bone: !1,
      skin: !0,
      deep: !1,
    },
    ce = () => !kt.skin && !kt.flesh;
  // Synchronize the selected anatomy layers with the inside-view runtime.
  function syncAnatomyLayers() {
    let C = (kt.now = Lt.on ? [...kt.tt] : [kt.tt[0]]);
    ((kt.flesh = C.includes("muscles")),
      (kt.bone = C.includes("bones")),
      (kt.skin = C.includes(null)),
      (kt.deep = kt.flesh || kt.bone),
      Bt?.calc(kt.flesh, kt.bone));
  }
  let re = [0.2, 0.8, 1.1, 1.6],
    xe = {
      near: { ...o0, uKeyCol: { value: new G0.Vector3().setScalar(re[2]) } },
      use(C) {
        return (
          p.use(C),
          (C.envMap = p.dim(re[0])),
          (C.envMapIntensity = re[1]),
          (C.envMapRotation.y = v.environmentRotation.y),
          C
        );
      },
      drop: (C) => p.drop(C),
      skins: [],
      key: { value: new G0.Vector3().setScalar(re[2]) },
      gloss: { value: 1 },
      same: !1,
      match(C) {
        xe.same = C;
        for (let [N, Z] of xe.skins)
          ((N.envMap = C ? Z : p.dim(re[0])),
            (N.envMapIntensity = C ? 1 : re[1]));
      },
      floor(C) {
        let N = Y.material.uniforms.uNight.value;
        (C && !j0?.kind ? N.set(C.r, C.g, C.b, re[3]) : (N.w = 0),
          (W.foot.visible = !(C && Y0)),
          (W.foot.renderOrder = C ? -0.3 : -1));
      },
    };
  // Lazily create the muscles and skeleton scene only when it is requested.
  async function createAnatomyScene() {
    let { createInside: C } = await import("./part-OLOMCKEL.js");
    return C({
      THREE: G0,
      scene: v,
      renderer: m,
      body: _,
      grid: k,
      stage: Le,
      lit: xe,
      skins: [{ mesh: S0, src: U.bSrc, index: U.bIdx }, it()],
    });
  }
  let de = new Set();
  // Load and activate one anatomy layer in the requested view slot.
  async function toggleAnatomyLayer(C = "muscles", N = 0) {
    Dn.textContent = `Loading ${C}`;
    try {
      if (
        ((_t ??= createAnatomyScene().catch((w0) => {
          throw ((_t = null), w0);
        })),
        (Bt = await _t),
        await Bt.load(C),
        !de.has(C))
      ) {
        let w0 = kt.tt[N];
        ((kt.tt[N] = C), syncAnatomyLayers());
        try {
          (vt(), ia());
        } finally {
          ((kt.tt[N] = w0), syncAnatomyLayers(), vt());
        }
        (await K1(), de.add(C));
      }
    } finally {
      Dn.textContent = "";
    }
    let Z = ce();
    ((kt.tt[N] = kt.tt[N] === C ? null : C),
      syncAnatomyLayers(),
      Z && !ce() && (($0.reset = !0), J0()),
      An(),
      vt(),
      zt.visible && Tt(),
      Je());
  }
  let E = !0,
    F0 = (C) => {
      if ((_.spread((E = C)), _.far)) {
        x0().needsUpdate = !0;
        return;
      }
      g0.attributes.position.needsUpdate = g0.attributes.normal.needsUpdate =
        !0;
    };
  function O0(C = 0) {
    let N = kt.now[C] ?? null,
      Z = !N;
    ((S0.visible = Yt[1].material.visible = m0.object.visible = Ct.visible = Z),
      Dt && (Dt.object.visible = Z),
      (S.group.visible = _0.object.visible = N !== "bones"),
      Bt?.jt(N),
      G.jt(Z && !j0?.kind, k),
      ke.jt(v.background, !Z),
      Ze.jt(!Z),
      N !== "bones" && E !== Z && F0(Z));
  }
  let $0 = {
      time: 0,
      dt: pe,
      kt: _.kt,
      Z0: _.Z0,
      bones: _.bones,
      skull: new G0.Matrix4(),
      capsules: i.capsules,
      clip: null,
      renderer: m,
      get camera() {
        return j0?.kind ? j0.camera : w;
      },
      key: d,
      reset: !0,
    },
    j0 = null;
  $0.cloth = d0.geometry.attributes.position.array;
  let pt = new mr(),
    Ut = ee("say"),
    Nt = {},
    Rt = Object.fromEntries(z.names.map((C) => [C, 0])),
    Wt = { blink: 0, T0: 0, v0: 0 },
    ve = { wave: { 笑顔: 0.45, 目を細める: 0.15 } },
    se = { of: {}, x: 0, v: 0 };
  function ge() {
    let C = I.now?.film,
      N = C && !j0?.kind && ve[C.clip.key],
      Z = N && C.i < (C.clip.loop?.[1] ?? 1e9) + 25;
    Z && (se.of = N);
    let w0 = Z ? 6.5 : 3.2;
    ((se.v += (w0 * w0 * (+!!Z - se.x) - 2 * w0 * se.v) * pe),
      (se.x += se.v * pe));
  }
  let j = il(),
    R = () => {
      let C = I.now?.film,
        N = C?.clip.loop;
      return !!N && C.clip.key === "sit" && C.i >= N[0] && C.i <= N[1];
    },
    y0 = null,
    I0 = !1,
    s0 = 8,
    L0 = (C, N, Z) => {
      C[N] += Z;
    };
  function U0() {
    let C = _.pos[0];
    if (Math.max(Math.abs(C[0]), Math.abs(C[2])) < s0) return;
    let N = -Math.round(C[0]),
      Z = -Math.round(C[2]),
      w0 = (gt) => [gt[0] + N, gt[1], gt[2] + Z];
    (I.shift(N, Z),
      (_.root = w0(_.root)),
      (_.pos = _.pos.map(w0)),
      (y0 &&= w0(y0)),
      Ae.shift(N, Z),
      Lt.shift(N, Z),
      ke.shift(N, Z),
      m0.shift(N, 0, Z));
    let h0 = i.soft.old;
    if (h0)
      for (let gt = 0; gt < h0.length; gt += 12)
        (L0(h0, gt + 3, N), L0(h0, gt + 11, Z));
    let { tail: P0, wisps: lt } = _0;
    for (let gt of [P0.x, P0.hold, P0.X0])
      for (let jt = 0; jt < gt.length; jt += 3)
        (L0(gt, jt, N), L0(gt, jt + 2, Z));
    for (let gt of new Set(lt?.mt)) (L0(gt, 12, N), L0(gt, 14, Z));
    (Bt?.shift(N, Z), me.shift(N, Z));
    for (let gt of Q.flat()) gt && ((gt[0] += N), (gt[2] += Z));
  }
  let Y0 = !0,
    A0 = !1,
    M0 = 0,
    Q0 = 0,
    wt = 8,
    P = ["hips", "spine_3", "left_arm", "right_arm"].map((C) => _.index[C]),
    Q = P.map(() => [null, null]);
  function p0() {
    let C = 0;
    (P.forEach((N, Z) => {
      let w0 = _.pos[N],
        [h0, P0] = Q[Z];
      (h0 &&
        (C = Math.max(
          C,
          Math.hypot(
            w0[0] - 2 * P0[0] + h0[0],
            w0[1] - 2 * P0[1] + h0[1],
            w0[2] - 2 * P0[2] + h0[2],
          ),
        )),
        (Q[Z] = [P0, [...w0]]));
    }),
      (Q0 = C / (pe * pe) > wt ? 30 : Math.max(0, Q0 - 1)));
  }
  let l0 = 0;
  function J0(C = !0) {
    (l0++,
      M0++,
      (C ||= !A0 || kt.flesh),
      ($0.time += pe),
      j0?.kind || (U0(), he.step()),
      (I.look = j0?.kind ? null : [w.position.x, w.position.y, w.position.z]),
      (I.a0 = I.look && Ae.a0.toArray()),
      I.step(pe),
      j0?.kind || he.after(pe));
    let N = I.busy,
      Z = _.pos[_.index.head],
      w0 = j0?.kind
        ? 2.58
        : Math.hypot(
            w.position.x - Z[0],
            w.position.y - Z[1] - 0.07,
            w.position.z - Z[2],
          );
    ((Wt = D($0.time, w0)), (Wt.far = w0));
    for (let P0 of z.names)
      Rt[P0] +=
        ((N ? 0 : Nt[P0] || 0) - Rt[P0]) *
        (1 - Math.exp(-pe / (N ? 0.18 : 0.09)));
    (pt.step(pe, !!I.talk && !N && !j0?.kind),
      ge(),
      j.step(
        pe,
        $0.time,
        I,
        (I.idle || R()) && !I.talk && !j0?.kind && !kt.now[0],
        0.11 / w0 / Math.tan((w.fov * Math.PI) / 360),
        !I.talk && !j0?.kind && !kt.now[0],
      ));
    let h0 = _.root;
    if (
      (y0 &&
        Math.hypot(h0[0] - y0[0], h0[1] - y0[1], h0[2] - y0[2]) > 0.35 &&
        ($0.reset = !0),
      (y0 = h0),
      ce())
    ) {
      (_.matrices(), (M0 = 0));
      return;
    }
    if (
      (C && At(),
      _.matrices(),
      $0.reset && _.effort.reset(),
      _.effort.step(pe),
      _.sway(pe, $0.reset),
      (A0 || X0.on) && p0(),
      !!C)
    ) {
      (Pt(),
        _.correct(),
        _.skinAll(),
        T1.step(),
        $0.skull.fromArray(_.bones, 80),
        kt.flesh && ($0.reset && Bt.reset(), Bt.step(I, pe)),
        ($0.dt = pe * M0),
        ($0.parts = ($0.rough = Q0 > 0) ? M0 : 1),
        m0.step($0),
        ($0.dt = pe));
      for (let P0 of In)
        if (P0 !== m0) for (let lt = 0; lt < M0; lt++) P0.step($0);
      ((M0 = 0), ($0.reset = !1));
    }
  }
  let z0 = {},
    k0 = "",
    N0 = new G0.Vector3(...(z.front ?? [0, 0, 1])),
    q0 = new G0.Quaternion(),
    B0 = () =>
      S.group.children.filter((C) => /^(mouth|teeth|gums|tongue)/.test(C.name)),
    V0 = B0(),
    nt = z.names.filter((C) => !/^(まゆ|まばたき|鼻|目)/.test(C)),
    ft = () => !kt.deep && nt.every((C) => !(z0[C] > (z.base[C] || 0) + 0.002));
  function xt() {
    let C = ft();
    for (let w0 of V0) w0.visible = !C || w0.name === "mouth";
    let N = I.eye,
      Z =
        z.fem.map((w0) => Math.round((z0[w0.name] || 0) * 250)).join() +
        "/" +
        Math.round((N[0] + Wt.T0) * 100) +
        "/" +
        Math.round((N[1] + Wt.v0) * 100);
    (Z !== k0 && ((k0 = Z), S.Pn(z0)),
      S.forward.copy(N0).applyQuaternion(q0.fromArray(_.G[_.index.head])));
  }
  function At() {
    let C = { ...Rt },
      N = I.eye,
      Z = I.lid(N[1] + Wt.v0 + z.Be[1]);
    for (let lt in pt.w) C[lt] = Math.max(C[lt] || 0, pt.w[lt]);
    for (let lt in se.of) C[lt] = Math.max(C[lt] || 0, se.x * se.of[lt]);
    if (j.x) for (let lt in j.of) C[lt] = Math.max(C[lt] || 0, j.x * j.of[lt]);
    for (let lt in z.base) C[lt] = z.base[lt] + (1 - z.base[lt]) * (C[lt] || 0);
    ((C.まばたき = Z + (1 - Z) * Math.max(C.まばたき || 0, Wt.blink)),
      (z0 = C));
    let w0 = z.evaluate(C, N[0] + Wt.T0, N[1] + Wt.v0, Wt.far),
      h0 = _.shape,
      P0 = z.bodyIndex;
    for (let lt = 0; lt < P0.length; lt++) {
      let gt = 3 * P0[lt],
        jt = 3 * lt;
      ((h0[gt] = w0[jt]), (h0[gt + 1] = w0[jt + 1]), (h0[gt + 2] = w0[jt + 2]));
    }
  }
  let ot = [0, 1.5455, 0.0383, 0.064, 0.085, 0.071],
    ut = () =>
      !!_.low &&
      kt.skin &&
      !kt.flesh &&
      !kt.bone &&
      !kt.deep &&
      !j0?.kind &&
      !(ke.object.visible && ke.kind === "seat"),
    Pt = () => {
      _.far && !ut() && _.use(!1);
    };
  function vt() {
    if ((Pt(), ($0.solid = kt.deep ? null : ot), ce())) {
      (Bt.update(), Ze.update(), Me());
      return;
    }
    (_.normals(), H.update(), D0.update(), F0(kt.skin), W.update(), xt());
    for (let C of B) C.mesh.visible && a0(_.kt, _.Z0, C);
    (kt.deep && Bt.update(), Ze.update(), Me());
    for (let C of In) C.update($0);
  }
  let St = [0, 1, 0],
    st = 0,
    Zt = new G0.Vector3(),
    ne = new Jt(0, 0.16),
    oe = null;
  function Me(C = j0?.kind ? j0.turn : va + le.sun + ne.x) {
    let N = _.pos[0],
      Z = Math.cos(C),
      w0 = Math.sin(C);
    (d.target.position.set(N[0], 0.78, N[2]),
      (St = p.turn(C)),
      X.update(_.G[_.index.head], _.G[_.index.neck], St),
      G.update(N, C));
    {
      let h0 = G.look ? G.uniforms.uFloor.value : null,
        P0 = h0 ? 0.2126 * h0.r + 0.7152 * h0.g + 0.0722 * h0.b : 1;
      h0
        ? t0.uniforms.uFloorTint.value.set(h0.r / P0, h0.g / P0, h0.b / P0)
        : t0.uniforms.uFloorTint.value.set(1, 1, 1);
    }
    (d.position.copy(d.target.position).addScaledVector(Zt.fromArray(St), 3.4),
      S.iris?.key.value.copy(Zt),
      (S.materials.cornea.envMapRotation.y = C),
      d.updateMatrixWorld(),
      d.target.updateMatrixWorld(),
      ke.light(C, N));
  }
  function Ve() {
    (Ut.textContent !== pt.text && (Ut.textContent = pt.text),
      zt.visible && Tt());
  }
  let Ce = (C) => ((C = Math.min(Math.max(C, 0), 1)), C * C * (3 - 2 * C)),
    $e = new G0.Vector3(),
    fn = () => S.group.getObjectByName("耳"),
    un = (C) =>
      [
        [S0, "body"],
        [Yt[1], "face"],
        [fn(), "ear"],
        [d0, "cloth"],
      ]
        .filter((Z) => Z[0])
        .map(([Z, w0]) => ht(Z, w0 + (C ? "Low" : "Far")))
        .concat(Zn()),
    Zn = () => {
      let C = [];
      return (
        Ze.group.traverseVisible((N) => {
          N.isMesh && C.push(N);
        }),
        C
      );
    },
    me = Ql({ THREE: G0, renderer: m, ao: e0, caps: W.uniforms, direct: we() }),
    Jn = new G0.Vector3(),
    P1 = new G0.Vector3(),
    W1 = Zl(_),
    N1 = (C, N, Z) => {
      let w0 = me.uniforms.uEye.value,
        h0 = S.group.matrixWorld,
        P0 = N.target.distanceTo($e) < 0.3,
        lt = 0,
        gt = 1e9,
        jt = 0;
      for (let qt of w0) qt.w = 0;
      return (
        S.iris &&
          P0 &&
          ["eyeL", "eyeR"].forEach((qt, Qt) => {
            let ae = S.iris[qt].at.value.clone().applyMatrix4(h0),
              be = ae
                .clone()
                .sub(Jn.copy(S.iris[qt].C.value).applyMatrix4(h0))
                .normalize(),
              je = -Jn.copy(ae).applyMatrix4(C.matrixWorldInverse).z;
            if (
              (w0[Qt].set(...Jn.copy(ae).addScaledVector(be, -0.0098), 0.0134),
              je > gt)
            )
              return;
            gt = je;
            let zn = P1.setFromMatrixColumn($0.skull, 2)
              .normalize()
              .dot(Jn.copy(C.position).sub(ae).normalize());
            ((lt = zn > -0.26 ? je : 0),
              (jt = Ce((0.64 - zn) / 0.47)),
              w0[2].set(...Jn.copy(ae).addScaledVector(be, 0.004), 0.022 * jt));
          }),
        W1(C, N.target, Z, lt, me.uniforms.uBall.value, P0)
      );
    },
    V1 = [
      "head",
      "hips",
      "left_hand",
      "right_hand",
      "left_foot",
      "right_foot",
    ].map((C) => _.index[C]),
    En = [!1, !1],
    Hn = [!1, !1];
  function ks(C, N) {
    let Z = N ? Lt.box.B : Lt.box.A;
    if (!Z) {
      En[N] = Hn[N] = !1;
      return;
    }
    let w0 = Z[3] * m.getPixelRatio(),
      h0 =
        Math.min(
          ...V1.map((lt) => Jn.fromArray(_.pos[lt]).distanceTo(C.position)),
        ) - 0.15,
      P0 = (2 * h0) / (C.projectionMatrix.elements[5] * w0);
    ((En[N] = P0 > (En[N] ? 75e-5 : 85e-5)),
      (Hn[N] = P0 > (Hn[N] ? 0.0015 : 0.0016)));
  }
  let As = we() && !!i.low;
  function j1(C, N) {
    W.behind(C, G.mesh.visible ? G.uniforms.uWall.value : null);
    let Z = En[N]
      ? [
          [S0, "bodyFar"],
          [Yt[1], "faceFar"],
          [fn(), "earFar"],
        ]
          .filter((w0) => w0[0])
          .map(([w0, h0]) => {
            let P0 = w0.geometry;
            return ((w0.geometry = C0(w0, h0)), [w0, P0]);
          })
      : [];
    m.render(v, C);
    for (let [w0, h0] of Z) w0.geometry = h0;
  }
  function bo() {
    (oe?.update(),
      Ve(),
      S.group.updateMatrixWorld(),
      $e.fromArray(_.pos[_.index.head]),
      (Y.position.x = _.pos[0][0]),
      (Y.position.z = _.pos[0][2]));
    let C;
    (ks(w, 0),
      Lt.on && ks(Lt.camera, 1),
      _.low &&
        _.use(ut() && En[0] && (!Lt.on || En[1])) &&
        (H.update(), F0(kt.skin)));
    let N = As && Hn[0] && (!Lt.on || Hn[1]),
      Z = (h0, P0) => (h0 ? [...Bt.wo(h0), ...Zn()] : un(P0)),
      w0 = (h0) => {
        Y0 &&
          C !== h0 &&
          (t0.hair(h0 !== "bones" && _0.object.visible ? _0 : null),
          t0.draw(
            Z(h0, N),
            St,
            _.pos[0],
            1.3,
            ke.object.visible ? ke.solid : null,
            !h0,
          ),
          (C = h0));
      };
    (me.begin(l0 * pe),
      Lt.render((h0) => {
        (O0(h0),
          me.hair((_0.object.visible && _0.Tn) || null, Ze.wisp()),
          me.ball(
            0,
            $0.skull,
            [0, 1.559, 0.031],
            _0.object.visible && [0.0885, 0.0975, 0.109],
          ),
          me.ball(
            1,
            $0.skull,
            [0.001, 1.5136, -0.068],
            _0 === H0.tied && _0.object.visible && [0.0345, 0.0358, 0.0253],
          ));
        let [P0, lt] = h0 ? [Lt.camera, Lt.z0] : [w, g];
        (p.far(P0.position.distanceTo(lt.target)),
          (ke.glass = (h0 ? Lt.Lt : Ae).veil),
          w0(kt.now[h0] ?? null),
          e0.render(
            Z(kt.now[h0], As && Hn[h0]),
            P0,
            h0 ? Lt.box.B : Lt.box.A,
            h0,
            { shadow: Y0, ground: ke.object.visible ? [Y, ke.solid] : [Y] },
          ));
        let [gt, jt] =
            me.on &&
            (!kt.now[h0] || (xe.same && kt.now[h0] === "muscles")) &&
            !j0?.kind
              ? N1(P0, lt, h0)
              : [0, 1],
          qt = jt * (ke.object.visible ? 1 - Ce((gt - 1.3) / 0.8) : 1);
        G.lens(gt ? qt * me.radius(P0) : 0, gt);
        let Qt = me.open(h0 ? Lt.box.B : Lt.box.A, h0);
        (j1(P0, h0),
          Qt && !gt && me.plain(h0),
          Qt &&
            gt &&
            me.render(P0, h0, {
              focus: gt,
              lens: qt,
              bare:
                G.mesh.visible && !G.uniforms.uL.value.x && !ke.object.visible,
              me: 0.3 + 0.7 * Ce((gt * fs(P0) - 1) / 1.5),
              target: lt.target,
              gloss: G.look && !ke.object.visible ? G.uniforms.uL.value.y : 0,
              still: Lt.paused,
            }),
          e0.off());
      }),
      Ao.on && Ao.draw());
  }
  function ia() {
    let C = m.render;
    m.render = (N, Z) =>
      m.compile(
        { traverse: (w0) => N.traverseVisible(w0), traverseVisible() {} },
        Z,
        N,
      );
    try {
      bo();
    } finally {
      m.render = C;
    }
  }
  function G1() {
    let C = [...V0, ke.object, Ze.group].filter((Z) => !Z.visible),
      N = [e0.on, me.on];
    for (let Z of C) Z.visible = !0;
    try {
      (C.includes(Ze.group) && Ze.fade(0.5),
        ia(),
        C.includes(Ze.group) && Ze.fade(1),
        me.on && (me.ready(), (e0.on = me.on = !1)),
        ia());
    } finally {
      [e0.on, me.on] = N;
      for (let Z of C) Z.visible = !1;
    }
  }
  let K1 = async () => {
      for (let C = 0; C < 60 && !m.info.programs.every((N) => N.isReady()); C++)
        await new Promise((N) => setTimeout(N, 50));
      for (let C of [...m.info.programs])
        !zs.has(C) &&
          C.isReady() &&
          (C.getUniforms(),
          C.getAttributes(),
          zs.add(C),
          await new Promise((N) => setTimeout(N, 4)));
    },
    zs = new WeakSet(),
    Mo = { top: 2.234, reach: 1.184 };
  for (let C of Object.values(f))
    !C.stage &&
      !C.line &&
      ((Mo.top = Math.max(Mo.top, C.top)),
      (Mo.reach = Math.max(Mo.reach, C.reach)));
  let Fs = { b: ["", "face/"] },
    la = "b",
    to = "b";
  async function du(C) {
    if (!Fs[C] || C === to) return;
    if (((to = C), C === la)) {
      ((Dn.textContent = ""), Je());
      return;
    }
    Je();
    let N = (Z) => {
      to === C &&
        (Dn.textContent =
          Z === void 0 ? "" : `Loading face ${(Z / 1e6).toFixed(1)} MB`);
    };
    try {
      N(0);
      let Z = await ss(Fs[C][1], G0, N);
      if (to !== C) {
        is(Z);
        return;
      }
      (u0(Z),
        (la = C),
        await Mt(),
        At(),
        _.matrices(),
        _.correct(),
        _.skinAll(),
        vt(),
        bo());
    } catch (Z) {
      throw (to === C && (to = la), Z);
    } finally {
      (N(), Je());
    }
  }
  let Os = [],
    ke = M1({ THREE: G0, scene: v, occ: W, near: o0 }),
    Ss = {
      body: _,
      motion: I,
      height: _.J[_.index.head][1] + 0.027,
      room: Mo,
      stage: ke,
      close: [...lr, "neck"],
    },
    Ae = cr({ ...Ss, THREE: G0, camera: w, z0: g, pe: m.domElement }),
    he = A1({
      motion: I,
      clips: f,
      stage: ke,
      Lt: Ae,
      uo: !Os.includes("act-drop"),
    }),
    Ze = q1({
      THREE: G0,
      scene: v,
      body: _,
      motion: I,
      clips: f,
      lit: [{ near: o0, use: p.use }, xe],
    }),
    _s = Ae.fo,
    ko = (C, N, Z) => {
      (Lt.view(C, N, Z), Je());
    },
    T1 = k1({ body: _, stage: ke }),
    Lt = y1({
      THREE: G0,
      stage: Le,
      renderer: m,
      scene: v,
      Lt: Ae,
      _t: Ss,
      lamp: () => {
        st += Math.PI / 2;
      },
    }),
    Ao = D1({
      THREE: G0,
      stage: Le,
      pe: m.domElement,
      camera: w,
      z0: g,
      body: _,
      motion: I,
      open: () => !j0?.kind,
    }),
    Ls = 70,
    R1 = (C, N) =>
      C > 600
        ? N
        : Math.min(N, Math.max((N - Ls) / 0.936, 2 * (N - Ls) - 1.406 * C)),
    X1 = new G0.Vector2(),
    An = () => {
      if (j0?.size()) return;
      let C = Le.clientWidth,
        N = Math.max(1, Le.clientHeight),
        Z = C < 900,
        w0 = kt.deep ? Bt.foot() : 0;
      Ut.style.bottom = w0 && Z ? w0 + 8 + "px" : "";
      let h0 = document.documentElement,
        P0 = Math.max(C, h0.clientWidth),
        lt = Math.max(N, h0.clientHeight),
        gt = m.getSize(X1);
      ((gt.x !== P0 || gt.y !== lt) && m.setSize(P0, lt, !1),
        Object.assign(m.domElement.style, {
          width: P0 + "px",
          height: lt + "px",
        }));
      let [, , jt, qt] = Lt.layout(C, N, P0 - C, lt - N),
        { A: Qt, B: ae, b: be } = Lt.box,
        je = Us(C, N);
      ((g.box = [Qt[2] / P0, Qt[3] / lt]),
        Ae.fill(
          jt,
          Lt.on
            ? qt < N
              ? qt
              : qt - w0
            : Math.max(1, Z && w0 ? N - w0 : R1(C, N)),
          Qt[2],
          Qt[3],
          je[0],
        ),
        be && Lt.Lt.fill(be[2], be[3], ae[2], ae[3], je[1]));
    },
    Cs = [],
    ca = (C, N) => {
      (C?.classList.toggle("inside", N), C?.classList.toggle("day", !N));
    };
  function Us(C = Le.clientWidth, N = Math.max(1, Le.clientHeight)) {
    let { a: Z, b: w0 } = Lt.box,
      h0 = kt.now,
      P0 = !!h0.at(-1),
      lt = w0 && w0[0] > 0;
    (document.body.classList.toggle("inside", P0),
      ca(Le.querySelector("header"), !!h0[0]),
      ca(ee("credit"), !!h0[0]),
      ca(ee("stat"), lt ? P0 : !!h0[0]),
      Cs.forEach((qt, Qt) => {
        let ae = Qt ? w0 : Z;
        if (((qt.hidden = !ae), !ae)) return;
        ca(qt, !!h0[Qt]);
        let be = N - ae[1] - ae[3] + 10;
        ((qt.style.right =
          C -
          ae[0] -
          ae[2] +
          (be > 20 && be < ee("tools").offsetHeight + 60 ? 64 : 12) +
          "px"),
          (qt.style.bottom = be + "px"));
      }));
    let gt = [0, 0],
      jt = h0.indexOf("muscles");
    if (Bt) {
      let qt = w0 && !lt && !h0.includes(null),
        Qt = qt ? [0, 0, C, N] : jt > 0 ? w0 : Z,
        ae = Le.querySelector("header"),
        be = Bt.meter.fit(
          Qt,
          Qt[0] + Qt[1] || C <= 600 ? 12 : ae.offsetTop + ae.offsetHeight + 12,
          Qt[2] === C && Qt[1] + Qt[3] === N ? Bt.foot() : 10,
        );
      if (be)
        for (let je of qt ? [0, 1] : [jt]) {
          let [, , zn, da] = je ? w0 : Z;
          gt[je] = Math.min(Math.max(0.5 * da - zn + 2 * be, 0), be);
        }
      (Le.style.setProperty("--list", be + "px"),
        document.body.classList.toggle("listed", be > 0 && !(Qt[0] + Qt[1])));
    }
    return gt;
  }
  (new ResizeObserver(() => {
    (An(), I0 && (j0.kind ? j0.draw() : bo()));
  }).observe(Le),
    An(),
    (j0 = B1({
      THREE: G0,
      stage: Le,
      renderer: m,
      film: me,
      scene: v,
      room: p,
      grid: k,
      light: Me,
      Wo: () => I,
      body: _,
      step: J0,
      jo: () => {
        (($0.time += pe), I.step(pe));
      },
      Ke: Ve,
      reset: () => {
        $0.reset = !0;
      },
      foot: () => (kt.deep ? Bt.foot() : 0),
    })));
  function qs() {
    j0.kind &&
      (j0.close(), document.body.classList.remove("cmp"), An(), ko(Ae.now));
  }
  let xu = (C) => {
      let N = j0.kind === C;
      if ((no(), !N)) {
        he.clear();
        for (let Z in Nt) Nt[Z] = 0;
        ((I.Z.curl = 0), document.body.classList.add("cmp"), j0.open(C));
      }
    },
    eo = matchMedia("(max-width:940px)"),
    Y1 = () =>
      eo.matches
        ? `Muscles. Tendons. Physics.
No motion capture playback.`
        : "",
    mn = (C, N, Z, w0) => {
      let h0 = document.createElement("button");
      if (
        ((h0.id = C + "-" + N),
        (h0.textContent = Z),
        Z.length > 11 && Z.includes(" "))
      ) {
        let P0 = document.createElement("span"),
          lt = Z.lastIndexOf(" ");
        ((P0.className = "line"),
          (P0.textContent = Z.slice(0, lt)),
          h0.replaceChildren(P0, Z.slice(lt)));
      }
      ((h0.hidden = Os.includes(h0.id)),
        (h0.onclick = () => {
          (w0(), Je());
        }),
        ee(C).append(h0));
    },
    pn = (C, N) => ee(C)?.setAttribute("aria-pressed", !!N),
    no = qs,
    Ds = (C) => () => {
      no();
      let N = I.Z[C] ? 0 : 1;
      (N && (C === "squat" || (he.now && he.now !== "walk")) && he.tt(null),
        N && (I.Z[C === "squat" ? "raise" : "squat"] = 0),
        (I.Z[C] = N));
    },
    Is = (C) => () => {
      let N = ze.on;
      (ze.Ft(),
        no(),
        (I.talk = !1),
        !(N && he.now === C) && he.tt(he.now === C ? null : C));
    },
    ze = n1({
      acts: he,
      Lt: Ae,
      motion: I,
      view: ko,
      press: () => Je(),
      ready: () => {
        (no(),
          (Ao.on = !1),
          (I.talk = !1),
          (I.Z.squat = I.Z.raise = 0),
          Lt.on && (Lt.split(!1, he.now), syncAnatomyLayers(), An()));
      },
      stand: () => he.tt(null),
    }),
    oo = createMusicControl({ auto: ze });
  for (let C of [m.domElement, Lt.el]) {
    for (let Z of ["wheel", "gesturestart"])
      C.addEventListener(Z, () => ze.Ft(), { capture: !0, passive: !0 });
    let N = null;
    (C.addEventListener(
      "pointerdown",
      (Z) => {
        (N && !Z.isPrimary && ze.Ft(), (N = [Z.clientX, Z.clientY]));
      },
      !0,
    ),
      C.addEventListener(
        "pointermove",
        (Z) => {
          N &&
            Z.buttons &&
            Math.hypot(Z.clientX - N[0], Z.clientY - N[1]) > 6 &&
            ze.Ft();
        },
        !0,
      ));
  }
  m.domElement.addEventListener(
    "keydown",
    (C) => {
      /^(Arrow|[-+=_0]$)/.test(C.key) && ze.Ft();
    },
    !0,
  );
  for (let C of ["act", "cam", "view", "close", "load"])
    ee(C).addEventListener(
      "click",
      (N) => {
        let Z = N.target.closest("button");
        Z && ze.Ft(Z.id === "act-raise");
      },
      !0,
    );
  for (let [C, { name: N }] of Object.entries(hr)) mn("go", C, N, Is(C));
  (mn("go", "auto", "Auto", () => (ze.on ? ze.stop() : ze.start())),
    mn("act", "raise", "Arms up", Ds("raise")),
    mn("act", "squat", "Squat", Ds("squat")));
  for (let [C, { name: N }] of Object.entries(cn))
    he.has(C) && mn("act", C, N, Is(C));
  let $s = he.Ct("both");
  for (let C of $s)
    mn("load", C, C + " kg", () => {
      he.kg = C;
    });
  for (let [C, N] of [
    ["follow", "Follow"],
    ["orbit", "Orbit"],
  ])
    mn("cam", C, N, () => {
      (no(), he.camera("follow"), (Ae.spin = C === "orbit"));
    });
  mn("cam", "split", "2 views", () => {
    (no(),
      Lt.split(!Lt.on, he.now),
      Lt.on && (kt.tt[1] = kt.tt[0]),
      syncAnatomyLayers(),
      An());
  });
  for (let C of [...g1, ...lr])
    C !== "face" &&
      mn("view", C, _s[C].name, () => {
        (qs(), ko(C, 0.8));
      });
  ee("close").append(...lr.map((C) => ee("view-" + C)).filter(Boolean));
  let Bs = [
    ["inside", "muscles", "Muscles"],
    ["skel", "bones", "Bones"],
  ];
  for (let C of [0, 1]) {
    let N = document.createElement("div");
    ((N.className = "peek"),
      N.setAttribute("role", "group"),
      N.setAttribute(
        "aria-label",
        C ? "Look inside, second view" : "Look inside",
      ),
      Le.append(N),
      Cs.push(N));
    for (let [Z, w0, h0] of Bs) {
      let P0 = document.createElement("button");
      ((P0.id = "look-" + Z + (C ? "-2" : "")),
        (P0.textContent = h0),
        (P0.onclick = () =>
          toggleAnatomyLayer(w0, C).catch((lt) => {
            (console.error(lt),
              (Dn.textContent = `Could not load the ${w0} (${lt.message})`));
          })),
        N.append(P0));
    }
  }
  Us();
  function Je() {
    for (let C in hr) pn("go-" + C, C === he.now && !ze.on);
    pn("go-auto", ze.on);
    for (let C in cn) pn("act-" + C, C === he.now);
    ee("see").textContent = Ao.on ? Ao.hint : Y1();
    for (let C of ["squat", "raise"]) pn("act-" + C, !j0.kind && I.Z[C]);
    ee("load").hidden = !!j0.kind || !cn[he.now]?.Ct;
    for (let C of $s) pn("load-" + C, C === he.kg);
    for (let C of ["follow", "orbit"])
      pn("cam-" + C, C === (Ae.spin ? "orbit" : Ae.mode));
    for (let C in _s)
      pn("view-" + C, C === Ae.now || (Lt.on && C === Lt.Lt.now));
    pn("cam-split", Lt.on);
    for (let C of [0, 1])
      for (let [N, Z] of Bs) pn("look-" + N + (C ? "-2" : ""), kt.tt[C] === Z);
  }
  let Ps = new G0.Raycaster();
  for (let [C, N, Z] of [
    [m.domElement, w, !0],
    [Lt.el, Lt.camera, !1],
  ]) {
    let w0 = null;
    (C.addEventListener("pointerdown", (h0) => {
      w0 =
        h0.isPrimary && !h0.button && !h0.shiftKey
          ? [h0.clientX, h0.clientY, performance.now()]
          : null;
    }),
      C.addEventListener("pointerup", (h0) => {
        if (
          !w0 ||
          Math.hypot(h0.clientX - w0[0], h0.clientY - w0[1]) > 6 ||
          performance.now() - w0[2] > 500 ||
          (we() && oo.opened(h0))
        )
          return;
        let P0 = C.getBoundingClientRect(),
          [lt, gt] = Z
            ? g.box
            : [Lt.box.B[2] / Lt.box.b[2], Lt.box.B[3] / Lt.box.b[3]];
        Ps.setFromCamera(
          new G0.Vector2(
            ((h0.clientX - P0.left) / (P0.width * lt)) * 2 - 1,
            1 - ((h0.clientY - P0.top) / (P0.height * gt)) * 2,
          ),
          N,
        );
        let jt = !j0.kind && Ae.tt(Ps.ray);
        if (jt) {
          (ze.Ft(), ko(jt.k, 0.8, { keep: !Lt.on || !Z, near: jt.near }));
          return;
        }
      }));
  }
  let Ws = -9,
    pr = ee("soft-more"),
    ha = (
      C,
      N,
      Z,
      w0,
      h0,
      P0,
      lt,
      gt = (qt) => {
        let Qt = 2 ** qt;
        return (i.soft.set({ [C]: Qt }), Qt);
      },
      jt = () => i.soft.Bt(0.4),
    ) => {
      let qt = document.createElement("label"),
        Qt = document.createElement("span"),
        ae = document.createElement("input"),
        be = (yr) => {
          let Hs = document.createElement("small");
          return ((Hs.textContent = yr), Hs);
        };
      ((Qt.textContent = N),
        Object.assign(ae, {
          type: "range",
          min: Z,
          max: w0,
          step: (w0 - Z) / 20,
          value: h0,
          id: "soft-" + C,
        }),
        qt.append(Qt, ...(P0 ? [be(P0), ae, be(lt)] : [ae])));
      let je = () => {
        ae.setAttribute("aria-valuetext", gt(+ae.value).toFixed(1) + " times");
      };
      je();
      let zn = null,
        da = (yr) => {
          I.busy ||
            j0.kind ||
            $0.time - Ws <= yr ||
            ((Ws = $0.time), (zn = ae.value), jt());
        };
      ((ae.oninput = () => {
        (je(), da(0.9));
      }),
        (ae.onchange = () => {
          (zn !== ae.value && da(-1), (zn = null));
        }),
        P0 ? pr.before(qt) : ee("parts").append(qt));
    };
  (ha("soft", "Softness", -1, 2, -0.25, "Firm", "Soft"),
    ha(
      "calm",
      "Settle time",
      -2,
      3,
      -0.75,
      "Short",
      "Long",
      (C) => (i.soft.set({ calm: 2 ** -C }), 2 ** C),
      () => i.soft.Bt(0.8),
    ),
    ha(
      "muscle",
      "Muscle",
      0,
      3,
      0.45,
      "Less",
      "More",
      (C) => (_.effort.gain = C),
      () => _.effort.show(),
    ));
  for (let [C, N] of [
    ["arm", "Upper arms"],
    ["chest", "Chest"],
    ["hip", "Hips"],
    ["thigh", "Thighs"],
    ["calf", "Calves"],
  ])
    ha(C, N, -1, 1, 0);
  let fa = ee("hips"),
    ao = fa.querySelector("input"),
    Q1 = () => !j0.kind && (he.now ? he.now === "walk" : I.mode === "walk"),
    Ns = null;
  ((fa.hidden = I.Ut === void 0),
    fa.hidden || (I.Ut = +ao.value),
    (ao.oninput = () => {
      ((I.Ut = +ao.value),
        ao.setAttribute(
          "aria-valuetext",
          Math.round(ao.value * 100) + " percent",
        ));
    }));
  let Z1 = () => {
    let C = Q1();
    C !== Ns && ((Ns = C), (ao.disabled = !C), fa.classList.toggle("off", !C));
  };
  pr.onclick = () => {
    let C = ee("parts").hidden;
    ((ee("parts").hidden = !C), pr.setAttribute("aria-expanded", C));
  };
  let Vs = () => document.body.classList.add("used");
  (addEventListener("pointerdown", Vs, { once: !0 }), setTimeout(Vs, 8e3));
  let js = ["act", "cam", "soft", "credits"],
    Gs = (C) => {
      for (let N of js)
        (ee("tab-" + N).setAttribute("aria-selected", N === C),
          ee("pane-" + N).classList.toggle("on", N === C));
      C === "credits" && (ee("credits").open = !0);
    };
  for (let C of js) ee("tab-" + C).onclick = () => Gs(C);
  Gs("act");
  {
    let C = ee("credits"),
      N = ee("bar"),
      Z = (h0) =>
        N.scrollTo({
          top: h0,
          behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
            ? "auto"
            : "smooth",
        }),
      w0 = 0;
    C.addEventListener("toggle", () => {
      eo.matches ||
        (C.open
          ? ((w0 = N.scrollTop),
            Z(
              w0 +
                C.getBoundingClientRect().top -
                N.getBoundingClientRect().top -
                8,
            ))
          : Z(w0));
    });
  }
  let Ks = () => {
    ((eo.matches ? Le : ee("act").parentNode).append(ee("note")), Je());
  };
  (eo.addEventListener("change", Ks), Ks());
  for (let C of ["pane-act", "act", "pane-cam"]) {
    let N = ee(C);
    (N.addEventListener(
      "wheel",
      (Z) => {
        !eo.matches ||
          Math.abs(Z.deltaX) > Math.abs(Z.deltaY) ||
          N.scrollWidth <= N.clientWidth ||
          ((N.scrollLeft += Z.deltaY), Z.preventDefault());
      },
      { passive: !1 },
    ),
      N.addEventListener("click", (Z) => {
        eo.matches &&
          Z.target.closest(".g button")?.scrollIntoView({
            inline: "center",
            block: "nearest",
            behavior: "smooth",
          });
      }));
  }
  (ko("full"),
    _.fk(),
    J0(),
    vt(),
    W.Wn(d0.geometry),
    ia(),
    bo(),
    (I0 = !0),
    (Dn.textContent = ""),
    Je());
  let J1 = (C) => {
      (console.error(C),
        he.clear(),
        I.reset(),
        ($0.reset = !0),
        (M0 = 0),
        Je());
    },
    Ts = !0,
    ua = performance.now(),
    Rs = 0,
    dr = 0,
    vr = new G0.Vector2(),
    ma = new ti(ua, pe),
    E1 = 8,
    xr = 3,
    pa = 0,
    Ee = new Xa((C, N, Z) => {
      ((A0 = N.zt),
        (xr = N.zt && !we() ? 2 : Z + 1),
        (ma.every = we() ? Z : 1));
      let w0 = we() && C === ln[Ra] ? 2 : C.film;
      ((e0.on = me.on = le.film ? w0 > 0 : C.near),
        (me.light = w0 === 1),
        we() && (me.Ve = me.can && me.on),
        (Y0 = C.h0));
      for (let P0 of Object.values(H0)) P0.ce(C.hair);
      m0.Jt(N.cloth);
      let h0 = Math.min(devicePixelRatio, C.dots);
      m.getPixelRatio() !== h0 && (m.setPixelRatio(h0), An());
    });
  An();
  let gr = 90,
    Xs = 1 / 0,
    ro = new sr(ee("stat"), m.getContext()),
    zo = h1(),
    H1 = !we(),
    Ys = new Float32Array(6),
    tc = new Float32Array(
      [-2, -1, 0, 1, 2].flatMap((C) =>
        [-2, -1, 0, 1, 2].flatMap((N) => [C, 0, N, C, 1.5, N]),
      ),
    ),
    Qs = 0,
    Zs = 0,
    Fo = !1,
    Js = "";
  for (let C of [
    "pointerdown",
    "pointermove",
    "pointerup",
    "wheel",
    "keydown",
    "input",
    "change",
    "click",
    "resize",
    "focus",
    "visibilitychange",
  ])
    addEventListener(
      C,
      (N) => {
        (C !== "pointermove" || N.buttons) && (Qs = performance.now() + 1500);
      },
      { capture: !0, passive: !0 },
    );
  let ec = () => {
    let C = _.pos[_.index.head],
      N = 0.012 * (I.eye[0] + Wt.T0),
      Z = 0.012 * (I.eye[1] + Wt.v0),
      { A: w0, B: h0 } = Lt.box;
    return (
      Ys.set([C[0] + N, C[1] + Z, C[2], C[0], C[1] + Z, C[2] + N]),
      zo.It(
        [[w, w0[2], w0[3]], ...(h0 ? [[Lt.camera, h0[2], h0[3]]] : [])],
        [
          [_.kt, 53],
          [$0.cloth, 29],
          [_0.tail.x, 3],
          [Ys, 1],
          [tc, 1],
        ],
      )
    );
  };
  // Advance simulation state and render one animation frame.
  function renderFrame(C) {
    Ts && requestAnimationFrame(renderFrame);
    let N = C - ua,
      Z = performance.now();
    if (j0.kind) {
      (j0.advance() && (X0.send(), vt()),
        O0(),
        j0.draw(),
        ma.next(C),
        (ua = C));
      return;
    }
    ma.max = oo.song ? Math.max(xr, E1) : xr;
    let w0 = ma.next(C);
    if (!oo.pull) pa = 0;
    else if (w0) {
      pa += (oo.pull * w0) / 4;
      let qt = Math.trunc(pa);
      ((pa -= qt), (w0 += qt));
    }
    dr++;
    let h0 = m.domElement,
      P0 = h0.width === vr.x && h0.height === vr.y;
    if (!w0 && P0) return;
    (vr.set(h0.width, h0.height),
      Ee.scene(
        (Lt.on ? "2" : "1") +
          (kt.deep ? kt.now.map((qt) => qt ?? "skin").join() : ""),
      ));
    let lt = dr >= N / 17.5;
    ((dr = 0),
      Ee.se && C > Xs && (Ee.se = !1),
      !Fo && Ee.add(N, Rs, lt) && ro.show(Ee),
      Z1());
    let gt = Lt.steps(w0);
    try {
      for (let qt = 1; qt <= gt; qt++)
        (J0(qt === gt),
          ze.step(pe, Lt.rate),
          Ae.update(pe, Ae.held ? N / 1e3 / gt : pe),
          Lt.update(pe, N / 1e3 / gt));
      X0.send();
    } catch (qt) {
      J1(qt);
    }
    (ne.step(st, Math.min(N, 100) / 1e3),
      gt ||
        (ze.step(0, Lt.rate),
        Ae.update(0, ze.on && !Ae.held ? 0 : N / 1e3),
        Lt.update(0, N / 1e3)),
      oo.follow(),
      (ua = C),
      (Fo = Lt.paused || (H1 && Ee.G0 > 5 && !Ee.due && I.idle && !he.now)));
    let jt = [
      kt.now,
      la,
      Lt.on,
      _0.object.visible,
      ke.object.visible,
      Ze.group.visible,
    ].join();
    if (Fo) {
      let qt = ec();
      if (
        P0 &&
        !gr &&
        jt === Js &&
        Math.abs(ne.v) < 0.001 &&
        (Lt.paused
          ? qt < 0.05 && C > Qs && C - Zs < 1e3 * 0.5
          : zo.held < 1 && zo.small(qt))
      ) {
        zo.skip();
        return;
      }
      vt();
    } else gt && vt();
    if (
      (gr && !--gr && (G1(), (Xs = C + 4e3)),
      ro.begin(),
      bo(),
      ro.end(),
      zo.co(Fo),
      (Zs = C),
      (Js = jt),
      (Rs = performance.now() - Z),
      Fo)
    ) {
      let qt = Lt.paused ? "Paused" : "Resting";
      ro.still !== qt && ro.show(Ee, qt);
    } else ro.still = "";
  }
  ((r = () => {
    Ts = !1;
  }),
    (le.film = en.on && (we() ? en.phone > 0 : en.steady)),
    (oe = dl({
      THREE: G0,
      back: G,
      film: me,
      fine: e0,
      ground: Y,
      inner: xe,
      lamp: t0,
      occ: W,
      renderer: m,
      room: p,
      sun: ne,
    })),
    oe.set(we() && en.on && en.phone < 2 ? { ...Hr, blur: 0, dim: 0 } : Hr),
    le.film && Ee.apply(),
    clearInterval(s));
  let nc = () => {
    (document.body.classList.remove("wait"),
      setTimeout(() => ee("poster")?.remove(), 1200));
  };
  {
    let C = () => document.body.classList.toggle("clean"),
      N = [];
    (addEventListener("keydown", (Z) => {
      Z.code === "KeyH" &&
        !Z.repeat &&
        !Z.ctrlKey &&
        !Z.metaKey &&
        !Z.altKey &&
        C();
    }),
      Le.addEventListener(
        "pointerdown",
        (Z) => {
          let w0 = Le.getBoundingClientRect(),
            h0 = performance.now();
          ((N =
            Z.clientX - w0.left < 300 && Z.clientY - w0.top < 64
              ? [...N.filter((P0) => h0 - P0 < 900), h0]
              : []),
            N.length > 2 && ((N = []), C()));
        },
        { passive: !0 },
      ));
  }
  (document.body.classList.add("come"),
    X0.start().catch((C) => X0.stop(String(C))),
    requestAnimationFrame(renderFrame),
    requestAnimationFrame(() => requestAnimationFrame(nc)),
    location.hash !== "#still" && (ze.open(), oo.begin()));
}
startApplication().catch((r) => {
  console.error(r);
  let t = r?.message ?? "";
  halt(
    !t || /fetch|network|load failed/i.test(t)
      ? "Could not load the page. Check the connection."
      : `Could not start (${t}).`,
  );
});
