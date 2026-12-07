import { p as Vt, i as m, a as ba, s as E, b as vs, c as u, d as Ct, e as Lt, f as v, g as Mt, t as Xt, h as za, j as Qt } from "./disclose-version-ChCtu89q.js";
import { b as Je, a as ga, o as qa } from "./index-client-Ddf5VHZQ.js";
import { r as fs, t as gs, d as Pt, p as At, u as $t, a as ea, g as e, s, c as _, b as r, e as x, f as S, h as R, i as Et, j as h, k as J, l as We, o as L, m as ft, n as pa, q as wt, v as ps, w as ca } from "./main-B6NZLSaL.js";
import { k as Or, M as Na } from "./MediaLibrary-psMlvGzf.js";
import { e as It, i as Bt } from "./each-BRw4Ixnm.js";
import { p as Te } from "./props-DgE4l1sN.js";
import { R as bs, s as jr, P as hs, G as ms } from "./GalleryDialog-BY9tLn8I.js";
import { i as Fa, a as ys } from "./image-policy-dzrPpgfP.js";
function Mr(l, t, c, a, d) {
  var o = () => {
    a(c[l]);
  };
  c.addEventListener(t, o), d ? fs(() => {
    c[l] = d();
  }) : o(), (c === document.body || c === window || c === document) && gs(() => {
    c.removeEventListener(t, o);
  });
}
var _s = v('<small class="svelte-15nd7o5"> </small>'), ws = v('<small class="svelte-15nd7o5">Preview link active</small>'), ks = v('<p class="form-alert" role="alert"> </p> <button type="button" class="text-link">Refresh publication status</button>', 1), xs = v('<p class="settings-note" role="status">Loading publication status…</p>'), Ss = v('<p class="form-alert" role="alert"> </p>'), Nr = v('<p class="settings-note" role="status"> </p>'), Ts = v('<strong class="svelte-15nd7o5"> </strong>'), Cs = v('<p class="danger-text"> </p>'), Is = v('<p class="settings-note">A restore paused this schedule. Choose a future date and time to schedule your current draft.</p>'), Ps = v('<p class="settings-note">This publication needs a new schedule. Check your draft and choose a future date and time.</p>'), As = v('<p class="settings-note">This is due and goes live in a moment.</p>'), Es = v('<p class="settings-note">Your latest saved draft goes live at this time, including changes you save before then.</p>'), Rs = v('<p class="settings-note">Save your draft to include your latest changes.</p>'), Ds = v('<div class="publication-summary svelte-15nd7o5"><span> </span> <!> <p class="svelte-15nd7o5"><time> </time> </p></div> <!> <!> <!>', 1), Us = v(`<p class="settings-note">Choose when this goes live. Your latest saved draft is published at that time, so you can keep editing
                until then.</p>`), Ls = v('<button type="button" class="text-link">Cancel schedule</button>'), Os = v('<button type="button" class="text-link">Revoke link</button>'), js = v('<label class="svelte-15nd7o5">Preview link</label><input type="url" readonly="" class="svelte-15nd7o5"/> <p class="microcopy"> </p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small">Copy link</button> <a class="text-link" target="_blank" rel="noopener noreferrer">Open shared preview ↗</a></div> <!>', 1), Ns = v('<section id="publication" class="settings-section publication-panel svelte-15nd7o5" aria-label="Publication" tabindex="-1"><details class="svelte-15nd7o5"><summary class="svelte-15nd7o5"><span>Publication</span><!></summary> <!> <!> <!> <!> <label class="svelte-15nd7o5">Publish date and time</label> <input type="datetime-local" class="svelte-15nd7o5"/> <p class="microcopy"> </p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button> <!></div> <div class="publication-sharing svelte-15nd7o5"><h3 class="svelte-15nd7o5">Share a draft preview</h3> <p class="microcopy">A read-only snapshot. Updating the link replaces it and revokes the previous link. Forms are disabled.</p> <label class="svelte-15nd7o5">Link expires after</label> <select class="svelte-15nd7o5"><option>1 day</option><option>7 days</option><option>30 days</option></select> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button><!></div> <!></div></details></section>');
function Bs(l, t) {
  const c = Vt();
  At(t, !0);
  let a = Te(t, "timezone", 3, "UTC"), d = Te(t, "version", 3, 0), o = Te(t, "changed", 3, !1), f = Te(t, "disabled", 3, !1), k = Te(t, "draftBlocked", 3, !1), I = Te(t, "refresh", 3, 0), O = Te(t, "focusRequest", 3, null), w = Te(t, "onbusy", 3, () => {
  }), G = Te(t, "onstate", 3, () => {
  }), y = Te(t, "onfocused", 3, () => {
  }), M = h({ schedule: null, preview: null }), V = h(""), ae = h(7), K = h(!1), le = h(!1), de = h(""), j = h(""), B = h(""), A = h(""), ce = h(null), be = h(null), Z = h(null), H = h(null), ue = 0, Y = J(() => e(M).schedule), fe = J(() => {
    var b;
    return ((b = e(Y)) == null ? void 0 : b.status) === "scheduled" && Date.parse(e(Y).at) <= Date.now();
  }), _e = J(() => {
    var b;
    return e(fe) ? "Due" : { scheduled: "Scheduled", paused: "Paused", failed: "Failed", processing: "Publishing" }[(b = e(Y)) == null ? void 0 : b.status] ?? "Needs attention";
  }), he = J(() => {
    var b, U;
    return e(fe) || ((b = e(Y)) == null ? void 0 : b.status) === "paused" || ((U = e(Y)) == null ? void 0 : U.status) === "failed";
  });
  function z(b) {
    if (!b) return "";
    const U = new Intl.DateTimeFormat("en-CA", { timeZone: a(), year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(b)), ve = Object.fromEntries(U.map((ge) => [ge.type, ge.value]));
    return ve.year + "-" + ve.month + "-" + ve.day + "T" + ve.hour + ":" + ve.minute;
  }
  function q(b) {
    return new Intl.DateTimeFormat(void 0, { timeZone: a(), dateStyle: "medium", timeStyle: "short" }).format(new Date(b));
  }
  function X(b) {
    var ve, ge, F, Fe, rt;
    const U = b.schedule;
    ((U == null ? void 0 : U.revision) !== ((ve = e(Y)) == null ? void 0 : ve.revision) || (U == null ? void 0 : U.at) !== ((ge = e(Y)) == null ? void 0 : ge.at) || (U == null ? void 0 : U.status) !== ((F = e(Y)) == null ? void 0 : F.status)) && r(V, Date.parse(U == null ? void 0 : U.at) > Date.now() ? z(U.at) : "", !0), ((Fe = b.preview) == null ? void 0 : Fe.url) !== ((rt = e(M).preview) == null ? void 0 : rt.url) && r(A, ""), r(M, b), G()(b);
  }
  async function Ce() {
    const b = ++ue;
    r(de, "");
    try {
      const U = await t.load();
      if (b !== ue) return;
      X(U), r(le, !0);
    } catch (U) {
      b === ue && r(de, U.message, !0);
    }
  }
  $t(() => (I(), ea(Ce), () => {
    ++ue;
  })), $t(() => {
    var ve;
    if (!O() || !e(le)) return;
    const b = O().field === "share" ? e(H) : e(Z), U = b && !b.disabled ? b : e(be);
    U == null || U.focus({ preventScroll: !0 }), (ve = U == null ? void 0 : U.scrollIntoView) == null || ve.call(U, { block: "nearest" }), ea(y());
  });
  async function Me() {
    var U, ve, ge, F, Fe;
    const b = (U = e(M).preview) == null ? void 0 : U.url;
    if (b)
      try {
        await navigator.clipboard.writeText(b), ((ve = e(M).preview) == null ? void 0 : ve.url) === b && r(A, "Preview link copied.");
      } catch {
        if (((ge = e(M).preview) == null ? void 0 : ge.url) !== b) return;
        r(A, "Copy the selected link."), (F = e(ce)) == null || F.focus(), (Fe = e(ce)) == null || Fe.select();
      }
  }
  async function Se(b) {
    var ge;
    const U = b === "schedule" || b === "share";
    if (!e(le) || e(K) || f() || U && k()) return;
    const ve = ((ge = e(Y)) == null ? void 0 : ge.revision) ?? null;
    r(K, !0), r(B, ""), r(j, ""), w()(!0);
    try {
      const F = U ? { action: b, version: await t.prepare(), at: e(V), days: Number(e(ae)) } : { action: b, version: d() };
      (b === "schedule" || b === "cancel") && (F.scheduleRevision = ve);
      const Fe = await t.submit(F);
      ++ue, X(Fe), r(j, { schedule: "Scheduled. Your latest saved draft goes live at that time.", cancel: "Schedule cancelled. Your draft is kept.", share: "Preview link is ready. Anyone with this link can read this saved version.", revoke: "The preview link has been revoked." }[b], !0);
    } catch (F) {
      F.scheduleConflict && (++ue, X({ ...e(M), schedule: F.schedule })), r(B, F.message, !0);
    } finally {
      r(K, !1), w()(!1);
    }
  }
  var ze = Ns(), p = _(ze), C = _(p), P = s(_(C));
  {
    var D = (b) => {
      var U = _s(), ve = L(U, !0);
      x(() => S(ve, e(_e))), u(b, U);
    }, $ = (b) => {
      var U = ws();
      u(b, U);
    };
    m(P, (b) => {
      e(Y) ? b(D) : e(M).preview && b($, 1);
    });
  }
  var Ee = s(C, 2);
  {
    var Ye = (b) => {
      var U = ks(), ve = We(U), ge = L(ve, !0), F = s(ve, 2);
      x(() => {
        S(ge, e(de)), F.disabled = f() || e(K);
      }), R("click", F, Ce), u(b, U);
    }, Ve = (b) => {
      var U = xs();
      u(b, U);
    };
    m(Ee, (b) => {
      e(de) ? b(Ye) : e(le) || b(Ve, 1);
    });
  }
  var Ze = s(Ee, 2);
  {
    var we = (b) => {
      var U = Ss(), ve = L(U, !0);
      x(() => S(ve, e(B))), u(b, U);
    };
    m(Ze, (b) => {
      e(B) && b(we);
    });
  }
  var qe = s(Ze, 2);
  {
    var se = (b) => {
      var U = Nr(), ve = L(U, !0);
      x(() => S(ve, e(j))), u(b, U);
    };
    m(qe, (b) => {
      e(j) && b(se);
    });
  }
  var oe = s(qe, 2);
  {
    var Ne = (b) => {
      var U = Ds(), ve = We(U), ge = _(ve);
      let F;
      var Fe = L(ge, !0), rt = s(ge, 2);
      {
        var pe = (Ie) => {
          var Ke = Ts(), jt = L(Ke, !0);
          x(() => S(jt, e(Y).title)), u(Ie, Ke);
        };
        m(rt, (Ie) => {
          e(Y).title && Ie(pe);
        });
      }
      var ot = s(rt, 2), Ut = _(ot), zt = L(Ut, !0), ut = s(Ut), mt = s(ve, 2);
      {
        var Kt = (Ie) => {
          var Ke = Cs(), jt = L(Ke, !0);
          x(() => S(jt, e(Y).error)), u(Ie, Ke);
        };
        m(mt, (Ie) => {
          e(Y).error && Ie(Kt);
        });
      }
      var Jt = s(mt, 2);
      {
        var ta = (Ie) => {
          var Ke = Is();
          u(Ie, Ke);
        }, Dt = (Ie) => {
          var Ke = Ps();
          u(Ie, Ke);
        }, aa = (Ie) => {
          var Ke = As();
          u(Ie, Ke);
        }, ra = (Ie) => {
          var Ke = Es();
          u(Ie, Ke);
        };
        m(Jt, (Ie) => {
          e(Y).status === "paused" ? Ie(ta) : e(Y).status === "failed" ? Ie(Dt, 1) : e(fe) ? Ie(aa, 2) : Ie(ra, -1);
        });
      }
      var Yt = s(Jt, 2);
      {
        var Ot = (Ie) => {
          var Ke = Rs();
          u(Ie, Ke);
        };
        m(Yt, (Ie) => {
          !e(he) && o() && Ie(Ot);
        });
      }
      x((Ie) => {
        F = Ct(ge, 1, "badge", null, F, { "badge-draft": e(Y).status === "paused" || e(Y).status === "failed" }), S(Fe, e(_e)), E(Ut, "datetime", e(Y).at), S(zt, Ie), S(ut, ` · ${a() ?? ""}`);
      }, [() => q(e(Y).at)]), u(b, U);
    }, me = (b) => {
      var U = Us();
      u(b, U);
    };
    m(oe, (b) => {
      e(Y) ? b(Ne) : e(le) && b(me, 1);
    });
  }
  var Le = s(oe, 2), xe = s(Le, 2);
  Je(xe, (b) => r(Z, b), () => e(Z));
  var N = s(xe, 2), W = L(N), Oe = s(N, 2), Be = _(Oe), Re = L(Be, !0), $e = s(Be, 2);
  {
    var kt = (b) => {
      var U = Ls();
      x(() => U.disabled = f() || e(K)), R("click", U, () => Se("cancel")), u(b, U);
    };
    m($e, (b) => {
      e(Y) && b(kt);
    });
  }
  var bt = s(Oe, 2), it = s(_(bt), 4), vt = s(it, 2), Rt = _(vt);
  Rt.value = Rt.__value = 1;
  var xt = s(Rt);
  xt.value = xt.__value = 7;
  var g = s(xt);
  g.value = g.__value = 30, Je(vt, (b) => r(H, b), () => e(H)), ba(vt);
  var ee = s(vt, 2), Ue = _(ee), De = L(Ue, !0), ct = s(Ue);
  {
    var at = (b) => {
      var U = Os();
      x(() => U.disabled = f() || e(K)), R("click", U, () => Se("revoke")), u(b, U);
    };
    m(ct, (b) => {
      e(M).preview && b(at);
    });
  }
  var ht = s(ee, 2);
  {
    var ye = (b) => {
      var U = js(), ve = We(U), ge = s(ve);
      Je(ge, (ut) => r(ce, ut), () => e(ce));
      var F = s(ge, 2), Fe = L(F), rt = s(F, 2), pe = _(rt), ot = s(pe, 2), Ut = s(rt, 2);
      {
        var zt = (ut) => {
          var mt = Nr(), Kt = L(mt, !0);
          x(() => S(Kt, e(A))), u(ut, mt);
        };
        m(Ut, (ut) => {
          e(A) && ut(zt);
        });
      }
      x((ut) => {
        E(ve, "for", c + "-link"), E(ge, "id", c + "-link"), Lt(ge, e(M).preview.url), S(Fe, `Expires ${ut ?? ""}.`), pe.disabled = f() || e(K), E(ot, "href", e(M).preview.url);
      }, [() => q(e(M).preview.expiresAt)]), R("click", ge, (ut) => ut.currentTarget.select()), R("click", pe, Me), u(b, U);
    };
    m(ht, (b) => {
      e(M).preview && b(ye);
    });
  }
  Je(ze, (b) => r(be, b), () => e(be)), x(() => {
    E(Le, "for", c + "-at"), E(xe, "id", c + "-at"), xe.disabled = !e(le) || f() || e(K) || k(), S(W, `Times use ${a() ?? ""}.`), Be.disabled = !e(le) || f() || e(K) || k() || !e(V), S(Re, e(he) ? "Schedule again" : e(Y) ? "Change time" : "Schedule"), E(it, "for", c + "-days"), E(vt, "id", c + "-days"), vt.disabled = !e(le) || f() || e(K) || k(), Ue.disabled = !e(le) || f() || e(K) || k(), S(De, e(M).preview ? "Update preview link" : "Create preview link");
  }), ga(xe, () => e(V), (b) => r(V, b)), R("click", Be, () => Se("schedule")), vs(vt, () => e(ae), (b) => r(ae, b)), R("click", Ue, () => Se("share")), u(l, ze), Et();
}
Pt(["click"]);
var zs = v('<small class="svelte-ljisg"> </small>'), qs = v('<small class="svelte-ljisg">Review unavailable</small>'), Fs = v('<p role="status" class="svelte-ljisg">Reviewing your saved draft…</p>'), Ms = v('<p class="form-alert svelte-ljisg" role="alert"> </p>'), Vs = v('<p class="svelte-ljisg">The draft has changed since this review. Choose <strong>Review draft</strong> for updated feedback.</p>'), Ks = v('<p class="settings-note svelte-ljisg" role="status"> </p>'), Js = v('<button type="button" class="text-link svelte-ljisg">Find passage</button> <!>', 1), Ys = v('<li class="svelte-ljisg"><blockquote class="svelte-ljisg"> </blockquote> <p class="svelte-ljisg"> </p> <p class="svelte-ljisg"><strong>Suggestion</strong> </p> <!></li>'), Gs = v('<ol class="svelte-ljisg"></ol>'), Hs = v('<p class="svelte-ljisg"> </p>'), Ws = v("<!> <!>", 1), Zs = v('<details class="draft-review svelte-ljisg"><summary class="svelte-ljisg">Editorial review <!> <!></summary> <!> <!> <!></details>');
function Xs(l, t) {
  At(t, !0);
  let c = Te(t, "busy", 15, !1), a = h(null), d = h(""), o = h(!1), f = h(!1), k = h(!1), I = h(null), O = J(() => t.version > 0), w = J(() => e(a) && (e(a).version !== t.version || t.changed || e(k)));
  function G(j, B = null) {
    const A = j == null ? void 0 : j.review;
    if (A === null && B === null) return null;
    if (!Number.isSafeInteger(A == null ? void 0 : A.version) || A.version < 1 || B !== null && A.version !== B || !Array.isArray(A.findings) || !A.findings.every((ce) => ce && ["quote", "reason", "suggestion"].every((be) => typeof ce[be] == "string")))
      throw new Error("The review service returned unreadable feedback. Please retry.");
    return A;
  }
  $t(() => {
    if (!e(O) || e(f)) return;
    let j = !0;
    return t.request("GET").then((B) => {
      j && !e(f) && r(a, G(B));
    }).catch((B) => {
      j && !e(f) && y(B);
    }), () => {
      j = !1;
    };
  });
  function y(j) {
    if (j.status === 404) {
      t.onunavailable();
      return;
    }
    r(d, j.message, !0), j.draftChanged && r(k, !0);
  }
  async function M(j, B) {
    r(I, null);
    const A = await t.locate(j.quote, e(a).version);
    A === "missing" ? r(I, { index: B, text: "This quote could not be matched to a passage in the editor." }, !0) : A === "multiple" && r(I, { index: B, text: "This quote appears in more than one place in the draft." }, !0);
  }
  async function V() {
    if (!c()) {
      c(!0), r(f, !0), r(d, ""), r(I, null), r(o, !0);
      try {
        const j = await t.prepare();
        r(a, G(await t.request("POST", { version: j }), j)), r(k, !1);
      } catch (j) {
        y(j);
      } finally {
        c(!1);
      }
    }
  }
  var ae = { run: V }, K = Mt(), le = We(K);
  {
    var de = (j) => {
      var B = Zs(), A = _(B), ce = s(_(A));
      {
        var be = (q) => {
          var X = zs(), Ce = L(X);
          x(() => S(Ce, `Version ${e(a).version ?? ""}${e(w) ? " · Out of date" : ""}`)), u(q, X);
        };
        m(ce, (q) => {
          e(a) && q(be);
        });
      }
      var Z = s(ce, 2);
      {
        var H = (q) => {
          var X = qs();
          u(q, X);
        };
        m(Z, (q) => {
          e(d) && q(H);
        });
      }
      var ue = s(A, 2);
      {
        var Y = (q) => {
          var X = Fs();
          u(q, X);
        };
        m(ue, (q) => {
          c() && q(Y);
        });
      }
      var fe = s(ue, 2);
      {
        var _e = (q) => {
          var X = Ms(), Ce = L(X, !0);
          x(() => S(Ce, e(d))), u(q, X);
        };
        m(fe, (q) => {
          e(d) && q(_e);
        });
      }
      var he = s(fe, 2);
      {
        var z = (q) => {
          var X = Ws(), Ce = We(X);
          {
            var Me = (C) => {
              var P = Vs();
              u(C, P);
            };
            m(Ce, (C) => {
              e(w) && C(Me);
            });
          }
          var Se = s(Ce, 2);
          {
            var ze = (C) => {
              var P = Gs();
              It(P, 21, () => e(a).findings, Bt, (D, $, Ee) => {
                var Ye = Ys(), Ve = _(Ye), Ze = L(Ve, !0), we = s(Ve, 2), qe = L(we, !0), se = s(we, 2), oe = s(_(se)), Ne = s(se, 2);
                {
                  var me = (Le) => {
                    var xe = Js(), N = We(xe), W = s(N, 2);
                    {
                      var Oe = (Be) => {
                        var Re = Ks(), $e = L(Re, !0);
                        x(() => S($e, e(I).text)), u(Be, Re);
                      };
                      m(W, (Be) => {
                        var Re;
                        ((Re = e(I)) == null ? void 0 : Re.index) === Ee && Be(Oe);
                      });
                    }
                    R("click", N, () => M(e($), Ee)), u(Le, xe);
                  };
                  m(Ne, (Le) => {
                    !e(w) && !c() && t.locate && Le(me);
                  });
                }
                x(() => {
                  S(Ze, e($).quote), S(qe, e($).reason), S(oe, ` ${e($).suggestion ?? ""}`);
                }), u(D, Ye);
              }), u(C, P);
            }, p = (C) => {
              var P = Hs(), D = L(P);
              x(() => S(D, `No suggestions for version ${e(a).version ?? ""}.`)), u(C, P);
            };
            m(Se, (C) => {
              e(a).findings.length ? C(ze) : C(p, -1);
            });
          }
          u(q, X);
        };
        m(he, (q) => {
          e(a) && q(z);
        });
      }
      Mr("open", "toggle", B, (q) => r(o, q), () => e(o)), u(j, B);
    };
    m(le, (j) => {
      (e(a) || c() || e(d)) && j(de);
    });
  }
  return u(l, K), Et(ae);
}
Pt(["click"]);
var Qs = v("<option> </option>"), $s = v("<label>Browser draft</label> <select></select>", 1), ei = v("<p> </p>"), ti = v('<section class="recovery-banner" aria-label="Local draft recovery"><strong> </strong> <p><!>Restore a browser copy to review it before saving.</p> <!> <!> <div><button class="button button-small" type="button">Restore local draft</button> <button class="button button-secondary button-small" type="button">Download local copy</button> <button class="button button-secondary button-small" type="button">Discard local copy</button> <button class="text-link" type="button">Continue editing</button></div></section>'), ai = v('<section class="recovery-banner" aria-label="Review recovered draft"><strong>Reviewing your browser copy</strong> <p>Autosave resumes when you save this draft.<!></p> <div><button class="button button-small" type="button">Save recovered draft</button><button class="button button-secondary button-small" type="button">Review saved version</button></div></section>'), ri = v('<button class="button button-secondary button-small" type="button">Review browser drafts</button>');
function ni(l, t) {
  At(t, !0);
  function c(I) {
    const O = Date.parse(I.time), w = I.draft.title.trim() || "Untitled " + t.contentLabel;
    return Number.isFinite(O) ? w + " · " + new Date(O).toLocaleString() : w;
  }
  var a = Mt(), d = We(a);
  {
    var o = (I) => {
      var O = ti(), w = _(O), G = L(w, !0), y = s(w, 2), M = _(y);
      {
        var V = (Z) => {
          var H = Xt();
          x(() => S(H, `The editor shows the saved ${t.contentLabel ?? ""}.`)), u(Z, H);
        };
        m(M, (Z) => {
          t.savedVersion && Z(V);
        });
      }
      var ae = s(y, 2);
      {
        var K = (Z) => {
          var H = $s(), ue = We(H), Y = s(ue, 2);
          It(Y, 21, () => t.recoveryCopies, (_e) => _e.key, (_e, he) => {
            var z = Qs(), q = L(z, !0), X = {};
            x((Ce) => {
              S(q, Ce), X !== (X = e(he)) && (z.value = (z.__value = X) ?? "");
            }, [() => c(e(he))]), u(_e, z);
          });
          var fe;
          ba(Y), x(() => {
            E(ue, "for", t.idPrefix + "-recovery-copy"), E(Y, "id", t.idPrefix + "-recovery-copy"), Y.disabled = t.restoring, fe !== (fe = t.recovery) && (Y.value = (Y.__value = fe) ?? "", za(Y, fe));
          }), R("change", Y, (_e) => t.onselect(t.recoveryCopies[_e.currentTarget.selectedIndex])), u(Z, H);
        };
        m(ae, (Z) => {
          t.recoveryCopies.length > 1 && Z(K);
        });
      }
      var le = s(ae, 2);
      {
        var de = (Z) => {
          var H = ei(), ue = L(H);
          x(() => S(ue, `The saved ${t.contentLabel ?? ""} has a different version.`)), u(Z, H);
        };
        m(le, (Z) => {
          t.recovery.version !== t.savedVersion && Z(de);
        });
      }
      var j = s(le, 2), B = _(j), A = s(B, 2), ce = s(A, 2), be = s(ce, 2);
      x(() => {
        S(G, t.recoveryCopies.length > 1 ? "There are unsaved drafts on this browser." : "There is an unsaved draft on this browser."), B.disabled = t.restoring, A.disabled = t.restoring, ce.disabled = t.restoring, be.disabled = t.restoring;
      }), R("click", B, function(...Z) {
        var H;
        (H = t.onrestore) == null || H.apply(this, Z);
      }), R("click", A, function(...Z) {
        var H;
        (H = t.ondownload) == null || H.apply(this, Z);
      }), R("click", ce, function(...Z) {
        var H;
        (H = t.ondiscard) == null || H.apply(this, Z);
      }), R("click", be, function(...Z) {
        var H;
        (H = t.oncontinue) == null || H.apply(this, Z);
      }), u(I, O);
    }, f = (I) => {
      var O = ai(), w = s(_(O), 2), G = s(_(w));
      {
        var y = (K) => {
          var le = Xt();
          x(() => S(le, `Saving replaces server version ${t.savedVersion ?? ""} with the contents shown here.`)), u(K, le);
        };
        m(G, (K) => {
          t.savedVersion && t.recoveryReview.version !== t.savedVersion && K(y);
        });
      }
      var M = s(w, 2), V = _(M), ae = s(V);
      x(() => {
        V.disabled = t.saving || t.conflict, ae.disabled = t.saving || t.conflict;
      }), R("click", V, function(...K) {
        var le;
        (le = t.onsave) == null || le.apply(this, K);
      }), R("click", ae, function(...K) {
        var le;
        (le = t.onreviewsaved) == null || le.apply(this, K);
      }), u(I, O);
    }, k = (I) => {
      var O = ri();
      x(() => O.disabled = t.locked), R("click", O, function(...w) {
        var G;
        (G = t.onshowcopies) == null || G.apply(this, w);
      }), u(I, O);
    };
    m(d, (I) => {
      t.recovery ? I(o) : t.recoveryReview ? I(f, 1) : t.recoveryCopies.length && !t.dirty && !t.saving && !t.conflict && I(k, 2);
    });
  }
  u(l, a), Et();
}
Pt(["change", "click"]);
var si = v('<p role="status"> </p>'), ii = v("<strong> </strong> ·", 1), oi = v('<h2 class="svelte-40q3by"> </h2> <!> <p>Publishing now saves your draft, makes it live straight away, and cancels the schedule.</p> <p><!> Scheduled for <time> </time> </p> <div class="publish-now-actions svelte-40q3by"><button type="button" class="button button-secondary button-small">Keep schedule</button> <button type="button" class="button button-small">Publish now and cancel schedule</button></div>', 1), li = v('<dialog class="publish-now-dialog svelte-40q3by"><!></dialog>');
function ci(l, t) {
  At(t, !0);
  let c = Te(t, "dialog", 15);
  var a = li(), d = _(a);
  {
    var o = (f) => {
      var k = oi(), I = We(k), O = L(I), w = s(I, 2);
      {
        var G = (A) => {
          var ce = si(), be = L(ce, !0);
          x(() => S(be, t.proposal.message)), u(A, ce);
        };
        m(w, (A) => {
          t.proposal.message && A(G);
        });
      }
      var y = s(w, 4), M = _(y);
      {
        var V = (A) => {
          var ce = ii(), be = We(ce), Z = L(be, !0);
          x(() => S(Z, t.proposal.schedule.title)), u(A, ce);
        };
        m(M, (A) => {
          t.proposal.schedule.title && A(V);
        });
      }
      var ae = s(M, 2), K = L(ae, !0), le = s(ae), de = s(y, 2), j = _(de), B = s(j, 2);
      x((A) => {
        E(I, "id", t.idPrefix + "-publish-now-title"), S(O, `Publish this ${t.contentLabel ?? ""} now?`), E(ae, "datetime", t.proposal.schedule.at), S(K, A), S(le, ` · ${t.timezone ?? ""}`), B.disabled = t.locked;
      }, [() => new Intl.DateTimeFormat(void 0, { timeZone: t.timezone, dateStyle: "medium", timeStyle: "short" }).format(new Date(t.proposal.schedule.at))]), R("click", j, () => c().close()), R("click", B, function(...A) {
        var ce;
        (ce = t.onconfirm) == null || ce.apply(this, A);
      }), u(f, k);
    };
    m(d, (f) => {
      t.proposal && f(o);
    });
  }
  Je(a, (f) => c(f), () => c()), x(() => E(a, "aria-labelledby", t.idPrefix + "-publish-now-title")), u(l, a), Et();
}
Pt(["click"]);
const ui = /* @__PURE__ */ new Set(["paragraph", "heading", "codeBlock"]);
function Nt(l) {
  return l.replace(/^[ \t\n\r\0\v]+|[ \t\n\r\0\v]+$/g, "");
}
function ua(...l) {
  return l.find((t) => typeof t == "string" && t !== "" && t !== "0") ?? "";
}
function di(l, t) {
  switch (l) {
    case "image":
      return ua(t.caption, t.alt, "[Image]");
    case "gallery":
      return (t.images ?? []).map((c) => ua(c.caption, c.alt, "[Image]")).join(`
`);
    case "file":
      return ua(t.title, t.name, "[PDF document]");
    case "video":
      return ua(t.caption, t.title, "[Video]");
    case "button":
      return Nt(t.label);
    case "linkCard":
      return Nt(Nt(t.title) + `
` + Nt(t.description));
    case "embed":
      return Nt(t.url) === "" ? "" : Nt(t.title);
    default:
      return null;
  }
}
function vi(l, t, c) {
  const a = [], d = [];
  let o = 0;
  function f(w, G = null, y = 0, M = y + w.length) {
    if (w === "") return;
    a.push(w);
    const V = o + w.length;
    G && d.push({ start: o, end: V, field: G, from: y, to: M }), o = V;
  }
  for (const [w, G] of [["title", t], ["excerpt", c]])
    G !== "" && (o && f(`

`), f(G, w));
  const k = o > 0;
  k && f(`

`);
  const I = o;
  function O(w, G) {
    const y = w.type.name;
    if (w.isText || y === "hardBreak") {
      f(w.isText ? w.text : `
`, "body", G);
      return;
    }
    const M = di(y, w.attrs);
    if (M !== null) {
      f(M, "node", G, G + w.nodeSize);
      return;
    }
    w.forEach((V, ae, K) => {
      K && !ui.has(y) && f(`
`), O(V, G + 1 + ae);
    });
  }
  return O(l, -1), k && o === I && a.pop(), { text: a.join(""), spans: d };
}
function fi(l, t, c) {
  let a = null, d = null;
  for (const o of l) {
    if (o.end <= t) continue;
    if (o.start >= c) break;
    const f = Math.max(o.start, t), k = Math.min(o.end, c), I = o.field === "node" ? o.from : o.from + f - o.start, O = o.field === "node" ? o.to : o.from + k - o.start;
    (d == null ? void 0 : d.field) === o.field && o.field !== "node" ? (d.to = O, d.length += k - f) : d = { field: o.field, from: I, to: O, length: k - f }, (!a || d.length > a.length) && (a = d);
  }
  return a && { field: a.field, from: a.from, to: a.to };
}
function gi(l, t, c = "", a = "") {
  if (t.length > 1200 || !Nt(t)) return { status: "missing" };
  const { text: d, spans: o } = vi(l, c, a);
  let f = d.indexOf(t);
  if (f === -1 && t.includes("\r") && (t = t.replace(/\r\n?/g, `
`), f = d.indexOf(t)), f === -1) return { status: "missing" };
  if (d.indexOf(t, f + 1) !== -1) return { status: "multiple" };
  const k = fi(o, f, f + t.length);
  return k ? { status: "found", passage: k } : { status: "missing" };
}
var Br = v('<p class="form-alert" role="alert"> </p>'), pi = v("<option> </option>"), bi = v('<a class="text-link" target="_blank" rel="noopener noreferrer">Arrange series ↗</a>'), hi = v('<section class="settings-section" aria-label="Reading settings"><p class="eyebrow">Reading</p> <!> <label>Post series</label> <select><option>No series</option><!></select> <div class="series-field-actions svelte-z9265a"><button type="button" class="text-link">Create series</button><button type="button" class="text-link">Refresh list</button><!></div> <p class="microcopy">One ordered series per post. Series membership changes when you publish this post.</p> <label class="page-display-option"><input type="checkbox"/><span>Show table of contents</span></label> <p class="microcopy">Built from section headings when the post has at least two. Visitors can collapse it.</p></section> <dialog class="post-series-dialog svelte-z9265a" aria-label="Create a post series"><form><h2 class="svelte-z9265a">Create a series</h2><p class="microcopy">Create the name now. Add the introduction and arrange its posts in Series.</p> <!> <label>Series title</label><input required="" maxlength="100"/> <div class="series-field-actions svelte-z9265a"><button class="button button-small" type="submit"> </button><button class="button button-secondary button-small" type="button">Cancel</button></div></form></dialog>', 1);
function mi(l, t) {
  const c = Vt();
  At(t, !0);
  let a = Te(t, "value", 19, () => ({})), d = Te(t, "options", 19, () => []), o = Te(t, "disabled", 3, !1), f = Te(t, "onbusy", 3, () => {
  }), k = h(ft(ea(() => d()))), I = h(""), O = h(""), w = h(!1), G = h(void 0);
  const y = (D) => t.onchange({ seriesId: a().seriesId ?? null, showToc: a().showToc ?? !1, ...D });
  async function M() {
    r(O, "");
    try {
      r(k, (await t.request("GET")).items, !0);
    } catch (D) {
      r(O, D.message, !0);
    }
  }
  async function V(D) {
    if (D.preventDefault(), !(e(w) || o())) {
      r(w, !0), f()(!0), r(O, "");
      try {
        const $ = await t.request("POST", { title: e(I) });
        r(k, [...e(k), $].sort((Ee, Ye) => Ee.title.localeCompare(Ye.title)), !0), y({ seriesId: $.id }), r(I, ""), e(G).close();
      } catch ($) {
        r(O, $.message, !0);
      } finally {
        r(w, !1), f()(!1);
      }
    }
  }
  var ae = hi(), K = We(ae), le = s(_(K), 2);
  {
    var de = (D) => {
      var $ = Br(), Ee = L($, !0);
      x(() => S(Ee, e(O))), u(D, $);
    };
    m(le, (D) => {
      var $;
      e(O) && !(($ = e(G)) != null && $.open) && D(de);
    });
  }
  var j = s(le, 2), B = s(j, 2), A = _(B);
  A.value = A.__value = "";
  var ce = s(A);
  It(ce, 17, () => e(k), Bt, (D, $) => {
    var Ee = pi(), Ye = L(Ee, !0), Ve = {};
    x(() => {
      S(Ye, e($).title), Ve !== (Ve = e($).id) && (Ee.value = (Ee.__value = Ve) ?? "");
    }), u(D, Ee);
  });
  var be;
  ba(B);
  var Z = s(B, 2), H = _(Z), ue = s(H), Y = s(ue);
  {
    var fe = (D) => {
      var $ = bi();
      x(() => E($, "href", t.manageUrl)), u(D, $);
    };
    m(Y, (D) => {
      t.manageUrl && D(fe);
    });
  }
  var _e = s(Z, 4), he = _(_e), z = s(K, 2), q = _(z), X = s(_(q), 3);
  {
    var Ce = (D) => {
      var $ = Br(), Ee = L($, !0);
      x(() => S(Ee, e(O))), u(D, $);
    };
    m(X, (D) => {
      e(O) && D(Ce);
    });
  }
  var Me = s(X, 2), Se = s(Me), ze = s(Se, 2), p = _(ze), C = L(p, !0), P = s(p);
  Je(z, (D) => r(G, D), () => e(G)), x((D) => {
    E(j, "for", c + "-series"), E(B, "id", c + "-series"), B.disabled = o(), be !== (be = a().seriesId ?? "") && (B.value = (B.__value = be) ?? "", za(B, be)), H.disabled = o(), ue.disabled = o(), Qt(he, a().showToc ?? !1), he.disabled = o(), E(Me, "for", c + "-new-title"), E(Se, "id", c + "-new-title"), Se.disabled = e(w), p.disabled = D, S(C, e(w) ? "Creating…" : "Create and select"), P.disabled = e(w);
  }, [() => e(w) || !e(I).trim()]), R("change", B, (D) => y({ seriesId: D.currentTarget.value || null })), R("click", H, () => {
    r(O, ""), e(G).showModal();
  }), R("click", ue, M), R("change", he, (D) => y({ showToc: D.currentTarget.checked })), pa("cancel", z, (D) => {
    e(w) && D.preventDefault();
  }), pa("submit", q, V), ga(Se, () => e(I), (D) => r(I, D)), R("click", P, () => e(G).close()), u(l, ae), Et();
}
Pt(["change", "click"]);
function zr(l) {
  return l.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 160).replace(/-$/g, "");
}
var yi = v('<li class="tag-input-chip"><span> </span><button type="button">×</button></li>'), _i = v('<ul class="tag-input-selected" aria-label="Selected tags"></ul>'), wi = v("<span> </span><small>New tag</small>", 1), ki = v("<span> </span>"), xi = v('<li role="option"><button type="button" tabindex="-1"><!></button></li>'), Si = v('<ul class="tag-input-options" role="listbox" aria-label="Available tags"></ul>'), Ti = v('<p class="microcopy" role="status">Creating tag…</p>'), Ci = v('<p class="microcopy" role="status">Finding tags…</p>'), Ii = v('<p class="microcopy" role="status"> </p>'), Pi = v('<p class="tag-input-error" role="alert"> </p>'), Ai = v('<div class="tag-input"><label>Tags</label> <!> <div class="tag-input-control"><input type="text" role="combobox" aria-autocomplete="list" autocomplete="off" spellcheck="false" maxlength="100" placeholder="Find or create a tag…"/> <!></div> <p class="microcopy"> </p> <!> <!></div>');
function Ei(l, t) {
  const c = Vt();
  At(t, !0);
  let a = Te(t, "terms", 19, () => []), d = Te(t, "selectedIds", 19, () => []), o = Te(t, "disabled", 3, !1), f = Te(t, "onsearch", 3, null), k = Te(t, "oncreate", 3, null);
  const I = c + "-tags", O = c + "-choices", w = c + "-help", G = c + "-error";
  let y, M, V = h(""), ae = h(!1), K = h(0), le = h([]), de = h(!1), j = h(!1), B = h(""), A = !1, ce = 0, be = 0, Z, H, ue;
  const Y = (g) => g.trim().replace(/\s+/gu, " "), fe = (g) => Y(g).toLowerCase(), _e = J(() => d().length >= 50), he = J(() => o() || e(_e)), z = J(() => [...new Map([...a(), ...e(le)].filter((g) => (g == null ? void 0 : g.type) === "tag" && typeof g.id == "string" && typeof g.name == "string").map((g) => [g.id, g])).values()]), q = J(() => d().map((g) => e(z).find((ee) => ee.id === g)).filter(Boolean)), X = J(() => e(z).find((g) => fe(g.name) === fe(e(V)))), Ce = J(() => e(z).filter((g) => !d().includes(g.id) && fe(g.name).includes(fe(e(V)))).sort((g, ee) => fe(g.name) === fe(e(V)) ? -1 : fe(ee.name) === fe(e(V)) ? 1 : g.name.localeCompare(ee.name)).slice(0, 10)), Me = J(() => !!k() && !!Y(e(V)) && [...Y(e(V))].length <= 100 && !e(X) && !e(de)), Se = J(() => [...e(Ce).map((g) => ({ term: g })), ...e(Me) ? [{ create: !0 }] : []]), ze = J(() => e(ae) && !e(he) && !e(j) && e(Se).length > 0), p = J(() => e(ze) && e(Se)[e(K)] ? O + "-" + e(K) : void 0);
  function C() {
    clearTimeout(Z), ++ce, H == null || H.abort(), H = null, r(de, !1);
  }
  function P() {
    r(ae, !1), r(K, 0), C();
  }
  function D() {
    if (C(), !f() || e(he) || e(j) || !A) return;
    const g = ce, ee = Y(e(V)), Ue = new AbortController();
    H = Ue, r(de, !0), Z = setTimeout(async () => {
      try {
        const De = await f()(ee, { signal: Ue.signal });
        if (!A || g !== ce || o() || e(_e) || Ue.signal.aborted) return;
        r(le, Array.isArray(De) ? De : []), r(K, 0);
      } catch (De) {
        A && g === ce && !Ue.signal.aborted && r(B, De.message || "Could not find tags. Try again.", !0);
      } finally {
        A && g === ce && r(de, !1);
      }
    }, 200);
  }
  function $(g) {
    r(V, g, !0), r(ae, !0), r(K, 0), r(B, ""), r(le, []), D();
  }
  function Ee() {
    e(he) || e(j) || (r(ae, !0), r(K, 0), D());
  }
  async function Ye(g) {
    !A || e(he) || e(j) || d().includes(g.id) || (t.onadd(g), r(V, ""), r(B, ""), P(), await wt(), A && !o() && !e(_e) && (y != null && y.contains(document.activeElement)) && (M == null || M.focus()));
  }
  async function Ve() {
    if (!A || e(he) || e(j) || !e(Me)) return;
    const g = Y(e(V)), ee = ++be, Ue = new AbortController();
    ue = Ue, r(j, !0), r(B, ""), P();
    try {
      const De = await k()(g, { signal: Ue.signal });
      if (!A || ee !== be || o() || e(_e) || Ue.signal.aborted) return;
      if (!De || De.type !== "tag" || typeof De.id != "string" || typeof De.name != "string") throw new Error("The server returned an invalid tag. Try again.");
      d().includes(De.id) || t.onadd(De), r(V, "");
    } catch (De) {
      A && ee === be && !Ue.signal.aborted && (r(B, De.message || "Could not create this tag. Try again.", !0), r(ae, !!(y != null && y.contains(document.activeElement))));
    } finally {
      A && ee === be && (r(j, !1), ue = null, await wt(), !o() && !e(_e) && (y != null && y.contains(document.activeElement)) && (M == null || M.focus()));
    }
  }
  async function Ze(g) {
    var ee;
    o() || (t.onremove(g), await wt(), !(!A || o()) && (e(_e) ? (ee = y == null ? void 0 : y.querySelector(".tag-input-chip button:not(:disabled)")) == null || ee.focus() : M == null || M.focus()));
  }
  function we(g) {
    const ee = e(Se)[g];
    ee != null && ee.term ? Ye(ee.term) : ee != null && ee.create && Ve();
  }
  function qe(g) {
    if (!(g.isComposing || g.keyCode === 229 || g.ctrlKey || g.metaKey || g.altKey || g.shiftKey || e(he) || e(j))) {
      if (g.key === "Escape") {
        e(ae) && (g.preventDefault(), g.stopPropagation(), P());
        return;
      }
      if (g.key === "ArrowDown" || g.key === "ArrowUp") {
        if (!e(Se).length) return;
        g.preventDefault(), e(ae) ? r(K, (e(K) + (g.key === "ArrowDown" ? 1 : -1) + e(Se).length) % e(Se).length) : (r(ae, !0), r(K, g.key === "ArrowDown" ? 0 : e(Se).length - 1, !0));
      } else g.key === "Enter" && e(ae) && e(Se).length && (g.preventDefault(), we(Math.min(e(K), e(Se).length - 1)));
    }
  }
  function se(g) {
    y != null && y.contains(g.relatedTarget) || P();
  }
  $t(() => {
    e(he) && (P(), ++be, ue == null || ue.abort(), ue = null, r(j, !1));
  }), qa(() => (A = !0, () => {
    A = !1, C(), ++be, ue == null || ue.abort();
  }));
  var oe = Ai(), Ne = _(oe), me = s(Ne, 2);
  {
    var Le = (g) => {
      var ee = _i();
      It(ee, 21, () => e(q), (Ue) => Ue.id, (Ue, De) => {
        var ct = yi(), at = _(ct), ht = L(at, !0), ye = s(at);
        x(() => {
          S(ht, e(De).name), ye.disabled = o(), E(ye, "aria-label", "Remove tag " + e(De).name);
        }), R("click", ye, () => Ze(e(De).id)), u(Ue, ct);
      }), u(g, ee);
    };
    m(me, (g) => {
      e(q).length && g(Le);
    });
  }
  var xe = s(me, 2), N = _(xe);
  Je(N, (g) => M = g, () => M);
  var W = s(N, 2);
  {
    var Oe = (g) => {
      var ee = Si();
      It(ee, 21, () => e(Se), Bt, (Ue, De, ct) => {
        var at = xi();
        let ht;
        var ye = _(at);
        let b;
        var U = _(ye);
        {
          var ve = (F) => {
            var Fe = wi(), rt = We(Fe), pe = L(rt);
            x((ot) => S(pe, `Create tag “${ot ?? ""}”`), [() => Y(e(V))]), u(F, Fe);
          }, ge = (F) => {
            var Fe = ki(), rt = L(Fe, !0);
            x(() => S(rt, e(De).term.name)), u(F, Fe);
          };
          m(U, (F) => {
            e(De).create ? F(ve) : F(ge, -1);
          });
        }
        x(() => {
          E(at, "aria-selected", ct === e(K)), E(at, "id", O + "-" + ct), ht = Ct(at, 1, "", null, ht, { chosen: ct === e(K) }), b = Ct(ye, 1, "", null, b, { "tag-input-create": e(De).create });
        }), R("pointerdown", ye, (F) => F.preventDefault()), R("click", ye, () => we(ct)), u(Ue, at);
      }), x(() => E(ee, "id", O)), u(g, ee);
    };
    m(W, (g) => {
      e(ze) && g(Oe);
    });
  }
  var Be = s(xe, 2), Re = L(Be, !0), $e = s(Be, 2);
  {
    var kt = (g) => {
      var ee = Ti();
      u(g, ee);
    }, bt = (g) => {
      var ee = Ci();
      u(g, ee);
    }, it = (g) => {
      var ee = Ii(), Ue = L(ee, !0);
      x((De) => S(Ue, De), [() => e(X) && d().includes(e(X).id) ? "This tag is already selected." : "No matching tags."]), u(g, ee);
    }, vt = J(() => e(ae) && !e(Se).length && Y(e(V)));
    m($e, (g) => {
      e(j) ? g(kt) : e(de) ? g(bt, 1) : e(vt) && g(it, 2);
    });
  }
  var Rt = s($e, 2);
  {
    var xt = (g) => {
      var ee = Pi(), Ue = L(ee, !0);
      x(() => {
        E(ee, "id", G), S(Ue, e(B));
      }), u(g, ee);
    };
    m(Rt, (g) => {
      e(B) && g(xt);
    });
  }
  Je(oe, (g) => y = g, () => y), x(() => {
    E(Ne, "for", I), E(N, "id", I), E(N, "aria-expanded", e(ze)), E(N, "aria-controls", O), E(N, "aria-activedescendant", e(p)), E(N, "aria-describedby", w + (e(B) ? " " + G : "")), Lt(N, e(V)), N.disabled = e(he), N.readOnly = e(j), E(N, "aria-busy", e(j) || e(de)), E(Be, "id", w), S(Re, e(_e) ? "Remove a topic to add another. Up to 50 topics per post." : "Choose a tag or type a new name. Press Enter to add it.");
  }), R("focusout", oe, se), pa("focus", N, Ee), R("input", N, (g) => $(g.currentTarget.value)), R("keydown", N, qe), u(l, oe), Et();
}
Pt(["focusout", "click", "input", "keydown", "pointerdown"]);
var Ri = v('<label class="page-display-option"><input type="checkbox"/><span> </span></label>'), Di = v('<p class="microcopy">No categories yet. Create them in the workspace.</p>'), Ui = v('<div class="page-display-option"><span> </span><button class="text-link danger-text" type="button">Remove</button></div>'), Li = v('<fieldset><legend>Unavailable topics</legend> <p class="microcopy">These topics no longer exist. Remove them before saving.</p> <!></fieldset>'), Oi = v('<p class="microcopy" role="status"> </p>'), ji = v('<section class="settings-section taxonomy-settings"><p class="eyebrow">Organize</p> <fieldset><legend>Categories</legend> <!></fieldset> <!> <!> <!></section>'), Ni = v('<img class="featured-image-preview"/>'), Bi = v('<button class="text-link danger-text" type="button">Remove sharing image</button>'), zi = v('<!> <section class="settings-section seo-settings"><details><summary>Search &amp; sharing</summary> <div class="metadata-fields"><p class="microcopy">Leave these empty to use the document title and summary.</p> <label>Search title</label><input maxlength="200"/> <label>Search description</label><textarea rows="3" maxlength="500"></textarea> <div class="search-result-preview" aria-label="Search result preview"><strong> </strong><p> </p></div> <label>Sharing title</label><input maxlength="200"/> <label>Sharing description</label><textarea rows="3" maxlength="500"></textarea> <p class="metadata-label">Sharing image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Posts use their featured image when no sharing image is selected.</p> <label class="page-display-option"><input type="checkbox"/><span>Hide from search engines</span></label> <p class="microcopy">Adds noindex and excludes this document from the sitemap. This does not make it private.</p></div></details></section>', 1);
function qi(l, t) {
  const c = Vt();
  At(t, !0);
  let a = Te(t, "taxonomyIds", 19, () => []), d = Te(t, "terms", 19, () => []), o = Te(t, "excerpt", 3, ""), f = Te(t, "onTagSearch", 3, null), k = Te(t, "onTagCreate", 3, null), I = Te(t, "onterms", 3, () => {
  });
  const O = J(() => a().filter((P) => !d().some((D) => D.id === P)));
  function w(P, D) {
    t.onchange({ seo: { ...t.seo, [P]: D } });
  }
  function G(P, D) {
    const $ = D.currentTarget;
    if (t.locked || $.checked && (a().includes(P) || a().length >= 50)) {
      $.checked = a().includes(P);
      return;
    }
    t.onchange({ taxonomyIds: $.checked ? [...a(), P] : a().filter((Ee) => Ee !== P) });
  }
  var y = zi(), M = We(y);
  {
    var V = (P) => {
      var D = ji(), $ = s(_(D), 2), Ee = s(_($), 2);
      It(Ee, 17, () => d().filter((se) => se.type === "category"), Bt, (se, oe) => {
        var Ne = Ri(), me = _(Ne), Le = s(me), xe = L(Le, !0);
        x((N, W) => {
          Qt(me, N), me.disabled = W, S(xe, e(oe).name);
        }, [() => a().includes(e(oe).id), () => !a().includes(e(oe).id) && a().length >= 50]), R("change", me, (N) => G(e(oe).id, N)), u(se, Ne);
      }, (se) => {
        var oe = Di();
        u(se, oe);
      });
      var Ye = s($, 2);
      {
        let se = J(() => d().filter((oe) => oe.type === "tag"));
        Ei(Ye, { get terms() {
          return e(se);
        }, get selectedIds() {
          return a();
        }, get disabled() {
          return t.locked;
        }, get onsearch() {
          return f();
        }, get oncreate() {
          return k();
        }, onadd: (oe) => {
          t.locked || a().includes(oe.id) || a().length >= 50 || (I()([oe]), t.onchange({ taxonomyIds: [...a(), oe.id] }));
        }, onremove: (oe) => {
          t.locked || t.onchange({ taxonomyIds: a().filter((Ne) => Ne !== oe) });
        } });
      }
      var Ve = s(Ye, 2);
      {
        var Ze = (se) => {
          var oe = Li(), Ne = s(_(oe), 4);
          It(Ne, 17, () => e(O), Bt, (me, Le) => {
            var xe = Ui(), N = _(xe), W = L(N), Oe = s(N);
            x((Be, Re) => {
              S(W, `Topic ${Be ?? ""}`), Oe.disabled = t.locked, E(Oe, "aria-label", Re);
            }, [() => e(Le).slice(0, 8), () => "Remove unavailable topic " + e(Le).slice(0, 8)]), R("click", Oe, () => t.onchange({ taxonomyIds: a().filter((Be) => Be !== e(Le)) })), u(me, xe);
          }), x(() => oe.disabled = t.locked), u(se, oe);
        };
        m(Ve, (se) => {
          e(O).length && se(Ze);
        });
      }
      var we = s(Ve, 2);
      {
        var qe = (se) => {
          var oe = Oi(), Ne = L(oe);
          x(() => S(Ne, `${a().length ?? ""} terms selected. ${a().length > 50 ? "Choose up to 50 before saving." : "Remove one to choose another."}`)), u(se, oe);
        };
        m(we, (se) => {
          a().length >= 50 && se(qe);
        });
      }
      x(() => $.disabled = t.locked), u(P, D);
    };
    m(M, (P) => {
      t.isPost && P(V);
    });
  }
  var ae = s(M, 2), K = _(ae), le = s(_(K), 2), de = s(_(le), 2), j = s(de), B = s(j, 2), A = s(B), ce = s(A, 2), be = _(ce), Z = L(be, !0), H = s(be), ue = L(H, !0), Y = s(ce, 2), fe = s(Y), _e = s(fe, 2), he = s(_e), z = s(he, 4);
  {
    var q = (P) => {
      var D = Ni();
      x(() => {
        E(D, "src", t.seo.socialImage.src), E(D, "alt", t.seo.socialImage.alt || "");
      }), u(P, D);
    };
    m(z, (P) => {
      t.seo.socialImage && P(q);
    });
  }
  var X = s(z, 2), Ce = _(X), Me = L(Ce, !0), Se = s(Ce);
  {
    var ze = (P) => {
      var D = Bi();
      x(() => D.disabled = t.locked), R("click", D, () => w("socialImage", null)), u(P, D);
    };
    m(Se, (P) => {
      t.seo.socialImage && P(ze);
    });
  }
  var p = s(X, 4), C = _(p);
  x(() => {
    E(de, "for", c + "-seo-title"), E(j, "id", c + "-seo-title"), Lt(j, t.seo.title), j.disabled = t.locked, E(B, "for", c + "-description"), E(A, "id", c + "-description"), Lt(A, t.seo.description), A.disabled = t.locked, S(Z, t.seo.title || t.title || "Untitled"), S(ue, t.seo.description || o() || "Your page summary will appear here."), E(Y, "for", c + "-social-title"), E(fe, "id", c + "-social-title"), Lt(fe, t.seo.socialTitle), fe.disabled = t.locked, E(_e, "for", c + "-social-description"), E(he, "id", c + "-social-description"), Lt(he, t.seo.socialDescription), he.disabled = t.locked, Ce.disabled = t.locked, S(Me, t.seo.socialImage ? "Change sharing image" : "Choose sharing image"), Qt(C, t.seo.noIndex), C.disabled = t.locked;
  }), R("input", j, (P) => w("title", P.currentTarget.value)), R("input", A, (P) => w("description", P.currentTarget.value)), R("input", fe, (P) => w("socialTitle", P.currentTarget.value)), R("input", he, (P) => w("socialDescription", P.currentTarget.value)), R("click", Ce, function(...P) {
    var D;
    (D = t.onimage) == null || D.apply(this, P);
  }), R("change", C, (P) => w("noIndex", P.currentTarget.checked)), u(l, y), Et();
}
Pt(["change", "click", "input"]);
const Vr = /^[a-z][a-zA-Z0-9]{0,39}$/;
function dt(l) {
  if (!l || typeof l != "object" || Array.isArray(l)) return [];
  if (Object.hasOwn(l, "areas")) {
    if (Object.keys(l).length !== 1 || !l.areas || typeof l.areas != "object" || Array.isArray(l.areas) || Object.keys(l.areas).length > 8) return [];
    const t = {};
    for (const c of Object.keys(l.areas).sort()) {
      const a = qr(l.areas[c]);
      if (!Vr.test(c) || !a || a.area !== c) return [];
      t[c] = a;
    }
    return Object.keys(t).length ? { areas: t } : [];
  }
  return qr(l) || [];
}
function qr(l) {
  if (!l || typeof l != "object" || Array.isArray(l)) return null;
  const t = l.mode;
  if (t === "default" || !["none", "variation"].includes(t) || typeof l.theme != "string" || l.theme.length > 40 || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(l.theme) || typeof l.area != "string" || !Vr.test(l.area)) return null;
  const c = t === "variation" ? ["mode", "theme", "area", "variationId"] : ["mode", "theme", "area"];
  if (Object.keys(l).some((d) => !c.includes(d))) return null;
  const a = { mode: t, theme: l.theme, area: l.area };
  if (t === "variation") {
    if (typeof l.variationId != "string" || !/^[a-f0-9]{32}$/.test(l.variationId)) return null;
    a.variationId = l.variationId;
  }
  return a;
}
function Kr(l, t, c = !1) {
  const a = dt(l);
  if (Array.isArray(a)) return [];
  const d = [t.area, ...t.aliases || []];
  if (a.areas) {
    const o = d.find((f) => Object.hasOwn(a.areas, f));
    return o ? a.areas[o] : [];
  }
  return d.includes(a.area) || c ? a : [];
}
function Fi(l, t, c, a = !1) {
  const d = dt(l), o = dt(c);
  if (!a && !d.areas) return o;
  const f = Array.isArray(d) ? {} : d.areas ? { ...d.areas } : { [d.area]: d };
  for (const k of [t.area, ...t.aliases || []]) delete f[k];
  if (!Array.isArray(o)) {
    if (Object.keys(f).length >= 8) throw new RangeError("Remove unavailable overrides before adding another sidebar exception.");
    f[t.area] = { ...o, area: t.area };
  }
  return dt({ areas: f });
}
function Mi(l, t) {
  const c = dt(l);
  if (!c.areas) return [];
  const a = t.flatMap((d) => [d.area, ...d.aliases || []]);
  return Object.keys(c.areas).filter((d) => !a.includes(d));
}
function Jr(l, t = {}) {
  const c = dt(l);
  return Array.isArray(c) ? "default" : c.areas ? Jr(Kr(c, t), t) : !t.supported || c.theme !== t.theme || ![t.area, ...t.aliases || []].includes(c.area) ? "unavailable" : c.mode === "none" ? t.allowNone ? "none" : "unavailable" : t.allowVariations && (t.variations || []).some((a) => a.id === c.variationId) ? c.variationId : "unavailable";
}
var Vi = v('<h3 class="svelte-v8xtk7"> </h3>'), Ki = v('<span class="sidebar-override-badge svelte-v8xtk7"> </span>'), Ji = v('<option disabled="">Saved choice unavailable</option>'), Yi = v("<option>No sidebar</option>"), Gi = v("<option> </option>"), Hi = v(`<p class="sidebar-choice-warning svelte-v8xtk7" role="status">The saved sidebar choice is unavailable in this theme. The website follows the site default.
                        Choose another option or reset this page.</p>`), Wi = v('<button class="text-link sidebar-choice-reset svelte-v8xtk7" type="button"> </button>'), Zi = v('<p class="microcopy"> </p>'), Xi = v('<details class="sidebar-override svelte-v8xtk7"><summary class="svelte-v8xtk7"> <!></summary> <div class="sidebar-override-fields svelte-v8xtk7"><label> </label> <select class="svelte-v8xtk7"><option>Follow site default</option><!><!><!></select> <!> <p class="microcopy">An exception changes this page when published. Shared sidebars are still edited in Appearance.</p> <!> <!></div></details>'), Qi = v('<p class="microcopy">This theme uses its own layout and does not offer page sidebar overrides.</p>'), $i = v('<div class="sidebar-region svelte-v8xtk7"><!> <div class="sidebar-inheritance svelte-v8xtk7"><span class="sidebar-inheritance-label svelte-v8xtk7"> </span> <strong class="svelte-v8xtk7"> </strong> <p class="microcopy svelte-v8xtk7"><!></p></div> <!></div>');
function eo(l, t) {
  const c = Vt();
  At(t, !0);
  let a = Te(t, "value", 19, () => []), d = Te(t, "locked", 3, !1), o = Te(t, "loading", 3, !1), f = Te(t, "multiple", 3, !1);
  const k = c + "-sidebar", I = J(() => Jr(a(), t.options)), O = J(() => t.options.inheritedLabel || "Theme layout"), w = J(() => t.options.contextLabel || "Pages");
  let G = J(() => e(I) !== "default"), y = h(void 0);
  function M(z) {
    if (d() || o()) return;
    const q = z.currentTarget.value;
    if (q === "default") {
      V();
      return;
    }
    if (!t.options.supported) return;
    let X;
    if (q === "none" && t.options.allowNone) X = { mode: "none", theme: t.options.theme, area: t.options.area };
    else {
      const Ce = (t.options.variations || []).find((Me) => Me.id === q);
      t.options.allowVariations && Ce && (X = dt(Ce.choice));
    }
    (!X || t.onchange(X) === !1) && (z.currentTarget.value = e(I));
  }
  async function V() {
    var z;
    d() || o() || (t.onchange([]), r(G, !1), await wt(), (z = e(y)) == null || z.focus());
  }
  var ae = $i(), K = _(ae);
  {
    var le = (z) => {
      var q = Vi(), X = L(q, !0);
      x(() => S(X, t.options.label || "Sidebar")), u(z, q);
    };
    m(K, (z) => {
      f() && z(le);
    });
  }
  var de = s(K, 2), j = _(de), B = L(j, !0), A = s(j, 2), ce = L(A, !0), be = s(A, 2), Z = _(be);
  {
    var H = (z) => {
      var q = Xt();
      x((X) => S(q, `Follows the ${X ?? ""} default in Appearance. Published sidebar
                changes apply automatically.`), [() => e(w).toLowerCase()]), u(z, q);
    }, ue = (z) => {
      var q = Xt(`The saved page override is unavailable,
                so this page follows the site default.`);
      u(z, q);
    }, Y = (z) => {
      var q = Xt();
      x((X) => S(q, `The default for ${X ?? ""} is managed in Appearance.
                This page uses an override below.`), [() => e(w).toLowerCase()]), u(z, q);
    };
    m(Z, (z) => {
      e(I) === "default" ? z(H) : e(I) === "unavailable" ? z(ue, 1) : z(Y, -1);
    });
  }
  var fe = s(de, 2);
  {
    var _e = (z) => {
      var q = Xi(), X = _(q), Ce = _(X), Me = s(Ce);
      {
        var Se = (N) => {
          var W = Ki(), Oe = L(W, !0);
          x(() => S(Oe, e(I) === "unavailable" ? "Unavailable" : "Custom")), u(N, W);
        };
        m(Me, (N) => {
          e(I) !== "default" && N(Se);
        });
      }
      Je(X, (N) => r(y, N), () => e(y));
      var ze = s(X, 2), p = _(ze), C = L(p, !0), P = s(p, 2), D = _(P);
      D.value = D.__value = "default";
      var $ = s(D);
      {
        var Ee = (N) => {
          var W = Ji();
          W.value = W.__value = "unavailable", u(N, W);
        };
        m($, (N) => {
          e(I) === "unavailable" && N(Ee);
        });
      }
      var Ye = s($);
      {
        var Ve = (N) => {
          var W = Yi();
          W.value = W.__value = "none", u(N, W);
        };
        m(Ye, (N) => {
          t.options.supported && t.options.allowNone && N(Ve);
        });
      }
      var Ze = s(Ye);
      {
        var we = (N) => {
          var W = Mt(), Oe = We(W);
          It(Oe, 17, () => t.options.variations || [], Bt, (Be, Re) => {
            var $e = Gi(), kt = L($e, !0), bt = {};
            x(() => {
              S(kt, e(Re).name), bt !== (bt = e(Re).id) && ($e.value = ($e.__value = bt) ?? "");
            }), u(Be, $e);
          }), u(N, W);
        };
        m(Ze, (N) => {
          t.options.supported && t.options.allowVariations && N(we);
        });
      }
      var qe;
      ba(P);
      var se = s(P, 2);
      {
        var oe = (N) => {
          var W = Hi();
          u(N, W);
        };
        m(se, (N) => {
          e(I) === "unavailable" && N(oe);
        });
      }
      var Ne = s(se, 4);
      {
        var me = (N) => {
          var W = Wi(), Oe = L(W, !0);
          x(() => {
            W.disabled = d() || o(), S(Oe, f() ? "Reset this sidebar" : "Reset to site default");
          }), R("click", W, V), u(N, W);
        };
        m(Ne, (N) => {
          e(I) !== "default" && N(me);
        });
      }
      var Le = s(Ne, 2);
      {
        var xe = (N) => {
          var W = Zi(), Oe = L(W);
          x(() => S(Oe, `No reusable sidebars have been published for this ${f() ? "region" : "theme"} yet.`)), u(N, W);
        };
        m(Le, (N) => {
          t.options.supported && t.options.allowVariations && !(t.options.variations || []).length && N(xe);
        });
      }
      x(() => {
        S(Ce, f() ? "Override this sidebar" : "Override for this page"), E(p, "for", k), S(C, f() ? t.options.label : "This page's sidebar"), E(P, "id", k), P.disabled = d() || o(), qe !== (qe = e(I)) && (P.value = (P.__value = qe) ?? "", za(P, qe));
      }), R("change", P, M), Mr("open", "toggle", q, (N) => r(G, N), () => e(G)), u(z, q);
    }, he = (z) => {
      var q = Qi();
      u(z, q);
    };
    m(fe, (z) => {
      t.options.supported || e(I) !== "default" ? z(_e) : z(he, -1);
    });
  }
  x(() => {
    E(ae, "data-sidebar-region", t.options.area || "default"), S(B, e(I) === "default" ? f() ? "Site default" : "Sidebar" : "Site default sidebar"), S(ce, e(O));
  }), u(l, ae), Et();
}
Pt(["change", "click"]);
var to = v(`<div class="sidebar-choice-warning svelte-1pfn81n" role="status"><p class="svelte-1pfn81n">This page also has saved overrides for regions no longer offered by this theme. They are kept until you
                remove them.</p><button class="text-link svelte-1pfn81n" type="button">Remove unavailable overrides</button></div>`), ao = v('<button class="text-link sidebar-choice-reset-all svelte-1pfn81n" type="button">Reset all sidebars to site defaults</button>'), ro = v('<a class="text-link svelte-1pfn81n" target="_blank" rel="noopener noreferrer">Manage site sidebars <span aria-hidden="true">&#8599;</span></a>'), no = v('<button class="text-link svelte-1pfn81n" type="button"> </button>'), so = v('<p class="sidebar-choice-warning svelte-1pfn81n" role="alert"> </p>'), io = v('<section class="settings-section sidebar-selection svelte-1pfn81n"><p class="eyebrow">Site layout</p> <!> <!> <div class="sidebar-choice-actions svelte-1pfn81n"><!> <!> <!></div> <!></section>');
function oo(l, t) {
  At(t, !0);
  let c = Te(t, "value", 19, () => []), a = Te(t, "locked", 3, !1), d = h(void 0), o = h(ea(() => t.options));
  const f = J(() => {
    var p;
    return (p = e(o).regions) != null && p.length ? e(o).regions : [e(o)];
  }), k = J(() => e(f).length > 1), I = J(() => Mi(c(), e(f))), O = J(() => dt(c())), w = J(() => !Array.isArray(e(O))), G = J(() => e(w) && !e(O).areas && !e(f).some((p) => [p.area, ...p.aliases || []].includes(e(O).area)));
  let y = h(!1), M = h(""), V = !1, ae = 0, K = null, le;
  function de(p, C) {
    if (a() || e(y)) return !1;
    try {
      const P = e(G) && p === e(f)[0] ? [] : c(), D = Fi(P, p, C, e(k));
      return r(M, ""), t.onchange(D), !0;
    } catch (P) {
      return r(M, P.message || "This sidebar exception could not be changed.", !0), !1;
    }
  }
  async function j() {
    var p, C;
    await wt(), (C = (p = e(d)) == null ? void 0 : p.querySelector("summary, .sidebar-choice-actions a, .sidebar-choice-actions button")) == null || C.focus();
  }
  function B() {
    a() || e(y) || (r(M, ""), t.onchange([]), j());
  }
  function A() {
    if (a() || e(y) || !e(O).areas) return;
    const p = Object.fromEntries(Object.entries(e(O).areas).filter(([C]) => !e(I).includes(C)));
    r(M, ""), t.onchange(dt({ areas: p })), j();
  }
  function ce(p) {
    return p && typeof p == "object" && !Array.isArray(p) && typeof p.supported == "boolean" && typeof p.theme == "string" && (p.area === null || typeof p.area == "string") && (p.label === void 0 || typeof p.label == "string") && (p.aliases === void 0 || Array.isArray(p.aliases) && p.aliases.every((C) => typeof C == "string")) && (p.contextLabel === void 0 || typeof p.contextLabel == "string") && (p.inheritedLabel === void 0 || typeof p.inheritedLabel == "string") && (p.inheritedMode === void 0 || ["theme", "none", "area", "variation"].includes(p.inheritedMode)) && typeof p.allowNone == "boolean" && typeof p.allowVariations == "boolean" && Array.isArray(p.variations) && p.variations.every((C) => C && typeof C == "object" && !Array.isArray(C) && typeof C.id == "string" && /^[a-f0-9]{32}$/.test(C.id) && typeof C.name == "string" && dt(C.choice).variationId === C.id && C.choice.theme === p.theme && [p.area, ...p.aliases || []].includes(C.choice.area));
  }
  function be(p) {
    return ce(p) && (p.manageUrl === null || p.manageUrl === void 0 || typeof p.manageUrl == "string") && typeof p.refreshUrl == "string" && (p.regions === void 0 || Array.isArray(p.regions) && p.regions.length <= 8 && p.regions.every((C) => ce(C) && C.theme === p.theme && typeof C.area == "string" && /^[a-z][a-zA-Z0-9]{0,39}$/.test(C.area)) && new Set(p.regions.map((C) => C.area)).size === p.regions.length);
  }
  async function Z() {
    if (!V || a() || e(y) || !e(o).refreshUrl) return;
    const p = ++ae;
    K = new AbortController();
    const C = K;
    r(y, !0), r(M, ""), le = setTimeout(() => C.abort(), 1e4);
    try {
      if (new URL(e(o).refreshUrl, window.location.href).origin !== window.location.origin) throw new Error("Sidebar choices must be refreshed from this site.");
      const D = await fetch(e(o).refreshUrl, { credentials: "same-origin", headers: { Accept: "application/json" }, signal: C.signal }), $ = await D.json().catch(() => null);
      if (!V || p !== ae) return;
      if (!D.ok || D.redirected) throw new Error("Sidebar choices could not be refreshed. Check your session and try again.");
      if (!be($)) throw new Error("Sidebar choices could not be read. Try refreshing them again.");
      r(o, $);
    } catch (P) {
      V && p === ae && r(M, P.name === "AbortError" ? "Refreshing sidebar choices took too long. Try again." : P.message || "Sidebar choices could not be refreshed. Try again.", !0);
    } finally {
      clearTimeout(le), V && p === ae && (r(y, !1), K = null);
    }
  }
  qa(() => {
    V = !0;
    const p = () => {
      Z();
    };
    return window.addEventListener("focus", p), () => {
      V = !1, ++ae, clearTimeout(le), K == null || K.abort(), window.removeEventListener("focus", p);
    };
  });
  var H = io(), ue = s(_(H), 2);
  It(ue, 19, () => e(f), (p) => p.area || "default", (p, C, P) => {
    {
      let D = J(() => Kr(c(), e(C), e(P) === 0 && e(G)));
      eo(p, { get value() {
        return e(D);
      }, get options() {
        return e(C);
      }, get locked() {
        return a();
      }, get loading() {
        return e(y);
      }, get multiple() {
        return e(k);
      }, onchange: ($) => de(e(C), $) });
    }
  });
  var Y = s(ue, 2);
  {
    var fe = (p) => {
      var C = to(), P = s(_(C));
      x(() => P.disabled = a() || e(y)), R("click", P, A), u(p, C);
    };
    m(Y, (p) => {
      e(I).length && p(fe);
    });
  }
  var _e = s(Y, 2), he = _(_e);
  {
    var z = (p) => {
      var C = ao();
      x(() => C.disabled = a() || e(y)), R("click", C, B), u(p, C);
    };
    m(he, (p) => {
      (e(k) || e(I).length) && e(w) && p(z);
    });
  }
  var q = s(he, 2);
  {
    var X = (p) => {
      var C = ro();
      x(() => {
        E(C, "href", e(o).manageUrl), E(C, "aria-disabled", a() || e(y));
      }), R("click", C, (P) => {
        (a() || e(y)) && P.preventDefault();
      }), u(p, C);
    };
    m(q, (p) => {
      e(o).supported && e(o).manageUrl && p(X);
    });
  }
  var Ce = s(q, 2);
  {
    var Me = (p) => {
      var C = no(), P = L(C, !0);
      x(() => {
        C.disabled = a() || e(y), S(P, e(y) ? "Refreshing…" : "Refresh choices");
      }), R("click", C, Z), u(p, C);
    };
    m(Ce, (p) => {
      e(o).refreshUrl && p(Me);
    });
  }
  var Se = s(_e, 2);
  {
    var ze = (p) => {
      var C = so(), P = L(C, !0);
      x(() => S(P, e(M))), u(p, C);
    };
    m(Se, (p) => {
      e(M) && p(ze);
    });
  }
  Je(H, (p) => r(d, p), () => e(d)), x(() => {
    E(H, "aria-label", e(k) ? "Page sidebars" : "Page sidebar"), E(H, "aria-busy", e(y));
  }), u(l, H), Et();
}
Pt(["click"]);
function lo(l) {
  if (!l.tagsUrl) return null;
  function t(a) {
    return a && /^[a-f0-9]{32}$/.test(a.id) && a.type === "tag" && typeof a.name == "string" && typeof a.slug == "string";
  }
  async function c(a, d) {
    const o = await fetch(a, { credentials: "same-origin", ...d, headers: { Accept: "application/json", ...d == null ? void 0 : d.headers } }).catch((k) => {
      throw k.name === "AbortError" ? k : new Error("Could not reach the tag library. Check your connection and try again.");
    }), f = await o.json().catch(() => ({}));
    if (!o.ok || o.redirected)
      throw o.redirected || [401, 403].includes(o.status) ? new Error("Your session may have expired. Sign in again before creating tags.") : new Error(f.message || f.detail || "Could not update tags. Try again.");
    return f;
  }
  return { async search(a, { signal: d } = {}) {
    const o = new URL(l.tagsUrl, window.location.origin);
    o.searchParams.set("search", a), o.searchParams.set("limit", "10");
    const f = await c(o, { signal: d });
    if (!Array.isArray(f.items) || !f.items.every(t)) throw new Error("The tag library returned an invalid response. Try again.");
    return f.items;
  }, async create(a, { signal: d } = {}) {
    const o = await c(l.tagsUrl, { method: "POST", signal: d, headers: { "Content-Type": "application/json", "X-CSRF-Token": l.csrf }, body: JSON.stringify({ name: a }) });
    if (!t(o)) throw new Error("The tag library returned an invalid response. Try again.");
    return o;
  } };
}
function da(l) {
  const t = { title: "", description: "", socialTitle: "", socialDescription: "", socialImage: null, noIndex: !1 };
  if (!l || typeof l != "object" || Array.isArray(l)) return t;
  for (const a of ["title", "description", "socialTitle", "socialDescription"]) typeof l[a] == "string" && (t[a] = l[a]);
  t.noIndex = l.noIndex === !0;
  const c = l.socialImage;
  return t.socialImage = c && typeof c == "object" && !Array.isArray(c) && Fa(c.src) && typeof c.alt == "string" ? { ...c } : null, t;
}
function va(l) {
  return Array.isArray(l) ? [...new Set(l.filter((t) => typeof t == "string" && /^[a-f0-9]{32}$/.test(t)))] : [];
}
const fa = { name: "blog.posts", maxInstances: 10, defaultsForDocument({ document: l }) {
  let t = !1;
  return l.descendants((c) => {
    c.type.name === "dynamicBlock" && c.attrs.name === "blog.posts" && (t = !0);
  }), { showPagination: !t };
}, validateInstances: (l) => l.filter((t) => t.showPagination !== !1).length <= 1, help: "One feed can show pagination. Turn it off on the others to show a fixed selection.", label: "Blog posts", glyph: "▦", description: "A live list or grid of published posts", keywords: "blog posts feed query grid cards articles list", defaults: { layout: "grid", cardLayout: "theme", columns: 3, pageSize: 9, showPagination: !0, showImage: !0, showExcerpt: !0, showDate: !0 }, fields: [{ key: "layout", label: "Layout", type: "select", options: [{ value: "grid", label: "Grid" }, { value: "list", label: "List" }] }, { key: "cardLayout", label: "Card layout", type: "select", options: [{ value: "theme", label: "Theme default" }, { value: "equal", label: "Equal cards" }] }, { key: "columns", label: "Columns", type: "select", options: [{ value: 2, label: "Two" }, { value: 3, label: "Three" }] }, { key: "pageSize", label: "Posts to show", type: "number", min: 1, max: 24 }, { key: "showPagination", label: "Show pagination", type: "checkbox" }, { key: "showImage", label: "Show featured images", type: "checkbox" }, { key: "showExcerpt", label: "Show excerpts", type: "checkbox" }, { key: "showDate", label: "Show publication dates", type: "checkbox" }], renderPreview({ node: l, document: t }) {
  const c = { ...fa.defaults, ...l.attrs.settings }, a = t.createElement("div");
  a.className = "blog-feed-editor-preview", a.dataset.layout = c.layout, a.style.setProperty("--feed-columns", String(c.columns)), a.setAttribute("aria-label", "Example post cards");
  const d = c.layout === "list" ? Math.min(3, c.pageSize) : Math.min(c.columns, c.pageSize);
  for (let f = 0; f < d; f++) {
    const k = t.createElement("div");
    if (k.className = "blog-feed-example-card", c.showImage) {
      const w = t.createElement("span");
      w.className = "blog-feed-example-image", w.textContent = "▧", w.setAttribute("aria-hidden", "true"), k.append(w);
    }
    const I = t.createElement("div");
    if (c.showDate) {
      const w = t.createElement("span");
      w.className = "blog-feed-example-date", w.textContent = "Publication date", I.append(w);
    }
    const O = t.createElement("strong");
    if (O.textContent = "Post title", I.append(O), c.showExcerpt) {
      const w = t.createElement("span");
      w.className = "blog-feed-example-excerpt", w.textContent = "A short introduction to the story.", I.append(w);
    }
    k.append(I), a.append(k);
  }
  const o = t.createElement("p");
  return o.className = "blog-feed-example-note", o.textContent = "Example layout · Preview shows your live published posts.", c.cardLayout === "equal" && (o.textContent += " Equal cards; theme styling is shown in Preview."), c.showPagination || (o.textContent += ` Limited to the latest ${c.pageSize} ${c.pageSize === 1 ? "post" : "posts"}; pagination is off.`), a.append(o), a;
} };
function co(l = []) {
  return { ...fa, defaults: { ...fa.defaults, categoryId: null, tagId: null }, fields: [...fa.fields, ...["category", "tag"].map((t) => ({ key: t + "Id", label: t === "category" ? "Category filter" : "Tag filter", type: "select", options: [{ value: null, label: "All " + (t === "category" ? "categories" : "tags") }, ...l.filter((c) => c.type === t).map((c) => ({ value: c.id, label: c.name }))] }))] };
}
function uo(l = {}) {
  const t = co(l.taxonomyTerms || []);
  return (Array.isArray(l.customBlocks) ? l.customBlocks : [t]).filter((a) => l.contentType !== "post" || a.name !== "blog.posts").map((a) => {
    if (a.name === "blog.posts") {
      const d = new Map(t.fields.map((o) => [o.key, o]));
      for (const o of a.fields || []) d.set(o.key, o);
      return { ...a, defaults: { ...t.defaults, ...a.defaults }, fields: [...d.values()], defaultsForDocument: t.defaultsForDocument, validateInstances: t.validateInstances, renderPreview: t.renderPreview };
    }
    return { ...a, renderPreview: ({ document: d }) => {
      const o = d.createElement("div"), f = d.createElement("p");
      f.textContent = a.description || "Live content supplied by an installed plugin.";
      const k = d.createElement("p");
      return k.className = "dynamic-block-help", k.textContent = "Open Preview to see this block on your page.", o.append(f, k), o;
    } };
  });
}
class vo {
  constructor({ read: t, send: c, version: a, unsaved: d = !1, onSaving: o = () => {
  }, onSaved: f = () => {
  }, onError: k = () => {
  } }) {
    Object.assign(this, { read: t, send: c, version: a, onSaving: o, onSaved: f, onError: k }), this.saved = d ? null : JSON.stringify(t()), this.running = null, this.blocked = !1;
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
      const t = structuredClone(this.read()), c = JSON.stringify(t);
      this.onSaving();
      try {
        const a = await this.send({ ...t, version: this.version });
        this.version = a.version, this.saved = c, this.onSaved(a, t);
      } catch (a) {
        throw (a.status === 409 || a.status === 404) && (this.blocked = !0), this.onError(a), a;
      }
    }
  }
}
const Fr = (l) => l + ":copy:";
function fo() {
  let l = null;
  const t = (a) => !!(a != null && a.key) && localStorage.getItem(a.key) === a.raw;
  function c(a) {
    t(a) && localStorage.removeItem(a.key), a === l && (l = null);
  }
  return { list(a, d) {
    const o = Array.from({ length: localStorage.length }, (k, I) => localStorage.key(I)), f = [];
    for (const k of o) {
      if (!k || ![a, d].some((O) => k === O || k.startsWith(Fr(O)))) continue;
      const I = localStorage.getItem(k);
      if (I)
        try {
          const O = JSON.parse(I);
          O && typeof O == "object" && f.push({ ...O, key: k, raw: I });
        } catch {
        }
    }
    return f.sort((k, I) => (Date.parse(I.time) || 0) - (Date.parse(k.time) || 0));
  }, save(a, d) {
    const o = JSON.stringify(d);
    if ((l == null ? void 0 : l.scope) === a && l.serialized === o && t(l)) return;
    const f = Array.from(crypto.getRandomValues(new Uint32Array(4)), (w) => w.toString(16).padStart(8, "0")).join(""), k = { scope: a, serialized: o, key: Fr(a) + f, raw: JSON.stringify({ ...d, time: (/* @__PURE__ */ new Date()).toISOString() }) }, { key: I } = k;
    localStorage.setItem(I, k.raw);
    const O = l;
    l = k, c(O);
  }, clear() {
    c(l);
  }, discard: c, has: t, release() {
    const a = l;
    return l = null, a ? { ...JSON.parse(a.raw), key: a.key, raw: a.raw } : null;
  } };
}
function go(l, { pageId: t, savedVersion: c, isPost: a, page: d }) {
  var k;
  const { draft: o } = l;
  if (typeof l.id != "string" || !/^[a-f0-9]{32}$/.test(l.id) || c > 0 && l.id !== t || ((k = o == null ? void 0 : o.document) == null ? void 0 : k.version) !== 1 || typeof o.title != "string" || typeof o.slug != "string" || o.showTitle !== void 0 && typeof o.showTitle != "boolean" || o.showDate !== void 0 && typeof o.showDate != "boolean" || a && o.excerpt !== void 0 && typeof o.excerpt != "string" || a && o.featuredImage != null && (typeof o.featuredImage != "object" || Array.isArray(o.featuredImage) || !Fa(o.featuredImage.src) || typeof o.featuredImage.alt != "string"))
    return null;
  const f = { title: o.title, slug: o.slug, document: o.document, showTitle: o.showTitle ?? !0, showDate: o.showDate ?? !0, seo: da(o.seo ?? d.seo), ...a ? { excerpt: o.excerpt ?? "", featuredImage: o.featuredImage ?? null, taxonomyIds: va(o.taxonomyIds ?? d.taxonomyIds), reading: o.reading ?? d.reading ?? { seriesId: null, showToc: !1 } } : { sidebar: dt(o.sidebar ?? d.sidebar) } };
  return { ...l, draft: f };
}
const po = "Could not reach the server. Your writing is still in this tab. Check your connection and retry.", bo = "Your session may have expired. Keep this tab open and sign in again in another tab.";
function ho({ csrf: l, contentLabel: t, pageId: c, fetch: a = (...d) => fetch(...d) }) {
  async function d(k, I, O, w = "Could not save. Check your connection and try again.") {
    const G = await a(k, { method: I, credentials: "same-origin", headers: { "Content-Type": "application/json", Accept: "application/json", "X-CSRF-Token": l }, body: O === void 0 ? void 0 : JSON.stringify(O) }).catch(() => {
      throw new Error(po);
    }), y = await G.json().catch(() => null);
    if (!G.ok || G.redirected) {
      const M = G.redirected || G.status === 401 || G.status === 403 ? bo : (y == null ? void 0 : y.message) || (y == null ? void 0 : y.detail) || w;
      throw Object.assign(new Error(M), { status: G.status, draftChanged: (y == null ? void 0 : y.draftChanged) === !0, scheduleConflict: (y == null ? void 0 : y.code) === "schedule_conflict", schedule: (y == null ? void 0 : y.schedule) ?? null });
    }
    return y;
  }
  async function o(k, I, O) {
    const w = await d(k, I, O);
    if (!w || typeof w != "object" || Array.isArray(w))
      throw new Error("The server returned unreadable settings. Please retry.");
    return w;
  }
  async function f(k, I, O) {
    const w = await d(k, I, O);
    if (!mo(w, c()))
      throw new Error("The server returned an unreadable " + t + " response. Your writing is still in this tab. Please retry.");
    return w;
  }
  return { json: d, metadata: o, draft: f };
}
function mo(l, t) {
  return !!l && !Array.isArray(l) && l.id === t && Number.isSafeInteger(l.version) && l.version >= 1 && typeof l.title == "string" && typeof l.slug == "string" && ["draft", "published"].includes(l.status) && typeof l.hasUnpublishedChanges == "boolean" && (l.publishedSlug === null || typeof l.publishedSlug == "string");
}
const Yr = "cms89.editor.settings";
function yo() {
  try {
    return globalThis.localStorage.getItem(Yr) !== "hidden";
  } catch {
    return !0;
  }
}
function Ba(l) {
  try {
    globalThis.localStorage.setItem(Yr, l ? "shown" : "hidden");
  } catch {
  }
}
var _o = v('<button type="button" class="button button-secondary button-small">Exit focus</button>'), wo = v('<a class="back-link"><span aria-hidden="true">←</span> </a>'), ko = v('<button type="button" class="text-link editor-menu-link"> </button>'), xo = v('<a class="text-link editor-menu-link">Add to site menu</a>'), So = v('<button type="button" class="button button-secondary button-small"> </button>'), To = v("<a>History</a>"), Co = v('<a target="_blank" rel="noopener noreferrer"> </a>'), Io = v('<button type="button">Focus</button>'), Po = v('<details class="editor-actions-menu publish-options"><summary class="button button-small" aria-label="More publishing options"><span aria-hidden="true">▾</span></summary> <div class="editor-actions-menu-items"><button type="button"> </button> <button type="button">Share a preview link</button></div></details>'), Ao = v('<div><button type="button" class="button button-small"> </button> <!></div>'), Eo = v('<a class="button button-small" target="_blank" rel="noopener noreferrer"> </a>'), Ro = v('<section class="editor-home-setup svelte-19qm393" aria-label="Homepage setup"><p class="svelte-19qm393">Visitors see a holding page at your site address. Choose this page as your homepage in Homepage & menu.</p> <a class="button button-secondary button-small">Use as homepage</a></section>'), Do = v('<button type="button" class="button button-secondary button-small">Retry save</button>'), Uo = v("<a>Reload latest version</a>"), Lo = v('<div><!><button type="button" class="button button-secondary button-small">Download local copy</button><!></div>'), Oo = v('<div class="editor-error" role="alert"><strong> </strong><p> </p> <!></div>'), jo = v('<p class="editor-error">Browser recovery is unavailable. Keep this tab open until the draft is saved.</p>'), No = v('<p class="settings-note" role="status">Editorial review is unavailable for this draft.</p>'), Bo = v('<div class="document-kicker"><span class="status-dot"></span> </div> <label class="sr-only"> </label> <textarea class="document-title" rows="1" maxlength="200"></textarea>', 1), zo = v('<div class="writing-footer"><span> <span>·</span> </span><button class="text-link" type="button"> </button></div>'), qo = v('<button type="button">☷</button>'), Fo = v('<p class="settings-note">There are unpublished changes.</p>'), Mo = v('<p class="microcopy">This page has a fixed address. You can choose it as your homepage in Homepage & menu.</p>'), Vo = v('<p class="microcopy">Publishing a new URL keeps old links working.</p>'), Ko = v('<img class="featured-image-preview"/> <label>Alternative text</label> <input class="featured-image-alt" maxlength="500" placeholder="Describe the image, or leave empty for decoration"/>', 1), Jo = v('<button class="text-link danger-text" type="button">Remove featured image</button>'), Yo = v(`<section class="settings-section featured-image-settings"><p class="eyebrow">Featured image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Used as the post header and its thumbnail in blog cards. Choose an existing library image
                            or upload one to reuse.</p></section> <section class="settings-section"><label>Excerpt</label> <textarea class="post-excerpt" rows="4" maxlength="500" placeholder="A short introduction to your post"></textarea> <p class="microcopy">Shown in the blog listing. Leave it empty to use a short summary of your content.</p></section>`, 1), Go = v('<button type="button"> </button>'), Ho = v('<nav aria-label="Document outline"></nav>'), Wo = v('<p class="microcopy">Headings will appear here as your page takes shape.</p>'), Zo = v('<button class="text-link danger-text unpublish-button" type="button"> </button>'), Xo = v('<aside class="writing-settings" tabindex="-1"><section class="settings-section"><div class="writing-settings-heading"><h2> </h2> <button type="button" class="button button-secondary button-small">Close settings</button></div> <span><span class="status-dot"></span> </span> <!> <label> </label><div class="document-slug"><span> </span><input maxlength="160"/></div> <!> <p class="microcopy">Saving keeps changes in your draft. Publishing updates the website.</p></section> <!> <!> <!> <!> <section class="settings-section"><p class="eyebrow">Display</p> <label class="page-display-option"><input type="checkbox"/><span> </span></label> <label class="page-display-option"><input type="checkbox"/><span>Show publication date</span></label> <p class="microcopy"> </p></section> <!> <section class="settings-section"><p class="eyebrow"> </p> <!></section> <section class="settings-section writing-shortcuts"><p class="eyebrow">A little help</p><p><kbd>/</kbd> Insert a block</p><p><kbd>:</kbd> Add an emoji</p><p><kbd>Ctrl / ⌘ B</kbd> Make it bold</p><p><kbd>Ctrl / ⌘ Z</kbd> Undo a change</p><p><kbd>Ctrl / ⌘ S</kbd> Save draft</p></section> <!></aside>'), Qo = v('<p role="status">Preparing your preview…</p>'), $o = v('<div><p role="alert"> </p><button class="button button-secondary button-small" type="button">Retry preview</button></div>'), el = v('<iframe sandbox="allow-same-origin"></iframe>'), tl = v('<div class="preview-frame-wrap"><!></div>'), al = v('<div><div class="editor-topbar"><div class="editor-context"><!> <span role="status"><span class="status-dot"></span> </span> <!> <!></div> <div class="editor-top-actions"><button type="button" class="button button-secondary button-small">Save draft</button> <button type="button" class="button button-secondary button-small">Preview</button> <!> <details class="editor-actions-menu"><summary class="button button-secondary button-small" aria-label="More editor actions">More <span aria-hidden="true">⋯</span></summary> <div class="editor-actions-menu-items"><button type="button">Document settings</button> <!> <!> <!></div></details> <!></div></div> <!> <!> <!> <!> <!> <div><!> <!></div> <!> <!> <!> <!> <dialog class="rich-preview-dialog"><div class="rich-preview-toolbar"><div><strong> </strong><small>Draft content · only visible to you</small></div><div class="preview-size-controls"><button type="button">Desktop</button><button type="button">Mobile</button></div><button type="button" class="icon-button" aria-label="Close preview">×</button></div> <!></dialog> <!></div>');
function dl(l, t) {
  const c = Vt();
  At(t, !0);
  const a = ea(() => t.config), d = a.contentType === "post", o = !!a.page.routeKey, f = d ? "post" : "page", k = d ? "Post" : "Page", I = ps(a), O = a.galleryItemUrl ? (n, i) => I.gallery(n, i) : null, w = lo(a);
  let G = h(a.taxonomyTerms || []), y = h(0);
  const M = uo(a);
  let V;
  const ae = c + "-title", K = c + "-slug", le = c + "-excerpt";
  let de = h(ft(a.page.title)), j = h(ft(a.page.slug)), B = h(ft(a.page.excerpt ?? "")), A = h(a.page.featuredImage ?? null), ce = h(!1), be = h(!1), Z = h(da(a.page.seo)), H = h(dt(a.page.sidebar)), ue = h(va(a.page.taxonomyIds)), Y = h(a.page.reading || { seriesId: null, showToc: !1 }), fe = h(ft(a.page.showTitle ?? !0)), _e = h(ft(a.page.showDate ?? !0)), he = h(a.page.document), z = h(ft(a.page.status)), q = h(ft(a.homepageSetupUrl ?? null)), X = h({ id: a.page.id, schedule: a.initialSchedule ?? null }), Ce = h(0), Me = h(!1), Se = h(null), ze = h(void 0), p = h(null), C = h(null), P = h(null), D = h(null), $ = h(null), Ee = h(!1), Ye = h(null), Ve = h(ft(a.page.publishedSlug)), Ze = h(ft(a.page.hasUnpublishedChanges)), we = h(ft(a.page.version)), qe = h(""), se = h(!1), oe = h(!1), Ne = h(!1), me = h(!1), Le = h(""), xe = h(null), N = h([]), W = h(null), Oe = h(!1), Be = h(!0), Re = h(!1), $e, kt, bt = h(null), it = h(ft(yo())), vt = h(!1), Rt = h([]), xt = h(0), g = h(null), ee = h(null), Ue = h(!1), De = h(""), ct = h(""), at = h("desktop"), ht = h(!1), ye = h(null), b, U = h(null), ve, ge, F, Fe, rt = !1, pe = h(ft(a.page.id)), ot = J(() => {
    var n;
    return ((n = e(X)) == null ? void 0 : n.id) === e(pe) ? e(X).schedule : null;
  }), Ut = J(() => {
    var n;
    return { scheduled: e(z) === "published" ? "Published · update scheduled" : "Scheduled", paused: "Schedule paused", failed: "Schedule failed", processing: "Publishing scheduled draft" }[(n = e(ot)) == null ? void 0 : n.status];
  }), zt = J(() => a.reviewUrl && e(Ye) !== e(pe));
  const ut = a.listLabel || (d ? "Posts" : "Pages"), mt = J(() => e(z) === "published" && e(Ve) ? (a.publicBase || "/") + (a.isHomepage ? "" : e(Ve)) : null), Kt = J(() => e(qe) || (e(we) === 0 ? "New draft" : e(z) !== "published" ? "Draft saved" : e(Ze) ? "Draft saved · Live version unchanged" : "Live version up to date")), Jt = J(() => e(z) !== "published" || e(Ze) || e(se) || !!e(ot)), ta = J(() => {
    var n;
    return (n = a.menuSetupUrl) == null ? void 0 : n.replace(a.page.id, e(pe));
  }), Dt = fo(), aa = a.recoveryKey.slice(0, a.recoveryKey.lastIndexOf(":") + 1), ra = aa + "new", Yt = () => e(we) > 0 ? aa + e(pe) : a.recoveryKey;
  let Ot = a.page.version === 0, Ie = !1;
  const Ke = () => ({ title: e(de), slug: e(j), document: e(he), showTitle: e(fe), showDate: e(_e), seo: e(Z), ...d ? { excerpt: e(B), featuredImage: e(A), taxonomyIds: e(ue), reading: e(Y) } : { sidebar: e(H) } }), jt = (n = "") => a.saveUrl.replace(a.page.id, e(pe)) + n, Ma = () => a.editUrl.replace(a.page.id, e(pe)), Pe = J(() => e(Ne) || e(Me) || !!e(xe));
  function Gr() {
    const n = new URL(a.historyUrl.replace(a.page.id, e(pe)), window.location.href);
    return (window.location.hash === "#publication" || e(vt)) && n.searchParams.set("back[panel]", "publication"), n.pathname + n.search;
  }
  function Hr() {
    b && (b.style.height = "auto", b.style.height = b.scrollHeight + "px");
  }
  $t(() => {
    e(de), requestAnimationFrame(Hr);
  });
  const ha = ho({ csrf: a.csrf, contentLabel: f, pageId: () => e(pe) }), Wr = ha.json, ma = ha.metadata, ya = ha.draft;
  function _a() {
    var i, T;
    const n = Ke();
    try {
      const Q = (i = e(W)) == null ? void 0 : i.source;
      return Q && JSON.stringify(n) === JSON.stringify(Q.draft) && Dt.has(Q) ? (Dt.clear(), !0) : (Dt.save(Yt(), { id: e(pe), version: ((T = e(W)) == null ? void 0 : T.version) ?? (F == null ? void 0 : F.version) ?? e(we), draft: n }), !0);
    } catch {
      return r(Be, !1), !1;
    }
  }
  function Va() {
    try {
      Dt.clear();
    } catch {
      r(Be, !1);
    }
  }
  function wa(n) {
    try {
      Dt.discard(n);
    } catch {
      r(Be, !1);
    }
  }
  function ka() {
    if (e(we) === 0) return;
    const n = new URL(Ma(), window.location.href);
    n.hash = window.location.hash, n.href !== window.location.href && history.replaceState(history.state, "", n), window.document.title = "Edit " + f + " · CMS89";
    const i = window.document.querySelector('.breadcrumbs [aria-current="page"]');
    i && (i.textContent = "Edit " + f);
  }
  function lt() {
    !F || e(xe) || (r(se, F.dirty, !0), e(se) ? (_a(), r(qe, e(W) ? "Reviewing local draft · autosave paused" : "Unsaved changes", !0), clearTimeout(Fe), !e(me) && !e(W) && (Fe = setTimeout(() => St().catch(() => {
    }), 1100))) : (r(W, null), Va(), r(qe, "")));
  }
  async function St() {
    if (clearTimeout(Fe), !(!F || e(xe)))
      return F.flush();
  }
  async function Zr(n) {
    if (n.defaultPrevented || n.button !== 0 || n.ctrlKey || n.metaKey || n.shiftKey || n.altKey) return;
    if (rt) {
      n.preventDefault();
      return;
    }
    if (!F || !F.dirty && !F.running || e(Pe) || e(me) || e(W) || e(y)) return;
    n.preventDefault();
    const i = n.currentTarget.href;
    rt = !0;
    try {
      await St(), Ie || window.location.assign(i);
    } catch {
    } finally {
      rt = !1;
    }
  }
  async function Xr(n, i) {
    ca(y);
    try {
      return await w.create(n, i);
    } finally {
      ca(y, -1);
    }
  }
  function Qr(n) {
    return new Intl.DateTimeFormat(void 0, { timeZone: a.publishingTimezone || "UTC", dateStyle: "medium", timeStyle: "short" }).format(new Date(n));
  }
  function xa(n) {
    r(X, { id: e(pe), schedule: n });
  }
  async function Ka(n, i = "") {
    r(Se, { schedule: n, message: i }), await wt(), e(ze).open || e(ze).showModal();
  }
  function $r() {
    e(ot) ? Ka(e(ot)) : Sa();
  }
  function en() {
    var i;
    const n = (i = e(Se)) == null ? void 0 : i.schedule.revision;
    e(ze).close(), Sa("publish", n);
  }
  async function Sa(n = "publish", i = null) {
    var Q, re, Ae;
    if (e(Pe) || e(W) || e(me) || e(y)) return;
    const T = window.document.activeElement === e(p);
    r(Ne, !0), (Q = e(ye)) == null || Q.setEditable(!1, !1), r(Le, "");
    try {
      if (await St(), F.version === 0) throw new Error("Write a title or some content and save the draft first.");
      const te = { version: F.version };
      n === "publish" && a.publicationUrl && (te.scheduleRevision = i);
      const ne = await ya(jt("/" + n), "POST", te);
      F.version = r(we, ne.version, !0), r(z, ne.status, !0), r(Ze, ne.hasUnpublishedChanges, !0), r(Ve, ne.publishedSlug, !0), n === "publish" && (Ot = !1), r(q, ne.homepageSetupUrl ?? null, !0), xa(null), ca(Ce), r(qe, n === "publish" ? "Published. Your website is up to date." : "Unpublished. Your draft is kept.", !0), n === "publish" && T && (await wt(), window.document.activeElement === window.document.body && ((re = e(D)) == null || re.focus({ preventScroll: !0 })));
    } catch (te) {
      te.scheduleConflict ? (xa(te.schedule), ca(Ce), te.schedule ? Ka(te.schedule, te.message) : r(Le, te.message, !0)) : (r(Le, te.message, !0), te.status === 409 && (r(me, !0), F.blocked = !0));
    } finally {
      r(Ne, !1), (Ae = e(ye)) == null || Ae.setEditable(!e(xe), !1);
    }
  }
  function tn(n) {
    var i;
    r(Me, n, !0), (i = e(ye)) == null || i.setEditable(!n && !e(xe), !1);
  }
  async function an(n, i) {
    const T = () => e(ye) && !e(Pe) && !e(se) && !e(me) && e(we) === i;
    if (!T()) return null;
    const { status: Q, passage: re } = gi(e(ye).state.doc, n, e(de), e(B));
    if (!re) return Q;
    const { field: Ae, from: te, to: ne } = re;
    if (Ae === "body" || Ae === "node") {
      e(ye).view.focus();
      const ke = e(ye).chain();
      Ae === "body" ? ke.setTextSelection({ from: te, to: ne }) : ke.setNodeSelection(te), ke.scrollIntoView().run();
    } else {
      if (Ae === "excerpt" && (!e(it) || e(Re)) && (r(it, !0), r(Re, !1), await wt()), !T()) return null;
      const ke = Ae === "title" ? b : e(U);
      ke == null || ke.focus(), ke == null || ke.setSelectionRange(te, ne);
    }
    return Q;
  }
  async function Ja() {
    if (await St(), !(F != null && F.version)) throw new Error("Write a title or some content and save the draft first.");
    return F.version;
  }
  async function Ya() {
    var n;
    $e.open = !1, r(Re, !e(Re)), await wt(), (n = e(Re) ? e(bt) : kt) == null || n.focus({ preventScroll: !0 });
  }
  function rn() {
    r(it, !1), r(vt, !1), Ba(!1), kt.focus();
  }
  async function Gt(n = !1, i = null) {
    $e.open = !1, e(C) && (e(C).open = !1), r(it, !0), r(vt, n, !0), n || Ba(!0), r(Re, !1), await wt();
    const T = V == null ? void 0 : V.querySelector(n ? ".publication-panel" : ".writing-settings"), Q = n ? T == null ? void 0 : T.querySelector("details") : null;
    Q && (Q.open = !0), T == null || T.focus({ preventScroll: !0 }), T == null || T.scrollIntoView({ block: "nearest" }), i && r(P, { field: i });
  }
  function Ga() {
    ge == null || ge.abort(), ge = null, r(Ue, !1), r(ht, !1), ve.open && ve.close();
  }
  async function Ha() {
    ge == null || ge.abort();
    const n = new AbortController(), i = () => ge === n && ve.open;
    ge = n, r(Ue, !0), r(ht, !0), r(De, ""), r(ct, ""), ve.open || ve.showModal();
    try {
      const T = await fetch(a.previewUrl, { method: "POST", credentials: "same-origin", signal: n.signal, headers: { "Content-Type": "application/json", "X-CSRF-Token": a.csrf }, body: JSON.stringify({ title: e(de), document: e(he), showTitle: e(fe), showDate: e(_e), seo: e(Z), ...!d && e(we) > 0 ? { pageId: e(pe) } : {}, ...d ? { excerpt: e(B), featuredImage: e(A), taxonomyIds: e(ue), reading: e(Y), ...e(we) > 0 ? { postId: e(pe) } : {} } : { sidebar: e(H) } }) });
      if (!i()) return;
      if (!T.ok || T.redirected) throw new Error("Preview could not be loaded.");
      const Q = await T.text();
      i() && r(De, Q, !0);
    } catch {
      i() && r(ct, "Preview could not be loaded. Your draft is still here.");
    } finally {
      i() && (r(ht, !1), ge = null);
    }
  }
  function Ta(n) {
    r(de, n.title, !0), r(j, n.slug, !0), d ? (r(B, n.excerpt ?? "", !0), r(A, n.featuredImage ?? null), r(ue, va(n.taxonomyIds)), r(Y, n.reading ?? { seriesId: null, showToc: !1 })) : r(H, dt(n.sidebar)), r(Z, da(n.seo)), r(fe, n.showTitle ?? !0, !0), r(_e, n.showDate ?? !0, !0), e(ye).commands.setContent(n.document), r(he, jr(e(ye)));
  }
  async function Wa(n) {
    if (!(n === e(pe) || e(we) > 0)) {
      r(pe, n, !0);
      try {
        const i = await ya(jt(), "GET");
        Ta(i), F.acceptCurrent(), F.version = r(we, i.version, !0), r(z, i.status, !0), r(Ve, i.publishedSlug, !0), r(Ze, i.hasUnpublishedChanges, !0), Ot = !1;
      } catch (i) {
        if (i.status !== 404)
          throw r(pe, a.page.id, !0), i;
      }
    }
  }
  function nn(n) {
    return go(n, { pageId: e(pe), savedVersion: e(we), isPost: d, page: a.page });
  }
  function Ht() {
    try {
      const n = F.saved;
      r(N, Dt.list(Yt(), ra).map(nn).filter((i) => i ? i.id !== e(pe) || JSON.stringify(i.draft) !== n ? !0 : (wa(i), !1) : !1));
    } catch {
      r(Be, !1);
    }
  }
  function na(n) {
    var i;
    r(xe, n), r(Le, ""), (i = e(ye)) == null || i.setEditable(!n, !1);
  }
  async function Ca() {
    var n;
    if (await wt(), e(xe)) {
      const i = V == null ? void 0 : V.querySelector('[aria-label="Local draft recovery"]');
      (n = (i == null ? void 0 : i.querySelector("select")) ?? (i == null ? void 0 : i.querySelector("button"))) == null || n.focus();
    } else b == null || b.focus();
  }
  function Ia(n = !1) {
    Ht(), na(e(N)[0] ?? null), n && Ca();
  }
  function Za() {
    na(null), Ca();
  }
  async function sn() {
    if (!e(xe) || e(Oe)) return;
    const n = e(xe);
    r(Oe, !0);
    try {
      await Wa(n.id), r(W, { version: n.version ?? 0, source: n }), Ta(n.draft), Za(), lt(), ka(), e(se) || Ht();
    } catch (i) {
      r(Le, i.message, !0);
    } finally {
      r(Oe, !1);
    }
  }
  function on() {
    const i = { ...Dt.release() ?? e(W).source, id: e(pe), version: e(W).version, draft: structuredClone(Ke()) };
    r(W, null), r(xe, i), Ta(JSON.parse(F.saved)), r(se, !1), na(i), Ht(), r(N, [i, ...e(N).filter((T) => T.key !== i.key)]), r(qe, "Viewing saved version"), Ca();
  }
  async function ln() {
    if (!e(xe) || e(Oe)) return;
    const n = e(xe);
    r(Oe, !0);
    try {
      await Wa(n.id), e(we) === 0 && r(pe, a.page.id, !0), wa(n), ka(), Ia(!0), r(qe, "");
    } catch (i) {
      r(Le, i.message, !0);
    } finally {
      r(Oe, !1);
    }
  }
  function Xa() {
    var re;
    const n = ((re = e(xe)) == null ? void 0 : re.draft) ?? Ke(), i = new Blob([JSON.stringify(n, null, 2)], { type: "application/json" }), T = URL.createObjectURL(i), Q = window.document.createElement("a");
    Q.href = T, Q.download = (n.slug || f + "-draft") + ".json", Q.click(), setTimeout(() => URL.revokeObjectURL(T), 1e3);
  }
  function cn(n) {
    r(ye, n), r(he, jr(n));
    const i = e(we) === 0 && e(de).trim() !== "";
    i && Ot && e(j) === "" && r(j, zr(e(de)), !0), F = new vo({ read: Ke, version: e(we), unsaved: i, send: (T) => ya(jt(), "PUT", T), onSaving: () => {
      r(oe, !0), r(qe, "Saving draft…"), r(Le, "");
    }, onSaved: (T, Q) => {
      var Ae;
      if (Ie) return;
      r(oe, !1);
      const re = (Ae = e(W)) == null ? void 0 : Ae.source;
      r(W, null), re && wa(re), r(we, T.version, !0), r(z, T.status, !0), r(Ze, T.hasUnpublishedChanges, !0), r(Ve, T.publishedSlug, !0), JSON.stringify(Ke()) === JSON.stringify(Q) && (r(de, T.title, !0), r(j, T.slug, !0), d && (r(B, T.excerpt ?? e(B), !0), r(A, T.featuredImage ?? null), r(ue, va(T.taxonomyIds ?? e(ue)))), r(Z, da(T.seo ?? e(Z))), d || r(H, dt(T.sidebar ?? e(H))), r(fe, T.showTitle ?? e(fe), !0), r(_e, T.showDate ?? e(_e), !0), F.acceptCurrent(), Va()), r(se, F.dirty, !0), r(qe, e(se) ? "Saving latest changes…" : "", !0), ka(), e(se) && _a(), (re || e(N).length) && Ht();
    }, onError: (T) => {
      if (Ie) return;
      r(oe, !1), r(se, F.dirty, !0), r(me, F.blocked, !0), r(Le, T.message, !0);
      const Q = _a();
      r(qe, e(me) ? Q ? "Conflict — draft kept locally" : "Conflict — draft kept in this tab" : "Not saved — retry when connected", !0);
    } }), Ia(), i && lt();
  }
  function un(n, i) {
    r(he, n), r(xt, i.words, !0), r(Rt, i.outline), lt();
  }
  qa(() => {
    const n = (re) => {
      (F != null && F.dirty || e(oe) || e(Ne) || e(Me) || e(y)) && (re.preventDefault(), re.returnValue = "");
    }, i = () => {
      !e(me) && !e(W) && St().catch(() => {
      });
    }, T = (re) => {
      var Ae, te;
      !F || e(xe) || e(W) || e(se) || e(oe) || e(Oe) || (re.key === null || (Ae = re.key) != null && Ae.startsWith(Yt()) || (te = re.key) != null && te.startsWith(ra)) && Ht();
    }, Q = (re) => {
      if (re.isComposing || re.keyCode === 229 || re.defaultPrevented) return;
      const Ae = [$e, e(C)].find((te) => (te == null ? void 0 : te.open) && te.contains(re.target));
      re.key === "Escape" && Ae ? (re.preventDefault(), Ae.open = !1, Ae.querySelector("summary").focus()) : (re.ctrlKey || re.metaKey) && re.key.toLowerCase() === "s" && (re.preventDefault(), St().catch(() => {
      }));
    };
    return window.addEventListener("beforeunload", n), window.addEventListener("online", i), window.addEventListener("storage", T), V.addEventListener("keydown", Q), a.publicationUrl && window.location.hash === "#publication" && Gt(!0), () => {
      Ie = !0, ge == null || ge.abort(), ge = null, clearTimeout(Fe), window.removeEventListener("beforeunload", n), window.removeEventListener("online", i), window.removeEventListener("storage", T), V.removeEventListener("keydown", Q);
    };
  });
  var sa = al();
  let Qa;
  var $a = _(sa), er = _($a), tr = _(er);
  {
    var dn = (n) => {
      var i = _o();
      Je(i, (T) => r(bt, T), () => e(bt)), R("click", i, Ya), u(n, i);
    }, vn = (n) => {
      var i = wo(), T = s(_(i));
      x(() => {
        E(i, "href", a.listUrl), E(i, "aria-label", "Back to " + ut), S(T, ` ${ut ?? ""}`);
      }), R("click", i, Zr), u(n, i);
    };
    m(tr, (n) => {
      e(Re) ? n(dn) : n(vn, -1);
    });
  }
  var Pa = s(tr, 2);
  let ar;
  var fn = s(_(Pa), 1, !0), rr = s(Pa, 2);
  {
    var gn = (n) => {
      var i = ko(), T = L(i, !0);
      x((Q) => S(T, Q), [() => e(Ut) + (e(ot).status === "scheduled" ? " · " + Qr(e(ot).at) : "")]), R("click", i, () => Gt(!0)), u(n, i);
    };
    m(rr, (n) => {
      e(ot) && !e(Re) && n(gn);
    });
  }
  var pn = s(rr, 2);
  {
    var bn = (n) => {
      var i = xo();
      x(() => E(i, "href", e(ta))), u(n, i);
    };
    m(pn, (n) => {
      e(mt) && e(ta) && !e(Re) && n(bn);
    });
  }
  var hn = s(er, 2), Aa = _(hn), Ea = s(Aa, 2), nr = s(Ea, 2);
  {
    var mn = (n) => {
      var i = So(), T = L(i, !0);
      x(() => {
        i.disabled = e(Pe) || !e(ye) || e(W) || e(me) || e(y) > 0 || e(Ee), S(T, e(Ee) ? "Reviewing…" : "Review draft");
      }), R("click", i, () => {
        var Q;
        return (Q = e($)) == null ? void 0 : Q.run();
      }), u(n, i);
    };
    m(nr, (n) => {
      e(zt) && n(mn);
    });
  }
  var ia = s(nr, 2), sr = _(ia);
  Je(sr, (n) => kt = n, () => kt);
  var yn = s(sr, 2), Ra = _(yn), ir = s(Ra, 2);
  {
    var _n = (n) => {
      var i = To();
      x((T) => E(i, "href", T), [() => Gr()]), u(n, i);
    };
    m(ir, (n) => {
      e(we) > 0 && a.historyUrl && n(_n);
    });
  }
  var or = s(ir, 2);
  {
    var wn = (n) => {
      var i = Co(), T = L(i);
      x(() => {
        E(i, "href", e(mt)), S(T, `View live ${f} ↗`);
      }), u(n, i);
    };
    m(or, (n) => {
      e(mt) && e(Jt) && n(wn);
    });
  }
  var kn = s(or, 2);
  {
    var xn = (n) => {
      var i = Io();
      x(() => i.disabled = e(Pe)), R("click", i, Ya), u(n, i);
    };
    m(kn, (n) => {
      e(Re) || n(xn);
    });
  }
  Je(ia, (n) => $e = n, () => $e);
  var Sn = s(ia, 2);
  {
    var Tn = (n) => {
      var i = Ao();
      let T;
      var Q = _(i), re = L(Q, !0);
      Je(Q, (ne) => r(p, ne), () => e(p));
      var Ae = s(Q, 2);
      {
        var te = (ne) => {
          var ke = Po(), et = s(_(ke), 2), Xe = _(et), tt = L(Xe, !0), Ge = s(Xe, 2);
          Je(ke, (He) => r(C, He), () => e(C)), x(() => {
            Xe.disabled = e(Pe) || !e(ye), S(tt, e(ot) ? "Change schedule" : "Schedule for later"), Ge.disabled = e(Pe) || !e(ye);
          }), R("focusout", ke, (He) => {
            He.currentTarget.contains(He.relatedTarget) || (He.currentTarget.open = !1);
          }), R("click", Xe, () => Gt(!0, "schedule")), R("click", Ge, () => Gt(!0, "share")), u(ne, ke);
        };
        m(Ae, (ne) => {
          a.publicationUrl && ne(te);
        });
      }
      x(() => {
        T = Ct(i, 1, "publish-control", null, T, { "has-options": !!a.publicationUrl }), Q.disabled = e(Pe) || e(W) || !e(ye) || e(me) || e(oe) || e(y) > 0 || e(we) === 0 && !e(se), S(re, e(Ne) ? "Publishing…" : e(ot) ? "Publish now" : e(z) === "published" ? "Update live " + f : "Publish");
      }), R("click", Q, $r), u(n, i);
    }, Cn = (n) => {
      var i = Eo(), T = L(i);
      Je(i, (Q) => r(D, Q), () => e(D)), x(() => {
        E(i, "href", e(mt)), S(T, `View live ${f} ↗`);
      }), u(n, i);
    };
    m(Sn, (n) => {
      e(Jt) || !e(mt) ? n(Tn) : n(Cn, -1);
    });
  }
  var lr = s($a, 2);
  {
    var In = (n) => {
      var i = Ro(), T = s(_(i), 2);
      x(() => E(T, "href", e(q))), u(n, i);
    };
    m(lr, (n) => {
      !d && e(z) === "published" && e(q) && n(In);
    });
  }
  var cr = s(lr, 2);
  ni(cr, { get idPrefix() {
    return c;
  }, get contentLabel() {
    return f;
  }, get savedVersion() {
    return e(we);
  }, get recovery() {
    return e(xe);
  }, get recoveryCopies() {
    return e(N);
  }, get recoveryReview() {
    return e(W);
  }, get restoring() {
    return e(Oe);
  }, get saving() {
    return e(oe);
  }, get conflict() {
    return e(me);
  }, get dirty() {
    return e(se);
  }, get locked() {
    return e(Pe);
  }, onselect: na, onrestore: sn, ondownload: Xa, ondiscard: ln, oncontinue: Za, onsave: () => St().catch(() => {
  }), onreviewsaved: on, onshowcopies: () => Ia(!0) });
  var ur = s(cr, 2);
  {
    var Pn = (n) => {
      var i = Oo(), T = _(i), Q = L(T, !0), re = s(T), Ae = L(re, !0), te = s(re, 2);
      {
        var ne = (ke) => {
          var et = Lo(), Xe = _(et);
          {
            var tt = (gt) => {
              var yt = Do();
              R("click", yt, () => St().catch(() => {
              })), u(gt, yt);
            };
            m(Xe, (gt) => {
              e(me) || gt(tt);
            });
          }
          var Ge = s(Xe), He = s(Ge);
          {
            var nt = (gt) => {
              var yt = Uo();
              x((La) => E(yt, "href", La), [() => Ma()]), u(gt, yt);
            };
            m(He, (gt) => {
              e(me) && gt(nt);
            });
          }
          R("click", Ge, Xa), u(ke, et);
        };
        m(te, (ke) => {
          e(xe) || ke(ne);
        });
      }
      x(() => {
        S(Q, e(me) ? "Your work is still here." : "Something needs your attention."), S(Ae, e(Le));
      }), u(n, i);
    };
    m(ur, (n) => {
      e(Le) && n(Pn);
    });
  }
  var dr = s(ur, 2);
  {
    var An = (n) => {
      var i = jo();
      u(n, i);
    };
    m(dr, (n) => {
      e(Be) || n(An);
    });
  }
  var vr = s(dr, 2);
  {
    var En = (n) => {
      var i = Mt(), T = We(i);
      Or(T, () => e(pe), (Q) => {
        {
          let re = J(() => e(se) || e(me)), Ae = J(() => e(Pe) || !e(ye) ? null : an);
          Je(Xs(Q, { get version() {
            return e(we);
          }, get changed() {
            return e(re);
          }, prepare: Ja, get locate() {
            return e(Ae);
          }, onunavailable: () => {
            r(Ye, e(pe), !0);
          }, request: (te, ne) => Wr(a.reviewUrl.replace(a.page.id, e(pe)), te, ne, "The review service is unavailable. Please retry."), get busy() {
            return e(Ee);
          }, set busy(te) {
            r(Ee, te, !0);
          } }), (te) => r($, te), () => e($));
        }
      }), u(n, i);
    }, Rn = (n) => {
      var i = No();
      u(n, i);
    };
    m(vr, (n) => {
      e(zt) ? n(En) : e(Ye) === e(pe) && n(Rn, 1);
    });
  }
  var Da = s(vr, 2);
  let fr;
  var gr = _(Da);
  {
    const n = (ne) => {
      var ke = Bo(), et = We(ke), Xe = s(_(et), 1, !0), tt = s(et, 2), Ge = L(tt), He = s(tt, 2);
      Je(He, (nt) => b = nt, () => b), x(() => {
        S(Xe, e(z) === "published" ? e(Ze) || e(se) ? "Published · draft changes" : "Published " + f : "Private draft"), E(tt, "for", ae), S(Ge, `${k} title`), E(He, "id", ae), E(He, "placeholder", "Untitled " + f), He.disabled = e(Pe);
      }), R("keydown", He, (nt) => {
        var gt;
        nt.key === "Enter" && (nt.preventDefault(), (gt = e(ye)) == null || gt.commands.focus());
      }), R("input", He, (nt) => {
        r(de, nt.currentTarget.value.replace(/[\r\n]+/g, " "), !0), nt.currentTarget.value = e(de), Ot && r(j, zr(e(de)), !0), lt();
      }), ga(He, () => e(de), (nt) => r(de, nt)), u(ne, ke);
    }, i = (ne) => {
      var ke = zo(), et = _(ke), Xe = _(et), tt = s(Xe, 2), Ge = s(et), He = L(Ge, !0);
      x((nt) => {
        S(Xe, `${e(xt) ?? ""}
                        ${e(xt) === 1 ? "word" : "words"} `), S(tt, ` ${nt ?? ""} min read`), Ge.disabled = !e(se) || e(oe) || e(Pe) || e(me), S(He, e(oe) ? "Saving…" : "Save draft");
      }, [() => Math.max(1, Math.ceil(e(xt) / 220))]), R("click", Ge, () => St().catch(() => {
      })), u(ne, ke);
    }, T = (ne) => {
      var ke = Mt(), et = We(ke);
      {
        var Xe = (tt) => {
          var Ge = qo();
          x(() => {
            E(Ge, "aria-label", k + " settings"), E(Ge, "title", k + " settings"), E(Ge, "aria-pressed", e(it)), Ge.disabled = e(Pe);
          }), R("click", Ge, () => {
            r(it, !e(it)), Ba(e(it));
          }), u(tt, Ge);
        };
        m(et, (tt) => {
          e(Re) || tt(Xe);
        });
      }
      u(ne, ke);
    };
    let Q = J(() => !e(Pe)), re = J(() => k + " content"), Ae = J(() => a.patternsUrl ? (ne) => {
      r(ee, { ...ne, mode: "insert" });
    } : null), te = J(() => a.patternsUrl ? (ne) => {
      r(ee, { ...ne, mode: "save" });
    } : null);
    bs(gr, { get customBlocks() {
      return M;
    }, get resolveGallery() {
      return O;
    }, get initialDocument() {
      return a.page.document;
    }, get editable() {
      return e(Q);
    }, get ariaLabel() {
      return e(re);
    }, get isImageSource() {
      return Fa;
    }, get isFileSource() {
      return ys;
    }, get onRequestPatterns() {
      return e(Ae);
    }, get onSavePattern() {
      return e(te);
    }, onReady: cn, onChange: un, onRequestImage: (ne) => {
      r(g, { ...ne, kind: "image" });
    }, onRequestMedia: (ne) => {
      r(g, ne);
    }, header: n, footer: i, toolbarActions: T, $$slots: { header: !0, footer: !0, toolbarActions: !0 } });
  }
  var Dn = s(gr, 2);
  {
    var Un = (n) => {
      var i = Xo(), T = _(i), Q = _(T), re = _(Q), Ae = L(re), te = s(re, 2), ne = s(Q, 2), ke = s(_(ne), 1, !0), et = s(ne, 2);
      {
        var Xe = (ie) => {
          var je = Fo();
          u(ie, je);
        };
        m(et, (ie) => {
          e(Ze) && ie(Xe);
        });
      }
      var tt = s(et, 2), Ge = L(tt), He = s(tt), nt = _(He), gt = L(nt, !0), yt = s(nt), La = s(He, 2);
      {
        var Jn = (ie) => {
          var je = Mo();
          u(ie, je);
        }, Yn = (ie) => {
          var je = Vo();
          u(ie, je);
        };
        m(La, (ie) => {
          o ? ie(Jn) : ie(Yn, -1);
        });
      }
      var xr = s(T, 2);
      {
        var Gn = (ie) => {
          var je = Mt(), Qe = We(je);
          Or(Qe, () => e(pe), (st) => {
            {
              let pt = J(() => a.publishingTimezone || "UTC"), qt = J(() => !!e(W) || e(me) || e(y) > 0);
              Bs(st, { load: () => ma(a.publicationUrl.replace(a.page.id, e(pe)), "GET"), submit: (Tt) => ma(a.publicationUrl.replace(a.page.id, e(pe)), "POST", Tt), prepare: Ja, get timezone() {
                return e(pt);
              }, get version() {
                return e(we);
              }, get changed() {
                return e(se);
              }, get disabled() {
                return e(Pe);
              }, get draftBlocked() {
                return e(qt);
              }, get refresh() {
                return e(Ce);
              }, get focusRequest() {
                return e(P);
              }, onfocused: () => r(P, null), onbusy: tn, onstate: (Tt) => xa(Tt.schedule) });
            }
          }), u(ie, je);
        };
        m(xr, (ie) => {
          a.publicationUrl && ie(Gn);
        });
      }
      var Sr = s(xr, 2);
      {
        var Hn = (ie) => {
          var je = Yo(), Qe = We(je), st = s(_(Qe), 2);
          {
            var pt = (_t) => {
              var Ft = Ko(), ja = We(Ft), Lr = s(ja, 2), la = s(Lr, 2);
              x(() => {
                E(ja, "src", e(A).src), E(ja, "alt", e(A).alt || ""), E(Lr, "for", c + "-featured-alt"), E(la, "id", c + "-featured-alt"), Lt(la, e(A).alt || ""), la.disabled = e(Pe);
              }), R("input", la, (ds) => {
                r(A, { ...e(A), alt: ds.currentTarget.value }), lt();
              }), u(_t, Ft);
            };
            m(st, (_t) => {
              e(A) && _t(pt);
            });
          }
          var qt = s(st, 2), Tt = _(qt), os = L(Tt, !0), ls = s(Tt);
          {
            var cs = (_t) => {
              var Ft = Jo();
              x(() => Ft.disabled = e(Pe)), R("click", Ft, () => {
                r(A, null), lt();
              }), u(_t, Ft);
            };
            m(ls, (_t) => {
              e(A) && _t(cs);
            });
          }
          var us = s(Qe, 2), Ur = _(us), Zt = s(Ur, 2);
          Je(Zt, (_t) => r(U, _t), () => e(U)), x(() => {
            Tt.disabled = e(Pe), S(os, e(A) ? "Change featured image" : "Choose featured image"), E(Ur, "for", le), E(Zt, "id", le), Lt(Zt, e(B)), Zt.disabled = e(Pe);
          }), R("click", Tt, () => {
            r(ce, !0);
          }), R("input", Zt, (_t) => {
            r(B, _t.currentTarget.value, !0), lt();
          }), u(ie, je);
        };
        m(Sr, (ie) => {
          d && ie(Hn);
        });
      }
      var Tr = s(Sr, 2);
      {
        var Wn = (ie) => {
          {
            let je = J(() => a.seriesOptions || []), Qe = J(() => e(Pe) || e(me));
            mi(ie, { get value() {
              return e(Y);
            }, get options() {
              return e(je);
            }, request: (st, pt) => ma(a.seriesUrl, st, pt), get manageUrl() {
              return a.manageSeriesUrl;
            }, get disabled() {
              return e(Qe);
            }, onchange: (st) => {
              r(Y, st), lt();
            }, onbusy: (st) => {
              r(y, e(y) + (st ? 1 : -1));
            } });
          }
        };
        m(Tr, (ie) => {
          d && a.seriesUrl && ie(Wn);
        });
      }
      var Cr = s(Tr, 2);
      {
        let ie = J(() => (w == null ? void 0 : w.search) || null), je = J(() => w ? Xr : null);
        qi(Cr, { get seo() {
          return e(Z);
        }, get taxonomyIds() {
          return e(ue);
        }, get terms() {
          return e(G);
        }, get onTagSearch() {
          return e(ie);
        }, get onTagCreate() {
          return e(je);
        }, onterms: (Qe) => {
          r(G, [...e(G).filter((st) => !Qe.some((pt) => pt.id === st.id)), ...Qe]);
        }, get isPost() {
          return d;
        }, get title() {
          return e(de);
        }, get excerpt() {
          return e(B);
        }, get locked() {
          return e(Pe);
        }, onchange: (Qe) => {
          Qe.seo && r(Z, Qe.seo), Qe.taxonomyIds && r(ue, Qe.taxonomyIds), lt();
        }, onimage: () => {
          r(be, !0);
        } });
      }
      var Ir = s(Cr, 2), Pr = s(_(Ir), 2), oa = _(Pr), Zn = s(oa), Xn = L(Zn), Ar = s(Pr, 2), Oa = _(Ar), Qn = s(Ar, 2), $n = L(Qn), Er = s(Ir, 2);
      {
        var es = (ie) => {
          oo(ie, { get value() {
            return e(H);
          }, get options() {
            return a.sidebarOptions;
          }, get locked() {
            return e(Pe);
          }, onchange: (je) => {
            r(H, je), lt();
          } });
        };
        m(Er, (ie) => {
          !d && a.sidebarOptions && ie(es);
        });
      }
      var Rr = s(Er, 2), Dr = _(Rr), ts = L(Dr), as = s(Dr, 2);
      {
        var rs = (ie) => {
          var je = Ho();
          It(je, 21, () => e(Rt), Bt, (Qe, st) => {
            var pt = Go();
            let qt;
            var Tt = L(pt, !0);
            x(() => {
              qt = Ct(pt, 1, "outline-item", null, qt, { subheading: e(st).level > 2 }), S(Tt, e(st).title);
            }), R("click", pt, () => e(ye).chain().focus(e(st).pos + 1).scrollIntoView().run()), u(Qe, pt);
          }), u(ie, je);
        }, ns = (ie) => {
          var je = Wo();
          u(ie, je);
        };
        m(as, (ie) => {
          e(Rt).length ? ie(rs) : ie(ns, -1);
        });
      }
      var ss = s(Rr, 4);
      {
        var is = (ie) => {
          var je = Zo(), Qe = L(je);
          x(() => {
            je.disabled = e(Pe) || e(W) || e(me) || e(y) > 0, S(Qe, `Unpublish ${f}`);
          }), R("click", je, () => Sa("unpublish")), u(ie, je);
        };
        m(ss, (ie) => {
          e(z) === "published" && ie(is);
        });
      }
      x(() => {
        E(i, "aria-label", k + " settings"), S(Ae, `${k} settings`), Ct(ne, 1, `badge badge-${e(z) ?? ""}`, "svelte-19qm393"), S(ke, e(Ut) || (e(z) === "published" ? "Published" : "Draft")), E(tt, "for", K), S(Ge, `${k} URL`), S(gt, a.publicBase || "/"), E(yt, "id", K), E(yt, "placeholder", "your-" + f + "-title"), yt.disabled = e(Pe) || o, Qt(oa, e(fe)), oa.disabled = e(Pe), S(Xn, `Show ${f} title`), Qt(Oa, e(_e)), Oa.disabled = e(Pe), S($n, `Keep a title to find this ${f} in the admin, menus and browser tabs. You can hide it on
                        the website and add your own heading in the content.`), S(ts, `On this ${f}`);
      }), R("click", te, rn), R("input", yt, () => {
        Ot = !1, lt();
      }), ga(yt, () => e(j), (ie) => r(j, ie)), R("change", oa, (ie) => {
        r(fe, ie.currentTarget.checked, !0), lt();
      }), R("change", Oa, (ie) => {
        r(_e, ie.currentTarget.checked, !0), lt();
      }), u(n, i);
    };
    m(Dn, (n) => {
      e(it) && !e(Re) && n(Un);
    });
  }
  var pr = s(Da, 2);
  {
    var Ln = (n) => {
      {
        let i = J(() => ({ ...a, page: { ...a.page, id: e(pe), version: e(we) } }));
        Na(n, { get media() {
          return I;
        }, get config() {
          return e(i);
        }, get initialImage() {
          return e(Z).socialImage;
        }, onSelectImage: (T) => {
          r(Z, { ...e(Z), socialImage: T }), lt();
        }, onclose: () => {
          r(be, !1);
        } });
      }
    };
    m(pr, (n) => {
      e(be) && n(Ln);
    });
  }
  var br = s(pr, 2);
  {
    var On = (n) => {
      {
        let i = J(() => ({ ...a, page: { ...a.page, id: e(pe), version: e(we) } }));
        Na(n, { get media() {
          return I;
        }, get config() {
          return e(i);
        }, get initialImage() {
          return e(A);
        }, onSelectImage: (T) => {
          r(A, T), lt();
        }, onclose: () => {
          r(ce, !1);
        } });
      }
    };
    m(br, (n) => {
      e(ce) && n(On);
    });
  }
  var hr = s(br, 2);
  {
    var jn = (n) => {
      hs(n, { get config() {
        return a;
      }, get editor() {
        return e(ye);
      }, get request() {
        return e(ee);
      }, onclose: () => {
        r(ee, null);
      } });
    };
    m(hr, (n) => {
      e(ee) && e(ye) && n(jn);
    });
  }
  var mr = s(hr, 2);
  {
    var Nn = (n) => {
      {
        let i = J(() => ({ ...a, page: { ...a.page, id: e(pe), version: e(we) } })), T = J(() => e(g).position ?? null);
        ms(n, { get editor() {
          return e(ye);
        }, get media() {
          return I;
        }, get config() {
          return e(i);
        }, get index() {
          return e(g).index;
        }, get position() {
          return e(T);
        }, get range() {
          return e(g).range;
        }, onclose: () => {
          r(g, null);
        } });
      }
    }, Bn = (n) => {
      {
        let i = J(() => ({ ...a, page: { ...a.page, id: e(pe), version: e(we) } })), T = J(() => e(g).position ?? null), Q = J(() => e(g).kind || "image"), re = J(() => e(g).sourceUrl || e(g).source || "");
        Na(n, { get editor() {
          return e(ye);
        }, get media() {
          return I;
        }, get config() {
          return e(i);
        }, get index() {
          return e(g).index;
        }, get position() {
          return e(T);
        }, get range() {
          return e(g).range;
        }, get kind() {
          return e(Q);
        }, get initialSource() {
          return e(re);
        }, onclose: () => {
          r(g, null);
        } });
      }
    };
    m(mr, (n) => {
      e(g) && e(ye) && e(g).kind === "gallery" ? n(Nn) : e(g) && e(ye) && n(Bn, 1);
    });
  }
  var Wt = s(mr, 2), yr = _(Wt), _r = _(yr), zn = _(_r), qn = L(zn), wr = s(_r), Ua = _(wr), kr = s(Ua), Fn = s(wr), Mn = s(yr, 2);
  {
    var Vn = (n) => {
      var i = tl(), T = _(i);
      {
        var Q = (te) => {
          var ne = Qo();
          u(te, ne);
        }, re = (te) => {
          var ne = $o(), ke = _(ne), et = L(ke, !0), Xe = s(ke);
          x(() => S(et, e(ct))), R("click", Xe, Ha), u(te, ne);
        }, Ae = (te) => {
          var ne = el();
          let ke;
          x(() => {
            E(ne, "title", "Private " + f + " preview"), E(ne, "srcdoc", e(De)), ke = Ct(ne, 1, "", null, ke, { mobile: e(at) === "mobile" });
          }), u(te, ne);
        };
        m(T, (te) => {
          e(ht) ? te(Q) : e(ct) ? te(re, 1) : te(Ae, -1);
        });
      }
      u(n, i);
    };
    m(Mn, (n) => {
      e(Ue) && n(Vn);
    });
  }
  Je(Wt, (n) => ve = n, () => ve);
  var Kn = s(Wt, 2);
  {
    let n = J(() => a.publishingTimezone || "UTC");
    ci(Kn, { get idPrefix() {
      return c;
    }, get contentLabel() {
      return f;
    }, get proposal() {
      return e(Se);
    }, get timezone() {
      return e(n);
    }, get locked() {
      return e(Pe);
    }, onconfirm: en, get dialog() {
      return e(ze);
    }, set dialog(i) {
      r(ze, i, !0);
    } });
  }
  Je(sa, (n) => V = n, () => V), x(() => {
    Qa = Ct(sa, 1, "block-editor-shell", null, Qa, { "focus-mode": e(Re) }), ar = Ct(Pa, 1, "editor-save-status", null, ar, { "needs-attention": e(se) || e(me) }), S(fn, e(Kt)), Aa.disabled = !e(se) || e(oe) || e(Pe) || e(me), Ea.disabled = e(Pe) || !e(ye), Ra.disabled = e(Pe) || !e(ye), fr = Ct(Da, 1, "writing-layout", null, fr, { "settings-hidden": !e(it) || e(Re) }), E(Wt, "aria-label", k + " preview"), S(qn, `${k} preview`), E(Ua, "aria-pressed", e(at) === "desktop"), E(kr, "aria-pressed", e(at) === "mobile");
  }), R("click", Aa, () => St().catch(() => {
  })), R("click", Ea, () => Ha()), R("focusout", ia, (n) => {
    n.currentTarget.contains(n.relatedTarget) || (n.currentTarget.open = !1);
  }), R("click", Ra, () => Gt()), pa("close", Wt, () => {
    ve.open || Ga();
  }), R("click", Ua, () => {
    r(at, "desktop");
  }), R("click", kr, () => {
    r(at, "mobile");
  }), R("click", Fn, Ga), u(l, sa), Et();
}
Pt(["click", "focusout", "keydown", "input", "change"]);
export {
  dl as default
};
