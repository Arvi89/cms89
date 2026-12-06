import { p as Ft, i as h, a as ua, s as R, b as us, c as u, d as Rt, t as qt, e as Dt, f, g as Mt, h as Na, j as Ht } from "./disclose-version-sMFylMtK.js";
import { b as la, a as Qe, o as Ba } from "./index-client-BXbZqQ9Q.js";
import { r as ds, t as vs, d as St, p as Tt, u as da, a as va, s, c as k, g as e, b as x, e as S, f as r, h as U, i as Ct, j as w, k as K, l as Ge, o as O, m as ft, n as ca, q as yt, v as fs, w as ra } from "./main-D1SNM3Tj.js";
import { k as Ur, M as Oa } from "./MediaLibrary-t42FCOPO.js";
import { e as xt, i as Nt } from "./each-sBgdWjt4.js";
import { p as Ae } from "./props-DActbi63.js";
import { R as gs, s as Lr, P as ps, G as bs } from "./GalleryDialog-DPKVd7zY.js";
import { i as za, a as hs } from "./image-policy-dzrPpgfP.js";
function Mr(l, t, c, a, d) {
  var o = () => {
    a(c[l]);
  };
  c.addEventListener(t, o), d ? ds(() => {
    c[l] = d();
  }) : o(), (c === document.body || c === window || c === document) && vs(() => {
    c.removeEventListener(t, o);
  });
}
var ms = f('<small class="svelte-15nd7o5"> </small>'), ys = f('<small class="svelte-15nd7o5">Preview link active</small>'), _s = f('<p class="form-alert" role="alert"> </p> <button type="button" class="text-link">Refresh publication status</button>', 1), ws = f('<p class="settings-note" role="status">Loading publication status…</p>'), ks = f('<p class="form-alert" role="alert"> </p>'), Or = f('<p class="settings-note" role="status"> </p>'), xs = f('<strong class="svelte-15nd7o5"> </strong>'), Ss = f('<p class="danger-text"> </p>'), Ts = f('<p class="settings-note">A restore paused this schedule. Choose a future date and time to schedule your current draft.</p>'), Cs = f('<p class="settings-note">This publication needs a new schedule. Check your draft and choose a future date and time.</p>'), Is = f('<p class="settings-note">The saved version above is due to go live when the publisher next runs.</p>'), Ps = f('<p class="settings-note">The saved version above is queued to go live at this time.</p>'), As = f('<p class="settings-note">Your draft has newer edits. Replace the schedule to include them.</p>'), Es = f('<div class="publication-summary svelte-15nd7o5"><span> </span> <!> <p class="svelte-15nd7o5"> <time> </time> </p></div> <!> <!> <!>', 1), Rs = f('<p class="settings-note">Scheduling saves your draft and queues that version. Later edits stay in your draft.</p>'), Ds = f('<button type="button" class="text-link">Cancel schedule</button>'), Us = f('<button type="button" class="text-link">Revoke link</button>'), Ls = f('<label class="svelte-15nd7o5">Preview link</label><input type="url" readonly="" class="svelte-15nd7o5"/> <p class="microcopy"> </p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small">Copy link</button> <a class="text-link" target="_blank" rel="noopener noreferrer">Open shared preview ↗</a></div> <!>', 1), Os = f('<section id="publication" class="settings-section publication-panel svelte-15nd7o5" aria-label="Publication" tabindex="-1"><details class="svelte-15nd7o5"><summary class="svelte-15nd7o5"><span>Publication</span><!></summary> <!> <!> <!> <!> <label class="svelte-15nd7o5">Publish date and time</label> <input type="datetime-local" class="svelte-15nd7o5"/> <p class="microcopy"> <!></p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button> <!></div> <div class="publication-sharing svelte-15nd7o5"><h3 class="svelte-15nd7o5">Share a draft preview</h3> <p class="microcopy">A read-only snapshot. Updating the link replaces it and revokes the previous link. Forms are disabled.</p> <label class="svelte-15nd7o5">Link expires after</label> <select class="svelte-15nd7o5"><option>1 day</option><option>7 days</option><option>30 days</option></select> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button><!></div> <!></div></details></section>');
function js(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "timezone", 3, "UTC"), d = Ae(t, "version", 3, 0), o = Ae(t, "changed", 3, !1), g = Ae(t, "disabled", 3, !1), y = Ae(t, "draftBlocked", 3, !1), T = Ae(t, "refresh", 3, 0), L = Ae(t, "onbusy", 3, () => {
  }), _ = Ae(t, "onstate", 3, () => {
  }), B = w({ schedule: null, preview: null }), b = w(""), Z = w(7), q = w(!1), W = w(!1), G = w(""), fe = w(""), re = w(""), N = w(""), F = w(null), D = 0, z = K(() => e(B).schedule), ne = K(() => {
    var v;
    return ((v = e(z)) == null ? void 0 : v.status) === "scheduled" && Date.parse(e(z).at) <= Date.now();
  }), H = K(() => {
    var v;
    return e(ne) ? "Due" : { scheduled: "Scheduled", paused: "Paused", failed: "Failed", processing: "Publishing" }[(v = e(z)) == null ? void 0 : v.status] ?? "Needs attention";
  }), J = K(() => {
    var v, A;
    return e(ne) || ((v = e(z)) == null ? void 0 : v.status) === "paused" || ((A = e(z)) == null ? void 0 : A.status) === "failed";
  });
  function ge(v) {
    if (!v) return "";
    const A = new Intl.DateTimeFormat("en-CA", { timeZone: a(), year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(v)), oe = Object.fromEntries(A.map((_e) => [_e.type, _e.value]));
    return oe.year + "-" + oe.month + "-" + oe.day + "T" + oe.hour + ":" + oe.minute;
  }
  function be(v) {
    return new Intl.DateTimeFormat(void 0, { timeZone: a(), dateStyle: "medium", timeStyle: "short" }).format(new Date(v));
  }
  function le(v) {
    var oe, _e, pe, ee, rt;
    const A = v.schedule;
    ((A == null ? void 0 : A.revision) !== ((oe = e(z)) == null ? void 0 : oe.revision) || (A == null ? void 0 : A.at) !== ((_e = e(z)) == null ? void 0 : _e.at) || (A == null ? void 0 : A.status) !== ((pe = e(z)) == null ? void 0 : pe.status)) && r(b, Date.parse(A == null ? void 0 : A.at) > Date.now() ? ge(A.at) : "", !0), ((ee = v.preview) == null ? void 0 : ee.url) !== ((rt = e(B).preview) == null ? void 0 : rt.url) && r(N, ""), r(B, v), _()(v);
  }
  async function he() {
    const v = ++D;
    r(G, "");
    try {
      const A = await t.load();
      if (v !== D) return;
      le(A), r(W, !0);
    } catch (A) {
      v === D && r(G, A.message, !0);
    }
  }
  da(() => (T(), va(he), () => {
    ++D;
  }));
  async function me() {
    var A, oe, _e, pe, ee;
    const v = (A = e(B).preview) == null ? void 0 : A.url;
    if (v)
      try {
        await navigator.clipboard.writeText(v), ((oe = e(B).preview) == null ? void 0 : oe.url) === v && r(N, "Preview link copied.");
      } catch {
        if (((_e = e(B).preview) == null ? void 0 : _e.url) !== v) return;
        r(N, "Copy the selected link."), (pe = e(F)) == null || pe.focus(), (ee = e(F)) == null || ee.select();
      }
  }
  async function M(v) {
    var _e;
    const A = v === "schedule" || v === "share";
    if (!e(W) || e(q) || g() || A && y()) return;
    const oe = ((_e = e(z)) == null ? void 0 : _e.revision) ?? null;
    r(q, !0), r(re, ""), r(fe, ""), L()(!0);
    try {
      const pe = A ? { action: v, version: await t.prepare(), at: e(b), days: Number(e(Z)) } : { action: v, version: d() };
      (v === "schedule" || v === "cancel") && (pe.scheduleRevision = oe);
      const ee = await t.submit(pe);
      ++D, le(ee), r(fe, { schedule: "This saved version is scheduled.", cancel: "Schedule cancelled. Your draft is kept.", share: "Preview link is ready. Anyone with this link can read this saved version.", revoke: "The preview link has been revoked." }[v], !0);
    } catch (pe) {
      pe.scheduleConflict && (++D, le({ ...e(B), schedule: pe.schedule })), r(re, pe.message, !0);
    } finally {
      r(q, !1), L()(!1);
    }
  }
  var V = Os(), X = k(V), ke = k(X), Me = s(k(ke));
  {
    var Ee = (v) => {
      var A = ms(), oe = O(A, !0);
      x(() => S(oe, e(H))), u(v, A);
    }, Fe = (v) => {
      var A = ys();
      u(v, A);
    };
    h(Me, (v) => {
      e(z) ? v(Ee) : e(B).preview && v(Fe, 1);
    });
  }
  var p = s(ke, 2);
  {
    var I = (v) => {
      var A = _s(), oe = Ge(A), _e = O(oe, !0), pe = s(oe, 2);
      x(() => {
        S(_e, e(G)), pe.disabled = g() || e(q);
      }), U("click", pe, he), u(v, A);
    }, C = (v) => {
      var A = ws();
      u(v, A);
    };
    h(p, (v) => {
      e(G) ? v(I) : e(W) || v(C, 1);
    });
  }
  var P = s(p, 2);
  {
    var Q = (v) => {
      var A = ks(), oe = O(A, !0);
      x(() => S(oe, e(re))), u(v, A);
    };
    h(P, (v) => {
      e(re) && v(Q);
    });
  }
  var Re = s(P, 2);
  {
    var je = (v) => {
      var A = Or(), oe = O(A, !0);
      x(() => S(oe, e(fe))), u(v, A);
    };
    h(Re, (v) => {
      e(fe) && v(je);
    });
  }
  var ie = s(Re, 2);
  {
    var He = (v) => {
      var A = Es(), oe = Ge(A), _e = k(oe);
      let pe;
      var ee = O(_e, !0), rt = s(_e, 2);
      {
        var We = (Ie) => {
          var Je = xs(), Ot = O(Je, !0);
          x(() => S(Ot, e(z).title)), u(Ie, Je);
        };
        h(rt, (Ie) => {
          e(z).title && Ie(We);
        });
      }
      var ce = s(rt, 2), nt = k(ce), At = s(nt), et = O(At, !0), Ut = s(At), _t = s(oe, 2);
      {
        var fa = (Ie) => {
          var Je = Ss(), Ot = O(Je, !0);
          x(() => S(Ot, e(z).error)), u(Ie, Je);
        };
        h(_t, (Ie) => {
          e(z).error && Ie(fa);
        });
      }
      var Vt = s(_t, 2);
      {
        var Wt = (Ie) => {
          var Je = Ts();
          u(Ie, Je);
        }, Et = (Ie) => {
          var Je = Cs();
          u(Ie, Je);
        }, Zt = (Ie) => {
          var Je = Is();
          u(Ie, Je);
        }, Xt = (Ie) => {
          var Je = Ps();
          u(Ie, Je);
        };
        h(Vt, (Ie) => {
          e(z).status === "paused" ? Ie(Wt) : e(z).status === "failed" ? Ie(Et, 1) : e(ne) ? Ie(Zt, 2) : Ie(Xt, -1);
        });
      }
      var Kt = s(Vt, 2);
      {
        var Lt = (Ie) => {
          var Je = As();
          u(Ie, Je);
        };
        h(Kt, (Ie) => {
          !e(J) && (o() || d() !== e(z).version) && Ie(Lt);
        });
      }
      x((Ie) => {
        pe = Rt(_e, 1, "badge", null, pe, { "badge-draft": e(z).status === "paused" || e(z).status === "failed" }), S(ee, e(H)), S(nt, `Saved version ${e(z).version ?? ""} · `), R(At, "datetime", e(z).at), S(et, Ie), S(Ut, ` · ${a() ?? ""}`);
      }, [() => be(e(z).at)]), u(v, A);
    }, Se = (v) => {
      var A = Rs();
      u(v, A);
    };
    h(ie, (v) => {
      e(z) ? v(He) : e(W) && v(Se, 1);
    });
  }
  var Ne = s(ie, 2), we = s(Ne, 2), Y = s(we, 2), De = k(Y), xe = s(De);
  {
    var qe = (v) => {
      var A = qt("Replacing the schedule saves and queues your current draft.");
      u(v, A);
    };
    h(xe, (v) => {
      e(z) && v(qe);
    });
  }
  var ye = s(Y, 2), j = k(ye), ve = O(j, !0), Te = s(j, 2);
  {
    var ze = (v) => {
      var A = Ds();
      x(() => A.disabled = g() || e(q)), U("click", A, () => M("cancel")), u(v, A);
    };
    h(Te, (v) => {
      e(z) && v(ze);
    });
  }
  var Ye = s(ye, 2), $e = s(k(Ye), 4), Ve = s($e, 2), dt = k(Ve);
  dt.value = dt.__value = 1;
  var It = s(dt);
  It.value = It.__value = 7;
  var Pt = s(It);
  Pt.value = Pt.__value = 30, ua(Ve);
  var Ke = s(Ve, 2), gt = k(Ke), m = O(gt, !0), $ = s(gt);
  {
    var Oe = (v) => {
      var A = Us();
      x(() => A.disabled = g() || e(q)), U("click", A, () => M("revoke")), u(v, A);
    };
    h($, (v) => {
      e(B).preview && v(Oe);
    });
  }
  var Ce = s(Ke, 2);
  {
    var lt = (v) => {
      var A = Ls(), oe = Ge(A), _e = s(oe);
      Qe(_e, (et) => r(F, et), () => e(F));
      var pe = s(_e, 2), ee = O(pe), rt = s(pe, 2), We = k(rt), ce = s(We, 2), nt = s(rt, 2);
      {
        var At = (et) => {
          var Ut = Or(), _t = O(Ut, !0);
          x(() => S(_t, e(N))), u(et, Ut);
        };
        h(nt, (et) => {
          e(N) && et(At);
        });
      }
      x((et) => {
        R(oe, "for", c + "-link"), R(_e, "id", c + "-link"), Dt(_e, e(B).preview.url), S(ee, `Expires ${et ?? ""}.`), We.disabled = g() || e(q), R(ce, "href", e(B).preview.url);
      }, [() => be(e(B).preview.expiresAt)]), U("click", _e, (et) => et.currentTarget.select()), U("click", We, me), u(v, A);
    };
    h(Ce, (v) => {
      e(B).preview && v(lt);
    });
  }
  x(() => {
    R(Ne, "for", c + "-at"), R(we, "id", c + "-at"), we.disabled = !e(W) || g() || e(q) || y(), S(De, `Times use ${a() ?? ""}.`), j.disabled = !e(W) || g() || e(q) || y() || !e(b), S(ve, e(J) ? "Reschedule current draft" : e(z) ? "Replace schedule" : "Schedule publication"), R($e, "for", c + "-days"), R(Ve, "id", c + "-days"), Ve.disabled = !e(W) || g() || e(q) || y(), gt.disabled = !e(W) || g() || e(q) || y(), S(m, e(B).preview ? "Update preview link" : "Create preview link");
  }), la(we, () => e(b), (v) => r(b, v)), U("click", j, () => M("schedule")), us(Ve, () => e(Z), (v) => r(Z, v)), U("click", gt, () => M("share")), u(l, V), Ct();
}
St(["click"]);
var Ns = f('<small class="svelte-ljisg"> </small>'), Bs = f('<small class="svelte-ljisg">Review unavailable</small>'), zs = f('<p role="status" class="svelte-ljisg">Reviewing your saved draft…</p>'), qs = f('<p class="form-alert svelte-ljisg" role="alert"> </p>'), Ms = f('<p class="svelte-ljisg">The draft has changed since this review. Choose <strong>Review draft</strong> for updated feedback.</p>'), Fs = f('<p class="settings-note svelte-ljisg" role="status"> </p>'), Vs = f('<button type="button" class="text-link svelte-ljisg">Find passage</button> <!>', 1), Ks = f('<li class="svelte-ljisg"><blockquote class="svelte-ljisg"> </blockquote> <p class="svelte-ljisg"> </p> <p class="svelte-ljisg"><strong>Suggestion</strong> </p> <!></li>'), Js = f('<ol class="svelte-ljisg"></ol>'), Ys = f('<p class="svelte-ljisg"> </p>'), Gs = f("<!> <!>", 1), Hs = f('<details class="draft-review svelte-ljisg"><summary class="svelte-ljisg">Editorial review <!> <!></summary> <!> <!> <!></details>');
function Ws(l, t) {
  Tt(t, !0);
  let c = Ae(t, "busy", 15, !1), a = w(null), d = w(""), o = w(!1), g = w(!1), y = w(!1), T = w(null), L = K(() => t.version > 0), _ = K(() => e(a) && (e(a).version !== t.version || t.changed || e(y)));
  function B(N, F = null) {
    const D = N == null ? void 0 : N.review;
    if (D === null && F === null) return null;
    if (!Number.isSafeInteger(D == null ? void 0 : D.version) || D.version < 1 || F !== null && D.version !== F || !Array.isArray(D.findings) || !D.findings.every((z) => z && ["quote", "reason", "suggestion"].every((ne) => typeof z[ne] == "string")))
      throw new Error("The review service returned unreadable feedback. Please retry.");
    return D;
  }
  da(() => {
    if (!e(L) || e(g)) return;
    let N = !0;
    return t.request("GET").then((F) => {
      N && !e(g) && r(a, B(F));
    }).catch((F) => {
      N && !e(g) && b(F);
    }), () => {
      N = !1;
    };
  });
  function b(N) {
    if (N.status === 404) {
      t.onunavailable();
      return;
    }
    r(d, N.message, !0), N.draftChanged && r(y, !0);
  }
  async function Z(N, F) {
    r(T, null);
    const D = await t.locate(N.quote, e(a).version);
    D === "missing" ? r(T, { index: F, text: "This quote could not be matched to a passage in the editor." }, !0) : D === "multiple" && r(T, { index: F, text: "This quote appears in more than one place in the draft." }, !0);
  }
  async function q() {
    if (!c()) {
      c(!0), r(g, !0), r(d, ""), r(T, null), r(o, !0);
      try {
        const N = await t.prepare();
        r(a, B(await t.request("POST", { version: N }), N)), r(y, !1);
      } catch (N) {
        b(N);
      } finally {
        c(!1);
      }
    }
  }
  var W = { run: q }, G = Mt(), fe = Ge(G);
  {
    var re = (N) => {
      var F = Hs(), D = k(F), z = s(k(D));
      {
        var ne = (V) => {
          var X = Ns(), ke = O(X);
          x(() => S(ke, `Version ${e(a).version ?? ""}${e(_) ? " · Out of date" : ""}`)), u(V, X);
        };
        h(z, (V) => {
          e(a) && V(ne);
        });
      }
      var H = s(z, 2);
      {
        var J = (V) => {
          var X = Bs();
          u(V, X);
        };
        h(H, (V) => {
          e(d) && V(J);
        });
      }
      var ge = s(D, 2);
      {
        var be = (V) => {
          var X = zs();
          u(V, X);
        };
        h(ge, (V) => {
          c() && V(be);
        });
      }
      var le = s(ge, 2);
      {
        var he = (V) => {
          var X = qs(), ke = O(X, !0);
          x(() => S(ke, e(d))), u(V, X);
        };
        h(le, (V) => {
          e(d) && V(he);
        });
      }
      var me = s(le, 2);
      {
        var M = (V) => {
          var X = Gs(), ke = Ge(X);
          {
            var Me = (I) => {
              var C = Ms();
              u(I, C);
            };
            h(ke, (I) => {
              e(_) && I(Me);
            });
          }
          var Ee = s(ke, 2);
          {
            var Fe = (I) => {
              var C = Js();
              xt(C, 21, () => e(a).findings, Nt, (P, Q, Re) => {
                var je = Ks(), ie = k(je), He = O(ie, !0), Se = s(ie, 2), Ne = O(Se, !0), we = s(Se, 2), Y = s(k(we)), De = s(we, 2);
                {
                  var xe = (qe) => {
                    var ye = Vs(), j = Ge(ye), ve = s(j, 2);
                    {
                      var Te = (ze) => {
                        var Ye = Fs(), $e = O(Ye, !0);
                        x(() => S($e, e(T).text)), u(ze, Ye);
                      };
                      h(ve, (ze) => {
                        var Ye;
                        ((Ye = e(T)) == null ? void 0 : Ye.index) === Re && ze(Te);
                      });
                    }
                    U("click", j, () => Z(e(Q), Re)), u(qe, ye);
                  };
                  h(De, (qe) => {
                    !e(_) && !c() && t.locate && qe(xe);
                  });
                }
                x(() => {
                  S(He, e(Q).quote), S(Ne, e(Q).reason), S(Y, ` ${e(Q).suggestion ?? ""}`);
                }), u(P, je);
              }), u(I, C);
            }, p = (I) => {
              var C = Ys(), P = O(C);
              x(() => S(P, `No suggestions for version ${e(a).version ?? ""}.`)), u(I, C);
            };
            h(Ee, (I) => {
              e(a).findings.length ? I(Fe) : I(p, -1);
            });
          }
          u(V, X);
        };
        h(me, (V) => {
          e(a) && V(M);
        });
      }
      Mr("open", "toggle", F, (V) => r(o, V), () => e(o)), u(N, F);
    };
    h(fe, (N) => {
      (e(a) || c() || e(d)) && N(re);
    });
  }
  return u(l, G), Ct(W);
}
St(["click"]);
var Zs = f("<option> </option>"), Xs = f("<label>Browser draft</label> <select></select>", 1), Qs = f("<p> </p>"), $s = f('<section class="recovery-banner" aria-label="Local draft recovery"><strong> </strong> <p><!>Restore a browser copy to review it before saving.</p> <!> <!> <div><button class="button button-small" type="button">Restore local draft</button> <button class="button button-secondary button-small" type="button">Download local copy</button> <button class="button button-secondary button-small" type="button">Discard local copy</button> <button class="text-link" type="button">Continue editing</button></div></section>'), ei = f('<section class="recovery-banner" aria-label="Review recovered draft"><strong>Reviewing your browser copy</strong> <p>Autosave resumes when you save this draft.<!></p> <div><button class="button button-small" type="button">Save recovered draft</button><button class="button button-secondary button-small" type="button">Review saved version</button></div></section>'), ti = f('<button class="button button-secondary button-small" type="button">Review browser drafts</button>');
function ai(l, t) {
  Tt(t, !0);
  function c(T) {
    const L = Date.parse(T.time), _ = T.draft.title.trim() || "Untitled " + t.contentLabel;
    return Number.isFinite(L) ? _ + " · " + new Date(L).toLocaleString() : _;
  }
  var a = Mt(), d = Ge(a);
  {
    var o = (T) => {
      var L = $s(), _ = k(L), B = O(_, !0), b = s(_, 2), Z = k(b);
      {
        var q = (H) => {
          var J = qt();
          x(() => S(J, `The editor shows the saved ${t.contentLabel ?? ""}.`)), u(H, J);
        };
        h(Z, (H) => {
          t.savedVersion && H(q);
        });
      }
      var W = s(b, 2);
      {
        var G = (H) => {
          var J = Xs(), ge = Ge(J), be = s(ge, 2);
          xt(be, 21, () => t.recoveryCopies, (he) => he.key, (he, me) => {
            var M = Zs(), V = O(M, !0), X = {};
            x((ke) => {
              S(V, ke), X !== (X = e(me)) && (M.value = (M.__value = X) ?? "");
            }, [() => c(e(me))]), u(he, M);
          });
          var le;
          ua(be), x(() => {
            R(ge, "for", t.idPrefix + "-recovery-copy"), R(be, "id", t.idPrefix + "-recovery-copy"), be.disabled = t.restoring, le !== (le = t.recovery) && (be.value = (be.__value = le) ?? "", Na(be, le));
          }), U("change", be, (he) => t.onselect(t.recoveryCopies[he.currentTarget.selectedIndex])), u(H, J);
        };
        h(W, (H) => {
          t.recoveryCopies.length > 1 && H(G);
        });
      }
      var fe = s(W, 2);
      {
        var re = (H) => {
          var J = Qs(), ge = O(J);
          x(() => S(ge, `The saved ${t.contentLabel ?? ""} has a different version.`)), u(H, J);
        };
        h(fe, (H) => {
          t.recovery.version !== t.savedVersion && H(re);
        });
      }
      var N = s(fe, 2), F = k(N), D = s(F, 2), z = s(D, 2), ne = s(z, 2);
      x(() => {
        S(B, t.recoveryCopies.length > 1 ? "There are unsaved drafts on this browser." : "There is an unsaved draft on this browser."), F.disabled = t.restoring, D.disabled = t.restoring, z.disabled = t.restoring, ne.disabled = t.restoring;
      }), U("click", F, function(...H) {
        var J;
        (J = t.onrestore) == null || J.apply(this, H);
      }), U("click", D, function(...H) {
        var J;
        (J = t.ondownload) == null || J.apply(this, H);
      }), U("click", z, function(...H) {
        var J;
        (J = t.ondiscard) == null || J.apply(this, H);
      }), U("click", ne, function(...H) {
        var J;
        (J = t.oncontinue) == null || J.apply(this, H);
      }), u(T, L);
    }, g = (T) => {
      var L = ei(), _ = s(k(L), 2), B = s(k(_));
      {
        var b = (G) => {
          var fe = qt();
          x(() => S(fe, `Saving replaces server version ${t.savedVersion ?? ""} with the contents shown here.`)), u(G, fe);
        };
        h(B, (G) => {
          t.savedVersion && t.recoveryReview.version !== t.savedVersion && G(b);
        });
      }
      var Z = s(_, 2), q = k(Z), W = s(q);
      x(() => {
        q.disabled = t.saving || t.conflict, W.disabled = t.saving || t.conflict;
      }), U("click", q, function(...G) {
        var fe;
        (fe = t.onsave) == null || fe.apply(this, G);
      }), U("click", W, function(...G) {
        var fe;
        (fe = t.onreviewsaved) == null || fe.apply(this, G);
      }), u(T, L);
    }, y = (T) => {
      var L = ti();
      x(() => L.disabled = t.locked), U("click", L, function(..._) {
        var B;
        (B = t.onshowcopies) == null || B.apply(this, _);
      }), u(T, L);
    };
    h(d, (T) => {
      t.recovery ? T(o) : t.recoveryReview ? T(g, 1) : t.recoveryCopies.length && !t.dirty && !t.saving && !t.conflict && T(y, 2);
    });
  }
  u(l, a), Ct();
}
St(["change", "click"]);
var ri = f('<p role="status"> </p>'), ni = f("<strong> </strong> ·", 1), si = f('<h2 class="svelte-40q3by"> </h2> <!> <p>Publishing now saves your latest draft, makes it live, and cancels the queued version.</p> <p><!> <time> </time> </p> <div class="publish-now-actions svelte-40q3by"><button type="button" class="button button-secondary button-small">Keep schedule</button> <button type="button" class="button button-small">Publish now and cancel schedule</button></div>', 1), ii = f('<dialog class="publish-now-dialog svelte-40q3by"><!></dialog>');
function oi(l, t) {
  Tt(t, !0);
  let c = Ae(t, "dialog", 15);
  var a = ii(), d = k(a);
  {
    var o = (g) => {
      var y = si(), T = Ge(y), L = O(T), _ = s(T, 2);
      {
        var B = (z) => {
          var ne = ri(), H = O(ne, !0);
          x(() => S(H, t.proposal.message)), u(z, ne);
        };
        h(_, (z) => {
          t.proposal.message && z(B);
        });
      }
      var b = s(_, 4), Z = k(b);
      {
        var q = (z) => {
          var ne = ni(), H = Ge(ne), J = O(H, !0);
          x(() => S(J, t.proposal.schedule.title)), u(z, ne);
        };
        h(Z, (z) => {
          t.proposal.schedule.title && z(q);
        });
      }
      var W = s(Z), G = s(W), fe = O(G, !0), re = s(G), N = s(b, 2), F = k(N), D = s(F, 2);
      x((z) => {
        R(T, "id", t.idPrefix + "-publish-now-title"), S(L, `Publish this ${t.contentLabel ?? ""} now?`), S(W, ` Saved version ${t.proposal.schedule.version ?? ""} · `), R(G, "datetime", t.proposal.schedule.at), S(fe, z), S(re, ` · ${t.timezone ?? ""}`), D.disabled = t.locked;
      }, [() => new Intl.DateTimeFormat(void 0, { timeZone: t.timezone, dateStyle: "medium", timeStyle: "short" }).format(new Date(t.proposal.schedule.at))]), U("click", F, () => c().close()), U("click", D, function(...z) {
        var ne;
        (ne = t.onconfirm) == null || ne.apply(this, z);
      }), u(g, y);
    };
    h(d, (g) => {
      t.proposal && g(o);
    });
  }
  Qe(a, (g) => c(g), () => c()), x(() => R(a, "aria-labelledby", t.idPrefix + "-publish-now-title")), u(l, a), Ct();
}
St(["click"]);
const li = /* @__PURE__ */ new Set(["paragraph", "heading", "codeBlock"]);
function jt(l) {
  return l.replace(/^[ \t\n\r\0\v]+|[ \t\n\r\0\v]+$/g, "");
}
function na(...l) {
  return l.find((t) => typeof t == "string" && t !== "" && t !== "0") ?? "";
}
function ci(l, t) {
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
      return jt(t.label);
    case "linkCard":
      return jt(jt(t.title) + `
` + jt(t.description));
    case "embed":
      return jt(t.url) === "" ? "" : jt(t.title);
    default:
      return null;
  }
}
function ui(l, t, c) {
  const a = [], d = [];
  let o = 0;
  function g(_, B = null, b = 0, Z = b + _.length) {
    if (_ === "") return;
    a.push(_);
    const q = o + _.length;
    B && d.push({ start: o, end: q, field: B, from: b, to: Z }), o = q;
  }
  for (const [_, B] of [["title", t], ["excerpt", c]])
    B !== "" && (o && g(`

`), g(B, _));
  const y = o > 0;
  y && g(`

`);
  const T = o;
  function L(_, B) {
    const b = _.type.name;
    if (_.isText || b === "hardBreak") {
      g(_.isText ? _.text : `
`, "body", B);
      return;
    }
    const Z = ci(b, _.attrs);
    if (Z !== null) {
      g(Z, "node", B, B + _.nodeSize);
      return;
    }
    _.forEach((q, W, G) => {
      G && !li.has(b) && g(`
`), L(q, B + 1 + W);
    });
  }
  return L(l, -1), y && o === T && a.pop(), { text: a.join(""), spans: d };
}
function di(l, t, c) {
  let a = null, d = null;
  for (const o of l) {
    if (o.end <= t) continue;
    if (o.start >= c) break;
    const g = Math.max(o.start, t), y = Math.min(o.end, c), T = o.field === "node" ? o.from : o.from + g - o.start, L = o.field === "node" ? o.to : o.from + y - o.start;
    (d == null ? void 0 : d.field) === o.field && o.field !== "node" ? (d.to = L, d.length += y - g) : d = { field: o.field, from: T, to: L, length: y - g }, (!a || d.length > a.length) && (a = d);
  }
  return a && { field: a.field, from: a.from, to: a.to };
}
function vi(l, t, c = "", a = "") {
  if (t.length > 1200 || !jt(t)) return { status: "missing" };
  const { text: d, spans: o } = ui(l, c, a);
  let g = d.indexOf(t);
  if (g === -1 && t.includes("\r") && (t = t.replace(/\r\n?/g, `
`), g = d.indexOf(t)), g === -1) return { status: "missing" };
  if (d.indexOf(t, g + 1) !== -1) return { status: "multiple" };
  const y = di(o, g, g + t.length);
  return y ? { status: "found", passage: y } : { status: "missing" };
}
var jr = f('<p class="form-alert" role="alert"> </p>'), fi = f("<option> </option>"), gi = f('<a class="text-link" target="_blank" rel="noopener noreferrer">Arrange series ↗</a>'), pi = f('<section class="settings-section" aria-label="Reading settings"><p class="eyebrow">Reading</p> <!> <label>Post series</label> <select><option>No series</option><!></select> <div class="series-field-actions svelte-z9265a"><button type="button" class="text-link">Create series</button><button type="button" class="text-link">Refresh list</button><!></div> <p class="microcopy">One ordered series per post. Series membership changes when you publish this post.</p> <label class="page-display-option"><input type="checkbox"/><span>Show table of contents</span></label> <p class="microcopy">Built from section headings when the post has at least two. Visitors can collapse it.</p></section> <dialog class="post-series-dialog svelte-z9265a" aria-label="Create a post series"><form><h2 class="svelte-z9265a">Create a series</h2><p class="microcopy">Create the name now. Add the introduction and arrange its posts in Series.</p> <!> <label>Series title</label><input required="" maxlength="100"/> <div class="series-field-actions svelte-z9265a"><button class="button button-small" type="submit"> </button><button class="button button-secondary button-small" type="button">Cancel</button></div></form></dialog>', 1);
function bi(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "value", 19, () => ({})), d = Ae(t, "options", 19, () => []), o = Ae(t, "disabled", 3, !1), g = Ae(t, "onbusy", 3, () => {
  }), y = w(ft(va(() => d()))), T = w(""), L = w(""), _ = w(!1), B = w(void 0);
  const b = (P) => t.onchange({ seriesId: a().seriesId ?? null, showToc: a().showToc ?? !1, ...P });
  async function Z() {
    r(L, "");
    try {
      r(y, (await t.request("GET")).items, !0);
    } catch (P) {
      r(L, P.message, !0);
    }
  }
  async function q(P) {
    if (P.preventDefault(), !(e(_) || o())) {
      r(_, !0), g()(!0), r(L, "");
      try {
        const Q = await t.request("POST", { title: e(T) });
        r(y, [...e(y), Q].sort((Re, je) => Re.title.localeCompare(je.title)), !0), b({ seriesId: Q.id }), r(T, ""), e(B).close();
      } catch (Q) {
        r(L, Q.message, !0);
      } finally {
        r(_, !1), g()(!1);
      }
    }
  }
  var W = pi(), G = Ge(W), fe = s(k(G), 2);
  {
    var re = (P) => {
      var Q = jr(), Re = O(Q, !0);
      x(() => S(Re, e(L))), u(P, Q);
    };
    h(fe, (P) => {
      var Q;
      e(L) && !((Q = e(B)) != null && Q.open) && P(re);
    });
  }
  var N = s(fe, 2), F = s(N, 2), D = k(F);
  D.value = D.__value = "";
  var z = s(D);
  xt(z, 17, () => e(y), Nt, (P, Q) => {
    var Re = fi(), je = O(Re, !0), ie = {};
    x(() => {
      S(je, e(Q).title), ie !== (ie = e(Q).id) && (Re.value = (Re.__value = ie) ?? "");
    }), u(P, Re);
  });
  var ne;
  ua(F);
  var H = s(F, 2), J = k(H), ge = s(J), be = s(ge);
  {
    var le = (P) => {
      var Q = gi();
      x(() => R(Q, "href", t.manageUrl)), u(P, Q);
    };
    h(be, (P) => {
      t.manageUrl && P(le);
    });
  }
  var he = s(H, 4), me = k(he), M = s(G, 2), V = k(M), X = s(k(V), 3);
  {
    var ke = (P) => {
      var Q = jr(), Re = O(Q, !0);
      x(() => S(Re, e(L))), u(P, Q);
    };
    h(X, (P) => {
      e(L) && P(ke);
    });
  }
  var Me = s(X, 2), Ee = s(Me), Fe = s(Ee, 2), p = k(Fe), I = O(p, !0), C = s(p);
  Qe(M, (P) => r(B, P), () => e(B)), x((P) => {
    R(N, "for", c + "-series"), R(F, "id", c + "-series"), F.disabled = o(), ne !== (ne = a().seriesId ?? "") && (F.value = (F.__value = ne) ?? "", Na(F, ne)), J.disabled = o(), ge.disabled = o(), Ht(me, a().showToc ?? !1), me.disabled = o(), R(Me, "for", c + "-new-title"), R(Ee, "id", c + "-new-title"), Ee.disabled = e(_), p.disabled = P, S(I, e(_) ? "Creating…" : "Create and select"), C.disabled = e(_);
  }, [() => e(_) || !e(T).trim()]), U("change", F, (P) => b({ seriesId: P.currentTarget.value || null })), U("click", J, () => {
    r(L, ""), e(B).showModal();
  }), U("click", ge, Z), U("change", me, (P) => b({ showToc: P.currentTarget.checked })), ca("cancel", M, (P) => {
    e(_) && P.preventDefault();
  }), ca("submit", V, q), la(Ee, () => e(T), (P) => r(T, P)), U("click", C, () => e(B).close()), u(l, W), Ct();
}
St(["change", "click"]);
function Nr(l) {
  return l.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 160).replace(/-$/g, "");
}
var hi = f('<li class="tag-input-chip"><span> </span><button type="button">×</button></li>'), mi = f('<ul class="tag-input-selected" aria-label="Selected tags"></ul>'), yi = f("<span> </span><small>New tag</small>", 1), _i = f("<span> </span>"), wi = f('<li role="option"><button type="button" tabindex="-1"><!></button></li>'), ki = f('<ul class="tag-input-options" role="listbox" aria-label="Available tags"></ul>'), xi = f('<p class="microcopy" role="status">Creating tag…</p>'), Si = f('<p class="microcopy" role="status">Finding tags…</p>'), Ti = f('<p class="microcopy" role="status"> </p>'), Ci = f('<p class="tag-input-error" role="alert"> </p>'), Ii = f('<div class="tag-input"><label>Tags</label> <!> <div class="tag-input-control"><input type="text" role="combobox" aria-autocomplete="list" autocomplete="off" spellcheck="false" maxlength="100" placeholder="Find or create a tag…"/> <!></div> <p class="microcopy"> </p> <!> <!></div>');
function Pi(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "terms", 19, () => []), d = Ae(t, "selectedIds", 19, () => []), o = Ae(t, "disabled", 3, !1), g = Ae(t, "onsearch", 3, null), y = Ae(t, "oncreate", 3, null);
  const T = c + "-tags", L = c + "-choices", _ = c + "-help", B = c + "-error";
  let b, Z, q = w(""), W = w(!1), G = w(0), fe = w([]), re = w(!1), N = w(!1), F = w(""), D = !1, z = 0, ne = 0, H, J, ge;
  const be = (m) => m.trim().replace(/\s+/gu, " "), le = (m) => be(m).toLowerCase(), he = K(() => d().length >= 50), me = K(() => o() || e(he)), M = K(() => [...new Map([...a(), ...e(fe)].filter((m) => (m == null ? void 0 : m.type) === "tag" && typeof m.id == "string" && typeof m.name == "string").map((m) => [m.id, m])).values()]), V = K(() => d().map((m) => e(M).find(($) => $.id === m)).filter(Boolean)), X = K(() => e(M).find((m) => le(m.name) === le(e(q)))), ke = K(() => e(M).filter((m) => !d().includes(m.id) && le(m.name).includes(le(e(q)))).sort((m, $) => le(m.name) === le(e(q)) ? -1 : le($.name) === le(e(q)) ? 1 : m.name.localeCompare($.name)).slice(0, 10)), Me = K(() => !!y() && !!be(e(q)) && [...be(e(q))].length <= 100 && !e(X) && !e(re)), Ee = K(() => [...e(ke).map((m) => ({ term: m })), ...e(Me) ? [{ create: !0 }] : []]), Fe = K(() => e(W) && !e(me) && !e(N) && e(Ee).length > 0), p = K(() => e(Fe) && e(Ee)[e(G)] ? L + "-" + e(G) : void 0);
  function I() {
    clearTimeout(H), ++z, J == null || J.abort(), J = null, r(re, !1);
  }
  function C() {
    r(W, !1), r(G, 0), I();
  }
  function P() {
    if (I(), !g() || e(me) || e(N) || !D) return;
    const m = z, $ = be(e(q)), Oe = new AbortController();
    J = Oe, r(re, !0), H = setTimeout(async () => {
      try {
        const Ce = await g()($, { signal: Oe.signal });
        if (!D || m !== z || o() || e(he) || Oe.signal.aborted) return;
        r(fe, Array.isArray(Ce) ? Ce : []), r(G, 0);
      } catch (Ce) {
        D && m === z && !Oe.signal.aborted && r(F, Ce.message || "Could not find tags. Try again.", !0);
      } finally {
        D && m === z && r(re, !1);
      }
    }, 200);
  }
  function Q(m) {
    r(q, m, !0), r(W, !0), r(G, 0), r(F, ""), r(fe, []), P();
  }
  function Re() {
    e(me) || e(N) || (r(W, !0), r(G, 0), P());
  }
  async function je(m) {
    !D || e(me) || e(N) || d().includes(m.id) || (t.onadd(m), r(q, ""), r(F, ""), C(), await yt(), D && !o() && !e(he) && (b != null && b.contains(document.activeElement)) && (Z == null || Z.focus()));
  }
  async function ie() {
    if (!D || e(me) || e(N) || !e(Me)) return;
    const m = be(e(q)), $ = ++ne, Oe = new AbortController();
    ge = Oe, r(N, !0), r(F, ""), C();
    try {
      const Ce = await y()(m, { signal: Oe.signal });
      if (!D || $ !== ne || o() || e(he) || Oe.signal.aborted) return;
      if (!Ce || Ce.type !== "tag" || typeof Ce.id != "string" || typeof Ce.name != "string") throw new Error("The server returned an invalid tag. Try again.");
      d().includes(Ce.id) || t.onadd(Ce), r(q, "");
    } catch (Ce) {
      D && $ === ne && !Oe.signal.aborted && (r(F, Ce.message || "Could not create this tag. Try again.", !0), r(W, !!(b != null && b.contains(document.activeElement))));
    } finally {
      D && $ === ne && (r(N, !1), ge = null, await yt(), !o() && !e(he) && (b != null && b.contains(document.activeElement)) && (Z == null || Z.focus()));
    }
  }
  async function He(m) {
    var $;
    o() || (t.onremove(m), await yt(), !(!D || o()) && (e(he) ? ($ = b == null ? void 0 : b.querySelector(".tag-input-chip button:not(:disabled)")) == null || $.focus() : Z == null || Z.focus()));
  }
  function Se(m) {
    const $ = e(Ee)[m];
    $ != null && $.term ? je($.term) : $ != null && $.create && ie();
  }
  function Ne(m) {
    if (!(m.isComposing || m.keyCode === 229 || m.ctrlKey || m.metaKey || m.altKey || m.shiftKey || e(me) || e(N))) {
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
    e(me) && (C(), ++ne, ge == null || ge.abort(), ge = null, r(N, !1));
  }), Ba(() => (D = !0, () => {
    D = !1, I(), ++ne, ge == null || ge.abort();
  }));
  var Y = Ii(), De = k(Y), xe = s(De, 2);
  {
    var qe = (m) => {
      var $ = mi();
      xt($, 21, () => e(V), (Oe) => Oe.id, (Oe, Ce) => {
        var lt = hi(), v = k(lt), A = O(v, !0), oe = s(v);
        x(() => {
          S(A, e(Ce).name), oe.disabled = o(), R(oe, "aria-label", "Remove tag " + e(Ce).name);
        }), U("click", oe, () => He(e(Ce).id)), u(Oe, lt);
      }), u(m, $);
    };
    h(xe, (m) => {
      e(V).length && m(qe);
    });
  }
  var ye = s(xe, 2), j = k(ye);
  Qe(j, (m) => Z = m, () => Z);
  var ve = s(j, 2);
  {
    var Te = (m) => {
      var $ = ki();
      xt($, 21, () => e(Ee), Nt, (Oe, Ce, lt) => {
        var v = wi();
        let A;
        var oe = k(v);
        let _e;
        var pe = k(oe);
        {
          var ee = (We) => {
            var ce = yi(), nt = Ge(ce), At = O(nt);
            x((et) => S(At, `Create tag “${et ?? ""}”`), [() => be(e(q))]), u(We, ce);
          }, rt = (We) => {
            var ce = _i(), nt = O(ce, !0);
            x(() => S(nt, e(Ce).term.name)), u(We, ce);
          };
          h(pe, (We) => {
            e(Ce).create ? We(ee) : We(rt, -1);
          });
        }
        x(() => {
          R(v, "aria-selected", lt === e(G)), R(v, "id", L + "-" + lt), A = Rt(v, 1, "", null, A, { chosen: lt === e(G) }), _e = Rt(oe, 1, "", null, _e, { "tag-input-create": e(Ce).create });
        }), U("pointerdown", oe, (We) => We.preventDefault()), U("click", oe, () => Se(lt)), u(Oe, v);
      }), x(() => R($, "id", L)), u(m, $);
    };
    h(ve, (m) => {
      e(Fe) && m(Te);
    });
  }
  var ze = s(ye, 2), Ye = O(ze, !0), $e = s(ze, 2);
  {
    var Ve = (m) => {
      var $ = xi();
      u(m, $);
    }, dt = (m) => {
      var $ = Si();
      u(m, $);
    }, It = (m) => {
      var $ = Ti(), Oe = O($, !0);
      x((Ce) => S(Oe, Ce), [() => e(X) && d().includes(e(X).id) ? "This tag is already selected." : "No matching tags."]), u(m, $);
    }, Pt = K(() => e(W) && !e(Ee).length && be(e(q)));
    h($e, (m) => {
      e(N) ? m(Ve) : e(re) ? m(dt, 1) : e(Pt) && m(It, 2);
    });
  }
  var Ke = s($e, 2);
  {
    var gt = (m) => {
      var $ = Ci(), Oe = O($, !0);
      x(() => {
        R($, "id", B), S(Oe, e(F));
      }), u(m, $);
    };
    h(Ke, (m) => {
      e(F) && m(gt);
    });
  }
  Qe(Y, (m) => b = m, () => b), x(() => {
    R(De, "for", T), R(j, "id", T), R(j, "aria-expanded", e(Fe)), R(j, "aria-controls", L), R(j, "aria-activedescendant", e(p)), R(j, "aria-describedby", _ + (e(F) ? " " + B : "")), Dt(j, e(q)), j.disabled = e(me), j.readOnly = e(N), R(j, "aria-busy", e(N) || e(re)), R(ze, "id", _), S(Ye, e(he) ? "Remove a topic to add another. Up to 50 topics per post." : "Choose a tag or type a new name. Press Enter to add it.");
  }), U("focusout", Y, we), ca("focus", j, Re), U("input", j, (m) => Q(m.currentTarget.value)), U("keydown", j, Ne), u(l, Y), Ct();
}
St(["focusout", "click", "input", "keydown", "pointerdown"]);
var Ai = f('<label class="page-display-option"><input type="checkbox"/><span> </span></label>'), Ei = f('<p class="microcopy">No categories yet. Create them in the workspace.</p>'), Ri = f('<div class="page-display-option"><span> </span><button class="text-link danger-text" type="button">Remove</button></div>'), Di = f('<fieldset><legend>Unavailable topics</legend> <p class="microcopy">These topics no longer exist. Remove them before saving.</p> <!></fieldset>'), Ui = f('<p class="microcopy" role="status"> </p>'), Li = f('<section class="settings-section taxonomy-settings"><p class="eyebrow">Organize</p> <fieldset><legend>Categories</legend> <!></fieldset> <!> <!> <!></section>'), Oi = f('<img class="featured-image-preview"/>'), ji = f('<button class="text-link danger-text" type="button">Remove sharing image</button>'), Ni = f('<!> <section class="settings-section seo-settings"><details><summary>Search &amp; sharing</summary> <div class="metadata-fields"><p class="microcopy">Leave these empty to use the document title and summary.</p> <label>Search title</label><input maxlength="200"/> <label>Search description</label><textarea rows="3" maxlength="500"></textarea> <div class="search-result-preview" aria-label="Search result preview"><strong> </strong><p> </p></div> <label>Sharing title</label><input maxlength="200"/> <label>Sharing description</label><textarea rows="3" maxlength="500"></textarea> <p class="metadata-label">Sharing image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Posts use their featured image when no sharing image is selected.</p> <label class="page-display-option"><input type="checkbox"/><span>Hide from search engines</span></label> <p class="microcopy">Adds noindex and excludes this document from the sitemap. This does not make it private.</p></div></details></section>', 1);
function Bi(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "taxonomyIds", 19, () => []), d = Ae(t, "terms", 19, () => []), o = Ae(t, "excerpt", 3, ""), g = Ae(t, "onTagSearch", 3, null), y = Ae(t, "onTagCreate", 3, null), T = Ae(t, "onterms", 3, () => {
  });
  const L = K(() => a().filter((C) => !d().some((P) => P.id === C)));
  function _(C, P) {
    t.onchange({ seo: { ...t.seo, [C]: P } });
  }
  function B(C, P) {
    const Q = P.currentTarget;
    if (t.locked || Q.checked && (a().includes(C) || a().length >= 50)) {
      Q.checked = a().includes(C);
      return;
    }
    t.onchange({ taxonomyIds: Q.checked ? [...a(), C] : a().filter((Re) => Re !== C) });
  }
  var b = Ni(), Z = Ge(b);
  {
    var q = (C) => {
      var P = Li(), Q = s(k(P), 2), Re = s(k(Q), 2);
      xt(Re, 17, () => d().filter((we) => we.type === "category"), Nt, (we, Y) => {
        var De = Ai(), xe = k(De), qe = s(xe), ye = O(qe, !0);
        x((j, ve) => {
          Ht(xe, j), xe.disabled = ve, S(ye, e(Y).name);
        }, [() => a().includes(e(Y).id), () => !a().includes(e(Y).id) && a().length >= 50]), U("change", xe, (j) => B(e(Y).id, j)), u(we, De);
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
          return y();
        }, onadd: (Y) => {
          t.locked || a().includes(Y.id) || a().length >= 50 || (T()([Y]), t.onchange({ taxonomyIds: [...a(), Y.id] }));
        }, onremove: (Y) => {
          t.locked || t.onchange({ taxonomyIds: a().filter((De) => De !== Y) });
        } });
      }
      var ie = s(je, 2);
      {
        var He = (we) => {
          var Y = Di(), De = s(k(Y), 4);
          xt(De, 17, () => e(L), Nt, (xe, qe) => {
            var ye = Ri(), j = k(ye), ve = O(j), Te = s(j);
            x((ze, Ye) => {
              S(ve, `Topic ${ze ?? ""}`), Te.disabled = t.locked, R(Te, "aria-label", Ye);
            }, [() => e(qe).slice(0, 8), () => "Remove unavailable topic " + e(qe).slice(0, 8)]), U("click", Te, () => t.onchange({ taxonomyIds: a().filter((ze) => ze !== e(qe)) })), u(xe, ye);
          }), x(() => Y.disabled = t.locked), u(we, Y);
        };
        h(ie, (we) => {
          e(L).length && we(He);
        });
      }
      var Se = s(ie, 2);
      {
        var Ne = (we) => {
          var Y = Ui(), De = O(Y);
          x(() => S(De, `${a().length ?? ""} terms selected. ${a().length > 50 ? "Choose up to 50 before saving." : "Remove one to choose another."}`)), u(we, Y);
        };
        h(Se, (we) => {
          a().length >= 50 && we(Ne);
        });
      }
      x(() => Q.disabled = t.locked), u(C, P);
    };
    h(Z, (C) => {
      t.isPost && C(q);
    });
  }
  var W = s(Z, 2), G = k(W), fe = s(k(G), 2), re = s(k(fe), 2), N = s(re), F = s(N, 2), D = s(F), z = s(D, 2), ne = k(z), H = O(ne, !0), J = s(ne), ge = O(J, !0), be = s(z, 2), le = s(be), he = s(le, 2), me = s(he), M = s(me, 4);
  {
    var V = (C) => {
      var P = Oi();
      x(() => {
        R(P, "src", t.seo.socialImage.src), R(P, "alt", t.seo.socialImage.alt || "");
      }), u(C, P);
    };
    h(M, (C) => {
      t.seo.socialImage && C(V);
    });
  }
  var X = s(M, 2), ke = k(X), Me = O(ke, !0), Ee = s(ke);
  {
    var Fe = (C) => {
      var P = ji();
      x(() => P.disabled = t.locked), U("click", P, () => _("socialImage", null)), u(C, P);
    };
    h(Ee, (C) => {
      t.seo.socialImage && C(Fe);
    });
  }
  var p = s(X, 4), I = k(p);
  x(() => {
    R(re, "for", c + "-seo-title"), R(N, "id", c + "-seo-title"), Dt(N, t.seo.title), N.disabled = t.locked, R(F, "for", c + "-description"), R(D, "id", c + "-description"), Dt(D, t.seo.description), D.disabled = t.locked, S(H, t.seo.title || t.title || "Untitled"), S(ge, t.seo.description || o() || "Your page summary will appear here."), R(be, "for", c + "-social-title"), R(le, "id", c + "-social-title"), Dt(le, t.seo.socialTitle), le.disabled = t.locked, R(he, "for", c + "-social-description"), R(me, "id", c + "-social-description"), Dt(me, t.seo.socialDescription), me.disabled = t.locked, ke.disabled = t.locked, S(Me, t.seo.socialImage ? "Change sharing image" : "Choose sharing image"), Ht(I, t.seo.noIndex), I.disabled = t.locked;
  }), U("input", N, (C) => _("title", C.currentTarget.value)), U("input", D, (C) => _("description", C.currentTarget.value)), U("input", le, (C) => _("socialTitle", C.currentTarget.value)), U("input", me, (C) => _("socialDescription", C.currentTarget.value)), U("click", ke, function(...C) {
    var P;
    (P = t.onimage) == null || P.apply(this, C);
  }), U("change", I, (C) => _("noIndex", C.currentTarget.checked)), u(l, b), Ct();
}
St(["change", "click", "input"]);
const Fr = /^[a-z][a-zA-Z0-9]{0,39}$/;
function ut(l) {
  if (!l || typeof l != "object" || Array.isArray(l)) return [];
  if (Object.hasOwn(l, "areas")) {
    if (Object.keys(l).length !== 1 || !l.areas || typeof l.areas != "object" || Array.isArray(l.areas) || Object.keys(l.areas).length > 8) return [];
    const t = {};
    for (const c of Object.keys(l.areas).sort()) {
      const a = Br(l.areas[c]);
      if (!Fr.test(c) || !a || a.area !== c) return [];
      t[c] = a;
    }
    return Object.keys(t).length ? { areas: t } : [];
  }
  return Br(l) || [];
}
function Br(l) {
  if (!l || typeof l != "object" || Array.isArray(l)) return null;
  const t = l.mode;
  if (t === "default" || !["none", "variation"].includes(t) || typeof l.theme != "string" || l.theme.length > 40 || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(l.theme) || typeof l.area != "string" || !Fr.test(l.area)) return null;
  const c = t === "variation" ? ["mode", "theme", "area", "variationId"] : ["mode", "theme", "area"];
  if (Object.keys(l).some((d) => !c.includes(d))) return null;
  const a = { mode: t, theme: l.theme, area: l.area };
  if (t === "variation") {
    if (typeof l.variationId != "string" || !/^[a-f0-9]{32}$/.test(l.variationId)) return null;
    a.variationId = l.variationId;
  }
  return a;
}
function Vr(l, t, c = !1) {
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
  for (const y of [t.area, ...t.aliases || []]) delete g[y];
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
function Kr(l, t = {}) {
  const c = ut(l);
  return Array.isArray(c) ? "default" : c.areas ? Kr(Vr(c, t), t) : !t.supported || c.theme !== t.theme || ![t.area, ...t.aliases || []].includes(c.area) ? "unavailable" : c.mode === "none" ? t.allowNone ? "none" : "unavailable" : t.allowVariations && (t.variations || []).some((a) => a.id === c.variationId) ? c.variationId : "unavailable";
}
var Mi = f('<h3 class="svelte-v8xtk7"> </h3>'), Fi = f('<span class="sidebar-override-badge svelte-v8xtk7"> </span>'), Vi = f('<option disabled="">Saved choice unavailable</option>'), Ki = f("<option>No sidebar</option>"), Ji = f("<option> </option>"), Yi = f(`<p class="sidebar-choice-warning svelte-v8xtk7" role="status">The saved sidebar choice is unavailable in this theme. The website follows the site default.
                        Choose another option or reset this page.</p>`), Gi = f('<button class="text-link sidebar-choice-reset svelte-v8xtk7" type="button"> </button>'), Hi = f('<p class="microcopy"> </p>'), Wi = f('<details class="sidebar-override svelte-v8xtk7"><summary class="svelte-v8xtk7"> <!></summary> <div class="sidebar-override-fields svelte-v8xtk7"><label> </label> <select class="svelte-v8xtk7"><option>Follow site default</option><!><!><!></select> <!> <p class="microcopy">An exception changes this page when published. Shared sidebars are still edited in Appearance.</p> <!> <!></div></details>'), Zi = f('<p class="microcopy">This theme uses its own layout and does not offer page sidebar overrides.</p>'), Xi = f('<div class="sidebar-region svelte-v8xtk7"><!> <div class="sidebar-inheritance svelte-v8xtk7"><span class="sidebar-inheritance-label svelte-v8xtk7"> </span> <strong class="svelte-v8xtk7"> </strong> <p class="microcopy svelte-v8xtk7"><!></p></div> <!></div>');
function Qi(l, t) {
  const c = Ft();
  Tt(t, !0);
  let a = Ae(t, "value", 19, () => []), d = Ae(t, "locked", 3, !1), o = Ae(t, "loading", 3, !1), g = Ae(t, "multiple", 3, !1);
  const y = c + "-sidebar", T = K(() => Kr(a(), t.options)), L = K(() => t.options.inheritedLabel || "Theme layout"), _ = K(() => t.options.contextLabel || "Pages");
  let B = K(() => e(T) !== "default"), b = w(void 0);
  function Z(M) {
    if (d() || o()) return;
    const V = M.currentTarget.value;
    if (V === "default") {
      q();
      return;
    }
    if (!t.options.supported) return;
    let X;
    if (V === "none" && t.options.allowNone) X = { mode: "none", theme: t.options.theme, area: t.options.area };
    else {
      const ke = (t.options.variations || []).find((Me) => Me.id === V);
      t.options.allowVariations && ke && (X = ut(ke.choice));
    }
    (!X || t.onchange(X) === !1) && (M.currentTarget.value = e(T));
  }
  async function q() {
    var M;
    d() || o() || (t.onchange([]), r(B, !1), await yt(), (M = e(b)) == null || M.focus());
  }
  var W = Xi(), G = k(W);
  {
    var fe = (M) => {
      var V = Mi(), X = O(V, !0);
      x(() => S(X, t.options.label || "Sidebar")), u(M, V);
    };
    h(G, (M) => {
      g() && M(fe);
    });
  }
  var re = s(G, 2), N = k(re), F = O(N, !0), D = s(N, 2), z = O(D, !0), ne = s(D, 2), H = k(ne);
  {
    var J = (M) => {
      var V = qt();
      x((X) => S(V, `Follows the ${X ?? ""} default in Appearance. Published sidebar
                changes apply automatically.`), [() => e(_).toLowerCase()]), u(M, V);
    }, ge = (M) => {
      var V = qt(`The saved page override is unavailable,
                so this page follows the site default.`);
      u(M, V);
    }, be = (M) => {
      var V = qt();
      x((X) => S(V, `The default for ${X ?? ""} is managed in Appearance.
                This page uses an override below.`), [() => e(_).toLowerCase()]), u(M, V);
    };
    h(H, (M) => {
      e(T) === "default" ? M(J) : e(T) === "unavailable" ? M(ge, 1) : M(be, -1);
    });
  }
  var le = s(re, 2);
  {
    var he = (M) => {
      var V = Wi(), X = k(V), ke = k(X), Me = s(ke);
      {
        var Ee = (j) => {
          var ve = Fi(), Te = O(ve, !0);
          x(() => S(Te, e(T) === "unavailable" ? "Unavailable" : "Custom")), u(j, ve);
        };
        h(Me, (j) => {
          e(T) !== "default" && j(Ee);
        });
      }
      Qe(X, (j) => r(b, j), () => e(b));
      var Fe = s(X, 2), p = k(Fe), I = O(p, !0), C = s(p, 2), P = k(C);
      P.value = P.__value = "default";
      var Q = s(P);
      {
        var Re = (j) => {
          var ve = Vi();
          ve.value = ve.__value = "unavailable", u(j, ve);
        };
        h(Q, (j) => {
          e(T) === "unavailable" && j(Re);
        });
      }
      var je = s(Q);
      {
        var ie = (j) => {
          var ve = Ki();
          ve.value = ve.__value = "none", u(j, ve);
        };
        h(je, (j) => {
          t.options.supported && t.options.allowNone && j(ie);
        });
      }
      var He = s(je);
      {
        var Se = (j) => {
          var ve = Mt(), Te = Ge(ve);
          xt(Te, 17, () => t.options.variations || [], Nt, (ze, Ye) => {
            var $e = Ji(), Ve = O($e, !0), dt = {};
            x(() => {
              S(Ve, e(Ye).name), dt !== (dt = e(Ye).id) && ($e.value = ($e.__value = dt) ?? "");
            }), u(ze, $e);
          }), u(j, ve);
        };
        h(He, (j) => {
          t.options.supported && t.options.allowVariations && j(Se);
        });
      }
      var Ne;
      ua(C);
      var we = s(C, 2);
      {
        var Y = (j) => {
          var ve = Yi();
          u(j, ve);
        };
        h(we, (j) => {
          e(T) === "unavailable" && j(Y);
        });
      }
      var De = s(we, 4);
      {
        var xe = (j) => {
          var ve = Gi(), Te = O(ve, !0);
          x(() => {
            ve.disabled = d() || o(), S(Te, g() ? "Reset this sidebar" : "Reset to site default");
          }), U("click", ve, q), u(j, ve);
        };
        h(De, (j) => {
          e(T) !== "default" && j(xe);
        });
      }
      var qe = s(De, 2);
      {
        var ye = (j) => {
          var ve = Hi(), Te = O(ve);
          x(() => S(Te, `No reusable sidebars have been published for this ${g() ? "region" : "theme"} yet.`)), u(j, ve);
        };
        h(qe, (j) => {
          t.options.supported && t.options.allowVariations && !(t.options.variations || []).length && j(ye);
        });
      }
      x(() => {
        S(ke, g() ? "Override this sidebar" : "Override for this page"), R(p, "for", y), S(I, g() ? t.options.label : "This page's sidebar"), R(C, "id", y), C.disabled = d() || o(), Ne !== (Ne = e(T)) && (C.value = (C.__value = Ne) ?? "", Na(C, Ne));
      }), U("change", C, Z), Mr("open", "toggle", V, (j) => r(B, j), () => e(B)), u(M, V);
    }, me = (M) => {
      var V = Zi();
      u(M, V);
    };
    h(le, (M) => {
      t.options.supported || e(T) !== "default" ? M(he) : M(me, -1);
    });
  }
  x(() => {
    R(W, "data-sidebar-region", t.options.area || "default"), S(F, e(T) === "default" ? g() ? "Site default" : "Sidebar" : "Site default sidebar"), S(z, e(L));
  }), u(l, W), Ct();
}
St(["change", "click"]);
var $i = f(`<div class="sidebar-choice-warning svelte-1pfn81n" role="status"><p class="svelte-1pfn81n">This page also has saved overrides for regions no longer offered by this theme. They are kept until you
                remove them.</p><button class="text-link svelte-1pfn81n" type="button">Remove unavailable overrides</button></div>`), eo = f('<button class="text-link sidebar-choice-reset-all svelte-1pfn81n" type="button">Reset all sidebars to site defaults</button>'), to = f('<a class="text-link svelte-1pfn81n" target="_blank" rel="noopener noreferrer">Manage site sidebars <span aria-hidden="true">&#8599;</span></a>'), ao = f('<button class="text-link svelte-1pfn81n" type="button"> </button>'), ro = f('<p class="sidebar-choice-warning svelte-1pfn81n" role="alert"> </p>'), no = f('<section class="settings-section sidebar-selection svelte-1pfn81n"><p class="eyebrow">Site layout</p> <!> <!> <div class="sidebar-choice-actions svelte-1pfn81n"><!> <!> <!></div> <!></section>');
function so(l, t) {
  Tt(t, !0);
  let c = Ae(t, "value", 19, () => []), a = Ae(t, "locked", 3, !1), d = w(void 0), o = w(va(() => t.options));
  const g = K(() => {
    var p;
    return (p = e(o).regions) != null && p.length ? e(o).regions : [e(o)];
  }), y = K(() => e(g).length > 1), T = K(() => qi(c(), e(g))), L = K(() => ut(c())), _ = K(() => !Array.isArray(e(L))), B = K(() => e(_) && !e(L).areas && !e(g).some((p) => [p.area, ...p.aliases || []].includes(e(L).area)));
  let b = w(!1), Z = w(""), q = !1, W = 0, G = null, fe;
  function re(p, I) {
    if (a() || e(b)) return !1;
    try {
      const C = e(B) && p === e(g)[0] ? [] : c(), P = zi(C, p, I, e(y));
      return r(Z, ""), t.onchange(P), !0;
    } catch (C) {
      return r(Z, C.message || "This sidebar exception could not be changed.", !0), !1;
    }
  }
  async function N() {
    var p, I;
    await yt(), (I = (p = e(d)) == null ? void 0 : p.querySelector("summary, .sidebar-choice-actions a, .sidebar-choice-actions button")) == null || I.focus();
  }
  function F() {
    a() || e(b) || (r(Z, ""), t.onchange([]), N());
  }
  function D() {
    if (a() || e(b) || !e(L).areas) return;
    const p = Object.fromEntries(Object.entries(e(L).areas).filter(([I]) => !e(T).includes(I)));
    r(Z, ""), t.onchange(ut({ areas: p })), N();
  }
  function z(p) {
    return p && typeof p == "object" && !Array.isArray(p) && typeof p.supported == "boolean" && typeof p.theme == "string" && (p.area === null || typeof p.area == "string") && (p.label === void 0 || typeof p.label == "string") && (p.aliases === void 0 || Array.isArray(p.aliases) && p.aliases.every((I) => typeof I == "string")) && (p.contextLabel === void 0 || typeof p.contextLabel == "string") && (p.inheritedLabel === void 0 || typeof p.inheritedLabel == "string") && (p.inheritedMode === void 0 || ["theme", "none", "area", "variation"].includes(p.inheritedMode)) && typeof p.allowNone == "boolean" && typeof p.allowVariations == "boolean" && Array.isArray(p.variations) && p.variations.every((I) => I && typeof I == "object" && !Array.isArray(I) && typeof I.id == "string" && /^[a-f0-9]{32}$/.test(I.id) && typeof I.name == "string" && ut(I.choice).variationId === I.id && I.choice.theme === p.theme && [p.area, ...p.aliases || []].includes(I.choice.area));
  }
  function ne(p) {
    return z(p) && (p.manageUrl === null || p.manageUrl === void 0 || typeof p.manageUrl == "string") && typeof p.refreshUrl == "string" && (p.regions === void 0 || Array.isArray(p.regions) && p.regions.length <= 8 && p.regions.every((I) => z(I) && I.theme === p.theme && typeof I.area == "string" && /^[a-z][a-zA-Z0-9]{0,39}$/.test(I.area)) && new Set(p.regions.map((I) => I.area)).size === p.regions.length);
  }
  async function H() {
    if (!q || a() || e(b) || !e(o).refreshUrl) return;
    const p = ++W;
    G = new AbortController();
    const I = G;
    r(b, !0), r(Z, ""), fe = setTimeout(() => I.abort(), 1e4);
    try {
      if (new URL(e(o).refreshUrl, window.location.href).origin !== window.location.origin) throw new Error("Sidebar choices must be refreshed from this site.");
      const P = await fetch(e(o).refreshUrl, { credentials: "same-origin", headers: { Accept: "application/json" }, signal: I.signal }), Q = await P.json().catch(() => null);
      if (!q || p !== W) return;
      if (!P.ok || P.redirected) throw new Error("Sidebar choices could not be refreshed. Check your session and try again.");
      if (!ne(Q)) throw new Error("Sidebar choices could not be read. Try refreshing them again.");
      r(o, Q);
    } catch (C) {
      q && p === W && r(Z, C.name === "AbortError" ? "Refreshing sidebar choices took too long. Try again." : C.message || "Sidebar choices could not be refreshed. Try again.", !0);
    } finally {
      clearTimeout(fe), q && p === W && (r(b, !1), G = null);
    }
  }
  Ba(() => {
    q = !0;
    const p = () => {
      H();
    };
    return window.addEventListener("focus", p), () => {
      q = !1, ++W, clearTimeout(fe), G == null || G.abort(), window.removeEventListener("focus", p);
    };
  });
  var J = no(), ge = s(k(J), 2);
  xt(ge, 19, () => e(g), (p) => p.area || "default", (p, I, C) => {
    {
      let P = K(() => Vr(c(), e(I), e(C) === 0 && e(B)));
      Qi(p, { get value() {
        return e(P);
      }, get options() {
        return e(I);
      }, get locked() {
        return a();
      }, get loading() {
        return e(b);
      }, get multiple() {
        return e(y);
      }, onchange: (Q) => re(e(I), Q) });
    }
  });
  var be = s(ge, 2);
  {
    var le = (p) => {
      var I = $i(), C = s(k(I));
      x(() => C.disabled = a() || e(b)), U("click", C, D), u(p, I);
    };
    h(be, (p) => {
      e(T).length && p(le);
    });
  }
  var he = s(be, 2), me = k(he);
  {
    var M = (p) => {
      var I = eo();
      x(() => I.disabled = a() || e(b)), U("click", I, F), u(p, I);
    };
    h(me, (p) => {
      (e(y) || e(T).length) && e(_) && p(M);
    });
  }
  var V = s(me, 2);
  {
    var X = (p) => {
      var I = to();
      x(() => {
        R(I, "href", e(o).manageUrl), R(I, "aria-disabled", a() || e(b));
      }), U("click", I, (C) => {
        (a() || e(b)) && C.preventDefault();
      }), u(p, I);
    };
    h(V, (p) => {
      e(o).supported && e(o).manageUrl && p(X);
    });
  }
  var ke = s(V, 2);
  {
    var Me = (p) => {
      var I = ao(), C = O(I, !0);
      x(() => {
        I.disabled = a() || e(b), S(C, e(b) ? "Refreshing…" : "Refresh choices");
      }), U("click", I, H), u(p, I);
    };
    h(ke, (p) => {
      e(o).refreshUrl && p(Me);
    });
  }
  var Ee = s(he, 2);
  {
    var Fe = (p) => {
      var I = ro(), C = O(I, !0);
      x(() => S(C, e(Z))), u(p, I);
    };
    h(Ee, (p) => {
      e(Z) && p(Fe);
    });
  }
  Qe(J, (p) => r(d, p), () => e(d)), x(() => {
    R(J, "aria-label", e(y) ? "Page sidebars" : "Page sidebar"), R(J, "aria-busy", e(b));
  }), u(l, J), Ct();
}
St(["click"]);
function io(l) {
  if (!l.tagsUrl) return null;
  function t(a) {
    return a && /^[a-f0-9]{32}$/.test(a.id) && a.type === "tag" && typeof a.name == "string" && typeof a.slug == "string";
  }
  async function c(a, d) {
    const o = await fetch(a, { credentials: "same-origin", ...d, headers: { Accept: "application/json", ...d == null ? void 0 : d.headers } }).catch((y) => {
      throw y.name === "AbortError" ? y : new Error("Could not reach the tag library. Check your connection and try again.");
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
    const y = t.createElement("div");
    if (y.className = "blog-feed-example-card", c.showImage) {
      const _ = t.createElement("span");
      _.className = "blog-feed-example-image", _.textContent = "▧", _.setAttribute("aria-hidden", "true"), y.append(_);
    }
    const T = t.createElement("div");
    if (c.showDate) {
      const _ = t.createElement("span");
      _.className = "blog-feed-example-date", _.textContent = "Publication date", T.append(_);
    }
    const L = t.createElement("strong");
    if (L.textContent = "Post title", T.append(L), c.showExcerpt) {
      const _ = t.createElement("span");
      _.className = "blog-feed-example-excerpt", _.textContent = "A short introduction to the story.", T.append(_);
    }
    y.append(T), a.append(y);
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
      const y = d.createElement("p");
      return y.className = "dynamic-block-help", y.textContent = "Open Preview to see this block on your page.", o.append(g, y), o;
    } };
  });
}
class co {
  constructor({ read: t, send: c, version: a, unsaved: d = !1, onSaving: o = () => {
  }, onSaved: g = () => {
  }, onError: y = () => {
  } }) {
    Object.assign(this, { read: t, send: c, version: a, onSaving: o, onSaved: g, onError: y }), this.saved = d ? null : JSON.stringify(t()), this.running = null, this.blocked = !1;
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
const zr = (l) => l + ":copy:";
function uo() {
  let l = null;
  const t = (a) => !!(a != null && a.key) && localStorage.getItem(a.key) === a.raw;
  function c(a) {
    t(a) && localStorage.removeItem(a.key), a === l && (l = null);
  }
  return { list(a, d) {
    const o = Array.from({ length: localStorage.length }, (y, T) => localStorage.key(T)), g = [];
    for (const y of o) {
      if (!y || ![a, d].some((L) => y === L || y.startsWith(zr(L)))) continue;
      const T = localStorage.getItem(y);
      if (T)
        try {
          const L = JSON.parse(T);
          L && typeof L == "object" && g.push({ ...L, key: y, raw: T });
        } catch {
        }
    }
    return g.sort((y, T) => (Date.parse(T.time) || 0) - (Date.parse(y.time) || 0));
  }, save(a, d) {
    const o = JSON.stringify(d);
    if ((l == null ? void 0 : l.scope) === a && l.serialized === o && t(l)) return;
    const g = Array.from(crypto.getRandomValues(new Uint32Array(4)), (_) => _.toString(16).padStart(8, "0")).join(""), y = { scope: a, serialized: o, key: zr(a) + g, raw: JSON.stringify({ ...d, time: (/* @__PURE__ */ new Date()).toISOString() }) }, { key: T } = y;
    localStorage.setItem(T, y.raw);
    const L = l;
    l = y, c(L);
  }, clear() {
    c(l);
  }, discard: c, has: t, release() {
    const a = l;
    return l = null, a ? { ...JSON.parse(a.raw), key: a.key, raw: a.raw } : null;
  } };
}
function vo(l, { pageId: t, savedVersion: c, isPost: a, page: d }) {
  var y;
  const { draft: o } = l;
  if (typeof l.id != "string" || !/^[a-f0-9]{32}$/.test(l.id) || c > 0 && l.id !== t || ((y = o == null ? void 0 : o.document) == null ? void 0 : y.version) !== 1 || typeof o.title != "string" || typeof o.slug != "string" || o.showTitle !== void 0 && typeof o.showTitle != "boolean" || o.showDate !== void 0 && typeof o.showDate != "boolean" || a && o.excerpt !== void 0 && typeof o.excerpt != "string" || a && o.featuredImage != null && (typeof o.featuredImage != "object" || Array.isArray(o.featuredImage) || !za(o.featuredImage.src) || typeof o.featuredImage.alt != "string"))
    return null;
  const g = { title: o.title, slug: o.slug, document: o.document, showTitle: o.showTitle ?? !0, showDate: o.showDate ?? !0, seo: sa(o.seo ?? d.seo), ...a ? { excerpt: o.excerpt ?? "", featuredImage: o.featuredImage ?? null, taxonomyIds: ia(o.taxonomyIds ?? d.taxonomyIds), reading: o.reading ?? d.reading ?? { seriesId: null, showToc: !1 } } : { sidebar: ut(o.sidebar ?? d.sidebar) } };
  return { ...l, draft: g };
}
const fo = "Could not reach the server. Your writing is still in this tab. Check your connection and retry.", go = "Your session may have expired. Keep this tab open and sign in again in another tab.";
function po({ csrf: l, contentLabel: t, pageId: c, fetch: a = (...d) => fetch(...d) }) {
  async function d(y, T, L, _ = "Could not save. Check your connection and try again.") {
    const B = await a(y, { method: T, credentials: "same-origin", headers: { "Content-Type": "application/json", Accept: "application/json", "X-CSRF-Token": l }, body: L === void 0 ? void 0 : JSON.stringify(L) }).catch(() => {
      throw new Error(fo);
    }), b = await B.json().catch(() => null);
    if (!B.ok || B.redirected) {
      const Z = B.redirected || B.status === 401 || B.status === 403 ? go : (b == null ? void 0 : b.message) || (b == null ? void 0 : b.detail) || _;
      throw Object.assign(new Error(Z), { status: B.status, draftChanged: (b == null ? void 0 : b.draftChanged) === !0, scheduleConflict: (b == null ? void 0 : b.code) === "schedule_conflict", schedule: (b == null ? void 0 : b.schedule) ?? null });
    }
    return b;
  }
  async function o(y, T, L) {
    const _ = await d(y, T, L);
    if (!_ || typeof _ != "object" || Array.isArray(_))
      throw new Error("The server returned unreadable settings. Please retry.");
    return _;
  }
  async function g(y, T, L) {
    const _ = await d(y, T, L);
    if (!bo(_, c()))
      throw new Error("The server returned an unreadable " + t + " response. Your writing is still in this tab. Please retry.");
    return _;
  }
  return { json: d, metadata: o, draft: g };
}
function bo(l, t) {
  return !!l && !Array.isArray(l) && l.id === t && Number.isSafeInteger(l.version) && l.version >= 1 && typeof l.title == "string" && typeof l.slug == "string" && ["draft", "published"].includes(l.status) && typeof l.hasUnpublishedChanges == "boolean" && (l.publishedSlug === null || typeof l.publishedSlug == "string");
}
const Jr = "cms89.editor.settings";
function ho() {
  try {
    return globalThis.localStorage.getItem(Jr) !== "hidden";
  } catch {
    return !0;
  }
}
function ja(l) {
  try {
    globalThis.localStorage.setItem(Jr, l ? "shown" : "hidden");
  } catch {
  }
}
var mo = f('<button type="button" class="button button-secondary button-small">Exit focus</button>'), yo = f('<a class="back-link"><span aria-hidden="true">←</span> </a>'), _o = f('<a class="text-link editor-menu-link">Add to site menu</a>'), qr = f('<button type="button" class="button button-secondary button-small"> </button>'), wo = f("<a>History</a>"), ko = f('<a target="_blank" rel="noopener noreferrer"> </a>'), xo = f('<button type="button">Focus</button>'), So = f('<button type="button" class="button button-small"> </button>'), To = f('<a class="button button-small" target="_blank" rel="noopener noreferrer"> </a>'), Co = f('<section class="editor-home-setup svelte-19qm393" aria-label="Homepage setup"><p class="svelte-19qm393">Visitors see a holding page at your site address. Choose this page as your homepage in Navigation.</p> <a class="button button-secondary button-small">Use as homepage</a></section>'), Io = f('<button type="button" class="button button-secondary button-small">Retry save</button>'), Po = f("<a>Reload latest version</a>"), Ao = f('<div><!><button type="button" class="button button-secondary button-small">Download local copy</button><!></div>'), Eo = f('<div class="editor-error" role="alert"><strong> </strong><p> </p> <!></div>'), Ro = f('<p class="editor-error">Browser recovery is unavailable. Keep this tab open until the draft is saved.</p>'), Do = f('<p class="settings-note" role="status">Editorial review is unavailable for this draft.</p>'), Uo = f('<div class="document-kicker"><span class="status-dot"></span> </div> <label class="sr-only"> </label> <textarea class="document-title" rows="1" maxlength="200"></textarea>', 1), Lo = f('<div class="writing-footer"><span> <span>·</span> </span><button class="text-link" type="button"> </button></div>'), Oo = f('<button type="button">☷</button>'), jo = f('<p class="settings-note">There are unpublished changes.</p>'), No = f('<p class="microcopy">This page has a fixed address. You can choose it as your homepage in Navigation.</p>'), Bo = f('<p class="microcopy">Publishing a new URL keeps old links working.</p>'), zo = f('<img class="featured-image-preview"/> <label>Alternative text</label> <input class="featured-image-alt" maxlength="500" placeholder="Describe the image, or leave empty for decoration"/>', 1), qo = f('<button class="text-link danger-text" type="button">Remove featured image</button>'), Mo = f(`<section class="settings-section featured-image-settings"><p class="eyebrow">Featured image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Used as the post header and its thumbnail in blog cards. Choose an existing library image
                            or upload one to reuse.</p></section> <section class="settings-section"><label>Excerpt</label> <textarea class="post-excerpt" rows="4" maxlength="500" placeholder="A short introduction to your post"></textarea> <p class="microcopy">Shown in the blog listing. Leave it empty to use a short summary of your content.</p></section>`, 1), Fo = f('<button type="button"> </button>'), Vo = f('<nav aria-label="Document outline"></nav>'), Ko = f('<p class="microcopy">Headings will appear here as your page takes shape.</p>'), Jo = f('<button class="text-link danger-text unpublish-button" type="button"> </button>'), Yo = f('<aside class="writing-settings" tabindex="-1"><section class="settings-section"><div class="writing-settings-heading"><h2> </h2> <button type="button" class="button button-secondary button-small">Close settings</button></div> <span><span class="status-dot"></span> </span> <!> <label> </label><div class="document-slug"><span> </span><input maxlength="160"/></div> <!> <p class="microcopy">Saving keeps changes in your draft. Publishing updates the website.</p></section> <!> <!> <!> <!> <section class="settings-section"><p class="eyebrow">Display</p> <label class="page-display-option"><input type="checkbox"/><span> </span></label> <label class="page-display-option"><input type="checkbox"/><span>Show publication date</span></label> <p class="microcopy"> </p></section> <!> <section class="settings-section"><p class="eyebrow"> </p> <!></section> <section class="settings-section writing-shortcuts"><p class="eyebrow">A little help</p><p><kbd>/</kbd> Insert a block</p><p><kbd>:</kbd> Add an emoji</p><p><kbd>Ctrl / ⌘ B</kbd> Make it bold</p><p><kbd>Ctrl / ⌘ Z</kbd> Undo a change</p><p><kbd>Ctrl / ⌘ S</kbd> Save draft</p></section> <!></aside>'), Go = f('<p role="status">Preparing your preview…</p>'), Ho = f('<div><p role="alert"> </p><button class="button button-secondary button-small" type="button">Retry preview</button></div>'), Wo = f('<iframe sandbox="allow-same-origin"></iframe>'), Zo = f('<div class="preview-frame-wrap"><!></div>'), Xo = f('<div><div class="editor-topbar"><div class="editor-context"><!> <span role="status"><span class="status-dot"></span> </span> <!></div> <div class="editor-top-actions"><button type="button" class="button button-secondary button-small">Save draft</button> <button type="button" class="button button-secondary button-small">Preview</button> <!> <!> <details class="editor-actions-menu"><summary class="button button-secondary button-small" aria-label="More editor actions">More <span aria-hidden="true">⋯</span></summary> <div class="editor-actions-menu-items"><button type="button">Document settings</button> <!> <!> <!></div></details> <!></div></div> <!> <!> <!> <!> <!> <div><!> <!></div> <!> <!> <!> <!> <dialog class="rich-preview-dialog"><div class="rich-preview-toolbar"><div><strong> </strong><small>Draft content · only visible to you</small></div><div class="preview-size-controls"><button type="button">Desktop</button><button type="button">Mobile</button></div><button type="button" class="icon-button" aria-label="Close preview">×</button></div> <!></dialog> <!></div>');
function il(l, t) {
  const c = Ft();
  Tt(t, !0);
  const a = va(() => t.config), d = a.contentType === "post", o = !!a.page.routeKey, g = d ? "post" : "page", y = d ? "Post" : "Page", T = fs(a), L = a.galleryItemUrl ? (n, i) => T.gallery(n, i) : null, _ = io(a);
  let B = w(a.taxonomyTerms || []), b = w(0);
  const Z = lo(a);
  let q;
  const W = c + "-title", G = c + "-slug", fe = c + "-excerpt";
  let re = w(ft(a.page.title)), N = w(ft(a.page.slug)), F = w(ft(a.page.excerpt ?? "")), D = w(a.page.featuredImage ?? null), z = w(!1), ne = w(!1), H = w(sa(a.page.seo)), J = w(ut(a.page.sidebar)), ge = w(ia(a.page.taxonomyIds)), be = w(a.page.reading || { seriesId: null, showToc: !1 }), le = w(ft(a.page.showTitle ?? !0)), he = w(ft(a.page.showDate ?? !0)), me = w(a.page.document), M = w(ft(a.page.status)), V = w(ft(a.homepageSetupUrl ?? null)), X = w({ id: a.page.id, schedule: a.initialSchedule ?? null }), ke = w(0), Me = w(!1), Ee = w(null), Fe = w(void 0), p = w(null), I = w(null), C = w(null), P = w(!1), Q = w(null), Re = w(ft(a.page.publishedSlug)), je = w(ft(a.page.hasUnpublishedChanges)), ie = w(ft(a.page.version)), He = w(""), Se = w(!1), Ne = w(!1), we = w(!1), Y = w(!1), De = w(""), xe = w(null), qe = w([]), ye = w(null), j = w(!1), ve = w(!0), Te = w(!1), ze, Ye, $e = w(null), Ve = w(ft(ho())), dt = w(!1), It = w([]), Pt = w(0), Ke = w(null), gt = w(null), m = w(!1), $ = w(""), Oe = w(""), Ce = w("desktop"), lt = w(!1), v = w(null), A, oe = w(null), _e, pe, ee, rt, We = !1, ce = w(ft(a.page.id)), nt = K(() => {
    var n;
    return ((n = e(X)) == null ? void 0 : n.id) === e(ce) ? e(X).schedule : null;
  }), At = K(() => {
    var n;
    return { scheduled: e(M) === "published" ? "Published · update scheduled" : "Scheduled", paused: "Schedule paused", failed: "Schedule failed", processing: "Publishing scheduled draft" }[(n = e(nt)) == null ? void 0 : n.status];
  }), et = K(() => a.reviewUrl && e(Q) !== e(ce));
  const Ut = a.listLabel || (d ? "Posts" : "Pages"), _t = K(() => e(M) === "published" && e(Re) ? (a.publicBase || "/") + (a.isHomepage ? "" : e(Re)) : null), fa = K(() => e(He) || (e(ie) === 0 ? "New draft" : e(M) !== "published" ? "Draft saved" : e(je) ? "Draft saved · Live version unchanged" : "Live version up to date")), Vt = K(() => e(M) !== "published" || e(je) || e(Se) || !!e(nt)), Wt = K(() => {
    var n;
    return (n = a.menuSetupUrl) == null ? void 0 : n.replace(a.page.id, e(ce));
  }), Et = uo(), Zt = a.recoveryKey.slice(0, a.recoveryKey.lastIndexOf(":") + 1), Xt = Zt + "new", Kt = () => e(ie) > 0 ? Zt + e(ce) : a.recoveryKey;
  let Lt = a.page.version === 0, Ie = !1;
  const Je = () => ({ title: e(re), slug: e(N), document: e(me), showTitle: e(le), showDate: e(he), seo: e(H), ...d ? { excerpt: e(F), featuredImage: e(D), taxonomyIds: e(ge), reading: e(be) } : { sidebar: e(J) } }), Ot = (n = "") => a.saveUrl.replace(a.page.id, e(ce)) + n, qa = () => a.editUrl.replace(a.page.id, e(ce)), Ue = K(() => e(we) || e(Me) || !!e(xe));
  function Yr() {
    const n = new URL(a.historyUrl.replace(a.page.id, e(ce)), window.location.href);
    return (window.location.hash === "#publication" || e(dt)) && n.searchParams.set("back[panel]", "publication"), n.pathname + n.search;
  }
  function Gr() {
    A && (A.style.height = "auto", A.style.height = A.scrollHeight + "px");
  }
  da(() => {
    e(re), requestAnimationFrame(Gr);
  });
  const ga = po({ csrf: a.csrf, contentLabel: g, pageId: () => e(ce) }), Hr = ga.json, pa = ga.metadata, ba = ga.draft;
  function ha() {
    var i, E;
    const n = Je();
    try {
      const se = (i = e(ye)) == null ? void 0 : i.source;
      return se && JSON.stringify(n) === JSON.stringify(se.draft) && Et.has(se) ? (Et.clear(), !0) : (Et.save(Kt(), { id: e(ce), version: ((E = e(ye)) == null ? void 0 : E.version) ?? (ee == null ? void 0 : ee.version) ?? e(ie), draft: n }), !0);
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
    if (e(ie) === 0) return;
    const n = new URL(qa(), window.location.href);
    n.hash = window.location.hash, n.href !== window.location.href && history.replaceState(history.state, "", n), window.document.title = "Edit " + g + " · CMS89";
    const i = window.document.querySelector('.breadcrumbs [aria-current="page"]');
    i && (i.textContent = "Edit " + g);
  }
  function st() {
    !ee || e(xe) || (r(Se, ee.dirty, !0), e(Se) ? (ha(), r(He, e(ye) ? "Reviewing local draft · autosave paused" : "Unsaved changes", !0), clearTimeout(rt), !e(Y) && !e(ye) && (rt = setTimeout(() => wt().catch(() => {
    }), 1100))) : (r(ye, null), Ma(), r(He, "")));
  }
  async function wt() {
    if (clearTimeout(rt), !(!ee || e(xe)))
      return ee.flush();
  }
  async function Wr(n) {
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
  async function Zr(n, i) {
    ra(b);
    try {
      return await _.create(n, i);
    } finally {
      ra(b, -1);
    }
  }
  function _a(n) {
    r(X, { id: e(ce), schedule: n });
  }
  async function Fa(n, i = "") {
    r(Ee, { schedule: n, message: i }), await yt(), e(Fe).open || e(Fe).showModal();
  }
  function Xr() {
    e(nt) ? Fa(e(nt)) : wa();
  }
  function Qr() {
    var i;
    const n = (i = e(Ee)) == null ? void 0 : i.schedule.revision;
    e(Fe).close(), wa("publish", n);
  }
  async function wa(n = "publish", i = null) {
    var se, ae, Be;
    if (e(Ue) || e(ye) || e(Y) || e(b)) return;
    const E = window.document.activeElement === e(p);
    r(we, !0), (se = e(v)) == null || se.setEditable(!1, !1), r(De, "");
    try {
      if (await wt(), ee.version === 0) throw new Error("Write a title or some content and save the draft first.");
      const ue = { version: ee.version };
      n === "publish" && a.publicationUrl && (ue.scheduleRevision = i);
      const de = await ba(Ot("/" + n), "POST", ue);
      ee.version = r(ie, de.version, !0), r(M, de.status, !0), r(je, de.hasUnpublishedChanges, !0), r(Re, de.publishedSlug, !0), n === "publish" && (Lt = !1), r(V, de.homepageSetupUrl ?? null, !0), _a(null), ra(ke), r(He, n === "publish" ? "Published. Your website is up to date." : "Unpublished. Your draft is kept.", !0), n === "publish" && E && (await yt(), window.document.activeElement === window.document.body && ((ae = e(I)) == null || ae.focus({ preventScroll: !0 })));
    } catch (ue) {
      ue.scheduleConflict ? (_a(ue.schedule), ra(ke), ue.schedule ? Fa(ue.schedule, ue.message) : r(De, ue.message, !0)) : (r(De, ue.message, !0), ue.status === 409 && (r(Y, !0), ee.blocked = !0));
    } finally {
      r(we, !1), (Be = e(v)) == null || Be.setEditable(!e(xe), !1);
    }
  }
  function $r(n) {
    var i;
    r(Me, n, !0), (i = e(v)) == null || i.setEditable(!n && !e(xe), !1);
  }
  async function en(n, i) {
    const E = () => e(v) && !e(Ue) && !e(Se) && !e(Y) && e(ie) === i;
    if (!E()) return null;
    const { status: se, passage: ae } = vi(e(v).state.doc, n, e(re), e(F));
    if (!ae) return se;
    const { field: Be, from: ue, to: de } = ae;
    if (Be === "body" || Be === "node") {
      e(v).view.focus();
      const Pe = e(v).chain();
      Be === "body" ? Pe.setTextSelection({ from: ue, to: de }) : Pe.setNodeSelection(ue), Pe.scrollIntoView().run();
    } else {
      if (Be === "excerpt" && (!e(Ve) || e(Te)) && (r(Ve, !0), r(Te, !1), await yt()), !E()) return null;
      const Pe = Be === "title" ? A : e(oe);
      Pe == null || Pe.focus(), Pe == null || Pe.setSelectionRange(ue, de);
    }
    return se;
  }
  async function Va() {
    if (await wt(), !(ee != null && ee.version)) throw new Error("Write a title or some content and save the draft first.");
    return ee.version;
  }
  async function Ka() {
    var n;
    ze.open = !1, r(Te, !e(Te)), await yt(), (n = e(Te) ? e($e) : Ye) == null || n.focus({ preventScroll: !0 });
  }
  function tn() {
    r(Ve, !1), r(dt, !1), ja(!1), Ye.focus();
  }
  async function ka(n = !1) {
    ze.open = !1, r(Ve, !0), r(dt, n, !0), n || ja(!0), r(Te, !1), await yt();
    const i = q == null ? void 0 : q.querySelector(n ? ".publication-panel" : ".writing-settings"), E = n ? i == null ? void 0 : i.querySelector("details") : null;
    E && (E.open = !0), i == null || i.focus({ preventScroll: !0 }), i == null || i.scrollIntoView({ block: "nearest" });
  }
  function Ja() {
    pe == null || pe.abort(), pe = null, r(m, !1), r(lt, !1), _e.open && _e.close();
  }
  async function Ya() {
    pe == null || pe.abort();
    const n = new AbortController(), i = () => pe === n && _e.open;
    pe = n, r(m, !0), r(lt, !0), r($, ""), r(Oe, ""), _e.open || _e.showModal();
    try {
      const E = await fetch(a.previewUrl, { method: "POST", credentials: "same-origin", signal: n.signal, headers: { "Content-Type": "application/json", "X-CSRF-Token": a.csrf }, body: JSON.stringify({ title: e(re), document: e(me), showTitle: e(le), showDate: e(he), seo: e(H), ...!d && e(ie) > 0 ? { pageId: e(ce) } : {}, ...d ? { excerpt: e(F), featuredImage: e(D), taxonomyIds: e(ge), reading: e(be), ...e(ie) > 0 ? { postId: e(ce) } : {} } : { sidebar: e(J) } }) });
      if (!i()) return;
      if (!E.ok || E.redirected) throw new Error("Preview could not be loaded.");
      const se = await E.text();
      i() && r($, se, !0);
    } catch {
      i() && r(Oe, "Preview could not be loaded. Your draft is still here.");
    } finally {
      i() && (r(lt, !1), pe = null);
    }
  }
  function xa(n) {
    r(re, n.title, !0), r(N, n.slug, !0), d ? (r(F, n.excerpt ?? "", !0), r(D, n.featuredImage ?? null), r(ge, ia(n.taxonomyIds)), r(be, n.reading ?? { seriesId: null, showToc: !1 })) : r(J, ut(n.sidebar)), r(H, sa(n.seo)), r(le, n.showTitle ?? !0, !0), r(he, n.showDate ?? !0, !0), e(v).commands.setContent(n.document), r(me, Lr(e(v)));
  }
  async function Ga(n) {
    if (!(n === e(ce) || e(ie) > 0)) {
      r(ce, n, !0);
      try {
        const i = await ba(Ot(), "GET");
        xa(i), ee.acceptCurrent(), ee.version = r(ie, i.version, !0), r(M, i.status, !0), r(Re, i.publishedSlug, !0), r(je, i.hasUnpublishedChanges, !0), Lt = !1;
      } catch (i) {
        if (i.status !== 404)
          throw r(ce, a.page.id, !0), i;
      }
    }
  }
  function an(n) {
    return vo(n, { pageId: e(ce), savedVersion: e(ie), isPost: d, page: a.page });
  }
  function Jt() {
    try {
      const n = ee.saved;
      r(qe, Et.list(Kt(), Xt).map(an).filter((i) => i ? i.id !== e(ce) || JSON.stringify(i.draft) !== n ? !0 : (ma(i), !1) : !1));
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
      const i = q == null ? void 0 : q.querySelector('[aria-label="Local draft recovery"]');
      (n = (i == null ? void 0 : i.querySelector("select")) ?? (i == null ? void 0 : i.querySelector("button"))) == null || n.focus();
    } else A == null || A.focus();
  }
  function Ta(n = !1) {
    Jt(), Qt(e(qe)[0] ?? null), n && Sa();
  }
  function Ha() {
    Qt(null), Sa();
  }
  async function rn() {
    if (!e(xe) || e(j)) return;
    const n = e(xe);
    r(j, !0);
    try {
      await Ga(n.id), r(ye, { version: n.version ?? 0, source: n }), xa(n.draft), Ha(), st(), ya(), e(Se) || Jt();
    } catch (i) {
      r(De, i.message, !0);
    } finally {
      r(j, !1);
    }
  }
  function nn() {
    const i = { ...Et.release() ?? e(ye).source, id: e(ce), version: e(ye).version, draft: structuredClone(Je()) };
    r(ye, null), r(xe, i), xa(JSON.parse(ee.saved)), r(Se, !1), Qt(i), Jt(), r(qe, [i, ...e(qe).filter((E) => E.key !== i.key)]), r(He, "Viewing saved version"), Sa();
  }
  async function sn() {
    if (!e(xe) || e(j)) return;
    const n = e(xe);
    r(j, !0);
    try {
      await Ga(n.id), e(ie) === 0 && r(ce, a.page.id, !0), ma(n), ya(), Ta(!0), r(He, "");
    } catch (i) {
      r(De, i.message, !0);
    } finally {
      r(j, !1);
    }
  }
  function Wa() {
    var ae;
    const n = ((ae = e(xe)) == null ? void 0 : ae.draft) ?? Je(), i = new Blob([JSON.stringify(n, null, 2)], { type: "application/json" }), E = URL.createObjectURL(i), se = window.document.createElement("a");
    se.href = E, se.download = (n.slug || g + "-draft") + ".json", se.click(), setTimeout(() => URL.revokeObjectURL(E), 1e3);
  }
  function on(n) {
    r(v, n), r(me, Lr(n));
    const i = e(ie) === 0 && e(re).trim() !== "";
    i && Lt && e(N) === "" && r(N, Nr(e(re)), !0), ee = new co({ read: Je, version: e(ie), unsaved: i, send: (E) => ba(Ot(), "PUT", E), onSaving: () => {
      r(Ne, !0), r(He, "Saving draft…"), r(De, "");
    }, onSaved: (E, se) => {
      var Be;
      if (Ie) return;
      r(Ne, !1);
      const ae = (Be = e(ye)) == null ? void 0 : Be.source;
      r(ye, null), ae && ma(ae), r(ie, E.version, !0), r(M, E.status, !0), r(je, E.hasUnpublishedChanges, !0), r(Re, E.publishedSlug, !0), JSON.stringify(Je()) === JSON.stringify(se) && (r(re, E.title, !0), r(N, E.slug, !0), d && (r(F, E.excerpt ?? e(F), !0), r(D, E.featuredImage ?? null), r(ge, ia(E.taxonomyIds ?? e(ge)))), r(H, sa(E.seo ?? e(H))), d || r(J, ut(E.sidebar ?? e(J))), r(le, E.showTitle ?? e(le), !0), r(he, E.showDate ?? e(he), !0), ee.acceptCurrent(), Ma()), r(Se, ee.dirty, !0), r(He, e(Se) ? "Saving latest changes…" : "", !0), ya(), e(Se) && ha(), (ae || e(qe).length) && Jt();
    }, onError: (E) => {
      if (Ie) return;
      r(Ne, !1), r(Se, ee.dirty, !0), r(Y, ee.blocked, !0), r(De, E.message, !0);
      const se = ha();
      r(He, e(Y) ? se ? "Conflict — draft kept locally" : "Conflict — draft kept in this tab" : "Not saved — retry when connected", !0);
    } }), Ta(), i && st();
  }
  function ln(n, i) {
    r(me, n), r(Pt, i.words, !0), r(It, i.outline), st();
  }
  Ba(() => {
    const n = (ae) => {
      (ee != null && ee.dirty || e(Ne) || e(we) || e(Me) || e(b)) && (ae.preventDefault(), ae.returnValue = "");
    }, i = () => {
      !e(Y) && !e(ye) && wt().catch(() => {
      });
    }, E = (ae) => {
      var Be, ue;
      !ee || e(xe) || e(ye) || e(Se) || e(Ne) || e(j) || (ae.key === null || (Be = ae.key) != null && Be.startsWith(Kt()) || (ue = ae.key) != null && ue.startsWith(Xt)) && Jt();
    }, se = (ae) => {
      ae.isComposing || ae.keyCode === 229 || ae.defaultPrevented || (ae.key === "Escape" && ze.open && ze.contains(ae.target) ? (ae.preventDefault(), ze.open = !1, Ye.focus()) : (ae.ctrlKey || ae.metaKey) && ae.key.toLowerCase() === "s" && (ae.preventDefault(), wt().catch(() => {
      })));
    };
    return window.addEventListener("beforeunload", n), window.addEventListener("online", i), window.addEventListener("storage", E), q.addEventListener("keydown", se), a.publicationUrl && window.location.hash === "#publication" && ka(!0), () => {
      Ie = !0, pe == null || pe.abort(), pe = null, clearTimeout(rt), window.removeEventListener("beforeunload", n), window.removeEventListener("online", i), window.removeEventListener("storage", E), q.removeEventListener("keydown", se);
    };
  });
  var $t = Xo();
  let Za;
  var Xa = k($t), Qa = k(Xa), $a = k(Qa);
  {
    var cn = (n) => {
      var i = mo();
      Qe(i, (E) => r($e, E), () => e($e)), U("click", i, Ka), u(n, i);
    }, un = (n) => {
      var i = yo(), E = s(k(i));
      x(() => {
        R(i, "href", a.listUrl), R(i, "aria-label", "Back to " + Ut), S(E, ` ${Ut ?? ""}`);
      }), U("click", i, Wr), u(n, i);
    };
    h($a, (n) => {
      e(Te) ? n(cn) : n(un, -1);
    });
  }
  var Ca = s($a, 2);
  let er;
  var dn = s(k(Ca), 1, !0), vn = s(Ca, 2);
  {
    var fn = (n) => {
      var i = _o();
      x(() => R(i, "href", e(Wt))), u(n, i);
    };
    h(vn, (n) => {
      e(_t) && e(Wt) && !e(Te) && n(fn);
    });
  }
  var gn = s(Qa, 2), Ia = k(gn), Pa = s(Ia, 2), tr = s(Pa, 2);
  {
    var pn = (n) => {
      var i = qr(), E = O(i, !0);
      x(() => {
        i.disabled = e(Ue) || !e(v) || e(ye) || e(Y) || e(b) > 0 || e(P), S(E, e(P) ? "Reviewing…" : "Review draft");
      }), U("click", i, () => {
        var se;
        return (se = e(C)) == null ? void 0 : se.run();
      }), u(n, i);
    };
    h(tr, (n) => {
      e(et) && n(pn);
    });
  }
  var ar = s(tr, 2);
  {
    var bn = (n) => {
      var i = qr(), E = O(i, !0);
      x(() => {
        i.disabled = e(Ue) || !e(v), S(E, e(nt) ? "Manage schedule" : "Publication");
      }), U("click", i, () => ka(!0)), u(n, i);
    };
    h(ar, (n) => {
      a.publicationUrl && n(bn);
    });
  }
  var ea = s(ar, 2), rr = k(ea);
  Qe(rr, (n) => Ye = n, () => Ye);
  var hn = s(rr, 2), Aa = k(hn), nr = s(Aa, 2);
  {
    var mn = (n) => {
      var i = wo();
      x((E) => R(i, "href", E), [() => Yr()]), u(n, i);
    };
    h(nr, (n) => {
      e(ie) > 0 && a.historyUrl && n(mn);
    });
  }
  var sr = s(nr, 2);
  {
    var yn = (n) => {
      var i = ko(), E = O(i);
      x(() => {
        R(i, "href", e(_t)), S(E, `View live ${g} ↗`);
      }), u(n, i);
    };
    h(sr, (n) => {
      e(_t) && e(Vt) && n(yn);
    });
  }
  var _n = s(sr, 2);
  {
    var wn = (n) => {
      var i = xo();
      x(() => i.disabled = e(Ue)), U("click", i, Ka), u(n, i);
    };
    h(_n, (n) => {
      e(Te) || n(wn);
    });
  }
  Qe(ea, (n) => ze = n, () => ze);
  var kn = s(ea, 2);
  {
    var xn = (n) => {
      var i = So(), E = O(i, !0);
      Qe(i, (se) => r(p, se), () => e(p)), x(() => {
        i.disabled = e(Ue) || e(ye) || !e(v) || e(Y) || e(Ne) || e(b) > 0 || e(ie) === 0 && !e(Se), S(E, e(we) ? "Publishing…" : e(nt) ? "Publish now" : e(M) === "published" ? "Update live " + g : "Publish");
      }), U("click", i, Xr), u(n, i);
    }, Sn = (n) => {
      var i = To(), E = O(i);
      Qe(i, (se) => r(I, se), () => e(I)), x(() => {
        R(i, "href", e(_t)), S(E, `View live ${g} ↗`);
      }), u(n, i);
    };
    h(kn, (n) => {
      e(Vt) || !e(_t) ? n(xn) : n(Sn, -1);
    });
  }
  var ir = s(Xa, 2);
  {
    var Tn = (n) => {
      var i = Co(), E = s(k(i), 2);
      x(() => R(E, "href", e(V))), u(n, i);
    };
    h(ir, (n) => {
      !d && e(M) === "published" && e(V) && n(Tn);
    });
  }
  var or = s(ir, 2);
  ai(or, { get idPrefix() {
    return c;
  }, get contentLabel() {
    return g;
  }, get savedVersion() {
    return e(ie);
  }, get recovery() {
    return e(xe);
  }, get recoveryCopies() {
    return e(qe);
  }, get recoveryReview() {
    return e(ye);
  }, get restoring() {
    return e(j);
  }, get saving() {
    return e(Ne);
  }, get conflict() {
    return e(Y);
  }, get dirty() {
    return e(Se);
  }, get locked() {
    return e(Ue);
  }, onselect: Qt, onrestore: rn, ondownload: Wa, ondiscard: sn, oncontinue: Ha, onsave: () => wt().catch(() => {
  }), onreviewsaved: nn, onshowcopies: () => Ta(!0) });
  var lr = s(or, 2);
  {
    var Cn = (n) => {
      var i = Eo(), E = k(i), se = O(E, !0), ae = s(E), Be = O(ae, !0), ue = s(ae, 2);
      {
        var de = (Pe) => {
          var it = Ao(), vt = k(it);
          {
            var ot = (pt) => {
              var ht = Io();
              U("click", ht, () => wt().catch(() => {
              })), u(pt, ht);
            };
            h(vt, (pt) => {
              e(Y) || pt(ot);
            });
          }
          var Xe = s(vt), ct = s(Xe);
          {
            var tt = (pt) => {
              var ht = Po();
              x((Da) => R(ht, "href", Da), [() => qa()]), u(pt, ht);
            };
            h(ct, (pt) => {
              e(Y) && pt(tt);
            });
          }
          U("click", Xe, Wa), u(Pe, it);
        };
        h(ue, (Pe) => {
          e(xe) || Pe(de);
        });
      }
      x(() => {
        S(se, e(Y) ? "Your work is still here." : "Something needs your attention."), S(Be, e(De));
      }), u(n, i);
    };
    h(lr, (n) => {
      e(De) && n(Cn);
    });
  }
  var cr = s(lr, 2);
  {
    var In = (n) => {
      var i = Ro();
      u(n, i);
    };
    h(cr, (n) => {
      e(ve) || n(In);
    });
  }
  var ur = s(cr, 2);
  {
    var Pn = (n) => {
      var i = Mt(), E = Ge(i);
      Ur(E, () => e(ce), (se) => {
        {
          let ae = K(() => e(Se) || e(Y)), Be = K(() => e(Ue) || !e(v) ? null : en);
          Qe(Ws(se, { get version() {
            return e(ie);
          }, get changed() {
            return e(ae);
          }, prepare: Va, get locate() {
            return e(Be);
          }, onunavailable: () => {
            r(Q, e(ce), !0);
          }, request: (ue, de) => Hr(a.reviewUrl.replace(a.page.id, e(ce)), ue, de, "The review service is unavailable. Please retry."), get busy() {
            return e(P);
          }, set busy(ue) {
            r(P, ue, !0);
          } }), (ue) => r(C, ue), () => e(C));
        }
      }), u(n, i);
    }, An = (n) => {
      var i = Do();
      u(n, i);
    };
    h(ur, (n) => {
      e(et) ? n(Pn) : e(Q) === e(ce) && n(An, 1);
    });
  }
  var Ea = s(ur, 2);
  let dr;
  var vr = k(Ea);
  {
    const n = (de) => {
      var Pe = Uo(), it = Ge(Pe), vt = s(k(it), 1, !0), ot = s(it, 2), Xe = O(ot), ct = s(ot, 2);
      Qe(ct, (tt) => A = tt, () => A), x(() => {
        S(vt, e(M) === "published" ? e(je) || e(Se) ? "Published · draft changes" : "Published " + g : "Private draft"), R(ot, "for", W), S(Xe, `${y} title`), R(ct, "id", W), R(ct, "placeholder", "Untitled " + g), ct.disabled = e(Ue);
      }), U("keydown", ct, (tt) => {
        var pt;
        tt.key === "Enter" && (tt.preventDefault(), (pt = e(v)) == null || pt.commands.focus());
      }), U("input", ct, (tt) => {
        r(re, tt.currentTarget.value.replace(/[\r\n]+/g, " "), !0), tt.currentTarget.value = e(re), Lt && r(N, Nr(e(re)), !0), st();
      }), la(ct, () => e(re), (tt) => r(re, tt)), u(de, Pe);
    }, i = (de) => {
      var Pe = Lo(), it = k(Pe), vt = k(it), ot = s(vt, 2), Xe = s(it), ct = O(Xe, !0);
      x((tt) => {
        S(vt, `${e(Pt) ?? ""}
                        ${e(Pt) === 1 ? "word" : "words"} `), S(ot, ` ${tt ?? ""} min read`), Xe.disabled = !e(Se) || e(Ne) || e(Ue) || e(Y), S(ct, e(Ne) ? "Saving…" : "Save draft");
      }, [() => Math.max(1, Math.ceil(e(Pt) / 220))]), U("click", Xe, () => wt().catch(() => {
      })), u(de, Pe);
    }, E = (de) => {
      var Pe = Mt(), it = Ge(Pe);
      {
        var vt = (ot) => {
          var Xe = Oo();
          x(() => {
            R(Xe, "aria-label", y + " settings"), R(Xe, "title", y + " settings"), R(Xe, "aria-pressed", e(Ve)), Xe.disabled = e(Ue);
          }), U("click", Xe, () => {
            r(Ve, !e(Ve)), ja(e(Ve));
          }), u(ot, Xe);
        };
        h(it, (ot) => {
          e(Te) || ot(vt);
        });
      }
      u(de, Pe);
    };
    let se = K(() => !e(Ue)), ae = K(() => y + " content"), Be = K(() => a.patternsUrl ? (de) => {
      r(gt, { ...de, mode: "insert" });
    } : null), ue = K(() => a.patternsUrl ? (de) => {
      r(gt, { ...de, mode: "save" });
    } : null);
    gs(vr, { get customBlocks() {
      return Z;
    }, get resolveGallery() {
      return L;
    }, get initialDocument() {
      return a.page.document;
    }, get editable() {
      return e(se);
    }, get ariaLabel() {
      return e(ae);
    }, get isImageSource() {
      return za;
    }, get isFileSource() {
      return hs;
    }, get onRequestPatterns() {
      return e(Be);
    }, get onSavePattern() {
      return e(ue);
    }, onReady: on, onChange: ln, onRequestImage: (de) => {
      r(Ke, { ...de, kind: "image" });
    }, onRequestMedia: (de) => {
      r(Ke, de);
    }, header: n, footer: i, toolbarActions: E, $$slots: { header: !0, footer: !0, toolbarActions: !0 } });
  }
  var En = s(vr, 2);
  {
    var Rn = (n) => {
      var i = Yo(), E = k(i), se = k(E), ae = k(se), Be = O(ae), ue = s(ae, 2), de = s(se, 2), Pe = s(k(de), 1, !0), it = s(de, 2);
      {
        var vt = (te) => {
          var Le = jo();
          u(te, Le);
        };
        h(it, (te) => {
          e(je) && te(vt);
        });
      }
      var ot = s(it, 2), Xe = O(ot), ct = s(ot), tt = k(ct), pt = O(tt, !0), ht = s(tt), Da = s(ct, 2);
      {
        var Vn = (te) => {
          var Le = No();
          u(te, Le);
        }, Kn = (te) => {
          var Le = Bo();
          u(te, Le);
        };
        h(Da, (te) => {
          o ? te(Vn) : te(Kn, -1);
        });
      }
      var wr = s(E, 2);
      {
        var Jn = (te) => {
          var Le = Mt(), Ze = Ge(Le);
          Ur(Ze, () => e(ce), (at) => {
            {
              let bt = K(() => a.publishingTimezone || "UTC"), Bt = K(() => !!e(ye) || e(Y) || e(b) > 0);
              js(at, { load: () => pa(a.publicationUrl.replace(a.page.id, e(ce)), "GET"), submit: (kt) => pa(a.publicationUrl.replace(a.page.id, e(ce)), "POST", kt), prepare: Va, get timezone() {
                return e(bt);
              }, get version() {
                return e(ie);
              }, get changed() {
                return e(Se);
              }, get disabled() {
                return e(Ue);
              }, get draftBlocked() {
                return e(Bt);
              }, get refresh() {
                return e(ke);
              }, onbusy: $r, onstate: (kt) => _a(kt.schedule) });
            }
          }), u(te, Le);
        };
        h(wr, (te) => {
          a.publicationUrl && te(Jn);
        });
      }
      var kr = s(wr, 2);
      {
        var Yn = (te) => {
          var Le = Mo(), Ze = Ge(Le), at = s(k(Ze), 2);
          {
            var bt = (mt) => {
              var zt = zo(), La = Ge(zt), Dr = s(La, 2), aa = s(Dr, 2);
              x(() => {
                R(La, "src", e(D).src), R(La, "alt", e(D).alt || ""), R(Dr, "for", c + "-featured-alt"), R(aa, "id", c + "-featured-alt"), Dt(aa, e(D).alt || ""), aa.disabled = e(Ue);
              }), U("input", aa, (cs) => {
                r(D, { ...e(D), alt: cs.currentTarget.value }), st();
              }), u(mt, zt);
            };
            h(at, (mt) => {
              e(D) && mt(bt);
            });
          }
          var Bt = s(at, 2), kt = k(Bt), ss = O(kt, !0), is = s(kt);
          {
            var os = (mt) => {
              var zt = qo();
              x(() => zt.disabled = e(Ue)), U("click", zt, () => {
                r(D, null), st();
              }), u(mt, zt);
            };
            h(is, (mt) => {
              e(D) && mt(os);
            });
          }
          var ls = s(Ze, 2), Rr = k(ls), Gt = s(Rr, 2);
          Qe(Gt, (mt) => r(oe, mt), () => e(oe)), x(() => {
            kt.disabled = e(Ue), S(ss, e(D) ? "Change featured image" : "Choose featured image"), R(Rr, "for", fe), R(Gt, "id", fe), Dt(Gt, e(F)), Gt.disabled = e(Ue);
          }), U("click", kt, () => {
            r(z, !0);
          }), U("input", Gt, (mt) => {
            r(F, mt.currentTarget.value, !0), st();
          }), u(te, Le);
        };
        h(kr, (te) => {
          d && te(Yn);
        });
      }
      var xr = s(kr, 2);
      {
        var Gn = (te) => {
          {
            let Le = K(() => a.seriesOptions || []), Ze = K(() => e(Ue) || e(Y));
            bi(te, { get value() {
              return e(be);
            }, get options() {
              return e(Le);
            }, request: (at, bt) => pa(a.seriesUrl, at, bt), get manageUrl() {
              return a.manageSeriesUrl;
            }, get disabled() {
              return e(Ze);
            }, onchange: (at) => {
              r(be, at), st();
            }, onbusy: (at) => {
              r(b, e(b) + (at ? 1 : -1));
            } });
          }
        };
        h(xr, (te) => {
          d && a.seriesUrl && te(Gn);
        });
      }
      var Sr = s(xr, 2);
      {
        let te = K(() => (_ == null ? void 0 : _.search) || null), Le = K(() => _ ? Zr : null);
        Bi(Sr, { get seo() {
          return e(H);
        }, get taxonomyIds() {
          return e(ge);
        }, get terms() {
          return e(B);
        }, get onTagSearch() {
          return e(te);
        }, get onTagCreate() {
          return e(Le);
        }, onterms: (Ze) => {
          r(B, [...e(B).filter((at) => !Ze.some((bt) => bt.id === at.id)), ...Ze]);
        }, get isPost() {
          return d;
        }, get title() {
          return e(re);
        }, get excerpt() {
          return e(F);
        }, get locked() {
          return e(Ue);
        }, onchange: (Ze) => {
          Ze.seo && r(H, Ze.seo), Ze.taxonomyIds && r(ge, Ze.taxonomyIds), st();
        }, onimage: () => {
          r(ne, !0);
        } });
      }
      var Tr = s(Sr, 2), Cr = s(k(Tr), 2), ta = k(Cr), Hn = s(ta), Wn = O(Hn), Ir = s(Cr, 2), Ua = k(Ir), Zn = s(Ir, 2), Xn = O(Zn), Pr = s(Tr, 2);
      {
        var Qn = (te) => {
          so(te, { get value() {
            return e(J);
          }, get options() {
            return a.sidebarOptions;
          }, get locked() {
            return e(Ue);
          }, onchange: (Le) => {
            r(J, Le), st();
          } });
        };
        h(Pr, (te) => {
          !d && a.sidebarOptions && te(Qn);
        });
      }
      var Ar = s(Pr, 2), Er = k(Ar), $n = O(Er), es = s(Er, 2);
      {
        var ts = (te) => {
          var Le = Vo();
          xt(Le, 21, () => e(It), Nt, (Ze, at) => {
            var bt = Fo();
            let Bt;
            var kt = O(bt, !0);
            x(() => {
              Bt = Rt(bt, 1, "outline-item", null, Bt, { subheading: e(at).level > 2 }), S(kt, e(at).title);
            }), U("click", bt, () => e(v).chain().focus(e(at).pos + 1).scrollIntoView().run()), u(Ze, bt);
          }), u(te, Le);
        }, as = (te) => {
          var Le = Ko();
          u(te, Le);
        };
        h(es, (te) => {
          e(It).length ? te(ts) : te(as, -1);
        });
      }
      var rs = s(Ar, 4);
      {
        var ns = (te) => {
          var Le = Jo(), Ze = O(Le);
          x(() => {
            Le.disabled = e(Ue) || e(ye) || e(Y) || e(b) > 0, S(Ze, `Unpublish ${g}`);
          }), U("click", Le, () => wa("unpublish")), u(te, Le);
        };
        h(rs, (te) => {
          e(M) === "published" && te(ns);
        });
      }
      x(() => {
        R(i, "aria-label", y + " settings"), S(Be, `${y} settings`), Rt(de, 1, `badge badge-${e(M) ?? ""}`, "svelte-19qm393"), S(Pe, e(At) || (e(M) === "published" ? "Published" : "Draft")), R(ot, "for", G), S(Xe, `${y} URL`), S(pt, a.publicBase || "/"), R(ht, "id", G), R(ht, "placeholder", "your-" + g + "-title"), ht.disabled = e(Ue) || o, Ht(ta, e(le)), ta.disabled = e(Ue), S(Wn, `Show ${g} title`), Ht(Ua, e(he)), Ua.disabled = e(Ue), S(Xn, `Keep a title to find this ${g} in the admin, menus and browser tabs. You can hide it on
                        the website and add your own heading in the content.`), S($n, `On this ${g}`);
      }), U("click", ue, tn), U("input", ht, () => {
        Lt = !1, st();
      }), la(ht, () => e(N), (te) => r(N, te)), U("change", ta, (te) => {
        r(le, te.currentTarget.checked, !0), st();
      }), U("change", Ua, (te) => {
        r(he, te.currentTarget.checked, !0), st();
      }), u(n, i);
    };
    h(En, (n) => {
      e(Ve) && !e(Te) && n(Rn);
    });
  }
  var fr = s(Ea, 2);
  {
    var Dn = (n) => {
      {
        let i = K(() => ({ ...a, page: { ...a.page, id: e(ce), version: e(ie) } }));
        Oa(n, { get media() {
          return T;
        }, get config() {
          return e(i);
        }, get initialImage() {
          return e(H).socialImage;
        }, onSelectImage: (E) => {
          r(H, { ...e(H), socialImage: E }), st();
        }, onclose: () => {
          r(ne, !1);
        } });
      }
    };
    h(fr, (n) => {
      e(ne) && n(Dn);
    });
  }
  var gr = s(fr, 2);
  {
    var Un = (n) => {
      {
        let i = K(() => ({ ...a, page: { ...a.page, id: e(ce), version: e(ie) } }));
        Oa(n, { get media() {
          return T;
        }, get config() {
          return e(i);
        }, get initialImage() {
          return e(D);
        }, onSelectImage: (E) => {
          r(D, E), st();
        }, onclose: () => {
          r(z, !1);
        } });
      }
    };
    h(gr, (n) => {
      e(z) && n(Un);
    });
  }
  var pr = s(gr, 2);
  {
    var Ln = (n) => {
      ps(n, { get config() {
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
      e(gt) && e(v) && n(Ln);
    });
  }
  var br = s(pr, 2);
  {
    var On = (n) => {
      {
        let i = K(() => ({ ...a, page: { ...a.page, id: e(ce), version: e(ie) } })), E = K(() => e(Ke).position ?? null);
        bs(n, { get editor() {
          return e(v);
        }, get media() {
          return T;
        }, get config() {
          return e(i);
        }, get index() {
          return e(Ke).index;
        }, get position() {
          return e(E);
        }, get range() {
          return e(Ke).range;
        }, onclose: () => {
          r(Ke, null);
        } });
      }
    }, jn = (n) => {
      {
        let i = K(() => ({ ...a, page: { ...a.page, id: e(ce), version: e(ie) } })), E = K(() => e(Ke).position ?? null), se = K(() => e(Ke).kind || "image"), ae = K(() => e(Ke).sourceUrl || e(Ke).source || "");
        Oa(n, { get editor() {
          return e(v);
        }, get media() {
          return T;
        }, get config() {
          return e(i);
        }, get index() {
          return e(Ke).index;
        }, get position() {
          return e(E);
        }, get range() {
          return e(Ke).range;
        }, get kind() {
          return e(se);
        }, get initialSource() {
          return e(ae);
        }, onclose: () => {
          r(Ke, null);
        } });
      }
    };
    h(br, (n) => {
      e(Ke) && e(v) && e(Ke).kind === "gallery" ? n(On) : e(Ke) && e(v) && n(jn, 1);
    });
  }
  var Yt = s(br, 2), hr = k(Yt), mr = k(hr), Nn = k(mr), Bn = O(Nn), yr = s(mr), Ra = k(yr), _r = s(Ra), zn = s(yr), qn = s(hr, 2);
  {
    var Mn = (n) => {
      var i = Zo(), E = k(i);
      {
        var se = (ue) => {
          var de = Go();
          u(ue, de);
        }, ae = (ue) => {
          var de = Ho(), Pe = k(de), it = O(Pe, !0), vt = s(Pe);
          x(() => S(it, e(Oe))), U("click", vt, Ya), u(ue, de);
        }, Be = (ue) => {
          var de = Wo();
          let Pe;
          x(() => {
            R(de, "title", "Private " + g + " preview"), R(de, "srcdoc", e($)), Pe = Rt(de, 1, "", null, Pe, { mobile: e(Ce) === "mobile" });
          }), u(ue, de);
        };
        h(E, (ue) => {
          e(lt) ? ue(se) : e(Oe) ? ue(ae, 1) : ue(Be, -1);
        });
      }
      u(n, i);
    };
    h(qn, (n) => {
      e(m) && n(Mn);
    });
  }
  Qe(Yt, (n) => _e = n, () => _e);
  var Fn = s(Yt, 2);
  {
    let n = K(() => a.publishingTimezone || "UTC");
    oi(Fn, { get idPrefix() {
      return c;
    }, get contentLabel() {
      return g;
    }, get proposal() {
      return e(Ee);
    }, get timezone() {
      return e(n);
    }, get locked() {
      return e(Ue);
    }, onconfirm: Qr, get dialog() {
      return e(Fe);
    }, set dialog(i) {
      r(Fe, i, !0);
    } });
  }
  Qe($t, (n) => q = n, () => q), x(() => {
    Za = Rt($t, 1, "block-editor-shell", null, Za, { "focus-mode": e(Te) }), er = Rt(Ca, 1, "editor-save-status", null, er, { "needs-attention": e(Se) || e(Y) }), S(dn, e(fa)), Ia.disabled = !e(Se) || e(Ne) || e(Ue) || e(Y), Pa.disabled = e(Ue) || !e(v), Aa.disabled = e(Ue) || !e(v), dr = Rt(Ea, 1, "writing-layout", null, dr, { "settings-hidden": !e(Ve) || e(Te) }), R(Yt, "aria-label", y + " preview"), S(Bn, `${y} preview`), R(Ra, "aria-pressed", e(Ce) === "desktop"), R(_r, "aria-pressed", e(Ce) === "mobile");
  }), U("click", Ia, () => wt().catch(() => {
  })), U("click", Pa, () => Ya()), U("focusout", ea, (n) => {
    n.currentTarget.contains(n.relatedTarget) || (n.currentTarget.open = !1);
  }), U("click", Aa, () => ka()), ca("close", Yt, () => {
    _e.open || Ja();
  }), U("click", Ra, () => {
    r(Ce, "desktop");
  }), U("click", _r, () => {
    r(Ce, "mobile");
  }), U("click", zn, Ja), u(l, $t), Ct();
}
St(["click", "focusout", "keydown", "input", "change"]);
export {
  il as default
};
