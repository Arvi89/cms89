import { V as Y, W as m, X as B, g as l, m as M, f as $, C as h, Y as x, Z as y, a as C, _ as N, $ as b, a0 as U, a1 as Z, a2 as q, a3 as w, a4 as z } from "./main-C9mseZiA.js";
let c = !1;
function G(e) {
  var a = c;
  try {
    return c = !1, [e(), c];
  } finally {
    c = a;
  }
}
function W(e, a, s, n) {
  var E;
  var L = !0, _ = (s & y) !== 0, P = (s & Z) !== 0, d = (
    /** @type {V} */
    n
  ), g = !0, o = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), I = () => P && L ? (o ?? (o = b(
    /** @type {() => V} */
    n
  )), l(o)) : (g && (g = !1, d = P ? C(
    /** @type {() => V} */
    n
  ) : (
    /** @type {V} */
    n
  )), d);
  let i;
  if (_) {
    var R = w in e || z in e;
    i = ((E = Y(e, a)) == null ? void 0 : E.set) ?? (R && a in e ? (r) => e[a] = r : void 0);
  }
  var t, A = !1;
  _ ? [t, A] = G(() => (
    /** @type {V} */
    e[a]
  )) : t = /** @type {V} */
  e[a], t === void 0 && n !== void 0 && (t = I(), i && (m(), i(t)));
  var f;
  if (f = () => {
    var r = (
      /** @type {V} */
      e[a]
    );
    return r === void 0 ? I() : (g = !0, r);
  }, (s & B) === 0)
    return f;
  if (i) {
    var T = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(r, v) {
        return arguments.length > 0 ? ((!v || T || A) && i(v ? f() : r), r) : f();
      })
    );
  }
  var S = !1, u = ((s & N) !== 0 ? b : U)(() => (S = !1, f()));
  _ && l(u);
  var D = (
    /** @type {Effect} */
    h
  );
  return (
    /** @type {() => V} */
    (function(r, v) {
      if (arguments.length > 0) {
        const O = v ? l(u) : _ ? M(r) : r;
        return $(u, O), S = !0, d !== void 0 && (d = O), r;
      }
      return q && S || (D.f & x) !== 0 ? u.v : l(u);
    })
  );
}
export {
  W as p
};
