import { p as ha, i as U, a as De, b as mt, c as f, h as ft, s as g, f as y, k as ma, d as _t, e as fa } from "./disclose-version-546AzsHs.js";
import { o as _a, b as fe, a as ya } from "./index-client-C-6fwLyQ.js";
import { a as ka, j as x, l as Le, e as A, h as I, g as e, i as xa, p as Ma, b as n, c as p, f as E, s as l, o as P, n as V, d as Sa, m as oe, q as yt, k as Ia } from "./main-BEQVKXdx.js";
import { e as _e, i as Ce } from "./each-DoZateXb.js";
const xt = 3, kt = 100;
function G(c, b = null, u = 0) {
  return c.flatMap((s) => [{ ...s, parentId: b, depth: u }, ...G(s.children || [], s.id, u + 1)]);
}
function Ne(c) {
  return c.length ? 1 + Math.max(...c.map((b) => Ne(b.children || []))) : 0;
}
function Mt(c, b, u) {
  return c.map((s) => s.id === b ? { ...s, ...u } : { ...s, children: Mt(s.children || [], b, u) });
}
function Pe(c, b) {
  return c.filter((u) => u.id !== b).map((u) => ({ ...u, children: Pe(u.children || [], b) }));
}
function je(c, b, u = null, s = null) {
  const S = G(c), D = S.find((m) => m.id === b);
  if (!D || u === b || G(D.children || []).some((m) => m.id === u) || u !== null && !S.some((m) => m.id === u)) return c;
  const h = { ...D };
  delete h.parentId, delete h.depth;
  const v = Pe(c, b);
  function k(m) {
    const o = s === null ? m.length : m.findIndex((L) => L.id === s);
    return o < 0 ? null : [...m.slice(0, o), h, ...m.slice(o)];
  }
  let C;
  if (u === null) C = k(v);
  else {
    let m = !1;
    if (C = v.map(function o(L) {
      if (L.id === u) {
        const R = k(L.children || []);
        return R ? (m = !0, { ...L, children: R }) : L;
      }
      return { ...L, children: (L.children || []).map(o) };
    }), !m) return c;
  }
  return C && Ne(C) <= xt ? C : c;
}
function Ee(c, b, u) {
  var C;
  const s = G(c), S = s.find((m) => m.id === b);
  if (!S || ![-1, 1].includes(u)) return c;
  const D = s.filter((m) => m.parentId === S.parentId), v = D.findIndex((m) => m.id === b) + u;
  if (v < 0 || v >= D.length) return c;
  const k = u === -1 ? D[v].id : ((C = D[v + 1]) == null ? void 0 : C.id) || null;
  return je(c, b, S.parentId, k);
}
function Ta(c, b) {
  const u = G(c), s = u.find((h) => h.id === b);
  if (!s) return [];
  const S = new Set(G(s.children || []).map((h) => h.id)), D = 1 + Ne(s.children || []);
  return [{ id: "", label: "Top level" }, ...u.filter(
    (h) => h.id !== b && !S.has(h.id) && h.depth + 1 + D <= xt
  ).map((h) => ({ id: h.id, label: "  ".repeat(h.depth) + h.label }))];
}
function Re(c, b, u) {
  const s = new Uint8Array(16);
  return globalThis.crypto.getRandomValues(s), { id: Array.from(s, (S) => S.toString(16).padStart(2, "0")).join(""), type: c, target: b, label: u, children: [] };
}
var Ua = y('<p>Another administrator saved first. Download your changes before reloading the latest version.</p><button type="button" class="button button-secondary button-small">Download your changes</button><button type="button" class="button button-secondary button-small">Reload saved navigation</button>', 1), Aa = y('<div class="form-alert navigation-alert" role="alert"><p> </p><!></div>'), Da = y('<button type="button" class="button button-secondary button-small">Undo removal</button>'), La = y('<div class="notice navigation-notice" role="status"><span> </span><!></div>'), ye = y("<option> </option>"), Ca = y('<p class="navigation-warning">This page is unpublished or unavailable. Visitors see a holding page until a published homepage is selected.</p>'), Ea = y('<p class="microcopy">Visitors see a holding page until you select a published page.</p>'), Ra = y('<a class="text-link">Edit homepage ↗</a>'), ja = y('<p class="navigation-warning" role="status"> </p>'), Na = y('<div class="navigation-empty"><span aria-hidden="true">☷</span><h3>Make the first connection.</h3><p>Add a page, a link, or a heading from the panel to build your site’s navigation.</p></div>'), Pa = y('<span class="navigation-hidden-badge">Hidden until published</span>'), Oa = y('<label class="navigation-item-url">Link address<input type="text" maxlength="2000"/></label>'), Ja = y("<a>Edit ↗</a>"), Va = y('<p class="navigation-item-destination"> <!></p>'), wa = y('<p class="navigation-warning">This item and its submenu are hidden while this destination is unavailable.</p>'), Ba = y('<p class="microcopy">Choose this heading as another item’s parent to create a submenu. Empty headings stay hidden.</p>'), Ha = y('<li><div class="navigation-item-top"><button class="navigation-grip" type="button" title="Drag to reorder">⠿</button> <span class="navigation-item-type"> </span> <!> <div class="navigation-item-actions"><button type="button" title="Move up">↑</button> <button type="button" title="Move down">↓</button> <button type="button" class="navigation-remove">×</button></div></div> <div class="navigation-item-fields"><label>Menu label<input type="text" maxlength="100"/></label> <label>Parent<select></select></label></div> <!> <!> <!></li>'), Ya = y('<div class="site-navigation-admin"><div class="page-heading"><div><p class="eyebrow">Site structure</p><h1>Site navigation<span class="heading-dot">.</span></h1><p class="muted">Choose the front door. Give every destination its place.</p></div> <div class="site-navigation-save"><span role="status"> </span><button class="button" type="button"> </button></div></div> <!> <!> <section class="navigation-home-panel"><div><p class="eyebrow">Homepage</p><h2>A real page at your front door.</h2><p>Use the page editor for your homepage’s content. Only its published version appears to visitors.</p></div> <div class="navigation-home-choice"><label>Page shown at /</label> <select><option>No homepage selected</option><!><!></select> <!> <div class="navigation-home-links"><!><a class="text-link">Create a page ↗</a><a class="text-link" target="_blank" rel="noopener noreferrer">View site ↗</a></div></div></section> <div class="navigation-workspace"><aside class="navigation-add-panel" aria-label="Add menu items"><p class="eyebrow">Add to menu</p><h2>Build your paths.</h2> <div class="navigation-add-section"><label>Pages and destinations</label> <input type="search" aria-label="Search destinations" placeholder="Search destinations…"/> <select><option>Choose a destination</option><!></select> <button type="button" class="button button-secondary button-small">Add destination</button> <p class="microcopy">Page links follow URL changes automatically. Unpublished destinations stay hidden.</p></div> <div class="navigation-add-section"><label>Custom link</label> <input maxlength="100" placeholder="Menu label"/> <label class="sr-only">Link address</label><input type="text" maxlength="2000" placeholder="/contact or https://…"/> <button type="button" class="button button-secondary button-small">Add custom link</button></div> <div class="navigation-add-section"><label>Submenu heading</label><input maxlength="100" placeholder="For example, Resources"/> <button type="button" class="button button-secondary button-small">Add heading</button> <p class="microcopy">A heading opens a submenu without linking to a page.</p></div> <!></aside> <section class="navigation-tree-panel"><div class="navigation-tree-heading"><div><p class="eyebrow">Primary menu</p><h2>Your menu, in order.</h2></div><span> </span></div> <p class="navigation-tree-help">Drag a grip to reorder, or use the arrows. Choose a parent to create a submenu. Up to three levels.</p> <!> <ol class="navigation-tree" aria-label="Menu structure"></ol> <div class="navigation-publish-note"><strong>Save when you’re ready.</strong><p>Saved navigation is visible on your site immediately. Page drafts must be published separately.</p></div></section></div></div>');
function Ka(c, b) {
  const u = ha();
  Ma(b, !0);
  const s = ka(() => b.config), S = u + "-homepage", D = u + "-target", h = u + "-url";
  let v = x(s.site.items), k = x(Le(s.site.homepageId || "")), C = x(Le(s.site.version)), m = x(Le(JSON.stringify({
    homepageId: s.site.homepageId || null,
    items: s.site.items
  }))), o = x(!1), L = x(!1), R = x(""), w = x(""), B = x(null), ke = x(null), te = x(""), se = x(""), K = x(""), $ = x(""), z = x(""), H = x(null), Q = x(null), Y;
  const ae = V(() => G(e(v))), ne = V(() => JSON.stringify({ homepageId: e(k) || null, items: e(v) }) !== e(m)), j = V(() => e(ae).length >= kt), Oe = V(() => s.targets.filter((a) => a.type === "page" && a.url)), de = V(() => s.targets.find((a) => a.type === "page" && a.id === e(k))), St = V(() => s.targets.filter((a) => a.selectable !== !1 && (!e(se).trim() || (a.label + " " + a.type).toLowerCase().includes(e(se).trim().toLowerCase()))));
  function It(a) {
    return s.targets.find((t) => t.type === a.type && t.id === a.target);
  }
  function O(a) {
    e(o) || a === e(v) || (l(v, a), l(R, ""), l(w, ""), l(B, null));
  }
  function Je(a, t) {
    O(Mt(e(v), a, t));
  }
  async function Tt(a) {
    var d;
    if (e(o)) return;
    const t = e(v), i = Pe(e(v), a.id);
    i !== t && (O(i), l(B, { items: t, id: a.id }), l(w, "Removed " + a.label + (a.children.length ? " and its submenu." : ".")), await yt(), (d = e(ke)) == null || d.focus());
  }
  async function Ut() {
    var t, i;
    if (e(o) || !e(B)) return;
    const a = e(B);
    O(a.items), l(w, "Menu item restored."), await yt(), (i = (t = document.getElementById(u + "-item-" + a.id)) == null ? void 0 : t.querySelector("input")) == null || i.focus();
  }
  function At() {
    const a = s.targets.find((t) => t.type + ":" + t.id === e(te));
    !a || e(j) || e(o) || O([
      ...e(v),
      Re(a.type, a.id, a.label)
    ]);
  }
  function Dt() {
    !e(K).trim() || !e($).trim() || e(j) || e(o) || (O([
      ...e(v),
      Re("url", e($).trim(), e(K).trim())
    ]), l(K, ""), l($, ""));
  }
  function Lt() {
    !e(z).trim() || e(j) || e(o) || (O([
      ...e(v),
      Re("group", null, e(z).trim())
    ]), l(z, ""));
  }
  function Ct(a, t) {
    const i = je(e(v), a.id, t || null);
    if (i === e(v)) {
      l(R, "That would make the menu deeper than three levels.");
      return;
    }
    O(i);
  }
  function Ve(a, t) {
    return Ee(e(v), a.id, t) !== e(v);
  }
  function Et(a, t) {
    if (e(o)) {
      a.preventDefault();
      return;
    }
    l(H, t, !0), a.dataTransfer.effectAllowed = "move", a.dataTransfer.setData("application/x-cms-menu-item", t);
  }
  function Rt(a, t) {
    a.preventDefault();
    const i = a.dataTransfer.getData("application/x-cms-menu-item");
    if (i && e(H) === i && i !== t.id) {
      const d = je(e(v), i, t.parentId, t.id);
      d === e(v) ? l(R, "This item cannot move there. Menus support three levels.") : O(d);
    }
    l(H, null), l(Q, null);
  }
  function jt() {
    const a = URL.createObjectURL(new Blob(
      [
        JSON.stringify(
          {
            version: e(C),
            homepageId: e(k) || null,
            items: e(v)
          },
          null,
          2
        )
      ],
      { type: "application/json" }
    )), t = document.createElement("a");
    t.href = a, t.download = "site-navigation.json", t.click(), setTimeout(() => URL.revokeObjectURL(a), 1e3);
  }
  async function Nt() {
    var t;
    if (e(o) || e(L) || !e(ne)) return;
    l(o, !0), l(R, ""), l(w, ""), l(B, null), Y = new AbortController();
    const a = setTimeout(() => Y.abort(), 2e4);
    try {
      const i = await fetch(s.saveUrl, {
        method: "PUT",
        credentials: "same-origin",
        signal: Y.signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "X-CSRF-Token": s.csrf
        },
        body: JSON.stringify({
          version: e(C),
          homepageId: e(k) || null,
          items: e(v)
        })
      }), d = await i.json().catch(() => ({}));
      if (i.redirected || i.status === 401 || i.status === 403) throw new Error("Your session expired. Keep this tab open and sign in again.");
      if (!i.ok)
        throw i.status === 409 && l(L, !0), new Error(d.message || ((t = d.violations) == null ? void 0 : t.map((_) => _.title || _.message).join(" ")) || d.detail || "Navigation could not be saved.");
      l(v, d.items), l(k, d.homepageId || "", !0), l(C, d.version, !0), l(m, JSON.stringify({ homepageId: d.homepageId || null, items: d.items }), !0), l(w, "Saved. Your site now uses this homepage and navigation.");
    } catch (i) {
      l(
        R,
        i.name === "AbortError" ? "The request took too long. Your changes are still here. Check the saved version before retrying." : i.message,
        !0
      );
    } finally {
      clearTimeout(a), Y = null, l(o, !1);
    }
  }
  _a(() => {
    const a = (t) => {
      e(ne) && (t.preventDefault(), t.returnValue = "");
    };
    return window.addEventListener("beforeunload", a), () => {
      window.removeEventListener("beforeunload", a), Y == null || Y.abort();
    };
  });
  var we = Ya(), Be = p(we), Pt = n(p(Be), 2), xe = p(Pt);
  let He;
  var Ot = P(xe, !0), Me = n(xe), Jt = P(Me, !0), Ye = n(Be, 2);
  {
    var Vt = (a) => {
      var t = Aa(), i = p(t), d = P(i, !0), _ = n(i);
      {
        var Z = (J) => {
          var T = Ua(), F = n(Ia(T)), Ue = n(F);
          I("click", F, jt), I("click", Ue, () => window.location.reload()), f(J, T);
        };
        U(_, (J) => {
          e(L) && J(Z);
        });
      }
      A(() => E(d, e(R))), f(a, t);
    };
    U(Ye, (a) => {
      e(R) && a(Vt);
    });
  }
  var qe = n(Ye, 2);
  {
    var wt = (a) => {
      var t = La(), i = p(t), d = P(i, !0), _ = n(i);
      {
        var Z = (J) => {
          var T = Da();
          ya(T, (F) => l(ke, F), () => e(ke)), A(() => T.disabled = e(o)), I("click", T, Ut), f(J, T);
        };
        U(_, (J) => {
          e(B) && J(Z);
        });
      }
      A(() => E(d, e(w))), f(a, t);
    };
    U(qe, (a) => {
      e(w) && a(wt);
    });
  }
  var Se = n(qe, 2), Fe = p(Se), Bt = n(p(Fe)), Ht = n(Fe, 2), Xe = p(Ht), q = n(Xe, 2), Ie = p(q);
  Ie.value = Ie.__value = "";
  var Ge = n(Ie);
  {
    var Yt = (a) => {
      var t = ye(), i = P(t), d = {};
      A(() => {
        var _;
        E(i, `${(((_ = e(de)) == null ? void 0 : _.label) || "Unavailable page") ?? ""} — not currently published`), d !== (d = e(k)) && (t.value = (t.__value = d) ?? "");
      }), f(a, t);
    }, qt = V(() => e(k) && !e(Oe).some((a) => a.id === e(k)));
    U(Ge, (a) => {
      e(qt) && a(Yt);
    });
  }
  var Ft = n(Ge);
  _e(Ft, 17, () => e(Oe), Ce, (a, t) => {
    var i = ye(), d = P(i, !0), _ = {};
    A(() => {
      E(d, e(t).label), _ !== (_ = e(t).id) && (i.value = (i.__value = _) ?? "");
    }), f(a, i);
  }), De(q);
  var Ke = n(q, 2);
  {
    var Xt = (a) => {
      var t = Ca();
      f(a, t);
    }, Gt = (a) => {
      var t = Ea();
      f(a, t);
    };
    U(Ke, (a) => {
      var t;
      e(k) && !((t = e(de)) != null && t.url) ? a(Xt) : e(k) || a(Gt, 1);
    });
  }
  var Kt = n(Ke, 2), $e = p(Kt);
  {
    var $t = (a) => {
      var t = Ra();
      A(() => g(t, "href", e(de).editUrl)), f(a, t);
    };
    U($e, (a) => {
      var t;
      (t = e(de)) != null && t.editUrl && a($t);
    });
  }
  var ze = n($e), zt = n(ze), Qt = n(Se, 2), Qe = p(Qt), We = n(p(Qe), 3), Ze = p(We), ue = n(Ze, 2), W = n(ue, 2), Te = p(W);
  Te.value = Te.__value = "";
  var Wt = n(Te);
  _e(Wt, 17, () => e(St), Ce, (a, t) => {
    var i = ye(), d = P(i), _ = {};
    A(() => {
      E(d, `${e(t).label ?? ""} · ${e(t).type ?? ""}${e(t).url ? "" : " · not published"}`), _ !== (_ = e(t).type + ":" + e(t).id) && (i.value = i.__value = _);
    }), f(a, i);
  }), De(W);
  var et = n(W, 2), tt = n(We, 2), at = p(tt), ve = n(at, 2), nt = n(ve, 2), ce = n(nt), it = n(ce, 2), lt = n(tt, 2), rt = p(lt), pe = n(rt), ot = n(pe, 2), Zt = n(lt, 2);
  {
    var ea = (a) => {
      var t = ja(), i = P(t);
      A(() => E(i, `This menu has reached its limit of ${kt} items.`)), f(a, t);
    };
    U(Zt, (a) => {
      e(j) && a(ea);
    });
  }
  var st = n(Qe, 2), dt = p(st), ut = p(dt), ta = n(p(ut)), aa = n(ut), na = P(aa), vt = n(dt, 4);
  {
    var ia = (a) => {
      var t = Na();
      f(a, t);
    };
    U(vt, (a) => {
      e(ae).length || a(ia);
    });
  }
  var la = n(vt, 2);
  _e(la, 21, () => e(ae), (a) => a.id, (a, t) => {
    const i = V(() => It(e(t)));
    var d = Ha();
    let _, Z;
    var J = p(d), T = p(J), F = n(T, 2), Ue = P(F, !0), ct = n(F, 2);
    {
      var ra = (r) => {
        var M = Pa();
        f(r, M);
      }, oa = V(() => {
        var r;
        return !["url", "group"].includes(e(t).type) && !((r = e(i)) != null && r.url);
      });
      U(ct, (r) => {
        e(oa) && r(ra);
      });
    }
    var sa = n(ct, 2), be = p(sa), ge = n(be, 2), he = n(ge, 2), pt = n(J, 2), bt = p(pt), Ae = n(p(bt)), da = n(bt, 2), X = n(p(da));
    _e(X, 21, () => Ta(e(v), e(t).id), Ce, (r, M) => {
      var N = ye(), ie = P(N, !0), le = {};
      A(() => {
        E(ie, e(M).label), le !== (le = e(M).id) && (N.value = (N.__value = le) ?? "");
      }), f(r, N);
    });
    var me;
    De(X);
    var gt = n(pt, 2);
    {
      var ua = (r) => {
        var M = Oa(), N = n(p(M));
        A(() => {
          _t(N, e(t).target), N.disabled = e(o);
        }), I("input", N, (ie) => Je(e(t).id, { target: ie.currentTarget.value })), f(r, M);
      }, va = (r) => {
        var M = Va(), N = p(M), ie = n(N);
        {
          var le = (ee) => {
            var re = Ja();
            A(() => g(re, "href", e(i).editUrl)), f(ee, re);
          };
          U(ie, (ee) => {
            var re;
            (re = e(i)) != null && re.editUrl && ee(le);
          });
        }
        A(() => {
          var ee;
          return E(N, ((ee = e(i)) == null ? void 0 : ee.label) || "Destination no longer available");
        }), f(r, M);
      };
      U(gt, (r) => {
        e(t).type === "url" ? r(ua) : e(t).type !== "group" && r(va, 1);
      });
    }
    var ht = n(gt, 2);
    {
      var ca = (r) => {
        var M = wa();
        f(r, M);
      }, pa = V(() => {
        var r;
        return !["url", "group"].includes(e(t).type) && !((r = e(i)) != null && r.url) && e(t).children.length;
      });
      U(ht, (r) => {
        e(pa) && r(ca);
      });
    }
    var ba = n(ht, 2);
    {
      var ga = (r) => {
        var M = Ba();
        f(r, M);
      };
      U(ba, (r) => {
        e(t).type === "group" && !e(t).children.length && r(ga);
      });
    }
    A(
      (r, M) => {
        g(d, "id", u + "-item-" + e(t).id), _ = ft(d, 1, "navigation-item", null, _, {
          "drop-target": e(Q) === e(t).id,
          "being-dragged": e(H) === e(t).id
        }), Z = ma(d, "", Z, { "--menu-depth": e(t).depth }), g(T, "draggable", !e(o)), T.disabled = e(o), g(T, "aria-label", "Drag " + e(t).label + " to reorder"), E(Ue, e(t).type === "url" ? "Custom link" : e(t).type === "group" ? "Heading" : e(t).type), g(be, "aria-label", "Move " + e(t).label + " up"), be.disabled = r, g(ge, "aria-label", "Move " + e(t).label + " down"), ge.disabled = M, g(he, "title", e(t).children.length ? "Remove item and its submenu" : "Remove item"), g(he, "aria-label", "Remove " + e(t).label + (e(t).children.length ? " and its submenu" : "")), he.disabled = e(o), _t(Ae, e(t).label), Ae.disabled = e(o), X.disabled = e(o), me !== (me = e(t).parentId || "") && (X.value = (X.__value = me) ?? "", fa(X, me));
      },
      [
        () => e(o) || !Ve(e(t), -1),
        () => e(o) || !Ve(e(t), 1)
      ]
    ), oe("dragover", d, (r) => {
      e(H) && e(H) !== e(t).id && (r.preventDefault(), l(Q, e(t).id, !0));
    }), oe("dragleave", d, () => {
      e(Q) === e(t).id && l(Q, null);
    }), oe("drop", d, (r) => Rt(r, e(t))), oe("dragstart", T, (r) => Et(r, e(t).id)), oe("dragend", T, () => {
      l(H, null), l(Q, null);
    }), I("click", be, () => O(Ee(e(v), e(t).id, -1))), I("click", ge, () => O(Ee(e(v), e(t).id, 1))), I("click", he, () => Tt(e(t))), I("input", Ae, (r) => Je(e(t).id, { label: r.currentTarget.value })), I("change", X, (r) => Ct(e(t), r.currentTarget.value)), f(a, d);
  }), A(
    (a, t) => {
      He = ft(xe, 1, "", null, He, { unsaved: e(ne) }), E(Ot, e(o) ? "Saving…" : e(ne) ? "Unsaved changes" : "All changes saved"), Me.disabled = e(o) || e(L) || !e(ne), E(Jt, e(o) ? "Saving…" : "Save navigation"), g(Se, "aria-labelledby", S + "-heading"), g(Bt, "id", S + "-heading"), g(Xe, "for", S), g(q, "id", S), q.disabled = e(o), g(ze, "href", s.createPageUrl), g(zt, "href", s.siteUrl), g(Ze, "for", D), ue.disabled = e(o), g(W, "id", D), W.disabled = e(o) || e(j), et.disabled = e(o) || e(j) || !e(te), g(at, "for", h + "-label"), g(ve, "id", h + "-label"), ve.disabled = e(o) || e(j), g(nt, "for", h), g(ce, "id", h), ce.disabled = e(o) || e(j), it.disabled = a, g(rt, "for", h + "-group"), g(pe, "id", h + "-group"), pe.disabled = e(o) || e(j), ot.disabled = t, g(st, "aria-labelledby", u + "-menu-heading"), g(ta, "id", u + "-menu-heading"), E(na, `${e(ae).length ?? ""} ${e(ae).length === 1 ? "item" : "items"}`);
    },
    [
      () => e(o) || e(j) || !e(K).trim() || !e($).trim(),
      () => e(o) || e(j) || !e(z).trim()
    ]
  ), I("click", Me, Nt), I("change", q, () => {
    l(w, ""), l(R, ""), l(B, null);
  }), mt(q, () => e(k), (a) => l(k, a)), I("input", ue, () => {
    l(te, "");
  }), fe(ue, () => e(se), (a) => l(se, a)), mt(W, () => e(te), (a) => l(te, a)), I("click", et, At), fe(ve, () => e(K), (a) => l(K, a)), fe(ce, () => e($), (a) => l($, a)), I("click", it, Dt), fe(pe, () => e(z), (a) => l(z, a)), I("click", ot, Lt), f(c, we), xa();
}
Sa(["click", "change", "input"]);
export {
  Ka as default
};
