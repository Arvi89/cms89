import { p as Gt, i as b, a as _a, s as I, b as pn, c as l, d as Rt, t as Yt, e as Ut, f as d, g as ta, h as Ha, j as aa } from "./disclose-version-BR2w8X8R.js";
import { b as ma, a as it, o as Wa } from "./index-client-a6RhrZV5.js";
import { r as gn, t as bn, d as Dt, p as Lt, u as wa, a as ka, s as i, c as m, g as e, b as w, e as _, f as s, h as E, i as Ot, j as y, k as F, l as tt, o as D, m as bt, n as ya, q as wt, v as hn, w as fa } from "./main-CpsOgflP.js";
import { k as zr, M as Va } from "./MediaLibrary-BN0eDCFf.js";
import { e as Ct, i as Mt } from "./each-BSTq5T0E.js";
import { p as Re } from "./props-D7WtJMxn.js";
import { R as mn, s as qr, P as yn, G as _n } from "./GalleryDialog-BnCMCNck.js";
import { i as Ga, a as wn } from "./image-policy-dzrPpgfP.js";
function Yr(u, t, o, a, f) {
  var v = () => {
    a(o[u]);
  };
  o.addEventListener(t, v), f ? gn(() => {
    o[u] = f();
  }) : v(), (o === document.body || o === window || o === document) && bn(() => {
    o.removeEventListener(t, v);
  });
}
var kn = d('<small class="svelte-15nd7o5"> </small>'), xn = d('<small class="svelte-15nd7o5">Preview link active</small>'), Sn = d('<p class="form-alert" role="alert"> </p> <button type="button" class="text-link">Refresh publication status</button>', 1), Tn = d('<p class="settings-note" role="status">Loading publication status…</p>'), Cn = d('<p class="form-alert" role="alert"> </p>'), Mr = d('<p class="settings-note" role="status"> </p>'), In = d('<strong class="svelte-15nd7o5"> </strong>'), Pn = d('<p class="danger-text"> </p>'), An = d('<p class="settings-note">A restore paused this schedule. Choose a future date and time to schedule your current draft.</p>'), En = d('<p class="settings-note">This publication needs a new schedule. Check your draft and choose a future date and time.</p>'), Rn = d('<p class="settings-note">The saved version above is due to go live when the publisher next runs.</p>'), Un = d('<p class="settings-note">The saved version above is queued to go live at this time.</p>'), Dn = d('<p class="settings-note">Your draft has newer edits. Replace the schedule to include them.</p>'), Ln = d('<div class="publication-summary svelte-15nd7o5"><span> </span> <!> <p class="svelte-15nd7o5"> <time> </time> </p></div> <!> <!> <!>', 1), On = d('<p class="settings-note">Scheduling saves your draft and queues that version. Later edits stay in your draft.</p>'), jn = d('<button type="button" class="text-link">Cancel schedule</button>'), Nn = d('<button type="button" class="text-link">Revoke link</button>'), Bn = d('<label class="svelte-15nd7o5">Preview link</label><input type="url" readonly="" class="svelte-15nd7o5"/> <p class="microcopy"> </p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small">Copy link</button> <a class="text-link" target="_blank" rel="noopener noreferrer">Open shared preview ↗</a></div> <!>', 1), zn = d('<section id="publication" class="settings-section publication-panel svelte-15nd7o5" aria-label="Publication" tabindex="-1"><details class="svelte-15nd7o5"><summary class="svelte-15nd7o5"><span>Publication</span><!></summary> <!> <!> <!> <!> <label class="svelte-15nd7o5">Publish date and time</label> <input type="datetime-local" class="svelte-15nd7o5"/> <p class="microcopy"> <!></p> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button> <!></div> <div class="publication-sharing svelte-15nd7o5"><h3 class="svelte-15nd7o5">Share a draft preview</h3> <p class="microcopy">A read-only snapshot. Updating the link replaces it and revokes the previous link. Forms are disabled.</p> <label class="svelte-15nd7o5">Link expires after</label> <select class="svelte-15nd7o5"><option>1 day</option><option>7 days</option><option>30 days</option></select> <div class="publication-actions svelte-15nd7o5"><button type="button" class="button button-secondary button-small"> </button><!></div> <!></div></details></section>');
function qn(u, t) {
  const o = Gt();
  Lt(t, !0);
  let a = Re(t, "timezone", 3, "UTC"), f = Re(t, "version", 3, 0), v = Re(t, "changed", 3, !1), g = Re(t, "disabled", 3, !1), P = Re(t, "draftBlocked", 3, !1), N = Re(t, "refresh", 3, 0), H = Re(t, "onbusy", 3, () => {
  }), O = Re(t, "onstate", 3, () => {
  }), Y = y({ schedule: null, preview: null }), R = y(""), ne = y(7), M = y(!1), re = y(!1), ie = y(""), ze = y(""), fe = y(""), j = y(""), J = y(null), L = 0, V = F(() => e(Y).schedule), Ce = F(() => {
    var c;
    return ((c = e(V)) == null ? void 0 : c.status) === "scheduled" && Date.parse(e(V).at) <= Date.now();
  }), De = F(() => {
    var c;
    return e(Ce) ? "Due" : { scheduled: "Scheduled", paused: "Paused", failed: "Failed", processing: "Publishing" }[(c = e(V)) == null ? void 0 : c.status] ?? "Needs attention";
  }), we = F(() => {
    var c, C;
    return e(Ce) || ((c = e(V)) == null ? void 0 : c.status) === "paused" || ((C = e(V)) == null ? void 0 : C.status) === "failed";
  });
  function me(c) {
    if (!c) return "";
    const C = new Intl.DateTimeFormat("en-CA", { timeZone: a(), year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(c)), se = Object.fromEntries(C.map((ge) => [ge.type, ge.value]));
    return se.year + "-" + se.month + "-" + se.day + "T" + se.hour + ":" + se.minute;
  }
  function Le(c) {
    return new Intl.DateTimeFormat(void 0, { timeZone: a(), dateStyle: "medium", timeStyle: "short" }).format(new Date(c));
  }
  function pe(c) {
    var se, ge, ue, $, ut;
    const C = c.schedule;
    ((C == null ? void 0 : C.revision) !== ((se = e(V)) == null ? void 0 : se.revision) || (C == null ? void 0 : C.at) !== ((ge = e(V)) == null ? void 0 : ge.at) || (C == null ? void 0 : C.status) !== ((ue = e(V)) == null ? void 0 : ue.status)) && s(R, Date.parse(C == null ? void 0 : C.at) > Date.now() ? me(C.at) : "", !0), (($ = c.preview) == null ? void 0 : $.url) !== ((ut = e(Y).preview) == null ? void 0 : ut.url) && s(j, ""), s(Y, c), O()(c);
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
  wa(() => (N(), ka(Ie), () => {
    ++L;
  }));
  async function ye() {
    var C, se, ge, ue, $;
    const c = (C = e(Y).preview) == null ? void 0 : C.url;
    if (c)
      try {
        await navigator.clipboard.writeText(c), ((se = e(Y).preview) == null ? void 0 : se.url) === c && s(j, "Preview link copied.");
      } catch {
        if (((ge = e(Y).preview) == null ? void 0 : ge.url) !== c) return;
        s(j, "Copy the selected link."), (ue = e(J)) == null || ue.focus(), ($ = e(J)) == null || $.select();
      }
  }
  async function B(c) {
    var ge;
    const C = c === "schedule" || c === "share";
    if (!e(re) || e(M) || g() || C && P()) return;
    const se = ((ge = e(V)) == null ? void 0 : ge.revision) ?? null;
    s(M, !0), s(fe, ""), s(ze, ""), H()(!0);
    try {
      const ue = C ? { action: c, version: await t.prepare(), at: e(R), days: Number(e(ne)) } : { action: c, version: f() };
      (c === "schedule" || c === "cancel") && (ue.scheduleRevision = se);
      const $ = await t.submit(ue);
      ++L, pe($), s(ze, { schedule: "This saved version is scheduled.", cancel: "Schedule cancelled. Your draft is kept.", share: "Preview link is ready. Anyone with this link can read this saved version.", revoke: "The preview link has been revoked." }[c], !0);
    } catch (ue) {
      ue.scheduleConflict && (++L, pe({ ...e(Y), schedule: ue.schedule })), s(fe, ue.message, !0);
    } finally {
      s(M, !1), H()(!1);
    }
  }
  var z = zn(), X = m(z), Pe = m(X), Ye = i(m(Pe));
  {
    var de = (c) => {
      var C = kn(), se = D(C, !0);
      w(() => _(se, e(De))), l(c, C);
    }, Ve = (c) => {
      var C = xn();
      l(c, C);
    };
    b(Ye, (c) => {
      e(V) ? c(de) : e(Y).preview && c(Ve, 1);
    });
  }
  var p = i(Pe, 2);
  {
    var S = (c) => {
      var C = Sn(), se = tt(C), ge = D(se, !0), ue = i(se, 2);
      w(() => {
        _(ge, e(ie)), ue.disabled = g() || e(M);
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
    var qe = (c) => {
      var C = Mr(), se = D(C, !0);
      w(() => _(se, e(ze))), l(c, C);
    };
    b(Ae, (c) => {
      e(ze) && c(qe);
    });
  }
  var te = i(Ae, 2);
  {
    var Qe = (c) => {
      var C = Ln(), se = tt(C), ge = m(se);
      let ue;
      var $ = D(ge, !0), ut = i(ge, 2);
      {
        var at = (Te) => {
          var We = In(), Nt = D(We, !0);
          w(() => _(Nt, e(V).title)), l(Te, We);
        };
        b(ut, (Te) => {
          e(V).title && Te(at);
        });
      }
      var oe = i(ut, 2), dt = m(oe), At = i(dt), lt = D(At, !0), jt = i(At), kt = i(se, 2);
      {
        var xa = (Te) => {
          var We = Pn(), Nt = D(We, !0);
          w(() => _(Nt, e(V).error)), l(Te, We);
        };
        b(kt, (Te) => {
          e(V).error && Te(xa);
        });
      }
      var Ht = i(kt, 2);
      {
        var ra = (Te) => {
          var We = An();
          l(Te, We);
        }, Et = (Te) => {
          var We = En();
          l(Te, We);
        }, sa = (Te) => {
          var We = Rn();
          l(Te, We);
        }, na = (Te) => {
          var We = Un();
          l(Te, We);
        };
        b(Ht, (Te) => {
          e(V).status === "paused" ? Te(ra) : e(V).status === "failed" ? Te(Et, 1) : e(Ce) ? Te(sa, 2) : Te(na, -1);
        });
      }
      var Wt = i(Ht, 2);
      {
        var Ft = (Te) => {
          var We = Dn();
          l(Te, We);
        };
        b(Wt, (Te) => {
          !e(we) && (v() || f() !== e(V).version) && Te(Ft);
        });
      }
      w((Te) => {
        ue = Rt(ge, 1, "badge", null, ue, { "badge-draft": e(V).status === "paused" || e(V).status === "failed" }), _($, e(De)), _(dt, `Saved version ${e(V).version ?? ""} · `), I(At, "datetime", e(V).at), _(lt, Te), _(jt, ` · ${a() ?? ""}`);
      }, [() => Le(e(V).at)]), l(c, C);
    }, ke = (c) => {
      var C = On();
      l(c, C);
    };
    b(te, (c) => {
      e(V) ? c(Qe) : e(re) && c(ke, 1);
    });
  }
  var je = i(te, 2), be = i(je, 2), K = i(be, 2), Ee = m(K), he = i(Ee);
  {
    var Ne = (c) => {
      var C = Yt("Replacing the schedule saves and queues your current draft.");
      l(c, C);
    };
    b(he, (c) => {
      e(V) && c(Ne);
    });
  }
  var ve = i(K, 2), A = m(ve), le = D(A, !0), xe = i(A, 2);
  {
    var Fe = (c) => {
      var C = jn();
      w(() => C.disabled = g() || e(M)), E("click", C, () => B("cancel")), l(c, C);
    };
    b(xe, (c) => {
      e(V) && c(Fe);
    });
  }
  var Ze = i(ve, 2), ot = i(m(Ze), 4), Ge = i(ot, 2), gt = m(Ge);
  gt.value = gt.__value = 1;
  var It = i(gt);
  It.value = It.__value = 7;
  var Pt = i(It);
  Pt.value = Pt.__value = 30, _a(Ge);
  var He = i(Ge, 2), ht = m(He), h = D(ht, !0), Q = i(ht);
  {
    var Be = (c) => {
      var C = Nn();
      w(() => C.disabled = g() || e(M)), E("click", C, () => B("revoke")), l(c, C);
    };
    b(Q, (c) => {
      e(Y).preview && c(Be);
    });
  }
  var Se = i(He, 2);
  {
    var vt = (c) => {
      var C = Bn(), se = tt(C), ge = i(se);
      it(ge, (lt) => s(J, lt), () => e(J));
      var ue = i(ge, 2), $ = D(ue), ut = i(ue, 2), at = m(ut), oe = i(at, 2), dt = i(ut, 2);
      {
        var At = (lt) => {
          var jt = Mr(), kt = D(jt, !0);
          w(() => _(kt, e(j))), l(lt, jt);
        };
        b(dt, (lt) => {
          e(j) && lt(At);
        });
      }
      w((lt) => {
        I(se, "for", o + "-link"), I(ge, "id", o + "-link"), Ut(ge, e(Y).preview.url), _($, `Expires ${lt ?? ""}.`), at.disabled = g() || e(M), I(oe, "href", e(Y).preview.url);
      }, [() => Le(e(Y).preview.expiresAt)]), E("click", ge, (lt) => lt.currentTarget.select()), E("click", at, ye), l(c, C);
    };
    b(Se, (c) => {
      e(Y).preview && c(vt);
    });
  }
  w(() => {
    I(je, "for", o + "-at"), I(be, "id", o + "-at"), be.disabled = !e(re) || g() || e(M) || P(), _(Ee, `Times use ${a() ?? ""}.`), A.disabled = !e(re) || g() || e(M) || P() || !e(R), _(le, e(we) ? "Reschedule current draft" : e(V) ? "Replace schedule" : "Schedule publication"), I(ot, "for", o + "-days"), I(Ge, "id", o + "-days"), Ge.disabled = !e(re) || g() || e(M) || P(), ht.disabled = !e(re) || g() || e(M) || P(), _(h, e(Y).preview ? "Update preview link" : "Create preview link");
  }), ma(be, () => e(R), (c) => s(R, c)), E("click", A, () => B("schedule")), pn(Ge, () => e(ne), (c) => s(ne, c)), E("click", ht, () => B("share")), l(u, z), Ot();
}
Dt(["click"]);
var Mn = d('<small class="svelte-ljisg"> </small>'), Fn = d('<small class="svelte-ljisg">Review unavailable</small>'), Kn = d('<p role="status" class="svelte-ljisg">Reviewing your saved draft…</p>'), Jn = d('<p class="form-alert svelte-ljisg" role="alert"> </p>'), Vn = d('<p class="svelte-ljisg">The draft has changed since this review. Choose <strong>Review draft</strong> for updated feedback.</p>'), Yn = d('<p class="settings-note svelte-ljisg" role="status"> </p>'), Gn = d('<button type="button" class="text-link svelte-ljisg">Find passage</button> <!>', 1), Hn = d('<li class="svelte-ljisg"><blockquote class="svelte-ljisg"> </blockquote> <p class="svelte-ljisg"> </p> <p class="svelte-ljisg"><strong>Suggestion</strong> </p> <!></li>'), Wn = d('<ol class="svelte-ljisg"></ol>'), Zn = d('<p class="svelte-ljisg"> </p>'), Xn = d("<!> <!>", 1), Qn = d('<details class="draft-review svelte-ljisg"><summary class="svelte-ljisg">Editorial review <!> <!></summary> <!> <!> <!></details>');
function $n(u, t) {
  Lt(t, !0);
  let o = Re(t, "busy", 15, !1), a = y(null), f = y(""), v = y(!1), g = y(!1), P = y(!1), N = y(null), H = F(() => t.version > 0), O = F(() => e(a) && (e(a).version !== t.version || t.changed || e(P)));
  function Y(j, J = null) {
    const L = j == null ? void 0 : j.review;
    if (L === null && J === null) return null;
    if (!Number.isSafeInteger(L == null ? void 0 : L.version) || L.version < 1 || J !== null && L.version !== J || !Array.isArray(L.findings) || !L.findings.every((V) => V && ["quote", "reason", "suggestion"].every((Ce) => typeof V[Ce] == "string")))
      throw new Error("The review service returned unreadable feedback. Please retry.");
    return L;
  }
  wa(() => {
    if (!e(H) || e(g)) return;
    let j = !0;
    return t.request("GET").then((J) => {
      j && !e(g) && s(a, Y(J));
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
    L === "missing" ? s(N, { index: J, text: "This quote could not be matched to a passage in the editor." }, !0) : L === "multiple" && s(N, { index: J, text: "This quote appears in more than one place in the draft." }, !0);
  }
  async function M() {
    if (!o()) {
      o(!0), s(g, !0), s(f, ""), s(N, null), s(v, !0);
      try {
        const j = await t.prepare();
        s(a, Y(await t.request("POST", { version: j }), j)), s(P, !1);
      } catch (j) {
        R(j);
      } finally {
        o(!1);
      }
    }
  }
  var re = { run: M }, ie = ta(), ze = tt(ie);
  {
    var fe = (j) => {
      var J = Qn(), L = m(J), V = i(m(L));
      {
        var Ce = (z) => {
          var X = Mn(), Pe = D(X);
          w(() => _(Pe, `Version ${e(a).version ?? ""}${e(O) ? " · Out of date" : ""}`)), l(z, X);
        };
        b(V, (z) => {
          e(a) && z(Ce);
        });
      }
      var De = i(V, 2);
      {
        var we = (z) => {
          var X = Fn();
          l(z, X);
        };
        b(De, (z) => {
          e(f) && z(we);
        });
      }
      var me = i(L, 2);
      {
        var Le = (z) => {
          var X = Kn();
          l(z, X);
        };
        b(me, (z) => {
          o() && z(Le);
        });
      }
      var pe = i(me, 2);
      {
        var Ie = (z) => {
          var X = Jn(), Pe = D(X, !0);
          w(() => _(Pe, e(f))), l(z, X);
        };
        b(pe, (z) => {
          e(f) && z(Ie);
        });
      }
      var ye = i(pe, 2);
      {
        var B = (z) => {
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
              Ct(x, 21, () => e(a).findings, Mt, (T, Z, Ae) => {
                var qe = Hn(), te = m(qe), Qe = D(te, !0), ke = i(te, 2), je = D(ke, !0), be = i(ke, 2), K = i(m(be)), Ee = i(be, 2);
                {
                  var he = (Ne) => {
                    var ve = Gn(), A = tt(ve), le = i(A, 2);
                    {
                      var xe = (Fe) => {
                        var Ze = Yn(), ot = D(Ze, !0);
                        w(() => _(ot, e(N).text)), l(Fe, Ze);
                      };
                      b(le, (Fe) => {
                        var Ze;
                        ((Ze = e(N)) == null ? void 0 : Ze.index) === Ae && Fe(xe);
                      });
                    }
                    E("click", A, () => ne(e(Z), Ae)), l(Ne, ve);
                  };
                  b(Ee, (Ne) => {
                    !e(O) && !o() && t.locate && Ne(he);
                  });
                }
                w(() => {
                  _(Qe, e(Z).quote), _(je, e(Z).reason), _(K, ` ${e(Z).suggestion ?? ""}`);
                }), l(T, qe);
              }), l(S, x);
            }, p = (S) => {
              var x = Zn(), T = D(x);
              w(() => _(T, `No suggestions for version ${e(a).version ?? ""}.`)), l(S, x);
            };
            b(de, (S) => {
              e(a).findings.length ? S(Ve) : S(p, -1);
            });
          }
          l(z, X);
        };
        b(ye, (z) => {
          e(a) && z(B);
        });
      }
      Yr("open", "toggle", J, (z) => s(v, z), () => e(v)), l(j, J);
    };
    b(ze, (j) => {
      (e(a) || o() || e(f)) && j(fe);
    });
  }
  return l(u, ie), Ot(re);
}
Dt(["click"]);
const ei = /* @__PURE__ */ new Set(["paragraph", "heading", "codeBlock"]);
function qt(u) {
  return u.replace(/^[ \t\n\r\0\v]+|[ \t\n\r\0\v]+$/g, "");
}
function pa(...u) {
  return u.find((t) => typeof t == "string" && t !== "" && t !== "0") ?? "";
}
function ti(u, t) {
  switch (u) {
    case "image":
      return pa(t.caption, t.alt, "[Image]");
    case "gallery":
      return (t.images ?? []).map((o) => pa(o.caption, o.alt, "[Image]")).join(`
`);
    case "file":
      return pa(t.title, t.name, "[PDF document]");
    case "video":
      return pa(t.caption, t.title, "[Video]");
    case "button":
      return qt(t.label);
    case "linkCard":
      return qt(qt(t.title) + `
` + qt(t.description));
    case "embed":
      return qt(t.url) === "" ? "" : qt(t.title);
    default:
      return null;
  }
}
function ai(u, t, o) {
  const a = [], f = [];
  let v = 0;
  function g(O, Y = null, R = 0, ne = R + O.length) {
    if (O === "") return;
    a.push(O);
    const M = v + O.length;
    Y && f.push({ start: v, end: M, field: Y, from: R, to: ne }), v = M;
  }
  for (const [O, Y] of [["title", t], ["excerpt", o]])
    Y !== "" && (v && g(`

`), g(Y, O));
  const P = v > 0;
  P && g(`

`);
  const N = v;
  function H(O, Y) {
    const R = O.type.name;
    if (O.isText || R === "hardBreak") {
      g(O.isText ? O.text : `
`, "body", Y);
      return;
    }
    const ne = ti(R, O.attrs);
    if (ne !== null) {
      g(ne, "node", Y, Y + O.nodeSize);
      return;
    }
    O.forEach((M, re, ie) => {
      ie && !ei.has(R) && g(`
`), H(M, Y + 1 + re);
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
  if (t.length > 1200 || !qt(t)) return { status: "missing" };
  const { text: f, spans: v } = ai(u, o, a);
  let g = f.indexOf(t);
  if (g === -1 && t.includes("\r") && (t = t.replace(/\r\n?/g, `
`), g = f.indexOf(t)), g === -1) return { status: "missing" };
  if (f.indexOf(t, g + 1) !== -1) return { status: "multiple" };
  const P = ri(v, g, g + t.length);
  return P ? { status: "found", passage: P } : { status: "missing" };
}
var Fr = d('<p class="form-alert" role="alert"> </p>'), ni = d("<option> </option>"), ii = d('<a class="text-link" target="_blank" rel="noopener noreferrer">Arrange series ↗</a>'), oi = d('<section class="settings-section" aria-label="Reading settings"><p class="eyebrow">Reading</p> <!> <label>Post series</label> <select><option>No series</option><!></select> <div class="series-field-actions svelte-z9265a"><button type="button" class="text-link">Create series</button><button type="button" class="text-link">Refresh list</button><!></div> <p class="microcopy">One ordered series per post. Series membership changes when you publish this post.</p> <label class="page-display-option"><input type="checkbox"/><span>Show table of contents</span></label> <p class="microcopy">Built from section headings when the post has at least two. Visitors can collapse it.</p></section> <dialog class="post-series-dialog svelte-z9265a" aria-label="Create a post series"><form><h2 class="svelte-z9265a">Create a series</h2><p class="microcopy">Create the name now. Add the introduction and arrange its posts in Series.</p> <!> <label>Series title</label><input required="" maxlength="100"/> <div class="series-field-actions svelte-z9265a"><button class="button button-small" type="submit"> </button><button class="button button-secondary button-small" type="button">Cancel</button></div></form></dialog>', 1);
function li(u, t) {
  const o = Gt();
  Lt(t, !0);
  let a = Re(t, "value", 19, () => ({})), f = Re(t, "options", 19, () => []), v = Re(t, "disabled", 3, !1), g = Re(t, "onbusy", 3, () => {
  }), P = y(bt(ka(() => f()))), N = y(""), H = y(""), O = y(!1), Y = y(void 0);
  const R = (T) => t.onchange({ seriesId: a().seriesId ?? null, showToc: a().showToc ?? !1, ...T });
  async function ne() {
    s(H, "");
    try {
      s(P, (await t.request("GET")).items, !0);
    } catch (T) {
      s(H, T.message, !0);
    }
  }
  async function M(T) {
    if (T.preventDefault(), !(e(O) || v())) {
      s(O, !0), g()(!0), s(H, "");
      try {
        const Z = await t.request("POST", { title: e(N) });
        s(P, [...e(P), Z].sort((Ae, qe) => Ae.title.localeCompare(qe.title)), !0), R({ seriesId: Z.id }), s(N, ""), e(Y).close();
      } catch (Z) {
        s(H, Z.message, !0);
      } finally {
        s(O, !1), g()(!1);
      }
    }
  }
  var re = oi(), ie = tt(re), ze = i(m(ie), 2);
  {
    var fe = (T) => {
      var Z = Fr(), Ae = D(Z, !0);
      w(() => _(Ae, e(H))), l(T, Z);
    };
    b(ze, (T) => {
      var Z;
      e(H) && !((Z = e(Y)) != null && Z.open) && T(fe);
    });
  }
  var j = i(ze, 2), J = i(j, 2), L = m(J);
  L.value = L.__value = "";
  var V = i(L);
  Ct(V, 17, () => e(P), Mt, (T, Z) => {
    var Ae = ni(), qe = D(Ae, !0), te = {};
    w(() => {
      _(qe, e(Z).title), te !== (te = e(Z).id) && (Ae.value = (Ae.__value = te) ?? "");
    }), l(T, Ae);
  });
  var Ce;
  _a(J);
  var De = i(J, 2), we = m(De), me = i(we), Le = i(me);
  {
    var pe = (T) => {
      var Z = ii();
      w(() => I(Z, "href", t.manageUrl)), l(T, Z);
    };
    b(Le, (T) => {
      t.manageUrl && T(pe);
    });
  }
  var Ie = i(De, 4), ye = m(Ie), B = i(ie, 2), z = m(B), X = i(m(z), 3);
  {
    var Pe = (T) => {
      var Z = Fr(), Ae = D(Z, !0);
      w(() => _(Ae, e(H))), l(T, Z);
    };
    b(X, (T) => {
      e(H) && T(Pe);
    });
  }
  var Ye = i(X, 2), de = i(Ye), Ve = i(de, 2), p = m(Ve), S = D(p, !0), x = i(p);
  it(B, (T) => s(Y, T), () => e(Y)), w((T) => {
    I(j, "for", o + "-series"), I(J, "id", o + "-series"), J.disabled = v(), Ce !== (Ce = a().seriesId ?? "") && (J.value = (J.__value = Ce) ?? "", Ha(J, Ce)), we.disabled = v(), me.disabled = v(), aa(ye, a().showToc ?? !1), ye.disabled = v(), I(Ye, "for", o + "-new-title"), I(de, "id", o + "-new-title"), de.disabled = e(O), p.disabled = T, _(S, e(O) ? "Creating…" : "Create and select"), x.disabled = e(O);
  }, [() => e(O) || !e(N).trim()]), E("change", J, (T) => R({ seriesId: T.currentTarget.value || null })), E("click", we, () => {
    s(H, ""), e(Y).showModal();
  }), E("click", me, ne), E("change", ye, (T) => R({ showToc: T.currentTarget.checked })), ya("cancel", B, (T) => {
    e(O) && T.preventDefault();
  }), ya("submit", z, M), ma(de, () => e(N), (T) => s(N, T)), E("click", x, () => e(Y).close()), l(u, re), Ot();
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
  const N = o + "-tags", H = o + "-choices", O = o + "-help", Y = o + "-error";
  let R, ne, M = y(""), re = y(!1), ie = y(0), ze = y([]), fe = y(!1), j = y(!1), J = y(""), L = !1, V = 0, Ce = 0, De, we, me;
  const Le = (h) => h.trim().replace(/\s+/gu, " "), pe = (h) => Le(h).toLowerCase(), Ie = F(() => f().length >= 50), ye = F(() => v() || e(Ie)), B = F(() => [...new Map([...a(), ...e(ze)].filter((h) => (h == null ? void 0 : h.type) === "tag" && typeof h.id == "string" && typeof h.name == "string").map((h) => [h.id, h])).values()]), z = F(() => f().map((h) => e(B).find((Q) => Q.id === h)).filter(Boolean)), X = F(() => e(B).find((h) => pe(h.name) === pe(e(M)))), Pe = F(() => e(B).filter((h) => !f().includes(h.id) && pe(h.name).includes(pe(e(M)))).sort((h, Q) => pe(h.name) === pe(e(M)) ? -1 : pe(Q.name) === pe(e(M)) ? 1 : h.name.localeCompare(Q.name)).slice(0, 10)), Ye = F(() => !!P() && !!Le(e(M)) && [...Le(e(M))].length <= 100 && !e(X) && !e(fe)), de = F(() => [...e(Pe).map((h) => ({ term: h })), ...e(Ye) ? [{ create: !0 }] : []]), Ve = F(() => e(re) && !e(ye) && !e(j) && e(de).length > 0), p = F(() => e(Ve) && e(de)[e(ie)] ? H + "-" + e(ie) : void 0);
  function S() {
    clearTimeout(De), ++V, we == null || we.abort(), we = null, s(fe, !1);
  }
  function x() {
    s(re, !1), s(ie, 0), S();
  }
  function T() {
    if (S(), !g() || e(ye) || e(j) || !L) return;
    const h = V, Q = Le(e(M)), Be = new AbortController();
    we = Be, s(fe, !0), De = setTimeout(async () => {
      try {
        const Se = await g()(Q, { signal: Be.signal });
        if (!L || h !== V || v() || e(Ie) || Be.signal.aborted) return;
        s(ze, Array.isArray(Se) ? Se : []), s(ie, 0);
      } catch (Se) {
        L && h === V && !Be.signal.aborted && s(J, Se.message || "Could not find tags. Try again.", !0);
      } finally {
        L && h === V && s(fe, !1);
      }
    }, 200);
  }
  function Z(h) {
    s(M, h, !0), s(re, !0), s(ie, 0), s(J, ""), s(ze, []), T();
  }
  function Ae() {
    e(ye) || e(j) || (s(re, !0), s(ie, 0), T());
  }
  async function qe(h) {
    !L || e(ye) || e(j) || f().includes(h.id) || (t.onadd(h), s(M, ""), s(J, ""), x(), await wt(), L && !v() && !e(Ie) && (R != null && R.contains(document.activeElement)) && (ne == null || ne.focus()));
  }
  async function te() {
    if (!L || e(ye) || e(j) || !e(Ye)) return;
    const h = Le(e(M)), Q = ++Ce, Be = new AbortController();
    me = Be, s(j, !0), s(J, ""), x();
    try {
      const Se = await P()(h, { signal: Be.signal });
      if (!L || Q !== Ce || v() || e(Ie) || Be.signal.aborted) return;
      if (!Se || Se.type !== "tag" || typeof Se.id != "string" || typeof Se.name != "string") throw new Error("The server returned an invalid tag. Try again.");
      f().includes(Se.id) || t.onadd(Se), s(M, "");
    } catch (Se) {
      L && Q === Ce && !Be.signal.aborted && (s(J, Se.message || "Could not create this tag. Try again.", !0), s(re, !!(R != null && R.contains(document.activeElement))));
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
    Q != null && Q.term ? qe(Q.term) : Q != null && Q.create && te();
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
  wa(() => {
    e(ye) && (x(), ++Ce, me == null || me.abort(), me = null, s(j, !1));
  }), Wa(() => (L = !0, () => {
    L = !1, S(), ++Ce, me == null || me.abort();
  }));
  var K = _i(), Ee = m(K), he = i(Ee, 2);
  {
    var Ne = (h) => {
      var Q = di();
      Ct(Q, 21, () => e(z), (Be) => Be.id, (Be, Se) => {
        var vt = ui(), c = m(vt), C = D(c, !0), se = i(c);
        w(() => {
          _(C, e(Se).name), se.disabled = v(), I(se, "aria-label", "Remove tag " + e(Se).name);
        }), E("click", se, () => Qe(e(Se).id)), l(Be, vt);
      }), l(h, Q);
    };
    b(he, (h) => {
      e(z).length && h(Ne);
    });
  }
  var ve = i(he, 2), A = m(ve);
  it(A, (h) => ne = h, () => ne);
  var le = i(A, 2);
  {
    var xe = (h) => {
      var Q = gi();
      Ct(Q, 21, () => e(de), Mt, (Be, Se, vt) => {
        var c = pi();
        let C;
        var se = m(c);
        let ge;
        var ue = m(se);
        {
          var $ = (at) => {
            var oe = vi(), dt = tt(oe), At = D(dt);
            w((lt) => _(At, `Create tag “${lt ?? ""}”`), [() => Le(e(M))]), l(at, oe);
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
        }), E("pointerdown", se, (at) => at.preventDefault()), E("click", se, () => ke(vt)), l(Be, c);
      }), w(() => I(Q, "id", H)), l(h, Q);
    };
    b(le, (h) => {
      e(Ve) && h(xe);
    });
  }
  var Fe = i(ve, 2), Ze = D(Fe, !0), ot = i(Fe, 2);
  {
    var Ge = (h) => {
      var Q = bi();
      l(h, Q);
    }, gt = (h) => {
      var Q = hi();
      l(h, Q);
    }, It = (h) => {
      var Q = mi(), Be = D(Q, !0);
      w((Se) => _(Be, Se), [() => e(X) && f().includes(e(X).id) ? "This tag is already selected." : "No matching tags."]), l(h, Q);
    }, Pt = F(() => e(re) && !e(de).length && Le(e(M)));
    b(ot, (h) => {
      e(j) ? h(Ge) : e(fe) ? h(gt, 1) : e(Pt) && h(It, 2);
    });
  }
  var He = i(ot, 2);
  {
    var ht = (h) => {
      var Q = yi(), Be = D(Q, !0);
      w(() => {
        I(Q, "id", Y), _(Be, e(J));
      }), l(h, Q);
    };
    b(He, (h) => {
      e(J) && h(ht);
    });
  }
  it(K, (h) => R = h, () => R), w(() => {
    I(Ee, "for", N), I(A, "id", N), I(A, "aria-expanded", e(Ve)), I(A, "aria-controls", H), I(A, "aria-activedescendant", e(p)), I(A, "aria-describedby", O + (e(J) ? " " + Y : "")), Ut(A, e(M)), A.disabled = e(ye), A.readOnly = e(j), I(A, "aria-busy", e(j) || e(fe)), I(Fe, "id", O), _(Ze, e(Ie) ? "Remove a topic to add another. Up to 50 topics per post." : "Choose a tag or type a new name. Press Enter to add it.");
  }), E("focusout", K, be), ya("focus", A, Ae), E("input", A, (h) => Z(h.currentTarget.value)), E("keydown", A, je), l(u, K), Ot();
}
Dt(["focusout", "click", "input", "keydown", "pointerdown"]);
var ki = d('<label class="page-display-option"><input type="checkbox"/><span> </span></label>'), xi = d('<p class="microcopy">No categories yet. Create them in the workspace.</p>'), Si = d('<div class="page-display-option"><span> </span><button class="text-link danger-text" type="button">Remove</button></div>'), Ti = d('<fieldset><legend>Unavailable topics</legend> <p class="microcopy">These topics no longer exist. Remove them before saving.</p> <!></fieldset>'), Ci = d('<p class="microcopy" role="status"> </p>'), Ii = d('<section class="settings-section taxonomy-settings"><p class="eyebrow">Organize</p> <fieldset><legend>Categories</legend> <!></fieldset> <!> <!> <!></section>'), Pi = d('<img class="featured-image-preview"/>'), Ai = d('<button class="text-link danger-text" type="button">Remove sharing image</button>'), Ei = d('<!> <section class="settings-section seo-settings"><details><summary>Search &amp; sharing</summary> <div class="metadata-fields"><p class="microcopy">Leave these empty to use the document title and summary.</p> <label>Search title</label><input maxlength="200"/> <label>Search description</label><textarea rows="3" maxlength="500"></textarea> <div class="search-result-preview" aria-label="Search result preview"><strong> </strong><p> </p></div> <label>Sharing title</label><input maxlength="200"/> <label>Sharing description</label><textarea rows="3" maxlength="500"></textarea> <p class="metadata-label">Sharing image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Posts use their featured image when no sharing image is selected.</p> <label class="page-display-option"><input type="checkbox"/><span>Hide from search engines</span></label> <p class="microcopy">Adds noindex and excludes this document from the sitemap. This does not make it private.</p></div></details></section>', 1);
function Ri(u, t) {
  const o = Gt();
  Lt(t, !0);
  let a = Re(t, "taxonomyIds", 19, () => []), f = Re(t, "terms", 19, () => []), v = Re(t, "excerpt", 3, ""), g = Re(t, "onTagSearch", 3, null), P = Re(t, "onTagCreate", 3, null), N = Re(t, "onterms", 3, () => {
  });
  const H = F(() => a().filter((x) => !f().some((T) => T.id === x)));
  function O(x, T) {
    t.onchange({ seo: { ...t.seo, [x]: T } });
  }
  function Y(x, T) {
    const Z = T.currentTarget;
    if (t.locked || Z.checked && (a().includes(x) || a().length >= 50)) {
      Z.checked = a().includes(x);
      return;
    }
    t.onchange({ taxonomyIds: Z.checked ? [...a(), x] : a().filter((Ae) => Ae !== x) });
  }
  var R = Ei(), ne = tt(R);
  {
    var M = (x) => {
      var T = Ii(), Z = i(m(T), 2), Ae = i(m(Z), 2);
      Ct(Ae, 17, () => f().filter((be) => be.type === "category"), Mt, (be, K) => {
        var Ee = ki(), he = m(Ee), Ne = i(he), ve = D(Ne, !0);
        w((A, le) => {
          aa(he, A), he.disabled = le, _(ve, e(K).name);
        }, [() => a().includes(e(K).id), () => !a().includes(e(K).id) && a().length >= 50]), E("change", he, (A) => Y(e(K).id, A)), l(be, Ee);
      }, (be) => {
        var K = xi();
        l(be, K);
      });
      var qe = i(Z, 2);
      {
        let be = F(() => f().filter((K) => K.type === "tag"));
        wi(qe, { get terms() {
          return e(be);
        }, get selectedIds() {
          return a();
        }, get disabled() {
          return t.locked;
        }, get onsearch() {
          return g();
        }, get oncreate() {
          return P();
        }, onadd: (K) => {
          t.locked || a().includes(K.id) || a().length >= 50 || (N()([K]), t.onchange({ taxonomyIds: [...a(), K.id] }));
        }, onremove: (K) => {
          t.locked || t.onchange({ taxonomyIds: a().filter((Ee) => Ee !== K) });
        } });
      }
      var te = i(qe, 2);
      {
        var Qe = (be) => {
          var K = Ti(), Ee = i(m(K), 4);
          Ct(Ee, 17, () => e(H), Mt, (he, Ne) => {
            var ve = Si(), A = m(ve), le = D(A), xe = i(A);
            w((Fe, Ze) => {
              _(le, `Topic ${Fe ?? ""}`), xe.disabled = t.locked, I(xe, "aria-label", Ze);
            }, [() => e(Ne).slice(0, 8), () => "Remove unavailable topic " + e(Ne).slice(0, 8)]), E("click", xe, () => t.onchange({ taxonomyIds: a().filter((Fe) => Fe !== e(Ne)) })), l(he, ve);
          }), w(() => K.disabled = t.locked), l(be, K);
        };
        b(te, (be) => {
          e(H).length && be(Qe);
        });
      }
      var ke = i(te, 2);
      {
        var je = (be) => {
          var K = Ci(), Ee = D(K);
          w(() => _(Ee, `${a().length ?? ""} terms selected. ${a().length > 50 ? "Choose up to 50 before saving." : "Remove one to choose another."}`)), l(be, K);
        };
        b(ke, (be) => {
          a().length >= 50 && be(je);
        });
      }
      w(() => Z.disabled = t.locked), l(x, T);
    };
    b(ne, (x) => {
      t.isPost && x(M);
    });
  }
  var re = i(ne, 2), ie = m(re), ze = i(m(ie), 2), fe = i(m(ze), 2), j = i(fe), J = i(j, 2), L = i(J), V = i(L, 2), Ce = m(V), De = D(Ce, !0), we = i(Ce), me = D(we, !0), Le = i(V, 2), pe = i(Le), Ie = i(pe, 2), ye = i(Ie), B = i(ye, 4);
  {
    var z = (x) => {
      var T = Pi();
      w(() => {
        I(T, "src", t.seo.socialImage.src), I(T, "alt", t.seo.socialImage.alt || "");
      }), l(x, T);
    };
    b(B, (x) => {
      t.seo.socialImage && x(z);
    });
  }
  var X = i(B, 2), Pe = m(X), Ye = D(Pe, !0), de = i(Pe);
  {
    var Ve = (x) => {
      var T = Ai();
      w(() => T.disabled = t.locked), E("click", T, () => O("socialImage", null)), l(x, T);
    };
    b(de, (x) => {
      t.seo.socialImage && x(Ve);
    });
  }
  var p = i(X, 4), S = m(p);
  w(() => {
    I(fe, "for", o + "-seo-title"), I(j, "id", o + "-seo-title"), Ut(j, t.seo.title), j.disabled = t.locked, I(J, "for", o + "-description"), I(L, "id", o + "-description"), Ut(L, t.seo.description), L.disabled = t.locked, _(De, t.seo.title || t.title || "Untitled"), _(me, t.seo.description || v() || "Your page summary will appear here."), I(Le, "for", o + "-social-title"), I(pe, "id", o + "-social-title"), Ut(pe, t.seo.socialTitle), pe.disabled = t.locked, I(Ie, "for", o + "-social-description"), I(ye, "id", o + "-social-description"), Ut(ye, t.seo.socialDescription), ye.disabled = t.locked, Pe.disabled = t.locked, _(Ye, t.seo.socialImage ? "Change sharing image" : "Choose sharing image"), aa(S, t.seo.noIndex), S.disabled = t.locked;
  }), E("input", j, (x) => O("title", x.currentTarget.value)), E("input", L, (x) => O("description", x.currentTarget.value)), E("input", pe, (x) => O("socialTitle", x.currentTarget.value)), E("input", ye, (x) => O("socialDescription", x.currentTarget.value)), E("click", Pe, function(...x) {
    var T;
    (T = t.onimage) == null || T.apply(this, x);
  }), E("change", S, (x) => O("noIndex", x.currentTarget.checked)), l(u, R), Ot();
}
Dt(["change", "click", "input"]);
const Gr = /^[a-z][a-zA-Z0-9]{0,39}$/;
function pt(u) {
  if (!u || typeof u != "object" || Array.isArray(u)) return [];
  if (Object.hasOwn(u, "areas")) {
    if (Object.keys(u).length !== 1 || !u.areas || typeof u.areas != "object" || Array.isArray(u.areas) || Object.keys(u.areas).length > 8) return [];
    const t = {};
    for (const o of Object.keys(u.areas).sort()) {
      const a = Kr(u.areas[o]);
      if (!Gr.test(o) || !a || a.area !== o) return [];
      t[o] = a;
    }
    return Object.keys(t).length ? { areas: t } : [];
  }
  return Kr(u) || [];
}
function Kr(u) {
  if (!u || typeof u != "object" || Array.isArray(u)) return null;
  const t = u.mode;
  if (t === "default" || !["none", "variation"].includes(t) || typeof u.theme != "string" || u.theme.length > 40 || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(u.theme) || typeof u.area != "string" || !Gr.test(u.area)) return null;
  const o = t === "variation" ? ["mode", "theme", "area", "variationId"] : ["mode", "theme", "area"];
  if (Object.keys(u).some((f) => !o.includes(f))) return null;
  const a = { mode: t, theme: u.theme, area: u.area };
  if (t === "variation") {
    if (typeof u.variationId != "string" || !/^[a-f0-9]{32}$/.test(u.variationId)) return null;
    a.variationId = u.variationId;
  }
  return a;
}
function Hr(u, t, o = !1) {
  const a = pt(u);
  if (Array.isArray(a)) return [];
  const f = [t.area, ...t.aliases || []];
  if (a.areas) {
    const v = f.find((g) => Object.hasOwn(a.areas, g));
    return v ? a.areas[v] : [];
  }
  return f.includes(a.area) || o ? a : [];
}
function Ui(u, t, o, a = !1) {
  const f = pt(u), v = pt(o);
  if (!a && !f.areas) return v;
  const g = Array.isArray(f) ? {} : f.areas ? { ...f.areas } : { [f.area]: f };
  for (const P of [t.area, ...t.aliases || []]) delete g[P];
  if (!Array.isArray(v)) {
    if (Object.keys(g).length >= 8) throw new RangeError("Remove unavailable overrides before adding another sidebar exception.");
    g[t.area] = { ...v, area: t.area };
  }
  return pt({ areas: g });
}
function Di(u, t) {
  const o = pt(u);
  if (!o.areas) return [];
  const a = t.flatMap((f) => [f.area, ...f.aliases || []]);
  return Object.keys(o.areas).filter((f) => !a.includes(f));
}
function Wr(u, t = {}) {
  const o = pt(u);
  return Array.isArray(o) ? "default" : o.areas ? Wr(Hr(o, t), t) : !t.supported || o.theme !== t.theme || ![t.area, ...t.aliases || []].includes(o.area) ? "unavailable" : o.mode === "none" ? t.allowNone ? "none" : "unavailable" : t.allowVariations && (t.variations || []).some((a) => a.id === o.variationId) ? o.variationId : "unavailable";
}
var Li = d('<h3 class="svelte-v8xtk7"> </h3>'), Oi = d('<span class="sidebar-override-badge svelte-v8xtk7"> </span>'), ji = d('<option disabled="">Saved choice unavailable</option>'), Ni = d("<option>No sidebar</option>"), Bi = d("<option> </option>"), zi = d(`<p class="sidebar-choice-warning svelte-v8xtk7" role="status">The saved sidebar choice is unavailable in this theme. The website follows the site default.
                        Choose another option or reset this page.</p>`), qi = d('<button class="text-link sidebar-choice-reset svelte-v8xtk7" type="button"> </button>'), Mi = d('<p class="microcopy"> </p>'), Fi = d('<details class="sidebar-override svelte-v8xtk7"><summary class="svelte-v8xtk7"> <!></summary> <div class="sidebar-override-fields svelte-v8xtk7"><label> </label> <select class="svelte-v8xtk7"><option>Follow site default</option><!><!><!></select> <!> <p class="microcopy">An exception changes this page when published. Shared sidebars are still edited in Appearance.</p> <!> <!></div></details>'), Ki = d('<p class="microcopy">This theme uses its own layout and does not offer page sidebar overrides.</p>'), Ji = d('<div class="sidebar-region svelte-v8xtk7"><!> <div class="sidebar-inheritance svelte-v8xtk7"><span class="sidebar-inheritance-label svelte-v8xtk7"> </span> <strong class="svelte-v8xtk7"> </strong> <p class="microcopy svelte-v8xtk7"><!></p></div> <!></div>');
function Vi(u, t) {
  const o = Gt();
  Lt(t, !0);
  let a = Re(t, "value", 19, () => []), f = Re(t, "locked", 3, !1), v = Re(t, "loading", 3, !1), g = Re(t, "multiple", 3, !1);
  const P = o + "-sidebar", N = F(() => Wr(a(), t.options)), H = F(() => t.options.inheritedLabel || "Theme layout"), O = F(() => t.options.contextLabel || "Pages");
  let Y = F(() => e(N) !== "default"), R = y(void 0);
  function ne(B) {
    if (f() || v()) return;
    const z = B.currentTarget.value;
    if (z === "default") {
      M();
      return;
    }
    if (!t.options.supported) return;
    let X;
    if (z === "none" && t.options.allowNone) X = { mode: "none", theme: t.options.theme, area: t.options.area };
    else {
      const Pe = (t.options.variations || []).find((Ye) => Ye.id === z);
      t.options.allowVariations && Pe && (X = pt(Pe.choice));
    }
    (!X || t.onchange(X) === !1) && (B.currentTarget.value = e(N));
  }
  async function M() {
    var B;
    f() || v() || (t.onchange([]), s(Y, !1), await wt(), (B = e(R)) == null || B.focus());
  }
  var re = Ji(), ie = m(re);
  {
    var ze = (B) => {
      var z = Li(), X = D(z, !0);
      w(() => _(X, t.options.label || "Sidebar")), l(B, z);
    };
    b(ie, (B) => {
      g() && B(ze);
    });
  }
  var fe = i(ie, 2), j = m(fe), J = D(j, !0), L = i(j, 2), V = D(L, !0), Ce = i(L, 2), De = m(Ce);
  {
    var we = (B) => {
      var z = Yt();
      w((X) => _(z, `Follows the ${X ?? ""} default in Appearance. Published sidebar
                changes apply automatically.`), [() => e(O).toLowerCase()]), l(B, z);
    }, me = (B) => {
      var z = Yt(`The saved page override is unavailable,
                so this page follows the site default.`);
      l(B, z);
    }, Le = (B) => {
      var z = Yt();
      w((X) => _(z, `The default for ${X ?? ""} is managed in Appearance.
                This page uses an override below.`), [() => e(O).toLowerCase()]), l(B, z);
    };
    b(De, (B) => {
      e(N) === "default" ? B(we) : e(N) === "unavailable" ? B(me, 1) : B(Le, -1);
    });
  }
  var pe = i(fe, 2);
  {
    var Ie = (B) => {
      var z = Fi(), X = m(z), Pe = m(X), Ye = i(Pe);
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
      var Ve = i(X, 2), p = m(Ve), S = D(p, !0), x = i(p, 2), T = m(x);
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
      var qe = i(Z);
      {
        var te = (A) => {
          var le = Ni();
          le.value = le.__value = "none", l(A, le);
        };
        b(qe, (A) => {
          t.options.supported && t.options.allowNone && A(te);
        });
      }
      var Qe = i(qe);
      {
        var ke = (A) => {
          var le = ta(), xe = tt(le);
          Ct(xe, 17, () => t.options.variations || [], Mt, (Fe, Ze) => {
            var ot = Bi(), Ge = D(ot, !0), gt = {};
            w(() => {
              _(Ge, e(Ze).name), gt !== (gt = e(Ze).id) && (ot.value = (ot.__value = gt) ?? "");
            }), l(Fe, ot);
          }), l(A, le);
        };
        b(Qe, (A) => {
          t.options.supported && t.options.allowVariations && A(ke);
        });
      }
      var je;
      _a(x);
      var be = i(x, 2);
      {
        var K = (A) => {
          var le = zi();
          l(A, le);
        };
        b(be, (A) => {
          e(N) === "unavailable" && A(K);
        });
      }
      var Ee = i(be, 4);
      {
        var he = (A) => {
          var le = qi(), xe = D(le, !0);
          w(() => {
            le.disabled = f() || v(), _(xe, g() ? "Reset this sidebar" : "Reset to site default");
          }), E("click", le, M), l(A, le);
        };
        b(Ee, (A) => {
          e(N) !== "default" && A(he);
        });
      }
      var Ne = i(Ee, 2);
      {
        var ve = (A) => {
          var le = Mi(), xe = D(le);
          w(() => _(xe, `No reusable sidebars have been published for this ${g() ? "region" : "theme"} yet.`)), l(A, le);
        };
        b(Ne, (A) => {
          t.options.supported && t.options.allowVariations && !(t.options.variations || []).length && A(ve);
        });
      }
      w(() => {
        _(Pe, g() ? "Override this sidebar" : "Override for this page"), I(p, "for", P), _(S, g() ? t.options.label : "This page's sidebar"), I(x, "id", P), x.disabled = f() || v(), je !== (je = e(N)) && (x.value = (x.__value = je) ?? "", Ha(x, je));
      }), E("change", x, ne), Yr("open", "toggle", z, (A) => s(Y, A), () => e(Y)), l(B, z);
    }, ye = (B) => {
      var z = Ki();
      l(B, z);
    };
    b(pe, (B) => {
      t.options.supported || e(N) !== "default" ? B(Ie) : B(ye, -1);
    });
  }
  w(() => {
    I(re, "data-sidebar-region", t.options.area || "default"), _(J, e(N) === "default" ? g() ? "Site default" : "Sidebar" : "Site default sidebar"), _(V, e(H));
  }), l(u, re), Ot();
}
Dt(["change", "click"]);
var Yi = d(`<div class="sidebar-choice-warning svelte-1pfn81n" role="status"><p class="svelte-1pfn81n">This page also has saved overrides for regions no longer offered by this theme. They are kept until you
                remove them.</p><button class="text-link svelte-1pfn81n" type="button">Remove unavailable overrides</button></div>`), Gi = d('<button class="text-link sidebar-choice-reset-all svelte-1pfn81n" type="button">Reset all sidebars to site defaults</button>'), Hi = d('<a class="text-link svelte-1pfn81n" target="_blank" rel="noopener noreferrer">Manage site sidebars <span aria-hidden="true">&#8599;</span></a>'), Wi = d('<button class="text-link svelte-1pfn81n" type="button"> </button>'), Zi = d('<p class="sidebar-choice-warning svelte-1pfn81n" role="alert"> </p>'), Xi = d('<section class="settings-section sidebar-selection svelte-1pfn81n"><p class="eyebrow">Site layout</p> <!> <!> <div class="sidebar-choice-actions svelte-1pfn81n"><!> <!> <!></div> <!></section>');
function Qi(u, t) {
  Lt(t, !0);
  let o = Re(t, "value", 19, () => []), a = Re(t, "locked", 3, !1), f = y(void 0), v = y(ka(() => t.options));
  const g = F(() => {
    var p;
    return (p = e(v).regions) != null && p.length ? e(v).regions : [e(v)];
  }), P = F(() => e(g).length > 1), N = F(() => Di(o(), e(g))), H = F(() => pt(o())), O = F(() => !Array.isArray(e(H))), Y = F(() => e(O) && !e(H).areas && !e(g).some((p) => [p.area, ...p.aliases || []].includes(e(H).area)));
  let R = y(!1), ne = y(""), M = !1, re = 0, ie = null, ze;
  function fe(p, S) {
    if (a() || e(R)) return !1;
    try {
      const x = e(Y) && p === e(g)[0] ? [] : o(), T = Ui(x, p, S, e(P));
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
    s(ne, ""), t.onchange(pt({ areas: p })), j();
  }
  function V(p) {
    return p && typeof p == "object" && !Array.isArray(p) && typeof p.supported == "boolean" && typeof p.theme == "string" && (p.area === null || typeof p.area == "string") && (p.label === void 0 || typeof p.label == "string") && (p.aliases === void 0 || Array.isArray(p.aliases) && p.aliases.every((S) => typeof S == "string")) && (p.contextLabel === void 0 || typeof p.contextLabel == "string") && (p.inheritedLabel === void 0 || typeof p.inheritedLabel == "string") && (p.inheritedMode === void 0 || ["theme", "none", "area", "variation"].includes(p.inheritedMode)) && typeof p.allowNone == "boolean" && typeof p.allowVariations == "boolean" && Array.isArray(p.variations) && p.variations.every((S) => S && typeof S == "object" && !Array.isArray(S) && typeof S.id == "string" && /^[a-f0-9]{32}$/.test(S.id) && typeof S.name == "string" && pt(S.choice).variationId === S.id && S.choice.theme === p.theme && [p.area, ...p.aliases || []].includes(S.choice.area));
  }
  function Ce(p) {
    return V(p) && (p.manageUrl === null || p.manageUrl === void 0 || typeof p.manageUrl == "string") && typeof p.refreshUrl == "string" && (p.regions === void 0 || Array.isArray(p.regions) && p.regions.length <= 8 && p.regions.every((S) => V(S) && S.theme === p.theme && typeof S.area == "string" && /^[a-z][a-zA-Z0-9]{0,39}$/.test(S.area)) && new Set(p.regions.map((S) => S.area)).size === p.regions.length);
  }
  async function De() {
    if (!M || a() || e(R) || !e(v).refreshUrl) return;
    const p = ++re;
    ie = new AbortController();
    const S = ie;
    s(R, !0), s(ne, ""), ze = setTimeout(() => S.abort(), 1e4);
    try {
      if (new URL(e(v).refreshUrl, window.location.href).origin !== window.location.origin) throw new Error("Sidebar choices must be refreshed from this site.");
      const T = await fetch(e(v).refreshUrl, { credentials: "same-origin", headers: { Accept: "application/json" }, signal: S.signal }), Z = await T.json().catch(() => null);
      if (!M || p !== re) return;
      if (!T.ok || T.redirected) throw new Error("Sidebar choices could not be refreshed. Check your session and try again.");
      if (!Ce(Z)) throw new Error("Sidebar choices could not be read. Try refreshing them again.");
      s(v, Z);
    } catch (x) {
      M && p === re && s(ne, x.name === "AbortError" ? "Refreshing sidebar choices took too long. Try again." : x.message || "Sidebar choices could not be refreshed. Try again.", !0);
    } finally {
      clearTimeout(ze), M && p === re && (s(R, !1), ie = null);
    }
  }
  Wa(() => {
    M = !0;
    const p = () => {
      De();
    };
    return window.addEventListener("focus", p), () => {
      M = !1, ++re, clearTimeout(ze), ie == null || ie.abort(), window.removeEventListener("focus", p);
    };
  });
  var we = Xi(), me = i(m(we), 2);
  Ct(me, 19, () => e(g), (p) => p.area || "default", (p, S, x) => {
    {
      let T = F(() => Hr(o(), e(S), e(x) === 0 && e(Y)));
      Vi(p, { get value() {
        return e(T);
      }, get options() {
        return e(S);
      }, get locked() {
        return a();
      }, get loading() {
        return e(R);
      }, get multiple() {
        return e(P);
      }, onchange: (Z) => fe(e(S), Z) });
    }
  });
  var Le = i(me, 2);
  {
    var pe = (p) => {
      var S = Yi(), x = i(m(S));
      w(() => x.disabled = a() || e(R)), E("click", x, L), l(p, S);
    };
    b(Le, (p) => {
      e(N).length && p(pe);
    });
  }
  var Ie = i(Le, 2), ye = m(Ie);
  {
    var B = (p) => {
      var S = Gi();
      w(() => S.disabled = a() || e(R)), E("click", S, J), l(p, S);
    };
    b(ye, (p) => {
      (e(P) || e(N).length) && e(O) && p(B);
    });
  }
  var z = i(ye, 2);
  {
    var X = (p) => {
      var S = Hi();
      w(() => {
        I(S, "href", e(v).manageUrl), I(S, "aria-disabled", a() || e(R));
      }), E("click", S, (x) => {
        (a() || e(R)) && x.preventDefault();
      }), l(p, S);
    };
    b(z, (p) => {
      e(v).supported && e(v).manageUrl && p(X);
    });
  }
  var Pe = i(z, 2);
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
    const v = await fetch(a, { credentials: "same-origin", ...f, headers: { Accept: "application/json", ...f == null ? void 0 : f.headers } }).catch((P) => {
      throw P.name === "AbortError" ? P : new Error("Could not reach the tag library. Check your connection and try again.");
    }), g = await v.json().catch(() => ({}));
    if (!v.ok || v.redirected)
      throw v.redirected || [401, 403].includes(v.status) ? new Error("Your session may have expired. Sign in again before creating tags.") : new Error(g.message || g.detail || "Could not update tags. Try again.");
    return g;
  }
  return { async search(a, { signal: f } = {}) {
    const v = new URL(u.tagsUrl, window.location.origin);
    v.searchParams.set("search", a), v.searchParams.set("limit", "10");
    const g = await o(v, { signal: f });
    if (!Array.isArray(g.items) || !g.items.every(t)) throw new Error("The tag library returned an invalid response. Try again.");
    return g.items;
  }, async create(a, { signal: f } = {}) {
    const v = await o(u.tagsUrl, { method: "POST", signal: f, headers: { "Content-Type": "application/json", "X-CSRF-Token": u.csrf }, body: JSON.stringify({ name: a }) });
    if (!t(v)) throw new Error("The tag library returned an invalid response. Try again.");
    return v;
  } };
}
function ga(u) {
  const t = { title: "", description: "", socialTitle: "", socialDescription: "", socialImage: null, noIndex: !1 };
  if (!u || typeof u != "object" || Array.isArray(u)) return t;
  for (const a of ["title", "description", "socialTitle", "socialDescription"]) typeof u[a] == "string" && (t[a] = u[a]);
  t.noIndex = u.noIndex === !0;
  const o = u.socialImage;
  return t.socialImage = o && typeof o == "object" && !Array.isArray(o) && Ga(o.src) && typeof o.alt == "string" ? { ...o } : null, t;
}
function ba(u) {
  return Array.isArray(u) ? [...new Set(u.filter((t) => typeof t == "string" && /^[a-f0-9]{32}$/.test(t)))] : [];
}
const ha = { name: "blog.posts", maxInstances: 10, defaultsForDocument({ document: u }) {
  let t = !1;
  return u.descendants((o) => {
    o.type.name === "dynamicBlock" && o.attrs.name === "blog.posts" && (t = !0);
  }), { showPagination: !t };
}, validateInstances: (u) => u.filter((t) => t.showPagination !== !1).length <= 1, help: "One feed can show pagination. Turn it off on the others to show a fixed selection.", label: "Blog posts", glyph: "▦", description: "A live list or grid of published posts", keywords: "blog posts feed query grid cards articles list", defaults: { layout: "grid", cardLayout: "theme", columns: 3, pageSize: 9, showPagination: !0, showImage: !0, showExcerpt: !0, showDate: !0 }, fields: [{ key: "layout", label: "Layout", type: "select", options: [{ value: "grid", label: "Grid" }, { value: "list", label: "List" }] }, { key: "cardLayout", label: "Card layout", type: "select", options: [{ value: "theme", label: "Theme default" }, { value: "equal", label: "Equal cards" }] }, { key: "columns", label: "Columns", type: "select", options: [{ value: 2, label: "Two" }, { value: 3, label: "Three" }] }, { key: "pageSize", label: "Posts to show", type: "number", min: 1, max: 24 }, { key: "showPagination", label: "Show pagination", type: "checkbox" }, { key: "showImage", label: "Show featured images", type: "checkbox" }, { key: "showExcerpt", label: "Show excerpts", type: "checkbox" }, { key: "showDate", label: "Show publication dates", type: "checkbox" }], renderPreview({ node: u, document: t }) {
  const o = { ...ha.defaults, ...u.attrs.settings }, a = t.createElement("div");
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
} };
function eo(u = []) {
  return { ...ha, defaults: { ...ha.defaults, categoryId: null, tagId: null }, fields: [...ha.fields, ...["category", "tag"].map((t) => ({ key: t + "Id", label: t === "category" ? "Category filter" : "Tag filter", type: "select", options: [{ value: null, label: "All " + (t === "category" ? "categories" : "tags") }, ...u.filter((o) => o.type === t).map((o) => ({ value: o.id, label: o.name }))] }))] };
}
function to(u = {}) {
  const t = eo(u.taxonomyTerms || []);
  return (Array.isArray(u.customBlocks) ? u.customBlocks : [t]).filter((a) => u.contentType !== "post" || a.name !== "blog.posts").map((a) => {
    if (a.name === "blog.posts") {
      const f = new Map(t.fields.map((v) => [v.key, v]));
      for (const v of a.fields || []) f.set(v.key, v);
      return { ...a, defaults: { ...t.defaults, ...a.defaults }, fields: [...f.values()], defaultsForDocument: t.defaultsForDocument, validateInstances: t.validateInstances, renderPreview: t.renderPreview };
    }
    return { ...a, renderPreview: ({ document: f }) => {
      const v = f.createElement("div"), g = f.createElement("p");
      g.textContent = a.description || "Live content supplied by an installed plugin.";
      const P = f.createElement("p");
      return P.className = "dynamic-block-help", P.textContent = "Open Preview to see this block on your page.", v.append(g, P), v;
    } };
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
const Jr = (u) => u + ":copy:";
function ro() {
  let u = null;
  const t = (a) => !!(a != null && a.key) && localStorage.getItem(a.key) === a.raw;
  function o(a) {
    t(a) && localStorage.removeItem(a.key), a === u && (u = null);
  }
  return { list(a, f) {
    const v = Array.from({ length: localStorage.length }, (P, N) => localStorage.key(N)), g = [];
    for (const P of v) {
      if (!P || ![a, f].some((H) => P === H || P.startsWith(Jr(H)))) continue;
      const N = localStorage.getItem(P);
      if (N)
        try {
          const H = JSON.parse(N);
          H && typeof H == "object" && g.push({ ...H, key: P, raw: N });
        } catch {
        }
    }
    return g.sort((P, N) => (Date.parse(N.time) || 0) - (Date.parse(P.time) || 0));
  }, save(a, f) {
    const v = JSON.stringify(f);
    if ((u == null ? void 0 : u.scope) === a && u.serialized === v && t(u)) return;
    const g = Array.from(crypto.getRandomValues(new Uint32Array(4)), (O) => O.toString(16).padStart(8, "0")).join(""), P = { scope: a, serialized: v, key: Jr(a) + g, raw: JSON.stringify({ ...f, time: (/* @__PURE__ */ new Date()).toISOString() }) }, { key: N } = P;
    localStorage.setItem(N, P.raw);
    const H = u;
    u = P, o(H);
  }, clear() {
    o(u);
  }, discard: o, has: t, release() {
    const a = u;
    return u = null, a ? { ...JSON.parse(a.raw), key: a.key, raw: a.raw } : null;
  } };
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
var no = d('<button type="button" class="button button-secondary button-small">Exit focus</button>'), io = d('<a class="back-link"><span aria-hidden="true">←</span> </a>'), oo = d('<a class="text-link editor-menu-link">Add to site menu</a>'), Vr = d('<button type="button" class="button button-secondary button-small"> </button>'), lo = d("<a>History</a>"), co = d('<a target="_blank" rel="noopener noreferrer"> </a>'), uo = d('<button type="button">Focus</button>'), vo = d('<button type="button" class="button button-small"> </button>'), fo = d('<a class="button button-small" target="_blank" rel="noopener noreferrer"> </a>'), po = d('<section class="editor-home-setup svelte-19qm393" aria-label="Homepage setup"><p class="svelte-19qm393">Visitors see a holding page at your site address. Choose this page as your homepage in Navigation.</p> <a class="button button-secondary button-small">Use as homepage</a></section>'), go = d("<option> </option>"), bo = d("<label>Browser draft</label> <select></select>", 1), ho = d("<p> </p>"), mo = d('<section class="recovery-banner" aria-label="Local draft recovery"><strong> </strong> <p><!>Restore a browser copy to review it before saving.</p> <!> <!> <div><button class="button button-small" type="button">Restore local draft</button> <button class="button button-secondary button-small" type="button">Download local copy</button> <button class="button button-secondary button-small" type="button">Discard local copy</button> <button class="text-link" type="button">Continue editing</button></div></section>'), yo = d('<section class="recovery-banner" aria-label="Review recovered draft"><strong>Reviewing your browser copy</strong> <p>Autosave resumes when you save this draft.<!></p> <div><button class="button button-small" type="button">Save recovered draft</button><button class="button button-secondary button-small" type="button">Review saved version</button></div></section>'), _o = d('<button class="button button-secondary button-small" type="button">Review browser drafts</button>'), wo = d('<button type="button" class="button button-secondary button-small">Retry save</button>'), ko = d("<a>Reload latest version</a>"), xo = d('<div><!><button type="button" class="button button-secondary button-small">Download local copy</button><!></div>'), So = d('<div class="editor-error" role="alert"><strong> </strong><p> </p> <!></div>'), To = d('<p class="editor-error">Browser recovery is unavailable. Keep this tab open until the draft is saved.</p>'), Co = d('<p class="settings-note" role="status">Editorial review is unavailable for this draft.</p>'), Io = d('<div class="document-kicker"><span class="status-dot"></span> </div> <label class="sr-only"> </label> <textarea class="document-title" rows="1" maxlength="200"></textarea>', 1), Po = d('<div class="writing-footer"><span> <span>·</span> </span><button class="text-link" type="button"> </button></div>'), Ao = d('<button type="button">☷</button>'), Eo = d('<p class="settings-note">There are unpublished changes.</p>'), Ro = d('<p class="microcopy">This page has a fixed address. You can choose it as your homepage in Navigation.</p>'), Uo = d('<p class="microcopy">Publishing a new URL keeps old links working.</p>'), Do = d('<img class="featured-image-preview"/> <label>Alternative text</label> <input class="featured-image-alt" maxlength="500" placeholder="Describe the image, or leave empty for decoration"/>', 1), Lo = d('<button class="text-link danger-text" type="button">Remove featured image</button>'), Oo = d(`<section class="settings-section featured-image-settings"><p class="eyebrow">Featured image</p> <!> <div class="featured-image-actions"><button class="button button-secondary button-small" type="button"> </button><!></div> <p class="microcopy">Used as the post header and its thumbnail in blog cards. Choose an existing library image
                            or upload one to reuse.</p></section> <section class="settings-section"><label>Excerpt</label> <textarea class="post-excerpt" rows="4" maxlength="500" placeholder="A short introduction to your post"></textarea> <p class="microcopy">Shown in the blog listing. Leave it empty to use a short summary of your content.</p></section>`, 1), jo = d('<button type="button"> </button>'), No = d('<nav aria-label="Document outline"></nav>'), Bo = d('<p class="microcopy">Headings will appear here as your page takes shape.</p>'), zo = d('<button class="text-link danger-text unpublish-button" type="button"> </button>'), qo = d('<aside class="writing-settings" tabindex="-1"><section class="settings-section"><div class="writing-settings-heading"><h2> </h2> <button type="button" class="button button-secondary button-small">Close settings</button></div> <span><span class="status-dot"></span> </span> <!> <label> </label><div class="document-slug"><span> </span><input maxlength="160"/></div> <!> <p class="microcopy">Saving keeps changes in your draft. Publishing updates the website.</p></section> <!> <!> <!> <!> <section class="settings-section"><p class="eyebrow">Display</p> <label class="page-display-option"><input type="checkbox"/><span> </span></label> <label class="page-display-option"><input type="checkbox"/><span>Show publication date</span></label> <p class="microcopy"> </p></section> <!> <section class="settings-section"><p class="eyebrow"> </p> <!></section> <section class="settings-section writing-shortcuts"><p class="eyebrow">A little help</p><p><kbd>/</kbd> Insert a block</p><p><kbd>:</kbd> Add an emoji</p><p><kbd>Ctrl / ⌘ B</kbd> Make it bold</p><p><kbd>Ctrl / ⌘ Z</kbd> Undo a change</p><p><kbd>Ctrl / ⌘ S</kbd> Save draft</p></section> <!></aside>'), Mo = d('<p role="status">Preparing your preview…</p>'), Fo = d('<div><p role="alert"> </p><button class="button button-secondary button-small" type="button">Retry preview</button></div>'), Ko = d('<iframe sandbox="allow-same-origin"></iframe>'), Jo = d('<div class="preview-frame-wrap"><!></div>'), Vo = d('<p role="status"> </p>'), Yo = d("<strong> </strong> ·", 1), Go = d('<h2 class="svelte-19qm393"> </h2> <!> <p>Publishing now saves your latest draft, makes it live, and cancels the queued version.</p> <p><!> <time> </time> </p> <div class="publish-now-actions svelte-19qm393"><button type="button" class="button button-secondary button-small">Keep schedule</button> <button type="button" class="button button-small">Publish now and cancel schedule</button></div>', 1), Ho = d('<div><div class="editor-topbar"><div class="editor-context"><!> <span role="status"><span class="status-dot"></span> </span> <!></div> <div class="editor-top-actions"><button type="button" class="button button-secondary button-small">Save draft</button> <button type="button" class="button button-secondary button-small">Preview</button> <!> <!> <details class="editor-actions-menu"><summary class="button button-secondary button-small" aria-label="More editor actions">More <span aria-hidden="true">⋯</span></summary> <div class="editor-actions-menu-items"><button type="button">Document settings</button> <!> <!> <!></div></details> <!></div></div> <!> <!> <!> <!> <!> <div><!> <!></div> <!> <!> <!> <!> <dialog class="rich-preview-dialog"><div class="rich-preview-toolbar"><div><strong> </strong><small>Draft content · only visible to you</small></div><div class="preview-size-controls"><button type="button">Desktop</button><button type="button">Mobile</button></div><button type="button" class="icon-button" aria-label="Close preview">×</button></div> <!></dialog> <dialog class="publish-now-dialog svelte-19qm393"><!></dialog></div>');
function rl(u, t) {
  const o = Gt();
  Lt(t, !0);
  const a = ka(() => t.config), f = a.contentType === "post", v = !!a.page.routeKey, g = f ? "post" : "page", P = f ? "Post" : "Page", N = hn(a), H = a.galleryItemUrl ? (r, n) => N.gallery(r, n) : null, O = $i(a);
  let Y = y(a.taxonomyTerms || []), R = y(0);
  const ne = to(a);
  let M;
  const re = o + "-title", ie = o + "-slug", ze = o + "-excerpt";
  let fe = y(bt(a.page.title)), j = y(bt(a.page.slug)), J = y(bt(a.page.excerpt ?? "")), L = y(a.page.featuredImage ?? null), V = y(!1), Ce = y(!1), De = y(ga(a.page.seo)), we = y(pt(a.page.sidebar)), me = y(ba(a.page.taxonomyIds)), Le = y(a.page.reading || { seriesId: null, showToc: !1 }), pe = y(bt(a.page.showTitle ?? !0)), Ie = y(bt(a.page.showDate ?? !0)), ye = y(a.page.document), B = y(bt(a.page.status)), z = y(bt(a.homepageSetupUrl ?? null)), X = y({ id: a.page.id, schedule: a.initialSchedule ?? null }), Pe = y(0), Ye = y(!1), de = y(null), Ve, p = y(null), S = y(null), x = y(null), T = y(!1), Z = y(null), Ae = y(bt(a.page.publishedSlug)), qe = y(bt(a.page.hasUnpublishedChanges)), te = y(bt(a.page.version)), Qe = y(""), ke = y(!1), je = y(!1), be = y(!1), K = y(!1), Ee = y(""), he = y(null), Ne = y([]), ve = y(null), A = y(!1), le = y(!0), xe = y(!1), Fe, Ze, ot = y(null), Ge = y(bt(so())), gt = y(!1), It = y([]), Pt = y(0), He = y(null), ht = y(null), h = y(!1), Q = y(""), Be = y(""), Se = y("desktop"), vt = y(!1), c = y(null), C, se = y(null), ge, ue, $, ut, at = !1, oe = y(bt(a.page.id)), dt = F(() => {
    var r;
    return ((r = e(X)) == null ? void 0 : r.id) === e(oe) ? e(X).schedule : null;
  }), At = F(() => {
    var r;
    return { scheduled: e(B) === "published" ? "Published · update scheduled" : "Scheduled", paused: "Schedule paused", failed: "Schedule failed", processing: "Publishing scheduled draft" }[(r = e(dt)) == null ? void 0 : r.status];
  }), lt = F(() => a.reviewUrl && e(Z) !== e(oe));
  const jt = a.listLabel || (f ? "Posts" : "Pages"), kt = F(() => e(B) === "published" && e(Ae) ? (a.publicBase || "/") + (a.isHomepage ? "" : e(Ae)) : null), xa = F(() => e(Qe) || (e(te) === 0 ? "New draft" : e(B) !== "published" ? "Draft saved" : e(qe) ? "Draft saved · Live version unchanged" : "Live version up to date")), Ht = F(() => e(B) !== "published" || e(qe) || e(ke) || !!e(dt)), ra = F(() => {
    var r;
    return (r = a.menuSetupUrl) == null ? void 0 : r.replace(a.page.id, e(oe));
  }), Et = ro(), sa = a.recoveryKey.slice(0, a.recoveryKey.lastIndexOf(":") + 1), na = sa + "new", Wt = () => e(te) > 0 ? sa + e(oe) : a.recoveryKey;
  let Ft = a.page.version === 0, Te = !1;
  const We = () => ({ title: e(fe), slug: e(j), document: e(ye), showTitle: e(pe), showDate: e(Ie), seo: e(De), ...f ? { excerpt: e(J), featuredImage: e(L), taxonomyIds: e(me), reading: e(Le) } : { sidebar: e(we) } }), Nt = (r = "") => a.saveUrl.replace(a.page.id, e(oe)) + r, Za = () => a.editUrl.replace(a.page.id, e(oe)), Ue = F(() => e(be) || e(Ye) || !!e(he));
  function Xr() {
    const r = new URL(a.historyUrl.replace(a.page.id, e(oe)), window.location.href);
    return (window.location.hash === "#publication" || e(gt)) && r.searchParams.set("back[panel]", "publication"), r.pathname + r.search;
  }
  function Qr() {
    C && (C.style.height = "auto", C.style.height = C.scrollHeight + "px");
  }
  wa(() => {
    e(fe), requestAnimationFrame(Qr);
  });
  async function Sa(r, n, k, U = "Could not save. Check your connection and try again.") {
    const q = await fetch(r, { method: n, credentials: "same-origin", headers: { "Content-Type": "application/json", Accept: "application/json", "X-CSRF-Token": a.csrf }, body: k === void 0 ? void 0 : JSON.stringify(k) }).catch(() => {
      throw new Error("Could not reach the server. Your writing is still in this tab. Check your connection and retry.");
    }), ae = await q.json().catch(() => null);
    if (!q.ok || q.redirected) {
      const G = q.redirected || q.status === 401 || q.status === 403 ? "Your session may have expired. Keep this tab open and sign in again in another tab." : (ae == null ? void 0 : ae.message) || (ae == null ? void 0 : ae.detail) || U;
      throw Object.assign(new Error(G), { status: q.status, draftChanged: (ae == null ? void 0 : ae.draftChanged) === !0, scheduleConflict: (ae == null ? void 0 : ae.code) === "schedule_conflict", schedule: (ae == null ? void 0 : ae.schedule) ?? null });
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
      return U && JSON.stringify(r) === JSON.stringify(U.draft) && Et.has(U) ? (Et.clear(), !0) : (Et.save(Wt(), { id: e(oe), version: ((k = e(ve)) == null ? void 0 : k.version) ?? ($ == null ? void 0 : $.version) ?? e(te), draft: r }), !0);
    } catch {
      return s(le, !1), !1;
    }
  }
  function Xa() {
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
    const r = new URL(Za(), window.location.href);
    r.hash = window.location.hash, r.href !== window.location.href && history.replaceState(history.state, "", r), window.document.title = "Edit " + g + " · CMS89";
  }
  function ft() {
    !$ || e(he) || (s(ke, $.dirty, !0), e(ke) ? (Ia(), s(Qe, e(ve) ? "Reviewing local draft · autosave paused" : "Unsaved changes", !0), clearTimeout(ut), !e(K) && !e(ve) && (ut = setTimeout(() => xt().catch(() => {
    }), 1100))) : (s(ve, null), Xa(), s(Qe, "")));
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
    if (!$ || !$.dirty && !$.running || e(Ue) || e(K) || e(ve) || e(R)) return;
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
    fa(R);
    try {
      return await O.create(r, n);
    } finally {
      fa(R, -1);
    }
  }
  function Ea(r) {
    s(X, { id: e(oe), schedule: r });
  }
  async function Qa(r, n = "") {
    s(de, { schedule: r, message: n }), await wt(), Ve.open || Ve.showModal();
  }
  function ts() {
    e(dt) ? Qa(e(dt)) : Ra();
  }
  function as() {
    var n;
    const r = (n = e(de)) == null ? void 0 : n.schedule.revision;
    Ve.close(), Ra("publish", r);
  }
  async function Ra(r = "publish", n = null) {
    var U, q, ae;
    if (e(Ue) || e(ve) || e(K) || e(R)) return;
    const k = window.document.activeElement === e(p);
    s(be, !0), (U = e(c)) == null || U.setEditable(!1, !1), s(Ee, "");
    try {
      if (await xt(), $.version === 0) throw new Error("Write a title or some content and save the draft first.");
      const G = { version: $.version };
      r === "publish" && a.publicationUrl && (G.scheduleRevision = n);
      const W = await Ca(Nt("/" + r), "POST", G);
      $.version = s(te, W.version, !0), s(B, W.status, !0), s(qe, W.hasUnpublishedChanges, !0), s(Ae, W.publishedSlug, !0), r === "publish" && (Ft = !1), s(z, W.homepageSetupUrl ?? null, !0), Ea(null), fa(Pe), s(Qe, r === "publish" ? "Published. Your website is up to date." : "Unpublished. Your draft is kept.", !0), r === "publish" && k && (await wt(), window.document.activeElement === window.document.body && ((q = e(S)) == null || q.focus({ preventScroll: !0 })));
    } catch (G) {
      G.scheduleConflict ? (Ea(G.schedule), fa(Pe), G.schedule ? Qa(G.schedule, G.message) : s(Ee, G.message, !0)) : (s(Ee, G.message, !0), G.status === 409 && (s(K, !0), $.blocked = !0));
    } finally {
      s(be, !1), (ae = e(c)) == null || ae.setEditable(!e(he), !1);
    }
  }
  function rs(r) {
    var n;
    s(Ye, r, !0), (n = e(c)) == null || n.setEditable(!r && !e(he), !1);
  }
  async function ss(r, n) {
    const k = () => e(c) && !e(Ue) && !e(ke) && !e(K) && e(te) === n;
    if (!k()) return null;
    const { status: U, passage: q } = si(e(c).state.doc, r, e(fe), e(J));
    if (!q) return U;
    const { field: ae, from: G, to: W } = q;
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
  async function $a() {
    if (await xt(), !($ != null && $.version)) throw new Error("Write a title or some content and save the draft first.");
    return $.version;
  }
  async function er() {
    var r;
    Fe.open = !1, s(xe, !e(xe)), await wt(), (r = e(xe) ? e(ot) : Ze) == null || r.focus({ preventScroll: !0 });
  }
  function ns() {
    s(Ge, !1), s(gt, !1), Ya(!1), Ze.focus();
  }
  async function Ua(r = !1) {
    Fe.open = !1, s(Ge, !0), s(gt, r, !0), r || Ya(!0), s(xe, !1), await wt();
    const n = M == null ? void 0 : M.querySelector(r ? ".publication-panel" : ".writing-settings"), k = r ? n == null ? void 0 : n.querySelector("details") : null;
    k && (k.open = !0), n == null || n.focus({ preventScroll: !0 }), n == null || n.scrollIntoView({ block: "nearest" });
  }
  function tr() {
    ue == null || ue.abort(), ue = null, s(h, !1), s(vt, !1), ge.open && ge.close();
  }
  async function ar() {
    ue == null || ue.abort();
    const r = new AbortController(), n = () => ue === r && ge.open;
    ue = r, s(h, !0), s(vt, !0), s(Q, ""), s(Be, ""), ge.open || ge.showModal();
    try {
      const k = await fetch(a.previewUrl, { method: "POST", credentials: "same-origin", signal: r.signal, headers: { "Content-Type": "application/json", "X-CSRF-Token": a.csrf }, body: JSON.stringify({ title: e(fe), document: e(ye), showTitle: e(pe), showDate: e(Ie), seo: e(De), ...!f && e(te) > 0 ? { pageId: e(oe) } : {}, ...f ? { excerpt: e(J), featuredImage: e(L), taxonomyIds: e(me), reading: e(Le), ...e(te) > 0 ? { postId: e(oe) } : {} } : { sidebar: e(we) } }) });
      if (!n()) return;
      if (!k.ok || k.redirected) throw new Error("Preview could not be loaded.");
      const U = await k.text();
      n() && s(Q, U, !0);
    } catch {
      n() && s(Be, "Preview could not be loaded. Your draft is still here.");
    } finally {
      n() && (s(vt, !1), ue = null);
    }
  }
  function Da(r) {
    s(fe, r.title, !0), s(j, r.slug, !0), f ? (s(J, r.excerpt ?? "", !0), s(L, r.featuredImage ?? null), s(me, ba(r.taxonomyIds)), s(Le, r.reading ?? { seriesId: null, showToc: !1 })) : s(we, pt(r.sidebar)), s(De, ga(r.seo)), s(pe, r.showTitle ?? !0, !0), s(Ie, r.showDate ?? !0, !0), e(c).commands.setContent(r.document), s(ye, qr(e(c)));
  }
  async function rr(r) {
    if (!(r === e(oe) || e(te) > 0)) {
      s(oe, r, !0);
      try {
        const n = await Ca(Nt(), "GET");
        Da(n), $.acceptCurrent(), $.version = s(te, n.version, !0), s(B, n.status, !0), s(Ae, n.publishedSlug, !0), s(qe, n.hasUnpublishedChanges, !0), Ft = !1;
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
    const k = { title: n.title, slug: n.slug, document: n.document, showTitle: n.showTitle ?? !0, showDate: n.showDate ?? !0, seo: ga(n.seo ?? a.page.seo), ...f ? { excerpt: n.excerpt ?? "", featuredImage: n.featuredImage ?? null, taxonomyIds: ba(n.taxonomyIds ?? a.page.taxonomyIds), reading: n.reading ?? a.page.reading ?? { seriesId: null, showToc: !1 } } : { sidebar: pt(n.sidebar ?? a.page.sidebar) } };
    return { ...r, draft: k };
  }
  function Zt() {
    try {
      const r = $.saved;
      s(Ne, Et.list(Wt(), na).map(is).filter((n) => n ? n.id !== e(oe) || JSON.stringify(n.draft) !== r ? !0 : (Pa(n), !1) : !1));
    } catch {
      s(le, !1);
    }
  }
  function ia(r) {
    var n;
    s(he, r), s(Ee, ""), (n = e(c)) == null || n.setEditable(!r, !1);
  }
  async function La() {
    var r;
    if (await wt(), e(he)) {
      const n = M == null ? void 0 : M.querySelector('[aria-label="Local draft recovery"]');
      (r = (n == null ? void 0 : n.querySelector("select")) ?? (n == null ? void 0 : n.querySelector("button"))) == null || r.focus();
    } else C == null || C.focus();
  }
  function Oa(r = !1) {
    Zt(), ia(e(Ne)[0] ?? null), r && La();
  }
  function sr() {
    ia(null), La();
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
      await rr(r.id), s(ve, { version: r.version ?? 0, source: r }), Da(r.draft), sr(), ft(), Aa(), e(ke) || Zt();
    } catch (n) {
      s(Ee, n.message, !0);
    } finally {
      s(A, !1);
    }
  }
  function cs() {
    const n = { ...Et.release() ?? e(ve).source, id: e(oe), version: e(ve).version, draft: structuredClone(We()) };
    s(ve, null), s(he, n), Da(JSON.parse($.saved)), s(ke, !1), ia(n), Zt(), s(Ne, [n, ...e(Ne).filter((k) => k.key !== n.key)]), s(Qe, "Viewing saved version"), La();
  }
  async function us() {
    if (!e(he) || e(A)) return;
    const r = e(he);
    s(A, !0);
    try {
      await rr(r.id), e(te) === 0 && s(oe, a.page.id, !0), Pa(r), Aa(), Oa(!0), s(Qe, "");
    } catch (n) {
      s(Ee, n.message, !0);
    } finally {
      s(A, !1);
    }
  }
  function nr() {
    var q;
    const r = ((q = e(he)) == null ? void 0 : q.draft) ?? We(), n = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" }), k = URL.createObjectURL(n), U = window.document.createElement("a");
    U.href = k, U.download = (r.slug || g + "-draft") + ".json", U.click(), setTimeout(() => URL.revokeObjectURL(k), 1e3);
  }
  function ds(r) {
    s(c, r), s(ye, qr(r)), $ = new ao({ read: We, version: e(te), send: (n) => Ca(Nt(), "PUT", n), onSaving: () => {
      s(je, !0), s(Qe, "Saving draft…"), s(Ee, "");
    }, onSaved: (n, k) => {
      var q;
      if (Te) return;
      s(je, !1);
      const U = (q = e(ve)) == null ? void 0 : q.source;
      s(ve, null), U && Pa(U), s(te, n.version, !0), s(B, n.status, !0), s(qe, n.hasUnpublishedChanges, !0), s(Ae, n.publishedSlug, !0), JSON.stringify(We()) === JSON.stringify(k) && (s(fe, n.title, !0), s(j, n.slug, !0), f && (s(J, n.excerpt ?? e(J), !0), s(L, n.featuredImage ?? null), s(me, ba(n.taxonomyIds ?? e(me)))), s(De, ga(n.seo ?? e(De))), f || s(we, pt(n.sidebar ?? e(we))), s(pe, n.showTitle ?? e(pe), !0), s(Ie, n.showDate ?? e(Ie), !0), $.acceptCurrent(), Xa()), s(ke, $.dirty, !0), s(Qe, e(ke) ? "Saving latest changes…" : "", !0), Aa(), e(ke) && Ia(), (U || e(Ne).length) && Zt();
    }, onError: (n) => {
      if (Te) return;
      s(je, !1), s(ke, $.dirty, !0), s(K, $.blocked, !0), s(Ee, n.message, !0);
      const k = Ia();
      s(Qe, e(K) ? k ? "Conflict — draft kept locally" : "Conflict — draft kept in this tab" : "Not saved — retry when connected", !0);
    } }), Oa();
  }
  function vs(r, n) {
    s(ye, r), s(Pt, n.words, !0), s(It, n.outline), ft();
  }
  Wa(() => {
    const r = (q) => {
      ($ != null && $.dirty || e(je) || e(be) || e(Ye) || e(R)) && (q.preventDefault(), q.returnValue = "");
    }, n = () => {
      !e(K) && !e(ve) && xt().catch(() => {
      });
    }, k = (q) => {
      var ae, G;
      !$ || e(he) || e(ve) || e(ke) || e(je) || e(A) || (q.key === null || (ae = q.key) != null && ae.startsWith(Wt()) || (G = q.key) != null && G.startsWith(na)) && Zt();
    }, U = (q) => {
      q.isComposing || q.keyCode === 229 || q.defaultPrevented || (q.key === "Escape" && Fe.open && Fe.contains(q.target) ? (q.preventDefault(), Fe.open = !1, Ze.focus()) : (q.ctrlKey || q.metaKey) && q.key.toLowerCase() === "s" && (q.preventDefault(), xt().catch(() => {
      })));
    };
    return window.addEventListener("beforeunload", r), window.addEventListener("online", n), window.addEventListener("storage", k), M.addEventListener("keydown", U), a.publicationUrl && window.location.hash === "#publication" && Ua(!0), () => {
      Te = !0, ue == null || ue.abort(), ue = null, clearTimeout(ut), window.removeEventListener("beforeunload", r), window.removeEventListener("online", n), window.removeEventListener("storage", k), M.removeEventListener("keydown", U);
    };
  });
  var oa = Ho();
  let ir;
  var or = m(oa), lr = m(or), cr = m(lr);
  {
    var fs = (r) => {
      var n = no();
      it(n, (k) => s(ot, k), () => e(ot)), E("click", n, er), l(r, n);
    }, ps = (r) => {
      var n = io(), k = i(m(n));
      w(() => {
        I(n, "href", a.listUrl), I(n, "aria-label", "Back to " + jt), _(k, ` ${jt ?? ""}`);
      }), E("click", n, $r), l(r, n);
    };
    b(cr, (r) => {
      e(xe) ? r(fs) : r(ps, -1);
    });
  }
  var ja = i(cr, 2);
  let ur;
  var gs = i(m(ja), 1, !0), bs = i(ja, 2);
  {
    var hs = (r) => {
      var n = oo();
      w(() => I(n, "href", e(ra))), l(r, n);
    };
    b(bs, (r) => {
      e(kt) && e(ra) && !e(xe) && r(hs);
    });
  }
  var ms = i(lr, 2), Na = m(ms), Ba = i(Na, 2), dr = i(Ba, 2);
  {
    var ys = (r) => {
      var n = Vr(), k = D(n, !0);
      w(() => {
        n.disabled = e(Ue) || !e(c) || e(ve) || e(K) || e(R) > 0 || e(T), _(k, e(T) ? "Reviewing…" : "Review draft");
      }), E("click", n, () => {
        var U;
        return (U = e(x)) == null ? void 0 : U.run();
      }), l(r, n);
    };
    b(dr, (r) => {
      e(lt) && r(ys);
    });
  }
  var vr = i(dr, 2);
  {
    var _s = (r) => {
      var n = Vr(), k = D(n, !0);
      w(() => {
        n.disabled = e(Ue) || !e(c), _(k, e(dt) ? "Manage schedule" : "Publication");
      }), E("click", n, () => Ua(!0)), l(r, n);
    };
    b(vr, (r) => {
      a.publicationUrl && r(_s);
    });
  }
  var la = i(vr, 2), fr = m(la);
  it(fr, (r) => Ze = r, () => Ze);
  var ws = i(fr, 2), za = m(ws), pr = i(za, 2);
  {
    var ks = (r) => {
      var n = lo();
      w((k) => I(n, "href", k), [() => Xr()]), l(r, n);
    };
    b(pr, (r) => {
      e(te) > 0 && a.historyUrl && r(ks);
    });
  }
  var gr = i(pr, 2);
  {
    var xs = (r) => {
      var n = co(), k = D(n);
      w(() => {
        I(n, "href", e(kt)), _(k, `View live ${g} ↗`);
      }), l(r, n);
    };
    b(gr, (r) => {
      e(kt) && e(Ht) && r(xs);
    });
  }
  var Ss = i(gr, 2);
  {
    var Ts = (r) => {
      var n = uo();
      w(() => n.disabled = e(Ue)), E("click", n, er), l(r, n);
    };
    b(Ss, (r) => {
      e(xe) || r(Ts);
    });
  }
  it(la, (r) => Fe = r, () => Fe);
  var Cs = i(la, 2);
  {
    var Is = (r) => {
      var n = vo(), k = D(n, !0);
      it(n, (U) => s(p, U), () => e(p)), w(() => {
        n.disabled = e(Ue) || e(ve) || !e(c) || e(K) || e(je) || e(R) > 0 || e(te) === 0 && !e(ke), _(k, e(be) ? "Publishing…" : e(dt) ? "Publish now" : e(B) === "published" ? "Update live " + g : "Publish");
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
  var br = i(or, 2);
  {
    var As = (r) => {
      var n = po(), k = i(m(n), 2);
      w(() => I(k, "href", e(z))), l(r, n);
    };
    b(br, (r) => {
      !f && e(B) === "published" && e(z) && r(As);
    });
  }
  var hr = i(br, 2);
  {
    var Es = (r) => {
      var n = mo(), k = m(n), U = D(k, !0), q = i(k, 2), ae = m(q);
      {
        var G = (_e) => {
          var st = Yt();
          w(() => _(st, `The editor shows the saved ${g}.`)), l(_e, st);
        };
        b(ae, (_e) => {
          e(te) && _e(G);
        });
      }
      var W = i(q, 2);
      {
        var ce = (_e) => {
          var st = bo(), St = tt(st), mt = i(St, 2);
          Ct(mt, 21, () => e(Ne), (zt) => zt.key, (zt, Qt) => {
            var Kt = go(), ca = D(Kt, !0), $t = {};
            w((ua) => {
              _(ca, ua), $t !== ($t = e(Qt)) && (Kt.value = (Kt.__value = $t) ?? "");
            }, [() => os(e(Qt))]), l(zt, Kt);
          });
          var Bt;
          _a(mt), w(() => {
            I(St, "for", o + "-recovery-copy"), I(mt, "id", o + "-recovery-copy"), mt.disabled = e(A), Bt !== (Bt = e(he)) && (mt.value = (mt.__value = Bt) ?? "", Ha(mt, Bt));
          }), E("change", mt, (zt) => ia(e(Ne)[zt.currentTarget.selectedIndex])), l(_e, st);
        };
        b(W, (_e) => {
          e(Ne).length > 1 && _e(ce);
        });
      }
      var Me = i(W, 2);
      {
        var $e = (_e) => {
          var st = ho(), St = D(st);
          w(() => _(St, `The saved ${g} has a different version.`)), l(_e, st);
        };
        b(Me, (_e) => {
          e(he).version !== e(te) && _e($e);
        });
      }
      var et = i(Me, 2), Ke = m(et), Xe = i(Ke, 2), Je = i(Xe, 2), rt = i(Je, 2);
      w(() => {
        _(U, e(Ne).length > 1 ? "There are unsaved drafts on this browser." : "There is an unsaved draft on this browser."), Ke.disabled = e(A), Xe.disabled = e(A), Je.disabled = e(A), rt.disabled = e(A);
      }), E("click", Ke, ls), E("click", Xe, nr), E("click", Je, us), E("click", rt, sr), l(r, n);
    }, Rs = (r) => {
      var n = yo(), k = i(m(n), 2), U = i(m(k));
      {
        var q = (ce) => {
          var Me = Yt();
          w(() => _(Me, `Saving replaces server version ${e(te) ?? ""} with the contents shown here.`)), l(ce, Me);
        };
        b(U, (ce) => {
          e(te) && e(ve).version !== e(te) && ce(q);
        });
      }
      var ae = i(k, 2), G = m(ae), W = i(G);
      w(() => {
        G.disabled = e(je) || e(K), W.disabled = e(je) || e(K);
      }), E("click", G, () => xt().catch(() => {
      })), E("click", W, cs), l(r, n);
    }, Us = (r) => {
      var n = _o();
      w(() => n.disabled = e(Ue)), E("click", n, () => Oa(!0)), l(r, n);
    };
    b(hr, (r) => {
      e(he) ? r(Es) : e(ve) ? r(Rs, 1) : e(Ne).length && !e(ke) && !e(je) && !e(K) && r(Us, 2);
    });
  }
  var mr = i(hr, 2);
  {
    var Ds = (r) => {
      var n = So(), k = m(n), U = D(k, !0), q = i(k), ae = D(q, !0), G = i(q, 2);
      {
        var W = (ce) => {
          var Me = xo(), $e = m(Me);
          {
            var et = (rt) => {
              var _e = wo();
              E("click", _e, () => xt().catch(() => {
              })), l(rt, _e);
            };
            b($e, (rt) => {
              e(K) || rt(et);
            });
          }
          var Ke = i($e), Xe = i(Ke);
          {
            var Je = (rt) => {
              var _e = ko();
              w((st) => I(_e, "href", st), [() => Za()]), l(rt, _e);
            };
            b(Xe, (rt) => {
              e(K) && rt(Je);
            });
          }
          E("click", Ke, nr), l(ce, Me);
        };
        b(G, (ce) => {
          e(he) || ce(W);
        });
      }
      w(() => {
        _(U, e(K) ? "Your work is still here." : "Something needs your attention."), _(ae, e(Ee));
      }), l(r, n);
    };
    b(mr, (r) => {
      e(Ee) && r(Ds);
    });
  }
  var yr = i(mr, 2);
  {
    var Ls = (r) => {
      var n = To();
      l(r, n);
    };
    b(yr, (r) => {
      e(le) || r(Ls);
    });
  }
  var _r = i(yr, 2);
  {
    var Os = (r) => {
      var n = ta(), k = tt(n);
      zr(k, () => e(oe), (U) => {
        {
          let q = F(() => e(ke) || e(K)), ae = F(() => e(Ue) || !e(c) ? null : ss);
          it($n(U, { get version() {
            return e(te);
          }, get changed() {
            return e(q);
          }, prepare: $a, get locate() {
            return e(ae);
          }, onunavailable: () => {
            s(Z, e(oe), !0);
          }, request: (G, W) => Sa(a.reviewUrl.replace(a.page.id, e(oe)), G, W, "The review service is unavailable. Please retry."), get busy() {
            return e(T);
          }, set busy(G) {
            s(T, G, !0);
          } }), (G) => s(x, G), () => e(x));
        }
      }), l(r, n);
    }, js = (r) => {
      var n = Co();
      l(r, n);
    };
    b(_r, (r) => {
      e(lt) ? r(Os) : e(Z) === e(oe) && r(js, 1);
    });
  }
  var qa = i(_r, 2);
  let wr;
  var kr = m(qa);
  {
    const r = (W) => {
      var ce = Io(), Me = tt(ce), $e = i(m(Me), 1, !0), et = i(Me, 2), Ke = D(et), Xe = i(et, 2);
      it(Xe, (Je) => C = Je, () => C), w(() => {
        _($e, e(B) === "published" ? e(qe) || e(ke) ? "Published · draft changes" : "Published " + g : "Private draft"), I(et, "for", re), _(Ke, `${P} title`), I(Xe, "id", re), I(Xe, "placeholder", "Untitled " + g), Xe.disabled = e(Ue);
      }), E("keydown", Xe, (Je) => {
        var rt;
        Je.key === "Enter" && (Je.preventDefault(), (rt = e(c)) == null || rt.commands.focus());
      }), E("input", Xe, (Je) => {
        s(fe, Je.currentTarget.value.replace(/[\r\n]+/g, " "), !0), Je.currentTarget.value = e(fe), Ft && s(j, ci(e(fe)), !0), ft();
      }), ma(Xe, () => e(fe), (Je) => s(fe, Je)), l(W, ce);
    }, n = (W) => {
      var ce = Po(), Me = m(ce), $e = m(Me), et = i($e, 2), Ke = i(Me), Xe = D(Ke, !0);
      w((Je) => {
        _($e, `${e(Pt) ?? ""}
                        ${e(Pt) === 1 ? "word" : "words"} `), _(et, ` ${Je ?? ""} min read`), Ke.disabled = !e(ke) || e(je) || e(Ue) || e(K), _(Xe, e(je) ? "Saving…" : "Save draft");
      }, [() => Math.max(1, Math.ceil(e(Pt) / 220))]), E("click", Ke, () => xt().catch(() => {
      })), l(W, ce);
    }, k = (W) => {
      var ce = ta(), Me = tt(ce);
      {
        var $e = (et) => {
          var Ke = Ao();
          w(() => {
            I(Ke, "aria-label", P + " settings"), I(Ke, "title", P + " settings"), I(Ke, "aria-pressed", e(Ge)), Ke.disabled = e(Ue);
          }), E("click", Ke, () => {
            s(Ge, !e(Ge)), Ya(e(Ge));
          }), l(et, Ke);
        };
        b(Me, (et) => {
          e(xe) || et($e);
        });
      }
      l(W, ce);
    };
    let U = F(() => !e(Ue)), q = F(() => P + " content"), ae = F(() => a.patternsUrl ? (W) => {
      s(ht, { ...W, mode: "insert" });
    } : null), G = F(() => a.patternsUrl ? (W) => {
      s(ht, { ...W, mode: "save" });
    } : null);
    mn(kr, { get customBlocks() {
      return ne;
    }, get resolveGallery() {
      return H;
    }, get initialDocument() {
      return a.page.document;
    }, get editable() {
      return e(U);
    }, get ariaLabel() {
      return e(q);
    }, get isImageSource() {
      return Ga;
    }, get isFileSource() {
      return wn;
    }, get onRequestPatterns() {
      return e(ae);
    }, get onSavePattern() {
      return e(G);
    }, onReady: ds, onChange: vs, onRequestImage: (W) => {
      s(He, { ...W, kind: "image" });
    }, onRequestMedia: (W) => {
      s(He, W);
    }, header: r, footer: n, toolbarActions: k, $$slots: { header: !0, footer: !0, toolbarActions: !0 } });
  }
  var Ns = i(kr, 2);
  {
    var Bs = (r) => {
      var n = qo(), k = m(n), U = m(k), q = m(U), ae = D(q), G = i(q, 2), W = i(U, 2), ce = i(m(W), 1, !0), Me = i(W, 2);
      {
        var $e = (ee) => {
          var Oe = Eo();
          l(ee, Oe);
        };
        b(Me, (ee) => {
          e(qe) && ee($e);
        });
      }
      var et = i(Me, 2), Ke = D(et), Xe = i(et), Je = m(Xe), rt = D(Je, !0), _e = i(Je), st = i(Xe, 2);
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
      var Bt = i(k, 2);
      {
        var zt = (ee) => {
          var Oe = ta(), nt = tt(Oe);
          zr(nt, () => e(oe), (ct) => {
            {
              let yt = F(() => a.publishingTimezone || "UTC"), Jt = F(() => !!e(ve) || e(K) || e(R) > 0);
              qn(ct, { load: () => Ta(a.publicationUrl.replace(a.page.id, e(oe)), "GET"), submit: (Tt) => Ta(a.publicationUrl.replace(a.page.id, e(oe)), "POST", Tt), prepare: $a, get timezone() {
                return e(yt);
              }, get version() {
                return e(te);
              }, get changed() {
                return e(ke);
              }, get disabled() {
                return e(Ue);
              }, get draftBlocked() {
                return e(Jt);
              }, get refresh() {
                return e(Pe);
              }, onbusy: rs, onstate: (Tt) => Ea(Tt.schedule) });
            }
          }), l(ee, Oe);
        };
        b(Bt, (ee) => {
          a.publicationUrl && ee(zt);
        });
      }
      var Qt = i(Bt, 2);
      {
        var Kt = (ee) => {
          var Oe = Oo(), nt = tt(Oe), ct = i(m(nt), 2);
          {
            var yt = (_t) => {
              var Vt = Do(), Ja = tt(Vt), Br = i(Ja, 2), va = i(Br, 2);
              w(() => {
                I(Ja, "src", e(L).src), I(Ja, "alt", e(L).alt || ""), I(Br, "for", o + "-featured-alt"), I(va, "id", o + "-featured-alt"), Ut(va, e(L).alt || ""), va.disabled = e(Ue);
              }), E("input", va, (fn) => {
                s(L, { ...e(L), alt: fn.currentTarget.value }), ft();
              }), l(_t, Vt);
            };
            b(ct, (_t) => {
              e(L) && _t(yt);
            });
          }
          var Jt = i(ct, 2), Tt = m(Jt), cn = D(Tt, !0), un = i(Tt);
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
          var vn = i(nt, 2), Nr = m(vn), ea = i(Nr, 2);
          it(ea, (_t) => s(se, _t), () => e(se)), w(() => {
            Tt.disabled = e(Ue), _(cn, e(L) ? "Change featured image" : "Choose featured image"), I(Nr, "for", ze), I(ea, "id", ze), Ut(ea, e(J)), ea.disabled = e(Ue);
          }), E("click", Tt, () => {
            s(V, !0);
          }), E("input", ea, (_t) => {
            s(J, _t.currentTarget.value, !0), ft();
          }), l(ee, Oe);
        };
        b(Qt, (ee) => {
          f && ee(Kt);
        });
      }
      var ca = i(Qt, 2);
      {
        var $t = (ee) => {
          {
            let Oe = F(() => a.seriesOptions || []), nt = F(() => e(Ue) || e(K));
            li(ee, { get value() {
              return e(Le);
            }, get options() {
              return e(Oe);
            }, request: (ct, yt) => Ta(a.seriesUrl, ct, yt), get manageUrl() {
              return a.manageSeriesUrl;
            }, get disabled() {
              return e(nt);
            }, onchange: (ct) => {
              s(Le, ct), ft();
            }, onbusy: (ct) => {
              s(R, e(R) + (ct ? 1 : -1));
            } });
          }
        };
        b(ca, (ee) => {
          f && a.seriesUrl && ee($t);
        });
      }
      var ua = i(ca, 2);
      {
        let ee = F(() => (O == null ? void 0 : O.search) || null), Oe = F(() => O ? es : null);
        Ri(ua, { get seo() {
          return e(De);
        }, get taxonomyIds() {
          return e(me);
        }, get terms() {
          return e(Y);
        }, get onTagSearch() {
          return e(ee);
        }, get onTagCreate() {
          return e(Oe);
        }, onterms: (nt) => {
          s(Y, [...e(Y).filter((ct) => !nt.some((yt) => yt.id === ct.id)), ...nt]);
        }, get isPost() {
          return f;
        }, get title() {
          return e(fe);
        }, get excerpt() {
          return e(J);
        }, get locked() {
          return e(Ue);
        }, onchange: (nt) => {
          nt.seo && s(De, nt.seo), nt.taxonomyIds && s(me, nt.taxonomyIds), ft();
        }, onimage: () => {
          s(Ce, !0);
        } });
      }
      var Rr = i(ua, 2), Ur = i(m(Rr), 2), da = m(Ur), Xs = i(da), Qs = D(Xs), Dr = i(Ur, 2), Ka = m(Dr), $s = i(Dr, 2), en = D($s), Lr = i(Rr, 2);
      {
        var tn = (ee) => {
          Qi(ee, { get value() {
            return e(we);
          }, get options() {
            return a.sidebarOptions;
          }, get locked() {
            return e(Ue);
          }, onchange: (Oe) => {
            s(we, Oe), ft();
          } });
        };
        b(Lr, (ee) => {
          !f && a.sidebarOptions && ee(tn);
        });
      }
      var Or = i(Lr, 2), jr = m(Or), an = D(jr), rn = i(jr, 2);
      {
        var sn = (ee) => {
          var Oe = No();
          Ct(Oe, 21, () => e(It), Mt, (nt, ct) => {
            var yt = jo();
            let Jt;
            var Tt = D(yt, !0);
            w(() => {
              Jt = Rt(yt, 1, "outline-item", null, Jt, { subheading: e(ct).level > 2 }), _(Tt, e(ct).title);
            }), E("click", yt, () => e(c).chain().focus(e(ct).pos + 1).scrollIntoView().run()), l(nt, yt);
          }), l(ee, Oe);
        }, nn = (ee) => {
          var Oe = Bo();
          l(ee, Oe);
        };
        b(rn, (ee) => {
          e(It).length ? ee(sn) : ee(nn, -1);
        });
      }
      var on = i(Or, 4);
      {
        var ln = (ee) => {
          var Oe = zo(), nt = D(Oe);
          w(() => {
            Oe.disabled = e(Ue) || e(ve) || e(K) || e(R) > 0, _(nt, `Unpublish ${g}`);
          }), E("click", Oe, () => Ra("unpublish")), l(ee, Oe);
        };
        b(on, (ee) => {
          e(B) === "published" && ee(ln);
        });
      }
      w(() => {
        I(n, "aria-label", P + " settings"), _(ae, `${P} settings`), Rt(W, 1, `badge badge-${e(B) ?? ""}`, "svelte-19qm393"), _(ce, e(At) || (e(B) === "published" ? "Published" : "Draft")), I(et, "for", ie), _(Ke, `${P} URL`), _(rt, a.publicBase || "/"), I(_e, "id", ie), I(_e, "placeholder", "your-" + g + "-title"), _e.disabled = e(Ue) || v, aa(da, e(pe)), da.disabled = e(Ue), _(Qs, `Show ${g} title`), aa(Ka, e(Ie)), Ka.disabled = e(Ue), _(en, `Keep a title to find this ${g} in the admin, menus and browser tabs. You can hide it on
                        the website and add your own heading in the content.`), _(an, `On this ${g}`);
      }), E("click", G, ns), E("input", _e, () => {
        Ft = !1, ft();
      }), ma(_e, () => e(j), (ee) => s(j, ee)), E("change", da, (ee) => {
        s(pe, ee.currentTarget.checked, !0), ft();
      }), E("change", Ka, (ee) => {
        s(Ie, ee.currentTarget.checked, !0), ft();
      }), l(r, n);
    };
    b(Ns, (r) => {
      e(Ge) && !e(xe) && r(Bs);
    });
  }
  var xr = i(qa, 2);
  {
    var zs = (r) => {
      {
        let n = F(() => ({ ...a, page: { ...a.page, id: e(oe), version: e(te) } }));
        Va(r, { get media() {
          return N;
        }, get config() {
          return e(n);
        }, get initialImage() {
          return e(De).socialImage;
        }, onSelectImage: (k) => {
          s(De, { ...e(De), socialImage: k }), ft();
        }, onclose: () => {
          s(Ce, !1);
        } });
      }
    };
    b(xr, (r) => {
      e(Ce) && r(zs);
    });
  }
  var Sr = i(xr, 2);
  {
    var qs = (r) => {
      {
        let n = F(() => ({ ...a, page: { ...a.page, id: e(oe), version: e(te) } }));
        Va(r, { get media() {
          return N;
        }, get config() {
          return e(n);
        }, get initialImage() {
          return e(L);
        }, onSelectImage: (k) => {
          s(L, k), ft();
        }, onclose: () => {
          s(V, !1);
        } });
      }
    };
    b(Sr, (r) => {
      e(V) && r(qs);
    });
  }
  var Tr = i(Sr, 2);
  {
    var Ms = (r) => {
      yn(r, { get config() {
        return a;
      }, get editor() {
        return e(c);
      }, get request() {
        return e(ht);
      }, onclose: () => {
        s(ht, null);
      } });
    };
    b(Tr, (r) => {
      e(ht) && e(c) && r(Ms);
    });
  }
  var Cr = i(Tr, 2);
  {
    var Fs = (r) => {
      {
        let n = F(() => ({ ...a, page: { ...a.page, id: e(oe), version: e(te) } })), k = F(() => e(He).position ?? null);
        _n(r, { get editor() {
          return e(c);
        }, get media() {
          return N;
        }, get config() {
          return e(n);
        }, get index() {
          return e(He).index;
        }, get position() {
          return e(k);
        }, get range() {
          return e(He).range;
        }, onclose: () => {
          s(He, null);
        } });
      }
    }, Ks = (r) => {
      {
        let n = F(() => ({ ...a, page: { ...a.page, id: e(oe), version: e(te) } })), k = F(() => e(He).position ?? null), U = F(() => e(He).kind || "image"), q = F(() => e(He).sourceUrl || e(He).source || "");
        Va(r, { get editor() {
          return e(c);
        }, get media() {
          return N;
        }, get config() {
          return e(n);
        }, get index() {
          return e(He).index;
        }, get position() {
          return e(k);
        }, get range() {
          return e(He).range;
        }, get kind() {
          return e(U);
        }, get initialSource() {
          return e(q);
        }, onclose: () => {
          s(He, null);
        } });
      }
    };
    b(Cr, (r) => {
      e(He) && e(c) && e(He).kind === "gallery" ? r(Fs) : e(He) && e(c) && r(Ks, 1);
    });
  }
  var Xt = i(Cr, 2), Ir = m(Xt), Pr = m(Ir), Js = m(Pr), Vs = D(Js), Ar = i(Pr), Ma = m(Ar), Er = i(Ma), Ys = i(Ar), Gs = i(Ir, 2);
  {
    var Hs = (r) => {
      var n = Jo(), k = m(n);
      {
        var U = (G) => {
          var W = Mo();
          l(G, W);
        }, q = (G) => {
          var W = Fo(), ce = m(W), Me = D(ce, !0), $e = i(ce);
          w(() => _(Me, e(Be))), E("click", $e, ar), l(G, W);
        }, ae = (G) => {
          var W = Ko();
          let ce;
          w(() => {
            I(W, "title", "Private " + g + " preview"), I(W, "srcdoc", e(Q)), ce = Rt(W, 1, "", null, ce, { mobile: e(Se) === "mobile" });
          }), l(G, W);
        };
        b(k, (G) => {
          e(vt) ? G(U) : e(Be) ? G(q, 1) : G(ae, -1);
        });
      }
      l(r, n);
    };
    b(Gs, (r) => {
      e(h) && r(Hs);
    });
  }
  it(Xt, (r) => ge = r, () => ge);
  var Fa = i(Xt, 2), Ws = m(Fa);
  {
    var Zs = (r) => {
      var n = Go(), k = tt(n), U = D(k), q = i(k, 2);
      {
        var ae = (_e) => {
          var st = Vo(), St = D(st, !0);
          w(() => _(St, e(de).message)), l(_e, st);
        };
        b(q, (_e) => {
          e(de).message && _e(ae);
        });
      }
      var G = i(q, 4), W = m(G);
      {
        var ce = (_e) => {
          var st = Yo(), St = tt(st), mt = D(St, !0);
          w(() => _(mt, e(de).schedule.title)), l(_e, st);
        };
        b(W, (_e) => {
          e(de).schedule.title && _e(ce);
        });
      }
      var Me = i(W), $e = i(Me), et = D($e, !0), Ke = i($e), Xe = i(G, 2), Je = m(Xe), rt = i(Je, 2);
      w((_e) => {
        I(k, "id", o + "-publish-now-title"), _(U, `Publish this ${g} now?`), _(Me, ` Saved version ${e(de).schedule.version ?? ""} · `), I($e, "datetime", e(de).schedule.at), _(et, _e), _(Ke, ` · ${(a.publishingTimezone || "UTC") ?? ""}`), rt.disabled = e(Ue);
      }, [() => new Intl.DateTimeFormat(void 0, { timeZone: a.publishingTimezone || "UTC", dateStyle: "medium", timeStyle: "short" }).format(new Date(e(de).schedule.at))]), E("click", Je, () => Ve.close()), E("click", rt, as), l(r, n);
    };
    b(Ws, (r) => {
      e(de) && r(Zs);
    });
  }
  it(Fa, (r) => Ve = r, () => Ve), it(oa, (r) => M = r, () => M), w(() => {
    ir = Rt(oa, 1, "block-editor-shell", null, ir, { "focus-mode": e(xe) }), ur = Rt(ja, 1, "editor-save-status", null, ur, { "needs-attention": e(ke) || e(K) }), _(gs, e(xa)), Na.disabled = !e(ke) || e(je) || e(Ue) || e(K), Ba.disabled = e(Ue) || !e(c), za.disabled = e(Ue) || !e(c), wr = Rt(qa, 1, "writing-layout", null, wr, { "settings-hidden": !e(Ge) || e(xe) }), I(Xt, "aria-label", P + " preview"), _(Vs, `${P} preview`), I(Ma, "aria-pressed", e(Se) === "desktop"), I(Er, "aria-pressed", e(Se) === "mobile"), I(Fa, "aria-labelledby", o + "-publish-now-title");
  }), E("click", Na, () => xt().catch(() => {
  })), E("click", Ba, () => ar()), E("focusout", la, (r) => {
    r.currentTarget.contains(r.relatedTarget) || (r.currentTarget.open = !1);
  }), E("click", za, () => Ua()), ya("close", Xt, () => {
    ge.open || tr();
  }), E("click", Ma, () => {
    s(Se, "desktop");
  }), E("click", Er, () => {
    s(Se, "mobile");
  }), E("click", Ys, tr), l(u, oa), Ot();
}
Dt(["click", "focusout", "change", "keydown", "input"]);
export {
  rl as default
};
