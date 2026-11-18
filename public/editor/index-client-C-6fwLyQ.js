import { aj as y, M as o, q as _, a as i, r as E, aD as S, ag as b, aE as m, C as w, aF as M, a3 as T, u as x } from "./main-BEQVKXdx.js";
function B(a) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function D(a, e, t = e) {
  var s = /* @__PURE__ */ new WeakSet();
  y(a, "input", async (f) => {
    var c = f ? a.defaultValue : a.value;
    if (c = d(a) ? h(c) : c, t(c), o !== null && s.add(o), await _(), c !== (c = e())) {
      var n = a.selectionStart, r = a.selectionEnd, l = a.value.length;
      if (a.value = c ?? "", r !== null) {
        var v = a.value.length;
        n === r && r === l && v > l ? (a.selectionStart = v, a.selectionEnd = v) : (a.selectionStart = n, a.selectionEnd = Math.min(r, v));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  i(e) == null && a.value && (t(d(a) ? h(a.value) : a.value), o !== null && s.add(o)), E(() => {
    var f = e();
    if (a === document.activeElement) {
      var c = (
        /** @type {Batch} */
        o
      );
      if (s.has(c))
        return;
    }
    d(a) && f === h(a.value) || a.type === "date" && !f && !a.value || f !== a.value && (a.value = f ?? "");
  });
}
function O(a, e, t = e) {
  y(a, "change", (s) => {
    var f = s ? a.defaultChecked : a.checked;
    t(f);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  i(e) == null && t(a.checked), E(() => {
    var s = e();
    a.checked = !!s;
  });
}
function d(a) {
  var e = a.type;
  return e === "number" || e === "range";
}
function h(a) {
  return a === "" ? null : +a;
}
function k(a, e) {
  return a === e || (a == null ? void 0 : a[T]) === e;
}
function Y(a = m(), e, t, s) {
  var f = (
    /** @type {ComponentContext} */
    S.r
  ), c = (
    /** @type {Effect} */
    w
  );
  return b(() => {
    var n, r;
    return E(() => {
      n = r, r = [], i(() => {
        k(t(...r), a) || (e(a, ...r), n && k(t(...n), a) && e(null, ...n));
      });
    }), () => {
      let l = c;
      for (; l !== f && l.parent !== null && l.parent.f & M; )
        l = l.parent;
      const v = () => {
        r && k(t(...r), a) && e(null, ...r);
      }, u = l.teardown;
      l.teardown = () => {
        v(), u == null || u();
      };
    };
  }), a;
}
function j(a) {
  S === null && B(), x(() => {
    const e = i(a);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
export {
  Y as a,
  D as b,
  O as c,
  j as o
};
