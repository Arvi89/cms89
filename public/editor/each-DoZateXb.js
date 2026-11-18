import { B as H, x as j, aG as Z, g as D, K as U, M as ee, aH as S, ac as L, aI as ne, ae as re, a0 as fe, ak as ae, aJ as q, aK as ie, aL as le, aM as ue, S as X, aN as oe, Y as se, a9 as $, ab as y, aO as O, J as ve, aP as de, aQ as ce, aR as pe, ad as te, aa as ge, aS as he } from "./main-BEQVKXdx.js";
function Se(e, r) {
  return r;
}
function _e(e, r, u) {
  for (var s = [], v = r.length, i, o = r.length, d = 0; d < v; d++) {
    let E = r[d];
    y(
      E,
      () => {
        if (i) {
          if (i.pending.delete(E), i.done.add(E), i.pending.size === 0) {
            var p = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            B(e, q(i.done)), p.delete(i), p.size === 0 && (e.outrogroups = null);
          }
        } else
          o -= 1;
      },
      !1
    );
  }
  if (o === 0) {
    var a = s.length === 0 && u !== null && e.pending.size === 0;
    if (a) {
      var c = (
        /** @type {Element} */
        u
      ), f = (
        /** @type {Element} */
        c.parentNode
      );
      pe(f), f.append(c), e.items.clear();
    }
    B(e, r, !a);
  } else
    i = {
      pending: new Set(r),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(i);
}
function B(e, r, u = !0) {
  var s;
  if (e.pending.size > 0) {
    s = /* @__PURE__ */ new Set();
    for (const o of e.pending.values())
      for (const d of o)
        s.add(
          /** @type {EachItem} */
          e.items.get(d).e
        );
  }
  for (var v = 0; v < r.length; v++) {
    var i = r[v];
    if (s != null && s.has(i)) {
      i.f |= S;
      const o = document.createDocumentFragment();
      te(i, o);
    } else
      ge(r[v], u);
  }
}
var W;
function Ce(e, r, u, s, v, i = null) {
  var o = e, d = /* @__PURE__ */ new Map(), a = (r & Z) !== 0;
  if (a) {
    var c = (
      /** @type {Element} */
      e
    );
    o = c.appendChild(H());
  }
  var f = null, E = fe(() => {
    var g = u();
    return (
      /** @type {V[]} */
      ae(g) ? g : g == null ? [] : q(g)
    );
  }), p = /* @__PURE__ */ new Map(), t = !0;
  function T(g) {
    if ((l.effect.f & se) === 0) {
      l.pending.delete(g);
      var w = D(E);
      l.fallback = f, Ee(l, w, o, r, s), f !== null && (w.length === 0 ? (f.f & S) === 0 ? $(f) : (f.f ^= S, R(f, null, o)) : y(f, () => {
        f = null;
      }));
    }
  }
  function k(g) {
    l.pending.delete(g);
  }
  var n = j(() => {
    for (var g = (
      /** @type {V[]} */
      D(E)
    ), w = g.length, h = /* @__PURE__ */ new Set(), C = (
      /** @type {Batch} */
      ee
    ), M = re(), _ = 0; _ < w; _ += 1) {
      var x = g[_], b = s(x, _), m = t ? null : d.get(b);
      m ? (m.v && U(m.v, x), m.i && U(m.i, _), M && C.unskip_effect(m.e)) : (m = me(
        d,
        t ? o : W ?? (W = H()),
        x,
        b,
        _,
        v,
        r,
        u
      ), t || (m.e.f |= S), d.set(b, m)), h.add(b);
    }
    if (w === 0 && i && !f && (t ? f = L(() => i(o)) : (f = L(() => i(W ?? (W = H()))), f.f |= S)), w > h.size && ne(), !t)
      if (p.set(C, h), M) {
        for (const [z, F] of d)
          h.has(z) || C.skip_effect(F.e);
        C.oncommit(T), C.ondiscard(k);
      } else
        T(C);
    D(E);
  }), l = { effect: n, items: d, pending: p, outrogroups: null, fallback: f };
  t = !1;
}
function N(e) {
  for (; e !== null && (e.f & de) === 0; )
    e = e.next;
  return e;
}
function Ee(e, r, u, s, v) {
  var m, z, F, J, K, V, Y, G, P;
  var i = (s & ce) !== 0, o = r.length, d = e.items, a = N(e.effect.first), c, f = null, E, p = [], t = [], T, k, n, l;
  if (i)
    for (l = 0; l < o; l += 1)
      T = r[l], k = v(T, l), n = /** @type {EachItem} */
      d.get(k).e, (n.f & S) === 0 && ((z = (m = n.nodes) == null ? void 0 : m.a) == null || z.measure(), (E ?? (E = /* @__PURE__ */ new Set())).add(n));
  for (l = 0; l < o; l += 1) {
    if (T = r[l], k = v(T, l), n = /** @type {EachItem} */
    d.get(k).e, e.outrogroups !== null)
      for (const A of e.outrogroups)
        A.pending.delete(n), A.done.delete(n);
    if ((n.f & O) !== 0 && ($(n), i && ((J = (F = n.nodes) == null ? void 0 : F.a) == null || J.unfix(), (E ?? (E = /* @__PURE__ */ new Set())).delete(n))), (n.f & S) !== 0)
      if (n.f ^= S, n === a)
        R(n, null, u);
      else {
        var g = f ? f.next : a;
        n === e.effect.last && (e.effect.last = n.prev), n.prev && (n.prev.next = n.next), n.next && (n.next.prev = n.prev), I(e, f, n), I(e, n, g), R(n, g, u), f = n, p = [], t = [], a = N(f.next);
        continue;
      }
    if (n !== a) {
      if (c !== void 0 && c.has(n)) {
        if (p.length < t.length) {
          var w = t[0], h;
          f = w.prev;
          var C = p[0], M = p[p.length - 1];
          for (h = 0; h < p.length; h += 1)
            R(p[h], w, u);
          for (h = 0; h < t.length; h += 1)
            c.delete(t[h]);
          I(e, C.prev, M.next), I(e, f, C), I(e, M, w), a = w, f = M, l -= 1, p = [], t = [];
        } else
          c.delete(n), R(n, a, u), I(e, n.prev, n.next), I(e, n, f === null ? e.effect.first : f.next), I(e, f, n), f = n;
        continue;
      }
      for (p = [], t = []; a !== null && a !== n; )
        (c ?? (c = /* @__PURE__ */ new Set())).add(a), t.push(a), a = N(a.next);
      if (a === null)
        continue;
    }
    (n.f & S) === 0 && p.push(n), f = n, a = N(n.next);
  }
  if (e.outrogroups !== null) {
    for (const A of e.outrogroups)
      A.pending.size === 0 && (B(e, q(A.done)), (K = e.outrogroups) == null || K.delete(A));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (a !== null || c !== void 0) {
    var _ = [];
    if (c !== void 0)
      for (n of c)
        (n.f & O) === 0 && _.push(n);
    for (; a !== null; )
      (a.f & O) === 0 && a !== e.fallback && _.push(a), a = N(a.next);
    var x = _.length;
    if (x > 0) {
      var b = (s & Z) !== 0 && o === 0 ? u : null;
      if (i) {
        for (l = 0; l < x; l += 1)
          (Y = (V = _[l].nodes) == null ? void 0 : V.a) == null || Y.measure();
        for (l = 0; l < x; l += 1)
          (P = (G = _[l].nodes) == null ? void 0 : G.a) == null || P.fix();
      }
      _e(e, _, b);
    }
  }
  i && ve(() => {
    var A, Q;
    if (E !== void 0)
      for (n of E)
        (Q = (A = n.nodes) == null ? void 0 : A.a) == null || Q.apply();
  });
}
function me(e, r, u, s, v, i, o, d) {
  var a = (o & ie) !== 0 ? (o & le) === 0 ? ue(u, !1, !1) : X(u) : null, c = (o & oe) !== 0 ? X(v) : null;
  return {
    v: a,
    i: c,
    e: L(() => (i(r, a ?? u, c ?? v, d), () => {
      e.delete(s);
    }))
  };
}
function R(e, r, u) {
  if (e.nodes)
    for (var s = e.nodes.start, v = e.nodes.end, i = r && (r.f & S) === 0 ? (
      /** @type {EffectNodes} */
      r.nodes.start
    ) : u; s !== null; ) {
      var o = (
        /** @type {TemplateNode} */
        he(s)
      );
      if (i.before(s), s === v)
        return;
      s = o;
    }
}
function I(e, r, u) {
  r === null ? e.effect.first = u : r.next = u, u === null ? e.effect.last = r : u.prev = r;
}
export {
  Ce as e,
  Se as i
};
