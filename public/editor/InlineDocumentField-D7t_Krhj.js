import { i as _, c as R, f as w } from "./disclose-version-B3zAVegN.js";
import { o as B, a as J } from "./index-client-_R-XXeIF.js";
import { a as x, j as m, l as N, i as O, p as T, v as j, s as i, g as t, n as l, c as z, b as D, e as H, f as Q, o as V } from "./main-BZsBfmHH.js";
import { p as W } from "./props-BVSIQlS-.js";
import { R as X, e as Y, w as f, G as Z, P as $ } from "./GalleryDialog-DquSAR_8.js";
import { M as ee } from "./MediaLibrary-BRHaQq2a.js";
import { a as te, i as re } from "./image-policy-dzrPpgfP.js";
var ne = w('<p class="form-alert" role="alert"> </p>'), ae = w('<div class="inline-document-editor"><!> <!> <p class="microcopy">Use / for blocks or insert a saved pattern. Keep this area short and useful.</p> <!> <!></div>');
function ge(E, o) {
  T(o, !0);
  let v = W(o, "field", 7);
  const b = x(() => j(o.config)), I = x(() => o.config.galleryItemUrl ? (e, r) => b.gallery(e, r) : null);
  let n = m(null);
  const y = "This content could not be read. Edit the content to replace it, or reload the saved version.";
  function k(e) {
    const r = JSON.parse(e);
    if (!r || Array.isArray(r) || r.version !== 1 || r.type !== "doc" || !Array.isArray(r.content)) throw new Error(y);
    return r;
  }
  const p = x(() => {
    try {
      return { document: k(v().value), error: "" };
    } catch {
      return { document: Y(), error: y };
    }
  });
  let c, s = m(null), d = m(null), u = m(N(p.error)), L = !1;
  function K(e) {
    !L && (L = !0, p.error) || (v().value = JSON.stringify(e), i(
      u,
      f(e) ? "" : "Keep sidebar content below 25 KB and use static blocks.",
      !0
    ));
  }
  B(() => {
    const e = c.closest("form"), r = (a) => {
      var g;
      try {
        if (f(k(v().value))) return;
        i(u, "Keep sidebar content below 25 KB and use static blocks.");
      } catch {
        i(u, y);
      }
      a.preventDefault(), (g = c.querySelector('[role="textbox"]')) == null || g.focus();
    };
    return e == null || e.addEventListener("submit", r), () => e == null ? void 0 : e.removeEventListener("submit", r);
  });
  var h = ae(), S = z(h);
  {
    let e = l(() => o.config.mediaLibraryUrl ? (a) => {
      i(n, { ...a, kind: "image" });
    } : null), r = l(() => o.config.mediaLibraryUrl ? (a) => {
      i(n, a);
    } : null);
    X(S, {
      get resolveGallery() {
        return I;
      },
      get initialDocument() {
        return p.document;
      },
      ariaLabel: "Custom sidebar content",
      get isImageSource() {
        return re;
      },
      get isFileSource() {
        return te;
      },
      get onRequestImage() {
        return t(e);
      },
      get onRequestMedia() {
        return t(r);
      },
      onReady: (a) => {
        i(s, a);
      },
      onChange: K,
      onRequestPatterns: (a) => {
        i(d, { ...a, mode: "insert" });
      }
    });
  }
  var q = D(S, 2);
  {
    var M = (e) => {
      var r = ne(), a = V(r, !0);
      H(() => Q(a, t(u))), R(e, r);
    };
    _(q, (e) => {
      t(u) && e(M);
    });
  }
  var C = D(q, 4);
  {
    var U = (e) => {
      {
        let r = l(() => ({ ...o.config, mediaContentLabel: "content area" })), a = l(() => t(n).position ?? null);
        Z(e, {
          get editor() {
            return t(s);
          },
          get media() {
            return b;
          },
          get config() {
            return t(r);
          },
          get index() {
            return t(n).index;
          },
          get position() {
            return t(a);
          },
          get range() {
            return t(n).range;
          },
          get validateDocument() {
            return f;
          },
          onclose: () => {
            i(n, null);
          }
        });
      }
    }, A = (e) => {
      {
        let r = l(() => ({ ...o.config, mediaContentLabel: "content area" })), a = l(() => t(n).position ?? null), g = l(() => t(n).kind || "image"), P = l(() => t(n).sourceUrl || t(n).source || "");
        ee(e, {
          get editor() {
            return t(s);
          },
          get media() {
            return b;
          },
          get config() {
            return t(r);
          },
          get index() {
            return t(n).index;
          },
          get position() {
            return t(a);
          },
          get range() {
            return t(n).range;
          },
          get kind() {
            return t(g);
          },
          get initialSource() {
            return t(P);
          },
          onclose: () => {
            i(n, null);
          }
        });
      }
    };
    _(C, (e) => {
      t(n) && t(s) && t(n).kind === "gallery" ? e(U) : t(n) && t(s) && e(A, 1);
    });
  }
  var G = D(C, 2);
  {
    var F = (e) => {
      $(e, {
        get config() {
          return o.config;
        },
        get editor() {
          return t(s);
        },
        get request() {
          return t(d);
        },
        get validateDocument() {
          return f;
        },
        onclose: () => {
          i(d, null);
        }
      });
    };
    _(G, (e) => {
      t(d) && t(s) && e(F);
    });
  }
  J(h, (e) => c = e, () => c), R(E, h), O();
}
export {
  ge as default
};
