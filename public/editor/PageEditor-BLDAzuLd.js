import { p as Gt, i as b, a as ka, s as I, b as pn, c as l, d as Rt, t as Yt, e as Ut, f as d, g as ta, h as Wa, j as aa } from "./disclose-version-it_X90gI.js";
import { b as _a, a as it, o as Za } from "./index-client-DHwHkas3.js";
import { r as gn, t as bn, d as Dt, p as Lt, u as ra, a as sa, s as i, c as y, g as e, b as w, e as _, f as s, h as E, i as Ot, j as m, k as K, l as tt, o as D, m as pt, n as wa, q as wt, v as hn, w as ga } from "./main-C9mseZiA.js";
import { k as Mr, M as Va } from "./MediaLibrary-CoWEHwZF.js";
import { e as Ct, i as Ft } from "./each-B_P0p6fH.js";
import { p as Re } from "./props-uXCzl9lQ.js";
import { R as mn, s as Fr, P as yn, G as _n } from "./GalleryDialog-DdwJIkOB.js";
import { i as Ga, a as wn } from "./image-policy-dzrPpgfP.js";
function Gr(u, t, o, a, f) {
  var v = () => {
    a(o[u]);
  };
  o.addEventListener(t, v), f ? gn(() => {
    o[u] = f();
  }) : v(), (o === document.body || o === window || o === document) && bn(() => {
    o.removeEventListener(t, v);
  });
}
var kn = d('<small class="svelte-15nd7o5"> </small>'), xn = d('<small class="svelte-15nd7o5">Preview link active</small>'), Sn = d('<p class="form-alert" role="alert"> </p> <button type="button" class="text-link">Refresh publication status</button>', 1), Tn = d('<p class="settings-note" role="status">Loading publication status…</p>'), Cn = d('<p class="form-alert" role="alert"> </p>'), Br = d('<p class="settings-note" role="status"> </p>'), In = d('<strong class="svelte-15nd7o5"> </strong>'), Pn = d('<p class="danger-text"> </p>'), An = d('<p class="settings-note">A restore paused this schedule. Choose a future date and time to schedule your current draft.</p>'), En = d('<p class="settings-note">This publication needs a new schedule. Check your draft and choose a future date and time.</p>'), Rn = d('<p class="settings-note">The saved version above is due to go live when the publisher next runs.</p>'), Un = d('<p class="settings-note">The saved version above is queued to go live at this time.</p>'), Dn = d('<p class="settings-note">Your draft has newer edits. Replace the schedule to include them.</p>'), Ln = d('<div class="publication-summary svelte-15nd7o5"><span> </span> <!> <p class="svelte-15nd7o5"> <time> </time> </p></div> <!> <!> <!>', 1), On = d('<p class="settings-note">Scheduling saves your draft and queues that version. Later edits stay in your draft.</p>'), jn = d('<button type="button" class="text-link">Cancel schedule</button>'), Nn = d('<button type="button" class="text-link">Revoke link</button>'), zn = d('<label class="svelte-15nd7o5">Preview link</label><input type="url" readonly="" class="svelte-15nd7o5"/> <p class="microcopy"> </p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small">Copy link</button> <a class="text-link" target="_blank" rel="noopener noreferrer">Open shared preview ↗</a></div> <!>', 1), qn = d('<section id="publication" class="settings-section publication-panel svelte-15nd7o5" aria-label="Publication" tabindex="-1"><details class="svelte-15nd7o5"><summary class="svelte-15nd7o5"><span>Publication</span><!></summary> <!> <!> <!> <!> <label class="svelte-15nd7o5">Publish date and time</label> <input type="datetime-local" class="svelte-15nd7o5"/> <p class="microcopy"> <!></p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button> <!></div> <div class="publication-sharing svelte-15nd7o5"><h3 class="svelte-15nd7o5">Share a draft preview</h3> <p class="microcopy">A read-only snapshot. Updating the link replaces it and revokes the previous link. Forms are disabled.</p> <label class="svelte-15nd7o5">Link expires after</label> <select class="svelte-15nd7o5"><option>1 day</option><option>7 days</option><option>30 days</option></select> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button><!></div> <!></div></details></section>');
function Mn(u, t) {
  const o = Gt();
  Lt(t, !0);
  let a = Re(t, "timezone", 3, "UTC"), f = Re(t, "version", 3, 0), v = Re(t, "changed", 3, !1), g = Re(t, "disabled", 3, !1), P = Re(t, "draftBlocked", 3, !1), N = Re(t, "refresh", 3, 0), H = Re(t, "onbusy", 3, () => {
  }), O = Re(t, "onstate", 3, () => {
  }), V = m({ schedule: null, preview: null }), R = m(""), ne = m(7), F = m(!1), re = m(!1), ie = m(""), qe = m(""), fe = m(""), j = m(""), J = m(null), L = 0, Y = K(() => e(V).schedule), Ce = K(() => {
    var c;
    return ((c = e(Y)) == null ? void 0 : c.status) === "scheduled" && Date.parse(e(Y).at) <= Date.now();
  }), De = K(() => {
    var c;
    return e(Ce) ? "Due" : {
      scheduled: "Scheduled",
      paused: "Paused",
      failed: "Failed",
      processing: "Publishing"
    }[(c = e(Y)) == null ? void 0 : c.status] ?? "Needs attention";
  }), we = K(() => {
    var c, C;
    return e(Ce) || ((c = e(Y)) == null ? void 0 : c.status) === "paused" || ((C = e(Y)) == null ? void 0 : C.status) === "failed";
  });
  function me(c) {
    if (!c) return "";
    const C = new Intl.DateTimeFormat("en-CA", {
      timeZone: a(),
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date(c)), se = Object.fromEntries(C.map((ge) => [ge.type, ge.value]));
    return se.year + "-" + se.month + "-" + se.day + "T" + se.hour + ":" + se.minute;
  }
  function Le(c) {
    return new Intl.DateTimeFormat(void 0, {
      timeZone: a(),
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(c));
  }
  function pe(c) {
    var se, ge, ue, $, ut;
    const C = c.schedule;
    ((C == null ? void 0 : C.revision) !== ((se = e(Y)) == null ? void 0 : se.revision) || (C == null ? void 0 : C.at) !== ((ge = e(Y)) == null ? void 0 : ge.at) || (C == null ? void 0 : C.status) !== ((ue = e(Y)) == null ? void 0 : ue.status)) && s(R, Date.parse(C == null ? void 0 : C.at) > Date.now() ? me(C.at) : "", !0), (($ = c.preview) == null ? void 0 : $.url) !== ((ut = e(V).preview) == null ? void 0 : ut.url) && s(j, ""), s(V, c), O()(c);
  }
  async function Ie() {
    const c = ++L;
    s(ie, "");
    try {
      const C = await t.load();
      if (c !== L) return;
      pe(C), s(re, !0);
    } catch (C) {
      c === L && s(ie, C.message, !0);
    }
  }
  ra(() => (N(), sa(Ie), () => {
    ++L;
  }));
  async function ye() {
    var C, se, ge, ue, $;
    const c = (C = e(V).preview) == null ? void 0 : C.url;
    if (c)
      try {
        await navigator.clipboard.writeText(c), ((se = e(V).preview) == null ? void 0 : se.url) === c && s(j, "Preview link copied.");
      } catch {
        if (((ge = e(V).preview) == null ? void 0 : ge.url) !== c) return;
        s(j, "Copy the selected link."), (ue = e(J)) == null || ue.focus(), ($ = e(J)) == null || $.select();
      }
  }
  async function z(c) {
    var ge;
    const C = c === "schedule" || c === "share";
    if (!e(re) || e(F) || g() || C && P()) return;
    const se = ((ge = e(Y)) == null ? void 0 : ge.revision) ?? null;
    s(F, !0), s(fe, ""), s(qe, ""), H()(!0);
    try {
      const ue = C ? {
        action: c,
        version: await t.prepare(),
        at: e(R),
        days: Number(e(ne))
      } : { action: c, version: f() };
      (c === "schedule" || c === "cancel") && (ue.scheduleRevision = se);
      const $ = await t.submit(ue);
      ++L, pe($), s(
        qe,
        {
          schedule: "This saved version is scheduled.",
          cancel: "Schedule cancelled. Your draft is kept.",
          share: "Preview link is ready. Anyone with this link can read this saved version.",
          revoke: "The preview link has been revoked."
        }[c],
        !0
      );
    } catch (ue) {
      ue.scheduleConflict && (++L, pe({ ...e(V), schedule: ue.schedule })), s(fe, ue.message, !0);
    } finally {
      s(F, !1), H()(!1);
    }
  }
  var q = qn(), X = y(q), Pe = y(X), Ye = i(y(Pe));
  {
    var de = (c) => {
      var C = kn(), se = D(C, !0);
      w(() => _(se, e(De))), l(c, C);
    }, Ve = (c) => {
      var C = xn();
      l(c, C);
    };
    b(Ye, (c) => {
      e(Y) ? c(de) : e(V).preview && c(Ve, 1);
    });
  }
  var p = i(Pe, 2);
  {
    var S = (c) => {
      var C = Sn(), se = tt(C), ge = D(se, !0), ue = i(se, 2);
      w(() => {
        _(ge, e(ie)), ue.disabled = g() || e(F);
      }), E("click", ue, Ie), l(c, C);
    }, x = (c) => {
      var C = Tn();
      l(c, C);
    };
    b(p, (c) => {
      e(ie) ? c(S) : e(re) || c(x, 1);
    });
  }
  var T = i(p, 2);
  {
    var Z = (c) => {
      var C = Cn(), se = D(C, !0);
      w(() => _(se, e(fe))), l(c, C);
    };
    b(T, (c) => {
      e(fe) && c(Z);
    });
  }
  var Ae = i(T, 2);
  {
    var Me = (c) => {
      var C = Br(), se = D(C, !0);
      w(() => _(se, e(qe))), l(c, C);
    };
    b(Ae, (c) => {
      e(qe) && c(Me);
    });
  }
  var te = i(Ae, 2);
  {
    var Qe = (c) => {
      var C = Ln(), se = tt(C), ge = y(se);
      let ue;
      var $ = D(ge, !0), ut = i(ge, 2);
      {
        var at = (Te) => {
          var We = In(), Nt = D(We, !0);
          w(() => _(Nt, e(Y).title)), l(Te, We);
        };
        b(ut, (Te) => {
          e(Y).title && Te(at);
        });
      }
      var oe = i(ut, 2), dt = y(oe), At = i(dt), lt = D(At, !0), jt = i(At), kt = i(se, 2);
      {
        var xa = (Te) => {
          var We = Pn(), Nt = D(We, !0);
          w(() => _(Nt, e(Y).error)), l(Te, We);
        };
        b(kt, (Te) => {
          e(Y).error && Te(xa);
        });
      }
      var Ht = i(kt, 2);
      {
        var na = (Te) => {
          var We = An();
          l(Te, We);
        }, Et = (Te) => {
          var We = En();
          l(Te, We);
        }, ia = (Te) => {
          var We = Rn();
          l(Te, We);
        }, oa = (Te) => {
          var We = Un();
          l(Te, We);
        };
        b(Ht, (Te) => {
          e(Y).status === "paused" ? Te(na) : e(Y).status === "failed" ? Te(Et, 1) : e(Ce) ? Te(ia, 2) : Te(oa, -1);
        });
      }
      var Wt = i(Ht, 2);
      {
        var Bt = (Te) => {
          var We = Dn();
          l(Te, We);
        };
        b(Wt, (Te) => {
          !e(we) && (v() || f() !== e(Y).version) && Te(Bt);
        });
      }
      w(
        (Te) => {
          ue = Rt(ge, 1, "badge", null, ue, {
            "badge-draft": e(Y).status === "paused" || e(Y).status === "failed"
          }), _($, e(De)), _(dt, `Saved version ${e(Y).version ?? ""} · `), I(At, "datetime", e(Y).at), _(lt, Te), _(jt, ` · ${a() ?? ""}`);
        },
        [() => Le(e(Y).at)]
      ), l(c, C);
    }, ke = (c) => {
      var C = On();
      l(c, C);
    };
    b(te, (c) => {
      e(Y) ? c(Qe) : e(re) && c(ke, 1);
    });
  }
  var je = i(te, 2), be = i(je, 2), B = i(be, 2), Ee = y(B), he = i(Ee);
  {
    var Ne = (c) => {
      var C = Yt("Replacing the schedule saves and queues your current draft.");
      l(c, C);
    };
    b(he, (c) => {
      e(Y) && c(Ne);
    });
  }
  var ve = i(B, 2), A = y(ve), le = D(A, !0), xe = i(A, 2);
  {
    var Be = (c) => {
      var C = jn();
      w(() => C.disabled = g() || e(F)), E("click", C, () => z("cancel")), l(c, C);
    };
    b(xe, (c) => {
      e(Y) && c(Be);
    });
  }
  var Ze = i(ve, 2), ot = i(y(Ze), 4), Ge = i(ot, 2), bt = y(Ge);
  bt.value = bt.__value = 1;
  var It = i(bt);
  It.value = It.__value = 7;
  var Pt = i(It);
  Pt.value = Pt.__value = 30, ka(Ge);
  var He = i(Ge, 2), ht = y(He), h = D(ht, !0), Q = i(ht);
  {
    var ze = (c) => {
      var C = Nn();
      w(() => C.disabled = g() || e(F)), E("click", C, () => z("revoke")), l(c, C);
    };
    b(Q, (c) => {
      e(V).preview && c(ze);
    });
  }
  var Se = i(He, 2);
  {
    var vt = (c) => {
      var C = zn(), se = tt(C), ge = i(se);
      it(ge, (lt) => s(J, lt), () => e(J));
      var ue = i(ge, 2), $ = D(ue), ut = i(ue, 2), at = y(ut), oe = i(at, 2), dt = i(ut, 2);
      {
        var At = (lt) => {
          var jt = Br(), kt = D(jt, !0);
          w(() => _(kt, e(j))), l(lt, jt);
        };
        b(dt, (lt) => {
          e(j) && lt(At);
        });
      }
      w(
        (lt) => {
          I(se, "for", o + "-link"), I(ge, "id", o + "-link"), Ut(ge, e(V).preview.url), _($, `Expires ${lt ?? ""}.`), at.disabled = g() || e(F), I(oe, "href", e(V).preview.url);
        },
        [() => Le(e(V).preview.expiresAt)]
      ), E("click", ge, (lt) => lt.currentTarget.select()), E("click", at, ye), l(c, C);
    };
    b(Se, (c) => {
      e(V).preview && c(vt);
    });
  }
  w(() => {
    I(je, "for", o + "-at"), I(be, "id", o + "-at"), be.disabled = !e(re) || g() || e(F) || P(), _(Ee, `Times use ${a() ?? ""}.`), A.disabled = !e(re) || g() || e(F) || P() || !e(R), _(le, e(we) ? "Reschedule current draft" : e(Y) ? "Replace schedule" : "Schedule publication"), I(ot, "for", o + "-days"), I(Ge, "id", o + "-days"), Ge.disabled = !e(re) || g() || e(F) || P(), ht.disabled = !e(re) || g() || e(F) || P(), _(h, e(V).preview ? "Update preview link" : "Create preview link");
  }), _a(be, () => e(R), (c) => s(R, c)), E("click", A, () => z("schedule")), pn(Ge, () => e(ne), (c) => s(ne, c)), E("click", ht, () => z("share")), l(u, q), Ot();
}
Dt(["click"]);
var Fn = d('<small class="svelte-ljisg"> </small>'), Bn = d('<small class="svelte-ljisg">Review unavailable</small>'), Kn = d('<p role="status" class="svelte-ljisg">Reviewing your saved draft…</p>'), Jn = d('<p class="form-alert svelte-ljisg" role="alert"> </p>'), Vn = d('<p class="svelte-ljisg">The draft has changed since this review. Choose <strong>Review draft</strong> for updated feedback.</p>'), Yn = d('<p class="settings-note svelte-ljisg" role="status"> </p>'), Gn = d('<button type="button" class="text-link svelte-ljisg">Find passage</button> <!>', 1), Hn = d('<li class="svelte-ljisg"><blockquote class="svelte-ljisg"> </blockquote> <p class="svelte-ljisg"> </p> <p class="svelte-ljisg"><strong>Suggestion</strong> </p> <!></li>'), Wn = d('<ol class="svelte-ljisg"></ol>'), Zn = d('<p class="svelte-ljisg"> </p>'), Xn = d("<!> <!>", 1), Qn = d('<details class="draft-review svelte-ljisg"><summary class="svelte-ljisg">Editorial review <!> <!></summary> <!> <!> <!></details>');
function $n(u, t) {
  Lt(t, !0);
  let o = Re(t, "busy", 15, !1), a = m(null), f = m(""), v = m(!1), g = m(!1), P = m(!1), N = m(null), H = K(() => t.version > 0), O = K(() => e(a) && (e(a).version !== t.version || t.changed || e(P)));
  function V(j, J = null) {
    const L = j == null ? void 0 : j.review;
    if (L === null && J === null) return null;
    if (!Number.isSafeInteger(L == null ? void 0 : L.version) || L.version < 1 || J !== null && L.version !== J || !Array.isArray(L.findings) || !L.findings.every((Y) => Y && ["quote", "reason", "suggestion"].every((Ce) => typeof Y[Ce] == "string")))
      throw new Error("The review service returned unreadable feedback. Please retry.");
    return L;
  }
  ra(() => {
    if (!e(H) || e(g)) return;
    let j = !0;
    return t.request("GET").then((J) => {
      j && !e(g) && s(a, V(J));
    }).catch((J) => {
      j && !e(g) && R(J);
    }), () => {
      j = !1;
    };
  });
  function R(j) {
    if (j.status === 404) {
      t.onunavailable();
      return;
    }
    s(f, j.message, !0), j.draftChanged && s(P, !0);
  }
  async function ne(j, J) {
    s(N, null);
    const L = await t.locate(j.quote, e(a).version);
    L === "missing" ? s(
      N,
      {
        index: J,
        text: "This quote could not be matched to a passage in the editor."
      },
      !0
    ) : L === "multiple" && s(
      N,
      {
        index: J,
        text: "This quote appears in more than one place in the draft."
      },
      !0
    );
  }
  async function F() {
    if (!o()) {
      o(!0), s(g, !0), s(f, ""), s(N, null), s(v, !0);
      try {
        const j = await t.prepare();
        s(a, V(await t.request("POST", { version: j }), j)), s(P, !1);
      } catch (j) {
        R(j);
      } finally {
        o(!1);
      }
    }
  }
  var re = { run: F }, ie = ta(), qe = tt(ie);
  {
    var fe = (j) => {
      var J = Qn(), L = y(J), Y = i(y(L));
      {
        var Ce = (q) => {
          var X = Fn(), Pe = D(X);
          w(() => _(Pe, `Version ${e(a).version ?? ""}${e(O) ? " · Out of date" : ""}`)), l(q, X);
        };
        b(Y, (q) => {
          e(a) && q(Ce);
        });
      }
      var De = i(Y, 2);
      {
        var we = (q) => {
          var X = Bn();
          l(q, X);
        };
        b(De, (q) => {
          e(f) && q(we);
        });
      }
      var me = i(L, 2);
      {
        var Le = (q) => {
          var X = Kn();
          l(q, X);
        };
        b(me, (q) => {
          o() && q(Le);
        });
      }
      var pe = i(me, 2);
      {
        var Ie = (q) => {
          var X = Jn(), Pe = D(X, !0);
          w(() => _(Pe, e(f))), l(q, X);
        };
        b(pe, (q) => {
          e(f) && q(Ie);
        });
      }
      var ye = i(pe, 2);
      {
        var z = (q) => {
          var X = Xn(), Pe = tt(X);
          {
            var Ye = (S) => {
              var x = Vn();
              l(S, x);
            };
            b(Pe, (S) => {
              e(O) && S(Ye);
            });
          }
          var de = i(Pe, 2);
          {
            var Ve = (S) => {
              var x = Wn();
              Ct(x, 21, () => e(a).findings, Ft, (T, Z, Ae) => {
                var Me = Hn(), te = y(Me), Qe = D(te, !0), ke = i(te, 2), je = D(ke, !0), be = i(ke, 2), B = i(y(be)), Ee = i(be, 2);
                {
                  var he = (Ne) => {
                    var ve = Gn(), A = tt(ve), le = i(A, 2);
                    {
                      var xe = (Be) => {
                        var Ze = Yn(), ot = D(Ze, !0);
                        w(() => _(ot, e(N).text)), l(Be, Ze);
                      };
                      b(le, (Be) => {
                        var Ze;
                        ((Ze = e(N)) == null ? void 0 : Ze.index) === Ae && Be(xe);
                      });
                    }
                    E("click", A, () => ne(e(Z), Ae)), l(Ne, ve);
                  };
                  b(Ee, (Ne) => {
                    !e(O) && !o() && t.locate && Ne(he);
                  });
                }
                w(() => {
                  _(Qe, e(Z).quote), _(je, e(Z).reason), _(B, ` ${e(Z).suggestion ?? ""}`);
                }), l(T, Me);
              }), l(S, x);
            }, p = (S) => {
              var x = Zn(), T = D(x);
              w(() => _(T, `No suggestions for version ${e(a).version ?? ""}.`)), l(S, x);
            };
            b(de, (S) => {
              e(a).findings.length ? S(Ve) : S(p, -1);
            });
          }
          l(q, X);
        };
        b(ye, (q) => {
          e(a) && q(z);
        });
      }
      Gr("open", "toggle", J, (q) => s(v, q), () => e(v)), l(j, J);
    };
    b(qe, (j) => {
      (e(a) || o() || e(f)) && j(fe);
    });
  }
  return l(u, ie), Ot(re);
}
Dt(["click"]);
const ei = /* @__PURE__ */ new Set(["paragraph", "heading", "codeBlock"]);
function Mt(u) {
  return u.replace(/^[ \t\n\r\0\v]+|[ \t\n\r\0\v]+$/g, "");
}
function ba(...u) {
  return u.find((t) => typeof t == "string" && t !== "" && t !== "0") ?? "";
}
function ti(u, t) {
  switch (u) {
    case "image":
      return ba(t.caption, t.alt, "[Image]");
    case "gallery":
      return (t.images ?? []).map((o) => ba(o.caption, o.alt, "[Image]")).join(`
`);
    case "file":
      return ba(t.title, t.name, "[PDF document]");
    case "video":
      return ba(t.caption, t.title, "[Video]");
    case "button":
      return Mt(t.label);
    case "linkCard":
      return Mt(Mt(t.title) + `
` + Mt(t.description));
    case "embed":
      return Mt(t.url) === "" ? "" : Mt(t.title);
    default:
      return null;
  }
}
function ai(u, t, o) {
  const a = [], f = [];
  let v = 0;
  function g(O, V = null, R = 0, ne = R + O.length) {
    if (O === "") return;
    a.push(O);
    const F = v + O.length;
    V && f.push({ start: v, end: F, field: V, from: R, to: ne }), v = F;
  }
  for (const [O, V] of [["title", t], ["excerpt", o]])
    V !== "" && (v && g(`

`), g(V, O));
  const P = v > 0;
  P && g(`

`);
  const N = v;
  function H(O, V) {
    const R = O.type.name;
    if (O.isText || R === "hardBreak") {
      g(O.isText ? O.text : `
`, "body", V);
      return;
    }
    const ne = ti(R, O.attrs);
    if (ne !== null) {
      g(ne, "node", V, V + O.nodeSize);
      return;
    }
    O.forEach((F, re, ie) => {
      ie && !ei.has(R) && g(`
`), H(F, V + 1 + re);
    });
  }
  return H(u, -1), P && v === N && a.pop(), { text: a.join(""), spans: f };
}
function ri(u, t, o) {
  let a = null, f = null;
  for (const v of u) {
    if (v.end <= t) continue;
    if (v.start >= o) break;
    const g = Math.max(v.start, t), P = Math.min(v.end, o), N = v.field === "node" ? v.from : v.from + g - v.start, H = v.field === "node" ? v.to : v.from + P - v.start;
    (f == null ? void 0 : f.field) === v.field && v.field !== "node" ? (f.to = H, f.length += P - g) : f = { field: v.field, from: N, to: H, length: P - g }, (!a || f.length > a.length) && (a = f);
  }
  return a && { field: a.field, from: a.from, to: a.to };
}
function si(u, t, o = "", a = "") {
  if (t.length > 1200 || !Mt(t)) return { status: "missing" };
  const { text: f, spans: v } = ai(u, o, a);
  let g = f.indexOf(t);
  if (g === -1 && t.includes("\r") && (t = t.replace(/\r\n?/g, `
`), g = f.indexOf(t)), g === -1) return { status: "missing" };
  if (f.indexOf(t, g + 1) !== -1) return { status: "multiple" };
  const P = ri(v, g, g + t.length);
  return P ? { status: "found", passage: P } : { status: "missing" };
}
var Kr = d('<p class="form-alert" role="alert"> </p>'), ni = d("<option> </option>"), ii = d('<a class="text-link" target="_blank" rel="noopener noreferrer">Arrange series ↗</a>'), oi = d('<section class="settings-section" aria-label="Reading settings"><p class="eyebrow">Reading</p> <!> <label>Post series</label> <select><option>No series</option><!></select> <div class="series-field-actions svelte-z9265a"><button type="button" class="text-link">Create series</button><button type="button" class="text-link">Refresh list</button><!></div> <p class="microcopy">One ordered series per post. Series membership changes when you publish this post.</p> <label class="page-display-option"><input type="checkbox"/><span>Show table of contents</span></label> <p class="microcopy">Built from section headings when the post has at least two. Visitors can collapse it.</p></section> <dialog class="post-series-dialog svelte-z9265a" aria-label="Create a post series"><form><h2 class="svelte-z9265a">Create a series</h2><p class="microcopy">Create the name now. Add the introduction and arrange its posts in Series.</p> <!> <label>Series title</label><input required="" maxlength="100"/> <div class="series-field-actions svelte-z9265a"><button class="button button-small" type="submit"> </button><button class="button button-secondary button-small" type="button">Cancel</button></div></form></dialog>', 1);
function li(u, t) {
  const o = Gt();
  Lt(t, !0);
  let a = Re(t, "value", 19, () => ({})), f = Re(t, "options", 19, () => []), v = Re(t, "disabled", 3, !1), g = Re(t, "onbusy", 3, () => {
  }), P = m(pt(sa(() => f()))), N = m(""), H = m(""), O = m(!1), V = m(void 0);
  const R = (T) => t.onchange({
    seriesId: a().seriesId ?? null,
    showToc: a().showToc ?? !1,
    ...T
  });
  async function ne() {
    s(H, "");
    try {
      s(P, (await t.request("GET")).items, !0);
    } catch (T) {
      s(H, T.message, !0);
    }
  }
  async function F(T) {
    if (T.preventDefault(), !(e(O) || v())) {
      s(O, !0), g()(!0), s(H, "");
      try {
        const Z = await t.request("POST", { title: e(N) });
        s(P, [...e(P), Z].sort((Ae, Me) => Ae.title.localeCompare(Me.title)), !0), R({ seriesId: Z.id }), s(N, ""), e(V).close();
      } catch (Z) {
        s(H, Z.message, !0);
      } finally {
        s(O, !1), g()(!1);
      }
    }
  }
  var re = oi(), ie = tt(re), qe = i(y(ie), 2);
  {
    var fe = (T) => {
      var Z = Kr(), Ae = D(Z, !0);
      w(() => _(Ae, e(H))), l(T, Z);
    };
    b(qe, (T) => {
      var Z;
      e(H) && !((Z = e(V)) != null && Z.open) && T(fe);
    });
  }
  var j = i(qe, 2), J = i(j, 2), L = y(J);
  L.value = L.__value = "";
  var Y = i(L);
  Ct(Y, 17, () => e(P), Ft, (T, Z) => {
    var Ae = ni(), Me = D(Ae, !0), te = {};
    w(() => {
      _(Me, e(Z).title), te !== (te = e(Z).id) && (Ae.value = (Ae.__value = te) ?? "");
    }), l(T, Ae);
  });
  var Ce;
  ka(J);
  var De = i(J, 2), we = y(De), me = i(we), Le = i(me);
  {
    var pe = (T) => {
      var Z = ii();
      w(() => I(Z, "href", t.manageUrl)), l(T, Z);
    };
    b(Le, (T) => {
      t.manageUrl && T(pe);
    });
  }
  var Ie = i(De, 4), ye = y(Ie), z = i(ie, 2), q = y(z), X = i(y(q), 3);
  {
    var Pe = (T) => {
      var Z = Kr(), Ae = D(Z, !0);
      w(() => _(Ae, e(H))), l(T, Z);
    };
    b(X, (T) => {
      e(H) && T(Pe);
    });
  }
  var Ye = i(X, 2), de = i(Ye), Ve = i(de, 2), p = y(Ve), S = D(p, !0), x = i(p);
  it(z, (T) => s(V, T), () => e(V)), w(
    (T) => {
      I(j, "for", o + "-series"), I(J, "id", o + "-series"), J.disabled = v(), Ce !== (Ce = a().seriesId ?? "") && (J.value = (J.__value = Ce) ?? "", Wa(J, Ce)), we.disabled = v(), me.disabled = v(), aa(ye, a().showToc ?? !1), ye.disabled = v(), I(Ye, "for", o + "-new-title"), I(de, "id", o + "-new-title"), de.disabled = e(O), p.disabled = T, _(S, e(O) ? "Creating…" : "Create and select"), x.disabled = e(O);
    },
    [() => e(O) || !e(N).trim()]
  ), E("change", J, (T) => R({ seriesId: T.currentTarget.value || null })), E("click", we, () => {
    s(H, ""), e(V).showModal();
  }), E("click", me, ne), E("change", ye, (T) => R({ showToc: T.currentTarget.checked })), wa("cancel", z, (T) => {
    e(O) && T.preventDefault();
  }), wa("submit", q, F), _a(de, () => e(N), (T) => s(N, T)), E("click", x, () => e(V).close()), l(u, re), Ot();
}
Dt(["change", "click"]);
function ci(u) {
  return u.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 160).replace(/-$/g, "");
}
var ui = d('<li class="tag-input-chip"><span> </span><button type="button">×</button></li>'), di = d('<ul class="tag-input-selected" aria-label="Selected tags"></ul>'), vi = d("<span> </span><small>New tag</small>", 1), fi = d("<span> </span>"), pi = d('<li role="option"><button type="button" tabindex="-1"><!></button></li>'), gi = d('<ul class="tag-input-options" role="listbox" aria-label="Available tags"></ul>'), bi = d('<p class="microcopy" role="status">Creating tag…</p>'), hi = d('<p class="microcopy" role="status">Finding tags…</p>'), mi = d('<p class="microcopy" role="status"> </p>'), yi = d('<p class="tag-input-error" role="alert"> </p>'), _i = d('<div class="tag-input"><label>Tags</label> <!> <div class="tag-input-control"><input type="text" role="combobox" aria-autocomplete="list" autocomplete="off" spellcheck="false" maxlength="100" placeholder="Find or create a tag…"/> <!></div> <p class="microcopy"> </p> <!> <!></div>');
function wi(u, t) {
  const o = Gt();
  Lt(t, !0);
  let a = Re(t, "terms", 19, () => []), f = Re(t, "selectedIds", 19, () => []), v = Re(t, "disabled", 3, !1), g = Re(t, "onsearch", 3, null), P = Re(t, "oncreate", 3, null);
  const N = o + "-tags", H = o + "-choices", O = o + "-help", V = o + "-error";
  let R, ne, F = m(""), re = m(!1), ie = m(0), qe = m([]), fe = m(!1), j = m(!1), J = m(""), L = !1, Y = 0, Ce = 0, De, we, me;
  const Le = (h) => h.trim().replace(/\s+/gu, " "), pe = (h) => Le(h).toLowerCase(), Ie = K(() => f().length >= 50), ye = K(() => v() || e(Ie)), z = K(() => [
    ...new Map([...a(), ...e(qe)].filter((h) => (h == null ? void 0 : h.type) === "tag" && typeof h.id == "string" && typeof h.name == "string").map((h) => [h.id, h])).values()
  ]), q = K(() => f().map((h) => e(z).find((Q) => Q.id === h)).filter(Boolean)), X = K(() => e(z).find((h) => pe(h.name) === pe(e(F)))), Pe = K(() => e(z).filter((h) => !f().includes(h.id) && pe(h.name).includes(pe(e(F)))).sort((h, Q) => pe(h.name) === pe(e(F)) ? -1 : pe(Q.name) === pe(e(F)) ? 1 : h.name.localeCompare(Q.name)).slice(0, 10)), Ye = K(() => !!P() && !!Le(e(F)) && [...Le(e(F))].length <= 100 && !e(X) && !e(fe)), de = K(() => [
    ...e(Pe).map((h) => ({ term: h })),
    ...e(Ye) ? [{ create: !0 }] : []
  ]), Ve = K(() => e(re) && !e(ye) && !e(j) && e(de).length > 0), p = K(() => e(Ve) && e(de)[e(ie)] ? H + "-" + e(ie) : void 0);
  function S() {
    clearTimeout(De), ++Y, we == null || we.abort(), we = null, s(fe, !1);
  }
  function x() {
    s(re, !1), s(ie, 0), S();
  }
  function T() {
    if (S(), !g() || e(ye) || e(j) || !L) return;
    const h = Y, Q = Le(e(F)), ze = new AbortController();
    we = ze, s(fe, !0), De = setTimeout(
      async () => {
        try {
          const Se = await g()(Q, { signal: ze.signal });
          if (!L || h !== Y || v() || e(Ie) || ze.signal.aborted) return;
          s(qe, Array.isArray(Se) ? Se : []), s(ie, 0);
        } catch (Se) {
          L && h === Y && !ze.signal.aborted && s(J, Se.message || "Could not find tags. Try again.", !0);
        } finally {
          L && h === Y && s(fe, !1);
        }
      },
      200
    );
  }
  function Z(h) {
    s(F, h, !0), s(re, !0), s(ie, 0), s(J, ""), s(qe, []), T();
  }
  function Ae() {
    e(ye) || e(j) || (s(re, !0), s(ie, 0), T());
  }
  async function Me(h) {
    !L || e(ye) || e(j) || f().includes(h.id) || (t.onadd(h), s(F, ""), s(J, ""), x(), await wt(), L && !v() && !e(Ie) && (R != null && R.contains(document.activeElement)) && (ne == null || ne.focus()));
  }
  async function te() {
    if (!L || e(ye) || e(j) || !e(Ye)) return;
    const h = Le(e(F)), Q = ++Ce, ze = new AbortController();
    me = ze, s(j, !0), s(J, ""), x();
    try {
      const Se = await P()(h, { signal: ze.signal });
      if (!L || Q !== Ce || v() || e(Ie) || ze.signal.aborted) return;
      if (!Se || Se.type !== "tag" || typeof Se.id != "string" || typeof Se.name != "string") throw new Error("The server returned an invalid tag. Try again.");
      f().includes(Se.id) || t.onadd(Se), s(F, "");
    } catch (Se) {
      L && Q === Ce && !ze.signal.aborted && (s(J, Se.message || "Could not create this tag. Try again.", !0), s(re, !!(R != null && R.contains(document.activeElement))));
    } finally {
      L && Q === Ce && (s(j, !1), me = null, await wt(), !v() && !e(Ie) && (R != null && R.contains(document.activeElement)) && (ne == null || ne.focus()));
    }
  }
  async function Qe(h) {
    var Q;
    v() || (t.onremove(h), await wt(), !(!L || v()) && (e(Ie) ? (Q = R == null ? void 0 : R.querySelector(".tag-input-chip button:not(:disabled)")) == null || Q.focus() : ne == null || ne.focus()));
  }
  function ke(h) {
    const Q = e(de)[h];
    Q != null && Q.term ? Me(Q.term) : Q != null && Q.create && te();
  }
  function je(h) {
    if (!(h.isComposing || h.keyCode === 229 || h.ctrlKey || h.metaKey || h.altKey || h.shiftKey || e(ye) || e(j))) {
      if (h.key === "Escape") {
        e(re) && (h.preventDefault(), h.stopPropagation(), x());
        return;
      }
      if (h.key === "ArrowDown" || h.key === "ArrowUp") {
        if (!e(de).length) return;
        h.preventDefault(), e(re) ? s(ie, (e(ie) + (h.key === "ArrowDown" ? 1 : -1) + e(de).length) % e(de).length) : (s(re, !0), s(ie, h.key === "ArrowDown" ? 0 : e(de).length - 1, !0));
      } else h.key === "Enter" && e(re) && e(de).length && (h.preventDefault(), ke(Math.min(e(ie), e(de).length - 1)));
    }
  }
  function be(h) {
    R != null && R.contains(h.relatedTarget) || x();
  }
  ra(() => {
    e(ye) && (x(), ++Ce, me == null || me.abort(), me = null, s(j, !1));
  }), Za(() => (L = !0, () => {
    L = !1, S(), ++Ce, me == null || me.abort();
  }));
  var B = _i(), Ee = y(B), he = i(Ee, 2);
  {
    var Ne = (h) => {
      var Q = di();
      Ct(Q, 21, () => e(q), (ze) => ze.id, (ze, Se) => {
        var vt = ui(), c = y(vt), C = D(c, !0), se = i(c);
        w(() => {
          _(C, e(Se).name), se.disabled = v(), I(se, "aria-label", "Remove tag " + e(Se).name);
        }), E("click", se, () => Qe(e(Se).id)), l(ze, vt);
      }), l(h, Q);
    };
    b(he, (h) => {
      e(q).length && h(Ne);
    });
  }
  var ve = i(he, 2), A = y(ve);
  it(A, (h) => ne = h, () => ne);
  var le = i(A, 2);
  {
    var xe = (h) => {
      var Q = gi();
      Ct(Q, 21, () => e(de), Ft, (ze, Se, vt) => {
        var c = pi();
        let C;
        var se = y(c);
        let ge;
        var ue = y(se);
        {
          var $ = (at) => {
            var oe = vi(), dt = tt(oe), At = D(dt);
            w((lt) => _(At, `Create tag “${lt ?? ""}”`), [() => Le(e(F))]), l(at, oe);
          }, ut = (at) => {
            var oe = fi(), dt = D(oe, !0);
            w(() => _(dt, e(Se).term.name)), l(at, oe);
          };
          b(ue, (at) => {
            e(Se).create ? at($) : at(ut, -1);
          });
        }
        w(() => {
          I(c, "aria-selected", vt === e(ie)), I(c, "id", H + "-" + vt), C = Rt(c, 1, "", null, C, { chosen: vt === e(ie) }), ge = Rt(se, 1, "", null, ge, { "tag-input-create": e(Se).create });
        }), E("pointerdown", se, (at) => at.preventDefault()), E("click", se, () => ke(vt)), l(ze, c);
      }), w(() => I(Q, "id", H)), l(h, Q);
    };
    b(le, (h) => {
      e(Ve) && h(xe);
    });
  }
  var Be = i(ve, 2), Ze = D(Be, !0), ot = i(Be, 2);
  {
    var Ge = (h) => {
      var Q = bi();
      l(h, Q);
    }, bt = (h) => {
      var Q = hi();
      l(h, Q);
    }, It = (h) => {
      var Q = mi(), ze = D(Q, !0);
      w((Se) => _(ze, Se), [
        () => e(X) && f().includes(e(X).id) ? "This tag is already selected." : "No matching tags."
      ]), l(h, Q);
    }, Pt = K(() => e(re) && !e(de).length && Le(e(F)));
    b(ot, (h) => {
      e(j) ? h(Ge) : e(fe) ? h(bt, 1) : e(Pt) && h(It, 2);
    });
  }
  var He = i(ot, 2);
  {
    var ht = (h) => {
      var Q = yi(), ze = D(Q, !0);
      w(() => {
        I(Q, "id", V), _(ze, e(J));
      }), l(h, Q);
    };
    b(He, (h) => {
      e(J) && h(ht);
    });
  }
  it(B, (h) => R = h, () => R), w(() => {
    I(Ee, "for", N), I(A, "id", N), I(A, "aria-expanded", e(Ve)), I(A, "aria-controls", H), I(A, "aria-activedescendant", e(p)), I(A, "aria-describedby", O + (e(J) ? " " + V : "")), Ut(A, e(F)), A.disabled = e(ye), A.readOnly = e(j), I(A, "aria-busy", e(j) || e(fe)), I(Be, "id", O), _(Ze, e(Ie) ? "Remove a topic to add another. Up to 50 topics per post." : "Choose a tag or type a new name. Press Enter to add it.");
  }), E("focusout", B, be), wa("focus", A, Ae), E("input", A, (h) => Z(h.currentTarget.value)), E("keydown", A, je), l(u, B), Ot();
}
Dt(["focusout", "click", "input", "keydown", "pointerdown"]);
var ki = d('<label class="page-display-option"><input type="checkbox"/><span> </span></label>'), xi = d('<p class="microcopy">No categories yet. Create them in the workspace.</p>'), Si = d('<div class="page-display-option"><span> </span><button class="text-link danger-text" type="button">Remove</button></div>'), Ti = d('<fieldset><legend>Unavailable topics</legend> <p class="microcopy">These topics no longer exist. Remove them before saving.</p> <!></fieldset>'), Ci = d('<p class="microcopy" role="status"> </p>'), Ii = d('<section class="settings-section taxonomy-settings"><p class="eyebrow">Organize</p> <fieldset><legend>Categories</legend> <!></fieldset> <!> <!> <!></section>'), Pi = d('<img class="featured-image-preview"/>'), Ai = d('<button class="text-link danger-text" type="button">Remove sharing image</button>'), Ei = d('<!> <section class="settings-section seo-settings"><details><summary>Search &amp; sharing</summary> <div class="metadata-fields"><p class="microcopy">Leave these empty to use the document title and summary.</p> <label>Search title</label><input maxlength="200"/> <label>Search description</label><textarea rows="3" maxlength="500"></textarea> <div class="search-result-preview" aria-label="Search result preview"><strong> </strong><p> </p></div> <label>Sharing title</label><input maxlength="200"/> <label>Sharing description</label><textarea rows="3" maxlength="500"></textarea> <p class="metadata-label">Sharing image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Posts use their featured image when no sharing image is selected.</p> <label class="page-display-option"><input type="checkbox"/><span>Hide from search engines</span></label> <p class="microcopy">Adds noindex and excludes this document from the sitemap. This does not make it private.</p></div></details></section>', 1);
function Ri(u, t) {
  const o = Gt();
  Lt(t, !0);
  let a = Re(t, "taxonomyIds", 19, () => []), f = Re(t, "terms", 19, () => []), v = Re(t, "excerpt", 3, ""), g = Re(t, "onTagSearch", 3, null), P = Re(t, "onTagCreate", 3, null), N = Re(t, "onterms", 3, () => {
  });
  const H = K(() => a().filter((x) => !f().some((T) => T.id === x)));
  function O(x, T) {
    t.onchange({ seo: { ...t.seo, [x]: T } });
  }
  function V(x, T) {
    const Z = T.currentTarget;
    if (t.locked || Z.checked && (a().includes(x) || a().length >= 50)) {
      Z.checked = a().includes(x);
      return;
    }
    t.onchange({
      taxonomyIds: Z.checked ? [...a(), x] : a().filter((Ae) => Ae !== x)
    });
  }
  var R = Ei(), ne = tt(R);
  {
    var F = (x) => {
      var T = Ii(), Z = i(y(T), 2), Ae = i(y(Z), 2);
      Ct(
        Ae,
        17,
        () => f().filter((be) => be.type === "category"),
        Ft,
        (be, B) => {
          var Ee = ki(), he = y(Ee), Ne = i(he), ve = D(Ne, !0);
          w(
            (A, le) => {
              aa(he, A), he.disabled = le, _(ve, e(B).name);
            },
            [
              () => a().includes(e(B).id),
              () => !a().includes(e(B).id) && a().length >= 50
            ]
          ), E("change", he, (A) => V(e(B).id, A)), l(be, Ee);
        },
        (be) => {
          var B = xi();
          l(be, B);
        }
      );
      var Me = i(Z, 2);
      {
        let be = K(() => f().filter((B) => B.type === "tag"));
        wi(Me, {
          get terms() {
            return e(be);
          },
          get selectedIds() {
            return a();
          },
          get disabled() {
            return t.locked;
          },
          get onsearch() {
            return g();
          },
          get oncreate() {
            return P();
          },
          onadd: (B) => {
            t.locked || a().includes(B.id) || a().length >= 50 || (N()([B]), t.onchange({ taxonomyIds: [...a(), B.id] }));
          },
          onremove: (B) => {
            t.locked || t.onchange({ taxonomyIds: a().filter((Ee) => Ee !== B) });
          }
        });
      }
      var te = i(Me, 2);
      {
        var Qe = (be) => {
          var B = Ti(), Ee = i(y(B), 4);
          Ct(Ee, 17, () => e(H), Ft, (he, Ne) => {
            var ve = Si(), A = y(ve), le = D(A), xe = i(A);
            w(
              (Be, Ze) => {
                _(le, `Topic ${Be ?? ""}`), xe.disabled = t.locked, I(xe, "aria-label", Ze);
              },
              [
                () => e(Ne).slice(0, 8),
                () => "Remove unavailable topic " + e(Ne).slice(0, 8)
              ]
            ), E("click", xe, () => t.onchange({
              taxonomyIds: a().filter((Be) => Be !== e(Ne))
            })), l(he, ve);
          }), w(() => B.disabled = t.locked), l(be, B);
        };
        b(te, (be) => {
          e(H).length && be(Qe);
        });
      }
      var ke = i(te, 2);
      {
        var je = (be) => {
          var B = Ci(), Ee = D(B);
          w(() => _(Ee, `${a().length ?? ""} terms selected. ${a().length > 50 ? "Choose up to 50 before saving." : "Remove one to choose another."}`)), l(be, B);
        };
        b(ke, (be) => {
          a().length >= 50 && be(je);
        });
      }
      w(() => Z.disabled = t.locked), l(x, T);
    };
    b(ne, (x) => {
      t.isPost && x(F);
    });
  }
  var re = i(ne, 2), ie = y(re), qe = i(y(ie), 2), fe = i(y(qe), 2), j = i(fe), J = i(j, 2), L = i(J), Y = i(L, 2), Ce = y(Y), De = D(Ce, !0), we = i(Ce), me = D(we, !0), Le = i(Y, 2), pe = i(Le), Ie = i(pe, 2), ye = i(Ie), z = i(ye, 4);
  {
    var q = (x) => {
      var T = Pi();
      w(() => {
        I(T, "src", t.seo.socialImage.src), I(T, "alt", t.seo.socialImage.alt || "");
      }), l(x, T);
    };
    b(z, (x) => {
      t.seo.socialImage && x(q);
    });
  }
  var X = i(z, 2), Pe = y(X), Ye = D(Pe, !0), de = i(Pe);
  {
    var Ve = (x) => {
      var T = Ai();
      w(() => T.disabled = t.locked), E("click", T, () => O("socialImage", null)), l(x, T);
    };
    b(de, (x) => {
      t.seo.socialImage && x(Ve);
    });
  }
  var p = i(X, 4), S = y(p);
  w(() => {
    I(fe, "for", o + "-seo-title"), I(j, "id", o + "-seo-title"), Ut(j, t.seo.title), j.disabled = t.locked, I(J, "for", o + "-description"), I(L, "id", o + "-description"), Ut(L, t.seo.description), L.disabled = t.locked, _(De, t.seo.title || t.title || "Untitled"), _(me, t.seo.description || v() || "Your page summary will appear here."), I(Le, "for", o + "-social-title"), I(pe, "id", o + "-social-title"), Ut(pe, t.seo.socialTitle), pe.disabled = t.locked, I(Ie, "for", o + "-social-description"), I(ye, "id", o + "-social-description"), Ut(ye, t.seo.socialDescription), ye.disabled = t.locked, Pe.disabled = t.locked, _(Ye, t.seo.socialImage ? "Change sharing image" : "Choose sharing image"), aa(S, t.seo.noIndex), S.disabled = t.locked;
  }), E("input", j, (x) => O("title", x.currentTarget.value)), E("input", L, (x) => O("description", x.currentTarget.value)), E("input", pe, (x) => O("socialTitle", x.currentTarget.value)), E("input", ye, (x) => O("socialDescription", x.currentTarget.value)), E("click", Pe, function(...x) {
    var T;
    (T = t.onimage) == null || T.apply(this, x);
  }), E("change", S, (x) => O("noIndex", x.currentTarget.checked)), l(u, R), Ot();
}
Dt(["change", "click", "input"]);
const Hr = /^[a-z][a-zA-Z0-9]{0,39}$/;
function gt(u) {
  if (!u || typeof u != "object" || Array.isArray(u)) return [];
  if (Object.hasOwn(u, "areas")) {
    if (Object.keys(u).length !== 1 || !u.areas || typeof u.areas != "object" || Array.isArray(u.areas) || Object.keys(u.areas).length > 8) return [];
    const t = {};
    for (const o of Object.keys(u.areas).sort()) {
      const a = Jr(u.areas[o]);
      if (!Hr.test(o) || !a || a.area !== o) return [];
      t[o] = a;
    }
    return Object.keys(t).length ? { areas: t } : [];
  }
  return Jr(u) || [];
}
function Jr(u) {
  if (!u || typeof u != "object" || Array.isArray(u)) return null;
  const t = u.mode;
  if (t === "default" || !["none", "variation"].includes(t) || typeof u.theme != "string" || u.theme.length > 40 || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(u.theme) || typeof u.area != "string" || !Hr.test(u.area)) return null;
  const o = t === "variation" ? ["mode", "theme", "area", "variationId"] : ["mode", "theme", "area"];
  if (Object.keys(u).some((f) => !o.includes(f))) return null;
  const a = { mode: t, theme: u.theme, area: u.area };
  if (t === "variation") {
    if (typeof u.variationId != "string" || !/^[a-f0-9]{32}$/.test(u.variationId)) return null;
    a.variationId = u.variationId;
  }
  return a;
}
function Wr(u, t, o = !1) {
  const a = gt(u);
  if (Array.isArray(a)) return [];
  const f = [t.area, ...t.aliases || []];
  if (a.areas) {
    const v = f.find((g) => Object.hasOwn(a.areas, g));
    return v ? a.areas[v] : [];
  }
  return f.includes(a.area) || o ? a : [];
}
function Ui(u, t, o, a = !1) {
  const f = gt(u), v = gt(o);
  if (!a && !f.areas) return v;
  const g = Array.isArray(f) ? {} : f.areas ? { ...f.areas } : { [f.area]: f };
  for (const P of [t.area, ...t.aliases || []]) delete g[P];
  if (!Array.isArray(v)) {
    if (Object.keys(g).length >= 8) throw new RangeError("Remove unavailable overrides before adding another sidebar exception.");
    g[t.area] = { ...v, area: t.area };
  }
  return gt({ areas: g });
}
function Di(u, t) {
  const o = gt(u);
  if (!o.areas) return [];
  const a = t.flatMap((f) => [f.area, ...f.aliases || []]);
  return Object.keys(o.areas).filter((f) => !a.includes(f));
}
function Ha(u, t = {}) {
  const o = gt(u);
  return Array.isArray(o) ? "default" : o.areas ? Ha(Wr(o, t), t) : !t.supported || o.theme !== t.theme || ![t.area, ...t.aliases || []].includes(o.area) ? "unavailable" : o.mode === "none" ? t.allowNone ? "none" : "unavailable" : t.allowVariations && (t.variations || []).some((a) => a.id === o.variationId) ? o.variationId : "unavailable";
}
var Li = d('<h3 class="svelte-v8xtk7"> </h3>'), Oi = d('<span class="sidebar-override-badge svelte-v8xtk7"> </span>'), ji = d('<option disabled="">Saved choice unavailable</option>'), Ni = d("<option>No sidebar</option>"), zi = d("<option> </option>"), qi = d('<p class="sidebar-choice-warning svelte-v8xtk7" role="status">The saved sidebar choice is unavailable in this theme. The website follows the site default. Choose another option or reset this page.</p>'), Mi = d('<button class="text-link sidebar-choice-reset svelte-v8xtk7" type="button"> </button>'), Fi = d('<p class="microcopy"> </p>'), Bi = d('<details class="sidebar-override svelte-v8xtk7"><summary class="svelte-v8xtk7"> <!></summary> <div class="sidebar-override-fields svelte-v8xtk7"><label> </label> <select class="svelte-v8xtk7"><option>Follow site default</option><!><!><!></select> <!> <p class="microcopy">An exception changes this page when published. Shared sidebars are still edited in Appearance.</p> <!> <!></div></details>'), Ki = d('<p class="microcopy">This theme uses its own layout and does not offer page sidebar overrides.</p>'), Ji = d('<div class="sidebar-region svelte-v8xtk7"><!> <div class="sidebar-inheritance svelte-v8xtk7"><span class="sidebar-inheritance-label svelte-v8xtk7"> </span> <strong class="svelte-v8xtk7"> </strong> <p class="microcopy svelte-v8xtk7"><!></p></div> <!></div>');
function Vi(u, t) {
  const o = Gt();
  Lt(t, !0);
  let a = Re(t, "value", 19, () => []), f = Re(t, "locked", 3, !1), v = Re(t, "loading", 3, !1), g = Re(t, "multiple", 3, !1);
  const P = o + "-sidebar", N = K(() => Ha(a(), t.options)), H = K(() => t.options.inheritedLabel || "Theme layout"), O = K(() => t.options.contextLabel || "Pages");
  let V = m(pt(sa(() => Ha(a(), t.options) !== "default"))), R = m(void 0);
  ra(() => {
    s(V, e(N) !== "default");
  });
  function ne(z) {
    if (f() || v()) return;
    const q = z.currentTarget.value;
    if (q === "default") {
      F();
      return;
    }
    if (!t.options.supported) return;
    let X;
    if (q === "none" && t.options.allowNone) X = {
      mode: "none",
      theme: t.options.theme,
      area: t.options.area
    };
    else {
      const Pe = (t.options.variations || []).find((Ye) => Ye.id === q);
      t.options.allowVariations && Pe && (X = gt(Pe.choice));
    }
    (!X || t.onchange(X) === !1) && (z.currentTarget.value = e(N));
  }
  async function F() {
    var z;
    f() || v() || (t.onchange([]), s(V, !1), await wt(), (z = e(R)) == null || z.focus());
  }
  var re = Ji(), ie = y(re);
  {
    var qe = (z) => {
      var q = Li(), X = D(q, !0);
      w(() => _(X, t.options.label || "Sidebar")), l(z, q);
    };
    b(ie, (z) => {
      g() && z(qe);
    });
  }
  var fe = i(ie, 2), j = y(fe), J = D(j, !0), L = i(j, 2), Y = D(L, !0), Ce = i(L, 2), De = y(Ce);
  {
    var we = (z) => {
      var q = Yt();
      w((X) => _(q, `Follows the ${X ?? ""} default in Appearance. Published sidebar changes apply automatically.`), [() => e(O).toLowerCase()]), l(z, q);
    }, me = (z) => {
      var q = Yt("The saved page override is unavailable, so this page follows the site default.");
      l(z, q);
    }, Le = (z) => {
      var q = Yt();
      w((X) => _(q, `The default for ${X ?? ""} is managed in Appearance. This page uses an override below.`), [() => e(O).toLowerCase()]), l(z, q);
    };
    b(De, (z) => {
      e(N) === "default" ? z(we) : e(N) === "unavailable" ? z(me, 1) : z(Le, -1);
    });
  }
  var pe = i(fe, 2);
  {
    var Ie = (z) => {
      var q = Bi(), X = y(q), Pe = y(X), Ye = i(Pe);
      {
        var de = (A) => {
          var le = Oi(), xe = D(le, !0);
          w(() => _(xe, e(N) === "unavailable" ? "Unavailable" : "Custom")), l(A, le);
        };
        b(Ye, (A) => {
          e(N) !== "default" && A(de);
        });
      }
      it(X, (A) => s(R, A), () => e(R));
      var Ve = i(X, 2), p = y(Ve), S = D(p, !0), x = i(p, 2), T = y(x);
      T.value = T.__value = "default";
      var Z = i(T);
      {
        var Ae = (A) => {
          var le = ji();
          le.value = le.__value = "unavailable", l(A, le);
        };
        b(Z, (A) => {
          e(N) === "unavailable" && A(Ae);
        });
      }
      var Me = i(Z);
      {
        var te = (A) => {
          var le = Ni();
          le.value = le.__value = "none", l(A, le);
        };
        b(Me, (A) => {
          t.options.supported && t.options.allowNone && A(te);
        });
      }
      var Qe = i(Me);
      {
        var ke = (A) => {
          var le = ta(), xe = tt(le);
          Ct(xe, 17, () => t.options.variations || [], Ft, (Be, Ze) => {
            var ot = zi(), Ge = D(ot, !0), bt = {};
            w(() => {
              _(Ge, e(Ze).name), bt !== (bt = e(Ze).id) && (ot.value = (ot.__value = bt) ?? "");
            }), l(Be, ot);
          }), l(A, le);
        };
        b(Qe, (A) => {
          t.options.supported && t.options.allowVariations && A(ke);
        });
      }
      var je;
      ka(x);
      var be = i(x, 2);
      {
        var B = (A) => {
          var le = qi();
          l(A, le);
        };
        b(be, (A) => {
          e(N) === "unavailable" && A(B);
        });
      }
      var Ee = i(be, 4);
      {
        var he = (A) => {
          var le = Mi(), xe = D(le, !0);
          w(() => {
            le.disabled = f() || v(), _(xe, g() ? "Reset this sidebar" : "Reset to site default");
          }), E("click", le, F), l(A, le);
        };
        b(Ee, (A) => {
          e(N) !== "default" && A(he);
        });
      }
      var Ne = i(Ee, 2);
      {
        var ve = (A) => {
          var le = Fi(), xe = D(le);
          w(() => _(xe, `No reusable sidebars have been published for this ${g() ? "region" : "theme"} yet.`)), l(A, le);
        };
        b(Ne, (A) => {
          t.options.supported && t.options.allowVariations && !(t.options.variations || []).length && A(ve);
        });
      }
      w(() => {
        _(Pe, g() ? "Override this sidebar" : "Override for this page"), I(p, "for", P), _(S, g() ? t.options.label : "This page's sidebar"), I(x, "id", P), x.disabled = f() || v(), je !== (je = e(N)) && (x.value = (x.__value = je) ?? "", Wa(x, je));
      }), E("change", x, ne), Gr("open", "toggle", q, (A) => s(V, A), () => e(V)), l(z, q);
    }, ye = (z) => {
      var q = Ki();
      l(z, q);
    };
    b(pe, (z) => {
      t.options.supported || e(N) !== "default" ? z(Ie) : z(ye, -1);
    });
  }
  w(() => {
    I(re, "data-sidebar-region", t.options.area || "default"), _(J, e(N) === "default" ? g() ? "Site default" : "Sidebar" : "Site default sidebar"), _(Y, e(H));
  }), l(u, re), Ot();
}
Dt(["change", "click"]);
var Yi = d('<div class="sidebar-choice-warning svelte-1pfn81n" role="status"><p class="svelte-1pfn81n">This page also has saved overrides for regions no longer offered by this theme. They are kept until you remove them.</p><button class="text-link svelte-1pfn81n" type="button">Remove unavailable overrides</button></div>'), Gi = d('<button class="text-link sidebar-choice-reset-all svelte-1pfn81n" type="button">Reset all sidebars to site defaults</button>'), Hi = d('<a class="text-link svelte-1pfn81n" target="_blank" rel="noopener noreferrer">Manage site sidebars <span aria-hidden="true">&#8599;</span></a>'), Wi = d('<button class="text-link svelte-1pfn81n" type="button"> </button>'), Zi = d('<p class="sidebar-choice-warning svelte-1pfn81n" role="alert"> </p>'), Xi = d('<section class="settings-section sidebar-selection svelte-1pfn81n"><p class="eyebrow">Site layout</p> <!> <!> <div class="sidebar-choice-actions svelte-1pfn81n"><!> <!> <!></div> <!></section>');
function Qi(u, t) {
  Lt(t, !0);
  let o = Re(t, "value", 19, () => []), a = Re(t, "locked", 3, !1), f = m(void 0), v = m(sa(() => t.options));
  const g = K(() => {
    var p;
    return (p = e(v).regions) != null && p.length ? e(v).regions : [e(v)];
  }), P = K(() => e(g).length > 1), N = K(() => Di(o(), e(g))), H = K(() => gt(o())), O = K(() => !Array.isArray(e(H))), V = K(() => e(O) && !e(H).areas && !e(g).some((p) => [p.area, ...p.aliases || []].includes(e(H).area)));
  let R = m(!1), ne = m(""), F = !1, re = 0, ie = null, qe;
  function fe(p, S) {
    if (a() || e(R)) return !1;
    try {
      const x = e(V) && p === e(g)[0] ? [] : o(), T = Ui(x, p, S, e(P));
      return s(ne, ""), t.onchange(T), !0;
    } catch (x) {
      return s(ne, x.message || "This sidebar exception could not be changed.", !0), !1;
    }
  }
  async function j() {
    var p, S;
    await wt(), (S = (p = e(f)) == null ? void 0 : p.querySelector("summary, .sidebar-choice-actions a, .sidebar-choice-actions button")) == null || S.focus();
  }
  function J() {
    a() || e(R) || (s(ne, ""), t.onchange([]), j());
  }
  function L() {
    if (a() || e(R) || !e(H).areas) return;
    const p = Object.fromEntries(Object.entries(e(H).areas).filter(([S]) => !e(N).includes(S)));
    s(ne, ""), t.onchange(gt({ areas: p })), j();
  }
  function Y(p) {
    return p && typeof p == "object" && !Array.isArray(p) && typeof p.supported == "boolean" && typeof p.theme == "string" && (p.area === null || typeof p.area == "string") && (p.label === void 0 || typeof p.label == "string") && (p.aliases === void 0 || Array.isArray(p.aliases) && p.aliases.every((S) => typeof S == "string")) && (p.contextLabel === void 0 || typeof p.contextLabel == "string") && (p.inheritedLabel === void 0 || typeof p.inheritedLabel == "string") && (p.inheritedMode === void 0 || ["theme", "none", "area", "variation"].includes(p.inheritedMode)) && typeof p.allowNone == "boolean" && typeof p.allowVariations == "boolean" && Array.isArray(p.variations) && p.variations.every((S) => S && typeof S == "object" && !Array.isArray(S) && typeof S.id == "string" && /^[a-f0-9]{32}$/.test(S.id) && typeof S.name == "string" && gt(S.choice).variationId === S.id && S.choice.theme === p.theme && [p.area, ...p.aliases || []].includes(S.choice.area));
  }
  function Ce(p) {
    return Y(p) && (p.manageUrl === null || p.manageUrl === void 0 || typeof p.manageUrl == "string") && typeof p.refreshUrl == "string" && (p.regions === void 0 || Array.isArray(p.regions) && p.regions.length <= 8 && p.regions.every((S) => Y(S) && S.theme === p.theme && typeof S.area == "string" && /^[a-z][a-zA-Z0-9]{0,39}$/.test(S.area)) && new Set(p.regions.map((S) => S.area)).size === p.regions.length);
  }
  async function De() {
    if (!F || a() || e(R) || !e(v).refreshUrl) return;
    const p = ++re;
    ie = new AbortController();
    const S = ie;
    s(R, !0), s(ne, ""), qe = setTimeout(() => S.abort(), 1e4);
    try {
      if (new URL(e(v).refreshUrl, window.location.href).origin !== window.location.origin) throw new Error("Sidebar choices must be refreshed from this site.");
      const T = await fetch(e(v).refreshUrl, {
        credentials: "same-origin",
        headers: { Accept: "application/json" },
        signal: S.signal
      }), Z = await T.json().catch(() => null);
      if (!F || p !== re) return;
      if (!T.ok || T.redirected) throw new Error("Sidebar choices could not be refreshed. Check your session and try again.");
      if (!Ce(Z)) throw new Error("Sidebar choices could not be read. Try refreshing them again.");
      s(v, Z);
    } catch (x) {
      F && p === re && s(
        ne,
        x.name === "AbortError" ? "Refreshing sidebar choices took too long. Try again." : x.message || "Sidebar choices could not be refreshed. Try again.",
        !0
      );
    } finally {
      clearTimeout(qe), F && p === re && (s(R, !1), ie = null);
    }
  }
  Za(() => {
    F = !0;
    const p = () => {
      De();
    };
    return window.addEventListener("focus", p), () => {
      F = !1, ++re, clearTimeout(qe), ie == null || ie.abort(), window.removeEventListener("focus", p);
    };
  });
  var we = Xi(), me = i(y(we), 2);
  Ct(me, 19, () => e(g), (p) => p.area || "default", (p, S, x) => {
    {
      let T = K(() => Wr(o(), e(S), e(x) === 0 && e(V)));
      Vi(p, {
        get value() {
          return e(T);
        },
        get options() {
          return e(S);
        },
        get locked() {
          return a();
        },
        get loading() {
          return e(R);
        },
        get multiple() {
          return e(P);
        },
        onchange: (Z) => fe(e(S), Z)
      });
    }
  });
  var Le = i(me, 2);
  {
    var pe = (p) => {
      var S = Yi(), x = i(y(S));
      w(() => x.disabled = a() || e(R)), E("click", x, L), l(p, S);
    };
    b(Le, (p) => {
      e(N).length && p(pe);
    });
  }
  var Ie = i(Le, 2), ye = y(Ie);
  {
    var z = (p) => {
      var S = Gi();
      w(() => S.disabled = a() || e(R)), E("click", S, J), l(p, S);
    };
    b(ye, (p) => {
      (e(P) || e(N).length) && e(O) && p(z);
    });
  }
  var q = i(ye, 2);
  {
    var X = (p) => {
      var S = Hi();
      w(() => {
        I(S, "href", e(v).manageUrl), I(S, "aria-disabled", a() || e(R));
      }), E("click", S, (x) => {
        (a() || e(R)) && x.preventDefault();
      }), l(p, S);
    };
    b(q, (p) => {
      e(v).supported && e(v).manageUrl && p(X);
    });
  }
  var Pe = i(q, 2);
  {
    var Ye = (p) => {
      var S = Wi(), x = D(S, !0);
      w(() => {
        S.disabled = a() || e(R), _(x, e(R) ? "Refreshing…" : "Refresh choices");
      }), E("click", S, De), l(p, S);
    };
    b(Pe, (p) => {
      e(v).refreshUrl && p(Ye);
    });
  }
  var de = i(Ie, 2);
  {
    var Ve = (p) => {
      var S = Zi(), x = D(S, !0);
      w(() => _(x, e(ne))), l(p, S);
    };
    b(de, (p) => {
      e(ne) && p(Ve);
    });
  }
  it(we, (p) => s(f, p), () => e(f)), w(() => {
    I(we, "aria-label", e(P) ? "Page sidebars" : "Page sidebar"), I(we, "aria-busy", e(R));
  }), l(u, we), Ot();
}
Dt(["click"]);
function $i(u) {
  if (!u.tagsUrl) return null;
  function t(a) {
    return a && /^[a-f0-9]{32}$/.test(a.id) && a.type === "tag" && typeof a.name == "string" && typeof a.slug == "string";
  }
  async function o(a, f) {
    const v = await fetch(a, {
      credentials: "same-origin",
      ...f,
      headers: { Accept: "application/json", ...f == null ? void 0 : f.headers }
    }).catch((P) => {
      throw P.name === "AbortError" ? P : new Error("Could not reach the tag library. Check your connection and try again.");
    }), g = await v.json().catch(() => ({}));
    if (!v.ok || v.redirected)
      throw v.redirected || [401, 403].includes(v.status) ? new Error("Your session may have expired. Sign in again before creating tags.") : new Error(g.message || g.detail || "Could not update tags. Try again.");
    return g;
  }
  return {
    async search(a, { signal: f } = {}) {
      const v = new URL(u.tagsUrl, window.location.origin);
      v.searchParams.set("search", a), v.searchParams.set("limit", "10");
      const g = await o(v, { signal: f });
      if (!Array.isArray(g.items) || !g.items.every(t)) throw new Error("The tag library returned an invalid response. Try again.");
      return g.items;
    },
    async create(a, { signal: f } = {}) {
      const v = await o(u.tagsUrl, { method: "POST", signal: f, headers: { "Content-Type": "application/json", "X-CSRF-Token": u.csrf }, body: JSON.stringify({ name: a }) });
      if (!t(v)) throw new Error("The tag library returned an invalid response. Try again.");
      return v;
    }
  };
}
function ha(u) {
  const t = { title: "", description: "", socialTitle: "", socialDescription: "", socialImage: null, noIndex: !1 };
  if (!u || typeof u != "object" || Array.isArray(u)) return t;
  for (const a of ["title", "description", "socialTitle", "socialDescription"]) typeof u[a] == "string" && (t[a] = u[a]);
  t.noIndex = u.noIndex === !0;
  const o = u.socialImage;
  return t.socialImage = o && typeof o == "object" && !Array.isArray(o) && Ga(o.src) && typeof o.alt == "string" ? { ...o } : null, t;
}
function ma(u) {
  return Array.isArray(u) ? [...new Set(u.filter((t) => typeof t == "string" && /^[a-f0-9]{32}$/.test(t)))] : [];
}
const ya = {
  name: "blog.posts",
  maxInstances: 10,
  defaultsForDocument({ document: u }) {
    let t = !1;
    return u.descendants((o) => {
      o.type.name === "dynamicBlock" && o.attrs.name === "blog.posts" && (t = !0);
    }), { showPagination: !t };
  },
  validateInstances: (u) => u.filter((t) => t.showPagination !== !1).length <= 1,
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
  renderPreview({ node: u, document: t }) {
    const o = { ...ya.defaults, ...u.attrs.settings }, a = t.createElement("div");
    a.className = "blog-feed-editor-preview", a.dataset.layout = o.layout, a.style.setProperty("--feed-columns", String(o.columns)), a.setAttribute("aria-label", "Example post cards");
    const f = o.layout === "list" ? Math.min(3, o.pageSize) : Math.min(o.columns, o.pageSize);
    for (let g = 0; g < f; g++) {
      const P = t.createElement("div");
      if (P.className = "blog-feed-example-card", o.showImage) {
        const O = t.createElement("span");
        O.className = "blog-feed-example-image", O.textContent = "▧", O.setAttribute("aria-hidden", "true"), P.append(O);
      }
      const N = t.createElement("div");
      if (o.showDate) {
        const O = t.createElement("span");
        O.className = "blog-feed-example-date", O.textContent = "Publication date", N.append(O);
      }
      const H = t.createElement("strong");
      if (H.textContent = "Post title", N.append(H), o.showExcerpt) {
        const O = t.createElement("span");
        O.className = "blog-feed-example-excerpt", O.textContent = "A short introduction to the story.", N.append(O);
      }
      P.append(N), a.append(P);
    }
    const v = t.createElement("p");
    return v.className = "blog-feed-example-note", v.textContent = "Example layout · Preview shows your live published posts.", o.cardLayout === "equal" && (v.textContent += " Equal cards; theme styling is shown in Preview."), o.showPagination || (v.textContent += ` Limited to the latest ${o.pageSize} ${o.pageSize === 1 ? "post" : "posts"}; pagination is off.`), a.append(v), a;
  }
};
function eo(u = []) {
  return {
    ...ya,
    defaults: { ...ya.defaults, categoryId: null, tagId: null },
    fields: [...ya.fields, ...["category", "tag"].map((t) => ({
      key: t + "Id",
      label: t === "category" ? "Category filter" : "Tag filter",
      type: "select",
      options: [{ value: null, label: "All " + (t === "category" ? "categories" : "tags") }, ...u.filter((o) => o.type === t).map((o) => ({ value: o.id, label: o.name }))]
    }))]
  };
}
function to(u = {}) {
  const t = eo(u.taxonomyTerms || []);
  return (Array.isArray(u.customBlocks) ? u.customBlocks : [t]).filter((a) => u.contentType !== "post" || a.name !== "blog.posts").map((a) => {
    if (a.name === "blog.posts") {
      const f = new Map(t.fields.map((v) => [v.key, v]));
      for (const v of a.fields || []) f.set(v.key, v);
      return {
        ...a,
        defaults: { ...t.defaults, ...a.defaults },
        fields: [...f.values()],
        defaultsForDocument: t.defaultsForDocument,
        validateInstances: t.validateInstances,
        renderPreview: t.renderPreview
      };
    }
    return {
      ...a,
      renderPreview: ({ document: f }) => {
        const v = f.createElement("div"), g = f.createElement("p");
        g.textContent = a.description || "Live content supplied by an installed plugin.";
        const P = f.createElement("p");
        return P.className = "dynamic-block-help", P.textContent = "Open Preview to see this block on your page.", v.append(g, P), v;
      }
    };
  });
}
class ao {
  constructor({ read: t, send: o, version: a, onSaving: f = () => {
  }, onSaved: v = () => {
  }, onError: g = () => {
  } }) {
    Object.assign(this, { read: t, send: o, version: a, onSaving: f, onSaved: v, onError: g }), this.saved = JSON.stringify(t()), this.running = null, this.blocked = !1;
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
      const t = structuredClone(this.read()), o = JSON.stringify(t);
      this.onSaving();
      try {
        const a = await this.send({ ...t, version: this.version });
        this.version = a.version, this.saved = o, this.onSaved(a, t);
      } catch (a) {
        throw (a.status === 409 || a.status === 404) && (this.blocked = !0), this.onError(a), a;
      }
    }
  }
}
const Vr = (u) => u + ":copy:";
function ro() {
  let u = null;
  const t = (a) => !!(a != null && a.key) && localStorage.getItem(a.key) === a.raw;
  function o(a) {
    t(a) && localStorage.removeItem(a.key), a === u && (u = null);
  }
  return {
    list(a, f) {
      const v = Array.from({ length: localStorage.length }, (P, N) => localStorage.key(N)), g = [];
      for (const P of v) {
        if (!P || ![a, f].some((H) => P === H || P.startsWith(Vr(H)))) continue;
        const N = localStorage.getItem(P);
        if (N)
          try {
            const H = JSON.parse(N);
            H && typeof H == "object" && g.push({ ...H, key: P, raw: N });
          } catch {
          }
      }
      return g.sort((P, N) => (Date.parse(N.time) || 0) - (Date.parse(P.time) || 0));
    },
    save(a, f) {
      const v = JSON.stringify(f);
      if ((u == null ? void 0 : u.scope) === a && u.serialized === v && t(u)) return;
      const g = Array.from(crypto.getRandomValues(new Uint32Array(4)), (O) => O.toString(16).padStart(8, "0")).join(""), P = {
        scope: a,
        serialized: v,
        key: Vr(a) + g,
        raw: JSON.stringify({ ...f, time: (/* @__PURE__ */ new Date()).toISOString() })
      }, { key: N } = P;
      localStorage.setItem(N, P.raw);
      const H = u;
      u = P, o(H);
    },
    clear() {
      o(u);
    },
    discard: o,
    has: t,
    release() {
      const a = u;
      return u = null, a ? { ...JSON.parse(a.raw), key: a.key, raw: a.raw } : null;
    }
  };
}
const Zr = "cms89.editor.settings";
function so() {
  try {
    return globalThis.localStorage.getItem(Zr) !== "hidden";
  } catch {
    return !0;
  }
}
function Ya(u) {
  try {
    globalThis.localStorage.setItem(Zr, u ? "shown" : "hidden");
  } catch {
  }
}
var no = d('<button type="button" class="button button-secondary button-small">Exit focus</button>'), io = d('<a class="back-link"><span aria-hidden="true">←</span> </a>'), oo = d('<a class="text-link editor-menu-link">Add to site menu</a>'), Yr = d('<button type="button" class="button button-secondary button-small"> </button>'), lo = d("<a>History</a>"), co = d('<a target="_blank" rel="noopener noreferrer"> </a>'), uo = d('<button type="button">Focus</button>'), vo = d('<button type="button" class="button button-small"> </button>'), fo = d('<a class="button button-small" target="_blank" rel="noopener noreferrer"> </a>'), po = d('<section class="editor-home-setup svelte-19qm393" aria-label="Homepage setup"><p class="svelte-19qm393">Visitors see a holding page at your site address. Choose this page as your homepage in Navigation.</p> <a class="button button-secondary button-small">Use as homepage</a></section>'), go = d("<option> </option>"), bo = d("<label>Browser draft</label> <select></select>", 1), ho = d("<p> </p>"), mo = d('<section class="recovery-banner" aria-label="Local draft recovery"><strong> </strong> <p><!>Restore a browser copy to review it before saving.</p> <!> <!> <div><button class="button button-small" type="button">Restore local draft</button> <button class="button button-secondary button-small" type="button">Download local copy</button> <button class="button button-secondary button-small" type="button">Discard local copy</button> <button class="text-link" type="button">Continue editing</button></div></section>'), yo = d('<section class="recovery-banner" aria-label="Review recovered draft"><strong>Reviewing your browser copy</strong> <p>Autosave resumes when you save this draft.<!></p> <div><button class="button button-small" type="button">Save recovered draft</button><button class="button button-secondary button-small" type="button">Review saved version</button></div></section>'), _o = d('<button class="button button-secondary button-small" type="button">Review browser drafts</button>'), wo = d('<button type="button" class="button button-secondary button-small">Retry save</button>'), ko = d("<a>Reload latest version</a>"), xo = d('<div><!><button type="button" class="button button-secondary button-small">Download local copy</button><!></div>'), So = d('<div class="editor-error" role="alert"><strong> </strong><p> </p> <!></div>'), To = d('<p class="editor-error">Browser recovery is unavailable. Keep this tab open until the draft is saved.</p>'), Co = d('<p class="settings-note" role="status">Editorial review is unavailable for this draft.</p>'), Io = d('<div class="document-kicker"><span class="status-dot"></span> </div> <label class="sr-only"> </label> <textarea class="document-title" rows="1" maxlength="200"></textarea>', 1), Po = d('<div class="writing-footer"><span> <span>·</span> </span><button class="text-link" type="button"> </button></div>'), Ao = d('<button type="button">☷</button>'), Eo = d('<p class="settings-note">There are unpublished changes.</p>'), Ro = d('<p class="microcopy">This page has a fixed address. You can choose it as your homepage in Navigation.</p>'), Uo = d('<p class="microcopy">Publishing a new URL keeps old links working.</p>'), Do = d('<img class="featured-image-preview"/> <label>Alternative text</label> <input class="featured-image-alt" maxlength="500" placeholder="Describe the image, or leave empty for decoration"/>', 1), Lo = d('<button class="text-link danger-text" type="button">Remove featured image</button>'), Oo = d('<section class="settings-section featured-image-settings"><p class="eyebrow">Featured image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Used as the post header and its thumbnail in blog cards. Choose an existing library image or upload one to reuse.</p></section> <section class="settings-section"><label>Excerpt</label> <textarea class="post-excerpt" rows="4" maxlength="500" placeholder="A short introduction to your post"></textarea> <p class="microcopy">Shown in the blog listing. Leave it empty to use a short summary of your content.</p></section>', 1), jo = d('<button type="button"> </button>'), No = d('<nav aria-label="Document outline"></nav>'), zo = d('<p class="microcopy">Headings will appear here as your page takes shape.</p>'), qo = d('<button class="text-link danger-text unpublish-button" type="button"> </button>'), Mo = d('<aside class="writing-settings" tabindex="-1"><section class="settings-section"><div class="writing-settings-heading"><h2> </h2> <button type="button" class="button button-secondary button-small">Close settings</button></div> <span><span class="status-dot"></span> </span> <!> <label> </label><div class="document-slug"><span> </span><input maxlength="160"/></div> <!> <p class="microcopy">Saving keeps changes in your draft. Publishing updates the website.</p></section> <!> <!> <!> <!> <section class="settings-section"><p class="eyebrow">Display</p> <label class="page-display-option"><input type="checkbox"/><span> </span></label> <label class="page-display-option"><input type="checkbox"/><span>Show publication date</span></label> <p class="microcopy"> </p></section> <!> <section class="settings-section"><p class="eyebrow"> </p> <!></section> <section class="settings-section writing-shortcuts"><p class="eyebrow">A little help</p><p><kbd>/</kbd> Insert a block</p><p><kbd>:</kbd> Add an emoji</p><p><kbd>Ctrl / ⌘ B</kbd> Make it bold</p><p><kbd>Ctrl / ⌘ Z</kbd> Undo a change</p><p><kbd>Ctrl / ⌘ S</kbd> Save draft</p></section> <!></aside>'), Fo = d('<p role="status">Preparing your preview…</p>'), Bo = d('<div><p role="alert"> </p><button class="button button-secondary button-small" type="button">Retry preview</button></div>'), Ko = d('<iframe sandbox="allow-same-origin"></iframe>'), Jo = d('<div class="preview-frame-wrap"><!></div>'), Vo = d('<p role="status"> </p>'), Yo = d("<strong> </strong> ·", 1), Go = d('<h2 class="svelte-19qm393"> </h2> <!> <p>Publishing now saves your latest draft, makes it live, and cancels the queued version.</p> <p><!> <time> </time> </p> <div class="publish-now-actions svelte-19qm393"><button type="button" class="button button-secondary button-small">Keep schedule</button> <button type="button" class="button button-small">Publish now and cancel schedule</button></div>', 1), Ho = d('<div><div class="editor-topbar"><div class="editor-context"><!> <span role="status"><span class="status-dot"></span> </span> <!></div> <div class="editor-top-actions"><button type="button" class="button button-secondary button-small">Save draft</button> <button type="button" class="button button-secondary button-small">Preview</button> <!> <!> <details class="editor-actions-menu"><summary class="button button-secondary button-small" aria-label="More editor actions">More <span aria-hidden="true">⋯</span></summary> <div class="editor-actions-menu-items"><button type="button">Document settings</button> <!> <!> <!></div></details> <!></div></div> <!> <!> <!> <!> <!> <div><!> <!></div> <!> <!> <!> <!> <dialog class="rich-preview-dialog"><div class="rich-preview-toolbar"><div><strong> </strong><small>Draft content · only visible to you</small></div><div class="preview-size-controls"><button type="button">Desktop</button><button type="button">Mobile</button></div><button type="button" class="icon-button" aria-label="Close preview">×</button></div> <!></dialog> <dialog class="publish-now-dialog svelte-19qm393"><!></dialog></div>');
function rl(u, t) {
  const o = Gt();
  Lt(t, !0);
  const a = sa(() => t.config), f = a.contentType === "post", v = !!a.page.routeKey, g = f ? "post" : "page", P = f ? "Post" : "Page", N = hn(a), H = a.galleryItemUrl ? (r, n) => N.gallery(r, n) : null, O = $i(a);
  let V = m(a.taxonomyTerms || []), R = m(0);
  const ne = to(a);
  let F;
  const re = o + "-title", ie = o + "-slug", qe = o + "-excerpt";
  let fe = m(pt(a.page.title)), j = m(pt(a.page.slug)), J = m(pt(a.page.excerpt ?? "")), L = m(a.page.featuredImage ?? null), Y = m(!1), Ce = m(!1), De = m(ha(a.page.seo)), we = m(gt(a.page.sidebar)), me = m(ma(a.page.taxonomyIds)), Le = m(a.page.reading || { seriesId: null, showToc: !1 }), pe = m(pt(a.page.showTitle ?? !0)), Ie = m(pt(a.page.showDate ?? !0)), ye = m(a.page.document), z = m(pt(a.page.status)), q = m(pt(a.homepageSetupUrl ?? null)), X = m({
    id: a.page.id,
    schedule: a.initialSchedule ?? null
  }), Pe = m(0), Ye = m(!1), de = m(null), Ve, p = m(null), S = m(null), x = m(null), T = m(!1), Z = m(null), Ae = m(pt(a.page.publishedSlug)), Me = m(pt(a.page.hasUnpublishedChanges)), te = m(pt(a.page.version)), Qe = m(""), ke = m(!1), je = m(!1), be = m(!1), B = m(!1), Ee = m(""), he = m(null), Ne = m([]), ve = m(null), A = m(!1), le = m(!0), xe = m(!1), Be, Ze, ot = m(null), Ge = m(pt(so())), bt = m(!1), It = m([]), Pt = m(0), He = m(null), ht = m(null), h = m(!1), Q = m(""), ze = m(""), Se = m("desktop"), vt = m(!1), c = m(null), C, se = m(null), ge, ue, $, ut, at = !1, oe = m(pt(a.page.id)), dt = K(() => {
    var r;
    return ((r = e(X)) == null ? void 0 : r.id) === e(oe) ? e(X).schedule : null;
  }), At = K(() => {
    var r;
    return {
      scheduled: e(z) === "published" ? "Published · update scheduled" : "Scheduled",
      paused: "Schedule paused",
      failed: "Schedule failed",
      processing: "Publishing scheduled draft"
    }[(r = e(dt)) == null ? void 0 : r.status];
  }), lt = K(() => a.reviewUrl && e(Z) !== e(oe));
  const jt = a.listLabel || (f ? "Posts" : "Pages"), kt = K(() => e(z) === "published" && e(Ae) ? (a.publicBase || "/") + (a.isHomepage ? "" : e(Ae)) : null), xa = K(() => e(Qe) || (e(te) === 0 ? "New draft" : e(z) !== "published" ? "Draft saved" : e(Me) ? "Draft saved · Live version unchanged" : "Live version up to date")), Ht = K(() => e(z) !== "published" || e(Me) || e(ke) || !!e(dt)), na = K(() => {
    var r;
    return (r = a.menuSetupUrl) == null ? void 0 : r.replace(a.page.id, e(oe));
  }), Et = ro(), ia = a.recoveryKey.slice(0, a.recoveryKey.lastIndexOf(":") + 1), oa = ia + "new", Wt = () => e(te) > 0 ? ia + e(oe) : a.recoveryKey;
  let Bt = a.page.version === 0, Te = !1;
  const We = () => ({
    title: e(fe),
    slug: e(j),
    document: e(ye),
    showTitle: e(pe),
    showDate: e(Ie),
    seo: e(De),
    ...f ? {
      excerpt: e(J),
      featuredImage: e(L),
      taxonomyIds: e(me),
      reading: e(Le)
    } : { sidebar: e(we) }
  }), Nt = (r = "") => a.saveUrl.replace(a.page.id, e(oe)) + r, Xa = () => a.editUrl.replace(a.page.id, e(oe)), Ue = K(() => e(be) || e(Ye) || !!e(he));
  function Xr() {
    const r = new URL(a.historyUrl.replace(a.page.id, e(oe)), window.location.href);
    return (window.location.hash === "#publication" || e(bt)) && r.searchParams.set("back[panel]", "publication"), r.pathname + r.search;
  }
  function Qr() {
    C && (C.style.height = "auto", C.style.height = C.scrollHeight + "px");
  }
  ra(() => {
    e(fe), requestAnimationFrame(Qr);
  });
  async function Sa(r, n, k, U = "Could not save. Check your connection and try again.") {
    const M = await fetch(r, {
      method: n,
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-CSRF-Token": a.csrf
      },
      body: k === void 0 ? void 0 : JSON.stringify(k)
    }).catch(() => {
      throw new Error("Could not reach the server. Your writing is still in this tab. Check your connection and retry.");
    }), ae = await M.json().catch(() => null);
    if (!M.ok || M.redirected) {
      const G = M.redirected || M.status === 401 || M.status === 403 ? "Your session may have expired. Keep this tab open and sign in again in another tab." : (ae == null ? void 0 : ae.message) || (ae == null ? void 0 : ae.detail) || U;
      throw Object.assign(new Error(G), {
        status: M.status,
        draftChanged: (ae == null ? void 0 : ae.draftChanged) === !0,
        scheduleConflict: (ae == null ? void 0 : ae.code) === "schedule_conflict",
        schedule: (ae == null ? void 0 : ae.schedule) ?? null
      });
    }
    return ae;
  }
  async function Ta(r, n, k) {
    const U = await Sa(r, n, k);
    if (!U || typeof U != "object" || Array.isArray(U))
      throw new Error("The server returned unreadable settings. Please retry.");
    return U;
  }
  async function Ca(r, n, k) {
    const U = await Sa(r, n, k);
    if (!U || Array.isArray(U) || U.id !== e(oe) || !Number.isSafeInteger(U.version) || U.version < 1 || typeof U.title != "string" || typeof U.slug != "string" || !["draft", "published"].includes(U.status) || typeof U.hasUnpublishedChanges != "boolean" || U.publishedSlug !== null && typeof U.publishedSlug != "string")
      throw new Error("The server returned an unreadable " + g + " response. Your writing is still in this tab. Please retry.");
    return U;
  }
  function Ia() {
    var n, k;
    const r = We();
    try {
      const U = (n = e(ve)) == null ? void 0 : n.source;
      return U && JSON.stringify(r) === JSON.stringify(U.draft) && Et.has(U) ? (Et.clear(), !0) : (Et.save(Wt(), {
        id: e(oe),
        version: ((k = e(ve)) == null ? void 0 : k.version) ?? ($ == null ? void 0 : $.version) ?? e(te),
        draft: r
      }), !0);
    } catch {
      return s(le, !1), !1;
    }
  }
  function Qa() {
    try {
      Et.clear();
    } catch {
      s(le, !1);
    }
  }
  function Pa(r) {
    try {
      Et.discard(r);
    } catch {
      s(le, !1);
    }
  }
  function Aa() {
    if (e(te) === 0) return;
    const r = new URL(Xa(), window.location.href);
    r.hash = window.location.hash, r.href !== window.location.href && history.replaceState(history.state, "", r), window.document.title = "Edit " + g + " · CMS89";
  }
  function ft() {
    !$ || e(he) || (s(ke, $.dirty, !0), e(ke) ? (Ia(), s(
      Qe,
      e(ve) ? "Reviewing local draft · autosave paused" : "Unsaved changes",
      !0
    ), clearTimeout(ut), !e(B) && !e(ve) && (ut = setTimeout(() => xt().catch(() => {
    }), 1100))) : (s(ve, null), Qa(), s(Qe, "")));
  }
  async function xt() {
    if (clearTimeout(ut), !(!$ || e(he)))
      return $.flush();
  }
  async function $r(r) {
    if (r.defaultPrevented || r.button !== 0 || r.ctrlKey || r.metaKey || r.shiftKey || r.altKey) return;
    if (at) {
      r.preventDefault();
      return;
    }
    if (!$ || !$.dirty && !$.running || e(Ue) || e(B) || e(ve) || e(R)) return;
    r.preventDefault();
    const n = r.currentTarget.href;
    at = !0;
    try {
      await xt(), Te || window.location.assign(n);
    } catch {
    } finally {
      at = !1;
    }
  }
  async function es(r, n) {
    ga(R);
    try {
      return await O.create(r, n);
    } finally {
      ga(R, -1);
    }
  }
  function Ea(r) {
    s(X, { id: e(oe), schedule: r });
  }
  async function $a(r, n = "") {
    s(de, { schedule: r, message: n }), await wt(), Ve.open || Ve.showModal();
  }
  function ts() {
    e(dt) ? $a(e(dt)) : Ra();
  }
  function as() {
    var n;
    const r = (n = e(de)) == null ? void 0 : n.schedule.revision;
    Ve.close(), Ra("publish", r);
  }
  async function Ra(r = "publish", n = null) {
    var U, M, ae;
    if (e(Ue) || e(ve) || e(B) || e(R)) return;
    const k = window.document.activeElement === e(p);
    s(be, !0), (U = e(c)) == null || U.setEditable(!1, !1), s(Ee, "");
    try {
      if (await xt(), $.version === 0) throw new Error("Write a title or some content and save the draft first.");
      const G = { version: $.version };
      r === "publish" && a.publicationUrl && (G.scheduleRevision = n);
      const W = await Ca(Nt("/" + r), "POST", G);
      $.version = s(te, W.version, !0), s(z, W.status, !0), s(Me, W.hasUnpublishedChanges, !0), s(Ae, W.publishedSlug, !0), r === "publish" && (Bt = !1), s(q, W.homepageSetupUrl ?? null, !0), Ea(null), ga(Pe), s(
        Qe,
        r === "publish" ? "Published. Your website is up to date." : "Unpublished. Your draft is kept.",
        !0
      ), r === "publish" && k && (await wt(), window.document.activeElement === window.document.body && ((M = e(S)) == null || M.focus({ preventScroll: !0 })));
    } catch (G) {
      G.scheduleConflict ? (Ea(G.schedule), ga(Pe), G.schedule ? $a(G.schedule, G.message) : s(Ee, G.message, !0)) : (s(Ee, G.message, !0), G.status === 409 && (s(B, !0), $.blocked = !0));
    } finally {
      s(be, !1), (ae = e(c)) == null || ae.setEditable(!e(he), !1);
    }
  }
  function rs(r) {
    var n;
    s(Ye, r, !0), (n = e(c)) == null || n.setEditable(!r && !e(he), !1);
  }
  async function ss(r, n) {
    const k = () => e(c) && !e(Ue) && !e(ke) && !e(B) && e(te) === n;
    if (!k()) return null;
    const { status: U, passage: M } = si(e(c).state.doc, r, e(fe), e(J));
    if (!M) return U;
    const { field: ae, from: G, to: W } = M;
    if (ae === "body" || ae === "node") {
      e(c).view.focus();
      const ce = e(c).chain();
      ae === "body" ? ce.setTextSelection({ from: G, to: W }) : ce.setNodeSelection(G), ce.scrollIntoView().run();
    } else {
      if (ae === "excerpt" && (!e(Ge) || e(xe)) && (s(Ge, !0), s(xe, !1), await wt()), !k()) return null;
      const ce = ae === "title" ? C : e(se);
      ce == null || ce.focus(), ce == null || ce.setSelectionRange(G, W);
    }
    return U;
  }
  async function er() {
    if (await xt(), !($ != null && $.version)) throw new Error("Write a title or some content and save the draft first.");
    return $.version;
  }
  async function tr() {
    var r;
    Be.open = !1, s(xe, !e(xe)), await wt(), (r = e(xe) ? e(ot) : Ze) == null || r.focus({ preventScroll: !0 });
  }
  function ns() {
    s(Ge, !1), s(bt, !1), Ya(!1), Ze.focus();
  }
  async function Ua(r = !1) {
    Be.open = !1, s(Ge, !0), s(bt, r, !0), r || Ya(!0), s(xe, !1), await wt();
    const n = F == null ? void 0 : F.querySelector(r ? ".publication-panel" : ".writing-settings"), k = r ? n == null ? void 0 : n.querySelector("details") : null;
    k && (k.open = !0), n == null || n.focus({ preventScroll: !0 }), n == null || n.scrollIntoView({ block: "nearest" });
  }
  function ar() {
    ue == null || ue.abort(), ue = null, s(h, !1), s(vt, !1), ge.open && ge.close();
  }
  async function rr() {
    ue == null || ue.abort();
    const r = new AbortController(), n = () => ue === r && ge.open;
    ue = r, s(h, !0), s(vt, !0), s(Q, ""), s(ze, ""), ge.open || ge.showModal();
    try {
      const k = await fetch(a.previewUrl, {
        method: "POST",
        credentials: "same-origin",
        signal: r.signal,
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": a.csrf
        },
        body: JSON.stringify({
          title: e(fe),
          document: e(ye),
          showTitle: e(pe),
          showDate: e(Ie),
          seo: e(De),
          ...!f && e(te) > 0 ? { pageId: e(oe) } : {},
          ...f ? {
            excerpt: e(J),
            featuredImage: e(L),
            taxonomyIds: e(me),
            reading: e(Le),
            ...e(te) > 0 ? { postId: e(oe) } : {}
          } : { sidebar: e(we) }
        })
      });
      if (!n()) return;
      if (!k.ok || k.redirected) throw new Error("Preview could not be loaded.");
      const U = await k.text();
      n() && s(Q, U, !0);
    } catch {
      n() && s(ze, "Preview could not be loaded. Your draft is still here.");
    } finally {
      n() && (s(vt, !1), ue = null);
    }
  }
  function Da(r) {
    s(fe, r.title, !0), s(j, r.slug, !0), f ? (s(J, r.excerpt ?? "", !0), s(L, r.featuredImage ?? null), s(me, ma(r.taxonomyIds)), s(Le, r.reading ?? { seriesId: null, showToc: !1 })) : s(we, gt(r.sidebar)), s(De, ha(r.seo)), s(pe, r.showTitle ?? !0, !0), s(Ie, r.showDate ?? !0, !0), e(c).commands.setContent(r.document), s(ye, Fr(e(c)));
  }
  async function sr(r) {
    if (!(r === e(oe) || e(te) > 0)) {
      s(oe, r, !0);
      try {
        const n = await Ca(Nt(), "GET");
        Da(n), $.acceptCurrent(), $.version = s(te, n.version, !0), s(z, n.status, !0), s(Ae, n.publishedSlug, !0), s(Me, n.hasUnpublishedChanges, !0), Bt = !1;
      } catch (n) {
        if (n.status !== 404)
          throw s(oe, a.page.id, !0), n;
      }
    }
  }
  function is(r) {
    var U;
    const { draft: n } = r;
    if (typeof r.id != "string" || !/^[a-f0-9]{32}$/.test(r.id) || e(te) > 0 && r.id !== e(oe) || ((U = n == null ? void 0 : n.document) == null ? void 0 : U.version) !== 1 || typeof n.title != "string" || typeof n.slug != "string" || n.showTitle !== void 0 && typeof n.showTitle != "boolean" || n.showDate !== void 0 && typeof n.showDate != "boolean" || f && n.excerpt !== void 0 && typeof n.excerpt != "string" || f && n.featuredImage != null && (typeof n.featuredImage != "object" || Array.isArray(n.featuredImage) || !Ga(n.featuredImage.src) || typeof n.featuredImage.alt != "string"))
      return null;
    const k = {
      title: n.title,
      slug: n.slug,
      document: n.document,
      showTitle: n.showTitle ?? !0,
      showDate: n.showDate ?? !0,
      seo: ha(n.seo ?? a.page.seo),
      ...f ? {
        excerpt: n.excerpt ?? "",
        featuredImage: n.featuredImage ?? null,
        taxonomyIds: ma(n.taxonomyIds ?? a.page.taxonomyIds),
        reading: n.reading ?? a.page.reading ?? { seriesId: null, showToc: !1 }
      } : {
        sidebar: gt(n.sidebar ?? a.page.sidebar)
      }
    };
    return { ...r, draft: k };
  }
  function Zt() {
    try {
      const r = $.saved;
      s(Ne, Et.list(Wt(), oa).map(is).filter((n) => n ? n.id !== e(oe) || JSON.stringify(n.draft) !== r ? !0 : (Pa(n), !1) : !1));
    } catch {
      s(le, !1);
    }
  }
  function la(r) {
    var n;
    s(he, r), s(Ee, ""), (n = e(c)) == null || n.setEditable(!r, !1);
  }
  async function La() {
    var r;
    if (await wt(), e(he)) {
      const n = F == null ? void 0 : F.querySelector('[aria-label="Local draft recovery"]');
      (r = (n == null ? void 0 : n.querySelector("select")) ?? (n == null ? void 0 : n.querySelector("button"))) == null || r.focus();
    } else C == null || C.focus();
  }
  function Oa(r = !1) {
    Zt(), la(e(Ne)[0] ?? null), r && La();
  }
  function nr() {
    la(null), La();
  }
  function os(r) {
    const n = Date.parse(r.time), k = r.draft.title.trim() || "Untitled " + g;
    return Number.isFinite(n) ? k + " · " + new Date(n).toLocaleString() : k;
  }
  async function ls() {
    if (!e(he) || e(A)) return;
    const r = e(he);
    s(A, !0);
    try {
      await sr(r.id), s(ve, { version: r.version ?? 0, source: r }), Da(r.draft), nr(), ft(), Aa(), e(ke) || Zt();
    } catch (n) {
      s(Ee, n.message, !0);
    } finally {
      s(A, !1);
    }
  }
  function cs() {
    const n = {
      ...Et.release() ?? e(ve).source,
      id: e(oe),
      version: e(ve).version,
      draft: structuredClone(We())
    };
    s(ve, null), s(he, n), Da(JSON.parse($.saved)), s(ke, !1), la(n), Zt(), s(Ne, [
      n,
      ...e(Ne).filter((k) => k.key !== n.key)
    ]), s(Qe, "Viewing saved version"), La();
  }
  async function us() {
    if (!e(he) || e(A)) return;
    const r = e(he);
    s(A, !0);
    try {
      await sr(r.id), e(te) === 0 && s(oe, a.page.id, !0), Pa(r), Aa(), Oa(!0), s(Qe, "");
    } catch (n) {
      s(Ee, n.message, !0);
    } finally {
      s(A, !1);
    }
  }
  function ir() {
    var M;
    const r = ((M = e(he)) == null ? void 0 : M.draft) ?? We(), n = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" }), k = URL.createObjectURL(n), U = window.document.createElement("a");
    U.href = k, U.download = (r.slug || g + "-draft") + ".json", U.click(), setTimeout(() => URL.revokeObjectURL(k), 1e3);
  }
  function ds(r) {
    s(c, r), s(ye, Fr(r)), $ = new ao({
      read: We,
      version: e(te),
      send: (n) => Ca(Nt(), "PUT", n),
      onSaving: () => {
        s(je, !0), s(Qe, "Saving draft…"), s(Ee, "");
      },
      onSaved: (n, k) => {
        var M;
        if (Te) return;
        s(je, !1);
        const U = (M = e(ve)) == null ? void 0 : M.source;
        s(ve, null), U && Pa(U), s(te, n.version, !0), s(z, n.status, !0), s(Me, n.hasUnpublishedChanges, !0), s(Ae, n.publishedSlug, !0), JSON.stringify(We()) === JSON.stringify(k) && (s(fe, n.title, !0), s(j, n.slug, !0), f && (s(J, n.excerpt ?? e(J), !0), s(L, n.featuredImage ?? null), s(me, ma(n.taxonomyIds ?? e(me)))), s(De, ha(n.seo ?? e(De))), f || s(we, gt(n.sidebar ?? e(we))), s(pe, n.showTitle ?? e(pe), !0), s(Ie, n.showDate ?? e(Ie), !0), $.acceptCurrent(), Qa()), s(ke, $.dirty, !0), s(Qe, e(ke) ? "Saving latest changes…" : "", !0), Aa(), e(ke) && Ia(), (U || e(Ne).length) && Zt();
      },
      onError: (n) => {
        if (Te) return;
        s(je, !1), s(ke, $.dirty, !0), s(B, $.blocked, !0), s(Ee, n.message, !0);
        const k = Ia();
        s(
          Qe,
          e(B) ? k ? "Conflict — draft kept locally" : "Conflict — draft kept in this tab" : "Not saved — retry when connected",
          !0
        );
      }
    }), Oa();
  }
  function vs(r, n) {
    s(ye, r), s(Pt, n.words, !0), s(It, n.outline), ft();
  }
  Za(() => {
    const r = (M) => {
      ($ != null && $.dirty || e(je) || e(be) || e(Ye) || e(R)) && (M.preventDefault(), M.returnValue = "");
    }, n = () => {
      !e(B) && !e(ve) && xt().catch(() => {
      });
    }, k = (M) => {
      var ae, G;
      !$ || e(he) || e(ve) || e(ke) || e(je) || e(A) || (M.key === null || (ae = M.key) != null && ae.startsWith(Wt()) || (G = M.key) != null && G.startsWith(oa)) && Zt();
    }, U = (M) => {
      M.isComposing || M.keyCode === 229 || M.defaultPrevented || (M.key === "Escape" && Be.open && Be.contains(M.target) ? (M.preventDefault(), Be.open = !1, Ze.focus()) : (M.ctrlKey || M.metaKey) && M.key.toLowerCase() === "s" && (M.preventDefault(), xt().catch(() => {
      })));
    };
    return window.addEventListener("beforeunload", r), window.addEventListener("online", n), window.addEventListener("storage", k), F.addEventListener("keydown", U), a.publicationUrl && window.location.hash === "#publication" && Ua(!0), () => {
      Te = !0, ue == null || ue.abort(), ue = null, clearTimeout(ut), window.removeEventListener("beforeunload", r), window.removeEventListener("online", n), window.removeEventListener("storage", k), F.removeEventListener("keydown", U);
    };
  });
  var ca = Ho();
  let or;
  var lr = y(ca), cr = y(lr), ur = y(cr);
  {
    var fs = (r) => {
      var n = no();
      it(n, (k) => s(ot, k), () => e(ot)), E("click", n, tr), l(r, n);
    }, ps = (r) => {
      var n = io(), k = i(y(n));
      w(() => {
        I(n, "href", a.listUrl), I(n, "aria-label", "Back to " + jt), _(k, ` ${jt ?? ""}`);
      }), E("click", n, $r), l(r, n);
    };
    b(ur, (r) => {
      e(xe) ? r(fs) : r(ps, -1);
    });
  }
  var ja = i(ur, 2);
  let dr;
  var gs = i(y(ja), 1, !0), bs = i(ja, 2);
  {
    var hs = (r) => {
      var n = oo();
      w(() => I(n, "href", e(na))), l(r, n);
    };
    b(bs, (r) => {
      e(kt) && e(na) && !e(xe) && r(hs);
    });
  }
  var ms = i(cr, 2), Na = y(ms), za = i(Na, 2), vr = i(za, 2);
  {
    var ys = (r) => {
      var n = Yr(), k = D(n, !0);
      w(() => {
        n.disabled = e(Ue) || !e(c) || e(ve) || e(B) || e(R) > 0 || e(T), _(k, e(T) ? "Reviewing…" : "Review draft");
      }), E("click", n, () => {
        var U;
        return (U = e(x)) == null ? void 0 : U.run();
      }), l(r, n);
    };
    b(vr, (r) => {
      e(lt) && r(ys);
    });
  }
  var fr = i(vr, 2);
  {
    var _s = (r) => {
      var n = Yr(), k = D(n, !0);
      w(() => {
        n.disabled = e(Ue) || !e(c), _(k, e(dt) ? "Manage schedule" : "Publication");
      }), E("click", n, () => Ua(!0)), l(r, n);
    };
    b(fr, (r) => {
      a.publicationUrl && r(_s);
    });
  }
  var ua = i(fr, 2), pr = y(ua);
  it(pr, (r) => Ze = r, () => Ze);
  var ws = i(pr, 2), qa = y(ws), gr = i(qa, 2);
  {
    var ks = (r) => {
      var n = lo();
      w((k) => I(n, "href", k), [() => Xr()]), l(r, n);
    };
    b(gr, (r) => {
      e(te) > 0 && a.historyUrl && r(ks);
    });
  }
  var br = i(gr, 2);
  {
    var xs = (r) => {
      var n = co(), k = D(n);
      w(() => {
        I(n, "href", e(kt)), _(k, `View live ${g} ↗`);
      }), l(r, n);
    };
    b(br, (r) => {
      e(kt) && e(Ht) && r(xs);
    });
  }
  var Ss = i(br, 2);
  {
    var Ts = (r) => {
      var n = uo();
      w(() => n.disabled = e(Ue)), E("click", n, tr), l(r, n);
    };
    b(Ss, (r) => {
      e(xe) || r(Ts);
    });
  }
  it(ua, (r) => Be = r, () => Be);
  var Cs = i(ua, 2);
  {
    var Is = (r) => {
      var n = vo(), k = D(n, !0);
      it(n, (U) => s(p, U), () => e(p)), w(() => {
        n.disabled = e(Ue) || e(ve) || !e(c) || e(B) || e(je) || e(R) > 0 || e(te) === 0 && !e(ke), _(k, e(be) ? "Publishing…" : e(dt) ? "Publish now" : e(z) === "published" ? "Update live " + g : "Publish");
      }), E("click", n, ts), l(r, n);
    }, Ps = (r) => {
      var n = fo(), k = D(n);
      it(n, (U) => s(S, U), () => e(S)), w(() => {
        I(n, "href", e(kt)), _(k, `View live ${g} ↗`);
      }), l(r, n);
    };
    b(Cs, (r) => {
      e(Ht) || !e(kt) ? r(Is) : r(Ps, -1);
    });
  }
  var hr = i(lr, 2);
  {
    var As = (r) => {
      var n = po(), k = i(y(n), 2);
      w(() => I(k, "href", e(q))), l(r, n);
    };
    b(hr, (r) => {
      !f && e(z) === "published" && e(q) && r(As);
    });
  }
  var mr = i(hr, 2);
  {
    var Es = (r) => {
      var n = mo(), k = y(n), U = D(k, !0), M = i(k, 2), ae = y(M);
      {
        var G = (_e) => {
          var st = Yt();
          w(() => _(st, `The editor shows the saved ${g}.`)), l(_e, st);
        };
        b(ae, (_e) => {
          e(te) && _e(G);
        });
      }
      var W = i(M, 2);
      {
        var ce = (_e) => {
          var st = bo(), St = tt(st), mt = i(St, 2);
          Ct(mt, 21, () => e(Ne), (qt) => qt.key, (qt, Qt) => {
            var Kt = go(), da = D(Kt, !0), $t = {};
            w(
              (va) => {
                _(da, va), $t !== ($t = e(Qt)) && (Kt.value = (Kt.__value = $t) ?? "");
              },
              [() => os(e(Qt))]
            ), l(qt, Kt);
          });
          var zt;
          ka(mt), w(() => {
            I(St, "for", o + "-recovery-copy"), I(mt, "id", o + "-recovery-copy"), mt.disabled = e(A), zt !== (zt = e(he)) && (mt.value = (mt.__value = zt) ?? "", Wa(mt, zt));
          }), E("change", mt, (qt) => la(e(Ne)[qt.currentTarget.selectedIndex])), l(_e, st);
        };
        b(W, (_e) => {
          e(Ne).length > 1 && _e(ce);
        });
      }
      var Fe = i(W, 2);
      {
        var $e = (_e) => {
          var st = ho(), St = D(st);
          w(() => _(St, `The saved ${g} has a different version.`)), l(_e, st);
        };
        b(Fe, (_e) => {
          e(he).version !== e(te) && _e($e);
        });
      }
      var et = i(Fe, 2), Ke = y(et), Xe = i(Ke, 2), Je = i(Xe, 2), rt = i(Je, 2);
      w(() => {
        _(U, e(Ne).length > 1 ? "There are unsaved drafts on this browser." : "There is an unsaved draft on this browser."), Ke.disabled = e(A), Xe.disabled = e(A), Je.disabled = e(A), rt.disabled = e(A);
      }), E("click", Ke, ls), E("click", Xe, ir), E("click", Je, us), E("click", rt, nr), l(r, n);
    }, Rs = (r) => {
      var n = yo(), k = i(y(n), 2), U = i(y(k));
      {
        var M = (ce) => {
          var Fe = Yt();
          w(() => _(Fe, `Saving replaces server version ${e(te) ?? ""} with the contents shown here.`)), l(ce, Fe);
        };
        b(U, (ce) => {
          e(te) && e(ve).version !== e(te) && ce(M);
        });
      }
      var ae = i(k, 2), G = y(ae), W = i(G);
      w(() => {
        G.disabled = e(je) || e(B), W.disabled = e(je) || e(B);
      }), E("click", G, () => xt().catch(() => {
      })), E("click", W, cs), l(r, n);
    }, Us = (r) => {
      var n = _o();
      w(() => n.disabled = e(Ue)), E("click", n, () => Oa(!0)), l(r, n);
    };
    b(mr, (r) => {
      e(he) ? r(Es) : e(ve) ? r(Rs, 1) : e(Ne).length && !e(ke) && !e(je) && !e(B) && r(Us, 2);
    });
  }
  var yr = i(mr, 2);
  {
    var Ds = (r) => {
      var n = So(), k = y(n), U = D(k, !0), M = i(k), ae = D(M, !0), G = i(M, 2);
      {
        var W = (ce) => {
          var Fe = xo(), $e = y(Fe);
          {
            var et = (rt) => {
              var _e = wo();
              E("click", _e, () => xt().catch(() => {
              })), l(rt, _e);
            };
            b($e, (rt) => {
              e(B) || rt(et);
            });
          }
          var Ke = i($e), Xe = i(Ke);
          {
            var Je = (rt) => {
              var _e = ko();
              w((st) => I(_e, "href", st), [() => Xa()]), l(rt, _e);
            };
            b(Xe, (rt) => {
              e(B) && rt(Je);
            });
          }
          E("click", Ke, ir), l(ce, Fe);
        };
        b(G, (ce) => {
          e(he) || ce(W);
        });
      }
      w(() => {
        _(U, e(B) ? "Your work is still here." : "Something needs your attention."), _(ae, e(Ee));
      }), l(r, n);
    };
    b(yr, (r) => {
      e(Ee) && r(Ds);
    });
  }
  var _r = i(yr, 2);
  {
    var Ls = (r) => {
      var n = To();
      l(r, n);
    };
    b(_r, (r) => {
      e(le) || r(Ls);
    });
  }
  var wr = i(_r, 2);
  {
    var Os = (r) => {
      var n = ta(), k = tt(n);
      Mr(k, () => e(oe), (U) => {
        {
          let M = K(() => e(ke) || e(B)), ae = K(() => e(Ue) || !e(c) ? null : ss);
          it(
            $n(U, {
              get version() {
                return e(te);
              },
              get changed() {
                return e(M);
              },
              prepare: er,
              get locate() {
                return e(ae);
              },
              onunavailable: () => {
                s(Z, e(oe), !0);
              },
              request: (G, W) => Sa(a.reviewUrl.replace(a.page.id, e(oe)), G, W, "The review service is unavailable. Please retry."),
              get busy() {
                return e(T);
              },
              set busy(G) {
                s(T, G, !0);
              }
            }),
            (G) => s(x, G),
            () => e(x)
          );
        }
      }), l(r, n);
    }, js = (r) => {
      var n = Co();
      l(r, n);
    };
    b(wr, (r) => {
      e(lt) ? r(Os) : e(Z) === e(oe) && r(js, 1);
    });
  }
  var Ma = i(wr, 2);
  let kr;
  var xr = y(Ma);
  {
    const r = (W) => {
      var ce = Io(), Fe = tt(ce), $e = i(y(Fe), 1, !0), et = i(Fe, 2), Ke = D(et), Xe = i(et, 2);
      it(Xe, (Je) => C = Je, () => C), w(() => {
        _($e, e(z) === "published" ? e(Me) || e(ke) ? "Published · draft changes" : "Published " + g : "Private draft"), I(et, "for", re), _(Ke, `${P} title`), I(Xe, "id", re), I(Xe, "placeholder", "Untitled " + g), Xe.disabled = e(Ue);
      }), E("keydown", Xe, (Je) => {
        var rt;
        Je.key === "Enter" && (Je.preventDefault(), (rt = e(c)) == null || rt.commands.focus());
      }), E("input", Xe, (Je) => {
        s(fe, Je.currentTarget.value.replace(/[\r\n]+/g, " "), !0), Je.currentTarget.value = e(fe), Bt && s(j, ci(e(fe)), !0), ft();
      }), _a(Xe, () => e(fe), (Je) => s(fe, Je)), l(W, ce);
    }, n = (W) => {
      var ce = Po(), Fe = y(ce), $e = y(Fe), et = i($e, 2), Ke = i(Fe), Xe = D(Ke, !0);
      w(
        (Je) => {
          _($e, `${e(Pt) ?? ""} ${e(Pt) === 1 ? "word" : "words"} `), _(et, ` ${Je ?? ""} min read`), Ke.disabled = !e(ke) || e(je) || e(Ue) || e(B), _(Xe, e(je) ? "Saving…" : "Save draft");
        },
        [() => Math.max(1, Math.ceil(e(Pt) / 220))]
      ), E("click", Ke, () => xt().catch(() => {
      })), l(W, ce);
    }, k = (W) => {
      var ce = ta(), Fe = tt(ce);
      {
        var $e = (et) => {
          var Ke = Ao();
          w(() => {
            I(Ke, "aria-label", P + " settings"), I(Ke, "title", P + " settings"), I(Ke, "aria-pressed", e(Ge)), Ke.disabled = e(Ue);
          }), E("click", Ke, () => {
            s(Ge, !e(Ge)), Ya(e(Ge));
          }), l(et, Ke);
        };
        b(Fe, (et) => {
          e(xe) || et($e);
        });
      }
      l(W, ce);
    };
    let U = K(() => !e(Ue)), M = K(() => P + " content"), ae = K(() => a.patternsUrl ? (W) => {
      s(ht, { ...W, mode: "insert" });
    } : null), G = K(() => a.patternsUrl ? (W) => {
      s(ht, { ...W, mode: "save" });
    } : null);
    mn(xr, {
      get customBlocks() {
        return ne;
      },
      get resolveGallery() {
        return H;
      },
      get initialDocument() {
        return a.page.document;
      },
      get editable() {
        return e(U);
      },
      get ariaLabel() {
        return e(M);
      },
      get isImageSource() {
        return Ga;
      },
      get isFileSource() {
        return wn;
      },
      get onRequestPatterns() {
        return e(ae);
      },
      get onSavePattern() {
        return e(G);
      },
      onReady: ds,
      onChange: vs,
      onRequestImage: (W) => {
        s(He, { ...W, kind: "image" });
      },
      onRequestMedia: (W) => {
        s(He, W);
      },
      header: r,
      footer: n,
      toolbarActions: k,
      $$slots: { header: !0, footer: !0, toolbarActions: !0 }
    });
  }
  var Ns = i(xr, 2);
  {
    var zs = (r) => {
      var n = Mo(), k = y(n), U = y(k), M = y(U), ae = D(M), G = i(M, 2), W = i(U, 2), ce = i(y(W), 1, !0), Fe = i(W, 2);
      {
        var $e = (ee) => {
          var Oe = Eo();
          l(ee, Oe);
        };
        b(Fe, (ee) => {
          e(Me) && ee($e);
        });
      }
      var et = i(Fe, 2), Ke = D(et), Xe = i(et), Je = y(Xe), rt = D(Je, !0), _e = i(Je), st = i(Xe, 2);
      {
        var St = (ee) => {
          var Oe = Ro();
          l(ee, Oe);
        }, mt = (ee) => {
          var Oe = Uo();
          l(ee, Oe);
        };
        b(st, (ee) => {
          v ? ee(St) : ee(mt, -1);
        });
      }
      var zt = i(k, 2);
      {
        var qt = (ee) => {
          var Oe = ta(), nt = tt(Oe);
          Mr(nt, () => e(oe), (ct) => {
            {
              let yt = K(() => a.publishingTimezone || "UTC"), Jt = K(() => !!e(ve) || e(B) || e(R) > 0);
              Mn(ct, {
                load: () => Ta(a.publicationUrl.replace(a.page.id, e(oe)), "GET"),
                submit: (Tt) => Ta(a.publicationUrl.replace(a.page.id, e(oe)), "POST", Tt),
                prepare: er,
                get timezone() {
                  return e(yt);
                },
                get version() {
                  return e(te);
                },
                get changed() {
                  return e(ke);
                },
                get disabled() {
                  return e(Ue);
                },
                get draftBlocked() {
                  return e(Jt);
                },
                get refresh() {
                  return e(Pe);
                },
                onbusy: rs,
                onstate: (Tt) => Ea(Tt.schedule)
              });
            }
          }), l(ee, Oe);
        };
        b(zt, (ee) => {
          a.publicationUrl && ee(qt);
        });
      }
      var Qt = i(zt, 2);
      {
        var Kt = (ee) => {
          var Oe = Oo(), nt = tt(Oe), ct = i(y(nt), 2);
          {
            var yt = (_t) => {
              var Vt = Do(), Ja = tt(Vt), qr = i(Ja, 2), pa = i(qr, 2);
              w(() => {
                I(Ja, "src", e(L).src), I(Ja, "alt", e(L).alt || ""), I(qr, "for", o + "-featured-alt"), I(pa, "id", o + "-featured-alt"), Ut(pa, e(L).alt || ""), pa.disabled = e(Ue);
              }), E("input", pa, (fn) => {
                s(L, { ...e(L), alt: fn.currentTarget.value }), ft();
              }), l(_t, Vt);
            };
            b(ct, (_t) => {
              e(L) && _t(yt);
            });
          }
          var Jt = i(ct, 2), Tt = y(Jt), cn = D(Tt, !0), un = i(Tt);
          {
            var dn = (_t) => {
              var Vt = Lo();
              w(() => Vt.disabled = e(Ue)), E("click", Vt, () => {
                s(L, null), ft();
              }), l(_t, Vt);
            };
            b(un, (_t) => {
              e(L) && _t(dn);
            });
          }
          var vn = i(nt, 2), zr = y(vn), ea = i(zr, 2);
          it(ea, (_t) => s(se, _t), () => e(se)), w(() => {
            Tt.disabled = e(Ue), _(cn, e(L) ? "Change featured image" : "Choose featured image"), I(zr, "for", qe), I(ea, "id", qe), Ut(ea, e(J)), ea.disabled = e(Ue);
          }), E("click", Tt, () => {
            s(Y, !0);
          }), E("input", ea, (_t) => {
            s(J, _t.currentTarget.value, !0), ft();
          }), l(ee, Oe);
        };
        b(Qt, (ee) => {
          f && ee(Kt);
        });
      }
      var da = i(Qt, 2);
      {
        var $t = (ee) => {
          {
            let Oe = K(() => a.seriesOptions || []), nt = K(() => e(Ue) || e(B));
            li(ee, {
              get value() {
                return e(Le);
              },
              get options() {
                return e(Oe);
              },
              request: (ct, yt) => Ta(a.seriesUrl, ct, yt),
              get manageUrl() {
                return a.manageSeriesUrl;
              },
              get disabled() {
                return e(nt);
              },
              onchange: (ct) => {
                s(Le, ct), ft();
              },
              onbusy: (ct) => {
                s(R, e(R) + (ct ? 1 : -1));
              }
            });
          }
        };
        b(da, (ee) => {
          f && a.seriesUrl && ee($t);
        });
      }
      var va = i(da, 2);
      {
        let ee = K(() => (O == null ? void 0 : O.search) || null), Oe = K(() => O ? es : null);
        Ri(va, {
          get seo() {
            return e(De);
          },
          get taxonomyIds() {
            return e(me);
          },
          get terms() {
            return e(V);
          },
          get onTagSearch() {
            return e(ee);
          },
          get onTagCreate() {
            return e(Oe);
          },
          onterms: (nt) => {
            s(V, [
              ...e(V).filter((ct) => !nt.some((yt) => yt.id === ct.id)),
              ...nt
            ]);
          },
          get isPost() {
            return f;
          },
          get title() {
            return e(fe);
          },
          get excerpt() {
            return e(J);
          },
          get locked() {
            return e(Ue);
          },
          onchange: (nt) => {
            nt.seo && s(De, nt.seo), nt.taxonomyIds && s(me, nt.taxonomyIds), ft();
          },
          onimage: () => {
            s(Ce, !0);
          }
        });
      }
      var Ur = i(va, 2), Dr = i(y(Ur), 2), fa = y(Dr), Xs = i(fa), Qs = D(Xs), Lr = i(Dr, 2), Ka = y(Lr), $s = i(Lr, 2), en = D($s), Or = i(Ur, 2);
      {
        var tn = (ee) => {
          Qi(ee, {
            get value() {
              return e(we);
            },
            get options() {
              return a.sidebarOptions;
            },
            get locked() {
              return e(Ue);
            },
            onchange: (Oe) => {
              s(we, Oe), ft();
            }
          });
        };
        b(Or, (ee) => {
          !f && a.sidebarOptions && ee(tn);
        });
      }
      var jr = i(Or, 2), Nr = y(jr), an = D(Nr), rn = i(Nr, 2);
      {
        var sn = (ee) => {
          var Oe = No();
          Ct(Oe, 21, () => e(It), Ft, (nt, ct) => {
            var yt = jo();
            let Jt;
            var Tt = D(yt, !0);
            w(() => {
              Jt = Rt(yt, 1, "outline-item", null, Jt, { subheading: e(ct).level > 2 }), _(Tt, e(ct).title);
            }), E("click", yt, () => e(c).chain().focus(e(ct).pos + 1).scrollIntoView().run()), l(nt, yt);
          }), l(ee, Oe);
        }, nn = (ee) => {
          var Oe = zo();
          l(ee, Oe);
        };
        b(rn, (ee) => {
          e(It).length ? ee(sn) : ee(nn, -1);
        });
      }
      var on = i(jr, 4);
      {
        var ln = (ee) => {
          var Oe = qo(), nt = D(Oe);
          w(() => {
            Oe.disabled = e(Ue) || e(ve) || e(B) || e(R) > 0, _(nt, `Unpublish ${g}`);
          }), E("click", Oe, () => Ra("unpublish")), l(ee, Oe);
        };
        b(on, (ee) => {
          e(z) === "published" && ee(ln);
        });
      }
      w(() => {
        I(n, "aria-label", P + " settings"), _(ae, `${P} settings`), Rt(W, 1, `badge badge-${e(z) ?? ""}`, "svelte-19qm393"), _(ce, e(At) || (e(z) === "published" ? "Published" : "Draft")), I(et, "for", ie), _(Ke, `${P} URL`), _(rt, a.publicBase || "/"), I(_e, "id", ie), I(_e, "placeholder", "your-" + g + "-title"), _e.disabled = e(Ue) || v, aa(fa, e(pe)), fa.disabled = e(Ue), _(Qs, `Show ${g} title`), aa(Ka, e(Ie)), Ka.disabled = e(Ue), _(en, `Keep a title to find this ${g} in the admin, menus and browser tabs. You can hide it on the website and add your own heading in the content.`), _(an, `On this ${g}`);
      }), E("click", G, ns), E("input", _e, () => {
        Bt = !1, ft();
      }), _a(_e, () => e(j), (ee) => s(j, ee)), E("change", fa, (ee) => {
        s(pe, ee.currentTarget.checked, !0), ft();
      }), E("change", Ka, (ee) => {
        s(Ie, ee.currentTarget.checked, !0), ft();
      }), l(r, n);
    };
    b(Ns, (r) => {
      e(Ge) && !e(xe) && r(zs);
    });
  }
  var Sr = i(Ma, 2);
  {
    var qs = (r) => {
      {
        let n = K(() => ({
          ...a,
          page: {
            ...a.page,
            id: e(oe),
            version: e(te)
          }
        }));
        Va(r, {
          get media() {
            return N;
          },
          get config() {
            return e(n);
          },
          get initialImage() {
            return e(De).socialImage;
          },
          onSelectImage: (k) => {
            s(De, { ...e(De), socialImage: k }), ft();
          },
          onclose: () => {
            s(Ce, !1);
          }
        });
      }
    };
    b(Sr, (r) => {
      e(Ce) && r(qs);
    });
  }
  var Tr = i(Sr, 2);
  {
    var Ms = (r) => {
      {
        let n = K(() => ({
          ...a,
          page: {
            ...a.page,
            id: e(oe),
            version: e(te)
          }
        }));
        Va(r, {
          get media() {
            return N;
          },
          get config() {
            return e(n);
          },
          get initialImage() {
            return e(L);
          },
          onSelectImage: (k) => {
            s(L, k), ft();
          },
          onclose: () => {
            s(Y, !1);
          }
        });
      }
    };
    b(Tr, (r) => {
      e(Y) && r(Ms);
    });
  }
  var Cr = i(Tr, 2);
  {
    var Fs = (r) => {
      yn(r, {
        get config() {
          return a;
        },
        get editor() {
          return e(c);
        },
        get request() {
          return e(ht);
        },
        onclose: () => {
          s(ht, null);
        }
      });
    };
    b(Cr, (r) => {
      e(ht) && e(c) && r(Fs);
    });
  }
  var Ir = i(Cr, 2);
  {
    var Bs = (r) => {
      {
        let n = K(() => ({
          ...a,
          page: {
            ...a.page,
            id: e(oe),
            version: e(te)
          }
        })), k = K(() => e(He).position ?? null);
        _n(r, {
          get editor() {
            return e(c);
          },
          get media() {
            return N;
          },
          get config() {
            return e(n);
          },
          get index() {
            return e(He).index;
          },
          get position() {
            return e(k);
          },
          get range() {
            return e(He).range;
          },
          onclose: () => {
            s(He, null);
          }
        });
      }
    }, Ks = (r) => {
      {
        let n = K(() => ({
          ...a,
          page: {
            ...a.page,
            id: e(oe),
            version: e(te)
          }
        })), k = K(() => e(He).position ?? null), U = K(() => e(He).kind || "image"), M = K(() => e(He).sourceUrl || e(He).source || "");
        Va(r, {
          get editor() {
            return e(c);
          },
          get media() {
            return N;
          },
          get config() {
            return e(n);
          },
          get index() {
            return e(He).index;
          },
          get position() {
            return e(k);
          },
          get range() {
            return e(He).range;
          },
          get kind() {
            return e(U);
          },
          get initialSource() {
            return e(M);
          },
          onclose: () => {
            s(He, null);
          }
        });
      }
    };
    b(Ir, (r) => {
      e(He) && e(c) && e(He).kind === "gallery" ? r(Bs) : e(He) && e(c) && r(Ks, 1);
    });
  }
  var Xt = i(Ir, 2), Pr = y(Xt), Ar = y(Pr), Js = y(Ar), Vs = D(Js), Er = i(Ar), Fa = y(Er), Rr = i(Fa), Ys = i(Er), Gs = i(Pr, 2);
  {
    var Hs = (r) => {
      var n = Jo(), k = y(n);
      {
        var U = (G) => {
          var W = Fo();
          l(G, W);
        }, M = (G) => {
          var W = Bo(), ce = y(W), Fe = D(ce, !0), $e = i(ce);
          w(() => _(Fe, e(ze))), E("click", $e, rr), l(G, W);
        }, ae = (G) => {
          var W = Ko();
          let ce;
          w(() => {
            I(W, "title", "Private " + g + " preview"), I(W, "srcdoc", e(Q)), ce = Rt(W, 1, "", null, ce, { mobile: e(Se) === "mobile" });
          }), l(G, W);
        };
        b(k, (G) => {
          e(vt) ? G(U) : e(ze) ? G(M, 1) : G(ae, -1);
        });
      }
      l(r, n);
    };
    b(Gs, (r) => {
      e(h) && r(Hs);
    });
  }
  it(Xt, (r) => ge = r, () => ge);
  var Ba = i(Xt, 2), Ws = y(Ba);
  {
    var Zs = (r) => {
      var n = Go(), k = tt(n), U = D(k), M = i(k, 2);
      {
        var ae = (_e) => {
          var st = Vo(), St = D(st, !0);
          w(() => _(St, e(de).message)), l(_e, st);
        };
        b(M, (_e) => {
          e(de).message && _e(ae);
        });
      }
      var G = i(M, 4), W = y(G);
      {
        var ce = (_e) => {
          var st = Yo(), St = tt(st), mt = D(St, !0);
          w(() => _(mt, e(de).schedule.title)), l(_e, st);
        };
        b(W, (_e) => {
          e(de).schedule.title && _e(ce);
        });
      }
      var Fe = i(W), $e = i(Fe), et = D($e, !0), Ke = i($e), Xe = i(G, 2), Je = y(Xe), rt = i(Je, 2);
      w(
        (_e) => {
          I(k, "id", o + "-publish-now-title"), _(U, `Publish this ${g} now?`), _(Fe, ` Saved version ${e(de).schedule.version ?? ""} · `), I($e, "datetime", e(de).schedule.at), _(et, _e), _(Ke, ` · ${(a.publishingTimezone || "UTC") ?? ""}`), rt.disabled = e(Ue);
        },
        [
          () => new Intl.DateTimeFormat(void 0, {
            timeZone: a.publishingTimezone || "UTC",
            dateStyle: "medium",
            timeStyle: "short"
          }).format(new Date(e(de).schedule.at))
        ]
      ), E("click", Je, () => Ve.close()), E("click", rt, as), l(r, n);
    };
    b(Ws, (r) => {
      e(de) && r(Zs);
    });
  }
  it(Ba, (r) => Ve = r, () => Ve), it(ca, (r) => F = r, () => F), w(() => {
    or = Rt(ca, 1, "block-editor-shell", null, or, { "focus-mode": e(xe) }), dr = Rt(ja, 1, "editor-save-status", null, dr, { "needs-attention": e(ke) || e(B) }), _(gs, e(xa)), Na.disabled = !e(ke) || e(je) || e(Ue) || e(B), za.disabled = e(Ue) || !e(c), qa.disabled = e(Ue) || !e(c), kr = Rt(Ma, 1, "writing-layout", null, kr, { "settings-hidden": !e(Ge) || e(xe) }), I(Xt, "aria-label", P + " preview"), _(Vs, `${P} preview`), I(Fa, "aria-pressed", e(Se) === "desktop"), I(Rr, "aria-pressed", e(Se) === "mobile"), I(Ba, "aria-labelledby", o + "-publish-now-title");
  }), E("click", Na, () => xt().catch(() => {
  })), E("click", za, () => rr()), E("focusout", ua, (r) => {
    r.currentTarget.contains(r.relatedTarget) || (r.currentTarget.open = !1);
  }), E("click", qa, () => Ua()), wa("close", Xt, () => {
    ge.open || ar();
  }), E("click", Fa, () => {
    s(Se, "desktop");
  }), E("click", Rr, () => {
    s(Se, "mobile");
  }), E("click", Ys, ar), l(u, ca), Ot();
}
Dt(["click", "focusout", "change", "keydown", "input"]);
export {
  rl as default
};
