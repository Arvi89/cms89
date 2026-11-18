import { B as at, l as tt, p as rt, m as Ya, t as ja, c as o, i as h, a as Na, s as k, e as Pa, h as Da, k as lt, f as u, d as nt } from "./disclose-version-B3zAVegN.js";
import { o as Ba, a as Ia, b as Aa, c as st } from "./index-client-_R-XXeIF.js";
import { x as it, E as ot, A as ut, B as dt, C as ct, t as vt, N as gt, D as yt, F as bt, G as ft, d as za, p as Ka, a as Ha, j as C, l as Be, u as Ja, g as e, k as fa, b as l, s as r, e as f, f as _, c as i, h as w, m as ta, i as Va, n as le, o as x, L as Oa, H as pt, q as qa, y as ht } from "./main-BZsBfmHH.js";
import { M as _t, k as mt } from "./MediaLibrary-BRHaQq2a.js";
import { e as ze, i as pa } from "./each-BiL02Q3L.js";
import { p as de } from "./props-BVSIQlS-.js";
let kt = !1;
function Wa(y, s, A, S, J, Ke) {
  var ne = null, He = (
    /** @type {TemplateNode} */
    y
  ), Oe = new at(He, !1);
  it(() => {
    const V = s() || null;
    var De = V === "svg" ? gt : void 0;
    if (V === null) {
      Oe.ensure(null, null);
      return;
    }
    return Oe.ensure(V, (we) => {
      if (V) {
        var j = kt;
        if (ne = ut(V, De), tt(ne, ne), S) {
          var p = null, ae = ne.appendChild(dt());
          S(ne, ae), p == null || p.remove();
        }
        ct.nodes.end = ne, j || we.before(ne);
      }
    }), () => {
    };
  }, ot), vt(() => {
  });
}
function Qa(y) {
  return { src: y.src, alt: typeof y.alt == "string" ? y.alt : "", caption: typeof y.caption == "string" ? y.caption : "" };
}
function xr(y) {
  if (!Array.isArray(y) || !y.length || y.length > 20 || y.some((s) => ft(s) !== "image" || s.archived))
    throw new Error("Choose 1 to 20 active images to create a gallery.");
  return { name: "", images: y.map(Qa), layout: "grid", columns: 3, lightbox: !0 };
}
function Ra(y, s = {}) {
  if (y.thumbnailSrc) return y.thumbnailSrc;
  const A = yt(y.src);
  return A && s.mediaThumbnailUrl ? bt(s.mediaThumbnailUrl, A) : y.src;
}
const ba = 20;
function Xa(y = {}) {
  return {
    name: y.name || "",
    images: (y.images || []).map(({ src: s, alt: A = "", caption: S = "" }) => ({ src: s, alt: A, caption: S })),
    layout: y.layout || "grid",
    columns: y.columns || 3,
    lightbox: y.lightbox ?? !0
  };
}
function Fa(y, s) {
  const A = y.type === "page" ? s.pageEditUrl : y.type === "post" ? s.postEditUrl : y.type === "pattern" ? s.patternEditUrl : y.type === "theme" ? s.themeAreasUrl : null;
  return A ? A.replace("{id}", encodeURIComponent(y.id)) : null;
}
function wt(y) {
  return ({ page: "Page", post: "Post", pattern: "Pattern", theme: "Theme area" }[y.type] || "Content") + " · " + (y.published ? y.draft ? "Draft and live" : "Live" : "Draft");
}
var xt = u('<span class="badge"> </span>'), Ct = u('<button class="button button-small button-secondary" type="button"> </button>'), St = u('<div class="gallery-notice" role="status"><span>This gallery is archived. Existing pages keep displaying it.</span><!></div>'), Tt = u('<p class="gallery-notice"> </p>'), Gt = u('<p class="gallery-note">Save a named gallery to reuse across pages and posts. Its images stay in your media library.</p>'), Et = u('<label>Columns<select aria-label="Columns"><option>2 columns</option><option>3 columns</option><option>4 columns</option></select></label>'), Lt = u('<span class="gallery-image-has-text" title="Has a caption" aria-label="Has a caption">≡</span>'), Ut = u('<li><button type="button" class="gallery-image-select"><img alt="" loading="lazy" decoding="async"/><span class="gallery-image-number"> </span><!></button> <div class="gallery-image-actions"><button type="button" class="gallery-drag">⠿</button> <button type="button">←</button> <button type="button">→</button> <button type="button" class="danger-text">×</button></div></li>'), At = u('<aside class="gallery-image-inspector" aria-label="Selected image text"><h3> </h3> <label>Alternative text<input maxlength="500" placeholder="Describe what matters in the image"/></label> <p class="gallery-note">Leave empty for a decorative image.</p> <label>Caption<textarea rows="3" maxlength="1000" placeholder="Optional context below this image"></textarea></label> <p class="gallery-note">This text is shared wherever the gallery is used.</p></aside>'), Dt = u("<figcaption> </figcaption>"), It = u('<figure><img loading="lazy" decoding="async"/><!></figure>'), Rt = u('<p class="gallery-note"> </p>'), Mt = u('<div class="gallery-edit-content"><ol class="gallery-image-order" aria-label="Gallery image order"></ol> <!></div> <details class="gallery-layout-preview"><summary>Preview layout</summary><div class="gallery-preview-images"></div><!><p class="gallery-note">Your theme styles the gallery on the website.</p></details>', 1), Nt = u('<div class="galleries-empty"><span aria-hidden="true">▧</span><h3>Start with your images</h3><p>Choose reusable images from the library or upload new ones.</p><button class="button button-secondary" type="button">Choose images</button></div>'), Pt = u('<button class="button button-secondary button-small" type="button">Reload latest</button>'), Ot = u('<div><button class="button button-secondary button-small" type="button">Download draft</button><!></div>'), qt = u('<div class="gallery-error" role="alert"><p> </p><!></div>'), Ft = u('<div class="gallery-discard" role="alert"><strong>Discard unsaved changes?</strong><p>Your saved gallery will stay as it is.</p><div><button class="button button-secondary button-small" type="button">Keep editing</button><button class="button button-small" type="button">Discard changes</button></div></div>'), Yt = u('<div class="gallery-discard" role="alert"><strong>Archive this gallery?</strong><p>It will be hidden from the gallery picker. Existing pages and images stay in place.</p><div><button class="button button-secondary button-small" type="button">Keep gallery</button><button class="button button-small" type="button">Archive gallery</button></div></div>'), jt = u('<button class="gallery-text-button" type="button">Archive</button>'), Bt = u('<button class="button" type="submit"> </button>'), zt = u('<a target="_blank" rel="noopener noreferrer"> </a>'), Kt = u("<strong> </strong>"), Ht = u("<li><!><small> </small></li>"), Jt = u('<details class="gallery-usages"><summary> </summary><ul></ul></details>'), Vt = u('<section class="gallery-editor"><header class="gallery-editor-heading"><div><button type="button" class="gallery-back">← Galleries</button><!></div> <!></header> <!> <form><fieldset class="gallery-fields"><div class="gallery-editor-basics"><label class="gallery-name">Gallery name<input maxlength="120" required="" placeholder="For example, A weekend in Paris"/></label> <label>Layout<select aria-label="Layout"><option>Image grid</option><option>Slideshow</option></select></label> <!> <label class="gallery-choice"><input type="checkbox"/> Enlarge on click</label></div> <div class="gallery-images-heading"><div><h3>Images <span> </span></h3><p class="gallery-note">Drag a handle or use the arrows to arrange images. Select an image to edit its text.</p></div><button class="button button-secondary button-small" type="button">Add images</button></div> <!></fieldset> <!> <!> <!> <footer class="gallery-editor-footer"><!> <span> </span> <button class="button button-secondary" type="button">Back to galleries</button> <!></footer></form> <!></section> <!>', 1);
function Wt(y, s) {
  const A = rt();
  Ka(s, !0);
  let S = de(s, "gallery", 3, null), J = de(s, "onarchive", 3, null), Ke = de(s, "onrestore", 3, null), ne = de(s, "onreload", 3, null), He = de(s, "headingLevel", 3, 2), Oe = de(s, "ondirtychange", 3, () => {
  });
  const V = Ha(() => Xa(S() || {})), De = JSON.stringify(V);
  let we = 0, j = C(Be(V.name)), p = C(Be(V.images.map((a) => ({ ...a, key: String(we++) })))), ae = C(Be(V.layout)), fe = C(Be(V.columns)), _e = C(Be(V.lightbox)), O = C(Be(V.images.length ? "0" : null)), T = C(!1), b = C(!1), m = C(""), ce = C(!1), me = C(null), pe = C(null), xe = C(!1), B = C(void 0);
  const q = le(() => {
    var a;
    return ((a = S()) == null ? void 0 : a.archived) === !0;
  }), Te = le(() => ({
    name: e(j),
    images: e(p).map(({ src: a, alt: t, caption: n }) => ({ src: a, alt: t, caption: n })),
    layout: e(ae),
    columns: e(fe),
    lightbox: e(_e)
  })), se = le(() => JSON.stringify(e(Te)) !== De), F = le(() => e(p).find((a) => a.key === e(O)) || null), Je = le(() => e(p).findIndex((a) => a.key === e(O))), Ve = le(() => e(p).map((a) => a.src.split("/").at(-1)));
  Ja(() => {
    Oe()(e(se));
  }), Ba(() => {
    var t;
    (t = e(B)) == null || t.focus();
    const a = (n) => {
      e(se) && (n.preventDefault(), n.returnValue = "");
    };
    return window.addEventListener("beforeunload", a), () => window.removeEventListener("beforeunload", a);
  });
  function Ie(a = s.oncancel) {
    return e(b) ? !1 : e(se) ? (r(pe, a, !0), !1) : (a == null || a(), !0);
  }
  function ke(a) {
    var v;
    const t = new Set(e(p).map((E) => E.src)), n = a.filter((E) => !t.has(E.src)).slice(0, ba - e(p).length).map((E) => ({ ...Qa(E), key: String(we++) }));
    r(p, [...e(p), ...n], !0), r(O, ((v = n[0]) == null ? void 0 : v.key) ?? e(O), !0), r(T, !1), r(m, "");
  }
  function qe(a, t) {
    if (e(b) || e(q) || a === t || t < 0 || t >= e(p).length) return;
    const n = [...e(p)], [v] = n.splice(a, 1);
    n.splice(t, 0, v), r(p, n, !0);
  }
  function ha(a) {
    var n;
    const t = e(p).findIndex((v) => v.key === a.key);
    r(p, e(p).filter((v) => v.key !== a.key), !0), e(O) === a.key && r(O, ((n = e(p)[Math.min(t, e(p).length - 1)]) == null ? void 0 : n.key) ?? null, !0);
  }
  async function _a(a) {
    var t;
    if (a.preventDefault(), !(e(b) || e(q) || e(ce))) {
      if (!e(j).trim()) {
        r(m, "Give this gallery a name.");
        return;
      }
      if (!e(p).length) {
        r(m, "Add at least one image.");
        return;
      }
      r(b, !0), r(m, "");
      try {
        await s.onsave({
          ...e(Te),
          name: e(j).trim(),
          ...(t = S()) != null && t.id ? { version: S().version } : {}
        });
      } catch (n) {
        r(ce, n.status === 409), r(
          m,
          e(ce) ? "This gallery changed elsewhere. Your edits are still here. Reload the latest version before saving again." : n.message || "The gallery could not be saved. Your edits are still here.",
          !0
        );
      } finally {
        r(b, !1);
      }
    }
  }
  async function We() {
    var a, t;
    if (!(e(b) || e(se))) {
      r(b, !0), r(m, "");
      try {
        await (e(q) ? (a = Ke()) == null ? void 0 : a(S()) : (t = J()) == null ? void 0 : t(S())), r(xe, !1);
      } catch (n) {
        r(ce, n.status === 409), r(m, n.message || "The gallery could not be updated.", !0);
      } finally {
        r(b, !1);
      }
    }
  }
  function ma() {
    const a = URL.createObjectURL(new Blob([JSON.stringify(e(Te), null, 2)], { type: "application/json" })), t = document.createElement("a");
    t.href = a, t.download = "gallery-draft.json", t.click(), setTimeout(() => URL.revokeObjectURL(a), 1e3);
  }
  var ra = { requestCancel: Ie }, la = Vt(), Re = fa(la), Qe = i(Re), na = i(Qe), Ge = i(na), sa = l(Ge);
  Wa(sa, () => He() === 1 ? "h1" : "h2", !1, (a, t) => {
    Ia(a, (v) => r(B, v, !0), () => e(B)), Ya(a, () => ({ tabindex: "-1" }));
    var n = ja();
    f(() => {
      var v;
      return _(n, (v = S()) != null && v.id ? "Edit gallery" : "Create a gallery");
    }), o(t, n);
  });
  var ka = l(na, 2);
  {
    var wa = (a) => {
      var t = xt(), n = x(t, !0);
      f(() => _(n, e(q) ? "Archived" : "Shared gallery")), o(a, t);
    };
    h(ka, (a) => {
      var t;
      (t = S()) != null && t.id && a(wa);
    });
  }
  var ia = l(Qe, 2);
  {
    var d = (a) => {
      var t = St(), n = l(i(t));
      {
        var v = (E) => {
          var Q = Ct(), H = x(Q, !0);
          f(() => {
            Q.disabled = e(b), _(H, e(b) ? "Restoring…" : "Restore gallery");
          }), w("click", Q, We), o(E, Q);
        };
        h(n, (E) => {
          Ke() && E(v);
        });
      }
      o(a, t);
    }, L = (a) => {
      var t = Tt(), n = x(t);
      f(() => _(n, `Saving updates this gallery in ${S().publishedUsageCount ?? ""} live ${S().publishedUsageCount === 1 ? "place" : "places"}.`)), o(a, t);
    }, G = (a) => {
      var t = Gt();
      o(a, t);
    };
    h(ia, (a) => {
      var t;
      e(q) ? a(d) : (t = S()) != null && t.publishedUsageCount ? a(L, 1) : a(G, -1);
    });
  }
  var R = l(ia, 2), ie = i(R), Fe = i(ie), Ee = i(Fe), Me = l(i(Ee)), Le = l(Ee, 2), D = l(i(Le)), X = i(D);
  X.value = X.__value = "grid";
  var oe = l(X);
  oe.value = oe.__value = "slideshow";
  var ve;
  Na(D);
  var Z = l(Le, 2);
  {
    var Ne = (a) => {
      var t = Et(), n = l(i(t)), v = i(n);
      v.value = v.__value = 2;
      var E = l(v);
      E.value = E.__value = 3;
      var Q = l(E);
      Q.value = Q.__value = 4;
      var H;
      Na(n), f(() => {
        k(t, "for", A + "-columns"), k(n, "id", A + "-columns"), H !== (H = e(fe)) && (n.value = (n.__value = H) ?? "", Pa(n, H));
      }), w("change", n, (be) => {
        r(fe, Number(be.currentTarget.value), !0);
      }), o(a, t);
    };
    h(Z, (a) => {
      e(ae) === "grid" && a(Ne);
    });
  }
  var Ye = l(Z, 2), Xe = i(Ye), ge = l(Fe, 2), ye = i(ge), oa = i(ye), xa = l(i(oa)), ua = x(xa), Ze = l(ye), Ca = l(ge, 2);
  {
    var Sa = (a) => {
      var t = Mt(), n = fa(t), v = i(n);
      ze(v, 23, () => e(p), (Y) => Y.key, (Y, I, U) => {
        var P = Ut();
        let ee;
        var re = i(P), ue = i(re), Ae = l(ue), Pe = x(Ae, !0), Za = l(Ae);
        {
          var $a = (he) => {
            var ya = Lt();
            o(he, ya);
          };
          h(Za, (he) => {
            e(I).caption && he($a);
          });
        }
        var et = l(re, 2), aa = i(et), va = l(aa, 2), ga = l(va, 2), Ma = l(ga, 2);
        f(
          (he) => {
            ee = Da(P, 1, "", null, ee, {
              "is-dragging": e(me) === e(U),
              "is-selected": e(O) === e(I).key
            }), k(re, "aria-label", "Edit text for image " + (e(U) + 1)), k(re, "aria-pressed", e(O) === e(I).key), k(ue, "src", he), _(Pe, e(U) + 1), k(aa, "draggable", !e(b) && !e(q)), k(aa, "aria-label", "Drag image " + (e(U) + 1) + " to reorder"), k(va, "aria-label", "Move image " + (e(U) + 1) + " earlier"), va.disabled = e(U) === 0, k(ga, "aria-label", "Move image " + (e(U) + 1) + " later"), ga.disabled = e(U) === e(p).length - 1, k(Ma, "aria-label", "Remove image " + (e(U) + 1));
          },
          [() => Ra(e(I), s.config)]
        ), ta("dragover", P, (he) => {
          !e(q) && !e(b) && he.preventDefault();
        }), ta("drop", P, (he) => {
          he.preventDefault(), e(me) !== null && qe(e(me), e(U)), r(me, null);
        }), w("click", re, () => {
          r(O, e(I).key, !0);
        }), ta("dragstart", aa, (he) => {
          var ya;
          r(me, e(U), !0), (ya = he.dataTransfer) == null || ya.setData("text/plain", String(e(U)));
        }), ta("dragend", aa, () => {
          r(me, null);
        }), w("click", va, () => qe(e(U), e(U) - 1)), w("click", ga, () => qe(e(U), e(U) + 1)), w("click", Ma, () => ha(e(I))), o(Y, P);
      });
      var E = l(v, 2);
      {
        var Q = (Y) => {
          var I = At(), U = i(I), P = x(U), ee = l(U, 2), re = l(i(ee)), ue = l(ee, 4), Ae = l(i(ue));
          f(() => {
            _(P, `Image ${e(Je) + 1}`), k(ee, "for", A + "-alt"), k(re, "id", A + "-alt"), k(ue, "for", A + "-caption"), k(Ae, "id", A + "-caption");
          }), Aa(re, () => e(F).alt, (Pe) => e(F).alt = Pe), Aa(Ae, () => e(F).caption, (Pe) => e(F).caption = Pe), o(Y, I);
        };
        h(E, (Y) => {
          e(F) && Y(Q);
        });
      }
      var H = l(n, 2), be = l(i(H));
      let Ue;
      ze(be, 21, () => e(ae) === "slideshow" ? e(p).slice(0, 1) : e(p), pa, (Y, I) => {
        var U = It(), P = i(U), ee = l(P);
        {
          var re = (ue) => {
            var Ae = Dt(), Pe = x(Ae, !0);
            f(() => _(Pe, e(I).caption)), o(ue, Ae);
          };
          h(ee, (ue) => {
            e(I).caption && ue(re);
          });
        }
        f(
          (ue) => {
            k(P, "src", ue), k(P, "alt", e(I).alt);
          },
          [() => Ra(e(I), s.config)]
        ), o(Y, U);
      });
      var $e = l(be);
      {
        var ea = (Y) => {
          var I = Rt(), U = x(I);
          f(() => _(U, `Slide 1 of ${e(p).length ?? ""} · Readers advance manually.`)), o(Y, I);
        };
        h($e, (Y) => {
          e(ae) === "slideshow" && Y(ea);
        });
      }
      f(() => {
        k(be, "data-layout", e(ae)), Ue = lt(be, "", Ue, { "--gallery-preview-columns": e(fe) });
      }), o(a, t);
    }, Ta = (a) => {
      var t = Nt(), n = l(i(t), 3);
      w("click", n, () => {
        r(T, !0);
      }), o(a, t);
    };
    h(Ca, (a) => {
      e(p).length ? a(Sa) : a(Ta, -1);
    });
  }
  var da = l(ie, 2);
  {
    var g = (a) => {
      var t = qt(), n = i(t), v = x(n, !0), E = l(n);
      {
        var Q = (H) => {
          var be = Ot(), Ue = i(be), $e = l(Ue);
          {
            var ea = (Y) => {
              var I = Pt();
              f(() => I.disabled = e(b)), w("click", I, () => Ie(ne())), o(Y, I);
            };
            h($e, (Y) => {
              ne() && Y(ea);
            });
          }
          w("click", Ue, ma), o(H, be);
        };
        h(E, (H) => {
          e(ce) && H(Q);
        });
      }
      f(() => _(v, e(m))), o(a, t);
    };
    h(da, (a) => {
      e(m) && a(g);
    });
  }
  var c = l(da, 2);
  {
    var M = (a) => {
      var t = Ft(), n = l(i(t), 2), v = i(n), E = l(v);
      w("click", v, () => {
        r(pe, null);
      }), w("click", E, () => {
        const Q = e(pe);
        r(pe, null), Q == null || Q();
      }), o(a, t);
    };
    h(c, (a) => {
      e(pe) && a(M);
    });
  }
  var N = l(c, 2);
  {
    var W = (a) => {
      var t = Yt(), n = l(i(t), 2), v = i(n), E = l(v);
      f(() => E.disabled = e(b)), w("click", v, () => {
        r(xe, !1);
      }), w("click", E, We), o(a, t);
    };
    h(N, (a) => {
      e(xe) && a(W);
    });
  }
  var te = l(N, 2), z = i(te);
  {
    var K = (a) => {
      var t = jt();
      f(() => {
        t.disabled = e(b) || e(se), k(t, "title", e(se) ? "Save or discard changes before archiving" : void 0);
      }), w("click", t, () => {
        r(xe, !0);
      }), o(a, t);
    };
    h(z, (a) => {
      var t;
      (t = S()) != null && t.id && !e(q) && J() && a(K);
    });
  }
  var $ = l(z, 2), Ce = x($, !0), je = l($, 2), Ga = l(je, 2);
  {
    var ca = (a) => {
      var t = Bt(), n = x(t, !0);
      f(
        (v) => {
          var E;
          t.disabled = v, _(n, e(b) ? "Saving…" : (E = S()) != null && E.id ? "Save gallery" : "Create gallery");
        },
        [
          () => {
            var v;
            return e(b) || e(ce) || !e(j).trim() || !e(p).length || !!((v = S()) != null && v.id) && !e(se);
          }
        ]
      ), o(a, t);
    };
    h(Ga, (a) => {
      e(q) || a(ca);
    });
  }
  var Ea = l(R, 2);
  {
    var La = (a) => {
      var t = Jt(), n = i(t), v = x(n), E = l(n);
      ze(E, 21, () => S().usages, pa, (Q, H) => {
        var be = Ht(), Ue = i(be);
        {
          var $e = (P) => {
            var ee = zt(), re = x(ee);
            f(
              (ue) => {
                k(ee, "href", ue), _(re, `${e(H).title ?? ""} ↗`);
              },
              [() => Fa(e(H), s.config)]
            ), o(P, ee);
          }, ea = le(() => Fa(e(H), s.config)), Y = (P) => {
            var ee = Kt(), re = x(ee, !0);
            f(() => _(re, e(H).title)), o(P, ee);
          };
          h(Ue, (P) => {
            e(ea) ? P($e) : P(Y, -1);
          });
        }
        var I = l(Ue), U = x(I, !0);
        f((P) => _(U, P), [() => wt(e(H))]), o(Q, be);
      }), f(() => _(v, `Used in ${S().usageCount ?? S().usages.length ?? ""} ${S().usages.length === 1 ? "place" : "places"}`)), o(a, t);
    };
    h(Ea, (a) => {
      var t, n;
      (n = (t = S()) == null ? void 0 : t.usages) != null && n.length && a(La);
    });
  }
  var Ua = l(Re, 2);
  {
    var Se = (a) => {
      {
        let t = le(() => ba - e(p).length);
        _t(a, {
          get media() {
            return s.media;
          },
          get config() {
            return s.config;
          },
          kind: "image",
          onSelectImages: ke,
          get maxSelection() {
            return e(t);
          },
          get excludedIds() {
            return e(Ve);
          },
          selectionLabel: "Add to gallery",
          onclose: () => {
            r(T, !1);
          }
        });
      }
    };
    h(Ua, (a) => {
      e(T) && a(Se);
    });
  }
  return f(() => {
    var a, t;
    k(Re, "aria-label", (a = S()) != null && a.id ? "Edit gallery" : "Create gallery"), Ge.disabled = e(b), k(R, "aria-busy", e(b)), ie.disabled = e(b) || e(q), k(Ee, "for", A + "-name"), k(Me, "id", A + "-name"), k(Le, "for", A + "-layout"), k(D, "id", A + "-layout"), ve !== (ve = e(ae)) && (D.value = (D.__value = ve) ?? "", Pa(D, ve)), _(ua, `${e(p).length ?? ""} / ${ba}`), Ze.disabled = e(p).length >= ba, _(Ce, e(se) ? "Unsaved changes" : (t = S()) != null && t.id ? "Saved gallery" : ""), je.disabled = e(b);
  }), w("click", Ge, () => Ie()), ta("submit", R, _a), Aa(Me, () => e(j), (a) => r(j, a)), w("change", D, (a) => {
    r(ae, a.currentTarget.value, !0);
  }), st(Xe, () => e(_e), (a) => r(_e, a)), w("click", Ze, () => {
    r(T, !0);
  }), w("click", je, () => Ie()), o(y, la), Va(ra);
}
za(["click", "change"]);
var Qt = u('<p class="gallery-notice" role="status"> </p>'), Xt = u('<div class="gallery-error" role="alert"> </div>'), Zt = u('<button type="button" class="button">Done</button>'), $t = u('<button type="button" class="button">Use this gallery</button>'), er = u('<div class="gallery-use-created"><!><button type="button" class="gallery-text-button">Insert an independent copy</button><p class="gallery-note"> </p></div>'), ar = u("<!> <!> <!> <!>", 1), tr = u('<button type="button"> </button>'), rr = u('<div class="galleries-status" role="group" aria-label="Gallery status"></div>'), lr = u('<div class="gallery-error" role="alert"><p> </p><button type="button" class="button button-secondary button-small">Retry loading galleries</button></div>'), nr = u('<p class="gallery-loading" role="status">Opening gallery…</p>'), sr = u('<p class="gallery-loading" role="status">Loading galleries…</p>'), ir = u('<button type="button" class="button">Create your first gallery</button>'), or = u('<div class="galleries-empty"><span aria-hidden="true">▧</span><h3> </h3><p> </p><!></div>'), ur = u('<img alt="" loading="lazy" decoding="async"/>'), dr = u('<span class="gallery-cover-empty" aria-hidden="true">▧</span>'), cr = u('<li><button type="button"><span class="gallery-contact-sheet"><!><!></span> <span class="galleries-card-copy"><strong> </strong><span> </span><small> </small></span></button></li>'), vr = u('<aside class="gallery-selection"><h3> </h3><p> </p><p class="gallery-note">This gallery stays linked. Changes saved in Media appear in every linked placement.</p><button type="button" class="button"> </button><button type="button" class="gallery-text-button">Insert an independent copy</button></aside>'), gr = u('<button type="button" class="button button-secondary button-small"> </button>'), yr = u('<footer class="galleries-pagination"><span> </span><!></footer>'), br = u('<header class="galleries-heading"><div><!><p class="gallery-note"> </p></div><button type="button" class="button button-small">Create gallery</button></header> <div class="galleries-toolbar"><!> <label class="galleries-search"><span class="sr-only">Search galleries</span><input type="search" placeholder="Search galleries"/></label></div> <!> <!> <!> <!> <div class="galleries-browser"><ul class="galleries-grid" aria-label="Saved galleries"></ul> <!></div> <!>', 1), fr = u("<div><!></div>");
function Cr(y, s) {
  Ka(s, !0);
  let A = de(s, "initialGalleryId", 3, null), S = de(s, "initialGalleryDraft", 3, null), J = de(s, "selecting", 3, !1), Ke = de(s, "onselect", 3, null), ne = de(s, "onclose", 3, () => {
  }), He = de(s, "oneditingchange", 3, () => {
  }), Oe = de(s, "onchanged", 3, () => {
  });
  const V = Ha(() => S() ? Xa(S()) : null), De = new Oa(), we = new Oa();
  let j = C([]), p = C(0), ae = C(0), fe = C(""), _e = C("active"), O = C(!1), T = C(!1), b = C(""), m = C(null), ce = C(!!V), me = C(V), pe = C(!1), xe = C(void 0), B = C(null), q = C(""), Te = C(void 0), se, F = !1;
  const Je = le(() => e(ce) || !!e(m)), Ve = le(() => {
    var d;
    return J() && !!A() && ((d = e(m)) == null ? void 0 : d.id) === A();
  });
  Ja(() => {
    He()(e(Je));
  });
  function Ie(d = ne()) {
    e(T) && (we.cancel(), r(T, !1)), e(Je) && e(xe) ? e(xe).requestCancel(d) : d == null || d();
  }
  async function ke(d = !0) {
    clearTimeout(se), r(O, !0), r(b, "");
    const L = d ? 0 : e(ae);
    d && (r(j, []), r(p, 0), r(ae, 0), r(B, null));
    try {
      const G = await De.run((ie) => s.media.galleries(
        {
          search: e(fe).trim(),
          status: e(_e),
          offset: L,
          limit: 24
        },
        { signal: ie }
      ));
      if (G.stale || F) return;
      const R = G.value;
      r(j, d ? R.items : pt(e(j), R.items)), r(p, R.total, !0), r(ae, R.offset + R.items.length), r(O, !1);
    } catch (G) {
      F || (r(b, G.message || "Galleries could not be loaded.", !0), r(O, !1));
    }
  }
  async function qe(d, L = !1) {
    var G;
    if (!e(T)) {
      if (J() && !L) {
        r(B, d);
        return;
      }
      r(T, !0), r(b, ""), r(q, "");
      try {
        const R = await we.run((ie) => s.media.gallery(d.id, { signal: ie }));
        if (R.stale || F) return;
        r(m, R.value), r(ce, !1), await qa(), (G = e(Te)) == null || G.focus();
      } catch (R) {
        F || r(b, R.message || "This gallery could not be opened.", !0);
      } finally {
        F || r(T, !1);
      }
    }
  }
  async function ha() {
    var d;
    r(m, null), r(ce, !1), r(me, null), r(q, ""), await ke(!0), await qa(), (d = e(Te)) == null || d.focus();
  }
  async function _a(d) {
    var G;
    const L = (G = e(m)) != null && G.id ? await s.media.updateGallery(e(m).id, d) : await s.media.createGallery(d);
    if (!F)
      return r(m, L), r(ce, !1), r(B, L), r(q, "Gallery saved."), Oe()(L), L;
  }
  async function We(d, L = !1) {
    const G = L ? await s.media.restoreGallery(d.id, d.version) : await s.media.archiveGallery(d.id, d.version);
    if (!F)
      return r(m, G), r(
        q,
        L ? "Gallery restored." : "Gallery archived. Existing pages keep displaying it.",
        !0
      ), G;
  }
  async function ma() {
    var d;
    if ((d = e(m)) != null && d.id) {
      r(b, "");
      try {
        const L = await s.media.gallery(e(m).id);
        F || (r(m, L), r(q, "Latest gallery loaded."));
      } catch (L) {
        F || r(b, L.message || "The latest gallery could not be loaded. Your edits are still here.", !0);
      }
    }
  }
  async function ra(d) {
    !e(m) || e(pe) || e(T) || (r(B, e(m)), await Re(d));
  }
  function la(d) {
    r(fe, d.currentTarget.value, !0), De.cancel(), r(O, !0), clearTimeout(se), se = setTimeout(() => ke(!0), 250);
  }
  async function Re(d = !0) {
    var L;
    if (!(!e(B) || e(T))) {
      r(T, !0), r(b, "");
      try {
        const G = await we.run((R) => s.media.gallery(e(B).id, { signal: R }));
        if (G.stale || F) return;
        if (d && G.value.archived) {
          r(B, null), await ke(!0), r(b, "This gallery was archived. Choose another gallery.");
          return;
        }
        await ((L = Ke()) == null ? void 0 : L(G.value, { linked: d }));
      } catch (G) {
        F || r(b, G.message || "This gallery could not be selected.", !0);
      } finally {
        F || r(T, !1);
      }
    }
  }
  function Qe() {
    r(ce, !0), r(m, null), r(me, null), r(q, ""), r(b, "");
  }
  Ba(() => (A() ? qe({ id: A() }, !0) : V || ke(!0), () => {
    F = !0, clearTimeout(se), De.cancel(), we.cancel();
  }));
  var na = { requestClose: Ie }, Ge = fr();
  let sa;
  var ka = i(Ge);
  {
    var wa = (d) => {
      var L = ar(), G = fa(L);
      {
        var R = (D) => {
          var X = Qt(), oe = x(X, !0);
          f(() => _(oe, e(q))), o(D, X);
        };
        h(G, (D) => {
          e(q) && D(R);
        });
      }
      var ie = l(G, 2);
      {
        var Fe = (D) => {
          var X = Xt(), oe = x(X, !0);
          f(() => _(oe, e(b))), o(D, X);
        };
        h(ie, (D) => {
          e(b) && D(Fe);
        });
      }
      var Ee = l(ie, 2);
      mt(
        Ee,
        () => e(m) ? e(m).id + ":" + e(m).version : "new",
        (D) => {
          {
            let X = le(() => e(m) || e(me)), oe = le(() => J() ? 2 : 1), ve = le(() => J() ? null : (Z) => We(Z));
            Ia(
              Wt(D, {
                get gallery() {
                  return e(X);
                },
                get media() {
                  return s.media;
                },
                get config() {
                  return s.config;
                },
                get headingLevel() {
                  return e(oe);
                },
                onsave: _a,
                get onarchive() {
                  return e(ve);
                },
                onrestore: (Z) => We(Z, !0),
                onreload: ma,
                oncancel: ha,
                ondirtychange: (Z) => {
                  r(pe, Z, !0);
                }
              }),
              (Z) => r(xe, Z, !0),
              () => e(xe)
            );
          }
        }
      );
      var Me = l(Ee, 2);
      {
        var Le = (D) => {
          var X = er(), oe = i(X);
          {
            var ve = (ge) => {
              var ye = Zt();
              f(() => ye.disabled = e(T)), w("click", ye, () => Ie(ne())), o(ge, ye);
            }, Z = (ge) => {
              var ye = $t();
              f(() => ye.disabled = e(pe) || e(T)), w("click", ye, () => ra(!0)), o(ge, ye);
            };
            h(oe, (ge) => {
              e(Ve) ? ge(ve) : e(m).archived || ge(Z, 1);
            });
          }
          var Ne = l(oe), Ye = l(Ne), Xe = x(Ye, !0);
          f(() => {
            Ne.disabled = e(pe) || e(T), _(Xe, e(pe) ? e(Ve) ? "Save your gallery changes, or discard them when you finish." : "Save gallery changes before inserting." : e(Ve) ? "This page stays linked. Saved gallery changes appear everywhere it is used." : e(m).archived ? "An independent copy can be edited on this page without restoring the shared gallery." : "Use a linked gallery, or a copy you can edit only on this page.");
          }), w("click", Ne, () => ra(!1)), o(D, X);
        };
        h(Me, (D) => {
          J() && e(m) && D(Le);
        });
      }
      o(d, L);
    }, ia = (d) => {
      var L = br(), G = fa(L), R = i(G), ie = i(R);
      Wa(ie, () => J() ? "h2" : "h1", !1, (g, c) => {
        Ia(g, (N) => r(Te, N, !0), () => e(Te)), Ya(g, () => ({ tabindex: "-1" }));
        var M = ja();
        f(() => _(M, J() ? "Choose a gallery" : "Galleries")), o(c, M);
      });
      var Fe = l(ie), Ee = x(Fe, !0), Me = l(R), Le = l(G, 2), D = i(Le);
      {
        var X = (g) => {
          var c = rr();
          ze(c, 20, () => [["active", "Active"], ["archived", "Archived"]], pa, (M, N) => {
            var W = le(() => ht(N, 2));
            let te = () => e(W)[0], z = () => e(W)[1];
            var K = tr(), $ = x(K, !0);
            f(() => {
              k(K, "aria-pressed", e(_e) === te()), K.disabled = e(T), _($, z());
            }), w("click", K, () => {
              r(_e, te(), !0), ke(!0);
            }), o(M, K);
          }), o(g, c);
        };
        h(D, (g) => {
          J() || g(X);
        });
      }
      var oe = l(D, 2), ve = l(i(oe)), Z = l(Le, 2);
      {
        var Ne = (g) => {
          var c = lr(), M = i(c), N = x(M, !0), W = l(M);
          f(() => _(N, e(b))), w("click", W, () => ke(!0)), o(g, c);
        };
        h(Z, (g) => {
          e(b) && g(Ne);
        });
      }
      var Ye = l(Z, 2);
      {
        var Xe = (g) => {
          var c = nr();
          o(g, c);
        };
        h(Ye, (g) => {
          e(T) && !e(j).length && g(Xe);
        });
      }
      var ge = l(Ye, 2);
      {
        var ye = (g) => {
          var c = sr();
          o(g, c);
        };
        h(ge, (g) => {
          e(O) && !e(j).length && g(ye);
        });
      }
      var oa = l(ge, 2);
      {
        var xa = (g) => {
          var c = or(), M = l(i(c)), N = x(M, !0), W = l(M), te = x(W, !0), z = l(W);
          {
            var K = ($) => {
              var Ce = ir();
              w("click", Ce, Qe), o($, Ce);
            };
            h(z, ($) => {
              !e(fe) && e(_e) === "active" && $(K);
            });
          }
          f(() => {
            _(N, e(fe) ? "No matching galleries" : e(_e) === "archived" ? "No archived galleries" : "Your first gallery starts here"), _(te, e(fe) ? "Try a different name." : e(_e) === "archived" ? "Archived galleries keep working on existing pages." : "Choose images, arrange them once, then reuse the gallery on any page or post.");
          }), o(g, c);
        };
        h(oa, (g) => {
          !e(O) && !e(T) && !e(b) && !e(j).length && g(xa);
        });
      }
      var ua = l(oa, 2), Ze = i(ua);
      ze(Ze, 21, () => e(j), (g) => g.id, (g, c) => {
        var M = cr(), N = i(M);
        let W;
        var te = i(N), z = i(te);
        ze(z, 17, () => (e(c).images || []).slice(0, 4), pa, (Se, a) => {
          var t = ur();
          f((n) => k(t, "src", n), [() => Ra(e(a), s.config)]), o(Se, t);
        });
        var K = l(z);
        {
          var $ = (Se) => {
            var a = dr();
            o(Se, a);
          };
          h(K, (Se) => {
            (e(c).images || []).length || Se($);
          });
        }
        var Ce = l(te, 2), je = i(Ce), Ga = x(je, !0), ca = l(je), Ea = x(ca), La = l(ca), Ua = x(La);
        f(
          (Se) => {
            var a, t, n, v;
            W = Da(N, 1, "galleries-card", null, W, { "is-selected": ((a = e(B)) == null ? void 0 : a.id) === e(c).id }), k(N, "aria-label", (J() ? "Choose " : "Edit ") + e(c).name), k(N, "aria-pressed", J() ? ((t = e(B)) == null ? void 0 : t.id) === e(c).id : void 0), N.disabled = e(T), k(te, "data-count", Se), _(Ga, e(c).name), _(Ea, `${e(c).imageCount ?? ((n = e(c).images) == null ? void 0 : n.length) ?? 0 ?? ""} ${(e(c).imageCount ?? ((v = e(c).images) == null ? void 0 : v.length) ?? 0) === 1 ? "image" : "images"} · ${e(c).layout === "slideshow" ? "Slideshow" : "Grid"}`), _(Ua, `${e(c).usageCount ? "Used in " + e(c).usageCount + " " + (e(c).usageCount === 1 ? "place" : "places") : "Not placed yet"}${e(c).archived ? " · Archived" : ""}`);
          },
          [() => Math.min(4, (e(c).images || []).length)]
        ), w("click", N, () => qe(e(c))), o(g, M);
      });
      var Ca = l(Ze, 2);
      {
        var Sa = (g) => {
          var c = vr(), M = i(c), N = x(M, !0), W = l(M), te = x(W), z = l(W, 2), K = x(z, !0), $ = l(z);
          f(() => {
            var Ce;
            _(N, e(B).name), _(te, `${e(B).imageCount ?? ((Ce = e(B).images) == null ? void 0 : Ce.length) ?? 0 ?? ""} images · ${e(B).layout === "slideshow" ? "Slideshow" : "Image grid"}`), z.disabled = e(T), _(K, e(T) ? "Opening…" : "Use gallery"), $.disabled = e(T);
          }), w("click", z, () => Re(!0)), w("click", $, () => Re(!1)), o(g, c);
        };
        h(Ca, (g) => {
          J() && e(B) && g(Sa);
        });
      }
      var Ta = l(ua, 2);
      {
        var da = (g) => {
          var c = yr(), M = i(c), N = x(M), W = l(M);
          {
            var te = (z) => {
              var K = gr(), $ = x(K, !0);
              f(() => {
                K.disabled = e(O) || e(T), _($, e(O) ? "Loading…" : "Load more galleries");
              }), w("click", K, () => ke(!1)), o(z, K);
            };
            h(W, (z) => {
              e(ae) < e(p) && z(te);
            });
          }
          f(() => _(N, `${e(j).length ?? ""} of ${e(p) ?? ""} galleries`)), o(g, c);
        };
        h(Ta, (g) => {
          e(j).length && g(da);
        });
      }
      f(() => {
        _(Ee, J() ? "Reuse a saved gallery. Later gallery updates appear wherever it is linked." : "Named image galleries to reuse across your site. Collections organize files; galleries are ready to display."), Me.disabled = e(T), nt(ve, e(fe));
      }), w("click", Me, Qe), w("input", ve, la), w("keydown", ve, (g) => {
        g.key === "Enter" && (g.preventDefault(), ke(!0));
      }), o(d, L);
    };
    h(ka, (d) => {
      e(Je) ? d(wa) : d(ia, -1);
    });
  }
  return f(() => {
    sa = Da(Ge, 1, "galleries-workspace", null, sa, { "is-selecting": J() }), k(Ge, "aria-busy", e(O) || e(T));
  }), o(y, Ge), Va(na);
}
za(["click", "input", "keydown"]);
export {
  Cr as G,
  xr as g,
  Qa as i
};
