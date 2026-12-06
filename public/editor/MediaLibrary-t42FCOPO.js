import { B as fh, p as Ss, i as D, d as dn, s as O, c as S, f as M, e as fs, a as kr, b as sd, t as ro, g as js, h as Ws, k as Xo } from "./disclose-version-sMFylMtK.js";
import { a as nn, b as Bn, o as hh } from "./index-client-BXbZqQ9Q.js";
import { x as ph, d as tr, p as Oi, s as k, c as C, f as y, g as c, b as T, e as A, n as Vi, h as B, i as Ai, j as z, k as re, o as _, aA as so, l as wt, aB as mh, G as Jn, aC as oo, a as Zr, m as cn, u as rs, q as Mn, aD as ss, D as Rl, L as $o, H as Pl, aE as Us, F as gh } from "./main-D1SNM3Tj.js";
import { e as Gn, i as wi } from "./each-sBgdWjt4.js";
import { p as se } from "./props-DActbi63.js";
const yh = Symbol("NaN");
function bh(n, e, t) {
  var i = new fh(n);
  ph(() => {
    var r = e();
    r !== r && (r = yh), i.ensure(r, t);
  });
}
function Ft(n) {
  this.content = n;
}
Ft.prototype = { constructor: Ft, find: function(n) {
  for (var e = 0; e < this.content.length; e += 2) if (this.content[e] === n) return e;
  return -1;
}, get: function(n) {
  var e = this.find(n);
  return e == -1 ? void 0 : this.content[e + 1];
}, update: function(n, e, t) {
  var i = t && t != n ? this.remove(t) : this, r = i.find(n), s = i.content.slice();
  return r == -1 ? s.push(t || n, e) : (s[r + 1] = e, t && (s[r] = t)), new Ft(s);
}, remove: function(n) {
  var e = this.find(n);
  if (e == -1) return this;
  var t = this.content.slice();
  return t.splice(e, 2), new Ft(t);
}, addToStart: function(n, e) {
  return new Ft([n, e].concat(this.remove(n).content));
}, addToEnd: function(n, e) {
  var t = this.remove(n).content.slice();
  return t.push(n, e), new Ft(t);
}, addBefore: function(n, e, t) {
  var i = this.remove(e), r = i.content.slice(), s = i.find(n);
  return r.splice(s == -1 ? r.length : s, 0, e, t), new Ft(r);
}, forEach: function(n) {
  for (var e = 0; e < this.content.length; e += 2) n(this.content[e], this.content[e + 1]);
}, prepend: function(n) {
  return n = Ft.from(n), n.size ? new Ft(n.content.concat(this.subtract(n).content)) : this;
}, append: function(n) {
  return n = Ft.from(n), n.size ? new Ft(this.subtract(n).content.concat(n.content)) : this;
}, subtract: function(n) {
  var e = this;
  n = Ft.from(n);
  for (var t = 0; t < n.content.length; t += 2) e = e.remove(n.content[t]);
  return e;
}, toObject: function() {
  var n = {};
  return this.forEach(function(e, t) {
    n[e] = t;
  }), n;
}, get size() {
  return this.content.length >> 1;
} };
Ft.from = function(n) {
  if (n instanceof Ft) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Ft(e);
};
function od(n, e, t) {
  for (let i = 0; ; i++) {
    if (i == n.childCount || i == e.childCount) return n.childCount == e.childCount ? null : t;
    let r = n.child(i), s = e.child(i);
    if (r == s) {
      t += r.nodeSize;
      continue;
    }
    if (!r.sameMarkup(s)) return t;
    if (r.isText && r.text != s.text) {
      let o = r.text, a = s.text, l = 0;
      for (; o[l] == a[l]; l++) t++;
      return l && l < o.length && l < a.length && cd(o.charCodeAt(l - 1)) && ld(o.charCodeAt(l)) && t--, t;
    }
    if (r.content.size || s.content.size) {
      let o = od(r.content, s.content, t + 1);
      if (o != null) return o;
    }
    t += r.nodeSize;
  }
}
function ad(n, e, t, i) {
  for (let r = n.childCount, s = e.childCount; ; ) {
    if (r == 0 || s == 0) return r == s ? null : { a: t, b: i };
    let o = n.child(--r), a = e.child(--s), l = o.nodeSize;
    if (o == a) {
      t -= l, i -= l;
      continue;
    }
    if (!o.sameMarkup(a)) return { a: t, b: i };
    if (o.isText && o.text != a.text) {
      let d = o.text, u = a.text, f = d.length, h = u.length;
      for (; f > 0 && h > 0 && d[f - 1] == u[h - 1]; )
        f--, h--, t--, i--;
      return f && h && f < d.length && cd(d.charCodeAt(f - 1)) && ld(d.charCodeAt(f)) && (t++, i++), { a: t, b: i };
    }
    if (o.content.size || a.content.size) {
      let d = ad(o.content, a.content, t - 1, i - 1);
      if (d) return d;
    }
    t -= l, i -= l;
  }
}
function ld(n) {
  return n >= 56320 && n < 57344;
}
function cd(n) {
  return n >= 55296 && n < 56320;
}
class N {
  constructor(e, t) {
    if (this.content = e, this.size = t || 0, t == null) for (let i = 0; i < e.length; i++) this.size += e[i].nodeSize;
  }
  nodesBetween(e, t, i, r = 0, s) {
    for (let o = 0, a = 0; a < t; o++) {
      let l = this.content[o], d = a + l.nodeSize;
      if (d > e && i(l, r + a, s || null, o) !== !1 && l.content.size) {
        let u = a + 1;
        l.nodesBetween(Math.max(0, e - u), Math.min(l.content.size, t - u), i, r + u);
      }
      a = d;
    }
  }
  descendants(e) {
    this.nodesBetween(0, this.size, e);
  }
  textBetween(e, t, i, r) {
    let s = "", o = !0;
    return this.nodesBetween(e, t, (a, l) => {
      let d = a.isText ? a.text.slice(Math.max(e, l) - l, t - l) : a.isLeaf ? r ? typeof r == "function" ? r(a) : r : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
      a.isBlock && (a.isLeaf && d || a.isTextblock) && i && (o ? o = !1 : s += i), s += d;
    }, 0), s;
  }
  append(e) {
    if (!e.size) return this;
    if (!this.size) return e;
    let t = this.lastChild, i = e.firstChild, r = this.content.slice(), s = 0;
    for (t.isText && t.sameMarkup(i) && (r[r.length - 1] = t.withText(t.text + i.text), s = 1); s < e.content.length; s++) r.push(e.content[s]);
    return new N(r, this.size + e.size);
  }
  cut(e, t = this.size) {
    if (e == 0 && t == this.size) return this;
    let i = [], r = 0;
    if (t > e) for (let s = 0, o = 0; o < t; s++) {
      let a = this.content[s], l = o + a.nodeSize;
      l > e && ((o < e || l > t) && (a.isText ? a = a.cut(Math.max(0, e - o), Math.min(a.text.length, t - o)) : a = a.cut(Math.max(0, e - o - 1), Math.min(a.content.size, t - o - 1))), i.push(a), r += a.nodeSize), o = l;
    }
    return new N(i, r);
  }
  cutByIndex(e, t) {
    return e == t ? N.empty : e == 0 && t == this.content.length ? this : new N(this.content.slice(e, t));
  }
  replaceChild(e, t) {
    let i = this.content[e];
    if (i == t) return this;
    let r = this.content.slice(), s = this.size + t.nodeSize - i.nodeSize;
    return r[e] = t, new N(r, s);
  }
  addToStart(e) {
    return new N([e].concat(this.content), this.size + e.nodeSize);
  }
  addToEnd(e) {
    return new N(this.content.concat(e), this.size + e.nodeSize);
  }
  eq(e) {
    if (this.content.length != e.content.length) return !1;
    for (let t = 0; t < this.content.length; t++) if (!this.content[t].eq(e.content[t])) return !1;
    return !0;
  }
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  get childCount() {
    return this.content.length;
  }
  child(e) {
    let t = this.content[e];
    if (!t) throw new RangeError("Index " + e + " out of range for " + this);
    return t;
  }
  maybeChild(e) {
    return this.content[e] || null;
  }
  forEach(e) {
    for (let t = 0, i = 0; t < this.content.length; t++) {
      let r = this.content[t];
      e(r, i, t), i += r.nodeSize;
    }
  }
  findDiffStart(e, t = 0) {
    return od(this, e, t);
  }
  findDiffEnd(e, t = this.size, i = e.size) {
    return ad(this, e, t, i);
  }
  findIndex(e) {
    if (e == 0) return qs(0, e);
    if (e == this.size) return qs(this.content.length, e);
    if (e > this.size || e < 0) throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, i = 0; ; t++) {
      let r = this.child(t), s = i + r.nodeSize;
      if (s >= e)
        return s == e ? qs(t + 1, s) : qs(t, i);
      i = s;
    }
  }
  toString() {
    return "<" + this.toStringInner() + ">";
  }
  toStringInner() {
    return this.content.join(", ");
  }
  toJSON() {
    return this.content.length ? this.content.map((e) => e.toJSON()) : null;
  }
  static fromJSON(e, t) {
    if (!t) return N.empty;
    if (!Array.isArray(t)) throw new RangeError("Invalid input for Fragment.fromJSON");
    return N.fromArray(t.map(e.nodeFromJSON));
  }
  static fromArray(e) {
    if (!e.length) return N.empty;
    let t, i = 0;
    for (let r = 0; r < e.length; r++) {
      let s = e[r];
      i += s.nodeSize, r && s.isText && e[r - 1].sameMarkup(s) ? (t || (t = e.slice(0, r)), t[t.length - 1] = s.withText(t[t.length - 1].text + s.text)) : t && t.push(s);
    }
    return new N(t || e, i);
  }
  static from(e) {
    if (!e) return N.empty;
    if (e instanceof N) return e;
    if (Array.isArray(e)) return this.fromArray(e);
    if (e.attrs) return new N([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
N.empty = new N([], 0);
const Qo = { index: 0, offset: 0 };
function qs(n, e) {
  return Qo.index = n, Qo.offset = e, Qo;
}
function ao(n, e) {
  if (n === e) return !0;
  if (!(n && typeof n == "object") || !(e && typeof e == "object")) return !1;
  let t = Array.isArray(n);
  if (Array.isArray(e) != t) return !1;
  if (t) {
    if (n.length != e.length) return !1;
    for (let i = 0; i < n.length; i++) if (!ao(n[i], e[i])) return !1;
  } else {
    for (let i in n) if (!(i in e) || !ao(n[i], e[i])) return !1;
    for (let i in e) if (!(i in n)) return !1;
  }
  return !0;
}
let Le = class pa {
  constructor(e, t) {
    this.type = e, this.attrs = t;
  }
  addToSet(e) {
    let t, i = !1;
    for (let r = 0; r < e.length; r++) {
      let s = e[r];
      if (this.eq(s)) return e;
      if (this.type.excludes(s.type))
        t || (t = e.slice(0, r));
      else {
        if (s.type.excludes(this.type))
          return e;
        !i && s.type.rank > this.type.rank && (t || (t = e.slice(0, r)), t.push(this), i = !0), t && t.push(s);
      }
    }
    return t || (t = e.slice()), i || t.push(this), t;
  }
  removeFromSet(e) {
    for (let t = 0; t < e.length; t++) if (this.eq(e[t])) return e.slice(0, t).concat(e.slice(t + 1));
    return e;
  }
  isInSet(e) {
    for (let t = 0; t < e.length; t++) if (this.eq(e[t])) return !0;
    return !1;
  }
  eq(e) {
    return this == e || this.type == e.type && ao(this.attrs, e.attrs);
  }
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  static fromJSON(e, t) {
    if (!t) throw new RangeError("Invalid input for Mark.fromJSON");
    let i = e.marks[t.type];
    if (!i) throw new RangeError(`There is no mark type ${t.type} in this schema`);
    return i.create(t.attrs);
  }
  static sameSet(e, t) {
    if (e == t) return !0;
    if (e.length != t.length) return !1;
    for (let i = 0; i < e.length; i++) if (!e[i].eq(t[i])) return !1;
    return !0;
  }
  static setFrom(e) {
    if (!e || Array.isArray(e) && e.length == 0) return pa.none;
    if (e instanceof pa) return [e];
    let t = e.slice();
    return t.sort((i, r) => i.type.rank - r.type.rank), t;
  }
};
Le.none = [];
class hs extends Error {
}
class U {
  constructor(e, t, i) {
    this.content = e, this.openStart = t, this.openEnd = i;
  }
  get size() {
    return this.content.size - this.openStart - this.openEnd;
  }
  insertAt(e, t) {
    let i = ud(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return i && new U(i, this.openStart, this.openEnd);
  }
  removeBetween(e, t) {
    return new U(dd(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
  }
  eq(e) {
    return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
  }
  toString() {
    return this.content + "(" + this.openStart + "," + this.openEnd + ")";
  }
  toJSON() {
    if (!this.content.size) return null;
    let e = { content: this.content.toJSON() };
    return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e;
  }
  static fromJSON(e, t) {
    if (!t) return U.empty;
    let i = t.openStart || 0, r = t.openEnd || 0;
    if (typeof i != "number" || typeof r != "number") throw new RangeError("Invalid input for Slice.fromJSON");
    return new U(N.fromJSON(e, t.content), i, r);
  }
  static maxOpen(e, t = !0) {
    let i = 0, r = 0;
    for (let s = e.firstChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.firstChild) i++;
    for (let s = e.lastChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.lastChild) r++;
    return new U(e, i, r);
  }
}
U.empty = new U(N.empty, 0, 0);
function dd(n, e, t) {
  let { index: i, offset: r } = n.findIndex(e), s = n.maybeChild(i), { index: o, offset: a } = n.findIndex(t);
  if (r == e || s.isText) {
    if (a != t && !n.child(o).isText) throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (i != o) throw new RangeError("Removing non-flat range");
  return n.replaceChild(i, s.copy(dd(s.content, e - r - 1, t - r - 1)));
}
function ud(n, e, t, i, r, s) {
  let { index: o, offset: a } = n.findIndex(e), l = n.maybeChild(o);
  if (a == e || l.isText)
    return s && i <= 0 && r <= 0 && !s.canReplace(o, o, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let d = ud(l.content, e - a - 1, t, o == 0 ? i - 1 : 0, o == n.childCount - 1 ? r - 1 : 0, l);
  return d && n.replaceChild(o, l.copy(d));
}
function vh(n, e, t) {
  if (t.openStart > n.depth) throw new hs("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd) throw new hs("Inconsistent open depths");
  return fd(n, e, t, 0);
}
function fd(n, e, t, i) {
  let r = n.index(i), s = n.node(i);
  if (r == e.index(i) && i < n.depth - t.openStart) {
    let o = fd(n, e, t, i + 1);
    return s.copy(s.content.replaceChild(r, o));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == i && e.depth == i) {
      let o = n.parent, a = o.content;
      return Ki(o, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: o, end: a } = kh(t, n);
      return Ki(s, pd(n, o, a, e, i));
    }
  else return Ki(s, lo(n, e, i));
}
function hd(n, e) {
  if (!e.type.compatibleContent(n.type)) throw new hs("Cannot join " + e.type.name + " onto " + n.type.name);
}
function ma(n, e, t) {
  let i = n.node(t);
  return hd(i, e.node(t)), i;
}
function qi(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function as(n, e, t, i) {
  let r = (e || n).node(t), s = 0, o = e ? e.index(t) : r.childCount;
  n && (s = n.index(t), n.depth > t ? s++ : n.textOffset && (qi(n.nodeAfter, i), s++));
  for (let a = s; a < o; a++) qi(r.child(a), i);
  e && e.depth == t && e.textOffset && qi(e.nodeBefore, i);
}
function Ki(n, e) {
  if (!n.type.validContent(e)) throw new hs("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function pd(n, e, t, i, r) {
  let s = n.depth > r && ma(n, e, r + 1), o = i.depth > r && ma(t, i, r + 1), a = [];
  return as(null, n, r, a), s && o && e.index(r) == t.index(r) ? (hd(s, o), qi(Ki(s, pd(n, e, t, i, r + 1)), a)) : (s && qi(Ki(s, lo(n, e, r + 1)), a), as(e, t, r, a), o && qi(Ki(o, lo(t, i, r + 1)), a)), as(i, null, r, a), new N(a);
}
function lo(n, e, t) {
  let i = [];
  if (as(null, n, t, i), n.depth > t) {
    let r = ma(n, e, t + 1);
    qi(Ki(r, lo(n, e, t + 1)), i);
  }
  return as(e, null, t, i), new N(i);
}
function kh(n, e) {
  let t = e.depth - n.openStart, r = e.node(t).copy(n.content);
  for (let s = t - 1; s >= 0; s--) r = e.node(s).copy(N.from(r));
  return { start: r.resolveNoCache(n.openStart + t), end: r.resolveNoCache(r.content.size - n.openEnd - t) };
}
class ps {
  constructor(e, t, i) {
    this.pos = e, this.path = t, this.parentOffset = i, this.depth = t.length / 3 - 1;
  }
  resolveDepth(e) {
    return e == null ? this.depth : e < 0 ? this.depth + e : e;
  }
  get parent() {
    return this.node(this.depth);
  }
  get doc() {
    return this.node(0);
  }
  node(e) {
    return this.path[this.resolveDepth(e) * 3];
  }
  index(e) {
    return this.path[this.resolveDepth(e) * 3 + 1];
  }
  indexAfter(e) {
    return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1);
  }
  start(e) {
    return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1;
  }
  end(e) {
    return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size;
  }
  before(e) {
    if (e = this.resolveDepth(e), !e) throw new RangeError("There is no position before the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
  }
  after(e) {
    if (e = this.resolveDepth(e), !e) throw new RangeError("There is no position after the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
  }
  get textOffset() {
    return this.pos - this.path[this.path.length - 1];
  }
  get nodeAfter() {
    let e = this.parent, t = this.index(this.depth);
    if (t == e.childCount) return null;
    let i = this.pos - this.path[this.path.length - 1], r = e.child(t);
    return i ? e.child(t).cut(i) : r;
  }
  get nodeBefore() {
    let e = this.index(this.depth), t = this.pos - this.path[this.path.length - 1];
    return t ? this.parent.child(e).cut(0, t) : e == 0 ? null : this.parent.child(e - 1);
  }
  posAtIndex(e, t) {
    t = this.resolveDepth(t);
    let i = this.path[t * 3], r = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
    for (let s = 0; s < e; s++) r += i.child(s).nodeSize;
    return r;
  }
  marks() {
    let e = this.parent, t = this.index();
    if (e.content.size == 0) return Le.none;
    if (this.textOffset) return e.child(t).marks;
    let i = e.maybeChild(t - 1), r = e.maybeChild(t);
    if (!i) {
      let a = i;
      i = r, r = a;
    }
    let s = i.marks;
    for (var o = 0; o < s.length; o++) s[o].type.spec.inclusive === !1 && (!r || !s[o].isInSet(r.marks)) && (s = s[o--].removeFromSet(s));
    return s;
  }
  marksAcross(e) {
    let t = this.parent.maybeChild(this.index());
    if (!t || !t.isInline) return null;
    let i = t.marks, r = e.parent.maybeChild(e.index());
    for (var s = 0; s < i.length; s++) i[s].type.spec.inclusive === !1 && (!r || !i[s].isInSet(r.marks)) && (i = i[s--].removeFromSet(i));
    return i;
  }
  sharedDepth(e) {
    for (let t = this.depth; t > 0; t--) if (this.start(t) <= e && this.end(t) >= e) return t;
    return 0;
  }
  blockRange(e = this, t) {
    if (e.pos < this.pos) return e.blockRange(this);
    for (let i = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); i >= 0; i--) if (e.pos <= this.end(i) && (!t || t(this.node(i)))) return new co(this, e, i);
    return null;
  }
  sameParent(e) {
    return this.pos - this.parentOffset == e.pos - e.parentOffset;
  }
  max(e) {
    return e.pos > this.pos ? e : this;
  }
  min(e) {
    return e.pos < this.pos ? e : this;
  }
  toString() {
    let e = "";
    for (let t = 1; t <= this.depth; t++) e += (e ? "/" : "") + this.node(t).type.name + "_" + this.index(t - 1);
    return e + ":" + this.parentOffset;
  }
  static resolve(e, t) {
    if (!(t >= 0 && t <= e.content.size)) throw new RangeError("Position " + t + " out of range");
    let i = [], r = 0, s = t;
    for (let o = e; ; ) {
      let { index: a, offset: l } = o.content.findIndex(s), d = s - l;
      if (i.push(o, a, r + l), !d || (o = o.child(a), o.isText)) break;
      s = d - 1, r += l + 1;
    }
    return new ps(t, i, s);
  }
  static resolveCached(e, t) {
    let i = Bl.get(e);
    if (i)
      for (let s = 0; s < i.elts.length; s++) {
        let o = i.elts[s];
        if (o.pos == t) return o;
      }
    else
      Bl.set(e, i = new wh());
    let r = i.elts[i.i] = ps.resolve(e, t);
    return i.i = (i.i + 1) % xh, r;
  }
}
class wh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const xh = 12, Bl = /* @__PURE__ */ new WeakMap();
class co {
  constructor(e, t, i) {
    this.$from = e, this.$to = t, this.depth = i;
  }
  get start() {
    return this.$from.before(this.depth + 1);
  }
  get end() {
    return this.$to.after(this.depth + 1);
  }
  get parent() {
    return this.$from.node(this.depth);
  }
  get startIndex() {
    return this.$from.index(this.depth);
  }
  get endIndex() {
    return this.$to.indexAfter(this.depth);
  }
}
const Sh = /* @__PURE__ */ Object.create(null);
let Hi = class ga {
  constructor(e, t, i, r = Le.none) {
    this.type = e, this.attrs = t, this.marks = r, this.content = i || N.empty;
  }
  get children() {
    return this.content.content;
  }
  get nodeSize() {
    return this.isLeaf ? 1 : 2 + this.content.size;
  }
  get childCount() {
    return this.content.childCount;
  }
  child(e) {
    return this.content.child(e);
  }
  maybeChild(e) {
    return this.content.maybeChild(e);
  }
  forEach(e) {
    this.content.forEach(e);
  }
  nodesBetween(e, t, i, r = 0) {
    this.content.nodesBetween(e, t, i, r, this);
  }
  descendants(e) {
    this.nodesBetween(0, this.content.size, e);
  }
  get textContent() {
    return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
  }
  textBetween(e, t, i, r) {
    return this.content.textBetween(e, t, i, r);
  }
  get firstChild() {
    return this.content.firstChild;
  }
  get lastChild() {
    return this.content.lastChild;
  }
  eq(e) {
    return this == e || this.sameMarkup(e) && this.content.eq(e.content);
  }
  sameMarkup(e) {
    return this.hasMarkup(e.type, e.attrs, e.marks);
  }
  hasMarkup(e, t, i) {
    return this.type == e && ao(this.attrs, t || e.defaultAttrs || Sh) && Le.sameSet(this.marks, i || Le.none);
  }
  copy(e = null) {
    return e == this.content ? this : new ga(this.type, this.attrs, e, this.marks);
  }
  mark(e) {
    return e == this.marks ? this : new ga(this.type, this.attrs, this.content, e);
  }
  cut(e, t = this.content.size) {
    return e == 0 && t == this.content.size ? this : this.copy(this.content.cut(e, t));
  }
  slice(e, t = this.content.size, i = !1) {
    if (e == t) return U.empty;
    let r = this.resolve(e), s = this.resolve(t), o = i ? 0 : r.sharedDepth(t), a = r.start(o), d = r.node(o).content.cut(r.pos - a, s.pos - a);
    return new U(d, r.depth - o, s.depth - o);
  }
  replace(e, t, i) {
    return vh(this.resolve(e), this.resolve(t), i);
  }
  nodeAt(e) {
    for (let t = this; ; ) {
      let { index: i, offset: r } = t.content.findIndex(e);
      if (t = t.maybeChild(i), !t) return null;
      if (r == e || t.isText) return t;
      e -= r + 1;
    }
  }
  childAfter(e) {
    let { index: t, offset: i } = this.content.findIndex(e);
    return { node: this.content.maybeChild(t), index: t, offset: i };
  }
  childBefore(e) {
    if (e == 0) return { node: null, index: 0, offset: 0 };
    let { index: t, offset: i } = this.content.findIndex(e);
    if (i < e) return { node: this.content.child(t), index: t, offset: i };
    let r = this.content.child(t - 1);
    return { node: r, index: t - 1, offset: i - r.nodeSize };
  }
  resolve(e) {
    return ps.resolveCached(this, e);
  }
  resolveNoCache(e) {
    return ps.resolve(this, e);
  }
  rangeHasMark(e, t, i) {
    let r = !1;
    return t > e && this.nodesBetween(e, t, (s) => (i.isInSet(s.marks) && (r = !0), !r)), r;
  }
  get isBlock() {
    return this.type.isBlock;
  }
  get isTextblock() {
    return this.type.isTextblock;
  }
  get inlineContent() {
    return this.type.inlineContent;
  }
  get isInline() {
    return this.type.isInline;
  }
  get isText() {
    return this.type.isText;
  }
  get isLeaf() {
    return this.type.isLeaf;
  }
  get isAtom() {
    return this.type.isAtom;
  }
  toString() {
    if (this.type.spec.toDebugString) return this.type.spec.toDebugString(this);
    let e = this.type.name;
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), md(this.marks, e);
  }
  contentMatchAt(e) {
    let t = this.type.contentMatch.matchFragment(this.content, 0, e);
    if (!t) throw new Error("Called contentMatchAt on a node with invalid content");
    return t;
  }
  canReplace(e, t, i = N.empty, r = 0, s = i.childCount) {
    let o = this.contentMatchAt(e).matchFragment(i, r, s), a = o && o.matchFragment(this.content, t);
    if (!a || !a.validEnd) return !1;
    for (let l = r; l < s; l++) if (!this.type.allowsMarks(i.child(l).marks)) return !1;
    return !0;
  }
  canReplaceWith(e, t, i, r) {
    if (r && !this.type.allowsMarks(r)) return !1;
    let s = this.contentMatchAt(e).matchType(i), o = s && s.matchFragment(this.content, t);
    return o ? o.validEnd : !1;
  }
  canAppend(e) {
    return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
  }
  check() {
    this.type.checkContent(this.content), zl(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Le.none;
    for (let t = 0; t < this.marks.length; t++) {
      let i = this.marks[t];
      zl(i.type.attrs, i.attrs, "mark", i.type.name), e = i.addToSet(e);
    }
    if (!Le.sameSet(e, this.marks)) throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((t) => t.type.name)}`);
    this.content.forEach((t) => t.check());
  }
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((t) => t.toJSON())), e;
  }
  static fromJSON(e, t) {
    if (!t) throw new RangeError("Invalid input for Node.fromJSON");
    let i;
    if (t.marks) {
      if (!Array.isArray(t.marks)) throw new RangeError("Invalid mark data for Node.fromJSON");
      i = t.marks.map(e.markFromJSON);
    }
    if (t.type == "text") {
      if (typeof t.text != "string") throw new RangeError("Invalid text node in JSON");
      return e.text(t.text, i);
    }
    let r = N.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, r, i);
  }
};
Hi.prototype.text = void 0;
class uo extends Hi {
  constructor(e, t, i, r) {
    if (super(e, t, null, r), !i) throw new RangeError("Empty text nodes are not allowed");
    this.text = i;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : md(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(e, t) {
    return this.text.slice(e, t);
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(e) {
    return e == this.marks ? this : new uo(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new uo(this.type, this.attrs, e, this.marks);
  }
  cut(e = 0, t = this.text.length) {
    return e == 0 && t == this.text.length ? this : this.withText(this.text.slice(e, t));
  }
  eq(e) {
    return this.sameMarkup(e) && this.text == e.text;
  }
  toJSON() {
    let e = super.toJSON();
    return e.text = this.text, e;
  }
}
function md(n, e) {
  for (let t = n.length - 1; t >= 0; t--) e = n[t].type.name + "(" + e + ")";
  return e;
}
function zl(n, e, t, i) {
  for (let r in e) if (!(r in n)) throw new RangeError(`Unsupported attribute ${r} for ${t} of type ${i}`);
  for (let r in n)
    n[r].validate && n[r].validate(e[r]);
}
class Xi {
  constructor(e) {
    this.validEnd = e, this.next = [], this.wrapCache = [];
  }
  static parse(e, t) {
    let i = new Ch(e, t);
    if (i.next == null) return Xi.empty;
    let r = gd(i);
    i.next && i.err("Unexpected trailing text");
    let s = Dh(Ah(r));
    return Ih(s, i), s;
  }
  matchType(e) {
    for (let t = 0; t < this.next.length; t++) if (this.next[t].type == e) return this.next[t].next;
    return null;
  }
  matchFragment(e, t = 0, i = e.childCount) {
    let r = this;
    for (let s = t; r && s < i; s++) r = r.matchType(e.child(s).type);
    return r;
  }
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  get defaultType() {
    for (let e = 0; e < this.next.length; e++) {
      let { type: t } = this.next[e];
      if (!(t.isText || t.hasRequiredAttrs())) return t;
    }
    return null;
  }
  compatible(e) {
    for (let t = 0; t < this.next.length; t++) for (let i = 0; i < e.next.length; i++) if (this.next[t].type == e.next[i].type) return !0;
    return !1;
  }
  fillBefore(e, t = !1, i = 0) {
    let r = [this];
    function s(o, a) {
      let l = o.matchFragment(e, i);
      if (l && (!t || l.validEnd)) return N.from(a.map((d) => d.createAndFill()));
      for (let d = 0; d < o.next.length; d++) {
        let { type: u, next: f } = o.next[d];
        if (!(u.isText || u.hasRequiredAttrs()) && r.indexOf(f) == -1) {
          r.push(f);
          let h = s(f, a.concat(u));
          if (h) return h;
        }
      }
      return null;
    }
    return s(this, []);
  }
  findWrapping(e) {
    for (let i = 0; i < this.wrapCache.length; i += 2) if (this.wrapCache[i] == e) return this.wrapCache[i + 1];
    let t = this.computeWrapping(e);
    return this.wrapCache.push(e, t), t;
  }
  computeWrapping(e) {
    let t = /* @__PURE__ */ Object.create(null), i = [{ match: this, type: null, via: null }];
    for (; i.length; ) {
      let r = i.shift(), s = r.match;
      if (s.matchType(e)) {
        let o = [];
        for (let a = r; a.type; a = a.via) o.push(a.type);
        return o.reverse();
      }
      for (let o = 0; o < s.next.length; o++) {
        let { type: a, next: l } = s.next[o];
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in t) && (!r.type || l.validEnd) && (i.push({ match: a.contentMatch, type: a, via: r }), t[a.name] = !0);
      }
    }
    return null;
  }
  get edgeCount() {
    return this.next.length;
  }
  edge(e) {
    if (e >= this.next.length) throw new RangeError(`There's no ${e}th edge in this content match`);
    return this.next[e];
  }
  toString() {
    let e = [];
    function t(i) {
      e.push(i);
      for (let r = 0; r < i.next.length; r++) e.indexOf(i.next[r].next) == -1 && t(i.next[r].next);
    }
    return t(this), e.map((i, r) => {
      let s = r + (i.validEnd ? "*" : " ") + " ";
      for (let o = 0; o < i.next.length; o++) s += (o ? ", " : "") + i.next[o].type.name + "->" + e.indexOf(i.next[o].next);
      return s;
    }).join(`
`);
  }
}
Xi.empty = new Xi(!0);
class Ch {
  constructor(e, t) {
    this.string = e, this.nodeTypes = t, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
  }
  get next() {
    return this.tokens[this.pos];
  }
  eat(e) {
    return this.next == e && (this.pos++ || !0);
  }
  err(e) {
    throw new SyntaxError(e + " (in content expression '" + this.string + "')");
  }
}
function gd(n) {
  let e = [];
  do
    e.push(Mh(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Mh(n) {
  let e = [];
  do
    e.push(Eh(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Eh(n) {
  let e = Oh(n);
  for (; ; )
    if (n.eat("+")) e = { type: "plus", expr: e };
    else if (n.eat("*")) e = { type: "star", expr: e };
    else if (n.eat("?")) e = { type: "opt", expr: e };
    else if (n.eat("{")) e = Nh(n, e);
    else break;
  return e;
}
function Ll(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Nh(n, e) {
  let t = Ll(n), i = t;
  return n.eat(",") && (n.next != "}" ? i = Ll(n) : i = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: i, expr: e };
}
function Th(n, e) {
  let t = n.nodeTypes, i = t[e];
  if (i) return [i];
  let r = [];
  for (let s in t) {
    let o = t[s];
    o.isInGroup(e) && r.push(o);
  }
  return r.length == 0 && n.err("No node type or group '" + e + "' found"), r;
}
function Oh(n) {
  if (n.eat("(")) {
    let e = gd(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Th(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Ah(n) {
  let e = [[]];
  return r(s(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function i(o, a, l) {
    let d = { term: l, to: a };
    return e[o].push(d), d;
  }
  function r(o, a) {
    o.forEach((l) => l.to = a);
  }
  function s(o, a) {
    if (o.type == "choice")
      return o.exprs.reduce((l, d) => l.concat(s(d, a)), []);
    if (o.type == "seq")
      for (let l = 0; ; l++) {
        let d = s(o.exprs[l], a);
        if (l == o.exprs.length - 1) return d;
        r(d, a = t());
      }
    else if (o.type == "star") {
      let l = t();
      return i(a, l), r(s(o.expr, l), l), [i(l)];
    } else if (o.type == "plus") {
      let l = t();
      return r(s(o.expr, a), l), r(s(o.expr, l), l), [i(l)];
    } else {
      if (o.type == "opt")
        return [i(a)].concat(s(o.expr, a));
      if (o.type == "range") {
        let l = a;
        for (let d = 0; d < o.min; d++) {
          let u = t();
          r(s(o.expr, l), u), l = u;
        }
        if (o.max == -1)
          r(s(o.expr, l), l);
        else
          for (let d = o.min; d < o.max; d++) {
            let u = t();
            i(l, u), r(s(o.expr, l), u), l = u;
          }
        return [i(l)];
      } else {
        if (o.type == "name")
          return [i(a, void 0, o.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function yd(n, e) {
  return e - n;
}
function Fl(n, e) {
  let t = [];
  return i(e), t.sort(yd);
  function i(r) {
    let s = n[r];
    if (s.length == 1 && !s[0].term) return i(s[0].to);
    t.push(r);
    for (let o = 0; o < s.length; o++) {
      let { term: a, to: l } = s[o];
      !a && t.indexOf(l) == -1 && i(l);
    }
  }
}
function Dh(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Fl(n, 0));
  function t(i) {
    let r = [];
    i.forEach((o) => {
      n[o].forEach(({ term: a, to: l }) => {
        if (!a) return;
        let d;
        for (let u = 0; u < r.length; u++) r[u][0] == a && (d = r[u][1]);
        Fl(n, l).forEach((u) => {
          d || r.push([a, d = []]), d.indexOf(u) == -1 && d.push(u);
        });
      });
    });
    let s = e[i.join(",")] = new Xi(i.indexOf(n.length - 1) > -1);
    for (let o = 0; o < r.length; o++) {
      let a = r[o][1].sort(yd);
      s.next.push({ type: r[o][0], next: e[a.join(",")] || t(a) });
    }
    return s;
  }
}
function Ih(n, e) {
  for (let t = 0, i = [n]; t < i.length; t++) {
    let r = i[t], s = !r.validEnd, o = [];
    for (let a = 0; a < r.next.length; a++) {
      let { type: l, next: d } = r.next[a];
      o.push(l.name), s && !(l.isText || l.hasRequiredAttrs()) && (s = !1), i.indexOf(d) == -1 && i.push(d);
    }
    s && e.err("Only non-generatable nodes (" + o.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function bd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let i = n[t];
    if (!i.hasDefault) return null;
    e[t] = i.default;
  }
  return e;
}
function vd(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let i in n) {
    let r = n[i], s = e && e[i];
    if (s === void 0)
      if (r.hasDefault) s = r.default;
      else throw new RangeError("No value supplied for attribute " + i);
    else r.validate && r.validate(s);
    t[i] = s;
  }
  return t;
}
function kd(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e) for (let i in e) t[i] = new Rh(n, i, e[i]);
  return t;
}
let ya = class wd {
  constructor(e, t, i) {
    this.name = e, this.schema = t, this.spec = i, this.markSet = null, this.groups = i.group ? i.group.split(" ") : [], this.attrs = kd(e, i.attrs), this.defaultAttrs = bd(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(i.inline || e == "text"), this.isText = e == "text";
  }
  get isInline() {
    return !this.isBlock;
  }
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  get isLeaf() {
    return this.contentMatch == Xi.empty;
  }
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  isInGroup(e) {
    return this.groups.indexOf(e) > -1;
  }
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
  }
  hasRequiredAttrs() {
    for (let e in this.attrs) if (this.attrs[e].isRequired) return !0;
    return !1;
  }
  compatibleContent(e) {
    return this == e || this.contentMatch.compatible(e.contentMatch);
  }
  computeAttrs(e) {
    return !e && this.defaultAttrs ? this.defaultAttrs : vd(this.attrs, e);
  }
  create(e = null, t, i) {
    if (this.isText) throw new Error("NodeType.create can't construct text nodes");
    return new Hi(this, this.computeAttrs(e), N.from(t), Le.setFrom(i));
  }
  createChecked(e = null, t, i) {
    return t = N.from(t), this.checkContent(t), new Hi(this, this.computeAttrs(e), t, Le.setFrom(i));
  }
  createAndFill(e = null, t, i) {
    if (e = this.computeAttrs(e), t = N.from(t), t.size) {
      let o = this.contentMatch.fillBefore(t);
      if (!o) return null;
      t = o.append(t);
    }
    let r = this.contentMatch.matchFragment(t), s = r && r.fillBefore(N.empty, !0);
    return s ? new Hi(this, e, t.append(s), Le.setFrom(i)) : null;
  }
  validContent(e) {
    let t = this.contentMatch.matchFragment(e);
    if (!t || !t.validEnd) return !1;
    for (let i = 0; i < e.childCount; i++) if (!this.allowsMarks(e.child(i).marks)) return !1;
    return !0;
  }
  checkContent(e) {
    if (!this.validContent(e)) throw new RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
  }
  checkAttrs(e) {
  }
  allowsMarkType(e) {
    return this.markSet == null || this.markSet.indexOf(e) > -1;
  }
  allowsMarks(e) {
    if (this.markSet == null) return !0;
    for (let t = 0; t < e.length; t++) if (!this.allowsMarkType(e[t].type)) return !1;
    return !0;
  }
  allowedMarks(e) {
    if (this.markSet == null) return e;
    let t;
    for (let i = 0; i < e.length; i++)
      this.allowsMarkType(e[i].type) ? t && t.push(e[i]) : t || (t = e.slice(0, i));
    return t ? t.length ? t : Le.none : e;
  }
  static compile(e, t) {
    let i = /* @__PURE__ */ Object.create(null);
    e.forEach((s, o) => i[s] = new wd(s, t, o));
    let r = t.spec.topNode || "doc";
    if (!i[r]) throw new RangeError("Schema is missing its top node type ('" + r + "')");
    if (!i.text) throw new RangeError("Every schema needs a 'text' type");
    for (let s in i.text.attrs) throw new RangeError("The text node type should not have attributes");
    return i;
  }
};
function _h(n, e, t) {
  let i = t.split("|");
  return (r) => {
    let s = r === null ? "null" : typeof r;
    if (i.indexOf(s) < 0) throw new RangeError(`Expected value of type ${i} for attribute ${e} on type ${n}, got ${s}`);
  };
}
class Rh {
  constructor(e, t, i) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(i, "default"), this.default = i.default, this.validate = typeof i.validate == "string" ? _h(e, t, i.validate) : i.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Co {
  constructor(e, t, i, r) {
    this.name = e, this.rank = t, this.schema = i, this.spec = r, this.attrs = kd(e, r.attrs), this.excluded = null;
    let s = bd(this.attrs);
    this.instance = s ? new Le(this, s) : null;
  }
  create(e = null) {
    return !e && this.instance ? this.instance : new Le(this, vd(this.attrs, e));
  }
  static compile(e, t) {
    let i = /* @__PURE__ */ Object.create(null), r = 0;
    return e.forEach((s, o) => i[s] = new Co(s, r++, t, o)), i;
  }
  removeFromSet(e) {
    for (var t = 0; t < e.length; t++) e[t].type == this && (e = e.slice(0, t).concat(e.slice(t + 1)), t--);
    return e;
  }
  isInSet(e) {
    for (let t = 0; t < e.length; t++) if (e[t].type == this) return e[t];
  }
  excludes(e) {
    return this.excluded.indexOf(e) > -1;
  }
}
class Zs {
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let r in e) t[r] = e[r];
    t.nodes = Ft.from(e.nodes), t.marks = Ft.from(e.marks || {}), this.nodes = ya.compile(this.spec.nodes, this), this.marks = Co.compile(this.spec.marks, this);
    let i = /* @__PURE__ */ Object.create(null);
    for (let r in this.nodes) {
      if (r in this.marks) throw new RangeError(r + " can not be both a node and a mark");
      let s = this.nodes[r], o = s.spec.content || "", a = s.spec.marks;
      if (s.contentMatch = i[o] || (i[o] = Xi.parse(o, this.nodes)), s.inlineContent = s.contentMatch.inlineContent, s.spec.linebreakReplacement) {
        if (this.linebreakReplacement) throw new RangeError("Multiple linebreak nodes defined");
        if (!s.isInline || !s.isLeaf) throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = s;
      }
      s.markSet = a == "_" ? null : a ? Vl(this, a.split(" ")) : a == "" || !s.inlineContent ? [] : null;
    }
    for (let r in this.marks) {
      let s = this.marks[r], o = s.spec.excludes;
      s.excluded = o == null ? [s] : o == "" ? [] : Vl(this, o.split(" "));
    }
    this.nodeFromJSON = (r) => Hi.fromJSON(this, r), this.markFromJSON = (r) => Le.fromJSON(this, r), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  node(e, t = null, i, r) {
    if (typeof e == "string") e = this.nodeType(e);
    else if (e instanceof ya) {
      if (e.schema != this) throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(t, i, r);
  }
  text(e, t) {
    let i = this.nodes.text;
    return new uo(i, i.defaultAttrs, e, Le.setFrom(t));
  }
  mark(e, t) {
    return typeof e == "string" && (e = this.marks[e]), e.create(t);
  }
  nodeType(e) {
    let t = this.nodes[e];
    if (!t) throw new RangeError("Unknown node type: " + e);
    return t;
  }
}
function Vl(n, e) {
  let t = [];
  for (let i = 0; i < e.length; i++) {
    let r = e[i], s = n.marks[r], o = s;
    if (s)
      t.push(s);
    else
      for (let a in n.marks) {
        let l = n.marks[a];
        (r == "_" || l.spec.group && l.spec.group.split(" ").indexOf(r) > -1) && t.push(o = l);
      }
    if (!o) throw new SyntaxError("Unknown mark type: '" + e[i] + "'");
  }
  return t;
}
function Ph(n) {
  return n.tag != null;
}
function Bh(n) {
  return n.style != null;
}
class Si {
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let i = this.matchedStyles = [];
    t.forEach((r) => {
      if (Ph(r))
        this.tags.push(r);
      else if (Bh(r)) {
        let s = /[^=]*/.exec(r.style)[0];
        i.indexOf(s) < 0 && i.push(s), this.styles.push(r);
      }
    }), this.normalizeLists = !this.tags.some((r) => {
      if (!/^(ul|ol)\b/.test(r.tag) || !r.node) return !1;
      let s = e.nodes[r.node];
      return s.contentMatch.matchType(s);
    });
  }
  parse(e, t = {}) {
    let i = new Wl(this, t, !1);
    return i.addAll(e, Le.none, t.from, t.to), i.finish();
  }
  parseSlice(e, t = {}) {
    let i = new Wl(this, t, !0);
    return i.addAll(e, Le.none, t.from, t.to), U.maxOpen(i.finish());
  }
  matchTag(e, t, i) {
    for (let r = i ? this.tags.indexOf(i) + 1 : 0; r < this.tags.length; r++) {
      let s = this.tags[r];
      if (Fh(e, s.tag) && (s.namespace === void 0 || e.namespaceURI == s.namespace) && (!s.context || t.matchesContext(s.context))) {
        if (s.getAttrs) {
          let o = s.getAttrs(e);
          if (o === !1) continue;
          s.attrs = o || void 0;
        }
        return s;
      }
    }
  }
  matchStyle(e, t, i, r) {
    for (let s = r ? this.styles.indexOf(r) + 1 : 0; s < this.styles.length; s++) {
      let o = this.styles[s], a = o.style;
      if (!(a.indexOf(e) != 0 || o.context && !i.matchesContext(o.context) || a.length > e.length && (a.charCodeAt(e.length) != 61 || a.slice(e.length + 1) != t))) {
        if (o.getAttrs) {
          let l = o.getAttrs(t);
          if (l === !1) continue;
          o.attrs = l || void 0;
        }
        return o;
      }
    }
  }
  static schemaRules(e) {
    let t = [];
    function i(r) {
      let s = r.priority == null ? 50 : r.priority, o = 0;
      for (; o < t.length; o++) {
        let a = t[o];
        if ((a.priority == null ? 50 : a.priority) < s) break;
      }
      t.splice(o, 0, r);
    }
    for (let r in e.marks) {
      let s = e.marks[r].spec.parseDOM;
      s && s.forEach((o) => {
        i(o = Ul(o)), o.mark || o.ignore || o.clearMark || (o.mark = r);
      });
    }
    for (let r in e.nodes) {
      let s = e.nodes[r].spec.parseDOM;
      s && s.forEach((o) => {
        i(o = Ul(o)), o.node || o.ignore || o.mark || (o.node = r);
      });
    }
    return t;
  }
  static fromSchema(e) {
    return e.cached.domParser || (e.cached.domParser = new Si(e, Si.schemaRules(e)));
  }
}
const xd = { address: !0, article: !0, aside: !0, blockquote: !0, body: !0, canvas: !0, dd: !0, div: !0, dl: !0, fieldset: !0, figcaption: !0, figure: !0, footer: !0, form: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0, header: !0, hgroup: !0, hr: !0, li: !0, noscript: !0, ol: !0, output: !0, p: !0, pre: !0, section: !0, table: !0, tfoot: !0, ul: !0 }, zh = { head: !0, noscript: !0, object: !0, script: !0, style: !0, title: !0 }, Sd = { ol: !0, ul: !0 }, ms = 1, ba = 2, ls = 4;
function jl(n, e, t) {
  return e != null ? (e ? ms : 0) | (e === "full" ? ba : 0) : n && n.whitespace == "pre" ? ms | ba : t & ~ls;
}
class Ks {
  constructor(e, t, i, r, s, o) {
    this.type = e, this.attrs = t, this.marks = i, this.solid = r, this.options = o, this.content = [], this.activeMarks = Le.none, this.match = s || (o & ls ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type) return [];
      let t = this.type.contentMatch.fillBefore(N.from(e));
      if (t)
        this.match = this.type.contentMatch.matchFragment(t);
      else {
        let i = this.type.contentMatch, r;
        return (r = i.findWrapping(e.type)) ? (this.match = i, r) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & ms)) {
      let i = this.content[this.content.length - 1], r;
      if (i && i.isText && (r = /[ \t\r\n\u000c]+$/.exec(i.text))) {
        let s = i;
        i.text.length == r[0].length ? this.content.pop() : this.content[this.content.length - 1] = s.withText(s.text.slice(0, s.text.length - r[0].length));
      }
    }
    let t = N.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(N.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !xd.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Wl {
  constructor(e, t, i) {
    this.parser = e, this.options = t, this.isOpen = i, this.open = 0, this.localPreserveWS = !1;
    let r = t.topNode, s, o = jl(null, t.preserveWhitespace, 0) | (i ? ls : 0);
    r ? s = new Ks(r.type, r.attrs, Le.none, !0, t.topMatch || r.type.contentMatch, o) : i ? s = new Ks(null, null, Le.none, !0, null, o) : s = new Ks(e.schema.topNodeType, null, Le.none, !0, null, o), this.nodes = [s], this.find = t.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  addDOM(e, t) {
    e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
  }
  addTextNode(e, t) {
    let i = e.nodeValue, r = this.top, s = r.options & ba ? "full" : this.localPreserveWS || (r.options & ms) > 0, { schema: o } = this.parser;
    if (s === "full" || r.inlineContext(e) || /[^ \t\r\n\u000c]/.test(i)) {
      if (s)
        if (s === "full")
          i = i.replace(/\r\n?/g, `
`);
        else if (o.linebreakReplacement && /[\r\n]/.test(i) && this.top.findWrapping(o.linebreakReplacement.create())) {
          let a = i.split(/\r?\n|\r/);
          for (let l = 0; l < a.length; l++)
            l && this.insertNode(o.linebreakReplacement.create(), t, !0), a[l] && this.insertNode(o.text(a[l]), t, !/\S/.test(a[l]));
          i = "";
        } else
          i = i.replace(/\r?\n|\r/g, " ");
      else if (i = i.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(i) && this.open == this.nodes.length - 1) {
        let a = r.content[r.content.length - 1], l = e.previousSibling;
        (!a || l && l.nodeName == "BR" || a.isText && /[ \t\r\n\u000c]$/.test(a.text)) && (i = i.slice(1));
      }
      i && this.insertNode(o.text(i), t, !/\S/.test(i)), this.findInText(e);
    } else
      this.findInside(e);
  }
  addElement(e, t, i) {
    let r = this.localPreserveWS, s = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let o = e.nodeName.toLowerCase(), a;
    Sd.hasOwnProperty(o) && this.parser.normalizeLists && Lh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, i));
    e: if (l ? l.ignore : zh.hasOwnProperty(o))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let d, u = this.needsBlock;
      if (xd.hasOwnProperty(o))
        s.content.length && s.content[0].isInline && this.open && (this.open--, s = this.top), d = !0, s.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let f = l && l.skip ? t : this.readStyles(e, t);
      f && this.addAll(e, f), d && this.sync(s), this.needsBlock = u;
    } else {
      let d = this.readStyles(e, t);
      d && this.addElementByRule(e, l, d, l.consuming === !1 ? a : void 0);
    }
    this.localPreserveWS = r;
  }
  leafFallback(e, t) {
    e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), t);
  }
  ignoreFallback(e, t) {
    e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), t, !0);
  }
  readStyles(e, t) {
    let i = e.style;
    if (i && i.length) for (let r = 0; r < this.parser.matchedStyles.length; r++) {
      let s = this.parser.matchedStyles[r], o = i.getPropertyValue(s);
      if (o) for (let a = void 0; ; ) {
        let l = this.parser.matchStyle(s, o, this, a);
        if (!l) break;
        if (l.ignore) return null;
        if (l.clearMark ? t = t.filter((d) => !l.clearMark(d)) : t = t.concat(this.parser.schema.marks[l.mark].create(l.attrs)), l.consuming === !1) a = l;
        else break;
      }
    }
    return t;
  }
  addElementByRule(e, t, i, r) {
    let s, o;
    if (t.node)
      if (o = this.parser.schema.nodes[t.node], o.isLeaf)
        this.insertNode(o.create(t.attrs), i, e.nodeName == "BR") || this.leafFallback(e, i);
      else {
        let l = this.enter(o, t.attrs || null, i, t.preserveWhitespace);
        l && (s = !0, i = l);
      }
    else {
      let l = this.parser.schema.marks[t.mark];
      i = i.concat(l.create(t.attrs));
    }
    let a = this.top;
    if (o && o.isLeaf)
      this.findInside(e);
    else if (r)
      this.addElement(e, i, r);
    else if (t.getContent)
      this.findInside(e), t.getContent(e, this.parser.schema).forEach((l) => this.insertNode(l, i, !1));
    else {
      let l = e;
      typeof t.contentElement == "string" ? l = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? l = t.contentElement(e) : t.contentElement && (l = t.contentElement), this.findAround(e, l, !0), this.addAll(l, i), this.findAround(e, l, !1);
    }
    s && this.sync(a) && this.open--;
  }
  addAll(e, t, i, r) {
    let s = i || 0;
    for (let o = i ? e.childNodes[i] : e.firstChild, a = r == null ? null : e.childNodes[r]; o != a; o = o.nextSibling, ++s)
      this.findAtPoint(e, s), this.addDOM(o, t);
    this.findAtPoint(e, s);
  }
  findPlace(e, t, i) {
    let r, s;
    for (let o = this.open, a = 0; o >= 0; o--) {
      let l = this.nodes[o], d = l.findWrapping(e);
      if (d && (!r || r.length > d.length + a) && (r = d, s = l, !d.length))
        break;
      if (l.solid) {
        if (i) break;
        a += 2;
      }
    }
    if (!r) return null;
    this.sync(s);
    for (let o = 0; o < r.length; o++) t = this.enterInner(r[o], null, t, !1);
    return t;
  }
  insertNode(e, t, i) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let s = this.textblockFromContext();
      s && (t = this.enterInner(s, null, t));
    }
    let r = this.findPlace(e, t, i);
    if (r) {
      this.closeExtra();
      let s = this.top;
      s.match && (s.match = s.match.matchType(e.type));
      let o = Le.none;
      for (let a of r.concat(e.marks)) (s.type ? s.type.allowsMarkType(a.type) : ql(a.type, e.type)) && (o = a.addToSet(o));
      return s.content.push(e.mark(o)), !0;
    }
    return !1;
  }
  enter(e, t, i, r) {
    let s = this.findPlace(e.create(t), i, !1);
    return s && (s = this.enterInner(e, t, i, !0, r)), s;
  }
  enterInner(e, t, i, r = !1, s) {
    this.closeExtra();
    let o = this.top;
    o.match = o.match && o.match.matchType(e);
    let a = jl(e, s, o.options);
    o.options & ls && o.content.length == 0 && (a |= ls);
    let l = Le.none;
    return i = i.filter((d) => (o.type ? o.type.allowsMarkType(d.type) : ql(d.type, e)) ? (l = d.addToSet(l), !1) : !0), this.nodes.push(new Ks(e, t, l, r, null, a)), this.open++, i;
  }
  closeExtra(e = !1) {
    let t = this.nodes.length - 1;
    if (t > this.open) {
      for (; t > this.open; t--) this.nodes[t - 1].content.push(this.nodes[t].finish(e));
      this.nodes.length = this.open + 1;
    }
  }
  finish() {
    return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
  }
  sync(e) {
    for (let t = this.open; t >= 0; t--) {
      if (this.nodes[t] == e)
        return this.open = t, !0;
      this.localPreserveWS && (this.nodes[t].options |= ms);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let t = this.open; t >= 0; t--) {
      let i = this.nodes[t].content;
      for (let r = i.length - 1; r >= 0; r--) e += i[r].nodeSize;
      t && e++;
    }
    return e;
  }
  findAtPoint(e, t) {
    if (this.find) for (let i = 0; i < this.find.length; i++)
      this.find[i].node == e && this.find[i].offset == t && (this.find[i].pos = this.currentPos);
  }
  findInside(e) {
    if (this.find) for (let t = 0; t < this.find.length; t++)
      this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
  }
  findAround(e, t, i) {
    if (e != t && this.find) for (let r = 0; r < this.find.length; r++)
      this.find[r].pos == null && e.nodeType == 1 && e.contains(this.find[r].node) && t.compareDocumentPosition(this.find[r].node) & (i ? 2 : 4) && (this.find[r].pos = this.currentPos);
  }
  findInText(e) {
    if (this.find) for (let t = 0; t < this.find.length; t++)
      this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
  }
  matchesContext(e) {
    if (e.indexOf("|") > -1) return e.split(/\s*\|\s*/).some(this.matchesContext, this);
    let t = e.split("/"), i = this.options.context, r = !this.isOpen && (!i || i.parent.type == this.nodes[0].type), s = -(i ? i.depth + 1 : 0) + (r ? 0 : 1), o = (a, l) => {
      for (; a >= 0; a--) {
        let d = t[a];
        if (d == "") {
          if (a == t.length - 1 || a == 0) continue;
          for (; l >= s; l--) if (o(a - 1, l)) return !0;
          return !1;
        } else {
          let u = l > 0 || l == 0 && r ? this.nodes[l].type : i && l >= s ? i.node(l - s).type : null;
          if (!u || u.name != d && !u.isInGroup(d)) return !1;
          l--;
        }
      }
      return !0;
    };
    return o(t.length - 1, this.open);
  }
  textblockFromContext() {
    let e = this.options.context;
    if (e) for (let t = e.depth; t >= 0; t--) {
      let i = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
      if (i && i.isTextblock && i.defaultAttrs) return i;
    }
    for (let t in this.parser.schema.nodes) {
      let i = this.parser.schema.nodes[t];
      if (i.isTextblock && i.defaultAttrs) return i;
    }
  }
}
function Lh(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let i = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    i && Sd.hasOwnProperty(i) && t ? (t.appendChild(e), e = t) : i == "li" ? t = e : i && (t = null);
  }
}
function Fh(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function Ul(n) {
  let e = {};
  for (let t in n) e[t] = n[t];
  return e;
}
function ql(n, e) {
  let t = e.schema.nodes;
  for (let i in t) {
    let r = t[i];
    if (!r.allowsMarkType(n)) continue;
    let s = [], o = (a) => {
      s.push(a);
      for (let l = 0; l < a.edgeCount; l++) {
        let { type: d, next: u } = a.edge(l);
        if (d == e || s.indexOf(u) < 0 && o(u)) return !0;
      }
    };
    if (o(r.contentMatch)) return !0;
  }
}
class nr {
  constructor(e, t) {
    this.nodes = e, this.marks = t;
  }
  serializeFragment(e, t = {}, i) {
    i || (i = Hs(t).createDocumentFragment());
    let r = i, s = [];
    return e.forEach((o) => {
      if (s.length || o.marks.length) {
        let a = 0, l = 0;
        for (; a < s.length && l < o.marks.length; ) {
          let d = o.marks[l];
          if (!this.marks[d.type.name]) {
            l++;
            continue;
          }
          if (!d.eq(s[a][0]) || d.type.spec.spanning === !1) break;
          a++, l++;
        }
        for (; a < s.length; ) r = s.pop()[1];
        for (; l < o.marks.length; ) {
          let d = o.marks[l++], u = this.serializeMark(d, o.isInline, t);
          u && (s.push([d, r]), r.appendChild(u.dom), r = u.contentDOM || u.dom);
        }
      }
      r.appendChild(this.serializeNodeInner(o, t));
    }), i;
  }
  serializeNodeInner(e, t) {
    if (e.isText) return Hs(t).createTextNode(e.text);
    let { dom: i, contentDOM: r } = eo(Hs(t), this.nodes[e.type.name](e), null, e.attrs);
    if (r) {
      if (e.isLeaf) throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(e.content, t, r);
    }
    return i;
  }
  serializeNode(e, t = {}) {
    let i = this.serializeNodeInner(e, t);
    for (let r = e.marks.length - 1; r >= 0; r--) {
      let s = this.serializeMark(e.marks[r], e.isInline, t);
      s && ((s.contentDOM || s.dom).appendChild(i), i = s.dom);
    }
    return i;
  }
  serializeMark(e, t, i = {}) {
    let r = this.marks[e.type.name];
    return r && eo(Hs(i), r(e, t), null, e.attrs);
  }
  static renderSpec(e, t, i = null, r) {
    return typeof t == "string" ? { dom: e.createTextNode(t) } : eo(e, t, i, r);
  }
  static fromSchema(e) {
    return e.cached.domSerializer || (e.cached.domSerializer = new nr(this.nodesFromSchema(e), this.marksFromSchema(e)));
  }
  static nodesFromSchema(e) {
    let t = Kl(e.nodes);
    return t.text || (t.text = (i) => i.text), t;
  }
  static marksFromSchema(e) {
    return Kl(e.marks);
  }
}
function Kl(n) {
  let e = {};
  for (let t in n) {
    let i = n[t].spec.toDOM;
    i && (e[t] = i);
  }
  return e;
}
function Hs(n) {
  return n.document || window.document;
}
const Hl = /* @__PURE__ */ new WeakMap();
function Vh(n) {
  let e = Hl.get(n);
  return e === void 0 && Hl.set(n, e = jh(n)), e;
}
function jh(n) {
  let e = null;
  function t(i) {
    if (i && typeof i == "object")
      if (Array.isArray(i))
        if (typeof i[0] == "string")
          e || (e = []), e.push(i);
        else
          for (let r = 0; r < i.length; r++) t(i[r]);
      else
        for (let r in i) t(i[r]);
  }
  return t(n), e;
}
function eo(n, e, t, i) {
  if (e.nodeType == 1) return { dom: e };
  if (e.dom && e.dom.nodeType == 1) return e;
  let r = e[0], s;
  if (typeof r != "string") throw new RangeError("Invalid array passed to renderSpec");
  if (i && (s = Vh(i)) && s.indexOf(e) > -1) throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let o = r.indexOf(" ");
  o > 0 && (t = r.slice(0, o), r = r.slice(o + 1));
  let a, l = t ? n.createElementNS(t, r) : n.createElement(r), d = e[1], u = 1;
  if (d && typeof d == "object" && d.nodeType == null && !Array.isArray(d)) {
    u = 2;
    for (let f in d) if (d[f] != null) {
      let h = f.indexOf(" ");
      h > 0 ? l.setAttributeNS(f.slice(0, h), f.slice(h + 1), d[f]) : f == "style" && l.style ? l.style.cssText = d[f] : l.setAttribute(f, d[f]);
    }
  }
  for (let f = u; f < e.length; f++) {
    let h = e[f];
    if (h === 0) {
      if (f < e.length - 1 || f > u) throw new RangeError("Content hole must be the only child of its parent node");
      return { dom: l, contentDOM: l };
    } else if (typeof h == "string")
      l.appendChild(n.createTextNode(h));
    else {
      let { dom: p, contentDOM: m } = eo(n, h, t, i);
      if (l.appendChild(p), m) {
        if (a) throw new RangeError("Multiple content holes");
        a = m;
      }
    }
  }
  return { dom: l, contentDOM: a };
}
const Cd = 65535, Md = Math.pow(2, 16);
function Wh(n, e) {
  return n + e * Md;
}
function Jl(n) {
  return n & Cd;
}
function Uh(n) {
  return (n - (n & Cd)) / Md;
}
const Ed = 1, Nd = 2, to = 4, Td = 8;
class va {
  constructor(e, t, i) {
    this.pos = e, this.delInfo = t, this.recover = i;
  }
  get deleted() {
    return (this.delInfo & Td) > 0;
  }
  get deletedBefore() {
    return (this.delInfo & (Ed | to)) > 0;
  }
  get deletedAfter() {
    return (this.delInfo & (Nd | to)) > 0;
  }
  get deletedAcross() {
    return (this.delInfo & to) > 0;
  }
}
class gn {
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && gn.empty) return gn.empty;
  }
  recover(e) {
    let t = 0, i = Jl(e);
    if (!this.inverted) for (let r = 0; r < i; r++) t += this.ranges[r * 3 + 2] - this.ranges[r * 3 + 1];
    return this.ranges[i * 3] + t + Uh(e);
  }
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  map(e, t = 1) {
    return this._map(e, t, !0);
  }
  _map(e, t, i) {
    let r = 0, s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? r : 0);
      if (l > e) break;
      let d = this.ranges[a + s], u = this.ranges[a + o], f = l + d;
      if (e <= f) {
        let h = d ? e == l ? -1 : e == f ? 1 : t : t, p = l + r + (h < 0 ? 0 : u);
        if (i) return p;
        let m = e == (t < 0 ? l : f) ? null : Wh(a / 3, e - l), b = 0;
        return d && (b |= e == l ? Nd : e == f ? Ed : to, (t < 0 ? e != l : e != f) && (b |= Td)), new va(p, b, m);
      }
      r += u - d;
    }
    return i ? e + r : new va(e + r, 0, null);
  }
  touches(e, t) {
    let i = 0, r = Jl(t), s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? i : 0);
      if (l > e) break;
      let d = this.ranges[a + s], u = l + d;
      if (e <= u && a == r * 3) return !0;
      i += this.ranges[a + o] - d;
    }
    return !1;
  }
  forEach(e) {
    let t = this.inverted ? 2 : 1, i = this.inverted ? 1 : 2;
    for (let r = 0, s = 0; r < this.ranges.length; r += 3) {
      let o = this.ranges[r], a = o - (this.inverted ? s : 0), l = o + (this.inverted ? 0 : s), d = this.ranges[r + t], u = this.ranges[r + i];
      e(a, a + d, l, l + u), s += u - d;
    }
  }
  invert() {
    return new gn(this.ranges, !this.inverted);
  }
  toString() {
    return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
  }
  static offset(e) {
    return e == 0 ? gn.empty : new gn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
gn.empty = new gn([]);
class gs {
  constructor(e, t, i = 0, r = e ? e.length : 0) {
    this.mirror = t, this.from = i, this.to = r, this._maps = e || [], this.ownData = !(e || t);
  }
  get maps() {
    return this._maps;
  }
  slice(e = 0, t = this.maps.length) {
    return new gs(this._maps, this.mirror, e, t);
  }
  appendMap(e, t) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), t != null && this.setMirror(this._maps.length - 1, t);
  }
  appendMapping(e) {
    for (let t = 0, i = this._maps.length; t < e._maps.length; t++) {
      let r = e.getMirror(t);
      this.appendMap(e._maps[t], r != null && r < t ? i + r : void 0);
    }
  }
  getMirror(e) {
    if (this.mirror) {
      for (let t = 0; t < this.mirror.length; t++) if (this.mirror[t] == e) return this.mirror[t + (t % 2 ? -1 : 1)];
    }
  }
  setMirror(e, t) {
    this.mirror || (this.mirror = []), this.mirror.push(e, t);
  }
  appendMappingInverted(e) {
    for (let t = e.maps.length - 1, i = this._maps.length + e._maps.length; t >= 0; t--) {
      let r = e.getMirror(t);
      this.appendMap(e._maps[t].invert(), r != null && r > t ? i - r - 1 : void 0);
    }
  }
  invert() {
    let e = new gs();
    return e.appendMappingInverted(this), e;
  }
  map(e, t = 1) {
    if (this.mirror) return this._map(e, t, !0);
    for (let i = this.from; i < this.to; i++) e = this._maps[i].map(e, t);
    return e;
  }
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  _map(e, t, i) {
    let r = 0;
    for (let s = this.from; s < this.to; s++) {
      let o = this._maps[s], a = o.mapResult(e, t);
      if (a.recover != null) {
        let l = this.getMirror(s);
        if (l != null && l > s && l < this.to) {
          s = l, e = this._maps[l].recover(a.recover);
          continue;
        }
      }
      r |= a.delInfo, e = a.pos;
    }
    return i ? e : new va(e, r, null);
  }
}
const Zo = /* @__PURE__ */ Object.create(null);
class Mt {
  getMap() {
    return gn.empty;
  }
  merge(e) {
    return null;
  }
  static fromJSON(e, t) {
    if (!t || !t.stepType) throw new RangeError("Invalid input for Step.fromJSON");
    let i = Zo[t.stepType];
    if (!i) throw new RangeError(`No step type ${t.stepType} defined`);
    return i.fromJSON(e, t);
  }
  static jsonID(e, t) {
    if (e in Zo) throw new RangeError("Duplicate use of step JSON ID " + e);
    return Zo[e] = t, t.prototype.jsonID = e, t;
  }
}
class gt {
  constructor(e, t) {
    this.doc = e, this.failed = t;
  }
  static ok(e) {
    return new gt(e, null);
  }
  static fail(e) {
    return new gt(null, e);
  }
  static fromReplace(e, t, i, r) {
    try {
      return gt.ok(e.replace(t, i, r));
    } catch (s) {
      if (s instanceof hs) return gt.fail(s.message);
      throw s;
    }
  }
}
function Fa(n, e, t) {
  let i = [];
  for (let r = 0; r < n.childCount; r++) {
    let s = n.child(r);
    s.content.size && (s = s.copy(Fa(s.content, e, s))), s.isInline && (s = e(s, t, r)), i.push(s);
  }
  return N.fromArray(i);
}
class si extends Mt {
  constructor(e, t, i) {
    super(), this.from = e, this.to = t, this.mark = i;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), i = e.resolve(this.from), r = i.node(i.sharedDepth(this.to)), s = new U(Fa(t.content, (o, a) => !o.isAtom || !a.type.allowsMarkType(this.mark.type) ? o : o.mark(this.mark.addToSet(o.marks)), r), t.openStart, t.openEnd);
    return gt.fromReplace(e, this.from, this.to, s);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (i, r) => {
      if (i.isInline && i.isAtom) {
        let s = this.mark.addToSet(i.marks);
        if (!Le.sameSet(s, i.marks)) {
          let o = Math.max(this.from, r), a = Math.min(this.to, r + i.nodeSize);
          fo(Yn, o, a, this.mark, t);
          for (let l of i.marks) l.isInSet(s) || fo(si, o, a, l, t);
        }
      }
    }), t.length == 1 ? t[0] : new Ji(t);
  }
  map(e) {
    let t = e.map(this.from, 1), i = e.map(this.to, -1);
    return t >= i ? null : new si(t, i, this.mark);
  }
  merge(e) {
    return e instanceof si && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new si(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return { stepType: "addMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number") throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new si(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Mt.jsonID("addMark", si);
class Yn extends Mt {
  constructor(e, t, i) {
    super(), this.from = e, this.to = t, this.mark = i;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), i = new U(Fa(t.content, (r) => r.mark(this.mark.removeFromSet(r.marks)), e), t.openStart, t.openEnd);
    return gt.fromReplace(e, this.from, this.to, i);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (i, r) => {
      i.isInline && i.isAtom && this.mark.isInSet(i.marks) && fo(si, Math.max(this.from, r), Math.min(this.to, r + i.nodeSize), this.mark, t);
    }), t.length == 1 ? t[0] : new Ji(t);
  }
  map(e) {
    let t = e.map(this.from, 1), i = e.map(this.to, -1);
    return t >= i ? null : new Yn(t, i, this.mark);
  }
  merge(e) {
    return e instanceof Yn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Yn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return { stepType: "removeMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number") throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new Yn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Mt.jsonID("removeMark", Yn);
function fo(n, e, t, i, r) {
  let s = r.length ? r[r.length - 1] : null;
  s && s instanceof n && s.to == e && s.mark.eq(i) ? r[r.length - 1] = new n(s.from, t, i) : r.push(new n(e, t, i));
}
class Ji extends Mt {
  constructor(e) {
    super(), this.steps = e;
  }
  apply(e) {
    for (let t of this.steps) {
      let i = t.apply(e);
      if (!i.doc) return i;
      e = i.doc;
    }
    return new gt(e, null);
  }
  invert(e) {
    return new Ji(this.steps.map((t) => t.invert(e)));
  }
  map(e) {
    let t = [];
    for (let i of this.steps) {
      let r = i.map(e);
      r && t.push(r);
    }
    return t.length ? new Ji(t) : null;
  }
  toJSON() {
    return { stepType: "markSet", steps: this.steps.map((e) => e.toJSON()) };
  }
  static fromJSON(e, t) {
    if (!Array.isArray(t.steps) || !t.steps.every((i) => i.stepType == "addMark" || i.stepType == "removeMark")) throw new RangeError("Invalid JSON for MarkSetStep");
    return new Ji(t.steps.map((i) => Mt.fromJSON(e, i)));
  }
}
Mt.jsonID("markSet", Ji);
class xi extends Mt {
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return gt.fail("No node at mark step's position");
    let i = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return gt.fromReplace(e, this.pos, this.pos + 1, new U(N.from(i), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let i = this.mark.addToSet(t.marks);
      if (i.length == t.marks.length) {
        for (let r = 0; r < t.marks.length; r++) if (!t.marks[r].isInSet(i)) return new xi(this.pos, t.marks[r]);
        return new xi(this.pos, this.mark);
      }
    }
    return new $i(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new xi(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number") throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new xi(t.pos, e.markFromJSON(t.mark));
  }
}
Mt.jsonID("addNodeMark", xi);
class $i extends Mt {
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return gt.fail("No node at mark step's position");
    let i = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return gt.fromReplace(e, this.pos, this.pos + 1, new U(N.from(i), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new xi(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new $i(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number") throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new $i(t.pos, e.markFromJSON(t.mark));
  }
}
Mt.jsonID("removeNodeMark", $i);
class mt extends Mt {
  constructor(e, t, i, r = !1) {
    super(), this.from = e, this.to = t, this.slice = i, this.structure = r;
  }
  apply(e) {
    return this.structure && ka(e, this.from, this.to) ? gt.fail("Structure replace would overwrite content") : gt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new gn([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new mt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), i = this.from == this.to && mt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return i.deletedAcross && t.deletedAcross ? null : new mt(i.pos, Math.max(i.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof mt) || e.structure || this.structure) return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? U.empty : new U(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new mt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? U.empty : new U(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new mt(e.from, this.to, t, this.structure);
    } else
      return null;
  }
  toJSON() {
    let e = { stepType: "replace", from: this.from, to: this.to };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number") throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new mt(t.from, t.to, U.fromJSON(e, t.slice), !!t.structure);
  }
}
mt.MAP_BIAS = 1;
Mt.jsonID("replace", mt);
class Rt extends Mt {
  constructor(e, t, i, r, s, o, a = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = i, this.gapTo = r, this.slice = s, this.insert = o, this.structure = a;
  }
  apply(e) {
    if (this.structure && (ka(e, this.from, this.gapFrom) || ka(e, this.gapTo, this.to))) return gt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd) return gt.fail("Gap is not a flat range");
    let i = this.slice.insertAt(this.insert, t.content);
    return i ? gt.fromReplace(e, this.from, this.to, i) : gt.fail("Content does not fit in gap");
  }
  getMap() {
    return new gn([this.from, this.gapFrom - this.from, this.insert, this.gapTo, this.to - this.gapTo, this.slice.size - this.insert]);
  }
  invert(e) {
    let t = this.gapTo - this.gapFrom;
    return new Rt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), i = e.mapResult(this.to, -1), r = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), s = this.to == this.gapTo ? i.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && i.deletedAcross || r < t.pos || s > i.pos ? null : new Rt(t.pos, i.pos, r, s, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = { stepType: "replaceAround", from: this.from, to: this.to, gapFrom: this.gapFrom, gapTo: this.gapTo, insert: this.insert };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number" || typeof t.gapFrom != "number" || typeof t.gapTo != "number" || typeof t.insert != "number") throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new Rt(t.from, t.to, t.gapFrom, t.gapTo, U.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Mt.jsonID("replaceAround", Rt);
function ka(n, e, t) {
  let i = n.resolve(e), r = t - e, s = i.depth;
  for (; r > 0 && s > 0 && i.indexAfter(s) == i.node(s).childCount; )
    s--, r--;
  if (r > 0) {
    let o = i.node(s).maybeChild(i.indexAfter(s));
    for (; r > 0; ) {
      if (!o || o.isLeaf) return !0;
      o = o.firstChild, r--;
    }
  }
  return !1;
}
function qh(n, e, t, i) {
  let r = [];
  n.doc.nodesBetween(e, t, (s, o, a) => {
    if (!s.isInline) return;
    let l = s.marks;
    if (!i.isInSet(l) && a.type.allowsMarkType(i.type)) {
      let d = Math.max(o, e), u = Math.min(o + s.nodeSize, t);
      fo(si, d, u, i, r);
    }
  }), r.forEach((s) => n.step(s));
}
function Kh(n, e, t, i) {
  let r = [], s = 0;
  n.doc.nodesBetween(e, t, (o, a) => {
    if (!o.isInline || !o.isAtom) return;
    s++;
    let l = null;
    if (i instanceof Co) {
      let d = o.marks, u;
      for (; u = i.isInSet(d); )
        (l || (l = [])).push(u), d = u.removeFromSet(d);
    } else i ? i.isInSet(o.marks) && (l = [i]) : l = o.marks;
    if (l && l.length) {
      let d = Math.min(a + o.nodeSize, t);
      for (let u = 0; u < l.length; u++) {
        let f = l[u], h;
        for (let p = 0; p < r.length; p++) {
          let m = r[p];
          m.step == s - 1 && f.eq(r[p].style) && (h = m);
        }
        h ? (h.to = d, h.step = s) : r.push({ style: f, from: Math.max(a, e), to: d, step: s });
      }
    }
  }), r.forEach((o) => n.step(new Yn(o.from, o.to, o.style)));
}
function Va(n, e, t, i = t.contentMatch, r = !0) {
  let s = n.doc.nodeAt(e), o = [], a = e + 1;
  for (let l = 0; l < s.childCount; l++) {
    let d = s.child(l), u = a + d.nodeSize, f = i.matchType(d.type);
    if (!f)
      o.push(new mt(a, u, U.empty));
    else {
      i = f;
      for (let h = 0; h < d.marks.length; h++) t.allowsMarkType(d.marks[h].type) || n.step(new Yn(a, u, d.marks[h]));
      if (r && d.isText && t.whitespace != "pre") {
        let h, p = /\r?\n|\r/g, m;
        for (; h = p.exec(d.text); )
          m || (m = new U(N.from(t.schema.text(" ", t.allowedMarks(d.marks))), 0, 0)), o.push(new mt(a + h.index, a + h.index + h[0].length, m));
      }
    }
    a = u;
  }
  if (!i.validEnd) {
    let l = i.fillBefore(N.empty, !0);
    n.replace(a, a, new U(l, 0, 0));
  }
  for (let l = o.length - 1; l >= 0; l--) n.step(o[l]);
}
function Hh(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function _r(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let i = n.depth, r = 0, s = 0; ; --i) {
    let o = n.$from.node(i), a = n.$from.index(i) + r, l = n.$to.indexAfter(i) - s;
    if (i < n.depth && o.canReplace(a, l, t)) return i;
    if (i == 0 || o.type.spec.isolating || !Hh(o, a, l)) break;
    a && (r = 1), l < o.childCount && (s = 1);
  }
  return null;
}
function Jh(n, e, t) {
  let { $from: i, $to: r, depth: s } = e, o = i.before(s + 1), a = r.after(s + 1), l = o, d = a, u = N.empty, f = 0;
  for (let m = s, b = !1; m > t; m--) b || i.index(m) > 0 ? (b = !0, u = N.from(i.node(m).copy(u)), f++) : l--;
  let h = N.empty, p = 0;
  for (let m = s, b = !1; m > t; m--) b || r.after(m + 1) < r.end(m) ? (b = !0, h = N.from(r.node(m).copy(h)), p++) : d++;
  n.step(new Rt(l, d, o, a, new U(u.append(h), f, p), u.size - f, !0));
}
function ja(n, e, t = null, i = n) {
  let r = Gh(n, e), s = r && Yh(i, e);
  return s ? r.map(Gl).concat({ type: e, attrs: t }).concat(s.map(Gl)) : null;
}
function Gl(n) {
  return { type: n, attrs: null };
}
function Gh(n, e) {
  let { parent: t, startIndex: i, endIndex: r } = n, s = t.contentMatchAt(i).findWrapping(e);
  if (!s) return null;
  let o = s.length ? s[0] : e;
  return t.canReplaceWith(i, r, o) ? s : null;
}
function Yh(n, e) {
  let { parent: t, startIndex: i, endIndex: r } = n, s = t.child(i), o = e.contentMatch.findWrapping(s.type);
  if (!o) return null;
  let l = (o.length ? o[o.length - 1] : e).contentMatch;
  for (let d = i; l && d < r; d++) l = l.matchType(t.child(d).type);
  return !l || !l.validEnd ? null : o;
}
function Xh(n, e, t) {
  let i = N.empty;
  for (let o = t.length - 1; o >= 0; o--) {
    if (i.size) {
      let a = t[o].type.contentMatch.matchFragment(i);
      if (!a || !a.validEnd) throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    i = N.from(t[o].type.create(t[o].attrs, i));
  }
  let r = e.start, s = e.end;
  n.step(new Rt(r, s, r, s, new U(i, 0, 0), t.length, !0));
}
function $h(n, e, t, i, r) {
  if (!i.isTextblock) throw new RangeError("Type given to setBlockType should be a textblock");
  let s = n.steps.length;
  n.doc.nodesBetween(e, t, (o, a) => {
    let l = typeof r == "function" ? r(o) : r;
    if (o.isTextblock && !o.hasMarkup(i, l) && Qh(n.doc, n.mapping.slice(s).map(a), i)) {
      let d = null;
      if (i.schema.linebreakReplacement) {
        let p = i.whitespace == "pre", m = !!i.contentMatch.matchType(i.schema.linebreakReplacement);
        p && !m ? d = !1 : !p && m && (d = !0);
      }
      d === !1 && Ad(n, o, a, s), Va(n, n.mapping.slice(s).map(a, 1), i, void 0, d === null);
      let u = n.mapping.slice(s), f = u.map(a, 1), h = u.map(a + o.nodeSize, 1);
      return n.step(new Rt(f, h, f + 1, h - 1, new U(N.from(i.create(l, null, o.marks)), 0, 0), 1, !0)), d === !0 && Od(n, o, a, s), !1;
    }
  });
}
function Od(n, e, t, i) {
  e.forEach((r, s) => {
    if (r.isText) {
      let o, a = /\r?\n|\r/g;
      for (; o = a.exec(r.text); ) {
        let l = n.mapping.slice(i).map(t + 1 + s + o.index);
        n.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Ad(n, e, t, i) {
  e.forEach((r, s) => {
    if (r.type == r.type.schema.linebreakReplacement) {
      let o = n.mapping.slice(i).map(t + 1 + s);
      n.replaceWith(o, o + 1, e.type.schema.text(`
`));
    }
  });
}
function Qh(n, e, t) {
  let i = n.resolve(e), r = i.index();
  return i.parent.canReplaceWith(r, r + 1, t);
}
function Zh(n, e, t, i, r) {
  let s = n.doc.nodeAt(e);
  if (!s) throw new RangeError("No node at given position");
  t || (t = s.type);
  let o = t.create(i, null, r || s.marks);
  if (s.isLeaf) return n.replaceWith(e, e + s.nodeSize, o);
  if (!t.validContent(s.content)) throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Rt(e, e + s.nodeSize, e + 1, e + s.nodeSize - 1, new U(N.from(o), 0, 0), 1, !0));
}
function ci(n, e, t = 1, i) {
  let r = n.resolve(e), s = r.depth - t, o = i && i[i.length - 1] || r.parent;
  if (s < 0 || r.parent.type.spec.isolating || !r.parent.canReplace(r.index(), r.parent.childCount) || !o.type.validContent(r.parent.content.cutByIndex(r.index(), r.parent.childCount))) return !1;
  for (let d = r.depth - 1, u = t - 2; d > s; d--, u--) {
    let f = r.node(d), h = r.index(d);
    if (f.type.spec.isolating) return !1;
    let p = f.content.cutByIndex(h, f.childCount), m = i && i[u + 1];
    m && (p = p.replaceChild(0, m.type.create(m.attrs)));
    let b = i && i[u] || f;
    if (!f.canReplace(h + 1, f.childCount) || !b.type.validContent(p)) return !1;
  }
  let a = r.indexAfter(s), l = i && i[0];
  return r.node(s).canReplaceWith(a, a, l ? l.type : r.node(s + 1).type);
}
function ep(n, e, t = 1, i) {
  let r = n.doc.resolve(e), s = N.empty, o = N.empty;
  for (let a = r.depth, l = r.depth - t, d = t - 1; a > l; a--, d--) {
    s = N.from(r.node(a).copy(s));
    let u = i && i[d];
    o = N.from(u ? u.type.create(u.attrs, o) : r.node(a).copy(o));
  }
  n.step(new mt(e, e, new U(s.append(o), t, t), !0));
}
function Di(n, e) {
  let t = n.resolve(e), i = t.index();
  return Dd(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(i, i + 1);
}
function tp(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: i } = n.type.schema;
  for (let r = 0; r < e.childCount; r++) {
    let s = e.child(r), o = s.type == i ? n.type.schema.nodes.text : s.type;
    if (t = t.matchType(o), !t || !n.type.allowsMarks(s.marks)) return !1;
  }
  return t.validEnd;
}
function Dd(n, e) {
  return !!(n && e && !n.isLeaf && tp(n, e));
}
function Mo(n, e, t = -1) {
  let i = n.resolve(e);
  for (let r = i.depth; ; r--) {
    let s, o, a = i.index(r);
    if (r == i.depth ? (s = i.nodeBefore, o = i.nodeAfter) : t > 0 ? (s = i.node(r + 1), a++, o = i.node(r).maybeChild(a)) : (s = i.node(r).maybeChild(a - 1), o = i.node(r + 1)), s && !s.isTextblock && Dd(s, o) && i.node(r).canReplace(a, a + 1)) return e;
    if (r == 0) break;
    e = t < 0 ? i.before(r) : i.after(r);
  }
}
function np(n, e, t) {
  let i = null, { linebreakReplacement: r } = n.doc.type.schema, s = n.doc.resolve(e - t), o = s.node().type;
  if (r && o.inlineContent) {
    let u = o.whitespace == "pre", f = !!o.contentMatch.matchType(r);
    u && !f ? i = !1 : !u && f && (i = !0);
  }
  let a = n.steps.length;
  if (i === !1) {
    let u = n.doc.resolve(e + t);
    Ad(n, u.node(), u.before(), a);
  }
  o.inlineContent && Va(n, e + t - 1, o, s.node().contentMatchAt(s.index()), i == null);
  let l = n.mapping.slice(a), d = l.map(e - t);
  if (n.step(new mt(d, l.map(e + t, -1), U.empty, !0)), i === !0) {
    let u = n.doc.resolve(d);
    Od(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function ip(n, e, t) {
  let i = n.resolve(e);
  if (i.parent.canReplaceWith(i.index(), i.index(), t)) return e;
  if (i.parentOffset == 0) for (let r = i.depth - 1; r >= 0; r--) {
    let s = i.index(r);
    if (i.node(r).canReplaceWith(s, s, t)) return i.before(r + 1);
    if (s > 0) return null;
  }
  if (i.parentOffset == i.parent.content.size) for (let r = i.depth - 1; r >= 0; r--) {
    let s = i.indexAfter(r);
    if (i.node(r).canReplaceWith(s, s, t)) return i.after(r + 1);
    if (s < i.node(r).childCount) return null;
  }
  return null;
}
function rp(n, e, t) {
  let i = n.resolve(e);
  if (!t.content.size) return e;
  let r = t.content;
  for (let s = 0; s < t.openStart; s++) r = r.firstChild.content;
  for (let s = 1; s <= (t.openStart == 0 && t.size ? 2 : 1); s++)
    for (let o = i.depth; o >= 0; o--) {
      let a = o == i.depth ? 0 : i.pos <= (i.start(o + 1) + i.end(o + 1)) / 2 ? -1 : 1, l = i.index(o) + (a > 0 ? 1 : 0), d = i.node(o), u = !1;
      if (s == 1)
        u = d.canReplace(l, l, r);
      else {
        let f = d.contentMatchAt(l).findWrapping(r.firstChild.type);
        u = f && d.canReplaceWith(l, l, f[0]);
      }
      if (u) return a == 0 ? i.pos : a < 0 ? i.before(o + 1) : i.after(o + 1);
    }
  return null;
}
function Eo(n, e, t = e, i = U.empty) {
  if (e == t && !i.size) return null;
  let r = n.resolve(e), s = n.resolve(t);
  return Id(r, s, i) ? new mt(e, t, i) : new sp(r, s, i).fit();
}
function Id(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class sp {
  constructor(e, t, i) {
    this.$from = e, this.$to = t, this.unplaced = i, this.frontier = [], this.placed = N.empty;
    for (let r = 0; r <= e.depth; r++) {
      let s = e.node(r);
      this.frontier.push({ type: s.type, match: s.contentMatchAt(e.indexAfter(r)) });
    }
    for (let r = e.depth; r > 0; r--) this.placed = N.from(e.node(r).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let d = this.findFittable();
      d ? this.placeNodes(d) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, i = this.$from, r = this.close(e < 0 ? this.$to : i.doc.resolve(e));
    if (!r) return null;
    let s = this.placed, o = i.depth, a = r.depth;
    for (; o && a && s.childCount == 1; )
      s = s.firstChild.content, o--, a--;
    let l = new U(s, o, a);
    return e > -1 ? new Rt(i.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || i.pos != this.$to.pos ? new mt(i.pos, r.pos, l) : null;
  }
  findFittable() {
    let e = this.unplaced.openStart;
    for (let t = this.unplaced.content, i = 0, r = this.unplaced.openEnd; i < e; i++) {
      let s = t.firstChild;
      if (t.childCount > 1 && (r = 0), s.type.spec.isolating && r <= i) {
        e = i;
        break;
      }
      t = s.content;
    }
    for (let t = 1; t <= 2; t++)
      for (let i = t == 1 ? e : this.unplaced.openStart; i >= 0; i--) {
        let r, s = null;
        i ? (s = Yl(this.unplaced.content, i - 1).firstChild, r = s.content) : r = this.unplaced.content;
        let o = r.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: d } = this.frontier[a], u, f = null;
          if (t == 1 && (o ? d.matchType(o.type) || (f = d.fillBefore(N.from(o), !1)) : s && l.compatibleContent(s.type))) return { sliceDepth: i, frontierDepth: a, parent: s, inject: f };
          if (t == 2 && o && (u = d.findWrapping(o.type))) return { sliceDepth: i, frontierDepth: a, parent: s, wrap: u };
          if (s && d.matchType(s.type)) break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: i } = this.unplaced;
    return Xl(e, -1) <= t ? !1 : (this.unplaced.size > 1 && Xl(e, 1) > i && i++, this.unplaced = new U(e, t + 1, i), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: i } = this.unplaced, r = Yl(e, t);
    if (r.childCount <= 1 && t > 0) {
      let s = e.size - t <= t + r.size;
      this.unplaced = new U(es(e, t - 1, 1), t - 1, s ? t - 1 : i);
    } else
      this.unplaced = new U(es(e, t, 1), t, i);
  }
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: i, inject: r, wrap: s }) {
    for (; this.depth > t; ) this.closeFrontierNode();
    if (s) for (let b = 0; b < s.length; b++) this.openFrontierNode(s[b]);
    let o = this.unplaced, a = i ? i.content : o.content, l = o.openStart - e, d = 0, u = [], { match: f, type: h } = this.frontier[t];
    if (r) {
      for (let b = 0; b < r.childCount; b++) u.push(r.child(b));
      f = f.matchFragment(r);
    }
    let p = a.size + e - (o.content.size - o.openEnd);
    for (; d < a.childCount; ) {
      let b = a.child(d), v = f.matchType(b.type);
      if (!v) break;
      d++, (d > 1 || l == 0 || b.content.size) && (f = v, u.push(_d(b.mark(h.allowedMarks(b.marks)), d == 1 ? l : 0, d == a.childCount ? p : -1)));
    }
    let m = d == a.childCount;
    m || (p = -1), this.placed = ts(this.placed, t, N.from(u)), this.frontier[t].match = f, m && p < 0 && i && i.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let b = 0, v = a; b < p; b++) {
      let w = v.lastChild;
      this.frontier.push({ type: w.type, match: w.contentMatchAt(w.childCount) }), v = w.content;
    }
    this.unplaced = m ? e == 0 ? U.empty : new U(es(o.content, e - 1, 1), e - 1, p < 0 ? o.openEnd : e - 1) : new U(es(o.content, e, d), o.openStart, o.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock) return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !ea(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth) return -1;
    let { depth: i } = this.$to, r = this.$to.after(i);
    for (; i > 1 && r == this.$to.end(--i); ) ++r;
    return r;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: i, type: r } = this.frontier[t], s = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), o = ea(e, t, r, i, s);
      if (o) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: d } = this.frontier[a], u = ea(e, a, d, l, !0);
          if (!u || u.childCount) continue e;
        }
        return { depth: t, fit: o, move: s ? e.doc.resolve(e.after(t + 1)) : e };
      }
    }
  }
  close(e) {
    let t = this.findCloseLevel(e);
    if (!t) return null;
    for (; this.depth > t.depth; ) this.closeFrontierNode();
    t.fit.childCount && (this.placed = ts(this.placed, t.depth, t.fit)), e = t.move;
    for (let i = t.depth + 1; i <= e.depth; i++) {
      let r = e.node(i), s = r.type.contentMatch.fillBefore(r.content, !0, e.index(i));
      this.openFrontierNode(r.type, r.attrs, s);
    }
    return e;
  }
  openFrontierNode(e, t = null, i) {
    let r = this.frontier[this.depth];
    r.match = r.match.matchType(e), this.placed = ts(this.placed, this.depth, N.from(e.create(t, i))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(N.empty, !0);
    t.childCount && (this.placed = ts(this.placed, this.frontier.length, t));
  }
}
function es(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(es(n.firstChild.content, e - 1, t)));
}
function ts(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(ts(n.lastChild.content, e - 1, t)));
}
function Yl(n, e) {
  for (let t = 0; t < e; t++) n = n.firstChild.content;
  return n;
}
function _d(n, e, t) {
  if (e <= 0) return n;
  let i = n.content;
  return e > 1 && (i = i.replaceChild(0, _d(i.firstChild, e - 1, i.childCount == 1 ? t - 1 : 0))), e > 0 && (i = n.type.contentMatch.fillBefore(i).append(i), t <= 0 && (i = i.append(n.type.contentMatch.matchFragment(i).fillBefore(N.empty, !0)))), n.copy(i);
}
function ea(n, e, t, i, r) {
  let s = n.node(e), o = r ? n.indexAfter(e) : n.index(e);
  if (o == s.childCount && !t.compatibleContent(s.type)) return null;
  let a = i.fillBefore(s.content, !0, o);
  return a && !op(t, s.content, o) ? a : null;
}
function op(n, e, t) {
  for (let i = t; i < e.childCount; i++) if (!n.allowsMarks(e.child(i).marks)) return !0;
  return !1;
}
function ap(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Xl(n, e) {
  for (let t = 0; ; t++) {
    let i = e < 0 ? n.firstChild : n.lastChild;
    if (!i || i.isAtom) return t;
    n = i.content;
  }
}
function lp(n, e, t, i) {
  if (!i.size) return n.deleteRange(e, t);
  let r = n.doc.resolve(e), s = n.doc.resolve(t);
  if (Id(r, s, i)) return n.step(new mt(e, t, i));
  let o = Pd(r, s);
  o[o.length - 1] == 0 && o.pop();
  let a = -(r.depth + 1);
  o.unshift(a);
  for (let h = r.depth, p = r.pos - 1; h > 0; h--, p--) {
    let m = r.node(h).type.spec;
    if (m.defining || m.definingAsContext || m.isolating) break;
    o.indexOf(h) > -1 ? a = h : r.before(h) == p && o.splice(1, 0, -h);
  }
  let l = o.indexOf(a), d = [], u = i.openStart;
  for (let h = i.content, p = 0; ; p++) {
    let m = h.firstChild;
    if (d.push(m), p == i.openStart) break;
    h = m.content;
  }
  for (let h = u - 1; h >= 0; h--) {
    let p = d[h], m = ap(p.type);
    if (m && !p.sameMarkup(r.node(Math.abs(a) - 1))) u = h;
    else if (m || !p.type.isTextblock) break;
  }
  for (let h = i.openStart; h >= 0; h--) {
    let p = (h + u + 1) % (i.openStart + 1), m = d[p];
    if (m)
      for (let b = 0; b < o.length; b++) {
        let v = o[(b + l) % o.length], w = !0;
        v < 0 && (w = !1, v = -v);
        let I = r.node(v - 1), R = r.index(v - 1);
        if (I.canReplaceWith(R, R, m.type, m.marks)) return n.replace(r.before(v), w ? s.after(v) : t, new U(Rd(i.content, 0, i.openStart, p), p, i.openEnd));
      }
  }
  let f = n.steps.length;
  for (let h = o.length - 1; h >= 0 && (n.replace(e, t, i), !(n.steps.length > f)); h--) {
    let p = o[h];
    p < 0 || (e = r.before(p), t = s.after(p));
  }
}
function Rd(n, e, t, i, r) {
  if (e < t) {
    let s = n.firstChild;
    n = n.replaceChild(0, s.copy(Rd(s.content, e + 1, t, i, s)));
  }
  if (e > i) {
    let s = r.contentMatchAt(0), o = s.fillBefore(n).append(n);
    n = o.append(s.matchFragment(o).fillBefore(N.empty, !0));
  }
  return n;
}
function cp(n, e, t, i) {
  if (!i.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let r = ip(n.doc, e, i.type);
    r != null && (e = t = r);
  }
  n.replaceRange(e, t, new U(N.from(i), 0, 0));
}
function dp(n, e, t) {
  let i = n.doc.resolve(e), r = n.doc.resolve(t);
  if (i.parent.isTextblock && r.parent.isTextblock && i.start() != r.start() && i.parentOffset == 0 && r.parentOffset == 0) {
    let o = i.sharedDepth(t), a = !1;
    for (let l = i.depth; l > o; l--) i.node(l).type.spec.isolating && (a = !0);
    for (let l = r.depth; l > o; l--) r.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = i.depth; l > 0 && e == i.start(l); l--) e = i.before(l);
      for (let l = r.depth; l > 0 && t == r.start(l); l--) t = r.before(l);
      i = n.doc.resolve(e), r = n.doc.resolve(t);
    }
  }
  let s = Pd(i, r);
  for (let o = 0; o < s.length; o++) {
    let a = s[o], l = o == s.length - 1;
    if (l && a == 0 || i.node(a).type.contentMatch.validEnd) return n.delete(i.start(a), r.end(a));
    if (a > 0 && (l || i.node(a - 1).canReplace(i.index(a - 1), r.indexAfter(a - 1)))) return n.delete(i.before(a), r.after(a));
  }
  for (let o = 1; o <= i.depth && o <= r.depth; o++)
    if (e - i.start(o) == i.depth - o && t > i.end(o) && r.end(o) - t != r.depth - o && i.start(o - 1) == r.start(o - 1) && i.node(o - 1).canReplace(i.index(o - 1), r.index(o - 1))) return n.delete(i.before(o), t);
  n.delete(e, t);
}
function Pd(n, e) {
  let t = [], i = Math.min(n.depth, e.depth);
  for (let r = i; r >= 0; r--) {
    let s = n.start(r);
    if (s < n.pos - (n.depth - r) || e.end(r) > e.pos + (e.depth - r) || n.node(r).type.spec.isolating || e.node(r).type.spec.isolating) break;
    (s == e.start(r) || r == n.depth && r == e.depth && n.parent.inlineContent && e.parent.inlineContent && r && e.start(r - 1) == s - 1) && t.push(r);
  }
  return t;
}
class Mr extends Mt {
  constructor(e, t, i) {
    super(), this.pos = e, this.attr = t, this.value = i;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return gt.fail("No node at attribute step's position");
    let i = /* @__PURE__ */ Object.create(null);
    for (let s in t.attrs) i[s] = t.attrs[s];
    i[this.attr] = this.value;
    let r = t.type.create(i, null, t.marks);
    return gt.fromReplace(e, this.pos, this.pos + 1, new U(N.from(r), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return gn.empty;
  }
  invert(e) {
    return new Mr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Mr(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string") throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Mr(t.pos, t.attr, t.value);
  }
}
Mt.jsonID("attr", Mr);
class ys extends Mt {
  constructor(e, t) {
    super(), this.attr = e, this.value = t;
  }
  apply(e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let r in e.attrs) t[r] = e.attrs[r];
    t[this.attr] = this.value;
    let i = e.type.create(t, e.content, e.marks);
    return gt.ok(i);
  }
  getMap() {
    return gn.empty;
  }
  invert(e) {
    return new ys(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.attr != "string") throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new ys(t.attr, t.value);
  }
}
Mt.jsonID("docAttr", ys);
let Nr = class extends Error {
};
Nr = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
Nr.prototype = Object.create(Error.prototype);
Nr.prototype.constructor = Nr;
Nr.prototype.name = "TransformError";
class Bd {
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new gs();
  }
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  step(e) {
    let t = this.maybeStep(e);
    if (t.failed) throw new Nr(t.failed);
    return this;
  }
  maybeStep(e) {
    let t = e.apply(this.doc);
    return t.failed || this.addStep(e, t.doc), t;
  }
  get docChanged() {
    return this.steps.length > 0;
  }
  changedRange() {
    let e = 1e9, t = -1e9;
    for (let i = 0; i < this.mapping.maps.length; i++) {
      let r = this.mapping.maps[i];
      i && (e = r.map(e, 1), t = r.map(t, -1)), r.forEach((s, o, a, l) => {
        e = Math.min(e, a), t = Math.max(t, l);
      });
    }
    return e == 1e9 ? null : { from: e, to: t };
  }
  addStep(e, t) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
  }
  replace(e, t = e, i = U.empty) {
    let r = Eo(this.doc, e, t, i);
    return r && this.step(r), this;
  }
  replaceWith(e, t, i) {
    return this.replace(e, t, new U(N.from(i), 0, 0));
  }
  delete(e, t) {
    return this.replace(e, t, U.empty);
  }
  insert(e, t) {
    return this.replaceWith(e, e, t);
  }
  replaceRange(e, t, i) {
    return lp(this, e, t, i), this;
  }
  replaceRangeWith(e, t, i) {
    return cp(this, e, t, i), this;
  }
  deleteRange(e, t) {
    return dp(this, e, t), this;
  }
  lift(e, t) {
    return Jh(this, e, t), this;
  }
  join(e, t = 1) {
    return np(this, e, t), this;
  }
  wrap(e, t) {
    return Xh(this, e, t), this;
  }
  setBlockType(e, t = e, i, r = null) {
    return $h(this, e, t, i, r), this;
  }
  setNodeMarkup(e, t, i = null, r) {
    return Zh(this, e, t, i, r), this;
  }
  setNodeAttribute(e, t, i) {
    return this.step(new Mr(e, t, i)), this;
  }
  setDocAttribute(e, t) {
    return this.step(new ys(e, t)), this;
  }
  addNodeMark(e, t) {
    return this.step(new xi(e, t)), this;
  }
  removeNodeMark(e, t) {
    let i = this.doc.nodeAt(e);
    if (!i) throw new RangeError("No node at position " + e);
    if (t instanceof Le)
      t.isInSet(i.marks) && this.step(new $i(e, t));
    else {
      let r = i.marks, s, o = [];
      for (; s = t.isInSet(r); )
        o.push(new $i(e, s)), r = s.removeFromSet(r);
      for (let a = o.length - 1; a >= 0; a--) this.step(o[a]);
    }
    return this;
  }
  split(e, t = 1, i) {
    return ep(this, e, t, i), this;
  }
  addMark(e, t, i) {
    return qh(this, e, t, i), this;
  }
  removeMark(e, t, i) {
    return Kh(this, e, t, i), this;
  }
  clearIncompatible(e, t, i) {
    return Va(this, e, t, i), this;
  }
}
const ta = /* @__PURE__ */ Object.create(null);
class ke {
  constructor(e, t, i) {
    this.$anchor = e, this.$head = t, this.ranges = i || [new up(e.min(t), e.max(t))];
  }
  get anchor() {
    return this.$anchor.pos;
  }
  get head() {
    return this.$head.pos;
  }
  get from() {
    return this.$from.pos;
  }
  get to() {
    return this.$to.pos;
  }
  get $from() {
    return this.ranges[0].$from;
  }
  get $to() {
    return this.ranges[0].$to;
  }
  get empty() {
    let e = this.ranges;
    for (let t = 0; t < e.length; t++) if (e[t].$from.pos != e[t].$to.pos) return !1;
    return !0;
  }
  content() {
    return this.$from.doc.slice(this.from, this.to, !0);
  }
  replace(e, t = U.empty) {
    let i = t.content.lastChild, r = null;
    for (let a = 0; a < t.openEnd; a++)
      r = i, i = i.lastChild;
    let s = e.steps.length, o = this.ranges;
    for (let a = 0; a < o.length; a++) {
      let { $from: l, $to: d } = o[a], u = e.mapping.slice(s);
      e.replaceRange(u.map(l.pos), u.map(d.pos), a ? U.empty : t), a == 0 && Zl(e, s, (i ? i.isInline : r && r.isTextblock) ? -1 : 1);
    }
  }
  replaceWith(e, t) {
    let i = e.steps.length, r = this.ranges;
    for (let s = 0; s < r.length; s++) {
      let { $from: o, $to: a } = r[s], l = e.mapping.slice(i), d = l.map(o.pos), u = l.map(a.pos);
      s ? e.deleteRange(d, u) : (e.replaceRangeWith(d, u, t), Zl(e, i, t.isInline ? -1 : 1));
    }
  }
  static findFrom(e, t, i = !1) {
    let r = e.parent.inlineContent ? new ae(e) : wr(e.node(0), e.parent, e.pos, e.index(), t, i);
    if (r) return r;
    for (let s = e.depth - 1; s >= 0; s--) {
      let o = t < 0 ? wr(e.node(0), e.node(s), e.before(s + 1), e.index(s), t, i) : wr(e.node(0), e.node(s), e.after(s + 1), e.index(s) + 1, t, i);
      if (o) return o;
    }
    return null;
  }
  static near(e, t = 1) {
    return this.findFrom(e, t) || this.findFrom(e, -t) || new yn(e.node(0));
  }
  static atStart(e) {
    return wr(e, e, 0, 0, 1) || new yn(e);
  }
  static atEnd(e) {
    return wr(e, e, e.content.size, e.childCount, -1) || new yn(e);
  }
  static fromJSON(e, t) {
    if (!t || !t.type) throw new RangeError("Invalid input for Selection.fromJSON");
    let i = ta[t.type];
    if (!i) throw new RangeError(`No selection type ${t.type} defined`);
    return i.fromJSON(e, t);
  }
  static jsonID(e, t) {
    if (e in ta) throw new RangeError("Duplicate use of selection JSON ID " + e);
    return ta[e] = t, t.prototype.jsonID = e, t;
  }
  getBookmark() {
    return ae.between(this.$anchor, this.$head).getBookmark();
  }
}
ke.prototype.visible = !0;
class up {
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let $l = !1;
function Ql(n) {
  !$l && !n.parent.inlineContent && ($l = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class ae extends ke {
  constructor(e, t = e) {
    Ql(e), Ql(t), super(e, t);
  }
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, t) {
    let i = e.resolve(t.map(this.head));
    if (!i.parent.inlineContent) return ke.near(i);
    let r = e.resolve(t.map(this.anchor));
    return new ae(r.parent.inlineContent ? r : i, i);
  }
  replace(e, t = U.empty) {
    if (super.replace(e, t), t == U.empty) {
      let i = this.$from.marksAcross(this.$to);
      i && e.ensureMarks(i);
    }
  }
  eq(e) {
    return e instanceof ae && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new No(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  static fromJSON(e, t) {
    if (typeof t.anchor != "number" || typeof t.head != "number") throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new ae(e.resolve(t.anchor), e.resolve(t.head));
  }
  static create(e, t, i = t) {
    let r = e.resolve(t);
    return new this(r, i == t ? r : e.resolve(i));
  }
  static between(e, t, i) {
    let r = e.pos - t.pos;
    if ((!i || r) && (i = r >= 0 ? 1 : -1), !t.parent.inlineContent) {
      let s = ke.findFrom(t, i, !0) || ke.findFrom(t, -i, !0);
      if (s) t = s.$head;
      else return ke.near(t, i);
    }
    return e.parent.inlineContent || (r == 0 ? e = t : (e = (ke.findFrom(e, -i, !0) || ke.findFrom(e, i, !0)).$anchor, e.pos < t.pos != r < 0 && (e = t))), new ae(e, t);
  }
}
ke.jsonID("text", ae);
class No {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new No(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return ae.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class ie extends ke {
  constructor(e) {
    let t = e.nodeAfter, i = e.node(0).resolve(e.pos + t.nodeSize);
    super(e, i), this.node = t;
  }
  map(e, t) {
    let { deleted: i, pos: r } = t.mapResult(this.anchor), s = e.resolve(r);
    return i ? ke.near(s) : new ie(s);
  }
  content() {
    return new U(N.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ie && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Wa(this.anchor);
  }
  static fromJSON(e, t) {
    if (typeof t.anchor != "number") throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new ie(e.resolve(t.anchor));
  }
  static create(e, t) {
    return new ie(e.resolve(t));
  }
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
ie.prototype.visible = !1;
ke.jsonID("node", ie);
class Wa {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: i } = e.mapResult(this.anchor);
    return t ? new No(i, i) : new Wa(i);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), i = t.nodeAfter;
    return i && ie.isSelectable(i) ? new ie(t) : ke.near(t);
  }
}
class yn extends ke {
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = U.empty) {
    if (t == U.empty) {
      e.delete(0, e.doc.content.size);
      let i = ke.atStart(e.doc);
      i.eq(e.selection) || e.setSelection(i);
    } else
      super.replace(e, t);
  }
  toJSON() {
    return { type: "all" };
  }
  static fromJSON(e) {
    return new yn(e);
  }
  map(e) {
    return new yn(e);
  }
  eq(e) {
    return e instanceof yn;
  }
  getBookmark() {
    return fp;
  }
}
ke.jsonID("all", yn);
const fp = { map() {
  return this;
}, resolve(n) {
  return new yn(n);
} };
function wr(n, e, t, i, r, s = !1) {
  if (e.inlineContent) return ae.create(n, t);
  for (let o = i - (r > 0 ? 0 : 1); r > 0 ? o < e.childCount : o >= 0; o += r) {
    let a = e.child(o);
    if (a.isAtom) {
      if (!s && ie.isSelectable(a))
        return ie.create(n, t - (r < 0 ? a.nodeSize : 0));
    } else {
      let l = wr(n, a, t + r, r < 0 ? a.childCount : 0, r, s);
      if (l) return l;
    }
    t += a.nodeSize * r;
  }
  return null;
}
function Zl(n, e, t) {
  let i = n.steps.length - 1;
  if (i < e) return;
  let r = n.steps[i];
  if (!(r instanceof mt || r instanceof Rt)) return;
  let s = n.mapping.maps[i], o;
  s.forEach((a, l, d, u) => {
    o == null && (o = u);
  }), n.setSelection(ke.near(n.doc.resolve(o), t));
}
const ec = 1, Js = 2, tc = 4;
class hp extends Bd {
  constructor(e) {
    super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
  }
  get selection() {
    return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
  }
  setSelection(e) {
    if (e.$from.doc != this.doc) throw new RangeError("Selection passed to setSelection must point at the current document");
    return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | ec) & ~Js, this.storedMarks = null, this;
  }
  get selectionSet() {
    return (this.updated & ec) > 0;
  }
  setStoredMarks(e) {
    return this.storedMarks = e, this.updated |= Js, this;
  }
  ensureMarks(e) {
    return Le.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
  }
  addStoredMark(e) {
    return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
  }
  removeStoredMark(e) {
    return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
  }
  get storedMarksSet() {
    return (this.updated & Js) > 0;
  }
  addStep(e, t) {
    super.addStep(e, t), this.updated = this.updated & ~Js, this.storedMarks = null;
  }
  setTime(e) {
    return this.time = e, this;
  }
  replaceSelection(e) {
    return this.selection.replace(this, e), this;
  }
  replaceSelectionWith(e, t = !0) {
    let i = this.selection;
    return t && (e = e.mark(this.storedMarks || (i.empty ? i.$from.marks() : i.$from.marksAcross(i.$to) || Le.none))), i.replaceWith(this, e), this;
  }
  deleteSelection() {
    return this.selection.replace(this), this;
  }
  insertText(e, t, i) {
    let r = this.doc.type.schema;
    if (t == null)
      return e ? this.replaceSelectionWith(r.text(e), !0) : this.deleteSelection();
    {
      if (i == null && (i = t), !e) return this.deleteRange(t, i);
      let s = this.storedMarks;
      if (!s) {
        let o = this.doc.resolve(t);
        s = i == t ? o.marks() : o.marksAcross(this.doc.resolve(i));
      }
      return this.replaceRangeWith(t, i, r.text(e, s)), !this.selection.empty && this.selection.to == t + e.length && this.setSelection(ke.near(this.selection.$to)), this;
    }
  }
  setMeta(e, t) {
    return this.meta[typeof e == "string" ? e : e.key] = t, this;
  }
  getMeta(e) {
    return this.meta[typeof e == "string" ? e : e.key];
  }
  get isGeneric() {
    for (let e in this.meta) return !1;
    return !0;
  }
  scrollIntoView() {
    return this.updated |= tc, this;
  }
  get scrolledIntoView() {
    return (this.updated & tc) > 0;
  }
}
function nc(n, e) {
  return !e || !n ? n : n.bind(e);
}
class ns {
  constructor(e, t, i) {
    this.name = e, this.init = nc(t.init, i), this.apply = nc(t.apply, i);
  }
}
const pp = [new ns("doc", { init(n) {
  return n.doc || n.schema.topNodeType.createAndFill();
}, apply(n) {
  return n.doc;
} }), new ns("selection", { init(n, e) {
  return n.selection || ke.atStart(e.doc);
}, apply(n) {
  return n.selection;
} }), new ns("storedMarks", { init(n) {
  return n.storedMarks || null;
}, apply(n, e, t, i) {
  return i.selection.$cursor ? n.storedMarks : null;
} }), new ns("scrollToSelection", { init() {
  return 0;
}, apply(n, e) {
  return n.scrolledIntoView ? e + 1 : e;
} })];
class na {
  constructor(e, t) {
    this.schema = e, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = pp.slice(), t && t.forEach((i) => {
      if (this.pluginsByKey[i.key]) throw new RangeError("Adding different instances of a keyed plugin (" + i.key + ")");
      this.plugins.push(i), this.pluginsByKey[i.key] = i, i.spec.state && this.fields.push(new ns(i.key, i.spec.state, i));
    });
  }
}
class oi {
  constructor(e) {
    this.config = e;
  }
  get schema() {
    return this.config.schema;
  }
  get plugins() {
    return this.config.plugins;
  }
  apply(e) {
    return this.applyTransaction(e).state;
  }
  filterTransaction(e, t = -1) {
    for (let i = 0; i < this.config.plugins.length; i++) if (i != t) {
      let r = this.config.plugins[i];
      if (r.spec.filterTransaction && !r.spec.filterTransaction.call(r, e, this)) return !1;
    }
    return !0;
  }
  applyTransaction(e) {
    if (!this.filterTransaction(e)) return { state: this, transactions: [] };
    let t = [e], i = this.applyInner(e), r = null;
    for (; ; ) {
      let s = !1;
      for (let o = 0; o < this.config.plugins.length; o++) {
        let a = this.config.plugins[o];
        if (a.spec.appendTransaction) {
          let l = r ? r[o].n : 0, d = r ? r[o].state : this, u = l < t.length && a.spec.appendTransaction.call(a, l ? t.slice(l) : t, d, i);
          if (u && i.filterTransaction(u, o)) {
            if (u.setMeta("appendedTransaction", e), !r) {
              r = [];
              for (let f = 0; f < this.config.plugins.length; f++) r.push(f < o ? { state: i, n: t.length } : { state: this, n: 0 });
            }
            t.push(u), i = i.applyInner(u), s = !0;
          }
          r && (r[o] = { state: i, n: t.length });
        }
      }
      if (!s) return { state: i, transactions: t };
    }
  }
  applyInner(e) {
    if (!e.before.eq(this.doc)) throw new RangeError("Applying a mismatched transaction");
    let t = new oi(this.config), i = this.config.fields;
    for (let r = 0; r < i.length; r++) {
      let s = i[r];
      t[s.name] = s.apply(e, this[s.name], this, t);
    }
    return t;
  }
  get tr() {
    return new hp(this);
  }
  static create(e) {
    let t = new na(e.doc ? e.doc.type.schema : e.schema, e.plugins), i = new oi(t);
    for (let r = 0; r < t.fields.length; r++) i[t.fields[r].name] = t.fields[r].init(e, i);
    return i;
  }
  reconfigure(e) {
    let t = new na(this.schema, e.plugins), i = t.fields, r = new oi(t);
    for (let s = 0; s < i.length; s++) {
      let o = i[s].name;
      r[o] = this.hasOwnProperty(o) ? this[o] : i[s].init(e, r);
    }
    return r;
  }
  toJSON(e) {
    let t = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
    if (this.storedMarks && (t.storedMarks = this.storedMarks.map((i) => i.toJSON())), e && typeof e == "object") for (let i in e) {
      if (i == "doc" || i == "selection") throw new RangeError("The JSON fields `doc` and `selection` are reserved");
      let r = e[i], s = r.spec.state;
      s && s.toJSON && (t[i] = s.toJSON.call(r, this[r.key]));
    }
    return t;
  }
  static fromJSON(e, t, i) {
    if (!t) throw new RangeError("Invalid input for EditorState.fromJSON");
    if (!e.schema) throw new RangeError("Required config field 'schema' missing");
    let r = new na(e.schema, e.plugins), s = new oi(r);
    return r.fields.forEach((o) => {
      if (o.name == "doc")
        s.doc = Hi.fromJSON(e.schema, t.doc);
      else if (o.name == "selection")
        s.selection = ke.fromJSON(s.doc, t.selection);
      else if (o.name == "storedMarks")
        t.storedMarks && (s.storedMarks = t.storedMarks.map(e.schema.markFromJSON));
      else {
        if (i) for (let a in i) {
          let l = i[a], d = l.spec.state;
          if (l.key == o.name && d && d.fromJSON && Object.prototype.hasOwnProperty.call(t, a)) {
            s[o.name] = d.fromJSON.call(l, e, t[a], s);
            return;
          }
        }
        s[o.name] = o.init(e, s);
      }
    }), s;
  }
}
function zd(n, e, t) {
  for (let i in n) {
    let r = n[i];
    r instanceof Function ? r = r.bind(e) : i == "handleDOMEvents" && (r = zd(r, e, {})), t[i] = r;
  }
  return t;
}
class vn {
  constructor(e) {
    this.spec = e, this.props = {}, e.props && zd(e.props, this, this.props), this.key = e.key ? e.key.key : Ld("plugin");
  }
  getState(e) {
    return e[this.key];
  }
}
const ia = /* @__PURE__ */ Object.create(null);
function Ld(n) {
  return n in ia ? n + "$" + ++ia[n] : (ia[n] = 0, n + "$");
}
class Vn {
  constructor(e = "key") {
    this.key = Ld(e);
  }
  get(e) {
    return e.config.pluginsByKey[this.key];
  }
  getState(e) {
    return e[this.key];
  }
}
function mp(n, e = ["doc", "section", "column"]) {
  const t = n.selection.$from;
  for (let i = t.depth; i >= 0; i--) {
    const r = t.node(i);
    if (!e.includes(r.type.name)) continue;
    const s = t.index(i), o = r.maybeChild(s);
    let l = i === 0 ? 0 : t.start(i);
    for (let u = 0; u < s; u++) l += r.child(u).nodeSize;
    const d = (o == null ? void 0 : o.type.name) === "paragraph" && o.content.size === 0;
    return { parent: r, depth: i, index: s, from: d ? l : l + ((o == null ? void 0 : o.nodeSize) || 0), to: d ? l + o.nodeSize : l + ((o == null ? void 0 : o.nodeSize) || 0) };
  }
  return null;
}
function Fd(n, e, { containers: t = ["doc", "section", "column"], selectInside: i = !1 } = {}) {
  const r = mp(n, t);
  if (!r || !e.length) return null;
  const s = N.fromArray(e), o = r.parent.content.findIndex(r.from - (r.depth === 0 ? 0 : n.selection.$from.start(r.depth))).index, a = r.parent.content.findIndex(r.to - (r.depth === 0 ? 0 : n.selection.$from.start(r.depth))).index;
  if (!r.parent.canReplace(o, a, s)) return null;
  n.replaceWith(r.from, r.to, s);
  const l = i ? r.from + 1 : r.from + s.size - 1;
  return n.setSelection(ae.near(n.doc.resolve(Math.min(n.doc.content.size, l)))), { from: r.from, to: r.from + s.size };
}
function t1(n, e) {
  var i;
  const t = n.selection;
  if (((i = t.node) == null ? void 0 : i.type.name) === e) return t.from;
  for (let r = t.$from.depth; r > 0; r--) if (t.$from.node(r).type.name === e) return t.$from.before(r);
  return null;
}
var ic = Object.defineProperty, gp = (n, e) => {
  let t = {};
  for (var i in n) ic(t, i, { get: n[i], enumerable: !0 });
  return ic(t, Symbol.toStringTag, { value: "Module" }), t;
};
const Vd = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function jd(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Wd = (n, e, t) => {
  let i = jd(n, t);
  if (!i) return !1;
  let r = Ua(i);
  if (!r) {
    let o = i.blockRange(), a = o && _r(o);
    return a == null ? !1 : (e && e(n.tr.lift(o, a).scrollIntoView()), !0);
  }
  let s = r.nodeBefore;
  if ($d(n, r, e, -1)) return !0;
  if (i.parent.content.size == 0 && (Tr(s, "end") || ie.isSelectable(s)))
    for (let o = i.depth; ; o--) {
      let a = Eo(n.doc, i.before(o), i.after(o), U.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(Tr(s, "end") ? ke.findFrom(l.doc.resolve(l.mapping.map(r.pos, -1)), -1) : ie.create(l.doc, r.pos - s.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (o == 1 || i.node(o - 1).childCount > 1) break;
    }
  return s.isAtom && r.depth == i.depth - 1 ? (e && e(n.tr.delete(r.pos - s.nodeSize, r.pos).scrollIntoView()), !0) : !1;
}, yp = (n, e, t) => {
  let i = jd(n, t);
  if (!i) return !1;
  let r = Ua(i);
  return r ? Ud(n, r, e) : !1;
}, bp = (n, e, t) => {
  let i = Kd(n, t);
  if (!i) return !1;
  let r = qa(i);
  return r ? Ud(n, r, e) : !1;
};
function Ud(n, e, t) {
  let i = e.nodeBefore, r = i, s = e.pos - 1;
  for (; !r.isTextblock; s--) {
    if (r.type.spec.isolating) return !1;
    let u = r.lastChild;
    if (!u) return !1;
    r = u;
  }
  let o = e.nodeAfter, a = o, l = e.pos + 1;
  for (; !a.isTextblock; l++) {
    if (a.type.spec.isolating) return !1;
    let u = a.firstChild;
    if (!u) return !1;
    a = u;
  }
  let d = Eo(n.doc, s, l, U.empty);
  if (!d || d.from != s || d instanceof mt && d.slice.size >= l - s) return !1;
  if (t) {
    let u = n.tr.step(d);
    u.setSelection(ae.create(u.doc, s)), t(u.scrollIntoView());
  }
  return !0;
}
function Tr(n, e, t = !1) {
  for (let i = n; i; i = e == "start" ? i.firstChild : i.lastChild) {
    if (i.isTextblock) return !0;
    if (t && i.childCount != 1) return !1;
  }
  return !1;
}
const qd = (n, e, t) => {
  let { $head: i, empty: r } = n.selection, s = i;
  if (!r) return !1;
  if (i.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : i.parentOffset > 0) return !1;
    s = Ua(i);
  }
  let o = s && s.nodeBefore;
  return !o || !ie.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(ie.create(n.doc, s.pos - o.nodeSize)).scrollIntoView()), !0);
};
function Ua(n) {
  if (!n.parent.type.spec.isolating) for (let e = n.depth - 1; e >= 0; e--) {
    if (n.index(e) > 0) return n.doc.resolve(n.before(e + 1));
    if (n.node(e).type.spec.isolating) break;
  }
  return null;
}
function Kd(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const Hd = (n, e, t) => {
  let i = Kd(n, t);
  if (!i) return !1;
  let r = qa(i);
  if (!r) return !1;
  let s = r.nodeAfter;
  if ($d(n, r, e, 1)) return !0;
  if (i.parent.content.size == 0 && (Tr(s, "start") || ie.isSelectable(s))) {
    let o = Eo(n.doc, i.before(), i.after(), U.empty);
    if (o && o.slice.size < o.to - o.from) {
      if (e) {
        let a = n.tr.step(o);
        a.setSelection(Tr(s, "start") ? ke.findFrom(a.doc.resolve(a.mapping.map(r.pos)), 1) : ie.create(a.doc, a.mapping.map(r.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return s.isAtom && r.depth == i.depth - 1 ? (e && e(n.tr.delete(r.pos, r.pos + s.nodeSize).scrollIntoView()), !0) : !1;
}, Jd = (n, e, t) => {
  let { $head: i, empty: r } = n.selection, s = i;
  if (!r) return !1;
  if (i.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : i.parentOffset < i.parent.content.size) return !1;
    s = qa(i);
  }
  let o = s && s.nodeAfter;
  return !o || !ie.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(ie.create(n.doc, s.pos)).scrollIntoView()), !0);
};
function qa(n) {
  if (!n.parent.type.spec.isolating) for (let e = n.depth - 1; e >= 0; e--) {
    let t = n.node(e);
    if (n.index(e) + 1 < t.childCount) return n.doc.resolve(n.after(e + 1));
    if (t.type.spec.isolating) break;
  }
  return null;
}
const vp = (n, e) => {
  let t = n.selection, i = t instanceof ie, r;
  if (i) {
    if (t.node.isTextblock || !Di(n.doc, t.from)) return !1;
    r = t.from;
  } else if (r = Mo(n.doc, t.from, -1), r == null) return !1;
  if (e) {
    let s = n.tr.join(r);
    i && s.setSelection(ie.create(s.doc, r - n.doc.resolve(r).nodeBefore.nodeSize)), e(s.scrollIntoView());
  }
  return !0;
}, kp = (n, e) => {
  let t = n.selection, i;
  if (t instanceof ie) {
    if (t.node.isTextblock || !Di(n.doc, t.to)) return !1;
    i = t.to;
  } else if (i = Mo(n.doc, t.to, 1), i == null) return !1;
  return e && e(n.tr.join(i).scrollIntoView()), !0;
}, wp = (n, e) => {
  let { $from: t, $to: i } = n.selection, r = t.blockRange(i), s = r && _r(r);
  return s == null ? !1 : (e && e(n.tr.lift(r, s).scrollIntoView()), !0);
}, Gd = (n, e) => {
  let { $head: t, $anchor: i } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(i) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Ka(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const xp = (n, e) => {
  let { $head: t, $anchor: i } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(i)) return !1;
  let r = t.node(-1), s = t.indexAfter(-1), o = Ka(r.contentMatchAt(s));
  if (!o || !r.canReplaceWith(s, s, o)) return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, o.createAndFill());
    l.setSelection(ke.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, Yd = (n, e) => {
  let t = n.selection, { $from: i, $to: r } = t;
  if (t instanceof yn || i.parent.inlineContent || r.parent.inlineContent) return !1;
  let s = Ka(r.parent.contentMatchAt(r.indexAfter()));
  if (!s || !s.isTextblock) return !1;
  if (e) {
    let o = (!i.parentOffset && r.index() < r.parent.childCount ? i : r).pos, a = n.tr.insert(o, s.createAndFill());
    a.setSelection(ae.create(a.doc, o + 1)), e(a.scrollIntoView());
  }
  return !0;
}, Xd = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size) return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let s = t.before();
    if (ci(n.doc, s))
      return e && e(n.tr.split(s).scrollIntoView()), !0;
  }
  let i = t.blockRange(), r = i && _r(i);
  return r == null ? !1 : (e && e(n.tr.lift(i, r).scrollIntoView()), !0);
};
function Sp(n) {
  return (e, t) => {
    if (e.selection instanceof ie && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !ci(e.doc, p.pos) ? !1 : (t && t(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth) return !1;
    let i = e.tr;
    !e.selection.empty && (e.selection instanceof ae || e.selection instanceof yn) && i.deleteSelection();
    let { $from: r } = i.selection, s = i.steps.length, o = [], a, l, d = !1, u = !1;
    for (let p = r.depth; ; p--)
      if (r.node(p).isBlock) {
        d = r.end(p) == r.pos + (r.depth - p), u = r.start(p) == r.pos - (r.depth - p), l = Ka(r.node(p - 1).contentMatchAt(r.indexAfter(p - 1))), o.unshift(d && l ? { type: l } : null), a = p;
        break;
      } else {
        if (p == 1) return !1;
        o.unshift(null);
      }
    let f = r.pos, h = ci(i.doc, f, o.length, o);
    if (h || (o[0] = l ? { type: l } : null, h = ci(i.doc, f, o.length, o)), !h) return !1;
    if (i.split(f, o.length, o), !d && u && r.node(a).type != l) {
      let p = i.mapping.slice(s), m = p.map(r.before(a)), b = i.doc.resolve(m);
      l && r.node(a - 1).canReplaceWith(b.index(), b.index() + 1, l) && i.setNodeMarkup(p.map(r.before(a)), l);
    }
    return t && t(i.scrollIntoView()), !0;
  };
}
const Cp = Sp(), Mp = (n, e) => {
  let { $from: t, to: i } = n.selection, r, s = t.sharedDepth(i);
  return s == 0 ? !1 : (r = t.before(s), e && e(n.tr.setSelection(ie.create(n.doc, r))), !0);
};
function Ep(n, e, t) {
  let i = e.nodeBefore, r = e.nodeAfter, s = e.index();
  return !i || !r || !i.type.compatibleContent(r.type) ? !1 : !i.content.size && e.parent.canReplace(s - 1, s) ? (t && t(n.tr.delete(e.pos - i.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(s, s + 1) || !(r.isTextblock || Di(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function $d(n, e, t, i) {
  let r = e.nodeBefore, s = e.nodeAfter, o, a, l = r.type.spec.isolating || s.type.spec.isolating;
  if (!l && Ep(n, e, t)) return !0;
  let d = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (d && (o = (a = r.contentMatchAt(r.childCount)).findWrapping(s.type)) && a.matchType(o[0] || s.type).validEnd) {
    if (t) {
      let p = e.pos + s.nodeSize, m = N.empty;
      for (let w = o.length - 1; w >= 0; w--) m = N.from(o[w].create(null, m));
      m = N.from(r.copy(m));
      let b = n.tr.step(new Rt(e.pos - 1, p, e.pos, p, new U(m, 1, 0), o.length, !0)), v = b.doc.resolve(p + 2 * o.length);
      v.nodeAfter && v.nodeAfter.type == r.type && Di(b.doc, v.pos) && b.join(v.pos), t(b.scrollIntoView());
    }
    return !0;
  }
  let u = s.type.spec.isolating || i > 0 && l ? null : ke.findFrom(e, 1), f = u && u.$from.blockRange(u.$to), h = f && _r(f);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(f, h).scrollIntoView()), !0;
  if (d && Tr(s, "start", !0) && Tr(r, "end")) {
    let p = r, m = [];
    for (; m.push(p), !p.isTextblock; )
      p = p.lastChild;
    let b = s, v = 1;
    for (; !b.isTextblock; b = b.firstChild) v++;
    if (p.canReplace(p.childCount, p.childCount, b.content)) {
      if (t) {
        let w = N.empty;
        for (let R = m.length - 1; R >= 0; R--) w = N.from(m[R].copy(w));
        let I = n.tr.step(new Rt(e.pos - m.length, e.pos + s.nodeSize, e.pos + v, e.pos + s.nodeSize - v, new U(w, m.length, 0), 0, !0));
        t(I.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Qd(n) {
  return function(e, t) {
    let i = e.selection, r = n < 0 ? i.$from : i.$to, s = r.depth;
    for (; r.node(s).isInline; ) {
      if (!s) return !1;
      s--;
    }
    return r.node(s).isTextblock ? (t && t(e.tr.setSelection(ae.create(e.doc, n < 0 ? r.start(s) : r.end(s)))), !0) : !1;
  };
}
const Np = Qd(-1), Tp = Qd(1);
function Op(n, e = null) {
  return function(t, i) {
    let { $from: r, $to: s } = t.selection, o = r.blockRange(s), a = o && ja(o, n, e);
    return a ? (i && i(t.tr.wrap(o, a).scrollIntoView()), !0) : !1;
  };
}
function rc(n, e = null) {
  return function(t, i) {
    let r = !1;
    for (let s = 0; s < t.selection.ranges.length && !r; s++) {
      let { $from: { pos: o }, $to: { pos: a } } = t.selection.ranges[s];
      t.doc.nodesBetween(o, a, (l, d) => {
        if (r) return !1;
        if (!(!l.isTextblock || l.hasMarkup(n, e)))
          if (l.type == n)
            r = !0;
          else {
            let u = t.doc.resolve(d), f = u.index();
            r = u.parent.canReplaceWith(f, f + 1, n);
          }
      });
    }
    if (!r) return !1;
    if (i) {
      let s = t.tr;
      for (let o = 0; o < t.selection.ranges.length; o++) {
        let { $from: { pos: a }, $to: { pos: l } } = t.selection.ranges[o];
        s.setBlockType(a, l, n, e);
      }
      i(s.scrollIntoView());
    }
    return !0;
  };
}
function Ha(...n) {
  return function(e, t, i) {
    for (let r = 0; r < n.length; r++) if (n[r](e, t, i)) return !0;
    return !1;
  };
}
Ha(Vd, Wd, qd);
Ha(Vd, Hd, Jd);
Ha(Gd, Yd, Xd, Cp);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Ap(n, e = null) {
  return function(t, i) {
    let { $from: r, $to: s } = t.selection, o = r.blockRange(s);
    if (!o) return !1;
    let a = i ? t.tr : null;
    return Dp(a, o, n, e) ? (i && i(a.scrollIntoView()), !0) : !1;
  };
}
function Dp(n, e, t, i = null) {
  let r = !1, s = e, o = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0) return !1;
    let l = o.resolve(e.start - 2);
    s = new co(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new co(e.$from, o.resolve(e.$to.end(e.depth)), e.depth)), r = !0;
  }
  let a = ja(s, t, i, e);
  return a ? (n && Ip(n, e, a, r, t), !0) : !1;
}
function Ip(n, e, t, i, r) {
  let s = N.empty;
  for (let u = t.length - 1; u >= 0; u--) s = N.from(t[u].type.create(t[u].attrs, s));
  n.step(new Rt(e.start - (i ? 2 : 0), e.end, e.start, e.end, new U(s, 0, 0), t.length, !0));
  let o = 0;
  for (let u = 0; u < t.length; u++) t[u].type == r && (o = u + 1);
  let a = t.length - o, l = e.start + t.length - (i ? 2 : 0), d = e.parent;
  for (let u = e.startIndex, f = e.endIndex, h = !0; u < f; u++, h = !1)
    !h && a && ci(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += d.child(u).nodeSize;
  return n;
}
function ho(n, e) {
  return n instanceof ya ? e == n : n.indexOf(e) > -1;
}
function _p(n) {
  return function(e, t) {
    let { $from: i, $to: r } = e.selection, s = i.blockRange(r, (o) => o.childCount > 0 && ho(n, o.firstChild.type));
    return s ? t ? ho(n, i.node(s.depth - 1).type) ? Rp(e, t, s) : Pp(e, t, s) : !0 : !1;
  };
}
function Rp(n, e, t) {
  let i = n.tr, r = t.end, s = t.$to.end(t.depth), o = t.parent.child(t.endIndex - 1).type;
  r < s && (i.step(new Rt(r - 1, s, r, s, new U(N.from(o.create(null, t.parent.copy())), 1, 0), 1, !0)), t = new co(i.doc.resolve(t.$from.pos), i.doc.resolve(s), t.depth));
  const a = _r(t);
  if (a == null) return !1;
  i.lift(t, a);
  let l = i.doc.resolve(i.mapping.map(r, -1) - 1);
  return Di(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function Pp(n, e, t) {
  let i = n.tr, r = t.parent;
  for (let p = t.end, m = t.endIndex - 1, b = t.startIndex; m > b; m--)
    p -= r.child(m).nodeSize, i.delete(p - 1, p + 1);
  let s = i.doc.resolve(t.start), o = s.nodeAfter;
  if (i.mapping.map(t.end) != t.start + s.nodeAfter.nodeSize) return !1;
  let a = t.startIndex == 0, l = t.endIndex == r.childCount, d = s.node(-1), u = s.index(-1);
  if (!d.canReplace(u + (a ? 0 : 1), u + 1, o.content.append(l ? N.empty : N.from(r)))) return !1;
  let f = s.pos, h = f + o.nodeSize;
  return i.step(new Rt(f - (a ? 1 : 0), h + (l ? 1 : 0), f + 1, h - 1, new U((a ? N.empty : N.from(r.copy(N.empty))).append(l ? N.empty : N.from(r.copy(N.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(i.scrollIntoView()), !0;
}
function Bp(n) {
  return function(e, t) {
    let { $from: i, $to: r } = e.selection, s = i.blockRange(r, (d) => d.childCount > 0 && ho(n, d.firstChild.type));
    if (!s) return !1;
    let o = s.startIndex;
    if (o == 0) return !1;
    let a = s.parent, l = a.child(o - 1);
    if (!ho(n, l.type)) return !1;
    if (t) {
      let d = l.lastChild && l.lastChild.type == a.type, u = N.from(d ? l.lastChild.lastChild.type.create() : null), f = new U(N.from(l.type.create(null, N.from(a.type.create(null, u)))), d ? 3 : 1, 0), h = s.start, p = s.end;
      t(e.tr.step(new Rt(h - (d ? 3 : 1), p, h, p, f, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
const Vt = function(n) {
  for (var e = 0; ; e++)
    if (n = n.previousSibling, !n) return e;
}, Or = function(n) {
  let e = n.assignedSlot || n.parentNode;
  return e && e.nodeType == 11 ? e.host : e;
};
let wa = null;
const ri = function(n, e, t) {
  let i = wa || (wa = document.createRange());
  return i.setEnd(n, t ?? n.nodeValue.length), i.setStart(n, e || 0), i;
}, zp = function() {
  wa = null;
}, Qi = function(n, e, t, i) {
  return t && (sc(n, e, t, i, -1) || sc(n, e, t, i, 1));
}, Lp = /^(img|br|input|textarea|hr)$/i;
function sc(n, e, t, i, r) {
  for (var s; ; ) {
    if (n == t && e == i) return !0;
    if (e == (r < 0 ? 0 : Yt(n))) {
      let o = n.parentNode;
      if (!o || !te(o) || Cs(n) || Lp.test(n.nodeName) || n.contentEditable == "false") return !1;
      e = Vt(n) + (r < 0 ? 0 : 1), n = o;
    } else if (te(n)) {
      let o = n.childNodes[e + (r < 0 ? -1 : 0)];
      if (te(o) && o.contentEditable == "false")
        if (!((s = o.pmViewDesc) === null || s === void 0) && s.ignoreForSelection) e += r;
        else return !1;
      else
        n = o, e = r < 0 ? Yt(n) : 0;
    } else
      return !1;
  }
}
function Yt(n) {
  return n.nodeType == 3 ? n.nodeValue.length : n.childNodes.length;
}
function te(n) {
  return n.nodeType == 1;
}
function Ct(n) {
  return n.nodeType == 3;
}
function Zi(n, e) {
  return e ? n.contains(te(e) ? e : e.parentNode) : !1;
}
function Fp(n, e) {
  for (; ; ) {
    if (Ct(n) && e) return n;
    if (te(n) && e > 0) {
      if (n.contentEditable == "false") return null;
      n = n.childNodes[e - 1], e = Yt(n);
    } else if (n.parentNode && !Cs(n))
      e = Vt(n), n = n.parentNode;
    else
      return null;
  }
}
function Vp(n, e) {
  for (; ; ) {
    if (Ct(n) && e < n.nodeValue.length) return n;
    if (te(n) && e < n.childNodes.length) {
      if (n.contentEditable == "false") return null;
      n = n.childNodes[e], e = 0;
    } else if (n.parentNode && !Cs(n))
      e = Vt(n) + 1, n = n.parentNode;
    else
      return null;
  }
}
function jp(n, e, t) {
  for (let i = e == 0, r = e == Yt(n); i || r; ) {
    if (n == t) return !0;
    let s = Vt(n);
    if (n = n.parentNode, !n) return !1;
    i = i && s == 0, r = r && s == Yt(n);
  }
}
function Cs(n) {
  let e;
  for (let t = n; t && !(e = t.pmViewDesc); t = t.parentNode) ;
  return e && e.node && e.node.isBlock && (e.dom == n || e.contentDOM == n);
}
const To = function(n) {
  return n.focusNode && Qi(n.focusNode, n.focusOffset, n.anchorNode, n.anchorOffset);
};
function Wp(n, e) {
  let t = document.createEvent("Event");
  return t.initEvent("keydown", !0, !0), t.keyCode = n, t.key = t.code = e, t;
}
function Up(n) {
  let e = n.activeElement;
  for (; e && e.shadowRoot; ) e = e.shadowRoot.activeElement;
  return e;
}
function qp(n, e, t) {
  if (n.caretPositionFromPoint)
    try {
      let i = n.caretPositionFromPoint(e, t);
      if (i) return { node: i.offsetNode, offset: Math.min(Yt(i.offsetNode), i.offset) };
    } catch {
    }
  if (n.caretRangeFromPoint) {
    let i = n.caretRangeFromPoint(e, t);
    if (i) return { node: i.startContainer, offset: Math.min(Yt(i.startContainer), i.startOffset) };
  }
}
const $n = typeof navigator < "u" ? navigator : null, oc = typeof document < "u" ? document : null, Ii = $n && $n.userAgent || "", xa = /Edge\/(\d+)/.exec(Ii), Zd = /MSIE \d/.exec(Ii), Sa = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Ii), un = !!(Zd || Sa || xa), Ci = Zd ? document.documentMode : Sa ? +Sa[1] : xa ? +xa[1] : 0, bn = !un && /gecko\/(\d+)/i.test(Ii);
bn && +(/Firefox\/(\d+)/.exec(Ii) || [0, 0])[1];
const Ca = !un && /Chrome\/(\d+)/.exec(Ii), Wt = !!Ca, eu = Ca ? +Ca[1] : 0, Xt = !un && !!$n && /Apple Computer/.test($n.vendor), Ar = Xt && (/Mobile\/\w+/.test(Ii) || !!$n && $n.maxTouchPoints > 2), En = Ar || ($n ? /Mac/.test($n.platform) : !1), tu = $n ? /Win/.test($n.platform) : !1, ai = /Android \d/.test(Ii), Oo = !!oc && "webkitFontSmoothing" in oc.documentElement.style, Kp = Oo ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function Hp(n) {
  let e = n.defaultView && n.defaultView.visualViewport;
  return e ? { left: 0, right: e.width, top: 0, bottom: e.height } : { left: 0, right: n.documentElement.clientWidth, top: 0, bottom: n.documentElement.clientHeight };
}
function ii(n, e) {
  return typeof n == "number" ? n : n[e];
}
function Jp(n) {
  let e = n.getBoundingClientRect(), t = e.width / n.offsetWidth || 1, i = e.height / n.offsetHeight || 1;
  return { left: e.left, right: e.left + n.clientWidth * t, top: e.top, bottom: e.top + n.clientHeight * i };
}
function ac(n, e, t) {
  if (!Ma(e) && e.left == 0) return;
  let i = n.someProp("scrollThreshold") || 0, r = n.someProp("scrollMargin") || 5, s = n.dom.ownerDocument;
  for (let o = t || n.dom; o; ) {
    if (!te(o)) {
      o = Or(o);
      continue;
    }
    let a = o == s.body, l = a ? Hp(s) : Jp(o), d = 0, u = 0;
    if (e.top < l.top + ii(i, "top") ? u = -(l.top - e.top + ii(r, "top")) : e.bottom > l.bottom - ii(i, "bottom") && (u = e.bottom - e.top > l.bottom - l.top ? e.top + ii(r, "top") - l.top : e.bottom - l.bottom + ii(r, "bottom")), e.left < l.left + ii(i, "left") ? d = -(l.left - e.left + ii(r, "left")) : e.right > l.right - ii(i, "right") && (d = e.right - l.right + ii(r, "right")), d || u)
      if (a)
        s.defaultView.scrollBy(d, u);
      else {
        let h = o.scrollLeft, p = o.scrollTop;
        u && (o.scrollTop += u), d && (o.scrollLeft += d);
        let m = o.scrollLeft - h, b = o.scrollTop - p;
        e = { left: e.left - m, top: e.top - b, right: e.right - m, bottom: e.bottom - b };
      }
    let f = a ? "fixed" : getComputedStyle(o).position;
    if (/^(fixed|sticky)$/.test(f)) break;
    o = f == "absolute" ? o.offsetParent : Or(o);
  }
}
function Gp(n) {
  let e = n.dom.getBoundingClientRect(), t = Math.max(0, e.top), i, r;
  for (let s = (e.left + e.right) / 2, o = t + 1; o < Math.min(innerHeight, e.bottom); o += 5) {
    let a = n.root.elementFromPoint(s, o);
    if (!a || a == n.dom || !n.dom.contains(a)) continue;
    let l = a.getBoundingClientRect();
    if (l.top >= t - 20) {
      i = a, r = l.top;
      break;
    }
  }
  return { refDOM: i, refTop: r, stack: nu(n.dom) };
}
function nu(n) {
  let e = [], t = n.ownerDocument;
  for (let i = n; i && (e.push({ dom: i, top: i.scrollTop, left: i.scrollLeft }), n != t); i = Or(i))
    ;
  return e;
}
function Yp({ refDOM: n, refTop: e, stack: t }) {
  let i = n ? n.getBoundingClientRect().top : 0;
  iu(t, i == 0 ? 0 : i - e);
}
function iu(n, e) {
  for (let t = 0; t < n.length; t++) {
    let { dom: i, top: r, left: s } = n[t];
    i.scrollTop != r + e && (i.scrollTop = r + e), i.scrollLeft != s && (i.scrollLeft = s);
  }
}
let gr = null;
function Xp(n) {
  if (n.setActive) return n.setActive();
  if (gr) return n.focus(gr);
  let e = nu(n);
  n.focus(gr == null ? { get preventScroll() {
    return gr = { preventScroll: !0 }, !0;
  } } : void 0), gr || (gr = !1, iu(e, 0));
}
function ru(n, e) {
  let t, i = 2e8, r, s = 0, o = e.top, a = e.top, l, d;
  for (let u = n.firstChild, f = 0; u; u = u.nextSibling, f++) {
    let h;
    if (te(u)) h = u.getClientRects();
    else if (Ct(u)) h = ri(u).getClientRects();
    else continue;
    for (let p = 0; p < h.length; p++) {
      let m = h[p];
      if (m.top <= o && m.bottom >= a) {
        o = Math.max(m.bottom, o), a = Math.min(m.top, a);
        let b = m.left > e.left ? m.left - e.left : m.right < e.left ? e.left - m.right : 0;
        if (b < i) {
          t = u, i = b, r = b && Ct(t) ? { left: m.right < e.left ? m.right : m.left, top: e.top } : e, te(u) && b && (s = f + (e.left >= (m.left + m.right) / 2 ? 1 : 0));
          continue;
        }
      } else m.top > e.top && !l && m.left <= e.left && m.right >= e.left && (l = u, d = { left: Math.max(m.left, Math.min(m.right, e.left)), top: m.top });
      !t && (e.left >= m.right && e.top >= m.top || e.left >= m.left && e.top >= m.bottom) && (s = f + 1);
    }
  }
  return !t && l && (t = l, r = d, i = 0), t && Ct(t) ? $p(t, r) : !t || i ? { node: n, offset: s } : ru(t, r);
}
function $p(n, e) {
  let t = n.nodeValue.length, i = document.createRange(), r;
  for (let s = 0; s < t; s++) {
    i.setEnd(n, s + 1), i.setStart(n, s);
    let o = gi(i, 1);
    if (o.top != o.bottom && Ja(e, o)) {
      r = { node: n, offset: s + (e.left >= (o.left + o.right) / 2 ? 1 : 0) };
      break;
    }
  }
  return i.detach(), r || { node: n, offset: 0 };
}
function Ja(n, e) {
  return n.left >= e.left - 1 && n.left <= e.right + 1 && n.top >= e.top - 1 && n.top <= e.bottom + 1;
}
function Qp(n, e) {
  let t = n.parentNode;
  return t && /^li$/i.test(t.nodeName) && e.left < n.getBoundingClientRect().left ? t : n;
}
function Zp(n, e, t) {
  let { node: i, offset: r } = ru(e, t), s = -1;
  if (te(i) && !i.firstChild) {
    let o = i.getBoundingClientRect();
    s = o.left != o.right && t.left > (o.left + o.right) / 2 ? 1 : -1;
  }
  return n.docView.posFromDOM(i, r, s);
}
function em(n, e, t, i) {
  let r = -1;
  for (let s = e, o = !1; s != n.dom; ) {
    let a = n.docView.nearestDesc(s, !0), l;
    if (!a) return null;
    if (te(a.dom) && (a.node.isBlock && a.parent || !a.contentDOM) && ((l = a.dom.getBoundingClientRect()).width || l.height) && (a.node.isBlock && a.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(a.dom.nodeName) && (!o && l.left > i.left || l.top > i.top ? r = a.posBefore : (!o && l.right < i.left || l.bottom < i.top) && (r = a.posAfter), o = !0), !a.contentDOM && r < 0 && !a.node.isText))
      return (a.node.isBlock ? i.top < (l.top + l.bottom) / 2 : i.left < (l.left + l.right) / 2) ? a.posBefore : a.posAfter;
    s = a.dom.parentNode;
  }
  return r > -1 ? r : n.docView.posFromDOM(e, t, -1);
}
function su(n, e, t) {
  let i = n.childNodes.length;
  if (i && t.top < t.bottom)
    for (let r = Math.max(0, Math.min(i - 1, Math.floor(i * (e.top - t.top) / (t.bottom - t.top)) - 2)), s = r; ; ) {
      let o = n.childNodes[s];
      if (te(o)) {
        let a = o.getClientRects();
        for (let l = 0; l < a.length; l++) {
          let d = a[l];
          if (Ja(e, d)) return su(o, e, d);
        }
      }
      if ((s = (s + 1) % i) == r) break;
    }
  return n;
}
function tm(n, e) {
  let t = n.dom.ownerDocument, i, r = 0, s = qp(t, e.left, e.top);
  s && ({ node: i, offset: r } = s);
  let o = (n.root.elementFromPoint ? n.root : t).elementFromPoint(e.left, e.top), a;
  if (!o || !n.dom.contains(o)) {
    let d = n.dom.getBoundingClientRect();
    if (!Ja(e, d) || (o = su(n.dom, e, d), !o)) return null;
  }
  if (Xt)
    for (let d = o; i && d; d = Or(d)) d.draggable && (i = void 0);
  if (o = Qp(o, e), i) {
    if (bn && te(i) && (r = Math.min(r, i.childNodes.length), r < i.childNodes.length)) {
      let u = i.childNodes[r], f;
      u.nodeName == "IMG" && (f = u.getBoundingClientRect()).right <= e.left && f.bottom > e.top && r++;
    }
    let d;
    Oo && r && te(i) && te(d = i.childNodes[r - 1]) && d.contentEditable == "false" && d.getBoundingClientRect().top >= e.top && r--, i == n.dom && r == i.childNodes.length - 1 && te(i.lastChild) && e.top > i.lastChild.getBoundingClientRect().bottom ? a = n.state.doc.content.size : (r == 0 || !te(i) || i.childNodes[r - 1].nodeName != "BR") && (a = em(n, i, r, e));
  }
  a == null && (a = Zp(n, o, e));
  let l = n.docView.nearestDesc(o, !0);
  return { pos: a, inside: l ? l.posAtStart - l.border : -1 };
}
function Ma(n) {
  return n.top < n.bottom || n.left < n.right;
}
function gi(n, e) {
  let t = n.getClientRects();
  if (t.length) {
    let i = t[e < 0 ? 0 : t.length - 1];
    if (Ma(i)) return i;
  }
  return Array.prototype.find.call(t, Ma) || n.getBoundingClientRect();
}
const nm = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function ou(n, e, t) {
  let { node: i, offset: r, atom: s } = n.docView.domFromPos(e, t < 0 ? -1 : 1), o = Oo || bn;
  if (Ct(i))
    if (o && (nm.test(i.nodeValue) || (t < 0 ? !r : r == i.nodeValue.length))) {
      let l = gi(ri(i, r, r), t);
      if (bn && r && /\s/.test(i.nodeValue[r - 1]) && r < i.nodeValue.length) {
        let d = gi(ri(i, r - 1, r - 1), -1);
        if (d.top == l.top) {
          let u = gi(ri(i, r, r + 1), -1);
          if (u.top != l.top) return Yr(u, u.left < d.left);
        }
      }
      return l;
    } else {
      let l = r, d = r, u = t < 0 ? 1 : -1;
      return t < 0 && !r ? (d++, u = -1) : t >= 0 && r == i.nodeValue.length ? (l--, u = 1) : t < 0 ? l-- : d++, Yr(gi(ri(i, l, d), u), u < 0);
    }
  if (!n.state.doc.resolve(e - (s || 0)).parent.inlineContent) {
    if (s == null && r && (t < 0 || r == Yt(i))) {
      let l = i.childNodes[r - 1];
      if (te(l)) return ra(l.getBoundingClientRect(), !1);
    }
    if (s == null && r < Yt(i)) {
      let l = i.childNodes[r];
      if (te(l)) return ra(l.getBoundingClientRect(), !0);
    }
    return ra(i.getBoundingClientRect(), t >= 0);
  }
  if (s == null && r && (t < 0 || r == Yt(i))) {
    let l = i.childNodes[r - 1], d = Ct(l) ? ri(l, Yt(l) - (o ? 0 : 1)) : te(l) && (l.nodeName != "BR" || !l.nextSibling) ? l : null;
    if (d) return Yr(gi(d, 1), !1);
  }
  if (s == null && r < Yt(i)) {
    let l = i.childNodes[r];
    for (; l.pmViewDesc && l.pmViewDesc.ignoreForCoords; ) l = l.nextSibling;
    let d = l ? Ct(l) ? ri(l, 0, o ? 0 : 1) : te(l) ? l : null : null;
    if (d) return Yr(gi(d, -1), !0);
  }
  return Yr(gi(Ct(i) ? ri(i) : i, -t), t >= 0);
}
function Yr(n, e) {
  if (n.width == 0) return n;
  let t = e ? n.left : n.right;
  return { top: n.top, bottom: n.bottom, left: t, right: t };
}
function ra(n, e) {
  if (n.height == 0) return n;
  let t = e ? n.top : n.bottom;
  return { top: t, bottom: t, left: n.left, right: n.right };
}
function au(n, e, t) {
  let i = n.state, r = n.root.activeElement;
  i != e && n.updateState(e), r != n.dom && n.focus();
  try {
    return t();
  } finally {
    i != e && n.updateState(i), r != n.dom && r && r.focus();
  }
}
function im(n, e, t) {
  let i = e.selection, r = t == "up" ? i.$from : i.$to;
  return au(n, e, () => {
    let { node: s } = n.docView.domFromPos(r.pos, t == "up" ? -1 : 1);
    for (; ; ) {
      let a = n.docView.nearestDesc(s, !0);
      if (!a) break;
      if (a.node.isBlock) {
        s = a.contentDOM || a.dom;
        break;
      }
      s = a.dom.parentNode;
    }
    let o = ou(n, r.pos, 1);
    for (let a = s.firstChild; a; a = a.nextSibling) {
      let l;
      if (te(a)) l = a.getClientRects();
      else if (Ct(a)) l = ri(a, 0, a.nodeValue.length).getClientRects();
      else continue;
      for (let d = 0; d < l.length; d++) {
        let u = l[d];
        if (u.bottom > u.top + 1 && (t == "up" ? o.top - u.top > (u.bottom - o.top) * 2 : u.bottom - o.bottom > (o.bottom - u.top) * 2)) return !1;
      }
    }
    return !0;
  });
}
const rm = /[\u0590-\u08ac]/;
function sm(n, e, t) {
  let { $head: i } = e.selection;
  if (!i.parent.isTextblock) return !1;
  let r = i.parentOffset, s = !r, o = r == i.parent.content.size, a = n.domSelection();
  return a ? !rm.test(i.parent.textContent) || !a.modify ? t == "left" || t == "backward" ? s : o : au(n, e, () => {
    let { focusNode: l, focusOffset: d, anchorNode: u, anchorOffset: f } = n.domSelectionRange(), h = a.caretBidiLevel;
    a.modify("move", t, "character");
    let p = i.depth ? n.docView.domAfterPos(i.before()) : n.dom, { focusNode: m, focusOffset: b } = n.domSelectionRange(), v = m && !Zi(p, m) || l == m && d == b;
    try {
      a.collapse(u, f), l && (l != u || d != f) && a.extend && a.extend(l, d);
    } catch {
    }
    return h != null && (a.caretBidiLevel = h), v;
  }) : i.pos == i.start() || i.pos == i.end();
}
let lc = null, cc = null, dc = !1;
function om(n, e, t) {
  return lc == e && cc == t ? dc : (lc = e, cc = t, dc = t == "up" || t == "down" ? im(n, e, t) : sm(n, e, t));
}
const Nn = 0, uc = 1, ji = 2, Fn = 3;
class Ms {
  constructor(e, t, i, r) {
    this.parent = e, this.children = t, this.dom = i, this.contentDOM = r, this.dirty = Nn, i.pmViewDesc = this;
  }
  matchesWidget(e) {
    return !1;
  }
  matchesMark(e) {
    return !1;
  }
  matchesNode(e, t, i) {
    return !1;
  }
  matchesHack(e) {
    return !1;
  }
  parseRule(e) {
    return null;
  }
  stopEvent(e) {
    return !1;
  }
  get size() {
    let e = 0;
    for (let t = 0; t < this.children.length; t++) e += this.children[t].size;
    return e;
  }
  get border() {
    return 0;
  }
  destroy() {
    this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
    for (let e = 0; e < this.children.length; e++) this.children[e].destroy();
  }
  posBeforeChild(e) {
    for (let t = 0, i = this.posAtStart; ; t++) {
      let r = this.children[t];
      if (r == e) return i;
      i += r.size;
    }
  }
  get posBefore() {
    return this.parent.posBeforeChild(this);
  }
  get posAtStart() {
    return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
  }
  get posAfter() {
    return this.posBefore + this.size;
  }
  get posAtEnd() {
    return this.posAtStart + this.size - 2 * this.border;
  }
  localPosFromDOM(e, t, i) {
    if (this.contentDOM && Zi(this.contentDOM, e))
      if (i < 0) {
        let s, o;
        if (e == this.contentDOM)
          s = e.childNodes[t - 1];
        else {
          for (; e.parentNode != this.contentDOM; ) e = e.parentNode;
          s = e.previousSibling;
        }
        for (; s && !((o = s.pmViewDesc) && o.parent == this); ) s = s.previousSibling;
        return s ? this.posBeforeChild(o) + o.size : this.posAtStart;
      } else {
        let s, o;
        if (e == this.contentDOM)
          s = e.childNodes[t];
        else {
          for (; e.parentNode != this.contentDOM; ) e = e.parentNode;
          s = e.nextSibling;
        }
        for (; s && !((o = s.pmViewDesc) && o.parent == this); ) s = s.nextSibling;
        return s ? this.posBeforeChild(o) : this.posAtEnd;
      }
    let r;
    if (e == this.dom && this.contentDOM)
      r = t > Vt(this.contentDOM);
    else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) {
      let s = e.compareDocumentPosition(this.contentDOM);
      s & 16 ? r = t > Array.from(e.childNodes).findIndex((o) => o.contains(this.contentDOM)) : r = !(s & 4);
    } else if (this.dom.firstChild) {
      if (t == 0) for (let s = e; ; s = s.parentNode) {
        if (s == this.dom) {
          r = !1;
          break;
        }
        if (s.previousSibling) break;
      }
      if (r == null && t == e.childNodes.length) for (let s = e; ; s = s.parentNode) {
        if (s == this.dom) {
          r = !0;
          break;
        }
        if (s.nextSibling) break;
      }
    }
    return r ?? i > 0 ? this.posAtEnd : this.posAtStart;
  }
  nearestDesc(e, t = !1) {
    for (let i = !0, r = e; r; r = r.parentNode) {
      let s = this.getDesc(r), o;
      if (s && (!t || s.node))
        if (i && (o = s.nodeDOM) && !(te(o) ? Zi(o, e) : o == e)) i = !1;
        else return s;
    }
  }
  getDesc(e) {
    let t = e.pmViewDesc;
    for (let i = t; i; i = i.parent) if (i == this) return t;
  }
  posFromDOM(e, t, i) {
    for (let r = e; r; r = r.parentNode) {
      let s = this.getDesc(r);
      if (s) return s.localPosFromDOM(e, t, i);
    }
    return -1;
  }
  descAt(e) {
    for (let t = 0, i = 0; t < this.children.length; t++) {
      let r = this.children[t], s = i + r.size;
      if (i == e && s != i) {
        for (; !r.border && r.children.length; )
          for (let o = 0; o < r.children.length; o++) {
            let a = r.children[o];
            if (a.size) {
              r = a;
              break;
            }
          }
        return r;
      }
      if (e < s) return r.descAt(e - i - r.border);
      i = s;
    }
  }
  domFromPos(e, t) {
    if (!this.contentDOM) return { node: this.dom, offset: 0, atom: e + 1 };
    let i = 0, r = 0;
    for (let s = 0; i < this.children.length; i++) {
      let o = this.children[i], a = s + o.size;
      if (a > e) {
        r = e - s;
        break;
      }
      s = a;
    }
    if (r) return this.children[i].domFromPos(r - this.children[i].border, t);
    for (; i > 0; i--) {
      let s = this.children[i - 1];
      if (s.size || !(s instanceof cu || s instanceof lu && s.side >= 0)) break;
    }
    if (t <= 0) {
      let s, o = !0;
      for (; s = i ? this.children[i - 1] : null, !(!s || s.dom.parentNode == this.contentDOM); i--, o = !1)
        ;
      return s && t && o && !s.border && !s.domAtom ? s.domFromPos(s.size, t) : { node: this.contentDOM, offset: s ? Vt(s.dom) + 1 : 0 };
    } else {
      let s, o = !0;
      for (; s = i < this.children.length ? this.children[i] : null, !(!s || s.dom.parentNode == this.contentDOM); i++, o = !1)
        ;
      return s && o && !s.border && !s.domAtom ? s.domFromPos(0, t) : { node: this.contentDOM, offset: s ? Vt(s.dom) : this.contentDOM.childNodes.length };
    }
  }
  parseRange(e, t, i = 0) {
    if (this.children.length == 0) return { node: this.contentDOM, from: e, to: t, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
    let r = -1, s = -1;
    for (let o = i, a = 0; ; a++) {
      let l = this.children[a], d = o + l.size;
      if (r == -1 && e <= d) {
        let u = o + l.border;
        if (e >= u && t <= d - l.border && l.node && l.contentDOM && this.contentDOM.contains(l.contentDOM)) return l.parseRange(e, t, u);
        e = o;
        for (let f = a; f > 0; f--) {
          let h = this.children[f - 1];
          if (h.size && h.dom.parentNode == this.contentDOM && !h.emptyChildAt(1)) {
            r = Vt(h.dom) + 1;
            break;
          }
          e -= h.size;
        }
        r == -1 && (r = 0);
      }
      if (r > -1 && (d > t || a == this.children.length - 1)) {
        t = d;
        for (let u = a + 1; u < this.children.length; u++) {
          let f = this.children[u];
          if (f.size && f.dom.parentNode == this.contentDOM && !f.emptyChildAt(-1)) {
            s = Vt(f.dom);
            break;
          }
          t += f.size;
        }
        s == -1 && (s = this.contentDOM.childNodes.length);
        break;
      }
      o = d;
    }
    return { node: this.contentDOM, from: e, to: t, fromOffset: r, toOffset: s };
  }
  emptyChildAt(e) {
    if (this.border || !this.contentDOM || !this.children.length) return !1;
    let t = this.children[e < 0 ? 0 : this.children.length - 1];
    return t.size == 0 || t.emptyChildAt(e);
  }
  domAfterPos(e) {
    let { node: t, offset: i } = this.domFromPos(e, 0);
    if (!te(t) || i == t.childNodes.length) throw new RangeError("No node after pos " + e);
    return t.childNodes[i];
  }
  setSelection(e, t, i, r = !1) {
    let s = Math.min(e, t), o = Math.max(e, t);
    for (let p = 0, m = 0; p < this.children.length; p++) {
      let b = this.children[p], v = m + b.size;
      if (s > m && o < v) return b.setSelection(e - m - b.border, t - m - b.border, i, r);
      m = v;
    }
    let a = this.domFromPos(e, e ? -1 : 1), l = t == e ? a : this.domFromPos(t, t ? -1 : 1), d = i.root.getSelection(), u = i.domSelectionRange(), f = !1;
    if ((bn || Xt) && e == t) {
      let { node: p, offset: m } = a;
      if (Ct(p)) {
        if (f = !!(m && p.nodeValue[m - 1] == `
`), f && m == p.nodeValue.length)
          for (let b = p, v; b; b = b.parentNode) {
            if (v = b.nextSibling) {
              v.nodeName == "BR" && (a = l = { node: v.parentNode, offset: Vt(v) + 1 });
              break;
            }
            let w = b.pmViewDesc;
            if (w && w.node && w.node.isBlock) break;
          }
      } else {
        let b = p.childNodes[m - 1];
        f = b && (b.nodeName == "BR" || b.contentEditable == "false");
      }
    }
    if (bn && u.focusNode && u.focusNode != l.node && te(u.focusNode)) {
      let p = u.focusNode.childNodes[u.focusOffset];
      p && p.contentEditable == "false" && (r = !0);
    }
    if (!(r || f && Xt) && Qi(a.node, a.offset, u.anchorNode, u.anchorOffset) && Qi(l.node, l.offset, u.focusNode, u.focusOffset)) return;
    let h = !1;
    if ((d.extend || e == t) && !(f && bn)) {
      d.collapse(a.node, a.offset);
      try {
        e != t && d.extend(l.node, l.offset), h = !0;
      } catch {
      }
    }
    if (!h) {
      if (e > t) {
        let m = a;
        a = l, l = m;
      }
      let p = document.createRange();
      p.setEnd(l.node, l.offset), p.setStart(a.node, a.offset), d.removeAllRanges(), d.addRange(p);
    }
  }
  ignoreMutation(e) {
    return !this.contentDOM && e.type != "selection";
  }
  get contentLost() {
    return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
  }
  markDirty(e, t) {
    for (let i = 0, r = 0; r < this.children.length; r++) {
      let s = this.children[r], o = i + s.size;
      if (i == o ? e <= o && t >= i : e < o && t > i) {
        let a = i + s.border, l = o - s.border;
        if (e >= a && t <= l) {
          this.dirty = e == i || t == o ? ji : uc, e == a && t == l && (s.contentLost || s.dom.parentNode != this.contentDOM) ? s.dirty = Fn : s.markDirty(e - a, t - a);
          return;
        } else
          s.dirty = s.dom == s.contentDOM && s.dom.parentNode == this.contentDOM && !s.children.length ? ji : Fn;
      }
      i = o;
    }
    this.dirty = ji;
  }
  markParentsDirty() {
    let e = 1;
    for (let t = this.parent; t; t = t.parent, e++) {
      let i = e == 1 ? ji : uc;
      t.dirty < i && (t.dirty = i);
    }
  }
  get domAtom() {
    return !1;
  }
  get ignoreForCoords() {
    return !1;
  }
  get ignoreForSelection() {
    return !1;
  }
  isText(e) {
    return !1;
  }
}
class lu extends Ms {
  constructor(e, t, i, r) {
    let s, o = t.type.toDOM;
    if (typeof o == "function" && (o = o(i, () => {
      if (!s) return r;
      if (s.parent) return s.parent.posBeforeChild(s);
    })), !t.type.spec.raw) {
      let a = te(o) ? o : document.createElement("span");
      a != o && (a.appendChild(o), o = a), a.hasAttribute("contenteditable") || (a.contentEditable = "false"), a.classList.add("ProseMirror-widget");
    }
    super(e, [], o, null), this.widget = t, this.widget = t, s = this;
  }
  matchesWidget(e) {
    return this.dirty == Nn && e.type.eq(this.widget.type);
  }
  parseRule() {
    return { ignore: !0 };
  }
  stopEvent(e) {
    let t = this.widget.spec.stopEvent;
    return t ? t(e) : !1;
  }
  ignoreMutation(e) {
    return e.type != "selection" || this.widget.spec.ignoreSelection;
  }
  destroy() {
    this.widget.type.destroy(this.dom), super.destroy();
  }
  get domAtom() {
    return !0;
  }
  get ignoreForSelection() {
    return !!this.widget.type.spec.relaxedSide;
  }
  get side() {
    return this.widget.type.side;
  }
}
class am extends Ms {
  constructor(e, t, i, r) {
    super(e, [], t, null), this.textDOM = i, this.text = r;
  }
  get size() {
    return this.text.length;
  }
  localPosFromDOM(e, t) {
    return e != this.textDOM ? this.posAtStart + (t ? this.size : 0) : this.posAtStart + t;
  }
  domFromPos(e) {
    return { node: this.textDOM, offset: e };
  }
  ignoreMutation(e) {
    return e.type === "characterData" && e.target.nodeValue == e.oldValue;
  }
}
class Mi extends Ms {
  constructor(e, t, i, r, s) {
    super(e, [], i, r), this.mark = t, this.spec = s;
  }
  static create(e, t, i, r) {
    let s = r.nodeViews[t.type.name], o = s && s(t, r, i);
    return (!o || !o.dom) && (o = nr.renderSpec(document, t.type.spec.toDOM(t, i), null, t.attrs)), new Mi(e, t, o.dom, o.contentDOM || o.dom, o);
  }
  parseRule() {
    return this.dirty & Fn || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
  }
  matchesMark(e) {
    return this.dirty != Fn && this.mark.eq(e);
  }
  markDirty(e, t) {
    if (super.markDirty(e, t), this.dirty != Nn) {
      let i = this.parent;
      for (; !i.node; ) i = i.parent;
      i.dirty < this.dirty && (i.dirty = this.dirty), this.dirty = Nn;
    }
  }
  slice(e, t, i) {
    let r = Mi.create(this.parent, this.mark, !0, i), s = this.children, o = this.size;
    t < o && (s = Na(s, t, o, i)), e > 0 && (s = Na(s, 0, e, i));
    for (let a = 0; a < s.length; a++) s[a].parent = r;
    return r.children = s, r;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
}
class Ei extends Ms {
  constructor(e, t, i, r, s, o, a) {
    super(e, [], s, o), this.node = t, this.outerDeco = i, this.innerDeco = r, this.nodeDOM = a;
  }
  static create(e, t, i, r, s, o) {
    let a = s.nodeViews[t.type.name], l, d = a && a(t, s, () => {
      if (!l) return o;
      if (l.parent) return l.parent.posBeforeChild(l);
    }, i, r), u = d && d.dom, f = d && d.contentDOM;
    if (t.isText) {
      if (!u) u = document.createTextNode(t.text);
      else if (!Ct(u)) throw new RangeError("Text must be rendered as a DOM text node");
    } else u || ({ dom: u, contentDOM: f } = nr.renderSpec(document, t.type.spec.toDOM(t), null, t.attrs));
    !f && !t.isText && u.nodeName != "BR" && (u.hasAttribute("contenteditable") || (u.contentEditable = "false"), t.type.spec.draggable && (u.draggable = !0));
    let h = u;
    return u = fu(u, i, t), d ? l = new lm(e, t, i, r, u, f || null, h, d) : t.isText ? new Ao(e, t, i, r, u, h) : new Ei(e, t, i, r, u, f || null, h);
  }
  parseRule(e) {
    if (this.node.type.spec.reparseInView) return null;
    let t = { node: this.node.type.name, attrs: this.node.attrs };
    if (this.node.type.whitespace == "pre" && (t.preserveWhitespace = "full"), !this.contentDOM)
      t.getContent = () => this.node.content;
    else if (!this.contentLost)
      t.contentElement = this.contentDOM;
    else {
      for (let i = this.children.length - 1; i >= 0; i--) {
        let r = this.children[i];
        if (this.dom.contains(r.dom.parentNode)) {
          t.contentElement = r.dom.parentNode;
          break;
        }
      }
      if (!t.contentElement) {
        let i = e && e.find((r) => te(r) && e.indexOf(r.parentNode) < 0 && this.dom.contains(r));
        i ? t.contentElement = i : t.getContent = () => N.empty;
      }
    }
    return t;
  }
  matchesNode(e, t, i) {
    return this.dirty == Nn && e.eq(this.node) && po(t, this.outerDeco) && i.eq(this.innerDeco);
  }
  get size() {
    return this.node.nodeSize;
  }
  get border() {
    return this.node.isLeaf ? 0 : 1;
  }
  updateChildren(e, t) {
    let i = this.node.inlineContent, r = t, s = e.composing ? this.localCompositionInfo(e, t) : null, o = s && s.pos > -1 ? s : null, a = s && s.pos < 0, l = new dm(this, o && o.node, e), d = this.node.inlineContent, u = d && this.node.isBlock;
    hm(this.node, this.innerDeco, (f, h, p) => {
      f.spec.marks ? l.syncToMarks(f.spec.marks, i, e, h) : f.type.side >= 0 && !p && l.syncToMarks(h == this.node.childCount ? Le.none : this.node.child(h).marks, i, e, h), l.placeWidget(f, e, r);
    }, (f, h, p, m) => {
      l.syncToMarks(f.marks, i, e, m), u && f.isAtom && !f.isText && l.addHackNode("IMG", l.top);
      let b;
      l.findNodeMatch(f, h, p, m) || a && e.state.selection.from > r && e.state.selection.to < r + f.nodeSize && (b = l.findIndexWithChild(s.node)) > -1 && l.updateNodeAt(f, h, p, b, e) || l.updateNextNode(f, h, p, e, m, r) || l.addNode(f, h, p, e, r), r += f.nodeSize, d && (u = f.isAtom && !f.isText);
    }), l.syncToMarks([], i, e, 0), this.node.isTextblock && l.addTextblockHacks(), l.destroyRest(), (l.changed || this.dirty == ji) && (o && this.protectLocalComposition(e, o), du(this.contentDOM, this.children, e), Ar && pm(this.dom));
  }
  localCompositionInfo(e, t) {
    let { from: i, to: r } = e.state.selection;
    if (!(e.state.selection instanceof ae) || i < t || r > t + this.node.content.size) return null;
    let s = e.input.compositionNode;
    if (!s || !this.dom.contains(s.parentNode)) return null;
    if (this.node.inlineContent) {
      let o = s.nodeValue, a = mm(this.node.content, o, i - t, r - t);
      return a < 0 ? null : { node: s, pos: a, text: o };
    } else
      return { node: s, pos: -1, text: "" };
  }
  protectLocalComposition(e, { node: t, pos: i, text: r }) {
    if (this.getDesc(t)) return;
    let s = t;
    for (; s.parentNode != this.contentDOM; s = s.parentNode) {
      for (; s.previousSibling; ) s.parentNode.removeChild(s.previousSibling);
      for (; s.nextSibling; ) s.parentNode.removeChild(s.nextSibling);
      s.pmViewDesc && (s.pmViewDesc = void 0);
    }
    let o = new am(this, s, t, r);
    e.input.compositionNodes.push(o), this.children = Na(this.children, i, i + r.length, e, o);
  }
  update(e, t, i, r) {
    return this.dirty == Fn || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, t, i, r), !0);
  }
  updateInner(e, t, i, r) {
    this.updateOuterDeco(t), this.node = e, this.innerDeco = i, this.contentDOM && this.updateChildren(r, this.posAtStart), this.dirty = Nn;
  }
  updateOuterDeco(e) {
    if (po(e, this.outerDeco)) return;
    let t = !te(this.nodeDOM), i = this.dom;
    this.dom = uu(this.dom, this.nodeDOM, Ea(this.outerDeco, this.node, t), Ea(e, this.node, t)), this.dom != i && (i.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
  }
  selectNode() {
    te(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
  }
  deselectNode() {
    te(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
  }
  get domAtom() {
    return this.node.isAtom;
  }
}
function fc(n, e, t, i, r) {
  fu(i, e, n);
  let s = new Ei(void 0, n, e, t, i, i, i);
  return s.contentDOM && s.updateChildren(r, 0), s;
}
class Ao extends Ei {
  constructor(e, t, i, r, s, o) {
    super(e, t, i, r, s, null, o);
  }
  parseRule() {
    let e = this.nodeDOM.parentNode;
    for (; e && e != this.dom && !e.pmIsDeco; ) e = e.parentNode;
    return { skip: e || !0 };
  }
  update(e, t, i, r) {
    return this.dirty == Fn || this.dirty != Nn && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(t), (this.dirty != Nn || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, r.trackWrites == this.nodeDOM && (r.trackWrites = null)), this.node = e, this.dirty = Nn, !0);
  }
  inParent() {
    let e = this.parent.contentDOM;
    for (let t = this.nodeDOM; t; t = t.parentNode) if (t == e) return !0;
    return !1;
  }
  domFromPos(e) {
    return { node: this.nodeDOM, offset: e };
  }
  localPosFromDOM(e, t, i) {
    return e == this.nodeDOM ? this.posAtStart + Math.min(t, this.node.text.length) : super.localPosFromDOM(e, t, i);
  }
  ignoreMutation(e) {
    return e.type != "characterData" && e.type != "selection";
  }
  slice(e, t, i) {
    let r = this.node.cut(e, t), s = document.createTextNode(r.text);
    return new Ao(this.parent, r, this.outerDeco, this.innerDeco, s, s);
  }
  markDirty(e, t) {
    super.markDirty(e, t), this.dom != this.nodeDOM && (e == 0 || t == this.nodeDOM.nodeValue.length) && (this.dirty = Fn);
  }
  get domAtom() {
    return !1;
  }
  isText(e) {
    return this.node.text == e;
  }
}
class cu extends Ms {
  parseRule() {
    return { ignore: !0 };
  }
  matchesHack(e) {
    return this.dirty == Nn && this.dom.nodeName == e;
  }
  get domAtom() {
    return !0;
  }
  get ignoreForCoords() {
    return this.dom.nodeName == "IMG";
  }
}
class lm extends Ei {
  constructor(e, t, i, r, s, o, a, l) {
    super(e, t, i, r, s, o, a), this.spec = l;
  }
  update(e, t, i, r) {
    if (this.dirty == Fn) return !1;
    if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
      let s = this.spec.update(e, t, i);
      return s && this.updateInner(e, t, i, r), s;
    } else return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, t, i, r);
  }
  selectNode() {
    this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
  }
  deselectNode() {
    this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
  }
  setSelection(e, t, i, r) {
    this.spec.setSelection ? this.spec.setSelection(e, t, i.root) : super.setSelection(e, t, i, r);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
  stopEvent(e) {
    return this.spec.stopEvent ? this.spec.stopEvent(e) : !1;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
}
function du(n, e, t) {
  let i = n.firstChild, r = !1;
  for (let s = 0; s < e.length; s++) {
    let o = e[s], a = o.dom;
    if (a.parentNode == n) {
      for (; a != i; )
        i = hc(i), r = !0;
      i = i.nextSibling;
    } else
      r = !0, n.insertBefore(a, i);
    if (o instanceof Mi) {
      let l = i ? i.previousSibling : n.lastChild;
      du(o.contentDOM, o.children, t), i = l ? l.nextSibling : n.firstChild;
    }
  }
  for (; i; )
    i = hc(i), r = !0;
  r && t.trackWrites == n && (t.trackWrites = null);
}
const cs = function(n) {
  n && (this.nodeName = n);
};
cs.prototype = /* @__PURE__ */ Object.create(null);
const Wi = [new cs()];
function Ea(n, e, t) {
  if (n.length == 0) return Wi;
  let i = t ? Wi[0] : new cs(), r = [i];
  for (let s = 0; s < n.length; s++) {
    let o = n[s].type.attrs;
    if (o) {
      o.nodeName && r.push(i = new cs(o.nodeName));
      for (let a in o) {
        let l = o[a];
        l != null && (t && r.length == 1 && r.push(i = new cs(e.isInline ? "span" : "div")), a == "class" ? i.class = (i.class ? i.class + " " : "") + l : a == "style" ? i.style = (i.style ? i.style + ";" : "") + l : a != "nodeName" && (i[a] = l));
      }
    }
  }
  return r;
}
function uu(n, e, t, i) {
  if (t == Wi && i == Wi) return e;
  let r = e;
  for (let s = 0; s < i.length; s++) {
    let o = i[s], a = t[s];
    if (s) {
      let l;
      a && a.nodeName == o.nodeName && r != n && (l = r.parentNode) && l.nodeName.toLowerCase() == o.nodeName || (l = document.createElement(o.nodeName), l.pmIsDeco = !0, l.appendChild(r), a = Wi[0]), r = l;
    }
    cm(r, a || Wi[0], o);
  }
  return r;
}
function cm(n, e, t) {
  for (let i in e) i != "class" && i != "style" && i != "nodeName" && !(i in t) && n.removeAttribute(i);
  for (let i in t) i != "class" && i != "style" && i != "nodeName" && t[i] != e[i] && n.setAttribute(i, t[i]);
  if (e.class != t.class) {
    let i = e.class ? e.class.split(" ").filter(Boolean) : [], r = t.class ? t.class.split(" ").filter(Boolean) : [];
    for (let s = 0; s < i.length; s++) r.indexOf(i[s]) == -1 && n.classList.remove(i[s]);
    for (let s = 0; s < r.length; s++) i.indexOf(r[s]) == -1 && n.classList.add(r[s]);
    n.classList.length == 0 && n.removeAttribute("class");
  }
  if (e.style != t.style) {
    if (e.style) {
      let i = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, r;
      for (; r = i.exec(e.style); ) n.style.removeProperty(r[1]);
    }
    t.style && (n.style.cssText += t.style);
  }
}
function fu(n, e, t) {
  return uu(n, n, Wi, Ea(e, t, !te(n)));
}
function po(n, e) {
  if (n.length != e.length) return !1;
  for (let t = 0; t < n.length; t++) if (!n[t].type.eq(e[t].type)) return !1;
  return !0;
}
function hc(n) {
  let e = n.nextSibling;
  return n.parentNode.removeChild(n), e;
}
class dm {
  constructor(e, t, i) {
    this.lock = t, this.view = i, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = um(e.node.content, e);
  }
  destroyBetween(e, t) {
    if (e != t) {
      for (let i = e; i < t; i++) this.top.children[i].destroy();
      this.top.children.splice(e, t - e), this.changed = !0;
    }
  }
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  syncToMarks(e, t, i, r) {
    let s = 0, o = this.stack.length >> 1, a = Math.min(o, e.length);
    for (; s < a && (s == o - 1 ? this.top : this.stack[s + 1 << 1]).matchesMark(e[s]) && e[s].type.spec.spanning !== !1; ) s++;
    for (; s < o; )
      this.destroyRest(), this.top.dirty = Nn, this.index = this.stack.pop(), this.top = this.stack.pop(), o--;
    for (; o < e.length; ) {
      this.stack.push(this.top, this.index + 1);
      let l = -1, d = this.top.children.length;
      r < this.preMatch.index && (d = Math.min(this.index + 3, d));
      for (let u = this.index; u < d; u++) {
        let f = this.top.children[u];
        if (f.matchesMark(e[o]) && !this.isLocked(f.dom)) {
          l = u;
          break;
        }
      }
      if (l < 0 && this.index < this.top.children.length) {
        let u = this.top.children[this.index];
        u instanceof Mi && u.dirty != Fn && u.mark.type == e[o].type && u.spec.update && !this.isLocked(u.dom) && u.spec.update(e[o]) && (u.mark = e[o], l = this.index, this.changed = !0);
      }
      if (l > -1)
        l > this.index && (this.changed = !0, this.destroyBetween(this.index, l)), this.top = this.top.children[this.index];
      else {
        let u = Mi.create(this.top, e[o], t, i);
        this.top.children.splice(this.index, 0, u), this.top = u, this.changed = !0;
      }
      this.index = 0, o++;
    }
  }
  findNodeMatch(e, t, i, r) {
    let s = -1, o;
    if (r >= this.preMatch.index && (o = this.preMatch.matches[r - this.preMatch.index]).parent == this.top && o.matchesNode(e, t, i))
      s = this.top.children.indexOf(o, this.index);
    else
      for (let a = this.index, l = Math.min(this.top.children.length, a + 5); a < l; a++) {
        let d = this.top.children[a];
        if (d.matchesNode(e, t, i) && !this.preMatch.matched.has(d)) {
          s = a;
          break;
        }
      }
    return s < 0 ? !1 : (this.destroyBetween(this.index, s), this.index++, !0);
  }
  updateNodeAt(e, t, i, r, s) {
    let o = this.top.children[r];
    return o.dirty == Fn && o.dom == o.contentDOM && (o.dirty = ji), o.update(e, t, i, s) ? (this.destroyBetween(this.index, r), this.index++, !0) : !1;
  }
  findIndexWithChild(e) {
    for (; ; ) {
      let t = e.parentNode;
      if (!t) return -1;
      if (t == this.top.contentDOM) {
        let i = e.pmViewDesc;
        if (i) {
          for (let r = this.index; r < this.top.children.length; r++)
            if (this.top.children[r] == i) return r;
        }
        return -1;
      }
      e = t;
    }
  }
  updateNextNode(e, t, i, r, s, o) {
    for (let a = this.index; a < this.top.children.length; a++) {
      let l = this.top.children[a];
      if (l instanceof Ei) {
        let d = this.preMatch.matched.get(l);
        if (d != null && d != s) return !1;
        let u = l.dom, f, h = this.isLocked(u) && !(e.isText && l.node && l.node.isText && l.nodeDOM.nodeValue == e.text && l.dirty != Fn && po(t, l.outerDeco));
        if (!h && l.update(e, t, i, r))
          return this.destroyBetween(this.index, a), l.dom != u && (this.changed = !0), this.index++, !0;
        if (!h && (f = this.recreateWrapper(l, e, t, i, r, o)))
          return this.destroyBetween(this.index, a), this.top.children[this.index] = f, f.contentDOM && (f.dirty = ji, f.updateChildren(r, o + 1), f.dirty = Nn), this.changed = !0, this.index++, !0;
        break;
      }
    }
    return !1;
  }
  recreateWrapper(e, t, i, r, s, o) {
    if (e.dirty || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !po(i, e.outerDeco) || !r.eq(e.innerDeco)) return null;
    let a = Ei.create(this.top, t, i, r, s, o);
    if (a.contentDOM) {
      a.children = e.children, e.children = [];
      for (let l of a.children) l.parent = a;
    }
    return e.destroy(), a;
  }
  addNode(e, t, i, r, s) {
    let o = Ei.create(this.top, e, t, i, r, s);
    o.contentDOM && o.updateChildren(r, s + 1), this.top.children.splice(this.index++, 0, o), this.changed = !0;
  }
  placeWidget(e, t, i) {
    let r = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (r && r.matchesWidget(e) && (e == r.widget || !r.widget.type.toDOM.parentNode))
      this.index++;
    else {
      let s = new lu(this.top, e, t, i);
      this.top.children.splice(this.index++, 0, s), this.changed = !0;
    }
  }
  addTextblockHacks() {
    let e = this.top.children[this.index - 1], t = this.top;
    for (; e instanceof Mi; )
      t = e, e = t.children[t.children.length - 1];
    (!e || !(e instanceof Ao) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((Xt || Wt) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", t), this.addHackNode("BR", this.top));
  }
  addHackNode(e, t) {
    if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e))
      this.index++;
    else {
      let i = document.createElement(e);
      e == "IMG" && (i.className = "ProseMirror-separator", i.alt = ""), e == "BR" && (i.className = "ProseMirror-trailingBreak");
      let r = new cu(this.top, [], i, null);
      t != this.top ? t.children.push(r) : t.children.splice(this.index++, 0, r), this.changed = !0;
    }
  }
  isLocked(e) {
    return this.lock && (e == this.lock || te(e) && e.contains(this.lock.parentNode));
  }
}
function um(n, e) {
  let t = e, i = t.children.length, r = n.childCount, s = /* @__PURE__ */ new Map(), o = [];
  e: for (; r > 0; ) {
    let a;
    for (; ; )
      if (i) {
        let d = t.children[i - 1];
        if (d instanceof Mi)
          t = d, i = d.children.length;
        else {
          a = d, i--;
          break;
        }
      } else {
        if (t == e)
          break e;
        i = t.parent.children.indexOf(t), t = t.parent;
      }
    let l = a.node;
    if (l) {
      if (l != n.child(r - 1)) break;
      --r, s.set(a, r), o.push(a);
    }
  }
  return { index: r, matched: s, matches: o.reverse() };
}
function fm(n, e) {
  return n.type.side - e.type.side;
}
function hm(n, e, t, i) {
  let r = e.locals(n), s = 0;
  if (r.length == 0) {
    for (let d = 0; d < n.childCount; d++) {
      let u = n.child(d);
      i(u, r, e.forChild(s, u), d), s += u.nodeSize;
    }
    return;
  }
  let o = 0, a = [], l = null;
  for (let d = 0; ; ) {
    let u, f;
    for (; o < r.length && r[o].to == s; ) {
      let v = r[o++];
      v.widget && (u ? (f || (f = [u])).push(v) : u = v);
    }
    if (u)
      if (f) {
        f.sort(fm);
        for (let v = 0; v < f.length; v++) t(f[v], d, !!l);
      } else
        t(u, d, !!l);
    let h, p;
    if (l)
      p = -1, h = l, l = null;
    else if (d < n.childCount)
      p = d, h = n.child(d++);
    else
      break;
    for (let v = 0; v < a.length; v++) a[v].to <= s && a.splice(v--, 1);
    for (; o < r.length && r[o].from <= s && r[o].to > s; ) a.push(r[o++]);
    let m = s + h.nodeSize;
    if (h.isText) {
      let v = m;
      o < r.length && r[o].from < v && (v = r[o].from);
      for (let w = 0; w < a.length; w++) a[w].to < v && (v = a[w].to);
      v < m && (l = h.cut(v - s), h = h.cut(0, v - s), m = v, p = -1);
    } else
      for (; o < r.length && r[o].to < m; ) o++;
    let b = h.isInline && !h.isLeaf ? a.filter((v) => !v.inline) : a.slice();
    i(h, b, e.forChild(s, h), p), s = m;
  }
}
function pm(n) {
  if (n.nodeName == "UL" || n.nodeName == "OL") {
    let e = n.style.cssText;
    n.style.cssText = e + "; list-style: square !important", window.getComputedStyle(n).listStyle, n.style.cssText = e;
  }
}
function mm(n, e, t, i) {
  for (let r = 0, s = 0; r < n.childCount && s <= i; ) {
    let o = n.child(r++), a = s;
    if (s += o.nodeSize, !o.isText) continue;
    let l = o.text;
    for (; r < n.childCount; ) {
      let d = n.child(r++);
      if (s += d.nodeSize, !d.isText) break;
      l += d.text;
    }
    if (s >= t) {
      if (s >= i && l.slice(i - e.length - a, i - a) == e) return i - e.length;
      let d = a < i ? l.lastIndexOf(e, i - a - 1) : -1;
      if (d >= 0 && d + e.length + a >= t) return a + d;
      if (t == i && l.length >= i + e.length - a && l.slice(i - a, i - a + e.length) == e) return i;
    }
  }
  return -1;
}
function Na(n, e, t, i, r) {
  let s = [];
  for (let o = 0, a = 0; o < n.length; o++) {
    let l = n[o], d = a, u = a += l.size;
    d >= t || u <= e ? s.push(l) : (d < e && s.push(l.slice(0, e - d, i)), r && (s.push(r), r = void 0), u > t && s.push(l.slice(t - d, l.size, i)));
  }
  return s;
}
function Ga(n, e = null) {
  let t = n.domSelectionRange(), i = n.state.doc;
  if (!t.focusNode) return null;
  let r = n.docView.nearestDesc(t.focusNode), s = r && r.size == 0, o = n.docView.posFromDOM(t.focusNode, t.focusOffset, 1);
  if (o < 0) return null;
  let a = i.resolve(o), l, d;
  if (To(t)) {
    for (l = o; r && !r.node; ) r = r.parent;
    if (r && r.node.isAtom && ie.isSelectable(r.node) && r.parent && !(r.node.isInline && jp(t.focusNode, t.focusOffset, r.dom))) {
      let f = r.posBefore;
      d = new ie(o == f ? a : i.resolve(f));
    } else if (bn && e == "key" && o > n.state.selection.to && te(t.focusNode) && t.focusOffset == t.focusNode.childNodes.length && r && r.posAtStart > n.state.selection.to)
      for (let f = t.focusNode; ; f = f.parentNode) {
        if (getComputedStyle(f).overflow != "visible") {
          d = ke.findFrom(i.resolve(r.posAtStart), 1);
          break;
        }
        if (f == r.dom || f.nextSibling || !f.parentNode || !te(f.parentNode)) break;
      }
  } else {
    if (t instanceof n.dom.ownerDocument.defaultView.Selection && t.rangeCount > 1) {
      let f = o, h = o;
      for (let p = 0; p < t.rangeCount; p++) {
        let m = t.getRangeAt(p);
        f = Math.min(f, n.docView.posFromDOM(m.startContainer, m.startOffset, 1)), h = Math.max(h, n.docView.posFromDOM(m.endContainer, m.endOffset, -1));
      }
      if (f < 0) return null;
      [l, o] = h == n.state.selection.anchor ? [h, f] : [f, h], a = i.resolve(o);
    } else
      l = n.docView.posFromDOM(t.anchorNode, t.anchorOffset, 1);
    if (l < 0) return null;
  }
  let u = i.resolve(l);
  if (!d) {
    let f = e == "pointer" || n.state.selection.head < a.pos && !s ? 1 : -1;
    d = Ya(n, u, a, f);
  }
  return d;
}
function hu(n) {
  return n.editable ? n.hasFocus() : mu(n) && document.activeElement && document.activeElement.contains(n.dom);
}
function di(n, e = !1) {
  let t = n.state.selection;
  if (pu(n, t), !hu(n)) return;
  let i = n.input.mouseDown;
  if (!e && Wt && i) {
    let r = n.domSelectionRange(), s = n.domObserver.currentSelection;
    if (r.anchorNode && s.anchorNode && Qi(r.anchorNode, r.anchorOffset, s.anchorNode, s.anchorOffset) && i.delaySelUpdate()) {
      n.domObserver.setCurSelection();
      return;
    }
  }
  if (n.domObserver.disconnectSelection(), n.cursorWrapper)
    ym(n);
  else {
    let { anchor: r, head: s } = t, o, a;
    pc && !(t instanceof ae) && (t.$from.parent.inlineContent || (o = mc(n, t.from)), !t.empty && !t.$from.parent.inlineContent && (a = mc(n, t.to))), n.docView.setSelection(r, s, n, e), pc && (o && gc(o), a && gc(a)), t.visible ? n.dom.classList.remove("ProseMirror-hideselection") : (n.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && gm(n));
  }
  n.domObserver.setCurSelection(), n.domObserver.connectSelection();
}
const pc = Xt || Wt && eu < 63;
function mc(n, e) {
  let { node: t, offset: i } = n.docView.domFromPos(e, 0), r = i < t.childNodes.length ? t.childNodes[i] : null, s = i ? t.childNodes[i - 1] : null;
  if (Xt && r && r.contentEditable == "false") return sa(r);
  if ((!r || r.contentEditable == "false") && (!s || s.contentEditable == "false")) {
    if (r) return sa(r);
    if (s) return sa(s);
  }
}
function sa(n) {
  return n.contentEditable = "true", Xt && n.draggable && (n.draggable = !1, n.wasDraggable = !0), n;
}
function gc(n) {
  n.contentEditable = "false", n.wasDraggable && (n.draggable = !0, n.wasDraggable = null);
}
function gm(n) {
  let e = n.dom.ownerDocument;
  e.removeEventListener("selectionchange", n.input.hideSelectionGuard);
  let t = n.domSelectionRange(), i = t.anchorNode, r = t.anchorOffset;
  e.addEventListener("selectionchange", n.input.hideSelectionGuard = () => {
    (t.anchorNode != i || t.anchorOffset != r) && (e.removeEventListener("selectionchange", n.input.hideSelectionGuard), setTimeout(() => {
      (!hu(n) || n.state.selection.visible) && n.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function ym(n) {
  let e = n.domSelection();
  if (!e) return;
  let t = n.cursorWrapper.dom, i = t.nodeName == "IMG";
  i ? e.collapse(t.parentNode, Vt(t) + 1) : e.collapse(t, 0), !i && !n.state.selection.visible && un && Ci <= 11 && (t.disabled = !0, t.disabled = !1);
}
function pu(n, e) {
  if (e instanceof ie) {
    let t = n.docView.descAt(e.from);
    t != n.lastSelectedViewDesc && (yc(n), t && t.selectNode(), n.lastSelectedViewDesc = t);
  } else
    yc(n);
}
function yc(n) {
  n.lastSelectedViewDesc && (n.lastSelectedViewDesc.parent && n.lastSelectedViewDesc.deselectNode(), n.lastSelectedViewDesc = void 0);
}
function Ya(n, e, t, i) {
  return n.someProp("createSelectionBetween", (r) => r(n, e, t)) || ae.between(e, t, i);
}
function bc(n) {
  return n.editable && !n.hasFocus() ? !1 : mu(n);
}
function mu(n) {
  let e = n.domSelectionRange();
  if (!e.anchorNode) return !1;
  try {
    return Zi(n.dom, e.anchorNode) && (n.editable || Zi(n.dom, e.focusNode));
  } catch {
    return !1;
  }
}
function bm(n) {
  let e = n.docView.domFromPos(n.state.selection.anchor, 0), t = n.domSelectionRange();
  return Qi(e.node, e.offset, t.anchorNode, t.anchorOffset);
}
function Ta(n, e) {
  let { $anchor: t, $head: i } = n.selection, r = e > 0 ? t.max(i) : t.min(i), s = r.parent.inlineContent ? r.depth ? n.doc.resolve(e > 0 ? r.after() : r.before()) : null : r;
  return s && ke.findFrom(s, e);
}
function yi(n, e) {
  return n.dispatch(n.state.tr.setSelection(e).scrollIntoView()), !0;
}
function vc(n, e, t) {
  let i = n.state.selection;
  if (i instanceof ae)
    if (t.indexOf("s") > -1) {
      let { $head: r } = i, s = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter;
      if (!s || s.isText || !s.isLeaf) return !1;
      let o = n.state.doc.resolve(r.pos + s.nodeSize * (e < 0 ? -1 : 1));
      return yi(n, new ae(i.$anchor, o));
    } else if (i.empty) {
      if (n.endOfTextblock(e > 0 ? "forward" : "backward")) {
        let r = Ta(n.state, e);
        return r && r instanceof ie ? yi(n, r) : !1;
      } else if (!En || t.indexOf("m") < 0) {
        let r = i.$head, s = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter, o;
        if (!s || s.isText) return !1;
        let a = e < 0 ? r.pos - s.nodeSize : r.pos;
        return s.isAtom || (o = n.docView.descAt(a)) && !o.contentDOM ? ie.isSelectable(s) ? yi(n, new ie(e < 0 ? n.state.doc.resolve(r.pos - s.nodeSize) : r)) : yi(n, new ae(n.state.doc.resolve(e < 0 ? a : a + s.nodeSize))) : !1;
      }
    } else return !1;
  else {
    if (i instanceof ie && i.node.isInline)
      return yi(n, new ae(e > 0 ? i.$to : i.$from));
    {
      let r = Ta(n.state, e);
      return r ? yi(n, r) : !1;
    }
  }
}
function ds(n, e) {
  let t = n.pmViewDesc;
  return t ? t.size == 0 && (e < 0 || n.nextSibling || n.nodeName != "BR") : te(n) && n.contentEditable == "false";
}
function yr(n, e) {
  return e < 0 ? vm(n) : km(n);
}
function vm(n) {
  let e = n.domSelectionRange(), t = e.focusNode, i = e.focusOffset;
  if (!t) return;
  let r, s, o = !1;
  for (bn && te(t) && i < Yt(t) && ds(t.childNodes[i], -1) && (o = !0); ; )
    if (i > 0) {
      if (!te(t)) break;
      let a = t.childNodes[i - 1];
      if (ds(a, -1))
        r = t, s = --i;
      else if (Ct(a))
        t = a, i = t.nodeValue.length;
      else
        break;
    } else {
      if (gu(t))
        break;
      {
        let a = t.previousSibling;
        for (; a && ds(a, -1); )
          r = t.parentNode, s = Vt(a), a = a.previousSibling;
        if (a)
          t = a, i = Yt(t);
        else {
          if (t = t.parentNode, t == n.dom) break;
          i = 0;
        }
      }
    }
  o ? Oa(n, t, i) : r && Oa(n, r, s);
}
function km(n) {
  let e = n.domSelectionRange(), t = e.focusNode, i = e.focusOffset;
  if (!t) return;
  let r = Yt(t), s, o;
  for (; ; )
    if (i < r) {
      if (!te(t)) break;
      let a = t.childNodes[i];
      if (ds(a, 1))
        s = t, o = ++i;
      else
        break;
    } else {
      if (gu(t))
        break;
      {
        let a = t.nextSibling;
        for (; a && ds(a, 1); )
          s = a.parentNode, o = Vt(a) + 1, a = a.nextSibling;
        if (a)
          t = a, i = 0, r = Yt(t);
        else {
          if (t = t.parentNode, t == n.dom) break;
          i = r = 0;
        }
      }
    }
  s && Oa(n, s, o);
}
function gu(n) {
  let e = n.pmViewDesc;
  return e && e.node && e.node.isBlock;
}
function wm(n, e) {
  for (; n && e == n.childNodes.length && !Cs(n); )
    e = Vt(n) + 1, n = n.parentNode;
  for (; n && e < n.childNodes.length; ) {
    let t = n.childNodes[e];
    if (Ct(t)) return t;
    if (te(t) && t.contentEditable == "false") break;
    n = t, e = 0;
  }
}
function xm(n, e) {
  for (; n && !e && !Cs(n); )
    e = Vt(n), n = n.parentNode;
  for (; n && e; ) {
    let t = n.childNodes[e - 1];
    if (Ct(t)) return t;
    if (te(t) && t.contentEditable == "false") break;
    n = t, e = n.childNodes.length;
  }
}
function Oa(n, e, t) {
  if (!Ct(e)) {
    let o, a;
    (a = wm(e, t)) ? (e = a, t = 0) : (o = xm(e, t)) && (e = o, t = o.nodeValue.length);
  }
  let i = n.domSelection(), r = n.domSelectionRange();
  if (!i) return;
  To(r) ? i.collapse(e, t) : i.extend && (i.collapse(r.anchorNode, r.anchorOffset), i.extend(e, t)), n.domObserver.setCurSelection();
  let { state: s } = n;
  setTimeout(() => {
    n.state == s && di(n);
  }, 50);
}
function kc(n, e) {
  let t = n.state.doc.resolve(e);
  if (!(Wt || tu) && t.parent.inlineContent) {
    let s = n.coordsAtPos(e);
    if (e > t.start()) {
      let o = n.coordsAtPos(e - 1), a = (o.top + o.bottom) / 2;
      if (a > s.top && a < s.bottom && Math.abs(o.left - s.left) > 1) return o.left < s.left ? "ltr" : "rtl";
    }
    if (e < t.end()) {
      let o = n.coordsAtPos(e + 1), a = (o.top + o.bottom) / 2;
      if (a > s.top && a < s.bottom && Math.abs(o.left - s.left) > 1) return o.left > s.left ? "ltr" : "rtl";
    }
  }
  let i = n.dom;
  for (let s = t.depth; s > 0; s--) if (t.node(s).isBlock) {
    i = n.nodeDOM(t.before(s)) || i;
    break;
  }
  return getComputedStyle(i).direction == "rtl" ? "rtl" : "ltr";
}
function wc(n, e, t) {
  let i = n.state.selection;
  if (i instanceof ae && !i.empty || t.indexOf("s") > -1 || En && t.indexOf("m") > -1) return !1;
  let { $from: r, $to: s } = i;
  if (!r.parent.inlineContent || n.endOfTextblock(e < 0 ? "up" : "down")) {
    let o = Ta(n.state, e);
    if (o && o instanceof ie) return yi(n, o);
  }
  if (!r.parent.inlineContent) {
    let o = e < 0 ? r : s, a = i instanceof yn ? ke.near(o, e) : ke.findFrom(o, e);
    return a ? yi(n, a) : !1;
  }
  return !1;
}
function xc(n, e) {
  if (!(n.state.selection instanceof ae)) return !0;
  let { $head: t, $anchor: i, empty: r } = n.state.selection;
  if (!t.sameParent(i)) return !0;
  if (!r) return !1;
  if (n.endOfTextblock(e > 0 ? "forward" : "backward")) return !0;
  let s = !t.textOffset && (e < 0 ? t.nodeBefore : t.nodeAfter);
  if (s && !s.isText) {
    let o = n.state.tr;
    return e < 0 ? o.delete(t.pos - s.nodeSize, t.pos) : o.delete(t.pos, t.pos + s.nodeSize), n.dispatch(o), !0;
  }
  return !1;
}
function Sc(n, e, t) {
  n.domObserver.stop(), e.contentEditable = t, n.domObserver.start();
}
function Sm(n) {
  if (!Xt || n.state.selection.$head.parentOffset > 0) return !1;
  let { focusNode: e, focusOffset: t } = n.domSelectionRange();
  if (e && te(e) && t == 0 && e.firstChild && te(e.firstChild) && e.firstChild.contentEditable == "false") {
    let i = e.firstChild;
    Sc(n, i, "true"), setTimeout(() => Sc(n, i, "false"), 20);
  }
  return !1;
}
function Cm(n) {
  let e = "";
  return n.ctrlKey && (e += "c"), n.metaKey && (e += "m"), n.altKey && (e += "a"), n.shiftKey && (e += "s"), e;
}
function Mm(n, e) {
  let t = e.keyCode, i = Cm(e);
  if (t == 8 || En && t == 72 && i == "c")
    return xc(n, -1) || yr(n, -1);
  if (t == 46 && !e.shiftKey || En && t == 68 && i == "c")
    return xc(n, 1) || yr(n, 1);
  if (t == 13 || t == 27)
    return !0;
  if (t == 37 || En && t == 66 && i == "c") {
    let r = t == 37 ? kc(n, n.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return vc(n, r, i) || yr(n, r);
  } else if (t == 39 || En && t == 70 && i == "c") {
    let r = t == 39 ? kc(n, n.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return vc(n, r, i) || yr(n, r);
  } else {
    if (t == 38 || En && t == 80 && i == "c")
      return wc(n, -1, i) || yr(n, -1);
    if (t == 40 || En && t == 78 && i == "c")
      return Sm(n) || wc(n, 1, i) || yr(n, 1);
    if (i == (En ? "m" : "c") && (t == 66 || t == 73 || t == 89 || t == 90))
      return !0;
  }
  return !1;
}
function Xa(n, e) {
  n.someProp("transformCopied", (p) => {
    e = p(e, n);
  });
  let t = [], { content: i, openStart: r, openEnd: s } = e;
  for (; r > 1 && s > 1 && i.childCount == 1 && i.firstChild.childCount == 1; ) {
    r--, s--;
    let p = i.firstChild;
    t.push(p.type.name, p.attrs != p.type.defaultAttrs ? p.attrs : null), i = p.content;
  }
  let o = n.someProp("clipboardSerializer") || nr.fromSchema(n.state.schema), a = xu(), l = a.createElement("div");
  l.appendChild(o.serializeFragment(i, { document: a }));
  let d = l.firstChild, u, f = 0;
  for (; d && te(d) && (u = wu[d.nodeName.toLowerCase()]); ) {
    for (let p = u.length - 1; p >= 0; p--) {
      let m = a.createElement(u[p]);
      for (; l.firstChild; ) m.appendChild(l.firstChild);
      l.appendChild(m), f++;
    }
    d = l.firstChild;
  }
  d && te(d) && d.setAttribute("data-pm-slice", `${r} ${s}${f ? ` -${f}` : ""} ${JSON.stringify(t)}`);
  let h = n.someProp("clipboardTextSerializer", (p) => p(e, n)) || e.content.textBetween(0, e.content.size, `

`);
  return { dom: l, text: h, slice: e };
}
function yu(n, e, t, i, r) {
  let s = r.parent.type.spec.code, o, a;
  if (!t && !e) return null;
  let l = !!e && (i || s || !t);
  if (l) {
    if (n.someProp("transformPastedText", (h) => {
      e = h(e, s || i, n);
    }), s)
      return a = new U(N.from(n.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), n.someProp("transformPasted", (h) => {
        a = h(a, n, !0);
      }), a;
    let f = n.someProp("clipboardTextParser", (h) => h(e, r, i, n));
    if (f)
      a = f;
    else {
      let h = r.marks(), { schema: p } = n.state, m = nr.fromSchema(p);
      o = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach((b) => {
        let v = o.appendChild(document.createElement("p"));
        b && v.appendChild(m.serializeNode(p.text(b, h)));
      });
    }
  } else
    n.someProp("transformPastedHTML", (f) => {
      t = f(t, n);
    }), o = Om(t), Oo && Am(o);
  let d = o && o.querySelector("[data-pm-slice]"), u = d && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(d.getAttribute("data-pm-slice") || "");
  if (u && u[3]) for (let f = +u[3]; f > 0; f--) {
    let h = o.firstChild;
    for (; h && !te(h); ) h = h.nextSibling;
    if (!h) break;
    o = h;
  }
  if (a || (a = (n.someProp("clipboardParser") || n.someProp("domParser") || Si.fromSchema(n.state.schema)).parseSlice(o, { preserveWhitespace: !!(l || u), context: r, ruleFromNode(h) {
    return h.nodeName == "BR" && !h.nextSibling && h.parentNode && !Em.test(h.parentNode.nodeName) ? { ignore: !0 } : null;
  } })), u)
    a = Dm(Cc(a, +u[1], +u[2]), u[4]);
  else if (a = U.maxOpen(Nm(a.content, r), !0), a.openStart || a.openEnd) {
    let f = 0, h = 0;
    for (let p = a.content.firstChild; f < a.openStart && !p.type.spec.isolating; f++, p = p.firstChild)
      ;
    for (let p = a.content.lastChild; h < a.openEnd && !p.type.spec.isolating; h++, p = p.lastChild)
      ;
    a = Cc(a, f, h);
  }
  return n.someProp("transformPasted", (f) => {
    a = f(a, n, l);
  }), a;
}
const Em = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function Nm(n, e) {
  if (n.childCount < 2) return n;
  for (let t = e.depth; t >= 0; t--) {
    let r = e.node(t).contentMatchAt(e.index(t)), s, o = [];
    if (n.forEach((a) => {
      if (!o) return;
      let l = r.findWrapping(a.type), d;
      if (!l) return o = null;
      if (d = o.length && s.length && vu(l, s, a, o[o.length - 1], 0))
        o[o.length - 1] = d;
      else {
        o.length && (o[o.length - 1] = ku(o[o.length - 1], s.length));
        let u = bu(a, l);
        o.push(u), r = r.matchType(u.type), s = l;
      }
    }), o) return N.from(o);
  }
  return n;
}
function bu(n, e, t = 0) {
  for (let i = e.length - 1; i >= t; i--) n = e[i].create(null, N.from(n));
  return n;
}
function vu(n, e, t, i, r) {
  if (r < n.length && r < e.length && n[r] == e[r]) {
    let s = vu(n, e, t, i.lastChild, r + 1);
    if (s) return i.copy(i.content.replaceChild(i.childCount - 1, s));
    if (i.contentMatchAt(i.childCount).matchType(r == n.length - 1 ? t.type : n[r + 1])) return i.copy(i.content.append(N.from(bu(t, n, r + 1))));
  }
}
function ku(n, e) {
  if (e == 0) return n;
  let t = n.content.replaceChild(n.childCount - 1, ku(n.lastChild, e - 1)), i = n.contentMatchAt(n.childCount).fillBefore(N.empty, !0);
  return n.copy(t.append(i));
}
function Aa(n, e, t, i, r, s) {
  let o = e < 0 ? n.firstChild : n.lastChild, a = o.content;
  return n.childCount > 1 && (s = 0), r < i - 1 && (a = Aa(a, e, t, i, r + 1, s)), r >= t && (a = e < 0 ? o.contentMatchAt(0).fillBefore(a, s <= r).append(a) : a.append(o.contentMatchAt(o.childCount).fillBefore(N.empty, !0))), n.replaceChild(e < 0 ? 0 : n.childCount - 1, o.copy(a));
}
function Cc(n, e, t) {
  return e < n.openStart && (n = new U(Aa(n.content, -1, e, n.openStart, 0, n.openEnd), e, n.openEnd)), t < n.openEnd && (n = new U(Aa(n.content, 1, t, n.openEnd, 0, 0), n.openStart, t)), n;
}
const wu = { thead: ["table"], tbody: ["table"], tfoot: ["table"], caption: ["table"], colgroup: ["table"], col: ["table", "colgroup"], tr: ["table", "tbody"], td: ["table", "tbody", "tr"], th: ["table", "tbody", "tr"] };
function xu() {
  return document.implementation.createHTMLDocument("title");
}
let Xr = null;
function Tm(n) {
  let e = window.trustedTypes;
  if (!e) return n;
  if (!Xr) {
    if (Xr = e.defaultPolicy) try {
      return Xr.createHTML(n);
    } catch {
    }
    Xr = e.createPolicy("ProseMirrorClipboard", { createHTML: (t) => t });
  }
  return Xr.createHTML(n);
}
function Om(n) {
  let e = /^(\s*<meta [^>]*>)*/.exec(n);
  e && (n = n.slice(e[0].length));
  let t = xu(), i = t.body, r = /<([a-z][^>\s]+)/i.exec(n), s;
  if ((s = r && wu[r[1].toLowerCase()]) && (n = s.map((o) => "<" + o + ">").join("") + n + s.map((o) => "</" + o + ">").reverse().join("")), i.innerHTML = Tm(n), s) for (let o = 0; o < s.length; o++) i = i.querySelector(s[o]) || i;
  for (let o = 0; o < t.styleSheets.length; o++) {
    let a = t.styleSheets[o];
    for (let l = 0; l < a.rules.length; l++) {
      let d = a.rules[l];
      if (d instanceof CSSStyleRule) {
        let u = i.querySelectorAll(d.selectorText);
        for (let f = 0; f < u.length; f++) u[f].style.cssText += d.style.cssText;
      }
    }
  }
  return i;
}
function Am(n) {
  let e = n.querySelectorAll(Wt ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let t = 0; t < e.length; t++) {
    let i = e[t];
    i.childNodes.length == 1 && i.textContent == " " && i.parentNode && i.parentNode.replaceChild(n.ownerDocument.createTextNode(" "), i);
  }
}
function Dm(n, e) {
  if (!n.size) return n;
  let t = n.content.firstChild.type.schema, i;
  try {
    i = JSON.parse(e);
  } catch {
    return n;
  }
  let { content: r, openStart: s, openEnd: o } = n;
  for (let a = i.length - 2; a >= 0; a -= 2) {
    let l = t.nodes[i[a]];
    if (!l || l.hasRequiredAttrs()) break;
    try {
      r = N.from(l.create(i[a + 1], r));
    } catch {
      break;
    }
    s++, o++;
  }
  return new U(r, s, o);
}
const rn = {}, sn = {}, Im = { touchstart: !0, touchmove: !0 };
class _m {
  constructor() {
    this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastKeyDispatched = !1, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
  }
}
function Rm(n) {
  for (let e in rn) {
    let t = rn[e];
    n.dom.addEventListener(e, n.input.eventHandlers[e] = (i) => {
      Bm(n, i) && !$a(n, i) && (n.editable || !(i.type in sn)) && t(n, i);
    }, Im[e] ? { passive: !0 } : void 0);
  }
  Xt && n.dom.addEventListener("input", () => null), Da(n);
}
function li(n, e) {
  n.input.lastSelectionOrigin = e, n.input.lastSelectionTime = Date.now();
}
function Pm(n) {
  n.input.mouseDown && n.input.mouseDown.done(), n.domObserver.stop();
  for (let e in n.input.eventHandlers) n.dom.removeEventListener(e, n.input.eventHandlers[e]);
  clearTimeout(n.input.composingTimeout), clearTimeout(n.input.lastIOSEnterFallbackTimeout);
}
function Da(n) {
  n.someProp("handleDOMEvents", (e) => {
    for (let t in e) n.input.eventHandlers[t] || n.dom.addEventListener(t, n.input.eventHandlers[t] = (i) => $a(n, i));
  });
}
function $a(n, e) {
  return n.someProp("handleDOMEvents", (t) => {
    let i = t[e.type];
    return i ? i(n, e) || e.defaultPrevented : !1;
  });
}
function Bm(n, e) {
  if (!e.bubbles) return !0;
  if (e.defaultPrevented) return !1;
  for (let t = e.target; t != n.dom; t = t.parentNode) if (!t || t.nodeType == 11 || t.pmViewDesc && t.pmViewDesc.stopEvent(e)) return !1;
  return !0;
}
function zm(n, e) {
  !$a(n, e) && rn[e.type] && (n.editable || !(e.type in sn)) && rn[e.type](n, e);
}
function vi(n, e) {
  let { input: t } = n;
  return t.lastKeyDispatched || n.composing ? !1 : (t.lastKeyDispatched = !0, typeof e == "string" && (e = Wp(e == "Backspace" ? 8 : 13, e)), n.someProp("handleKeyDown", (i) => i(n, e)));
}
sn.keydown = (n, e) => {
  let t = e;
  if (n.input.shiftKey = t.keyCode == 16 || t.shiftKey, !Eu(n) && (n.input.lastKeyCode = t.keyCode, n.input.lastKeyCodeTime = Date.now(), n.input.lastKeyDispatched = !1, !(ai && Wt && t.keyCode == 13)))
    if (t.keyCode != 229 && n.domObserver.forceFlush(), Ar && t.keyCode == 13 && !t.ctrlKey && !t.altKey && !t.metaKey) {
      let i = Date.now();
      n.input.lastIOSEnter = i, n.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
        n.input.lastIOSEnter == i && (vi(n, "Enter"), n.input.lastIOSEnter = 0);
      }, 200);
    } else vi(n, t) || Mm(n, t) ? t.preventDefault() : li(n, "key");
};
sn.keyup = (n, e) => {
  e.keyCode == 16 && (n.input.shiftKey = !1);
};
sn.keypress = (n, e) => {
  let t = e;
  if (Eu(n) || !t.charCode || t.ctrlKey && !t.altKey || En && t.metaKey) return;
  if (n.someProp("handleKeyPress", (r) => r(n, t))) {
    t.preventDefault();
    return;
  }
  let i = n.state.selection;
  if (!(i instanceof ae) || !i.$from.sameParent(i.$to)) {
    let r = String.fromCharCode(t.charCode), s = () => n.state.tr.insertText(r).scrollIntoView();
    !/[\r\n]/.test(r) && !n.someProp("handleTextInput", (o) => o(n, i.$from.pos, i.$to.pos, r, s)) && n.dispatch(s()), t.preventDefault();
  }
};
function Es(n) {
  return { left: n.clientX, top: n.clientY };
}
function Lm(n, e) {
  let t = e.x - n.clientX, i = e.y - n.clientY;
  return t * t + i * i < 100;
}
function Qa(n, e, t, i, r) {
  if (i == -1) return !1;
  let s = n.state.doc.resolve(i);
  for (let o = s.depth + 1; o > 0; o--)
    if (n.someProp(e, (a) => o > s.depth ? a(n, t, s.nodeAfter, s.before(o), r, !0) : a(n, t, s.node(o), s.before(o), r, !1))) return !0;
  return !1;
}
function Ns(n, e, t) {
  if (n.focused || n.focus(), n.state.selection.eq(e)) return;
  let i = n.state.tr.setSelection(e);
  i.setMeta("pointer", !0), n.dispatch(i);
}
function Fm(n, e) {
  if (e == -1) return !1;
  let t = n.state.doc.resolve(e), i = t.nodeAfter;
  return i && i.isAtom && ie.isSelectable(i) ? (Ns(n, new ie(t)), !0) : !1;
}
function Vm(n, e) {
  if (e == -1) return !1;
  let t = n.state.selection, i, r;
  t instanceof ie && (i = t.node);
  let s = n.state.doc.resolve(e);
  for (let o = s.depth + 1; o > 0; o--) {
    let a = o > s.depth ? s.nodeAfter : s.node(o);
    if (ie.isSelectable(a)) {
      i && t.$from.depth > 0 && o >= t.$from.depth && s.before(t.$from.depth + 1) == t.$from.pos ? r = s.before(t.$from.depth) : r = s.before(o);
      break;
    }
  }
  return r != null ? (Ns(n, ie.create(n.state.doc, r)), !0) : !1;
}
function jm(n, e, t, i, r) {
  return Qa(n, "handleClickOn", e, t, i) || n.someProp("handleClick", (s) => s(n, e, i)) || (r ? Vm(n, t) : Fm(n, t));
}
function Wm(n, e, t, i) {
  return Qa(n, "handleDoubleClickOn", e, t, i) || n.someProp("handleDoubleClick", (r) => r(n, e, i));
}
function Um(n, e, t, i) {
  return Qa(n, "handleTripleClickOn", e, t, i) || n.someProp("handleTripleClick", (r) => r(n, e, i)) || qm(n, t, i);
}
function qm(n, e, t) {
  if (t.button != 0) return !1;
  let i = Su(n, e, !0), r = n.state.doc;
  return i ? (Ns(n, i), i instanceof ae && r.eq(n.state.doc) && (n.input.mouseDown = new Hm(n, i)), !0) : !1;
}
function Su(n, e, t) {
  let i = n.state.doc;
  if (e == -1) return i.inlineContent ? ae.create(i, 0, i.content.size) : null;
  let r = i.resolve(e);
  for (let s = r.depth + 1; s > 0; s--) {
    let o = s > r.depth ? r.nodeAfter : r.node(s), a = r.before(s);
    if (o.inlineContent) return ae.create(i, a + 1, a + 1 + o.content.size);
    if (t && ie.isSelectable(o)) return ie.create(i, a);
  }
  return null;
}
function Za(n) {
  return mo(n);
}
const Cu = En ? "metaKey" : "ctrlKey";
rn.mousedown = (n, e) => {
  let t = e;
  n.input.shiftKey = t.shiftKey;
  let i = Za(n), r = Date.now(), s = "singleClick";
  r - n.input.lastClick.time < 500 && Lm(t, n.input.lastClick) && !t[Cu] && n.input.lastClick.button == t.button && (n.input.lastClick.type == "singleClick" ? s = "doubleClick" : n.input.lastClick.type == "doubleClick" && (s = "tripleClick")), n.input.lastClick = { time: r, x: t.clientX, y: t.clientY, type: s, button: t.button }, n.input.mouseDown && n.input.mouseDown.done();
  let o = n.posAtCoords(Es(t));
  o && (s == "singleClick" ? n.input.mouseDown = new Km(n, o, t, !!i) : (s == "doubleClick" ? Wm : Um)(n, o.pos, o.inside, t) ? t.preventDefault() : li(n, "pointer"));
};
class Mu {
  constructor(e) {
    this.view = e, this.mightDrag = null, e.root.addEventListener("mouseup", this.up = this.up.bind(this)), e.root.addEventListener("mousemove", this.move = this.move.bind(this));
  }
  up(e) {
    this.done();
  }
  move(e) {
    e.buttons == 0 && this.done();
  }
  done() {
    this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null);
  }
  delaySelUpdate() {
    return !1;
  }
}
class Km extends Mu {
  constructor(e, t, i, r) {
    super(e), this.pos = t, this.event = i, this.flushed = r, this.delayedSelectionSync = !1, this.startDoc = e.state.doc, this.selectNode = !!i[Cu], this.allowDefault = i.shiftKey;
    let s, o;
    if (t.inside > -1)
      s = e.state.doc.nodeAt(t.inside), o = t.inside;
    else {
      let u = e.state.doc.resolve(t.pos);
      s = u.parent, o = u.depth ? u.before() : 0;
    }
    const a = r ? null : i.target, l = a ? e.docView.nearestDesc(a, !0) : null;
    this.target = l && te(l.nodeDOM) ? l.nodeDOM : null;
    let { selection: d } = e.state;
    i.button == 0 && (s.type.spec.draggable && s.type.spec.selectable !== !1 || d instanceof ie && d.from <= o && d.to > o) && (this.mightDrag = { node: s, pos: o, addAttr: !!(this.target && !this.target.draggable), setUneditable: !!(this.target && bn && !this.target.hasAttribute("contentEditable")) }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = !0), this.mightDrag.setUneditable && setTimeout(() => {
      this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
    }, 20), this.view.domObserver.start()), li(e, "pointer");
  }
  done() {
    super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => {
      this.view.isDestroyed || di(this.view);
    });
  }
  up(e) {
    if (this.done(), !this.view.dom.contains(e.target)) return;
    let t = this.pos;
    this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(Es(e))), this.updateAllowDefault(e), this.allowDefault || !t ? li(this.view, "pointer") : jm(this.view, t.pos, t.inside, e, this.selectNode) ? e.preventDefault() : e.button == 0 && (this.flushed || Xt && this.mightDrag && !this.mightDrag.node.isAtom || Wt && !this.view.state.selection.visible && Math.min(Math.abs(t.pos - this.view.state.selection.from), Math.abs(t.pos - this.view.state.selection.to)) <= 2) ? (Ns(this.view, ke.near(this.view.state.doc.resolve(t.pos))), e.preventDefault()) : li(this.view, "pointer");
  }
  move(e) {
    this.updateAllowDefault(e), li(this.view, "pointer"), super.move(e);
  }
  updateAllowDefault(e) {
    !this.allowDefault && (Math.abs(this.event.x - e.clientX) > 4 || Math.abs(this.event.y - e.clientY) > 4) && (this.allowDefault = !0);
  }
  delaySelUpdate() {
    return this.allowDefault ? (this.delayedSelectionSync = !0, !0) : !1;
  }
}
class Hm extends Mu {
  constructor(e, t) {
    super(e), this.startSelection = t, this.startDoc = e.state.doc;
  }
  move(e) {
    if (e.buttons == 0 || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) {
      this.done();
      return;
    }
    e.preventDefault(), li(this.view, "pointer");
    let t = this.view.posAtCoords(Es(e)), i = t && Su(this.view, t.inside, !1);
    if (!i) return;
    let { doc: r } = this.view.state, s = this.startSelection, [o, a] = i.from < s.from ? [s.to, i.from] : [s.from, i.to];
    Ns(this.view, ae.create(r, o, a));
  }
}
rn.touchstart = (n) => {
  n.input.lastTouch = Date.now(), Za(n), li(n, "pointer");
};
rn.touchmove = (n) => {
  n.input.lastTouch = Date.now(), li(n, "pointer");
};
rn.contextmenu = (n) => Za(n);
function Eu(n, e) {
  return n.composing ? !0 : Xt && Math.abs(Date.now() - n.input.compositionEndedAt) < 500 ? (n.input.compositionEndedAt = -2e8, !0) : !1;
}
const Jm = ai ? 5e3 : -1;
sn.compositionstart = sn.compositionupdate = (n) => {
  if (!n.composing) {
    n.domObserver.flush();
    let { state: e } = n, t = e.selection.$to;
    if (e.selection instanceof ae && e.selection.empty && (e.storedMarks || !t.textOffset && t.parentOffset && t.nodeBefore.marks.some((i) => i.type.spec.inclusive === !1) || Wt && tu && Gm(n)))
      n.markCursor = n.state.storedMarks || t.marks(), mo(n, !0), n.markCursor = null;
    else if (mo(n, !e.selection.empty), bn && e.selection.empty && t.parentOffset && !t.textOffset && t.nodeBefore.marks.length) {
      let i = n.domSelectionRange();
      for (let r = i.focusNode, s = i.focusOffset; r && te(r) && s != 0; ) {
        let o = s < 0 ? r.lastChild : r.childNodes[s - 1];
        if (!o) break;
        if (Ct(o)) {
          let a = n.domSelection();
          a && a.collapse(o, o.nodeValue.length);
          break;
        } else
          r = o, s = -1;
      }
    }
    n.input.composing = !0;
  }
  Nu(n, Jm);
};
function Gm(n) {
  let { focusNode: e, focusOffset: t } = n.domSelectionRange();
  if (!e || !te(e) || t >= e.childNodes.length) return !1;
  let i = e.childNodes[t];
  return te(i) && i.contentEditable == "false";
}
sn.compositionend = (n, e) => {
  n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now(), n.input.compositionPendingChanges = n.domObserver.pendingRecords().length ? n.input.compositionID : 0, n.input.compositionNode = null, n.input.badSafariComposition ? n.domObserver.forceFlush() : n.input.compositionPendingChanges && Promise.resolve().then(() => n.domObserver.flush()), n.input.compositionID++, Nu(n, 20));
};
function Nu(n, e) {
  clearTimeout(n.input.composingTimeout), e > -1 && (n.input.composingTimeout = setTimeout(() => mo(n), e));
}
function Tu(n) {
  for (n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now()); n.input.compositionNodes.length > 0; ) n.input.compositionNodes.pop().markParentsDirty();
}
function Ym(n) {
  let e = n.domSelectionRange();
  if (!e.focusNode) return null;
  let t = Fp(e.focusNode, e.focusOffset), i = Vp(e.focusNode, e.focusOffset);
  if (t && i && t != i) {
    let r = i.pmViewDesc, s = n.domObserver.lastChangedTextNode;
    if (t == s || i == s) return s;
    if (!r || !r.isText(i.nodeValue))
      return i;
    if (n.input.compositionNode == i) {
      let o = t.pmViewDesc;
      if (!(!o || !o.isText(t.nodeValue))) return i;
    }
  }
  return t || i;
}
function mo(n, e = !1) {
  if (!(ai && n.domObserver.flushingSoon >= 0)) {
    if (n.domObserver.forceFlush(), Tu(n), e || n.docView && n.docView.dirty) {
      let t = Ga(n), i = n.state.selection;
      return t && !t.eq(i) ? n.dispatch(n.state.tr.setSelection(t)) : (n.markCursor || e) && !i.$from.node(i.$from.sharedDepth(i.to)).inlineContent ? n.dispatch(n.state.tr.deleteSelection()) : n.updateState(n.state), !0;
    }
    return !1;
  }
}
function Xm(n, e) {
  if (!n.dom.parentNode) return;
  let t = n.dom.parentNode.appendChild(document.createElement("div"));
  t.appendChild(e), t.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let i = getSelection(), r = document.createRange();
  r.selectNodeContents(e), n.dom.blur(), i.removeAllRanges(), i.addRange(r), setTimeout(() => {
    t.parentNode && t.parentNode.removeChild(t), n.focus();
  }, 50);
}
const bs = un && Ci < 15 || Ar && Kp < 604;
rn.copy = sn.cut = (n, e) => {
  let t = e, i = n.state.selection, r = t.type == "cut";
  if (i.empty) return;
  let s = bs ? null : t.clipboardData, o = i.content(), { dom: a, text: l } = Xa(n, o);
  s ? (t.preventDefault(), s.clearData(), s.setData("text/html", a.innerHTML), s.setData("text/plain", l)) : Xm(n, a), r && n.dispatch(n.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function $m(n) {
  return n.openStart == 0 && n.openEnd == 0 && n.content.childCount == 1 ? n.content.firstChild : null;
}
function Qm(n, e) {
  if (!n.dom.parentNode) return;
  let t = n.input.shiftKey || n.state.selection.$from.parent.type.spec.code, i = n.dom.parentNode.appendChild(document.createElement(t ? "textarea" : "div"));
  t || (i.contentEditable = "true"), i.style.cssText = "position: fixed; left: -10000px; top: 10px", i.focus();
  let r = n.input.shiftKey && n.input.lastKeyCode != 45;
  setTimeout(() => {
    n.focus(), i.parentNode && i.parentNode.removeChild(i), t ? vs(n, i.value, null, r, e) : vs(n, i.textContent, i.innerHTML, r, e);
  }, 50);
}
function vs(n, e, t, i, r) {
  let s = yu(n, e, t, i, n.state.selection.$from);
  if (n.someProp("handlePaste", (l) => l(n, r, s || U.empty))) return !0;
  if (!s) return !1;
  let o = $m(s), a = o ? n.state.tr.replaceSelectionWith(o, i) : n.state.tr.replaceSelection(s);
  return n.dispatch(a.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function Ou(n) {
  let e = n.getData("text/plain") || n.getData("Text");
  if (e) return e;
  let t = n.getData("text/uri-list");
  return t ? t.replace(/\r?\n/g, " ") : "";
}
sn.paste = (n, e) => {
  let t = e;
  if (n.composing && !ai) return;
  let i = bs ? null : t.clipboardData, r = n.input.shiftKey && n.input.lastKeyCode != 45;
  i && vs(n, Ou(i), i.getData("text/html"), r, t) ? t.preventDefault() : Qm(n, t);
};
class Au {
  constructor(e, t, i) {
    this.slice = e, this.move = t, this.node = i;
  }
}
const Zm = En ? "altKey" : "ctrlKey";
function Du(n, e) {
  let t;
  return n.someProp("dragCopies", (i) => {
    t = t || i(e);
  }), t != null ? !t : !e[Zm];
}
rn.dragstart = (n, e) => {
  let t = e, i = n.input.mouseDown;
  if (i && i.done(), !t.dataTransfer) return;
  let r = n.state.selection, s = r.empty ? null : n.posAtCoords(Es(t)), o;
  if (!(s && s.pos >= r.from && s.pos <= (r instanceof ie ? r.to - 1 : r.to))) {
    if (i && i.mightDrag)
      o = ie.create(n.state.doc, i.mightDrag.pos);
    else if (t.target && te(t.target)) {
      let f = n.docView.nearestDesc(t.target, !0);
      f && f.node.type.spec.draggable && f != n.docView && (o = ie.create(n.state.doc, f.posBefore));
    }
  }
  let a = (o || n.state.selection).content(), { dom: l, text: d, slice: u } = Xa(n, a);
  (!t.dataTransfer.files.length || !Wt || eu > 120) && t.dataTransfer.clearData(), t.dataTransfer.setData(bs ? "Text" : "text/html", l.innerHTML), t.dataTransfer.effectAllowed = "copyMove", bs || t.dataTransfer.setData("text/plain", d), n.dragging = new Au(u, Du(n, t), o);
};
rn.dragend = (n) => {
  let e = n.dragging;
  window.setTimeout(() => {
    n.dragging == e && (n.dragging = null);
  }, 50);
};
sn.dragover = sn.dragenter = (n, e) => e.preventDefault();
sn.drop = (n, e) => {
  try {
    eg(n, e, n.dragging);
  } finally {
    n.dragging = null;
  }
};
function eg(n, e, t) {
  if (!e.dataTransfer) return;
  let i = n.posAtCoords(Es(e));
  if (!i) return;
  let r = n.state.doc.resolve(i.pos), s = t && t.slice;
  s ? n.someProp("transformPasted", (p) => {
    s = p(s, n, !1);
  }) : s = yu(n, Ou(e.dataTransfer), bs ? null : e.dataTransfer.getData("text/html"), !1, r);
  let o = !!(t && Du(n, e));
  if (n.someProp("handleDrop", (p) => p(n, e, s || U.empty, o))) {
    e.preventDefault();
    return;
  }
  if (!s) return;
  e.preventDefault();
  let a = s ? rp(n.state.doc, r.pos, s) : r.pos;
  a == null && (a = r.pos);
  let l = n.state.tr;
  if (o) {
    let { node: p } = t;
    p ? p.replace(l) : l.deleteSelection();
  }
  let d = l.mapping.map(a), u = s.openStart == 0 && s.openEnd == 0 && s.content.childCount == 1, f = l.doc;
  if (u ? l.replaceRangeWith(d, d, s.content.firstChild) : l.replaceRange(d, d, s), l.doc.eq(f)) return;
  let h = l.doc.resolve(d);
  if (u && ie.isSelectable(s.content.firstChild) && h.nodeAfter && h.nodeAfter.sameMarkup(s.content.firstChild))
    l.setSelection(new ie(h));
  else {
    let p = l.mapping.map(a);
    l.mapping.maps[l.mapping.maps.length - 1].forEach((m, b, v, w) => p = w), l.setSelection(Ya(n, h, l.doc.resolve(p)));
  }
  n.focus(), n.dispatch(l.setMeta("uiEvent", "drop"));
}
rn.focus = (n) => {
  if (n.input.lastFocus = Date.now(), !n.focused) {
    n.domObserver.stop(), n.dom.classList.add("ProseMirror-focused"), n.domObserver.start(), n.focused = !0;
    let e = n.domSelectionRange();
    if (!n.domObserver.currentSelection.eq(e)) {
      let { focusNode: t, focusOffset: i } = e;
      setTimeout(() => {
        let r = n.domSelectionRange();
        r.focusNode == t && r.focusOffset == i && n.docView && n.hasFocus() && di(n);
      }, 20);
    }
  }
};
rn.blur = (n, e) => {
  let t = e;
  n.focused && (n.domObserver.stop(), n.dom.classList.remove("ProseMirror-focused"), n.domObserver.start(), t.relatedTarget && n.dom.contains(t.relatedTarget) && n.domObserver.currentSelection.clear(), n.focused = !1);
};
rn.beforeinput = (n, e) => {
  if (ai && e.inputType == "deleteContentBackward") {
    n.domObserver.flushSoon();
    let { domChangeCount: i } = n.input;
    setTimeout(() => {
      if (n.input.domChangeCount != i || n.domObserver.pendingRecords().length || (n.dom.blur(), n.focus(), vi(n, "Backspace"))) return;
      let { $cursor: r } = n.state.selection;
      r && r.pos > 0 && n.dispatch(n.state.tr.delete(r.pos - 1, r.pos).scrollIntoView());
    }, 50);
  }
};
for (let n in sn) rn[n] = sn[n];
function ks(n, e) {
  if (n == e) return !0;
  for (let t in n) if (n[t] !== e[t]) return !1;
  for (let t in e) if (!(t in n)) return !1;
  return !0;
}
class Ia {
  constructor(e) {
    this.frag = e, this.index = 0, this.off = 0;
  }
  nodeAt(e) {
    for (; this.off <= e && this.index < this.frag.childCount; ) {
      let t = this.frag.child(this.index);
      if (this.off == e) return t;
      this.off += t.nodeSize, this.index++;
    }
    return null;
  }
}
class go {
  constructor(e, t) {
    this.toDOM = e, this.spec = t || Gi, this.side = this.spec.side || 0;
  }
  map(e, t, i, r) {
    let { pos: s, deleted: o } = e.mapResult(t.from + r, this.side < 0 ? -1 : 1);
    return o ? null : new Ln(s - i, s - i, this);
  }
  valid() {
    return !0;
  }
  eq(e) {
    return this == e || e instanceof go && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && ks(this.spec, e.spec));
  }
  destroy(e) {
    this.spec.destroy && this.spec.destroy(e);
  }
}
class Ni {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Gi;
  }
  map(e, t, i, r) {
    let s = e.map(t.from + r, this.spec.inclusiveStart ? -1 : 1) - i, o = e.map(t.to + r, this.spec.inclusiveEnd ? 1 : -1) - i;
    return s >= o ? null : new Ln(s, o, this);
  }
  valid(e, t) {
    return t.from < t.to;
  }
  eq(e) {
    return this == e || e instanceof Ni && ks(this.attrs, e.attrs) && ks(this.spec, e.spec);
  }
  static is(e) {
    return e.type instanceof Ni;
  }
  destroy() {
  }
}
class el {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Gi;
  }
  map(e, t, i, r) {
    let s = e.mapResult(t.from + r, 1);
    if (s.deleted) return null;
    let o = e.mapResult(t.to + r, -1);
    return o.deleted || o.pos <= s.pos ? null : new Ln(s.pos - i, o.pos - i, this);
  }
  valid(e, t, i) {
    let r = i.nodeAt(t.from);
    return !!r && !r.isText && t.from + r.nodeSize == t.to;
  }
  eq(e) {
    return this == e || e instanceof el && ks(this.attrs, e.attrs) && ks(this.spec, e.spec);
  }
  destroy() {
  }
}
class Ln {
  constructor(e, t, i) {
    this.from = e, this.to = t, this.type = i;
  }
  copy(e, t) {
    return new Ln(e, t, this.type);
  }
  eq(e, t = 0) {
    return this.type.eq(e.type) && this.from + t == e.from && this.to + t == e.to;
  }
  map(e, t, i) {
    return this.type.map(e, this, t, i);
  }
  static widget(e, t, i) {
    return new Ln(e, e, new go(t, i));
  }
  static inline(e, t, i, r) {
    return new Ln(e, t, new Ni(i, r));
  }
  static node(e, t, i, r) {
    return new Ln(e, t, new el(i, r));
  }
  get spec() {
    return this.type.spec;
  }
  get inline() {
    return this.type instanceof Ni;
  }
  get widget() {
    return this.type instanceof go;
  }
}
const xr = [], Gi = {};
class it {
  constructor(e, t) {
    this.local = e.length ? e : xr, this.children = t.length ? t : xr;
  }
  static create(e, t) {
    return t.length ? yo(t, e, 0, Gi) : Gt;
  }
  find(e, t, i) {
    let r = [];
    return this.findInner(e ?? 0, t ?? 1e9, r, 0, i), r;
  }
  findInner(e, t, i, r, s) {
    for (let o = 0; o < this.local.length; o++) {
      let a = this.local[o];
      a.from <= t && a.to >= e && (!s || s(a.spec)) && i.push(a.copy(a.from + r, a.to + r));
    }
    for (let o = 0; o < this.children.length; o += 3)
      if (this.children[o] < t && this.children[o + 1] > e) {
        let a = this.children[o] + 1;
        this.children[o + 2].findInner(e - a, t - a, i, r + a, s);
      }
  }
  map(e, t, i) {
    return this == Gt || e.maps.length == 0 ? this : this.mapInner(e, t, 0, 0, i || Gi);
  }
  mapInner(e, t, i, r, s) {
    let o;
    if (this.local.length) {
      let a = new Ia(t.content);
      for (let l = 0; l < this.local.length; l++) {
        let d = this.local[l].map(e, i, r);
        d && d.type.valid(t, d, a) ? (o || (o = [])).push(d) : s.onRemove && s.onRemove(this.local[l].spec);
      }
    }
    return this.children.length ? tg(this.children, o || [], e, t, i, r, s) : o ? new it(o.sort(Yi), xr) : Gt;
  }
  add(e, t) {
    return t.length ? this == Gt ? it.create(e, t) : this.addInner(e, t, 0) : this;
  }
  addInner(e, t, i) {
    let r, s = 0;
    e.forEach((a, l) => {
      let d = l + i, u;
      if (u = _u(t, a, d)) {
        for (r || (r = this.children.slice()); s < r.length && r[s] < l; ) s += 3;
        r[s] == l ? r[s + 2] = r[s + 2].addInner(a, u, d + 1) : r.splice(s, 0, l, l + a.nodeSize, yo(u, a, d + 1, Gi)), s += 3;
      }
    });
    let o = Iu(s ? Ru(t) : t, -i);
    if (o.length) {
      let a = new Ia(e.content);
      for (let l = 0; l < o.length; l++) o[l].type.valid(e, o[l], a) || o.splice(l--, 1);
    }
    return new it(o.length ? this.local.concat(o).sort(Yi) : this.local, r || this.children);
  }
  remove(e) {
    return e.length == 0 || this == Gt ? this : this.removeInner(e, 0);
  }
  removeInner(e, t) {
    let i = this.children, r = this.local;
    for (let s = 0; s < i.length; s += 3) {
      let o, a = i[s] + t, l = i[s + 1] + t;
      for (let u = 0, f; u < e.length; u++) (f = e[u]) && f.from > a && f.to < l && (e[u] = null, (o || (o = [])).push(f));
      if (!o) continue;
      i == this.children && (i = this.children.slice());
      let d = i[s + 2].removeInner(o, a + 1);
      d != Gt ? i[s + 2] = d : (i.splice(s, 3), s -= 3);
    }
    if (r.length) {
      for (let s = 0, o; s < e.length; s++) if (o = e[s])
        for (let a = 0; a < r.length; a++) r[a].eq(o, t) && (r == this.local && (r = this.local.slice()), r.splice(a--, 1));
    }
    return i == this.children && r == this.local ? this : r.length || i.length ? new it(r, i) : Gt;
  }
  forChild(e, t) {
    if (this == Gt) return this;
    if (t.isLeaf) return it.empty;
    let i, r;
    for (let a = 0; a < this.children.length; a += 3) if (this.children[a] >= e) {
      this.children[a] == e && (i = this.children[a + 2]);
      break;
    }
    let s = e + 1, o = s + t.content.size;
    for (let a = 0; a < this.local.length; a++) {
      let l = this.local[a];
      if (l.from < o && l.to > s && l.type instanceof Ni) {
        let d = Math.max(s, l.from) - s, u = Math.min(o, l.to) - s;
        d < u && (r || (r = [])).push(l.copy(d, u));
      }
    }
    if (r) {
      let a = new it(r.sort(Yi), xr);
      return i ? new ki([a, i]) : a;
    }
    return i || Gt;
  }
  eq(e) {
    if (this == e) return !0;
    if (!(e instanceof it) || this.local.length != e.local.length || this.children.length != e.children.length) return !1;
    for (let t = 0; t < this.local.length; t++) if (!this.local[t].eq(e.local[t])) return !1;
    for (let t = 0; t < this.children.length; t += 3) if (this.children[t] != e.children[t] || this.children[t + 1] != e.children[t + 1] || !this.children[t + 2].eq(e.children[t + 2])) return !1;
    return !0;
  }
  locals(e) {
    return tl(this.localsInner(e));
  }
  localsInner(e) {
    if (this == Gt) return xr;
    if (e.inlineContent || !this.local.some(Ni.is)) return this.local;
    let t = [];
    for (let i = 0; i < this.local.length; i++)
      this.local[i].type instanceof Ni || t.push(this.local[i]);
    return t;
  }
  forEachSet(e) {
    e(this);
  }
}
it.empty = new it([], []);
it.removeOverlap = tl;
const Gt = it.empty;
class ki {
  constructor(e) {
    this.members = e;
  }
  map(e, t) {
    const i = this.members.map((r) => r.map(e, t, Gi));
    return ki.from(i);
  }
  forChild(e, t) {
    if (t.isLeaf) return it.empty;
    let i = [];
    for (let r = 0; r < this.members.length; r++) {
      let s = this.members[r].forChild(e, t);
      s != Gt && (s instanceof ki ? i = i.concat(s.members) : i.push(s));
    }
    return ki.from(i);
  }
  eq(e) {
    if (!(e instanceof ki) || e.members.length != this.members.length) return !1;
    for (let t = 0; t < this.members.length; t++) if (!this.members[t].eq(e.members[t])) return !1;
    return !0;
  }
  locals(e) {
    let t, i = !0;
    for (let r = 0; r < this.members.length; r++) {
      let s = this.members[r].localsInner(e);
      if (s.length)
        if (!t)
          t = s;
        else {
          i && (t = t.slice(), i = !1);
          for (let o = 0; o < s.length; o++) t.push(s[o]);
        }
    }
    return t ? tl(i ? t : t.sort(Yi)) : xr;
  }
  static from(e) {
    switch (e.length) {
      case 0:
        return Gt;
      case 1:
        return e[0];
      default:
        return new ki(e.every((t) => t instanceof it) ? e : e.reduce((t, i) => t.concat(i instanceof it ? i : i.members), []));
    }
  }
  forEachSet(e) {
    for (let t = 0; t < this.members.length; t++) this.members[t].forEachSet(e);
  }
}
function tg(n, e, t, i, r, s, o) {
  let a = n.slice();
  for (let d = 0, u = s; d < t.maps.length; d++) {
    let f = 0;
    t.maps[d].forEach((h, p, m, b) => {
      let v = b - m - (p - h);
      for (let w = 0; w < a.length; w += 3) {
        let I = a[w + 1];
        if (I < 0 || h > I + u - f) continue;
        let R = a[w] + u - f;
        p >= R ? a[w + 1] = h <= R ? -2 : -1 : h >= u && v && (a[w] += v, a[w + 1] += v);
      }
      f += v;
    }), u = t.maps[d].map(u, -1);
  }
  let l = !1;
  for (let d = 0; d < a.length; d += 3) if (a[d + 1] < 0) {
    if (a[d + 1] == -2) {
      l = !0, a[d + 1] = -1;
      continue;
    }
    let u = t.map(n[d] + s), f = u - r;
    if (f < 0 || f >= i.content.size) {
      l = !0;
      continue;
    }
    let h = t.map(n[d + 1] + s, -1), p = h - r, { index: m, offset: b } = i.content.findIndex(f), v = i.maybeChild(m);
    if (v && b == f && b + v.nodeSize == p) {
      let w = a[d + 2].mapInner(t, v, u + 1, n[d] + s + 1, o);
      w != Gt ? (a[d] = f, a[d + 1] = p, a[d + 2] = w) : (a[d + 1] = -2, l = !0);
    } else
      l = !0;
  }
  if (l) {
    let d = ng(a, n, e, t, r, s, o), u = yo(d, i, 0, o);
    e = u.local;
    for (let f = 0; f < a.length; f += 3) a[f + 1] < 0 && (a.splice(f, 3), f -= 3);
    for (let f = 0, h = 0; f < u.children.length; f += 3) {
      let p = u.children[f];
      for (; h < a.length && a[h] < p; ) h += 3;
      a.splice(h, 0, u.children[f], u.children[f + 1], u.children[f + 2]);
    }
  }
  return new it(e.sort(Yi), a);
}
function Iu(n, e) {
  if (!e || !n.length) return n;
  let t = [];
  for (let i = 0; i < n.length; i++) {
    let r = n[i];
    t.push(new Ln(r.from + e, r.to + e, r.type));
  }
  return t;
}
function ng(n, e, t, i, r, s, o) {
  function a(l, d) {
    for (let u = 0; u < l.local.length; u++) {
      let f = l.local[u].map(i, r, d);
      f ? t.push(f) : o.onRemove && o.onRemove(l.local[u].spec);
    }
    for (let u = 0; u < l.children.length; u += 3) a(l.children[u + 2], l.children[u] + d + 1);
  }
  for (let l = 0; l < n.length; l += 3) n[l + 1] == -1 && a(n[l + 2], e[l] + s + 1);
  return t;
}
function _u(n, e, t) {
  if (e.isLeaf) return null;
  let i = t + e.nodeSize, r = null;
  for (let s = 0, o; s < n.length; s++)
    (o = n[s]) && o.from > t && o.to < i && ((r || (r = [])).push(o), n[s] = null);
  return r;
}
function Ru(n) {
  let e = [];
  for (let t = 0; t < n.length; t++) n[t] != null && e.push(n[t]);
  return e;
}
function yo(n, e, t, i) {
  let r = [], s = !1;
  e.forEach((a, l) => {
    let d = _u(n, a, l + t);
    if (d) {
      s = !0;
      let u = yo(d, a, t + l + 1, i);
      u != Gt && r.push(l, l + a.nodeSize, u);
    }
  });
  let o = Iu(s ? Ru(n) : n, -t).sort(Yi);
  if (o.length) {
    let a = new Ia(e.content);
    for (let l = 0; l < o.length; l++) o[l].type.valid(e, o[l], a) || (i.onRemove && i.onRemove(o[l].spec), o.splice(l--, 1));
  }
  return o.length || r.length ? new it(o, r) : Gt;
}
function Yi(n, e) {
  return n.from - e.from || n.to - e.to;
}
function tl(n) {
  let e = n;
  for (let t = 0; t < e.length - 1; t++) {
    let i = e[t];
    if (i.from != i.to) for (let r = t + 1; r < e.length; r++) {
      let s = e[r];
      if (s.from == i.from) {
        s.to != i.to && (e == n && (e = n.slice()), e[r] = s.copy(s.from, i.to), Mc(e, r + 1, s.copy(i.to, s.to)));
        continue;
      } else {
        s.from < i.to && (e == n && (e = n.slice()), e[t] = i.copy(i.from, s.from), Mc(e, r, i.copy(s.from, i.to)));
        break;
      }
    }
  }
  return e;
}
function Mc(n, e, t) {
  for (; e < n.length && Yi(t, n[e]) > 0; ) e++;
  n.splice(e, 0, t);
}
function oa(n) {
  let e = [];
  return n.someProp("decorations", (t) => {
    let i = t(n.state);
    i && i != Gt && e.push(i);
  }), n.cursorWrapper && e.push(it.create(n.state.doc, [n.cursorWrapper.deco])), ki.from(e);
}
const ig = { childList: !0, characterData: !0, characterDataOldValue: !0, attributes: !0, attributeOldValue: !0, subtree: !0 }, rg = un && Ci <= 11;
class sg {
  constructor() {
    this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
  }
  set(e) {
    this.anchorNode = e.anchorNode, this.anchorOffset = e.anchorOffset, this.focusNode = e.focusNode, this.focusOffset = e.focusOffset;
  }
  clear() {
    this.anchorNode = this.focusNode = null;
  }
  eq(e) {
    return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset;
  }
}
class og {
  constructor(e, t) {
    this.view = e, this.handleDOMChange = t, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new sg(), this.onCharData = null, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver((i) => {
      for (let r = 0; r < i.length; r++) this.queue.push(i[r]);
      un && Ci <= 11 && i.some((r) => r.type == "childList" && r.removedNodes.length || r.type == "characterData" && r.oldValue.length > r.target.nodeValue.length) ? this.flushSoon() : Xt && e.composing && i.some((r) => r.type == "childList" && r.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
    }), rg && (this.onCharData = (i) => {
      this.queue.push({ target: i.target, type: "characterData", oldValue: i.prevValue }), this.flushSoon();
    }), this.onSelectionChange = this.onSelectionChange.bind(this);
  }
  flushSoon() {
    this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => {
      this.flushingSoon = -1, this.flush();
    }, 20));
  }
  forceFlush() {
    this.flushingSoon > -1 && (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush());
  }
  start() {
    this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, ig)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection();
  }
  stop() {
    if (this.observer) {
      let e = this.observer.takeRecords();
      if (e.length) {
        for (let t = 0; t < e.length; t++) this.queue.push(e[t]);
        window.setTimeout(() => this.flush(), 20);
      }
      this.observer.disconnect();
    }
    this.onCharData && this.view.dom.removeEventListener("DOMCharacterDataModified", this.onCharData), this.disconnectSelection();
  }
  connectSelection() {
    this.view.dom.ownerDocument.addEventListener("selectionchange", this.onSelectionChange);
  }
  disconnectSelection() {
    this.view.dom.ownerDocument.removeEventListener("selectionchange", this.onSelectionChange);
  }
  suppressSelectionUpdates() {
    this.suppressingSelectionUpdates = !0, setTimeout(() => this.suppressingSelectionUpdates = !1, 50);
  }
  onSelectionChange() {
    if (bc(this.view)) {
      if (this.suppressingSelectionUpdates) return di(this.view);
      if (un && Ci <= 11 && !this.view.state.selection.empty) {
        let e = this.view.domSelectionRange();
        if (e.focusNode && Qi(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset)) return this.flushSoon();
      }
      this.flush();
    }
  }
  setCurSelection() {
    this.currentSelection.set(this.view.domSelectionRange());
  }
  ignoreSelectionChange(e) {
    if (!e.focusNode) return !0;
    let t = /* @__PURE__ */ new Set(), i;
    for (let s = e.focusNode; s; s = Or(s)) t.add(s);
    for (let s = e.anchorNode; s; s = Or(s)) if (t.has(s)) {
      i = s;
      break;
    }
    let r = i && this.view.docView.nearestDesc(i);
    if (r && r.ignoreMutation({ type: "selection", target: Ct(i) ? i.parentNode : i }))
      return this.setCurSelection(), !0;
  }
  pendingRecords() {
    if (this.observer) for (let e of this.observer.takeRecords()) this.queue.push(e);
    return this.queue;
  }
  flush() {
    let { view: e } = this;
    if (!e.docView || this.flushingSoon > -1) return;
    let t = this.pendingRecords();
    t.length && (this.queue = []);
    let i, r = !1;
    !this.suppressingSelectionUpdates && bc(e) && (i = e.domSelectionRange(), r = !this.currentSelection.eq(i) && !this.ignoreSelectionChange(i));
    let s = -1, o = -1, a = !1, l = [];
    if (e.editable)
      for (let u = 0; u < t.length; u++) {
        let f = this.registerMutation(t[u], l);
        f && (s = s < 0 ? f.from : Math.min(f.from, s), o = o < 0 ? f.to : Math.max(f.to, o), f.typeOver && (a = !0));
      }
    if (l.some((u) => u.nodeName == "BR") && (e.input.lastKeyCode == 8 || e.input.lastKeyCode == 46 || Wt && (e.composing || e.input.compositionEndedAt > Date.now() - 50) && t.some((u) => u.type == "childList" && u.removedNodes.length))) {
      for (let u of l) if (u.nodeName == "BR" && u.parentNode) {
        let f = u.nextSibling;
        for (; f && te(f); ) {
          if (f.contentEditable == "false") {
            u.parentNode.removeChild(u);
            break;
          }
          f = f.firstChild;
        }
      }
    } else if (bn && l.length) {
      let u = l.filter((f) => f.nodeName == "BR");
      if (u.length == 2) {
        let [f, h] = u;
        f.parentNode && f.parentNode.parentNode == h.parentNode ? h.remove() : f.remove();
      } else {
        let { focusNode: f } = this.currentSelection;
        for (let h of u) {
          let p = h.parentNode;
          p && p.nodeName == "LI" && (!f || cg(e, f) != p) && h.remove();
        }
      }
    }
    let d = null;
    s < 0 && r && e.input.lastFocus > Date.now() - 200 && Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 && To(i) && (d = Ga(e)) && d.eq(ke.near(e.state.doc.resolve(0), 1)) ? (e.input.lastFocus = 0, di(e), this.currentSelection.set(i), e.scrollToSelection()) : (s > -1 || r) && (s > -1 && (e.docView.markDirty(s, o), ag(e)), e.input.badSafariComposition && (e.input.badSafariComposition = !1, dg(e, l)), this.handleDOMChange(s, o, a, l), e.docView && e.docView.dirty ? e.updateState(e.state) : i && !this.currentSelection.eq(i) && di(e), i && this.currentSelection.set(i));
  }
  registerMutation(e, t) {
    if (t.indexOf(e.target) > -1) return null;
    let i = this.view.docView.nearestDesc(e.target);
    if (e.type == "attributes" && (i == this.view.docView || e.attributeName == "contenteditable" || e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !i || i.ignoreMutation(e)) return null;
    if (e.type == "childList") {
      for (let u = 0; u < e.addedNodes.length; u++) {
        let f = e.addedNodes[u];
        t.push(f), Ct(f) && (this.lastChangedTextNode = f);
      }
      if (i.contentDOM && i.contentDOM != i.dom && !i.contentDOM.contains(e.target)) return { from: i.posBefore, to: i.posAfter };
      let r = e.previousSibling, s = e.nextSibling;
      if (un && Ci <= 11 && e.addedNodes.length)
        for (let u = 0; u < e.addedNodes.length; u++) {
          let { previousSibling: f, nextSibling: h } = e.addedNodes[u];
          (!f || Array.prototype.indexOf.call(e.addedNodes, f) < 0) && (r = f), (!h || Array.prototype.indexOf.call(e.addedNodes, h) < 0) && (s = h);
        }
      let o = r && r.parentNode == e.target ? Vt(r) + 1 : 0, a = i.localPosFromDOM(e.target, o, -1), l = s && s.parentNode == e.target ? Vt(s) : e.target.childNodes.length, d = i.localPosFromDOM(e.target, l, 1);
      return { from: a, to: d };
    } else return e.type == "attributes" ? { from: i.posAtStart - i.border, to: i.posAtEnd + i.border } : (this.lastChangedTextNode = e.target, { from: i.posAtStart, to: i.posAtEnd, typeOver: e.target.nodeValue == e.oldValue });
  }
}
let Ec = /* @__PURE__ */ new WeakMap(), Nc = !1;
function ag(n) {
  if (!Ec.has(n) && (Ec.set(n, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(n.dom).whiteSpace) !== -1)) {
    if (n.requiresGeckoHackNode = bn, Nc) return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), Nc = !0;
  }
}
function Tc(n, e) {
  let t = e.startContainer, i = e.startOffset, r = e.endContainer, s = e.endOffset, o = n.domAtPos(n.state.selection.anchor);
  return Qi(o.node, o.offset, r, s) && ([t, i, r, s] = [r, s, t, i]), { anchorNode: t, anchorOffset: i, focusNode: r, focusOffset: s };
}
function lg(n, e) {
  if (e.getComposedRanges) {
    let r = e.getComposedRanges(n.root)[0];
    if (r) return Tc(n, r);
  }
  let t;
  function i(r) {
    r.preventDefault(), r.stopImmediatePropagation(), t = r.getTargetRanges()[0];
  }
  return n.dom.addEventListener("beforeinput", i, !0), document.execCommand("indent"), n.dom.removeEventListener("beforeinput", i, !0), t ? Tc(n, t) : null;
}
function cg(n, e) {
  for (let t = e.parentNode; t && t != n.dom; t = t.parentNode) {
    let i = n.docView.nearestDesc(t, !0);
    if (i && i.node.isBlock) return t;
  }
  return null;
}
function dg(n, e) {
  var t;
  let { focusNode: i, focusOffset: r } = n.domSelectionRange();
  for (let s of e)
    if (((t = s.parentNode) === null || t === void 0 ? void 0 : t.nodeName) == "TR") {
      let o = s.nextSibling;
      for (; o && o.nodeName != "TD" && o.nodeName != "TH"; ) o = o.nextSibling;
      if (o) {
        let a = o;
        for (; ; ) {
          let l = a.firstChild;
          if (!l || !te(l) || l.contentEditable == "false" || /^(BR|IMG)$/.test(l.nodeName)) break;
          a = l;
        }
        a.insertBefore(s, a.firstChild), i == s && n.domSelection().collapse(s, r);
      } else
        s.parentNode.removeChild(s);
    }
}
function ug(n, e, t, i) {
  let { node: r, fromOffset: s, toOffset: o, from: a, to: l } = n.docView.parseRange(e, t), d = n.domSelectionRange(), u, f = d.anchorNode;
  if (f && Zi(n.dom, f) && (u = [{ node: f, offset: d.anchorOffset }], To(d) || u.push({ node: d.focusNode, offset: d.focusOffset })), Wt && n.input.lastKeyCode === 8)
    for (let w = o; w > s; w--) {
      let I = r.childNodes[w - 1], R = I.pmViewDesc;
      if (I.nodeName == "BR" && !R) {
        o = w;
        break;
      }
      if (!R || R.size) break;
    }
  let h = n.state.doc, p = n.someProp("domParser") || Si.fromSchema(n.state.schema), m = h.resolve(a), b = null, v = p.parse(r, { topNode: m.parent, topMatch: m.parent.contentMatchAt(m.index()), topOpen: !0, from: s, to: o, preserveWhitespace: m.parent.type.whitespace == "pre" ? "full" : !0, findPositions: u, ruleFromNode: fg(i), context: m });
  if (u && u[0].pos != null) {
    let w = u[0].pos, I = u[1] && u[1].pos;
    I == null && (I = w), b = { anchor: w + a, head: I + a };
  }
  return { doc: v, sel: b, from: a, to: l };
}
const fg = (n) => (e) => {
  let t = e.pmViewDesc;
  if (t)
    return t.parseRule(n);
  if (e.nodeName == "BR" && e.parentNode) {
    if (Xt && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
      let i = document.createElement("div");
      return i.appendChild(document.createElement("li")), { skip: i };
    } else if (e.parentNode.lastChild == e || Xt && /^(tr|table)$/i.test(e.parentNode.nodeName))
      return { ignore: !0 };
  } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder"))
    return { ignore: !0 };
  return null;
}, hg = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function pg(n, e, t, i, r) {
  let s = n.input.compositionPendingChanges || (n.composing ? n.input.compositionID : 0);
  if (n.input.compositionPendingChanges = 0, e < 0) {
    let K = n.input.lastSelectionTime > Date.now() - 50 ? n.input.lastSelectionOrigin : null, F = Ga(n, K);
    if (F && !n.state.selection.eq(F)) {
      if (Wt && ai && n.input.lastKeyCode === 13 && Date.now() - 100 < n.input.lastKeyCodeTime && vi(n, "Enter")) return;
      let G = n.state.tr.setSelection(F);
      K == "pointer" ? G.setMeta("pointer", !0) : K == "key" && G.scrollIntoView(), s && G.setMeta("composition", s), n.dispatch(G);
    }
    return;
  }
  let o = n.state.doc.resolve(e), a = o.sharedDepth(t);
  e = o.before(a + 1), t = n.state.doc.resolve(t).after(a + 1);
  let l = n.state.selection, d = ug(n, e, t, r), u = n.state.doc, f = u.slice(d.from, d.to), h, p;
  n.input.lastKeyCode === 8 && Date.now() - 100 < n.input.lastKeyCodeTime ? (h = n.state.selection.to, p = "end") : (h = n.state.selection.from, p = "start"), n.input.lastKeyCode = null;
  let m = bg(f.content, d.doc.content, d.from, h, p);
  if (m && n.input.domChangeCount++, (Ar && n.input.lastIOSEnter > Date.now() - 225 || ai) && r.some((K) => te(K) && !hg.test(K.nodeName)) && (!m || m.endA >= m.endB) && vi(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (!m)
    if (i && l instanceof ae && !l.empty && l.$head.sameParent(l.$anchor) && !n.composing && !(d.sel && d.sel.anchor != d.sel.head))
      m = { start: l.from, endA: l.to, endB: l.to };
    else {
      if (d.sel) {
        let K = Oc(n, n.state.doc, d.sel);
        if (K && !K.eq(n.state.selection)) {
          let F = n.state.tr.setSelection(K);
          s && F.setMeta("composition", s), n.dispatch(F);
        }
      }
      return;
    }
  n.state.selection.from < n.state.selection.to && m.start == m.endB && n.state.selection instanceof ae && (m.start > n.state.selection.from && m.start <= n.state.selection.from + 2 && n.state.selection.from >= d.from ? m.start = n.state.selection.from : m.endA < n.state.selection.to && m.endA >= n.state.selection.to - 2 && n.state.selection.to <= d.to && (m.endB += n.state.selection.to - m.endA, m.endA = n.state.selection.to)), un && Ci <= 11 && m.endB == m.start + 1 && m.endA == m.start && m.start > d.from && d.doc.textBetween(m.start - d.from - 1, m.start - d.from + 1) == "  " && (m.start--, m.endA--, m.endB--);
  let b = d.doc.resolveNoCache(m.start - d.from), v = d.doc.resolveNoCache(m.endB - d.from), w = u.resolve(m.start), I = b.sameParent(v) && b.parent.inlineContent && w.end() >= m.endA;
  if ((Ar && n.input.lastIOSEnter > Date.now() - 225 && (!I || r.some((K) => K.nodeName == "DIV" || K.nodeName == "P")) || !I && yg(d.doc, b.pos, v.pos)) && vi(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (n.state.selection.anchor > m.start && (I ? m.endA > m.start && m.endB == m.start : gg(u, m.start, m.endA, b, v)) && vi(n, "Backspace")) {
    ai && Wt && n.domObserver.suppressSelectionUpdates();
    return;
  }
  Wt && m.endB == m.start && (n.input.lastChromeDelete = Date.now()), ai && !I && b.start() != v.start() && v.parentOffset == 0 && b.depth == v.depth && d.sel && d.sel.anchor == d.sel.head && d.sel.head == m.endA && (m.endB -= 2, v = d.doc.resolveNoCache(m.endB - d.from), setTimeout(() => vi(n, "Enter"), 20));
  let R = m.start, j = m.endA, ce = (K) => {
    let F = K || n.state.tr.replace(R, j, d.doc.slice(m.start - d.from, m.endB - d.from));
    if (d.sel) {
      let G = Oc(n, F.doc, d.sel);
      G && !(Wt && n.composing && G.empty && (m.start != m.endB || n.input.lastChromeDelete < Date.now() - 100) && (G.head == R || G.head == F.mapping.map(j) - 1) || un && G.empty && G.head == R) && F.setSelection(G);
    }
    return s && F.setMeta("composition", s), F.scrollIntoView();
  }, pe;
  if (I)
    if (b.pos == v.pos) {
      un && Ci <= 11 && b.parentOffset == 0 && (n.domObserver.suppressSelectionUpdates(), setTimeout(() => di(n), 20));
      let K = ce(n.state.tr.delete(R, j)), F = u.resolve(m.start).marksAcross(u.resolve(m.endA));
      F && K.ensureMarks(F), n.dispatch(K);
    } else if (m.endA == m.endB && (pe = mg(b.parent.content.cut(b.parentOffset, v.parentOffset), w.parent.content.cut(w.parentOffset, m.endA - w.start())))) {
      let K = ce(n.state.tr);
      pe.type == "add" ? K.addMark(R, j, pe.mark) : K.removeMark(R, j, pe.mark), n.dispatch(K);
    } else if (b.parent.child(b.index()).isText && b.index() == v.index() - (v.textOffset ? 0 : 1)) {
      let K = b.parent.textBetween(b.parentOffset, v.parentOffset), F = () => ce(n.state.tr.insertText(K, R, j));
      n.someProp("handleTextInput", (G) => G(n, R, j, K, F)) || n.dispatch(F());
    } else
      n.dispatch(ce());
  else
    n.dispatch(ce());
}
function Oc(n, e, t) {
  return Math.max(t.anchor, t.head) > e.content.size ? null : Ya(n, e.resolve(t.anchor), e.resolve(t.head));
}
function mg(n, e) {
  let t = n.firstChild.marks, i = e.firstChild.marks, r = t, s = i, o, a, l;
  for (let u = 0; u < i.length; u++) r = i[u].removeFromSet(r);
  for (let u = 0; u < t.length; u++) s = t[u].removeFromSet(s);
  if (r.length == 1 && s.length == 0)
    a = r[0], o = "add", l = (u) => u.mark(a.addToSet(u.marks));
  else if (r.length == 0 && s.length == 1)
    a = s[0], o = "remove", l = (u) => u.mark(a.removeFromSet(u.marks));
  else
    return null;
  let d = [];
  for (let u = 0; u < e.childCount; u++) d.push(l(e.child(u)));
  if (N.from(d).eq(n)) return { mark: a, type: o };
}
function gg(n, e, t, i, r) {
  if (t - e <= r.pos - i.pos || aa(i, !0, !1) < r.pos) return !1;
  let s = n.resolve(e);
  if (!i.parent.inlineContent) {
    let a = s.nodeAfter;
    return a != null && t == e + a.nodeSize;
  }
  if (s.parentOffset < s.parent.content.size || !s.parent.isTextblock) return !1;
  let o = n.resolve(aa(s, !0, !0));
  return !o.parent.isTextblock || o.pos > t || aa(o, !0, !1) < t ? !1 : i.parent.content.cut(i.parentOffset).eq(o.parent.content);
}
function yg(n, e, t) {
  let i = 0, r = 0;
  return n.nodesBetween(e, t, (s, o) => {
    s.isTextblock && o >= e && o < t ? i++ : (s.isText ? /\S/.test(s.text.slice(Math.max(0, e - o), Math.min(s.nodeSize, t - o))) : s.isLeaf) && r++;
  }), r == 0 && i == 1;
}
function aa(n, e, t) {
  let i = n.depth, r = e ? n.end() : n.pos;
  for (; i > 0 && (e || n.indexAfter(i) == n.node(i).childCount); )
    i--, r++, e = !1;
  if (t) {
    let s = n.node(i).maybeChild(n.indexAfter(i));
    for (; s && !s.isLeaf; )
      s = s.firstChild, r++;
  }
  return r;
}
function bg(n, e, t, i, r) {
  let s = n.findDiffStart(e, t), o = t + n.size, a = t + e.size;
  if (s == null) return null;
  let { a: l, b: d } = n.findDiffEnd(e, o, a);
  if (r == "end") {
    let u = Math.max(0, s - Math.min(l, d));
    i -= l + u - s;
  }
  if (l < s && o < a) {
    let u = i <= s && i >= l ? s - i : 0;
    s -= u, d = s + (d - l), l = s;
  } else if (d < s) {
    let u = i <= s && i >= d ? s - i : 0;
    s -= u, l = s + (l - d), d = s;
  }
  return { start: s, endA: l, endB: d };
}
class Pu {
  constructor(e, t) {
    this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new _m(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = t, this.state = t.state, this.directPlugins = t.plugins || [], this.directPlugins.forEach(Rc), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = Ic(this), Dc(this), this.nodeViews = _c(this), this.docView = fc(this.state.doc, Ac(this), oa(this), this.dom, this), this.domObserver = new og(this, (i, r, s, o) => pg(this, i, r, s, o)), this.domObserver.start(), Rm(this), this.updatePluginViews();
  }
  get composing() {
    return this.input.composing;
  }
  get props() {
    if (this._props.state != this.state) {
      let e = this._props;
      this._props = {};
      for (let t in e) this._props[t] = e[t];
      this._props.state = this.state;
    }
    return this._props;
  }
  update(e) {
    e.handleDOMEvents != this._props.handleDOMEvents && Da(this);
    let t = this._props;
    this._props = e, e.plugins && (e.plugins.forEach(Rc), this.directPlugins = e.plugins), this.updateStateInner(e.state, t);
  }
  setProps(e) {
    let t = {};
    for (let i in this._props) t[i] = this._props[i];
    t.state = this.state;
    for (let i in e) t[i] = e[i];
    this.update(t);
  }
  updateState(e) {
    this.updateStateInner(e, this._props);
  }
  updateStateInner(e, t) {
    var i;
    let r = this.state, s = !1, o = !1;
    e.storedMarks && this.composing && (Tu(this), o = !0), this.state = e;
    let a = r.plugins != e.plugins || this._props.plugins != t.plugins;
    if (a || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
      let p = _c(this);
      kg(p, this.nodeViews) && (this.nodeViews = p, s = !0);
    }
    (a || t.handleDOMEvents != this._props.handleDOMEvents) && Da(this), this.editable = Ic(this), Dc(this);
    let l = oa(this), d = Ac(this), u = r.plugins != e.plugins && !r.doc.eq(e.doc) ? "reset" : e.scrollToSelection > r.scrollToSelection ? "to selection" : "preserve", f = s || !this.docView.matchesNode(e.doc, d, l);
    (f || !e.selection.eq(r.selection)) && (o = !0);
    let h = u == "preserve" && o && this.dom.style.overflowAnchor == null && Gp(this);
    if (o) {
      this.domObserver.stop();
      let p = f && (un || Wt) && !this.composing && !r.selection.empty && !e.selection.empty && vg(r.selection, e.selection);
      if (f) {
        let b = Wt ? this.trackWrites = this.domSelectionRange().focusNode : null;
        this.composing && (this.input.compositionNode = Ym(this)), (s || !this.docView.update(e.doc, d, l, this)) && (this.docView.updateOuterDeco(d), this.docView.destroy(), this.docView = fc(e.doc, d, l, this.dom, this)), b && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (p = !0);
      }
      let m = this.input.mouseDown;
      p || !(m && this.domObserver.currentSelection.eq(this.domSelectionRange()) && bm(this) && m.delaySelUpdate()) ? di(this, p) : (pu(this, e.selection), this.domObserver.setCurSelection()), this.domObserver.start();
    }
    this.updatePluginViews(r), !((i = this.dragging) === null || i === void 0) && i.node && !r.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, r), u == "reset" ? this.dom.scrollTop = 0 : u == "to selection" ? this.scrollToSelection() : h && Yp(h);
  }
  scrollToSelection() {
    let e = this.domSelectionRange().focusNode;
    if (!(!e || !Zi(this.dom, e))) {
      if (!this.someProp("handleScrollToSelection", (t) => t(this))) if (this.state.selection instanceof ie) {
        let t = this.docView.domAfterPos(this.state.selection.from);
        te(t) && ac(this, t.getBoundingClientRect(), e);
      } else
        ac(this, this.coordsAtPos(this.state.selection.head, 1), e);
    }
  }
  destroyPluginViews() {
    let e;
    for (; e = this.pluginViews.pop(); ) e.destroy && e.destroy();
  }
  updatePluginViews(e) {
    if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
      this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
      for (let t = 0; t < this.directPlugins.length; t++) {
        let i = this.directPlugins[t];
        i.spec.view && this.pluginViews.push(i.spec.view(this));
      }
      for (let t = 0; t < this.state.plugins.length; t++) {
        let i = this.state.plugins[t];
        i.spec.view && this.pluginViews.push(i.spec.view(this));
      }
    } else
      for (let t = 0; t < this.pluginViews.length; t++) {
        let i = this.pluginViews[t];
        i.update && i.update(this, e);
      }
  }
  updateDraggedNode(e, t) {
    let i = e.node, r = -1;
    if (i.from < this.state.doc.content.size && this.state.doc.nodeAt(i.from) == i.node)
      r = i.from;
    else {
      let s = i.from + (this.state.doc.content.size - t.doc.content.size);
      (s > 0 && s < this.state.doc.content.size && this.state.doc.nodeAt(s)) == i.node && (r = s);
    }
    this.dragging = new Au(e.slice, e.move, r < 0 ? void 0 : ie.create(this.state.doc, r));
  }
  someProp(e, t) {
    let i = this._props && this._props[e], r;
    if (i != null && (r = t ? t(i) : i)) return r;
    for (let o = 0; o < this.directPlugins.length; o++) {
      let a = this.directPlugins[o].props[e];
      if (a != null && (r = t ? t(a) : a)) return r;
    }
    let s = this.state.plugins;
    if (s) for (let o = 0; o < s.length; o++) {
      let a = s[o].props[e];
      if (a != null && (r = t ? t(a) : a)) return r;
    }
  }
  hasFocus() {
    if (un) {
      let e = this.root.activeElement;
      if (e == this.dom) return !0;
      if (!e || !this.dom.contains(e)) return !1;
      for (; e && this.dom != e && this.dom.contains(e); ) {
        if (e.contentEditable == "false") return !1;
        e = e.parentElement;
      }
      return !0;
    }
    return this.root.activeElement == this.dom;
  }
  focus() {
    this.domObserver.stop(), this.editable && Xp(this.dom), di(this), this.domObserver.start();
  }
  get root() {
    let e = this._root;
    if (e == null) {
      for (let t = this.dom.parentNode; t; t = t.parentNode)
        if (t.nodeType == 9 || t.nodeType == 11 && t.host)
          return t.getSelection || (Object.getPrototypeOf(t).getSelection = () => t.ownerDocument.getSelection()), this._root = t;
    }
    return e || document;
  }
  updateRoot() {
    this._root = null;
  }
  posAtCoords(e) {
    return tm(this, e);
  }
  coordsAtPos(e, t = 1) {
    return ou(this, e, t);
  }
  domAtPos(e, t = 0) {
    return this.docView.domFromPos(e, t);
  }
  nodeDOM(e) {
    let t = this.docView.descAt(e);
    return t ? t.nodeDOM : null;
  }
  posAtDOM(e, t, i = -1) {
    let r = this.docView.posFromDOM(e, t, i);
    if (r == null) throw new RangeError("DOM position not inside the editor");
    return r;
  }
  endOfTextblock(e, t) {
    return om(this, t || this.state, e);
  }
  pasteHTML(e, t) {
    return vs(this, "", e, !1, t || new ClipboardEvent("paste"));
  }
  pasteText(e, t) {
    return vs(this, e, null, !0, t || new ClipboardEvent("paste"));
  }
  serializeForClipboard(e) {
    return Xa(this, e);
  }
  destroy() {
    this.docView && (Pm(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], oa(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, zp());
  }
  get isDestroyed() {
    return this.docView == null;
  }
  dispatchEvent(e) {
    return zm(this, e);
  }
  domSelectionRange() {
    let e = this.dom.isConnected !== !1 && this.domSelection();
    return e ? Xt && this.root.nodeType === 11 && Up(this.dom.ownerDocument) == this.dom && lg(this, e) || e : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 };
  }
  domSelection() {
    return this.root.getSelection();
  }
}
Pu.prototype.dispatch = function(n) {
  let e = this._props.dispatchTransaction;
  e ? e.call(this, n) : this.updateState(this.state.apply(n));
};
function Ac(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return e.class = "ProseMirror", e.contenteditable = String(n.editable), n.someProp("attributes", (t) => {
    if (typeof t == "function" && (t = t(n.state)), t) for (let i in t)
      i == "class" ? e.class += " " + t[i] : i == "style" ? e.style = (e.style ? e.style + ";" : "") + t[i] : !e[i] && i != "contenteditable" && i != "nodeName" && (e[i] = String(t[i]));
  }), e.translate || (e.translate = "no"), [Ln.node(0, n.state.doc.content.size, e)];
}
function Dc(n) {
  if (n.markCursor) {
    let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), n.cursorWrapper = { dom: e, deco: Ln.widget(n.state.selection.from, e, { raw: !0, marks: n.markCursor }) };
  } else
    n.cursorWrapper = null;
}
function Ic(n) {
  return !n.someProp("editable", (e) => e(n.state) === !1);
}
function vg(n, e) {
  let t = Math.min(n.$anchor.sharedDepth(n.head), e.$anchor.sharedDepth(e.head));
  return n.$anchor.start(t) != e.$anchor.start(t);
}
function _c(n) {
  let e = /* @__PURE__ */ Object.create(null);
  function t(i) {
    for (let r in i) Object.prototype.hasOwnProperty.call(e, r) || (e[r] = i[r]);
  }
  return n.someProp("nodeViews", t), n.someProp("markViews", t), e;
}
function kg(n, e) {
  let t = 0, i = 0;
  for (let r in n) {
    if (n[r] != e[r]) return !0;
    t++;
  }
  for (let r in e) i++;
  return t != i;
}
function Rc(n) {
  if (n.spec.state || n.spec.filterTransaction || n.spec.appendTransaction) throw new RangeError("Plugins passed directly to the view must not have a state component");
}
var Ti = { 8: "Backspace", 9: "Tab", 10: "Enter", 12: "NumLock", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 44: "PrintScreen", 45: "Insert", 46: "Delete", 59: ";", 61: "=", 91: "Meta", 92: "Meta", 106: "*", 107: "+", 108: ",", 109: "-", 110: ".", 111: "/", 144: "NumLock", 145: "ScrollLock", 160: "Shift", 161: "Shift", 162: "Control", 163: "Control", 164: "Alt", 165: "Alt", 173: "-", 186: ";", 187: "=", 188: ",", 189: "-", 190: ".", 191: "/", 192: "`", 219: "[", 220: "\\", 221: "]", 222: "'" }, bo = { 48: ")", 49: "!", 50: "@", 51: "#", 52: "$", 53: "%", 54: "^", 55: "&", 56: "*", 57: "(", 59: ":", 61: "+", 173: "_", 186: ":", 187: "+", 188: "<", 189: "_", 190: ">", 191: "?", 192: "~", 219: "{", 220: "|", 221: "}", 222: '"' }, wg = typeof navigator < "u" && /Mac/.test(navigator.platform), xg = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var jt = 0; jt < 10; jt++) Ti[48 + jt] = Ti[96 + jt] = String(jt);
for (var jt = 1; jt <= 24; jt++) Ti[jt + 111] = "F" + jt;
for (var jt = 65; jt <= 90; jt++)
  Ti[jt] = String.fromCharCode(jt + 32), bo[jt] = String.fromCharCode(jt);
for (var la in Ti) bo.hasOwnProperty(la) || (bo[la] = Ti[la]);
function Sg(n) {
  var e = wg && n.metaKey && n.shiftKey && !n.ctrlKey && !n.altKey || xg && n.shiftKey && n.key && n.key.length == 1 || n.key == "Unidentified", t = !e && n.key || (n.shiftKey ? bo : Ti)[n.keyCode] || n.key || "Unidentified";
  return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
}
const Cg = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), Mg = typeof navigator < "u" && /Win/.test(navigator.platform);
function Eg(n) {
  let e = n.split(/-(?!$)/), t = e[e.length - 1];
  t == "Space" && (t = " ");
  let i, r, s, o;
  for (let a = 0; a < e.length - 1; a++) {
    let l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) o = !0;
    else if (/^a(lt)?$/i.test(l)) i = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) r = !0;
    else if (/^s(hift)?$/i.test(l)) s = !0;
    else if (/^mod$/i.test(l))
      Cg ? o = !0 : r = !0;
    else throw new Error("Unrecognized modifier name: " + l);
  }
  return i && (t = "Alt-" + t), r && (t = "Ctrl-" + t), o && (t = "Meta-" + t), s && (t = "Shift-" + t), t;
}
function Ng(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) e[Eg(t)] = n[t];
  return e;
}
function ca(n, e, t = !0) {
  return e.altKey && (n = "Alt-" + n), e.ctrlKey && (n = "Ctrl-" + n), e.metaKey && (n = "Meta-" + n), t && e.shiftKey && (n = "Shift-" + n), n;
}
function Tg(n) {
  return new vn({ props: { handleKeyDown: Og(n) } });
}
function Og(n) {
  let e = Ng(n);
  return function(t, i) {
    let r = Sg(i), s, o = e[ca(r, i)];
    if (o && o(t.state, t.dispatch, t)) return !0;
    if (r.length == 1 && r != " ") {
      if (i.shiftKey) {
        let a = e[ca(r, i, !1)];
        if (a && a(t.state, t.dispatch, t)) return !0;
      }
      if ((i.altKey || i.metaKey || i.ctrlKey) && !(Mg && i.ctrlKey && i.altKey) && (s = Ti[i.keyCode]) && s != r) {
        let a = e[ca(s, i)];
        if (a && a(t.state, t.dispatch, t)) return !0;
      }
    }
    return !1;
  };
}
var vo = 200, Pt = function() {
};
Pt.prototype.append = function(e) {
  return e.length ? (e = Pt.from(e), !this.length && e || e.length < vo && this.leafAppend(e) || this.length < vo && e.leafPrepend(this) || this.appendInner(e)) : this;
};
Pt.prototype.prepend = function(e) {
  return e.length ? Pt.from(e).append(this) : this;
};
Pt.prototype.appendInner = function(e) {
  return new Ag(this, e);
};
Pt.prototype.slice = function(e, t) {
  return e === void 0 && (e = 0), t === void 0 && (t = this.length), e >= t ? Pt.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, t));
};
Pt.prototype.get = function(e) {
  if (!(e < 0 || e >= this.length))
    return this.getInner(e);
};
Pt.prototype.forEach = function(e, t, i) {
  t === void 0 && (t = 0), i === void 0 && (i = this.length), t <= i ? this.forEachInner(e, t, i, 0) : this.forEachInvertedInner(e, t, i, 0);
};
Pt.prototype.map = function(e, t, i) {
  t === void 0 && (t = 0), i === void 0 && (i = this.length);
  var r = [];
  return this.forEach(function(s, o) {
    return r.push(e(s, o));
  }, t, i), r;
};
Pt.from = function(e) {
  return e instanceof Pt ? e : e && e.length ? new Bu(e) : Pt.empty;
};
var Bu = (function(n) {
  function e(i) {
    n.call(this), this.values = i;
  }
  n && (e.__proto__ = n), e.prototype = Object.create(n && n.prototype), e.prototype.constructor = e;
  var t = { length: { configurable: !0 }, depth: { configurable: !0 } };
  return e.prototype.flatten = function() {
    return this.values;
  }, e.prototype.sliceInner = function(r, s) {
    return r == 0 && s == this.length ? this : new e(this.values.slice(r, s));
  }, e.prototype.getInner = function(r) {
    return this.values[r];
  }, e.prototype.forEachInner = function(r, s, o, a) {
    for (var l = s; l < o; l++)
      if (r(this.values[l], a + l) === !1)
        return !1;
  }, e.prototype.forEachInvertedInner = function(r, s, o, a) {
    for (var l = s - 1; l >= o; l--)
      if (r(this.values[l], a + l) === !1)
        return !1;
  }, e.prototype.leafAppend = function(r) {
    if (this.length + r.length <= vo)
      return new e(this.values.concat(r.flatten()));
  }, e.prototype.leafPrepend = function(r) {
    if (this.length + r.length <= vo)
      return new e(r.flatten().concat(this.values));
  }, t.length.get = function() {
    return this.values.length;
  }, t.depth.get = function() {
    return 0;
  }, Object.defineProperties(e.prototype, t), e;
})(Pt);
Pt.empty = new Bu([]);
var Ag = (function(n) {
  function e(t, i) {
    n.call(this), this.left = t, this.right = i, this.length = t.length + i.length, this.depth = Math.max(t.depth, i.depth) + 1;
  }
  return n && (e.__proto__ = n), e.prototype = Object.create(n && n.prototype), e.prototype.constructor = e, e.prototype.flatten = function() {
    return this.left.flatten().concat(this.right.flatten());
  }, e.prototype.getInner = function(i) {
    return i < this.left.length ? this.left.get(i) : this.right.get(i - this.left.length);
  }, e.prototype.forEachInner = function(i, r, s, o) {
    var a = this.left.length;
    if (r < a && this.left.forEachInner(i, r, Math.min(s, a), o) === !1 || s > a && this.right.forEachInner(i, Math.max(r - a, 0), Math.min(this.length, s) - a, o + a) === !1)
      return !1;
  }, e.prototype.forEachInvertedInner = function(i, r, s, o) {
    var a = this.left.length;
    if (r > a && this.right.forEachInvertedInner(i, r - a, Math.max(s, a) - a, o + a) === !1 || s < a && this.left.forEachInvertedInner(i, Math.min(r, a), s, o) === !1)
      return !1;
  }, e.prototype.sliceInner = function(i, r) {
    if (i == 0 && r == this.length)
      return this;
    var s = this.left.length;
    return r <= s ? this.left.slice(i, r) : i >= s ? this.right.slice(i - s, r - s) : this.left.slice(i, s).append(this.right.slice(0, r - s));
  }, e.prototype.leafAppend = function(i) {
    var r = this.right.leafAppend(i);
    if (r)
      return new e(this.left, r);
  }, e.prototype.leafPrepend = function(i) {
    var r = this.left.leafPrepend(i);
    if (r)
      return new e(r, this.right);
  }, e.prototype.appendInner = function(i) {
    return this.left.depth >= Math.max(this.right.depth, i.depth) + 1 ? new e(this.left, new e(this.right, i)) : new e(this, i);
  }, e;
})(Pt);
const Dg = 500;
class zn {
  constructor(e, t) {
    this.items = e, this.eventCount = t;
  }
  popEvent(e, t) {
    if (this.eventCount == 0) return null;
    let i = this.items.length;
    for (; ; i--)
      if (this.items.get(i - 1).selection) {
        --i;
        break;
      }
    let r, s;
    t && (r = this.remapping(i, this.items.length), s = r.maps.length);
    let o = e.tr, a, l, d = [], u = [];
    return this.items.forEach((f, h) => {
      if (!f.step) {
        r || (r = this.remapping(i, h + 1), s = r.maps.length), s--, u.push(f);
        return;
      }
      if (r) {
        u.push(new Hn(f.map));
        let p = f.step.map(r.slice(s)), m;
        p && o.maybeStep(p).doc && (m = o.mapping.maps[o.mapping.maps.length - 1], d.push(new Hn(m, void 0, void 0, d.length + u.length))), s--, m && r.appendMap(m, s);
      } else
        o.maybeStep(f.step);
      if (f.selection)
        return a = r ? f.selection.map(r.slice(s)) : f.selection, l = new zn(this.items.slice(0, i).append(u.reverse().concat(d)), this.eventCount - 1), !1;
    }, this.items.length, 0), { remaining: l, transform: o, selection: a };
  }
  addTransform(e, t, i, r) {
    let s = [], o = this.eventCount, a = this.items, l = !r && a.length ? a.get(a.length - 1) : null;
    for (let u = 0; u < e.steps.length; u++) {
      let f = e.steps[u].invert(e.docs[u]), h = new Hn(e.mapping.maps[u], f, t), p;
      (p = l && l.merge(h)) && (h = p, u ? s.pop() : a = a.slice(0, a.length - 1)), s.push(h), t && (o++, t = void 0), r || (l = h);
    }
    let d = o - i.depth;
    return d > _g && (a = Ig(a, d), o -= d), new zn(a.append(s), o);
  }
  remapping(e, t) {
    let i = new gs();
    return this.items.forEach((r, s) => {
      let o = r.mirrorOffset != null && s - r.mirrorOffset >= e ? i.maps.length - r.mirrorOffset : void 0;
      i.appendMap(r.map, o);
    }, e, t), i;
  }
  addMaps(e) {
    return this.eventCount == 0 ? this : new zn(this.items.append(e.map((t) => new Hn(t))), this.eventCount);
  }
  rebased(e, t) {
    if (!this.eventCount) return this;
    t = Math.min(this.items.length, t);
    let i = [], r = this.items.length - t, s = e.mapping, o = e.steps.length, a = this.eventCount;
    this.items.forEach((h) => {
      h.selection && a--;
    }, r);
    let l = t;
    this.items.forEach((h) => {
      let p = s.getMirror(--l);
      if (p == null) return;
      o = Math.min(o, p);
      let m = s.maps[p];
      if (h.step) {
        let b = e.steps[p].invert(e.docs[p]), v = h.selection && h.selection.map(s.slice(l + 1, p));
        v && a++, i.push(new Hn(m, b, v));
      } else
        i.push(new Hn(m));
    }, r);
    let d = [];
    for (let h = t; h < o; h++) d.push(new Hn(s.maps[h]));
    let u = this.items.slice(0, r).append(d).append(i), f = new zn(u, a);
    return f.emptyItemCount() > Dg && (f = f.compress(this.items.length - i.length)), f;
  }
  emptyItemCount() {
    let e = 0;
    return this.items.forEach((t) => {
      t.step || e++;
    }), e;
  }
  compress(e = this.items.length) {
    let t = this.remapping(0, e), i = t.maps.length, r = [], s = 0;
    return this.items.forEach((o, a) => {
      if (a >= e)
        r.push(o), o.selection && s++;
      else if (o.step) {
        let l = o.step.map(t.slice(i)), d = l && l.getMap();
        if (i--, d && t.appendMap(d, i), l) {
          let u = o.selection && o.selection.map(t.slice(i));
          u && s++;
          let f = new Hn(d.invert(), l, u), h, p = r.length - 1;
          (h = r.length && r[p].merge(f)) ? r[p] = h : r.push(f);
        }
      } else o.map && i--;
    }, this.items.length, 0), new zn(Pt.from(r.reverse()), s);
  }
}
zn.empty = new zn(Pt.empty, 0);
function Ig(n, e) {
  let t;
  return n.forEach((i, r) => {
    if (i.selection && e-- == 0)
      return t = r, !1;
  }), n.slice(t);
}
class Hn {
  constructor(e, t, i, r) {
    this.map = e, this.step = t, this.selection = i, this.mirrorOffset = r;
  }
  merge(e) {
    if (this.step && e.step && !e.selection) {
      let t = e.step.merge(this.step);
      if (t) return new Hn(t.getMap().invert(), t, this.selection);
    }
  }
}
class bi {
  constructor(e, t, i, r, s) {
    this.done = e, this.undone = t, this.prevRanges = i, this.prevTime = r, this.prevComposition = s;
  }
}
const _g = 20;
function Rg(n, e, t, i) {
  let r = t.getMeta(Xn), s;
  if (r) return r.historyState;
  t.getMeta(zu) && (n = new bi(n.done, n.undone, null, 0, -1));
  let o = t.getMeta("appendedTransaction");
  if (t.steps.length == 0)
    return n;
  if (o && o.getMeta(Xn))
    return o.getMeta(Xn).redo ? new bi(n.done.addTransform(t, void 0, i, no(e)), n.undone, Pc(t.mapping.maps), n.prevTime, n.prevComposition) : new bi(n.done, n.undone.addTransform(t, void 0, i, no(e)), null, n.prevTime, n.prevComposition);
  if (t.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) {
    let a = t.getMeta("composition"), l = n.prevTime == 0 || !o && n.prevComposition != a && (n.prevTime < (t.time || 0) - i.newGroupDelay || !Pg(t, n.prevRanges)), d = o ? da(n.prevRanges, t.mapping) : Pc(t.mapping.maps);
    return new bi(n.done.addTransform(t, l ? e.selection.getBookmark() : void 0, i, no(e)), zn.empty, d, t.time, a ?? n.prevComposition);
  } else return (s = t.getMeta("rebased")) ? new bi(n.done.rebased(t, s), n.undone.rebased(t, s), da(n.prevRanges, t.mapping), n.prevTime, n.prevComposition) : new bi(n.done.addMaps(t.mapping.maps), n.undone.addMaps(t.mapping.maps), da(n.prevRanges, t.mapping), n.prevTime, n.prevComposition);
}
function Pg(n, e) {
  if (!e) return !1;
  if (!n.docChanged) return !0;
  let t = !1;
  return n.mapping.maps[0].forEach((i, r) => {
    for (let s = 0; s < e.length; s += 2) i <= e[s + 1] && r >= e[s] && (t = !0);
  }), t;
}
function Pc(n) {
  let e = [];
  for (let t = n.length - 1; t >= 0 && e.length == 0; t--) n[t].forEach((i, r, s, o) => e.push(s, o));
  return e;
}
function da(n, e) {
  if (!n) return null;
  let t = [];
  for (let i = 0; i < n.length; i += 2) {
    let r = e.map(n[i], 1), s = e.map(n[i + 1], -1);
    r <= s && t.push(r, s);
  }
  return t;
}
function Bg(n, e, t) {
  let i = no(e), r = Xn.get(e).spec.config, s = (t ? n.undone : n.done).popEvent(e, i);
  if (!s) return null;
  let o = s.selection.resolve(s.transform.doc), a = (t ? n.done : n.undone).addTransform(s.transform, e.selection.getBookmark(), r, i), l = new bi(t ? a : s.remaining, t ? s.remaining : a, null, 0, -1);
  return s.transform.setSelection(o).setMeta(Xn, { redo: t, historyState: l });
}
let ua = !1, Bc = null;
function no(n) {
  let e = n.plugins;
  if (Bc != e) {
    ua = !1, Bc = e;
    for (let t = 0; t < e.length; t++) if (e[t].spec.historyPreserveItems) {
      ua = !0;
      break;
    }
  }
  return ua;
}
function _i(n) {
  return n.setMeta(zu, !0);
}
const Xn = new Vn("history"), zu = new Vn("closeHistory");
function n1(n = {}) {
  return n = { depth: n.depth || 100, newGroupDelay: n.newGroupDelay || 500 }, new vn({ key: Xn, state: { init() {
    return new bi(zn.empty, zn.empty, null, 0, -1);
  }, apply(e, t, i) {
    return Rg(t, i, e, n);
  } }, config: n, props: { handleDOMEvents: { beforeinput(e, t) {
    let i = t.inputType, r = i == "historyUndo" ? zg : i == "historyRedo" ? Lg : null;
    return !r || !e.editable ? !1 : (t.preventDefault(), r(e.state, e.dispatch));
  } } } });
}
function Lu(n, e) {
  return (t, i) => {
    let r = Xn.getState(t);
    if (!r || (n ? r.undone : r.done).eventCount == 0) return !1;
    if (i) {
      let s = Bg(r, t, n);
      s && i(e ? s.scrollIntoView() : s);
    }
    return !0;
  };
}
const zg = Lu(!1, !0), Lg = Lu(!0, !0);
function i1(n) {
  let e = Xn.getState(n);
  return e ? e.done.eventCount : 0;
}
function r1(n) {
  let e = Xn.getState(n);
  return e ? e.undone.eventCount : 0;
}
function s1(n) {
  return n.getMeta(Xn) != null;
}
function Do(n) {
  const { state: e, transaction: t } = n;
  let { selection: i } = t, { doc: r } = t, { storedMarks: s } = t;
  return { ...e, apply: e.apply.bind(e), applyTransaction: e.applyTransaction.bind(e), plugins: e.plugins, schema: e.schema, reconfigure: e.reconfigure.bind(e), toJSON: e.toJSON.bind(e), get storedMarks() {
    return s;
  }, get selection() {
    return i;
  }, get doc() {
    return r;
  }, get tr() {
    return i = t.selection, r = t.doc, s = t.storedMarks, t;
  } };
}
var Er = class Fu {
  constructor(e) {
    this.editor = e.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e.state;
  }
  get hasCustomState() {
    return !!this.customState;
  }
  get state() {
    return this.customState || this.editor.state;
  }
  get commands() {
    const { rawCommands: e, editor: t, state: i } = this, { view: r } = t, { tr: s } = i, o = this.buildProps(s);
    return Object.fromEntries(Object.entries(e).map(([a, l]) => [a, (...u) => {
      const f = l(...u)(o);
      return !s.getMeta("preventDispatch") && !this.hasCustomState && r.dispatch(s), f;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, t = !0) {
    const { rawCommands: i, editor: r, state: s } = this, { view: o } = r, a = [], l = !!e, d = e || s.tr, u = () => (!l && t && !d.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(d), a.every((h) => h === !0)), f = { ...Object.fromEntries(Object.entries(i).map(([h, p]) => [h, (...b) => {
      const v = this.buildProps(d, t), w = p(...b)(v);
      return a.push(w), f;
    }])), run: u };
    return f;
  }
  static createFakeChain() {
    const e = new Proxy({}, { get: (t, i) => {
      if (i !== "then")
        return i === "run" ? () => !1 : () => e;
    } });
    return e;
  }
  createCan(e) {
    const { rawCommands: t, state: i } = this, r = !1, s = e || i.tr, o = this.buildProps(s, r);
    return { ...Object.fromEntries(Object.entries(t).map(([a, l]) => [a, (...d) => l(...d)({ ...o, dispatch: void 0 })])), chain: () => this.createChain(s, r) };
  }
  static createFallbackCan() {
    const e = Fu.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, i) => {
      if (i !== "then")
        return i === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: i, editor: r, state: s } = this, { view: o } = r, a = { tr: e, editor: r, view: o, state: Do({ state: s, transaction: e }), dispatch: t ? () => {
    } : void 0, chain: () => this.createChain(e, t), can: () => this.createCan(e), get commands() {
      return Object.fromEntries(Object.entries(i).map(([l, d]) => [l, (...u) => d(...u)(a)]));
    } };
    return a;
  }
};
const Fg = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), Vg = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), jg = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: i } = e, { ranges: r } = i;
  return t && r.forEach(({ $from: s, $to: o }) => {
    n.doc.nodesBetween(s.pos, o.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: d, mapping: u } = e, f = d.resolve(u.map(l)), h = d.resolve(u.map(l + a.nodeSize)), p = f.blockRange(h);
      if (!p) return;
      const m = _r(p);
      if (a.type.isTextblock) {
        const { defaultType: b } = f.parent.contentMatchAt(f.index());
        e.setNodeMarkup(p.start, b);
      }
      (m || m === 0) && e.lift(p, m);
    });
  }), !0;
}, Wg = (n) => (e) => n(e), Ug = () => ({ state: n, dispatch: e }) => Yd(n, e), qg = (n, e) => ({ editor: t, tr: i }) => {
  const { state: r } = t, s = r.doc.slice(n.from, n.to);
  i.deleteRange(n.from, n.to);
  const o = i.mapping.map(e);
  return i.insert(o, s.content), i.setSelection(new ae(i.doc.resolve(Math.max(o - 1, 0)))), !0;
}, Kg = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, i = t.$anchor.node();
  if (i.content.size > 0) return !1;
  const r = n.selection.$anchor;
  for (let s = r.depth; s > 0; s -= 1) if (r.node(s).type === i.type) {
    if (e) {
      const o = r.before(s), a = r.after(s);
      n.delete(o, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function Bt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Hg = (n) => ({ tr: e, state: t, dispatch: i }) => {
  const r = Bt(n, t.schema), s = e.selection.$anchor;
  for (let o = s.depth; o > 0; o -= 1) if (s.node(o).type === r) {
    if (i) {
      const a = s.before(o), l = s.after(o);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Jg = (n) => ({ tr: e, dispatch: t }) => {
  const { from: i, to: r } = n;
  return t && e.delete(i, r), !0;
}, Gg = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, zc = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const i = e.nodes[n.parent.type.name].spec;
  return Gg(i) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Yg = (n, e, t) => ({ from: zc(n, t, "left"), to: zc(e, t, "right") }), Xg = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: i } = n.selection, r = n.selection instanceof ae ? n.selection.$from.marksAcross(n.selection.$to) : null, s = t.steps.length;
    i.forEach((o) => {
      const a = t.mapping.slice(s), l = t.doc.resolve(a.map(o.$from.pos)), d = t.doc.resolve(a.map(o.$to.pos)), { from: u, to: f } = Yg(l, d, n.schema);
      t.deleteRange(u, f);
    }), t.selection.empty || t.setSelection(ae.near(t.doc.resolve(t.selection.from))), r && t.ensureMarks(r), t.scrollIntoView(), e(t);
  }
  return !0;
}, $g = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Qg = () => ({ state: n, dispatch: e }) => xp(n, e);
function nl(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function ko(n, e, t = { strict: !0 }) {
  const i = Object.keys(e);
  return i.length ? i.every((r) => t.strict ? e[r] === n[r] : nl(e[r]) ? e[r].test(n[r]) : e[r] === n[r]) : !0;
}
function Vu(n, e, t = {}) {
  return n.find((i) => i.type === e && ko(Object.fromEntries(Object.keys(t).map((r) => [r, i.attrs[r]])), t));
}
function Lc(n, e, t = {}) {
  return !!Vu(n, e, t);
}
function il(n, e, t) {
  if (!n || !e) return;
  let i = n.parent.childAfter(n.parentOffset);
  if ((!i.node || !i.node.marks.some((l) => l.type === e)) && (i = n.parent.childBefore(n.parentOffset)), !i.node || !i.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = i.node.marks.find((d) => d.type === e);
    l && (t = l.attrs);
  }
  if (!Vu([...i.node.marks], e, t)) return;
  let r = i.index, s = n.start() + i.offset, o = r + 1, a = s + i.node.nodeSize;
  for (; r > 0 && Lc([...n.parent.child(r - 1).marks], e, t); )
    r -= 1, s -= n.parent.child(r).nodeSize;
  for (; o < n.parent.childCount && Lc([...n.parent.child(o).marks], e, t); )
    a += n.parent.child(o).nodeSize, o += 1;
  return { from: s, to: a };
}
function ui(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Zg = (n, e) => ({ tr: t, state: i, dispatch: r }) => {
  const s = ui(n, i.schema), { doc: o, selection: a } = t, { $from: l, from: d, to: u } = a;
  if (r) {
    const f = il(l, s, e);
    if (f && f.from <= d && f.to >= u) {
      const h = ae.create(o, f.from, f.to);
      t.setSelection(h);
    }
  }
  return !0;
}, ey = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let i = 0; i < t.length; i += 1) if (t[i](e)) return !0;
  return !1;
};
function ju(n) {
  return n instanceof ae;
}
function Ui(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function _a(n, e = null) {
  if (!e) return null;
  const t = ke.atStart(n), i = ke.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return i;
  const r = t.from, s = i.to;
  return e === "all" ? ae.create(n, Ui(0, r, s), Ui(n.content.size, r, s)) : ae.create(n, Ui(e, r, s), Ui(e, r, s));
}
function Fc() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function wo() {
  return ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function ty() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const ny = (n = null, e = {}) => ({ editor: t, view: i, tr: r, dispatch: s }) => {
  e = { scrollIntoView: !0, ...e };
  const o = () => {
    (wo() || Fc()) && i.dom.focus(), ty() && !wo() && !Fc() && i.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (i.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (i.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (s && n === null && !ju(t.state.selection))
    return o(), !0;
  const a = _a(r.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return s && (l || r.setSelection(a), l && r.storedMarks && r.setStoredMarks(r.storedMarks), o()), !0;
}, iy = (n, e) => (t) => n.every((i, r) => e(i, { ...t, index: r })), ry = (n, e) => ({ tr: t, commands: i }) => i.insertContentAt({ from: t.selection.from, to: t.selection.to }, n, e), Wu = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const i = e[t];
    i.nodeType === 3 && i.nodeValue && /^(\n\s\s|\n)$/.test(i.nodeValue) ? n.removeChild(i) : i.nodeType === 1 && Wu(i);
  }
  return n;
};
function Gs(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Wu(t);
}
function Uu(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Dr(n, e, t) {
  if (Uu(n)) return n;
  const i = typeof n == "object" && n !== null;
  t = { slice: !0, parseOptions: {}, ...t };
  const r = typeof n == "string";
  if (i) try {
    if (Array.isArray(n) && n.length > 0) return N.fromArray(n.map((o) => e.nodeFromJSON(o)));
    const s = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && s.check(), s;
  } catch (s) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: s });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", s), Dr("", e, t);
  }
  if (r) {
    if (t.errorOnInvalidContent) {
      let o = !1, a = "";
      const l = new Zs({ topNode: e.spec.topNode, marks: e.spec.marks, nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: { content: "inline*", group: "block", parseDOM: [{ tag: "*", getAttrs: (d) => (o = !0, a = typeof d == "string" ? d : d.outerHTML, null) }] } }) });
      if (t.slice ? Si.fromSchema(l).parseSlice(Gs(n), t.parseOptions) : Si.fromSchema(l).parse(Gs(n), t.parseOptions), t.errorOnInvalidContent && o) throw new Error("[tiptap error]: Invalid HTML content", { cause: new Error(`Invalid element found: ${a}`) });
    }
    const s = Si.fromSchema(e);
    return t.slice ? s.parseSlice(Gs(n), t.parseOptions).content : s.parse(Gs(n), t.parseOptions);
  }
  return Dr("", e, t);
}
function qu(n) {
  return !("type" in n);
}
function Ku(n, e, t) {
  const i = n.steps.length - 1;
  if (i < e) return;
  const r = n.steps[i];
  if (!(r instanceof mt || r instanceof Rt)) return;
  const s = n.mapping.maps[i];
  let o = 0;
  s.forEach((a, l, d, u) => {
    o === 0 && (o = u);
  }), n.setSelection(ke.near(n.doc.resolve(o), t));
}
const sy = (n, e, t) => ({ tr: i, dispatch: r, editor: s }) => {
  if (r) {
    t = { parseOptions: s.options.parseOptions, updateSelection: !0, applyInputRules: !1, applyPasteRules: !1, ...t };
    let a;
    const l = (v) => {
      s.emit("contentError", { editor: s, error: v, disableCollaboration: () => {
        "collaboration" in s.storage && typeof s.storage.collaboration == "object" && s.storage.collaboration && (s.storage.collaboration.isDisabled = !0);
      } });
    }, d = { preserveWhitespace: "full", ...t.parseOptions };
    if (!t.errorOnInvalidContent && !s.options.enableContentCheck && s.options.emitContentError) try {
      Dr(e, s.schema, { parseOptions: d, errorOnInvalidContent: !0 });
    } catch (v) {
      l(v);
    }
    try {
      var o;
      a = Dr(e, s.schema, { parseOptions: d, errorOnInvalidContent: (o = t.errorOnInvalidContent) !== null && o !== void 0 ? o : s.options.enableContentCheck });
    } catch (v) {
      return l(v), !1;
    }
    let { from: u, to: f } = typeof n == "number" ? { from: n, to: n } : { from: n.from, to: n.to }, h = !0, p = !0;
    const m = qu(a) ? a.content : [a];
    if (m.forEach((v) => {
      v.check(), h = h ? v.isText && v.marks.length === 0 : !1, p = p ? v.isBlock : !1;
    }), u === f && p) {
      const { parent: v } = i.doc.resolve(u);
      v.isTextblock && !v.type.spec.code && !v.childCount && (u -= 1, f += 1);
    }
    let b;
    if (h)
      Array.isArray(e) ? b = e.map((v) => v.text || "").join("") : Uu(e) ? b = m.map((v) => {
        var w;
        return (w = v.text) !== null && w !== void 0 ? w : "";
      }).join("") : typeof e == "object" && e && e.text ? b = e.text : b = e, i.insertText(b, u, f);
    else {
      b = N.from(m);
      const v = i.doc.resolve(u), w = v.node(), I = v.parentOffset === 0, R = w.isText || w.isTextblock, j = w.content.size > 0;
      I && R && j && p && (u = Math.max(0, u - 1)), i.replaceWith(u, f, m);
    }
    t.updateSelection && Ku(i, i.steps.length - 1, -1), t.applyInputRules && i.setMeta("applyInputRules", { from: u, text: b }), t.applyPasteRules && i.setMeta("applyPasteRules", { from: u, text: b });
  }
  return !0;
};
function Hu(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const oy = (n = {}) => ({ tr: e, dispatch: t, editor: i }) => {
  const { pos: r, attrs: s, content: o, updateSelection: a = !0 } = n;
  let l;
  typeof r == "number" ? l = e.doc.resolve(r) : r ? l = r : l = e.selection.$from;
  const d = Hu(l.parent.contentMatchAt(l.index()));
  if (!d) return !1;
  const u = Object.keys(d.spec.attrs || {}), f = s ? Object.fromEntries(Object.entries(s).filter(([p]) => u.includes(p))) : {};
  let h;
  if (o) {
    const p = Dr(o, i.schema);
    h = d.createAndFill(f, p);
  } else h = d.createAndFill(f);
  return h ? (t && (e.insert(l.pos, h), a && Ku(e, e.steps.length - 1, -1)), !0) : !1;
}, ay = () => ({ state: n, dispatch: e }) => vp(n, e), ly = () => ({ state: n, dispatch: e }) => kp(n, e), cy = () => ({ state: n, dispatch: e }) => Wd(n, e), dy = () => ({ state: n, dispatch: e }) => Hd(n, e), Ju = (n, e) => {
  const t = n.resolve(e), i = t.nodeBefore, r = t.nodeAfter;
  return !i || !r ? !1 : !i.type.spec.isolating && !r.type.spec.isolating;
}, uy = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const i = Mo(n.doc, n.selection.$from.pos, -1);
    return i == null || !Ju(n.doc, i) ? !1 : (t.join(i, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, fy = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const i = Mo(n.doc, n.selection.$from.pos, 1);
    return i == null || !Ju(n.doc, i) ? !1 : (t.join(i, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, hy = () => ({ state: n, dispatch: e }) => yp(n, e), py = () => ({ state: n, dispatch: e }) => bp(n, e);
function Gu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function my(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let i, r, s, o;
  for (let a = 0; a < e.length - 1; a += 1) {
    const l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) o = !0;
    else if (/^a(lt)?$/i.test(l)) i = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) r = !0;
    else if (/^s(hift)?$/i.test(l)) s = !0;
    else if (/^mod$/i.test(l))
      wo() || Gu() ? o = !0 : r = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return i && (t = `Alt-${t}`), r && (t = `Ctrl-${t}`), o && (t = `Meta-${t}`), s && (t = `Shift-${t}`), t;
}
const gy = (n) => ({ editor: e, view: t, tr: i, dispatch: r }) => {
  const s = my(n).split(/-(?!$)/), o = s.find((d) => !["Alt", "Ctrl", "Meta", "Shift"].includes(d)), a = new KeyboardEvent("keydown", { key: o === "Space" ? " " : o, altKey: s.includes("Alt"), ctrlKey: s.includes("Ctrl"), metaKey: s.includes("Meta"), shiftKey: s.includes("Shift"), bubbles: !0, cancelable: !0 }), l = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (d) => d(t, a));
  });
  return l == null || l.steps.forEach((d) => {
    const u = d.map(i.mapping);
    u && r && i.maybeStep(u);
  }), !0;
};
function ws(n, e, t = {}) {
  const { from: i, to: r, empty: s } = n.selection, o = e ? Bt(e, n.schema) : null, a = [];
  n.doc.nodesBetween(i, r, (u, f) => {
    if (u.isText) return;
    const h = Math.max(i, f), p = Math.min(r, f + u.nodeSize);
    a.push({ node: u, from: h, to: p });
  });
  const l = r - i, d = a.filter((u) => o ? o.name === u.node.type.name : !0).filter((u) => ko(u.node.attrs, t, { strict: !1 }));
  return s ? !!d.length : d.reduce((u, f) => u + f.to - f.from, 0) >= l;
}
const yy = (n, e = {}) => ({ state: t, dispatch: i }) => ws(t, Bt(n, t.schema), e) ? wp(t, i) : !1, by = () => ({ state: n, dispatch: e }) => Xd(n, e), vy = (n) => ({ state: e, dispatch: t }) => {
  const i = Bt(n, e.schema);
  return _p(i)(e, t);
}, ky = () => ({ state: n, dispatch: e }) => Gd(n, e);
function Io(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Vc(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((i, r) => (t.includes(r) || (i[r] = n[r]), i), {});
}
const wy = (n, e) => ({ tr: t, state: i, dispatch: r }) => {
  let s = null, o = null;
  const a = Io(typeof n == "string" ? n : n.name, i.schema);
  if (!a) return !1;
  a === "node" && (s = Bt(n, i.schema)), a === "mark" && (o = ui(n, i.schema));
  let l = !1;
  return t.selection.ranges.forEach((d) => {
    i.doc.nodesBetween(d.$from.pos, d.$to.pos, (u, f) => {
      s && s === u.type && (l = !0, r && t.setNodeMarkup(f, void 0, Vc(u.attrs, e))), o && u.marks.length && u.marks.forEach((h) => {
        o === h.type && (l = !0, r && t.addMark(f, f + u.nodeSize, o.create(Vc(h.attrs, e))));
      });
    });
  }), l;
}, xy = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Sy = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new yn(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Cy = () => ({ state: n, dispatch: e }) => qd(n, e), My = () => ({ state: n, dispatch: e }) => Jd(n, e), Ey = () => ({ state: n, dispatch: e }) => Mp(n, e), Ny = () => ({ state: n, dispatch: e }) => Tp(n, e), Ty = () => ({ state: n, dispatch: e }) => Np(n, e);
function Ra(n, e, t = {}, i = {}) {
  return Dr(n, e, { slice: !1, parseOptions: t, errorOnInvalidContent: i.errorOnInvalidContent });
}
const Oy = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: i = {} } = {}) => ({ editor: r, tr: s, dispatch: o, commands: a }) => {
  const { doc: l } = s;
  if (i.preserveWhitespace !== "full") {
    const d = Ra(n, r.schema, i, { errorOnInvalidContent: e ?? r.options.enableContentCheck });
    if (o) {
      const u = qu(d) ? d.content : [d];
      s.replaceWith(0, l.content.size, u).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return o && s.setMeta("preventUpdate", !t), a.insertContentAt({ from: 0, to: l.content.size }, n, { parseOptions: i, errorOnInvalidContent: e ?? r.options.enableContentCheck });
};
function Yu(n, e) {
  const t = ui(e, n.schema), { from: i, to: r, empty: s } = n.selection, o = [];
  s ? (n.storedMarks && o.push(...n.storedMarks), o.push(...n.selection.$head.marks())) : n.doc.nodesBetween(i, r, (l) => {
    o.push(...l.marks);
  });
  const a = o.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function Ay(n, e) {
  const t = new Bd(n);
  return e.forEach((i) => {
    i.steps.forEach((r) => {
      t.step(r);
    });
  }), t;
}
function o1(n, e, t) {
  const i = [];
  return n.nodesBetween(e.from, e.to, (r, s) => {
    t(r) && i.push({ node: r, pos: s });
  }), i;
}
function Dy(n, e) {
  for (let t = n.depth; t > 0; t -= 1) {
    const i = n.node(t);
    if (e(i)) return { pos: t > 0 ? n.before(t) : 0, start: n.start(t), depth: t, node: i };
  }
}
function _o(n) {
  return (e) => Dy(e.$from, n);
}
function Y(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Y(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({ ...t, parent: n.parent ? Y(n.parent, e, t) : null }) : n.config[e];
}
function rl(n) {
  return n.map((e) => {
    const t = Y(e, "addExtensions", { name: e.name, options: e.options, storage: e.storage });
    return t ? [e, ...rl(t())] : e;
  }).flat(10);
}
function sl(n, e) {
  const t = nr.fromSchema(e).serializeFragment(n), i = document.implementation.createHTMLDocument().createElement("div");
  return i.appendChild(t), i.innerHTML;
}
function Xu(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of n) {
    var i;
    const s = (i = t.get(r.type)) !== null && i !== void 0 ? i : /* @__PURE__ */ new Map();
    s.set(r.name, r), t.set(r.type, s);
  }
  return [...Object.values(e.nodes), ...Object.values(e.marks)].flatMap((r) => {
    var s;
    return Object.entries((s = r.spec.attrs) !== null && s !== void 0 ? s : {}).map(([o, a]) => {
      var l;
      const d = (l = t.get(r.name)) === null || l === void 0 ? void 0 : l.get(o), u = Object.hasOwn(a, "default");
      return { type: r.name, name: o, attribute: { rendered: !0, renderHTML: null, parseHTML: null, keepOnSplit: !0, ...d == null ? void 0 : d.attribute, default: a.default, isRequired: !u, validate: a.validate } };
    });
  });
}
const Iy = { content: "string", marks: "string", group: "string", inline: "boolean", atom: "boolean", selectable: "boolean", draggable: "boolean", code: "boolean", whitespace: ["pre", "normal"], definingAsContext: "boolean", definingForContent: "boolean", defining: "boolean", isolating: "boolean", linebreakReplacement: "boolean" }, _y = { inclusive: "boolean", excludes: "string", group: "string", spanning: "boolean", code: "boolean" };
function Ry(n, e, t) {
  return Object.fromEntries(Object.entries(e).flatMap(([i, r]) => {
    const s = n[i];
    if (s === void 0) return [];
    if (!(typeof r == "string" ? typeof s === r : typeof s == "string" && r.includes(s))) throw new RangeError(`Invalid schemaSpec field '${t}.${i}'`);
    return [[i, s]];
  }));
}
function jc(n, e, t, i) {
  return { ...Object.fromEntries(Object.entries(e).filter(([r]) => r !== "attrs" && !Object.hasOwn(i, r))), ...Ry(t, i, n), attrs: t.attrs };
}
function Wc(n, e, t) {
  for (const i of Object.keys(e)) if (!Object.hasOwn(n, i)) throw new RangeError(`schemaSpec requires a local ${t} extension named '${i}'`);
  for (const i of Object.keys(n)) if (!Object.hasOwn(e, i)) throw new RangeError(`Local ${t} extension '${i}' is not in schemaSpec`);
}
function Py(n, e) {
  Wc(n.nodes, e.nodes, "node"), Wc(n.marks, e.marks, "mark");
  let t = e.spec.nodes, i = e.spec.marks;
  return e.spec.nodes.forEach((r, s) => {
    t = t.update(r, jc(r, n.nodes[r], s, Iy));
  }), e.spec.marks.forEach((r, s) => {
    i = i.update(r, jc(r, n.marks[r], s, _y));
  }), { topNode: e.topNodeType.name, nodes: t, marks: i };
}
function $u(n) {
  const e = n.filter((t, i) => n.indexOf(t) !== i);
  return Array.from(new Set(e));
}
function Ir(n) {
  return { baseExtensions: n.filter((e) => e.type === "extension"), nodeExtensions: n.filter((e) => e.type === "node"), markExtensions: n.filter((e) => e.type === "mark") };
}
function ol(n) {
  const e = [], { nodeExtensions: t, markExtensions: i } = Ir(n), r = [...t, ...i], s = { default: null, validate: void 0, rendered: !0, renderHTML: null, parseHTML: null, keepOnSplit: !0, isRequired: !1 }, o = t.filter((d) => d.name !== "text").map((d) => d.name), a = i.map((d) => d.name), l = [...o, ...a];
  return n.forEach((d) => {
    const u = Y(d, "addGlobalAttributes", { name: d.name, options: d.options, storage: d.storage, extensions: r });
    u && u().forEach((f) => {
      let h;
      Array.isArray(f.types) ? h = f.types : f.types === "*" ? h = l : f.types === "nodes" ? h = o : f.types === "marks" ? h = a : h = [], h.forEach((p) => {
        Object.entries(f.attributes).forEach(([m, b]) => {
          e.push({ type: p, name: m, attribute: { ...s, ...b } });
        });
      });
    });
  }), r.forEach((d) => {
    const u = Y(d, "addAttributes", { name: d.name, options: d.options, storage: d.storage });
    if (!u) return;
    const f = u();
    Object.entries(f).forEach(([h, p]) => {
      const m = { ...s, ...p };
      typeof (m == null ? void 0 : m.default) == "function" && (m.default = m.default()), m != null && m.isRequired && (m == null ? void 0 : m.default) === void 0 && delete m.default, e.push({ type: d.name, name: h, attribute: m });
    });
  }), e;
}
function Pa(n) {
  return typeof n == "function";
}
function Pe(n, e = void 0, ...t) {
  return Pa(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function By(n = {}) {
  return Object.keys(n).length === 0 && n.constructor === Object;
}
function zy(n) {
  const e = [];
  let t = "", i = !1, r = !1, s = 0;
  const o = n.length;
  for (let a = 0; a < o; a += 1) {
    const l = n[a];
    if (l === "'" && !r) {
      i = !i, t += l;
      continue;
    }
    if (l === '"' && !i) {
      r = !r, t += l;
      continue;
    }
    if (!i && !r) {
      if (l === "(") {
        s += 1, t += l;
        continue;
      }
      if (l === ")" && s > 0) {
        s -= 1, t += l;
        continue;
      }
      if (l === ";" && s === 0) {
        e.push(t), t = "";
        continue;
      }
    }
    t += l;
  }
  return t && e.push(t), e;
}
function Uc(n) {
  const e = [], t = zy(n || ""), i = t.length;
  for (let r = 0; r < i; r += 1) {
    const s = t[r], o = s.indexOf(":");
    if (o === -1) continue;
    const a = s.slice(0, o).trim(), l = s.slice(o + 1).trim();
    a && l && e.push([a, l]);
  }
  return e;
}
function Ly(...n) {
  return n.filter((e) => !!e).reduce((e, t) => {
    const i = { ...e };
    return Object.entries(t).forEach(([r, s]) => {
      if (r === "__proto__") {
        Object.defineProperty(i, r, { configurable: !0, enumerable: !0, value: s, writable: !0 });
        return;
      }
      if (!i[r]) {
        i[r] = s;
        return;
      }
      if (r === "class") {
        const o = s ? String(s).split(" ") : [], a = i[r] ? i[r].split(" ") : [], l = o.filter((d) => !a.includes(d));
        i[r] = [...a, ...l].join(" ");
      } else if (r === "style") {
        const o = new Map([...Uc(i[r]), ...Uc(s)]);
        i[r] = Array.from(o.entries()).map(([a, l]) => `${a}: ${l}`).join("; ");
      } else i[r] = s;
    }), i;
  }, {});
}
function xo(n, e) {
  return e.filter((t) => t.type === n.type.name).filter((t) => t.attribute.rendered).map((t) => t.attribute.renderHTML ? t.attribute.renderHTML(n.attrs) || {} : { [t.name]: n.attrs[t.name] }).reduce((t, i) => Ly(t, i), {});
}
function Fy(n) {
  return typeof n != "string" ? n : n.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(n) : n === "true" ? !0 : n === "false" ? !1 : n;
}
function qc(n, e) {
  return "style" in n ? n : { ...n, getAttrs: (t) => {
    const i = n.getAttrs ? n.getAttrs(t) : n.attrs;
    if (i === !1) return !1;
    const r = e.reduce((s, o) => {
      const a = o.attribute.parseHTML ? o.attribute.parseHTML(t) : Fy(t.getAttribute(o.name));
      return a == null ? s : { ...s, [o.name]: a };
    }, {});
    return { ...i, ...r };
  } };
}
function Kc(n) {
  return Object.fromEntries(Object.entries(n).filter(([e, t]) => e === "attrs" && By(t) ? !1 : t != null));
}
function Hc(n) {
  var e, t;
  const i = {};
  return !(!(n == null || (e = n.attribute) === null || e === void 0) && e.isRequired) && "default" in ((n == null ? void 0 : n.attribute) || {}) && (i.default = n.attribute.default), (n == null || (t = n.attribute) === null || t === void 0 ? void 0 : t.validate) !== void 0 && (i.validate = n.attribute.validate), [n.name, i];
}
function Jc(n, e, t = ol(n)) {
  var i;
  const { nodeExtensions: r, markExtensions: s } = Ir(n);
  return { topNode: (i = r.find((o) => Y(o, "topNode"))) === null || i === void 0 ? void 0 : i.name, nodes: Object.fromEntries(r.map((o) => {
    const a = t.filter((p) => p.type === o.name), l = { name: o.name, options: o.options, storage: o.storage, editor: e }, d = Kc({ ...n.reduce((p, m) => {
      const b = Y(m, "extendNodeSchema", l);
      return { ...p, ...b ? b(o) : {} };
    }, {}), content: Pe(Y(o, "content", l)), marks: Pe(Y(o, "marks", l)), group: Pe(Y(o, "group", l)), inline: Pe(Y(o, "inline", l)), atom: Pe(Y(o, "atom", l)), selectable: Pe(Y(o, "selectable", l)), draggable: Pe(Y(o, "draggable", l)), code: Pe(Y(o, "code", l)), whitespace: Pe(Y(o, "whitespace", l)), linebreakReplacement: Pe(Y(o, "linebreakReplacement", l)), defining: Pe(Y(o, "defining", l)), isolating: Pe(Y(o, "isolating", l)), attrs: Object.fromEntries(a.map(Hc)) }), u = Pe(Y(o, "parseHTML", l));
    u && (d.parseDOM = u.map((p) => qc(p, a)));
    const f = Y(o, "renderHTML", l);
    f && (d.toDOM = (p) => f({ node: p, HTMLAttributes: xo(p, a) }));
    const h = Y(o, "renderText", l);
    return h && (d.toText = h), [o.name, d];
  })), marks: Object.fromEntries(s.map((o) => {
    const a = t.filter((h) => h.type === o.name), l = { name: o.name, options: o.options, storage: o.storage, editor: e }, d = Kc({ ...n.reduce((h, p) => {
      const m = Y(p, "extendMarkSchema", l);
      return { ...h, ...m ? m(o) : {} };
    }, {}), inclusive: Pe(Y(o, "inclusive", l)), excludes: Pe(Y(o, "excludes", l)), group: Pe(Y(o, "group", l)), spanning: Pe(Y(o, "spanning", l)), code: Pe(Y(o, "code", l)), attrs: Object.fromEntries(a.map(Hc)) }), u = Pe(Y(o, "parseHTML", l));
    u && (d.parseDOM = u.map((h) => qc(h, a)));
    const f = Y(o, "renderHTML", l);
    return f && (d.toDOM = (h) => f({ mark: h, HTMLAttributes: xo(h, a) })), [o.name, d];
  })) };
}
function Vy(n, e, t) {
  if (t === void 0) return new Zs(Jc(n, e));
  const i = $u(n.filter((o) => o.type !== "extension").map((o) => o.name));
  if (i.length) throw new RangeError(`Duplicate local schema types: ${i.join(", ")}`);
  const r = new Zs(t), s = Jc(n, e, Xu(ol(n), r));
  return new Zs(Py(s, r));
}
function us(n) {
  return n.sort((t, i) => {
    const r = Y(t, "priority") || 100, s = Y(i, "priority") || 100;
    return r > s ? -1 : r < s ? 1 : 0;
  });
}
function Qu(n) {
  const e = us(rl(n)), t = $u(e.map((i) => i.name));
  return t.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${t.map((i) => `'${i}'`).join(", ")}]. This can lead to issues.`), e;
}
function Zu(n, e, t) {
  const { from: i, to: r } = e, { blockSeparator: s = `

`, textSerializers: o = {} } = t || {};
  let a = "";
  return n.nodesBetween(i, r, (l, d, u, f) => {
    l.isBlock && d > i && (a += s);
    const h = o == null ? void 0 : o[l.type.name];
    if (h)
      return u && (a += h({ node: l, pos: d, parent: u, index: f, range: e })), !1;
    if (l.isText) {
      var p;
      a += l == null || (p = l.text) === null || p === void 0 ? void 0 : p.slice(Math.max(i, d) - d, r - d);
    }
  }), a;
}
function jy(n, e) {
  return Zu(n, { from: 0, to: n.content.size }, e);
}
function ef(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Wy(n, e) {
  const t = Bt(e, n.schema), { from: i, to: r } = n.selection, s = [];
  n.doc.nodesBetween(i, r, (a) => {
    s.push(a);
  });
  const o = s.reverse().find((a) => a.type.name === t.name);
  return o ? { ...o.attrs } : {};
}
function Uy(n, e) {
  const t = Io(typeof e == "string" ? e : e.name, n.schema);
  return t === "node" ? Wy(n, e) : t === "mark" ? Yu(n, e) : {};
}
function qy(n, e = JSON.stringify) {
  const t = {};
  return n.filter((i) => {
    const r = e(i);
    return Object.prototype.hasOwnProperty.call(t, r) ? !1 : t[r] = !0;
  });
}
function Ky(n) {
  const e = qy(n);
  return e.length === 1 ? e : e.filter((t, i) => !e.filter((r, s) => s !== i).some((r) => t.oldRange.from >= r.oldRange.from && t.oldRange.to <= r.oldRange.to && t.newRange.from >= r.newRange.from && t.newRange.to <= r.newRange.to));
}
function tf(n) {
  const { mapping: e, steps: t } = n, i = [], r = e.invert();
  return e.maps.forEach((s, o) => {
    const a = [];
    if (s.ranges.length)
      s.forEach((d, u) => {
        a.push({ from: d, to: u });
      });
    else {
      const { from: d, to: u } = t[o];
      if (d === void 0 || u === void 0) return;
      a.push({ from: d, to: u });
    }
    const l = e.slice(o);
    a.forEach(({ from: d, to: u }) => {
      const f = l.map(d, -1), h = l.map(u), p = r.map(f, -1), m = r.map(h);
      i.push({ oldRange: { from: p, to: m }, newRange: { from: f, to: h } });
    });
  }), Ky(i);
}
function nf(n, e, t) {
  const i = [];
  return n === e ? t.resolve(n).marks().forEach((r) => {
    const s = il(t.resolve(n), r.type);
    s && i.push({ mark: r, ...s });
  }) : t.nodesBetween(n, e, (r, s) => {
    !r || (r == null ? void 0 : r.nodeSize) === void 0 || i.push(...r.marks.map((o) => ({ from: s, to: s + r.nodeSize, mark: o })));
  }), i;
}
const a1 = (n, e, t, i = 20) => {
  const r = n.doc.resolve(t);
  let s = i, o = null;
  for (; s > 0 && o === null; ) {
    const a = r.node(s);
    (a == null ? void 0 : a.type.name) === e ? o = a : s -= 1;
  }
  return [o, s];
}, l1 = (n) => {
  const e = n.depth - 1;
  if (e < 0) return null;
  const t = n.index(e);
  return t === 0 ? null : n.node(e).child(t - 1);
};
function br(n, e) {
  return e.nodes[n] || e.marks[n] || null;
}
function io(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([i]) => {
    const r = n.find((s) => s.type === e && s.name === i);
    return r ? r.attribute.keepOnSplit : !1;
  }));
}
const Hy = (n, e = 500) => {
  let t = "";
  const i = n.parentOffset;
  return n.parent.nodesBetween(Math.max(0, i - e), i, (r, s, o, a) => {
    var l, d;
    const u = ((l = (d = r.type.spec).toText) === null || l === void 0 ? void 0 : l.call(d, { node: r, pos: s, parent: o, index: a })) || r.textContent || "%leaf%";
    t += r.isAtom && !r.isText ? u : u.slice(0, Math.max(0, i - s));
  }), t;
};
function Ba(n, e, t = {}) {
  const { empty: i, ranges: r } = n.selection, s = e ? ui(e, n.schema) : null;
  if (i) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => s ? s.name === u.type.name : !0).find((u) => ko(u.attrs, t, { strict: !1 }));
  let o = 0;
  const a = [];
  if (r.forEach(({ $from: u, $to: f }) => {
    const h = u.pos, p = f.pos;
    n.doc.nodesBetween(h, p, (m, b) => {
      if (s && m.inlineContent && !m.type.allowsMarkType(s)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(h, b), w = Math.min(p, b + m.nodeSize), I = w - v;
      o += I, a.push(...m.marks.map((R) => ({ mark: R, from: v, to: w })));
    });
  }), o === 0) return !1;
  const l = a.filter((u) => s ? s.name === u.mark.type.name : !0).filter((u) => ko(u.mark.attrs, t, { strict: !1 })).reduce((u, f) => u + f.to - f.from, 0), d = a.filter((u) => s ? u.mark.type !== s && u.mark.type.excludes(s) : !0).reduce((u, f) => u + f.to - f.from, 0);
  return (l > 0 ? l + d : l) >= o;
}
function Jy(n, e, t = {}) {
  if (!e) return ws(n, null, t) || Ba(n, null, t);
  const i = Io(e, n.schema);
  return i === "node" ? ws(n, e, t) : i === "mark" ? Ba(n, e, t) : !1;
}
const c1 = (n, e) => {
  const { $from: t, $to: i, $anchor: r } = n.selection;
  if (e) {
    const s = _o((a) => a.type.name === e)(n.selection);
    if (!s) return !1;
    const o = n.doc.resolve(s.pos + 1);
    return r.pos + 1 === o.end();
  }
  return !(i.parentOffset < i.parent.nodeSize - 2 || t.pos !== i.pos);
}, d1 = (n) => {
  const { $from: e, $to: t } = n.selection;
  return !(e.parentOffset > 0 || e.pos !== t.pos);
};
function Gc(n, e) {
  return Array.isArray(e) ? e.some((t) => (typeof t == "string" ? t : t.name) === n.name) : e;
}
function $r(n, e) {
  const { nodeExtensions: t } = Ir(e), i = t.find((s) => s.name === n);
  if (!i) return !1;
  const r = Pe(Y(i, "group", { name: i.name, options: i.options, storage: i.storage }));
  return typeof r != "string" ? !1 : r.split(" ").includes("list");
}
function al(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
  if (t) {
    if (n.type.name === "hardBreak") return !0;
    if (n.isText) {
      var i;
      return !/\S/.test((i = n.text) !== null && i !== void 0 ? i : "");
    }
  }
  if (n.isText) return !n.text;
  if (n.isAtom || n.isLeaf) return !1;
  if (n.content.childCount === 0) return !0;
  if (e) {
    let r = !0;
    return n.content.forEach((s) => {
      r !== !1 && (al(s, { ignoreWhitespace: t, checkChildren: e }) || (r = !1));
    }), r;
  }
  return !1;
}
function u1(n) {
  return n instanceof ie;
}
function Gy(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  return !(typeof e.apply != "function" || typeof e.getMap != "function" || typeof e.invert != "function" || typeof e.map != "function" || typeof e.merge != "function" || typeof e.toJSON != "function");
}
function Yy(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  if (!Gy(e)) return !1;
  const t = e.toJSON();
  return !(t === null || typeof t != "object" || t.stepType !== "replace");
}
var rf = class sf {
  constructor(e) {
    this.position = e;
  }
  static fromJSON(e) {
    return new sf(e.position);
  }
  toJSON() {
    return { position: this.position };
  }
};
function Xy(n, e) {
  const t = e.mapping.mapResult(n.position);
  return { position: new rf(t.pos), mapResult: t };
}
function $y(n) {
  return new rf(n);
}
function Qy(n, e, t) {
  const { selection: i } = e;
  let r = null;
  if (ju(i) && (r = i.$cursor), r) {
    var s;
    const a = (s = n.storedMarks) !== null && s !== void 0 ? s : r.marks();
    return r.parent.type.allowsMarkType(t) && (!!t.isInSet(a) || !a.some((l) => l.type.excludes(t)));
  }
  const { ranges: o } = i;
  return o.some(({ $from: a, $to: l }) => {
    let d = a.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(a.pos, l.pos, (u, f, h) => {
      if (d) return !1;
      if (u.isInline) {
        const p = !h || h.type.allowsMarkType(t), m = !!t.isInSet(u.marks) || !u.marks.some((b) => b.type.excludes(t));
        d = p && m;
      }
      return !d;
    }), d;
  });
}
const Zy = (n, e = {}) => ({ tr: t, state: i, dispatch: r }) => {
  const { selection: s } = t, { empty: o, ranges: a } = s, l = ui(n, i.schema);
  if (r)
    if (o) {
      const d = Yu(i, l);
      t.addStoredMark(l.create({ ...d, ...e }));
    } else a.forEach((d) => {
      const u = d.$from.pos, f = d.$to.pos;
      i.doc.nodesBetween(u, f, (h, p) => {
        const m = Math.max(p, u), b = Math.min(p + h.nodeSize, f);
        h.marks.find((v) => v.type === l) ? h.marks.forEach((v) => {
          l === v.type && t.addMark(m, b, l.create({ ...v.attrs, ...e }));
        }) : t.addMark(m, b, l.create(e));
      });
    });
  return Qy(i, t, l);
}, eb = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), tb = (n, e = {}) => ({ state: t, dispatch: i, chain: r }) => {
  const s = Bt(n, t.schema);
  let o;
  return t.selection.$anchor.sameParent(t.selection.$head) && (o = t.selection.$anchor.parent.attrs), s.isTextblock ? r().command(({ commands: a }) => rc(s, { ...o, ...e })(t) ? !0 : a.clearNodes()).command(({ state: a }) => rc(s, { ...o, ...e })(a, i)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, nb = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: i } = e, r = Ui(n, 0, i.content.size), s = ie.create(i, r);
    e.setSelection(s);
  }
  return !0;
}, ib = (n, e) => ({ tr: t, state: i, dispatch: r }) => {
  const { selection: s } = i;
  let o, a;
  return typeof e == "number" ? (o = e, a = e) : e && "from" in e && "to" in e ? (o = e.from, a = e.to) : (o = s.from, a = s.to), r && t.doc.nodesBetween(o, a, (l, d) => {
    l.isText || t.setNodeMarkup(d, void 0, { ...l.attrs, dir: n });
  }), !0;
}, rb = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: i } = e, { from: r, to: s } = typeof n == "number" ? { from: n, to: n } : n, o = ae.atStart(i).from, a = ae.atEnd(i).to, l = Ui(r, o, a), d = Ui(s, o, a), u = ae.create(i, l, d);
    e.setSelection(u);
  }
  return !0;
}, sb = (n) => ({ state: e, dispatch: t }) => {
  const i = Bt(n, e.schema);
  return Bp(i)(e, t);
};
function Yc(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const i = t.filter((r) => e == null ? void 0 : e.includes(r.type.name));
    n.tr.ensureMarks(i);
  }
}
const ob = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: i, editor: r }) => {
  const { selection: s, doc: o } = e, { $from: a, $to: l } = s, d = r.extensionManager.attributes, u = io(d, a.node().type.name, a.node().attrs);
  if (s instanceof ie && s.node.isBlock)
    return !a.parentOffset || !ci(o, a.pos) ? !1 : (i && (n && Yc(t, r.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const f = l.parentOffset === l.parent.content.size, h = a.depth === 0 ? void 0 : Hu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let p = f && h ? [{ type: h, attrs: u }] : void 0;
  const m = s instanceof ae && !s.empty ? oi.create({ doc: e.doc, selection: s }).tr.deleteSelection() : null, b = m ? m.doc : e.doc, v = m ? m.mapping.map(a.pos) : a.pos;
  let w = ci(b, v, 1, p);
  if (!p && !w && ci(b, v, 1, h ? [{ type: h }] : void 0) && (w = !0, p = h ? [{ type: h, attrs: u }] : void 0), i) {
    if (w) {
      const I = e.steps.length;
      if (s instanceof ae && e.deleteSelection(), e.split(e.mapping.slice(I).map(a.pos), 1, p), h && !f && !a.parentOffset && a.parent.type !== h) {
        const R = e.mapping.slice(I).map(a.before()), j = e.doc.resolve(R);
        a.node(-1).canReplaceWith(j.index(), j.index() + 1, h) && e.setNodeMarkup(e.mapping.slice(I).map(a.before()), h);
      }
    }
    n && Yc(t, r.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return w;
}, ab = (n, e = {}) => ({ tr: t, state: i, dispatch: r, editor: s }) => {
  const o = Bt(n, i.schema), { $from: a, $to: l } = i.selection, d = i.selection.node;
  if (d && d.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== o) return !1;
  const f = s.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== o || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (r) {
      var h;
      let j = N.empty;
      const ce = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let X = a.depth - ce; X >= a.depth - 3; X -= 1) j = N.from(a.node(X).copy(j));
      const pe = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, K = { ...io(f, a.node().type.name, a.node().attrs), ...e }, F = ((h = o.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(K)) || void 0;
      j = j.append(N.from(o.createAndFill(null, F) || void 0));
      const G = a.before(a.depth - (ce - 1));
      t.replace(G, a.after(-pe), new U(j, 4 - ce, 0));
      let de = -1;
      t.doc.nodesBetween(G, t.doc.content.size, (X, oe) => {
        if (de > -1) return !1;
        X.isTextblock && X.content.size === 0 && (de = oe + 1);
      }), de > -1 && t.setSelection(ae.near(t.doc.resolve(de))), t.scrollIntoView();
    }
    return !0;
  }
  const p = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = { ...io(f, u.type.name, u.attrs), ...e }, b = { ...io(f, a.node().type.name, a.node().attrs), ...e }, v = a.parentOffset === 0 && a.index(-1) === 0, w = a.before(-1);
  t.delete(a.pos, l.pos);
  const I = v ? u.attrs : m, R = p ? [{ type: o, attrs: I }, { type: p, attrs: b }] : [{ type: o, attrs: I }];
  if (!ci(t.doc, a.pos, 2)) return !1;
  if (r) {
    const { selection: j, storedMarks: ce } = i, { splittableMarks: pe } = s.extensionManager, K = ce || j.$to.parentOffset && j.$from.marks();
    if (t.split(a.pos, 2, R).scrollIntoView(), v && t.setNodeMarkup(w, void 0, m), !K || !r) return !0;
    const F = K.filter((G) => pe.includes(G.type.name));
    t.ensureMarks(F);
  }
  return !0;
};
function of(n, e, t) {
  if (!n.validContent(e)) return null;
  try {
    return n.create(t, e);
  } catch {
    return null;
  }
}
function ll(n, e) {
  if (n.pendingContent.length === 0) return !0;
  const t = of(e, N.from(n.pendingContent));
  return t ? (n.items.push(t), n.pendingContent = [], !0) : !1;
}
function lb(n, e, t) {
  return t.validContent(N.from([...e.pendingContent, n])) ? (e.pendingContent.push(n), !0) : !ll(e, t) || !t.validContent(N.from(n)) ? !1 : (e.pendingContent.push(n), !0);
}
function cb(n, e, t, i) {
  const r = i(n, t);
  if (!r) return !1;
  const s = of(t.listType, N.from(r), n.attrs);
  return s ? t.itemType.validContent(N.from([...e.pendingContent, s])) ? (e.pendingContent.push(s), !0) : ll(e, t.itemType) ? (e.items.push(...r), !0) : !1 : !1;
}
function db(n, e, t) {
  const i = { items: [], pendingContent: [] };
  for (let r = 0; r < n.childCount; r += 1) {
    const s = n.child(r);
    if (!(e.isListNode(s) ? cb(s, i, e, t) : lb(s, i, e.itemType))) return null;
  }
  return ll(i, e.itemType) ? i.items : null;
}
function af(n, e) {
  const t = [];
  for (let i = 0; i < n.childCount; i += 1) {
    const r = db(n.child(i), e, af);
    if (!r) return null;
    t.push(...r);
  }
  return t;
}
function Xc(n, e) {
  let t = null;
  return n.descendants((i, r) => i !== e ? !0 : (t = r, !1)), t;
}
function $c(n) {
  return !n || n === "1" ? null : n;
}
function lf(n, e) {
  return $c(n) === $c(e);
}
const Ys = (n, e) => {
  const t = _o((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const i = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (i === void 0) return !0;
  const r = n.doc.nodeAt(i);
  return !(t.node.type === (r == null ? void 0 : r.type) && Di(n.doc, t.pos)) || !lf(t.node.attrs.type, r == null ? void 0 : r.attrs.type) || n.join(t.pos), !0;
}, Xs = (n, e) => {
  const t = _o((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const i = n.doc.resolve(t.start).after(t.depth);
  if (i === void 0) return !0;
  const r = n.doc.nodeAt(i);
  return !(t.node.type === (r == null ? void 0 : r.type) && Di(n.doc, i)) || !lf(t.node.attrs.type, r == null ? void 0 : r.attrs.type) || n.join(i), !0;
};
function ub(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const i = e.resolve(1), r = e.resolve(t.nodeSize - 1);
  return ae.between(i, r);
}
const fb = (n, e, t, i = {}) => ({ editor: r, tr: s, state: o, dispatch: a, chain: l, commands: d, can: u }) => {
  const { extensions: f, splittableMarks: h } = r.extensionManager, p = Bt(n, o.schema), m = Bt(e, o.schema), { selection: b, storedMarks: v } = o, { $from: w, $to: I } = b, R = w.blockRange(I), j = v || b.$to.parentOffset && b.$from.marks();
  if (!R) return !1;
  const ce = _o((qe) => $r(qe.type.name, f))(b), pe = b.from === 0 && b.to === o.doc.content.size, K = o.doc.content.content, F = K.length === 1 ? K[0] : null, G = pe && F && $r(F.type.name, f) ? { node: F, pos: 0 } : null, de = ce ?? G, X = !!ce && R.depth >= 1 && R.depth - ce.depth <= 1, oe = !!G;
  if ((X || oe) && de) {
    if (de.node.type === p)
      return pe && oe ? l().command(({ tr: qe, dispatch: le }) => {
        const Ie = ub(qe);
        return Ie ? (qe.setSelection(Ie), le && le(qe), !0) : !1;
      }).liftListItem(m).run() : d.liftListItem(m);
    if ($r(de.node.type.name, f) && p.validContent(de.node.content)) return l().command(() => (s.setNodeMarkup(de.pos, p), !0)).command(() => Ys(s, p)).command(() => Xs(s, p)).run();
    if ($r(de.node.type.name, f)) {
      var Xe;
      const qe = (Xe = de.node.firstChild) === null || Xe === void 0 ? void 0 : Xe.type;
      if (qe && qe !== m) {
        const le = af(de.node, { listType: p, itemType: m, isListNode: (P) => $r(P.type.name, f) }), Ie = le ? N.from(le) : null;
        return !Ie || !p.validContent(Ie) ? !1 : l().command(() => {
          const { $anchor: P, $head: $ } = s.selection, ge = P.parent, rt = $.parent, ct = P.parentOffset, st = $.parentOffset;
          let ue;
          try {
            ue = p.create(i, Ie);
          } catch {
            return !1;
          }
          if (s.replaceWith(de.pos, de.pos + de.node.nodeSize, ue), ge.inlineContent && rt.inlineContent) {
            const Oe = Xc(ue, ge), yt = Xc(ue, rt);
            if (Oe !== null && yt !== null) {
              const dt = de.pos + Oe + 2 + ct, $t = de.pos + yt + 2 + st;
              s.setSelection(ae.create(s.doc, dt, $t));
            }
          }
          return !0;
        }).command(() => Ys(s, p)).command(() => Xs(s, p)).run();
      }
    }
  }
  return !t || !j || !a ? l().command(() => u().wrapInList(p, i) ? !0 : d.clearNodes()).wrapInList(p, i).command(() => Ys(s, p)).command(() => Xs(s, p)).run() : l().command(() => {
    const qe = u().wrapInList(p, i), le = j.filter((Ie) => h.includes(Ie.type.name));
    return s.ensureMarks(le), qe ? !0 : d.clearNodes();
  }).wrapInList(p, i).command(() => Ys(s, p)).command(() => Xs(s, p)).run();
}, hb = (n, e = {}, t = {}) => ({ state: i, commands: r }) => {
  const { extendEmptyMarkRange: s = !1 } = t, o = ui(n, i.schema);
  return Ba(i, o, e) ? r.unsetMark(o, { extendEmptyMarkRange: s }) : r.setMark(o, e);
}, pb = (n, e, t = {}) => ({ state: i, commands: r }) => {
  const s = Bt(n, i.schema), o = Bt(e, i.schema), a = ws(i, s, t);
  let l;
  return i.selection.$anchor.sameParent(i.selection.$head) && (l = i.selection.$anchor.parent.attrs), a ? r.setNode(o, l) : r.setNode(s, { ...l, ...t });
}, mb = (n, e = {}) => ({ state: t, commands: i }) => {
  const r = Bt(n, t.schema);
  return ws(t, r, e) ? i.lift(r) : i.wrapIn(r, e);
}, gb = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let i = 0; i < t.length; i += 1) {
    const r = t[i];
    let s;
    if (r.spec.isInputRules && (s = r.getState(n))) {
      if (e) {
        const o = n.tr, a = s.transform;
        for (let l = a.steps.length - 1; l >= 0; l -= 1) o.step(a.steps[l].invert(a.docs[l]));
        if (s.text) {
          const l = o.doc.resolve(s.from).marks();
          o.replaceWith(s.from, s.to, n.schema.text(s.text, l));
        } else o.delete(s.from, s.to);
      }
      return !0;
    }
  }
  return !1;
}, yb = (n = {}) => ({ tr: e, dispatch: t, editor: i }) => {
  const { ignoreClearable: r = !1 } = n, { selection: s } = e, { empty: o, ranges: a } = s;
  if (o) return !0;
  const { nonClearableMarks: l } = i.extensionManager;
  if (t) {
    const d = Object.values(i.schema.marks).filter((u) => r || !l.includes(u.name));
    a.forEach((u) => {
      for (const f of d) e.removeMark(u.$from.pos, u.$to.pos, f);
    });
  }
  return !0;
}, bb = (n, e = {}) => ({ tr: t, state: i, dispatch: r }) => {
  const { extendEmptyMarkRange: s = !1 } = e, { selection: o } = t, a = ui(n, i.schema), { $from: l, empty: d, ranges: u } = o;
  if (!r) return !0;
  if (d && s) {
    var f;
    let { from: h, to: p } = o;
    const m = il(l, a, (f = l.marks().find((b) => b.type === a)) === null || f === void 0 ? void 0 : f.attrs);
    m && (h = m.from, p = m.to), t.removeMark(h, p, a);
  } else u.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, vb = (n) => ({ tr: e, state: t, dispatch: i }) => {
  const { selection: r } = t;
  let s, o;
  return typeof n == "number" ? (s = n, o = n) : n && "from" in n && "to" in n ? (s = n.from, o = n.to) : (s = r.from, o = r.to), i && e.doc.nodesBetween(s, o, (a, l) => {
    if (a.isText) return;
    const d = { ...a.attrs };
    delete d.dir, e.setNodeMarkup(l, void 0, d);
  }), !0;
}, kb = (n, e = {}) => ({ tr: t, state: i, dispatch: r }) => {
  let s = null, o = null;
  const a = Io(typeof n == "string" ? n : n.name, i.schema);
  if (!a) return !1;
  a === "node" && (s = Bt(n, i.schema)), a === "mark" && (o = ui(n, i.schema));
  let l = !1;
  return t.selection.ranges.forEach((d) => {
    const u = d.$from.pos, f = d.$to.pos;
    let h, p, m, b;
    t.selection.empty ? i.doc.nodesBetween(u, f, (v, w) => {
      s && s === v.type && (l = !0, m = Math.max(w, u), b = Math.min(w + v.nodeSize, f), h = w, p = v);
    }) : i.doc.nodesBetween(u, f, (v, w) => {
      w < u && s && s === v.type && (l = !0, m = Math.max(w, u), b = Math.min(w + v.nodeSize, f), h = w, p = v), w >= u && w <= f && (s && s === v.type && (l = !0, r && t.setNodeMarkup(w, void 0, { ...v.attrs, ...e })), o && v.marks.length && v.marks.forEach((I) => {
        if (o === I.type && (l = !0, r)) {
          const R = Math.max(w, u), j = Math.min(w + v.nodeSize, f);
          t.addMark(R, j, o.create({ ...I.attrs, ...e }));
        }
      }));
    }), p && (h !== void 0 && r && t.setNodeMarkup(h, void 0, { ...p.attrs, ...e }), o && p.marks.length && p.marks.forEach((v) => {
      o === v.type && r && t.addMark(m, b, o.create({ ...v.attrs, ...e }));
    }));
  }), l;
}, Sr = new Vn("__tiptap_decorations__"), wb = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Sr, { type: "force", name: n }), !0), xb = (n, e = {}) => ({ state: t, dispatch: i }) => {
  const r = Bt(n, t.schema);
  return Op(r, e)(t, i);
}, Sb = (n, e = {}) => ({ state: t, dispatch: i }) => {
  const r = Bt(n, t.schema);
  return Ap(r, e)(t, i);
};
var Cb = gp({ blur: () => Fg, clearContent: () => Vg, clearNodes: () => jg, command: () => Wg, createParagraphNear: () => Ug, cut: () => qg, deleteCurrentNode: () => Kg, deleteNode: () => Hg, deleteRange: () => Jg, deleteSelection: () => Xg, enter: () => $g, exitCode: () => Qg, extendMarkRange: () => Zg, first: () => ey, focus: () => ny, forEach: () => iy, insertContent: () => ry, insertContentAt: () => sy, insertDefaultBlock: () => oy, joinBackward: () => cy, joinDown: () => ly, joinForward: () => dy, joinItemBackward: () => uy, joinItemForward: () => fy, joinTextblockBackward: () => hy, joinTextblockForward: () => py, joinUp: () => ay, keyboardShortcut: () => gy, lift: () => yy, liftEmptyBlock: () => by, liftListItem: () => vy, newlineInCode: () => ky, resetAttributes: () => wy, scrollIntoView: () => xy, selectAll: () => Sy, selectNodeBackward: () => Cy, selectNodeForward: () => My, selectParentNode: () => Ey, selectTextblockEnd: () => Ny, selectTextblockStart: () => Ty, setContent: () => Oy, setMark: () => Zy, setMeta: () => eb, setNode: () => tb, setNodeSelection: () => nb, setTextDirection: () => ib, setTextSelection: () => rb, sinkListItem: () => sb, splitBlock: () => ob, splitListItem: () => ab, toggleList: () => fb, toggleMark: () => hb, toggleNode: () => pb, toggleWrap: () => mb, undoInputRule: () => gb, unsetAllMarks: () => yb, unsetMark: () => bb, unsetTextDirection: () => vb, updateAttributes: () => kb, updateDecorations: () => wb, wrapIn: () => xb, wrapInList: () => Sb });
const Cr = /* @__PURE__ */ new WeakMap();
function Mb(n, e) {
  var t;
  Cr.set(n, ((t = Cr.get(n)) !== null && t !== void 0 ? t : 0) + 1);
  try {
    return e();
  } finally {
    var i;
    const r = ((i = Cr.get(n)) !== null && i !== void 0 ? i : 1) - 1;
    r > 0 ? Cr.set(n, r) : Cr.delete(n);
  }
}
function Eb(n) {
  return Cr.has(n);
}
var Nb = class {
  constructor() {
    this.callbacks = {};
  }
  on(n, e) {
    return this.callbacks[n] || (this.callbacks[n] = []), this.callbacks[n].push(e), this;
  }
  emit(n, ...e) {
    const t = this.callbacks[n];
    return t && t.forEach((i) => i.apply(this, e)), this;
  }
  off(n, e) {
    const t = this.callbacks[n];
    return t && (e ? this.callbacks[n] = t.filter((i) => i !== e) : delete this.callbacks[n]), this;
  }
  once(n, e) {
    const t = (...i) => {
      this.off(n, t), e.apply(this, i);
    };
    return this.on(n, t);
  }
  removeAllListeners() {
    this.callbacks = {};
  }
};
const cf = typeof process < "u" && process.env.NODE_ENV !== "production";
function Tb(n) {
  return n.kind === "widget";
}
function df(n, e) {
  const t = [], i = /* @__PURE__ */ new Set();
  for (const r of n)
    r.kind === "widget" && Tb(r) && i.add(r.key), t.push(r.toPMDecoration(e));
  return { decorations: t, widgetKeys: i };
}
function Ob(n, e, t) {
  const { decorations: i, widgetKeys: r } = df(e, t);
  return { set: it.create(n, i), widgetKeys: r };
}
function uf({ position: n, from: e, to: t, docSize: i }) {
  return n < e ? !1 : n < t ? !0 : n === t && t === i;
}
function Ab({ decorations: n, from: e, to: t, docSize: i, extensionName: r, warnedExtensions: s }) {
  return n.filter((o) => uf({ position: o.anchor, from: e, to: t, docSize: i }) ? !0 : (o.anchor === t || s.has(r) || (s.add(r), console.warn(`[tiptap warn]: Extension "${r}" returned a decoration outside the requested range [${e}, ${t}). It was ignored.`)), !1));
}
function ff(n) {
  var e;
  const t = (e = n.spec) === null || e === void 0 ? void 0 : e.key;
  return typeof t == "string" ? t : void 0;
}
function Db(n) {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  for (const o of n.find()) {
    var i, r, s;
    const a = ff(o);
    if (!a) continue;
    const l = (i = o.spec.extensionName) !== null && i !== void 0 ? i : "unknown", d = (r = e.get(a)) !== null && r !== void 0 ? r : /* @__PURE__ */ new Set();
    d.add(l), e.set(a, d), t.set(a, ((s = t.get(a)) !== null && s !== void 0 ? s : 0) + 1);
  }
  return Array.from(e, ([o, a]) => ({ key: o, extensions: a })).filter(({ key: o }) => {
    var a;
    return ((a = t.get(o)) !== null && a !== void 0 ? a : 0) > 1;
  });
}
function hf(n) {
  return n.jsonID === "attr";
}
function Ib(n) {
  let e = !1;
  if (n.getMap().forEach(() => {
    e = !0;
  }), e || hf(n)) return !0;
  const t = n;
  return typeof t.from == "number" && typeof t.to == "number";
}
function _b(n, e) {
  let t = null, i = 0, r = 0;
  for (let s = 0; s < n.childCount && !(r > e.to); s += 1) {
    const o = r + n.child(s).nodeSize;
    o >= e.from && (t === null && (t = r), i = o), r = o;
  }
  return t === null ? null : { from: t, to: i };
}
function Rb(n, e) {
  if (n.steps.some((s) => !Ib(s))) return { type: "full" };
  const t = tf(n).map(({ newRange: s }) => s);
  n.steps.forEach((s, o) => {
    if (!hf(s)) return;
    const a = n.mapping.slice(o);
    t.push({ from: a.map(s.pos, -1), to: a.map(s.pos + 1) });
  });
  const i = [];
  for (const s of t) {
    const o = _b(e, s);
    o && i.push(o);
  }
  i.sort((s, o) => s.from - o.from);
  const r = [];
  for (const s of i) {
    const o = r[r.length - 1];
    o && s.from <= o.to ? o.to = Math.max(o.to, s.to) : r.push({ ...s });
  }
  return { type: "ranges", ranges: r };
}
function pf(n, e, t, i) {
  return n.map(e, t, { onRemove: (r) => {
    const s = r == null ? void 0 : r.key;
    typeof s == "string" && i.delete(s);
  } });
}
function Pb(n, e, t) {
  var i, r;
  const s = (i = e.decorationSetsByExtension[n]) !== null && i !== void 0 ? i : it.empty, o = new Set((r = e.widgetKeysByExtension[n]) !== null && r !== void 0 ? r : []);
  return { set: pf(s, t.mapping, t.doc, o), widgetKeys: o };
}
function Qc(n, e) {
  const t = Object.values(e).flatMap((i) => i.find());
  return it.create(n, t);
}
function Zc(n) {
  const e = /* @__PURE__ */ new Set();
  for (const t of Object.values(n)) for (const i of t) e.add(i);
  return e;
}
function Bb(n, e) {
  var t;
  switch ((t = e.update) !== null && t !== void 0 ? t : "document") {
    case "document":
      if (e.createInRange) throw new Error(`[tiptap error]: Extension "${n}" provides createInRange() but does not use the "changedRanges" decoration update strategy.`);
      return;
    case "changedRanges":
      if (!e.createInRange) throw new Error(`[tiptap error]: Extension "${n}" uses the "changedRanges" decoration update strategy but does not provide createInRange().`);
      return;
    case "manual":
      if (e.createInRange) throw new Error(`[tiptap error]: Extension "${n}" uses the "manual" decoration update strategy, which is not compatible with createInRange(). createInRange() requires the "changedRanges" strategy.`);
      if (e.shouldUpdate) throw new Error(`[tiptap error]: Extension "${n}" cannot combine the "manual" decoration update strategy with shouldUpdate().`);
      return;
    default:
      throw new Error(`[tiptap error]: Extension "${n}" uses an unknown decoration update strategy. Expected "document", "changedRanges", or "manual".`);
  }
}
function zb(n, e, t) {
  return t ? !0 : n.update === "manual" ? !1 : n.shouldUpdate ? n.shouldUpdate(e) : e.tr.docChanged;
}
const Lb = /* @__PURE__ */ new Set();
var Fb = class {
  constructor(n) {
    this.warnedWidgetKeys = /* @__PURE__ */ new Set(), this.warnedOutOfRangeExtensions = /* @__PURE__ */ new Set(), this.handleBeforeTransaction = ({ nextState: e }) => {
      const t = Sr.getState(e);
      t && this.warnDuplicateWidgetKeys(t);
    }, this.editor = n.editor, this.entries = this.resolveEntries(n.entries), this.entries.forEach(({ name: e, spec: t }) => Bb(e, t)), this.plugin = this.entries.length > 0 ? this.createPlugin() : null, this.editor.on("beforeTransaction", this.handleBeforeTransaction);
  }
  destroy() {
    this.editor.off("beforeTransaction", this.handleBeforeTransaction);
  }
  liveWidgetKeys() {
    var n, e;
    return (n = (e = Sr.getState(this.editor.state)) === null || e === void 0 ? void 0 : e.widgetKeys) !== null && n !== void 0 ? n : Lb;
  }
  get mountedView() {
    return this.editor.isDestroyed ? null : this.editor.view;
  }
  resolveEntries(n) {
    const e = [];
    for (const { name: t, addDecorations: i } of n) {
      const r = i();
      r && e.push({ name: t, spec: r });
    }
    return e;
  }
  createPlugin() {
    const { editor: n, entries: e } = this;
    return new vn({ key: Sr, state: { init: (t, i) => {
      const r = {}, s = {};
      for (const { name: a, spec: l } of e) {
        const { set: d, widgetKeys: u } = this.buildFullSet(a, l, i);
        r[a] = d, s[a] = u;
      }
      const o = { decorationSetsByExtension: r, widgetKeysByExtension: s, mergedDecorationSet: this.buildMergedSet(i.doc, r), widgetKeys: Zc(s) };
      return this.warnDuplicateWidgetKeys(o), o;
    }, apply: (t, i, r, s) => {
      const o = t.getMeta(Sr), a = (o == null ? void 0 : o.type) === "force" && !o.name, l = (o == null ? void 0 : o.type) === "force" ? o.name : void 0, d = {}, u = {}, f = /* @__PURE__ */ new Set();
      return Mb(n, () => {
        for (const { name: h, spec: p } of e) {
          const m = a || l === h;
          if (zb(p, { editor: n, tr: t, oldState: r, newState: s }, m))
            if (p.update === "changedRanges" && t.docChanged && !m) {
              const b = this.applyChangedRangesRecompute(h, p, i, t, s);
              d[h] = b.set, u[h] = b.widgetKeys, f.add(h);
            } else {
              const { set: b, widgetKeys: v } = this.buildFullSet(h, p, s);
              d[h] = b, u[h] = v, f.add(h);
            }
          else {
            const b = Pb(h, i, t);
            d[h] = b.set, u[h] = b.widgetKeys;
          }
        }
      }), f.size === 0 && !t.docChanged ? i : { decorationSetsByExtension: d, widgetKeysByExtension: u, mergedDecorationSet: this.mergeAfterApply({ entries: e, previous: i, tr: t, decorationSetsByExtension: d, recomputedNames: f }), widgetKeys: Zc(u) };
    } }, props: { decorations(t) {
      var i, r;
      return (i = (r = Sr.getState(t)) === null || r === void 0 ? void 0 : r.mergedDecorationSet) !== null && i !== void 0 ? i : it.empty;
    } } });
  }
  applyChangedRangesRecompute(n, e, t, i, r) {
    const s = Rb(i, r.doc);
    return s.type === "full" ? this.buildFullSet(n, e, r) : this.rebuildRanges(n, e, t, i, r, s.ranges);
  }
  rebuildRanges(n, e, t, i, r, s) {
    var o, a;
    const l = (o = t.decorationSetsByExtension[n]) !== null && o !== void 0 ? o : it.empty, d = new Set((a = t.widgetKeysByExtension[n]) !== null && a !== void 0 ? a : []);
    let u = pf(l, i.mapping, i.doc, d);
    const f = r.doc.content.size;
    for (const { from: h, to: p } of s) {
      const m = u.find(h, p).filter((w) => uf({ position: w.from, from: h, to: p, docSize: f }));
      for (const w of m) {
        const I = ff(w);
        I && d.delete(I);
      }
      u = u.remove(m);
      const { decorations: b, widgetKeys: v } = df(Ab({ decorations: this.runCreate(n, "createInRange", () => e.createInRange({ editor: this.editor, state: r, view: this.mountedView, from: h, to: p })), from: h, to: p, docSize: f, extensionName: n, warnedExtensions: this.warnedOutOfRangeExtensions }), n);
      u = u.add(r.doc, b);
      for (const w of v) d.add(w);
    }
    return { set: u, widgetKeys: d };
  }
  buildFullSet(n, e, t) {
    const i = this.runCreate(n, "create", () => e.create({ editor: this.editor, state: t, view: this.mountedView }));
    return Ob(t.doc, i, n);
  }
  runCreate(n, e, t) {
    try {
      return t();
    } catch (i) {
      return console.error(`[tiptap error]: Extension "${n}" threw in \`addDecorations().${e}()\`. Its decorations were dropped for this update.`, i), [];
    }
  }
  warnDuplicateWidgetKeys(n) {
    if (!cf) return;
    if (n.widgetKeys.size === 0) {
      this.warnedWidgetKeys.clear();
      return;
    }
    const e = Db(n.mergedDecorationSet), t = new Set(e.map(({ key: i }) => i));
    for (const { key: i, extensions: r } of e) {
      if (this.warnedWidgetKeys.has(i)) continue;
      const s = Array.from(r).map((o) => `"${o}"`).join(", ");
      console.warn(`[tiptap warn]: Duplicate widget decoration key "${i}" in extension${r.size === 1 ? "" : "s"} ${s}. Widget decoration keys must be globally unique, otherwise ProseMirror misplaces the widget DOM. Use a stable, unique key (e.g. \`comment-\${id}\`).`);
    }
    this.warnedWidgetKeys = t;
  }
  buildMergedSet(n, e) {
    const t = Object.keys(e);
    return t.length === 1 ? e[t[0]] : Qc(n, e);
  }
  mergeAfterApply({ entries: n, previous: e, tr: t, decorationSetsByExtension: i, recomputedNames: r }) {
    return n.length === 1 ? i[n[0].name] : r.size === 0 ? e.mergedDecorationSet.map(t.mapping, t.doc) : Qc(t.doc, i);
  }
};
function f1(n, e) {
  const { selection: t } = n, { $from: i } = t;
  if (t instanceof ie) {
    const s = i.index();
    return i.parent.canReplaceWith(s, s + 1, e);
  }
  let r = i.depth;
  for (; r >= 0; ) {
    const s = i.index(r);
    if (i.node(r).contentMatchAt(s).matchType(e)) return !0;
    r -= 1;
  }
  return !1;
}
function Vb(n, e, t) {
  const i = document.querySelector("style[data-tiptap-style]");
  if (i !== null) return i;
  const r = document.createElement("style");
  return e && r.setAttribute("nonce", e), r.setAttribute("data-tiptap-style", ""), r.innerHTML = n, document.getElementsByTagName("head")[0].appendChild(r), r;
}
function jb(n) {
  return typeof n == "number";
}
function Wb(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function $s(n) {
  return Wb(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function h1(n) {
  return typeof n == "string" && n.trim().length > 0 && !/[;{}]/.test(n);
}
function Ub(n, e) {
  return n.replace(/^[ \t]*/, (t) => {
    let r = 0;
    for (const s of t) r += s === "	" ? 4 - r % 4 : 1;
    return " ".repeat(Math.max(0, r - e));
  });
}
function qb(n, e) {
  const t = `text
${n}
`, i = e(t)[0];
  return ((i == null ? void 0 : i.type) === "paragraph" || (i == null ? void 0 : i.type) === "text") && i.raw === t;
}
function Kb(n, e, t) {
  var i;
  const r = e.split(`
`), s = (i = t.isParagraphContinuation) !== null && i !== void 0 ? i : ((a) => qb(a, t.blockTokens));
  let o = 0;
  for (const a of r) {
    if (!a.trim() || !s(a)) break;
    o += 1;
  }
  return { mainContent: [n, ...r.slice(0, o).map((a) => a.trimStart())].join(`
`), nestedContent: r.slice(o).join(`
`) };
}
function p1(n, e, t) {
  const i = n.split(`
`), r = [];
  let s = "", o = 0;
  const a = e.baseIndentSize || 2;
  for (; o < i.length; ) {
    const u = i[o], f = u.match(e.itemPattern);
    if (!f) {
      if (r.length > 0) break;
      if (u.trim() === "") {
        o += 1, s = `${s}${u}
`;
        continue;
      } else return;
    }
    const h = e.extractItemData(f), { indentLevel: p, mainContent: m } = h;
    s = `${s}${u}
`;
    const b = [m];
    for (o += 1; o < i.length; ) {
      var l;
      const R = i[o];
      if (R.trim() === "") {
        var d;
        const j = i.slice(o + 1).findIndex((ce) => ce.trim() !== "");
        if (j === -1) break;
        if ((((d = i[o + 1 + j].match(/^(\s*)/)) === null || d === void 0 || (d = d[1]) === null || d === void 0 ? void 0 : d.length) || 0) > p) {
          b.push(R), s = `${s}${R}
`, o += 1;
          continue;
        } else break;
      }
      if ((((l = R.match(/^(\s*)/)) === null || l === void 0 || (l = l[1]) === null || l === void 0 ? void 0 : l.length) || 0) > p)
        b.push(R), s = `${s}${R}
`, o += 1;
      else break;
    }
    let v;
    const w = b.slice(1);
    if (w.length > 0) {
      const R = Kb(m, w.map((ce) => Ub(ce, p + a)).join(`
`), t);
      h.mainContent = R.mainContent;
      const j = R.nestedContent;
      j.trim() && (e.customNestedParser ? v = e.customNestedParser(j) : v = t.blockTokens(j));
    }
    const I = e.createToken(h, v);
    r.push(I);
  }
  if (r.length !== 0)
    return { items: r, raw: s.slice(0, n.length) };
}
const ed = 4;
function td(n) {
  let e = 0;
  for (const t of n) e = t === "	" ? e + ed - e % ed : e + 1;
  return e;
}
function m1(n, e, t, i, r) {
  if (!n || !Array.isArray(n.content)) return "";
  const s = typeof t == "function" ? t(i) : t, [o, ...a] = n.content, l = e.renderChildren([o]);
  let d = `${s}${r != null && r.indentMainContent ? l.split(`
`).map((u, f) => f === 0 ? u : e.indent(u)).join(`
`) : l}`;
  return a && a.length > 0 && a.forEach((u, f) => {
    var h, p;
    const m = (h = (p = e.renderChild) === null || p === void 0 ? void 0 : p.call(e, u, f + 1)) !== null && h !== void 0 ? h : e.renderChildren([u]);
    if (m != null) {
      const b = (w) => {
        if (!(r != null && r.alignNestedToPrefix)) return e.indent(w);
        const I = e.indent(""), R = td(s);
        return (td(I) >= R ? I : " ".repeat(R)) + w;
      }, v = m.split(`
`).map((w) => b(w || "")).join(`
`);
      d += u.type === "paragraph" ? `

${v}` : `
${v}`;
    }
  }), d;
}
function mf(n, e) {
  const t = { ...n };
  return $s(n) && $s(e) && Object.keys(e).forEach((i) => {
    $s(e[i]) && $s(n[i]) ? t[i] = mf(n[i], e[i]) : t[i] = e[i];
  }), t;
}
function Hb(n, e, t = {}) {
  const { state: i } = e, { doc: r, tr: s } = i, o = n;
  r.descendants((a, l) => {
    const d = s.mapping.map(l), u = s.mapping.map(l) + a.nodeSize;
    let f = null;
    if (a.marks.forEach((p) => {
      if (p !== o) return !1;
      f = p;
    }), !f) return;
    let h = !1;
    if (Object.keys(t).forEach((p) => {
      t[p] !== f.attrs[p] && (h = !0);
    }), h) {
      const p = n.type.create({ ...n.attrs, ...t });
      s.removeMark(d, u, n.type), s.addMark(d, u, p);
    }
  }), s.docChanged && e.view.dispatch(s);
}
var Ro = class {
  constructor(n) {
    var e;
    this.find = n.find, this.handler = n.handler, this.undoable = (e = n.undoable) !== null && e !== void 0 ? e : !0;
  }
};
const Jb = (n, e) => {
  if (nl(e)) return e.exec(n);
  const t = e(n);
  if (!t) return null;
  const i = [t.text];
  return i.index = t.index, i.input = n, i.data = t.data, t.replaceWith && (t.text.includes(t.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), i.push(t.replaceWith)), i;
};
function Gb(n) {
  const { editor: e, from: t, to: i, text: r, insertText: s } = n;
  if (!s) return { inputTransaction: null, tr: e.view.state.tr };
  const o = e.view.state.tr.insertText(r, t, i);
  return { inputTransaction: o, tr: oi.create({ doc: o.doc, selection: o.selection, storedMarks: o.storedMarks }).tr };
}
function Yb(n) {
  const { editor: e, from: t, to: i, text: r, rule: s, match: o, plugin: a, insertText: l } = n, { view: d } = e, { inputTransaction: u, tr: f } = Gb({ editor: e, from: t, to: i, text: r, insertText: l }), h = u ? t + r.length : i, p = Do({ state: d.state, transaction: f }), m = { from: t - (o[0].length - r.length), to: h }, { commands: b, chain: v, can: w } = new Er({ editor: e, state: p });
  return s.handler({ state: p, range: m, match: o, commands: b, chain: v, can: w }) === null || !f.steps.length ? !1 : (u && (d.dispatch(u), !d.state.doc.eq(u.doc)) || (_i(f), f.setMeta("inputRule", !0), s.undoable && f.setMeta(a, { transform: f, from: t, to: h, text: r }), d.dispatch(f)), !0);
}
function Xb(n, e, t) {
  const i = e[0].length - t.length;
  if (i <= 0) return !0;
  const r = n.parentOffset - i;
  return r >= 0 && n.parent.textBetween(r, n.parentOffset) === e[0].slice(0, i);
}
function Qs(n) {
  var e;
  const { editor: t, from: i, to: r, text: s, rules: o, plugin: a, insertText: l } = n, { view: d } = t;
  if (d.composing) return !1;
  const u = d.state.doc.resolve(i);
  if (u.parent.type.spec.code || !((e = u.nodeBefore || u.nodeAfter) === null || e === void 0) && e.marks.find((h) => h.type.spec.code)) return !1;
  const f = Hy(u) + s;
  for (const h of o) {
    const p = Jb(f, h.find);
    if (!(!p || !Xb(u, p, s)) && Yb({ editor: t, from: i, to: r, text: s, rule: h, match: p, plugin: a, insertText: l }))
      return !0;
  }
  return !1;
}
function $b(n) {
  const { editor: e, rules: t } = n, i = new vn({ state: { init() {
    return null;
  }, apply(r, s, o) {
    const a = r.getMeta(i);
    if (a) return a;
    const l = r.getMeta("applyInputRules");
    return l && setTimeout(() => {
      let { text: d } = l;
      typeof d == "string" ? d = d : d = sl(N.from(d), o.schema);
      const { from: u } = l, f = u + d.length;
      Qs({ editor: e, from: u, to: f, text: d, rules: t, plugin: i });
    }), r.selectionSet || r.docChanged ? null : s;
  } }, props: { handleTextInput(r, s, o, a) {
    return Qs({ editor: e, from: s, to: o, text: a, rules: t, plugin: i, insertText: !0 });
  }, handleDOMEvents: { compositionend: (r) => (setTimeout(() => {
    const { $cursor: s } = r.state.selection;
    s && Qs({ editor: e, from: s.pos, to: s.pos, text: "", rules: t, plugin: i });
  }), !1) }, handleKeyDown(r, s) {
    if (s.key !== "Enter") return !1;
    const { $cursor: o } = r.state.selection;
    return o ? Qs({ editor: e, from: o.pos, to: o.pos, text: `
`, rules: t, plugin: i }) : !1;
  } }, isInputRules: !0 });
  return i;
}
var cl = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = { ...this.config, ...n }, this.name = this.config.name;
  }
  get options() {
    return { ...Pe(Y(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Pe(Y(this, "addStorage", { name: this.name, options: this.options })) };
  }
  configure(n = {}) {
    const e = this.extend({ ...this.config, addOptions: () => mf(this.options, n) });
    return e.name = this.name, e.parent = this.parent, this.child = null, e;
  }
  extend(n = {}) {
    const e = new this.constructor({ ...this.config, ...n });
    return e.parent = this, this.child = e, e.name = "name" in n ? n.name : e.parent.name, e;
  }
}, Qb = class gf extends cl {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new gf(t);
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: i } = e.state, r = e.state.selection.$from;
    if (r.pos === r.end()) {
      const s = r.marks();
      if (!s.find((a) => (a == null ? void 0 : a.type.name) === t.name)) return !1;
      const o = s.find((a) => (a == null ? void 0 : a.type.name) === t.name);
      return o && i.removeStoredMark(o), i.insertText(" ", r.pos), e.view.dispatch(i), !0;
    }
    return !1;
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
}, Zb = class {
  constructor(n) {
    this.find = n.find, this.handler = n.handler;
  }
};
const ev = (n, e, t) => {
  if (nl(e)) return [...n.matchAll(e)];
  const i = e(n, t);
  return i ? i.map((r) => {
    const s = [r.text];
    return s.index = r.index, s.input = n, s.data = r.data, r.replaceWith && (r.text.includes(r.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), s.push(r.replaceWith)), s;
  }) : [];
};
function tv(n) {
  const { editor: e, state: t, from: i, to: r, rule: s, pasteEvent: o, dropEvent: a } = n, { commands: l, chain: d, can: u } = new Er({ editor: e, state: t }), f = [];
  return t.doc.nodesBetween(i, r, (h, p) => {
    var m, b, v, w;
    if (!((m = h.type) === null || m === void 0 || (m = m.spec) === null || m === void 0) && m.code || !(h.isText || h.isTextblock || h.isInline)) return;
    const I = (b = (v = (w = h.content) === null || w === void 0 ? void 0 : w.size) !== null && v !== void 0 ? v : h.nodeSize) !== null && b !== void 0 ? b : 0, R = Math.max(i, p), j = Math.min(r, p + I);
    if (R >= j) return;
    const ce = h.isText ? h.text || "" : h.textBetween(R - p, j - p, void 0, "￼");
    ev(ce, s.find, o).forEach((pe) => {
      if (pe.index === void 0) return;
      const K = R + pe.index + 1, F = K + pe[0].length, G = { from: t.tr.mapping.map(K), to: t.tr.mapping.map(F) }, de = s.handler({ state: t, range: G, match: pe, commands: l, chain: d, can: u, pasteEvent: o, dropEvent: a });
      f.push(de);
    });
  }), f.every((h) => h !== null);
}
let vr = null;
const nv = (n) => {
  var e;
  const t = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
  return (e = t.clipboardData) === null || e === void 0 || e.setData("text/html", n), t;
};
function iv(n) {
  const { editor: e, rules: t } = n;
  let i = null, r = !1, s = !1, o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, a;
  try {
    a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    a = null;
  }
  const l = ({ state: d, from: u, to: f, rule: h, pasteEvt: p }) => {
    const m = d.tr, b = Do({ state: d, transaction: m });
    if (!(!tv({ editor: e, state: b, from: Math.max(u - 1, 0), to: f.b - 1, rule: h, pasteEvent: p, dropEvent: a }) || !m.steps.length)) {
      try {
        a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        a = null;
      }
      return o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, m;
    }
  };
  return e.on("destroy", () => {
    vr === e && (vr = null);
  }), t.map((d) => new vn({ view(u) {
    const f = (p) => {
      var m;
      i = !((m = u.dom.parentElement) === null || m === void 0) && m.contains(p.target) ? u.dom.parentElement : null, i && (vr = e);
    }, h = () => {
      vr && (vr = null);
    };
    return window.addEventListener("dragstart", f), window.addEventListener("dragend", h), { destroy() {
      window.removeEventListener("dragstart", f), window.removeEventListener("dragend", h);
    } };
  }, props: { handleDOMEvents: { drop: (u, f) => {
    if (s = i === u.dom.parentElement, a = f, !s) {
      const h = vr;
      h != null && h.isEditable && setTimeout(() => {
        if (h.isDestroyed) return;
        const p = h.state.selection;
        p && h.commands.deleteRange({ from: p.from, to: p.to });
      }, 10);
    }
    return !1;
  }, paste: (u, f) => {
    var h;
    const p = (h = f.clipboardData) === null || h === void 0 ? void 0 : h.getData("text/html");
    return o = f, r = !!(p != null && p.includes("data-pm-slice")), !1;
  } } }, appendTransaction: (u, f, h) => {
    const p = u[0], m = p.getMeta("uiEvent") === "paste" && !r, b = p.getMeta("uiEvent") === "drop" && !s, v = p.getMeta("applyPasteRules"), w = !!v;
    if (!m && !b && !w) return;
    if (w) {
      let { text: j } = v;
      typeof j == "string" ? j = j : j = sl(N.from(j), h.schema);
      const { from: ce } = v, pe = ce + j.length, K = nv(j);
      return l({ rule: d, state: h, from: ce, to: { b: pe }, pasteEvt: K });
    }
    const I = f.doc.content.findDiffStart(h.doc.content), R = f.doc.content.findDiffEnd(h.doc.content);
    if (!(!jb(I) || !R || I === R.b))
      return l({ rule: d, state: h, from: I, to: R, pasteEvt: o });
  } }));
}
var Po = class {
  constructor(n, e) {
    this.splittableMarks = [], this.nonClearableMarks = [], this.decorationManager = null, this.editor = e, this.baseExtensions = n, this.extensions = Qu(n), this.hasSchemaSpec = e.options.schemaSpec !== void 0, this.schema = Vy(this.extensions, e, e.options.schemaSpec), this.setupExtensions();
  }
  get commands() {
    return this.extensions.reduce((n, e) => {
      const t = Y(e, "addCommands", { name: e.name, options: e.options, storage: this.editor.extensionStorage[e.name], editor: this.editor, type: br(e.name, this.schema) });
      return t ? { ...n, ...t() } : n;
    }, {});
  }
  get plugins() {
    const { editor: n } = this, e = us([...this.extensions].reverse()).flatMap((i) => {
      const r = { name: i.name, options: i.options, storage: this.editor.extensionStorage[i.name], editor: n, type: br(i.name, this.schema) }, s = [], o = Y(i, "addKeyboardShortcuts", r);
      let a = {};
      if (i.type === "mark" && Y(i, "exitable", r) && (a.ArrowRight = () => Qb.handleExit({ editor: n, mark: i })), o) {
        const h = Object.fromEntries(Object.entries(o()).map(([p, m]) => [p, () => m({ editor: n })]));
        a = { ...a, ...h };
      }
      const l = Tg(a);
      s.push(l);
      const d = Y(i, "addInputRules", r);
      if (Gc(i, n.options.enableInputRules) && d) {
        const h = d();
        if (h && h.length) {
          const p = $b({ editor: n, rules: h }), m = Array.isArray(p) ? p : [p];
          s.push(...m);
        }
      }
      const u = Y(i, "addPasteRules", r);
      if (Gc(i, n.options.enablePasteRules) && u) {
        const h = u();
        if (h && h.length) {
          const p = iv({ editor: n, rules: h });
          s.push(...p);
        }
      }
      const f = Y(i, "addProseMirrorPlugins", r);
      if (f) {
        const h = f();
        s.push(...h);
      }
      return s;
    }), t = this.createDecorationPlugin();
    return t && e.push(t), e;
  }
  createDecorationPlugin() {
    var n;
    const { editor: e } = this;
    (n = this.decorationManager) === null || n === void 0 || n.destroy();
    const t = [];
    return this.extensions.forEach((i) => {
      const r = Y(i, "addDecorations", { name: i.name, options: i.options, storage: this.editor.extensionStorage[i.name], editor: e, type: br(i.name, this.schema) });
      r && t.push({ name: i.name, addDecorations: r });
    }), this.decorationManager = new Fb({ editor: e, entries: t }), this.decorationManager.plugin;
  }
  get attributes() {
    const n = ol(this.extensions);
    return this.hasSchemaSpec ? Xu(n, this.schema) : n;
  }
  get nodeViews() {
    const { editor: n } = this, { nodeExtensions: e } = Ir(this.extensions);
    return Object.fromEntries(e.filter((t) => !!Y(t, "addNodeView")).map((t) => {
      const i = this.attributes.filter((a) => a.type === t.name), r = Y(t, "addNodeView", { name: t.name, options: t.options, storage: this.editor.extensionStorage[t.name], editor: n, type: Bt(t.name, this.schema) });
      if (!r) return [];
      const s = r();
      if (!s) return [];
      const o = (a, l, d, u, f) => {
        const h = xo(a, i);
        return s({ node: a, view: l, getPos: d, decorations: u, innerDecorations: f, editor: n, extension: t, HTMLAttributes: h });
      };
      return [t.name, o];
    }));
  }
  dispatchTransaction(n) {
    const { editor: e } = this;
    return us([...this.extensions].reverse()).reduceRight((t, i) => {
      const r = { name: i.name, options: i.options, storage: this.editor.extensionStorage[i.name], editor: e, type: br(i.name, this.schema) }, s = Y(i, "dispatchTransaction", r);
      return s ? (o) => {
        s.call(r, { transaction: o, next: t });
      } : t;
    }, n);
  }
  transformPastedHTML(n) {
    const { editor: e } = this;
    return us([...this.extensions]).reduce((t, i) => {
      const r = { name: i.name, options: i.options, storage: this.editor.extensionStorage[i.name], editor: e, type: br(i.name, this.schema) }, s = Y(i, "transformPastedHTML", r);
      return s ? (o, a) => {
        const l = t(o, a);
        return s.call(r, l);
      } : t;
    }, n || ((t) => t));
  }
  get markViews() {
    const { editor: n } = this, { markExtensions: e } = Ir(this.extensions);
    return Object.fromEntries(e.filter((t) => !!Y(t, "addMarkView")).map((t) => {
      const i = this.attributes.filter((o) => o.type === t.name), r = Y(t, "addMarkView", { name: t.name, options: t.options, storage: this.editor.extensionStorage[t.name], editor: n, type: ui(t.name, this.schema) });
      if (!r) return [];
      const s = (o, a, l) => {
        const d = xo(o, i);
        return r()({ mark: o, view: a, inline: l, editor: n, extension: t, HTMLAttributes: d, updateAttributes: (u) => {
          Hb(o, n, u);
        } });
      };
      return [t.name, s];
    }));
  }
  destroy() {
    var n;
    (n = this.decorationManager) === null || n === void 0 || n.destroy(), this.extensions.forEach((e) => {
      let t = e;
      for (; t.parent; ) {
        const i = t.parent;
        i.child === t && (i.child = null), t = i;
      }
    }), this.extensions = [], this.baseExtensions = [], this.decorationManager = null, this.schema = null, this.editor = null;
  }
  setupExtensions() {
    const n = this.extensions;
    this.editor.extensionStorage = Object.fromEntries(n.map((e) => [e.name, e.storage])), n.forEach((e) => {
      const t = { name: e.name, options: e.options, storage: this.editor.extensionStorage[e.name], editor: this.editor, type: br(e.name, this.schema) };
      if (e.type === "mark") {
        var i, r;
        (!((i = Pe(Y(e, "keepOnSplit", t))) !== null && i !== void 0) || i) && this.splittableMarks.push(e.name), !((r = Pe(Y(e, "clearable", t))) !== null && r !== void 0) || r || this.nonClearableMarks.push(e.name);
      }
      const s = Y(e, "onBeforeCreate", t), o = Y(e, "onCreate", t), a = Y(e, "onUpdate", t), l = Y(e, "onSelectionUpdate", t), d = Y(e, "onTransaction", t), u = Y(e, "onFocus", t), f = Y(e, "onBlur", t), h = Y(e, "onDestroy", t);
      s && this.editor.on("beforeCreate", s), o && this.editor.on("create", o), a && this.editor.on("update", a), l && this.editor.on("selectionUpdate", l), d && this.editor.on("transaction", d), u && this.editor.on("focus", u), f && this.editor.on("blur", f), h && this.editor.on("destroy", h);
    });
  }
};
Po.resolve = Qu;
Po.sort = us;
Po.flatten = rl;
var Qn = class yf extends cl {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new yf(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
const rv = Qn.create({ name: "clipboardTextSerializer", addOptions() {
  return { blockSeparator: void 0 };
}, addProseMirrorPlugins() {
  return [new vn({ key: new Vn("clipboardTextSerializer"), props: { clipboardTextSerializer: () => {
    const { editor: n } = this, { state: e, schema: t } = n, { doc: i, selection: r } = e, s = ef(t), { blockSeparator: o } = this.options, a = { ...o !== void 0 ? { blockSeparator: o } : {}, textSerializers: s };
    return [...r.ranges].sort((l, d) => l.$from.pos - d.$from.pos).map(({ $from: l, $to: d }) => Zu(i, { from: l.pos, to: d.pos }, a)).join(o ?? `

`);
  } } })];
} }), sv = Qn.create({ name: "commands", addCommands() {
  return { ...Cb };
} }), ov = Qn.create({ name: "delete", onUpdate({ transaction: n, appendedTransactions: e }) {
  var t, i;
  const r = () => {
    var s, o, a;
    if ((s = (o = this.editor.options.coreExtensionOptions) === null || o === void 0 || (o = o.delete) === null || o === void 0 || (a = o.filterTransaction) === null || a === void 0 ? void 0 : a.call(o, n)) !== null && s !== void 0 ? s : n.getMeta("y-sync$")) return;
    const l = Ay(n.before, [n, ...e]);
    tf(l).forEach((u) => {
      l.mapping.mapResult(u.oldRange.from).deletedAfter && l.mapping.mapResult(u.oldRange.to).deletedBefore && l.before.nodesBetween(u.oldRange.from, u.oldRange.to, (f, h) => {
        const p = h + f.nodeSize - 2, m = u.oldRange.from <= h && p <= u.oldRange.to;
        this.editor.emit("delete", { type: "node", node: f, from: h, to: p, newFrom: l.mapping.map(h), newTo: l.mapping.map(p), deletedRange: u.oldRange, newRange: u.newRange, partial: !m, editor: this.editor, transaction: n, combinedTransform: l });
      });
    });
    const d = l.mapping;
    l.steps.forEach((u, f) => {
      if (u instanceof Yn) {
        var h, p;
        const m = d.slice(f).map(u.from, -1), b = d.slice(f).map(u.to), v = d.invert().map(m, -1), w = d.invert().map(b), I = m > 0 ? (h = l.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some((j) => j.eq(u.mark)) : !1, R = (p = l.doc.nodeAt(b)) === null || p === void 0 ? void 0 : p.marks.some((j) => j.eq(u.mark));
        this.editor.emit("delete", { type: "mark", mark: u.mark, from: u.from, to: u.to, deletedRange: { from: v, to: w }, newRange: { from: m, to: b }, partial: !!(R || I), editor: this.editor, transaction: n, combinedTransform: l });
      }
    });
  };
  !((t = (i = this.editor.options.coreExtensionOptions) === null || i === void 0 || (i = i.delete) === null || i === void 0 ? void 0 : i.async) !== null && t !== void 0) || t ? setTimeout(r, 0) : r();
} }), av = Qn.create({ name: "drop", addProseMirrorPlugins() {
  return [new vn({ key: new Vn("tiptapDrop"), props: { handleDrop: (n, e, t, i) => {
    this.editor.emit("drop", { editor: this.editor, event: e, slice: t, moved: i });
  } } })];
} }), lv = Qn.create({ name: "editable", addProseMirrorPlugins() {
  return [new vn({ key: new Vn("editable"), props: { editable: () => this.editor.options.editable } })];
} }), cv = new Vn("focusEvents"), dv = Qn.create({ name: "focusEvents", addProseMirrorPlugins() {
  const { editor: n } = this;
  return [new vn({ key: cv, props: { handleDOMEvents: { focus: (e, t) => {
    n.isFocused = !0;
    const i = n.state.tr.setMeta("focus", { event: t }).setMeta("addToHistory", !1);
    return e.dispatch(i), !1;
  }, blur: (e, t) => {
    n.isFocused = !1;
    const i = n.state.tr.setMeta("blur", { event: t }).setMeta("addToHistory", !1);
    return e.dispatch(i), !1;
  } } } })];
} }), uv = Qn.create({ name: "keymap", addKeyboardShortcuts() {
  const n = () => this.editor.commands.first(({ commands: o }) => [() => o.undoInputRule(), () => o.command(({ tr: a }) => {
    const { selection: l, doc: d } = a, { empty: u, $anchor: f } = l, { pos: h, parent: p } = f, m = f.parent.isTextblock && h > 0 ? a.doc.resolve(h - 1) : f, b = m.parent.type.spec.isolating, v = f.pos - f.parentOffset, w = b && m.parent.childCount === 1 ? v === f.pos : ke.atStart(d).from === h;
    return !u || !p.type.isTextblock || p.textContent.length || !w || w && f.parent.type.name === "paragraph" ? !1 : o.clearNodes();
  }), () => o.deleteSelection(), () => o.joinBackward(), () => o.selectNodeBackward()]), e = () => this.editor.commands.first(({ commands: o }) => [() => o.deleteSelection(), () => o.deleteCurrentNode(), () => o.joinForward(), () => o.selectNodeForward()]), i = { Enter: () => this.editor.commands.first(({ commands: o }) => [() => o.newlineInCode(), () => o.createParagraphNear(), () => o.liftEmptyBlock(), () => o.splitBlock()]), "Mod-Enter": () => this.editor.commands.exitCode(), Backspace: n, "Mod-Backspace": n, "Shift-Backspace": n, Delete: e, "Mod-Delete": e, "Mod-a": () => this.editor.commands.selectAll() }, r = { ...i }, s = { ...i, "Ctrl-h": n, "Alt-Backspace": n, "Ctrl-d": e, "Ctrl-Alt-Backspace": e, "Alt-Delete": e, "Alt-d": e, "Ctrl-a": () => this.editor.commands.selectTextblockStart(), "Ctrl-e": () => this.editor.commands.selectTextblockEnd() };
  return wo() || Gu() ? s : r;
}, addProseMirrorPlugins() {
  return [new vn({ key: new Vn("clearDocument"), appendTransaction: (n, e, t) => {
    if (n.some((p) => p.getMeta("composition"))) return;
    const i = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), r = n.some((p) => p.getMeta("preventClearDocument"));
    if (!i || r) return;
    const { empty: s, from: o, to: a } = e.selection, l = ke.atStart(e.doc).from, d = ke.atEnd(e.doc).to;
    if (s || !(o === l && a === d) || !al(t.doc)) return;
    const u = t.tr, f = Do({ state: t, transaction: u }), { commands: h } = new Er({ editor: this.editor, state: f });
    if (h.clearNodes(), !!u.steps.length)
      return u;
  } })];
} }), fv = Qn.create({ name: "paste", addProseMirrorPlugins() {
  return [new vn({ key: new Vn("tiptapPaste"), props: { handlePaste: (n, e, t) => {
    this.editor.emit("paste", { editor: this.editor, event: e, slice: t });
  } } })];
} }), hv = Qn.create({ name: "tabindex", addOptions() {
  return { value: void 0 };
}, addProseMirrorPlugins() {
  return [new vn({ key: new Vn("tabindex"), props: { attributes: () => {
    var n;
    return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
  } } })];
} }), pv = Qn.create({ name: "textDirection", addOptions() {
  return { direction: void 0 };
}, addGlobalAttributes() {
  if (!this.options.direction) return [];
  const { nodeExtensions: n } = Ir(this.extensions);
  return [{ types: n.filter((e) => e.name !== "text").map((e) => e.name), attributes: { dir: { default: this.options.direction, parseHTML: (e) => {
    const t = e.getAttribute("dir");
    return t && (t === "ltr" || t === "rtl" || t === "auto") ? t : this.options.direction;
  }, renderHTML: (e) => e.dir ? { dir: e.dir } : {} } } }];
}, addProseMirrorPlugins() {
  return [new vn({ key: new Vn("textDirection"), props: { attributes: () => {
    const n = this.options.direction;
    return n ? { dir: n } : {};
  } } })];
} });
let nd = !1;
function mv(n) {
  if (nd) return;
  nd = !0;
  let e;
  try {
    const t = mt.fromJSON(n, { from: 0, to: 0 });
    if (!Yy(t)) return;
    e = t.slice.content;
  } catch {
    return;
  }
  e instanceof N || console.warn("[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.");
}
var gv = class is {
  get name() {
    return this.node.type.name;
  }
  constructor(e, t, i = !1, r = null) {
    this.currentNode = null, this.actualDepth = null, this.isBlock = i, this.resolvedPos = e, this.editor = t, this.currentNode = r;
  }
  get node() {
    return this.currentNode || this.resolvedPos.node();
  }
  get element() {
    return this.editor.view.domAtPos(this.pos).node;
  }
  get depth() {
    var e;
    return (e = this.actualDepth) !== null && e !== void 0 ? e : this.resolvedPos.depth;
  }
  get pos() {
    return this.resolvedPos.pos;
  }
  get content() {
    return this.node.content;
  }
  set content(e) {
    let t = this.from, i = this.to;
    if (this.isBlock) {
      if (this.content.size === 0) {
        console.error(`You can’t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
        return;
      }
      t = this.from + 1, i = this.to - 1;
    }
    this.editor.commands.insertContentAt({ from: t, to: i }, e);
  }
  get attributes() {
    return this.node.attrs;
  }
  get textContent() {
    return this.node.textContent;
  }
  get size() {
    return this.node.nodeSize;
  }
  get from() {
    return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
  }
  get range() {
    return { from: this.from, to: this.to };
  }
  get to() {
    return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + (this.node.isText ? 0 : 1);
  }
  get parent() {
    if (this.depth === 0) return null;
    const e = this.resolvedPos.start(this.resolvedPos.depth - 1), t = this.resolvedPos.doc.resolve(e);
    return new is(t, this.editor);
  }
  get before() {
    let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.from - 3)), new is(e, this.editor);
  }
  get after() {
    let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.to + 3)), new is(e, this.editor);
  }
  get children() {
    const e = [];
    return this.node.content.forEach((t, i) => {
      const r = t.isBlock && !t.isTextblock, s = t.isAtom && !t.isText, o = t.isInline, a = this.pos + i + (s ? 0 : 1);
      if (a < 0 || a > this.resolvedPos.doc.nodeSize - 2) return;
      const l = this.resolvedPos.doc.resolve(a);
      if (!r && !o && l.depth <= this.depth) return;
      const d = new is(l, this.editor, r, r || o ? t : null);
      r && (d.actualDepth = this.depth + 1), e.push(d);
    }), e;
  }
  get firstChild() {
    return this.children[0] || null;
  }
  get lastChild() {
    const e = this.children;
    return e[e.length - 1] || null;
  }
  closest(e, t = {}) {
    let i = null, r = this.parent;
    for (; r && !i; ) {
      if (r.node.type.name === e)
        if (Object.keys(t).length > 0) {
          const s = r.node.attrs, o = Object.keys(t);
          for (let a = 0; a < o.length; a += 1) {
            const l = o[a];
            if (s[l] !== t[l]) break;
          }
        } else i = r;
      r = r.parent;
    }
    return i;
  }
  querySelector(e, t = {}) {
    return this.querySelectorAll(e, t, !0)[0] || null;
  }
  querySelectorAll(e, t = {}, i = !1) {
    let r = [];
    if (!this.children || this.children.length === 0) return r;
    const s = Object.keys(t);
    return this.children.forEach((o) => {
      i && r.length > 0 || (o.node.type.name === e && s.every((a) => t[a] === o.node.attrs[a]) && r.push(o), !(i && r.length > 0) && (r = r.concat(o.querySelectorAll(e, t, i))));
    }), r;
  }
  setAttribute(e) {
    const { tr: t } = this.editor.state;
    t.setNodeMarkup(this.from, void 0, { ...this.node.attrs, ...e }), this.editor.view.dispatch(t);
  }
};
const yv = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}`;
var g1 = class extends Nb {
  constructor(n = {}) {
    super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = !1, this.destroyed = !1, this.isInitialized = !1, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.hasWarnedStaleDecorationRead = !1, this.options = { element: typeof document < "u" ? document.createElement("div") : null, content: "", injectCSS: !0, injectNonce: void 0, extensions: [], autofocus: !1, editable: !0, textDirection: void 0, editorProps: {}, parseOptions: {}, coreExtensionOptions: {}, enableInputRules: !0, enablePasteRules: !0, enableCoreExtensions: !0, enableContentCheck: !1, emitContentError: !1, onBeforeCreate: () => null, onCreate: () => null, onMount: () => null, onUnmount: () => null, onUpdate: () => null, onSelectionUpdate: () => null, onTransaction: () => null, onFocus: () => null, onBlur: () => null, onDestroy: () => null, onContentError: ({ error: t }) => {
      throw t;
    }, onPaste: () => null, onDrop: () => null, onDelete: () => null, enableExtensionDispatchTransaction: !0 }, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.utils = { getUpdatedPosition: Xy, createMappablePosition: $y }, this.setOptions(n), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: t, slice: i, moved: r }) => this.options.onDrop(t, i, r)), this.on("paste", ({ event: t, slice: i }) => this.options.onPaste(t, i)), this.on("delete", this.options.onDelete);
    const e = this.createDoc();
    if (!this.editorState) {
      const t = _a(e, this.options.autofocus);
      this.editorState = oi.create({ doc: e, schema: this.schema, selection: t || void 0 });
    }
    mv(this.schema), this.options.element && this.mount(this.options.element);
  }
  mount(n) {
    if (typeof document > "u") throw new Error("[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.");
    this.createView(n), this.emit("mount", { editor: this }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => {
      this.isDestroyed || (this.options.autofocus !== !1 && this.options.autofocus !== null && this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = !0);
    }, 0);
  }
  unmount() {
    if (this.editorView) {
      this.editorState = this.editorView.state;
      const n = this.editorView.dom;
      n != null && n.editor && delete n.editor, this.editorView.destroy();
    }
    if (this.editorView = null, this.isInitialized = !1, this.css && !document.querySelectorAll(`.${this.className}`).length) try {
      typeof this.css.remove == "function" ? this.css.remove() : this.css.parentNode && this.css.parentNode.removeChild(this.css);
    } catch (n) {
      console.warn("Failed to remove CSS element:", n);
    }
    this.css = null, this.emit("unmount", { editor: this });
  }
  get storage() {
    return this.extensionStorage;
  }
  get commands() {
    return this.commandManager.commands;
  }
  chain() {
    return this.commandManager ? this.commandManager.chain() : Er.createFakeChain();
  }
  can() {
    return this.commandManager ? this.commandManager.can() : Er.createFallbackCan();
  }
  injectCSS() {
    this.options.injectCSS && typeof document < "u" && (this.css = Vb(yv, this.options.injectNonce));
  }
  setOptions(n = {}) {
    this.options = { ...this.options, ...n }, !(!this.editorView || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps({ ...this.options.editorProps, attributes: this.getEditorViewAttributes() }), this.view.updateState(this.state));
  }
  setEditable(n, e = !0) {
    this.setOptions({ editable: n }), e && this.emit("update", { editor: this, transaction: this.state.tr, appendedTransactions: [] });
  }
  get isEditable() {
    return this.options.editable && this.view && this.view.editable;
  }
  get view() {
    return this.editorView ? this.editorView : new Proxy({ state: this.editorState, updateState: (n) => {
      this.editorState = n;
    }, dispatch: (n) => {
      this.dispatchTransaction(n);
    }, composing: !1, dragging: null, editable: !0, isDestroyed: !1 }, { get: (n, e) => {
      if (this.editorView) return this.editorView[e];
      if (e === "state") return this.editorState;
      if (e in n) return Reflect.get(n, e);
      throw new Error(`[tiptap error]: The editor view is not available. Cannot access view['${e}']. The editor may not be mounted yet.`);
    } });
  }
  get state() {
    return cf && !this.hasWarnedStaleDecorationRead && Eb(this) && (this.hasWarnedStaleDecorationRead = !0, console.warn("[tiptap warn]: `editor.state` was read while decoration `create()` was running. It returns the pre-transaction document. Use the `state` argument passed to `create()` instead. Helpers like `editor.isActive()` read `editor.state` too, so pass `state` to their standalone versions instead of calling them on the editor.")), this.editorView && (this.editorState = this.view.state), this.editorState;
  }
  registerPlugin(n, e) {
    const t = Pa(e) ? e(n, [...this.state.plugins]) : [...this.state.plugins, n], i = this.state.reconfigure({ plugins: t });
    return this.view.updateState(i), i;
  }
  unregisterPlugin(n) {
    if (this.isDestroyed) return;
    const e = this.state.plugins;
    let t = e;
    if ([].concat(n).forEach((r) => {
      const s = typeof r == "string" ? `${r}$` : r.key;
      t = t.filter((o) => !o.key.startsWith(s));
    }), e.length === t.length) return;
    const i = this.state.reconfigure({ plugins: t });
    return this.view.updateState(i), i;
  }
  createExtensionManager() {
    var n, e;
    const t = [...this.options.enableCoreExtensions ? [lv, rv.configure({ blockSeparator: (n = this.options.coreExtensionOptions) === null || n === void 0 || (n = n.clipboardTextSerializer) === null || n === void 0 ? void 0 : n.blockSeparator }), sv, dv, uv, hv.configure({ value: (e = this.options.coreExtensionOptions) === null || e === void 0 || (e = e.tabindex) === null || e === void 0 ? void 0 : e.value }), av, fv, ov, pv.configure({ direction: this.options.textDirection })].filter((i) => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[i.name] !== !1 : !0) : [], ...this.options.extensions].filter((i) => ["extension", "node", "mark"].includes(i == null ? void 0 : i.type));
    this.extensionManager = new Po(t, this);
  }
  createCommandManager() {
    this.commandManager = new Er({ editor: this });
  }
  createSchema() {
    this.schema = this.extensionManager.schema;
  }
  createDoc() {
    let n;
    try {
      n = Ra(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
    } catch (e) {
      if (!(e instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(e.message)) throw e;
      const t = Ra(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: !1 });
      return this.editorState = oi.create({ doc: t, schema: this.schema, selection: _a(t, this.options.autofocus) || void 0 }), this.emit("contentError", { editor: this, error: e, disableCollaboration: () => {
        "collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter((i) => i.name !== "collaboration"), this.createExtensionManager();
      } }), this.editorState.doc;
    }
    return n;
  }
  getEditorViewAttributes() {
    var n;
    const e = (n = this.options.editorProps) === null || n === void 0 ? void 0 : n.attributes;
    return Pa(e) ? (t) => ({ role: "textbox", ...e(t) }) : { role: "textbox", ...e };
  }
  createView(n) {
    const { editorProps: e, enableExtensionDispatchTransaction: t } = this.options, i = e.dispatchTransaction || this.dispatchTransaction.bind(this), r = t ? this.extensionManager.dispatchTransaction(i) : i, s = e.transformPastedHTML, o = this.extensionManager.transformPastedHTML(s);
    this.editorView = new Pu(n, { ...e, attributes: this.getEditorViewAttributes(), dispatchTransaction: r, transformPastedHTML: o, state: this.editorState, markViews: this.extensionManager.markViews, nodeViews: this.extensionManager.nodeViews });
    const a = this.state.reconfigure({ plugins: this.extensionManager.plugins });
    this.view.updateState(a), this.prependClass(), this.injectCSS();
    const l = this.view.dom;
    l.editor = this;
  }
  createNodeViews() {
    this.view.isDestroyed || this.view.setProps({ markViews: this.extensionManager.markViews, nodeViews: this.extensionManager.nodeViews });
  }
  prependClass() {
    this.view.dom.className = `${this.className} ${this.view.dom.className}`;
  }
  captureTransaction(n) {
    this.isCapturingTransaction = !0, n(), this.isCapturingTransaction = !1;
    const e = this.capturedTransaction;
    return this.capturedTransaction = null, e;
  }
  dispatchTransaction(n) {
    if (this.view.isDestroyed) return;
    if (this.isCapturingTransaction) {
      if (!this.capturedTransaction) {
        this.capturedTransaction = n;
        return;
      }
      n.steps.forEach((d) => {
        var u;
        return (u = this.capturedTransaction) === null || u === void 0 ? void 0 : u.step(d);
      });
      return;
    }
    const { state: e, transactions: t } = this.state.applyTransaction(n), i = !this.state.selection.eq(e.selection), r = t.includes(n), s = this.state;
    if (this.emit("beforeTransaction", { editor: this, transaction: n, nextState: e }), !r) return;
    this.view.updateState(e), this.emit("transaction", { editor: this, transaction: n, appendedTransactions: t.slice(1) }), i && this.emit("selectionUpdate", { editor: this, transaction: n });
    const o = t.findLast((d) => d.getMeta("focus") || d.getMeta("blur")), a = o == null ? void 0 : o.getMeta("focus"), l = o == null ? void 0 : o.getMeta("blur");
    a && this.emit("focus", { editor: this, event: a.event, transaction: o }), l && this.emit("blur", { editor: this, event: l.event, transaction: o }), !(n.getMeta("preventUpdate") || !t.some((d) => d.docChanged) || s.doc.eq(e.doc)) && this.emit("update", { editor: this, transaction: n, appendedTransactions: t.slice(1) });
  }
  getAttributes(n) {
    return Uy(this.state, n);
  }
  isActive(n, e) {
    const t = typeof n == "string" ? n : null, i = typeof n == "string" ? e : n;
    return Jy(this.state, t, i);
  }
  getJSON() {
    return this.state.doc.toJSON();
  }
  getHTML() {
    return sl(this.state.doc.content, this.schema);
  }
  getText(n) {
    const { blockSeparator: e = `

`, textSerializers: t = {} } = n || {};
    return jy(this.state.doc, { blockSeparator: e, textSerializers: { ...ef(this.schema), ...t } });
  }
  get isEmpty() {
    return al(this.state.doc);
  }
  destroy() {
    this.destroyed || (this.destroyed = !0, this.emit("destroy"), this.unmount(), this.removeAllListeners(), this.extensionManager.destroy(), this.extensionManager = null, this.schema = null, this.commandManager = null, this.extensionStorage = {});
  }
  get isDestroyed() {
    var n, e;
    return (n = (e = this.editorView) === null || e === void 0 ? void 0 : e.isDestroyed) !== null && n !== void 0 ? n : !0;
  }
  $node(n, e) {
    var t;
    return ((t = this.$doc) === null || t === void 0 ? void 0 : t.querySelector(n, e)) || null;
  }
  $nodes(n, e) {
    var t;
    return ((t = this.$doc) === null || t === void 0 ? void 0 : t.querySelectorAll(n, e)) || null;
  }
  $pos(n) {
    const e = this.state.doc.resolve(n), t = n > 0 && e.nodeAfter && !e.nodeAfter.isText && e.nodeAfter.isAtom ? e.nodeAfter : null;
    return new gv(e, this, !1, t);
  }
  get $doc() {
    return this.$pos(0);
  }
};
function y1(n) {
  return new Ro({ find: n.find, handler: ({ state: e, range: t, match: i }) => {
    const r = Pe(n.getAttributes, void 0, i);
    if (r === !1 || r === null) return null;
    const { tr: s } = e, o = i[i.length - 1], a = i[0];
    if (o) {
      const l = a.search(/\S/), d = t.from + a.indexOf(o), u = d + o.length;
      if (nf(t.from, t.to, e.doc).filter((h) => h.mark.type.excluded.find((p) => p === n.type && p !== h.mark.type)).filter((h) => h.to > d).length) return null;
      u < t.to && s.delete(u, t.to), d > t.from && s.delete(t.from + l, d);
      const f = t.from + l + o.length;
      s.addMark(t.from + l, f, n.type.create(r || {})), s.removeStoredMark(n.type);
    }
  }, undoable: n.undoable });
}
function b1(n) {
  return new Ro({ find: n.find, handler: ({ state: e, range: t, match: i }) => {
    const r = Pe(n.getAttributes, void 0, i) || {}, { tr: s } = e, o = t.from;
    let a = t.to;
    const l = n.type.create(r);
    if (i[1]) {
      let d = o + i[0].lastIndexOf(i[1]);
      d > a ? d = a : a = d + i[1].length;
      const u = i[0][i[0].length - 1];
      s.insertText(u, o + i[0].length - 1), s.replaceWith(d, a, l);
    } else if (i[0]) {
      const d = n.type.isInline ? o : o - 1;
      s.insert(d, n.type.create(r)).delete(s.mapping.map(o), s.mapping.map(a));
    }
    s.scrollIntoView();
  }, undoable: n.undoable });
}
function v1(n) {
  return new Ro({ find: n.find, handler: ({ state: e, range: t, match: i }) => {
    const r = e.doc.resolve(t.from), s = Pe(n.getAttributes, void 0, i) || {};
    if (!r.node(-1).canReplaceWith(r.index(-1), r.indexAfter(-1), n.type)) return null;
    e.tr.delete(t.from, t.to).setBlockType(t.from, t.from, n.type, s);
  }, undoable: n.undoable });
}
function k1(n) {
  return new Ro({ find: n.find, handler: ({ state: e, range: t, match: i, chain: r }) => {
    const s = Pe(n.getAttributes, void 0, i) || {}, o = e.tr.delete(t.from, t.to), a = o.doc.resolve(t.from).blockRange(), l = a && ja(a, n.type, s);
    if (!l) return null;
    if (o.wrap(a, l), n.keepMarks && n.editor) {
      const { selection: u, storedMarks: f } = e, { splittableMarks: h } = n.editor.extensionManager, p = f || u.$to.parentOffset && u.$from.marks();
      if (p) {
        const m = p.filter((b) => h.includes(b.type.name));
        o.ensureMarks(m);
      }
    }
    if (n.keepAttributes) {
      const u = n.type.name === "bulletList" || n.type.name === "orderedList" ? "listItem" : "taskList";
      r().updateAttributes(u, s).run();
    }
    const d = o.doc.resolve(t.from - 1).nodeBefore;
    d && d.type === n.type && Di(o.doc, t.from - 1) && (!n.joinPredicate || n.joinPredicate(i, d)) && o.join(t.from - 1);
  }, undoable: n.undoable });
}
var dl = class bf extends cl {
  constructor(...e) {
    super(...e), this.type = "node";
  }
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new bf(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
function w1(n) {
  return new Zb({ find: n.find, handler: ({ state: e, range: t, match: i, pasteEvent: r }) => {
    const s = Pe(n.getAttributes, void 0, i, r);
    if (s === !1 || s === null) return null;
    const { tr: o } = e, a = i[i.length - 1], l = i[0];
    let d = t.to;
    if (a) {
      const u = l.search(/\S/), f = t.from + l.indexOf(a), h = f + a.length;
      if (nf(t.from, t.to, e.doc).filter((p) => p.mark.type.excluded.find((m) => m === n.type && m !== p.mark.type)).filter((p) => p.to > f).length) return null;
      h < t.to && o.delete(h, t.to), f > t.from && o.delete(t.from + u, f), d = t.from + u + a.length, o.addMark(t.from + u, d, n.type.create(s || {})), i.index !== void 0 && i.input !== void 0 && i.index + i[0].length >= i.input.length || o.removeStoredMark(n.type);
    }
  } });
}
function Rr(n) {
  if (typeof n != "string" || !n || n.length > 2e3 || /[\x00-\x20\x7f\\]/.test(n)) return !1;
  if (n.startsWith("/")) return !n.startsWith("//");
  if (!/^https?:\/\//i.test(n)) return !1;
  try {
    const e = new URL(n);
    return !!e.hostname && !e.username && !e.password;
  } catch {
    return !1;
  }
}
function So(n, e) {
  return Number.isInteger(n) && Number.isInteger(e) && n > 0 && e > 0 && n <= 2e7 && e <= 2e7 && n * e <= 2e7;
}
function xs(n = {}) {
  const e = So(n.naturalWidth, n.naturalHeight);
  return { width: Number.isInteger(n.width) && n.width >= 10 && n.width <= 100 ? n.width : null, rotation: [0, 90, 180, 270].includes(n.rotation) && (e || ![90, 270].includes(n.rotation)) ? n.rotation : 0, flipX: n.flipX === !0, flipY: n.flipY === !0, imageAlign: ["left", "center", "right"].includes(n.imageAlign) ? n.imageAlign : "center", naturalWidth: e ? n.naturalWidth : null, naturalHeight: e ? n.naturalHeight : null };
}
function vf(n, e = Rr) {
  const t = xs(n), i = { class: "content-image", "data-type": "imageBlock", "data-size": ["small", "medium", "full"].includes(n.size) ? n.size : "full" };
  t.width !== null && (i["data-width"] = String(t.width), i.style = "--image-width: " + t.width + "%"), t.rotation && (i["data-rotation"] = String(t.rotation)), t.flipX && (i["data-flip-x"] = "true"), t.flipY && (i["data-flip-y"] = "true"), t.imageAlign !== "center" && (i["data-image-align"] = t.imageAlign);
  const r = { class: "image-frame" };
  return t.naturalWidth !== null && (i["data-natural-width"] = String(t.naturalWidth), i["data-natural-height"] = String(t.naturalHeight), r.class += " has-dimensions", r.style = "--image-aspect: " + t.naturalWidth + " / " + t.naturalHeight + "; --image-ratio: " + t.naturalWidth / t.naturalHeight), { figureAttrs: i, frameAttrs: r, imageAttrs: { src: e(n.src) ? n.src : null, alt: n.alt || "", loading: "lazy", decoding: "async", draggable: "false" } };
}
function bv(n, e, t, i = "right", r = "center") {
  const s = Number.isFinite(n) ? n : 100;
  return !Number.isFinite(e) || !Number.isFinite(t) || t <= 0 ? Math.max(10, Math.min(100, Math.round(s))) : Math.max(10, Math.min(100, Math.round(s + (i === "left" ? -1 : 1) * (r === "center" ? 2 : 1) * e / t * 100)));
}
function vv(n, e, t = {}) {
  return ({ state: i, tr: r, dispatch: s }) => {
    if (!Number.isInteger(n) || n < 0 || n >= i.doc.content.size) return !1;
    const o = i.doc.nodeAt(n);
    if ((o == null ? void 0 : o.type.name) !== "image") return !1;
    const a = { ...o.attrs, ...xs(o.attrs) };
    if ("naturalWidth" in t || "naturalHeight" in t) {
      if (!So(t.naturalWidth, t.naturalHeight)) return !1;
      a.naturalWidth = t.naturalWidth, a.naturalHeight = t.naturalHeight;
    }
    if (e === "resize") {
      if (!Number.isInteger(t.width) || t.width < 10 || t.width > 100) return !1;
      a.width = t.width;
    } else if (e === "rotateLeft" || e === "rotateRight")
      a.rotation = (a.rotation + (e === "rotateLeft" ? 270 : 90)) % 360;
    else if (e === "flipX" || e === "flipY") a[e] = !a[e];
    else if (e === "align") {
      if (!["left", "center", "right"].includes(t.imageAlign)) return !1;
      a.imageAlign = t.imageAlign;
    } else if (e === "caption") {
      if (typeof t.caption != "string" || [...t.caption].length > 1e3) return !1;
      a.caption = t.caption;
    } else if (e === "reset")
      Object.assign(a, { width: null, size: "full", rotation: 0, flipX: !1, flipY: !1, imageAlign: "center" });
    else return !1;
    return [90, 270].includes(a.rotation) && !So(a.naturalWidth, a.naturalHeight) || Object.keys(a).every((l) => a[l] === o.attrs[l]) ? !1 : (s && (r.setNodeMarkup(n, null, a).setSelection(ie.create(r.doc, n)), s(_i(r).scrollIntoView())), !0);
  };
}
function fa(n, e, t = {}) {
  for (const i of Object.keys(t)) i in e || n.removeAttribute(i);
  for (const [i, r] of Object.entries(e))
    r == null ? n.removeAttribute(i) : n.getAttribute(i) !== String(r) && n.setAttribute(i, String(r));
  return e;
}
class kv {
  constructor({ node: e, editor: t, view: i, getPos: r, isImageSource: s }) {
    Object.assign(this, { node: e, editor: t, view: i, getPos: r, isImageSource: s }), this.dom = document.createElement("figure"), this.dom.contentEditable = "false", this.frame = document.createElement("div"), this.image = document.createElement("img"), this.caption = document.createElement("figcaption"), this.frame.append(this.image), this.dom.append(this.frame, this.caption), this.toolbar = document.createElement("div"), this.toolbar.className = "image-tools image-ui", this.toolbar.setAttribute("role", "toolbar"), this.toolbar.setAttribute("aria-label", "Image adjustments"), this.dom.append(this.toolbar), this.buttons = [];
    for (const [u, f, h] of [["rotateLeft", "Rotate image left", "↶"], ["rotateRight", "Rotate image right", "↷"], ["flipX", "Flip image horizontally", "⇆"], ["flipY", "Flip image vertically", "⇅"], ["reset", "Reset image adjustments", "⟲"]]) {
      const p = document.createElement("button");
      p.type = "button", p.textContent = h, p.title = f, p.setAttribute("aria-label", f), p.addEventListener("pointerdown", (m) => m.preventDefault()), p.addEventListener("click", () => this.adjust(u)), this.toolbar.append(p), this.buttons.push({ button: p, action: u });
    }
    this.alignmentButtons = [];
    const o = document.createElement("div");
    o.className = "image-alignment-tools", o.setAttribute("role", "group"), o.setAttribute("aria-label", "Image alignment");
    for (const u of ["left", "center", "right"]) {
      const f = document.createElement("button");
      f.type = "button", f.title = "Align image " + u, f.setAttribute("aria-label", f.title);
      const h = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      for (const [b, v] of Object.entries({ viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", "stroke-width": "1.7", "aria-hidden": "true" })) h.setAttribute(b, v);
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path"), m = u === "left" ? 3 : u === "center" ? 7 : 11;
      p.setAttribute("d", "M3 4h18 M" + m + " 8h10v8H" + m + "z M3 20h18"), h.append(p), f.append(h), f.addEventListener("pointerdown", (b) => b.preventDefault()), f.addEventListener("click", () => this.adjust("align", { imageAlign: u })), o.append(f), this.alignmentButtons.push({ button: f, align: u });
    }
    this.toolbar.append(o), this.captionButton = document.createElement("button"), this.captionButton.type = "button", this.captionButton.className = "image-caption-toggle", this.captionButton.addEventListener("pointerdown", (u) => u.preventDefault()), this.captionButton.addEventListener("click", () => this.editCaption()), this.toolbar.append(this.captionButton), this.captionEditor = document.createElement("div"), this.captionEditor.className = "image-caption-editor image-ui", this.captionEditor.hidden = !0;
    const a = document.createElement("label");
    a.textContent = "Image caption", this.captionInput = document.createElement("textarea"), this.captionInput.rows = 2, this.captionInput.maxLength = 2e3, this.captionInput.placeholder = "Write a caption…", a.append(this.captionInput);
    const l = document.createElement("div");
    l.className = "image-caption-actions", this.captionSave = document.createElement("button"), this.captionSave.type = "button", this.captionSave.textContent = "Save caption", this.captionSave.title = "Save caption · Ctrl/⌘+Enter", this.captionSave.addEventListener("click", () => this.finishCaption(!0, !0)), this.captionCancel = document.createElement("button"), this.captionCancel.type = "button", this.captionCancel.textContent = "Cancel", this.captionCancel.addEventListener("click", () => this.finishCaption(!1, !0)), l.append(this.captionSave, this.captionCancel), this.captionEditor.append(a, l), this.dom.append(this.captionEditor);
    const d = () => {
      const u = [...this.captionInput.value];
      u.length > 1e3 && (this.captionInput.value = u.slice(0, 1e3).join(""));
    };
    this.captionInput.addEventListener("input", (u) => {
      u.isComposing || d();
    }), this.captionInput.addEventListener("compositionend", d), this.captionInput.addEventListener("keydown", (u) => {
      u.isComposing || u.keyCode === 229 || (u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), this.finishCaption(!1, !0)), u.key === "Enter" && !u.isComposing && (u.ctrlKey || u.metaKey) && (u.preventDefault(), this.finishCaption(!0, !0)), u.key.toLowerCase() === "s" && (u.ctrlKey || u.metaKey) && this.finishCaption(!0, !1));
    }), this.captionEditor.addEventListener("focusout", (u) => {
      this.editingCaption && !this.captionEditor.contains(u.relatedTarget) && this.finishCaption(!0, !1);
    }), this.caption.classList.add("image-caption-display"), this.caption.addEventListener("click", () => this.editCaption()), this.caption.addEventListener("keydown", (u) => {
      (u.key === "Enter" || u.key === " ") && (u.preventDefault(), this.editCaption());
    }), this.widthLabel = document.createElement("span"), this.widthLabel.className = "image-width-label", this.toolbar.append(this.widthLabel), this.status = document.createElement("span"), this.status.className = "sr-only", this.status.setAttribute("role", "status"), this.dom.append(this.status), this.handles = [];
    for (const u of ["left", "right"]) {
      const f = document.createElement("button");
      f.type = "button", f.className = "image-resize-handle image-resize-" + u + " image-ui", f.setAttribute("aria-label", "Resize image from " + u), f.title = "Drag to resize · Left/Right arrows adjust width · Shift changes by 10%", f.addEventListener("pointerdown", (h) => this.startResize(h, u)), f.addEventListener("keydown", (h) => {
        if (!this.editor.isEditable || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(h.key)) return;
        h.preventDefault(), h.stopPropagation();
        const p = this.percent(), m = h.key === "Home" ? 10 : h.key === "End" ? 100 : Math.max(10, Math.min(100, p + (h.key === "ArrowRight" ? 1 : -1) * (h.shiftKey ? 10 : 1)));
        this.adjust("resize", { width: m });
      }), this.dom.append(f), this.handles.push({ handle: f, side: u });
    }
    this.onLoad = () => {
      So(this.image.naturalWidth, this.image.naturalHeight) && (this.dimensions = { naturalWidth: this.image.naturalWidth, naturalHeight: this.image.naturalHeight }, this.paint());
    }, this.onError = () => {
      this.dimensions = null, this.paint();
    }, this.image.addEventListener("load", this.onLoad), this.image.addEventListener("error", this.onError), this.onTransaction = ({ transaction: u }) => {
      this.resizing && u.docChanged && this.finishResize(!1), this.controls();
    }, t.on("transaction", this.onTransaction), this.observer = new ResizeObserver(() => this.controls()), this.observer.observe(this.frame), this.frameId = requestAnimationFrame(() => {
      this.dom.parentElement && this.observer.observe(this.dom.parentElement), this.controls();
    }), this.paint();
  }
  percent() {
    return xs(this.node.attrs).width ?? { small: 45, medium: 70, full: 100 }[this.node.attrs.size] ?? 100;
  }
  knownDimensions() {
    const e = xs(this.node.attrs);
    return this.dimensions || (e.naturalWidth ? { naturalWidth: e.naturalWidth, naturalHeight: e.naturalHeight } : null);
  }
  availableWidth() {
    const e = this.dom.parentElement;
    if (!e) return 0;
    const t = getComputedStyle(e);
    return Math.max(0, e.clientWidth - (parseFloat(t.paddingLeft) || 0) - (parseFloat(t.paddingRight) || 0));
  }
  controls() {
    var i;
    const e = this.editor.isEditable;
    this.dom.classList.toggle("image-is-readonly", !e);
    for (const { button: r, action: s } of this.buttons) {
      const o = (this.node.attrs.rotation || 0) + (s === "rotateLeft" ? 270 : 90);
      r.disabled = !e || s.startsWith("rotate") && [90, 270].includes(o % 360) && !this.knownDimensions(), (s === "flipX" || s === "flipY") && r.setAttribute("aria-pressed", String(this.node.attrs[s] === !0));
    }
    for (const { button: r, align: s } of this.alignmentButtons)
      r.disabled = !e, r.setAttribute("aria-pressed", String((this.node.attrs.imageAlign || "center") === s)), r.title = "Align image " + s + (this.percent() === 100 ? " · Reduce image width to see its position" : "");
    this.captionButton.disabled = !e, this.captionButton.textContent = this.node.attrs.caption ? "Caption" : "Add caption", this.captionButton.setAttribute("aria-label", this.node.attrs.caption ? "Edit image caption" : "Add image caption"), this.captionButton.setAttribute("aria-expanded", String(!!this.editingCaption)), this.captionInput.disabled = !e, this.captionSave.disabled = !e, this.caption.tabIndex = e ? 0 : -1, this.caption.setAttribute("role", e ? "button" : "note"), this.caption.setAttribute("aria-label", e ? "Edit image caption: " + (this.node.attrs.caption || "") : "Image caption");
    for (const { handle: r } of this.handles)
      r.disabled = !e, r.style.top = Math.max(0, (this.frame.getBoundingClientRect().height - 32) / 2) + "px";
    this.widthLabel.textContent = (((i = this.resizing) == null ? void 0 : i.width) ?? this.percent()) + "%";
    const t = this.availableWidth();
    t && (this.toolbar.style.maxWidth = t + "px");
  }
  paint() {
    const e = { ...this.node.attrs, ...this.knownDimensions() || {} }, t = vf(e, this.isImageSource);
    this.figureAttrs = fa(this.dom, t.figureAttrs, this.figureAttrs), this.dom.contentEditable = "false", this.dom.classList.toggle("ProseMirror-selectednode", !!this.selected), this.dom.classList.toggle("image-is-resizing", !!this.resizing), this.dom.classList.toggle("image-is-captioning", !!this.editingCaption), this.frameAttrs = fa(this.frame, t.frameAttrs, this.frameAttrs), this.image.getAttribute("src") !== t.imageAttrs.src && (this.dimensions = null), this.imageAttrs = fa(this.image, t.imageAttrs, this.imageAttrs), this.caption.textContent = this.node.attrs.caption || "", this.caption.hidden = !this.node.attrs.caption || !!this.editingCaption, this.captionEditor.hidden = !this.editingCaption, this.resizing && this.dom.style.setProperty("--image-width", this.resizing.width + "%"), this.controls();
  }
  editCaption() {
    if (!this.editor.isEditable || this.editingCaption) return;
    const e = this.getPos();
    typeof e == "number" && (this.editor.commands.setNodeSelection(e), this.editingCaption = !0, this.captionOriginal = this.node.attrs.caption || "", this.captionInput.value = this.captionOriginal, this.paint(), this.captionInput.focus(), this.captionInput.setSelectionRange(this.captionInput.value.length, this.captionInput.value.length));
  }
  finishCaption(e, t) {
    if (!this.editingCaption) return;
    const i = this.captionInput.value;
    this.editingCaption = !1, e && this.editor.isEditable && i !== this.captionOriginal && this.adjust("caption", { caption: i }, { focus: !1 }), this.paint(), t && this.view.focus();
  }
  adjust(e, t = {}, { focus: i = !0 } = {}) {
    var l, d;
    if (!this.editor.isEditable) return !1;
    const r = this.getPos();
    if (typeof r != "number") return !1;
    const s = this.dom.contains(document.activeElement) && ((d = (l = document.activeElement).closest) != null && d.call(l, ".image-ui")) ? document.activeElement : null, o = { ...this.knownDimensions() || {}, ...t }, a = this.editor.commands.command(vv(r, e, o));
    return a && (i && (s != null && s.isConnected ? s.focus() : this.view.focus()), this.status.textContent = e === "resize" ? "Image width " + t.width + " percent." : "Image updated."), a;
  }
  startResize(e, t) {
    if (!this.editor.isEditable || e.button !== 0 || this.resizing) return;
    e.preventDefault(), e.stopPropagation();
    const i = this.availableWidth();
    i && (this.resizing = { pointerId: e.pointerId, handle: e.currentTarget, startX: e.clientX, startWidth: this.percent(), containerWidth: i, side: t, align: this.node.attrs.imageAlign || "center", width: this.percent() }, this.resizing.handle.setPointerCapture(e.pointerId), this.dom.classList.add("image-is-resizing"), this.move = (r) => {
      if (!this.resizing || r.pointerId !== this.resizing.pointerId) return;
      r.preventDefault();
      const s = this.resizing;
      s.width = bv(s.startWidth, r.clientX - s.startX, s.containerWidth, s.side, s.align), this.dom.style.setProperty("--image-width", s.width + "%"), this.widthLabel.textContent = s.width + "%";
    }, this.up = (r) => {
      this.resizing && r.pointerId === this.resizing.pointerId && this.finishResize(!0);
    }, this.cancel = () => this.finishResize(!1), this.key = (r) => {
      r.key === "Escape" ? (r.preventDefault(), r.stopPropagation(), this.finishResize(!1)) : r.key === "Tab" && this.finishResize(!1);
    }, window.addEventListener("pointermove", this.move, { passive: !1 }), window.addEventListener("pointerup", this.up), window.addEventListener("pointercancel", this.cancel), window.addEventListener("keydown", this.key, !0), window.addEventListener("blur", this.cancel));
  }
  finishResize(e) {
    if (!this.resizing) return;
    const t = this.resizing;
    this.resizing = null, window.removeEventListener("pointermove", this.move), window.removeEventListener("pointerup", this.up), window.removeEventListener("pointercancel", this.cancel), window.removeEventListener("keydown", this.key, !0), window.removeEventListener("blur", this.cancel), t.handle.hasPointerCapture(t.pointerId) && t.handle.releasePointerCapture(t.pointerId), this.paint(), e && t.width !== t.startWidth && this.editor.isEditable ? this.adjust("resize", { width: t.width }) : this.status.textContent = "Image resize cancelled.";
  }
  update(e) {
    return e.type !== this.node.type ? !1 : (e.attrs.src !== this.node.attrs.src && (this.dimensions = null), this.editingCaption && (e.attrs.src !== this.node.attrs.src || e.attrs.caption !== this.captionOriginal) && (this.editingCaption = !1), this.node = e, this.paint(), !0);
  }
  selectNode() {
    this.selected = !0, this.dom.classList.add("ProseMirror-selectednode");
  }
  deselectNode() {
    this.selected = !1, this.dom.classList.remove("ProseMirror-selectednode");
  }
  stopEvent(e) {
    var t, i;
    return !!((i = (t = e.target).closest) != null && i.call(t, ".image-ui, .image-caption-display"));
  }
  ignoreMutation(e) {
    return e.type !== "selection";
  }
  destroy() {
    this.editingCaption = !1, this.finishResize(!1), cancelAnimationFrame(this.frameId), this.observer.disconnect(), this.editor.off("transaction", this.onTransaction), this.image.removeEventListener("load", this.onLoad), this.image.removeEventListener("error", this.onError);
  }
}
const x1 = dl.create({ name: "image", group: "block", atom: !0, selectable: !0, addOptions() {
  return { isImageSource: Rr };
}, addAttributes() {
  return { src: { default: "" }, alt: { default: "" }, caption: { default: "" }, size: { default: "full" }, width: { default: null }, rotation: { default: 0 }, flipX: { default: !1 }, flipY: { default: !1 }, imageAlign: { default: "center" }, naturalWidth: { default: null }, naturalHeight: { default: null } };
}, parseHTML() {
  const n = (e) => {
    var i, r, s;
    const t = ((i = e.querySelector("img")) == null ? void 0 : i.getAttribute("src")) || "";
    return this.options.isImageSource(t) ? { src: t, alt: ((r = e.querySelector("img")) == null ? void 0 : r.getAttribute("alt")) || "", caption: ((s = e.querySelector("figcaption")) == null ? void 0 : s.textContent) || "", size: e.dataset.size || "full", ...xs({ width: e.dataset.width ? Number(e.dataset.width) : null, rotation: Number(e.dataset.rotation || 0), flipX: e.dataset.flipX === "true", flipY: e.dataset.flipY === "true", imageAlign: e.dataset.imageAlign || "center", naturalWidth: e.dataset.naturalWidth ? Number(e.dataset.naturalWidth) : null, naturalHeight: e.dataset.naturalHeight ? Number(e.dataset.naturalHeight) : null }) } : !1;
  };
  return [{ tag: 'figure[data-type="imageBlock"]', getAttrs: n }, { tag: "figure.content-image", getAttrs: n }];
}, renderHTML({ node: n }) {
  const { figureAttrs: e, frameAttrs: t, imageAttrs: i } = vf(n.attrs, this.options.isImageSource);
  return ["figure", { ...e, contenteditable: "false" }, ["div", t, ["img", i]], ...n.attrs.caption ? [["figcaption", n.attrs.caption]] : []];
}, addNodeView() {
  return (n) => new kv({ ...n, isImageSource: this.options.isImageSource });
} });
function wv(n, e) {
  return ({ editor: t, state: i, tr: r, dispatch: s }) => {
    var a;
    if ((t == null ? void 0 : t.isEditable) === !1 || !i.schema.nodes.image || !i.schema.nodes.paragraph || !e || !Number.isInteger(e.from) || !Number.isInteger(e.to) || e.from < 0 || e.to < e.from || e.to > i.doc.content.size) return !1;
    const o = ((a = t == null ? void 0 : t.extensionManager.extensions.find((l) => l.name === "image")) == null ? void 0 : a.options.isImageSource) || Rr;
    if (!n || typeof n != "object" || Array.isArray(n) || !o(n.src)) return !1;
    if (s) {
      r.delete(e.from, e.to);
      const l = i.schema.nodes.image.create(n), d = i.schema.nodes.paragraph.create();
      if (!Fd(r, [l, d])) return !1;
      r.scrollIntoView(), s(_i(r));
    }
    return !0;
  };
}
function xv(n, e) {
  return ({ editor: t, state: i, tr: r, dispatch: s }) => {
    var a;
    if ((t == null ? void 0 : t.isEditable) === !1 || !Number.isInteger(n) || n < 0 || n >= i.doc.childCount || i.doc.child(n).type.name !== "image" || !e || typeof e != "object" || Array.isArray(e)) return !1;
    const o = ((a = t == null ? void 0 : t.extensionManager.extensions.find((l) => l.name === "image")) == null ? void 0 : a.options.isImageSource) || Rr;
    if ("src" in e && !o(e.src) || Object.keys(e).every((l) => e[l] === i.doc.child(n).attrs[l])) return !1;
    if (s) {
      let l = 0;
      for (let d = 0; d < n; d++) l += i.doc.child(d).nodeSize;
      s(_i(r.setNodeMarkup(l, null, { ...i.doc.child(n).attrs, ...e })));
    }
    return !0;
  };
}
function Sv(n, e) {
  return ({ editor: t, state: i, tr: r, dispatch: s }) => {
    var l;
    const o = Number.isInteger(n) && n >= 0 && n < i.doc.content.size ? i.doc.nodeAt(n) : null;
    if ((t == null ? void 0 : t.isEditable) === !1 || (o == null ? void 0 : o.type.name) !== "image" || !e || typeof e != "object" || Array.isArray(e)) return !1;
    const a = ((l = t == null ? void 0 : t.extensionManager.extensions.find((d) => d.name === "image")) == null ? void 0 : l.options.isImageSource) || Rr;
    return "src" in e && !a(e.src) || Object.keys(e).every((d) => e[d] === o.attrs[d]) ? !1 : (s && s(_i(r.setNodeMarkup(n, null, { ...o.attrs, ...e }))), !0);
  };
}
const kf = Rr;
function er(n) {
  var a, l;
  if (typeof n != "string" || (n = n.trim(), !n || n.length > 2048 || /[\x00-\x20\x7f\\]/.test(n))) return null;
  /^[a-z][a-z0-9+.-]*:/i.test(n) || (n = "https://" + n);
  let e;
  try {
    e = new URL(n);
  } catch {
    return null;
  }
  if (!["http:", "https:"].includes(e.protocol) || e.username || e.password || e.port) return null;
  const t = e.hostname.toLowerCase();
  if (/:[0-9]+$/.test(((a = /^[a-z][a-z0-9+.-]*:\/\/([^/?#]*)/i.exec(n)) == null ? void 0 : a[1]) || "")) return null;
  const i = e.pathname.replace(/\/$/, "");
  let r;
  if (["youtu.be", "www.youtu.be"].includes(t) ? r = i.slice(1) : ["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(t) && (r = i === "/watch" ? e.searchParams.get("v") : (l = /^\/(?:embed|shorts|live)\/([^/]+)$/.exec(i)) == null ? void 0 : l[1]), r !== void 0 && /^[a-zA-Z0-9_-]{11}$/.test(r || ""))
    return { provider: "youtube", sourceUrl: "https://www.youtube.com/watch?v=" + r, embedUrl: "https://www.youtube-nocookie.com/embed/" + r };
  if (!["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(t)) return null;
  const s = /^\/(?:video\/)?([1-9][0-9]{0,11})(?:\/([a-fA-F0-9]{6,32}))?$/.exec(i);
  if (!s) return null;
  const o = (s[2] || e.searchParams.get("h") || "").toLowerCase();
  return o && !/^[a-f0-9]{6,32}$/.test(o) ? null : { provider: "vimeo", sourceUrl: "https://vimeo.com/" + s[1] + (o ? "/" + o : ""), embedUrl: "https://player.vimeo.com/video/" + s[1] + (o ? "?h=" + o : "") };
}
function wf(n) {
  return !Number.isSafeInteger(n) || n < 1 ? "PDF" : n < 1024 ? n + " B" : n < 1024 * 1024 ? Math.ceil(n / 1024) + " KB" : (n / (1024 * 1024)).toFixed(1) + " MB";
}
function za(n, e) {
  return n && e(n.src) && typeof n.name == "string" && n.name.length <= 255 && typeof n.title == "string" && n.title.length <= 255 && Number.isSafeInteger(n.size) && n.size >= 0 && n.size <= 1e8;
}
function La(n) {
  return n && er(n.src) && typeof n.title == "string" && n.title.length <= 255 && typeof n.caption == "string" && n.caption.length <= 1e3 && (!n.mediaId || /^[a-f0-9]{64}\.vid$/.test(n.mediaId));
}
function xf(n, e) {
  const t = document.createElement("figure");
  t.className = "content-" + e + " editor-media-placeholder", t.contentEditable = "false";
  const i = document.createElement("span");
  i.className = "media-card-icon";
  const r = document.createElement("span");
  r.className = "media-card-copy";
  const s = document.createElement("strong"), o = document.createElement("small"), a = document.createElement("figcaption");
  function l(d) {
    const u = d.attrs, f = e === "video" ? er(u.src) : null;
    i.textContent = e === "file" ? "PDF" : "▶", s.textContent = u.title || (e === "file" ? u.name || "PDF document" : "Video"), o.textContent = e === "file" ? wf(u.size) + " · " + (u.name || "PDF document") : ((f == null ? void 0 : f.provider) === "youtube" ? "YouTube" : "Vimeo") + " · " + ((f == null ? void 0 : f.sourceUrl) || "Video"), a.textContent = u.caption || "", a.hidden = !u.caption;
  }
  return r.append(s, o), t.append(i, r, a), l(n), { dom: t, update(d) {
    return d.type !== n.type ? !1 : (n = d, l(d), !0);
  } };
}
const S1 = dl.create({ name: "file", group: "rootBlock", atom: !0, selectable: !0, addOptions() {
  return { isFileSource: kf };
}, addAttributes() {
  return { src: { default: "" }, name: { default: "" }, title: { default: "" }, size: { default: 0 } };
}, parseHTML() {
  return [{ tag: "figure.content-file", getAttrs: (n) => {
    var t;
    const e = { src: ((t = n.querySelector("a")) == null ? void 0 : t.getAttribute("href")) || "", name: n.dataset.name || "", title: n.dataset.title || "", size: Number(n.dataset.size || 0) };
    return za(e, this.options.isFileSource) ? e : !1;
  } }];
}, renderHTML({ node: n }) {
  const e = n.attrs, t = za(e, this.options.isFileSource);
  return ["figure", { class: "content-file", "data-type": "fileBlock", "data-name": e.name, "data-title": e.title, "data-size": e.size }, ["a", { href: t ? e.src : null, download: e.name || "", class: "media-file-card" }, ["span", { class: "media-card-icon", "aria-hidden": "true" }, "PDF"], ["span", { class: "media-card-copy" }, ["strong", e.title || e.name || "PDF document"], ["small", wf(e.size)]], ["span", { class: "media-card-download", "aria-hidden": "true" }, "↓"]]];
}, addNodeView() {
  return ({ node: n }) => xf(n, "file");
} }), C1 = dl.create({ name: "video", group: "rootBlock", atom: !0, selectable: !0, addAttributes() {
  return { src: { default: "" }, mediaId: { default: "" }, title: { default: "" }, caption: { default: "" } };
}, parseHTML() {
  return [{ tag: "figure.content-video", getAttrs: (n) => {
    var i;
    const e = { src: n.dataset.source || "", mediaId: n.dataset.mediaId || "", title: n.dataset.title || "", caption: ((i = n.querySelector("figcaption")) == null ? void 0 : i.textContent) || "" }, t = er(e.src);
    return La(e) ? { ...e, src: t.sourceUrl } : !1;
  } }];
}, renderHTML({ node: n }) {
  const e = n.attrs, t = La(e) ? er(e.src) : null;
  return ["figure", { class: "content-video", "data-type": "videoBlock", "data-source": (t == null ? void 0 : t.sourceUrl) || "", "data-media-id": e.mediaId || "", "data-title": e.title }, ...t ? [["div", { class: "video-frame" }, ["iframe", { src: t.embedUrl, title: e.title || (t.provider === "youtube" ? "YouTube video" : "Vimeo video"), loading: "lazy", referrerpolicy: "strict-origin-when-cross-origin", allow: "fullscreen; picture-in-picture; encrypted-media", allowfullscreen: "true" }]]] : [], ...e.caption ? [["figcaption", e.caption]] : []];
}, addNodeView() {
  return ({ node: n }) => xf(n, "video");
} });
function ul(n, e, t) {
  var r;
  if (!["file", "video"].includes(e) || !t || typeof t != "object" || Array.isArray(t)) return !1;
  if (e === "video") return La({ title: "", caption: "", ...t });
  const i = ((r = n == null ? void 0 : n.extensionManager.extensions.find((s) => s.name === "file")) == null ? void 0 : r.options.isFileSource) || kf;
  return za({ name: "", title: "", size: 0, ...t }, i);
}
function Cv(n, e, t) {
  return ({ editor: i, state: r, tr: s, dispatch: o }) => {
    if ((i == null ? void 0 : i.isEditable) === !1 || !r.schema.nodes[n] || !r.schema.nodes.paragraph || !t || !Number.isInteger(t.from) || !Number.isInteger(t.to) || t.from < 0 || t.to < t.from || t.to > r.doc.content.size || !ul(i, n, e)) return !1;
    if (o) {
      s.delete(t.from, t.to);
      const a = n === "video" ? { ...e, src: er(e.src).sourceUrl } : e, l = r.schema.nodes[n].create(a), d = r.schema.nodes.paragraph.create();
      if (!Fd(s, [l, d])) return !1;
      s.scrollIntoView(), o(_i(s));
    }
    return !0;
  };
}
function Mv(n, e, t) {
  return ({ editor: i, state: r, tr: s, dispatch: o }) => {
    if ((i == null ? void 0 : i.isEditable) === !1 || !Number.isInteger(e) || e < 0 || e >= r.doc.childCount || r.doc.child(e).type.name !== n || !ul(i, n, { ...r.doc.child(e).attrs, ...t })) return !1;
    const a = { ...r.doc.child(e).attrs, ...t };
    if (n === "video" && (a.src = er(a.src).sourceUrl), Object.keys(a).every((l) => a[l] === r.doc.child(e).attrs[l])) return !1;
    if (o) {
      let l = 0;
      for (let d = 0; d < e; d++) l += r.doc.child(d).nodeSize;
      o(_i(s.setNodeMarkup(l, null, a)));
    }
    return !0;
  };
}
function Ev(n, e, t) {
  return ({ editor: i, state: r, tr: s, dispatch: o }) => {
    const a = Number.isInteger(e) && e >= 0 && e < r.doc.content.size ? r.doc.nodeAt(e) : null;
    if ((i == null ? void 0 : i.isEditable) === !1 || (a == null ? void 0 : a.type.name) !== n || !ul(i, n, { ...a.attrs, ...t })) return !1;
    const l = { ...a.attrs, ...t };
    return n === "video" && (l.src = er(l.src).sourceUrl), Object.keys(l).every((d) => l[d] === a.attrs[d]) ? !1 : (o && o(_i(s.setNodeMarkup(e, null, l))), !0);
  };
}
var Nv = M('<button type="button" class="media-outline-button"> </button>'), Tv = M('<progress aria-label="Upload progress"></progress>'), Ov = M('<button type="button" class="button button-small"> </button>'), Av = M('<button type="button" class="media-outline-button">Retry unfinished files</button>'), Dv = M('<button type="button" class="media-text-button">Clear results</button>'), Iv = M('<div class="media-upload-queue-actions"><!> <!> <!></div>'), _v = M('<img alt="" loading="lazy" decoding="async"/>'), Rv = M("<span> </span>"), Pv = M('<p class="media-upload-message"> </p>'), Bv = M('<span class="media-upload-selected">· Selected</span>'), zv = M('<button type="button" class="media-text-button">Review</button>'), Lv = M('<li><span class="media-upload-file-preview" aria-hidden="true"><!></span> <div class="media-upload-file-copy"><strong> </strong><small> </small><!></div> <div class="media-upload-file-status"><span> <!></span><!></div></li>'), Fv = M('<section class="media-upload-queue" aria-label="Upload results"><div class="media-upload-summary" tabindex="-1"><div><strong role="status" aria-live="polite" aria-atomic="true"> </strong><p> </p></div> <!> <!></div> <!> <ul></ul></section>'), Vv = M('<div role="group" aria-label="Upload files"><div class="media-upload-heading"><h3> </h3><p> </p></div> <div><span class="media-upload-drop-icon" aria-hidden="true">↑</span> <div class="media-upload-drop-copy"><strong> </strong><p>Up to 20 files at a time. Upload starts immediately.</p></div> <button type="button" class="button button-small">Choose files</button> <input class="media-upload-file-input" type="file" multiple="" tabindex="-1" aria-label="Choose files to upload"/> <p class="media-upload-limits"> </p></div> <!> <p class="media-upload-explainer">Files are saved to the library as they finish. Insert them into your content when you are ready.</p></div>');
function jv(n, e) {
  const t = Ss();
  Oi(e, !0);
  let i = se(e, "kind", 3, "all"), r = se(e, "busy", 3, !1), s = se(e, "checkingSession", 3, !1), o = se(e, "collectionName", 3, ""), a = se(e, "items", 19, () => []), l = se(e, "onretry", 3, null), d = se(e, "onclear", 3, null), u = se(e, "onview", 3, null), f = se(e, "onreview", 3, null), h = se(e, "continueLabel", 3, "View uploaded files"), p = se(e, "selectedIds", 19, () => []), m = z(!1), b = z(void 0), v = z(void 0);
  const w = re(() => i() === "document" ? "application/pdf,.pdf" : i() === "image" ? "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" : "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp,application/pdf,.pdf"), I = re(() => a().filter((H) => H.status === "saved").length), R = re(() => a().filter((H) => H.status === "failed").length), j = re(() => a().filter((H) => ["queued", "uploading", "stopped"].includes(H.status)).length), ce = re(() => a().findIndex((H) => H.status === "uploading") + 1), pe = re(() => a().some((H) => H.status === "queued" || H.retryable && ["failed", "stopped"].includes(H.status))), K = re(() => s() ? "Checking your session…" : r() ? "Uploading " + (c(ce) || c(I) + c(R) + 1) + " of " + a().length : c(j) ? "Upload stopped" : c(R) ? "Upload finished with " + c(R) + " " + (c(R) === 1 ? "file to review" : "files to review") : c(I) + " " + (c(I) === 1 ? "file saved" : "files saved")), F = (H) => {
    var Fe, Ne;
    return ((Fe = H.media) == null ? void 0 : Fe.kind) === "document" || /\.pdf$/i.test(H.name) ? "PDF" : /\.(jpe?g|png|webp)$/i.test(H.name) || ((Ne = H.media) == null ? void 0 : Ne.kind) === "image" ? "Image" : "File";
  }, G = (H) => ({ queued: "Waiting", uploading: "Uploading…", saved: "Saved", failed: "Failed", stopped: "Stopped" })[H] || H;
  function de() {
    var H, Fe;
    (H = c(v)) == null || H.focus({ preventScroll: !0 }), (Fe = c(v)) == null || Fe.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function X(H) {
    const Fe = Array.from(H.currentTarget.files || []);
    H.currentTarget.value = "", Fe.length && !r() && e.onfiles(Fe);
  }
  function oe(H) {
    var Fe, Ne, bt;
    return Array.from(((Fe = H.dataTransfer) == null ? void 0 : Fe.types) || []).includes("Files") || !!((bt = (Ne = H.dataTransfer) == null ? void 0 : Ne.files) != null && bt.length);
  }
  function Xe(H) {
    oe(H) && (H.preventDefault(), H.dataTransfer && (H.dataTransfer.dropEffect = r() ? "none" : "copy"), y(m, !r()));
  }
  function qe(H) {
    H.currentTarget.contains(H.relatedTarget) || y(m, !1);
  }
  function le(H) {
    var Ne;
    if (!oe(H)) return;
    H.preventDefault(), y(m, !1);
    const Fe = Array.from(((Ne = H.dataTransfer) == null ? void 0 : Ne.files) || []);
    Fe.length && !r() && e.onfiles(Fe);
  }
  var Ie = { focusResults: de }, P = Vv();
  let $;
  var ge = C(P), rt = C(ge), ct = _(rt, !0), st = k(rt), ue = _(st, !0), Oe = k(ge, 2);
  let yt;
  var dt = k(C(Oe), 2), $t = C(dt), on = _($t, !0), Ge = k(dt, 2), xt = k(Ge, 2);
  nn(xt, (H) => y(b, H), () => c(b));
  var fn = k(xt, 2), Tn = _(fn, !0), ir = k(Oe, 2);
  {
    var kn = (H) => {
      var Fe = Fv(), Ne = C(Fe), bt = C(Ne), Ut = C(bt), q = _(Ut, !0), an = k(Ut), wn = _(an), xn = k(bt, 2);
      {
        var ut = (Se) => {
          var E = Nv(), J = _(E, !0);
          T(() => A(J, s() ? "Stop checking" : "Stop uploading")), B("click", E, function(...Q) {
            var Ce;
            (Ce = e.onstop) == null || Ce.apply(this, Q);
          }), S(Se, E);
        };
        D(xn, (Se) => {
          r() && Se(ut);
        });
      }
      var we = k(xn, 2);
      {
        var Qt = (Se) => {
          var E = Tv();
          T(() => {
            O(E, "max", a().length), fs(E, s() || a().length === 1 ? void 0 : c(I) + c(R));
          }), S(Se, E);
        };
        D(we, (Se) => {
          r() && Se(Qt);
        });
      }
      nn(Ne, (Se) => y(v, Se), () => c(v));
      var Zt = k(Ne, 2);
      {
        var qt = (Se) => {
          var E = Iv(), J = C(E);
          {
            var Q = ($e) => {
              var Et = Ov(), Nt = _(Et, !0);
              T(() => A(Nt, h())), B("click", Et, () => u()()), S($e, Et);
            };
            D(J, ($e) => {
              c(I) && u() && $e(Q);
            });
          }
          var Ce = k(J, 2);
          {
            var ft = ($e) => {
              var Et = Av();
              B("click", Et, function(...Nt) {
                var Be;
                (Be = l()) == null || Be.apply(this, Nt);
              }), S($e, Et);
            };
            D(Ce, ($e) => {
              l() && c(pe) && $e(ft);
            });
          }
          var Ve = k(Ce, 2);
          {
            var Kt = ($e) => {
              var Et = Dv();
              B("click", Et, function(...Nt) {
                var Be;
                (Be = d()) == null || Be.apply(this, Nt);
              }), S($e, Et);
            };
            D(Ve, ($e) => {
              d() && $e(Kt);
            });
          }
          S(Se, E);
        };
        D(Zt, (Se) => {
          r() || Se(qt);
        });
      }
      var jn = k(Zt, 2);
      Gn(jn, 21, a, (Se) => Se.id, (Se, E) => {
        var J = Lv(), Q = C(J), Ce = C(Q);
        {
          var ft = (je) => {
            var _e = _v();
            T(() => O(_e, "src", c(E).media.thumbnailSrc)), S(je, _e);
          }, Ve = (je) => {
            var _e = Rv(), ot = _(_e, !0);
            T((ar) => A(ot, ar), [() => F(c(E)) === "PDF" ? "PDF" : F(c(E)) === "Image" ? "▧" : "↥"]), S(je, _e);
          };
          D(Ce, (je) => {
            var _e;
            c(E).status === "saved" && ((_e = c(E).media) != null && _e.thumbnailSrc) ? je(ft) : je(Ve, -1);
          });
        }
        var Kt = k(Q, 2), $e = C(Kt), Et = _($e, !0), Nt = k($e), Be = _(Nt), rr = k(Nt);
        {
          var en = (je) => {
            var _e = Pv(), ot = _(_e, !0);
            T(() => A(ot, c(E).message)), S(je, _e);
          };
          D(rr, (je) => {
            c(E).message && je(en);
          });
        }
        var Ht = k(Kt, 2), sr = C(Ht), Ri = C(sr), Ts = k(Ri);
        {
          var ht = (je) => {
            var _e = Bv();
            S(je, _e);
          }, Wn = re(() => c(E).status === "saved" && c(E).media && p().includes(c(E).media.id));
          D(Ts, (je) => {
            c(Wn) && je(ht);
          });
        }
        var or = k(sr);
        {
          var pt = (je) => {
            var _e = zv();
            T(() => O(_e, "aria-label", "Review " + c(E).name)), B("click", _e, () => f()(c(E).media)), S(je, _e);
          };
          D(or, (je) => {
            !r() && c(E).status === "saved" && c(E).media && f() && je(pt);
          });
        }
        T((je, _e, ot, ar) => {
          O(J, "data-upload-status", c(E).status), O(J, "data-selected", je), A(Et, c(E).name), A(Be, `${_e ?? ""} · ${ot ?? ""}`), A(Ri, ar);
        }, [() => c(E).media && p().includes(c(E).media.id) ? "true" : void 0, () => F(c(E)), () => so(c(E).bytes), () => G(c(E).status)]), S(Se, J);
      }), T(() => {
        A(q, c(K)), A(wn, `${c(I) ?? ""} saved · ${c(R) ?? ""} failed · ${c(j) ?? ""} remaining`);
      }), S(H, Fe);
    };
    D(ir, (H) => {
      a().length && H(kn);
    });
  }
  return T(() => {
    $ = dn(P, 1, "media-upload-panel", null, $, { "is-dragging": c(m) }), A(ct, i() === "image" ? "Add images" : i() === "document" ? "Add PDF documents" : "Add files to your library"), A(ue, o() ? "New files are added to " + o() + "." : "Saved to your site library. Collections are optional."), yt = dn(Oe, 1, "media-upload-dropzone", null, yt, { "is-busy": r() }), A(on, s() ? "Checking your session" : r() ? "Your files are uploading" : "Drop files here"), Ge.disabled = r(), O(Ge, "aria-controls", t + "-files"), O(Ge, "aria-describedby", t + "-limits"), O(xt, "id", t + "-files"), O(xt, "accept", c(w)), xt.disabled = r(), O(xt, "aria-describedby", t + "-limits"), O(fn, "id", t + "-limits"), A(Tn, i() === "document" ? "PDF · Up to 10 MB each" : i() === "image" ? "JPEG, PNG, WebP · Up to 2 MB and 20 megapixels each" : "Images: JPEG, PNG, WebP · 2 MB / 20 megapixels each. PDFs: 10 MB each.");
  }), Vi("dragover", P, Xe), Vi("dragleave", P, qe), Vi("drop", P, le), B("click", Ge, () => {
    var H;
    return (H = c(b)) == null ? void 0 : H.click();
  }), B("change", xt, X), S(n, P), Ai(Ie);
}
tr(["click", "change"]);
var id = M("<li> </li>"), Wv = M("<option> </option>"), Uv = M('<button type="button" class="media-outline-button">Restore selected</button>'), qv = M('<button type="button" class="media-outline-button">Archive selected</button><p class="media-bulk-note">Archiving hides files from new selections. Existing content keeps working.</p>', 1), Kv = M('<p class="media-bulk-note">Select 1–20 active images to create a gallery.</p>'), Hv = M('<button type="button" class="button button-small">Create gallery</button><!>', 1), Jv = M('<ul class="media-bulk-names"><!><!></ul> <label>Collection<select aria-label="Collection for selected files"><option disabled="">Choose collection</option><option>No collection</option><!></select></label> <button type="button" class="media-outline-button">Move selected</button> <!> <!>', 1), Gv = M('<button type="button" class="media-outline-button">Reload library</button>'), Yv = M('<div class="media-metadata-error" role="alert"><p> </p><!></div>'), Xv = M('<aside class="media-placement media-bulk-panel" tabindex="-1" aria-label="Selected files"><button type="button" class="media-text-button media-back-to-library">← Back to files</button> <h3> </h3> <div class="media-bulk-selection"><button type="button" class="media-text-button"> </button><button type="button" class="media-text-button">Clear selection</button></div> <p class="media-bulk-note">Choose files in the results. Load more to include additional visible files.</p> <!> <!></aside>');
function $v(n, e) {
  Oi(e, !0);
  let t = se(e, "panel", 15), i = se(e, "folder", 15);
  var r = Xv(), s = C(r), o = k(s, 2), a = _(o), l = k(o, 2), d = C(l), u = _(d), f = k(d), h = k(l, 4);
  {
    var p = (v) => {
      var w = Jv(), I = wt(w), R = C(I);
      Gn(R, 17, () => e.selected.slice(0, 5), wi, (P, $) => {
        var ge = id(), rt = _(ge, !0);
        T(() => A(rt, c($).name)), S(P, ge);
      });
      var j = k(R);
      {
        var ce = (P) => {
          var $ = id(), ge = _($);
          T(() => A(ge, `+${e.selected.length - 5} more`)), S(P, $);
        };
        D(j, (P) => {
          e.selected.length > 5 && P(ce);
        });
      }
      var pe = k(I, 2), K = k(C(pe)), F = C(K);
      F.value = F.__value = "__choose__";
      var G = k(F);
      G.value = G.__value = "";
      var de = k(G);
      Gn(de, 17, () => e.folders, wi, (P, $, ge, rt) => {
        var ct = Wv(), st = _(ct, !0), ue = {};
        T(() => {
          A(st, c($).name), ue !== (ue = c($).id) && (ct.value = (ct.__value = ue) ?? "");
        }), S(P, ct);
      }), kr(K);
      var X = k(pe, 2), oe = k(X, 2);
      {
        var Xe = (P) => {
          var $ = Uv();
          T(() => $.disabled = e.busy || e.conflict), B("click", $, () => e.onbatch("restore")), S(P, $);
        }, qe = (P) => {
          var $ = qv(), ge = wt($);
          T(() => ge.disabled = e.busy || e.conflict), B("click", ge, () => e.onbatch("archive")), S(P, $);
        };
        D(oe, (P) => {
          e.archived ? P(Xe) : P(qe, -1);
        });
      }
      var le = k(oe, 2);
      {
        var Ie = (P) => {
          var $ = Hv(), ge = wt($), rt = k(ge);
          {
            var ct = (st) => {
              var ue = Kv();
              S(st, ue);
            };
            D(rt, (st) => {
              e.canCreateGallery || st(ct);
            });
          }
          T(() => ge.disabled = e.busy || !e.canCreateGallery), B("click", ge, function(...st) {
            var ue;
            (ue = e.oncreategallery) == null || ue.apply(this, st);
          }), S(P, $);
        };
        D(le, (P) => {
          e.galleryAvailable && P(Ie);
        });
      }
      T(() => {
        K.disabled = e.busy, X.disabled = e.busy || e.conflict || i() === "__choose__";
      }), sd(K, i), B("click", X, () => e.onbatch("move")), S(v, w);
    };
    D(h, (v) => {
      e.selected.length && v(p);
    });
  }
  var m = k(h, 2);
  {
    var b = (v) => {
      var w = Yv(), I = C(w), R = _(I, !0), j = k(I);
      {
        var ce = (pe) => {
          var K = Gv();
          B("click", K, function(...F) {
            var G;
            (G = e.onreload) == null || G.apply(this, F);
          }), S(pe, K);
        };
        D(j, (pe) => {
          e.conflict && pe(ce);
        });
      }
      T(() => A(R, e.error)), S(v, w);
    };
    D(m, (v) => {
      e.error && v(b);
    });
  }
  nn(r, (v) => t(v), () => t()), T(() => {
    O(r, "id", e.id), A(a, `${e.selected.length ?? ""} ${e.selected.length === 1 ? "file" : "files"} selected`), d.disabled = e.busy || !e.visibleCount, A(u, `Select visible${e.visibleCount > e.limit ? " (up to " + e.limit + ")" : ""}`), f.disabled = e.busy || !e.selected.length;
  }), B("click", s, function(...v) {
    var w;
    (w = e.onback) == null || w.apply(this, v);
  }), B("click", d, function(...v) {
    var w;
    (w = e.onselectvisible) == null || w.apply(this, v);
  }), B("click", f, function(...v) {
    var w;
    (w = e.onclear) == null || w.apply(this, v);
  }), S(n, r), Ai();
}
tr(["click"]);
var Qv = M("<a> </a>"), Zv = M("<strong> </strong>"), e0 = M("<li><!><small> <!></small></li>"), t0 = M("<ul></ul>"), n0 = M("<p>Not used in saved content yet.</p>"), i0 = M('<div class="media-usage"><span class="media-section-label">Used in</span><!></div>');
function r0(n, e) {
  Oi(e, !0);
  let t = se(e, "usages", 19, () => []), i = se(e, "editUrl", 3, null);
  const r = { page: "Page", post: "Post", gallery: "Gallery", pattern: "Pattern", theme: "Theme area" }, s = (f) => Object.hasOwn(r, f) ? r[f] : f, o = (f) => f.draft && f.published ? "Draft and live" : f.published ? "Live" : "Draft";
  var a = i0(), l = k(C(a));
  {
    var d = (f) => {
      var h = t0();
      Gn(h, 21, t, wi, (p, m) => {
        const b = re(() => {
          var F;
          return (F = i()) == null ? void 0 : F(c(m));
        });
        var v = e0(), w = C(v);
        {
          var I = (F) => {
            var G = Qv(), de = _(G, !0);
            T(() => {
              O(G, "href", c(b)), A(de, c(m).title);
            }), S(F, G);
          }, R = (F) => {
            var G = Zv(), de = _(G, !0);
            T(() => A(de, c(m).title)), S(F, G);
          };
          D(w, (F) => {
            c(b) ? F(I) : F(R, -1);
          });
        }
        var j = k(w), ce = C(j), pe = k(ce);
        {
          var K = (F) => {
            var G = ro();
            T((de) => A(G, `· ${de ?? ""}`), [() => o(c(m))]), S(F, G);
          };
          D(pe, (F) => {
            (c(m).draft || c(m).published) && F(K);
          });
        }
        T((F) => A(ce, F), [() => s(c(m).type)]), S(p, v);
      }), S(f, h);
    }, u = (f) => {
      var h = n0();
      S(f, h);
    };
    D(l, (f) => {
      var h;
      (h = t()) != null && h.length ? f(d) : f(u, -1);
    });
  }
  S(n, a), Ai();
}
var s0 = M(`<div class="media-upload-panel media-video-link"><div class="media-upload-heading"><span aria-hidden="true">▷</span><h3>Add a video link</h3><p>Paste a YouTube or Vimeo link. Save it once, then reuse the video across your site.</p></div> <label>Video link</label> <input type="url" placeholder="https://www.youtube.com/watch?v=…"/> <p class="microcopy">Use the video's page or share link. No embed code or file upload needed.</p> <label>Library name <span class="muted">(optional)</span></label> <input type="text" maxlength="200" placeholder="A memorable name for this video"/> <button type="button" class="button media-upload-button"> </button></div>`);
function o0(n, e) {
  const t = Ss();
  Oi(e, !0);
  let i = se(e, "url", 15, ""), r = se(e, "name", 15, ""), s = se(e, "busy", 3, !1), o;
  function a() {
    o == null || o.focus();
  }
  var l = { focus: a }, d = s0(), u = k(C(d), 2), f = k(u, 2);
  nn(f, (v) => o = v, () => o);
  var h = k(f, 4), p = k(h, 2), m = k(p, 2), b = _(m, !0);
  return T((v) => {
    O(u, "for", t + "-url"), O(f, "id", t + "-url"), f.disabled = s(), O(h, "for", t + "-name"), O(p, "id", t + "-name"), p.disabled = s(), m.disabled = v, A(b, s() ? "Saving video…" : "Save video to library");
  }, [() => s() || !i().trim()]), B("keydown", f, (v) => {
    v.key === "Enter" && (v.preventDefault(), i().trim() && !s() && e.onsave());
  }), Bn(f, i), B("keydown", p, (v) => {
    v.key === "Enter" && (v.preventDefault(), i().trim() && !s() && e.onsave());
  }), Bn(p, r), B("click", m, function(...v) {
    var w;
    (w = e.onsave) == null || w.apply(this, v);
  }), S(n, d), Ai(l);
}
tr(["keydown", "click"]);
const a0 = () => globalThis.crypto.randomUUID().replaceAll("-", "");
class l0 {
  constructor({ upload: e, onItem: t = () => {
  }, onState: i = () => {
  }, onComplete: r = () => {
  }, makeKey: s = a0 }) {
    this.upload = e, this.onItem = t, this.onState = i, this.onComplete = r, this.makeKey = s, this.entries = [], this.running = !1, this.stopped = !1, this.destroyed = !1, this.controller = null;
  }
  state() {
    const e = this.entries.map(({ key: t, file: i, status: r, message: s, retryable: o, media: a }) => ({ id: t, name: i.name, bytes: i.size, status: r, message: s, retryable: o, media: a }));
    return { items: e, running: this.running, saved: e.filter((t) => t.status === "saved").length, failed: e.filter((t) => t.status === "failed").length, stopped: this.stopped };
  }
  notify() {
    this.destroyed || this.onState(this.state());
  }
  async start(e, { folderId: t = null, kind: i = "all" } = {}) {
    if (this.running || !e.length) return null;
    if (e.length > 20) throw new Error("Choose up to 20 files at a time.");
    return this.folderId = t, this.kind = i, this.entries = e.map((r) => ({ key: this.makeKey(), file: r, status: "queued", message: "", retryable: !0, media: null })), this.run();
  }
  async retry() {
    if (this.running) return null;
    for (const e of this.entries)
      e.retryable && ["failed", "stopped"].includes(e.status) && (e.status = "queued", e.message = "");
    return this.run();
  }
  async run() {
    if (this.destroyed || !this.entries.some((t) => t.status === "queued")) return null;
    this.running = !0, this.stopped = !1, this.notify();
    try {
      for (const t of this.entries) {
        if (this.stopped || this.destroyed) break;
        if (t.status !== "queued") continue;
        const i = mh(t.file, this.kind);
        if (i) {
          t.status = "failed", t.message = i, t.retryable = !1, this.notify();
          continue;
        }
        t.status = "uploading", t.message = "", this.controller = new AbortController(), this.notify();
        try {
          const r = await this.upload(t.file, this.folderId, { signal: this.controller.signal, uploadKey: t.key });
          if (this.destroyed) return null;
          t.status = "saved", t.retryable = !1, t.media = r;
          try {
            await this.onItem(r);
          } catch {
            t.message = "Saved. Refresh the library to view this item.";
          }
        } catch (r) {
          if (this.destroyed) return null;
          t.status = this.stopped ? "stopped" : "failed", t.message = this.stopped ? "Stopped. Retry to continue." : r.message || "This file could not be uploaded.", t.retryable = ![400, 413, 415, 422].includes(r.status), [401, 403].includes(r.status) && (this.stopped = !0);
        } finally {
          this.controller = null, this.notify();
        }
      }
    } finally {
      this.running = !1, this.notify();
    }
    if (this.destroyed) return null;
    const e = this.state();
    return await this.onComplete(e), e;
  }
  stop() {
    var e;
    this.stopped = !0, (e = this.controller) == null || e.abort();
  }
  clear() {
    this.running || (this.entries = [], this.notify());
  }
  dispose() {
    this.destroyed = !0, this.stop();
  }
}
var c0 = M('<img alt="" loading="lazy" decoding="async"/>'), d0 = M('<span><span aria-hidden="true"> </span><small> </small></span>'), u0 = M('<span class="media-selected-check" aria-hidden="true">✓</span>'), f0 = M("<time> </time>"), h0 = M('<li><button type="button"><span class="media-image-thumb"><!> <!></span> <span class="media-item-copy"><strong> </strong><small> <!></small></span> <span class="media-item-state"><span> </span><!></span></button></li>'), p0 = M('<ul aria-label="Media"></ul>');
function m0(n, e) {
  Oi(e, !0);
  let t = se(e, "view", 3, "grid"), i = se(e, "standalone", 3, !1), r = se(e, "bulk", 3, !1), s = se(e, "busy", 3, !1), o = se(e, "excludedIds", 19, () => []), a = se(e, "multiple", 3, !1);
  const l = (h) => h ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(h)) : "", d = (h) => {
    var p;
    return (h.usages || []).some((m) => m.published) ? "Live" : (p = h.usages) != null && p.length ? "In use" : "Unused";
  };
  var u = p0();
  let f;
  Gn(u, 21, () => e.items, (h) => h.id, (h, p) => {
    var m = h0(), b = C(m);
    let v;
    var w = C(b), I = C(w);
    {
      var R = (ue) => {
        var Oe = c0();
        T(() => O(Oe, "src", c(p).thumbnailSrc || c(p).src)), S(ue, Oe);
      }, j = re(() => Jn(c(p)) === "image"), ce = (ue) => {
        var Oe = d0();
        let yt;
        var dt = C(Oe), $t = _(dt, !0), on = k(dt), Ge = _(on, !0);
        T((xt, fn, Tn) => {
          yt = dn(Oe, 1, "media-kind-thumbnail", null, yt, { "is-video": xt }), A($t, fn), A(Ge, Tn);
        }, [() => Jn(c(p)) === "video", () => Jn(c(p)) === "video" ? "▷" : "PDF", () => oo(c(p))]), S(ue, Oe);
      };
      D(I, (ue) => {
        c(j) ? ue(R) : ue(ce, -1);
      });
    }
    var pe = k(I, 2);
    {
      var K = (ue) => {
        var Oe = u0();
        S(ue, Oe);
      }, F = re(() => e.isSelected(c(p)));
      D(pe, (ue) => {
        c(F) && ue(K);
      });
    }
    var G = k(w, 2), de = C(G), X = _(de, !0), oe = k(de), Xe = C(oe), qe = k(Xe);
    {
      var le = (ue) => {
        var Oe = ro();
        T((yt) => A(Oe, `· ${yt ?? ""}`), [() => so(c(p).bytes)]), S(ue, Oe);
      }, Ie = re(() => Jn(c(p)) !== "video");
      D(qe, (ue) => {
        c(Ie) && ue(le);
      });
    }
    var P = k(G, 2), $ = C(P);
    let ge;
    var rt = _($, !0), ct = k($);
    {
      var st = (ue) => {
        var Oe = f0(), yt = _(Oe, !0);
        T((dt) => {
          O(Oe, "datetime", c(p).createdAt), A(yt, dt);
        }, [() => l(c(p).createdAt)]), S(ue, Oe);
      };
      D(ct, (ue) => {
        t() === "list" && c(p).createdAt && ue(st);
      });
    }
    T((ue, Oe, yt, dt, $t, on, Ge, xt) => {
      O(b, "data-media-id", c(p).id), O(b, "aria-pressed", ue), O(b, "aria-label", Oe), O(b, "title", yt), b.disabled = dt, v = dn(b, 1, "", null, v, { selected: $t }), A(X, c(p).name), A(Xe, on), ge = dn($, 1, "media-usage-badge", null, ge, { "is-live": Ge }), A(rt, xt);
    }, [() => e.isSelected(c(p)), () => (r() ? e.isSelected(c(p)) ? "Deselect " : "Select " : i() ? "View details for " : "Choose ") + c(p).name, () => a() && o().includes(c(p).id) ? "Already in this gallery" : void 0, () => s() || a() && o().includes(c(p).id), () => e.isSelected(c(p)), () => Jn(c(p)) === "image" ? c(p).width + " × " + c(p).height : oo(c(p)), () => d(c(p)) === "Live", () => c(p).archived ? "Archived" : d(c(p))]), B("click", b, (ue) => e.onchoose(c(p), ue)), S(h, m);
  }), T(() => f = dn(u, 1, "media-image-grid", null, f, { "media-list-view": t() === "list" })), S(n, u), Ai();
}
tr(["click"]);
var g0 = M('<p class="media-copy-status" role="status"> </p>'), y0 = M('<a target="_blank" rel="noopener noreferrer"> </a>'), b0 = M("<a>Download original</a>"), v0 = M('<p class="media-access-note"><strong> </strong> </p>'), k0 = M('<p class="media-access-note">Archived. Existing placements keep working.</p>'), w0 = M('<label>Default alternative text<input maxlength="500" placeholder="Describe the image, or leave empty for decoration"/></label>'), x0 = M('<label>Default caption<textarea maxlength="1000" rows="3" placeholder="Optional context for new insertions"></textarea></label>'), S0 = M("<div><dt>Original file</dt><dd> </dd></div>"), C0 = M("<div><dt>Added</dt><dd><time> </time></dd></div>"), M0 = M('<button type="button" class="media-outline-button">Reload latest details</button>'), E0 = M('<div class="media-metadata-error" role="alert"><p> </p><!></div>'), N0 = M('<div class="media-discard" role="alert"><strong>Discard unsaved library details?</strong><p>Your changes have not been saved.</p><div><button type="button" class="media-outline-button">Discard changes</button><button type="button" class="media-text-button">Keep editing</button></div></div>'), T0 = M('<section class="media-asset-details" aria-label="Library details"><div class="media-url-field"><label> </label> <div><input class="media-copy-link" readonly=""/><button type="button" class="media-outline-button">Copy URL</button></div></div> <!> <div class="media-original-actions"><!><!></div> <!> <!> <fieldset class="media-metadata-fields"><legend>Library details</legend> <label>Library name<input maxlength="200"/></label> <!> <!> <p class="media-defaults-note">Defaults fill new insertions. Existing pages and galleries keep their own text.</p> <button type="button" class="button button-small"> </button></fieldset> <dl class="media-file-details"><!> <!></dl> <div class="media-asset-archive"><button type="button" class="media-text-button"> </button><p> </p></div> <!> <!></section>');
function O0(n, e) {
  const t = Ss();
  Oi(e, !0);
  let i = se(e, "ondirtychange", 3, () => {
  }), r = se(e, "onbusychange", 3, () => {
  });
  const s = Zr(() => ({ name: e.item.name || "", alt: e.item.alt || "", caption: e.item.caption || "" }));
  let o = z(cn(s.name)), a = z(cn(s.alt)), l = z(cn(s.caption)), d = z(!1), u = z(""), f = z(!1), h = z(null), p = z(""), m = z(void 0), b = z(void 0), v = z(void 0);
  const w = re(() => Jn(e.item)), I = re(() => c(o) !== s.name || c(a) !== s.alt || c(l) !== s.caption), R = re(() => (e.item.usages || []).some((E) => E.published)), j = re(() => new URL(e.item.src, window.location.href).href);
  rs(() => {
    i()(c(I));
  }), rs(() => {
    if (c(d))
      return r()(!0), () => r()(!1);
  }), rs(() => {
    if (!c(I)) return;
    const E = (J) => {
      J.preventDefault(), J.returnValue = "";
    };
    return window.addEventListener("beforeunload", E), () => window.removeEventListener("beforeunload", E);
  });
  function ce(E) {
    return c(d) ? !1 : c(I) ? (y(h, E, !0), Mn().then(() => {
      var J;
      return (J = c(b)) == null ? void 0 : J.focus();
    }), !1) : (E == null || E(), !0);
  }
  async function pe() {
    if (!(c(d) || c(f) || e.item.archived || !c(I))) {
      y(d, !0), y(u, "");
      try {
        const E = await e.media.updateItem(e.item.id, { version: e.item.version, name: c(o).trim(), alt: c(a), caption: c(l) });
        e.onupdated(E);
      } catch (E) {
        y(f, E.status === 409), y(u, c(f) ? "This item changed elsewhere. Your edits are still here. Reload the latest details before saving again." : E.message || "The details could not be saved.", !0);
      } finally {
        y(d, !1);
      }
    }
  }
  async function K() {
    if (!(c(d) || c(I))) {
      y(d, !0), y(u, "");
      try {
        e.onupdated(await (e.item.archived ? e.media.restoreItem(e.item.id, e.item.version) : e.media.archiveItem(e.item.id, e.item.version)));
      } catch (E) {
        y(f, E.status === 409), y(u, E.message || "The item could not be updated.", !0);
      } finally {
        y(d, !1);
      }
    }
  }
  async function F() {
    var E, J;
    try {
      await navigator.clipboard.writeText(c(j)), y(p, c(w) !== "video" && !c(R) ? "File URL copied. Editors must sign in to open it." : "URL copied.", !0);
    } catch {
      y(p, "Copy the selected URL."), (E = c(m)) == null || E.focus(), (J = c(m)) == null || J.select();
    }
  }
  var G = { requestLeave: ce }, de = T0(), X = C(de), oe = C(X), Xe = _(oe, !0), qe = k(oe, 2), le = C(qe);
  nn(le, (E) => y(m, E), () => c(m));
  var Ie = k(le), P = k(X, 2);
  {
    var $ = (E) => {
      var J = g0(), Q = _(J, !0);
      T(() => A(Q, c(p))), S(E, J);
    };
    D(P, (E) => {
      c(p) && E($);
    });
  }
  var ge = k(P, 2), rt = C(ge);
  {
    var ct = (E) => {
      var J = y0(), Q = _(J, !0);
      T(() => {
        O(J, "href", e.item.src), A(Q, c(w) === "video" ? "Open video ↗" : "Open original ↗");
      }), S(E, J);
    };
    D(rt, (E) => {
      c(w) !== "document" && E(ct);
    });
  }
  var st = k(rt);
  {
    var ue = (E) => {
      var J = b0();
      T(() => {
        O(J, "href", e.item.src), O(J, "download", e.item.filename || e.item.name);
      }), S(E, J);
    };
    D(st, (E) => {
      c(w) !== "video" && E(ue);
    });
  }
  var Oe = k(ge, 2);
  {
    var yt = (E) => {
      var J = v0(), Q = C(J), Ce = _(Q, !0), ft = k(Q);
      T(() => {
        A(Ce, c(R) ? "Live file" : "Not published"), A(ft, ` · ${c(R) ? "Visitors can open this file." : "Visible to editors until used in published content."}`);
      }), S(E, J);
    };
    D(Oe, (E) => {
      c(w) !== "video" && E(yt);
    });
  }
  var dt = k(Oe, 2);
  {
    var $t = (E) => {
      var J = k0();
      S(E, J);
    };
    D(dt, (E) => {
      e.item.archived && E($t);
    });
  }
  var on = k(dt, 2), Ge = k(C(on), 2), xt = k(C(Ge));
  nn(xt, (E) => y(v, E), () => c(v));
  var fn = k(Ge, 2);
  {
    var Tn = (E) => {
      var J = w0(), Q = k(C(J));
      T(() => {
        O(J, "for", t + "-alt"), O(Q, "id", t + "-alt");
      }), Bn(Q, () => c(a), (Ce) => y(a, Ce)), S(E, J);
    };
    D(fn, (E) => {
      c(w) === "image" && E(Tn);
    });
  }
  var ir = k(fn, 2);
  {
    var kn = (E) => {
      var J = x0(), Q = k(C(J));
      T(() => {
        O(J, "for", t + "-caption"), O(Q, "id", t + "-caption");
      }), Bn(Q, () => c(l), (Ce) => y(l, Ce)), S(E, J);
    };
    D(ir, (E) => {
      c(w) !== "document" && E(kn);
    });
  }
  var H = k(ir, 4), Fe = _(H, !0), Ne = k(on, 2), bt = C(Ne);
  {
    var Ut = (E) => {
      var J = S0(), Q = k(C(J)), Ce = _(Q, !0);
      T(() => A(Ce, e.item.filename)), S(E, J);
    };
    D(bt, (E) => {
      e.item.filename && E(Ut);
    });
  }
  var q = k(bt, 2);
  {
    var an = (E) => {
      var J = C0(), Q = k(C(J)), Ce = C(Q), ft = _(Ce, !0);
      T((Ve) => {
        O(Ce, "datetime", e.item.createdAt), A(ft, Ve);
      }, [() => new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(e.item.createdAt))]), S(E, J);
    };
    D(q, (E) => {
      e.item.createdAt && E(an);
    });
  }
  var wn = k(Ne, 2), xn = C(wn), ut = _(xn, !0), we = k(xn), Qt = _(we, !0), Zt = k(wn, 2);
  {
    var qt = (E) => {
      var J = E0(), Q = C(J), Ce = _(Q, !0), ft = k(Q);
      {
        var Ve = (Kt) => {
          var $e = M0();
          B("click", $e, () => ce(e.onreload)), S(Kt, $e);
        };
        D(ft, (Kt) => {
          c(f) && Kt(Ve);
        });
      }
      T(() => A(Ce, c(u))), S(E, J);
    };
    D(Zt, (E) => {
      c(u) && E(qt);
    });
  }
  var jn = k(Zt, 2);
  {
    var Se = (E) => {
      var J = N0(), Q = k(C(J), 2), Ce = C(Q), ft = k(Ce);
      nn(ft, (Ve) => y(b, Ve), () => c(b)), B("click", Ce, () => {
        const Ve = c(h);
        y(h, null), Ve == null || Ve();
      }), B("click", ft, () => {
        y(h, null), Mn().then(() => {
          var Ve;
          return (Ve = c(v)) == null ? void 0 : Ve.focus();
        });
      }), S(E, J);
    };
    D(jn, (E) => {
      c(h) && E(Se);
    });
  }
  return T((E) => {
    O(oe, "for", t + "-url"), A(Xe, c(w) === "video" ? "Video URL" : "File URL"), O(le, "id", t + "-url"), fs(le, c(j)), on.disabled = c(d) || e.item.archived, O(Ge, "for", t + "-name"), O(xt, "id", t + "-name"), H.disabled = E, A(Fe, c(d) ? "Saving…" : "Save library details"), xn.disabled = c(d) || c(I) || c(f), A(ut, c(d) ? "Saving…" : e.item.archived ? "Restore media" : "Archive media"), A(Qt, e.item.archived ? "Restore to choose this item in new content." : "Hide from new selections. Existing content keeps working.");
  }, [() => !c(I) || !c(o).trim() || c(f)]), B("click", le, (E) => E.currentTarget.select()), B("click", Ie, F), Bn(xt, () => c(o), (E) => y(o, E)), B("click", H, pe), B("click", xn, K), S(n, de), Ai(G);
}
tr(["click"]);
var A0 = M('<p class="image-adjustment-hint svelte-wbyke2">Rotation is available when the image finishes loading.</p>'), D0 = M('<button type="button" class="svelte-wbyke2"> </button>'), I0 = M('<fieldset class="image-adjustments svelte-wbyke2"><legend class="svelte-wbyke2">Image adjustments</legend> <label class="image-width-heading svelte-wbyke2">Width <span class="svelte-wbyke2"> </span></label> <div class="image-width-controls svelte-wbyke2"><input type="range" min="10" max="100" step="1" aria-label="Image width" class="svelte-wbyke2"/> <div class="image-width-number svelte-wbyke2"><input type="number" min="10" max="100" step="1" aria-label="Image width percent" class="svelte-wbyke2"/><span aria-hidden="true" class="svelte-wbyke2">%</span></div></div> <span class="image-adjustment-label svelte-wbyke2">Orientation <small class="svelte-wbyke2"> </small></span> <div class="image-orientation-controls svelte-wbyke2"><button type="button" title="Rotate 90° counterclockwise" aria-label="Rotate image left" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↶</span> Rotate left</button> <button type="button" title="Rotate 90° clockwise" aria-label="Rotate image right" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↷</span> Rotate right</button> <button type="button" aria-label="Flip image horizontally" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↔</span> Flip horizontal</button> <button type="button" aria-label="Flip image vertically" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↕</span> Flip vertical</button></div> <!> <span class="image-adjustment-label svelte-wbyke2">Position</span> <div class="image-position-controls svelte-wbyke2" role="group" aria-label="Image position"></div> <button type="button" class="image-reset-adjustments svelte-wbyke2">Reset adjustments</button></fieldset>');
function _0(n, e) {
  const t = Ss();
  Oi(e, !0);
  let i = se(e, "value", 31, () => cn({ width: null, rotation: 0, flipX: !1, flipY: !1, imageAlign: "center" })), r = se(e, "size", 15, "full"), s = se(e, "disabled", 3, !1), o = se(e, "canRotate", 3, !1);
  const a = t + "-image-width", l = re(() => i().width ?? ({ small: 45, medium: 70, full: 100 }[r()] || 100));
  function d(P) {
    const $ = P.currentTarget.valueAsNumber;
    Number.isFinite($) && $ >= 10 && $ <= 100 && i({ ...i(), width: Math.round($) });
  }
  function u(P) {
    const $ = P.currentTarget.valueAsNumber;
    Number.isFinite($) && i({ ...i(), width: Math.max(10, Math.min(100, Math.round($))) }), P.currentTarget.value = String(i().width ?? c(l));
  }
  function f(P) {
    !s() && o() && i({ ...i(), rotation: (i().rotation + P + 360) % 360 });
  }
  function h() {
    i({ width: null, rotation: 0, flipX: !1, flipY: !1, imageAlign: "center" }), r("full");
  }
  var p = I0(), m = k(C(p), 2), b = k(C(m)), v = _(b), w = k(m, 2), I = C(w), R = k(I, 2), j = C(R), ce = k(w, 2), pe = k(C(ce)), K = _(pe), F = k(ce, 2), G = C(F), de = k(G, 2), X = k(de, 2), oe = k(X, 2), Xe = k(F, 2);
  {
    var qe = (P) => {
      var $ = A0();
      S(P, $);
    };
    D(Xe, (P) => {
      o() || P(qe);
    });
  }
  var le = k(Xe, 4);
  Gn(le, 20, () => ["left", "center", "right"], wi, (P, $) => {
    var ge = D0(), rt = _(ge, !0);
    T((ct) => {
      O(ge, "aria-label", "Align image " + $), O(ge, "aria-pressed", i().imageAlign === $), A(rt, ct);
    }, [() => $[0].toUpperCase() + $.slice(1)]), B("click", ge, () => {
      i({ ...i(), imageAlign: $ });
    }), S(P, ge);
  });
  var Ie = k(le, 2);
  T(() => {
    p.disabled = s(), O(m, "for", a), A(v, `${c(l) ?? ""}%`), O(I, "id", a), fs(I, c(l)), fs(j, c(l)), A(K, `${i().rotation ?? ""}°`), G.disabled = s() || !o(), de.disabled = s() || !o(), O(X, "aria-pressed", i().flipX), O(oe, "aria-pressed", i().flipY);
  }), B("input", I, d), B("input", j, d), B("change", j, u), B("click", G, () => f(-90)), B("click", de, () => f(90)), B("click", X, () => {
    i({ ...i(), flipX: !i().flipX });
  }), B("click", oe, () => {
    i({ ...i(), flipY: !i().flipY });
  }), B("click", Ie, h), S(n, p), Ai();
}
tr(["input", "change", "click"]);
const R0 = /^[a-f0-9]{64}\.(jpg|png|webp|pdf|vid)$/, ha = /^[a-f0-9]{32}$/, Qr = (n, e, t, i) => t.includes(n.get(e)) ? n.get(e) : i;
function M1(n) {
  const e = n.searchParams, t = e.get("gallery"), i = e.get("folderId"), r = e.get("offset") || "";
  return { galleries: e.get("view") === "galleries" || ha.test(t || ""), gallery: ha.test(t || "") ? t : null, asset: R0.test(e.get("asset") || "") ? e.get("asset") : null, tab: Qr(e, "view", ["upload", "video"], "library"), search: (e.get("q") || "").slice(0, 200), filter: i === "unfiled" ? { kind: "unfiled" } : ha.test(i || "") ? { kind: "folder", id: i } : { kind: "all" }, kind: Qr(e, "kind", ["image", "document", "video"], "all"), status: Qr(e, "status", ["archived"], "active"), usage: Qr(e, "usage", ["unused", "live"], "all"), sort: Qr(e, "sort", ["oldest", "name", "size"], "newest"), offset: /^\d{1,6}$/.test(r) && Number(r) <= ss ? Number(r) : 0 };
}
function Sf({ tab: n, asset: e, search: t, filter: i, kind: r, status: s, usage: o, sort: a, offset: l }) {
  return { view: n !== "library" && n, asset: n === "library" && e, q: t == null ? void 0 : t.trim(), folderId: (i == null ? void 0 : i.kind) === "folder" ? i.id : (i == null ? void 0 : i.kind) === "unfiled" && "unfiled", kind: r !== "all" && r, status: s !== "active" && s, usage: o !== "all" && o, sort: a !== "newest" && a, offset: n === "library" && l <= ss && l };
}
function P0(n, e, t = window.location.href) {
  const i = new URL(n, t);
  i.searchParams.set("back[from]", "media");
  for (const [r, s] of Object.entries(Sf(e)))
    s && r !== "view" && i.searchParams.set("back[" + (r === "status" ? "mediaStatus" : r) + "]", s);
  return i.pathname + i.search + i.hash;
}
function E1(n) {
  try {
    const e = new URL(window.location.href), t = e.searchParams, i = { ...Sf(n), gallery: n.gallery };
    for (const [r, s] of Object.entries(i))
      s ? t.set(r, s) : t.delete(r);
    e.href !== window.location.href && window.history.replaceState(window.history.state, "", e);
  } catch {
  }
}
var B0 = M('<div class="image-dialog-heading"><div><p class="eyebrow">Your site’s media</p><h2> </h2><p class="media-library-intro">Upload once. Reuse across pages and posts. Collections are optional.</p></div> <button type="button" class="icon-button">×</button></div>'), z0 = M('<button type="button" role="tab"> </button>'), L0 = M('<div class="media-library-tabs" role="tablist" tabindex="-1" aria-label="Media source"></div>'), F0 = M('<button type="button" class="media-mobile-folders">Browse collections <span aria-hidden="true"> </span></button>'), rd = M('<button type="button"> </button>'), V0 = M('<button type="button"><span> </span><small> </small></button>'), j0 = M('<details class="media-collection-tools"><summary>Rename collection</summary> <div class="media-folder-create"><label>Collection name</label> <input type="text" maxlength="80"/> <button type="button" class="media-outline-button">Save name</button></div></details>'), W0 = M('<p class="media-inline-error" role="alert"> </p><button type="button" class="media-text-button">Reload collections</button>', 1), U0 = M('<div class="media-kind-filters" role="group" aria-label="Media type"></div>'), q0 = M('<label>Usage<select aria-label="Filter by usage"><option>Any usage</option><option>Unused</option><option>Used in live content</option></select></label> <label>Sort<select aria-label="Sort media"><option>Newest first</option><option>Oldest first</option><option>Name A–Z</option><option>Largest files</option></select></label>', 1), K0 = M('<div class="media-browser-actions"><button type="button" class="media-outline-button"> </button> <button type="button" class="media-outline-button"> </button></div>'), H0 = M('<div class="media-browse-controls"><!></div>'), J0 = M('<div class="media-browse-controls media-extra-filters"><!> <label>Status<select aria-label="Filter by status"><option>Active</option><option>Archived</option></select></label></div>'), G0 = M('<div class="media-mobile-selection"><span role="status"> </span><button type="button" class="media-outline-button">Actions ↓</button></div>'), Y0 = M('<div class="media-library-error" role="alert"><p> </p><button type="button" class="media-outline-button">Retry file details</button> <button type="button" class="media-text-button">Dismiss</button></div>'), X0 = M('<p class="media-loading" role="status">Opening file details…</p>'), $0 = M('<p class="media-browser-note"> </p>'), Q0 = M('<div class="media-library-error" role="alert"><p> </p><button type="button" class="media-outline-button">Retry loading media</button></div>'), Z0 = M('<div class="media-filter-summary"><span role="status"> </span><button type="button" class="media-text-button">Clear filters</button></div>'), ek = M("<p>Try another search or clear the filters to browse the library.</p>"), tk = M('<button type="button" class="media-outline-button">Upload files</button>'), nk = M('<button type="button" class="media-outline-button">Add video link</button>'), ik = M("<p> </p><div><!><!></div>", 1), rk = M('<div class="media-library-empty"><h4> </h4> <!></div>'), sk = M('<p class="media-loading" role="status">Loading media…</p>'), ok = M('<button type="button" class="media-outline-button">Load earlier files</button>'), ak = M('<button type="button" class="media-outline-button"> </button>'), lk = M('<div class="media-pagination"><!><span> </span><!></div>'), ck = M('<div class="media-library-panel"><aside aria-label="Browse media"><!> <span class="media-section-label">Library</span> <button type="button"> </button> <!> <button type="button">No collection</button> <span class="media-section-label">Collections</span> <!> <details class="media-collection-tools"><summary>New collection</summary> <div class="media-folder-create"><label>Collection name</label> <input type="text" maxlength="80" placeholder="For example, Brand assets"/> <button type="button" class="media-outline-button"> </button></div></details> <!> <!></aside> <section class="media-image-browser" tabindex="-1"><div class="media-browser-heading"><h3> </h3><label class="sr-only">Search media</label><input type="search" maxlength="200" placeholder="Search media"/></div> <!> <div class="media-results-toolbar"><!> <!> <div class="media-view-controls" role="group" aria-label="Media view"><button type="button" aria-label="Grid view">▦ <span>Grid</span></button><button type="button" aria-label="List view">☷ <span>List</span></button></div> <!></div> <!> <!> <!> <!> <!> <!> <!> <!> <!></section></div>'), dk = M('<div class="media-source-panel" role="tabpanel"><!></div>'), uk = M('<div class="media-inspector-paging" role="group" aria-label="Browse file details"><button type="button" class="media-outline-button" aria-label="Previous file">←</button> <span role="status"> </span> <button type="button" class="media-outline-button" aria-label="Next file">→</button></div>'), fk = M('<div class="media-inspector-heading"><h3>File details</h3><button type="button" class="media-outline-button" aria-label="Close file details">×</button></div> <!>', 1), hk = M('<img class="media-manager-preview" alt=""/>'), pk = M("<figcaption> </figcaption>"), mk = M('<div class="image-adjustment-preview writing-document svelte-1sngmk0"><figure class="content-image"><div><img/></div> <!></figure></div>'), gk = M('<a class="media-outline-button">Download PDF ↗</a>'), yk = M('<div class="media-document-preview"><span aria-hidden="true">PDF</span><strong> </strong><small> </small><!></div>'), bk = M('<iframe allow="fullscreen; picture-in-picture" allowfullscreen="" referrerpolicy="strict-origin-when-cross-origin"></iframe>'), vk = M('<button type="button" aria-label="Preview video"><span aria-hidden="true">▷</span>Preview video</button>'), kk = M('<div class="media-video-preview"><!></div> <p class="microcopy"> </p>', 1), wk = M('<div class="media-selected-info"><strong> </strong><small> <!><!></small></div>'), xk = M('<p class="media-selected-info"> </p>'), Sk = M(`<p class="media-placement-note">Choose several images. Set their order, captions, and alternative text in the
                                    gallery's next step.</p>`), Ck = M('<label>Caption<input maxlength="1000" placeholder="A little context, if it helps"/></label> <label>Display size<select><option>Full content width</option><option>Medium</option><option>Small</option></select></label> <!> <p class="media-placement-note">Caption, alternative text, alignment, and sizing apply to this placement only.</p>', 1), Mk = M('<p class="media-placement-note"> </p>'), Ek = M('<label>Alternative text<input maxlength="500" placeholder="Describe what matters in the image"/></label><p class="microcopy">Leave empty for decoration.</p> <!>', 1), Nk = M('<label>Caption<input maxlength="1000" placeholder="A little context, if it helps"/></label>'), Tk = M('<label> <input maxlength="200"/></label> <!> <p class="media-placement-note"> </p>', 1), Ok = M("<div><dt>Added</dt><dd> </dd></div>"), Ak = M('<dl class="media-file-details"><div><dt>Type</dt><dd> </dd></div><!></dl> <p class="media-placement-note">Placement text and presentation are set when you insert this item into content.</p>', 1), Dk = M("<option> </option>"), Ik = M('<details class="media-selected-folder"><summary>Organize in a collection</summary><label>Collection<select><option>No collection</option><!></select></label><button type="button" class="media-outline-button"> </button></details> <!>', 1), _k = M('<button type="button" class="media-text-button media-back-to-library">← Back to library</button> <!> <!> <!> <!> <!>', 1), Rk = M(`<div class="media-placement-empty"><span aria-hidden="true">▧</span><h3> </h3><p>Select an item to see its details and where it is used. Organize it into a collection
                                whenever you need.</p></div>`), Pk = M('<aside class="media-placement" tabindex="-1"><!></aside>'), Bk = M(`<div class="media-discard media-upload-discard svelte-1sngmk0" tabindex="-1" role="alertdialog" aria-modal="false"><strong> </strong><p>Saved files stay in your library. Any unfinished files will no longer be available to retry in this
                    batch.</p><div><button type="button" class="media-outline-button"> </button><button type="button" class="media-text-button">Keep current batch</button></div></div>`), zk = M('<p class="media-archived-choice">This item is archived. Existing placements keep working. <button type="button" class="media-text-button">Restore to use</button></p>'), Lk = M('· <button type="button" class="media-text-button">Clear selection</button>', 1), Fk = M('<p class="media-selection-count" role="status"> <!></p>'), Vk = M('<p class="media-inline-error" role="alert"> </p>'), jk = M('<p class="media-saved-notice" role="status"> </p>'), Wk = M("<p>Media is shared with this site. Collections do not affect existing links.</p>"), Uk = M('<div class="image-dialog-actions"><button type="button" class="button button-secondary"> </button><button class="button button-primary" type="submit"> </button></div>'), qk = M('<div class="media-library-footer"><div><!><!><!></div> <!></div>'), Kk = M('<form><!> <!> <div><div class="media-library-main"><!></div> <!></div> <!> <!></form>'), Hk = M('<div class="media-heading-actions"><button type="button" class="button button-secondary" data-media-tab="video">Add video link</button><button type="button" class="button" data-media-tab="upload">Add media</button></div>'), Jk = M('<div class="page-heading"><div><h1> </h1><p class="muted"> </p></div> <!></div> <section aria-label="Site media library"><!></section>', 1), Gk = M('<dialog class="image-dialog media-library-dialog"><!></dialog>');
function Yk(n, e) {
  const t = Ss();
  Oi(e, !0);
  const i = (g) => {
    var x = Kk(), W = C(x);
    {
      var Z = (Re) => {
        var xe = B0(), kt = C(xe), Qe = k(C(kt)), We = _(Qe, !0), ze = k(kt, 2);
        T(() => {
          A(We, c(Zn) ? "Edit " + c(_s) : c(ht) ? "Choose gallery images" : c(Wn) ? m() === "Use featured image" ? "Choose a featured image" : "Choose an image" : c(le) === "video" ? "Choose a video" : c(le) === "document" ? "Choose a PDF" : "Choose an image"), O(ze, "aria-label", c(Ce) ? "Stop upload and close media dialog" : "Close media dialog"), ze.disabled = c(ft) || c(Ve) || c(Kt);
        }), B("click", ze, qo), S(Re, xe);
      };
      D(W, (Re) => {
        d() || Re(Z);
      });
    }
    var Ae = k(W, 2);
    {
      var et = (Re) => {
        var xe = L0();
        Gn(xe, 21, () => c(Lr), wi, (kt, Qe) => {
          var We = z0(), ze = _(We, !0);
          T(() => {
            O(We, "id", t + "-media-tab-" + c(Qe)), O(We, "data-media-tab", c(Qe)), We.disabled = c(ne), O(We, "aria-selected", c(oe) === c(Qe)), O(We, "aria-controls", t + "-media-panel-" + c(Qe)), O(We, "tabindex", c(oe) === c(Qe) ? 0 : -1), A(ze, c(Qe) === "library" ? "Library" : c(Qe) === "upload" ? "Upload files" : "Video link");
          }), B("click", We, () => Bi(c(Qe))), S(kt, We);
        }), B("keydown", xe, Qf), S(Re, xe);
      };
      D(Ae, (Re) => {
        (!d() || c(oe) !== "library") && Re(et);
      });
    }
    var At = k(Ae, 2);
    let hn;
    var ei = C(At), Ko = C(ei);
    {
      var Wr = (Re) => {
        var xe = ck(), kt = C(xe);
        let Qe;
        var We = C(kt);
        {
          var ze = (L) => {
            var V = F0(), ee = k(C(V)), me = _(ee, !0);
            T(() => {
              O(V, "aria-expanded", c(wn)), A(me, c(wn) ? "−" : "+");
            }), B("click", V, () => {
              y(wn, !c(wn));
            }), S(L, V);
          };
          D(We, (L) => {
            d() && L(ze);
          });
        }
        var Ke = k(We, 4);
        let pn;
        var Cn = _(Ke, !0), St = k(Ke, 2);
        {
          var dr = (L) => {
            var V = rd();
            let ee;
            var me = _(V, !0);
            T(() => {
              O(V, "aria-pressed", c(we).kind === "page"), V.disabled = c(ne), ee = dn(V, 1, "", null, ee, { active: c(we).kind === "page" }), A(me, "Used in this " + c(pe));
            }), B("click", V, () => Vr({ kind: "page" })), S(L, V);
          };
          D(St, (L) => {
            var V;
            !d() && ((V = e.config.page) == null ? void 0 : V.version) > 0 && L(dr);
          });
        }
        var ti = k(St, 2);
        let ur;
        var He = k(ti, 4);
        Gn(He, 17, () => c(an), wi, (L, V) => {
          var ee = V0();
          let me;
          var he = C(ee), Ee = _(he, !0), nt = k(he), _t = _(nt, !0);
          T(() => {
            O(ee, "aria-pressed", c(we).kind === "folder" && c(we).id === c(V).id), ee.disabled = c(ne), me = dn(ee, 1, "", null, me, { active: c(we).kind === "folder" && c(we).id === c(V).id }), A(Ee, c(V).name), O(nt, "title", c(ot) === "archived" ? "Archived media in this collection" : "Active media in this collection"), A(_t, c(ot) === "archived" ? c(V).archivedCount ?? 0 : c(V).count ?? 0);
          }), B("click", ee, () => Vr({ kind: "folder", id: c(V).id })), S(L, ee);
        });
        var at = k(He, 2), Dt = k(C(at), 2), mi = C(Dt), mn = k(mi, 2), _n = k(mn, 2), ni = _(_n, !0), Un = k(at, 2);
        {
          var Jo = (L) => {
            var V = j0(), ee = k(C(V), 2), me = C(ee), he = k(me, 2), Ee = k(he, 2);
            T((nt) => {
              O(me, "for", t + "-media-rename-folder"), O(he, "id", t + "-media-rename-folder"), he.disabled = c(ne), Ee.disabled = nt;
            }, [() => c(ne) || !c(Nt).trim() || c(Nt).trim() === c(Is).name]), B("keydown", he, (nt) => {
              nt.key === "Enter" && (nt.preventDefault(), Bs(!0));
            }), Bn(he, () => c(Nt), (nt) => y(Nt, nt)), B("click", Ee, () => Bs(!0)), S(L, V);
          };
          D(Un, (L) => {
            c(Is) && L(Jo);
          });
        }
        var Go = k(Un, 2);
        {
          var ve = (L) => {
            var V = W0(), ee = wt(V), me = _(ee, !0), he = k(ee);
            T(() => A(me, c(J))), B("click", he, hi), S(L, V);
          };
          D(Go, (L) => {
            c(J) && L(ve);
          });
        }
        var Te = k(kt, 2), Ue = C(Te), tt = C(Ue), Ye = _(tt, !0), Je = k(tt), be = k(Je), De = k(Ue, 2);
        {
          var fe = (L) => {
            var V = U0();
            Gn(V, 20, () => [["all", "All"], ["image", "Images"], ["video", "Videos"], ["document", "PDFs"]], wi, (ee, me) => {
              var he = rd(), Ee = _(he, !0);
              T(() => {
                O(he, "aria-pressed", c(Ie) === me[0]), he.disabled = c(ne), A(Ee, me[1]);
              }), B("click", he, () => Xf(me[0])), S(ee, he);
            }), S(L, V);
          };
          D(De, (L) => {
            c(le) === "all" && L(fe);
          });
        }
        var ye = k(De, 2);
        {
          const L = (V) => {
            var ee = q0(), me = wt(ee), he = k(C(me)), Ee = C(he);
            Ee.value = Ee.__value = "all";
            var nt = k(Ee);
            nt.value = nt.__value = "unused";
            var _t = k(nt);
            _t.value = _t.__value = "live";
            var lt;
            kr(he);
            var tn = k(me, 2), Pn = k(C(tn)), Kr = C(Pn);
            Kr.value = Kr.__value = "newest";
            var pr = k(Kr);
            pr.value = pr.__value = "oldest";
            var Hr = k(pr);
            Hr.value = Hr.__value = "name";
            var Vs = k(Hr);
            Vs.value = Vs.__value = "size";
            var mr;
            kr(Pn), T(() => {
              he.disabled = c(ne), lt !== (lt = c(_e)) && (he.value = (he.__value = lt) ?? "", Ws(he, lt)), Pn.disabled = c(ne), mr !== (mr = c(je)) && (Pn.value = (Pn.__value = mr) ?? "", Ws(Pn, mr));
            }), B("change", he, (Jr) => jo("usage", Jr.currentTarget.value)), B("change", Pn, (Jr) => jo("sort", Jr.currentTarget.value)), S(V, ee);
          };
          var Me = C(ye);
          {
            var Ze = (V) => {
              var ee = K0(), me = C(ee), he = _(me), Ee = k(me, 2), nt = _(Ee, !0);
              T(() => {
                O(me, "aria-controls", t + "-filters"), O(me, "aria-expanded", c(xn)), A(he, `Filters${c(ot) === "archived" || c(_e) !== "all" || c(je) !== "newest" ? " •" : ""}`), Ee.disabled = c(ne), O(Ee, "aria-pressed", c(ln)), A(nt, c(ln) ? "Finish selection" : "Select files");
              }), B("click", me, () => {
                y(xn, !c(xn));
              }), B("click", Ee, Bf), S(V, ee);
            };
            D(Me, (V) => {
              d() && V(Ze);
            });
          }
          var zt = k(Me, 2);
          {
            var Jt = (V) => {
              var ee = H0(), me = C(ee);
              L(me), S(V, ee);
            };
            D(zt, (V) => {
              d() || V(Jt);
            });
          }
          var It = k(zt, 2), Lt = C(It), qn = k(Lt), Li = k(It, 2);
          {
            var Rn = (V) => {
              var ee = J0(), me = C(ee);
              L(me);
              var he = k(me, 2), Ee = k(C(he)), nt = C(Ee);
              nt.value = nt.__value = "active";
              var _t = k(nt);
              _t.value = _t.__value = "archived";
              var lt;
              kr(Ee), T(() => {
                O(ee, "id", t + "-filters"), O(ee, "hidden", !c(xn)), Ee.disabled = c(ne), lt !== (lt = c(ot)) && (Ee.value = (Ee.__value = lt) ?? "", Ws(Ee, lt));
              }), B("change", Ee, (tn) => jo("status", tn.currentTarget.value)), S(V, ee);
            };
            D(Li, (V) => {
              d() && V(Rn);
            });
          }
          T((V) => {
            O(Lt, "aria-pressed", c(Os) === "grid"), O(qn, "aria-pressed", c(Os) === "list");
          }, [() => c(ne) || !c(Et).trim()]), B("click", Lt, () => xl("grid")), B("click", qn, () => xl("list"));
        }
        var fr = k(ye, 2);
        {
          var Ur = (L) => {
            var V = G0(), ee = C(V), me = _(ee), he = k(ee);
            T(() => {
              A(me, `${c(Tt).length ?? ""} selected`), O(he, "aria-controls", t + "-selected-files");
            }), B("click", he, Pf), S(L, V);
          };
          D(fr, (L) => {
            d() && c(ln) && L(Ur);
          });
        }
        var qr = k(fr, 2);
        {
          var hr = (L) => {
            var V = Y0(), ee = C(V), me = _(ee, !0), he = k(ee), Ee = k(he, 2);
            T(() => A(me, c(qe))), B("click", he, vl), B("click", Ee, Fr), S(L, V);
          }, Yo = (L) => {
            var V = X0();
            S(L, V);
          };
          D(qr, (L) => {
            c(qe) ? L(hr) : c(Xe) && L(Yo, 1);
          });
        }
        var Kn = k(qr, 2);
        {
          var sh = (L) => {
            var V = $0(), ee = _(V);
            T(() => A(ee, `Media used in the saved draft or live version of this ${c(pe) ?? ""}. New
                                    placements appear here after saving.`)), S(L, V);
          };
          D(Kn, (L) => {
            c(we).kind === "page" && L(sh);
          });
        }
        var Ol = k(Kn, 2);
        {
          var oh = (L) => {
            var V = Q0(), ee = C(V), me = _(ee, !0), he = k(ee);
            T(() => A(me, c(E))), B("click", he, () => {
              var Ee;
              return vt(!0, c(qt), ((Ee = c(q)) == null ? void 0 : Ee.id) || c(Xe));
            }), S(L, V);
          };
          D(Ol, (L) => {
            c(E) && L(oh);
          });
        }
        var Al = k(Ol, 2);
        {
          var ah = (L) => {
            var V = Z0(), ee = C(V), me = _(ee), he = k(ee);
            T((Ee) => A(me, `${c(Zt) ?? ""}
                                        ${c(Zt) === 1 ? "result" : "results"}${Ee ?? ""}${c(ot) === "archived" ? " · Archived" : ""}${c(_e) === "unused" ? " · Unused" : c(_e) === "live" ? " · Used in live content" : ""}`), [() => c(Qt).trim() ? " for “" + c(Qt).trim() + "”" : ""]), B("click", he, _f), S(L, V);
          };
          D(Al, (L) => {
            c(Bo) && !c(Se) && !c(E) && L(ah);
          });
        }
        var Dl = k(Al, 2);
        {
          var lh = (L) => {
            var V = rk(), ee = C(V), me = _(ee, !0), he = k(ee, 2);
            {
              var Ee = (_t) => {
                var lt = ek();
                S(_t, lt);
              }, nt = (_t) => {
                var lt = ik(), tn = wt(lt), Pn = _(tn, !0), Kr = k(tn), pr = C(Kr);
                {
                  var Hr = (Fi) => {
                    var Gr = tk();
                    B("click", Gr, () => Bi("upload")), S(Fi, Gr);
                  };
                  D(pr, (Fi) => {
                    c(le) !== "video" && Fi(Hr);
                  });
                }
                var Vs = k(pr);
                {
                  var mr = (Fi) => {
                    var Gr = nk();
                    B("click", Gr, () => Bi("video")), S(Fi, Gr);
                  }, Jr = re(() => ["all", "video"].includes(c(le)));
                  D(Vs, (Fi) => {
                    c(Jr) && Fi(mr);
                  });
                }
                T(() => A(Pn, c(le) === "video" ? "Add a YouTube or Vimeo link to get started." : "Upload a file to use it across your site.")), S(_t, lt);
              };
              D(he, (_t) => {
                c(Bo) ? _t(Ee) : _t(nt, -1);
              });
            }
            T((_t) => A(me, _t), [() => c(Qt).trim() ? "No media matches your search." : c(ot) === "archived" ? "No archived media here." : c(we).kind === "page" ? "No media saved on this " + c(pe) + " yet." : c(Bo) ? "No matching media." : "Your library is empty."]), S(L, V);
          };
          D(Dl, (L) => {
            !c(Se) && !c(E) && !c(ut).length && L(lh);
          });
        }
        var Il = k(Dl, 2);
        {
          let L = re(() => d() && c(ln));
          m0(Il, { get items() {
            return c(ut);
          }, get view() {
            return c(Os);
          }, get standalone() {
            return d();
          }, get bulk() {
            return c(L);
          }, get busy() {
            return c(ne);
          }, get excludedIds() {
            return p();
          }, get multiple() {
            return c(ht);
          }, isSelected: Mf, onchoose: (V, ee) => Rs(V, !1, d() && ee.detail === 0) });
        }
        var _l = k(Il, 2);
        {
          var ch = (L) => {
            var V = sk();
            S(L, V);
          };
          D(_l, (L) => {
            c(Se) && L(ch);
          });
        }
        var dh = k(_l, 2);
        {
          var uh = (L) => {
            var V = lk(), ee = C(V);
            {
              var me = (lt) => {
                var tn = ok();
                T(() => tn.disabled = c(Se) || c(ne)), B("click", tn, kl), S(lt, tn);
              };
              D(ee, (lt) => {
                c(Lo) && lt(me);
              });
            }
            var he = k(ee), Ee = _(he), nt = k(he);
            {
              var _t = (lt) => {
                var tn = ak(), Pn = _(tn, !0);
                T(() => {
                  tn.disabled = c(Se) || c(ne), A(Pn, c(Se) ? "Loading…" : "Load more");
                }), B("click", tn, () => vt(!1)), S(lt, tn);
              };
              D(nt, (lt) => {
                c(Fo) && lt(_t);
              });
            }
            T(() => A(Ee, `${(c(qt) > 0 ? c(qt) + 1 + "–" + c(jn) : c(ut).length) ?? ""} of ${c(Zt) ?? ""}
                                        items`)), S(L, V);
          };
          D(dh, (L) => {
            c(ut).length && L(uh);
          });
        }
        nn(Te, (L) => y(F, L), () => c(F)), T((L) => {
          O(xe, "id", t + "-media-panel-library"), O(xe, "role", d() ? "region" : "tabpanel"), O(xe, "aria-label", d() ? "Browse files" : void 0), O(xe, "aria-labelledby", d() ? void 0 : t + "-media-tab-library"), Qe = dn(kt, 1, "media-folder-sidebar", null, Qe, { collapsed: d() && !c(wn) }), O(Ke, "aria-pressed", c(we).kind === "all"), Ke.disabled = c(ne), pn = dn(Ke, 1, "", null, pn, { active: c(we).kind === "all" }), A(Cn, c(ml)), O(ti, "aria-pressed", c(we).kind === "unfiled"), ti.disabled = c(ne), ur = dn(ti, 1, "", null, ur, { active: c(we).kind === "unfiled" }), O(mi, "for", t + "-media-new-folder"), O(mn, "id", t + "-media-new-folder"), mn.disabled = c(ne), _n.disabled = L, A(ni, c(ft) ? "Saving…" : "Create collection"), O(Te, "aria-label", c(gl)), A(Ye, c(gl)), O(Je, "for", t + "-media-image-search"), O(be, "id", t + "-media-image-search"), fs(be, c(Qt));
        }, [() => c(ne) || !c(Et).trim()]), B("click", Ke, () => Vr({ kind: "all" })), B("click", ti, () => Vr({ kind: "unfiled" })), B("keydown", mn, (L) => {
          L.key === "Enter" && (L.preventDefault(), Bs());
        }), Bn(mn, () => c(Et), (L) => y(Et, L)), B("click", _n, () => Bs()), B("input", be, Rf), B("keydown", be, (L) => {
          L.key === "Enter" && (L.preventDefault(), vt(!0));
        }), S(Re, xe);
      }, zs = (Re) => {
        var xe = dk(), kt = C(xe);
        {
          var Qe = (ze) => {
            {
              let Ke = re(() => {
                var St;
                return ((St = c(Is)) == null ? void 0 : St.name) || "";
              }), pn = re(() => d() ? [] : c(ht) ? c(pt).map((St) => St.id) : c(q) ? [c(q).id] : []), Cn = re(() => c(ht) ? null : El);
              nn(jv(ze, { get kind() {
                return c(le);
              }, get busy() {
                return c(ne);
              }, get checkingSession() {
                return c(dt);
              }, get collectionName() {
                return c(Ke);
              }, get items() {
                return c(xt);
              }, get selectedIds() {
                return c(pn);
              }, onfiles: Hf, onstop: Uo, onretry: Jf, onclear: Gf, onview: El, get onreview() {
                return c(Cn);
              }, get continueLabel() {
                return c(ir);
              } }), (St) => y($t, St, !0), () => c($t));
            }
          }, We = (ze) => {
            nn(o0(ze, { get busy() {
              return c(ne);
            }, onsave: Yf, get url() {
              return c(st);
            }, set url(Ke) {
              y(st, Ke, !0);
            }, get name() {
              return c(ue);
            }, set name(Ke) {
              y(ue, Ke, !0);
            } }), (Ke) => y(yt, Ke, !0), () => c(yt));
          };
          D(kt, (ze) => {
            c(oe) === "upload" ? ze(Qe) : ze(We, -1);
          });
        }
        T(() => {
          O(xe, "id", t + "-media-panel-" + c(oe)), O(xe, "aria-labelledby", t + "-media-tab-" + c(oe));
        }), S(Re, xe);
      };
      D(Ko, (Re) => {
        c(oe) === "library" ? Re(Wr) : Re(zs, -1);
      });
    }
    var Ho = k(ei, 2);
    {
      var zi = (Re) => {
        {
          let xe = re(() => t + "-selected-files"), kt = re(() => c(ot) === "archived"), Qe = re(() => !!I());
          $v(Re, { get id() {
            return c(xe);
          }, get selected() {
            return c(Tt);
          }, get visibleCount() {
            return c(ut).length;
          }, limit: lr, get folders() {
            return c(an);
          }, get busy() {
            return c(ne);
          }, get conflict() {
            return c(Br);
          }, get error() {
            return c(Pi);
          }, get archived() {
            return c(kt);
          }, get galleryAvailable() {
            return c(Qe);
          }, get canCreateGallery() {
            return c(hl);
          }, onback: wl, onselectvisible: Lf, onclear: In, onbatch: Ff, oncreategallery: jf, onreload: Vf, get panel() {
            return c(de);
          }, set panel(We) {
            y(de, We, !0);
          }, get folder() {
            return c(As);
          }, set folder(We) {
            y(As, We, !0);
          } });
        }
      }, Ls = (Re) => {
        var xe = Pk(), kt = C(xe);
        {
          var Qe = (ze) => {
            var Ke = _k(), pn = wt(Ke), Cn = k(pn, 2);
            {
              var St = (ve) => {
                var Te = fk(), Ue = wt(Te), tt = k(C(Ue)), Ye = k(Ue, 2);
                {
                  var Je = (be) => {
                    var De = uk(), fe = C(De), ye = k(fe, 2), Me = _(ye), Ze = k(ye, 2);
                    T(() => {
                      fe.disabled = c(ne) || c(Se) || c(Dn) === 0 && !c(Lo), A(Me, `${c(qt) + c(Dn) + 1} of ${c(Zt) ?? ""}`), Ze.disabled = c(ne) || c(Se) || !c(Af);
                    }), B("click", fe, () => bl(-1)), B("click", Ze, () => bl(1)), S(be, De);
                  };
                  D(Ye, (be) => {
                    c(Dn) >= 0 && c(Zt) > 1 && be(Je);
                  });
                }
                T(() => tt.disabled = c(ne)), B("click", tt, If), S(ve, Te);
              };
              D(Cn, (ve) => {
                d() && ve(St);
              });
            }
            var dr = k(Cn, 2);
            {
              var ti = (ve) => {
                var Te = js(), Ue = wt(Te);
                {
                  var tt = (Je) => {
                    var be = hk();
                    T(() => {
                      var De;
                      return O(be, "src", d() ? ((De = c(q)) == null ? void 0 : De.previewSrc) || c(P) : c(P));
                    }), Vi("load", be, pl), S(Je, be);
                  }, Ye = (Je) => {
                    var be = mk();
                    let De;
                    var fe = C(be), ye = C(fe);
                    let Me;
                    var Ze = _(ye), zt = k(ye, 2);
                    {
                      var Jt = (It) => {
                        var Lt = pk(), qn = _(Lt, !0);
                        T(() => A(qn, c(H))), S(It, Lt);
                      };
                      D(zt, (It) => {
                        c(H) && It(Jt);
                      });
                    }
                    T(() => {
                      De = Xo(be, "", De, { "--preview-max-width": c(An) ? 180 * c(Nf) + "px" : "100%" }), O(fe, "data-size", c(Fe)), O(fe, "data-rotation", c(Ne).rotation || void 0), O(fe, "data-flip-x", c(Ne).flipX ? "true" : void 0), O(fe, "data-flip-y", c(Ne).flipY ? "true" : void 0), O(fe, "data-image-align", c(Ne).imageAlign === "center" ? void 0 : c(Ne).imageAlign), Xo(fe, c(Ne).width === null ? void 0 : "--image-width:" + c(Ne).width + "%"), Me = dn(ye, 1, "image-frame", null, Me, { "has-dimensions": c(An) }), Xo(ye, c(An) ? "--image-aspect:" + c(bt) + " / " + c(Ut) + ";--image-ratio:" + c(bt) / c(Ut) : void 0), O(Ze, "src", c(P)), O(Ze, "alt", c(kn));
                    }), Vi("load", Ze, pl), S(Je, be);
                  };
                  D(Ue, (Je) => {
                    d() || c(Wn) ? Je(tt) : Je(Ye, -1);
                  });
                }
                S(ve, Te);
              }, ur = (ve) => {
                var Te = yk(), Ue = k(C(Te)), tt = _(Ue, !0), Ye = k(Ue), Je = _(Ye, !0), be = k(Ye);
                {
                  var De = (fe) => {
                    var ye = gk();
                    T(() => {
                      O(ye, "href", c(P)), O(ye, "download", c(ge) || !0);
                    }), S(fe, ye);
                  };
                  D(be, (fe) => {
                    (!d() || typeof e.media.updateItem != "function") && fe(De);
                  });
                }
                T((fe) => {
                  A(tt, c($) || c(ge)), A(Je, fe);
                }, [() => so(c(rt))]), S(ve, Te);
              }, He = (ve) => {
                var Te = kk(), Ue = wt(Te), tt = C(Ue);
                {
                  var Ye = (fe) => {
                    var ye = bk();
                    T(() => {
                      O(ye, "src", c(q).embedUrl), O(ye, "title", c($) || "Video preview");
                    }), S(fe, ye);
                  }, Je = (fe) => {
                    var ye = vk();
                    T(() => {
                      var Me;
                      return ye.disabled = c(ne) || !((Me = c(q)) != null && Me.embedUrl);
                    }), B("click", ye, () => {
                      y(Oe, !0);
                    }), S(fe, ye);
                  };
                  D(tt, (fe) => {
                    var ye;
                    c(Oe) && ((ye = c(q)) != null && ye.embedUrl) ? fe(Ye) : fe(Je, -1);
                  });
                }
                var be = k(Ue, 2), De = _(be);
                T(() => {
                  var fe;
                  return A(De, `${((fe = c(q)) == null ? void 0 : fe.provider) === "vimeo" ? "Vimeo" : "YouTube"} video. The player loads only when
                                you preview it.`);
                }), S(ve, Te);
              };
              D(dr, (ve) => {
                c(Ot) === "image" ? ve(ti) : c(Ot) === "document" ? ve(ur, 1) : c(Ot) === "video" && ve(He, 2);
              });
            }
            var at = k(dr, 2);
            {
              var Dt = (ve) => {
                var Te = wk(), Ue = C(Te), tt = _(Ue, !0), Ye = k(Ue), Je = C(Ye), be = k(Je);
                {
                  var De = (Me) => {
                    var Ze = ro();
                    T(() => A(Ze, `· ${c(q).width ?? ""} × ${c(q).height ?? ""}`)), S(Me, Ze);
                  };
                  D(be, (Me) => {
                    c(Ot) === "image" && Me(De);
                  });
                }
                var fe = k(be);
                {
                  var ye = (Me) => {
                    var Ze = ro();
                    T((zt) => A(Ze, `· ${zt ?? ""}`), [() => so(c(q).bytes)]), S(Me, Ze);
                  };
                  D(fe, (Me) => {
                    c(Ot) !== "video" && Me(ye);
                  });
                }
                T((Me) => {
                  A(tt, c(q).name), A(Je, Me);
                }, [() => oo(c(q))]), S(ve, Te);
              }, mi = (ve) => {
                var Te = xk(), Ue = _(Te);
                T(() => A(Ue, `Current ${c(pe) ?? ""} ${c(_s) ?? ""}`)), S(ve, Te);
              };
              D(at, (ve) => {
                c(q) ? ve(Dt) : ve(mi, -1);
              });
            }
            var mn = k(at, 2);
            {
              var _n = (ve) => {
                var Te = js(), Ue = wt(Te);
                {
                  var tt = (be) => {
                    var De = Sk();
                    S(be, De);
                  }, Ye = (be) => {
                    var De = Ek(), fe = wt(De), ye = k(C(fe)), Me = k(fe, 3);
                    {
                      var Ze = (Jt) => {
                        var It = Ck(), Lt = wt(It), qn = k(C(Lt)), Li = k(Lt, 2), Rn = k(C(Li)), fr = C(Rn);
                        fr.value = fr.__value = "full";
                        var Ur = k(fr);
                        Ur.value = Ur.__value = "medium";
                        var qr = k(Ur);
                        qr.value = qr.__value = "small";
                        var hr;
                        kr(Rn);
                        var Yo = k(Li, 2);
                        _0(Yo, { get disabled() {
                          return c(ne);
                        }, get canRotate() {
                          return c(An);
                        }, get value() {
                          return c(Ne);
                        }, set value(Kn) {
                          y(Ne, Kn);
                        }, get size() {
                          return c(Fe);
                        }, set size(Kn) {
                          y(Fe, Kn, !0);
                        } }), T(() => {
                          qn.disabled = c(ne), Rn.disabled = c(ne), hr !== (hr = c(Fe)) && (Rn.value = (Rn.__value = hr) ?? "", Ws(Rn, hr));
                        }), Bn(qn, () => c(H), (Kn) => y(H, Kn)), B("change", Rn, (Kn) => {
                          y(Fe, Kn.currentTarget.value, !0), y(Ne, { ...c(Ne), width: null });
                        }), S(Jt, It);
                      }, zt = (Jt) => {
                        var It = Mk(), Lt = _(It, !0);
                        T(() => A(Lt, m() === "Use featured image" ? "Used as this post’s header and card thumbnail. The library original stays unchanged." : "The image is reused without changing its other placements.")), S(Jt, It);
                      };
                      D(Me, (Jt) => {
                        c(Wn) ? Jt(zt, -1) : Jt(Ze);
                      });
                    }
                    T(() => ye.disabled = c(ne)), Bn(ye, () => c(kn), (Jt) => y(kn, Jt)), S(be, De);
                  }, Je = (be) => {
                    var De = Tk(), fe = wt(De), ye = C(fe), Me = k(ye), Ze = k(fe, 2);
                    {
                      var zt = (Lt) => {
                        var qn = Nk(), Li = k(C(qn));
                        T(() => Li.disabled = c(ne)), Bn(Li, () => c(H), (Rn) => y(H, Rn)), S(Lt, qn);
                      };
                      D(Ze, (Lt) => {
                        c(Ot) === "video" && Lt(zt);
                      });
                    }
                    var Jt = k(Ze, 2), It = _(Jt, !0);
                    T(() => {
                      A(ye, c(Ot) === "document" ? "Link text" : "Video title"), Me.disabled = c(ne), O(Me, "placeholder", c(ge)), A(It, c(Ot) === "document" ? "Readers get a clear download card with the document name and size." : "The video is embedded responsively. Title and caption apply to this placement.");
                    }), Bn(Me, () => c($), (Lt) => y($, Lt)), S(be, De);
                  };
                  D(Ue, (be) => {
                    c(Ot) === "image" && c(ht) ? be(tt) : c(Ot) === "image" ? be(Ye, 1) : be(Je, -1);
                  });
                }
                S(ve, Te);
              }, ni = (ve) => {
                var Te = js(), Ue = wt(Te);
                bh(Ue, () => c(q).id + ":" + c(q).version, (tt) => {
                  nn(O0(tt, { get item() {
                    return c(q);
                  }, get media() {
                    return e.media;
                  }, onupdated: Sl, onreload: Wf, ondirtychange: (Ye) => {
                    y(On, Ye, !0);
                  }, onbusychange: Of }), (Ye) => y(Sn, Ye, !0), () => c(Sn));
                }), S(ve, Te);
              }, Un = (ve) => {
                var Te = Ak(), Ue = wt(Te), tt = C(Ue), Ye = k(C(tt)), Je = _(Ye, !0), be = k(tt);
                {
                  var De = (fe) => {
                    var ye = Ok(), Me = k(C(ye)), Ze = _(Me, !0);
                    T((zt) => A(Ze, zt), [() => new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(c(q).createdAt))]), S(fe, ye);
                  };
                  D(be, (fe) => {
                    c(q).createdAt && fe(De);
                  });
                }
                T((fe) => A(Je, fe), [() => c(Ot) === "video" ? oo(c(q)) : c(q).mimeType]), S(ve, Te);
              };
              D(mn, (ve) => {
                d() ? c(q) && typeof e.media.updateItem == "function" ? ve(ni, 1) : c(q) && ve(Un, 2) : ve(_n);
              });
            }
            var Jo = k(mn, 2);
            {
              var Go = (ve) => {
                var Te = Ik(), Ue = wt(Te), tt = k(C(Ue)), Ye = k(C(tt)), Je = C(Ye);
                Je.value = Je.__value = "";
                var be = k(Je);
                Gn(be, 17, () => c(an), wi, (Me, Ze) => {
                  var zt = Dk(), Jt = _(zt, !0), It = {};
                  T(() => {
                    A(Jt, c(Ze).name), It !== (It = c(Ze).id) && (zt.value = (zt.__value = It) ?? "");
                  }), S(Me, zt);
                }), kr(Ye);
                var De = k(tt), fe = _(De, !0), ye = k(Ue, 2);
                {
                  let Me = re(() => d() ? Df : null);
                  r0(ye, { get usages() {
                    return c(q).usages;
                  }, get editUrl() {
                    return c(Me);
                  } });
                }
                T(() => {
                  Ye.disabled = c(ne) || c(On) || c(q).archived, De.disabled = c(ne) || c(On) || c(q).archived || c($e) === (c(q).folderId || ""), A(fe, c(Ve) ? "Saving…" : "Update collection");
                }), sd(Ye, () => c($e), (Me) => y($e, Me)), B("click", De, Kf), S(ve, Te);
              };
              D(Jo, (ve) => {
                c(q) && ve(Go);
              });
            }
            B("click", pn, wl), S(ze, Ke);
          }, We = (ze) => {
            var Ke = Rk(), pn = k(C(Ke)), Cn = _(pn, !0);
            T(() => A(Cn, d() ? "Media details" : "Choose your " + (c(le) === "document" ? "PDF" : c(le) === "video" ? "video" : "image"))), S(ze, Ke);
          };
          D(kt, (ze) => {
            c(P) ? ze(Qe) : ze(We, -1);
          });
        }
        nn(xe, (ze) => y(G, ze), () => c(G)), T(() => O(xe, "aria-label", d() ? "Media details" : c(Ot) === "image" ? "Image placement" : "Media placement")), S(Re, xe);
      };
      D(Ho, (Re) => {
        c(oe) === "library" && d() && c(ln) ? Re(zi) : c(oe) === "library" && (!d() || c(P)) && Re(Ls, 1);
      });
    }
    var cr = k(At, 2);
    {
      var Fs = (Re) => {
        var xe = Bk(), kt = C(xe), Qe = _(kt, !0), We = k(kt), ze = k(We), Ke = C(ze), pn = _(Ke, !0), Cn = k(Ke);
        nn(xe, (St) => y(on, St), () => c(on)), T(() => {
          O(xe, "aria-describedby", t + "-upload-discard-description"), O(xe, "aria-label", c(Ge).title), A(Qe, c(Ge).title), O(We, "id", t + "-upload-discard-description"), A(pn, c(Ge).label);
        }), B("keydown", xe, (St) => {
          St.key === "Escape" && (St.preventDefault(), St.stopPropagation(), Wo());
        }), B("click", Ke, qf), B("click", Cn, Wo), S(Re, xe);
      };
      D(cr, (Re) => {
        c(Ge) && Re(Fs);
      });
    }
    var ih = k(cr, 2);
    {
      var rh = (Re) => {
        var xe = qk(), kt = C(xe), Qe = C(kt);
        {
          var We = (He) => {
            var at = zk(), Dt = k(C(at));
            T(() => Dt.disabled = c(ne)), B("click", Dt, Uf), S(He, at);
          };
          D(Qe, (He) => {
            c(fi) && He(We);
          });
        }
        var ze = k(Qe);
        {
          var Ke = (He) => {
            var at = Fk(), Dt = C(at), mi = k(Dt);
            {
              var mn = (_n) => {
                var ni = Lk(), Un = k(wt(ni));
                T(() => Un.disabled = c(ne)), B("click", Un, () => {
                  y(pt, []);
                }), S(_n, ni);
              };
              D(mi, (_n) => {
                c(pt).length && _n(mn);
              });
            }
            T(() => A(Dt, `${c(pt).length ?? ""} of ${c(or) ?? ""} images selected`)), S(He, at);
          };
          D(ze, (He) => {
            c(ht) && He(Ke);
          });
        }
        var pn = k(ze);
        {
          var Cn = (He) => {
            var at = Vk(), Dt = _(at, !0);
            T(() => A(Dt, c(Q))), S(He, at);
          }, St = (He) => {
            var at = jk(), Dt = _(at, !0);
            T(() => A(Dt, c(Be))), S(He, at);
          }, dr = (He) => {
            var at = Wk();
            S(He, at);
          };
          D(pn, (He) => {
            c(Q) ? He(Cn) : c(Be) ? He(St, 1) : He(dr, -1);
          });
        }
        var ti = k(kt, 2);
        {
          var ur = (He) => {
            var at = Uk(), Dt = C(at), mi = _(Dt, !0), mn = k(Dt), _n = _(mn, !0);
            T(() => {
              var ni, Un;
              Dt.disabled = c(ft) || c(Ve) || c(Kt), A(mi, c(Ce) ? "Stop and close" : "Cancel"), mn.disabled = c(ne) || !c(ht) && c(oe) !== "library" || (c(ht) ? !c(pt).length : !c(P)) || ((ni = c(q)) == null ? void 0 : ni.archived) && !c(Zn) && ((Un = b()) == null ? void 0 : Un.src) !== c(P), A(_n, c(ht) ? "Add " + c(pt).length + " " + (c(pt).length === 1 ? "image" : "images") : c(Wn) ? m() : c(Zn) ? "Save " + c(_s) + " details" : "Insert " + c(_s));
            }), B("click", Dt, qo), S(He, at);
          };
          D(ti, (He) => {
            d() || He(ur);
          });
        }
        S(Re, xe);
      };
      D(ih, (Re) => {
        (!d() || c(Q) || c(Be)) && Re(rh);
      });
    }
    T(() => {
      O(x, "aria-busy", c(ne)), hn = dn(At, 1, "media-library-body", null, hn, { "without-placement": c(oe) !== "library" || d() && !c(P) && !c(ln) });
    }), Vi("submit", x, $f), S(g, x);
  };
  let r = se(e, "editor", 3, null), s = se(e, "index", 3, null), o = se(e, "position", 3, null), a = se(e, "range", 3, null), l = se(e, "onclose", 3, () => {
  }), d = se(e, "standalone", 3, !1), u = se(e, "onSelectImage", 3, null), f = se(e, "onSelectImages", 3, null), h = se(e, "maxSelection", 3, 20), p = se(e, "excludedIds", 19, () => []), m = se(e, "selectionLabel", 3, "Use featured image"), b = se(e, "initialImage", 3, null), v = se(e, "kind", 3, "image"), w = se(e, "initialSource", 3, ""), I = se(e, "onCreateGallery", 3, null), R = se(e, "initialLocation", 3, null), j = se(e, "onlocationchange", 3, null), ce = se(e, "oninspectorbusychange", 3, null);
  const pe = re(() => e.config.mediaContentLabel || (e.config.mediaContentType === "post" ? "post" : "page"));
  let K = z(void 0), F = z(void 0), G = z(void 0), de = z(void 0);
  const X = Zr(() => R());
  let oe = z(cn((X == null ? void 0 : X.tab) || "library")), Xe = z(cn((X == null ? void 0 : X.tab) === "library" ? X.asset : null)), qe = z("");
  const le = re(() => d() ? "all" : typeof u() == "function" || typeof f() == "function" ? "image" : v() === "file" ? "document" : v());
  let Ie = z(cn(Zr(() => d() ? (X == null ? void 0 : X.kind) || "all" : typeof u() == "function" || typeof f() == "function" ? "image" : v() === "file" ? "document" : v()))), P = z(""), $ = z(""), ge = z(""), rt = z(0), ct = z(""), st = z(""), ue = z(""), Oe = z(!1), yt = z(void 0), dt = z(!1), $t = z(void 0), on = z(void 0), Ge = z(null), xt = z([]), fn = 0;
  const Tn = re(() => c(xt).some((g) => ["queued", "uploading", "stopped"].includes(g.status) || g.status === "failed" && g.retryable)), ir = re(() => d() ? "View uploaded files" : c(ht) ? "Review selected images" : "Continue to " + (c(le) === "document" ? "PDF" : "image") + " details");
  let kn = z(""), H = z(""), Fe = z("full"), Ne = z({ width: null, rotation: 0, flipX: !1, flipY: !1, imageAlign: "center" }), bt = z(null), Ut = z(null), q = z(null), an = z([]), wn = z(!1), xn = z(cn(!!X && (X.status === "archived" || X.usage !== "all" || X.sort !== "newest"))), ut = z([]), we = z((X == null ? void 0 : X.filter) || { kind: "all" }), Qt = z(cn((X == null ? void 0 : X.search) || "")), Zt = z(0), qt = z(cn((X == null ? void 0 : X.offset) || 0)), jn = z(0), Se = z(!1), E = z(""), J = z(""), Q = z(""), Ce = z(!1), ft = z(!1), Ve = z(!1), Kt = z(!1), $e = z(""), Et = z(""), Nt = z(""), Be = z(""), rr, en, Ht = !1;
  const sr = new $o(), Ri = new $o(), Ts = new $o(), ht = re(() => typeof f() == "function"), Wn = re(() => typeof u() == "function" || c(ht)), or = re(() => Math.max(1, Math.min(20, Number.isInteger(h()) ? h() : 20)));
  let pt = z([]), je = z(cn((X == null ? void 0 : X.sort) || "newest")), _e = z(cn((X == null ? void 0 : X.usage) || "all")), ot = z(cn((X == null ? void 0 : X.status) || "active"));
  const ar = "cms89.media.view";
  function Cf() {
    try {
      return localStorage.getItem(ar) === "list" ? "list" : "grid";
    } catch {
      return "grid";
    }
  }
  let Os = z(cn(Zr(Cf))), ln = z(!1), Tt = z([]), As = z("__choose__"), Pr = z(!1), Pi = z(""), Br = z(!1), On = z(!1), Sn = z(void 0), fl = z(!1), fi = z(null);
  const lr = 60, hl = re(() => !!I() && c(Tt).length > 0 && c(Tt).length <= 20 && c(Tt).every((g) => Jn(g) === "image" && !g.archived)), Mf = (g) => d() && c(ln) ? c(Tt).some((x) => x.id === g.id) : c(ht) ? c(pt).some((x) => x.id === g.id) : c(P) === g.src, Zn = re(() => !d() && !c(Wn) && (o() !== null || s() !== null)), zr = Zr(() => {
    var g, x;
    return o() !== null ? (g = r()) == null ? void 0 : g.state.doc.nodeAt(o()) : s() !== null ? (x = r()) == null ? void 0 : x.state.doc.maybeChild(s()) : null;
  }), Ef = () => o() !== null ? r().state.doc.nodeAt(o()) === zr : r().state.doc.maybeChild(s()) === zr, An = re(() => Number.isInteger(c(bt)) && c(bt) > 0 && Number.isInteger(c(Ut)) && c(Ut) > 0 && c(bt) * c(Ut) <= 2e7), Nf = re(() => c(An) ? [90, 270].includes(c(Ne).rotation) ? c(Ut) / c(bt) : c(bt) / c(Ut) : 1);
  function Ds(g, x, W = !1) {
    c(An) && !W || !Number.isInteger(g) || !Number.isInteger(x) || g < 1 || x < 1 || g * x > 2e7 || (y(bt, g, !0), y(Ut, x, !0));
  }
  function pl(g) {
    const x = g.currentTarget;
    x.currentSrc && x.currentSrc !== new URL(c(P), window.location.href).href || Ds(x.naturalWidth, x.naturalHeight, !0);
  }
  function Tf(g) {
    y(Ne, { width: Number.isInteger(g.width) && g.width >= 10 && g.width <= 100 ? g.width : null, rotation: [0, 90, 180, 270].includes(g.rotation) ? g.rotation : 0, flipX: g.flipX === !0, flipY: g.flipY === !0, imageAlign: ["left", "center", "right"].includes(g.imageAlign) ? g.imageAlign : "center" }), Ds(g.naturalWidth, g.naturalHeight);
  }
  const ne = re(() => c(Ce) || c(dt) || c(ft) || c(Ve) || c(Kt) || c(Pr) || c(fl));
  function Of(g) {
    var x;
    y(fl, g, !0), (x = ce()) == null || x(g);
  }
  const Is = re(() => c(we).kind === "folder" ? c(an).find((g) => g.id === c(we).id) : null), ml = re(() => c(le) === "image" ? "All images" : c(le) === "document" ? "All PDFs" : c(le) === "video" ? "All videos" : "All media"), gl = re(() => {
    var g;
    return c(we).kind === "page" ? "Used in this " + c(pe) : c(we).kind === "unfiled" ? "No collection" : ((g = c(Is)) == null ? void 0 : g.name) || c(ml);
  }), Ot = re(() => c(q) ? Jn(c(q)) : c(le)), Lr = re(() => ["library", ...c(le) !== "video" ? ["upload"] : [], ...["all", "video"].includes(c(le)) ? ["video"] : []]), _s = re(() => c(Ot) === "video" ? "video" : c(Ot) === "document" ? "PDF" : "image"), Bo = re(() => !!c(Qt).trim() || c(we).kind !== "all" || c(Ie) !== c(le) || c(_e) !== "all" || c(ot) !== "active"), Dn = re(() => d() && c(q) ? c(ut).findIndex((g) => g.id === c(q).id) : -1), zo = re(() => c(qt) + Math.floor(Math.max(0, c(Dn)) / Us) * Us), yl = re(() => {
    var g;
    return { tab: c(oe), asset: c(ln) ? null : ((g = c(q)) == null ? void 0 : g.id) || c(Xe), search: c(Qt), filter: c(we), kind: c(Ie), status: c(ot), usage: c(_e), sort: c(je), offset: c(zo) };
  }), Lo = re(() => c(qt) > 0 && c(qt) - Us <= ss), Fo = re(() => c(jn) < c(Zt) && c(jn) <= ss), Af = re(() => c(Dn) >= 0 && (c(Dn) + 1 < c(ut).length || c(Fo)));
  rs(() => {
    var g;
    (g = j()) == null || g(c(yl));
  });
  function Df(g) {
    const x = { site: e.config.siteSettingsUrl, page: e.config.pageEditUrl, post: e.config.postEditUrl, gallery: e.config.galleryEditUrl, pattern: e.config.patternEditUrl, theme: e.config.themeAreasUrl }[g.type];
    if (typeof x != "string") return null;
    const W = gh(x, g.id);
    return ["page", "post"].includes(g.type) ? P0(W, c(yl)) : W;
  }
  async function bl(g) {
    var Z, Ae;
    const x = (Z = c(q)) == null ? void 0 : Z.id;
    if (c(ne) || c(Se) || !x || c(Dn) < 0 || (g === 1 && c(Dn) + 1 === c(ut).length && c(Fo) && await vt(!1), g === -1 && c(Dn) === 0 && c(Lo) && await kl(), ((Ae = c(q)) == null ? void 0 : Ae.id) !== x || c(Dn) < 0 || c(E))) return;
    const W = c(ut)[c(Dn) + g];
    W && Rs(W, !1, !0);
  }
  async function vl() {
    y(qe, "");
    try {
      const g = await Ri.run((Z) => e.media.item(c(Xe), { signal: Z }));
      if (g.stale || Ht) return;
      const x = g.value;
      jr(x, !1, !0);
      const W = x.archived ? "archived" : "active";
      c(ot) !== W && (y(ot, W, !0), vt(!0, 0, x.id));
    } catch (g) {
      Ht || y(qe, g.status === 404 ? "This file is no longer in the library." : "The file details could not be loaded.", !0);
    }
  }
  function Fr() {
    Ri.cancel(), y(Xe, null), y(qe, "");
  }
  function If() {
    const g = () => {
      var W;
      const x = (W = c(q)) == null ? void 0 : W.id;
      y(q, null), y(P, ""), y(On, !1), y(Be, ""), Fr(), Mn().then(() => {
        var Ae, et;
        (et = Array.from(((Ae = c(F)) == null ? void 0 : Ae.querySelectorAll("[data-media-id]")) || []).find((At) => At.dataset.mediaId === x) || c(F)) == null || et.focus();
      });
    };
    c(Sn) ? c(Sn).requestLeave(g) : g();
  }
  function _f() {
    In(), y(Qt, ""), y(we, { kind: "all" }), y(Ie, c(le), !0), y(_e, "all"), y(ot, "active"), y(Nt, ""), vt(!0), Mn().then(() => {
      var g, x;
      return (x = (g = c(F)) == null ? void 0 : g.querySelector("input[type=search]")) == null ? void 0 : x.focus();
    });
  }
  function kl() {
    return vt(!1, Math.max(0, c(qt) - Us));
  }
  async function vt(g = !0, x = g ? 0 : c(jn), W = null) {
    clearTimeout(rr), y(Se, !0), y(E, "");
    const Z = !g && x < c(qt);
    g && (y(ut, []), y(Zt, 0), y(qt, x, !0), y(jn, x, !0));
    try {
      const Ae = await sr.run((hn) => {
        var ei;
        return e.media.list({ filter: c(we), search: c(Qt), offset: Math.min(x, ss), pageId: (ei = e.config.page) == null ? void 0 : ei.id, contentType: e.config.mediaContentType || "page", kind: c(Ie) === "all" ? null : c(Ie), sort: c(je), usage: c(_e), status: c(ot), focus: W }, { signal: hn });
      });
      if (Ae.stale || Ht) return;
      const et = Ae.value;
      if (g && x > 0 && !et.items.length) return vt(!0);
      const At = et.items.filter((hn) => c(Ie) === "all" || Jn(hn) === c(Ie));
      if (y(ut, g ? At : Z ? Pl(At, c(ut)) : Pl(c(ut), At)), y(Zt, et.total, !0), (g || Z) && y(qt, et.offset, !0), Z || y(jn, et.offset + et.items.length), c(q) && !c(On)) {
        const hn = et.items.find((ei) => ei.id === c(q).id);
        hn && (!Number.isInteger(c(q).version) || Number.isInteger(hn.version) && hn.version >= c(q).version) && y(q, hn);
      }
      y(Se, !1);
    } catch (Ae) {
      if (Ht) return;
      y(E, Ae.message === "Failed to fetch" ? "Could not reach the media library. Check your connection and retry." : Ae.message, !0), y(Se, !1);
    }
  }
  async function hi() {
    var g;
    y(J, "");
    try {
      const x = await Ts.run((W) => e.media.folders({ signal: W }));
      if (x.stale || Ht) return;
      y(an, x.value), c(we).kind === "folder" && !c(Nt) && y(Nt, ((g = c(an).find((W) => W.id === c(we).id)) == null ? void 0 : g.name) || "", !0);
    } catch (x) {
      Ht || y(J, x.message, !0);
    }
  }
  async function Vo(g, x = Rl(g)) {
    if (x)
      try {
        const W = await Ri.run((Z) => e.media.item(x, { signal: Z }));
        if (W.stale || Ht || g !== c(P)) return;
        y(q, W.value), y($e, c(q).folderId || "", !0);
      } catch (W) {
        W.status !== 404 && !Ht && y(Be, "Placement details are available here; library information could not be loaded.");
      }
  }
  function Vr(g) {
    var W;
    In();
    const x = c(wn) && window.innerWidth <= 720;
    y(wn, !1), y(we, g), y(Nt, g.kind === "folder" && ((W = c(an).find((Z) => Z.id === g.id)) == null ? void 0 : W.name) || "", !0), vt(!0), x && Mn().then(() => {
      var Z;
      return (Z = c(F)) == null ? void 0 : Z.focus();
    });
  }
  function Rf(g) {
    In(), y(Qt, g.currentTarget.value, !0), sr.cancel(), y(Se, !0), clearTimeout(rr), rr = setTimeout(() => vt(!0), 300);
  }
  function Rs(g, x = !1, W = !1) {
    var Z;
    return d() && c(ln) ? (zf(g), !0) : d() && ((Z = c(q)) == null ? void 0 : Z.id) === g.id && c(On) ? !0 : d() && g.src !== c(P) && c(Sn) ? (c(Sn).requestLeave(() => jr(g, x, W)), !0) : jr(g, x, W);
  }
  function jr(g, x = !1, W = !1) {
    var Ae;
    if (g.archived && !d() && !(c(Zn) && c(P) === g.src) && !(c(Wn) && ((Ae = b()) == null ? void 0 : Ae.src) === g.src))
      return y(fi, g), y(Q, "This item is archived. Restore it before adding it to new content."), y(Be, ""), !1;
    if (c(le) !== "all" && Jn(g) !== c(le)) return;
    if (c(ht)) {
      if (p().includes(g.id)) return;
      const et = c(pt).some((At) => At.id === g.id);
      if (!et && c(pt).length >= c(or)) {
        y(Q, "Choose up to " + c(or) + " images. Remove a selection to add another.");
        return;
      }
      y(pt, et ? x ? c(pt) : c(pt).filter((At) => At.id !== g.id) : [...c(pt), g]);
    }
    return Fr(), c(P) !== g.src && (y(kn, g.alt || "", !0), y(H, g.caption || "", !0), y($, g.name, !0), y(Ne, { ...c(Ne), rotation: 0, flipX: !1, flipY: !1 }), y(bt, null), y(Ut, null)), y(q, g), Ds(g.width, g.height), y(P, g.src, !0), y($e, g.folderId || "", !0), y(ge, g.filename || g.name, !0), y(rt, g.bytes || 0, !0), y(ct, g.id, !0), y(Oe, !1), y(Q, ""), y(Be, ""), y(fi, null), y(On, !1), c(ht) || Mn().then(() => {
      var et, At;
      (window.innerWidth <= 720 || W) && ((et = c(G)) == null || et.scrollIntoView({ block: "nearest" }), (At = c(G)) == null || At.focus({ preventScroll: !0 }));
    }), !0;
  }
  function Pf() {
    var g, x;
    (g = c(de)) == null || g.scrollIntoView({ behavior: "smooth", block: "start" }), (x = c(de)) == null || x.focus({ preventScroll: !0 });
  }
  function wl() {
    var g, x;
    (g = c(F)) == null || g.scrollIntoView({ behavior: "smooth", block: "start" }), (x = c(F)) == null || x.focus({ preventScroll: !0 });
  }
  function In() {
    y(Tt, []), y(As, "__choose__"), y(Br, !1), y(Pi, "");
  }
  function xl(g) {
    y(Os, g, !0);
    try {
      localStorage.setItem(ar, g);
    } catch {
    }
  }
  function jo(g, x) {
    In(), g === "sort" ? y(je, x, !0) : g === "usage" ? y(_e, x, !0) : y(ot, x, !0), vt(!0);
  }
  function Bf() {
    const g = () => {
      Fr(), y(On, !1), y(ln, !c(ln)), In();
    };
    c(Sn) ? c(Sn).requestLeave(g) : g();
  }
  function zf(g) {
    c(Tt).some((x) => x.id === g.id) ? y(Tt, c(Tt).filter((x) => x.id !== g.id)) : c(Tt).length >= lr ? y(Pi, "Choose up to " + lr + " files for one action.") : (y(Tt, [...c(Tt), g]), y(Pi, ""));
  }
  function Lf() {
    y(Tt, c(ut).slice(0, lr)), y(Pi, c(ut).length > lr ? "Selected the first " + lr + " visible files. Run one batch, then select more." : "", !0);
  }
  async function Ff(g) {
    if (!(c(ne) || !c(Tt).length || c(Br))) {
      y(Pr, !0), y(Pi, "");
      try {
        const x = c(Tt).length;
        await e.media.batch({ items: c(Tt).map(({ id: W, version: Z }) => ({ id: W, version: Z })), action: g, ...g === "move" ? { folderId: c(As) || null } : {} }), In(), y(q, null), y(P, ""), y(On, !1), y(Be, x + " " + (x === 1 ? "file" : "files") + (g === "move" ? " organized." : g === "archive" ? " archived. Existing content keeps working." : " restored.")), await Promise.all([vt(!0), hi()]);
      } catch (x) {
        y(Br, x.status === 409), y(Pi, c(Br) ? "Some selected files changed. Your selection is still here. Reload the library and review them before retrying." : x.message || "The selected files could not be updated.", !0);
      } finally {
        y(Pr, !1);
      }
    }
  }
  function Vf() {
    In(), vt(!0);
  }
  function jf() {
    !c(hl) || c(ne) || I()([...c(Tt)]);
  }
  function Sl(g) {
    var W;
    const x = (W = c(q)) == null ? void 0 : W.archived;
    y(q, g), y(P, g.src, !0), y($, g.name, !0), y(ge, g.filename || g.name, !0), y(ut, c(ut).map((Z) => Z.id === g.id ? g : Z)), y(On, !1), y(Be, g.archived ? "Media archived. Existing content keeps working." : x ? "Media restored." : "Library details saved.", !0), vt(!0, c(zo), g.id), hi();
  }
  async function Wf() {
    if (c(q))
      try {
        const g = await e.media.item(c(q).id);
        Sl(g);
      } catch (g) {
        y(Q, g.message || "The latest details could not be loaded.", !0);
      }
  }
  async function Uf() {
    if (!(!c(fi) || c(ne))) {
      y(Ve, !0), y(Q, "");
      try {
        const g = await e.media.restoreItem(c(fi).id, c(fi).version);
        y(fi, null), jr(g), y(Be, "Media restored. It is ready to reuse."), await vt(!0);
      } catch (g) {
        y(Q, g.message || "The item could not be restored.", !0);
      } finally {
        y(Ve, !1);
      }
    }
  }
  function Ps(g, x, W) {
    return y(Ge, { title: g, label: x, next: W }), Mn().then(() => {
      var Z, Ae;
      (Z = c(on)) == null || Z.scrollIntoView({ behavior: "smooth", block: "nearest" }), (Ae = c(on)) == null || Ae.focus({ preventScroll: !0 });
    }), !1;
  }
  function qf() {
    var x;
    const g = (x = c(Ge)) == null ? void 0 : x.next;
    y(Ge, null), g == null || g();
  }
  function Wo() {
    y(Ge, null), Mn().then(() => {
      var g;
      return (g = c($t)) == null ? void 0 : g.focusResults();
    });
  }
  function Cl(g = l()) {
    if (c(ft) || c(Ve) || c(Kt) || c(Pr)) return !1;
    const x = () => c(Ce) || c(Tn) ? Ps("Leave unfinished uploads?", c(Ce) || c(dt) ? "Stop and close" : "Leave uploads", () => {
      Uo(), g == null || g();
    }) : (Uo(), g == null || g(), !0);
    return c(Sn) ? c(Sn).requestLeave(x) : x();
  }
  rs(() => {
    if (!c(Ce) && !c(Tn)) return;
    const g = (x) => {
      x.preventDefault(), x.returnValue = "";
    };
    return window.addEventListener("beforeunload", g), () => window.removeEventListener("beforeunload", g);
  });
  async function Bs(g = !1) {
    if (c(ne)) return;
    const x = (g ? c(Nt) : c(Et)).trim();
    if (!x) {
      y(J, "Give the collection a name.");
      return;
    }
    y(ft, !0), y(J, "");
    try {
      const W = await (g ? e.media.renameFolder(c(we).id, x) : e.media.createFolder(x));
      y(an, [...c(an).filter((Z) => Z.id !== W.id), W].sort((Z, Ae) => Z.name.localeCompare(Ae.name))), g || y(Et, ""), hi(), Vr({ kind: "folder", id: W.id });
    } catch (W) {
      y(J, W.message, !0);
    } finally {
      y(ft, !1);
    }
  }
  async function Kf() {
    if (!(c(ne) || !c(q))) {
      y(Ve, !0), y(Q, "");
      try {
        y(q, await e.media.move(c(q).id, c($e) || null, c(q).version)), y(Be, "Collection updated. Existing placements keep working."), hi(), vt(!0, c(zo), c(q).id);
      } catch (g) {
        y(Q, g.message, !0);
      } finally {
        y(Ve, !1);
      }
    }
  }
  const pi = new l0({ upload: (g, x, W) => e.media.upload(g, x, W), onState: (g) => {
    y(xt, g.items), y(Ce, g.running, !0);
  }, onItem: (g) => {
    c(ht) && !c(pt).some((x) => x.id === g.id) && c(pt).length >= c(or) ? fn++ : Rs(g, !0);
  }, onComplete: async (g) => {
    var x;
    Ht || (y(Q, g.failed ? g.failed + " " + (g.failed === 1 ? "file could" : "files could") + " not be uploaded. See the per-file results above." : "", !0), c(fi) && y(Q, "This item is archived. Restore it before adding it to new content."), y(Be, g.saved ? (g.saved === 1 ? "File saved" : g.saved + " files saved") + " in your reusable media library." + (fn ? " " + fn + " extra " + (fn === 1 ? "image was" : "images were") + " saved without selecting; your gallery selection is full." : "") : "", !0), g.stopped && y(Be, c(Be) + ((c(Be) ? " " : "") + "Upload stopped. Completed files remain saved; retry unfinished files to continue.")), g.saved && hi(), await Mn(), !c(Ge) && !c(Ce) && c(oe) === "upload" && ((x = c($t)) == null || x.focusResults()));
  } });
  async function Ml(g) {
    pi.clear(), y(Q, ""), y(Be, ""), fn = 0, y(ln, !1), In();
    try {
      await pi.start(g, { folderId: c(we).kind === "folder" ? c(we).id : null, kind: c(le) });
    } catch (x) {
      y(Q, x.message, !0);
    }
  }
  function Hf(g) {
    if (!(c(ne) || !g.length)) {
      if (g.length > 20) {
        y(Q, "Choose up to 20 files at a time. No files from this selection were uploaded.");
        return;
      }
      return c(Tn) ? Ps("Replace unfinished uploads?", "Replace batch", () => Ml(g)) : Ml(g);
    }
  }
  async function Jf() {
    var x, W, Z;
    if (c(ne)) return;
    y(Ge, null), y(Q, ""), y(Be, ""), y(dt, !0);
    const g = new AbortController();
    en = g;
    try {
      return await ((W = (x = e.media).refreshSession) == null ? void 0 : W.call(x, { signal: g.signal })), Ht || g.signal.aborted ? void 0 : (y(dt, !1), await pi.retry());
    } catch (Ae) {
      !Ht && !g.signal.aborted && (y(Q, Ae.message || "Your session could not be checked. Please retry.", !0), await Mn(), (Z = c($t)) == null || Z.focusResults());
    } finally {
      en === g && (en = null), y(dt, !1);
    }
  }
  function Gf() {
    const g = () => {
      pi.clear(), y(Q, ""), y(Be, "");
    };
    if (c(Tn)) return Ps("Clear unfinished uploads?", "Clear batch", g);
    g();
  }
  async function El(g = null) {
    var W, Z;
    if (c(ne) || (g && ((W = c(q)) == null ? void 0 : W.id) === g.id && c(q).version >= g.version && (g = c(q)), g && jr(g, !0) === !1)) return;
    y(Qt, ""), y(_e, "all"), y(je, "newest"), y(we, pi.folderId ? { kind: "folder", id: pi.folderId } : { kind: "all" }), y(ot, d() && ((Z = c(q)) != null && Z.archived) ? "archived" : "active", !0), d() && y(Ie, "all"), y(oe, "library"), await Mn();
    const x = (d() ? g : !c(ht) && c(P)) ? c(G) : c(F);
    x == null || x.scrollIntoView({ behavior: "smooth", block: "start" }), x == null || x.focus({ preventScroll: !0 }), await vt(!0);
  }
  function Uo() {
    pi.stop(), en == null || en.abort();
  }
  function qo() {
    c(ft) || c(Ve) || c(Kt) || c(Pr) || Cl(l());
  }
  async function Yf() {
    if (!(c(ne) || !c(st).trim())) {
      y(Ce, !0), y(Q, ""), y(Be, ""), en = new AbortController();
      try {
        const g = await e.media.addVideo(c(st).trim(), c(ue).trim(), c(we).kind === "folder" ? c(we).id : null, { signal: en.signal });
        if (Ht || en.signal.aborted) return;
        Rs(g), y(Be, g.archived ? d() ? "This video is already archived. Restore it to reuse." : "" : d() ? "Video saved. Reuse it from any page or post." : "Video saved in your library. Choose Insert video when you are ready.", !0), g.archived && d() && y(ot, "archived"), y(st, ""), y(ue, ""), y(Qt, ""), c(we).kind !== "folder" && y(we, { kind: "all" }), d() && y(Ie, "video"), y(oe, "library"), vt(!0), hi();
      } catch (g) {
        Ht || y(Q, g.name === "AbortError" ? "The request was interrupted. Check the library before retrying." : g.message, !0);
      } finally {
        y(Ce, !1), en = null;
      }
    }
  }
  async function Bi(g) {
    const x = async () => {
      var W, Z, Ae, et;
      c(Xe) && g !== c(oe) && Fr(), y(On, !1), y(oe, g, !0), g !== "library" && (y(ln, !1), In()), await Mn(), g === "video" ? (W = c(yt)) == null || W.focus() : d() && g === "upload" ? (Ae = (Z = c(K)) == null ? void 0 : Z.querySelector(".media-upload-dropzone button")) == null || Ae.focus() : d() && g === "library" && ((et = c(F)) == null || et.focus());
    };
    g !== c(oe) && c(Sn) ? c(Sn).requestLeave(x) : await x();
  }
  function Xf(g) {
    In(), y(Ie, g, !0), vt(!0);
  }
  function $f(g) {
    if (g.preventDefault(), !(c(ne) || d())) {
      if (c(Tn) && (c(ht) ? c(pt).length : c(P))) return Ps("Leave unfinished uploads?", c(ht) ? "Add images and close" : "Insert and close", Nl);
      Nl();
    }
  }
  function Nl() {
    if (!(c(ne) || d())) {
      if (y(Q, ""), c(ht)) {
        if (!c(pt).length) {
          y(Q, "Choose at least one image.");
          return;
        }
        f()(c(pt)), l()();
        return;
      }
      if (!c(P)) {
        y(Q, "Choose media from the library or add something new.");
        return;
      }
      y(Kt, !0);
      try {
        if (c(Zn) && !Ef()) throw new Error("This block changed. Close the picker and reopen its settings.");
        if (c(Ot) === "document" || c(Ot) === "video") {
          const W = c(Ot) === "document" ? "file" : "video", Z = c(Ot) === "document" ? { src: c(P), name: c(ge), title: c($).trim() || c(ge), size: c(rt) } : { mediaId: c(ct), src: c(P), title: c($).trim() || c(ge), caption: c(H) };
          if (!r().chain().focus().command(c(Zn) ? o() !== null ? Ev(W, o(), Z) : Mv(W, s(), Z) : Cv(W, Z, a())).run()) throw new Error("The media could not be inserted. Close the picker and try again.");
          l()();
          return;
        }
        if ([90, 270].includes(c(Ne).rotation) && !c(An)) throw new Error("Wait for the image to load before saving its rotation.");
        const g = { src: c(P), alt: c(kn), caption: c(H), size: c(Fe), ...c(Ne), naturalWidth: c(An) ? c(bt) : null, naturalHeight: c(An) ? c(Ut) : null };
        if (c(Wn)) {
          u()({ src: c(P), alt: c(kn), naturalWidth: c(An) ? c(bt) : null, naturalHeight: c(An) ? c(Ut) : null }), l()();
          return;
        }
        if (!r().chain().focus().command(c(Zn) ? o() !== null ? Sv(o(), g) : xv(s(), g) : wv(g, a())).run()) throw new Error("The image could not be inserted. Close the picker and try again.");
        l()();
      } catch (g) {
        y(Q, g.message, !0);
      } finally {
        y(Kt, !1);
      }
    }
  }
  async function Qf(g) {
    var x;
    c(ne) || !["ArrowLeft", "ArrowRight"].includes(g.key) || (g.preventDefault(), await Bi(c(Lr)[(c(Lr).indexOf(c(oe)) + (g.key === "ArrowRight" ? 1 : c(Lr).length - 1)) % c(Lr).length]), (x = c(K).querySelector('[data-media-tab="' + c(oe) + '"]')) == null || x.focus());
  }
  hh(() => {
    if (c(Wn) && b() && (y(P, b().src, !0), y(kn, b().alt || "", !0), Ds(b().naturalWidth, b().naturalHeight), Vo(c(P))), c(Zn)) {
      const g = (zr == null ? void 0 : zr.attrs) || {};
      y(P, g.src, !0), y(H, g.caption || "", !0), c(le) === "image" ? (y(kn, g.alt, !0), y(Fe, g.size, !0), Tf(g), Vo(c(P))) : (y($, g.title || g.name || "", !0), y(ge, g.name || g.title || "", !0), y(rt, g.size || 0, !0), y(ct, g.mediaId || "", !0), Vo(c(P), c(ct) || Rl(c(P))));
    }
    return c(Xe) && vl(), w() && ["all", "video"].includes(c(le)) && (y(st, w()), Bi("video")), d() || c(K).showModal(), hi(), vt(!0, c(qt), c(Xe)), () => {
      Ht = !0, clearTimeout(rr), sr.cancel(), Ri.cancel(), Ts.cancel(), pi.dispose(), en == null || en.abort();
    };
  });
  var Zf = { requestClose: Cl }, Tl = js(), eh = wt(Tl);
  {
    var th = (g) => {
      var x = Jk(), W = wt(x), Z = C(W), Ae = C(Z), et = _(Ae, !0), At = k(Ae), hn = _(At, !0), ei = k(Z, 2);
      {
        var Ko = (zi) => {
          var Ls = Hk(), cr = C(Ls), Fs = k(cr);
          T(() => {
            cr.disabled = c(ne), Fs.disabled = c(ne);
          }), B("click", cr, () => Bi("video")), B("click", Fs, () => Bi("upload")), S(zi, Ls);
        };
        D(ei, (zi) => {
          c(oe) === "library" && zi(Ko);
        });
      }
      var Wr = k(W, 2);
      let zs;
      var Ho = C(Wr);
      i(Ho), nn(Wr, (zi) => y(K, zi), () => c(K)), T(() => {
        A(et, c(oe) === "upload" ? "Add media" : c(oe) === "video" ? "Add video link" : "Media Library"), A(hn, c(oe) === "library" ? "Upload JPEG, PNG, WebP or PDF files, or link a YouTube or Vimeo video." : c(oe) === "upload" ? "Upload JPEG, PNG, WebP or PDF files." : "Save a YouTube or Vimeo video to your library."), zs = dn(Wr, 1, "image-dialog media-library-dialog media-manager", null, zs, { "media-upload-view": c(oe) === "upload", "media-short-library": c(oe) === "library" && !c(P) && !c(ln) && !c(Se) && c(Zt) <= 6 && c(an).length <= 6 });
      }), S(g, x);
    }, nh = (g) => {
      var x = Gk(), W = C(x);
      i(W), nn(x, (Z) => y(K, Z), () => c(K)), T(() => O(x, "aria-label", c(Zn) ? "Media details and library" : "Choose media")), Vi("cancel", x, (Z) => {
        Z.preventDefault(), c(Ge) ? Wo() : qo();
      }), S(g, x);
    };
    D(eh, (g) => {
      d() ? g(th) : g(nh, -1);
    });
  }
  return S(n, Tl), Ai(Zf);
}
tr(["click", "keydown", "input", "change"]);
const N1 = Object.freeze(Object.defineProperty({ __proto__: null, default: Yk }, Symbol.toStringTag, { value: "Module" }));
export {
  Bd as $,
  s1 as A,
  o1 as B,
  nf as C,
  it as D,
  Qn as E,
  N as F,
  Uy as G,
  Zb as H,
  Ro as I,
  p1 as J,
  m1 as K,
  xo as L,
  Yk as M,
  ie as N,
  ws as O,
  vn as P,
  l1 as Q,
  mt as R,
  U as S,
  ae as T,
  yp as U,
  d1 as V,
  c1 as W,
  bp as X,
  a1 as Y,
  Bt as Z,
  up as _,
  Og as a,
  Dy as a0,
  h1 as a1,
  _i as a2,
  oi as a3,
  Fd as a4,
  Do as a5,
  i1 as a6,
  r1 as a7,
  Rr as a8,
  C1 as a9,
  S1 as aa,
  x1 as ab,
  g1 as ac,
  er as ad,
  t1 as ae,
  N1 as af,
  Ln as b,
  ke as c,
  rp as d,
  Vn as e,
  Pe as f,
  Y as g,
  n1 as h,
  Lg as i,
  al as j,
  bh as k,
  tf as l,
  u1 as m,
  dl as n,
  k1 as o,
  Ly as p,
  Qb as q,
  M1 as r,
  w1 as s,
  y1 as t,
  zg as u,
  v1 as v,
  E1 as w,
  b1 as x,
  f1 as y,
  Ay as z
};
