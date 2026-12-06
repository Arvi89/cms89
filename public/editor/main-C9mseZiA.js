var ln = Object.defineProperty;
var ur = (e) => {
  throw TypeError(e);
};
var on = (e, t, r) => t in e ? ln(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var R = (e, t, r) => on(e, typeof t != "symbol" ? t + "" : t, r), Ct = (e, t, r) => t.has(e) || ur("Cannot " + r);
var l = (e, t, r) => (Ct(e, t, "read from private field"), r ? r.call(e) : t.get(e)), P = (e, t, r) => t.has(e) ? ur("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), w = (e, t, r, n) => (Ct(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r), v = (e, t, r) => (Ct(e, t, "access private method"), r);
var fn = Array.isArray, un = Array.prototype.indexOf, lt = Array.prototype.includes, cn = Array.from, Er = Object.defineProperty, rt = Object.getOwnPropertyDescriptor, Cs = Object.getOwnPropertyDescriptors, dn = Object.prototype, hn = Array.prototype, _n = Object.getPrototypeOf, cr = Object.isExtensible;
const pn = () => {
};
function Rs(e) {
  return typeof (e == null ? void 0 : e.then) == "function";
}
function vn(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function br() {
  var e, t, r = new Promise((n, s) => {
    e = n, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Ms(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const n of e)
    if (r.push(n), r.length === t) break;
  return r;
}
const N = 2, Ve = 4, Ot = 8, Zt = 1 << 24, X = 16, oe = 32, be = 64, jt = 128, Qt = 256, Q = 512, C = 1024, A = 2048, Y = 4096, K = 8192, U = 16384, ze = 32768, wt = 1 << 25, ot = 65536, Et = 1 << 17, mn = 1 << 18, Je = 1 << 19, gn = 1 << 20, Fs = 1 << 25, bt = 1 << 21, De = 1 << 22, we = 1 << 23, nt = Symbol("$state"), Sr = Symbol("component"), Ns = Symbol("legacy props"), Ds = Symbol(""), yn = Symbol("attributes"), wn = Symbol("class"), En = Symbol("style"), We = Symbol("text"), vt = Symbol("form reset"), dt = new class extends Error {
  constructor() {
    super(...arguments);
    R(this, "name", "StaleReactionError");
    R(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}();
var wr;
const Us = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!((wr = globalThis.document) != null && wr.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
), js = 1, qs = 2, Bs = 4, Gs = 8, Vs = 16, Ys = 1, Hs = 4, zs = 8, Js = 16, Ks = 1, $s = 2, Tr = {}, x = Symbol("uninitialized"), bn = "http://www.w3.org/1999/xhtml", Ws = "http://www.w3.org/2000/svg", Xs = "@attach";
function Sn() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Zs() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Tn() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Pr(e) {
  return e === this.v;
}
function Pn(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ar(e) {
  return !Pn(e, this.v);
}
function An() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Qs(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function kn(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function On() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function In(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function xn() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ei(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Cn() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Rn() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Mn() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Fn() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let q = null;
function Ye(e) {
  q = e;
}
function Nn(e, t = !1, r) {
  q = {
    p: q,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      T
    ),
    l: null
  };
}
function Dn(e) {
  var t = (
    /** @type {ComponentContext} */
    q
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r)
      Jr(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, q = t.p, kr(e);
}
function kr(e = {}) {
  return Er(e, Sr, { value: !0 }), e;
}
function Or() {
  return !0;
}
let Ae = [];
function Ir() {
  var e = Ae;
  Ae = [], vn(e);
}
function _e(e) {
  if (Ae.length === 0 && !st) {
    var t = Ae;
    queueMicrotask(() => {
      t === Ae && Ir();
    });
  }
  Ae.push(e);
}
function Ln() {
  for (; Ae.length > 0; )
    Ir();
}
const Un = -7169;
function O(e, t) {
  e.f = e.f & Un | t;
}
function er(e) {
  (e.f & Q) !== 0 || e.deps === null ? O(e, C) : O(e, Y);
}
function xr(e, t) {
  (e.f & A) !== 0 ? t.set(e, A) : (e.f & Y) !== 0 && t.get(e) !== A && t.set(e, Y), O(e, C);
}
function ti(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, _e(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let dr = !1;
function jn() {
  dr || (dr = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        var t;
        if (!e.defaultPrevented)
          for (
            const r of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            (t = r[vt]) == null || t.call(r);
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ke(e) {
  var t = y, r = T;
  $(null), fe(null);
  try {
    return e();
  } finally {
    $(t), fe(r);
  }
}
function ri(e, t, r, n = r) {
  e.addEventListener(t, () => Ke(r));
  const s = (
    /** @type {any} */
    e[vt]
  );
  s ? e[vt] = () => {
    s(), n(!0);
  } : e[vt] = () => n(!0), jn();
}
function qn(e, t, r, n) {
  const s = tr;
  var i = e.filter((h) => !h.settled), o = t.map(s);
  if (r.length === 0 && i.length === 0) {
    n(o);
    return;
  }
  var u = (
    /** @type {Effect} */
    T
  ), c = Bn(), a = i.length === 1 ? i[0].promise : i.length > 1 ? Promise.all(i.map((h) => h.promise)) : null;
  function f(h) {
    if ((u.f & U) === 0) {
      c();
      try {
        n([...o, ...h]);
      } catch (p) {
        se(p, u);
      }
      St();
    }
  }
  var d = Cr();
  if (r.length === 0) {
    a.then(() => f([])).finally(d);
    return;
  }
  function _() {
    Promise.all(r.map((h) => /* @__PURE__ */ Gn(h))).then(f).catch((h) => se(h, u)).finally(d);
  }
  a ? a.then(() => {
    if ((u.f & U) !== 0) {
      d();
      return;
    }
    c(), _(), St();
  }) : _();
}
function Bn() {
  var e = (
    /** @type {Effect} */
    T
  ), t = y, r = q, n = (
    /** @type {Batch} */
    m
  );
  return function(i = !0) {
    fe(e), $(t), Ye(r), i && (e.f & U) === 0 && (n == null || n.activate(), n == null || n.apply());
  };
}
function St(e = !0) {
  fe(null), $(null), Ye(null), e && (m == null || m.deactivate());
}
function Cr() {
  var e = (
    /** @type {Effect} */
    T
  ), t = e.b, r = (
    /** @type {Batch} */
    m
  ), n = !!(t != null && t.is_rendered());
  return t == null || t.update_pending_count(1, r), r.increment(n, e), () => {
    t == null || t.update_pending_count(-1, r), r.decrement(n, e);
  };
}
// @__NO_SIDE_EFFECTS__
function tr(e) {
  var t = N | A;
  return T !== null && (T.f |= Je), {
    ctx: q,
    deps: null,
    effects: null,
    equals: Pr,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      x
    ),
    wv: 0,
    parent: T,
    ac: null
  };
}
const Xe = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Gn(e, t, r) {
  let n = (
    /** @type {Effect | null} */
    T
  );
  n === null && An();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), i = ht(
    /** @type {V} */
    x
  ), o = !y, u = /* @__PURE__ */ new Set();
  return rs(() => {
    var h, p;
    var c = (
      /** @type {Effect} */
      T
    ), a = br();
    s = a.promise;
    try {
      Promise.resolve(e()).then(a.resolve, (g) => {
        g !== dt && a.reject(g);
      }).finally(St);
    } catch (g) {
      a.reject(g), St();
    }
    var f = (
      /** @type {Batch} */
      m
    );
    if (o) {
      if ((c.f & ze) !== 0)
        var d = Cr();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        (h = n.b) != null && h.is_rendered()
      )
        (p = f.async_deriveds.get(c)) == null || p.reject(Xe);
      else
        for (const g of u.values())
          g.reject(Xe);
      u.add(a), f.async_deriveds.set(c, a);
    }
    const _ = (g, S = void 0) => {
      d == null || d(), u.delete(a), S !== Xe && (f.activate(), S ? (i.f |= we, Pt(i, S)) : ((i.f & we) !== 0 && (i.f ^= we), Pt(i, g)), f.deactivate());
    };
    a.promise.then(_, (g) => _(null, g || "unknown"));
  }), zr(() => {
    for (const c of u)
      c.reject(Xe);
  }), new Promise((c) => {
    function a(f) {
      function d() {
        f === s ? c(i) : a(s);
      }
      f.then(d, d);
    }
    a(s);
  });
}
// @__NO_SIDE_EFFECTS__
function ni(e) {
  const t = /* @__PURE__ */ tr(e);
  return Zr(t), t;
}
// @__NO_SIDE_EFFECTS__
function si(e) {
  const t = /* @__PURE__ */ tr(e);
  return t.equals = Ar, t;
}
function Vn(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      ae(
        /** @type {Effect} */
        t[r]
      );
  }
}
function rr(e) {
  var t, r = T, n = e.parent;
  if (!Se && n !== null && e.v !== x && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (n.f & (U | K)) !== 0)
    return Sn(), e.v;
  fe(n);
  try {
    Vn(e), t = rn(e);
  } finally {
    fe(r);
  }
  return t;
}
function Rr(e) {
  var t = rr(e);
  if (!e.equals(t) && (e.wv = en(), (!(m != null && m.is_fork) || e.deps === null) && (m !== null ? (m.capture(e, t, !0), Ee == null || Ee.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    O(e, C);
    return;
  }
  Se || (M !== null ? (ar() || m != null && m.is_fork) && M.set(e, t) : er(e));
}
function Yn(e) {
  var t;
  if (e.effects !== null)
    for (const r of e.effects)
      (r.teardown || r.ac) && ((t = r.teardown) == null || t.call(r), r.ac !== null && Ke(() => {
        r.ac.abort(dt), r.ac = null;
      }), r.fn !== null && (r.teardown = pn), ft(r, 0), lr(r));
}
function Mr(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && He(t);
}
let Rt = null, Fe = null, m = null, Ee = null, M = null, qt = null, st = !1, Mt = !1, it = null, mt = null;
var hr = 0;
let Hn = 1;
var Le, Ue, je, ce, qe, de, ut, te, re, Be, Ie, E, Bt, Fr, Gt, Ze, Vt, Nr, Dr, Lr, Ne, zn, Qe;
const At = class At {
  constructor() {
    P(this, E);
    R(this, "id", Hn++);
    /** True as soon as `#process` was called */
    R(this, "started", !1);
    R(this, "linked", !0);
    /** @type {Batch | null} */
    R(this, "prev", null);
    /** @type {Batch | null} */
    R(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
    R(this, "async_deriveds", /* @__PURE__ */ new Map());
    /**
     * The current values of any signals that are updated in this batch.
     * Tuple format: [value, is_derived] (note: is_derived is false for deriveds, too, if they were overridden via assignment)
     * The keys of this map are identical to `this.previous`
     * @type {Map<Value, [any, boolean]>}
     */
    R(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values of any signals (sources and deriveds) that are updated in this batch _before_ those updates took place.
     * The keys of this map are identical to `this.current`
     * @type {Map<Value, any>}
     */
    R(this, "previous", /* @__PURE__ */ new Map());
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks
     * @type {Set<(batch: Batch) => void>}
     */
    P(this, Le, /* @__PURE__ */ new Set());
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * @type {Set<(batch: Batch) => void>}
     */
    P(this, Ue, /* @__PURE__ */ new Set());
    /**
     * The number of async effects that are currently in flight
     */
    P(this, je, 0);
    /**
     * Async effects that are currently in flight, _not_ inside a pending boundary
     * @type {Map<Effect, number>}
     */
    P(this, ce, /* @__PURE__ */ new Map());
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    P(this, qe, null);
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * marks the path to each effect on the shared effect tree (see #resolve) — is
     * deferred until the batch is processed, so that the markers are created and
     * consumed within a single traversal. Scheduling into other batches (which can
     * happen concurrently, e.g. while a batch is committed) can therefore never
     * observe (and be confused by) this batch's markers.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    P(this, de, []);
    /**
     * Effects created while this batch was active.
     * @type {Effect[]}
     */
    P(this, ut, []);
    /**
     * Deferred effects (which run after async work has completed) and their status (DIRTY or MAYBE_DIRTY)
     * @type {Map<Effect, number>}
     */
    P(this, te, /* @__PURE__ */ new Map());
    /**
     * A map of branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `process`.
     * The value contains child effects that were dirty/maybe_dirty before being reset,
     * so they can be rescheduled if the branch survives.
     * @type {Map<Effect, { d: Effect[], m: Effect[] }>}
     */
    P(this, re, /* @__PURE__ */ new Map());
    /**
     * Inverse of #skipped_branches which we need to tell prior batches to unskip them when committing
     * @type {Set<Effect>}
     */
    P(this, Be, /* @__PURE__ */ new Set());
    R(this, "is_fork", !1);
    P(this, Ie, !1);
    Fe === null ? Rt = Fe = this : (Fe.next = this, this.prev = Fe), Fe = this;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(t) {
    l(this, re).has(t) || l(this, re).set(t, { d: [], m: [] }), l(this, Be).delete(t);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(t, r = (n) => this.schedule(n)) {
    var n = l(this, re).get(t);
    if (n) {
      l(this, re).delete(t);
      for (var s of n.d)
        O(s, A), r(s);
      for (s of n.m)
        O(s, Y), r(s);
    }
    l(this, Be).add(t);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, n = !1) {
    t.v !== x && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & we) === 0 && (this.current.set(t, [r, n]), M == null || M.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    m = this;
  }
  deactivate() {
    m = null, M = null;
  }
  flush() {
    try {
      Mt = !0, m = this, v(this, E, Ze).call(this);
    } finally {
      hr = 0, qt = null, it = null, mt = null, Mt = !1, m = null, M = null, ie.clear();
    }
  }
  discard() {
    var t;
    for (const r of l(this, Ue)) r(this);
    l(this, Ue).clear();
    for (const r of this.async_deriveds.values())
      r.reject(Xe);
    v(this, E, Qe).call(this), (t = l(this, qe)) == null || t.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    l(this, ut).push(t);
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, r) {
    if (w(this, je, l(this, je) + 1), t) {
      let n = l(this, ce).get(r) ?? 0;
      l(this, ce).set(r, n + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (w(this, je, l(this, je) - 1), t) {
      let n = l(this, ce).get(r) ?? 0;
      n === 1 ? l(this, ce).delete(r) : l(this, ce).set(r, n - 1);
    }
    l(this, Ie) || (w(this, Ie, !0), _e(() => {
      w(this, Ie, !1), this.linked && this.flush();
    }));
  }
  /**
   * @param {Map<Effect, number>} dirty_reactions
   */
  transfer_reactions(t) {
    for (const [r, n] of t)
      this.add_dirty_reaction(r, n);
    t.clear();
  }
  /**
   * @param {Effect} effect
   * @param {number} status
   */
  add_dirty_reaction(t, r) {
    (r === A || l(this, te).get(t) !== A) && l(this, te).set(t, r);
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    l(this, Le).add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    l(this, Ue).add(t);
  }
  settled() {
    return (l(this, qe) ?? w(this, qe, br())).promise;
  }
  static ensure() {
    if (m === null) {
      const t = m = new At();
      !Mt && !st && _e(() => {
        t.started || t.flush();
      });
    }
    return m;
  }
  apply() {
    {
      M = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    var r;
    if (qt = t, (r = t.b) != null && r.is_pending && (t.f & (Ve | Ot | Zt)) !== 0 && (t.f & ze) === 0) {
      t.b.defer_effect(t);
      return;
    }
    l(this, de).push(t);
  }
};
Le = new WeakMap(), Ue = new WeakMap(), je = new WeakMap(), ce = new WeakMap(), qe = new WeakMap(), de = new WeakMap(), ut = new WeakMap(), te = new WeakMap(), re = new WeakMap(), Be = new WeakMap(), Ie = new WeakMap(), E = new WeakSet(), Bt = function() {
  if (this.is_fork) return !0;
  for (const t of l(this, ce).keys())
    if (!v(this, E, Fr).call(this, t))
      return !0;
  return !1;
}, /**
 * Whether `effect` is inside a branch that this batch skips
 * @param {Effect} effect
 */
Fr = function(t) {
  for (var r = (
    /** @type {Effect | null} */
    t
  ); r !== null; r = r.parent)
    if (l(this, re).has(r)) return !0;
  return !1;
}, /**
 * Convert the effects that were scheduled in this batch into the root effects
 * that need to be traversed, marking the path to each effect (by clearing the
 * `CLEAN` flag on ancestor branches) so that the traversal can find them.
 * This happens right before traversal rather than at scheduling time, so that
 * the markers left on the (shared) effect tree are created and consumed within
 * a single traversal — scheduling into other batches can never observe them
 * @returns {Effect[]}
 */
Gt = function() {
  var t = [];
  for (const i of l(this, de))
    if (!((i.f & U) !== 0 || (i.f & (A | Y)) === 0)) {
      for (var r = i, n = !1; r.parent !== null; ) {
        r = r.parent;
        var s = r.f;
        if ((s & (be | oe)) !== 0) {
          if ((s & C) === 0) {
            n = !0;
            break;
          }
          r.f ^= C;
        }
      }
      n || t.push(r);
    }
  return w(this, de, []), t;
}, Ze = function() {
  var u, c, a, f;
  this.started = !0;
  for (const [d, _] of l(this, te))
    O(d, _), this.schedule(d);
  this.apply();
  for (var t = it = [], r = [], n = mt = []; l(this, de).length > 0; ) {
    hr++ > 1e3 && (v(this, E, Qe).call(this), Kn());
    for (const d of v(this, E, Gt).call(this))
      try {
        v(this, E, Vt).call(this, d, t, r);
      } catch (_) {
        throw qr(d), v(this, E, Bt).call(this) || this.discard(), _;
      }
  }
  if (m = null, n.length > 0) {
    var s = At.ensure();
    for (const d of n)
      s.schedule(d);
  }
  if (it = null, mt = null, v(this, E, Bt).call(this)) {
    v(this, E, Ne).call(this, r), v(this, E, Ne).call(this, t);
    for (const [d, _] of l(this, re))
      jr(d, _);
    n.length > 0 && /** @type {unknown} */
    v(u = m, E, Ze).call(u);
    return;
  }
  const i = v(this, E, Nr).call(this);
  if (i) {
    v(this, E, Ne).call(this, r), v(this, E, Ne).call(this, t), v(c = i, E, Lr).call(c, this);
    return;
  }
  l(this, te).clear();
  for (const d of l(this, Le)) d(this);
  l(this, Le).clear(), Ee = this, _r(r), _r(t), Ee = null, (a = l(this, qe)) == null || a.resolve();
  var o = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    m
  );
  l(this, je) === 0 && (l(this, de).length === 0 || o !== null) && v(this, E, Qe).call(this), o !== null && (ie.clear(), v(f = o, E, Ze).call(f));
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 */
Vt = function(t, r, n) {
  t.f ^= C;
  for (var s = t.first; s !== null; ) {
    var i = s.f, o = (i & (oe | be)) !== 0, u = o && (i & C) !== 0, c = u || (i & K) !== 0 || l(this, re).has(s);
    if (!c && s.fn !== null) {
      o ? s.f ^= C : (i & Ve) !== 0 ? r.push(s) : _t(s) && ((i & X) !== 0 && this.add_dirty_reaction(s, Y), He(s));
      var a = s.first;
      if (a !== null) {
        s = a;
        continue;
      }
    }
    for (; s !== null; ) {
      var f = s.next;
      if (f !== null) {
        s = f;
        break;
      }
      s = s.parent;
    }
  }
}, Nr = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && v(this, E, Dr).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
Dr = function(t) {
  for (const [r, [, n]] of this.current)
    if (!n && t.current.has(r))
      return !0;
  return !1;
}, /**
 * @param {Batch} batch
 */
Lr = function(t) {
  var n;
  for (const [s, i] of t.current)
    !this.previous.has(s) && t.previous.has(s) && this.previous.set(s, t.previous.get(s)), this.current.set(s, i);
  for (const [s, i] of t.async_deriveds) {
    const o = this.async_deriveds.get(s);
    o && i.promise.then(o.resolve).catch(o.reject);
  }
  t.async_deriveds.clear(), this.transfer_reactions(l(t, te));
  const r = (s) => {
    var i = s.reactions;
    if (i !== null && !((s.f & N) !== 0 && (s.f & (A | Y)) === 0))
      for (const c of i) {
        var o = c.f;
        if ((o & N) !== 0)
          r(
            /** @type {Derived} */
            c
          );
        else {
          var u = (
            /** @type {Effect} */
            c
          );
          o & (De | X) && !this.async_deriveds.has(u) && (l(this, te).delete(u), O(u, A), this.schedule(u));
        }
      }
  };
  for (const s of this.current.keys())
    r(s);
  this.oncommit(() => t.discard()), v(n = t, E, Qe).call(n), m = this, v(this, E, Ze).call(this);
}, /**
 * @param {Effect[]} effects
 */
Ne = function(t) {
  for (var r = 0; r < t.length; r += 1)
    xr(t[r], l(this, te));
}, zn = function() {
  var d, _;
  for (let h = Rt; h !== null; h = h.next) {
    var t = h.id < this.id, r = [];
    for (const [p, [g, S]] of this.current) {
      if (h.current.has(p)) {
        var n = (
          /** @type {[any, boolean]} */
          h.current.get(p)[0]
        );
        if (t && g !== n)
          h.current.set(p, [g, S]);
        else
          continue;
      }
      r.push(p);
    }
    if (t)
      for (const [p, g] of this.async_deriveds) {
        const S = h.async_deriveds.get(p);
        S && g.promise.then(S.resolve).catch(S.reject);
      }
    var s = [...h.current.keys()].filter(
      (p) => !/** @type {[any, boolean]} */
      h.current.get(p)[1]
    );
    if (!(!h.started || s.length === 0)) {
      var i = s.filter((p) => !this.current.has(p));
      if (i.length === 0)
        t && h.discard();
      else if (r.length > 0) {
        if (t)
          for (const p of l(this, Be))
            h.unskip_effect(p, (g) => {
              var S;
              (g.f & (X | De)) !== 0 ? h.schedule(g) : v(S = h, E, Ne).call(S, [g]);
            });
        h.activate();
        var o = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
        for (var c of r)
          Ur(c, i, o, u);
        u = /* @__PURE__ */ new Map();
        var a = [...h.current].filter(([p, g]) => {
          const S = this.current.get(p);
          return S ? S[0] !== g[0] || S[1] !== g[1] : !0;
        }).map(([p]) => p);
        if (a.length > 0)
          for (const p of l(this, ut))
            (p.f & (U | K | Et)) === 0 && nr(p, a, u) && ((p.f & (De | X)) !== 0 ? (O(p, A), h.schedule(p)) : h.add_dirty_reaction(p, A));
        if (l(h, de).length > 0 && !l(h, Ie)) {
          h.apply();
          for (var f of v(d = h, E, Gt).call(d))
            v(_ = h, E, Vt).call(_, f, [], []);
        }
        h.deactivate();
      }
    }
  }
}, Qe = function() {
  if (this.linked) {
    var t = this.prev, r = this.next;
    t === null ? Rt = r : t.next = r, r === null ? Fe = t : r.prev = t, this.linked = !1;
  }
};
let Me = At;
function Jn(e) {
  var t = st, r = Ee;
  Ee = null, st = !0;
  try {
    for (var n; ; ) {
      if (Ln(), m === null)
        return (
          /** @type {T} */
          n
        );
      m.flush();
    }
  } finally {
    st = t, Ee = r;
  }
}
function Kn() {
  try {
    xn();
  } catch (e) {
    se(e, qt);
  }
}
let W = null;
function _r(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var n = e[r++];
      if ((n.f & (U | K)) === 0 && _t(n) && (W = /* @__PURE__ */ new Set(), He(n), n.deps === null && n.first === null && n.nodes === null && n.teardown === null && n.ac === null && $r(n), (W == null ? void 0 : W.size) > 0)) {
        ie.clear();
        for (const s of W) {
          if ((s.f & (U | K)) !== 0) continue;
          const i = [s];
          let o = s.parent;
          for (; o !== null; )
            W.has(o) && (W.delete(o), i.push(o)), o = o.parent;
          for (let u = i.length - 1; u >= 0; u--) {
            const c = i[u];
            (c.f & (U | K)) === 0 && He(c);
          }
        }
        W.clear();
      }
    }
    W = null;
  }
}
function Ur(e, t, r, n) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const i = s.f;
      (i & N) !== 0 ? Ur(
        /** @type {Derived} */
        s,
        t,
        r,
        n
      ) : (i & (De | X)) !== 0 && (i & A) === 0 && nr(s, t, n) && (O(s, A), sr(
        /** @type {Effect} */
        s
      ));
    }
}
function nr(e, t, r) {
  const n = r.get(e);
  if (n !== void 0) return n;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (lt.call(t, s))
        return !0;
      if ((s.f & N) !== 0 && nr(
        /** @type {Derived} */
        s,
        t,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(e, !1), !1;
}
function sr(e) {
  m.schedule(e);
}
function jr(e, t) {
  if (!((e.f & oe) !== 0 && (e.f & C) !== 0)) {
    (e.f & A) !== 0 ? t.d.push(e) : (e.f & Y) !== 0 && t.m.push(e), O(e, C);
    for (var r = e.first; r !== null; )
      jr(r, t), r = r.next;
  }
}
function qr(e) {
  O(e, C);
  for (var t = e.first; t !== null; )
    qr(t), t = t.next;
}
let Tt = /* @__PURE__ */ new Set();
const ie = /* @__PURE__ */ new Map();
let Br = !1;
function ht(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Pr,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function pe(e, t) {
  const r = ht(e);
  return Zr(r), r;
}
// @__NO_SIDE_EFFECTS__
function ii(e, t = !1, r = !0) {
  const n = ht(e);
  return t || (n.equals = Ar), n;
}
function me(e, t, r = !1) {
  y !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Z || (y.f & Et) !== 0) && Or() && (y.f & (N | X | De | Et)) !== 0 && (le === null || !le.has(e)) && Mn();
  let n = r ? et(t) : t;
  return Pt(e, n, mt);
}
var Pe = null, Yt = 0;
function Pt(e, t, r = null) {
  if (!e.equals(t)) {
    Se ? ie.set(e, t) : ie.has(e) || ie.set(e, e.v);
    var n = Me.ensure();
    if (n.capture(e, t), (e.f & N) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & A) !== 0 && rr(s), M === null && er(s);
    }
    e.wv = en(), Pe = null, Yt = 0, Gr(e, A, r), Pe = null, T !== null && (T.f & C) !== 0 && (T.f & (oe | be)) === 0 && (H === null ? os([e]) : H.push(e)), !n.is_fork && Tt.size > 0 && !Br && $n();
  }
  return t;
}
function $n() {
  Br = !1;
  for (const e of Tt) {
    (e.f & C) !== 0 && O(e, Y);
    let t;
    try {
      t = _t(e);
    } catch {
      t = !0;
    }
    t && He(e);
  }
  Tt.clear();
}
function ai(e, t = 1) {
  var r = ye(e), n = t === 1 ? r++ : r--;
  return me(e, r), n;
}
function at(e) {
  me(e, e.v + 1);
}
function Gr(e, t, r) {
  var n = e.reactions;
  if (n !== null) {
    var s = n.length;
    if (Yt += s, Yt > 1e5 && Pe === null && (Pe = /* @__PURE__ */ new Set()), Pe !== null) {
      if (Pe.has(e)) return;
      Pe.add(e);
    }
    for (var i = 0; i < s; i++) {
      var o = n[i], u = o.f, c = (u & A) === 0;
      if (c && O(o, t), (u & Et) !== 0)
        Tt.add(
          /** @type {Effect} */
          o
        );
      else if ((u & N) !== 0) {
        var a = (
          /** @type {Derived} */
          o
        );
        M == null || M.delete(a), Gr(a, Y, r);
      } else if (c) {
        var f = (
          /** @type {Effect} */
          o
        );
        (u & X) !== 0 && W !== null && W.add(f), r !== null ? r.push(f) : sr(f);
      }
    }
  }
}
function et(e) {
  if (typeof e != "object" || e === null || nt in e || Sr in e)
    return e;
  const t = _n(e);
  if (t !== dn && t !== hn)
    return e;
  var r = /* @__PURE__ */ new Map(), n = fn(e), s = /* @__PURE__ */ pe(0), i = Re, o = (u) => {
    if (Re === i)
      return u();
    var c = y, a = Re;
    $(null), gr(i);
    var f = u();
    return $(c), gr(a), f;
  };
  return n && r.set("length", /* @__PURE__ */ pe(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(u, c, a) {
        (!("value" in a) || a.configurable === !1 || a.enumerable === !1 || a.writable === !1) && Cn();
        var f = r.get(c);
        return f === void 0 ? o(() => {
          var d = /* @__PURE__ */ pe(a.value);
          return r.set(c, d), d;
        }) : me(f, a.value, !0), !0;
      },
      deleteProperty(u, c) {
        var a = r.get(c);
        if (a === void 0) {
          if (c in u) {
            const f = o(() => /* @__PURE__ */ pe(x));
            r.set(c, f), at(s);
          }
        } else
          me(a, x), at(s);
        return !0;
      },
      get(u, c, a) {
        var h;
        if (c === nt)
          return e;
        var f = r.get(c), d = c in u;
        if (f === void 0 && (!d || (h = rt(u, c)) != null && h.writable) && (f = o(() => {
          var p = et(d ? u[c] : x), g = /* @__PURE__ */ pe(p);
          return g;
        }), r.set(c, f)), f !== void 0) {
          var _ = ye(f);
          return _ === x ? void 0 : _;
        }
        return Reflect.get(u, c, a);
      },
      getOwnPropertyDescriptor(u, c) {
        var _;
        (_ = this.has) == null || _.call(this, u, c);
        var a = Reflect.getOwnPropertyDescriptor(u, c), f = r.get(c);
        if (f !== void 0) {
          var d = ye(f);
          if (d === x)
            return;
          if (a && "value" in a)
            a.value = d;
          else
            return {
              enumerable: !0,
              configurable: !0,
              value: d,
              writable: !0
            };
        }
        return a;
      },
      has(u, c) {
        var _;
        if (c === nt)
          return !0;
        var a = r.get(c), f = a !== void 0 && a.v !== x || Reflect.has(u, c);
        if (a !== void 0 || (T !== null || y !== null) && (!f || (_ = rt(u, c)) != null && _.writable)) {
          a === void 0 && (a = o(() => {
            var h = f ? et(u[c]) : x, p = /* @__PURE__ */ pe(h);
            return p;
          }), r.set(c, a));
          var d = ye(a);
          if (d === x)
            return !1;
        }
        return f;
      },
      set(u, c, a, f) {
        var D;
        var d = r.get(c), _ = c in u;
        if (n && c === "length")
          for (var h = a; h < /** @type {Source<number>} */
          d.v; h += 1) {
            var p = r.get(h + "");
            p !== void 0 ? me(p, x) : h in u && (p = o(() => /* @__PURE__ */ pe(x)), r.set(h + "", p));
          }
        if (d === void 0)
          (!_ || (D = rt(u, c)) != null && D.writable) && (d = o(() => /* @__PURE__ */ pe(void 0)), me(d, et(a)), r.set(c, d));
        else {
          _ = d.v !== x;
          var g = o(() => et(a));
          me(d, g);
        }
        var S = Reflect.getOwnPropertyDescriptor(u, c);
        if (S != null && S.set && S.set.call(f, a), !_) {
          if (n && typeof c == "string") {
            var I = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(c);
            Number.isInteger(k) && k >= I.v && me(I, k + 1);
          }
          at(s);
        }
        return !0;
      },
      ownKeys(u) {
        ye(s);
        var c = Reflect.ownKeys(u).filter((d) => {
          var _ = r.get(d);
          return _ === void 0 || _.v !== x;
        });
        for (var [a, f] of r)
          f.v !== x && !(a in u) && c.push(a);
        return c;
      },
      setPrototypeOf() {
        Rn();
      }
    }
  );
}
function pr(e) {
  try {
    if (e !== null && typeof e == "object" && nt in e)
      return e[nt];
  } catch {
  }
  return e;
}
function li(e, t) {
  return Object.is(pr(e), pr(t));
}
var vr, Wn, Vr, Yr;
function Xn() {
  if (vr === void 0) {
    vr = window, Wn = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Vr = rt(t, "firstChild").get, Yr = rt(t, "nextSibling").get, cr(e) && (e[wn] = void 0, e[yn] = null, e[En] = void 0, e.__e = void 0), cr(r) && (r[We] = void 0);
  }
}
function Hr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function ir(e) {
  return (
    /** @type {TemplateNode | null} */
    Vr.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function It(e) {
  return (
    /** @type {TemplateNode | null} */
    Yr.call(e)
  );
}
function oi(e, t) {
  return /* @__PURE__ */ ir(e);
}
function fi(e, t = !1) {
  {
    var r = /* @__PURE__ */ ir(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ It(r) : r;
  }
}
function ui(e, t = !1) {
  return /* @__PURE__ */ ir(e);
}
function ci(e, t = 1, r = !1) {
  let n = e;
  for (; t--; )
    n = /** @type {TemplateNode} */
    /* @__PURE__ */ It(n);
  return n;
}
function di(e) {
  e.textContent = "";
}
function hi() {
  return !1;
}
function _i(e, t, r) {
  return t == null || t === bn ? (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  ) : (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e)
  );
}
function Zn(e) {
  var t = T;
  if (t === null)
    return y.f |= we, e;
  if ((t.f & ze) === 0 && (t.f & Ve) === 0)
    throw e;
  se(e, t);
}
function se(e, t) {
  if (e === Tr)
    throw e;
  if (!(t !== null && (t.f & U) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & jt) !== 0 && (t.f & (U | wt)) === 0) {
        if ((t.f & ze) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function Qn(e) {
  T === null && (y === null && In(), On()), Se && kn();
}
function es(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function ue(e, t) {
  var r = T;
  r !== null && (r.f & K) !== 0 && (e |= K);
  var n = {
    ctx: q,
    deps: null,
    nodes: null,
    f: e | A | Q,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  m == null || m.register_created_effect(n);
  var s = n;
  if ((e & Ve) !== 0)
    it !== null ? it.push(n) : Me.ensure().schedule(n);
  else if (t !== null) {
    try {
      He(n);
    } catch (o) {
      throw ae(n), o;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Je) === 0 && (s = s.first, (e & X) !== 0 && (e & ot) !== 0 && s !== null && (s.f |= ot));
  }
  if (s !== null && (s.parent = r, r !== null && es(s, r), y !== null && (y.f & N) !== 0 && (e & be) === 0)) {
    var i = (
      /** @type {Derived} */
      y
    );
    (i.effects ?? (i.effects = [])).push(s);
  }
  return n;
}
function ar() {
  return y !== null && !Z;
}
function zr(e) {
  const t = ue(Ot, null);
  return O(t, C), t.teardown = e, t;
}
function pi(e) {
  Qn();
  var t = (
    /** @type {Effect} */
    T.f
  ), r = !y && (t & oe) !== 0 && q !== null && !q.i;
  if (r) {
    var n = (
      /** @type {ComponentContext} */
      q
    );
    (n.e ?? (n.e = [])).push(e);
  } else
    return Jr(e);
}
function Jr(e) {
  return ue(Ve | gn, e);
}
function ts(e) {
  Me.ensure();
  const t = ue(be | Je, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? gt(t, () => {
      ae(t), n(void 0);
    }) : (ae(t), n(void 0));
  });
}
function vi(e) {
  return ue(Ve, e);
}
function rs(e) {
  return ue(De | Je, e);
}
function ns(e, t = 0) {
  return ue(Ot | t, e);
}
function mi(e, t = [], r = [], n = []) {
  qn(n, t, r, (s) => {
    ue(Ot, () => {
      e(...s.map(ye));
    });
  });
}
function ss(e, t = 0) {
  var r = ue(X | t, e);
  return r;
}
function gi(e, t = 0) {
  var r = ue(Zt | t, e);
  return r;
}
function Te(e) {
  return ue(oe | Je, e);
}
function Kr(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Se, n = y;
    mr(!0), $(null);
    try {
      t.call(null);
    } catch (s) {
      se(s, e.parent);
    } finally {
      mr(r), $(n);
    }
  }
}
function lr(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && Ke(() => {
      s.abort(dt);
    });
    var n = r.next;
    (r.f & be) !== 0 ? r.parent = null : ae(r, t), r = n;
  }
}
function is(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & oe) === 0 && ae(t), t = r;
  }
}
function ae(e, t = !0) {
  var r = !1;
  (t || (e.f & mn) !== 0) && e.nodes !== null && e.nodes.end !== null && (as(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= wt, lr(e, t && !r), ft(e, 0);
  var n = e.nodes && e.nodes.t;
  if (n !== null)
    for (const i of n)
      i.stop();
  Kr(e), e.f ^= wt, e.f |= U;
  var s = e.parent;
  s !== null && s.first !== null && $r(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function as(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ It(e);
    e.remove(), e = r;
  }
}
function $r(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function gt(e, t, r = !0) {
  var n = [];
  e.f |= Qt, Wr(e, n, !0);
  var s = () => {
    r && ae(e), t && t();
  }, i = n.length;
  if (i > 0) {
    var o = () => --i || s();
    for (var u of n)
      u.out(o);
  } else
    s();
}
function Wr(e, t, r) {
  if ((e.f & K) === 0) {
    e.f ^= K;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const u of n)
        (u.is_global || r) && t.push(u);
    for (var s = e.first; s !== null; ) {
      var i = s.next;
      if ((s.f & be) === 0) {
        var o = (s.f & ot) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & oe) !== 0 && (e.f & X) !== 0;
        Wr(s, t, o ? r : !1);
      }
      s = i;
    }
  }
}
function yi(e) {
  e.f &= ~Qt, Xr(e, !0);
}
function Xr(e, t) {
  if ((e.f & Qt) === 0 && (e.f & K) !== 0) {
    e.f ^= K, (e.f & C) === 0 && (O(e, A), Me.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var n = r.next, s = (r.f & ot) !== 0 || (r.f & oe) !== 0;
      Xr(r, s ? t : !1), r = n;
    }
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const o of i)
        (o.is_global || t) && o.in();
  }
}
function ls(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, n = e.nodes.end; r !== null; ) {
      var s = r === n ? null : /* @__PURE__ */ It(r);
      t.append(r), r = s;
    }
}
let Se = !1;
function mr(e) {
  Se = e;
}
let y = null, Z = !1;
function $(e) {
  y = e;
}
let T = null;
function fe(e) {
  T = e;
}
let le = null;
function Zr(e) {
  y !== null && ((y.f & bt) !== 0 || (y.f & N) !== 0) && (le ?? (le = /* @__PURE__ */ new Set())).add(e);
}
let j = null, V = 0, H = null;
function os(e) {
  H = e;
}
let Qr = 1, ke = 0, Re = ke;
function gr(e) {
  Re = e;
}
function en() {
  return ++Qr;
}
function _t(e) {
  var t = e.f;
  if ((t & A) !== 0)
    return !0;
  if ((t & Y) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), n = r.length, s = 0; s < n; s++) {
      var i = r[s];
      if (_t(
        /** @type {Derived} */
        i
      ) && Rr(
        /** @type {Derived} */
        i
      ), i.wv > e.wv)
        return !0;
    }
    (t & Q) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    M === null && O(e, C);
  }
  return !1;
}
function tn(e, t, r = !0) {
  var n = e.reactions;
  if (n !== null && !(le !== null && le.has(e)))
    for (var s = 0; s < n.length; s++) {
      var i = n[s];
      (i.f & N) !== 0 ? tn(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? O(i, A) : (i.f & C) !== 0 && O(i, Y), sr(
        /** @type {Effect} */
        i
      ));
    }
}
function rn(e) {
  var t = j, r = V, n = H, s = y, i = le, o = q, u = Z, c = Re, a = e.f;
  j = /** @type {null | Value[]} */
  null, V = 0, H = null, y = (a & (oe | be)) === 0 ? e : null, le = null, Ye(e.ctx), Z = !1, Re = ++ke, e.ac !== null && (Ke(() => {
    e.ac.abort(dt);
  }), e.ac = null);
  try {
    e.f |= bt;
    var f = (
      /** @type {Function} */
      e.fn
    ), d = f();
    e.f |= ze;
    var _ = yr(e);
    if (Or() && H !== null && !Z && _ !== null && (e.f & (N | Y | A)) === 0)
      for (var h = 0; h < /** @type {Source[]} */
      H.length; h++)
        tn(
          H[h],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (ke++, s.deps !== null)
        for (let p = 0; p < r; p += 1)
          s.deps[p].rv = ke;
      if (t !== null)
        for (const p of t)
          p.rv = ke;
      H !== null && (n === null ? n = H : n.push(.../** @type {Source[]} */
      H));
    }
    return (e.f & we) !== 0 && (e.f ^= we), d;
  } catch (p) {
    return yr(e), Zn(p);
  } finally {
    e.f ^= bt, j = t, V = r, H = n, y = s, le = i, Ye(o), Z = u, Re = c;
  }
}
function yr(e) {
  var s;
  var t = e.deps, r = m == null ? void 0 : m.is_fork;
  if (j !== null) {
    var n;
    if (r || ft(e, V), t !== null && V > 0)
      for (t.length = V + j.length, n = 0; n < j.length; n++)
        t[V + n] = j[n];
    else
      e.deps = t = j;
    if (ar() && (e.f & Q) !== 0)
      for (n = V; n < t.length; n++)
        ((s = t[n]).reactions ?? (s.reactions = [])).push(e);
  } else !r && t !== null && V < t.length && (ft(e, V), t.length = V);
  return t;
}
function fs(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = un.call(r, e);
    if (n !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[n] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & N) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (j === null || !lt.call(j, t))) {
    var i = (
      /** @type {Derived} */
      t
    );
    (i.f & Q) !== 0 && (i.f ^= Q), i.v !== x && er(i), i.ac !== null && Ke(() => {
      i.ac.abort(dt), i.ac = null, O(i, A);
    }), Yn(i), ft(i, 0);
  }
}
function ft(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var n = t; n < r.length; n++)
      fs(e, r[n]);
}
function He(e) {
  var t = e.f;
  if ((t & U) === 0) {
    O(e, C);
    var r = T;
    T = e;
    try {
      (t & (X | Zt)) !== 0 ? is(e) : lr(e), Kr(e);
      var n = rn(e);
      e.teardown = typeof n == "function" ? n : null, e.wv = Qr;
      var s;
    } finally {
      T = r;
    }
  }
}
async function wi() {
  await Promise.resolve(), Jn();
}
function ye(e) {
  var t = e.f, r = (t & N) !== 0;
  if (y !== null && !Z) {
    var n = T !== null && (T.f & U) !== 0;
    if (!n && (le === null || !le.has(e))) {
      var s = y.deps;
      if ((y.f & bt) !== 0)
        e.rv < ke && (e.rv = ke, j === null && s !== null && s[V] === e ? V++ : j === null ? j = [e] : j.push(e));
      else {
        y.deps ?? (y.deps = []), lt.call(y.deps, e) || y.deps.push(e);
        var i = e.reactions;
        i === null ? e.reactions = [y] : lt.call(i, y) || i.push(y);
      }
    }
  }
  if (Se && ie.has(e))
    return ie.get(e);
  if (r) {
    var o = (
      /** @type {Derived} */
      e
    );
    if (Se) {
      var u = o.v;
      return ((o.f & C) === 0 && o.reactions !== null || sn(o)) && (u = rr(o)), ie.set(o, u), u;
    }
    var c = (o.f & Q) === 0 && !Z && y !== null && (y.f & Q) !== 0, a = (o.f & ze) === 0;
    _t(o) && (c && (o.f |= Q), Rr(o)), c && !a && (Mr(o), nn(o));
  }
  if (M != null && M.has(e))
    return M.get(e);
  if ((e.f & we) !== 0)
    throw e.v;
  return e.v;
}
function nn(e) {
  if (e.f |= Q, e.deps !== null)
    for (const r of e.deps) {
      var t = r.reactions;
      t === null ? r.reactions = [e] : lt.call(t, e) || t.push(e), (r.f & N) !== 0 && (r.f & Q) === 0 && (Mr(
        /** @type {Derived} */
        r
      ), nn(
        /** @type {Derived} */
        r
      ));
    }
}
function sn(e) {
  if (e.v === x) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ie.has(t) || (t.f & N) !== 0 && sn(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function us(e) {
  var t = Z;
  try {
    return Z = !0, e();
  } finally {
    Z = t;
  }
}
function Ei(e) {
  return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
const cs = [
  "beforeinput",
  "click",
  "change",
  "dblclick",
  "contextmenu",
  "focusin",
  "focusout",
  "input",
  "keydown",
  "keyup",
  "mousedown",
  "mousemove",
  "mouseout",
  "mouseover",
  "mouseup",
  "pointerdown",
  "pointermove",
  "pointerout",
  "pointerover",
  "pointerup",
  "touchend",
  "touchmove",
  "touchstart"
];
function bi(e) {
  return cs.includes(e);
}
const ds = {
  // no `class: 'className'` because we handle that separately
  formnovalidate: "formNoValidate",
  ismap: "isMap",
  nomodule: "noModule",
  playsinline: "playsInline",
  readonly: "readOnly",
  defaultvalue: "defaultValue",
  defaultchecked: "defaultChecked",
  srcobject: "srcObject",
  novalidate: "noValidate",
  allowfullscreen: "allowFullscreen",
  disablepictureinpicture: "disablePictureInPicture",
  disableremoteplayback: "disableRemotePlayback"
};
function Si(e) {
  return e = e.toLowerCase(), ds[e] ?? e;
}
const hs = ["touchstart", "touchmove"];
function _s(e) {
  return hs.includes(e);
}
const Oe = Symbol("events"), an = /* @__PURE__ */ new Set(), Ht = /* @__PURE__ */ new Set();
function ps(e, t, r, n = {}) {
  function s(i) {
    if (n.capture || zt.call(t, i), !i.cancelBubble)
      return Ke(() => r == null ? void 0 : r.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? (s.__removed = !1, _e(() => {
    s.__removed || t.addEventListener(e, s, n);
  })) : t.addEventListener(e, s, n), s;
}
function Ti(e, t, r, n, s) {
  var i = { capture: n, passive: s }, o = ps(e, t, r, i);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && zr(() => {
    o.__removed = !0, t.removeEventListener(e, o, i);
  });
}
function Pi(e, t, r) {
  (t[Oe] ?? (t[Oe] = {}))[e] = r;
}
function Ai(e) {
  for (var t = 0; t < e.length; t++)
    an.add(e[t]);
  for (var r of Ht)
    r(e);
}
let Ft = null, Nt = !1;
function zt(e) {
  var g, S;
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), n = e.type, s = ((g = e.composedPath) == null ? void 0 : g.call(e)) || [], i = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Ft = e, Nt || (Nt = !0, setTimeout(() => {
    Nt = !1, Ft = null;
  }));
  var o = 0, u = Ft === e && e[Oe];
  if (u) {
    var c = s.indexOf(u);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Oe] = t;
      return;
    }
    var a = s.indexOf(t);
    if (a === -1)
      return;
    c <= a && (o = c);
  }
  if (i = /** @type {Element} */
  s[o] || e.target, i !== t) {
    Er(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || r;
      }
    });
    var f = y, d = T;
    $(null), fe(null);
    try {
      for (var _, h = []; i !== null && i !== t; ) {
        try {
          var p = (S = i[Oe]) == null ? void 0 : S[n];
          p != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i) && p.call(i, e);
        } catch (I) {
          _ ? h.push(I) : _ = I;
        }
        if (e.cancelBubble) break;
        o++, i = o < s.length ? (
          /** @type {Element} */
          s[o]
        ) : null;
      }
      if (_) {
        for (let I of h)
          queueMicrotask(() => {
            throw I;
          });
        throw _;
      }
    } finally {
      e[Oe] = t, delete e.currentTarget, $(f), fe(d);
    }
  }
}
function vs(e) {
  let t = 0, r = ht(0), n;
  return () => {
    ar() && (ye(r), ns(() => (t === 0 && (n = us(() => e(() => at(r)))), t += 1, () => {
      _e(() => {
        t -= 1, t === 0 && (n == null || n(), n = void 0, at(r));
      });
    })));
  };
}
var ms = ot | Je;
function gs(e, t, r, n) {
  new ys(e, t, r, n);
}
var z, Xt, J, xe, F, B, L, G, ne, Ce, ge, Ge, ct, he, kt, b, ws, Es, Jt, ve, bs, Kt, tt, yt, $t, Wt;
class ys {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, n, s) {
    P(this, b);
    /** @type {Boundary | null} */
    R(this, "parent");
    R(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    R(this, "transform_error");
    /** @type {TemplateNode} */
    P(this, z);
    /** @type {TemplateNode | null} */
    P(this, Xt, null);
    /** @type {BoundaryProps} */
    P(this, J);
    /** @type {((anchor: Node) => void)} */
    P(this, xe);
    /** @type {Effect} */
    P(this, F);
    /** @type {Effect | null} */
    P(this, B, null);
    /** @type {Effect | null} */
    P(this, L, null);
    /** @type {Effect | null} */
    P(this, G, null);
    /** @type {DocumentFragment | null} */
    P(this, ne, null);
    P(this, Ce, 0);
    P(this, ge, 0);
    P(this, Ge, !1);
    /** @type {Map<Effect, number>} */
    P(this, ct, /* @__PURE__ */ new Map());
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes
     * @type {Source<number> | null}
     */
    P(this, he, null);
    P(this, kt, vs(() => (w(this, he, ht(l(this, Ce))), () => {
      w(this, he, null);
    })));
    var i;
    w(this, z, t), w(this, J, r), w(this, xe, (o) => {
      var u = (
        /** @type {Effect} */
        T
      );
      u.b = this, u.f |= jt, n(o);
    }), this.parent = /** @type {Effect} */
    T.b, this.transform_error = s ?? ((i = this.parent) == null ? void 0 : i.transform_error) ?? ((o) => o), w(this, F, ss(() => {
      v(this, b, Kt).call(this);
    }, ms));
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    xr(t, l(this, ct));
  }
  /**
   * Returns `false` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!l(this, J).pending;
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, r) {
    v(this, b, $t).call(this, t, r), w(this, Ce, l(this, Ce) + t), !(!l(this, he) || l(this, Ge)) && (w(this, Ge, !0), _e(() => {
      w(this, Ge, !1), l(this, he) && Pt(l(this, he), l(this, Ce));
    }));
  }
  get_effect_pending() {
    return l(this, kt).call(this), ye(
      /** @type {Source<number>} */
      l(this, he)
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (t === Tr || !l(this, J).onerror && !l(this, J).failed)
      throw t;
    m != null && m.is_fork ? (l(this, B) && m.skip_effect(l(this, B)), l(this, L) && m.skip_effect(l(this, L)), l(this, G) && m.skip_effect(l(this, G)), m.oncommit(() => {
      v(this, b, ve).call(this) || v(this, b, Wt).call(this, t);
    })) : v(this, b, Wt).call(this, t);
  }
}
z = new WeakMap(), Xt = new WeakMap(), J = new WeakMap(), xe = new WeakMap(), F = new WeakMap(), B = new WeakMap(), L = new WeakMap(), G = new WeakMap(), ne = new WeakMap(), Ce = new WeakMap(), ge = new WeakMap(), Ge = new WeakMap(), ct = new WeakMap(), he = new WeakMap(), kt = new WeakMap(), b = new WeakSet(), ws = function() {
  try {
    w(this, B, Te(() => l(this, xe).call(this, l(this, z))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
Es = function(t) {
  const r = l(this, J).failed, { reset: n, invoke_onerror: s } = v(this, b, Jt).call(this, t);
  _e(s), r && w(this, G, Te(() => {
    r(
      l(this, z),
      () => t,
      () => n
    );
  }));
}, /**
 * Creates the `reset` function for a failed boundary, along with a function
 * that invokes `onerror` with it (if provided)
 * @param {unknown} error
 * @returns {{ reset: () => void, invoke_onerror: () => void }}
 */
Jt = function(t) {
  var r = !1, n = !1;
  const s = () => {
    if (!v(this, b, ve).call(this)) {
      if (r) {
        Tn();
        return;
      }
      r = !0, n && Fn(), l(this, G) !== null && gt(l(this, G), () => {
        w(this, G, null);
      }), v(this, b, yt).call(this, () => {
        v(this, b, Kt).call(this);
      });
    }
  };
  return { reset: s, invoke_onerror: () => {
    var o, u;
    if (!v(this, b, ve).call(this))
      try {
        n = !0, (u = (o = l(this, J)).onerror) == null || u.call(o, t, s), n = !1;
      } catch (c) {
        se(c, l(this, F) && l(this, F).parent);
      }
  } };
}, ve = function() {
  return (l(this, F).f & (U | wt)) !== 0;
}, bs = function() {
  const t = l(this, J).pending;
  t && (this.is_pending = !0, w(this, L, Te(() => t(l(this, z)))), _e(() => {
    if (!v(this, b, ve).call(this)) {
      var r = w(this, ne, document.createDocumentFragment()), n = Hr(), s = !1;
      if (r.append(n), w(this, B, v(this, b, yt).call(this, () => {
        try {
          return Te(() => l(this, xe).call(this, n));
        } catch (i) {
          try {
            this.error(i), s = !0;
          } catch (o) {
            se(o, l(this, F).parent);
          }
          return null;
        }
      })), l(this, B) === null) {
        w(this, ne, null), s && v(this, b, tt).call(
          this,
          /** @type {Batch} */
          m
        );
        return;
      }
      l(this, ge) === 0 && (l(this, z).before(r), w(this, ne, null), gt(
        /** @type {Effect} */
        l(this, L),
        () => {
          w(this, L, null);
        }
      ), v(this, b, tt).call(
        this,
        /** @type {Batch} */
        m
      ));
    }
  }));
}, Kt = function() {
  try {
    if (this.is_pending = this.has_pending_snippet(), w(this, ge, 0), w(this, Ce, 0), w(this, B, Te(() => {
      l(this, xe).call(this, l(this, z));
    })), l(this, ge) > 0) {
      var t = w(this, ne, document.createDocumentFragment());
      ls(l(this, B), t);
      const r = (
        /** @type {(anchor: Node) => void} */
        l(this, J).pending
      );
      w(this, L, Te(() => r(l(this, z))));
    } else
      v(this, b, tt).call(
        this,
        /** @type {Batch} */
        m
      );
  } catch (r) {
    this.error(r);
  }
}, /**
 * @param {Batch} batch
 */
tt = function(t) {
  this.is_pending = !1, t.transfer_reactions(l(this, ct));
}, /**
 * @template T
 * @param {() => T} fn
 */
yt = function(t) {
  var r = T, n = y, s = q;
  fe(l(this, F)), $(l(this, F)), Ye(l(this, F).ctx);
  try {
    return Me.ensure(), t();
  } finally {
    fe(r), $(n), Ye(s);
  }
}, /**
 * Updates the pending count associated with the currently visible pending snippet,
 * if any, such that we can replace the snippet with content once work is done
 * @param {1 | -1} d
 * @param {Batch} batch
 */
$t = function(t, r) {
  var n;
  if (!this.has_pending_snippet()) {
    this.parent && v(n = this.parent, b, $t).call(n, t, r);
    return;
  }
  w(this, ge, l(this, ge) + t), l(this, ge) === 0 && (v(this, b, tt).call(this, r), l(this, L) && gt(l(this, L), () => {
    w(this, L, null);
  }), l(this, ne) && (l(this, z).before(l(this, ne)), w(this, ne, null)));
}, /**
 * @param {unknown} error
 */
Wt = function(t) {
  l(this, B) && (ae(l(this, B)), w(this, B, null)), l(this, L) && (ae(l(this, L)), w(this, L, null)), l(this, G) && (ae(l(this, G)), w(this, G, null));
  let r = l(this, J).failed;
  const n = (s) => {
    if (v(this, b, ve).call(this)) return;
    const { reset: i, invoke_onerror: o } = v(this, b, Jt).call(this, s);
    o(), r && !v(this, b, ve).call(this) && w(this, G, v(this, b, yt).call(this, () => {
      try {
        return Te(() => {
          var u = (
            /** @type {Effect} */
            T
          );
          u.b = this, u.f |= jt, r(
            l(this, z),
            () => s,
            () => i
          );
        });
      } catch (u) {
        return se(
          u,
          /** @type {Effect} */
          l(this, F).parent
        ), null;
      }
    }));
  };
  _e(() => {
    if (!v(this, b, ve).call(this)) {
      var s;
      try {
        s = this.transform_error(t);
      } catch (i) {
        se(i, l(this, F) && l(this, F).parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        n,
        /** @param {unknown} e */
        (i) => se(i, l(this, F) && l(this, F).parent)
      ) : n(s);
    }
  });
};
function ki(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[We] ?? (e[We] = e.nodeValue)) && (e[We] = r, e.nodeValue = `${r}`);
}
function Ss(e, t) {
  return Ts(e, t);
}
const pt = /* @__PURE__ */ new Map();
function Ts(e, { target: t, anchor: r, props: n = {}, events: s, context: i, intro: o = !0, transformError: u }) {
  Xn();
  var c = void 0, a = ts(() => {
    var f = r ?? t.appendChild(Hr());
    gs(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        Nn({});
        var p = (
          /** @type {ComponentContext} */
          q
        );
        i && (p.c = i), s && (n.$$events = s), c = e(h, n) || kr(), Dn();
      },
      u
    );
    var d = /* @__PURE__ */ new Set(), _ = (h) => {
      for (var p = 0; p < h.length; p++) {
        var g = h[p];
        if (!d.has(g)) {
          d.add(g);
          var S = _s(g);
          for (const D of [t, document]) {
            var I = pt.get(D);
            I === void 0 && (I = /* @__PURE__ */ new Map(), pt.set(D, I));
            var k = I.get(g);
            k === void 0 ? (D.addEventListener(g, zt, { passive: S }), I.set(g, 1)) : I.set(g, k + 1);
          }
        }
      }
    };
    return _(cn(an)), Ht.add(_), () => {
      var S;
      for (var h of d)
        for (const I of [t, document]) {
          var p = (
            /** @type {Map<string, number>} */
            pt.get(I)
          ), g = (
            /** @type {number} */
            p.get(h)
          );
          --g == 0 ? (I.removeEventListener(h, zt), p.delete(h), p.size === 0 && pt.delete(I)) : p.set(h, g);
        }
      Ht.delete(_), f !== r && ((S = f.parentNode) == null || S.removeChild(f));
    };
  });
  return Ps.set(c, a), c;
}
let Ps = /* @__PURE__ */ new WeakMap();
const As = 24, Oi = 1e5;
function ks(e, { filter: t = { kind: "all" }, search: r = "", offset: n = 0, limit: s = As, pageId: i = null, contentType: o = "page", kind: u = null, sort: c = "newest", usage: a = "all", status: f = "active", focus: d = null } = {}) {
  const _ = new URL(e, "http://cms.local");
  for (const h of ["search", "folderId", "contentType", "contentId", "kind", "sort", "usage", "status", "focus"]) _.searchParams.delete(h);
  return _.searchParams.set("offset", String(n)), _.searchParams.set("limit", String(s)), d && _.searchParams.set("focus", d), ["image", "document", "video"].includes(u) && _.searchParams.set("kind", u), c !== "newest" && _.searchParams.set("sort", c), a !== "all" && _.searchParams.set("usage", a), f !== "active" && _.searchParams.set("status", f), r.trim() && _.searchParams.set("search", r.trim()), t.kind === "folder" && _.searchParams.set("folderId", t.id), t.kind === "unfiled" && _.searchParams.set("folderId", "unfiled"), t.kind === "page" && i && (_.searchParams.set("contentType", o), _.searchParams.set("contentId", i)), /^https?:\/\//.test(e) ? _.toString() : _.pathname + _.search;
}
function ee(e, t) {
  return e.replace("{id}", encodeURIComponent(t));
}
function Ii(e) {
  var t, r;
  return ((t = /^\/media\/images\/([a-f0-9]{64}\.(?:png|jpg|webp))$/.exec(e)) == null ? void 0 : t[1]) || ((r = /^\/media\/files\/([a-f0-9]{64}\.pdf)$/.exec(e)) == null ? void 0 : r[1]) || null;
}
function xi(e, t) {
  const r = new Map(e.map((n) => [n.id, n]));
  for (const n of t) r.set(n.id, n);
  return [...r.values()];
}
function Ci(e) {
  return !Number.isFinite(e) || e < 0 ? "" : e < 1e3 ? e + " B" : e < 1e6 ? (e / 1e3).toFixed(e < 1e4 ? 1 : 0) + " KB" : (e / 1e6).toFixed(1) + " MB";
}
class Ri {
  constructor() {
    R(this, "sequence", 0);
    R(this, "controller", null);
  }
  async run(t) {
    var s;
    (s = this.controller) == null || s.abort();
    const r = ++this.sequence, n = this.controller = new AbortController();
    try {
      const i = await t(n.signal);
      return r === this.sequence && !n.signal.aborted ? { value: i, stale: !1 } : { stale: !0 };
    } catch (i) {
      if (r !== this.sequence || n.signal.aborted) return { stale: !0 };
      throw i;
    }
  }
  cancel() {
    var t;
    this.sequence++, (t = this.controller) == null || t.abort();
  }
}
function Os(e) {
  return (e == null ? void 0 : e.kind) || ((e == null ? void 0 : e.mimeType) === "application/pdf" ? "document" : "image");
}
function Mi(e) {
  const t = Os(e);
  return t === "video" ? e.provider === "vimeo" ? "Vimeo" : "YouTube" : t === "document" ? "PDF document" : "Image";
}
function Fi(e, t = "all") {
  const r = e.type || "", n = r === "application/pdf" || !r && /\.pdf$/i.test(e.name || ""), s = ["image/jpeg", "image/png", "image/webp"].includes(r) || !r && /\.(?:jpe?g|png|webp)$/i.test(e.name || "");
  return t === "video" ? "Add a YouTube or Vimeo link to save a video." : t === "image" && n ? "Choose a JPEG, PNG, or WebP image here." : t === "document" && !n ? "Choose a PDF document here." : !n && !s ? "Choose a JPEG, PNG, WebP, or PDF file." : e.size > (n ? 1e7 : 2e6) ? n ? "Choose a PDF below 10 MB." : "Choose an image below 2 MB." : "";
}
function Is(e, { fetch: t = globalThis.fetch, timeoutMs: r = 2e4, uploadTimeoutMs: n = 12e4 } = {}) {
  const s = e.mediaAccountId;
  let i = !1;
  async function o(a, { signal: f, timeout: d = r, retryableUpload: _ = !1, ...h } = {}) {
    const p = new AbortController();
    let g = !1;
    const S = () => p.abort();
    f != null && f.aborted ? S() : f == null || f.addEventListener("abort", S, { once: !0 });
    const I = setTimeout(() => {
      g = !0, p.abort();
    }, d);
    try {
      const k = await t(a, {
        credentials: "same-origin",
        ...h,
        signal: p.signal,
        headers: { Accept: "application/json", "X-CSRF-Token": e.csrf, ...h.headers }
      });
      if (k.redirected || k.status === 401 || k.status === 403)
        throw i = !0, Object.assign(new Error("Your session expired. Sign in again in another tab, then retry. Keep this page open."), { status: k.redirected ? 401 : k.status });
      if (k.status === 413)
        throw Object.assign(new Error("The server rejected this file size. Images can be up to 2 MB and PDFs up to 10 MB; your hosting upload limit may be lower."), { status: 413 });
      const D = await k.json().catch((or) => {
        if (p.signal.aborted) throw or;
        const xt = k.status === 415 ? "This file type is not supported. Choose a JPEG, PNG, WebP, or PDF file." : "The media library returned an unreadable response. Please retry.";
        throw Object.assign(new Error(xt), { status: k.status });
      });
      if (!D || typeof D != "object" || Array.isArray(D)) throw Object.assign(new Error("The media library returned an unreadable response. Please retry."), { status: k.status });
      if (!k.ok) {
        const xt = (Array.isArray(D.violations) ? D.violations : []).map((fr) => fr.title || fr.message).filter(Boolean).join(" ");
        throw Object.assign(new Error(D.message || xt || D.detail || "The media library could not complete this request."), { status: k.status });
      }
      return D;
    } catch (k) {
      throw g ? new Error(_ ? "This upload took too long. Retry unfinished files to continue safely." : h.method && h.method !== "GET" ? "The request took too long. Check the library before retrying." : "The library took too long to respond. Please retry.") : k;
    } finally {
      clearTimeout(I), f == null || f.removeEventListener("abort", S);
    }
  }
  const u = (a, f) => ({ method: a, headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }), c = (a) => a.item || a;
  return {
    async refreshSession(a = {}) {
      var d;
      if (!i) return;
      if (!e.mediaSessionUrl || !s)
        throw new Error("Sign in again, then reload this page before uploading. Completed uploads remain in your library.");
      const f = await o(e.mediaSessionUrl, a);
      if ((d = a.signal) != null && d.aborted) throw new DOMException("Aborted", "AbortError");
      if (f.accountId !== s)
        throw new Error("You are signed in to a different account. Sign in as the account that started this upload before retrying.");
      if (typeof f.csrf != "string" || !f.csrf)
        throw new Error("The session could not be renewed. Keep this page open and retry after signing in.");
      e.csrf = f.csrf, i = !1;
    },
    list(a, f = {}) {
      return o(ks(e.mediaLibraryUrl, a), f);
    },
    async folders(a = {}) {
      return (await o(e.mediaFoldersUrl, a)).folders;
    },
    async item(a, f = {}) {
      return c(await o(ee(e.mediaItemUrl || e.mediaMoveUrl, a), f));
    },
    createFolder(a) {
      return o(e.mediaFoldersUrl, u("POST", { name: a }));
    },
    renameFolder(a, f) {
      return o(ee(e.mediaFolderUrl, a), u("PUT", { name: f }));
    },
    async move(a, f, d = null) {
      return c(await o(ee(e.mediaMoveUrl, a), u("PATCH", { folderId: f, ...d !== null ? { version: d } : {} })));
    },
    async updateItem(a, f) {
      return c(await o(ee(e.mediaMetadataUrl, a), u("PUT", f)));
    },
    async archiveItem(a, f) {
      return c(await o(ee(e.mediaArchiveUrl, a), u("POST", { version: f })));
    },
    async restoreItem(a, f) {
      return c(await o(ee(e.mediaRestoreUrl, a), u("POST", { version: f })));
    },
    async batch(a) {
      return (await o(e.mediaBatchUrl, u("POST", a))).items;
    },
    async addVideo(a, f = "", d = null, _ = {}) {
      return c(await o(e.mediaVideoUrl, { ...u("POST", { url: a, name: f, folderId: d }), ..._ }));
    },
    galleries({ search: a = "", offset: f = 0, limit: d = 24, status: _ = "active" } = {}, h = {}) {
      const p = new URL(e.galleryLibraryUrl, "http://cms.local");
      return p.searchParams.set("offset", String(f)), p.searchParams.set("limit", String(d)), p.searchParams.set("status", _), a.trim() ? p.searchParams.set("search", a.trim()) : p.searchParams.delete("search"), o(/^https?:\/\//.test(e.galleryLibraryUrl) ? p.toString() : p.pathname + p.search, h);
    },
    async gallery(a, f = {}) {
      const d = await o(ee(e.galleryItemUrl, a), f);
      return d.gallery || d;
    },
    async createGallery(a, f = {}) {
      const d = await o(e.galleryLibraryUrl, { ...u("POST", a), ...f });
      return d.gallery || d;
    },
    async updateGallery(a, f, d = {}) {
      const _ = await o(ee(e.galleryItemUrl, a), { ...u("PUT", f), ...d });
      return _.gallery || _;
    },
    async archiveGallery(a, f, d = {}) {
      const _ = await o(ee(e.galleryArchiveUrl, a), { ...u("POST", { version: f }), ...d });
      return _.gallery || _;
    },
    async restoreGallery(a, f, d = {}) {
      const _ = await o(ee(e.galleryRestoreUrl, a), { ...u("POST", { version: f }), ...d });
      return _.gallery || _;
    },
    async upload(a, f = null, { uploadKey: d, ..._ } = {}) {
      const h = new FormData();
      return h.append(e.mediaUploadUrl ? "file" : "image", a), f && h.append("folderId", f), d && h.append("uploadKey", d), c(await o(e.mediaUploadUrl || e.imageUploadUrl, { ..._, method: "POST", body: h, timeout: n, retryableUpload: !!d }));
    }
  };
}
async function $e(e, t, r) {
  try {
    const { default: n } = await t;
    e.replaceChildren(), Ss(n, { target: e, props: r });
  } catch (n) {
    const s = document.createElement("p");
    s.setAttribute("role", "alert"), s.textContent = "This control could not load. Reload the page to try again.", e.append(s), console.error(n);
  }
}
const Dt = document.querySelector("[data-editor-config]");
if (Dt) {
  const e = JSON.parse(Dt.dataset.editorConfig);
  $e(Dt, import("./PageEditor-BLDAzuLd.js"), { config: e });
}
const Lt = document.querySelector("[data-media-config]");
if (Lt) {
  const e = JSON.parse(Lt.dataset.mediaConfig);
  $e(Lt, import("./MediaWorkspace-uyYe1PN2.js"), { config: e, media: Is(e) });
}
const Ut = document.querySelector("[data-navigation-config]");
if (Ut) {
  const e = JSON.parse(Ut.dataset.navigationConfig);
  $e(Ut, import("./SiteNavigation-EJcgV9S7.js"), { config: e });
}
for (const e of document.querySelectorAll("[data-document-field]")) {
  const t = document.getElementById(e.dataset.documentField);
  if (!t) continue;
  const r = JSON.parse(e.dataset.documentConfig);
  $e(e, import("./InlineDocumentField-BlBeqb5C.js"), { field: t, config: r });
}
for (const e of document.querySelectorAll("[data-site-image-field]")) {
  const t = document.getElementById(e.dataset.siteImageField);
  if (!t) continue;
  const r = JSON.parse(e.dataset.siteImageConfig), n = e.dataset.siteImageLabel;
  $e(e, import("./SiteImageField-DqTepXgT.js"), { field: t, config: r, label: n });
}
for (const e of document.querySelectorAll("[data-site-links-field]")) {
  const t = document.getElementById(e.dataset.siteLinksField);
  t && $e(e, import("./SiteLinksField-BAqwhGDU.js"), { field: t });
}
export {
  tr as $,
  _i as A,
  Hr as B,
  T as C,
  Ii as D,
  ot as E,
  ee as F,
  Os as G,
  xi as H,
  Rs as I,
  _e as J,
  Pt as K,
  Ri as L,
  m as M,
  Ws as N,
  Me as O,
  St as P,
  st as Q,
  Jn as R,
  ht as S,
  Bn as T,
  x as U,
  rt as V,
  ei as W,
  Hs as X,
  U as Y,
  zs as Z,
  Ys as _,
  us as a,
  si as a0,
  Js as a1,
  Se as a2,
  nt as a3,
  Ns as a4,
  ir as a5,
  Wn as a6,
  Ks as a7,
  $s as a8,
  yi as a9,
  Ci as aA,
  Fi as aB,
  Mi as aC,
  Oi as aD,
  As as aE,
  q as aF,
  kr as aG,
  wt as aH,
  Bs as aI,
  Fs as aJ,
  Qs as aK,
  cn as aL,
  js as aM,
  Vs as aN,
  ii as aO,
  qs as aP,
  K as aQ,
  oe as aR,
  Gs as aS,
  di as aT,
  It as aU,
  ae as aa,
  gt as ab,
  Te as ac,
  ls as ad,
  hi as ae,
  gi as af,
  vi as ag,
  wn as ah,
  En as ai,
  ri as aj,
  fn as ak,
  li as al,
  Zs as am,
  Ds as an,
  yn as ao,
  bn as ap,
  _n as aq,
  Cs as ar,
  Us as as,
  qn as at,
  Xs as au,
  bi as av,
  Ei as aw,
  ps as ax,
  ti as ay,
  Si as az,
  mi as b,
  oi as c,
  Ai as d,
  ki as e,
  me as f,
  ye as g,
  Pi as h,
  Dn as i,
  pe as j,
  ni as k,
  fi as l,
  et as m,
  Ti as n,
  ui as o,
  Nn as p,
  wi as q,
  ns as r,
  ci as s,
  zr as t,
  pi as u,
  Is as v,
  ai as w,
  ss as x,
  Ms as y,
  pn as z
};
