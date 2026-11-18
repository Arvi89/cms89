import { p as xt, i as C, a as sa, s as x, b as Jr, c as u, d as ft, f as b, e as qa, g as At, h as vt, t as Ct, j as Fa } from "./disclose-version-B3zAVegN.js";
import { o as Ft, b as Mt, a as pt } from "./index-client-_R-XXeIF.js";
import { r as Kr, t as Vr, d as bt, p as ht, g as e, u as Bt, a as Pt, s as a, b as s, c as _, e as I, f as P, h as U, i as mt, j as S, k as it, o as D, l as Xe, m as qt, n as B, q as wt, v as Yr, w as ea } from "./main-BZsBfmHH.js";
import { M as ta, k as Gr } from "./MediaLibrary-BRHaQq2a.js";
import { e as gt, i as kt } from "./each-BiL02Q3L.js";
import { p as ge } from "./props-BVSIQlS-.js";
import { R as Hr, s as ja, P as Zr, G as Wr } from "./GalleryDialog-DquSAR_8.js";
import { i as aa, a as Xr } from "./image-policy-dzrPpgfP.js";
function Qr(v, t, l, r, g) {
  var p = () => {
    r(l[v]);
  };
  l.addEventListener(t, p), g ? Kr(() => {
    l[v] = g();
  }) : p(), (l === document.body || l === window || l === document) && Vr(() => {
    l.removeEventListener(t, p);
  });
}
var $r = b('<small class="svelte-15nd7o5"> </small>'), es = b('<small class="svelte-15nd7o5">Preview link active</small>'), ts = b('<p class="form-alert" role="alert"> </p>'), as = b('<p class="settings-note" role="status"> </p>'), rs = b('<p class="danger-text"> </p>'), ss = b('<p class="settings-note">The scheduled version is kept separately. Update the schedule to include your latest saved edits.</p>'), ns = b('<p class="publication-summary svelte-15nd7o5"><strong> </strong><br/> </p> <!> <!>', 1), is = b('<button type="button" class="text-link">Cancel schedule</button>'), os = b('<button type="button" class="text-link">Revoke link</button>'), ls = b('<label class="svelte-15nd7o5">Preview link</label><input type="url" readonly="" class="svelte-15nd7o5"/> <p class="microcopy"> </p> <a class="text-link" target="_blank" rel="noopener noreferrer">Open shared preview ↗</a>', 1), cs = b('<section class="settings-section publication-panel svelte-15nd7o5" aria-label="Publication" tabindex="-1"><details class="svelte-15nd7o5"><summary class="svelte-15nd7o5"><span>Publication</span><!></summary> <!> <!> <!> <label class="svelte-15nd7o5">Publish date and time</label> <input type="datetime-local" class="svelte-15nd7o5"/> <p class="microcopy"> </p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button> <!></div> <div class="publication-sharing svelte-15nd7o5"><h3 class="svelte-15nd7o5">Share a draft preview</h3> <p class="microcopy">A read-only snapshot. Updating the link replaces it and revokes the previous link. Forms are disabled.</p> <label class="svelte-15nd7o5">Link expires after</label> <select class="svelte-15nd7o5"><option>1 day</option><option>7 days</option><option>30 days</option></select> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button><!></div> <!></div></details></section>');
function ds(v, t) {
  const l = xt();
  ht(t, !0);
  let r = ge(t, "timezone", 3, "UTC"), g = ge(t, "version", 3, 0), p = ge(t, "disabled", 3, !1), T = ge(t, "draftBlocked", 3, !1), q = ge(t, "refresh", 3, 0), J = ge(t, "onbusy", 3, () => {
  }), te = ge(t, "onstate", 3, () => {
  }), A = S({ schedule: null, preview: null }), de = S(""), R = S(7), V = S(!1), N = S(""), $ = S(""), W = 0;
  function Ee(o) {
    if (!o) return "";
    const k = new Intl.DateTimeFormat("en-CA", {
      timeZone: r(),
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date(o)), E = Object.fromEntries(k.map((fe) => [fe.type, fe.value]));
    return E.year + "-" + E.month + "-" + E.day + "T" + E.hour + ":" + E.minute;
  }
  function ne(o) {
    return new Intl.DateTimeFormat(void 0, {
      timeZone: r(),
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(o));
  }
  function G(o) {
    var k;
    a(A, o), a(de, Ee((k = o.schedule) == null ? void 0 : k.at), !0), te()(o);
  }
  Ft(() => {
    te()(e(A));
  }), Bt(() => {
    q();
    const o = ++W;
    return Pt(t.load).then((k) => {
      o === W && G(k);
    }).catch((k) => {
      o === W && a($, k.message, !0);
    }), () => {
      ++W;
    };
  });
  async function Y(o) {
    const k = o === "schedule" || o === "share";
    if (!(e(V) || p() || k && T())) {
      a(V, !0), a($, ""), a(N, ""), J()(!0);
      try {
        const E = k ? {
          action: o,
          version: await t.prepare(),
          at: e(de),
          days: Number(e(R))
        } : { action: o, version: g() }, fe = await t.submit(E);
        ++W, G(fe), a(
          N,
          {
            schedule: "This saved version is scheduled.",
            cancel: "Schedule cancelled. Your draft is kept.",
            share: "Preview link is ready. Anyone with this link can read this saved version.",
            revoke: "The preview link has been revoked."
          }[o],
          !0
        );
      } catch (E) {
        a($, E.message, !0);
      } finally {
        a(V, !1), J()(!1);
      }
    }
  }
  var z = cs(), Ce = _(z), ye = _(Ce), _e = s(_(ye));
  {
    var ue = (o) => {
      var k = $r(), E = D(k, !0);
      I(() => P(E, e(A).schedule.status === "scheduled" ? "Scheduled" : "Needs attention")), u(o, k);
    }, le = (o) => {
      var k = es();
      u(o, k);
    };
    C(_e, (o) => {
      e(A).schedule ? o(ue) : e(A).preview && o(le, 1);
    });
  }
  var me = s(ye, 2);
  {
    var ce = (o) => {
      var k = ts(), E = D(k, !0);
      I(() => P(E, e($))), u(o, k);
    };
    C(me, (o) => {
      e($) && o(ce);
    });
  }
  var pe = s(me, 2);
  {
    var ie = (o) => {
      var k = as(), E = D(k, !0);
      I(() => P(E, e(N))), u(o, k);
    };
    C(pe, (o) => {
      e(N) && o(ie);
    });
  }
  var O = s(pe, 2);
  {
    var X = (o) => {
      var k = ns(), E = it(k), fe = _(E), ze = D(fe, !0), Z = s(fe, 2), Ze = s(E, 2);
      {
        var re = (Ye) => {
          var We = rs(), c = D(We, !0);
          I(() => P(c, e(A).schedule.error)), u(Ye, We);
        };
        C(Ze, (Ye) => {
          e(A).schedule.error && Ye(re);
        });
      }
      var tt = s(Ze, 2);
      {
        var ct = (Ye) => {
          var We = ss();
          u(Ye, We);
        };
        C(tt, (Ye) => {
          g() !== e(A).schedule.version && Ye(ct);
        });
      }
      I(
        (Ye) => {
          P(ze, e(A).schedule.status === "scheduled" ? "Scheduled" : e(A).schedule.status === "paused" ? "Paused after restore" : "Needs attention"), P(Z, `${Ye ?? ""} · ${r() ?? ""}`);
        },
        [() => ne(e(A).schedule.at)]
      ), u(o, k);
    };
    C(O, (o) => {
      e(A).schedule && o(X);
    });
  }
  var se = s(O, 2), be = s(se, 2), Te = s(be, 2), M = D(Te), xe = s(Te, 2), i = _(xe), y = D(i, !0), h = s(i, 2);
  {
    var f = (o) => {
      var k = is();
      I(() => k.disabled = p() || e(V)), U("click", k, () => Y("cancel")), u(o, k);
    };
    C(h, (o) => {
      e(A).schedule && o(f);
    });
  }
  var j = s(xe, 2), H = s(_(j), 4), ee = s(H, 2), Ie = _(ee);
  Ie.value = Ie.__value = 1;
  var Ge = s(Ie);
  Ge.value = Ge.__value = 7;
  var Ne = s(Ge);
  Ne.value = Ne.__value = 30, sa(ee);
  var Ue = s(ee, 2), ve = _(Ue), Q = D(ve, !0), ae = s(ve);
  {
    var Re = (o) => {
      var k = os();
      I(() => k.disabled = p() || e(V)), U("click", k, () => Y("revoke")), u(o, k);
    };
    C(ae, (o) => {
      e(A).preview && o(Re);
    });
  }
  var qe = s(Ue, 2);
  {
    var Ve = (o) => {
      var k = ls(), E = it(k), fe = s(E), ze = s(fe, 2), Z = D(ze), Ze = s(ze, 2);
      I(
        (re) => {
          x(E, "for", l + "-link"), x(fe, "id", l + "-link"), ft(fe, e(A).preview.url), P(Z, `Select and copy the link. Expires ${re ?? ""}.`), x(Ze, "href", e(A).preview.url);
        },
        [() => ne(e(A).preview.expiresAt)]
      ), U("click", fe, (re) => re.currentTarget.select()), u(o, k);
    };
    C(qe, (o) => {
      e(A).preview && o(Ve);
    });
  }
  I(() => {
    x(se, "for", l + "-at"), x(be, "id", l + "-at"), be.disabled = p() || e(V) || T(), P(M, `Times use ${r() ?? ""}. Change it in Site settings.`), i.disabled = p() || e(V) || T() || !e(de), P(y, e(A).schedule ? "Update schedule" : "Schedule publication"), x(H, "for", l + "-days"), x(ee, "id", l + "-days"), ee.disabled = p() || e(V) || T(), ve.disabled = p() || e(V) || T(), P(Q, e(A).preview ? "Update preview link" : "Create preview link");
  }), Mt(be, () => e(de), (o) => a(de, o)), U("click", i, () => Y("schedule")), Jr(ee, () => e(R), (o) => a(R, o)), U("click", ve, () => Y("share")), u(v, z), mt();
}
bt(["click"]);
var Na = b('<p class="form-alert" role="alert"> </p>'), us = b("<option> </option>"), vs = b('<a class="text-link" target="_blank" rel="noopener noreferrer">Arrange series ↗</a>'), fs = b('<section class="settings-section" aria-label="Reading settings"><p class="eyebrow">Reading</p> <!> <label>Post series</label> <select><option>No series</option><!></select> <div class="series-field-actions svelte-z9265a"><button type="button" class="text-link">Create series</button><button type="button" class="text-link">Refresh list</button><!></div> <p class="microcopy">One ordered series per post. Series membership changes when you publish this post.</p> <label class="page-display-option"><input type="checkbox"/><span>Show table of contents</span></label> <p class="microcopy">Built from section headings when the post has at least two. Visitors can collapse it.</p></section> <dialog class="post-series-dialog svelte-z9265a" aria-label="Create a post series"><form><h2 class="svelte-z9265a">Create a series</h2><p class="microcopy">Create the name now. Add the introduction and arrange its posts in Series.</p> <!> <label>Series title</label><input required="" maxlength="100"/> <div class="series-field-actions svelte-z9265a"><button class="button button-small" type="submit"> </button><button class="button button-secondary button-small" type="button">Cancel</button></div></form></dialog>', 1);
function ps(v, t) {
  const l = xt();
  ht(t, !0);
  let r = ge(t, "value", 19, () => ({})), g = ge(t, "options", 19, () => []), p = ge(t, "disabled", 3, !1), T = ge(t, "onbusy", 3, () => {
  }), q = S(Xe(Pt(() => g()))), J = S(""), te = S(""), A = S(!1), de = S(void 0);
  const R = (f) => t.onchange({
    seriesId: r().seriesId ?? null,
    showToc: r().showToc ?? !1,
    ...f
  });
  async function V() {
    a(te, "");
    try {
      a(q, (await t.request("GET")).items, !0);
    } catch (f) {
      a(te, f.message, !0);
    }
  }
  async function N(f) {
    if (f.preventDefault(), !(e(A) || p())) {
      a(A, !0), T()(!0), a(te, "");
      try {
        const j = await t.request("POST", { title: e(J) });
        a(q, [...e(q), j].sort((H, ee) => H.title.localeCompare(ee.title)), !0), R({ seriesId: j.id }), a(J, ""), e(de).close();
      } catch (j) {
        a(te, j.message, !0);
      } finally {
        a(A, !1), T()(!1);
      }
    }
  }
  var $ = fs(), W = it($), Ee = s(_(W), 2);
  {
    var ne = (f) => {
      var j = Na(), H = D(j, !0);
      I(() => P(H, e(te))), u(f, j);
    };
    C(Ee, (f) => {
      var j;
      e(te) && !((j = e(de)) != null && j.open) && f(ne);
    });
  }
  var G = s(Ee, 2), Y = s(G, 2), z = _(Y);
  z.value = z.__value = "";
  var Ce = s(z);
  gt(Ce, 17, () => e(q), kt, (f, j) => {
    var H = us(), ee = D(H, !0), Ie = {};
    I(() => {
      P(ee, e(j).title), Ie !== (Ie = e(j).id) && (H.value = (H.__value = Ie) ?? "");
    }), u(f, H);
  });
  var ye;
  sa(Y);
  var _e = s(Y, 2), ue = _(_e), le = s(ue), me = s(le);
  {
    var ce = (f) => {
      var j = vs();
      I(() => x(j, "href", t.manageUrl)), u(f, j);
    };
    C(me, (f) => {
      t.manageUrl && f(ce);
    });
  }
  var pe = s(_e, 4), ie = _(pe), O = s(W, 2), X = _(O), se = s(_(X), 3);
  {
    var be = (f) => {
      var j = Na(), H = D(j, !0);
      I(() => P(H, e(te))), u(f, j);
    };
    C(se, (f) => {
      e(te) && f(be);
    });
  }
  var Te = s(se, 2), M = s(Te), xe = s(M, 2), i = _(xe), y = D(i, !0), h = s(i);
  pt(O, (f) => a(de, f), () => e(de)), I(
    (f) => {
      x(G, "for", l + "-series"), x(Y, "id", l + "-series"), Y.disabled = p(), ye !== (ye = r().seriesId ?? "") && (Y.value = (Y.__value = ye) ?? "", qa(Y, ye)), ue.disabled = p(), le.disabled = p(), At(ie, r().showToc ?? !1), ie.disabled = p(), x(Te, "for", l + "-new-title"), x(M, "id", l + "-new-title"), M.disabled = e(A), i.disabled = f, P(y, e(A) ? "Creating…" : "Create and select"), h.disabled = e(A);
    },
    [() => e(A) || !e(J).trim()]
  ), U("change", Y, (f) => R({ seriesId: f.currentTarget.value || null })), U("click", ue, () => {
    a(te, ""), e(de).showModal();
  }), U("click", le, V), U("change", ie, (f) => R({ showToc: f.currentTarget.checked })), qt("cancel", O, (f) => {
    e(A) && f.preventDefault();
  }), qt("submit", X, N), Mt(M, () => e(J), (f) => a(J, f)), U("click", h, () => e(de).close()), u(v, $), mt();
}
bt(["change", "click"]);
function gs(v) {
  return v.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 160).replace(/-$/g, "");
}
var bs = b('<li class="tag-input-chip"><span> </span><button type="button">×</button></li>'), hs = b('<ul class="tag-input-selected" aria-label="Selected tags"></ul>'), ms = b("<span> </span><small>New tag</small>", 1), ys = b("<span> </span>"), _s = b('<li role="option"><button type="button" tabindex="-1"><!></button></li>'), ws = b('<ul class="tag-input-options" role="listbox" aria-label="Available tags"></ul>'), ks = b('<p class="microcopy" role="status">Creating tag…</p>'), xs = b('<p class="microcopy" role="status">Finding tags…</p>'), Ss = b('<p class="microcopy" role="status"> </p>'), Ts = b('<p class="tag-input-error" role="alert"> </p>'), Is = b('<div class="tag-input"><label>Tags</label> <!> <div class="tag-input-control"><input type="text" role="combobox" aria-autocomplete="list" autocomplete="off" spellcheck="false" maxlength="100" placeholder="Find or create a tag…"/> <!></div> <p class="microcopy"> </p> <!> <!></div>');
function Cs(v, t) {
  const l = xt();
  ht(t, !0);
  let r = ge(t, "terms", 19, () => []), g = ge(t, "selectedIds", 19, () => []), p = ge(t, "disabled", 3, !1), T = ge(t, "onsearch", 3, null), q = ge(t, "oncreate", 3, null);
  const J = l + "-tags", te = l + "-choices", A = l + "-help", de = l + "-error";
  let R, V, N = S(""), $ = S(!1), W = S(0), Ee = S([]), ne = S(!1), G = S(!1), Y = S(""), z = !1, Ce = 0, ye = 0, _e, ue, le;
  const me = (c) => c.trim().replace(/\s+/gu, " "), ce = (c) => me(c).toLowerCase(), pe = B(() => g().length >= 50), ie = B(() => p() || e(pe)), O = B(() => [
    ...new Map([...r(), ...e(Ee)].filter((c) => (c == null ? void 0 : c.type) === "tag" && typeof c.id == "string" && typeof c.name == "string").map((c) => [c.id, c])).values()
  ]), X = B(() => g().map((c) => e(O).find((F) => F.id === c)).filter(Boolean)), se = B(() => e(O).find((c) => ce(c.name) === ce(e(N)))), be = B(() => e(O).filter((c) => !g().includes(c.id) && ce(c.name).includes(ce(e(N)))).sort((c, F) => ce(c.name) === ce(e(N)) ? -1 : ce(F.name) === ce(e(N)) ? 1 : c.name.localeCompare(F.name)).slice(0, 10)), Te = B(() => !!q() && !!me(e(N)) && [...me(e(N))].length <= 100 && !e(se) && !e(ne)), M = B(() => [
    ...e(be).map((c) => ({ term: c })),
    ...e(Te) ? [{ create: !0 }] : []
  ]), xe = B(() => e($) && !e(ie) && !e(G) && e(M).length > 0), i = B(() => e(xe) && e(M)[e(W)] ? te + "-" + e(W) : void 0);
  function y() {
    clearTimeout(_e), ++Ce, ue == null || ue.abort(), ue = null, a(ne, !1);
  }
  function h() {
    a($, !1), a(W, 0), y();
  }
  function f() {
    if (y(), !T() || e(ie) || e(G) || !z) return;
    const c = Ce, F = me(e(N)), K = new AbortController();
    ue = K, a(ne, !0), _e = setTimeout(
      async () => {
        try {
          const we = await T()(F, { signal: K.signal });
          if (!z || c !== Ce || p() || e(pe) || K.signal.aborted) return;
          a(Ee, Array.isArray(we) ? we : []), a(W, 0);
        } catch (we) {
          z && c === Ce && !K.signal.aborted && a(Y, we.message || "Could not find tags. Try again.", !0);
        } finally {
          z && c === Ce && a(ne, !1);
        }
      },
      200
    );
  }
  function j(c) {
    a(N, c, !0), a($, !0), a(W, 0), a(Y, ""), a(Ee, []), f();
  }
  function H() {
    e(ie) || e(G) || (a($, !0), a(W, 0), f());
  }
  async function ee(c) {
    !z || e(ie) || e(G) || g().includes(c.id) || (t.onadd(c), a(N, ""), a(Y, ""), h(), await wt(), z && !p() && !e(pe) && (R != null && R.contains(document.activeElement)) && (V == null || V.focus()));
  }
  async function Ie() {
    if (!z || e(ie) || e(G) || !e(Te)) return;
    const c = me(e(N)), F = ++ye, K = new AbortController();
    le = K, a(G, !0), a(Y, ""), h();
    try {
      const we = await q()(c, { signal: K.signal });
      if (!z || F !== ye || p() || e(pe) || K.signal.aborted) return;
      if (!we || we.type !== "tag" || typeof we.id != "string" || typeof we.name != "string") throw new Error("The server returned an invalid tag. Try again.");
      g().includes(we.id) || t.onadd(we), a(N, "");
    } catch (we) {
      z && F === ye && !K.signal.aborted && (a(Y, we.message || "Could not create this tag. Try again.", !0), a($, !!(R != null && R.contains(document.activeElement))));
    } finally {
      z && F === ye && (a(G, !1), le = null, await wt(), !p() && !e(pe) && (R != null && R.contains(document.activeElement)) && (V == null || V.focus()));
    }
  }
  async function Ge(c) {
    var F;
    p() || (t.onremove(c), await wt(), !(!z || p()) && (e(pe) ? (F = R == null ? void 0 : R.querySelector(".tag-input-chip button:not(:disabled)")) == null || F.focus() : V == null || V.focus()));
  }
  function Ne(c) {
    const F = e(M)[c];
    F != null && F.term ? ee(F.term) : F != null && F.create && Ie();
  }
  function Ue(c) {
    if (!(c.isComposing || c.keyCode === 229 || c.ctrlKey || c.metaKey || c.altKey || c.shiftKey || e(ie) || e(G))) {
      if (c.key === "Escape") {
        e($) && (c.preventDefault(), c.stopPropagation(), h());
        return;
      }
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        if (!e(M).length) return;
        c.preventDefault(), e($) ? a(W, (e(W) + (c.key === "ArrowDown" ? 1 : -1) + e(M).length) % e(M).length) : (a($, !0), a(W, c.key === "ArrowDown" ? 0 : e(M).length - 1, !0));
      } else c.key === "Enter" && e($) && e(M).length && (c.preventDefault(), Ne(Math.min(e(W), e(M).length - 1)));
    }
  }
  function ve(c) {
    R != null && R.contains(c.relatedTarget) || h();
  }
  Bt(() => {
    e(ie) && (h(), ++ye, le == null || le.abort(), le = null, a(G, !1));
  }), Ft(() => (z = !0, () => {
    z = !1, y(), ++ye, le == null || le.abort();
  }));
  var Q = Is(), ae = _(Q), Re = s(ae, 2);
  {
    var qe = (c) => {
      var F = hs();
      gt(F, 21, () => e(X), (K) => K.id, (K, we) => {
        var at = bs(), Qe = _(at), dt = D(Qe, !0), $e = s(Qe);
        I(() => {
          P(dt, e(we).name), $e.disabled = p(), x($e, "aria-label", "Remove tag " + e(we).name);
        }), U("click", $e, () => Ge(e(we).id)), u(K, at);
      }), u(c, F);
    };
    C(Re, (c) => {
      e(X).length && c(qe);
    });
  }
  var Ve = s(Re, 2), o = _(Ve);
  pt(o, (c) => V = c, () => V);
  var k = s(o, 2);
  {
    var E = (c) => {
      var F = ws();
      gt(F, 21, () => e(M), kt, (K, we, at) => {
        var Qe = _s();
        let dt;
        var $e = _(Qe);
        let ot;
        var St = _($e);
        {
          var Fe = (st) => {
            var ut = ms(), Tt = it(ut), Jt = D(Tt);
            I((Kt) => P(Jt, `Create tag “${Kt ?? ""}”`), [() => me(e(N))]), u(st, ut);
          }, rt = (st) => {
            var ut = ys(), Tt = D(ut, !0);
            I(() => P(Tt, e(we).term.name)), u(st, ut);
          };
          C(St, (st) => {
            e(we).create ? st(Fe) : st(rt, -1);
          });
        }
        I(() => {
          x(Qe, "aria-selected", at === e(W)), x(Qe, "id", te + "-" + at), dt = vt(Qe, 1, "", null, dt, { chosen: at === e(W) }), ot = vt($e, 1, "", null, ot, { "tag-input-create": e(we).create });
        }), U("pointerdown", $e, (st) => st.preventDefault()), U("click", $e, () => Ne(at)), u(K, Qe);
      }), I(() => x(F, "id", te)), u(c, F);
    };
    C(k, (c) => {
      e(xe) && c(E);
    });
  }
  var fe = s(Ve, 2), ze = D(fe, !0), Z = s(fe, 2);
  {
    var Ze = (c) => {
      var F = ks();
      u(c, F);
    }, re = (c) => {
      var F = xs();
      u(c, F);
    }, tt = (c) => {
      var F = Ss(), K = D(F, !0);
      I((we) => P(K, we), [
        () => e(se) && g().includes(e(se).id) ? "This tag is already selected." : "No matching tags."
      ]), u(c, F);
    }, ct = B(() => e($) && !e(M).length && me(e(N)));
    C(Z, (c) => {
      e(G) ? c(Ze) : e(ne) ? c(re, 1) : e(ct) && c(tt, 2);
    });
  }
  var Ye = s(Z, 2);
  {
    var We = (c) => {
      var F = Ts(), K = D(F, !0);
      I(() => {
        x(F, "id", de), P(K, e(Y));
      }), u(c, F);
    };
    C(Ye, (c) => {
      e(Y) && c(We);
    });
  }
  pt(Q, (c) => R = c, () => R), I(() => {
    x(ae, "for", J), x(o, "id", J), x(o, "aria-expanded", e(xe)), x(o, "aria-controls", te), x(o, "aria-activedescendant", e(i)), x(o, "aria-describedby", A + (e(Y) ? " " + de : "")), ft(o, e(N)), o.disabled = e(ie), o.readOnly = e(G), x(o, "aria-busy", e(G) || e(ne)), x(fe, "id", A), P(ze, e(pe) ? "Remove a topic to add another. Up to 50 topics per post." : "Choose a tag or type a new name. Press Enter to add it.");
  }), U("focusout", Q, ve), qt("focus", o, H), U("input", o, (c) => j(c.currentTarget.value)), U("keydown", o, Ue), u(v, Q), mt();
}
bt(["focusout", "click", "input", "keydown", "pointerdown"]);
var As = b('<label class="page-display-option"><input type="checkbox"/><span> </span></label>'), Ps = b('<p class="microcopy">No categories yet. Create them in the workspace.</p>'), Es = b('<div class="page-display-option"><span> </span><button class="text-link danger-text" type="button">Remove</button></div>'), Us = b('<fieldset><legend>Unavailable topics</legend> <p class="microcopy">These topics no longer exist. Remove them before saving.</p> <!></fieldset>'), Rs = b('<p class="microcopy" role="status"> </p>'), Os = b('<section class="settings-section taxonomy-settings"><p class="eyebrow">Organize</p> <fieldset><legend>Categories</legend> <!></fieldset> <!> <!> <!></section>'), Ds = b('<img class="featured-image-preview"/>'), Ls = b('<button class="text-link danger-text" type="button">Remove sharing image</button>'), js = b('<!> <section class="settings-section seo-settings"><details><summary>Search &amp; sharing</summary> <div class="metadata-fields"><p class="microcopy">Leave these empty to use the document title and summary.</p> <label>Search title</label><input maxlength="200"/> <label>Search description</label><textarea rows="3" maxlength="500"></textarea> <div class="search-result-preview" aria-label="Search result preview"><strong> </strong><p> </p></div> <label>Sharing title</label><input maxlength="200"/> <label>Sharing description</label><textarea rows="3" maxlength="500"></textarea> <p class="metadata-label">Sharing image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Posts use their featured image when no sharing image is selected.</p> <label class="page-display-option"><input type="checkbox"/><span>Hide from search engines</span></label> <p class="microcopy">Adds noindex and excludes this document from the sitemap. This does not make it private.</p></div></details></section>', 1);
function Ns(v, t) {
  const l = xt();
  ht(t, !0);
  let r = ge(t, "taxonomyIds", 19, () => []), g = ge(t, "terms", 19, () => []), p = ge(t, "excerpt", 3, ""), T = ge(t, "onTagSearch", 3, null), q = ge(t, "onTagCreate", 3, null), J = ge(t, "onterms", 3, () => {
  });
  const te = B(() => r().filter((h) => !g().some((f) => f.id === h)));
  function A(h, f) {
    t.onchange({ seo: { ...t.seo, [h]: f } });
  }
  function de(h, f) {
    const j = f.currentTarget;
    if (t.locked || j.checked && (r().includes(h) || r().length >= 50)) {
      j.checked = r().includes(h);
      return;
    }
    t.onchange({
      taxonomyIds: j.checked ? [...r(), h] : r().filter((H) => H !== h)
    });
  }
  var R = js(), V = it(R);
  {
    var N = (h) => {
      var f = Os(), j = s(_(f), 2), H = s(_(j), 2);
      gt(
        H,
        17,
        () => g().filter((ve) => ve.type === "category"),
        kt,
        (ve, Q) => {
          var ae = As(), Re = _(ae), qe = s(Re), Ve = D(qe, !0);
          I(
            (o, k) => {
              At(Re, o), Re.disabled = k, P(Ve, e(Q).name);
            },
            [
              () => r().includes(e(Q).id),
              () => !r().includes(e(Q).id) && r().length >= 50
            ]
          ), U("change", Re, (o) => de(e(Q).id, o)), u(ve, ae);
        },
        (ve) => {
          var Q = Ps();
          u(ve, Q);
        }
      );
      var ee = s(j, 2);
      {
        let ve = B(() => g().filter((Q) => Q.type === "tag"));
        Cs(ee, {
          get terms() {
            return e(ve);
          },
          get selectedIds() {
            return r();
          },
          get disabled() {
            return t.locked;
          },
          get onsearch() {
            return T();
          },
          get oncreate() {
            return q();
          },
          onadd: (Q) => {
            t.locked || r().includes(Q.id) || r().length >= 50 || (J()([Q]), t.onchange({ taxonomyIds: [...r(), Q.id] }));
          },
          onremove: (Q) => {
            t.locked || t.onchange({ taxonomyIds: r().filter((ae) => ae !== Q) });
          }
        });
      }
      var Ie = s(ee, 2);
      {
        var Ge = (ve) => {
          var Q = Us(), ae = s(_(Q), 4);
          gt(ae, 17, () => e(te), kt, (Re, qe) => {
            var Ve = Es(), o = _(Ve), k = D(o), E = s(o);
            I(
              (fe, ze) => {
                P(k, `Topic ${fe ?? ""}`), E.disabled = t.locked, x(E, "aria-label", ze);
              },
              [
                () => e(qe).slice(0, 8),
                () => "Remove unavailable topic " + e(qe).slice(0, 8)
              ]
            ), U("click", E, () => t.onchange({
              taxonomyIds: r().filter((fe) => fe !== e(qe))
            })), u(Re, Ve);
          }), I(() => Q.disabled = t.locked), u(ve, Q);
        };
        C(Ie, (ve) => {
          e(te).length && ve(Ge);
        });
      }
      var Ne = s(Ie, 2);
      {
        var Ue = (ve) => {
          var Q = Rs(), ae = D(Q);
          I(() => P(ae, `${r().length ?? ""} terms selected. ${r().length > 50 ? "Choose up to 50 before saving." : "Remove one to choose another."}`)), u(ve, Q);
        };
        C(Ne, (ve) => {
          r().length >= 50 && ve(Ue);
        });
      }
      I(() => j.disabled = t.locked), u(h, f);
    };
    C(V, (h) => {
      t.isPost && h(N);
    });
  }
  var $ = s(V, 2), W = _($), Ee = s(_(W), 2), ne = s(_(Ee), 2), G = s(ne), Y = s(G, 2), z = s(Y), Ce = s(z, 2), ye = _(Ce), _e = D(ye, !0), ue = s(ye), le = D(ue, !0), me = s(Ce, 2), ce = s(me), pe = s(ce, 2), ie = s(pe), O = s(ie, 4);
  {
    var X = (h) => {
      var f = Ds();
      I(() => {
        x(f, "src", t.seo.socialImage.src), x(f, "alt", t.seo.socialImage.alt || "");
      }), u(h, f);
    };
    C(O, (h) => {
      t.seo.socialImage && h(X);
    });
  }
  var se = s(O, 2), be = _(se), Te = D(be, !0), M = s(be);
  {
    var xe = (h) => {
      var f = Ls();
      I(() => f.disabled = t.locked), U("click", f, () => A("socialImage", null)), u(h, f);
    };
    C(M, (h) => {
      t.seo.socialImage && h(xe);
    });
  }
  var i = s(se, 4), y = _(i);
  I(() => {
    x(ne, "for", l + "-seo-title"), x(G, "id", l + "-seo-title"), ft(G, t.seo.title), G.disabled = t.locked, x(Y, "for", l + "-description"), x(z, "id", l + "-description"), ft(z, t.seo.description), z.disabled = t.locked, P(_e, t.seo.title || t.title || "Untitled"), P(le, t.seo.description || p() || "Your page summary will appear here."), x(me, "for", l + "-social-title"), x(ce, "id", l + "-social-title"), ft(ce, t.seo.socialTitle), ce.disabled = t.locked, x(pe, "for", l + "-social-description"), x(ie, "id", l + "-social-description"), ft(ie, t.seo.socialDescription), ie.disabled = t.locked, be.disabled = t.locked, P(Te, t.seo.socialImage ? "Change sharing image" : "Choose sharing image"), At(y, t.seo.noIndex), y.disabled = t.locked;
  }), U("input", G, (h) => A("title", h.currentTarget.value)), U("input", z, (h) => A("description", h.currentTarget.value)), U("input", ce, (h) => A("socialTitle", h.currentTarget.value)), U("input", ie, (h) => A("socialDescription", h.currentTarget.value)), U("click", be, function(...h) {
    var f;
    (f = t.onimage) == null || f.apply(this, h);
  }), U("change", y, (h) => A("noIndex", h.currentTarget.checked)), u(v, R), mt();
}
bt(["change", "click", "input"]);
const Ba = /^[a-z][a-zA-Z0-9]{0,39}$/;
function He(v) {
  if (!v || typeof v != "object" || Array.isArray(v)) return [];
  if (Object.hasOwn(v, "areas")) {
    if (Object.keys(v).length !== 1 || !v.areas || typeof v.areas != "object" || Array.isArray(v.areas) || Object.keys(v.areas).length > 8) return [];
    const t = {};
    for (const l of Object.keys(v.areas).sort()) {
      const r = za(v.areas[l]);
      if (!Ba.test(l) || !r || r.area !== l) return [];
      t[l] = r;
    }
    return Object.keys(t).length ? { areas: t } : [];
  }
  return za(v) || [];
}
function za(v) {
  if (!v || typeof v != "object" || Array.isArray(v)) return null;
  const t = v.mode;
  if (t === "default" || !["none", "variation"].includes(t) || typeof v.theme != "string" || v.theme.length > 40 || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(v.theme) || typeof v.area != "string" || !Ba.test(v.area)) return null;
  const l = t === "variation" ? ["mode", "theme", "area", "variationId"] : ["mode", "theme", "area"];
  if (Object.keys(v).some((g) => !l.includes(g))) return null;
  const r = { mode: t, theme: v.theme, area: v.area };
  if (t === "variation") {
    if (typeof v.variationId != "string" || !/^[a-f0-9]{32}$/.test(v.variationId)) return null;
    r.variationId = v.variationId;
  }
  return r;
}
function Ja(v, t, l = !1) {
  const r = He(v);
  if (Array.isArray(r)) return [];
  const g = [t.area, ...t.aliases || []];
  if (r.areas) {
    const p = g.find((T) => Object.hasOwn(r.areas, T));
    return p ? r.areas[p] : [];
  }
  return g.includes(r.area) || l ? r : [];
}
function zs(v, t, l, r = !1) {
  const g = He(v), p = He(l);
  if (!r && !g.areas) return p;
  const T = Array.isArray(g) ? {} : g.areas ? { ...g.areas } : { [g.area]: g };
  for (const q of [t.area, ...t.aliases || []]) delete T[q];
  if (!Array.isArray(p)) {
    if (Object.keys(T).length >= 8) throw new RangeError("Remove unavailable overrides before adding another sidebar exception.");
    T[t.area] = { ...p, area: t.area };
  }
  return He({ areas: T });
}
function Ms(v, t) {
  const l = He(v);
  if (!l.areas) return [];
  const r = t.flatMap((g) => [g.area, ...g.aliases || []]);
  return Object.keys(l.areas).filter((g) => !r.includes(g));
}
function ra(v, t = {}) {
  const l = He(v);
  return Array.isArray(l) ? "default" : l.areas ? ra(Ja(l, t), t) : !t.supported || l.theme !== t.theme || ![t.area, ...t.aliases || []].includes(l.area) ? "unavailable" : l.mode === "none" ? t.allowNone ? "none" : "unavailable" : t.allowVariations && (t.variations || []).some((r) => r.id === l.variationId) ? l.variationId : "unavailable";
}
var qs = b('<h3 class="svelte-v8xtk7"> </h3>'), Fs = b('<span class="sidebar-override-badge svelte-v8xtk7"> </span>'), Bs = b('<option disabled="">Saved choice unavailable</option>'), Js = b("<option>No sidebar</option>"), Ks = b("<option> </option>"), Vs = b('<p class="sidebar-choice-warning svelte-v8xtk7" role="status">The saved sidebar choice is unavailable in this theme. The website follows the site default. Choose another option or reset this page.</p>'), Ys = b('<button class="text-link sidebar-choice-reset svelte-v8xtk7" type="button"> </button>'), Gs = b('<p class="microcopy"> </p>'), Hs = b('<details class="sidebar-override svelte-v8xtk7"><summary class="svelte-v8xtk7"> <!></summary> <div class="sidebar-override-fields svelte-v8xtk7"><label> </label> <select class="svelte-v8xtk7"><option>Follow site default</option><!><!><!></select> <!> <p class="microcopy">An exception changes this page when published. Shared sidebars are still edited in Appearance.</p> <!> <!></div></details>'), Zs = b('<p class="microcopy">This theme uses its own layout and does not offer page sidebar overrides.</p>'), Ws = b('<div class="sidebar-region svelte-v8xtk7"><!> <div class="sidebar-inheritance svelte-v8xtk7"><span class="sidebar-inheritance-label svelte-v8xtk7"> </span> <strong class="svelte-v8xtk7"> </strong> <p class="microcopy svelte-v8xtk7"><!></p></div> <!></div>');
function Xs(v, t) {
  const l = xt();
  ht(t, !0);
  let r = ge(t, "value", 19, () => []), g = ge(t, "locked", 3, !1), p = ge(t, "loading", 3, !1), T = ge(t, "multiple", 3, !1);
  const q = l + "-sidebar", J = B(() => ra(r(), t.options)), te = B(() => t.options.inheritedLabel || "Theme layout"), A = B(() => t.options.contextLabel || "Pages");
  let de = S(Xe(Pt(() => ra(r(), t.options) !== "default"))), R = S(void 0);
  Bt(() => {
    a(de, e(J) !== "default");
  });
  function V(O) {
    if (g() || p()) return;
    const X = O.currentTarget.value;
    if (X === "default") {
      N();
      return;
    }
    if (!t.options.supported) return;
    let se;
    if (X === "none" && t.options.allowNone) se = {
      mode: "none",
      theme: t.options.theme,
      area: t.options.area
    };
    else {
      const be = (t.options.variations || []).find((Te) => Te.id === X);
      t.options.allowVariations && be && (se = He(be.choice));
    }
    (!se || t.onchange(se) === !1) && (O.currentTarget.value = e(J));
  }
  async function N() {
    var O;
    g() || p() || (t.onchange([]), a(de, !1), await wt(), (O = e(R)) == null || O.focus());
  }
  var $ = Ws(), W = _($);
  {
    var Ee = (O) => {
      var X = qs(), se = D(X, !0);
      I(() => P(se, t.options.label || "Sidebar")), u(O, X);
    };
    C(W, (O) => {
      T() && O(Ee);
    });
  }
  var ne = s(W, 2), G = _(ne), Y = D(G, !0), z = s(G, 2), Ce = D(z, !0), ye = s(z, 2), _e = _(ye);
  {
    var ue = (O) => {
      var X = Ct();
      I((se) => P(X, `Follows the ${se ?? ""} default in Appearance. Published sidebar changes apply automatically.`), [() => e(A).toLowerCase()]), u(O, X);
    }, le = (O) => {
      var X = Ct("The saved page override is unavailable, so this page follows the site default.");
      u(O, X);
    }, me = (O) => {
      var X = Ct();
      I((se) => P(X, `The default for ${se ?? ""} is managed in Appearance. This page uses an override below.`), [() => e(A).toLowerCase()]), u(O, X);
    };
    C(_e, (O) => {
      e(J) === "default" ? O(ue) : e(J) === "unavailable" ? O(le, 1) : O(me, -1);
    });
  }
  var ce = s(ne, 2);
  {
    var pe = (O) => {
      var X = Hs(), se = _(X), be = _(se), Te = s(be);
      {
        var M = (o) => {
          var k = Fs(), E = D(k, !0);
          I(() => P(E, e(J) === "unavailable" ? "Unavailable" : "Custom")), u(o, k);
        };
        C(Te, (o) => {
          e(J) !== "default" && o(M);
        });
      }
      pt(se, (o) => a(R, o), () => e(R));
      var xe = s(se, 2), i = _(xe), y = D(i, !0), h = s(i, 2), f = _(h);
      f.value = f.__value = "default";
      var j = s(f);
      {
        var H = (o) => {
          var k = Bs();
          k.value = k.__value = "unavailable", u(o, k);
        };
        C(j, (o) => {
          e(J) === "unavailable" && o(H);
        });
      }
      var ee = s(j);
      {
        var Ie = (o) => {
          var k = Js();
          k.value = k.__value = "none", u(o, k);
        };
        C(ee, (o) => {
          t.options.supported && t.options.allowNone && o(Ie);
        });
      }
      var Ge = s(ee);
      {
        var Ne = (o) => {
          var k = Fa(), E = it(k);
          gt(E, 17, () => t.options.variations || [], kt, (fe, ze) => {
            var Z = Ks(), Ze = D(Z, !0), re = {};
            I(() => {
              P(Ze, e(ze).name), re !== (re = e(ze).id) && (Z.value = (Z.__value = re) ?? "");
            }), u(fe, Z);
          }), u(o, k);
        };
        C(Ge, (o) => {
          t.options.supported && t.options.allowVariations && o(Ne);
        });
      }
      var Ue;
      sa(h);
      var ve = s(h, 2);
      {
        var Q = (o) => {
          var k = Vs();
          u(o, k);
        };
        C(ve, (o) => {
          e(J) === "unavailable" && o(Q);
        });
      }
      var ae = s(ve, 4);
      {
        var Re = (o) => {
          var k = Ys(), E = D(k, !0);
          I(() => {
            k.disabled = g() || p(), P(E, T() ? "Reset this sidebar" : "Reset to site default");
          }), U("click", k, N), u(o, k);
        };
        C(ae, (o) => {
          e(J) !== "default" && o(Re);
        });
      }
      var qe = s(ae, 2);
      {
        var Ve = (o) => {
          var k = Gs(), E = D(k);
          I(() => P(E, `No reusable sidebars have been published for this ${T() ? "region" : "theme"} yet.`)), u(o, k);
        };
        C(qe, (o) => {
          t.options.supported && t.options.allowVariations && !(t.options.variations || []).length && o(Ve);
        });
      }
      I(() => {
        P(be, T() ? "Override this sidebar" : "Override for this page"), x(i, "for", q), P(y, T() ? t.options.label : "This page's sidebar"), x(h, "id", q), h.disabled = g() || p(), Ue !== (Ue = e(J)) && (h.value = (h.__value = Ue) ?? "", qa(h, Ue));
      }), U("change", h, V), Qr("open", "toggle", X, (o) => a(de, o), () => e(de)), u(O, X);
    }, ie = (O) => {
      var X = Zs();
      u(O, X);
    };
    C(ce, (O) => {
      t.options.supported || e(J) !== "default" ? O(pe) : O(ie, -1);
    });
  }
  I(() => {
    x($, "data-sidebar-region", t.options.area || "default"), P(Y, e(J) === "default" ? T() ? "Site default" : "Sidebar" : "Site default sidebar"), P(Ce, e(te));
  }), u(v, $), mt();
}
bt(["change", "click"]);
var Qs = b('<div class="sidebar-choice-warning svelte-1pfn81n" role="status"><p class="svelte-1pfn81n">This page also has saved overrides for regions no longer offered by this theme. They are kept until you remove them.</p><button class="text-link svelte-1pfn81n" type="button">Remove unavailable overrides</button></div>'), $s = b('<button class="text-link sidebar-choice-reset-all svelte-1pfn81n" type="button">Reset all sidebars to site defaults</button>'), en = b('<a class="text-link svelte-1pfn81n" target="_blank" rel="noopener noreferrer">Manage site sidebars <span aria-hidden="true">&#8599;</span></a>'), tn = b('<button class="text-link svelte-1pfn81n" type="button"> </button>'), an = b('<p class="sidebar-choice-warning svelte-1pfn81n" role="alert"> </p>'), rn = b('<section class="settings-section sidebar-selection svelte-1pfn81n"><p class="eyebrow">Site layout</p> <!> <!> <div class="sidebar-choice-actions svelte-1pfn81n"><!> <!> <!></div> <!></section>');
function sn(v, t) {
  ht(t, !0);
  let l = ge(t, "value", 19, () => []), r = ge(t, "locked", 3, !1), g = S(void 0), p = S(Pt(() => t.options));
  const T = B(() => {
    var i;
    return (i = e(p).regions) != null && i.length ? e(p).regions : [e(p)];
  }), q = B(() => e(T).length > 1), J = B(() => Ms(l(), e(T))), te = B(() => He(l())), A = B(() => !Array.isArray(e(te))), de = B(() => e(A) && !e(te).areas && !e(T).some((i) => [i.area, ...i.aliases || []].includes(e(te).area)));
  let R = S(!1), V = S(""), N = !1, $ = 0, W = null, Ee;
  function ne(i, y) {
    if (r() || e(R)) return !1;
    try {
      const h = e(de) && i === e(T)[0] ? [] : l(), f = zs(h, i, y, e(q));
      return a(V, ""), t.onchange(f), !0;
    } catch (h) {
      return a(V, h.message || "This sidebar exception could not be changed.", !0), !1;
    }
  }
  async function G() {
    var i, y;
    await wt(), (y = (i = e(g)) == null ? void 0 : i.querySelector("summary, .sidebar-choice-actions a, .sidebar-choice-actions button")) == null || y.focus();
  }
  function Y() {
    r() || e(R) || (a(V, ""), t.onchange([]), G());
  }
  function z() {
    if (r() || e(R) || !e(te).areas) return;
    const i = Object.fromEntries(Object.entries(e(te).areas).filter(([y]) => !e(J).includes(y)));
    a(V, ""), t.onchange(He({ areas: i })), G();
  }
  function Ce(i) {
    return i && typeof i == "object" && !Array.isArray(i) && typeof i.supported == "boolean" && typeof i.theme == "string" && (i.area === null || typeof i.area == "string") && (i.label === void 0 || typeof i.label == "string") && (i.aliases === void 0 || Array.isArray(i.aliases) && i.aliases.every((y) => typeof y == "string")) && (i.contextLabel === void 0 || typeof i.contextLabel == "string") && (i.inheritedLabel === void 0 || typeof i.inheritedLabel == "string") && (i.inheritedMode === void 0 || ["theme", "none", "area", "variation"].includes(i.inheritedMode)) && typeof i.allowNone == "boolean" && typeof i.allowVariations == "boolean" && Array.isArray(i.variations) && i.variations.every((y) => y && typeof y == "object" && !Array.isArray(y) && typeof y.id == "string" && /^[a-f0-9]{32}$/.test(y.id) && typeof y.name == "string" && He(y.choice).variationId === y.id && y.choice.theme === i.theme && [i.area, ...i.aliases || []].includes(y.choice.area));
  }
  function ye(i) {
    return Ce(i) && (i.manageUrl === null || i.manageUrl === void 0 || typeof i.manageUrl == "string") && typeof i.refreshUrl == "string" && (i.regions === void 0 || Array.isArray(i.regions) && i.regions.length <= 8 && i.regions.every((y) => Ce(y) && y.theme === i.theme && typeof y.area == "string" && /^[a-z][a-zA-Z0-9]{0,39}$/.test(y.area)) && new Set(i.regions.map((y) => y.area)).size === i.regions.length);
  }
  async function _e() {
    if (!N || r() || e(R) || !e(p).refreshUrl) return;
    const i = ++$;
    W = new AbortController();
    const y = W;
    a(R, !0), a(V, ""), Ee = setTimeout(() => y.abort(), 1e4);
    try {
      if (new URL(e(p).refreshUrl, window.location.href).origin !== window.location.origin) throw new Error("Sidebar choices must be refreshed from this site.");
      const f = await fetch(e(p).refreshUrl, {
        credentials: "same-origin",
        headers: { Accept: "application/json" },
        signal: y.signal
      }), j = await f.json().catch(() => null);
      if (!N || i !== $) return;
      if (!f.ok || f.redirected) throw new Error("Sidebar choices could not be refreshed. Check your session and try again.");
      if (!ye(j)) throw new Error("Sidebar choices could not be read. Try refreshing them again.");
      a(p, j);
    } catch (h) {
      N && i === $ && a(
        V,
        h.name === "AbortError" ? "Refreshing sidebar choices took too long. Try again." : h.message || "Sidebar choices could not be refreshed. Try again.",
        !0
      );
    } finally {
      clearTimeout(Ee), N && i === $ && (a(R, !1), W = null);
    }
  }
  Ft(() => {
    N = !0;
    const i = () => {
      _e();
    };
    return window.addEventListener("focus", i), () => {
      N = !1, ++$, clearTimeout(Ee), W == null || W.abort(), window.removeEventListener("focus", i);
    };
  });
  var ue = rn(), le = s(_(ue), 2);
  gt(le, 19, () => e(T), (i) => i.area || "default", (i, y, h) => {
    {
      let f = B(() => Ja(l(), e(y), e(h) === 0 && e(de)));
      Xs(i, {
        get value() {
          return e(f);
        },
        get options() {
          return e(y);
        },
        get locked() {
          return r();
        },
        get loading() {
          return e(R);
        },
        get multiple() {
          return e(q);
        },
        onchange: (j) => ne(e(y), j)
      });
    }
  });
  var me = s(le, 2);
  {
    var ce = (i) => {
      var y = Qs(), h = s(_(y));
      I(() => h.disabled = r() || e(R)), U("click", h, z), u(i, y);
    };
    C(me, (i) => {
      e(J).length && i(ce);
    });
  }
  var pe = s(me, 2), ie = _(pe);
  {
    var O = (i) => {
      var y = $s();
      I(() => y.disabled = r() || e(R)), U("click", y, Y), u(i, y);
    };
    C(ie, (i) => {
      (e(q) || e(J).length) && e(A) && i(O);
    });
  }
  var X = s(ie, 2);
  {
    var se = (i) => {
      var y = en();
      I(() => {
        x(y, "href", e(p).manageUrl), x(y, "aria-disabled", r() || e(R));
      }), U("click", y, (h) => {
        (r() || e(R)) && h.preventDefault();
      }), u(i, y);
    };
    C(X, (i) => {
      e(p).supported && e(p).manageUrl && i(se);
    });
  }
  var be = s(X, 2);
  {
    var Te = (i) => {
      var y = tn(), h = D(y, !0);
      I(() => {
        y.disabled = r() || e(R), P(h, e(R) ? "Refreshing…" : "Refresh choices");
      }), U("click", y, _e), u(i, y);
    };
    C(be, (i) => {
      e(p).refreshUrl && i(Te);
    });
  }
  var M = s(pe, 2);
  {
    var xe = (i) => {
      var y = an(), h = D(y, !0);
      I(() => P(h, e(V))), u(i, y);
    };
    C(M, (i) => {
      e(V) && i(xe);
    });
  }
  pt(ue, (i) => a(g, i), () => e(g)), I(() => {
    x(ue, "aria-label", e(q) ? "Page sidebars" : "Page sidebar"), x(ue, "aria-busy", e(R));
  }), u(v, ue), mt();
}
bt(["click"]);
function nn(v) {
  if (!v.tagsUrl) return null;
  function t(r) {
    return r && /^[a-f0-9]{32}$/.test(r.id) && r.type === "tag" && typeof r.name == "string" && typeof r.slug == "string";
  }
  async function l(r, g) {
    const p = await fetch(r, {
      credentials: "same-origin",
      ...g,
      headers: { Accept: "application/json", ...g == null ? void 0 : g.headers }
    }).catch((q) => {
      throw q.name === "AbortError" ? q : new Error("Could not reach the tag library. Check your connection and try again.");
    }), T = await p.json().catch(() => ({}));
    if (!p.ok || p.redirected)
      throw p.redirected || [401, 403].includes(p.status) ? new Error("Your session may have expired. Sign in again before creating tags.") : new Error(T.message || T.detail || "Could not update tags. Try again.");
    return T;
  }
  return {
    async search(r, { signal: g } = {}) {
      const p = new URL(v.tagsUrl, window.location.origin);
      p.searchParams.set("search", r), p.searchParams.set("limit", "10");
      const T = await l(p, { signal: g });
      if (!Array.isArray(T.items) || !T.items.every(t)) throw new Error("The tag library returned an invalid response. Try again.");
      return T.items;
    },
    async create(r, { signal: g } = {}) {
      const p = await l(v.tagsUrl, { method: "POST", signal: g, headers: { "Content-Type": "application/json", "X-CSRF-Token": v.csrf }, body: JSON.stringify({ name: r }) });
      if (!t(p)) throw new Error("The tag library returned an invalid response. Try again.");
      return p;
    }
  };
}
const on = () => ({ title: "", description: "", socialTitle: "", socialDescription: "", socialImage: null, noIndex: !1 });
function jt(v) {
  const t = on();
  if (!v || typeof v != "object" || Array.isArray(v)) return t;
  for (const r of ["title", "description", "socialTitle", "socialDescription"]) typeof v[r] == "string" && (t[r] = v[r]);
  t.noIndex = v.noIndex === !0;
  const l = v.socialImage;
  return t.socialImage = l && typeof l == "object" && !Array.isArray(l) && aa(l.src) && typeof l.alt == "string" ? { ...l } : null, t;
}
function Nt(v) {
  return Array.isArray(v) ? [...new Set(v.filter((t) => typeof t == "string" && /^[a-f0-9]{32}$/.test(t)))] : [];
}
const zt = {
  name: "blog.posts",
  maxInstances: 10,
  defaultsForDocument({ document: v }) {
    let t = !1;
    return v.descendants((l) => {
      l.type.name === "dynamicBlock" && l.attrs.name === "blog.posts" && (t = !0);
    }), { showPagination: !t };
  },
  validateInstances: (v) => v.filter((t) => t.showPagination !== !1).length <= 1,
  help: "One feed can show pagination. Turn it off on the others to show a fixed selection.",
  label: "Blog posts",
  glyph: "▦",
  description: "A live list or grid of published posts",
  keywords: "blog posts feed query grid cards articles list",
  defaults: { layout: "grid", cardLayout: "theme", columns: 3, pageSize: 9, showPagination: !0, showImage: !0, showExcerpt: !0, showDate: !0 },
  fields: [
    { key: "layout", label: "Layout", type: "select", options: [{ value: "grid", label: "Grid" }, { value: "list", label: "List" }] },
    { key: "cardLayout", label: "Card layout", type: "select", options: [{ value: "theme", label: "Theme default" }, { value: "equal", label: "Equal cards" }] },
    { key: "columns", label: "Columns", type: "select", options: [{ value: 2, label: "Two" }, { value: 3, label: "Three" }] },
    { key: "pageSize", label: "Posts to show", type: "number", min: 1, max: 24 },
    { key: "showPagination", label: "Show pagination", type: "checkbox" },
    { key: "showImage", label: "Show featured images", type: "checkbox" },
    { key: "showExcerpt", label: "Show excerpts", type: "checkbox" },
    { key: "showDate", label: "Show publication dates", type: "checkbox" }
  ],
  renderPreview({ node: v, document: t }) {
    const l = { ...zt.defaults, ...v.attrs.settings }, r = t.createElement("div");
    r.className = "blog-feed-editor-preview", r.dataset.layout = l.layout, r.style.setProperty("--feed-columns", String(l.columns)), r.setAttribute("aria-label", "Example post cards");
    const g = l.layout === "list" ? Math.min(3, l.pageSize) : Math.min(l.columns, l.pageSize);
    for (let T = 0; T < g; T++) {
      const q = t.createElement("div");
      if (q.className = "blog-feed-example-card", l.showImage) {
        const A = t.createElement("span");
        A.className = "blog-feed-example-image", A.textContent = "▧", A.setAttribute("aria-hidden", "true"), q.append(A);
      }
      const J = t.createElement("div");
      if (l.showDate) {
        const A = t.createElement("span");
        A.className = "blog-feed-example-date", A.textContent = "Publication date", J.append(A);
      }
      const te = t.createElement("strong");
      if (te.textContent = "Post title", J.append(te), l.showExcerpt) {
        const A = t.createElement("span");
        A.className = "blog-feed-example-excerpt", A.textContent = "A short introduction to the story.", J.append(A);
      }
      q.append(J), r.append(q);
    }
    const p = t.createElement("p");
    return p.className = "blog-feed-example-note", p.textContent = "Example layout · Preview shows your live published posts.", l.cardLayout === "equal" && (p.textContent += " Equal cards; theme styling is shown in Preview."), l.showPagination || (p.textContent += ` Limited to the latest ${l.pageSize} ${l.pageSize === 1 ? "post" : "posts"}; pagination is off.`), r.append(p), r;
  }
};
function ln(v = []) {
  return {
    ...zt,
    defaults: { ...zt.defaults, categoryId: null, tagId: null },
    fields: [...zt.fields, ...["category", "tag"].map((t) => ({
      key: t + "Id",
      label: t === "category" ? "Category filter" : "Tag filter",
      type: "select",
      options: [{ value: null, label: "All " + (t === "category" ? "categories" : "tags") }, ...v.filter((l) => l.type === t).map((l) => ({ value: l.id, label: l.name }))]
    }))]
  };
}
function cn(v = {}) {
  const t = ln(v.taxonomyTerms || []);
  return (Array.isArray(v.customBlocks) ? v.customBlocks : [t]).filter((r) => v.contentType !== "post" || r.name !== "blog.posts").map((r) => {
    if (r.name === "blog.posts") {
      const g = new Map(t.fields.map((p) => [p.key, p]));
      for (const p of r.fields || []) g.set(p.key, p);
      return {
        ...r,
        defaults: { ...t.defaults, ...r.defaults },
        fields: [...g.values()],
        defaultsForDocument: t.defaultsForDocument,
        validateInstances: t.validateInstances,
        renderPreview: t.renderPreview
      };
    }
    return {
      ...r,
      renderPreview: ({ document: g }) => {
        const p = g.createElement("div"), T = g.createElement("p");
        T.textContent = r.description || "Live content supplied by an installed plugin.";
        const q = g.createElement("p");
        return q.className = "dynamic-block-help", q.textContent = "Open Preview to see this block on your page.", p.append(T, q), p;
      }
    };
  });
}
class dn {
  constructor({ read: t, send: l, version: r, onSaving: g = () => {
  }, onSaved: p = () => {
  }, onError: T = () => {
  } }) {
    Object.assign(this, { read: t, send: l, version: r, onSaving: g, onSaved: p, onError: T }), this.saved = JSON.stringify(t()), this.running = null, this.blocked = !1;
  }
  get dirty() {
    return JSON.stringify(this.read()) !== this.saved;
  }
  acceptCurrent() {
    this.saved = JSON.stringify(this.read());
  }
  flush() {
    return this.running ? this.running : (this.running = this.run().finally(() => {
      this.running = null;
    }), this.running);
  }
  async run() {
    if (this.blocked) throw new Error("Resolve the conflict before saving.");
    for (; this.dirty; ) {
      const t = structuredClone(this.read()), l = JSON.stringify(t);
      this.onSaving();
      try {
        const r = await this.send({ ...t, version: this.version });
        this.version = r.version, this.saved = l, this.onSaved(r, t);
      } catch (r) {
        throw (r.status === 409 || r.status === 404) && (this.blocked = !0), this.onError(r), r;
      }
    }
  }
}
const Ka = "cms89.editor.settings";
function un() {
  try {
    return globalThis.localStorage.getItem(Ka) !== "hidden";
  } catch {
    return !0;
  }
}
function Ma(v) {
  try {
    globalThis.localStorage.setItem(Ka, v ? "shown" : "hidden");
  } catch {
  }
}
var vn = b('<a class="editor-icon-action">History</a>'), fn = b('<button type="button" class="button button-secondary button-small">Publication</button>'), pn = b("<p> </p>"), gn = b('<section class="recovery-banner" aria-label="Local draft recovery"><strong>There is an unsaved draft on this browser.</strong> <p><!>Restore the browser copy to review your local changes.</p> <!> <div><button class="button button-small" type="button">Restore local draft</button><button class="button button-secondary button-small" type="button">Use saved version</button></div></section>'), bn = b('<section class="recovery-banner" aria-label="Review recovered draft"><strong>Reviewing your browser copy</strong> <p>Autosave resumes when you save this draft.<!></p> <div><button class="button button-small" type="button">Save recovered draft</button><button class="button button-secondary button-small" type="button">Review saved version</button></div></section>'), hn = b('<button type="button" class="button button-secondary button-small">Retry save</button>'), mn = b("<a>Reload latest version</a>"), yn = b('<div class="editor-error" role="alert"><strong> </strong><p> </p> <div><!><button type="button" class="button button-secondary button-small">Download local copy</button><!></div></div>'), _n = b('<p class="editor-error">Browser recovery is unavailable. Keep this tab open until the draft is saved.</p>'), wn = b('<div class="document-kicker"><span class="status-dot"></span> </div> <label class="sr-only"> </label> <textarea class="document-title" rows="1" maxlength="200"></textarea>', 1), kn = b('<div class="writing-footer"><span> <span>·</span> </span><button class="text-link" type="button"> </button></div>'), xn = b('<button type="button">☷</button>'), Sn = b('<p class="settings-note">There are unpublished changes.</p>'), Tn = b('<p class="microcopy">This page has a fixed address. You can choose it as your homepage in Navigation.</p>'), In = b('<p class="microcopy">Publishing a new URL keeps old links working.</p>'), Cn = b('<a class="text-link" target="_blank" rel="noopener noreferrer"> </a>'), An = b('<img class="featured-image-preview"/> <label>Alternative text</label> <input class="featured-image-alt" maxlength="500" placeholder="Describe the image, or leave empty for decoration"/>', 1), Pn = b('<button class="text-link danger-text" type="button">Remove featured image</button>'), En = b('<section class="settings-section featured-image-settings"><p class="eyebrow">Featured image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Used as the post header and its thumbnail in blog cards. Choose an existing library image or upload one to reuse.</p></section> <section class="settings-section"><label>Excerpt</label> <textarea class="post-excerpt" rows="4" maxlength="500" placeholder="A short introduction to your post"></textarea> <p class="microcopy">Shown in the blog listing. Leave it empty to use a short summary of your content.</p></section>', 1), Un = b('<button type="button"> </button>'), Rn = b('<nav aria-label="Document outline"></nav>'), On = b('<p class="microcopy">Headings will appear here as your page takes shape.</p>'), Dn = b('<button class="text-link danger-text unpublish-button" type="button"> </button>'), Ln = b('<aside class="writing-settings"><section class="settings-section"><p class="eyebrow">Document</p><h2> </h2> <span><span class="status-dot"></span> </span> <!> <label> </label><div class="document-slug"><span> </span><input maxlength="160"/></div> <!> <p class="microcopy">Saving keeps changes in your draft. Publishing updates the website.</p> <!></section> <!> <!> <!> <!> <section class="settings-section"><p class="eyebrow">Display</p> <label class="page-display-option"><input type="checkbox"/><span> </span></label> <label class="page-display-option"><input type="checkbox"/><span>Show publication date</span></label> <p class="microcopy"> </p></section> <!> <section class="settings-section"><p class="eyebrow"> </p> <!></section> <section class="settings-section writing-shortcuts"><p class="eyebrow">A little help</p><p><kbd>/</kbd> Insert a block</p><p><kbd>:</kbd> Add an emoji</p><p><kbd>Ctrl / ⌘ B</kbd> Make it bold</p><p><kbd>Ctrl / ⌘ Z</kbd> Undo a change</p><p><kbd>Ctrl / ⌘ S</kbd> Save draft</p></section> <!></aside>'), jn = b("<p>Preparing your preview…</p>"), Nn = b('<iframe sandbox="allow-same-origin"></iframe>'), zn = b('<div class="preview-frame-wrap"><!></div>'), Mn = b('<div><div class="editor-topbar"><a class="back-link"> </a> <span role="status" aria-live="polite"><span class="status-dot"></span> </span> <div class="editor-top-actions"><!> <button type="button" class="editor-icon-action">Focus</button> <button type="button" class="button button-secondary button-small">Preview</button> <!> <button type="button" class="button button-small"> </button></div></div> <!> <!> <!> <div><!> <!></div> <!> <!> <!> <!> <dialog class="rich-preview-dialog"><div class="rich-preview-toolbar"><div><strong> </strong><small>Draft content · only visible to you</small></div><div class="preview-size-controls"><button type="button">Desktop</button><button type="button">Mobile</button></div><button type="button" class="icon-button" aria-label="Close preview">×</button></div> <!></dialog></div>');
function Hn(v, t) {
  const l = xt();
  ht(t, !0);
  const r = Pt(() => t.config), g = r.contentType === "post", p = !!r.page.routeKey, T = g ? "post" : "page", q = g ? "Post" : "Page", J = Yr(r), te = r.galleryItemUrl ? (n, m) => J.gallery(n, m) : null, A = nn(r);
  let de = S(r.taxonomyTerms || []), R = S(0);
  const V = cn(r);
  let N;
  const $ = l + "-title", W = l + "-slug", Ee = l + "-excerpt";
  let ne = S(Xe(r.page.title)), G = S(Xe(r.page.slug)), Y = S(Xe(r.page.excerpt ?? "")), z = S(r.page.featuredImage ?? null), Ce = S(!1), ye = S(!1), _e = S(jt(r.page.seo)), ue = S(He(r.page.sidebar)), le = S(Nt(r.page.taxonomyIds)), me = S(r.page.reading || { seriesId: null, showToc: !1 }), ce = S(Xe(r.page.showTitle ?? !0)), pe = S(Xe(r.page.showDate ?? !0)), ie = S(r.page.document), O = S(Xe(r.page.status)), X = S({ schedule: null, preview: null }), se = S(0), be = S(Xe(r.page.publishedSlug)), Te = S(Xe(r.page.hasUnpublishedChanges)), M = S(Xe(r.page.version)), xe = S("All changes saved"), i = S(!1), y = S(!1), h = S(!1), f = S(!1), j = S(""), H = S(null), ee = S(null), Ie = S(!1), Ge = S(!0), Ne = S(!1), Ue = S(Xe(un())), ve = S([]), Q = S(0), ae = S(null), Re = S(null), qe = S(!1), Ve = S(""), o = S("desktop"), k = S(!1), E = S(null), fe, ze, Z, Ze, re = S(Xe(r.page.id)), tt = r.recoveryKey, ct = r.page.version === 0, Ye = !1;
  const We = () => ({
    title: e(ne),
    slug: e(G),
    document: e(ie),
    showTitle: e(ce),
    showDate: e(pe),
    seo: e(_e),
    ...g ? {
      excerpt: e(Y),
      featuredImage: e(z),
      taxonomyIds: e(le),
      reading: e(me)
    } : { sidebar: e(ue) }
  }), c = (n = "") => r.saveUrl.replace(r.page.id, e(re)) + n, F = () => r.editUrl.replace(r.page.id, e(re)), K = B(() => e(h) || !!e(H));
  function we() {
    fe && (fe.style.height = "auto", fe.style.height = fe.scrollHeight + "px");
  }
  Bt(() => {
    e(ne), requestAnimationFrame(we);
  });
  async function at(n, m, w) {
    const d = await fetch(n, {
      method: m,
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-CSRF-Token": r.csrf
      },
      body: w === void 0 ? void 0 : JSON.stringify(w)
    }).catch(() => {
      throw new Error("Could not reach the server. Your writing is still in this tab. Check your connection and retry.");
    }), ke = await d.json().catch(() => null);
    if (!d.ok || d.redirected) {
      const Ae = d.redirected || d.status === 401 || d.status === 403 ? "Your session may have expired. Keep this tab open, download a copy, and sign in again." : (ke == null ? void 0 : ke.message) || (ke == null ? void 0 : ke.detail) || "Could not save. Check your connection and try again.";
      throw Object.assign(new Error(Ae), { status: d.status });
    }
    return ke;
  }
  async function Qe(n, m, w) {
    const d = await at(n, m, w);
    if (!d || typeof d != "object" || Array.isArray(d))
      throw new Error("The server returned unreadable settings. Please retry.");
    return d;
  }
  async function dt(n, m, w) {
    const d = await at(n, m, w);
    if (!d || Array.isArray(d) || d.id !== e(re) || !Number.isSafeInteger(d.version) || d.version < 1 || typeof d.title != "string" || typeof d.slug != "string" || !["draft", "published"].includes(d.status) || typeof d.hasUnpublishedChanges != "boolean" || d.publishedSlug !== null && typeof d.publishedSlug != "string")
      throw new Error("The server returned an unreadable " + T + " response. Your writing is still in this tab. Please retry.");
    return d;
  }
  function $e() {
    var n;
    try {
      localStorage.setItem(tt, JSON.stringify({
        id: e(re),
        version: ((n = e(ee)) == null ? void 0 : n.version) ?? (Z == null ? void 0 : Z.version) ?? e(M),
        draft: We(),
        time: (/* @__PURE__ */ new Date()).toISOString()
      }));
    } catch {
      a(Ge, !1);
    }
  }
  function ot() {
    try {
      localStorage.removeItem(tt);
    } catch {
      a(Ge, !1);
    }
  }
  function St() {
    e(M) !== 0 && (history.replaceState({}, "", F()), window.document.title = "Edit " + T + " · CMS89", tt.endsWith(":new") && (ot(), tt = tt.slice(0, -3) + e(re)));
  }
  function Fe() {
    !Z || e(H) || (a(i, Z.dirty, !0), e(i) ? ($e(), a(
      xe,
      e(ee) ? "Reviewing local draft · autosave paused" : "Unsaved changes",
      !0
    ), clearTimeout(Ze), !e(f) && !e(ee) && (Ze = setTimeout(() => rt().catch(() => {
    }), 1100))) : (a(ee, null), ot(), a(xe, "All changes saved")));
  }
  async function rt() {
    if (clearTimeout(Ze), !(!Z || e(H)))
      return Z.flush();
  }
  async function st(n, m) {
    ea(R);
    try {
      return await A.create(n, m);
    } finally {
      ea(R, -1);
    }
  }
  async function ut(n = "publish") {
    var m, w;
    if (!(e(h) || e(H) || e(ee) || e(f) || e(R))) {
      a(h, !0), (m = e(E)) == null || m.setEditable(!1, !1), a(j, "");
      try {
        if (await rt(), Z.version === 0) throw new Error("Write a title or some content and save the draft first.");
        const d = await dt(c("/" + n), "POST", { version: Z.version });
        Z.version = a(M, d.version, !0), a(O, d.status, !0), a(Te, d.hasUnpublishedChanges, !0), a(be, d.publishedSlug, !0), n === "publish" && (ct = !1), ea(se), a(
          xe,
          n === "publish" ? "Published. Your website is up to date." : "Unpublished. Your draft is kept.",
          !0
        );
      } catch (d) {
        a(j, d.message, !0), d.status === 409 && (a(f, !0), Z.blocked = !0);
      } finally {
        a(h, !1), (w = e(E)) == null || w.setEditable(!e(H), !1);
      }
    }
  }
  function Tt(n) {
    var m;
    a(h, n, !0), (m = e(E)) == null || m.setEditable(!n && !e(H), !1);
  }
  async function Jt() {
    if (await rt(), !(Z != null && Z.version)) throw new Error("Save a title and some content before scheduling or sharing.");
    return Z.version;
  }
  async function Kt() {
    var m, w;
    a(Ue, !0), a(Ne, !1), Ma(!0), await wt();
    const n = N == null ? void 0 : N.querySelector(".publication-panel details");
    n && (n.open = !0), (m = N == null ? void 0 : N.querySelector(".publication-panel")) == null || m.focus(), (w = N == null ? void 0 : N.querySelector(".publication-panel")) == null || w.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  async function Va() {
    a(qe, !0), a(k, !0), a(Ve, ""), ze.showModal();
    try {
      const n = await fetch(r.previewUrl, {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": r.csrf
        },
        body: JSON.stringify({
          title: e(ne),
          document: e(ie),
          showTitle: e(ce),
          showDate: e(pe),
          seo: e(_e),
          ...!g && e(M) > 0 ? { pageId: e(re) } : {},
          ...g ? {
            excerpt: e(Y),
            featuredImage: e(z),
            taxonomyIds: e(le),
            reading: e(me),
            ...e(M) > 0 ? { postId: e(re) } : {}
          } : { sidebar: e(ue) }
        })
      });
      if (!n.ok || n.redirected) throw new Error("Preview could not be loaded. Your draft is still here.");
      a(Ve, await n.text(), !0);
    } catch (n) {
      a(j, n.message, !0), ze.close(), a(qe, !1);
    } finally {
      a(k, !1);
    }
  }
  function Vt(n) {
    a(ne, n.title, !0), a(G, n.slug, !0), g ? (a(Y, n.excerpt ?? "", !0), a(z, n.featuredImage ?? null), a(le, Nt(n.taxonomyIds)), a(me, n.reading ?? { seriesId: null, showToc: !1 })) : a(ue, He(n.sidebar)), a(_e, jt(n.seo)), a(ce, n.showTitle ?? !0, !0), a(pe, n.showDate ?? !0, !0), e(E).commands.setContent(n.document), a(ie, ja(e(E)));
  }
  async function na(n) {
    if (!(n === e(re) || e(M) > 0)) {
      a(re, n, !0);
      try {
        const m = await dt(c(), "GET");
        Vt(m), Z.acceptCurrent(), Z.version = a(M, m.version, !0), a(O, m.status, !0), a(be, m.publishedSlug, !0), a(Te, m.hasUnpublishedChanges, !0), ct = !1;
      } catch (m) {
        if (m.status !== 404)
          throw a(re, r.page.id, !0), m;
      }
    }
  }
  async function Ya() {
    if (!e(H) || e(Ie)) return;
    const n = e(H);
    a(Ie, !0);
    try {
      await na(n.id), a(ee, { version: n.version ?? 0 }), Vt(n.draft), a(H, null), e(E).setEditable(!0, !1), Fe(), e(i) || St();
    } catch (m) {
      a(j, m.message, !0);
    } finally {
      a(Ie, !1);
    }
  }
  function Ga() {
    a(H, {
      id: e(re),
      version: e(ee).version,
      draft: structuredClone(We())
    }), a(ee, null), Vt(JSON.parse(Z.saved)), e(E).setEditable(!1, !1), a(i, !1), a(xe, "Viewing saved version");
  }
  async function Ha() {
    var n;
    if (!(!e(H) || e(Ie))) {
      a(Ie, !0);
      try {
        await na(e(H).id), e(M) === 0 && a(re, r.page.id, !0), a(H, null), ot(), St(), (n = e(E)) == null || n.setEditable(!0, !1), a(xe, "All changes saved"), a(j, "");
      } catch (m) {
        a(j, m.message, !0);
      } finally {
        a(Ie, !1);
      }
    }
  }
  function Za() {
    const n = new Blob([JSON.stringify(We(), null, 2)], { type: "application/json" }), m = URL.createObjectURL(n), w = window.document.createElement("a");
    w.href = m, w.download = (e(G) || T + "-draft") + ".json", w.click(), setTimeout(() => URL.revokeObjectURL(m), 1e3);
  }
  function Wa(n) {
    var m;
    a(E, n), a(ie, ja(n)), Z = new dn({
      read: We,
      version: e(M),
      send: (w) => dt(c(), "PUT", w),
      onSaving: () => {
        a(y, !0), a(xe, "Saving draft…"), a(j, "");
      },
      onSaved: (w, d) => {
        Ye || (a(y, !1), a(ee, null), a(M, w.version, !0), a(O, w.status, !0), a(Te, w.hasUnpublishedChanges, !0), a(be, w.publishedSlug, !0), JSON.stringify(We()) === JSON.stringify(d) && (a(ne, w.title, !0), a(G, w.slug, !0), g && (a(Y, w.excerpt ?? e(Y), !0), a(z, w.featuredImage ?? null), a(le, Nt(w.taxonomyIds ?? e(le)))), a(_e, jt(w.seo ?? e(_e))), g || a(ue, He(w.sidebar ?? e(ue))), a(ce, w.showTitle ?? e(ce), !0), a(pe, w.showDate ?? e(pe), !0), Z.acceptCurrent(), ot()), a(i, Z.dirty, !0), a(xe, e(i) ? "Saving latest changes…" : "All changes saved", !0), St(), e(i) && $e());
      },
      onError: (w) => {
        Ye || (a(y, !1), a(i, Z.dirty, !0), a(f, Z.blocked, !0), a(j, w.message, !0), a(
          xe,
          e(f) ? "Conflict — draft kept locally" : "Not saved — retry when connected",
          !0
        ), $e());
      }
    });
    try {
      const w = JSON.parse(localStorage.getItem(tt) || "null"), d = w == null ? void 0 : w.draft;
      if (w && /^[a-f0-9]{32}$/.test(w.id) && (e(M) === 0 || w.id === e(re)) && ((m = d == null ? void 0 : d.document) == null ? void 0 : m.version) === 1 && typeof d.title == "string" && typeof d.slug == "string" && (d.showTitle === void 0 || typeof d.showTitle == "boolean") && (d.showDate === void 0 || typeof d.showDate == "boolean") && (!g || d.excerpt === void 0 || typeof d.excerpt == "string") && (!g || d.featuredImage === void 0 || d.featuredImage === null || typeof d.featuredImage == "object" && !Array.isArray(d.featuredImage) && aa(d.featuredImage.src) && typeof d.featuredImage.alt == "string")) {
        const ke = {
          title: d.title,
          slug: d.slug,
          document: d.document,
          showTitle: d.showTitle ?? !0,
          showDate: d.showDate ?? !0,
          seo: jt(d.seo ?? r.page.seo),
          ...g ? {
            excerpt: d.excerpt ?? "",
            featuredImage: d.featuredImage ?? null,
            taxonomyIds: Nt(d.taxonomyIds ?? r.page.taxonomyIds),
            reading: d.reading ?? r.page.reading ?? { seriesId: null, showToc: !1 }
          } : {
            sidebar: He(d.sidebar ?? r.page.sidebar)
          }
        };
        JSON.stringify(ke) !== JSON.stringify(We()) ? (a(H, { ...w, draft: ke }), e(E).setEditable(!1, !1)) : ot();
      } else ot();
    } catch {
      a(Ge, !1);
    }
  }
  function Xa(n, m) {
    a(ie, n), a(Q, m.words, !0), a(ve, m.outline), Fe();
  }
  Ft(() => {
    const n = (d) => {
      Z != null && Z.dirty && (d.preventDefault(), d.returnValue = "");
    }, m = () => {
      !e(f) && !e(ee) && rt().catch(() => {
      });
    }, w = (d) => {
      d.isComposing || d.keyCode === 229 || d.defaultPrevented || (d.ctrlKey || d.metaKey) && d.key.toLowerCase() === "s" && (d.preventDefault(), rt().catch(() => {
      }));
    };
    return window.addEventListener("beforeunload", n), window.addEventListener("online", m), N.addEventListener("keydown", w), () => {
      Ye = !0, clearTimeout(Ze), window.removeEventListener("beforeunload", n), window.removeEventListener("online", m), N.removeEventListener("keydown", w);
    };
  });
  var Et = Mn();
  let ia;
  var oa = _(Et), Yt = _(oa), Qa = D(Yt), Gt = s(Yt, 2);
  let la;
  var $a = s(_(Gt), 1, !0), er = s(Gt, 2), ca = _(er);
  {
    var tr = (n) => {
      var m = vn();
      I((w) => x(m, "href", w), [
        () => r.historyUrl.replace(r.page.id, e(re))
      ]), u(n, m);
    };
    C(ca, (n) => {
      e(M) > 0 && r.historyUrl && n(tr);
    });
  }
  var Ut = s(ca, 2), Ht = s(Ut, 2), da = s(Ht, 2);
  {
    var ar = (n) => {
      var m = fn();
      I(() => m.disabled = e(K) || !e(E)), U("click", m, Kt), u(n, m);
    };
    C(da, (n) => {
      r.publicationUrl && n(ar);
    });
  }
  var Zt = s(da, 2), rr = D(Zt, !0), ua = s(oa, 2);
  {
    var sr = (n) => {
      var m = gn(), w = s(_(m), 2), d = _(w);
      {
        var ke = (Be) => {
          var Je = Ct();
          I(() => P(Je, `The editor shows the saved ${T}.`)), u(Be, Je);
        };
        C(d, (Be) => {
          e(M) && Be(ke);
        });
      }
      var Ae = s(w, 2);
      {
        var De = (Be) => {
          var Je = pn(), je = D(Je);
          I(() => P(je, `The saved ${T} has a different version.`)), u(Be, Je);
        };
        C(Ae, (Be) => {
          e(H).version !== e(M) && Be(De);
        });
      }
      var he = s(Ae, 2), Se = _(he), Le = s(Se);
      I(() => {
        Se.disabled = e(Ie), Le.disabled = e(Ie);
      }), U("click", Se, Ya), U("click", Le, Ha), u(n, m);
    }, nr = (n) => {
      var m = bn(), w = s(_(m), 2), d = s(_(w));
      {
        var ke = (Se) => {
          var Le = Ct();
          I(() => P(Le, `Saving replaces server version ${e(M) ?? ""} with the contents shown here.`)), u(Se, Le);
        };
        C(d, (Se) => {
          e(M) && e(ee).version !== e(M) && Se(ke);
        });
      }
      var Ae = s(w, 2), De = _(Ae), he = s(De);
      I(() => {
        De.disabled = e(y) || e(f), he.disabled = e(y) || e(f);
      }), U("click", De, () => rt().catch(() => {
      })), U("click", he, Ga), u(n, m);
    };
    C(ua, (n) => {
      e(H) ? n(sr) : e(ee) && n(nr, 1);
    });
  }
  var va = s(ua, 2);
  {
    var ir = (n) => {
      var m = yn(), w = _(m), d = D(w, !0), ke = s(w), Ae = D(ke, !0), De = s(ke, 2), he = _(De);
      {
        var Se = (je) => {
          var Me = hn();
          U("click", Me, () => rt().catch(() => {
          })), u(je, Me);
        };
        C(he, (je) => {
          e(f) || je(Se);
        });
      }
      var Le = s(he), Be = s(Le);
      {
        var Je = (je) => {
          var Me = mn();
          I((Oe) => x(Me, "href", Oe), [() => F()]), u(je, Me);
        };
        C(Be, (je) => {
          e(f) && je(Je);
        });
      }
      I(() => {
        P(d, e(f) ? "Your work is still here." : "Something needs your attention."), P(Ae, e(j));
      }), U("click", Le, Za), u(n, m);
    };
    C(va, (n) => {
      e(j) && n(ir);
    });
  }
  var fa = s(va, 2);
  {
    var or = (n) => {
      var m = _n();
      u(n, m);
    };
    C(fa, (n) => {
      e(Ge) || n(or);
    });
  }
  var Wt = s(fa, 2);
  let pa;
  var ga = _(Wt);
  {
    const n = (he) => {
      var Se = wn(), Le = it(Se), Be = s(_(Le), 1, !0), Je = s(Le, 2), je = D(Je), Me = s(Je, 2);
      pt(Me, (Oe) => fe = Oe, () => fe), I(() => {
        P(Be, e(O) === "published" ? e(Te) || e(i) ? "Published · draft changes" : "Published " + T : "Private draft"), x(Je, "for", $), P(je, `${q} title`), x(Me, "id", $), x(Me, "placeholder", "Untitled " + T), Me.disabled = e(K);
      }), U("keydown", Me, (Oe) => {
        var It;
        Oe.key === "Enter" && (Oe.preventDefault(), (It = e(E)) == null || It.commands.focus());
      }), U("input", Me, (Oe) => {
        a(ne, Oe.currentTarget.value.replace(/[\r\n]+/g, " "), !0), Oe.currentTarget.value = e(ne), ct && a(G, gs(e(ne)), !0), Fe();
      }), Mt(Me, () => e(ne), (Oe) => a(ne, Oe)), u(he, Se);
    }, m = (he) => {
      var Se = kn(), Le = _(Se), Be = _(Le), Je = s(Be, 2), je = s(Le), Me = D(je, !0);
      I(
        (Oe) => {
          P(Be, `${e(Q) ?? ""} ${e(Q) === 1 ? "word" : "words"} `), P(Je, ` ${Oe ?? ""} min read`), je.disabled = !e(i) || e(y) || e(K) || e(f), P(Me, e(y) ? "Saving…" : "Save draft");
        },
        [() => Math.max(1, Math.ceil(e(Q) / 220))]
      ), U("click", je, () => rt().catch(() => {
      })), u(he, Se);
    }, w = (he) => {
      var Se = xn();
      I(() => {
        x(Se, "aria-label", q + " settings"), x(Se, "title", q + " settings"), x(Se, "aria-pressed", e(Ue)), Se.disabled = e(K);
      }), U("click", Se, () => {
        a(Ue, !e(Ue)), Ma(e(Ue));
      }), u(he, Se);
    };
    let d = B(() => !e(K)), ke = B(() => q + " content"), Ae = B(() => r.patternsUrl ? (he) => {
      a(Re, { ...he, mode: "insert" });
    } : null), De = B(() => r.patternsUrl ? (he) => {
      a(Re, { ...he, mode: "save" });
    } : null);
    Hr(ga, {
      get customBlocks() {
        return V;
      },
      get resolveGallery() {
        return te;
      },
      get initialDocument() {
        return r.page.document;
      },
      get editable() {
        return e(d);
      },
      get ariaLabel() {
        return e(ke);
      },
      get isImageSource() {
        return aa;
      },
      get isFileSource() {
        return Xr;
      },
      get onRequestPatterns() {
        return e(Ae);
      },
      get onSavePattern() {
        return e(De);
      },
      onReady: Wa,
      onChange: Xa,
      onRequestImage: (he) => {
        a(ae, { ...he, kind: "image" });
      },
      onRequestMedia: (he) => {
        a(ae, he);
      },
      header: n,
      footer: m,
      toolbarActions: w,
      $$slots: { header: !0, footer: !0, toolbarActions: !0 }
    });
  }
  var lr = s(ga, 2);
  {
    var cr = (n) => {
      var m = Ln(), w = _(m), d = s(_(w)), ke = D(d), Ae = s(d, 2), De = s(_(Ae), 1, !0), he = s(Ae, 2);
      {
        var Se = (L) => {
          var oe = Sn();
          u(L, oe);
        };
        C(he, (L) => {
          e(Te) && L(Se);
        });
      }
      var Le = s(he, 2), Be = D(Le), Je = s(Le), je = _(Je), Me = D(je, !0), Oe = s(je), It = s(Je, 2);
      {
        var _r = (L) => {
          var oe = Tn();
          u(L, oe);
        }, wr = (L) => {
          var oe = In();
          u(L, oe);
        };
        C(It, (L) => {
          p ? L(_r) : L(wr, -1);
        });
      }
      var kr = s(It, 4);
      {
        var xr = (L) => {
          var oe = Cn(), Pe = D(oe);
          I(() => {
            x(oe, "href", r.publicBase + e(be)), P(Pe, `View live ${T} ↗`);
          }), u(L, oe);
        };
        C(kr, (L) => {
          e(be) && L(xr);
        });
      }
      var Sa = s(w, 2);
      {
        var Sr = (L) => {
          var oe = Fa(), Pe = it(oe);
          Gr(Pe, () => e(re), (Ke) => {
            {
              let et = B(() => r.publishingTimezone || "UTC"), yt = B(() => !!e(ee) || e(f) || e(R) > 0);
              ds(Ke, {
                load: () => Qe(r.publicationUrl.replace(r.page.id, e(re)), "GET"),
                submit: (nt) => Qe(r.publicationUrl.replace(r.page.id, e(re)), "POST", nt),
                prepare: Jt,
                get timezone() {
                  return e(et);
                },
                get version() {
                  return e(M);
                },
                get disabled() {
                  return e(K);
                },
                get draftBlocked() {
                  return e(yt);
                },
                get refresh() {
                  return e(se);
                },
                onbusy: Tt,
                onstate: (nt) => {
                  a(X, nt);
                }
              });
            }
          }), u(L, oe);
        };
        C(Sa, (L) => {
          r.publicationUrl && L(Sr);
        });
      }
      var Ta = s(Sa, 2);
      {
        var Tr = (L) => {
          var oe = En(), Pe = it(oe), Ke = s(_(Pe), 2);
          {
            var et = (lt) => {
              var _t = An(), $t = it(_t), La = s($t, 2), Lt = s(La, 2);
              I(() => {
                x($t, "src", e(z).src), x($t, "alt", e(z).alt || ""), x(La, "for", l + "-featured-alt"), x(Lt, "id", l + "-featured-alt"), ft(Lt, e(z).alt || ""), Lt.disabled = e(K);
              }), U("input", Lt, (Br) => {
                a(z, { ...e(z), alt: Br.currentTarget.value }), Fe();
              }), u(lt, _t);
            };
            C(Ke, (lt) => {
              e(z) && lt(et);
            });
          }
          var yt = s(Ke, 2), nt = _(yt), zr = D(nt, !0), Mr = s(nt);
          {
            var qr = (lt) => {
              var _t = Pn();
              I(() => _t.disabled = e(K)), U("click", _t, () => {
                a(z, null), Fe();
              }), u(lt, _t);
            };
            C(Mr, (lt) => {
              e(z) && lt(qr);
            });
          }
          var Fr = s(Pe, 2), Da = _(Fr), Dt = s(Da, 2);
          I(() => {
            nt.disabled = e(K), P(zr, e(z) ? "Change featured image" : "Choose featured image"), x(Da, "for", Ee), x(Dt, "id", Ee), ft(Dt, e(Y)), Dt.disabled = e(K);
          }), U("click", nt, () => {
            a(Ce, !0);
          }), U("input", Dt, (lt) => {
            a(Y, lt.currentTarget.value, !0), Fe();
          }), u(L, oe);
        };
        C(Ta, (L) => {
          g && L(Tr);
        });
      }
      var Ia = s(Ta, 2);
      {
        var Ir = (L) => {
          {
            let oe = B(() => r.seriesOptions || []), Pe = B(() => e(K) || e(f));
            ps(L, {
              get value() {
                return e(me);
              },
              get options() {
                return e(oe);
              },
              request: (Ke, et) => Qe(r.seriesUrl, Ke, et),
              get manageUrl() {
                return r.manageSeriesUrl;
              },
              get disabled() {
                return e(Pe);
              },
              onchange: (Ke) => {
                a(me, Ke), Fe();
              },
              onbusy: (Ke) => {
                a(R, e(R) + (Ke ? 1 : -1));
              }
            });
          }
        };
        C(Ia, (L) => {
          g && r.seriesUrl && L(Ir);
        });
      }
      var Ca = s(Ia, 2);
      {
        let L = B(() => (A == null ? void 0 : A.search) || null), oe = B(() => A ? st : null);
        Ns(Ca, {
          get seo() {
            return e(_e);
          },
          get taxonomyIds() {
            return e(le);
          },
          get terms() {
            return e(de);
          },
          get onTagSearch() {
            return e(L);
          },
          get onTagCreate() {
            return e(oe);
          },
          onterms: (Pe) => {
            a(de, [
              ...e(de).filter((Ke) => !Pe.some((et) => et.id === Ke.id)),
              ...Pe
            ]);
          },
          get isPost() {
            return g;
          },
          get title() {
            return e(ne);
          },
          get excerpt() {
            return e(Y);
          },
          get locked() {
            return e(K);
          },
          onchange: (Pe) => {
            Pe.seo && a(_e, Pe.seo), Pe.taxonomyIds && a(le, Pe.taxonomyIds), Fe();
          },
          onimage: () => {
            a(ye, !0);
          }
        });
      }
      var Aa = s(Ca, 2), Pa = s(_(Aa), 2), Ot = _(Pa), Cr = s(Ot), Ar = D(Cr), Ea = s(Pa, 2), Qt = _(Ea), Pr = s(Ea, 2), Er = D(Pr), Ua = s(Aa, 2);
      {
        var Ur = (L) => {
          sn(L, {
            get value() {
              return e(ue);
            },
            get options() {
              return r.sidebarOptions;
            },
            get locked() {
              return e(K);
            },
            onchange: (oe) => {
              a(ue, oe), Fe();
            }
          });
        };
        C(Ua, (L) => {
          !g && r.sidebarOptions && L(Ur);
        });
      }
      var Ra = s(Ua, 2), Oa = _(Ra), Rr = D(Oa), Or = s(Oa, 2);
      {
        var Dr = (L) => {
          var oe = Rn();
          gt(oe, 21, () => e(ve), kt, (Pe, Ke) => {
            var et = Un();
            let yt;
            var nt = D(et, !0);
            I(() => {
              yt = vt(et, 1, "outline-item", null, yt, { subheading: e(Ke).level > 2 }), P(nt, e(Ke).title);
            }), U("click", et, () => e(E).chain().focus(e(Ke).pos + 1).scrollIntoView().run()), u(Pe, et);
          }), u(L, oe);
        }, Lr = (L) => {
          var oe = On();
          u(L, oe);
        };
        C(Or, (L) => {
          e(ve).length ? L(Dr) : L(Lr, -1);
        });
      }
      var jr = s(Ra, 4);
      {
        var Nr = (L) => {
          var oe = Dn(), Pe = D(oe);
          I(() => {
            oe.disabled = e(K) || e(ee) || e(f) || e(R) > 0, P(Pe, `Unpublish ${T}`);
          }), U("click", oe, () => ut("unpublish")), u(L, oe);
        };
        C(jr, (L) => {
          e(O) === "published" && L(Nr);
        });
      }
      I(() => {
        var L;
        x(m, "aria-label", q + " settings"), P(ke, `Your ${T}, at a glance.`), vt(Ae, 1, `badge badge-${e(O) ?? ""}`), P(De, ((L = e(X).schedule) == null ? void 0 : L.status) === "scheduled" ? e(O) === "published" ? "Published · update scheduled" : "Scheduled" : e(O) === "published" ? "Published" : "Draft"), x(Le, "for", W), P(Be, `${q} URL`), P(Me, r.publicBase || "/"), x(Oe, "id", W), x(Oe, "placeholder", "your-" + T + "-title"), Oe.disabled = e(K) || p, At(Ot, e(ce)), Ot.disabled = e(K), P(Ar, `Show ${T} title`), At(Qt, e(pe)), Qt.disabled = e(K), P(Er, `Keep a title to find this ${T} in the admin, menus and browser tabs. You can hide it on the website and add your own heading in the content.`), P(Rr, `On this ${T}`);
      }), U("input", Oe, () => {
        ct = !1, Fe();
      }), Mt(Oe, () => e(G), (L) => a(G, L)), U("change", Ot, (L) => {
        a(ce, L.currentTarget.checked, !0), Fe();
      }), U("change", Qt, (L) => {
        a(pe, L.currentTarget.checked, !0), Fe();
      }), u(n, m);
    };
    C(lr, (n) => {
      e(Ue) && !e(Ne) && n(cr);
    });
  }
  var ba = s(Wt, 2);
  {
    var dr = (n) => {
      {
        let m = B(() => ({
          ...r,
          page: {
            ...r.page,
            id: e(re),
            version: e(M)
          }
        }));
        ta(n, {
          get media() {
            return J;
          },
          get config() {
            return e(m);
          },
          get initialImage() {
            return e(_e).socialImage;
          },
          onSelectImage: (w) => {
            a(_e, { ...e(_e), socialImage: w }), Fe();
          },
          onclose: () => {
            a(ye, !1);
          }
        });
      }
    };
    C(ba, (n) => {
      e(ye) && n(dr);
    });
  }
  var ha = s(ba, 2);
  {
    var ur = (n) => {
      {
        let m = B(() => ({
          ...r,
          page: {
            ...r.page,
            id: e(re),
            version: e(M)
          }
        }));
        ta(n, {
          get media() {
            return J;
          },
          get config() {
            return e(m);
          },
          get initialImage() {
            return e(z);
          },
          onSelectImage: (w) => {
            a(z, w), Fe();
          },
          onclose: () => {
            a(Ce, !1);
          }
        });
      }
    };
    C(ha, (n) => {
      e(Ce) && n(ur);
    });
  }
  var ma = s(ha, 2);
  {
    var vr = (n) => {
      Zr(n, {
        get config() {
          return r;
        },
        get editor() {
          return e(E);
        },
        get request() {
          return e(Re);
        },
        onclose: () => {
          a(Re, null);
        }
      });
    };
    C(ma, (n) => {
      e(Re) && e(E) && n(vr);
    });
  }
  var ya = s(ma, 2);
  {
    var fr = (n) => {
      {
        let m = B(() => ({
          ...r,
          page: {
            ...r.page,
            id: e(re),
            version: e(M)
          }
        })), w = B(() => e(ae).position ?? null);
        Wr(n, {
          get editor() {
            return e(E);
          },
          get media() {
            return J;
          },
          get config() {
            return e(m);
          },
          get index() {
            return e(ae).index;
          },
          get position() {
            return e(w);
          },
          get range() {
            return e(ae).range;
          },
          onclose: () => {
            a(ae, null);
          }
        });
      }
    }, pr = (n) => {
      {
        let m = B(() => ({
          ...r,
          page: {
            ...r.page,
            id: e(re),
            version: e(M)
          }
        })), w = B(() => e(ae).position ?? null), d = B(() => e(ae).kind || "image"), ke = B(() => e(ae).sourceUrl || e(ae).source || "");
        ta(n, {
          get editor() {
            return e(E);
          },
          get media() {
            return J;
          },
          get config() {
            return e(m);
          },
          get index() {
            return e(ae).index;
          },
          get position() {
            return e(w);
          },
          get range() {
            return e(ae).range;
          },
          get kind() {
            return e(d);
          },
          get initialSource() {
            return e(ke);
          },
          onclose: () => {
            a(ae, null);
          }
        });
      }
    };
    C(ya, (n) => {
      e(ae) && e(E) && e(ae).kind === "gallery" ? n(fr) : e(ae) && e(E) && n(pr, 1);
    });
  }
  var Rt = s(ya, 2), _a = _(Rt), wa = _(_a), gr = _(wa), br = D(gr), ka = s(wa), Xt = _(ka), xa = s(Xt), hr = s(ka), mr = s(_a, 2);
  {
    var yr = (n) => {
      var m = zn(), w = _(m);
      {
        var d = (Ae) => {
          var De = jn();
          u(Ae, De);
        }, ke = (Ae) => {
          var De = Nn();
          let he;
          I(() => {
            x(De, "title", "Private " + T + " preview"), x(De, "srcdoc", e(Ve)), he = vt(De, 1, "", null, he, { mobile: e(o) === "mobile" });
          }), u(Ae, De);
        };
        C(w, (Ae) => {
          e(k) ? Ae(d) : Ae(ke, -1);
        });
      }
      u(n, m);
    };
    C(mr, (n) => {
      e(qe) && n(yr);
    });
  }
  pt(Rt, (n) => ze = n, () => ze), pt(Et, (n) => N = n, () => N), I(() => {
    ia = vt(Et, 1, "block-editor-shell", null, ia, { "focus-mode": e(Ne) }), x(Yt, "href", r.listUrl), P(Qa, `← ${g ? "Posts" : "Pages"}`), la = vt(Gt, 1, "editor-save-status", null, la, { "needs-attention": e(i) || e(f) }), P($a, e(xe)), Ut.disabled = e(K), x(Ut, "aria-pressed", e(Ne)), Ht.disabled = e(K) || !e(E), Zt.disabled = e(K) || e(ee) || !e(E) || e(f) || e(y) || e(R) > 0 || e(O) === "published" && !e(Te) && !e(i), P(rr, e(h) ? "Publishing…" : e(O) === "published" ? "Update live " + T : "Publish"), pa = vt(Wt, 1, "writing-layout", null, pa, { "settings-hidden": !e(Ue) || e(Ne) }), x(Rt, "aria-label", q + " preview"), P(br, `${q} preview`), x(Xt, "aria-pressed", e(o) === "desktop"), x(xa, "aria-pressed", e(o) === "mobile");
  }), U("click", Ut, () => a(Ne, !e(Ne))), U("click", Ht, () => Va()), U("click", Zt, () => ut()), qt("close", Rt, () => {
    a(qe, !1);
  }), U("click", Xt, () => {
    a(o, "desktop");
  }), U("click", xa, () => {
    a(o, "mobile");
  }), U("click", hr, () => {
    ze.close();
  }), u(v, Et), mt();
}
bt(["click", "keydown", "input", "change"]);
export {
  Hn as default
};
