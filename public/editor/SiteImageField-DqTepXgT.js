import { B as G, p as $, i as T, c as l, f, s as C, e as ee, g as J } from "./disclose-version-it_X90gI.js";
import { x as K, I as ae, J as te, K as w, M, O as re, P as se, Q as ne, R as ie, S as P, U as le, T as oe, E as ve, j as U, a as D, b as x, h as A, i as ce, p as ue, v as de, f as R, c as O, s as k, d as me, g as r, e as fe, o as H, l as L } from "./main-C9mseZiA.js";
import { p as j } from "./props-uXCzl9lQ.js";
import { i as q } from "./image-policy-dzrPpgfP.js";
const ge = 0, z = 1, pe = 2;
function _e(b, n, g, s, a) {
  var p = (
    /** @type {V} */
    le
  ), o = P(p), c = P(p), u = new G(b);
  K(() => {
    var h = (
      /** @type {Batch} */
      M
    ), y = n(), E = !1;
    if (ae(y)) {
      var S = oe(), _ = !1;
      const d = (m) => {
        if (!E) {
          _ = !0, S(!1), M === h && h.deactivate(), re.ensure();
          try {
            m();
          } finally {
            se(!1), ne || ie();
          }
        }
      };
      y.then(
        (m) => {
          d(() => {
            w(o, m), u.ensure(z, s && ((I) => s(I, o)));
          });
        },
        (m) => {
          d(() => {
            if (w(c, m), u.ensure(pe, a && ((I) => a(I, c))), !a)
              throw c.v;
          });
        }
      ), te(() => {
        _ || d(() => {
          u.ensure(ge, g);
        });
      });
    } else
      w(o, y), u.ensure(z, s && ((d) => s(d, o)));
    return () => {
      E = !0;
    };
  });
}
function be(b, n, g) {
  var s = new G(b);
  K(() => {
    var a = n() ?? null;
    s.ensure(a, a && ((p) => g(p, a)));
  }, ve);
}
var he = f('<div class="site-image-preview svelte-1hnn1nd"><img loading="lazy" class="svelte-1hnn1nd"/></div>'), ye = f('<div class="site-image-empty svelte-1hnn1nd">No image selected</div>'), Ie = f('<button type="button" class="text-link">Remove</button>'), Ne = f('<label class="svelte-1hnn1nd">Alternative text<input type="text" maxlength="255" class="svelte-1hnn1nd"/></label>'), ke = f('<p role="alert">The media library could not load. Reload the page to try again.</p>'), Ee = f('<p role="status">Opening media library…</p>'), Se = f('<div class="site-image-field"><!> <div class="site-image-actions svelte-1hnn1nd"><button type="button" class="button button-secondary button-small"> </button><!></div> <!> <!></div>');
function Ae(b, n) {
  const g = $();
  ue(n, !0);
  let s = j(n, "field", 7);
  j(n, "label", 3, "Site image");
  let a = U(D(() => {
    try {
      const e = JSON.parse(s().value);
      return q(e == null ? void 0 : e.src) ? e : null;
    } catch {
      return null;
    }
  }));
  const p = D(() => de(n.config));
  let o = U(!1);
  function c(e) {
    R(a, e && q(e.src) ? { src: e.src, alt: e.alt || "" } : null), s().value = JSON.stringify(r(a)), s().dispatchEvent(new Event("change", { bubbles: !0 }));
  }
  var u = Se(), h = O(u);
  {
    var y = (e) => {
      var t = he(), v = H(t);
      x(() => {
        C(v, "src", r(a).src), C(v, "alt", r(a).alt);
      }), l(e, t);
    }, E = (e) => {
      var t = ye();
      l(e, t);
    };
    T(h, (e) => {
      r(a) ? e(y) : e(E, -1);
    });
  }
  var S = k(h, 2), _ = O(S), d = H(_, !0), m = k(_);
  {
    var I = (e) => {
      var t = Ie();
      A("click", t, () => c(null)), l(e, t);
    };
    T(m, (e) => {
      r(a) && e(I);
    });
  }
  var B = k(S, 2);
  {
    var Q = (e) => {
      var t = Ne(), v = k(O(t));
      x(() => {
        C(t, "for", g + "-alt"), C(v, "id", g + "-alt"), ee(v, r(a).alt);
      }), A("input", v, (i) => c({ ...r(a), alt: i.currentTarget.value })), l(e, t);
    };
    T(B, (e) => {
      r(a) && e(Q);
    });
  }
  var Z = k(B, 2);
  {
    var V = (e) => {
      var t = J(), v = L(t);
      _e(
        v,
        () => import("./MediaLibrary-CoWEHwZF.js").then((i) => i.af),
        (i) => {
          var N = Ee();
          l(i, N);
        },
        (i, N) => {
          var F = J(), W = L(F);
          be(W, () => r(N).default, (X, Y) => {
            Y(X, {
              get config() {
                return n.config;
              },
              get media() {
                return p;
              },
              get initialImage() {
                return r(a);
              },
              selectionLabel: "Use image",
              onSelectImage: c,
              onclose: () => {
                R(o, !1);
              }
            });
          }), l(i, F);
        },
        (i) => {
          var N = ke();
          l(i, N);
        }
      ), l(e, t);
    };
    T(Z, (e) => {
      r(o) && e(V);
    });
  }
  x(() => fe(d, r(a) ? "Change image" : "Choose image")), A("click", _, () => {
    R(o, !0);
  }), l(b, u), ce();
}
me(["click", "input"]);
export {
  Ae as default
};
