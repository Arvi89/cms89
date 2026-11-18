import { i as R, c as U, f as F, s as w } from "./disclose-version-B3zAVegN.js";
import { a as S, j as o, l as b, e as W, h as k, i as j, p as x, g as e, c as G, b as P, s as l, d as I } from "./main-BZsBfmHH.js";
import { a as _ } from "./index-client-_R-XXeIF.js";
import { M as z } from "./MediaLibrary-BRHaQq2a.js";
import { G as A, g as B } from "./GalleriesWorkspace-CJnvQFYJ.js";
var E = F('<div class="media-workspace"><nav class="media-workspace-tabs" aria-label="Media views"><button type="button">Files</button><button type="button">Galleries</button></nav> <!></div>');
function Q(M, n) {
  x(n, !0);
  const m = S(() => {
    try {
      const a = new URL(window.location.href), t = a.searchParams.get("gallery");
      return {
        view: a.searchParams.get("view") === "galleries" || /^[a-f0-9]{32}$/.test(t || "") ? "galleries" : "files",
        gallery: /^[a-f0-9]{32}$/.test(t || "") ? t : null
      };
    } catch {
      return { view: "files", gallery: null };
    }
  });
  let r = o(b(m.view)), u = o(b(m.gallery)), c = o(void 0), i = o(void 0), f = o(null);
  function y(a) {
    const t = () => {
      l(r, a, !0), l(u, null), l(f, null);
      try {
        const s = new URL(window.location.href);
        s.searchParams.delete("gallery"), a === "galleries" ? s.searchParams.set("view", "galleries") : s.searchParams.delete("view"), history.replaceState(history.state, "", s);
      } catch {
      }
    };
    e(r) === "galleries" && e(c) ? e(c).requestClose(t) : e(r) === "files" && e(i) ? e(i).requestClose(t) : t();
  }
  function C(a) {
    const t = B(a), s = () => {
      l(r, "galleries"), l(u, null), l(f, t);
      try {
        const d = new URL(window.location.href);
        d.searchParams.delete("gallery"), d.searchParams.set("view", "galleries"), history.replaceState(history.state, "", d);
      } catch {
      }
    };
    e(i) ? e(i).requestClose(s) : s();
  }
  var v = E(), h = G(v), g = G(h), p = P(g), L = P(h, 2);
  {
    var q = (a) => {
      _(
        A(a, {
          get media() {
            return n.media;
          },
          get config() {
            return n.config;
          },
          get initialGalleryId() {
            return e(u);
          },
          get initialGalleryDraft() {
            return e(f);
          }
        }),
        (t) => l(c, t, !0),
        () => e(c)
      );
    }, D = (a) => {
      _(
        z(a, {
          get media() {
            return n.media;
          },
          get config() {
            return n.config;
          },
          standalone: !0,
          onCreateGallery: C
        }),
        (t) => l(i, t, !0),
        () => e(i)
      );
    };
    R(L, (a) => {
      e(r) === "galleries" ? a(q) : a(D, -1);
    });
  }
  W(() => {
    w(g, "aria-pressed", e(r) === "files"), w(p, "aria-pressed", e(r) === "galleries");
  }), k("click", g, () => y("files")), k("click", p, () => y("galleries")), U(M, v), j();
}
I(["click"]);
export {
  Q as default
};
