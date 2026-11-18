import { B as G, p as $, i as T, c as l, f, s as C, d as ee, j as J } from "./disclose-version-B3zAVegN.js";
import { x as K, I as ae, J as te, K as w, M, O as re, P as se, Q as ne, R as ie, S as P, U as le, T as oe, E as ve, j as U, a as j, e as x, h as A, i as ce, p as ue, v as de, s as R, c as O, b as N, d as me, g as r, f as fe, o as D, k as H } from "./main-BZsBfmHH.js";
import { p as L } from "./props-BVSIQlS-.js";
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
            w(o, m), u.ensure(z, s && ((k) => s(k, o)));
          });
        },
        (m) => {
          d(() => {
            if (w(c, m), u.ensure(pe, a && ((k) => a(k, c))), !a)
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
var he = f('<div class="site-image-preview svelte-1hnn1nd"><img loading="lazy" class="svelte-1hnn1nd"/></div>'), ye = f('<div class="site-image-empty svelte-1hnn1nd">No image selected</div>'), ke = f('<button type="button" class="text-link">Remove</button>'), Ie = f('<label class="svelte-1hnn1nd">Alternative text<input type="text" maxlength="255" class="svelte-1hnn1nd"/></label>'), Ne = f('<p role="alert">The media library could not load. Reload the page to try again.</p>'), Ee = f('<p role="status">Opening media library…</p>'), Se = f('<div class="site-image-field"><!> <div class="site-image-actions svelte-1hnn1nd"><button type="button" class="button button-secondary button-small"> </button><!></div> <!> <!></div>');
function Ae(b, n) {
  const g = $();
  ue(n, !0);
  let s = L(n, "field", 7);
  L(n, "label", 3, "Site image");
  let a = U(j(() => {
    try {
      const e = JSON.parse(s().value);
      return q(e == null ? void 0 : e.src) ? e : null;
    } catch {
      return null;
    }
  }));
  const p = j(() => de(n.config));
  let o = U(!1);
  function c(e) {
    R(a, e && q(e.src) ? { src: e.src, alt: e.alt || "" } : null), s().value = JSON.stringify(r(a)), s().dispatchEvent(new Event("change", { bubbles: !0 }));
  }
  var u = Se(), h = O(u);
  {
    var y = (e) => {
      var t = he(), v = D(t);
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
  var S = N(h, 2), _ = O(S), d = D(_, !0), m = N(_);
  {
    var k = (e) => {
      var t = ke();
      A("click", t, () => c(null)), l(e, t);
    };
    T(m, (e) => {
      r(a) && e(k);
    });
  }
  var B = N(S, 2);
  {
    var Q = (e) => {
      var t = Ie(), v = N(O(t));
      x(() => {
        C(t, "for", g + "-alt"), C(v, "id", g + "-alt"), ee(v, r(a).alt);
      }), A("input", v, (i) => c({ ...r(a), alt: i.currentTarget.value })), l(e, t);
    };
    T(B, (e) => {
      r(a) && e(Q);
    });
  }
  var Z = N(B, 2);
  {
    var V = (e) => {
      var t = J(), v = H(t);
      _e(
        v,
        () => import("./MediaLibrary-BRHaQq2a.js").then((i) => i.ad),
        (i) => {
          var I = Ee();
          l(i, I);
        },
        (i, I) => {
          var F = J(), W = H(F);
          be(W, () => r(I).default, (X, Y) => {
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
          var I = Ne();
          l(i, I);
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
