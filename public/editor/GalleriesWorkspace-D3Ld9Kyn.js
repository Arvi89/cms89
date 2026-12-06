import { B as at, l as tt, p as rt, i as _, a as Oa, s as x, h as qa, c as i, d as Ia, k as lt, f as d, m as ja, t as za, e as nt } from "./disclose-version-it_X90gI.js";
import { o as Ka, b as Da, c as st, a as Ra } from "./index-client-DHwHkas3.js";
import { x as it, E as ot, A as ut, B as dt, C as ct, t as vt, N as gt, D as yt, F as bt, G as ft, d as Ha, p as Ja, a as ca, j as k, m as Ee, u as Ma, g as e, l as va, s as l, c as o, b, e as m, h as p, n as da, f as t, i as Va, k as ce, o as S, L as Ba, H as ht, q as Fa, y as _t } from "./main-C9mseZiA.js";
import { M as pt, k as mt } from "./MediaLibrary-CoWEHwZF.js";
import { e as He, i as Ca } from "./each-B_P0p6fH.js";
import { p as ee } from "./props-uXCzl9lQ.js";
let kt = !1;
function Wa(y, s, A, C, Je, Ve) {
  var I = null, We = (
    /** @type {TemplateNode} */
    y
  ), Ae = new at(We, !1);
  it(() => {
    const ae = s() || null;
    var Qe = ae === "svg" ? gt : void 0;
    if (ae === null) {
      Ae.ensure(null, null);
      return;
    }
    return Ae.ensure(ae, (Oe) => {
      if (ae) {
        var ye = kt;
        if (I = ut(ae, Qe), tt(I, I), C) {
          var f = null, ne = I.appendChild(dt());
          C(I, ne), f == null || f.remove();
        }
        ct.nodes.end = I, ye || Oe.before(I);
      }
    }), () => {
    };
  }, ot), vt(() => {
  });
}
function Qa(y) {
  return { src: y.src, alt: typeof y.alt == "string" ? y.alt : "", caption: typeof y.caption == "string" ? y.caption : "" };
}
function Cr(y) {
  if (!Array.isArray(y) || !y.length || y.length > 20 || y.some((s) => ft(s) !== "image" || s.archived))
    throw new Error("Choose 1 to 20 active images to create a gallery.");
  return { name: "", images: y.map(Qa), layout: "grid", columns: 3, lightbox: !0 };
}
function Na(y, s = {}) {
  if (y.thumbnailSrc) return y.thumbnailSrc;
  const A = yt(y.src);
  return A && s.mediaThumbnailUrl ? bt(s.mediaThumbnailUrl, A) : y.src;
}
const Sa = 20;
function Xa(y = {}) {
  return {
    name: y.name || "",
    images: (y.images || []).map(({ src: s, alt: A = "", caption: C = "" }) => ({ src: s, alt: A, caption: C })),
    layout: y.layout || "grid",
    columns: y.columns || 3,
    lightbox: y.lightbox ?? !0
  };
}
function Ya(y, s) {
  const A = y.type === "page" ? s.pageEditUrl : y.type === "post" ? s.postEditUrl : y.type === "pattern" ? s.patternEditUrl : y.type === "theme" ? s.themeAreasUrl : null;
  return A ? A.replace("{id}", encodeURIComponent(y.id)) : null;
}
function wt(y) {
  return ({ page: "Page", post: "Post", pattern: "Pattern", theme: "Theme area" }[y.type] || "Content") + " · " + (y.published ? y.draft ? "Draft and live" : "Live" : "Draft");
}
var xt = d('<span class="badge"> </span>'), St = d('<button class="button button-small button-secondary" type="button"> </button>'), Ct = d('<div class="gallery-notice" role="status"><span>This gallery is archived. Existing pages keep displaying it.</span><!></div>'), Tt = d('<p class="gallery-notice"> </p>'), Gt = d('<p class="gallery-note">Save a named gallery to reuse across pages and posts. Its images stay in your media library.</p>'), Et = d('<label>Columns<select aria-label="Columns"><option>2 columns</option><option>3 columns</option><option>4 columns</option></select></label>'), Lt = d('<span class="gallery-image-has-text" title="Has a caption" aria-label="Has a caption">≡</span>'), Ut = d('<li><button type="button" class="gallery-image-select"><img alt="" loading="lazy" decoding="async"/><span class="gallery-image-number"> </span><!></button> <div class="gallery-image-actions"><button type="button" class="gallery-drag">⠿</button> <button type="button">←</button> <button type="button">→</button> <button type="button" class="danger-text">×</button></div></li>'), At = d('<aside class="gallery-image-inspector" aria-label="Selected image text"><h3> </h3> <label>Alternative text<input maxlength="500" placeholder="Describe what matters in the image"/></label> <p class="gallery-note">Leave empty for a decorative image.</p> <label>Caption<textarea rows="3" maxlength="1000" placeholder="Optional context below this image"></textarea></label> <p class="gallery-note">This text is shared wherever the gallery is used.</p></aside>'), Dt = d("<figcaption> </figcaption>"), It = d('<figure><img loading="lazy" decoding="async"/><!></figure>'), Rt = d('<p class="gallery-note"> </p>'), Mt = d('<div class="gallery-edit-content"><ol class="gallery-image-order" aria-label="Gallery image order"></ol> <!></div> <details class="gallery-layout-preview"><summary>Preview layout</summary><div class="gallery-preview-images"></div><!><p class="gallery-note">Your theme styles the gallery on the website.</p></details>', 1), Nt = d('<div class="galleries-empty"><span aria-hidden="true">▧</span><h3>Start with your images</h3><p>Choose reusable images from the library or upload new ones.</p><button class="button button-secondary" type="button">Choose images</button></div>'), Pt = d('<button class="button button-secondary button-small" type="button">Reload latest</button>'), Ot = d('<div><button class="button button-secondary button-small" type="button">Download draft</button><!></div>'), qt = d('<div class="gallery-error" role="alert"><p> </p><!></div>'), Bt = d('<div class="gallery-discard" role="alert"><strong>Discard unsaved changes?</strong><p>Your saved gallery will stay as it is.</p><div><button class="button button-secondary button-small" type="button">Keep editing</button><button class="button button-small" type="button">Discard changes</button></div></div>'), Ft = d('<div class="gallery-discard" role="alert"><strong>Archive this gallery?</strong><p>It will be hidden from the gallery picker. Existing pages and images stay in place.</p><div><button class="button button-secondary button-small" type="button">Keep gallery</button><button class="button button-small" type="button">Archive gallery</button></div></div>'), Yt = d('<button class="gallery-text-button" type="button">Archive</button>'), jt = d('<button class="button" type="submit"> </button>'), zt = d('<a target="_blank" rel="noopener noreferrer"> </a>'), Kt = d("<strong> </strong>"), Ht = d("<li><!><small> </small></li>"), Jt = d('<details class="gallery-usages"><summary> </summary><ul></ul></details>'), Vt = d('<section class="gallery-editor"><header class="gallery-editor-heading"><div><button type="button" class="gallery-back">← Galleries</button><!></div> <!></header> <!> <form><fieldset class="gallery-fields"><div class="gallery-editor-basics"><label class="gallery-name">Gallery name<input maxlength="120" required="" placeholder="For example, A weekend in Paris"/></label> <label>Layout<select aria-label="Layout"><option>Image grid</option><option>Slideshow</option></select></label> <!> <label class="gallery-choice"><input type="checkbox"/> Enlarge on click</label></div> <div class="gallery-images-heading"><div><h3>Images <span> </span></h3><p class="gallery-note">Drag a handle or use the arrows to arrange images. Select an image to edit its text.</p></div><button class="button button-secondary button-small" type="button">Add images</button></div> <!></fieldset> <!> <!> <!> <footer class="gallery-editor-footer"><!> <span> </span> <button class="button button-secondary" type="button">Back to galleries</button> <!></footer></form> <!></section> <!>', 1);
function Wt(y, s) {
  const A = rt();
  Ja(s, !0);
  let C = ee(s, "gallery", 3, null), Je = ee(s, "onarchive", 3, null), Ve = ee(s, "onrestore", 3, null), I = ee(s, "onreload", 3, null), We = ee(s, "headingLevel", 3, 2), Ae = ee(s, "ondirtychange", 3, () => {
  });
  const ae = ca(() => Xa(C() || {})), Qe = JSON.stringify(ae);
  let Oe = 0, ye = k(Ee(ae.name)), f = k(Ee(ae.images.map((a) => ({ ...a, key: String(Oe++) })))), ne = k(Ee(ae.layout)), se = k(Ee(ae.columns)), Le = k(Ee(ae.lightbox)), ie = k(Ee(ae.images.length ? "0" : null)), ve = k(!1), T = k(!1), te = k(""), be = k(!1), X = k(null), G = k(null), B = k(!1), L = k(void 0);
  const Z = ce(() => {
    var a;
    return ((a = C()) == null ? void 0 : a.archived) === !0;
  }), De = ce(() => ({
    name: e(ye),
    images: e(f).map(({ src: a, alt: r, caption: n }) => ({ src: a, alt: r, caption: n })),
    layout: e(ne),
    columns: e(se),
    lightbox: e(Le)
  })), oe = ce(() => JSON.stringify(e(De)) !== Qe), we = ce(() => e(f).find((a) => a.key === e(ie)) || null), $ = ce(() => e(f).findIndex((a) => a.key === e(ie))), xe = ce(() => e(f).map((a) => a.src.split("/").at(-1)));
  Ma(() => {
    Ae()(e(oe));
  }), Ka(() => {
    var r;
    (r = e(L)) == null || r.focus();
    const a = (n) => {
      e(oe) && (n.preventDefault(), n.returnValue = "");
    };
    return window.addEventListener("beforeunload", a), () => window.removeEventListener("beforeunload", a);
  });
  function Te(a = s.oncancel) {
    return e(T) ? !1 : e(oe) ? (t(G, a, !0), !1) : (a == null || a(), !0);
  }
  function qe(a) {
    var g;
    const r = new Set(e(f).map((h) => h.src)), n = a.filter((h) => !r.has(h.src)).slice(0, Sa - e(f).length).map((h) => ({ ...Qa(h), key: String(Oe++) }));
    t(f, [...e(f), ...n], !0), t(ie, ((g = n[0]) == null ? void 0 : g.key) ?? e(ie), !0), t(ve, !1), t(te, "");
  }
  function J(a, r) {
    if (e(T) || e(Z) || a === r || r < 0 || r >= e(f).length) return;
    const n = [...e(f)], [g] = n.splice(a, 1);
    n.splice(r, 0, g), t(f, n, !0);
  }
  function Be(a) {
    var n;
    const r = e(f).findIndex((g) => g.key === a.key);
    t(f, e(f).filter((g) => g.key !== a.key), !0), e(ie) === a.key && t(ie, ((n = e(f)[Math.min(r, e(f).length - 1)]) == null ? void 0 : n.key) ?? null, !0);
  }
  async function Xe(a) {
    var r;
    if (a.preventDefault(), !(e(T) || e(Z) || e(be))) {
      if (!e(ye).trim()) {
        t(te, "Give this gallery a name.");
        return;
      }
      if (!e(f).length) {
        t(te, "Add at least one image.");
        return;
      }
      t(T, !0), t(te, "");
      try {
        await s.onsave({
          ...e(De),
          name: e(ye).trim(),
          ...(r = C()) != null && r.id ? { version: C().version } : {}
        });
      } catch (n) {
        t(be, n.status === 409), t(
          te,
          e(be) ? "This gallery changed elsewhere. Your edits are still here. Reload the latest version before saving again." : n.message || "The gallery could not be saved. Your edits are still here.",
          !0
        );
      } finally {
        t(T, !1);
      }
    }
  }
  async function Ze() {
    var a, r;
    if (!(e(T) || e(oe))) {
      t(T, !0), t(te, "");
      try {
        await (e(Z) ? (a = Ve()) == null ? void 0 : a(C()) : (r = Je()) == null ? void 0 : r(C())), t(B, !1);
      } catch (n) {
        t(be, n.status === 409), t(te, n.message || "The gallery could not be updated.", !0);
      } finally {
        t(T, !1);
      }
    }
  }
  function Se() {
    const a = URL.createObjectURL(new Blob([JSON.stringify(e(De), null, 2)], { type: "application/json" })), r = document.createElement("a");
    r.href = a, r.download = "gallery-draft.json", r.click(), setTimeout(() => URL.revokeObjectURL(a), 1e3);
  }
  var $e = { requestCancel: Te }, ea = Vt(), aa = va(ea), ta = o(aa), ga = o(ta), Fe = o(ga), Ta = l(Fe);
  Wa(Ta, () => We() === 1 ? "h1" : "h2", !1, (a, r) => {
    Ra(a, (g) => t(L, g, !0), () => e(L)), ja(a, () => ({ tabindex: "-1" }));
    var n = za();
    b(() => {
      var g;
      return m(n, (g = C()) != null && g.id ? "Edit gallery" : "Create a gallery");
    }), i(r, n);
  });
  var ra = l(ga, 2);
  {
    var ya = (a) => {
      var r = xt(), n = S(r, !0);
      b(() => m(n, e(Z) ? "Archived" : "Shared gallery")), i(a, r);
    };
    _(ra, (a) => {
      var r;
      (r = C()) != null && r.id && a(ya);
    });
  }
  var ba = l(ta, 2);
  {
    var Ye = (a) => {
      var r = Ct(), n = l(o(r));
      {
        var g = (h) => {
          var R = St(), M = S(R, !0);
          b(() => {
            R.disabled = e(T), m(M, e(T) ? "Restoring…" : "Restore gallery");
          }), p("click", R, Ze), i(h, R);
        };
        _(n, (h) => {
          Ve() && h(g);
        });
      }
      i(a, r);
    }, fa = (a) => {
      var r = Tt(), n = S(r);
      b(() => m(n, `Saving updates this gallery in ${C().publishedUsageCount ?? ""} live ${C().publishedUsageCount === 1 ? "place" : "places"}.`)), i(a, r);
    }, Ga = (a) => {
      var r = Gt();
      i(a, r);
    };
    _(ba, (a) => {
      var r;
      e(Z) ? a(Ye) : (r = C()) != null && r.publishedUsageCount ? a(fa, 1) : a(Ga, -1);
    });
  }
  var je = l(ba, 2), la = o(je), u = o(la), w = o(u), E = l(o(w)), P = l(w, 2), V = l(o(P)), Ie = o(V);
  Ie.value = Ie.__value = "grid";
  var Re = l(Ie);
  Re.value = Re.__value = "slideshow";
  var Ge;
  Oa(V);
  var Me = l(P, 2);
  {
    var K = (a) => {
      var r = Et(), n = l(o(r)), g = o(n);
      g.value = g.__value = 2;
      var h = l(g);
      h.value = h.__value = 3;
      var R = l(h);
      R.value = R.__value = 4;
      var M;
      Oa(n), b(() => {
        x(r, "for", A + "-columns"), x(n, "id", A + "-columns"), M !== (M = e(se)) && (n.value = (n.__value = M) ?? "", qa(n, M));
      }), p("change", n, (Q) => {
        t(se, Number(Q.currentTarget.value), !0);
      }), i(a, r);
    };
    _(Me, (a) => {
      e(ne) === "grid" && a(K);
    });
  }
  var ue = l(Me, 2), fe = o(ue), Ce = l(u, 2), re = o(Ce), Ne = o(re), ze = l(o(Ne)), na = S(ze), he = l(re), pe = l(Ce, 2);
  {
    var ha = (a) => {
      var r = Mt(), n = va(r), g = o(n);
      He(g, 23, () => e(f), (z) => z.key, (z, N, U) => {
        var Y = Ut();
        let le;
        var de = o(Y), ge = o(de), Ue = l(ge), Pe = S(Ue, !0), Za = l(Ue);
        {
          var $a = (ke) => {
            var xa = Lt();
            i(ke, xa);
          };
          _(Za, (ke) => {
            e(N).caption && ke($a);
          });
        }
        var et = l(de, 2), ua = o(et), ka = l(ua, 2), wa = l(ka, 2), Pa = l(wa, 2);
        b(
          (ke) => {
            le = Ia(Y, 1, "", null, le, {
              "is-dragging": e(X) === e(U),
              "is-selected": e(ie) === e(N).key
            }), x(de, "aria-label", "Edit text for image " + (e(U) + 1)), x(de, "aria-pressed", e(ie) === e(N).key), x(ge, "src", ke), m(Pe, e(U) + 1), x(ua, "draggable", !e(T) && !e(Z)), x(ua, "aria-label", "Drag image " + (e(U) + 1) + " to reorder"), x(ka, "aria-label", "Move image " + (e(U) + 1) + " earlier"), ka.disabled = e(U) === 0, x(wa, "aria-label", "Move image " + (e(U) + 1) + " later"), wa.disabled = e(U) === e(f).length - 1, x(Pa, "aria-label", "Remove image " + (e(U) + 1));
          },
          [() => Na(e(N), s.config)]
        ), da("dragover", Y, (ke) => {
          !e(Z) && !e(T) && ke.preventDefault();
        }), da("drop", Y, (ke) => {
          ke.preventDefault(), e(X) !== null && J(e(X), e(U)), t(X, null);
        }), p("click", de, () => {
          t(ie, e(N).key, !0);
        }), da("dragstart", ua, (ke) => {
          var xa;
          t(X, e(U), !0), (xa = ke.dataTransfer) == null || xa.setData("text/plain", String(e(U)));
        }), da("dragend", ua, () => {
          t(X, null);
        }), p("click", ka, () => J(e(U), e(U) - 1)), p("click", wa, () => J(e(U), e(U) + 1)), p("click", Pa, () => Be(e(N))), i(z, Y);
      });
      var h = l(g, 2);
      {
        var R = (z) => {
          var N = At(), U = o(N), Y = S(U), le = l(U, 2), de = l(o(le)), ge = l(le, 4), Ue = l(o(ge));
          b(() => {
            m(Y, `Image ${e($) + 1}`), x(le, "for", A + "-alt"), x(de, "id", A + "-alt"), x(ge, "for", A + "-caption"), x(Ue, "id", A + "-caption");
          }), Da(de, () => e(we).alt, (Pe) => e(we).alt = Pe), Da(Ue, () => e(we).caption, (Pe) => e(we).caption = Pe), i(z, N);
        };
        _(h, (z) => {
          e(we) && z(R);
        });
      }
      var M = l(n, 2), Q = l(o(M));
      let me;
      He(Q, 21, () => e(ne) === "slideshow" ? e(f).slice(0, 1) : e(f), Ca, (z, N) => {
        var U = It(), Y = o(U), le = l(Y);
        {
          var de = (ge) => {
            var Ue = Dt(), Pe = S(Ue, !0);
            b(() => m(Pe, e(N).caption)), i(ge, Ue);
          };
          _(le, (ge) => {
            e(N).caption && ge(de);
          });
        }
        b(
          (ge) => {
            x(Y, "src", ge), x(Y, "alt", e(N).alt);
          },
          [() => Na(e(N), s.config)]
        ), i(z, U);
      });
      var ia = l(Q);
      {
        var oa = (z) => {
          var N = Rt(), U = S(N);
          b(() => m(U, `Slide 1 of ${e(f).length ?? ""} · Readers advance manually.`)), i(z, N);
        };
        _(ia, (z) => {
          e(ne) === "slideshow" && z(oa);
        });
      }
      b(() => {
        x(Q, "data-layout", e(ne)), me = lt(Q, "", me, { "--gallery-preview-columns": e(se) });
      }), i(a, r);
    }, Ea = (a) => {
      var r = Nt(), n = l(o(r), 3);
      p("click", n, () => {
        t(ve, !0);
      }), i(a, r);
    };
    _(pe, (a) => {
      e(f).length ? a(ha) : a(Ea, -1);
    });
  }
  var sa = l(la, 2);
  {
    var _a = (a) => {
      var r = qt(), n = o(r), g = S(n, !0), h = l(n);
      {
        var R = (M) => {
          var Q = Ot(), me = o(Q), ia = l(me);
          {
            var oa = (z) => {
              var N = Pt();
              b(() => N.disabled = e(T)), p("click", N, () => Te(I())), i(z, N);
            };
            _(ia, (z) => {
              I() && z(oa);
            });
          }
          p("click", me, Se), i(M, Q);
        };
        _(h, (M) => {
          e(be) && M(R);
        });
      }
      b(() => m(g, e(te))), i(a, r);
    };
    _(sa, (a) => {
      e(te) && a(_a);
    });
  }
  var pa = l(sa, 2);
  {
    var La = (a) => {
      var r = Bt(), n = l(o(r), 2), g = o(n), h = l(g);
      p("click", g, () => {
        t(G, null);
      }), p("click", h, () => {
        const R = e(G);
        t(G, null), R == null || R();
      }), i(a, r);
    };
    _(pa, (a) => {
      e(G) && a(La);
    });
  }
  var ma = l(pa, 2);
  {
    var Ua = (a) => {
      var r = Ft(), n = l(o(r), 2), g = o(n), h = l(g);
      b(() => h.disabled = e(T)), p("click", g, () => {
        t(B, !1);
      }), p("click", h, Ze), i(a, r);
    };
    _(ma, (a) => {
      e(B) && a(Ua);
    });
  }
  var v = l(ma, 2), c = o(v);
  {
    var O = (a) => {
      var r = Yt();
      b(() => {
        r.disabled = e(T) || e(oe), x(r, "title", e(oe) ? "Save or discard changes before archiving" : void 0);
      }), p("click", r, () => {
        t(B, !0);
      }), i(a, r);
    };
    _(c, (a) => {
      var r;
      (r = C()) != null && r.id && !e(Z) && Je() && a(O);
    });
  }
  var q = l(c, 2), W = S(q, !0), H = l(q, 2), j = l(H, 2);
  {
    var D = (a) => {
      var r = jt(), n = S(r, !0);
      b(
        (g) => {
          var h;
          r.disabled = g, m(n, e(T) ? "Saving…" : (h = C()) != null && h.id ? "Save gallery" : "Create gallery");
        },
        [
          () => {
            var g;
            return e(T) || e(be) || !e(ye).trim() || !e(f).length || !!((g = C()) != null && g.id) && !e(oe);
          }
        ]
      ), i(a, r);
    };
    _(j, (a) => {
      e(Z) || a(D);
    });
  }
  var F = l(je, 2);
  {
    var _e = (a) => {
      var r = Jt(), n = o(r), g = S(n), h = l(n);
      He(h, 21, () => C().usages, Ca, (R, M) => {
        var Q = Ht(), me = o(Q);
        {
          var ia = (Y) => {
            var le = zt(), de = S(le);
            b(
              (ge) => {
                x(le, "href", ge), m(de, `${e(M).title ?? ""} ↗`);
              },
              [() => Ya(e(M), s.config)]
            ), i(Y, le);
          }, oa = ce(() => Ya(e(M), s.config)), z = (Y) => {
            var le = Kt(), de = S(le, !0);
            b(() => m(de, e(M).title)), i(Y, le);
          };
          _(me, (Y) => {
            e(oa) ? Y(ia) : Y(z, -1);
          });
        }
        var N = l(me), U = S(N, !0);
        b((Y) => m(U, Y), [() => wt(e(M))]), i(R, Q);
      }), b(() => m(g, `Used in ${C().usageCount ?? C().usages.length ?? ""} ${C().usages.length === 1 ? "place" : "places"}`)), i(a, r);
    };
    _(F, (a) => {
      var r, n;
      (n = (r = C()) == null ? void 0 : r.usages) != null && n.length && a(_e);
    });
  }
  var Ke = l(aa, 2);
  {
    var Aa = (a) => {
      {
        let r = ce(() => Sa - e(f).length);
        pt(a, {
          get media() {
            return s.media;
          },
          get config() {
            return s.config;
          },
          kind: "image",
          onSelectImages: qe,
          get maxSelection() {
            return e(r);
          },
          get excludedIds() {
            return e(xe);
          },
          selectionLabel: "Add to gallery",
          onclose: () => {
            t(ve, !1);
          }
        });
      }
    };
    _(Ke, (a) => {
      e(ve) && a(Aa);
    });
  }
  return b(() => {
    var a, r;
    x(aa, "aria-label", (a = C()) != null && a.id ? "Edit gallery" : "Create gallery"), Fe.disabled = e(T), x(je, "aria-busy", e(T)), la.disabled = e(T) || e(Z), x(w, "for", A + "-name"), x(E, "id", A + "-name"), x(P, "for", A + "-layout"), x(V, "id", A + "-layout"), Ge !== (Ge = e(ne)) && (V.value = (V.__value = Ge) ?? "", qa(V, Ge)), m(na, `${e(f).length ?? ""} / ${Sa}`), he.disabled = e(f).length >= Sa, m(W, e(oe) ? "Unsaved changes" : (r = C()) != null && r.id ? "Saved gallery" : ""), H.disabled = e(T);
  }), p("click", Fe, () => Te()), da("submit", je, Xe), Da(E, () => e(ye), (a) => t(ye, a)), p("change", V, (a) => {
    t(ne, a.currentTarget.value, !0);
  }), st(fe, () => e(Le), (a) => t(Le, a)), p("click", he, () => {
    t(ve, !0);
  }), p("click", H, () => Te()), i(y, ea), Va($e);
}
Ha(["click", "change"]);
var Qt = d('<p class="gallery-notice" role="status"> </p>'), Xt = d('<div class="gallery-error" role="alert"> </div>'), Zt = d('<button type="button" class="button">Done</button>'), $t = d('<button type="button" class="button">Use this gallery</button>'), er = d('<div class="gallery-use-created"><!><button type="button" class="gallery-text-button">Insert an independent copy</button><p class="gallery-note"> </p></div>'), ar = d("<!> <!> <!> <!>", 1), tr = d('<button type="button"> </button>'), rr = d('<div class="galleries-status" role="group" aria-label="Gallery status"></div>'), lr = d('<button type="button" class="button button-secondary button-small">Retry opening gallery</button> <button type="button" class="button button-secondary button-small">Browse galleries</button>', 1), nr = d('<button type="button" class="button button-secondary button-small">Retry loading galleries</button>'), sr = d('<div class="gallery-error" role="alert"><p> </p><!></div>'), ir = d('<p class="gallery-loading" role="status">Opening gallery…</p>'), or = d('<p class="gallery-loading" role="status">Loading galleries…</p>'), ur = d('<button type="button" class="button">Create your first gallery</button>'), dr = d('<div class="galleries-empty"><span aria-hidden="true">▧</span><h3> </h3><p> </p><!></div>'), cr = d('<img alt="" loading="lazy" decoding="async"/>'), vr = d('<span class="gallery-cover-empty" aria-hidden="true">▧</span>'), gr = d('<li><button type="button"><span class="gallery-contact-sheet"><!><!></span> <span class="galleries-card-copy"><strong> </strong><span> </span><small> </small></span></button></li>'), yr = d('<aside class="gallery-selection"><h3> </h3><p> </p><p class="gallery-note">This gallery stays linked. Changes saved in Media appear in every linked placement.</p><button type="button" class="button"> </button><button type="button" class="gallery-text-button">Insert an independent copy</button></aside>'), br = d('<button type="button" class="button button-secondary button-small"> </button>'), fr = d('<footer class="galleries-pagination"><span> </span><!></footer>'), hr = d('<header class="galleries-heading"><div><!><p class="gallery-note"> </p></div><button type="button" class="button button-small">Create gallery</button></header> <div class="galleries-toolbar"><!> <label class="galleries-search"><span class="sr-only">Search galleries</span><input type="search" placeholder="Search galleries"/></label></div> <!> <!> <!> <!> <div class="galleries-browser"><ul class="galleries-grid" aria-label="Saved galleries"></ul> <!></div> <!>', 1), _r = d("<div><!></div>");
function Tr(y, s) {
  Ja(s, !0);
  let A = ee(s, "initialGalleryId", 3, null), C = ee(s, "initialGalleryDraft", 3, null), Je = ee(s, "initialSearch", 3, ""), Ve = ee(s, "initialStatus", 3, "active"), I = ee(s, "selecting", 3, !1), We = ee(s, "onselect", 3, null), Ae = ee(s, "onclose", 3, () => {
  }), ae = ee(s, "oneditingchange", 3, () => {
  }), Qe = ee(s, "onchanged", 3, () => {
  }), Oe = ee(s, "onlocationchange", 3, null);
  const ye = ca(() => C() ? Xa(C()) : null), f = new Ba(), ne = new Ba();
  let se = k([]), Le = k(0), ie = k(0), ve = k(Ee(ca(() => Je()))), T = k(Ee(ca(() => Ve()))), te = k(Ee(ca(() => A()))), be = k(null), X = k(!1), G = k(!1), B = k(""), L = k(null), Z = k(!!ye), De = k(ye), oe = k(!1), we = k(void 0), $ = k(null), xe = k(""), Te = k(void 0), qe, J = !1;
  const Be = ce(() => e(Z) || !!e(L)), Xe = ce(() => {
    var u;
    return I() && !!A() && ((u = e(L)) == null ? void 0 : u.id) === A();
  });
  Ma(() => {
    ae()(e(Be));
  }), Ma(() => {
    var u, w;
    (w = Oe()) == null || w({
      gallery: ((u = e(L)) == null ? void 0 : u.id) ?? e(te),
      search: e(ve),
      status: e(T)
    });
  });
  function Ze(u = Ae()) {
    e(G) && (ne.cancel(), t(G, !1)), e(Be) && e(we) ? e(we).requestCancel(u) : u == null || u();
  }
  async function Se(u = !0) {
    clearTimeout(qe), t(X, !0), t(B, ""), t(be, null), e(Be) || t(te, null);
    const w = u ? 0 : e(ie);
    u && (t(se, []), t(Le, 0), t(ie, 0), t($, null));
    try {
      const E = await f.run((V) => s.media.galleries(
        {
          search: e(ve).trim(),
          status: e(T),
          offset: w,
          limit: 24
        },
        { signal: V }
      ));
      if (E.stale || J) return;
      const P = E.value;
      t(se, u ? P.items : ht(e(se), P.items)), t(Le, P.total, !0), t(ie, P.offset + P.items.length), t(X, !1);
    } catch (E) {
      J || (t(B, E.message || "Galleries could not be loaded.", !0), t(X, !1));
    }
  }
  async function $e(u, w = !1) {
    var E;
    if (!e(G)) {
      if (I() && !w) {
        t($, u);
        return;
      }
      t(G, !0), t(B, ""), t(xe, ""), t(be, null);
      try {
        const P = await ne.run((V) => s.media.gallery(u.id, { signal: V }));
        if (P.stale || J) return;
        t(L, P.value), t(Z, !1), t(te, P.value.id, !0), await Fa(), (E = e(Te)) == null || E.focus();
      } catch (P) {
        J || (t(be, u.id, !0), t(
          B,
          P.status === 404 ? "This gallery is no longer in the library." : "This gallery could not be opened.",
          !0
        ));
      } finally {
        J || t(G, !1);
      }
    }
  }
  async function ea() {
    var u;
    t(L, null), t(Z, !1), t(De, null), t(xe, ""), t(te, null), await Se(!0), await Fa(), (u = e(Te)) == null || u.focus();
  }
  async function aa(u) {
    var E;
    const w = (E = e(L)) != null && E.id ? await s.media.updateGallery(e(L).id, u) : await s.media.createGallery(u);
    if (!J)
      return t(L, w), t(Z, !1), t($, w), t(xe, "Gallery saved."), Qe()(w), w;
  }
  async function ta(u, w = !1) {
    const E = w ? await s.media.restoreGallery(u.id, u.version) : await s.media.archiveGallery(u.id, u.version);
    if (!J)
      return t(L, E), t(
        xe,
        w ? "Gallery restored." : "Gallery archived. Existing pages keep displaying it.",
        !0
      ), E;
  }
  async function ga() {
    var u;
    if ((u = e(L)) != null && u.id) {
      t(B, "");
      try {
        const w = await s.media.gallery(e(L).id);
        J || (t(L, w), t(xe, "Latest gallery loaded."));
      } catch (w) {
        J || t(B, w.message || "The latest gallery could not be loaded. Your edits are still here.", !0);
      }
    }
  }
  async function Fe(u) {
    !e(L) || e(oe) || e(G) || (t($, e(L)), await ra(u));
  }
  function Ta(u) {
    t(ve, u.currentTarget.value, !0), f.cancel(), t(X, !0), clearTimeout(qe), qe = setTimeout(() => Se(!0), 250);
  }
  async function ra(u = !0) {
    var w;
    if (!(!e($) || e(G))) {
      t(G, !0), t(B, "");
      try {
        const E = await ne.run((P) => s.media.gallery(e($).id, { signal: P }));
        if (E.stale || J) return;
        if (u && E.value.archived) {
          t($, null), await Se(!0), t(B, "This gallery was archived. Choose another gallery.");
          return;
        }
        await ((w = We()) == null ? void 0 : w(E.value, { linked: u }));
      } catch (E) {
        J || t(B, E.message || "This gallery could not be selected.", !0);
      } finally {
        J || t(G, !1);
      }
    }
  }
  function ya() {
    t(Z, !0), t(L, null), t(De, null), t(xe, ""), t(B, ""), t(te, null);
  }
  Ka(() => (A() ? $e({ id: A() }, !0) : ye || Se(!0), () => {
    J = !0, clearTimeout(qe), f.cancel(), ne.cancel();
  }));
  var ba = { requestClose: Ze }, Ye = _r();
  let fa;
  var Ga = o(Ye);
  {
    var je = (u) => {
      var w = ar(), E = va(w);
      {
        var P = (K) => {
          var ue = Qt(), fe = S(ue, !0);
          b(() => m(fe, e(xe))), i(K, ue);
        };
        _(E, (K) => {
          e(xe) && K(P);
        });
      }
      var V = l(E, 2);
      {
        var Ie = (K) => {
          var ue = Xt(), fe = S(ue, !0);
          b(() => m(fe, e(B))), i(K, ue);
        };
        _(V, (K) => {
          e(B) && K(Ie);
        });
      }
      var Re = l(V, 2);
      mt(
        Re,
        () => e(L) ? e(L).id + ":" + e(L).version : "new",
        (K) => {
          {
            let ue = ce(() => e(L) || e(De)), fe = ce(() => I() ? 2 : 1), Ce = ce(() => I() ? null : (re) => ta(re));
            Ra(
              Wt(K, {
                get gallery() {
                  return e(ue);
                },
                get media() {
                  return s.media;
                },
                get config() {
                  return s.config;
                },
                get headingLevel() {
                  return e(fe);
                },
                onsave: aa,
                get onarchive() {
                  return e(Ce);
                },
                onrestore: (re) => ta(re, !0),
                onreload: ga,
                oncancel: ea,
                ondirtychange: (re) => {
                  t(oe, re, !0);
                }
              }),
              (re) => t(we, re, !0),
              () => e(we)
            );
          }
        }
      );
      var Ge = l(Re, 2);
      {
        var Me = (K) => {
          var ue = er(), fe = o(ue);
          {
            var Ce = (he) => {
              var pe = Zt();
              b(() => pe.disabled = e(G)), p("click", pe, () => Ze(Ae())), i(he, pe);
            }, re = (he) => {
              var pe = $t();
              b(() => pe.disabled = e(oe) || e(G)), p("click", pe, () => Fe(!0)), i(he, pe);
            };
            _(fe, (he) => {
              e(Xe) ? he(Ce) : e(L).archived || he(re, 1);
            });
          }
          var Ne = l(fe), ze = l(Ne), na = S(ze, !0);
          b(() => {
            Ne.disabled = e(oe) || e(G), m(na, e(oe) ? e(Xe) ? "Save your gallery changes, or discard them when you finish." : "Save gallery changes before inserting." : e(Xe) ? "This page stays linked. Saved gallery changes appear everywhere it is used." : e(L).archived ? "An independent copy can be edited on this page without restoring the shared gallery." : "Use a linked gallery, or a copy you can edit only on this page.");
          }), p("click", Ne, () => Fe(!1)), i(K, ue);
        };
        _(Ge, (K) => {
          I() && e(L) && K(Me);
        });
      }
      i(u, w);
    }, la = (u) => {
      var w = hr(), E = va(w), P = o(E), V = o(P);
      Wa(V, () => I() ? "h2" : "h1", !1, (v, c) => {
        Ra(v, (q) => t(Te, q, !0), () => e(Te)), ja(v, () => ({ tabindex: "-1" }));
        var O = za();
        b(() => m(O, I() ? "Choose a gallery" : "Galleries")), i(c, O);
      });
      var Ie = l(V), Re = S(Ie, !0), Ge = l(P), Me = l(E, 2), K = o(Me);
      {
        var ue = (v) => {
          var c = rr();
          He(c, 20, () => [["active", "Active"], ["archived", "Archived"]], Ca, (O, q) => {
            var W = ce(() => _t(q, 2));
            let H = () => e(W)[0], j = () => e(W)[1];
            var D = tr(), F = S(D, !0);
            b(() => {
              x(D, "aria-pressed", e(T) === H()), D.disabled = e(G), m(F, j());
            }), p("click", D, () => {
              t(T, H(), !0), Se(!0);
            }), i(O, D);
          }), i(v, c);
        };
        _(K, (v) => {
          I() || v(ue);
        });
      }
      var fe = l(K, 2), Ce = l(o(fe)), re = l(Me, 2);
      {
        var Ne = (v) => {
          var c = sr(), O = o(c), q = S(O, !0), W = l(O);
          {
            var H = (D) => {
              var F = lr(), _e = va(F), Ke = l(_e, 2);
              p("click", _e, () => $e({ id: e(be) }, !0)), p("click", Ke, ea), i(D, F);
            }, j = (D) => {
              var F = nr();
              p("click", F, () => Se(!0)), i(D, F);
            };
            _(W, (D) => {
              e(be) ? D(H) : D(j, -1);
            });
          }
          b(() => m(q, e(B))), i(v, c);
        };
        _(re, (v) => {
          e(B) && v(Ne);
        });
      }
      var ze = l(re, 2);
      {
        var na = (v) => {
          var c = ir();
          i(v, c);
        };
        _(ze, (v) => {
          e(G) && !e(se).length && v(na);
        });
      }
      var he = l(ze, 2);
      {
        var pe = (v) => {
          var c = or();
          i(v, c);
        };
        _(he, (v) => {
          e(X) && !e(se).length && v(pe);
        });
      }
      var ha = l(he, 2);
      {
        var Ea = (v) => {
          var c = dr(), O = l(o(c)), q = S(O, !0), W = l(O), H = S(W, !0), j = l(W);
          {
            var D = (F) => {
              var _e = ur();
              p("click", _e, ya), i(F, _e);
            };
            _(j, (F) => {
              !e(ve) && e(T) === "active" && F(D);
            });
          }
          b(() => {
            m(q, e(ve) ? "No matching galleries" : e(T) === "archived" ? "No archived galleries" : "Your first gallery starts here"), m(H, e(ve) ? "Try a different name." : e(T) === "archived" ? "Archived galleries keep working on existing pages." : "Choose images, arrange them once, then reuse the gallery on any page or post.");
          }), i(v, c);
        };
        _(ha, (v) => {
          !e(X) && !e(G) && !e(B) && !e(se).length && v(Ea);
        });
      }
      var sa = l(ha, 2), _a = o(sa);
      He(_a, 21, () => e(se), (v) => v.id, (v, c) => {
        var O = gr(), q = o(O);
        let W;
        var H = o(q), j = o(H);
        He(j, 17, () => (e(c).images || []).slice(0, 4), Ca, (h, R) => {
          var M = cr();
          b((Q) => x(M, "src", Q), [() => Na(e(R), s.config)]), i(h, M);
        });
        var D = l(j);
        {
          var F = (h) => {
            var R = vr();
            i(h, R);
          };
          _(D, (h) => {
            (e(c).images || []).length || h(F);
          });
        }
        var _e = l(H, 2), Ke = o(_e), Aa = S(Ke, !0), a = l(Ke), r = S(a), n = l(a), g = S(n);
        b(
          (h) => {
            var R, M, Q, me;
            W = Ia(q, 1, "galleries-card", null, W, { "is-selected": ((R = e($)) == null ? void 0 : R.id) === e(c).id }), x(q, "aria-label", (I() ? "Choose " : "Edit ") + e(c).name), x(q, "aria-pressed", I() ? ((M = e($)) == null ? void 0 : M.id) === e(c).id : void 0), q.disabled = e(G), x(H, "data-count", h), m(Aa, e(c).name), m(r, `${e(c).imageCount ?? ((Q = e(c).images) == null ? void 0 : Q.length) ?? 0 ?? ""} ${(e(c).imageCount ?? ((me = e(c).images) == null ? void 0 : me.length) ?? 0) === 1 ? "image" : "images"} · ${e(c).layout === "slideshow" ? "Slideshow" : "Grid"}`), m(g, `${e(c).usageCount ? "Used in " + e(c).usageCount + " " + (e(c).usageCount === 1 ? "place" : "places") : "Not placed yet"}${e(c).archived ? " · Archived" : ""}`);
          },
          [() => Math.min(4, (e(c).images || []).length)]
        ), p("click", q, () => $e(e(c))), i(v, O);
      });
      var pa = l(_a, 2);
      {
        var La = (v) => {
          var c = yr(), O = o(c), q = S(O, !0), W = l(O), H = S(W), j = l(W, 2), D = S(j, !0), F = l(j);
          b(() => {
            var _e;
            m(q, e($).name), m(H, `${e($).imageCount ?? ((_e = e($).images) == null ? void 0 : _e.length) ?? 0 ?? ""} images · ${e($).layout === "slideshow" ? "Slideshow" : "Image grid"}`), j.disabled = e(G), m(D, e(G) ? "Opening…" : "Use gallery"), F.disabled = e(G);
          }), p("click", j, () => ra(!0)), p("click", F, () => ra(!1)), i(v, c);
        };
        _(pa, (v) => {
          I() && e($) && v(La);
        });
      }
      var ma = l(sa, 2);
      {
        var Ua = (v) => {
          var c = fr(), O = o(c), q = S(O), W = l(O);
          {
            var H = (j) => {
              var D = br(), F = S(D, !0);
              b(() => {
                D.disabled = e(X) || e(G), m(F, e(X) ? "Loading…" : "Load more galleries");
              }), p("click", D, () => Se(!1)), i(j, D);
            };
            _(W, (j) => {
              e(ie) < e(Le) && j(H);
            });
          }
          b(() => m(q, `${e(se).length ?? ""} of ${e(Le) ?? ""} galleries`)), i(v, c);
        };
        _(ma, (v) => {
          e(se).length && v(Ua);
        });
      }
      b(() => {
        m(Re, I() ? "Reuse a saved gallery. Later gallery updates appear wherever it is linked." : "Named image galleries to reuse across your site. Collections organize files; galleries are ready to display."), Ge.disabled = e(G), nt(Ce, e(ve));
      }), p("click", Ge, ya), p("input", Ce, Ta), p("keydown", Ce, (v) => {
        v.key === "Enter" && (v.preventDefault(), Se(!0));
      }), i(u, w);
    };
    _(Ga, (u) => {
      e(Be) ? u(je) : u(la, -1);
    });
  }
  return b(() => {
    fa = Ia(Ye, 1, "galleries-workspace", null, fa, { "is-selecting": I() }), x(Ye, "aria-busy", e(X) || e(G));
  }), i(y, Ye), Va(ba);
}
Ha(["click", "input", "keydown"]);
export {
  Tr as G,
  Cr as g,
  Qa as i
};
