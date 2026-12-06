import { p as Ft, i as h, a as ua, s as E, b as cs, c as u, d as Rt, t as qt, e as Dt, f, g as Mt, h as Na, j as Ht } from "./disclose-version-abGBuEnm.js";
import { b as la, a as Qe, o as Ba } from "./index-client-Cc0F6QiR.js";
import { r as us, t as ds, d as St, p as Tt, u as da, a as va, s, c as w, g as e, b as k, e as S, f as r, h as D, i as Ct, j as _, k as K, l as Ge, o as L, m as ft, n as ca, q as yt, v as vs, w as ra } from "./main-CaP1NY6E.js";
import { k as Ur, M as Oa } from "./MediaLibrary-DuwYBT1Q.js";
import { e as xt, i as jt } from "./each-Ck4TTzQp.js";
import { p as Ae } from "./props-DsIJHu4A.js";
import { R as fs, s as Lr, P as gs, G as ps } from "./GalleryDialog-C7ZzfXLF.js";
import { i as za, a as bs } from "./image-policy-dzrPpgfP.js";
function qr(l, t, c, a, d) {
  var o = () => {
    a(c[l]);
  };
  c.addEventListener(t, o), d ? us(() => {
    c[l] = d();
  }) : o(), (c === document.body || c === window || c === document) && ds(() => {
    c.removeEventListener(t, o);
  });
}
var hs = f('<small class="svelte-15nd7o5"> </small>'), ms = f('<small class="svelte-15nd7o5">Preview link active</small>'), ys = f('<p class="form-alert" role="alert"> </p> <button type="button" class="text-link">Refresh publication status</button>', 1), _s = f('<p class="settings-note" role="status">Loading publication status…</p>'), ws = f('<p class="form-alert" role="alert"> </p>'), Or = f('<p class="settings-note" role="status"> </p>'), ks = f('<strong class="svelte-15nd7o5"> </strong>'), xs = f('<p class="danger-text"> </p>'), Ss = f('<p class="settings-note">A restore paused this schedule. Choose a future date and time to schedule your current draft.</p>'), Ts = f('<p class="settings-note">This publication needs a new schedule. Check your draft and choose a future date and time.</p>'), Cs = f('<p class="settings-note">The saved version above is due to go live when the publisher next runs.</p>'), Is = f('<p class="settings-note">The saved version above is queued to go live at this time.</p>'), Ps = f('<p class="settings-note">Your draft has newer edits. Replace the schedule to include them.</p>'), As = f('<div class="publication-summary svelte-15nd7o5"><span> </span> <!> <p class="svelte-15nd7o5"> <time> </time> </p></div> <!> <!> <!>', 1), Es = f('<p class="settings-note">Scheduling saves your draft and queues that version. Later edits stay in your draft.</p>'), Rs = f('<button type="button" class="text-link">Cancel schedule</button>'), Ds = f('<button type="button" class="text-link">Revoke link</button>'), Us = f('<label class="svelte-15nd7o5">Preview link</label><input type="url" readonly="" class="svelte-15nd7o5"/> <p class="microcopy"> </p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small">Copy link</button> <a class="text-link" target="_blank" rel="noopener noreferrer">Open shared preview ↗</a></div> <!>', 1), Ls = f('<section id="publication" class="settings-section publication-panel svelte-15nd7o5" aria-label="Publication" tabindex="-1"><details class="svelte-15nd7o5"><summary class="svelte-15nd7o5"><span>Publication</span><!></summary> <!> <!> <!> <!> <label class="svelte-15nd7o5">Publish date and time</label> <input type="datetime-local" class="svelte-15nd7o5"/> <p class="microcopy"> <!></p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button> <!></div> <div class="publication-sharing svelte-15nd7o5"><h3 class="svelte-15nd7o5">Share a draft preview</h3> <p class="microcopy">A read-only snapshot. Updating the link replaces it and revokes the previous link. Forms are disabled.</p> <label class="svelte-15nd7o5">Link expires after</label> <select class="svelte-15nd7o5"><option>1 day</option><option>7 days</option><option>30 days</option></select> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button><!></div> <!></div></details></section>');
function Os(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "timezone", 3, "UTC"), d = Ae(t, "version", 3, 0), o = Ae(t, "changed", 3, !1), g = Ae(t, "disabled", 3, !1), x = Ae(t, "draftBlocked", 3, !1), T = Ae(t, "refresh", 3, 0), U = Ae(t, "onbusy", 3, () => {
  }), y = Ae(t, "onstate", 3, () => {
  }), j = _({ schedule: null, preview: null }), b = _(""), Z = _(7), z = _(!1), W = _(!1), G = _(""), fe = _(""), ie = _(""), B = _(""), F = _(null), R = 0, N = K(() => e(j).schedule), re = K(() => {
    var v;
    return ((v = e(N)) == null ? void 0 : v.status) === "scheduled" && Date.parse(e(N).at) <= Date.now();
  }), H = K(() => {
    var v;
    return e(re) ? "Due" : { scheduled: "Scheduled", paused: "Paused", failed: "Failed", processing: "Publishing" }[(v = e(N)) == null ? void 0 : v.status] ?? "Needs attention";
  }), J = K(() => {
    var v, A;
    return e(re) || ((v = e(N)) == null ? void 0 : v.status) === "paused" || ((A = e(N)) == null ? void 0 : A.status) === "failed";
  });
  function ge(v) {
    if (!v) return "";
    const A = new Intl.DateTimeFormat("en-CA", { timeZone: a(), year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(v)), se = Object.fromEntries(A.map((_e) => [_e.type, _e.value]));
    return se.year + "-" + se.month + "-" + se.day + "T" + se.hour + ":" + se.minute;
  }
  function be(v) {
    return new Intl.DateTimeFormat(void 0, { timeZone: a(), dateStyle: "medium", timeStyle: "short" }).format(new Date(v));
  }
  function oe(v) {
    var se, _e, pe, ee, rt;
    const A = v.schedule;
    ((A == null ? void 0 : A.revision) !== ((se = e(N)) == null ? void 0 : se.revision) || (A == null ? void 0 : A.at) !== ((_e = e(N)) == null ? void 0 : _e.at) || (A == null ? void 0 : A.status) !== ((pe = e(N)) == null ? void 0 : pe.status)) && r(b, Date.parse(A == null ? void 0 : A.at) > Date.now() ? ge(A.at) : "", !0), ((ee = v.preview) == null ? void 0 : ee.url) !== ((rt = e(j).preview) == null ? void 0 : rt.url) && r(B, ""), r(j, v), y()(v);
  }
  async function he() {
    const v = ++R;
    r(G, "");
    try {
      const A = await t.load();
      if (v !== R) return;
      oe(A), r(W, !0);
    } catch (A) {
      v === R && r(G, A.message, !0);
    }
  }
  da(() => (T(), va(he), () => {
    ++R;
  }));
  async function me() {
    var A, se, _e, pe, ee;
    const v = (A = e(j).preview) == null ? void 0 : A.url;
    if (v)
      try {
        await navigator.clipboard.writeText(v), ((se = e(j).preview) == null ? void 0 : se.url) === v && r(B, "Preview link copied.");
      } catch {
        if (((_e = e(j).preview) == null ? void 0 : _e.url) !== v) return;
        r(B, "Copy the selected link."), (pe = e(F)) == null || pe.focus(), (ee = e(F)) == null || ee.select();
      }
  }
  async function q(v) {
    var _e;
    const A = v === "schedule" || v === "share";
    if (!e(W) || e(z) || g() || A && x()) return;
    const se = ((_e = e(N)) == null ? void 0 : _e.revision) ?? null;
    r(z, !0), r(ie, ""), r(fe, ""), U()(!0);
    try {
      const pe = A ? { action: v, version: await t.prepare(), at: e(b), days: Number(e(Z)) } : { action: v, version: d() };
      (v === "schedule" || v === "cancel") && (pe.scheduleRevision = se);
      const ee = await t.submit(pe);
      ++R, oe(ee), r(fe, { schedule: "This saved version is scheduled.", cancel: "Schedule cancelled. Your draft is kept.", share: "Preview link is ready. Anyone with this link can read this saved version.", revoke: "The preview link has been revoked." }[v], !0);
    } catch (pe) {
      pe.scheduleConflict && (++R, oe({ ...e(j), schedule: pe.schedule })), r(ie, pe.message, !0);
    } finally {
      r(z, !1), U()(!1);
    }
  }
  var V = Ls(), X = w(V), ke = w(X), qe = s(w(ke));
  {
    var Ee = (v) => {
      var A = hs(), se = L(A, !0);
      k(() => S(se, e(H))), u(v, A);
    }, Me = (v) => {
      var A = ms();
      u(v, A);
    };
    h(qe, (v) => {
      e(N) ? v(Ee) : e(j).preview && v(Me, 1);
    });
  }
  var p = s(ke, 2);
  {
    var I = (v) => {
      var A = ys(), se = Ge(A), _e = L(se, !0), pe = s(se, 2);
      k(() => {
        S(_e, e(G)), pe.disabled = g() || e(z);
      }), D("click", pe, he), u(v, A);
    }, C = (v) => {
      var A = _s();
      u(v, A);
    };
    h(p, (v) => {
      e(G) ? v(I) : e(W) || v(C, 1);
    });
  }
  var P = s(p, 2);
  {
    var Q = (v) => {
      var A = ws(), se = L(A, !0);
      k(() => S(se, e(ie))), u(v, A);
    };
    h(P, (v) => {
      e(ie) && v(Q);
    });
  }
  var Re = s(P, 2);
  {
    var je = (v) => {
      var A = Or(), se = L(A, !0);
      k(() => S(se, e(fe))), u(v, A);
    };
    h(Re, (v) => {
      e(fe) && v(je);
    });
  }
  var le = s(Re, 2);
  {
    var He = (v) => {
      var A = As(), se = Ge(A), _e = w(se);
      let pe;
      var ee = L(_e, !0), rt = s(_e, 2);
      {
        var We = (Ie) => {
          var Ke = ks(), Lt = L(Ke, !0);
          k(() => S(Lt, e(N).title)), u(Ie, Ke);
        };
        h(rt, (Ie) => {
          e(N).title && Ie(We);
        });
      }
      var ce = s(rt, 2), nt = w(ce), At = s(nt), et = L(At, !0), Ut = s(At), _t = s(se, 2);
      {
        var fa = (Ie) => {
          var Ke = xs(), Lt = L(Ke, !0);
          k(() => S(Lt, e(N).error)), u(Ie, Ke);
        };
        h(_t, (Ie) => {
          e(N).error && Ie(fa);
        });
      }
      var Vt = s(_t, 2);
      {
        var Wt = (Ie) => {
          var Ke = Ss();
          u(Ie, Ke);
        }, Et = (Ie) => {
          var Ke = Ts();
          u(Ie, Ke);
        }, Zt = (Ie) => {
          var Ke = Cs();
          u(Ie, Ke);
        }, Xt = (Ie) => {
          var Ke = Is();
          u(Ie, Ke);
        };
        h(Vt, (Ie) => {
          e(N).status === "paused" ? Ie(Wt) : e(N).status === "failed" ? Ie(Et, 1) : e(re) ? Ie(Zt, 2) : Ie(Xt, -1);
        });
      }
      var Kt = s(Vt, 2);
      {
        var Nt = (Ie) => {
          var Ke = Ps();
          u(Ie, Ke);
        };
        h(Kt, (Ie) => {
          !e(J) && (o() || d() !== e(N).version) && Ie(Nt);
        });
      }
      k((Ie) => {
        pe = Rt(_e, 1, "badge", null, pe, { "badge-draft": e(N).status === "paused" || e(N).status === "failed" }), S(ee, e(H)), S(nt, `Saved version ${e(N).version ?? ""} · `), E(At, "datetime", e(N).at), S(et, Ie), S(Ut, ` · ${a() ?? ""}`);
      }, [() => be(e(N).at)]), u(v, A);
    }, Se = (v) => {
      var A = Es();
      u(v, A);
    };
    h(le, (v) => {
      e(N) ? v(He) : e(W) && v(Se, 1);
    });
  }
  var Ne = s(le, 2), we = s(Ne, 2), Y = s(we, 2), De = w(Y), xe = s(De);
  {
    var ze = (v) => {
      var A = qt("Replacing the schedule saves and queues your current draft.");
      u(v, A);
    };
    h(xe, (v) => {
      e(N) && v(ze);
    });
  }
  var ye = s(Y, 2), O = w(ye), ve = L(O, !0), Te = s(O, 2);
  {
    var Be = (v) => {
      var A = Rs();
      k(() => A.disabled = g() || e(z)), D("click", A, () => q("cancel")), u(v, A);
    };
    h(Te, (v) => {
      e(N) && v(Be);
    });
  }
  var Ye = s(ye, 2), $e = s(w(Ye), 4), Fe = s($e, 2), dt = w(Fe);
  dt.value = dt.__value = 1;
  var It = s(dt);
  It.value = It.__value = 7;
  var Pt = s(It);
  Pt.value = Pt.__value = 30, ua(Fe);
  var Ve = s(Fe, 2), gt = w(Ve), m = L(gt, !0), $ = s(gt);
  {
    var Oe = (v) => {
      var A = Ds();
      k(() => A.disabled = g() || e(z)), D("click", A, () => q("revoke")), u(v, A);
    };
    h($, (v) => {
      e(j).preview && v(Oe);
    });
  }
  var Ce = s(Ve, 2);
  {
    var ot = (v) => {
      var A = Us(), se = Ge(A), _e = s(se);
      Qe(_e, (et) => r(F, et), () => e(F));
      var pe = s(_e, 2), ee = L(pe), rt = s(pe, 2), We = w(rt), ce = s(We, 2), nt = s(rt, 2);
      {
        var At = (et) => {
          var Ut = Or(), _t = L(Ut, !0);
          k(() => S(_t, e(B))), u(et, Ut);
        };
        h(nt, (et) => {
          e(B) && et(At);
        });
      }
      k((et) => {
        E(se, "for", c + "-link"), E(_e, "id", c + "-link"), Dt(_e, e(j).preview.url), S(ee, `Expires ${et ?? ""}.`), We.disabled = g() || e(z), E(ce, "href", e(j).preview.url);
      }, [() => be(e(j).preview.expiresAt)]), D("click", _e, (et) => et.currentTarget.select()), D("click", We, me), u(v, A);
    };
    h(Ce, (v) => {
      e(j).preview && v(ot);
    });
  }
  k(() => {
    E(Ne, "for", c + "-at"), E(we, "id", c + "-at"), we.disabled = !e(W) || g() || e(z) || x(), S(De, `Times use ${a() ?? ""}.`), O.disabled = !e(W) || g() || e(z) || x() || !e(b), S(ve, e(J) ? "Reschedule current draft" : e(N) ? "Replace schedule" : "Schedule publication"), E($e, "for", c + "-days"), E(Fe, "id", c + "-days"), Fe.disabled = !e(W) || g() || e(z) || x(), gt.disabled = !e(W) || g() || e(z) || x(), S(m, e(j).preview ? "Update preview link" : "Create preview link");
  }), la(we, () => e(b), (v) => r(b, v)), D("click", O, () => q("schedule")), cs(Fe, () => e(Z), (v) => r(Z, v)), D("click", gt, () => q("share")), u(l, V), Ct();
}
St(["click"]);
var js = f('<small class="svelte-ljisg"> </small>'), Ns = f('<small class="svelte-ljisg">Review unavailable</small>'), Bs = f('<p role="status" class="svelte-ljisg">Reviewing your saved draft…</p>'), zs = f('<p class="form-alert svelte-ljisg" role="alert"> </p>'), qs = f('<p class="svelte-ljisg">The draft has changed since this review. Choose <strong>Review draft</strong> for updated feedback.</p>'), Ms = f('<p class="settings-note svelte-ljisg" role="status"> </p>'), Fs = f('<button type="button" class="text-link svelte-ljisg">Find passage</button> <!>', 1), Vs = f('<li class="svelte-ljisg"><blockquote class="svelte-ljisg"> </blockquote> <p class="svelte-ljisg"> </p> <p class="svelte-ljisg"><strong>Suggestion</strong> </p> <!></li>'), Ks = f('<ol class="svelte-ljisg"></ol>'), Js = f('<p class="svelte-ljisg"> </p>'), Ys = f("<!> <!>", 1), Gs = f('<details class="draft-review svelte-ljisg"><summary class="svelte-ljisg">Editorial review <!> <!></summary> <!> <!> <!></details>');
function Hs(l, t) {
  Tt(t, !0);
  let c = Ae(t, "busy", 15, !1), a = _(null), d = _(""), o = _(!1), g = _(!1), x = _(!1), T = _(null), U = K(() => t.version > 0), y = K(() => e(a) && (e(a).version !== t.version || t.changed || e(x)));
  function j(B, F = null) {
    const R = B == null ? void 0 : B.review;
    if (R === null && F === null) return null;
    if (!Number.isSafeInteger(R == null ? void 0 : R.version) || R.version < 1 || F !== null && R.version !== F || !Array.isArray(R.findings) || !R.findings.every((N) => N && ["quote", "reason", "suggestion"].every((re) => typeof N[re] == "string")))
      throw new Error("The review service returned unreadable feedback. Please retry.");
    return R;
  }
  da(() => {
    if (!e(U) || e(g)) return;
    let B = !0;
    return t.request("GET").then((F) => {
      B && !e(g) && r(a, j(F));
    }).catch((F) => {
      B && !e(g) && b(F);
    }), () => {
      B = !1;
    };
  });
  function b(B) {
    if (B.status === 404) {
      t.onunavailable();
      return;
    }
    r(d, B.message, !0), B.draftChanged && r(x, !0);
  }
  async function Z(B, F) {
    r(T, null);
    const R = await t.locate(B.quote, e(a).version);
    R === "missing" ? r(T, { index: F, text: "This quote could not be matched to a passage in the editor." }, !0) : R === "multiple" && r(T, { index: F, text: "This quote appears in more than one place in the draft." }, !0);
  }
  async function z() {
    if (!c()) {
      c(!0), r(g, !0), r(d, ""), r(T, null), r(o, !0);
      try {
        const B = await t.prepare();
        r(a, j(await t.request("POST", { version: B }), B)), r(x, !1);
      } catch (B) {
        b(B);
      } finally {
        c(!1);
      }
    }
  }
  var W = { run: z }, G = Mt(), fe = Ge(G);
  {
    var ie = (B) => {
      var F = Gs(), R = w(F), N = s(w(R));
      {
        var re = (V) => {
          var X = js(), ke = L(X);
          k(() => S(ke, `Version ${e(a).version ?? ""}${e(y) ? " · Out of date" : ""}`)), u(V, X);
        };
        h(N, (V) => {
          e(a) && V(re);
        });
      }
      var H = s(N, 2);
      {
        var J = (V) => {
          var X = Ns();
          u(V, X);
        };
        h(H, (V) => {
          e(d) && V(J);
        });
      }
      var ge = s(R, 2);
      {
        var be = (V) => {
          var X = Bs();
          u(V, X);
        };
        h(ge, (V) => {
          c() && V(be);
        });
      }
      var oe = s(ge, 2);
      {
        var he = (V) => {
          var X = zs(), ke = L(X, !0);
          k(() => S(ke, e(d))), u(V, X);
        };
        h(oe, (V) => {
          e(d) && V(he);
        });
      }
      var me = s(oe, 2);
      {
        var q = (V) => {
          var X = Ys(), ke = Ge(X);
          {
            var qe = (I) => {
              var C = qs();
              u(I, C);
            };
            h(ke, (I) => {
              e(y) && I(qe);
            });
          }
          var Ee = s(ke, 2);
          {
            var Me = (I) => {
              var C = Ks();
              xt(C, 21, () => e(a).findings, jt, (P, Q, Re) => {
                var je = Vs(), le = w(je), He = L(le, !0), Se = s(le, 2), Ne = L(Se, !0), we = s(Se, 2), Y = s(w(we)), De = s(we, 2);
                {
                  var xe = (ze) => {
                    var ye = Fs(), O = Ge(ye), ve = s(O, 2);
                    {
                      var Te = (Be) => {
                        var Ye = Ms(), $e = L(Ye, !0);
                        k(() => S($e, e(T).text)), u(Be, Ye);
                      };
                      h(ve, (Be) => {
                        var Ye;
                        ((Ye = e(T)) == null ? void 0 : Ye.index) === Re && Be(Te);
                      });
                    }
                    D("click", O, () => Z(e(Q), Re)), u(ze, ye);
                  };
                  h(De, (ze) => {
                    !e(y) && !c() && t.locate && ze(xe);
                  });
                }
                k(() => {
                  S(He, e(Q).quote), S(Ne, e(Q).reason), S(Y, ` ${e(Q).suggestion ?? ""}`);
                }), u(P, je);
              }), u(I, C);
            }, p = (I) => {
              var C = Js(), P = L(C);
              k(() => S(P, `No suggestions for version ${e(a).version ?? ""}.`)), u(I, C);
            };
            h(Ee, (I) => {
              e(a).findings.length ? I(Me) : I(p, -1);
            });
          }
          u(V, X);
        };
        h(me, (V) => {
          e(a) && V(q);
        });
      }
      qr("open", "toggle", F, (V) => r(o, V), () => e(o)), u(B, F);
    };
    h(fe, (B) => {
      (e(a) || c() || e(d)) && B(ie);
    });
  }
  return u(l, G), Ct(W);
}
St(["click"]);
var Ws = f("<option> </option>"), Zs = f("<label>Browser draft</label> <select></select>", 1), Xs = f("<p> </p>"), Qs = f('<section class="recovery-banner" aria-label="Local draft recovery"><strong> </strong> <p><!>Restore a browser copy to review it before saving.</p> <!> <!> <div><button class="button button-small" type="button">Restore local draft</button> <button class="button button-secondary button-small" type="button">Download local copy</button> <button class="button button-secondary button-small" type="button">Discard local copy</button> <button class="text-link" type="button">Continue editing</button></div></section>'), $s = f('<section class="recovery-banner" aria-label="Review recovered draft"><strong>Reviewing your browser copy</strong> <p>Autosave resumes when you save this draft.<!></p> <div><button class="button button-small" type="button">Save recovered draft</button><button class="button button-secondary button-small" type="button">Review saved version</button></div></section>'), ei = f('<button class="button button-secondary button-small" type="button">Review browser drafts</button>');
function ti(l, t) {
  Tt(t, !0);
  function c(T) {
    const U = Date.parse(T.time), y = T.draft.title.trim() || "Untitled " + t.contentLabel;
    return Number.isFinite(U) ? y + " · " + new Date(U).toLocaleString() : y;
  }
  var a = Mt(), d = Ge(a);
  {
    var o = (T) => {
      var U = Qs(), y = w(U), j = L(y, !0), b = s(y, 2), Z = w(b);
      {
        var z = (H) => {
          var J = qt();
          k(() => S(J, `The editor shows the saved ${t.contentLabel ?? ""}.`)), u(H, J);
        };
        h(Z, (H) => {
          t.savedVersion && H(z);
        });
      }
      var W = s(b, 2);
      {
        var G = (H) => {
          var J = Zs(), ge = Ge(J), be = s(ge, 2);
          xt(be, 21, () => t.recoveryCopies, (he) => he.key, (he, me) => {
            var q = Ws(), V = L(q, !0), X = {};
            k((ke) => {
              S(V, ke), X !== (X = e(me)) && (q.value = (q.__value = X) ?? "");
            }, [() => c(e(me))]), u(he, q);
          });
          var oe;
          ua(be), k(() => {
            E(ge, "for", t.idPrefix + "-recovery-copy"), E(be, "id", t.idPrefix + "-recovery-copy"), be.disabled = t.restoring, oe !== (oe = t.recovery) && (be.value = (be.__value = oe) ?? "", Na(be, oe));
          }), D("change", be, (he) => t.onselect(t.recoveryCopies[he.currentTarget.selectedIndex])), u(H, J);
        };
        h(W, (H) => {
          t.recoveryCopies.length > 1 && H(G);
        });
      }
      var fe = s(W, 2);
      {
        var ie = (H) => {
          var J = Xs(), ge = L(J);
          k(() => S(ge, `The saved ${t.contentLabel ?? ""} has a different version.`)), u(H, J);
        };
        h(fe, (H) => {
          t.recovery.version !== t.savedVersion && H(ie);
        });
      }
      var B = s(fe, 2), F = w(B), R = s(F, 2), N = s(R, 2), re = s(N, 2);
      k(() => {
        S(j, t.recoveryCopies.length > 1 ? "There are unsaved drafts on this browser." : "There is an unsaved draft on this browser."), F.disabled = t.restoring, R.disabled = t.restoring, N.disabled = t.restoring, re.disabled = t.restoring;
      }), D("click", F, function(...H) {
        var J;
        (J = t.onrestore) == null || J.apply(this, H);
      }), D("click", R, function(...H) {
        var J;
        (J = t.ondownload) == null || J.apply(this, H);
      }), D("click", N, function(...H) {
        var J;
        (J = t.ondiscard) == null || J.apply(this, H);
      }), D("click", re, function(...H) {
        var J;
        (J = t.oncontinue) == null || J.apply(this, H);
      }), u(T, U);
    }, g = (T) => {
      var U = $s(), y = s(w(U), 2), j = s(w(y));
      {
        var b = (G) => {
          var fe = qt();
          k(() => S(fe, `Saving replaces server version ${t.savedVersion ?? ""} with the contents shown here.`)), u(G, fe);
        };
        h(j, (G) => {
          t.savedVersion && t.recoveryReview.version !== t.savedVersion && G(b);
        });
      }
      var Z = s(y, 2), z = w(Z), W = s(z);
      k(() => {
        z.disabled = t.saving || t.conflict, W.disabled = t.saving || t.conflict;
      }), D("click", z, function(...G) {
        var fe;
        (fe = t.onsave) == null || fe.apply(this, G);
      }), D("click", W, function(...G) {
        var fe;
        (fe = t.onreviewsaved) == null || fe.apply(this, G);
      }), u(T, U);
    }, x = (T) => {
      var U = ei();
      k(() => U.disabled = t.locked), D("click", U, function(...y) {
        var j;
        (j = t.onshowcopies) == null || j.apply(this, y);
      }), u(T, U);
    };
    h(d, (T) => {
      t.recovery ? T(o) : t.recoveryReview ? T(g, 1) : t.recoveryCopies.length && !t.dirty && !t.saving && !t.conflict && T(x, 2);
    });
  }
  u(l, a), Ct();
}
St(["change", "click"]);
var ai = f('<p role="status"> </p>'), ri = f("<strong> </strong> ·", 1), ni = f('<h2 class="svelte-40q3by"> </h2> <!> <p>Publishing now saves your latest draft, makes it live, and cancels the queued version.</p> <p><!> <time> </time> </p> <div class="publish-now-actions svelte-40q3by"><button type="button" class="button button-secondary button-small">Keep schedule</button> <button type="button" class="button button-small">Publish now and cancel schedule</button></div>', 1), si = f('<dialog class="publish-now-dialog svelte-40q3by"><!></dialog>');
function ii(l, t) {
  Tt(t, !0);
  let c = Ae(t, "dialog", 15);
  var a = si(), d = w(a);
  {
    var o = (g) => {
      var x = ni(), T = Ge(x), U = L(T), y = s(T, 2);
      {
        var j = (N) => {
          var re = ai(), H = L(re, !0);
          k(() => S(H, t.proposal.message)), u(N, re);
        };
        h(y, (N) => {
          t.proposal.message && N(j);
        });
      }
      var b = s(y, 4), Z = w(b);
      {
        var z = (N) => {
          var re = ri(), H = Ge(re), J = L(H, !0);
          k(() => S(J, t.proposal.schedule.title)), u(N, re);
        };
        h(Z, (N) => {
          t.proposal.schedule.title && N(z);
        });
      }
      var W = s(Z), G = s(W), fe = L(G, !0), ie = s(G), B = s(b, 2), F = w(B), R = s(F, 2);
      k((N) => {
        E(T, "id", t.idPrefix + "-publish-now-title"), S(U, `Publish this ${t.contentLabel ?? ""} now?`), S(W, ` Saved version ${t.proposal.schedule.version ?? ""} · `), E(G, "datetime", t.proposal.schedule.at), S(fe, N), S(ie, ` · ${t.timezone ?? ""}`), R.disabled = t.locked;
      }, [() => new Intl.DateTimeFormat(void 0, { timeZone: t.timezone, dateStyle: "medium", timeStyle: "short" }).format(new Date(t.proposal.schedule.at))]), D("click", F, () => c().close()), D("click", R, function(...N) {
        var re;
        (re = t.onconfirm) == null || re.apply(this, N);
      }), u(g, x);
    };
    h(d, (g) => {
      t.proposal && g(o);
    });
  }
  Qe(a, (g) => c(g), () => c()), k(() => E(a, "aria-labelledby", t.idPrefix + "-publish-now-title")), u(l, a), Ct();
}
St(["click"]);
const oi = /* @__PURE__ */ new Set(["paragraph", "heading", "codeBlock"]);
function Ot(l) {
  return l.replace(/^[ \t\n\r\0\v]+|[ \t\n\r\0\v]+$/g, "");
}
function na(...l) {
  return l.find((t) => typeof t == "string" && t !== "" && t !== "0") ?? "";
}
function li(l, t) {
  switch (l) {
    case "image":
      return na(t.caption, t.alt, "[Image]");
    case "gallery":
      return (t.images ?? []).map((c) => na(c.caption, c.alt, "[Image]")).join(`
`);
    case "file":
      return na(t.title, t.name, "[PDF document]");
    case "video":
      return na(t.caption, t.title, "[Video]");
    case "button":
      return Ot(t.label);
    case "linkCard":
      return Ot(Ot(t.title) + `
` + Ot(t.description));
    case "embed":
      return Ot(t.url) === "" ? "" : Ot(t.title);
    default:
      return null;
  }
}
function ci(l, t, c) {
  const a = [], d = [];
  let o = 0;
  function g(y, j = null, b = 0, Z = b + y.length) {
    if (y === "") return;
    a.push(y);
    const z = o + y.length;
    j && d.push({ start: o, end: z, field: j, from: b, to: Z }), o = z;
  }
  for (const [y, j] of [["title", t], ["excerpt", c]])
    j !== "" && (o && g(`

`), g(j, y));
  const x = o > 0;
  x && g(`

`);
  const T = o;
  function U(y, j) {
    const b = y.type.name;
    if (y.isText || b === "hardBreak") {
      g(y.isText ? y.text : `
`, "body", j);
      return;
    }
    const Z = li(b, y.attrs);
    if (Z !== null) {
      g(Z, "node", j, j + y.nodeSize);
      return;
    }
    y.forEach((z, W, G) => {
      G && !oi.has(b) && g(`
`), U(z, j + 1 + W);
    });
  }
  return U(l, -1), x && o === T && a.pop(), { text: a.join(""), spans: d };
}
function ui(l, t, c) {
  let a = null, d = null;
  for (const o of l) {
    if (o.end <= t) continue;
    if (o.start >= c) break;
    const g = Math.max(o.start, t), x = Math.min(o.end, c), T = o.field === "node" ? o.from : o.from + g - o.start, U = o.field === "node" ? o.to : o.from + x - o.start;
    (d == null ? void 0 : d.field) === o.field && o.field !== "node" ? (d.to = U, d.length += x - g) : d = { field: o.field, from: T, to: U, length: x - g }, (!a || d.length > a.length) && (a = d);
  }
  return a && { field: a.field, from: a.from, to: a.to };
}
function di(l, t, c = "", a = "") {
  if (t.length > 1200 || !Ot(t)) return { status: "missing" };
  const { text: d, spans: o } = ci(l, c, a);
  let g = d.indexOf(t);
  if (g === -1 && t.includes("\r") && (t = t.replace(/\r\n?/g, `
`), g = d.indexOf(t)), g === -1) return { status: "missing" };
  if (d.indexOf(t, g + 1) !== -1) return { status: "multiple" };
  const x = ui(o, g, g + t.length);
  return x ? { status: "found", passage: x } : { status: "missing" };
}
var jr = f('<p class="form-alert" role="alert"> </p>'), vi = f("<option> </option>"), fi = f('<a class="text-link" target="_blank" rel="noopener noreferrer">Arrange series ↗</a>'), gi = f('<section class="settings-section" aria-label="Reading settings"><p class="eyebrow">Reading</p> <!> <label>Post series</label> <select><option>No series</option><!></select> <div class="series-field-actions svelte-z9265a"><button type="button" class="text-link">Create series</button><button type="button" class="text-link">Refresh list</button><!></div> <p class="microcopy">One ordered series per post. Series membership changes when you publish this post.</p> <label class="page-display-option"><input type="checkbox"/><span>Show table of contents</span></label> <p class="microcopy">Built from section headings when the post has at least two. Visitors can collapse it.</p></section> <dialog class="post-series-dialog svelte-z9265a" aria-label="Create a post series"><form><h2 class="svelte-z9265a">Create a series</h2><p class="microcopy">Create the name now. Add the introduction and arrange its posts in Series.</p> <!> <label>Series title</label><input required="" maxlength="100"/> <div class="series-field-actions svelte-z9265a"><button class="button button-small" type="submit"> </button><button class="button button-secondary button-small" type="button">Cancel</button></div></form></dialog>', 1);
function pi(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "value", 19, () => ({})), d = Ae(t, "options", 19, () => []), o = Ae(t, "disabled", 3, !1), g = Ae(t, "onbusy", 3, () => {
  }), x = _(ft(va(() => d()))), T = _(""), U = _(""), y = _(!1), j = _(void 0);
  const b = (P) => t.onchange({ seriesId: a().seriesId ?? null, showToc: a().showToc ?? !1, ...P });
  async function Z() {
    r(U, "");
    try {
      r(x, (await t.request("GET")).items, !0);
    } catch (P) {
      r(U, P.message, !0);
    }
  }
  async function z(P) {
    if (P.preventDefault(), !(e(y) || o())) {
      r(y, !0), g()(!0), r(U, "");
      try {
        const Q = await t.request("POST", { title: e(T) });
        r(x, [...e(x), Q].sort((Re, je) => Re.title.localeCompare(je.title)), !0), b({ seriesId: Q.id }), r(T, ""), e(j).close();
      } catch (Q) {
        r(U, Q.message, !0);
      } finally {
        r(y, !1), g()(!1);
      }
    }
  }
  var W = gi(), G = Ge(W), fe = s(w(G), 2);
  {
    var ie = (P) => {
      var Q = jr(), Re = L(Q, !0);
      k(() => S(Re, e(U))), u(P, Q);
    };
    h(fe, (P) => {
      var Q;
      e(U) && !((Q = e(j)) != null && Q.open) && P(ie);
    });
  }
  var B = s(fe, 2), F = s(B, 2), R = w(F);
  R.value = R.__value = "";
  var N = s(R);
  xt(N, 17, () => e(x), jt, (P, Q) => {
    var Re = vi(), je = L(Re, !0), le = {};
    k(() => {
      S(je, e(Q).title), le !== (le = e(Q).id) && (Re.value = (Re.__value = le) ?? "");
    }), u(P, Re);
  });
  var re;
  ua(F);
  var H = s(F, 2), J = w(H), ge = s(J), be = s(ge);
  {
    var oe = (P) => {
      var Q = fi();
      k(() => E(Q, "href", t.manageUrl)), u(P, Q);
    };
    h(be, (P) => {
      t.manageUrl && P(oe);
    });
  }
  var he = s(H, 4), me = w(he), q = s(G, 2), V = w(q), X = s(w(V), 3);
  {
    var ke = (P) => {
      var Q = jr(), Re = L(Q, !0);
      k(() => S(Re, e(U))), u(P, Q);
    };
    h(X, (P) => {
      e(U) && P(ke);
    });
  }
  var qe = s(X, 2), Ee = s(qe), Me = s(Ee, 2), p = w(Me), I = L(p, !0), C = s(p);
  Qe(q, (P) => r(j, P), () => e(j)), k((P) => {
    E(B, "for", c + "-series"), E(F, "id", c + "-series"), F.disabled = o(), re !== (re = a().seriesId ?? "") && (F.value = (F.__value = re) ?? "", Na(F, re)), J.disabled = o(), ge.disabled = o(), Ht(me, a().showToc ?? !1), me.disabled = o(), E(qe, "for", c + "-new-title"), E(Ee, "id", c + "-new-title"), Ee.disabled = e(y), p.disabled = P, S(I, e(y) ? "Creating…" : "Create and select"), C.disabled = e(y);
  }, [() => e(y) || !e(T).trim()]), D("change", F, (P) => b({ seriesId: P.currentTarget.value || null })), D("click", J, () => {
    r(U, ""), e(j).showModal();
  }), D("click", ge, Z), D("change", me, (P) => b({ showToc: P.currentTarget.checked })), ca("cancel", q, (P) => {
    e(y) && P.preventDefault();
  }), ca("submit", V, z), la(Ee, () => e(T), (P) => r(T, P)), D("click", C, () => e(j).close()), u(l, W), Ct();
}
St(["change", "click"]);
function bi(l) {
  return l.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 160).replace(/-$/g, "");
}
var hi = f('<li class="tag-input-chip"><span> </span><button type="button">×</button></li>'), mi = f('<ul class="tag-input-selected" aria-label="Selected tags"></ul>'), yi = f("<span> </span><small>New tag</small>", 1), _i = f("<span> </span>"), wi = f('<li role="option"><button type="button" tabindex="-1"><!></button></li>'), ki = f('<ul class="tag-input-options" role="listbox" aria-label="Available tags"></ul>'), xi = f('<p class="microcopy" role="status">Creating tag…</p>'), Si = f('<p class="microcopy" role="status">Finding tags…</p>'), Ti = f('<p class="microcopy" role="status"> </p>'), Ci = f('<p class="tag-input-error" role="alert"> </p>'), Ii = f('<div class="tag-input"><label>Tags</label> <!> <div class="tag-input-control"><input type="text" role="combobox" aria-autocomplete="list" autocomplete="off" spellcheck="false" maxlength="100" placeholder="Find or create a tag…"/> <!></div> <p class="microcopy"> </p> <!> <!></div>');
function Pi(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "terms", 19, () => []), d = Ae(t, "selectedIds", 19, () => []), o = Ae(t, "disabled", 3, !1), g = Ae(t, "onsearch", 3, null), x = Ae(t, "oncreate", 3, null);
  const T = c + "-tags", U = c + "-choices", y = c + "-help", j = c + "-error";
  let b, Z, z = _(""), W = _(!1), G = _(0), fe = _([]), ie = _(!1), B = _(!1), F = _(""), R = !1, N = 0, re = 0, H, J, ge;
  const be = (m) => m.trim().replace(/\s+/gu, " "), oe = (m) => be(m).toLowerCase(), he = K(() => d().length >= 50), me = K(() => o() || e(he)), q = K(() => [...new Map([...a(), ...e(fe)].filter((m) => (m == null ? void 0 : m.type) === "tag" && typeof m.id == "string" && typeof m.name == "string").map((m) => [m.id, m])).values()]), V = K(() => d().map((m) => e(q).find(($) => $.id === m)).filter(Boolean)), X = K(() => e(q).find((m) => oe(m.name) === oe(e(z)))), ke = K(() => e(q).filter((m) => !d().includes(m.id) && oe(m.name).includes(oe(e(z)))).sort((m, $) => oe(m.name) === oe(e(z)) ? -1 : oe($.name) === oe(e(z)) ? 1 : m.name.localeCompare($.name)).slice(0, 10)), qe = K(() => !!x() && !!be(e(z)) && [...be(e(z))].length <= 100 && !e(X) && !e(ie)), Ee = K(() => [...e(ke).map((m) => ({ term: m })), ...e(qe) ? [{ create: !0 }] : []]), Me = K(() => e(W) && !e(me) && !e(B) && e(Ee).length > 0), p = K(() => e(Me) && e(Ee)[e(G)] ? U + "-" + e(G) : void 0);
  function I() {
    clearTimeout(H), ++N, J == null || J.abort(), J = null, r(ie, !1);
  }
  function C() {
    r(W, !1), r(G, 0), I();
  }
  function P() {
    if (I(), !g() || e(me) || e(B) || !R) return;
    const m = N, $ = be(e(z)), Oe = new AbortController();
    J = Oe, r(ie, !0), H = setTimeout(async () => {
      try {
        const Ce = await g()($, { signal: Oe.signal });
        if (!R || m !== N || o() || e(he) || Oe.signal.aborted) return;
        r(fe, Array.isArray(Ce) ? Ce : []), r(G, 0);
      } catch (Ce) {
        R && m === N && !Oe.signal.aborted && r(F, Ce.message || "Could not find tags. Try again.", !0);
      } finally {
        R && m === N && r(ie, !1);
      }
    }, 200);
  }
  function Q(m) {
    r(z, m, !0), r(W, !0), r(G, 0), r(F, ""), r(fe, []), P();
  }
  function Re() {
    e(me) || e(B) || (r(W, !0), r(G, 0), P());
  }
  async function je(m) {
    !R || e(me) || e(B) || d().includes(m.id) || (t.onadd(m), r(z, ""), r(F, ""), C(), await yt(), R && !o() && !e(he) && (b != null && b.contains(document.activeElement)) && (Z == null || Z.focus()));
  }
  async function le() {
    if (!R || e(me) || e(B) || !e(qe)) return;
    const m = be(e(z)), $ = ++re, Oe = new AbortController();
    ge = Oe, r(B, !0), r(F, ""), C();
    try {
      const Ce = await x()(m, { signal: Oe.signal });
      if (!R || $ !== re || o() || e(he) || Oe.signal.aborted) return;
      if (!Ce || Ce.type !== "tag" || typeof Ce.id != "string" || typeof Ce.name != "string") throw new Error("The server returned an invalid tag. Try again.");
      d().includes(Ce.id) || t.onadd(Ce), r(z, "");
    } catch (Ce) {
      R && $ === re && !Oe.signal.aborted && (r(F, Ce.message || "Could not create this tag. Try again.", !0), r(W, !!(b != null && b.contains(document.activeElement))));
    } finally {
      R && $ === re && (r(B, !1), ge = null, await yt(), !o() && !e(he) && (b != null && b.contains(document.activeElement)) && (Z == null || Z.focus()));
    }
  }
  async function He(m) {
    var $;
    o() || (t.onremove(m), await yt(), !(!R || o()) && (e(he) ? ($ = b == null ? void 0 : b.querySelector(".tag-input-chip button:not(:disabled)")) == null || $.focus() : Z == null || Z.focus()));
  }
  function Se(m) {
    const $ = e(Ee)[m];
    $ != null && $.term ? je($.term) : $ != null && $.create && le();
  }
  function Ne(m) {
    if (!(m.isComposing || m.keyCode === 229 || m.ctrlKey || m.metaKey || m.altKey || m.shiftKey || e(me) || e(B))) {
      if (m.key === "Escape") {
        e(W) && (m.preventDefault(), m.stopPropagation(), C());
        return;
      }
      if (m.key === "ArrowDown" || m.key === "ArrowUp") {
        if (!e(Ee).length) return;
        m.preventDefault(), e(W) ? r(G, (e(G) + (m.key === "ArrowDown" ? 1 : -1) + e(Ee).length) % e(Ee).length) : (r(W, !0), r(G, m.key === "ArrowDown" ? 0 : e(Ee).length - 1, !0));
      } else m.key === "Enter" && e(W) && e(Ee).length && (m.preventDefault(), Se(Math.min(e(G), e(Ee).length - 1)));
    }
  }
  function we(m) {
    b != null && b.contains(m.relatedTarget) || C();
  }
  da(() => {
    e(me) && (C(), ++re, ge == null || ge.abort(), ge = null, r(B, !1));
  }), Ba(() => (R = !0, () => {
    R = !1, I(), ++re, ge == null || ge.abort();
  }));
  var Y = Ii(), De = w(Y), xe = s(De, 2);
  {
    var ze = (m) => {
      var $ = mi();
      xt($, 21, () => e(V), (Oe) => Oe.id, (Oe, Ce) => {
        var ot = hi(), v = w(ot), A = L(v, !0), se = s(v);
        k(() => {
          S(A, e(Ce).name), se.disabled = o(), E(se, "aria-label", "Remove tag " + e(Ce).name);
        }), D("click", se, () => He(e(Ce).id)), u(Oe, ot);
      }), u(m, $);
    };
    h(xe, (m) => {
      e(V).length && m(ze);
    });
  }
  var ye = s(xe, 2), O = w(ye);
  Qe(O, (m) => Z = m, () => Z);
  var ve = s(O, 2);
  {
    var Te = (m) => {
      var $ = ki();
      xt($, 21, () => e(Ee), jt, (Oe, Ce, ot) => {
        var v = wi();
        let A;
        var se = w(v);
        let _e;
        var pe = w(se);
        {
          var ee = (We) => {
            var ce = yi(), nt = Ge(ce), At = L(nt);
            k((et) => S(At, `Create tag “${et ?? ""}”`), [() => be(e(z))]), u(We, ce);
          }, rt = (We) => {
            var ce = _i(), nt = L(ce, !0);
            k(() => S(nt, e(Ce).term.name)), u(We, ce);
          };
          h(pe, (We) => {
            e(Ce).create ? We(ee) : We(rt, -1);
          });
        }
        k(() => {
          E(v, "aria-selected", ot === e(G)), E(v, "id", U + "-" + ot), A = Rt(v, 1, "", null, A, { chosen: ot === e(G) }), _e = Rt(se, 1, "", null, _e, { "tag-input-create": e(Ce).create });
        }), D("pointerdown", se, (We) => We.preventDefault()), D("click", se, () => Se(ot)), u(Oe, v);
      }), k(() => E($, "id", U)), u(m, $);
    };
    h(ve, (m) => {
      e(Me) && m(Te);
    });
  }
  var Be = s(ye, 2), Ye = L(Be, !0), $e = s(Be, 2);
  {
    var Fe = (m) => {
      var $ = xi();
      u(m, $);
    }, dt = (m) => {
      var $ = Si();
      u(m, $);
    }, It = (m) => {
      var $ = Ti(), Oe = L($, !0);
      k((Ce) => S(Oe, Ce), [() => e(X) && d().includes(e(X).id) ? "This tag is already selected." : "No matching tags."]), u(m, $);
    }, Pt = K(() => e(W) && !e(Ee).length && be(e(z)));
    h($e, (m) => {
      e(B) ? m(Fe) : e(ie) ? m(dt, 1) : e(Pt) && m(It, 2);
    });
  }
  var Ve = s($e, 2);
  {
    var gt = (m) => {
      var $ = Ci(), Oe = L($, !0);
      k(() => {
        E($, "id", j), S(Oe, e(F));
      }), u(m, $);
    };
    h(Ve, (m) => {
      e(F) && m(gt);
    });
  }
  Qe(Y, (m) => b = m, () => b), k(() => {
    E(De, "for", T), E(O, "id", T), E(O, "aria-expanded", e(Me)), E(O, "aria-controls", U), E(O, "aria-activedescendant", e(p)), E(O, "aria-describedby", y + (e(F) ? " " + j : "")), Dt(O, e(z)), O.disabled = e(me), O.readOnly = e(B), E(O, "aria-busy", e(B) || e(ie)), E(Be, "id", y), S(Ye, e(he) ? "Remove a topic to add another. Up to 50 topics per post." : "Choose a tag or type a new name. Press Enter to add it.");
  }), D("focusout", Y, we), ca("focus", O, Re), D("input", O, (m) => Q(m.currentTarget.value)), D("keydown", O, Ne), u(l, Y), Ct();
}
St(["focusout", "click", "input", "keydown", "pointerdown"]);
var Ai = f('<label class="page-display-option"><input type="checkbox"/><span> </span></label>'), Ei = f('<p class="microcopy">No categories yet. Create them in the workspace.</p>'), Ri = f('<div class="page-display-option"><span> </span><button class="text-link danger-text" type="button">Remove</button></div>'), Di = f('<fieldset><legend>Unavailable topics</legend> <p class="microcopy">These topics no longer exist. Remove them before saving.</p> <!></fieldset>'), Ui = f('<p class="microcopy" role="status"> </p>'), Li = f('<section class="settings-section taxonomy-settings"><p class="eyebrow">Organize</p> <fieldset><legend>Categories</legend> <!></fieldset> <!> <!> <!></section>'), Oi = f('<img class="featured-image-preview"/>'), ji = f('<button class="text-link danger-text" type="button">Remove sharing image</button>'), Ni = f('<!> <section class="settings-section seo-settings"><details><summary>Search &amp; sharing</summary> <div class="metadata-fields"><p class="microcopy">Leave these empty to use the document title and summary.</p> <label>Search title</label><input maxlength="200"/> <label>Search description</label><textarea rows="3" maxlength="500"></textarea> <div class="search-result-preview" aria-label="Search result preview"><strong> </strong><p> </p></div> <label>Sharing title</label><input maxlength="200"/> <label>Sharing description</label><textarea rows="3" maxlength="500"></textarea> <p class="metadata-label">Sharing image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Posts use their featured image when no sharing image is selected.</p> <label class="page-display-option"><input type="checkbox"/><span>Hide from search engines</span></label> <p class="microcopy">Adds noindex and excludes this document from the sitemap. This does not make it private.</p></div></details></section>', 1);
function Bi(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "taxonomyIds", 19, () => []), d = Ae(t, "terms", 19, () => []), o = Ae(t, "excerpt", 3, ""), g = Ae(t, "onTagSearch", 3, null), x = Ae(t, "onTagCreate", 3, null), T = Ae(t, "onterms", 3, () => {
  });
  const U = K(() => a().filter((C) => !d().some((P) => P.id === C)));
  function y(C, P) {
    t.onchange({ seo: { ...t.seo, [C]: P } });
  }
  function j(C, P) {
    const Q = P.currentTarget;
    if (t.locked || Q.checked && (a().includes(C) || a().length >= 50)) {
      Q.checked = a().includes(C);
      return;
    }
    t.onchange({ taxonomyIds: Q.checked ? [...a(), C] : a().filter((Re) => Re !== C) });
  }
  var b = Ni(), Z = Ge(b);
  {
    var z = (C) => {
      var P = Li(), Q = s(w(P), 2), Re = s(w(Q), 2);
      xt(Re, 17, () => d().filter((we) => we.type === "category"), jt, (we, Y) => {
        var De = Ai(), xe = w(De), ze = s(xe), ye = L(ze, !0);
        k((O, ve) => {
          Ht(xe, O), xe.disabled = ve, S(ye, e(Y).name);
        }, [() => a().includes(e(Y).id), () => !a().includes(e(Y).id) && a().length >= 50]), D("change", xe, (O) => j(e(Y).id, O)), u(we, De);
      }, (we) => {
        var Y = Ei();
        u(we, Y);
      });
      var je = s(Q, 2);
      {
        let we = K(() => d().filter((Y) => Y.type === "tag"));
        Pi(je, { get terms() {
          return e(we);
        }, get selectedIds() {
          return a();
        }, get disabled() {
          return t.locked;
        }, get onsearch() {
          return g();
        }, get oncreate() {
          return x();
        }, onadd: (Y) => {
          t.locked || a().includes(Y.id) || a().length >= 50 || (T()([Y]), t.onchange({ taxonomyIds: [...a(), Y.id] }));
        }, onremove: (Y) => {
          t.locked || t.onchange({ taxonomyIds: a().filter((De) => De !== Y) });
        } });
      }
      var le = s(je, 2);
      {
        var He = (we) => {
          var Y = Di(), De = s(w(Y), 4);
          xt(De, 17, () => e(U), jt, (xe, ze) => {
            var ye = Ri(), O = w(ye), ve = L(O), Te = s(O);
            k((Be, Ye) => {
              S(ve, `Topic ${Be ?? ""}`), Te.disabled = t.locked, E(Te, "aria-label", Ye);
            }, [() => e(ze).slice(0, 8), () => "Remove unavailable topic " + e(ze).slice(0, 8)]), D("click", Te, () => t.onchange({ taxonomyIds: a().filter((Be) => Be !== e(ze)) })), u(xe, ye);
          }), k(() => Y.disabled = t.locked), u(we, Y);
        };
        h(le, (we) => {
          e(U).length && we(He);
        });
      }
      var Se = s(le, 2);
      {
        var Ne = (we) => {
          var Y = Ui(), De = L(Y);
          k(() => S(De, `${a().length ?? ""} terms selected. ${a().length > 50 ? "Choose up to 50 before saving." : "Remove one to choose another."}`)), u(we, Y);
        };
        h(Se, (we) => {
          a().length >= 50 && we(Ne);
        });
      }
      k(() => Q.disabled = t.locked), u(C, P);
    };
    h(Z, (C) => {
      t.isPost && C(z);
    });
  }
  var W = s(Z, 2), G = w(W), fe = s(w(G), 2), ie = s(w(fe), 2), B = s(ie), F = s(B, 2), R = s(F), N = s(R, 2), re = w(N), H = L(re, !0), J = s(re), ge = L(J, !0), be = s(N, 2), oe = s(be), he = s(oe, 2), me = s(he), q = s(me, 4);
  {
    var V = (C) => {
      var P = Oi();
      k(() => {
        E(P, "src", t.seo.socialImage.src), E(P, "alt", t.seo.socialImage.alt || "");
      }), u(C, P);
    };
    h(q, (C) => {
      t.seo.socialImage && C(V);
    });
  }
  var X = s(q, 2), ke = w(X), qe = L(ke, !0), Ee = s(ke);
  {
    var Me = (C) => {
      var P = ji();
      k(() => P.disabled = t.locked), D("click", P, () => y("socialImage", null)), u(C, P);
    };
    h(Ee, (C) => {
      t.seo.socialImage && C(Me);
    });
  }
  var p = s(X, 4), I = w(p);
  k(() => {
    E(ie, "for", c + "-seo-title"), E(B, "id", c + "-seo-title"), Dt(B, t.seo.title), B.disabled = t.locked, E(F, "for", c + "-description"), E(R, "id", c + "-description"), Dt(R, t.seo.description), R.disabled = t.locked, S(H, t.seo.title || t.title || "Untitled"), S(ge, t.seo.description || o() || "Your page summary will appear here."), E(be, "for", c + "-social-title"), E(oe, "id", c + "-social-title"), Dt(oe, t.seo.socialTitle), oe.disabled = t.locked, E(he, "for", c + "-social-description"), E(me, "id", c + "-social-description"), Dt(me, t.seo.socialDescription), me.disabled = t.locked, ke.disabled = t.locked, S(qe, t.seo.socialImage ? "Change sharing image" : "Choose sharing image"), Ht(I, t.seo.noIndex), I.disabled = t.locked;
  }), D("input", B, (C) => y("title", C.currentTarget.value)), D("input", R, (C) => y("description", C.currentTarget.value)), D("input", oe, (C) => y("socialTitle", C.currentTarget.value)), D("input", me, (C) => y("socialDescription", C.currentTarget.value)), D("click", ke, function(...C) {
    var P;
    (P = t.onimage) == null || P.apply(this, C);
  }), D("change", I, (C) => y("noIndex", C.currentTarget.checked)), u(l, b), Ct();
}
St(["change", "click", "input"]);
const Mr = /^[a-z][a-zA-Z0-9]{0,39}$/;
function ut(l) {
  if (!l || typeof l != "object" || Array.isArray(l)) return [];
  if (Object.hasOwn(l, "areas")) {
    if (Object.keys(l).length !== 1 || !l.areas || typeof l.areas != "object" || Array.isArray(l.areas) || Object.keys(l.areas).length > 8) return [];
    const t = {};
    for (const c of Object.keys(l.areas).sort()) {
      const a = Nr(l.areas[c]);
      if (!Mr.test(c) || !a || a.area !== c) return [];
      t[c] = a;
    }
    return Object.keys(t).length ? { areas: t } : [];
  }
  return Nr(l) || [];
}
function Nr(l) {
  if (!l || typeof l != "object" || Array.isArray(l)) return null;
  const t = l.mode;
  if (t === "default" || !["none", "variation"].includes(t) || typeof l.theme != "string" || l.theme.length > 40 || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(l.theme) || typeof l.area != "string" || !Mr.test(l.area)) return null;
  const c = t === "variation" ? ["mode", "theme", "area", "variationId"] : ["mode", "theme", "area"];
  if (Object.keys(l).some((d) => !c.includes(d))) return null;
  const a = { mode: t, theme: l.theme, area: l.area };
  if (t === "variation") {
    if (typeof l.variationId != "string" || !/^[a-f0-9]{32}$/.test(l.variationId)) return null;
    a.variationId = l.variationId;
  }
  return a;
}
function Fr(l, t, c = !1) {
  const a = ut(l);
  if (Array.isArray(a)) return [];
  const d = [t.area, ...t.aliases || []];
  if (a.areas) {
    const o = d.find((g) => Object.hasOwn(a.areas, g));
    return o ? a.areas[o] : [];
  }
  return d.includes(a.area) || c ? a : [];
}
function zi(l, t, c, a = !1) {
  const d = ut(l), o = ut(c);
  if (!a && !d.areas) return o;
  const g = Array.isArray(d) ? {} : d.areas ? { ...d.areas } : { [d.area]: d };
  for (const x of [t.area, ...t.aliases || []]) delete g[x];
  if (!Array.isArray(o)) {
    if (Object.keys(g).length >= 8) throw new RangeError("Remove unavailable overrides before adding another sidebar exception.");
    g[t.area] = { ...o, area: t.area };
  }
  return ut({ areas: g });
}
function qi(l, t) {
  const c = ut(l);
  if (!c.areas) return [];
  const a = t.flatMap((d) => [d.area, ...d.aliases || []]);
  return Object.keys(c.areas).filter((d) => !a.includes(d));
}
function Vr(l, t = {}) {
  const c = ut(l);
  return Array.isArray(c) ? "default" : c.areas ? Vr(Fr(c, t), t) : !t.supported || c.theme !== t.theme || ![t.area, ...t.aliases || []].includes(c.area) ? "unavailable" : c.mode === "none" ? t.allowNone ? "none" : "unavailable" : t.allowVariations && (t.variations || []).some((a) => a.id === c.variationId) ? c.variationId : "unavailable";
}
var Mi = f('<h3 class="svelte-v8xtk7"> </h3>'), Fi = f('<span class="sidebar-override-badge svelte-v8xtk7"> </span>'), Vi = f('<option disabled="">Saved choice unavailable</option>'), Ki = f("<option>No sidebar</option>"), Ji = f("<option> </option>"), Yi = f(`<p class="sidebar-choice-warning svelte-v8xtk7" role="status">The saved sidebar choice is unavailable in this theme. The website follows the site default.
                        Choose another option or reset this page.</p>`), Gi = f('<button class="text-link sidebar-choice-reset svelte-v8xtk7" type="button"> </button>'), Hi = f('<p class="microcopy"> </p>'), Wi = f('<details class="sidebar-override svelte-v8xtk7"><summary class="svelte-v8xtk7"> <!></summary> <div class="sidebar-override-fields svelte-v8xtk7"><label> </label> <select class="svelte-v8xtk7"><option>Follow site default</option><!><!><!></select> <!> <p class="microcopy">An exception changes this page when published. Shared sidebars are still edited in Appearance.</p> <!> <!></div></details>'), Zi = f('<p class="microcopy">This theme uses its own layout and does not offer page sidebar overrides.</p>'), Xi = f('<div class="sidebar-region svelte-v8xtk7"><!> <div class="sidebar-inheritance svelte-v8xtk7"><span class="sidebar-inheritance-label svelte-v8xtk7"> </span> <strong class="svelte-v8xtk7"> </strong> <p class="microcopy svelte-v8xtk7"><!></p></div> <!></div>');
function Qi(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "value", 19, () => []), d = Ae(t, "locked", 3, !1), o = Ae(t, "loading", 3, !1), g = Ae(t, "multiple", 3, !1);
  const x = c + "-sidebar", T = K(() => Vr(a(), t.options)), U = K(() => t.options.inheritedLabel || "Theme layout"), y = K(() => t.options.contextLabel || "Pages");
  let j = K(() => e(T) !== "default"), b = _(void 0);
  function Z(q) {
    if (d() || o()) return;
    const V = q.currentTarget.value;
    if (V === "default") {
      z();
      return;
    }
    if (!t.options.supported) return;
    let X;
    if (V === "none" && t.options.allowNone) X = { mode: "none", theme: t.options.theme, area: t.options.area };
    else {
      const ke = (t.options.variations || []).find((qe) => qe.id === V);
      t.options.allowVariations && ke && (X = ut(ke.choice));
    }
    (!X || t.onchange(X) === !1) && (q.currentTarget.value = e(T));
  }
  async function z() {
    var q;
    d() || o() || (t.onchange([]), r(j, !1), await yt(), (q = e(b)) == null || q.focus());
  }
  var W = Xi(), G = w(W);
  {
    var fe = (q) => {
      var V = Mi(), X = L(V, !0);
      k(() => S(X, t.options.label || "Sidebar")), u(q, V);
    };
    h(G, (q) => {
      g() && q(fe);
    });
  }
  var ie = s(G, 2), B = w(ie), F = L(B, !0), R = s(B, 2), N = L(R, !0), re = s(R, 2), H = w(re);
  {
    var J = (q) => {
      var V = qt();
      k((X) => S(V, `Follows the ${X ?? ""} default in Appearance. Published sidebar
                changes apply automatically.`), [() => e(y).toLowerCase()]), u(q, V);
    }, ge = (q) => {
      var V = qt(`The saved page override is unavailable,
                so this page follows the site default.`);
      u(q, V);
    }, be = (q) => {
      var V = qt();
      k((X) => S(V, `The default for ${X ?? ""} is managed in Appearance.
                This page uses an override below.`), [() => e(y).toLowerCase()]), u(q, V);
    };
    h(H, (q) => {
      e(T) === "default" ? q(J) : e(T) === "unavailable" ? q(ge, 1) : q(be, -1);
    });
  }
  var oe = s(ie, 2);
  {
    var he = (q) => {
      var V = Wi(), X = w(V), ke = w(X), qe = s(ke);
      {
        var Ee = (O) => {
          var ve = Fi(), Te = L(ve, !0);
          k(() => S(Te, e(T) === "unavailable" ? "Unavailable" : "Custom")), u(O, ve);
        };
        h(qe, (O) => {
          e(T) !== "default" && O(Ee);
        });
      }
      Qe(X, (O) => r(b, O), () => e(b));
      var Me = s(X, 2), p = w(Me), I = L(p, !0), C = s(p, 2), P = w(C);
      P.value = P.__value = "default";
      var Q = s(P);
      {
        var Re = (O) => {
          var ve = Vi();
          ve.value = ve.__value = "unavailable", u(O, ve);
        };
        h(Q, (O) => {
          e(T) === "unavailable" && O(Re);
        });
      }
      var je = s(Q);
      {
        var le = (O) => {
          var ve = Ki();
          ve.value = ve.__value = "none", u(O, ve);
        };
        h(je, (O) => {
          t.options.supported && t.options.allowNone && O(le);
        });
      }
      var He = s(je);
      {
        var Se = (O) => {
          var ve = Mt(), Te = Ge(ve);
          xt(Te, 17, () => t.options.variations || [], jt, (Be, Ye) => {
            var $e = Ji(), Fe = L($e, !0), dt = {};
            k(() => {
              S(Fe, e(Ye).name), dt !== (dt = e(Ye).id) && ($e.value = ($e.__value = dt) ?? "");
            }), u(Be, $e);
          }), u(O, ve);
        };
        h(He, (O) => {
          t.options.supported && t.options.allowVariations && O(Se);
        });
      }
      var Ne;
      ua(C);
      var we = s(C, 2);
      {
        var Y = (O) => {
          var ve = Yi();
          u(O, ve);
        };
        h(we, (O) => {
          e(T) === "unavailable" && O(Y);
        });
      }
      var De = s(we, 4);
      {
        var xe = (O) => {
          var ve = Gi(), Te = L(ve, !0);
          k(() => {
            ve.disabled = d() || o(), S(Te, g() ? "Reset this sidebar" : "Reset to site default");
          }), D("click", ve, z), u(O, ve);
        };
        h(De, (O) => {
          e(T) !== "default" && O(xe);
        });
      }
      var ze = s(De, 2);
      {
        var ye = (O) => {
          var ve = Hi(), Te = L(ve);
          k(() => S(Te, `No reusable sidebars have been published for this ${g() ? "region" : "theme"} yet.`)), u(O, ve);
        };
        h(ze, (O) => {
          t.options.supported && t.options.allowVariations && !(t.options.variations || []).length && O(ye);
        });
      }
      k(() => {
        S(ke, g() ? "Override this sidebar" : "Override for this page"), E(p, "for", x), S(I, g() ? t.options.label : "This page's sidebar"), E(C, "id", x), C.disabled = d() || o(), Ne !== (Ne = e(T)) && (C.value = (C.__value = Ne) ?? "", Na(C, Ne));
      }), D("change", C, Z), qr("open", "toggle", V, (O) => r(j, O), () => e(j)), u(q, V);
    }, me = (q) => {
      var V = Zi();
      u(q, V);
    };
    h(oe, (q) => {
      t.options.supported || e(T) !== "default" ? q(he) : q(me, -1);
    });
  }
  k(() => {
    E(W, "data-sidebar-region", t.options.area || "default"), S(F, e(T) === "default" ? g() ? "Site default" : "Sidebar" : "Site default sidebar"), S(N, e(U));
  }), u(l, W), Ct();
}
St(["change", "click"]);
var $i = f(`<div class="sidebar-choice-warning svelte-1pfn81n" role="status"><p class="svelte-1pfn81n">This page also has saved overrides for regions no longer offered by this theme. They are kept until you
                remove them.</p><button class="text-link svelte-1pfn81n" type="button">Remove unavailable overrides</button></div>`), eo = f('<button class="text-link sidebar-choice-reset-all svelte-1pfn81n" type="button">Reset all sidebars to site defaults</button>'), to = f('<a class="text-link svelte-1pfn81n" target="_blank" rel="noopener noreferrer">Manage site sidebars <span aria-hidden="true">&#8599;</span></a>'), ao = f('<button class="text-link svelte-1pfn81n" type="button"> </button>'), ro = f('<p class="sidebar-choice-warning svelte-1pfn81n" role="alert"> </p>'), no = f('<section class="settings-section sidebar-selection svelte-1pfn81n"><p class="eyebrow">Site layout</p> <!> <!> <div class="sidebar-choice-actions svelte-1pfn81n"><!> <!> <!></div> <!></section>');
function so(l, t) {
  Tt(t, !0);
  let c = Ae(t, "value", 19, () => []), a = Ae(t, "locked", 3, !1), d = _(void 0), o = _(va(() => t.options));
  const g = K(() => {
    var p;
    return (p = e(o).regions) != null && p.length ? e(o).regions : [e(o)];
  }), x = K(() => e(g).length > 1), T = K(() => qi(c(), e(g))), U = K(() => ut(c())), y = K(() => !Array.isArray(e(U))), j = K(() => e(y) && !e(U).areas && !e(g).some((p) => [p.area, ...p.aliases || []].includes(e(U).area)));
  let b = _(!1), Z = _(""), z = !1, W = 0, G = null, fe;
  function ie(p, I) {
    if (a() || e(b)) return !1;
    try {
      const C = e(j) && p === e(g)[0] ? [] : c(), P = zi(C, p, I, e(x));
      return r(Z, ""), t.onchange(P), !0;
    } catch (C) {
      return r(Z, C.message || "This sidebar exception could not be changed.", !0), !1;
    }
  }
  async function B() {
    var p, I;
    await yt(), (I = (p = e(d)) == null ? void 0 : p.querySelector("summary, .sidebar-choice-actions a, .sidebar-choice-actions button")) == null || I.focus();
  }
  function F() {
    a() || e(b) || (r(Z, ""), t.onchange([]), B());
  }
  function R() {
    if (a() || e(b) || !e(U).areas) return;
    const p = Object.fromEntries(Object.entries(e(U).areas).filter(([I]) => !e(T).includes(I)));
    r(Z, ""), t.onchange(ut({ areas: p })), B();
  }
  function N(p) {
    return p && typeof p == "object" && !Array.isArray(p) && typeof p.supported == "boolean" && typeof p.theme == "string" && (p.area === null || typeof p.area == "string") && (p.label === void 0 || typeof p.label == "string") && (p.aliases === void 0 || Array.isArray(p.aliases) && p.aliases.every((I) => typeof I == "string")) && (p.contextLabel === void 0 || typeof p.contextLabel == "string") && (p.inheritedLabel === void 0 || typeof p.inheritedLabel == "string") && (p.inheritedMode === void 0 || ["theme", "none", "area", "variation"].includes(p.inheritedMode)) && typeof p.allowNone == "boolean" && typeof p.allowVariations == "boolean" && Array.isArray(p.variations) && p.variations.every((I) => I && typeof I == "object" && !Array.isArray(I) && typeof I.id == "string" && /^[a-f0-9]{32}$/.test(I.id) && typeof I.name == "string" && ut(I.choice).variationId === I.id && I.choice.theme === p.theme && [p.area, ...p.aliases || []].includes(I.choice.area));
  }
  function re(p) {
    return N(p) && (p.manageUrl === null || p.manageUrl === void 0 || typeof p.manageUrl == "string") && typeof p.refreshUrl == "string" && (p.regions === void 0 || Array.isArray(p.regions) && p.regions.length <= 8 && p.regions.every((I) => N(I) && I.theme === p.theme && typeof I.area == "string" && /^[a-z][a-zA-Z0-9]{0,39}$/.test(I.area)) && new Set(p.regions.map((I) => I.area)).size === p.regions.length);
  }
  async function H() {
    if (!z || a() || e(b) || !e(o).refreshUrl) return;
    const p = ++W;
    G = new AbortController();
    const I = G;
    r(b, !0), r(Z, ""), fe = setTimeout(() => I.abort(), 1e4);
    try {
      if (new URL(e(o).refreshUrl, window.location.href).origin !== window.location.origin) throw new Error("Sidebar choices must be refreshed from this site.");
      const P = await fetch(e(o).refreshUrl, { credentials: "same-origin", headers: { Accept: "application/json" }, signal: I.signal }), Q = await P.json().catch(() => null);
      if (!z || p !== W) return;
      if (!P.ok || P.redirected) throw new Error("Sidebar choices could not be refreshed. Check your session and try again.");
      if (!re(Q)) throw new Error("Sidebar choices could not be read. Try refreshing them again.");
      r(o, Q);
    } catch (C) {
      z && p === W && r(Z, C.name === "AbortError" ? "Refreshing sidebar choices took too long. Try again." : C.message || "Sidebar choices could not be refreshed. Try again.", !0);
    } finally {
      clearTimeout(fe), z && p === W && (r(b, !1), G = null);
    }
  }
  Ba(() => {
    z = !0;
    const p = () => {
      H();
    };
    return window.addEventListener("focus", p), () => {
      z = !1, ++W, clearTimeout(fe), G == null || G.abort(), window.removeEventListener("focus", p);
    };
  });
  var J = no(), ge = s(w(J), 2);
  xt(ge, 19, () => e(g), (p) => p.area || "default", (p, I, C) => {
    {
      let P = K(() => Fr(c(), e(I), e(C) === 0 && e(j)));
      Qi(p, { get value() {
        return e(P);
      }, get options() {
        return e(I);
      }, get locked() {
        return a();
      }, get loading() {
        return e(b);
      }, get multiple() {
        return e(x);
      }, onchange: (Q) => ie(e(I), Q) });
    }
  });
  var be = s(ge, 2);
  {
    var oe = (p) => {
      var I = $i(), C = s(w(I));
      k(() => C.disabled = a() || e(b)), D("click", C, R), u(p, I);
    };
    h(be, (p) => {
      e(T).length && p(oe);
    });
  }
  var he = s(be, 2), me = w(he);
  {
    var q = (p) => {
      var I = eo();
      k(() => I.disabled = a() || e(b)), D("click", I, F), u(p, I);
    };
    h(me, (p) => {
      (e(x) || e(T).length) && e(y) && p(q);
    });
  }
  var V = s(me, 2);
  {
    var X = (p) => {
      var I = to();
      k(() => {
        E(I, "href", e(o).manageUrl), E(I, "aria-disabled", a() || e(b));
      }), D("click", I, (C) => {
        (a() || e(b)) && C.preventDefault();
      }), u(p, I);
    };
    h(V, (p) => {
      e(o).supported && e(o).manageUrl && p(X);
    });
  }
  var ke = s(V, 2);
  {
    var qe = (p) => {
      var I = ao(), C = L(I, !0);
      k(() => {
        I.disabled = a() || e(b), S(C, e(b) ? "Refreshing…" : "Refresh choices");
      }), D("click", I, H), u(p, I);
    };
    h(ke, (p) => {
      e(o).refreshUrl && p(qe);
    });
  }
  var Ee = s(he, 2);
  {
    var Me = (p) => {
      var I = ro(), C = L(I, !0);
      k(() => S(C, e(Z))), u(p, I);
    };
    h(Ee, (p) => {
      e(Z) && p(Me);
    });
  }
  Qe(J, (p) => r(d, p), () => e(d)), k(() => {
    E(J, "aria-label", e(x) ? "Page sidebars" : "Page sidebar"), E(J, "aria-busy", e(b));
  }), u(l, J), Ct();
}
St(["click"]);
function io(l) {
  if (!l.tagsUrl) return null;
  function t(a) {
    return a && /^[a-f0-9]{32}$/.test(a.id) && a.type === "tag" && typeof a.name == "string" && typeof a.slug == "string";
  }
  async function c(a, d) {
    const o = await fetch(a, { credentials: "same-origin", ...d, headers: { Accept: "application/json", ...d == null ? void 0 : d.headers } }).catch((x) => {
      throw x.name === "AbortError" ? x : new Error("Could not reach the tag library. Check your connection and try again.");
    }), g = await o.json().catch(() => ({}));
    if (!o.ok || o.redirected)
      throw o.redirected || [401, 403].includes(o.status) ? new Error("Your session may have expired. Sign in again before creating tags.") : new Error(g.message || g.detail || "Could not update tags. Try again.");
    return g;
  }
  return { async search(a, { signal: d } = {}) {
    const o = new URL(l.tagsUrl, window.location.origin);
    o.searchParams.set("search", a), o.searchParams.set("limit", "10");
    const g = await c(o, { signal: d });
    if (!Array.isArray(g.items) || !g.items.every(t)) throw new Error("The tag library returned an invalid response. Try again.");
    return g.items;
  }, async create(a, { signal: d } = {}) {
    const o = await c(l.tagsUrl, { method: "POST", signal: d, headers: { "Content-Type": "application/json", "X-CSRF-Token": l.csrf }, body: JSON.stringify({ name: a }) });
    if (!t(o)) throw new Error("The tag library returned an invalid response. Try again.");
    return o;
  } };
}
function sa(l) {
  const t = { title: "", description: "", socialTitle: "", socialDescription: "", socialImage: null, noIndex: !1 };
  if (!l || typeof l != "object" || Array.isArray(l)) return t;
  for (const a of ["title", "description", "socialTitle", "socialDescription"]) typeof l[a] == "string" && (t[a] = l[a]);
  t.noIndex = l.noIndex === !0;
  const c = l.socialImage;
  return t.socialImage = c && typeof c == "object" && !Array.isArray(c) && za(c.src) && typeof c.alt == "string" ? { ...c } : null, t;
}
function ia(l) {
  return Array.isArray(l) ? [...new Set(l.filter((t) => typeof t == "string" && /^[a-f0-9]{32}$/.test(t)))] : [];
}
const oa = { name: "blog.posts", maxInstances: 10, defaultsForDocument({ document: l }) {
  let t = !1;
  return l.descendants((c) => {
    c.type.name === "dynamicBlock" && c.attrs.name === "blog.posts" && (t = !0);
  }), { showPagination: !t };
}, validateInstances: (l) => l.filter((t) => t.showPagination !== !1).length <= 1, help: "One feed can show pagination. Turn it off on the others to show a fixed selection.", label: "Blog posts", glyph: "▦", description: "A live list or grid of published posts", keywords: "blog posts feed query grid cards articles list", defaults: { layout: "grid", cardLayout: "theme", columns: 3, pageSize: 9, showPagination: !0, showImage: !0, showExcerpt: !0, showDate: !0 }, fields: [{ key: "layout", label: "Layout", type: "select", options: [{ value: "grid", label: "Grid" }, { value: "list", label: "List" }] }, { key: "cardLayout", label: "Card layout", type: "select", options: [{ value: "theme", label: "Theme default" }, { value: "equal", label: "Equal cards" }] }, { key: "columns", label: "Columns", type: "select", options: [{ value: 2, label: "Two" }, { value: 3, label: "Three" }] }, { key: "pageSize", label: "Posts to show", type: "number", min: 1, max: 24 }, { key: "showPagination", label: "Show pagination", type: "checkbox" }, { key: "showImage", label: "Show featured images", type: "checkbox" }, { key: "showExcerpt", label: "Show excerpts", type: "checkbox" }, { key: "showDate", label: "Show publication dates", type: "checkbox" }], renderPreview({ node: l, document: t }) {
  const c = { ...oa.defaults, ...l.attrs.settings }, a = t.createElement("div");
  a.className = "blog-feed-editor-preview", a.dataset.layout = c.layout, a.style.setProperty("--feed-columns", String(c.columns)), a.setAttribute("aria-label", "Example post cards");
  const d = c.layout === "list" ? Math.min(3, c.pageSize) : Math.min(c.columns, c.pageSize);
  for (let g = 0; g < d; g++) {
    const x = t.createElement("div");
    if (x.className = "blog-feed-example-card", c.showImage) {
      const y = t.createElement("span");
      y.className = "blog-feed-example-image", y.textContent = "▧", y.setAttribute("aria-hidden", "true"), x.append(y);
    }
    const T = t.createElement("div");
    if (c.showDate) {
      const y = t.createElement("span");
      y.className = "blog-feed-example-date", y.textContent = "Publication date", T.append(y);
    }
    const U = t.createElement("strong");
    if (U.textContent = "Post title", T.append(U), c.showExcerpt) {
      const y = t.createElement("span");
      y.className = "blog-feed-example-excerpt", y.textContent = "A short introduction to the story.", T.append(y);
    }
    x.append(T), a.append(x);
  }
  const o = t.createElement("p");
  return o.className = "blog-feed-example-note", o.textContent = "Example layout · Preview shows your live published posts.", c.cardLayout === "equal" && (o.textContent += " Equal cards; theme styling is shown in Preview."), c.showPagination || (o.textContent += ` Limited to the latest ${c.pageSize} ${c.pageSize === 1 ? "post" : "posts"}; pagination is off.`), a.append(o), a;
} };
function oo(l = []) {
  return { ...oa, defaults: { ...oa.defaults, categoryId: null, tagId: null }, fields: [...oa.fields, ...["category", "tag"].map((t) => ({ key: t + "Id", label: t === "category" ? "Category filter" : "Tag filter", type: "select", options: [{ value: null, label: "All " + (t === "category" ? "categories" : "tags") }, ...l.filter((c) => c.type === t).map((c) => ({ value: c.id, label: c.name }))] }))] };
}
function lo(l = {}) {
  const t = oo(l.taxonomyTerms || []);
  return (Array.isArray(l.customBlocks) ? l.customBlocks : [t]).filter((a) => l.contentType !== "post" || a.name !== "blog.posts").map((a) => {
    if (a.name === "blog.posts") {
      const d = new Map(t.fields.map((o) => [o.key, o]));
      for (const o of a.fields || []) d.set(o.key, o);
      return { ...a, defaults: { ...t.defaults, ...a.defaults }, fields: [...d.values()], defaultsForDocument: t.defaultsForDocument, validateInstances: t.validateInstances, renderPreview: t.renderPreview };
    }
    return { ...a, renderPreview: ({ document: d }) => {
      const o = d.createElement("div"), g = d.createElement("p");
      g.textContent = a.description || "Live content supplied by an installed plugin.";
      const x = d.createElement("p");
      return x.className = "dynamic-block-help", x.textContent = "Open Preview to see this block on your page.", o.append(g, x), o;
    } };
  });
}
class co {
  constructor({ read: t, send: c, version: a, onSaving: d = () => {
  }, onSaved: o = () => {
  }, onError: g = () => {
  } }) {
    Object.assign(this, { read: t, send: c, version: a, onSaving: d, onSaved: o, onError: g }), this.saved = JSON.stringify(t()), this.running = null, this.blocked = !1;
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
const Br = (l) => l + ":copy:";
function uo() {
  let l = null;
  const t = (a) => !!(a != null && a.key) && localStorage.getItem(a.key) === a.raw;
  function c(a) {
    t(a) && localStorage.removeItem(a.key), a === l && (l = null);
  }
  return { list(a, d) {
    const o = Array.from({ length: localStorage.length }, (x, T) => localStorage.key(T)), g = [];
    for (const x of o) {
      if (!x || ![a, d].some((U) => x === U || x.startsWith(Br(U)))) continue;
      const T = localStorage.getItem(x);
      if (T)
        try {
          const U = JSON.parse(T);
          U && typeof U == "object" && g.push({ ...U, key: x, raw: T });
        } catch {
        }
    }
    return g.sort((x, T) => (Date.parse(T.time) || 0) - (Date.parse(x.time) || 0));
  }, save(a, d) {
    const o = JSON.stringify(d);
    if ((l == null ? void 0 : l.scope) === a && l.serialized === o && t(l)) return;
    const g = Array.from(crypto.getRandomValues(new Uint32Array(4)), (y) => y.toString(16).padStart(8, "0")).join(""), x = { scope: a, serialized: o, key: Br(a) + g, raw: JSON.stringify({ ...d, time: (/* @__PURE__ */ new Date()).toISOString() }) }, { key: T } = x;
    localStorage.setItem(T, x.raw);
    const U = l;
    l = x, c(U);
  }, clear() {
    c(l);
  }, discard: c, has: t, release() {
    const a = l;
    return l = null, a ? { ...JSON.parse(a.raw), key: a.key, raw: a.raw } : null;
  } };
}
function vo(l, { pageId: t, savedVersion: c, isPost: a, page: d }) {
  var x;
  const { draft: o } = l;
  if (typeof l.id != "string" || !/^[a-f0-9]{32}$/.test(l.id) || c > 0 && l.id !== t || ((x = o == null ? void 0 : o.document) == null ? void 0 : x.version) !== 1 || typeof o.title != "string" || typeof o.slug != "string" || o.showTitle !== void 0 && typeof o.showTitle != "boolean" || o.showDate !== void 0 && typeof o.showDate != "boolean" || a && o.excerpt !== void 0 && typeof o.excerpt != "string" || a && o.featuredImage != null && (typeof o.featuredImage != "object" || Array.isArray(o.featuredImage) || !za(o.featuredImage.src) || typeof o.featuredImage.alt != "string"))
    return null;
  const g = { title: o.title, slug: o.slug, document: o.document, showTitle: o.showTitle ?? !0, showDate: o.showDate ?? !0, seo: sa(o.seo ?? d.seo), ...a ? { excerpt: o.excerpt ?? "", featuredImage: o.featuredImage ?? null, taxonomyIds: ia(o.taxonomyIds ?? d.taxonomyIds), reading: o.reading ?? d.reading ?? { seriesId: null, showToc: !1 } } : { sidebar: ut(o.sidebar ?? d.sidebar) } };
  return { ...l, draft: g };
}
const fo = "Could not reach the server. Your writing is still in this tab. Check your connection and retry.", go = "Your session may have expired. Keep this tab open and sign in again in another tab.";
function po({ csrf: l, contentLabel: t, pageId: c, fetch: a = (...d) => fetch(...d) }) {
  async function d(x, T, U, y = "Could not save. Check your connection and try again.") {
    const j = await a(x, { method: T, credentials: "same-origin", headers: { "Content-Type": "application/json", Accept: "application/json", "X-CSRF-Token": l }, body: U === void 0 ? void 0 : JSON.stringify(U) }).catch(() => {
      throw new Error(fo);
    }), b = await j.json().catch(() => null);
    if (!j.ok || j.redirected) {
      const Z = j.redirected || j.status === 401 || j.status === 403 ? go : (b == null ? void 0 : b.message) || (b == null ? void 0 : b.detail) || y;
      throw Object.assign(new Error(Z), { status: j.status, draftChanged: (b == null ? void 0 : b.draftChanged) === !0, scheduleConflict: (b == null ? void 0 : b.code) === "schedule_conflict", schedule: (b == null ? void 0 : b.schedule) ?? null });
    }
    return b;
  }
  async function o(x, T, U) {
    const y = await d(x, T, U);
    if (!y || typeof y != "object" || Array.isArray(y))
      throw new Error("The server returned unreadable settings. Please retry.");
    return y;
  }
  async function g(x, T, U) {
    const y = await d(x, T, U);
    if (!bo(y, c()))
      throw new Error("The server returned an unreadable " + t + " response. Your writing is still in this tab. Please retry.");
    return y;
  }
  return { json: d, metadata: o, draft: g };
}
function bo(l, t) {
  return !!l && !Array.isArray(l) && l.id === t && Number.isSafeInteger(l.version) && l.version >= 1 && typeof l.title == "string" && typeof l.slug == "string" && ["draft", "published"].includes(l.status) && typeof l.hasUnpublishedChanges == "boolean" && (l.publishedSlug === null || typeof l.publishedSlug == "string");
}
const Kr = "cms89.editor.settings";
function ho() {
  try {
    return globalThis.localStorage.getItem(Kr) !== "hidden";
  } catch {
    return !0;
  }
}
function ja(l) {
  try {
    globalThis.localStorage.setItem(Kr, l ? "shown" : "hidden");
  } catch {
  }
}
var mo = f('<button type="button" class="button button-secondary button-small">Exit focus</button>'), yo = f('<a class="back-link"><span aria-hidden="true">←</span> </a>'), _o = f('<a class="text-link editor-menu-link">Add to site menu</a>'), zr = f('<button type="button" class="button button-secondary button-small"> </button>'), wo = f("<a>History</a>"), ko = f('<a target="_blank" rel="noopener noreferrer"> </a>'), xo = f('<button type="button">Focus</button>'), So = f('<button type="button" class="button button-small"> </button>'), To = f('<a class="button button-small" target="_blank" rel="noopener noreferrer"> </a>'), Co = f('<section class="editor-home-setup svelte-19qm393" aria-label="Homepage setup"><p class="svelte-19qm393">Visitors see a holding page at your site address. Choose this page as your homepage in Navigation.</p> <a class="button button-secondary button-small">Use as homepage</a></section>'), Io = f('<button type="button" class="button button-secondary button-small">Retry save</button>'), Po = f("<a>Reload latest version</a>"), Ao = f('<div><!><button type="button" class="button button-secondary button-small">Download local copy</button><!></div>'), Eo = f('<div class="editor-error" role="alert"><strong> </strong><p> </p> <!></div>'), Ro = f('<p class="editor-error">Browser recovery is unavailable. Keep this tab open until the draft is saved.</p>'), Do = f('<p class="settings-note" role="status">Editorial review is unavailable for this draft.</p>'), Uo = f('<div class="document-kicker"><span class="status-dot"></span> </div> <label class="sr-only"> </label> <textarea class="document-title" rows="1" maxlength="200"></textarea>', 1), Lo = f('<div class="writing-footer"><span> <span>·</span> </span><button class="text-link" type="button"> </button></div>'), Oo = f('<button type="button">☷</button>'), jo = f('<p class="settings-note">There are unpublished changes.</p>'), No = f('<p class="microcopy">This page has a fixed address. You can choose it as your homepage in Navigation.</p>'), Bo = f('<p class="microcopy">Publishing a new URL keeps old links working.</p>'), zo = f('<img class="featured-image-preview"/> <label>Alternative text</label> <input class="featured-image-alt" maxlength="500" placeholder="Describe the image, or leave empty for decoration"/>', 1), qo = f('<button class="text-link danger-text" type="button">Remove featured image</button>'), Mo = f(`<section class="settings-section featured-image-settings"><p class="eyebrow">Featured image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Used as the post header and its thumbnail in blog cards. Choose an existing library image
                            or upload one to reuse.</p></section> <section class="settings-section"><label>Excerpt</label> <textarea class="post-excerpt" rows="4" maxlength="500" placeholder="A short introduction to your post"></textarea> <p class="microcopy">Shown in the blog listing. Leave it empty to use a short summary of your content.</p></section>`, 1), Fo = f('<button type="button"> </button>'), Vo = f('<nav aria-label="Document outline"></nav>'), Ko = f('<p class="microcopy">Headings will appear here as your page takes shape.</p>'), Jo = f('<button class="text-link danger-text unpublish-button" type="button"> </button>'), Yo = f('<aside class="writing-settings" tabindex="-1"><section class="settings-section"><div class="writing-settings-heading"><h2> </h2> <button type="button" class="button button-secondary button-small">Close settings</button></div> <span><span class="status-dot"></span> </span> <!> <label> </label><div class="document-slug"><span> </span><input maxlength="160"/></div> <!> <p class="microcopy">Saving keeps changes in your draft. Publishing updates the website.</p></section> <!> <!> <!> <!> <section class="settings-section"><p class="eyebrow">Display</p> <label class="page-display-option"><input type="checkbox"/><span> </span></label> <label class="page-display-option"><input type="checkbox"/><span>Show publication date</span></label> <p class="microcopy"> </p></section> <!> <section class="settings-section"><p class="eyebrow"> </p> <!></section> <section class="settings-section writing-shortcuts"><p class="eyebrow">A little help</p><p><kbd>/</kbd> Insert a block</p><p><kbd>:</kbd> Add an emoji</p><p><kbd>Ctrl / ⌘ B</kbd> Make it bold</p><p><kbd>Ctrl / ⌘ Z</kbd> Undo a change</p><p><kbd>Ctrl / ⌘ S</kbd> Save draft</p></section> <!></aside>'), Go = f('<p role="status">Preparing your preview…</p>'), Ho = f('<div><p role="alert"> </p><button class="button button-secondary button-small" type="button">Retry preview</button></div>'), Wo = f('<iframe sandbox="allow-same-origin"></iframe>'), Zo = f('<div class="preview-frame-wrap"><!></div>'), Xo = f('<div><div class="editor-topbar"><div class="editor-context"><!> <span role="status"><span class="status-dot"></span> </span> <!></div> <div class="editor-top-actions"><button type="button" class="button button-secondary button-small">Save draft</button> <button type="button" class="button button-secondary button-small">Preview</button> <!> <!> <details class="editor-actions-menu"><summary class="button button-secondary button-small" aria-label="More editor actions">More <span aria-hidden="true">⋯</span></summary> <div class="editor-actions-menu-items"><button type="button">Document settings</button> <!> <!> <!></div></details> <!></div></div> <!> <!> <!> <!> <!> <div><!> <!></div> <!> <!> <!> <!> <dialog class="rich-preview-dialog"><div class="rich-preview-toolbar"><div><strong> </strong><small>Draft content · only visible to you</small></div><div class="preview-size-controls"><button type="button">Desktop</button><button type="button">Mobile</button></div><button type="button" class="icon-button" aria-label="Close preview">×</button></div> <!></dialog> <!></div>');
function il(l, t) {
  const c = Ft();
  Tt(t, !0);
  const a = va(() => t.config), d = a.contentType === "post", o = !!a.page.routeKey, g = d ? "post" : "page", x = d ? "Post" : "Page", T = vs(a), U = a.galleryItemUrl ? (n, i) => T.gallery(n, i) : null, y = io(a);
  let j = _(a.taxonomyTerms || []), b = _(0);
  const Z = lo(a);
  let z;
  const W = c + "-title", G = c + "-slug", fe = c + "-excerpt";
  let ie = _(ft(a.page.title)), B = _(ft(a.page.slug)), F = _(ft(a.page.excerpt ?? "")), R = _(a.page.featuredImage ?? null), N = _(!1), re = _(!1), H = _(sa(a.page.seo)), J = _(ut(a.page.sidebar)), ge = _(ia(a.page.taxonomyIds)), be = _(a.page.reading || { seriesId: null, showToc: !1 }), oe = _(ft(a.page.showTitle ?? !0)), he = _(ft(a.page.showDate ?? !0)), me = _(a.page.document), q = _(ft(a.page.status)), V = _(ft(a.homepageSetupUrl ?? null)), X = _({ id: a.page.id, schedule: a.initialSchedule ?? null }), ke = _(0), qe = _(!1), Ee = _(null), Me = _(void 0), p = _(null), I = _(null), C = _(null), P = _(!1), Q = _(null), Re = _(ft(a.page.publishedSlug)), je = _(ft(a.page.hasUnpublishedChanges)), le = _(ft(a.page.version)), He = _(""), Se = _(!1), Ne = _(!1), we = _(!1), Y = _(!1), De = _(""), xe = _(null), ze = _([]), ye = _(null), O = _(!1), ve = _(!0), Te = _(!1), Be, Ye, $e = _(null), Fe = _(ft(ho())), dt = _(!1), It = _([]), Pt = _(0), Ve = _(null), gt = _(null), m = _(!1), $ = _(""), Oe = _(""), Ce = _("desktop"), ot = _(!1), v = _(null), A, se = _(null), _e, pe, ee, rt, We = !1, ce = _(ft(a.page.id)), nt = K(() => {
    var n;
    return ((n = e(X)) == null ? void 0 : n.id) === e(ce) ? e(X).schedule : null;
  }), At = K(() => {
    var n;
    return { scheduled: e(q) === "published" ? "Published · update scheduled" : "Scheduled", paused: "Schedule paused", failed: "Schedule failed", processing: "Publishing scheduled draft" }[(n = e(nt)) == null ? void 0 : n.status];
  }), et = K(() => a.reviewUrl && e(Q) !== e(ce));
  const Ut = a.listLabel || (d ? "Posts" : "Pages"), _t = K(() => e(q) === "published" && e(Re) ? (a.publicBase || "/") + (a.isHomepage ? "" : e(Re)) : null), fa = K(() => e(He) || (e(le) === 0 ? "New draft" : e(q) !== "published" ? "Draft saved" : e(je) ? "Draft saved · Live version unchanged" : "Live version up to date")), Vt = K(() => e(q) !== "published" || e(je) || e(Se) || !!e(nt)), Wt = K(() => {
    var n;
    return (n = a.menuSetupUrl) == null ? void 0 : n.replace(a.page.id, e(ce));
  }), Et = uo(), Zt = a.recoveryKey.slice(0, a.recoveryKey.lastIndexOf(":") + 1), Xt = Zt + "new", Kt = () => e(le) > 0 ? Zt + e(ce) : a.recoveryKey;
  let Nt = a.page.version === 0, Ie = !1;
  const Ke = () => ({ title: e(ie), slug: e(B), document: e(me), showTitle: e(oe), showDate: e(he), seo: e(H), ...d ? { excerpt: e(F), featuredImage: e(R), taxonomyIds: e(ge), reading: e(be) } : { sidebar: e(J) } }), Lt = (n = "") => a.saveUrl.replace(a.page.id, e(ce)) + n, qa = () => a.editUrl.replace(a.page.id, e(ce)), Ue = K(() => e(we) || e(qe) || !!e(xe));
  function Jr() {
    const n = new URL(a.historyUrl.replace(a.page.id, e(ce)), window.location.href);
    return (window.location.hash === "#publication" || e(dt)) && n.searchParams.set("back[panel]", "publication"), n.pathname + n.search;
  }
  function Yr() {
    A && (A.style.height = "auto", A.style.height = A.scrollHeight + "px");
  }
  da(() => {
    e(ie), requestAnimationFrame(Yr);
  });
  const ga = po({ csrf: a.csrf, contentLabel: g, pageId: () => e(ce) }), Gr = ga.json, pa = ga.metadata, ba = ga.draft;
  function ha() {
    var i, M;
    const n = Ke();
    try {
      const ne = (i = e(ye)) == null ? void 0 : i.source;
      return ne && JSON.stringify(n) === JSON.stringify(ne.draft) && Et.has(ne) ? (Et.clear(), !0) : (Et.save(Kt(), { id: e(ce), version: ((M = e(ye)) == null ? void 0 : M.version) ?? (ee == null ? void 0 : ee.version) ?? e(le), draft: n }), !0);
    } catch {
      return r(ve, !1), !1;
    }
  }
  function Ma() {
    try {
      Et.clear();
    } catch {
      r(ve, !1);
    }
  }
  function ma(n) {
    try {
      Et.discard(n);
    } catch {
      r(ve, !1);
    }
  }
  function ya() {
    if (e(le) === 0) return;
    const n = new URL(qa(), window.location.href);
    n.hash = window.location.hash, n.href !== window.location.href && history.replaceState(history.state, "", n), window.document.title = "Edit " + g + " · CMS89";
  }
  function lt() {
    !ee || e(xe) || (r(Se, ee.dirty, !0), e(Se) ? (ha(), r(He, e(ye) ? "Reviewing local draft · autosave paused" : "Unsaved changes", !0), clearTimeout(rt), !e(Y) && !e(ye) && (rt = setTimeout(() => wt().catch(() => {
    }), 1100))) : (r(ye, null), Ma(), r(He, "")));
  }
  async function wt() {
    if (clearTimeout(rt), !(!ee || e(xe)))
      return ee.flush();
  }
  async function Hr(n) {
    if (n.defaultPrevented || n.button !== 0 || n.ctrlKey || n.metaKey || n.shiftKey || n.altKey) return;
    if (We) {
      n.preventDefault();
      return;
    }
    if (!ee || !ee.dirty && !ee.running || e(Ue) || e(Y) || e(ye) || e(b)) return;
    n.preventDefault();
    const i = n.currentTarget.href;
    We = !0;
    try {
      await wt(), Ie || window.location.assign(i);
    } catch {
    } finally {
      We = !1;
    }
  }
  async function Wr(n, i) {
    ra(b);
    try {
      return await y.create(n, i);
    } finally {
      ra(b, -1);
    }
  }
  function _a(n) {
    r(X, { id: e(ce), schedule: n });
  }
  async function Fa(n, i = "") {
    r(Ee, { schedule: n, message: i }), await yt(), e(Me).open || e(Me).showModal();
  }
  function Zr() {
    e(nt) ? Fa(e(nt)) : wa();
  }
  function Xr() {
    var i;
    const n = (i = e(Ee)) == null ? void 0 : i.schedule.revision;
    e(Me).close(), wa("publish", n);
  }
  async function wa(n = "publish", i = null) {
    var ne, ae, Je;
    if (e(Ue) || e(ye) || e(Y) || e(b)) return;
    const M = window.document.activeElement === e(p);
    r(we, !0), (ne = e(v)) == null || ne.setEditable(!1, !1), r(De, "");
    try {
      if (await wt(), ee.version === 0) throw new Error("Write a title or some content and save the draft first.");
      const ue = { version: ee.version };
      n === "publish" && a.publicationUrl && (ue.scheduleRevision = i);
      const de = await ba(Lt("/" + n), "POST", ue);
      ee.version = r(le, de.version, !0), r(q, de.status, !0), r(je, de.hasUnpublishedChanges, !0), r(Re, de.publishedSlug, !0), n === "publish" && (Nt = !1), r(V, de.homepageSetupUrl ?? null, !0), _a(null), ra(ke), r(He, n === "publish" ? "Published. Your website is up to date." : "Unpublished. Your draft is kept.", !0), n === "publish" && M && (await yt(), window.document.activeElement === window.document.body && ((ae = e(I)) == null || ae.focus({ preventScroll: !0 })));
    } catch (ue) {
      ue.scheduleConflict ? (_a(ue.schedule), ra(ke), ue.schedule ? Fa(ue.schedule, ue.message) : r(De, ue.message, !0)) : (r(De, ue.message, !0), ue.status === 409 && (r(Y, !0), ee.blocked = !0));
    } finally {
      r(we, !1), (Je = e(v)) == null || Je.setEditable(!e(xe), !1);
    }
  }
  function Qr(n) {
    var i;
    r(qe, n, !0), (i = e(v)) == null || i.setEditable(!n && !e(xe), !1);
  }
  async function $r(n, i) {
    const M = () => e(v) && !e(Ue) && !e(Se) && !e(Y) && e(le) === i;
    if (!M()) return null;
    const { status: ne, passage: ae } = di(e(v).state.doc, n, e(ie), e(F));
    if (!ae) return ne;
    const { field: Je, from: ue, to: de } = ae;
    if (Je === "body" || Je === "node") {
      e(v).view.focus();
      const Pe = e(v).chain();
      Je === "body" ? Pe.setTextSelection({ from: ue, to: de }) : Pe.setNodeSelection(ue), Pe.scrollIntoView().run();
    } else {
      if (Je === "excerpt" && (!e(Fe) || e(Te)) && (r(Fe, !0), r(Te, !1), await yt()), !M()) return null;
      const Pe = Je === "title" ? A : e(se);
      Pe == null || Pe.focus(), Pe == null || Pe.setSelectionRange(ue, de);
    }
    return ne;
  }
  async function Va() {
    if (await wt(), !(ee != null && ee.version)) throw new Error("Write a title or some content and save the draft first.");
    return ee.version;
  }
  async function Ka() {
    var n;
    Be.open = !1, r(Te, !e(Te)), await yt(), (n = e(Te) ? e($e) : Ye) == null || n.focus({ preventScroll: !0 });
  }
  function en() {
    r(Fe, !1), r(dt, !1), ja(!1), Ye.focus();
  }
  async function ka(n = !1) {
    Be.open = !1, r(Fe, !0), r(dt, n, !0), n || ja(!0), r(Te, !1), await yt();
    const i = z == null ? void 0 : z.querySelector(n ? ".publication-panel" : ".writing-settings"), M = n ? i == null ? void 0 : i.querySelector("details") : null;
    M && (M.open = !0), i == null || i.focus({ preventScroll: !0 }), i == null || i.scrollIntoView({ block: "nearest" });
  }
  function Ja() {
    pe == null || pe.abort(), pe = null, r(m, !1), r(ot, !1), _e.open && _e.close();
  }
  async function Ya() {
    pe == null || pe.abort();
    const n = new AbortController(), i = () => pe === n && _e.open;
    pe = n, r(m, !0), r(ot, !0), r($, ""), r(Oe, ""), _e.open || _e.showModal();
    try {
      const M = await fetch(a.previewUrl, { method: "POST", credentials: "same-origin", signal: n.signal, headers: { "Content-Type": "application/json", "X-CSRF-Token": a.csrf }, body: JSON.stringify({ title: e(ie), document: e(me), showTitle: e(oe), showDate: e(he), seo: e(H), ...!d && e(le) > 0 ? { pageId: e(ce) } : {}, ...d ? { excerpt: e(F), featuredImage: e(R), taxonomyIds: e(ge), reading: e(be), ...e(le) > 0 ? { postId: e(ce) } : {} } : { sidebar: e(J) } }) });
      if (!i()) return;
      if (!M.ok || M.redirected) throw new Error("Preview could not be loaded.");
      const ne = await M.text();
      i() && r($, ne, !0);
    } catch {
      i() && r(Oe, "Preview could not be loaded. Your draft is still here.");
    } finally {
      i() && (r(ot, !1), pe = null);
    }
  }
  function xa(n) {
    r(ie, n.title, !0), r(B, n.slug, !0), d ? (r(F, n.excerpt ?? "", !0), r(R, n.featuredImage ?? null), r(ge, ia(n.taxonomyIds)), r(be, n.reading ?? { seriesId: null, showToc: !1 })) : r(J, ut(n.sidebar)), r(H, sa(n.seo)), r(oe, n.showTitle ?? !0, !0), r(he, n.showDate ?? !0, !0), e(v).commands.setContent(n.document), r(me, Lr(e(v)));
  }
  async function Ga(n) {
    if (!(n === e(ce) || e(le) > 0)) {
      r(ce, n, !0);
      try {
        const i = await ba(Lt(), "GET");
        xa(i), ee.acceptCurrent(), ee.version = r(le, i.version, !0), r(q, i.status, !0), r(Re, i.publishedSlug, !0), r(je, i.hasUnpublishedChanges, !0), Nt = !1;
      } catch (i) {
        if (i.status !== 404)
          throw r(ce, a.page.id, !0), i;
      }
    }
  }
  function tn(n) {
    return vo(n, { pageId: e(ce), savedVersion: e(le), isPost: d, page: a.page });
  }
  function Jt() {
    try {
      const n = ee.saved;
      r(ze, Et.list(Kt(), Xt).map(tn).filter((i) => i ? i.id !== e(ce) || JSON.stringify(i.draft) !== n ? !0 : (ma(i), !1) : !1));
    } catch {
      r(ve, !1);
    }
  }
  function Qt(n) {
    var i;
    r(xe, n), r(De, ""), (i = e(v)) == null || i.setEditable(!n, !1);
  }
  async function Sa() {
    var n;
    if (await yt(), e(xe)) {
      const i = z == null ? void 0 : z.querySelector('[aria-label="Local draft recovery"]');
      (n = (i == null ? void 0 : i.querySelector("select")) ?? (i == null ? void 0 : i.querySelector("button"))) == null || n.focus();
    } else A == null || A.focus();
  }
  function Ta(n = !1) {
    Jt(), Qt(e(ze)[0] ?? null), n && Sa();
  }
  function Ha() {
    Qt(null), Sa();
  }
  async function an() {
    if (!e(xe) || e(O)) return;
    const n = e(xe);
    r(O, !0);
    try {
      await Ga(n.id), r(ye, { version: n.version ?? 0, source: n }), xa(n.draft), Ha(), lt(), ya(), e(Se) || Jt();
    } catch (i) {
      r(De, i.message, !0);
    } finally {
      r(O, !1);
    }
  }
  function rn() {
    const i = { ...Et.release() ?? e(ye).source, id: e(ce), version: e(ye).version, draft: structuredClone(Ke()) };
    r(ye, null), r(xe, i), xa(JSON.parse(ee.saved)), r(Se, !1), Qt(i), Jt(), r(ze, [i, ...e(ze).filter((M) => M.key !== i.key)]), r(He, "Viewing saved version"), Sa();
  }
  async function nn() {
    if (!e(xe) || e(O)) return;
    const n = e(xe);
    r(O, !0);
    try {
      await Ga(n.id), e(le) === 0 && r(ce, a.page.id, !0), ma(n), ya(), Ta(!0), r(He, "");
    } catch (i) {
      r(De, i.message, !0);
    } finally {
      r(O, !1);
    }
  }
  function Wa() {
    var ae;
    const n = ((ae = e(xe)) == null ? void 0 : ae.draft) ?? Ke(), i = new Blob([JSON.stringify(n, null, 2)], { type: "application/json" }), M = URL.createObjectURL(i), ne = window.document.createElement("a");
    ne.href = M, ne.download = (n.slug || g + "-draft") + ".json", ne.click(), setTimeout(() => URL.revokeObjectURL(M), 1e3);
  }
  function sn(n) {
    r(v, n), r(me, Lr(n)), ee = new co({ read: Ke, version: e(le), send: (i) => ba(Lt(), "PUT", i), onSaving: () => {
      r(Ne, !0), r(He, "Saving draft…"), r(De, "");
    }, onSaved: (i, M) => {
      var ae;
      if (Ie) return;
      r(Ne, !1);
      const ne = (ae = e(ye)) == null ? void 0 : ae.source;
      r(ye, null), ne && ma(ne), r(le, i.version, !0), r(q, i.status, !0), r(je, i.hasUnpublishedChanges, !0), r(Re, i.publishedSlug, !0), JSON.stringify(Ke()) === JSON.stringify(M) && (r(ie, i.title, !0), r(B, i.slug, !0), d && (r(F, i.excerpt ?? e(F), !0), r(R, i.featuredImage ?? null), r(ge, ia(i.taxonomyIds ?? e(ge)))), r(H, sa(i.seo ?? e(H))), d || r(J, ut(i.sidebar ?? e(J))), r(oe, i.showTitle ?? e(oe), !0), r(he, i.showDate ?? e(he), !0), ee.acceptCurrent(), Ma()), r(Se, ee.dirty, !0), r(He, e(Se) ? "Saving latest changes…" : "", !0), ya(), e(Se) && ha(), (ne || e(ze).length) && Jt();
    }, onError: (i) => {
      if (Ie) return;
      r(Ne, !1), r(Se, ee.dirty, !0), r(Y, ee.blocked, !0), r(De, i.message, !0);
      const M = ha();
      r(He, e(Y) ? M ? "Conflict — draft kept locally" : "Conflict — draft kept in this tab" : "Not saved — retry when connected", !0);
    } }), Ta();
  }
  function on(n, i) {
    r(me, n), r(Pt, i.words, !0), r(It, i.outline), lt();
  }
  Ba(() => {
    const n = (ae) => {
      (ee != null && ee.dirty || e(Ne) || e(we) || e(qe) || e(b)) && (ae.preventDefault(), ae.returnValue = "");
    }, i = () => {
      !e(Y) && !e(ye) && wt().catch(() => {
      });
    }, M = (ae) => {
      var Je, ue;
      !ee || e(xe) || e(ye) || e(Se) || e(Ne) || e(O) || (ae.key === null || (Je = ae.key) != null && Je.startsWith(Kt()) || (ue = ae.key) != null && ue.startsWith(Xt)) && Jt();
    }, ne = (ae) => {
      ae.isComposing || ae.keyCode === 229 || ae.defaultPrevented || (ae.key === "Escape" && Be.open && Be.contains(ae.target) ? (ae.preventDefault(), Be.open = !1, Ye.focus()) : (ae.ctrlKey || ae.metaKey) && ae.key.toLowerCase() === "s" && (ae.preventDefault(), wt().catch(() => {
      })));
    };
    return window.addEventListener("beforeunload", n), window.addEventListener("online", i), window.addEventListener("storage", M), z.addEventListener("keydown", ne), a.publicationUrl && window.location.hash === "#publication" && ka(!0), () => {
      Ie = !0, pe == null || pe.abort(), pe = null, clearTimeout(rt), window.removeEventListener("beforeunload", n), window.removeEventListener("online", i), window.removeEventListener("storage", M), z.removeEventListener("keydown", ne);
    };
  });
  var $t = Xo();
  let Za;
  var Xa = w($t), Qa = w(Xa), $a = w(Qa);
  {
    var ln = (n) => {
      var i = mo();
      Qe(i, (M) => r($e, M), () => e($e)), D("click", i, Ka), u(n, i);
    }, cn = (n) => {
      var i = yo(), M = s(w(i));
      k(() => {
        E(i, "href", a.listUrl), E(i, "aria-label", "Back to " + Ut), S(M, ` ${Ut ?? ""}`);
      }), D("click", i, Hr), u(n, i);
    };
    h($a, (n) => {
      e(Te) ? n(ln) : n(cn, -1);
    });
  }
  var Ca = s($a, 2);
  let er;
  var un = s(w(Ca), 1, !0), dn = s(Ca, 2);
  {
    var vn = (n) => {
      var i = _o();
      k(() => E(i, "href", e(Wt))), u(n, i);
    };
    h(dn, (n) => {
      e(_t) && e(Wt) && !e(Te) && n(vn);
    });
  }
  var fn = s(Qa, 2), Ia = w(fn), Pa = s(Ia, 2), tr = s(Pa, 2);
  {
    var gn = (n) => {
      var i = zr(), M = L(i, !0);
      k(() => {
        i.disabled = e(Ue) || !e(v) || e(ye) || e(Y) || e(b) > 0 || e(P), S(M, e(P) ? "Reviewing…" : "Review draft");
      }), D("click", i, () => {
        var ne;
        return (ne = e(C)) == null ? void 0 : ne.run();
      }), u(n, i);
    };
    h(tr, (n) => {
      e(et) && n(gn);
    });
  }
  var ar = s(tr, 2);
  {
    var pn = (n) => {
      var i = zr(), M = L(i, !0);
      k(() => {
        i.disabled = e(Ue) || !e(v), S(M, e(nt) ? "Manage schedule" : "Publication");
      }), D("click", i, () => ka(!0)), u(n, i);
    };
    h(ar, (n) => {
      a.publicationUrl && n(pn);
    });
  }
  var ea = s(ar, 2), rr = w(ea);
  Qe(rr, (n) => Ye = n, () => Ye);
  var bn = s(rr, 2), Aa = w(bn), nr = s(Aa, 2);
  {
    var hn = (n) => {
      var i = wo();
      k((M) => E(i, "href", M), [() => Jr()]), u(n, i);
    };
    h(nr, (n) => {
      e(le) > 0 && a.historyUrl && n(hn);
    });
  }
  var sr = s(nr, 2);
  {
    var mn = (n) => {
      var i = ko(), M = L(i);
      k(() => {
        E(i, "href", e(_t)), S(M, `View live ${g} ↗`);
      }), u(n, i);
    };
    h(sr, (n) => {
      e(_t) && e(Vt) && n(mn);
    });
  }
  var yn = s(sr, 2);
  {
    var _n = (n) => {
      var i = xo();
      k(() => i.disabled = e(Ue)), D("click", i, Ka), u(n, i);
    };
    h(yn, (n) => {
      e(Te) || n(_n);
    });
  }
  Qe(ea, (n) => Be = n, () => Be);
  var wn = s(ea, 2);
  {
    var kn = (n) => {
      var i = So(), M = L(i, !0);
      Qe(i, (ne) => r(p, ne), () => e(p)), k(() => {
        i.disabled = e(Ue) || e(ye) || !e(v) || e(Y) || e(Ne) || e(b) > 0 || e(le) === 0 && !e(Se), S(M, e(we) ? "Publishing…" : e(nt) ? "Publish now" : e(q) === "published" ? "Update live " + g : "Publish");
      }), D("click", i, Zr), u(n, i);
    }, xn = (n) => {
      var i = To(), M = L(i);
      Qe(i, (ne) => r(I, ne), () => e(I)), k(() => {
        E(i, "href", e(_t)), S(M, `View live ${g} ↗`);
      }), u(n, i);
    };
    h(wn, (n) => {
      e(Vt) || !e(_t) ? n(kn) : n(xn, -1);
    });
  }
  var ir = s(Xa, 2);
  {
    var Sn = (n) => {
      var i = Co(), M = s(w(i), 2);
      k(() => E(M, "href", e(V))), u(n, i);
    };
    h(ir, (n) => {
      !d && e(q) === "published" && e(V) && n(Sn);
    });
  }
  var or = s(ir, 2);
  ti(or, { get idPrefix() {
    return c;
  }, get contentLabel() {
    return g;
  }, get savedVersion() {
    return e(le);
  }, get recovery() {
    return e(xe);
  }, get recoveryCopies() {
    return e(ze);
  }, get recoveryReview() {
    return e(ye);
  }, get restoring() {
    return e(O);
  }, get saving() {
    return e(Ne);
  }, get conflict() {
    return e(Y);
  }, get dirty() {
    return e(Se);
  }, get locked() {
    return e(Ue);
  }, onselect: Qt, onrestore: an, ondownload: Wa, ondiscard: nn, oncontinue: Ha, onsave: () => wt().catch(() => {
  }), onreviewsaved: rn, onshowcopies: () => Ta(!0) });
  var lr = s(or, 2);
  {
    var Tn = (n) => {
      var i = Eo(), M = w(i), ne = L(M, !0), ae = s(M), Je = L(ae, !0), ue = s(ae, 2);
      {
        var de = (Pe) => {
          var st = Ao(), vt = w(st);
          {
            var it = (pt) => {
              var ht = Io();
              D("click", ht, () => wt().catch(() => {
              })), u(pt, ht);
            };
            h(vt, (pt) => {
              e(Y) || pt(it);
            });
          }
          var Xe = s(vt), ct = s(Xe);
          {
            var tt = (pt) => {
              var ht = Po();
              k((Da) => E(ht, "href", Da), [() => qa()]), u(pt, ht);
            };
            h(ct, (pt) => {
              e(Y) && pt(tt);
            });
          }
          D("click", Xe, Wa), u(Pe, st);
        };
        h(ue, (Pe) => {
          e(xe) || Pe(de);
        });
      }
      k(() => {
        S(ne, e(Y) ? "Your work is still here." : "Something needs your attention."), S(Je, e(De));
      }), u(n, i);
    };
    h(lr, (n) => {
      e(De) && n(Tn);
    });
  }
  var cr = s(lr, 2);
  {
    var Cn = (n) => {
      var i = Ro();
      u(n, i);
    };
    h(cr, (n) => {
      e(ve) || n(Cn);
    });
  }
  var ur = s(cr, 2);
  {
    var In = (n) => {
      var i = Mt(), M = Ge(i);
      Ur(M, () => e(ce), (ne) => {
        {
          let ae = K(() => e(Se) || e(Y)), Je = K(() => e(Ue) || !e(v) ? null : $r);
          Qe(Hs(ne, { get version() {
            return e(le);
          }, get changed() {
            return e(ae);
          }, prepare: Va, get locate() {
            return e(Je);
          }, onunavailable: () => {
            r(Q, e(ce), !0);
          }, request: (ue, de) => Gr(a.reviewUrl.replace(a.page.id, e(ce)), ue, de, "The review service is unavailable. Please retry."), get busy() {
            return e(P);
          }, set busy(ue) {
            r(P, ue, !0);
          } }), (ue) => r(C, ue), () => e(C));
        }
      }), u(n, i);
    }, Pn = (n) => {
      var i = Do();
      u(n, i);
    };
    h(ur, (n) => {
      e(et) ? n(In) : e(Q) === e(ce) && n(Pn, 1);
    });
  }
  var Ea = s(ur, 2);
  let dr;
  var vr = w(Ea);
  {
    const n = (de) => {
      var Pe = Uo(), st = Ge(Pe), vt = s(w(st), 1, !0), it = s(st, 2), Xe = L(it), ct = s(it, 2);
      Qe(ct, (tt) => A = tt, () => A), k(() => {
        S(vt, e(q) === "published" ? e(je) || e(Se) ? "Published · draft changes" : "Published " + g : "Private draft"), E(it, "for", W), S(Xe, `${x} title`), E(ct, "id", W), E(ct, "placeholder", "Untitled " + g), ct.disabled = e(Ue);
      }), D("keydown", ct, (tt) => {
        var pt;
        tt.key === "Enter" && (tt.preventDefault(), (pt = e(v)) == null || pt.commands.focus());
      }), D("input", ct, (tt) => {
        r(ie, tt.currentTarget.value.replace(/[\r\n]+/g, " "), !0), tt.currentTarget.value = e(ie), Nt && r(B, bi(e(ie)), !0), lt();
      }), la(ct, () => e(ie), (tt) => r(ie, tt)), u(de, Pe);
    }, i = (de) => {
      var Pe = Lo(), st = w(Pe), vt = w(st), it = s(vt, 2), Xe = s(st), ct = L(Xe, !0);
      k((tt) => {
        S(vt, `${e(Pt) ?? ""}
                        ${e(Pt) === 1 ? "word" : "words"} `), S(it, ` ${tt ?? ""} min read`), Xe.disabled = !e(Se) || e(Ne) || e(Ue) || e(Y), S(ct, e(Ne) ? "Saving…" : "Save draft");
      }, [() => Math.max(1, Math.ceil(e(Pt) / 220))]), D("click", Xe, () => wt().catch(() => {
      })), u(de, Pe);
    }, M = (de) => {
      var Pe = Mt(), st = Ge(Pe);
      {
        var vt = (it) => {
          var Xe = Oo();
          k(() => {
            E(Xe, "aria-label", x + " settings"), E(Xe, "title", x + " settings"), E(Xe, "aria-pressed", e(Fe)), Xe.disabled = e(Ue);
          }), D("click", Xe, () => {
            r(Fe, !e(Fe)), ja(e(Fe));
          }), u(it, Xe);
        };
        h(st, (it) => {
          e(Te) || it(vt);
        });
      }
      u(de, Pe);
    };
    let ne = K(() => !e(Ue)), ae = K(() => x + " content"), Je = K(() => a.patternsUrl ? (de) => {
      r(gt, { ...de, mode: "insert" });
    } : null), ue = K(() => a.patternsUrl ? (de) => {
      r(gt, { ...de, mode: "save" });
    } : null);
    fs(vr, { get customBlocks() {
      return Z;
    }, get resolveGallery() {
      return U;
    }, get initialDocument() {
      return a.page.document;
    }, get editable() {
      return e(ne);
    }, get ariaLabel() {
      return e(ae);
    }, get isImageSource() {
      return za;
    }, get isFileSource() {
      return bs;
    }, get onRequestPatterns() {
      return e(Je);
    }, get onSavePattern() {
      return e(ue);
    }, onReady: sn, onChange: on, onRequestImage: (de) => {
      r(Ve, { ...de, kind: "image" });
    }, onRequestMedia: (de) => {
      r(Ve, de);
    }, header: n, footer: i, toolbarActions: M, $$slots: { header: !0, footer: !0, toolbarActions: !0 } });
  }
  var An = s(vr, 2);
  {
    var En = (n) => {
      var i = Yo(), M = w(i), ne = w(M), ae = w(ne), Je = L(ae), ue = s(ae, 2), de = s(ne, 2), Pe = s(w(de), 1, !0), st = s(de, 2);
      {
        var vt = (te) => {
          var Le = jo();
          u(te, Le);
        };
        h(st, (te) => {
          e(je) && te(vt);
        });
      }
      var it = s(st, 2), Xe = L(it), ct = s(it), tt = w(ct), pt = L(tt, !0), ht = s(tt), Da = s(ct, 2);
      {
        var Fn = (te) => {
          var Le = No();
          u(te, Le);
        }, Vn = (te) => {
          var Le = Bo();
          u(te, Le);
        };
        h(Da, (te) => {
          o ? te(Fn) : te(Vn, -1);
        });
      }
      var wr = s(M, 2);
      {
        var Kn = (te) => {
          var Le = Mt(), Ze = Ge(Le);
          Ur(Ze, () => e(ce), (at) => {
            {
              let bt = K(() => a.publishingTimezone || "UTC"), Bt = K(() => !!e(ye) || e(Y) || e(b) > 0);
              Os(at, { load: () => pa(a.publicationUrl.replace(a.page.id, e(ce)), "GET"), submit: (kt) => pa(a.publicationUrl.replace(a.page.id, e(ce)), "POST", kt), prepare: Va, get timezone() {
                return e(bt);
              }, get version() {
                return e(le);
              }, get changed() {
                return e(Se);
              }, get disabled() {
                return e(Ue);
              }, get draftBlocked() {
                return e(Bt);
              }, get refresh() {
                return e(ke);
              }, onbusy: Qr, onstate: (kt) => _a(kt.schedule) });
            }
          }), u(te, Le);
        };
        h(wr, (te) => {
          a.publicationUrl && te(Kn);
        });
      }
      var kr = s(wr, 2);
      {
        var Jn = (te) => {
          var Le = Mo(), Ze = Ge(Le), at = s(w(Ze), 2);
          {
            var bt = (mt) => {
              var zt = zo(), La = Ge(zt), Dr = s(La, 2), aa = s(Dr, 2);
              k(() => {
                E(La, "src", e(R).src), E(La, "alt", e(R).alt || ""), E(Dr, "for", c + "-featured-alt"), E(aa, "id", c + "-featured-alt"), Dt(aa, e(R).alt || ""), aa.disabled = e(Ue);
              }), D("input", aa, (ls) => {
                r(R, { ...e(R), alt: ls.currentTarget.value }), lt();
              }), u(mt, zt);
            };
            h(at, (mt) => {
              e(R) && mt(bt);
            });
          }
          var Bt = s(at, 2), kt = w(Bt), ns = L(kt, !0), ss = s(kt);
          {
            var is = (mt) => {
              var zt = qo();
              k(() => zt.disabled = e(Ue)), D("click", zt, () => {
                r(R, null), lt();
              }), u(mt, zt);
            };
            h(ss, (mt) => {
              e(R) && mt(is);
            });
          }
          var os = s(Ze, 2), Rr = w(os), Gt = s(Rr, 2);
          Qe(Gt, (mt) => r(se, mt), () => e(se)), k(() => {
            kt.disabled = e(Ue), S(ns, e(R) ? "Change featured image" : "Choose featured image"), E(Rr, "for", fe), E(Gt, "id", fe), Dt(Gt, e(F)), Gt.disabled = e(Ue);
          }), D("click", kt, () => {
            r(N, !0);
          }), D("input", Gt, (mt) => {
            r(F, mt.currentTarget.value, !0), lt();
          }), u(te, Le);
        };
        h(kr, (te) => {
          d && te(Jn);
        });
      }
      var xr = s(kr, 2);
      {
        var Yn = (te) => {
          {
            let Le = K(() => a.seriesOptions || []), Ze = K(() => e(Ue) || e(Y));
            pi(te, { get value() {
              return e(be);
            }, get options() {
              return e(Le);
            }, request: (at, bt) => pa(a.seriesUrl, at, bt), get manageUrl() {
              return a.manageSeriesUrl;
            }, get disabled() {
              return e(Ze);
            }, onchange: (at) => {
              r(be, at), lt();
            }, onbusy: (at) => {
              r(b, e(b) + (at ? 1 : -1));
            } });
          }
        };
        h(xr, (te) => {
          d && a.seriesUrl && te(Yn);
        });
      }
      var Sr = s(xr, 2);
      {
        let te = K(() => (y == null ? void 0 : y.search) || null), Le = K(() => y ? Wr : null);
        Bi(Sr, { get seo() {
          return e(H);
        }, get taxonomyIds() {
          return e(ge);
        }, get terms() {
          return e(j);
        }, get onTagSearch() {
          return e(te);
        }, get onTagCreate() {
          return e(Le);
        }, onterms: (Ze) => {
          r(j, [...e(j).filter((at) => !Ze.some((bt) => bt.id === at.id)), ...Ze]);
        }, get isPost() {
          return d;
        }, get title() {
          return e(ie);
        }, get excerpt() {
          return e(F);
        }, get locked() {
          return e(Ue);
        }, onchange: (Ze) => {
          Ze.seo && r(H, Ze.seo), Ze.taxonomyIds && r(ge, Ze.taxonomyIds), lt();
        }, onimage: () => {
          r(re, !0);
        } });
      }
      var Tr = s(Sr, 2), Cr = s(w(Tr), 2), ta = w(Cr), Gn = s(ta), Hn = L(Gn), Ir = s(Cr, 2), Ua = w(Ir), Wn = s(Ir, 2), Zn = L(Wn), Pr = s(Tr, 2);
      {
        var Xn = (te) => {
          so(te, { get value() {
            return e(J);
          }, get options() {
            return a.sidebarOptions;
          }, get locked() {
            return e(Ue);
          }, onchange: (Le) => {
            r(J, Le), lt();
          } });
        };
        h(Pr, (te) => {
          !d && a.sidebarOptions && te(Xn);
        });
      }
      var Ar = s(Pr, 2), Er = w(Ar), Qn = L(Er), $n = s(Er, 2);
      {
        var es = (te) => {
          var Le = Vo();
          xt(Le, 21, () => e(It), jt, (Ze, at) => {
            var bt = Fo();
            let Bt;
            var kt = L(bt, !0);
            k(() => {
              Bt = Rt(bt, 1, "outline-item", null, Bt, { subheading: e(at).level > 2 }), S(kt, e(at).title);
            }), D("click", bt, () => e(v).chain().focus(e(at).pos + 1).scrollIntoView().run()), u(Ze, bt);
          }), u(te, Le);
        }, ts = (te) => {
          var Le = Ko();
          u(te, Le);
        };
        h($n, (te) => {
          e(It).length ? te(es) : te(ts, -1);
        });
      }
      var as = s(Ar, 4);
      {
        var rs = (te) => {
          var Le = Jo(), Ze = L(Le);
          k(() => {
            Le.disabled = e(Ue) || e(ye) || e(Y) || e(b) > 0, S(Ze, `Unpublish ${g}`);
          }), D("click", Le, () => wa("unpublish")), u(te, Le);
        };
        h(as, (te) => {
          e(q) === "published" && te(rs);
        });
      }
      k(() => {
        E(i, "aria-label", x + " settings"), S(Je, `${x} settings`), Rt(de, 1, `badge badge-${e(q) ?? ""}`, "svelte-19qm393"), S(Pe, e(At) || (e(q) === "published" ? "Published" : "Draft")), E(it, "for", G), S(Xe, `${x} URL`), S(pt, a.publicBase || "/"), E(ht, "id", G), E(ht, "placeholder", "your-" + g + "-title"), ht.disabled = e(Ue) || o, Ht(ta, e(oe)), ta.disabled = e(Ue), S(Hn, `Show ${g} title`), Ht(Ua, e(he)), Ua.disabled = e(Ue), S(Zn, `Keep a title to find this ${g} in the admin, menus and browser tabs. You can hide it on
                        the website and add your own heading in the content.`), S(Qn, `On this ${g}`);
      }), D("click", ue, en), D("input", ht, () => {
        Nt = !1, lt();
      }), la(ht, () => e(B), (te) => r(B, te)), D("change", ta, (te) => {
        r(oe, te.currentTarget.checked, !0), lt();
      }), D("change", Ua, (te) => {
        r(he, te.currentTarget.checked, !0), lt();
      }), u(n, i);
    };
    h(An, (n) => {
      e(Fe) && !e(Te) && n(En);
    });
  }
  var fr = s(Ea, 2);
  {
    var Rn = (n) => {
      {
        let i = K(() => ({ ...a, page: { ...a.page, id: e(ce), version: e(le) } }));
        Oa(n, { get media() {
          return T;
        }, get config() {
          return e(i);
        }, get initialImage() {
          return e(H).socialImage;
        }, onSelectImage: (M) => {
          r(H, { ...e(H), socialImage: M }), lt();
        }, onclose: () => {
          r(re, !1);
        } });
      }
    };
    h(fr, (n) => {
      e(re) && n(Rn);
    });
  }
  var gr = s(fr, 2);
  {
    var Dn = (n) => {
      {
        let i = K(() => ({ ...a, page: { ...a.page, id: e(ce), version: e(le) } }));
        Oa(n, { get media() {
          return T;
        }, get config() {
          return e(i);
        }, get initialImage() {
          return e(R);
        }, onSelectImage: (M) => {
          r(R, M), lt();
        }, onclose: () => {
          r(N, !1);
        } });
      }
    };
    h(gr, (n) => {
      e(N) && n(Dn);
    });
  }
  var pr = s(gr, 2);
  {
    var Un = (n) => {
      gs(n, { get config() {
        return a;
      }, get editor() {
        return e(v);
      }, get request() {
        return e(gt);
      }, onclose: () => {
        r(gt, null);
      } });
    };
    h(pr, (n) => {
      e(gt) && e(v) && n(Un);
    });
  }
  var br = s(pr, 2);
  {
    var Ln = (n) => {
      {
        let i = K(() => ({ ...a, page: { ...a.page, id: e(ce), version: e(le) } })), M = K(() => e(Ve).position ?? null);
        ps(n, { get editor() {
          return e(v);
        }, get media() {
          return T;
        }, get config() {
          return e(i);
        }, get index() {
          return e(Ve).index;
        }, get position() {
          return e(M);
        }, get range() {
          return e(Ve).range;
        }, onclose: () => {
          r(Ve, null);
        } });
      }
    }, On = (n) => {
      {
        let i = K(() => ({ ...a, page: { ...a.page, id: e(ce), version: e(le) } })), M = K(() => e(Ve).position ?? null), ne = K(() => e(Ve).kind || "image"), ae = K(() => e(Ve).sourceUrl || e(Ve).source || "");
        Oa(n, { get editor() {
          return e(v);
        }, get media() {
          return T;
        }, get config() {
          return e(i);
        }, get index() {
          return e(Ve).index;
        }, get position() {
          return e(M);
        }, get range() {
          return e(Ve).range;
        }, get kind() {
          return e(ne);
        }, get initialSource() {
          return e(ae);
        }, onclose: () => {
          r(Ve, null);
        } });
      }
    };
    h(br, (n) => {
      e(Ve) && e(v) && e(Ve).kind === "gallery" ? n(Ln) : e(Ve) && e(v) && n(On, 1);
    });
  }
  var Yt = s(br, 2), hr = w(Yt), mr = w(hr), jn = w(mr), Nn = L(jn), yr = s(mr), Ra = w(yr), _r = s(Ra), Bn = s(yr), zn = s(hr, 2);
  {
    var qn = (n) => {
      var i = Zo(), M = w(i);
      {
        var ne = (ue) => {
          var de = Go();
          u(ue, de);
        }, ae = (ue) => {
          var de = Ho(), Pe = w(de), st = L(Pe, !0), vt = s(Pe);
          k(() => S(st, e(Oe))), D("click", vt, Ya), u(ue, de);
        }, Je = (ue) => {
          var de = Wo();
          let Pe;
          k(() => {
            E(de, "title", "Private " + g + " preview"), E(de, "srcdoc", e($)), Pe = Rt(de, 1, "", null, Pe, { mobile: e(Ce) === "mobile" });
          }), u(ue, de);
        };
        h(M, (ue) => {
          e(ot) ? ue(ne) : e(Oe) ? ue(ae, 1) : ue(Je, -1);
        });
      }
      u(n, i);
    };
    h(zn, (n) => {
      e(m) && n(qn);
    });
  }
  Qe(Yt, (n) => _e = n, () => _e);
  var Mn = s(Yt, 2);
  {
    let n = K(() => a.publishingTimezone || "UTC");
    ii(Mn, { get idPrefix() {
      return c;
    }, get contentLabel() {
      return g;
    }, get proposal() {
      return e(Ee);
    }, get timezone() {
      return e(n);
    }, get locked() {
      return e(Ue);
    }, onconfirm: Xr, get dialog() {
      return e(Me);
    }, set dialog(i) {
      r(Me, i, !0);
    } });
  }
  Qe($t, (n) => z = n, () => z), k(() => {
    Za = Rt($t, 1, "block-editor-shell", null, Za, { "focus-mode": e(Te) }), er = Rt(Ca, 1, "editor-save-status", null, er, { "needs-attention": e(Se) || e(Y) }), S(un, e(fa)), Ia.disabled = !e(Se) || e(Ne) || e(Ue) || e(Y), Pa.disabled = e(Ue) || !e(v), Aa.disabled = e(Ue) || !e(v), dr = Rt(Ea, 1, "writing-layout", null, dr, { "settings-hidden": !e(Fe) || e(Te) }), E(Yt, "aria-label", x + " preview"), S(Nn, `${x} preview`), E(Ra, "aria-pressed", e(Ce) === "desktop"), E(_r, "aria-pressed", e(Ce) === "mobile");
  }), D("click", Ia, () => wt().catch(() => {
  })), D("click", Pa, () => Ya()), D("focusout", ea, (n) => {
    n.currentTarget.contains(n.relatedTarget) || (n.currentTarget.open = !1);
  }), D("click", Aa, () => ka()), ca("close", Yt, () => {
    _e.open || Ja();
  }), D("click", Ra, () => {
    r(Ce, "desktop");
  }), D("click", _r, () => {
    r(Ce, "mobile");
  }), D("click", Bn, Ja), u(l, $t), Ct();
}
St(["click", "focusout", "keydown", "input", "change"]);
export {
  il as default
};
