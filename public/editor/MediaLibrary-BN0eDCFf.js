import { B as hh, p as As, i as D, d as yn, s as A, c as S, f as M, e as bs, t as ao, g as Ys, a as wi, h as Gs, b as Ll, k as ia } from "./disclose-version-BR2w8X8R.js";
import { a as ln, b as Kn, o as ph } from "./index-client-a6RhrZV5.js";
import { x as mh, d as Li, p as Fi, s as b, c as C, f as y, g as c, b as T, e as O, n as Gr, h as I, i as Vi, j as R, k as se, o as _, aA as po, aB as gh, G as er, aC as mo, a as as, m as gn, u as fs, q as Rn, aD as hs, D as Fl, L as sa, l as Mt, H as Vl, aE as Xs, F as yh } from "./main-CpsOgflP.js";
import { e as Zn, i as Nr } from "./each-BSTq5T0E.js";
import { p as ce } from "./props-D7WtJMxn.js";
const vh = Symbol("NaN");
function bh(n, e, t) {
  var r = new hh(n);
  mh(() => {
    var i = e();
    i !== i && (i = vh), r.ensure(i, t);
  });
}
function jt(n) {
  this.content = n;
}
jt.prototype = { constructor: jt, find: function(n) {
  for (var e = 0; e < this.content.length; e += 2) if (this.content[e] === n) return e;
  return -1;
}, get: function(n) {
  var e = this.find(n);
  return e == -1 ? void 0 : this.content[e + 1];
}, update: function(n, e, t) {
  var r = t && t != n ? this.remove(t) : this, i = r.find(n), s = r.content.slice();
  return i == -1 ? s.push(t || n, e) : (s[i + 1] = e, t && (s[i] = t)), new jt(s);
}, remove: function(n) {
  var e = this.find(n);
  if (e == -1) return this;
  var t = this.content.slice();
  return t.splice(e, 2), new jt(t);
}, addToStart: function(n, e) {
  return new jt([n, e].concat(this.remove(n).content));
}, addToEnd: function(n, e) {
  var t = this.remove(n).content.slice();
  return t.push(n, e), new jt(t);
}, addBefore: function(n, e, t) {
  var r = this.remove(e), i = r.content.slice(), s = r.find(n);
  return i.splice(s == -1 ? i.length : s, 0, e, t), new jt(i);
}, forEach: function(n) {
  for (var e = 0; e < this.content.length; e += 2) n(this.content[e], this.content[e + 1]);
}, prepend: function(n) {
  return n = jt.from(n), n.size ? new jt(n.content.concat(this.subtract(n).content)) : this;
}, append: function(n) {
  return n = jt.from(n), n.size ? new jt(this.subtract(n).content.concat(n.content)) : this;
}, subtract: function(n) {
  var e = this;
  n = jt.from(n);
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
jt.from = function(n) {
  if (n instanceof jt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new jt(e);
};
function ud(n, e, t) {
  for (let r = 0; ; r++) {
    if (r == n.childCount || r == e.childCount) return n.childCount == e.childCount ? null : t;
    let i = n.child(r), s = e.child(r);
    if (i == s) {
      t += i.nodeSize;
      continue;
    }
    if (!i.sameMarkup(s)) return t;
    if (i.isText && i.text != s.text) {
      let o = i.text, a = s.text, l = 0;
      for (; o[l] == a[l]; l++) t++;
      return l && l < o.length && l < a.length && pd(o.charCodeAt(l - 1)) && hd(o.charCodeAt(l)) && t--, t;
    }
    if (i.content.size || s.content.size) {
      let o = ud(i.content, s.content, t + 1);
      if (o != null) return o;
    }
    t += i.nodeSize;
  }
}
function fd(n, e, t, r) {
  for (let i = n.childCount, s = e.childCount; ; ) {
    if (i == 0 || s == 0) return i == s ? null : { a: t, b: r };
    let o = n.child(--i), a = e.child(--s), l = o.nodeSize;
    if (o == a) {
      t -= l, r -= l;
      continue;
    }
    if (!o.sameMarkup(a)) return { a: t, b: r };
    if (o.isText && o.text != a.text) {
      let d = o.text, u = a.text, f = d.length, h = u.length;
      for (; f > 0 && h > 0 && d[f - 1] == u[h - 1]; )
        f--, h--, t--, r--;
      return f && h && f < d.length && pd(d.charCodeAt(f - 1)) && hd(d.charCodeAt(f)) && (t++, r++), { a: t, b: r };
    }
    if (o.content.size || a.content.size) {
      let d = fd(o.content, a.content, t - 1, r - 1);
      if (d) return d;
    }
    t -= l, r -= l;
  }
}
function hd(n) {
  return n >= 56320 && n < 57344;
}
function pd(n) {
  return n >= 55296 && n < 56320;
}
class N {
  constructor(e, t) {
    if (this.content = e, this.size = t || 0, t == null) for (let r = 0; r < e.length; r++) this.size += e[r].nodeSize;
  }
  nodesBetween(e, t, r, i = 0, s) {
    for (let o = 0, a = 0; a < t; o++) {
      let l = this.content[o], d = a + l.nodeSize;
      if (d > e && r(l, i + a, s || null, o) !== !1 && l.content.size) {
        let u = a + 1;
        l.nodesBetween(Math.max(0, e - u), Math.min(l.content.size, t - u), r, i + u);
      }
      a = d;
    }
  }
  descendants(e) {
    this.nodesBetween(0, this.size, e);
  }
  textBetween(e, t, r, i) {
    let s = "", o = !0;
    return this.nodesBetween(e, t, (a, l) => {
      let d = a.isText ? a.text.slice(Math.max(e, l) - l, t - l) : a.isLeaf ? i ? typeof i == "function" ? i(a) : i : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
      a.isBlock && (a.isLeaf && d || a.isTextblock) && r && (o ? o = !1 : s += r), s += d;
    }, 0), s;
  }
  append(e) {
    if (!e.size) return this;
    if (!this.size) return e;
    let t = this.lastChild, r = e.firstChild, i = this.content.slice(), s = 0;
    for (t.isText && t.sameMarkup(r) && (i[i.length - 1] = t.withText(t.text + r.text), s = 1); s < e.content.length; s++) i.push(e.content[s]);
    return new N(i, this.size + e.size);
  }
  cut(e, t = this.size) {
    if (e == 0 && t == this.size) return this;
    let r = [], i = 0;
    if (t > e) for (let s = 0, o = 0; o < t; s++) {
      let a = this.content[s], l = o + a.nodeSize;
      l > e && ((o < e || l > t) && (a.isText ? a = a.cut(Math.max(0, e - o), Math.min(a.text.length, t - o)) : a = a.cut(Math.max(0, e - o - 1), Math.min(a.content.size, t - o - 1))), r.push(a), i += a.nodeSize), o = l;
    }
    return new N(r, i);
  }
  cutByIndex(e, t) {
    return e == t ? N.empty : e == 0 && t == this.content.length ? this : new N(this.content.slice(e, t));
  }
  replaceChild(e, t) {
    let r = this.content[e];
    if (r == t) return this;
    let i = this.content.slice(), s = this.size + t.nodeSize - r.nodeSize;
    return i[e] = t, new N(i, s);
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
    for (let t = 0, r = 0; t < this.content.length; t++) {
      let i = this.content[t];
      e(i, r, t), r += i.nodeSize;
    }
  }
  findDiffStart(e, t = 0) {
    return ud(this, e, t);
  }
  findDiffEnd(e, t = this.size, r = e.size) {
    return fd(this, e, t, r);
  }
  findIndex(e) {
    if (e == 0) return Qs(0, e);
    if (e == this.size) return Qs(this.content.length, e);
    if (e > this.size || e < 0) throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), s = r + i.nodeSize;
      if (s >= e)
        return s == e ? Qs(t + 1, s) : Qs(t, r);
      r = s;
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
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let s = e[i];
      r += s.nodeSize, i && s.isText && e[i - 1].sameMarkup(s) ? (t || (t = e.slice(0, i)), t[t.length - 1] = s.withText(t[t.length - 1].text + s.text)) : t && t.push(s);
    }
    return new N(t || e, r);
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
const oa = { index: 0, offset: 0 };
function Qs(n, e) {
  return oa.index = n, oa.offset = e, oa;
}
function go(n, e) {
  if (n === e) return !0;
  if (!(n && typeof n == "object") || !(e && typeof e == "object")) return !1;
  let t = Array.isArray(n);
  if (Array.isArray(e) != t) return !1;
  if (t) {
    if (n.length != e.length) return !1;
    for (let r = 0; r < n.length; r++) if (!go(n[r], e[r])) return !1;
  } else {
    for (let r in n) if (!(r in e) || !go(n[r], e[r])) return !1;
    for (let r in e) if (!(r in n)) return !1;
  }
  return !0;
}
let Ue = class xa {
  constructor(e, t) {
    this.type = e, this.attrs = t;
  }
  addToSet(e) {
    let t, r = !1;
    for (let i = 0; i < e.length; i++) {
      let s = e[i];
      if (this.eq(s)) return e;
      if (this.type.excludes(s.type))
        t || (t = e.slice(0, i));
      else {
        if (s.type.excludes(this.type))
          return e;
        !r && s.type.rank > this.type.rank && (t || (t = e.slice(0, i)), t.push(this), r = !0), t && t.push(s);
      }
    }
    return t || (t = e.slice()), r || t.push(this), t;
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
    return this == e || this.type == e.type && go(this.attrs, e.attrs);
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
    let r = e.marks[t.type];
    if (!r) throw new RangeError(`There is no mark type ${t.type} in this schema`);
    return r.create(t.attrs);
  }
  static sameSet(e, t) {
    if (e == t) return !0;
    if (e.length != t.length) return !1;
    for (let r = 0; r < e.length; r++) if (!e[r].eq(t[r])) return !1;
    return !0;
  }
  static setFrom(e) {
    if (!e || Array.isArray(e) && e.length == 0) return xa.none;
    if (e instanceof xa) return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
Ue.none = [];
class ks extends Error {
}
class V {
  constructor(e, t, r) {
    this.content = e, this.openStart = t, this.openEnd = r;
  }
  get size() {
    return this.content.size - this.openStart - this.openEnd;
  }
  insertAt(e, t) {
    let r = gd(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new V(r, this.openStart, this.openEnd);
  }
  removeBetween(e, t) {
    return new V(md(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
    if (!t) return V.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number") throw new RangeError("Invalid input for Slice.fromJSON");
    return new V(N.fromJSON(e, t.content), r, i);
  }
  static maxOpen(e, t = !0) {
    let r = 0, i = 0;
    for (let s = e.firstChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.firstChild) r++;
    for (let s = e.lastChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.lastChild) i++;
    return new V(e, r, i);
  }
}
V.empty = new V(N.empty, 0, 0);
function md(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), s = n.maybeChild(r), { index: o, offset: a } = n.findIndex(t);
  if (i == e || s.isText) {
    if (a != t && !n.child(o).isText) throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != o) throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, s.copy(md(s.content, e - i - 1, t - i - 1)));
}
function gd(n, e, t, r, i, s) {
  let { index: o, offset: a } = n.findIndex(e), l = n.maybeChild(o);
  if (a == e || l.isText)
    return s && r <= 0 && i <= 0 && !s.canReplace(o, o, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let d = gd(l.content, e - a - 1, t, o == 0 ? r - 1 : 0, o == n.childCount - 1 ? i - 1 : 0, l);
  return d && n.replaceChild(o, l.copy(d));
}
function kh(n, e, t) {
  if (t.openStart > n.depth) throw new ks("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd) throw new ks("Inconsistent open depths");
  return yd(n, e, t, 0);
}
function yd(n, e, t, r) {
  let i = n.index(r), s = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let o = yd(n, e, t, r + 1);
    return s.copy(s.content.replaceChild(i, o));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let o = n.parent, a = o.content;
      return ti(o, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: o, end: a } = wh(t, n);
      return ti(s, bd(n, o, a, e, r));
    }
  else return ti(s, yo(n, e, r));
}
function vd(n, e) {
  if (!e.type.compatibleContent(n.type)) throw new ks("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Sa(n, e, t) {
  let r = n.node(t);
  return vd(r, e.node(t)), r;
}
function ei(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function ps(n, e, t, r) {
  let i = (e || n).node(t), s = 0, o = e ? e.index(t) : i.childCount;
  n && (s = n.index(t), n.depth > t ? s++ : n.textOffset && (ei(n.nodeAfter, r), s++));
  for (let a = s; a < o; a++) ei(i.child(a), r);
  e && e.depth == t && e.textOffset && ei(e.nodeBefore, r);
}
function ti(n, e) {
  if (!n.type.validContent(e)) throw new ks("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function bd(n, e, t, r, i) {
  let s = n.depth > i && Sa(n, e, i + 1), o = r.depth > i && Sa(t, r, i + 1), a = [];
  return ps(null, n, i, a), s && o && e.index(i) == t.index(i) ? (vd(s, o), ei(ti(s, bd(n, e, t, r, i + 1)), a)) : (s && ei(ti(s, yo(n, e, i + 1)), a), ps(e, t, i, a), o && ei(ti(o, yo(t, r, i + 1)), a)), ps(r, null, i, a), new N(a);
}
function yo(n, e, t) {
  let r = [];
  if (ps(null, n, t, r), n.depth > t) {
    let i = Sa(n, e, t + 1);
    ei(ti(i, yo(n, e, t + 1)), r);
  }
  return ps(e, null, t, r), new N(r);
}
function wh(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let s = t - 1; s >= 0; s--) i = e.node(s).copy(N.from(i));
  return { start: i.resolveNoCache(n.openStart + t), end: i.resolveNoCache(i.content.size - n.openEnd - t) };
}
class ws {
  constructor(e, t, r) {
    this.pos = e, this.path = t, this.parentOffset = r, this.depth = t.length / 3 - 1;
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
    let r = this.pos - this.path[this.path.length - 1], i = e.child(t);
    return r ? e.child(t).cut(r) : i;
  }
  get nodeBefore() {
    let e = this.index(this.depth), t = this.pos - this.path[this.path.length - 1];
    return t ? this.parent.child(e).cut(0, t) : e == 0 ? null : this.parent.child(e - 1);
  }
  posAtIndex(e, t) {
    t = this.resolveDepth(t);
    let r = this.path[t * 3], i = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
    for (let s = 0; s < e; s++) i += r.child(s).nodeSize;
    return i;
  }
  marks() {
    let e = this.parent, t = this.index();
    if (e.content.size == 0) return Ue.none;
    if (this.textOffset) return e.child(t).marks;
    let r = e.maybeChild(t - 1), i = e.maybeChild(t);
    if (!r) {
      let a = r;
      r = i, i = a;
    }
    let s = r.marks;
    for (var o = 0; o < s.length; o++) s[o].type.spec.inclusive === !1 && (!i || !s[o].isInSet(i.marks)) && (s = s[o--].removeFromSet(s));
    return s;
  }
  marksAcross(e) {
    let t = this.parent.maybeChild(this.index());
    if (!t || !t.isInline) return null;
    let r = t.marks, i = e.parent.maybeChild(e.index());
    for (var s = 0; s < r.length; s++) r[s].type.spec.inclusive === !1 && (!i || !r[s].isInSet(i.marks)) && (r = r[s--].removeFromSet(r));
    return r;
  }
  sharedDepth(e) {
    for (let t = this.depth; t > 0; t--) if (this.start(t) <= e && this.end(t) >= e) return t;
    return 0;
  }
  blockRange(e = this, t) {
    if (e.pos < this.pos) return e.blockRange(this);
    for (let r = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); r >= 0; r--) if (e.pos <= this.end(r) && (!t || t(this.node(r)))) return new vo(this, e, r);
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
    let r = [], i = 0, s = t;
    for (let o = e; ; ) {
      let { index: a, offset: l } = o.content.findIndex(s), d = s - l;
      if (r.push(o, a, i + l), !d || (o = o.child(a), o.isText)) break;
      s = d - 1, i += l + 1;
    }
    return new ws(t, r, s);
  }
  static resolveCached(e, t) {
    let r = jl.get(e);
    if (r)
      for (let s = 0; s < r.elts.length; s++) {
        let o = r.elts[s];
        if (o.pos == t) return o;
      }
    else
      jl.set(e, r = new xh());
    let i = r.elts[r.i] = ws.resolve(e, t);
    return r.i = (r.i + 1) % Sh, i;
  }
}
class xh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Sh = 12, jl = /* @__PURE__ */ new WeakMap();
class vo {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.depth = r;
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
const Ch = /* @__PURE__ */ Object.create(null);
let ni = class Ca {
  constructor(e, t, r, i = Ue.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || N.empty;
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
  nodesBetween(e, t, r, i = 0) {
    this.content.nodesBetween(e, t, r, i, this);
  }
  descendants(e) {
    this.nodesBetween(0, this.content.size, e);
  }
  get textContent() {
    return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
  }
  textBetween(e, t, r, i) {
    return this.content.textBetween(e, t, r, i);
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
  hasMarkup(e, t, r) {
    return this.type == e && go(this.attrs, t || e.defaultAttrs || Ch) && Ue.sameSet(this.marks, r || Ue.none);
  }
  copy(e = null) {
    return e == this.content ? this : new Ca(this.type, this.attrs, e, this.marks);
  }
  mark(e) {
    return e == this.marks ? this : new Ca(this.type, this.attrs, this.content, e);
  }
  cut(e, t = this.content.size) {
    return e == 0 && t == this.content.size ? this : this.copy(this.content.cut(e, t));
  }
  slice(e, t = this.content.size, r = !1) {
    if (e == t) return V.empty;
    let i = this.resolve(e), s = this.resolve(t), o = r ? 0 : i.sharedDepth(t), a = i.start(o), d = i.node(o).content.cut(i.pos - a, s.pos - a);
    return new V(d, i.depth - o, s.depth - o);
  }
  replace(e, t, r) {
    return kh(this.resolve(e), this.resolve(t), r);
  }
  nodeAt(e) {
    for (let t = this; ; ) {
      let { index: r, offset: i } = t.content.findIndex(e);
      if (t = t.maybeChild(r), !t) return null;
      if (i == e || t.isText) return t;
      e -= i + 1;
    }
  }
  childAfter(e) {
    let { index: t, offset: r } = this.content.findIndex(e);
    return { node: this.content.maybeChild(t), index: t, offset: r };
  }
  childBefore(e) {
    if (e == 0) return { node: null, index: 0, offset: 0 };
    let { index: t, offset: r } = this.content.findIndex(e);
    if (r < e) return { node: this.content.child(t), index: t, offset: r };
    let i = this.content.child(t - 1);
    return { node: i, index: t - 1, offset: r - i.nodeSize };
  }
  resolve(e) {
    return ws.resolveCached(this, e);
  }
  resolveNoCache(e) {
    return ws.resolve(this, e);
  }
  rangeHasMark(e, t, r) {
    let i = !1;
    return t > e && this.nodesBetween(e, t, (s) => (r.isInSet(s.marks) && (i = !0), !i)), i;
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), kd(this.marks, e);
  }
  contentMatchAt(e) {
    let t = this.type.contentMatch.matchFragment(this.content, 0, e);
    if (!t) throw new Error("Called contentMatchAt on a node with invalid content");
    return t;
  }
  canReplace(e, t, r = N.empty, i = 0, s = r.childCount) {
    let o = this.contentMatchAt(e).matchFragment(r, i, s), a = o && o.matchFragment(this.content, t);
    if (!a || !a.validEnd) return !1;
    for (let l = i; l < s; l++) if (!this.type.allowsMarks(r.child(l).marks)) return !1;
    return !0;
  }
  canReplaceWith(e, t, r, i) {
    if (i && !this.type.allowsMarks(i)) return !1;
    let s = this.contentMatchAt(e).matchType(r), o = s && s.matchFragment(this.content, t);
    return o ? o.validEnd : !1;
  }
  canAppend(e) {
    return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
  }
  check() {
    this.type.checkContent(this.content), Wl(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Ue.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      Wl(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!Ue.sameSet(e, this.marks)) throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((t) => t.type.name)}`);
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
    let r;
    if (t.marks) {
      if (!Array.isArray(t.marks)) throw new RangeError("Invalid mark data for Node.fromJSON");
      r = t.marks.map(e.markFromJSON);
    }
    if (t.type == "text") {
      if (typeof t.text != "string") throw new RangeError("Invalid text node in JSON");
      return e.text(t.text, r);
    }
    let i = N.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
ni.prototype.text = void 0;
class bo extends ni {
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r) throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : kd(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new bo(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new bo(this.type, this.attrs, e, this.marks);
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
function kd(n, e) {
  for (let t = n.length - 1; t >= 0; t--) e = n[t].type.name + "(" + e + ")";
  return e;
}
function Wl(n, e, t, r) {
  for (let i in e) if (!(i in n)) throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class oi {
  constructor(e) {
    this.validEnd = e, this.next = [], this.wrapCache = [];
  }
  static parse(e, t) {
    let r = new Mh(e, t);
    if (r.next == null) return oi.empty;
    let i = wd(r);
    r.next && r.err("Unexpected trailing text");
    let s = _h(Dh(i));
    return Ih(s, r), s;
  }
  matchType(e) {
    for (let t = 0; t < this.next.length; t++) if (this.next[t].type == e) return this.next[t].next;
    return null;
  }
  matchFragment(e, t = 0, r = e.childCount) {
    let i = this;
    for (let s = t; i && s < r; s++) i = i.matchType(e.child(s).type);
    return i;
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
    for (let t = 0; t < this.next.length; t++) for (let r = 0; r < e.next.length; r++) if (this.next[t].type == e.next[r].type) return !0;
    return !1;
  }
  fillBefore(e, t = !1, r = 0) {
    let i = [this];
    function s(o, a) {
      let l = o.matchFragment(e, r);
      if (l && (!t || l.validEnd)) return N.from(a.map((d) => d.createAndFill()));
      for (let d = 0; d < o.next.length; d++) {
        let { type: u, next: f } = o.next[d];
        if (!(u.isText || u.hasRequiredAttrs()) && i.indexOf(f) == -1) {
          i.push(f);
          let h = s(f, a.concat(u));
          if (h) return h;
        }
      }
      return null;
    }
    return s(this, []);
  }
  findWrapping(e) {
    for (let r = 0; r < this.wrapCache.length; r += 2) if (this.wrapCache[r] == e) return this.wrapCache[r + 1];
    let t = this.computeWrapping(e);
    return this.wrapCache.push(e, t), t;
  }
  computeWrapping(e) {
    let t = /* @__PURE__ */ Object.create(null), r = [{ match: this, type: null, via: null }];
    for (; r.length; ) {
      let i = r.shift(), s = i.match;
      if (s.matchType(e)) {
        let o = [];
        for (let a = i; a.type; a = a.via) o.push(a.type);
        return o.reverse();
      }
      for (let o = 0; o < s.next.length; o++) {
        let { type: a, next: l } = s.next[o];
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in t) && (!i.type || l.validEnd) && (r.push({ match: a.contentMatch, type: a, via: i }), t[a.name] = !0);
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
    function t(r) {
      e.push(r);
      for (let i = 0; i < r.next.length; i++) e.indexOf(r.next[i].next) == -1 && t(r.next[i].next);
    }
    return t(this), e.map((r, i) => {
      let s = i + (r.validEnd ? "*" : " ") + " ";
      for (let o = 0; o < r.next.length; o++) s += (o ? ", " : "") + r.next[o].type.name + "->" + e.indexOf(r.next[o].next);
      return s;
    }).join(`
`);
  }
}
oi.empty = new oi(!0);
class Mh {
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
function wd(n) {
  let e = [];
  do
    e.push(Eh(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Eh(n) {
  let e = [];
  do
    e.push(Nh(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Nh(n) {
  let e = Ah(n);
  for (; ; )
    if (n.eat("+")) e = { type: "plus", expr: e };
    else if (n.eat("*")) e = { type: "star", expr: e };
    else if (n.eat("?")) e = { type: "opt", expr: e };
    else if (n.eat("{")) e = Th(n, e);
    else break;
  return e;
}
function Ul(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Th(n, e) {
  let t = Ul(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = Ul(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Oh(n, e) {
  let t = n.nodeTypes, r = t[e];
  if (r) return [r];
  let i = [];
  for (let s in t) {
    let o = t[s];
    o.isInGroup(e) && i.push(o);
  }
  return i.length == 0 && n.err("No node type or group '" + e + "' found"), i;
}
function Ah(n) {
  if (n.eat("(")) {
    let e = wd(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Oh(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Dh(n) {
  let e = [[]];
  return i(s(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function r(o, a, l) {
    let d = { term: l, to: a };
    return e[o].push(d), d;
  }
  function i(o, a) {
    o.forEach((l) => l.to = a);
  }
  function s(o, a) {
    if (o.type == "choice")
      return o.exprs.reduce((l, d) => l.concat(s(d, a)), []);
    if (o.type == "seq")
      for (let l = 0; ; l++) {
        let d = s(o.exprs[l], a);
        if (l == o.exprs.length - 1) return d;
        i(d, a = t());
      }
    else if (o.type == "star") {
      let l = t();
      return r(a, l), i(s(o.expr, l), l), [r(l)];
    } else if (o.type == "plus") {
      let l = t();
      return i(s(o.expr, a), l), i(s(o.expr, l), l), [r(l)];
    } else {
      if (o.type == "opt")
        return [r(a)].concat(s(o.expr, a));
      if (o.type == "range") {
        let l = a;
        for (let d = 0; d < o.min; d++) {
          let u = t();
          i(s(o.expr, l), u), l = u;
        }
        if (o.max == -1)
          i(s(o.expr, l), l);
        else
          for (let d = o.min; d < o.max; d++) {
            let u = t();
            r(l, u), i(s(o.expr, l), u), l = u;
          }
        return [r(l)];
      } else {
        if (o.type == "name")
          return [r(a, void 0, o.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function xd(n, e) {
  return e - n;
}
function ql(n, e) {
  let t = [];
  return r(e), t.sort(xd);
  function r(i) {
    let s = n[i];
    if (s.length == 1 && !s[0].term) return r(s[0].to);
    t.push(i);
    for (let o = 0; o < s.length; o++) {
      let { term: a, to: l } = s[o];
      !a && t.indexOf(l) == -1 && r(l);
    }
  }
}
function _h(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(ql(n, 0));
  function t(r) {
    let i = [];
    r.forEach((o) => {
      n[o].forEach(({ term: a, to: l }) => {
        if (!a) return;
        let d;
        for (let u = 0; u < i.length; u++) i[u][0] == a && (d = i[u][1]);
        ql(n, l).forEach((u) => {
          d || i.push([a, d = []]), d.indexOf(u) == -1 && d.push(u);
        });
      });
    });
    let s = e[r.join(",")] = new oi(r.indexOf(n.length - 1) > -1);
    for (let o = 0; o < i.length; o++) {
      let a = i[o][1].sort(xd);
      s.next.push({ type: i[o][0], next: e[a.join(",")] || t(a) });
    }
    return s;
  }
}
function Ih(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], s = !i.validEnd, o = [];
    for (let a = 0; a < i.next.length; a++) {
      let { type: l, next: d } = i.next[a];
      o.push(l.name), s && !(l.isText || l.hasRequiredAttrs()) && (s = !1), r.indexOf(d) == -1 && r.push(d);
    }
    s && e.err("Only non-generatable nodes (" + o.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Sd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault) return null;
    e[t] = r.default;
  }
  return e;
}
function Cd(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let r in n) {
    let i = n[r], s = e && e[r];
    if (s === void 0)
      if (i.hasDefault) s = i.default;
      else throw new RangeError("No value supplied for attribute " + r);
    else i.validate && i.validate(s);
    t[r] = s;
  }
  return t;
}
function Md(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e) for (let r in e) t[r] = new Ph(n, r, e[r]);
  return t;
}
let Ma = class Ed {
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Md(e, r.attrs), this.defaultAttrs = Sd(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
  }
  get isInline() {
    return !this.isBlock;
  }
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  get isLeaf() {
    return this.contentMatch == oi.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Cd(this.attrs, e);
  }
  create(e = null, t, r) {
    if (this.isText) throw new Error("NodeType.create can't construct text nodes");
    return new ni(this, this.computeAttrs(e), N.from(t), Ue.setFrom(r));
  }
  createChecked(e = null, t, r) {
    return t = N.from(t), this.checkContent(t), new ni(this, this.computeAttrs(e), t, Ue.setFrom(r));
  }
  createAndFill(e = null, t, r) {
    if (e = this.computeAttrs(e), t = N.from(t), t.size) {
      let o = this.contentMatch.fillBefore(t);
      if (!o) return null;
      t = o.append(t);
    }
    let i = this.contentMatch.matchFragment(t), s = i && i.fillBefore(N.empty, !0);
    return s ? new ni(this, e, t.append(s), Ue.setFrom(r)) : null;
  }
  validContent(e) {
    let t = this.contentMatch.matchFragment(e);
    if (!t || !t.validEnd) return !1;
    for (let r = 0; r < e.childCount; r++) if (!this.allowsMarks(e.child(r).marks)) return !1;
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
    for (let r = 0; r < e.length; r++)
      this.allowsMarkType(e[r].type) ? t && t.push(e[r]) : t || (t = e.slice(0, r));
    return t ? t.length ? t : Ue.none : e;
  }
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((s, o) => r[s] = new Ed(s, t, o));
    let i = t.spec.topNode || "doc";
    if (!r[i]) throw new RangeError("Schema is missing its top node type ('" + i + "')");
    if (!r.text) throw new RangeError("Every schema needs a 'text' type");
    for (let s in r.text.attrs) throw new RangeError("The text node type should not have attributes");
    return r;
  }
};
function Rh(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let s = i === null ? "null" : typeof i;
    if (r.indexOf(s) < 0) throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${s}`);
  };
}
class Ph {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Rh(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class _o {
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Md(e, i.attrs), this.excluded = null;
    let s = Sd(this.attrs);
    this.instance = s ? new Ue(this, s) : null;
  }
  create(e = null) {
    return !e && this.instance ? this.instance : new Ue(this, Cd(this.attrs, e));
  }
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((s, o) => r[s] = new _o(s, i++, t, o)), r;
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
class lo {
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e) t[i] = e[i];
    t.nodes = jt.from(e.nodes), t.marks = jt.from(e.marks || {}), this.nodes = Ma.compile(this.spec.nodes, this), this.marks = _o.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks) throw new RangeError(i + " can not be both a node and a mark");
      let s = this.nodes[i], o = s.spec.content || "", a = s.spec.marks;
      if (s.contentMatch = r[o] || (r[o] = oi.parse(o, this.nodes)), s.inlineContent = s.contentMatch.inlineContent, s.spec.linebreakReplacement) {
        if (this.linebreakReplacement) throw new RangeError("Multiple linebreak nodes defined");
        if (!s.isInline || !s.isLeaf) throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = s;
      }
      s.markSet = a == "_" ? null : a ? Kl(this, a.split(" ")) : a == "" || !s.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let s = this.marks[i], o = s.spec.excludes;
      s.excluded = o == null ? [s] : o == "" ? [] : Kl(this, o.split(" "));
    }
    this.nodeFromJSON = (i) => ni.fromJSON(this, i), this.markFromJSON = (i) => Ue.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  node(e, t = null, r, i) {
    if (typeof e == "string") e = this.nodeType(e);
    else if (e instanceof Ma) {
      if (e.schema != this) throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(t, r, i);
  }
  text(e, t) {
    let r = this.nodes.text;
    return new bo(r, r.defaultAttrs, e, Ue.setFrom(t));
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
function Kl(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], s = n.marks[i], o = s;
    if (s)
      t.push(s);
    else
      for (let a in n.marks) {
        let l = n.marks[a];
        (i == "_" || l.spec.group && l.spec.group.split(" ").indexOf(i) > -1) && t.push(o = l);
      }
    if (!o) throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function Bh(n) {
  return n.tag != null;
}
function zh(n) {
  return n.style != null;
}
class Rr {
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (Bh(i))
        this.tags.push(i);
      else if (zh(i)) {
        let s = /[^=]*/.exec(i.style)[0];
        r.indexOf(s) < 0 && r.push(s), this.styles.push(i);
      }
    }), this.normalizeLists = !this.tags.some((i) => {
      if (!/^(ul|ol)\b/.test(i.tag) || !i.node) return !1;
      let s = e.nodes[i.node];
      return s.contentMatch.matchType(s);
    });
  }
  parse(e, t = {}) {
    let r = new Jl(this, t, !1);
    return r.addAll(e, Ue.none, t.from, t.to), r.finish();
  }
  parseSlice(e, t = {}) {
    let r = new Jl(this, t, !0);
    return r.addAll(e, Ue.none, t.from, t.to), V.maxOpen(r.finish());
  }
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let s = this.tags[i];
      if (Vh(e, s.tag) && (s.namespace === void 0 || e.namespaceURI == s.namespace) && (!s.context || t.matchesContext(s.context))) {
        if (s.getAttrs) {
          let o = s.getAttrs(e);
          if (o === !1) continue;
          s.attrs = o || void 0;
        }
        return s;
      }
    }
  }
  matchStyle(e, t, r, i) {
    for (let s = i ? this.styles.indexOf(i) + 1 : 0; s < this.styles.length; s++) {
      let o = this.styles[s], a = o.style;
      if (!(a.indexOf(e) != 0 || o.context && !r.matchesContext(o.context) || a.length > e.length && (a.charCodeAt(e.length) != 61 || a.slice(e.length + 1) != t))) {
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
    function r(i) {
      let s = i.priority == null ? 50 : i.priority, o = 0;
      for (; o < t.length; o++) {
        let a = t[o];
        if ((a.priority == null ? 50 : a.priority) < s) break;
      }
      t.splice(o, 0, i);
    }
    for (let i in e.marks) {
      let s = e.marks[i].spec.parseDOM;
      s && s.forEach((o) => {
        r(o = $l(o)), o.mark || o.ignore || o.clearMark || (o.mark = i);
      });
    }
    for (let i in e.nodes) {
      let s = e.nodes[i].spec.parseDOM;
      s && s.forEach((o) => {
        r(o = $l(o)), o.node || o.ignore || o.mark || (o.node = i);
      });
    }
    return t;
  }
  static fromSchema(e) {
    return e.cached.domParser || (e.cached.domParser = new Rr(e, Rr.schemaRules(e)));
  }
}
const Nd = { address: !0, article: !0, aside: !0, blockquote: !0, body: !0, canvas: !0, dd: !0, div: !0, dl: !0, fieldset: !0, figcaption: !0, figure: !0, footer: !0, form: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0, header: !0, hgroup: !0, hr: !0, li: !0, noscript: !0, ol: !0, output: !0, p: !0, pre: !0, section: !0, table: !0, tfoot: !0, ul: !0 }, Lh = { head: !0, noscript: !0, object: !0, script: !0, style: !0, title: !0 }, Td = { ol: !0, ul: !0 }, xs = 1, Ea = 2, ms = 4;
function Hl(n, e, t) {
  return e != null ? (e ? xs : 0) | (e === "full" ? Ea : 0) : n && n.whitespace == "pre" ? xs | Ea : t & ~ms;
}
class Zs {
  constructor(e, t, r, i, s, o) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = o, this.content = [], this.activeMarks = Ue.none, this.match = s || (o & ms ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type) return [];
      let t = this.type.contentMatch.fillBefore(N.from(e));
      if (t)
        this.match = this.type.contentMatch.matchFragment(t);
      else {
        let r = this.type.contentMatch, i;
        return (i = r.findWrapping(e.type)) ? (this.match = r, i) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & xs)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let s = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = s.withText(s.text.slice(0, s.text.length - i[0].length));
      }
    }
    let t = N.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(N.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Nd.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Jl {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, s, o = Hl(null, t.preserveWhitespace, 0) | (r ? ms : 0);
    i ? s = new Zs(i.type, i.attrs, Ue.none, !0, t.topMatch || i.type.contentMatch, o) : r ? s = new Zs(null, null, Ue.none, !0, null, o) : s = new Zs(e.schema.topNodeType, null, Ue.none, !0, null, o), this.nodes = [s], this.find = t.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  addDOM(e, t) {
    e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
  }
  addTextNode(e, t) {
    let r = e.nodeValue, i = this.top, s = i.options & Ea ? "full" : this.localPreserveWS || (i.options & xs) > 0, { schema: o } = this.parser;
    if (s === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (s)
        if (s === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (o.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(o.linebreakReplacement.create())) {
          let a = r.split(/\r?\n|\r/);
          for (let l = 0; l < a.length; l++)
            l && this.insertNode(o.linebreakReplacement.create(), t, !0), a[l] && this.insertNode(o.text(a[l]), t, !/\S/.test(a[l]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let a = i.content[i.content.length - 1], l = e.previousSibling;
        (!a || l && l.nodeName == "BR" || a.isText && /[ \t\r\n\u000c]$/.test(a.text)) && (r = r.slice(1));
      }
      r && this.insertNode(o.text(r), t, !/\S/.test(r)), this.findInText(e);
    } else
      this.findInside(e);
  }
  addElement(e, t, r) {
    let i = this.localPreserveWS, s = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let o = e.nodeName.toLowerCase(), a;
    Td.hasOwnProperty(o) && this.parser.normalizeLists && Fh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : Lh.hasOwnProperty(o))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let d, u = this.needsBlock;
      if (Nd.hasOwnProperty(o))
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
    this.localPreserveWS = i;
  }
  leafFallback(e, t) {
    e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), t);
  }
  ignoreFallback(e, t) {
    e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), t, !0);
  }
  readStyles(e, t) {
    let r = e.style;
    if (r && r.length) for (let i = 0; i < this.parser.matchedStyles.length; i++) {
      let s = this.parser.matchedStyles[i], o = r.getPropertyValue(s);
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
  addElementByRule(e, t, r, i) {
    let s, o;
    if (t.node)
      if (o = this.parser.schema.nodes[t.node], o.isLeaf)
        this.insertNode(o.create(t.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else {
        let l = this.enter(o, t.attrs || null, r, t.preserveWhitespace);
        l && (s = !0, r = l);
      }
    else {
      let l = this.parser.schema.marks[t.mark];
      r = r.concat(l.create(t.attrs));
    }
    let a = this.top;
    if (o && o.isLeaf)
      this.findInside(e);
    else if (i)
      this.addElement(e, r, i);
    else if (t.getContent)
      this.findInside(e), t.getContent(e, this.parser.schema).forEach((l) => this.insertNode(l, r, !1));
    else {
      let l = e;
      typeof t.contentElement == "string" ? l = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? l = t.contentElement(e) : t.contentElement && (l = t.contentElement), this.findAround(e, l, !0), this.addAll(l, r), this.findAround(e, l, !1);
    }
    s && this.sync(a) && this.open--;
  }
  addAll(e, t, r, i) {
    let s = r || 0;
    for (let o = r ? e.childNodes[r] : e.firstChild, a = i == null ? null : e.childNodes[i]; o != a; o = o.nextSibling, ++s)
      this.findAtPoint(e, s), this.addDOM(o, t);
    this.findAtPoint(e, s);
  }
  findPlace(e, t, r) {
    let i, s;
    for (let o = this.open, a = 0; o >= 0; o--) {
      let l = this.nodes[o], d = l.findWrapping(e);
      if (d && (!i || i.length > d.length + a) && (i = d, s = l, !d.length))
        break;
      if (l.solid) {
        if (r) break;
        a += 2;
      }
    }
    if (!i) return null;
    this.sync(s);
    for (let o = 0; o < i.length; o++) t = this.enterInner(i[o], null, t, !1);
    return t;
  }
  insertNode(e, t, r) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let s = this.textblockFromContext();
      s && (t = this.enterInner(s, null, t));
    }
    let i = this.findPlace(e, t, r);
    if (i) {
      this.closeExtra();
      let s = this.top;
      s.match && (s.match = s.match.matchType(e.type));
      let o = Ue.none;
      for (let a of i.concat(e.marks)) (s.type ? s.type.allowsMarkType(a.type) : Yl(a.type, e.type)) && (o = a.addToSet(o));
      return s.content.push(e.mark(o)), !0;
    }
    return !1;
  }
  enter(e, t, r, i) {
    let s = this.findPlace(e.create(t), r, !1);
    return s && (s = this.enterInner(e, t, r, !0, i)), s;
  }
  enterInner(e, t, r, i = !1, s) {
    this.closeExtra();
    let o = this.top;
    o.match = o.match && o.match.matchType(e);
    let a = Hl(e, s, o.options);
    o.options & ms && o.content.length == 0 && (a |= ms);
    let l = Ue.none;
    return r = r.filter((d) => (o.type ? o.type.allowsMarkType(d.type) : Yl(d.type, e)) ? (l = d.addToSet(l), !1) : !0), this.nodes.push(new Zs(e, t, l, i, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= xs);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let t = this.open; t >= 0; t--) {
      let r = this.nodes[t].content;
      for (let i = r.length - 1; i >= 0; i--) e += r[i].nodeSize;
      t && e++;
    }
    return e;
  }
  findAtPoint(e, t) {
    if (this.find) for (let r = 0; r < this.find.length; r++)
      this.find[r].node == e && this.find[r].offset == t && (this.find[r].pos = this.currentPos);
  }
  findInside(e) {
    if (this.find) for (let t = 0; t < this.find.length; t++)
      this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
  }
  findAround(e, t, r) {
    if (e != t && this.find) for (let i = 0; i < this.find.length; i++)
      this.find[i].pos == null && e.nodeType == 1 && e.contains(this.find[i].node) && t.compareDocumentPosition(this.find[i].node) & (r ? 2 : 4) && (this.find[i].pos = this.currentPos);
  }
  findInText(e) {
    if (this.find) for (let t = 0; t < this.find.length; t++)
      this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
  }
  matchesContext(e) {
    if (e.indexOf("|") > -1) return e.split(/\s*\|\s*/).some(this.matchesContext, this);
    let t = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), s = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), o = (a, l) => {
      for (; a >= 0; a--) {
        let d = t[a];
        if (d == "") {
          if (a == t.length - 1 || a == 0) continue;
          for (; l >= s; l--) if (o(a - 1, l)) return !0;
          return !1;
        } else {
          let u = l > 0 || l == 0 && i ? this.nodes[l].type : r && l >= s ? r.node(l - s).type : null;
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
      let r = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
      if (r && r.isTextblock && r.defaultAttrs) return r;
    }
    for (let t in this.parser.schema.nodes) {
      let r = this.parser.schema.nodes[t];
      if (r.isTextblock && r.defaultAttrs) return r;
    }
  }
}
function Fh(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Td.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Vh(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function $l(n) {
  let e = {};
  for (let t in n) e[t] = n[t];
  return e;
}
function Yl(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let i = t[r];
    if (!i.allowsMarkType(n)) continue;
    let s = [], o = (a) => {
      s.push(a);
      for (let l = 0; l < a.edgeCount; l++) {
        let { type: d, next: u } = a.edge(l);
        if (d == e || s.indexOf(u) < 0 && o(u)) return !0;
      }
    };
    if (o(i.contentMatch)) return !0;
  }
}
class ui {
  constructor(e, t) {
    this.nodes = e, this.marks = t;
  }
  serializeFragment(e, t = {}, r) {
    r || (r = eo(t).createDocumentFragment());
    let i = r, s = [];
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
        for (; a < s.length; ) i = s.pop()[1];
        for (; l < o.marks.length; ) {
          let d = o.marks[l++], u = this.serializeMark(d, o.isInline, t);
          u && (s.push([d, i]), i.appendChild(u.dom), i = u.contentDOM || u.dom);
        }
      }
      i.appendChild(this.serializeNodeInner(o, t));
    }), r;
  }
  serializeNodeInner(e, t) {
    if (e.isText) return eo(t).createTextNode(e.text);
    let { dom: r, contentDOM: i } = co(eo(t), this.nodes[e.type.name](e), null, e.attrs);
    if (i) {
      if (e.isLeaf) throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(e.content, t, i);
    }
    return r;
  }
  serializeNode(e, t = {}) {
    let r = this.serializeNodeInner(e, t);
    for (let i = e.marks.length - 1; i >= 0; i--) {
      let s = this.serializeMark(e.marks[i], e.isInline, t);
      s && ((s.contentDOM || s.dom).appendChild(r), r = s.dom);
    }
    return r;
  }
  serializeMark(e, t, r = {}) {
    let i = this.marks[e.type.name];
    return i && co(eo(r), i(e, t), null, e.attrs);
  }
  static renderSpec(e, t, r = null, i) {
    return typeof t == "string" ? { dom: e.createTextNode(t) } : co(e, t, r, i);
  }
  static fromSchema(e) {
    return e.cached.domSerializer || (e.cached.domSerializer = new ui(this.nodesFromSchema(e), this.marksFromSchema(e)));
  }
  static nodesFromSchema(e) {
    let t = Gl(e.nodes);
    return t.text || (t.text = (r) => r.text), t;
  }
  static marksFromSchema(e) {
    return Gl(e.marks);
  }
}
function Gl(n) {
  let e = {};
  for (let t in n) {
    let r = n[t].spec.toDOM;
    r && (e[t] = r);
  }
  return e;
}
function eo(n) {
  return n.document || window.document;
}
const Xl = /* @__PURE__ */ new WeakMap();
function jh(n) {
  let e = Xl.get(n);
  return e === void 0 && Xl.set(n, e = Wh(n)), e;
}
function Wh(n) {
  let e = null;
  function t(r) {
    if (r && typeof r == "object")
      if (Array.isArray(r))
        if (typeof r[0] == "string")
          e || (e = []), e.push(r);
        else
          for (let i = 0; i < r.length; i++) t(r[i]);
      else
        for (let i in r) t(r[i]);
  }
  return t(n), e;
}
function co(n, e, t, r) {
  if (e.nodeType == 1) return { dom: e };
  if (e.dom && e.dom.nodeType == 1) return e;
  let i = e[0], s;
  if (typeof i != "string") throw new RangeError("Invalid array passed to renderSpec");
  if (r && (s = jh(r)) && s.indexOf(e) > -1) throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let o = i.indexOf(" ");
  o > 0 && (t = i.slice(0, o), i = i.slice(o + 1));
  let a, l = t ? n.createElementNS(t, i) : n.createElement(i), d = e[1], u = 1;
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
      let { dom: p, contentDOM: m } = co(n, h, t, r);
      if (l.appendChild(p), m) {
        if (a) throw new RangeError("Multiple content holes");
        a = m;
      }
    }
  }
  return { dom: l, contentDOM: a };
}
const Od = 65535, Ad = Math.pow(2, 16);
function Uh(n, e) {
  return n + e * Ad;
}
function Ql(n) {
  return n & Od;
}
function qh(n) {
  return (n - (n & Od)) / Ad;
}
const Dd = 1, _d = 2, uo = 4, Id = 8;
class Na {
  constructor(e, t, r) {
    this.pos = e, this.delInfo = t, this.recover = r;
  }
  get deleted() {
    return (this.delInfo & Id) > 0;
  }
  get deletedBefore() {
    return (this.delInfo & (Dd | uo)) > 0;
  }
  get deletedAfter() {
    return (this.delInfo & (_d | uo)) > 0;
  }
  get deletedAcross() {
    return (this.delInfo & uo) > 0;
  }
}
class Sn {
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && Sn.empty) return Sn.empty;
  }
  recover(e) {
    let t = 0, r = Ql(e);
    if (!this.inverted) for (let i = 0; i < r; i++) t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + qh(e);
  }
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  map(e, t = 1) {
    return this._map(e, t, !0);
  }
  _map(e, t, r) {
    let i = 0, s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? i : 0);
      if (l > e) break;
      let d = this.ranges[a + s], u = this.ranges[a + o], f = l + d;
      if (e <= f) {
        let h = d ? e == l ? -1 : e == f ? 1 : t : t, p = l + i + (h < 0 ? 0 : u);
        if (r) return p;
        let m = e == (t < 0 ? l : f) ? null : Uh(a / 3, e - l), v = 0;
        return d && (v |= e == l ? _d : e == f ? Dd : uo, (t < 0 ? e != l : e != f) && (v |= Id)), new Na(p, v, m);
      }
      i += u - d;
    }
    return r ? e + i : new Na(e + i, 0, null);
  }
  touches(e, t) {
    let r = 0, i = Ql(t), s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? r : 0);
      if (l > e) break;
      let d = this.ranges[a + s], u = l + d;
      if (e <= u && a == i * 3) return !0;
      r += this.ranges[a + o] - d;
    }
    return !1;
  }
  forEach(e) {
    let t = this.inverted ? 2 : 1, r = this.inverted ? 1 : 2;
    for (let i = 0, s = 0; i < this.ranges.length; i += 3) {
      let o = this.ranges[i], a = o - (this.inverted ? s : 0), l = o + (this.inverted ? 0 : s), d = this.ranges[i + t], u = this.ranges[i + r];
      e(a, a + d, l, l + u), s += u - d;
    }
  }
  invert() {
    return new Sn(this.ranges, !this.inverted);
  }
  toString() {
    return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
  }
  static offset(e) {
    return e == 0 ? Sn.empty : new Sn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Sn.empty = new Sn([]);
class Ss {
  constructor(e, t, r = 0, i = e ? e.length : 0) {
    this.mirror = t, this.from = r, this.to = i, this._maps = e || [], this.ownData = !(e || t);
  }
  get maps() {
    return this._maps;
  }
  slice(e = 0, t = this.maps.length) {
    return new Ss(this._maps, this.mirror, e, t);
  }
  appendMap(e, t) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), t != null && this.setMirror(this._maps.length - 1, t);
  }
  appendMapping(e) {
    for (let t = 0, r = this._maps.length; t < e._maps.length; t++) {
      let i = e.getMirror(t);
      this.appendMap(e._maps[t], i != null && i < t ? r + i : void 0);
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
    for (let t = e.maps.length - 1, r = this._maps.length + e._maps.length; t >= 0; t--) {
      let i = e.getMirror(t);
      this.appendMap(e._maps[t].invert(), i != null && i > t ? r - i - 1 : void 0);
    }
  }
  invert() {
    let e = new Ss();
    return e.appendMappingInverted(this), e;
  }
  map(e, t = 1) {
    if (this.mirror) return this._map(e, t, !0);
    for (let r = this.from; r < this.to; r++) e = this._maps[r].map(e, t);
    return e;
  }
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  _map(e, t, r) {
    let i = 0;
    for (let s = this.from; s < this.to; s++) {
      let o = this._maps[s], a = o.mapResult(e, t);
      if (a.recover != null) {
        let l = this.getMirror(s);
        if (l != null && l > s && l < this.to) {
          s = l, e = this._maps[l].recover(a.recover);
          continue;
        }
      }
      i |= a.delInfo, e = a.pos;
    }
    return r ? e : new Na(e, i, null);
  }
}
const aa = /* @__PURE__ */ Object.create(null);
class Tt {
  getMap() {
    return Sn.empty;
  }
  merge(e) {
    return null;
  }
  static fromJSON(e, t) {
    if (!t || !t.stepType) throw new RangeError("Invalid input for Step.fromJSON");
    let r = aa[t.stepType];
    if (!r) throw new RangeError(`No step type ${t.stepType} defined`);
    return r.fromJSON(e, t);
  }
  static jsonID(e, t) {
    if (e in aa) throw new RangeError("Duplicate use of step JSON ID " + e);
    return aa[e] = t, t.prototype.jsonID = e, t;
  }
}
class wt {
  constructor(e, t) {
    this.doc = e, this.failed = t;
  }
  static ok(e) {
    return new wt(e, null);
  }
  static fail(e) {
    return new wt(null, e);
  }
  static fromReplace(e, t, r, i) {
    try {
      return wt.ok(e.replace(t, r, i));
    } catch (s) {
      if (s instanceof ks) return wt.fail(s.message);
      throw s;
    }
  }
}
function Ja(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let s = n.child(i);
    s.content.size && (s = s.copy(Ja(s.content, e, s))), s.isInline && (s = e(s, t, i)), r.push(s);
  }
  return N.fromArray(r);
}
class dr extends Tt {
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), s = new V(Ja(t.content, (o, a) => !o.isAtom || !a.type.allowsMarkType(this.mark.type) ? o : o.mark(this.mark.addToSet(o.marks)), i), t.openStart, t.openEnd);
    return wt.fromReplace(e, this.from, this.to, s);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (r, i) => {
      if (r.isInline && r.isAtom) {
        let s = this.mark.addToSet(r.marks);
        if (!Ue.sameSet(s, r.marks)) {
          let o = Math.max(this.from, i), a = Math.min(this.to, i + r.nodeSize);
          ko(tr, o, a, this.mark, t);
          for (let l of r.marks) l.isInSet(s) || ko(dr, o, a, l, t);
        }
      }
    }), t.length == 1 ? t[0] : new ri(t);
  }
  map(e) {
    let t = e.map(this.from, 1), r = e.map(this.to, -1);
    return t >= r ? null : new dr(t, r, this.mark);
  }
  merge(e) {
    return e instanceof dr && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new dr(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return { stepType: "addMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number") throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new dr(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Tt.jsonID("addMark", dr);
class tr extends Tt {
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new V(Ja(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return wt.fromReplace(e, this.from, this.to, r);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (r, i) => {
      r.isInline && r.isAtom && this.mark.isInSet(r.marks) && ko(dr, Math.max(this.from, i), Math.min(this.to, i + r.nodeSize), this.mark, t);
    }), t.length == 1 ? t[0] : new ri(t);
  }
  map(e) {
    let t = e.map(this.from, 1), r = e.map(this.to, -1);
    return t >= r ? null : new tr(t, r, this.mark);
  }
  merge(e) {
    return e instanceof tr && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new tr(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return { stepType: "removeMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number") throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new tr(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Tt.jsonID("removeMark", tr);
function ko(n, e, t, r, i) {
  let s = i.length ? i[i.length - 1] : null;
  s && s instanceof n && s.to == e && s.mark.eq(r) ? i[i.length - 1] = new n(s.from, t, r) : i.push(new n(e, t, r));
}
class ri extends Tt {
  constructor(e) {
    super(), this.steps = e;
  }
  apply(e) {
    for (let t of this.steps) {
      let r = t.apply(e);
      if (!r.doc) return r;
      e = r.doc;
    }
    return new wt(e, null);
  }
  invert(e) {
    return new ri(this.steps.map((t) => t.invert(e)));
  }
  map(e) {
    let t = [];
    for (let r of this.steps) {
      let i = r.map(e);
      i && t.push(i);
    }
    return t.length ? new ri(t) : null;
  }
  toJSON() {
    return { stepType: "markSet", steps: this.steps.map((e) => e.toJSON()) };
  }
  static fromJSON(e, t) {
    if (!Array.isArray(t.steps) || !t.steps.every((r) => r.stepType == "addMark" || r.stepType == "removeMark")) throw new RangeError("Invalid JSON for MarkSetStep");
    return new ri(t.steps.map((r) => Tt.fromJSON(e, r)));
  }
}
Tt.jsonID("markSet", ri);
class Ir extends Tt {
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return wt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return wt.fromReplace(e, this.pos, this.pos + 1, new V(N.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++) if (!t.marks[i].isInSet(r)) return new Ir(this.pos, t.marks[i]);
        return new Ir(this.pos, this.mark);
      }
    }
    return new ai(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Ir(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number") throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new Ir(t.pos, e.markFromJSON(t.mark));
  }
}
Tt.jsonID("addNodeMark", Ir);
class ai extends Tt {
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return wt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return wt.fromReplace(e, this.pos, this.pos + 1, new V(N.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Ir(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new ai(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number") throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new ai(t.pos, e.markFromJSON(t.mark));
  }
}
Tt.jsonID("removeNodeMark", ai);
class kt extends Tt {
  constructor(e, t, r, i = !1) {
    super(), this.from = e, this.to = t, this.slice = r, this.structure = i;
  }
  apply(e) {
    return this.structure && Ta(e, this.from, this.to) ? wt.fail("Structure replace would overwrite content") : wt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Sn([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new kt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && kt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new kt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof kt) || e.structure || this.structure) return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? V.empty : new V(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new kt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? V.empty : new V(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new kt(e.from, this.to, t, this.structure);
    } else
      return null;
  }
  toJSON() {
    let e = { stepType: "replace", from: this.from, to: this.to };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number") throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new kt(t.from, t.to, V.fromJSON(e, t.slice), !!t.structure);
  }
}
kt.MAP_BIAS = 1;
Tt.jsonID("replace", kt);
class Bt extends Tt {
  constructor(e, t, r, i, s, o, a = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = i, this.slice = s, this.insert = o, this.structure = a;
  }
  apply(e) {
    if (this.structure && (Ta(e, this.from, this.gapFrom) || Ta(e, this.gapTo, this.to))) return wt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd) return wt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? wt.fromReplace(e, this.from, this.to, r) : wt.fail("Content does not fit in gap");
  }
  getMap() {
    return new Sn([this.from, this.gapFrom - this.from, this.insert, this.gapTo, this.to - this.gapTo, this.slice.size - this.insert]);
  }
  invert(e) {
    let t = this.gapTo - this.gapFrom;
    return new Bt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), s = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || s > r.pos ? null : new Bt(t.pos, r.pos, i, s, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = { stepType: "replaceAround", from: this.from, to: this.to, gapFrom: this.gapFrom, gapTo: this.gapTo, insert: this.insert };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number" || typeof t.gapFrom != "number" || typeof t.gapTo != "number" || typeof t.insert != "number") throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new Bt(t.from, t.to, t.gapFrom, t.gapTo, V.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Tt.jsonID("replaceAround", Bt);
function Ta(n, e, t) {
  let r = n.resolve(e), i = t - e, s = r.depth;
  for (; i > 0 && s > 0 && r.indexAfter(s) == r.node(s).childCount; )
    s--, i--;
  if (i > 0) {
    let o = r.node(s).maybeChild(r.indexAfter(s));
    for (; i > 0; ) {
      if (!o || o.isLeaf) return !0;
      o = o.firstChild, i--;
    }
  }
  return !1;
}
function Kh(n, e, t, r) {
  let i = [];
  n.doc.nodesBetween(e, t, (s, o, a) => {
    if (!s.isInline) return;
    let l = s.marks;
    if (!r.isInSet(l) && a.type.allowsMarkType(r.type)) {
      let d = Math.max(o, e), u = Math.min(o + s.nodeSize, t);
      ko(dr, d, u, r, i);
    }
  }), i.forEach((s) => n.step(s));
}
function Hh(n, e, t, r) {
  let i = [], s = 0;
  n.doc.nodesBetween(e, t, (o, a) => {
    if (!o.isInline || !o.isAtom) return;
    s++;
    let l = null;
    if (r instanceof _o) {
      let d = o.marks, u;
      for (; u = r.isInSet(d); )
        (l || (l = [])).push(u), d = u.removeFromSet(d);
    } else r ? r.isInSet(o.marks) && (l = [r]) : l = o.marks;
    if (l && l.length) {
      let d = Math.min(a + o.nodeSize, t);
      for (let u = 0; u < l.length; u++) {
        let f = l[u], h;
        for (let p = 0; p < i.length; p++) {
          let m = i[p];
          m.step == s - 1 && f.eq(i[p].style) && (h = m);
        }
        h ? (h.to = d, h.step = s) : i.push({ style: f, from: Math.max(a, e), to: d, step: s });
      }
    }
  }), i.forEach((o) => n.step(new tr(o.from, o.to, o.style)));
}
function $a(n, e, t, r = t.contentMatch, i = !0) {
  let s = n.doc.nodeAt(e), o = [], a = e + 1;
  for (let l = 0; l < s.childCount; l++) {
    let d = s.child(l), u = a + d.nodeSize, f = r.matchType(d.type);
    if (!f)
      o.push(new kt(a, u, V.empty));
    else {
      r = f;
      for (let h = 0; h < d.marks.length; h++) t.allowsMarkType(d.marks[h].type) || n.step(new tr(a, u, d.marks[h]));
      if (i && d.isText && t.whitespace != "pre") {
        let h, p = /\r?\n|\r/g, m;
        for (; h = p.exec(d.text); )
          m || (m = new V(N.from(t.schema.text(" ", t.allowedMarks(d.marks))), 0, 0)), o.push(new kt(a + h.index, a + h.index + h[0].length, m));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(N.empty, !0);
    n.replace(a, a, new V(l, 0, 0));
  }
  for (let l = o.length - 1; l >= 0; l--) n.step(o[l]);
}
function Jh(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function ji(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, s = 0; ; --r) {
    let o = n.$from.node(r), a = n.$from.index(r) + i, l = n.$to.indexAfter(r) - s;
    if (r < n.depth && o.canReplace(a, l, t)) return r;
    if (r == 0 || o.type.spec.isolating || !Jh(o, a, l)) break;
    a && (i = 1), l < o.childCount && (s = 1);
  }
  return null;
}
function $h(n, e, t) {
  let { $from: r, $to: i, depth: s } = e, o = r.before(s + 1), a = i.after(s + 1), l = o, d = a, u = N.empty, f = 0;
  for (let m = s, v = !1; m > t; m--) v || r.index(m) > 0 ? (v = !0, u = N.from(r.node(m).copy(u)), f++) : l--;
  let h = N.empty, p = 0;
  for (let m = s, v = !1; m > t; m--) v || i.after(m + 1) < i.end(m) ? (v = !0, h = N.from(i.node(m).copy(h)), p++) : d++;
  n.step(new Bt(l, d, o, a, new V(u.append(h), f, p), u.size - f, !0));
}
function Ya(n, e, t = null, r = n) {
  let i = Yh(n, e), s = i && Gh(r, e);
  return s ? i.map(Zl).concat({ type: e, attrs: t }).concat(s.map(Zl)) : null;
}
function Zl(n) {
  return { type: n, attrs: null };
}
function Yh(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, s = t.contentMatchAt(r).findWrapping(e);
  if (!s) return null;
  let o = s.length ? s[0] : e;
  return t.canReplaceWith(r, i, o) ? s : null;
}
function Gh(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, s = t.child(r), o = e.contentMatch.findWrapping(s.type);
  if (!o) return null;
  let l = (o.length ? o[o.length - 1] : e).contentMatch;
  for (let d = r; l && d < i; d++) l = l.matchType(t.child(d).type);
  return !l || !l.validEnd ? null : o;
}
function Xh(n, e, t) {
  let r = N.empty;
  for (let o = t.length - 1; o >= 0; o--) {
    if (r.size) {
      let a = t[o].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd) throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = N.from(t[o].type.create(t[o].attrs, r));
  }
  let i = e.start, s = e.end;
  n.step(new Bt(i, s, i, s, new V(r, 0, 0), t.length, !0));
}
function Qh(n, e, t, r, i) {
  if (!r.isTextblock) throw new RangeError("Type given to setBlockType should be a textblock");
  let s = n.steps.length;
  n.doc.nodesBetween(e, t, (o, a) => {
    let l = typeof i == "function" ? i(o) : i;
    if (o.isTextblock && !o.hasMarkup(r, l) && Zh(n.doc, n.mapping.slice(s).map(a), r)) {
      let d = null;
      if (r.schema.linebreakReplacement) {
        let p = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        p && !m ? d = !1 : !p && m && (d = !0);
      }
      d === !1 && Pd(n, o, a, s), $a(n, n.mapping.slice(s).map(a, 1), r, void 0, d === null);
      let u = n.mapping.slice(s), f = u.map(a, 1), h = u.map(a + o.nodeSize, 1);
      return n.step(new Bt(f, h, f + 1, h - 1, new V(N.from(r.create(l, null, o.marks)), 0, 0), 1, !0)), d === !0 && Rd(n, o, a, s), !1;
    }
  });
}
function Rd(n, e, t, r) {
  e.forEach((i, s) => {
    if (i.isText) {
      let o, a = /\r?\n|\r/g;
      for (; o = a.exec(i.text); ) {
        let l = n.mapping.slice(r).map(t + 1 + s + o.index);
        n.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Pd(n, e, t, r) {
  e.forEach((i, s) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let o = n.mapping.slice(r).map(t + 1 + s);
      n.replaceWith(o, o + 1, e.type.schema.text(`
`));
    }
  });
}
function Zh(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function ep(n, e, t, r, i) {
  let s = n.doc.nodeAt(e);
  if (!s) throw new RangeError("No node at given position");
  t || (t = s.type);
  let o = t.create(r, null, i || s.marks);
  if (s.isLeaf) return n.replaceWith(e, e + s.nodeSize, o);
  if (!t.validContent(s.content)) throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Bt(e, e + s.nodeSize, e + 1, e + s.nodeSize - 1, new V(N.from(o), 0, 0), 1, !0));
}
function pr(n, e, t = 1, r) {
  let i = n.resolve(e), s = i.depth - t, o = r && r[r.length - 1] || i.parent;
  if (s < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !o.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount))) return !1;
  for (let d = i.depth - 1, u = t - 2; d > s; d--, u--) {
    let f = i.node(d), h = i.index(d);
    if (f.type.spec.isolating) return !1;
    let p = f.content.cutByIndex(h, f.childCount), m = r && r[u + 1];
    m && (p = p.replaceChild(0, m.type.create(m.attrs)));
    let v = r && r[u] || f;
    if (!f.canReplace(h + 1, f.childCount) || !v.type.validContent(p)) return !1;
  }
  let a = i.indexAfter(s), l = r && r[0];
  return i.node(s).canReplaceWith(a, a, l ? l.type : i.node(s + 1).type);
}
function tp(n, e, t = 1, r) {
  let i = n.doc.resolve(e), s = N.empty, o = N.empty;
  for (let a = i.depth, l = i.depth - t, d = t - 1; a > l; a--, d--) {
    s = N.from(i.node(a).copy(s));
    let u = r && r[d];
    o = N.from(u ? u.type.create(u.attrs, o) : i.node(a).copy(o));
  }
  n.step(new kt(e, e, new V(s.append(o), t, t), !0));
}
function Vr(n, e) {
  let t = n.resolve(e), r = t.index();
  return Bd(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function np(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let s = e.child(i), o = s.type == r ? n.type.schema.nodes.text : s.type;
    if (t = t.matchType(o), !t || !n.type.allowsMarks(s.marks)) return !1;
  }
  return t.validEnd;
}
function Bd(n, e) {
  return !!(n && e && !n.isLeaf && np(n, e));
}
function Io(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let s, o, a = r.index(i);
    if (i == r.depth ? (s = r.nodeBefore, o = r.nodeAfter) : t > 0 ? (s = r.node(i + 1), a++, o = r.node(i).maybeChild(a)) : (s = r.node(i).maybeChild(a - 1), o = r.node(i + 1)), s && !s.isTextblock && Bd(s, o) && r.node(i).canReplace(a, a + 1)) return e;
    if (i == 0) break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function rp(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, s = n.doc.resolve(e - t), o = s.node().type;
  if (i && o.inlineContent) {
    let u = o.whitespace == "pre", f = !!o.contentMatch.matchType(i);
    u && !f ? r = !1 : !u && f && (r = !0);
  }
  let a = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    Pd(n, u.node(), u.before(), a);
  }
  o.inlineContent && $a(n, e + t - 1, o, s.node().contentMatchAt(s.index()), r == null);
  let l = n.mapping.slice(a), d = l.map(e - t);
  if (n.step(new kt(d, l.map(e + t, -1), V.empty, !0)), r === !0) {
    let u = n.doc.resolve(d);
    Rd(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function ip(n, e, t) {
  let r = n.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), t)) return e;
  if (r.parentOffset == 0) for (let i = r.depth - 1; i >= 0; i--) {
    let s = r.index(i);
    if (r.node(i).canReplaceWith(s, s, t)) return r.before(i + 1);
    if (s > 0) return null;
  }
  if (r.parentOffset == r.parent.content.size) for (let i = r.depth - 1; i >= 0; i--) {
    let s = r.indexAfter(i);
    if (r.node(i).canReplaceWith(s, s, t)) return r.after(i + 1);
    if (s < r.node(i).childCount) return null;
  }
  return null;
}
function sp(n, e, t) {
  let r = n.resolve(e);
  if (!t.content.size) return e;
  let i = t.content;
  for (let s = 0; s < t.openStart; s++) i = i.firstChild.content;
  for (let s = 1; s <= (t.openStart == 0 && t.size ? 2 : 1); s++)
    for (let o = r.depth; o >= 0; o--) {
      let a = o == r.depth ? 0 : r.pos <= (r.start(o + 1) + r.end(o + 1)) / 2 ? -1 : 1, l = r.index(o) + (a > 0 ? 1 : 0), d = r.node(o), u = !1;
      if (s == 1)
        u = d.canReplace(l, l, i);
      else {
        let f = d.contentMatchAt(l).findWrapping(i.firstChild.type);
        u = f && d.canReplaceWith(l, l, f[0]);
      }
      if (u) return a == 0 ? r.pos : a < 0 ? r.before(o + 1) : r.after(o + 1);
    }
  return null;
}
function Ro(n, e, t = e, r = V.empty) {
  if (e == t && !r.size) return null;
  let i = n.resolve(e), s = n.resolve(t);
  return zd(i, s, r) ? new kt(e, t, r) : new op(i, s, r).fit();
}
function zd(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class op {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = N.empty;
    for (let i = 0; i <= e.depth; i++) {
      let s = e.node(i);
      this.frontier.push({ type: s.type, match: s.contentMatchAt(e.indexAfter(i)) });
    }
    for (let i = e.depth; i > 0; i--) this.placed = N.from(e.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let d = this.findFittable();
      d ? this.placeNodes(d) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!i) return null;
    let s = this.placed, o = r.depth, a = i.depth;
    for (; o && a && s.childCount == 1; )
      s = s.firstChild.content, o--, a--;
    let l = new V(s, o, a);
    return e > -1 ? new Bt(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new kt(r.pos, i.pos, l) : null;
  }
  findFittable() {
    let e = this.unplaced.openStart;
    for (let t = this.unplaced.content, r = 0, i = this.unplaced.openEnd; r < e; r++) {
      let s = t.firstChild;
      if (t.childCount > 1 && (i = 0), s.type.spec.isolating && i <= r) {
        e = r;
        break;
      }
      t = s.content;
    }
    for (let t = 1; t <= 2; t++)
      for (let r = t == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let i, s = null;
        r ? (s = ec(this.unplaced.content, r - 1).firstChild, i = s.content) : i = this.unplaced.content;
        let o = i.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: d } = this.frontier[a], u, f = null;
          if (t == 1 && (o ? d.matchType(o.type) || (f = d.fillBefore(N.from(o), !1)) : s && l.compatibleContent(s.type))) return { sliceDepth: r, frontierDepth: a, parent: s, inject: f };
          if (t == 2 && o && (u = d.findWrapping(o.type))) return { sliceDepth: r, frontierDepth: a, parent: s, wrap: u };
          if (s && d.matchType(s.type)) break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced;
    return tc(e, -1) <= t ? !1 : (this.unplaced.size > 1 && tc(e, 1) > r && r++, this.unplaced = new V(e, t + 1, r), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = ec(e, t);
    if (i.childCount <= 1 && t > 0) {
      let s = e.size - t <= t + i.size;
      this.unplaced = new V(ls(e, t - 1, 1), t - 1, s ? t - 1 : r);
    } else
      this.unplaced = new V(ls(e, t, 1), t, r);
  }
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: i, wrap: s }) {
    for (; this.depth > t; ) this.closeFrontierNode();
    if (s) for (let v = 0; v < s.length; v++) this.openFrontierNode(s[v]);
    let o = this.unplaced, a = r ? r.content : o.content, l = o.openStart - e, d = 0, u = [], { match: f, type: h } = this.frontier[t];
    if (i) {
      for (let v = 0; v < i.childCount; v++) u.push(i.child(v));
      f = f.matchFragment(i);
    }
    let p = a.size + e - (o.content.size - o.openEnd);
    for (; d < a.childCount; ) {
      let v = a.child(d), k = f.matchType(v.type);
      if (!k) break;
      d++, (d > 1 || l == 0 || v.content.size) && (f = k, u.push(Ld(v.mark(h.allowedMarks(v.marks)), d == 1 ? l : 0, d == a.childCount ? p : -1)));
    }
    let m = d == a.childCount;
    m || (p = -1), this.placed = cs(this.placed, t, N.from(u)), this.frontier[t].match = f, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let v = 0, k = a; v < p; v++) {
      let w = k.lastChild;
      this.frontier.push({ type: w.type, match: w.contentMatchAt(w.childCount) }), k = w.content;
    }
    this.unplaced = m ? e == 0 ? V.empty : new V(ls(o.content, e - 1, 1), e - 1, p < 0 ? o.openEnd : e - 1) : new V(ls(o.content, e, d), o.openStart, o.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock) return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !la(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth) return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); ) ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], s = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), o = la(e, t, i, r, s);
      if (o) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: d } = this.frontier[a], u = la(e, a, d, l, !0);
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
    t.fit.childCount && (this.placed = cs(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), s = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, s);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = cs(this.placed, this.depth, N.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(N.empty, !0);
    t.childCount && (this.placed = cs(this.placed, this.frontier.length, t));
  }
}
function ls(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(ls(n.firstChild.content, e - 1, t)));
}
function cs(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(cs(n.lastChild.content, e - 1, t)));
}
function ec(n, e) {
  for (let t = 0; t < e; t++) n = n.firstChild.content;
  return n;
}
function Ld(n, e, t) {
  if (e <= 0) return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, Ld(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(N.empty, !0)))), n.copy(r);
}
function la(n, e, t, r, i) {
  let s = n.node(e), o = i ? n.indexAfter(e) : n.index(e);
  if (o == s.childCount && !t.compatibleContent(s.type)) return null;
  let a = r.fillBefore(s.content, !0, o);
  return a && !ap(t, s.content, o) ? a : null;
}
function ap(n, e, t) {
  for (let r = t; r < e.childCount; r++) if (!n.allowsMarks(e.child(r).marks)) return !0;
  return !1;
}
function lp(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function tc(n, e) {
  for (let t = 0; ; t++) {
    let r = e < 0 ? n.firstChild : n.lastChild;
    if (!r || r.isAtom) return t;
    n = r.content;
  }
}
function cp(n, e, t, r) {
  if (!r.size) return n.deleteRange(e, t);
  let i = n.doc.resolve(e), s = n.doc.resolve(t);
  if (zd(i, s, r)) return n.step(new kt(e, t, r));
  let o = Vd(i, s);
  o[o.length - 1] == 0 && o.pop();
  let a = -(i.depth + 1);
  o.unshift(a);
  for (let h = i.depth, p = i.pos - 1; h > 0; h--, p--) {
    let m = i.node(h).type.spec;
    if (m.defining || m.definingAsContext || m.isolating) break;
    o.indexOf(h) > -1 ? a = h : i.before(h) == p && o.splice(1, 0, -h);
  }
  let l = o.indexOf(a), d = [], u = r.openStart;
  for (let h = r.content, p = 0; ; p++) {
    let m = h.firstChild;
    if (d.push(m), p == r.openStart) break;
    h = m.content;
  }
  for (let h = u - 1; h >= 0; h--) {
    let p = d[h], m = lp(p.type);
    if (m && !p.sameMarkup(i.node(Math.abs(a) - 1))) u = h;
    else if (m || !p.type.isTextblock) break;
  }
  for (let h = r.openStart; h >= 0; h--) {
    let p = (h + u + 1) % (r.openStart + 1), m = d[p];
    if (m)
      for (let v = 0; v < o.length; v++) {
        let k = o[(v + l) % o.length], w = !0;
        k < 0 && (w = !1, k = -k);
        let P = i.node(k - 1), B = i.index(k - 1);
        if (P.canReplaceWith(B, B, m.type, m.marks)) return n.replace(i.before(k), w ? s.after(k) : t, new V(Fd(r.content, 0, r.openStart, p), p, r.openEnd));
      }
  }
  let f = n.steps.length;
  for (let h = o.length - 1; h >= 0 && (n.replace(e, t, r), !(n.steps.length > f)); h--) {
    let p = o[h];
    p < 0 || (e = i.before(p), t = s.after(p));
  }
}
function Fd(n, e, t, r, i) {
  if (e < t) {
    let s = n.firstChild;
    n = n.replaceChild(0, s.copy(Fd(s.content, e + 1, t, r, s)));
  }
  if (e > r) {
    let s = i.contentMatchAt(0), o = s.fillBefore(n).append(n);
    n = o.append(s.matchFragment(o).fillBefore(N.empty, !0));
  }
  return n;
}
function dp(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = ip(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new V(N.from(r), 0, 0));
}
function up(n, e, t) {
  let r = n.doc.resolve(e), i = n.doc.resolve(t);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let o = r.sharedDepth(t), a = !1;
    for (let l = r.depth; l > o; l--) r.node(l).type.spec.isolating && (a = !0);
    for (let l = i.depth; l > o; l--) i.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = r.depth; l > 0 && e == r.start(l); l--) e = r.before(l);
      for (let l = i.depth; l > 0 && t == i.start(l); l--) t = i.before(l);
      r = n.doc.resolve(e), i = n.doc.resolve(t);
    }
  }
  let s = Vd(r, i);
  for (let o = 0; o < s.length; o++) {
    let a = s[o], l = o == s.length - 1;
    if (l && a == 0 || r.node(a).type.contentMatch.validEnd) return n.delete(r.start(a), i.end(a));
    if (a > 0 && (l || r.node(a - 1).canReplace(r.index(a - 1), i.indexAfter(a - 1)))) return n.delete(r.before(a), i.after(a));
  }
  for (let o = 1; o <= r.depth && o <= i.depth; o++)
    if (e - r.start(o) == r.depth - o && t > r.end(o) && i.end(o) - t != i.depth - o && r.start(o - 1) == i.start(o - 1) && r.node(o - 1).canReplace(r.index(o - 1), i.index(o - 1))) return n.delete(r.before(o), t);
  n.delete(e, t);
}
function Vd(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let s = n.start(i);
    if (s < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating) break;
    (s == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == s - 1) && t.push(i);
  }
  return t;
}
class Ai extends Tt {
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return wt.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let s in t.attrs) r[s] = t.attrs[s];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return wt.fromReplace(e, this.pos, this.pos + 1, new V(N.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Sn.empty;
  }
  invert(e) {
    return new Ai(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Ai(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string") throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Ai(t.pos, t.attr, t.value);
  }
}
Tt.jsonID("attr", Ai);
class Cs extends Tt {
  constructor(e, t) {
    super(), this.attr = e, this.value = t;
  }
  apply(e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let i in e.attrs) t[i] = e.attrs[i];
    t[this.attr] = this.value;
    let r = e.type.create(t, e.content, e.marks);
    return wt.ok(r);
  }
  getMap() {
    return Sn.empty;
  }
  invert(e) {
    return new Cs(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.attr != "string") throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new Cs(t.attr, t.value);
  }
}
Tt.jsonID("docAttr", Cs);
let _i = class extends Error {
};
_i = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
_i.prototype = Object.create(Error.prototype);
_i.prototype.constructor = _i;
_i.prototype.name = "TransformError";
class jd {
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Ss();
  }
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  step(e) {
    let t = this.maybeStep(e);
    if (t.failed) throw new _i(t.failed);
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
    for (let r = 0; r < this.mapping.maps.length; r++) {
      let i = this.mapping.maps[r];
      r && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((s, o, a, l) => {
        e = Math.min(e, a), t = Math.max(t, l);
      });
    }
    return e == 1e9 ? null : { from: e, to: t };
  }
  addStep(e, t) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
  }
  replace(e, t = e, r = V.empty) {
    let i = Ro(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  replaceWith(e, t, r) {
    return this.replace(e, t, new V(N.from(r), 0, 0));
  }
  delete(e, t) {
    return this.replace(e, t, V.empty);
  }
  insert(e, t) {
    return this.replaceWith(e, e, t);
  }
  replaceRange(e, t, r) {
    return cp(this, e, t, r), this;
  }
  replaceRangeWith(e, t, r) {
    return dp(this, e, t, r), this;
  }
  deleteRange(e, t) {
    return up(this, e, t), this;
  }
  lift(e, t) {
    return $h(this, e, t), this;
  }
  join(e, t = 1) {
    return rp(this, e, t), this;
  }
  wrap(e, t) {
    return Xh(this, e, t), this;
  }
  setBlockType(e, t = e, r, i = null) {
    return Qh(this, e, t, r, i), this;
  }
  setNodeMarkup(e, t, r = null, i) {
    return ep(this, e, t, r, i), this;
  }
  setNodeAttribute(e, t, r) {
    return this.step(new Ai(e, t, r)), this;
  }
  setDocAttribute(e, t) {
    return this.step(new Cs(e, t)), this;
  }
  addNodeMark(e, t) {
    return this.step(new Ir(e, t)), this;
  }
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r) throw new RangeError("No node at position " + e);
    if (t instanceof Ue)
      t.isInSet(r.marks) && this.step(new ai(e, t));
    else {
      let i = r.marks, s, o = [];
      for (; s = t.isInSet(i); )
        o.push(new ai(e, s)), i = s.removeFromSet(i);
      for (let a = o.length - 1; a >= 0; a--) this.step(o[a]);
    }
    return this;
  }
  split(e, t = 1, r) {
    return tp(this, e, t, r), this;
  }
  addMark(e, t, r) {
    return Kh(this, e, t, r), this;
  }
  removeMark(e, t, r) {
    return Hh(this, e, t, r), this;
  }
  clearIncompatible(e, t, r) {
    return $a(this, e, t, r), this;
  }
}
const ca = /* @__PURE__ */ Object.create(null);
class Se {
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new fp(e.min(t), e.max(t))];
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
  replace(e, t = V.empty) {
    let r = t.content.lastChild, i = null;
    for (let a = 0; a < t.openEnd; a++)
      i = r, r = r.lastChild;
    let s = e.steps.length, o = this.ranges;
    for (let a = 0; a < o.length; a++) {
      let { $from: l, $to: d } = o[a], u = e.mapping.slice(s);
      e.replaceRange(u.map(l.pos), u.map(d.pos), a ? V.empty : t), a == 0 && ic(e, s, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  replaceWith(e, t) {
    let r = e.steps.length, i = this.ranges;
    for (let s = 0; s < i.length; s++) {
      let { $from: o, $to: a } = i[s], l = e.mapping.slice(r), d = l.map(o.pos), u = l.map(a.pos);
      s ? e.deleteRange(d, u) : (e.replaceRangeWith(d, u, t), ic(e, r, t.isInline ? -1 : 1));
    }
  }
  static findFrom(e, t, r = !1) {
    let i = e.parent.inlineContent ? new oe(e) : Ei(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i) return i;
    for (let s = e.depth - 1; s >= 0; s--) {
      let o = t < 0 ? Ei(e.node(0), e.node(s), e.before(s + 1), e.index(s), t, r) : Ei(e.node(0), e.node(s), e.after(s + 1), e.index(s) + 1, t, r);
      if (o) return o;
    }
    return null;
  }
  static near(e, t = 1) {
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Cn(e.node(0));
  }
  static atStart(e) {
    return Ei(e, e, 0, 0, 1) || new Cn(e);
  }
  static atEnd(e) {
    return Ei(e, e, e.content.size, e.childCount, -1) || new Cn(e);
  }
  static fromJSON(e, t) {
    if (!t || !t.type) throw new RangeError("Invalid input for Selection.fromJSON");
    let r = ca[t.type];
    if (!r) throw new RangeError(`No selection type ${t.type} defined`);
    return r.fromJSON(e, t);
  }
  static jsonID(e, t) {
    if (e in ca) throw new RangeError("Duplicate use of selection JSON ID " + e);
    return ca[e] = t, t.prototype.jsonID = e, t;
  }
  getBookmark() {
    return oe.between(this.$anchor, this.$head).getBookmark();
  }
}
Se.prototype.visible = !0;
class fp {
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let nc = !1;
function rc(n) {
  !nc && !n.parent.inlineContent && (nc = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class oe extends Se {
  constructor(e, t = e) {
    rc(e), rc(t), super(e, t);
  }
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, t) {
    let r = e.resolve(t.map(this.head));
    if (!r.parent.inlineContent) return Se.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new oe(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = V.empty) {
    if (super.replace(e, t), t == V.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof oe && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Po(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  static fromJSON(e, t) {
    if (typeof t.anchor != "number" || typeof t.head != "number") throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new oe(e.resolve(t.anchor), e.resolve(t.head));
  }
  static create(e, t, r = t) {
    let i = e.resolve(t);
    return new this(i, r == t ? i : e.resolve(r));
  }
  static between(e, t, r) {
    let i = e.pos - t.pos;
    if ((!r || i) && (r = i >= 0 ? 1 : -1), !t.parent.inlineContent) {
      let s = Se.findFrom(t, r, !0) || Se.findFrom(t, -r, !0);
      if (s) t = s.$head;
      else return Se.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (Se.findFrom(e, -r, !0) || Se.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new oe(e, t);
  }
}
Se.jsonID("text", oe);
class Po {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Po(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return oe.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class re extends Se {
  constructor(e) {
    let t = e.nodeAfter, r = e.node(0).resolve(e.pos + t.nodeSize);
    super(e, r), this.node = t;
  }
  map(e, t) {
    let { deleted: r, pos: i } = t.mapResult(this.anchor), s = e.resolve(i);
    return r ? Se.near(s) : new re(s);
  }
  content() {
    return new V(N.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof re && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Ga(this.anchor);
  }
  static fromJSON(e, t) {
    if (typeof t.anchor != "number") throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new re(e.resolve(t.anchor));
  }
  static create(e, t) {
    return new re(e.resolve(t));
  }
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
re.prototype.visible = !1;
Se.jsonID("node", re);
class Ga {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Po(r, r) : new Ga(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && re.isSelectable(r) ? new re(t) : Se.near(t);
  }
}
class Cn extends Se {
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = V.empty) {
    if (t == V.empty) {
      e.delete(0, e.doc.content.size);
      let r = Se.atStart(e.doc);
      r.eq(e.selection) || e.setSelection(r);
    } else
      super.replace(e, t);
  }
  toJSON() {
    return { type: "all" };
  }
  static fromJSON(e) {
    return new Cn(e);
  }
  map(e) {
    return new Cn(e);
  }
  eq(e) {
    return e instanceof Cn;
  }
  getBookmark() {
    return hp;
  }
}
Se.jsonID("all", Cn);
const hp = { map() {
  return this;
}, resolve(n) {
  return new Cn(n);
} };
function Ei(n, e, t, r, i, s = !1) {
  if (e.inlineContent) return oe.create(n, t);
  for (let o = r - (i > 0 ? 0 : 1); i > 0 ? o < e.childCount : o >= 0; o += i) {
    let a = e.child(o);
    if (a.isAtom) {
      if (!s && re.isSelectable(a))
        return re.create(n, t - (i < 0 ? a.nodeSize : 0));
    } else {
      let l = Ei(n, a, t + i, i < 0 ? a.childCount : 0, i, s);
      if (l) return l;
    }
    t += a.nodeSize * i;
  }
  return null;
}
function ic(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e) return;
  let i = n.steps[r];
  if (!(i instanceof kt || i instanceof Bt)) return;
  let s = n.mapping.maps[r], o;
  s.forEach((a, l, d, u) => {
    o == null && (o = u);
  }), n.setSelection(Se.near(n.doc.resolve(o), t));
}
const sc = 1, to = 2, oc = 4;
class pp extends jd {
  constructor(e) {
    super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
  }
  get selection() {
    return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
  }
  setSelection(e) {
    if (e.$from.doc != this.doc) throw new RangeError("Selection passed to setSelection must point at the current document");
    return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | sc) & ~to, this.storedMarks = null, this;
  }
  get selectionSet() {
    return (this.updated & sc) > 0;
  }
  setStoredMarks(e) {
    return this.storedMarks = e, this.updated |= to, this;
  }
  ensureMarks(e) {
    return Ue.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
  }
  addStoredMark(e) {
    return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
  }
  removeStoredMark(e) {
    return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
  }
  get storedMarksSet() {
    return (this.updated & to) > 0;
  }
  addStep(e, t) {
    super.addStep(e, t), this.updated = this.updated & ~to, this.storedMarks = null;
  }
  setTime(e) {
    return this.time = e, this;
  }
  replaceSelection(e) {
    return this.selection.replace(this, e), this;
  }
  replaceSelectionWith(e, t = !0) {
    let r = this.selection;
    return t && (e = e.mark(this.storedMarks || (r.empty ? r.$from.marks() : r.$from.marksAcross(r.$to) || Ue.none))), r.replaceWith(this, e), this;
  }
  deleteSelection() {
    return this.selection.replace(this), this;
  }
  insertText(e, t, r) {
    let i = this.doc.type.schema;
    if (t == null)
      return e ? this.replaceSelectionWith(i.text(e), !0) : this.deleteSelection();
    {
      if (r == null && (r = t), !e) return this.deleteRange(t, r);
      let s = this.storedMarks;
      if (!s) {
        let o = this.doc.resolve(t);
        s = r == t ? o.marks() : o.marksAcross(this.doc.resolve(r));
      }
      return this.replaceRangeWith(t, r, i.text(e, s)), !this.selection.empty && this.selection.to == t + e.length && this.setSelection(Se.near(this.selection.$to)), this;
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
    return this.updated |= oc, this;
  }
  get scrolledIntoView() {
    return (this.updated & oc) > 0;
  }
}
function ac(n, e) {
  return !e || !n ? n : n.bind(e);
}
class ds {
  constructor(e, t, r) {
    this.name = e, this.init = ac(t.init, r), this.apply = ac(t.apply, r);
  }
}
const mp = [new ds("doc", { init(n) {
  return n.doc || n.schema.topNodeType.createAndFill();
}, apply(n) {
  return n.doc;
} }), new ds("selection", { init(n, e) {
  return n.selection || Se.atStart(e.doc);
}, apply(n) {
  return n.selection;
} }), new ds("storedMarks", { init(n) {
  return n.storedMarks || null;
}, apply(n, e, t, r) {
  return r.selection.$cursor ? n.storedMarks : null;
} }), new ds("scrollToSelection", { init() {
  return 0;
}, apply(n, e) {
  return n.scrolledIntoView ? e + 1 : e;
} })];
class da {
  constructor(e, t) {
    this.schema = e, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = mp.slice(), t && t.forEach((r) => {
      if (this.pluginsByKey[r.key]) throw new RangeError("Adding different instances of a keyed plugin (" + r.key + ")");
      this.plugins.push(r), this.pluginsByKey[r.key] = r, r.spec.state && this.fields.push(new ds(r.key, r.spec.state, r));
    });
  }
}
class ur {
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
    for (let r = 0; r < this.config.plugins.length; r++) if (r != t) {
      let i = this.config.plugins[r];
      if (i.spec.filterTransaction && !i.spec.filterTransaction.call(i, e, this)) return !1;
    }
    return !0;
  }
  applyTransaction(e) {
    if (!this.filterTransaction(e)) return { state: this, transactions: [] };
    let t = [e], r = this.applyInner(e), i = null;
    for (; ; ) {
      let s = !1;
      for (let o = 0; o < this.config.plugins.length; o++) {
        let a = this.config.plugins[o];
        if (a.spec.appendTransaction) {
          let l = i ? i[o].n : 0, d = i ? i[o].state : this, u = l < t.length && a.spec.appendTransaction.call(a, l ? t.slice(l) : t, d, r);
          if (u && r.filterTransaction(u, o)) {
            if (u.setMeta("appendedTransaction", e), !i) {
              i = [];
              for (let f = 0; f < this.config.plugins.length; f++) i.push(f < o ? { state: r, n: t.length } : { state: this, n: 0 });
            }
            t.push(u), r = r.applyInner(u), s = !0;
          }
          i && (i[o] = { state: r, n: t.length });
        }
      }
      if (!s) return { state: r, transactions: t };
    }
  }
  applyInner(e) {
    if (!e.before.eq(this.doc)) throw new RangeError("Applying a mismatched transaction");
    let t = new ur(this.config), r = this.config.fields;
    for (let i = 0; i < r.length; i++) {
      let s = r[i];
      t[s.name] = s.apply(e, this[s.name], this, t);
    }
    return t;
  }
  get tr() {
    return new pp(this);
  }
  static create(e) {
    let t = new da(e.doc ? e.doc.type.schema : e.schema, e.plugins), r = new ur(t);
    for (let i = 0; i < t.fields.length; i++) r[t.fields[i].name] = t.fields[i].init(e, r);
    return r;
  }
  reconfigure(e) {
    let t = new da(this.schema, e.plugins), r = t.fields, i = new ur(t);
    for (let s = 0; s < r.length; s++) {
      let o = r[s].name;
      i[o] = this.hasOwnProperty(o) ? this[o] : r[s].init(e, i);
    }
    return i;
  }
  toJSON(e) {
    let t = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
    if (this.storedMarks && (t.storedMarks = this.storedMarks.map((r) => r.toJSON())), e && typeof e == "object") for (let r in e) {
      if (r == "doc" || r == "selection") throw new RangeError("The JSON fields `doc` and `selection` are reserved");
      let i = e[r], s = i.spec.state;
      s && s.toJSON && (t[r] = s.toJSON.call(i, this[i.key]));
    }
    return t;
  }
  static fromJSON(e, t, r) {
    if (!t) throw new RangeError("Invalid input for EditorState.fromJSON");
    if (!e.schema) throw new RangeError("Required config field 'schema' missing");
    let i = new da(e.schema, e.plugins), s = new ur(i);
    return i.fields.forEach((o) => {
      if (o.name == "doc")
        s.doc = ni.fromJSON(e.schema, t.doc);
      else if (o.name == "selection")
        s.selection = Se.fromJSON(s.doc, t.selection);
      else if (o.name == "storedMarks")
        t.storedMarks && (s.storedMarks = t.storedMarks.map(e.schema.markFromJSON));
      else {
        if (r) for (let a in r) {
          let l = r[a], d = l.spec.state;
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
function Wd(n, e, t) {
  for (let r in n) {
    let i = n[r];
    i instanceof Function ? i = i.bind(e) : r == "handleDOMEvents" && (i = Wd(i, e, {})), t[r] = i;
  }
  return t;
}
class En {
  constructor(e) {
    this.spec = e, this.props = {}, e.props && Wd(e.props, this, this.props), this.key = e.key ? e.key.key : Ud("plugin");
  }
  getState(e) {
    return e[this.key];
  }
}
const ua = /* @__PURE__ */ Object.create(null);
function Ud(n) {
  return n in ua ? n + "$" + ++ua[n] : (ua[n] = 0, n + "$");
}
class Yn {
  constructor(e = "key") {
    this.key = Ud(e);
  }
  get(e) {
    return e.config.pluginsByKey[this.key];
  }
  getState(e) {
    return e[this.key];
  }
}
function gp(n, e = ["doc", "section", "column"]) {
  const t = n.selection.$from;
  for (let r = t.depth; r >= 0; r--) {
    const i = t.node(r);
    if (!e.includes(i.type.name)) continue;
    const s = t.index(r), o = i.maybeChild(s);
    let l = r === 0 ? 0 : t.start(r);
    for (let u = 0; u < s; u++) l += i.child(u).nodeSize;
    const d = (o == null ? void 0 : o.type.name) === "paragraph" && o.content.size === 0;
    return { parent: i, depth: r, index: s, from: d ? l : l + ((o == null ? void 0 : o.nodeSize) || 0), to: d ? l + o.nodeSize : l + ((o == null ? void 0 : o.nodeSize) || 0) };
  }
  return null;
}
function qd(n, e, { containers: t = ["doc", "section", "column"], selectInside: r = !1 } = {}) {
  const i = gp(n, t);
  if (!i || !e.length) return null;
  const s = N.fromArray(e), o = i.parent.content.findIndex(i.from - (i.depth === 0 ? 0 : n.selection.$from.start(i.depth))).index, a = i.parent.content.findIndex(i.to - (i.depth === 0 ? 0 : n.selection.$from.start(i.depth))).index;
  if (!i.parent.canReplace(o, a, s)) return null;
  n.replaceWith(i.from, i.to, s);
  const l = r ? i.from + 1 : i.from + s.size - 1;
  return n.setSelection(oe.near(n.doc.resolve(Math.min(n.doc.content.size, l)))), { from: i.from, to: i.from + s.size };
}
function Xk(n, e) {
  var r;
  const t = n.selection;
  if (((r = t.node) == null ? void 0 : r.type.name) === e) return t.from;
  for (let i = t.$from.depth; i > 0; i--) if (t.$from.node(i).type.name === e) return t.$from.before(i);
  return null;
}
var lc = Object.defineProperty, yp = (n, e) => {
  let t = {};
  for (var r in n) lc(t, r, { get: n[r], enumerable: !0 });
  return lc(t, Symbol.toStringTag, { value: "Module" }), t;
};
const Kd = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function Hd(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Jd = (n, e, t) => {
  let r = Hd(n, t);
  if (!r) return !1;
  let i = Xa(r);
  if (!i) {
    let o = r.blockRange(), a = o && ji(o);
    return a == null ? !1 : (e && e(n.tr.lift(o, a).scrollIntoView()), !0);
  }
  let s = i.nodeBefore;
  if (nu(n, i, e, -1)) return !0;
  if (r.parent.content.size == 0 && (Ii(s, "end") || re.isSelectable(s)))
    for (let o = r.depth; ; o--) {
      let a = Ro(n.doc, r.before(o), r.after(o), V.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(Ii(s, "end") ? Se.findFrom(l.doc.resolve(l.mapping.map(i.pos, -1)), -1) : re.create(l.doc, i.pos - s.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (o == 1 || r.node(o - 1).childCount > 1) break;
    }
  return s.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - s.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, vp = (n, e, t) => {
  let r = Hd(n, t);
  if (!r) return !1;
  let i = Xa(r);
  return i ? $d(n, i, e) : !1;
}, bp = (n, e, t) => {
  let r = Gd(n, t);
  if (!r) return !1;
  let i = Qa(r);
  return i ? $d(n, i, e) : !1;
};
function $d(n, e, t) {
  let r = e.nodeBefore, i = r, s = e.pos - 1;
  for (; !i.isTextblock; s--) {
    if (i.type.spec.isolating) return !1;
    let u = i.lastChild;
    if (!u) return !1;
    i = u;
  }
  let o = e.nodeAfter, a = o, l = e.pos + 1;
  for (; !a.isTextblock; l++) {
    if (a.type.spec.isolating) return !1;
    let u = a.firstChild;
    if (!u) return !1;
    a = u;
  }
  let d = Ro(n.doc, s, l, V.empty);
  if (!d || d.from != s || d instanceof kt && d.slice.size >= l - s) return !1;
  if (t) {
    let u = n.tr.step(d);
    u.setSelection(oe.create(u.doc, s)), t(u.scrollIntoView());
  }
  return !0;
}
function Ii(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock) return !0;
    if (t && r.childCount != 1) return !1;
  }
  return !1;
}
const Yd = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, s = r;
  if (!i) return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0) return !1;
    s = Xa(r);
  }
  let o = s && s.nodeBefore;
  return !o || !re.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(re.create(n.doc, s.pos - o.nodeSize)).scrollIntoView()), !0);
};
function Xa(n) {
  if (!n.parent.type.spec.isolating) for (let e = n.depth - 1; e >= 0; e--) {
    if (n.index(e) > 0) return n.doc.resolve(n.before(e + 1));
    if (n.node(e).type.spec.isolating) break;
  }
  return null;
}
function Gd(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const Xd = (n, e, t) => {
  let r = Gd(n, t);
  if (!r) return !1;
  let i = Qa(r);
  if (!i) return !1;
  let s = i.nodeAfter;
  if (nu(n, i, e, 1)) return !0;
  if (r.parent.content.size == 0 && (Ii(s, "start") || re.isSelectable(s))) {
    let o = Ro(n.doc, r.before(), r.after(), V.empty);
    if (o && o.slice.size < o.to - o.from) {
      if (e) {
        let a = n.tr.step(o);
        a.setSelection(Ii(s, "start") ? Se.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : re.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return s.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + s.nodeSize).scrollIntoView()), !0) : !1;
}, Qd = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, s = r;
  if (!i) return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size) return !1;
    s = Qa(r);
  }
  let o = s && s.nodeAfter;
  return !o || !re.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(re.create(n.doc, s.pos)).scrollIntoView()), !0);
};
function Qa(n) {
  if (!n.parent.type.spec.isolating) for (let e = n.depth - 1; e >= 0; e--) {
    let t = n.node(e);
    if (n.index(e) + 1 < t.childCount) return n.doc.resolve(n.after(e + 1));
    if (t.type.spec.isolating) break;
  }
  return null;
}
const kp = (n, e) => {
  let t = n.selection, r = t instanceof re, i;
  if (r) {
    if (t.node.isTextblock || !Vr(n.doc, t.from)) return !1;
    i = t.from;
  } else if (i = Io(n.doc, t.from, -1), i == null) return !1;
  if (e) {
    let s = n.tr.join(i);
    r && s.setSelection(re.create(s.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(s.scrollIntoView());
  }
  return !0;
}, wp = (n, e) => {
  let t = n.selection, r;
  if (t instanceof re) {
    if (t.node.isTextblock || !Vr(n.doc, t.to)) return !1;
    r = t.to;
  } else if (r = Io(n.doc, t.to, 1), r == null) return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, xp = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), s = i && ji(i);
  return s == null ? !1 : (e && e(n.tr.lift(i, s).scrollIntoView()), !0);
}, Zd = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Za(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Sp = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r)) return !1;
  let i = t.node(-1), s = t.indexAfter(-1), o = Za(i.contentMatchAt(s));
  if (!o || !i.canReplaceWith(s, s, o)) return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, o.createAndFill());
    l.setSelection(Se.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, eu = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof Cn || r.parent.inlineContent || i.parent.inlineContent) return !1;
  let s = Za(i.parent.contentMatchAt(i.indexAfter()));
  if (!s || !s.isTextblock) return !1;
  if (e) {
    let o = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, a = n.tr.insert(o, s.createAndFill());
    a.setSelection(oe.create(a.doc, o + 1)), e(a.scrollIntoView());
  }
  return !0;
}, tu = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size) return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let s = t.before();
    if (pr(n.doc, s))
      return e && e(n.tr.split(s).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && ji(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function Cp(n) {
  return (e, t) => {
    if (e.selection instanceof re && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !pr(e.doc, p.pos) ? !1 : (t && t(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth) return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof oe || e.selection instanceof Cn) && r.deleteSelection();
    let { $from: i } = r.selection, s = r.steps.length, o = [], a, l, d = !1, u = !1;
    for (let p = i.depth; ; p--)
      if (i.node(p).isBlock) {
        d = i.end(p) == i.pos + (i.depth - p), u = i.start(p) == i.pos - (i.depth - p), l = Za(i.node(p - 1).contentMatchAt(i.indexAfter(p - 1))), o.unshift(d && l ? { type: l } : null), a = p;
        break;
      } else {
        if (p == 1) return !1;
        o.unshift(null);
      }
    let f = i.pos, h = pr(r.doc, f, o.length, o);
    if (h || (o[0] = l ? { type: l } : null, h = pr(r.doc, f, o.length, o)), !h) return !1;
    if (r.split(f, o.length, o), !d && u && i.node(a).type != l) {
      let p = r.mapping.slice(s), m = p.map(i.before(a)), v = r.doc.resolve(m);
      l && i.node(a - 1).canReplaceWith(v.index(), v.index() + 1, l) && r.setNodeMarkup(p.map(i.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Mp = Cp(), Ep = (n, e) => {
  let { $from: t, to: r } = n.selection, i, s = t.sharedDepth(r);
  return s == 0 ? !1 : (i = t.before(s), e && e(n.tr.setSelection(re.create(n.doc, i))), !0);
};
function Np(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, s = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(s - 1, s) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(s, s + 1) || !(i.isTextblock || Vr(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function nu(n, e, t, r) {
  let i = e.nodeBefore, s = e.nodeAfter, o, a, l = i.type.spec.isolating || s.type.spec.isolating;
  if (!l && Np(n, e, t)) return !0;
  let d = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (d && (o = (a = i.contentMatchAt(i.childCount)).findWrapping(s.type)) && a.matchType(o[0] || s.type).validEnd) {
    if (t) {
      let p = e.pos + s.nodeSize, m = N.empty;
      for (let w = o.length - 1; w >= 0; w--) m = N.from(o[w].create(null, m));
      m = N.from(i.copy(m));
      let v = n.tr.step(new Bt(e.pos - 1, p, e.pos, p, new V(m, 1, 0), o.length, !0)), k = v.doc.resolve(p + 2 * o.length);
      k.nodeAfter && k.nodeAfter.type == i.type && Vr(v.doc, k.pos) && v.join(k.pos), t(v.scrollIntoView());
    }
    return !0;
  }
  let u = s.type.spec.isolating || r > 0 && l ? null : Se.findFrom(e, 1), f = u && u.$from.blockRange(u.$to), h = f && ji(f);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(f, h).scrollIntoView()), !0;
  if (d && Ii(s, "start", !0) && Ii(i, "end")) {
    let p = i, m = [];
    for (; m.push(p), !p.isTextblock; )
      p = p.lastChild;
    let v = s, k = 1;
    for (; !v.isTextblock; v = v.firstChild) k++;
    if (p.canReplace(p.childCount, p.childCount, v.content)) {
      if (t) {
        let w = N.empty;
        for (let B = m.length - 1; B >= 0; B--) w = N.from(m[B].copy(w));
        let P = n.tr.step(new Bt(e.pos - m.length, e.pos + s.nodeSize, e.pos + k, e.pos + s.nodeSize - k, new V(w, m.length, 0), 0, !0));
        t(P.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function ru(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, s = i.depth;
    for (; i.node(s).isInline; ) {
      if (!s) return !1;
      s--;
    }
    return i.node(s).isTextblock ? (t && t(e.tr.setSelection(oe.create(e.doc, n < 0 ? i.start(s) : i.end(s)))), !0) : !1;
  };
}
const Tp = ru(-1), Op = ru(1);
function Ap(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: s } = t.selection, o = i.blockRange(s), a = o && Ya(o, n, e);
    return a ? (r && r(t.tr.wrap(o, a).scrollIntoView()), !0) : !1;
  };
}
function cc(n, e = null) {
  return function(t, r) {
    let i = !1;
    for (let s = 0; s < t.selection.ranges.length && !i; s++) {
      let { $from: { pos: o }, $to: { pos: a } } = t.selection.ranges[s];
      t.doc.nodesBetween(o, a, (l, d) => {
        if (i) return !1;
        if (!(!l.isTextblock || l.hasMarkup(n, e)))
          if (l.type == n)
            i = !0;
          else {
            let u = t.doc.resolve(d), f = u.index();
            i = u.parent.canReplaceWith(f, f + 1, n);
          }
      });
    }
    if (!i) return !1;
    if (r) {
      let s = t.tr;
      for (let o = 0; o < t.selection.ranges.length; o++) {
        let { $from: { pos: a }, $to: { pos: l } } = t.selection.ranges[o];
        s.setBlockType(a, l, n, e);
      }
      r(s.scrollIntoView());
    }
    return !0;
  };
}
function el(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++) if (n[i](e, t, r)) return !0;
    return !1;
  };
}
el(Kd, Jd, Yd);
el(Kd, Xd, Qd);
el(Zd, eu, tu, Mp);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Dp(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: s } = t.selection, o = i.blockRange(s);
    if (!o) return !1;
    let a = r ? t.tr : null;
    return _p(a, o, n, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function _p(n, e, t, r = null) {
  let i = !1, s = e, o = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0) return !1;
    let l = o.resolve(e.start - 2);
    s = new vo(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new vo(e.$from, o.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = Ya(s, t, r, e);
  return a ? (n && Ip(n, e, a, i, t), !0) : !1;
}
function Ip(n, e, t, r, i) {
  let s = N.empty;
  for (let u = t.length - 1; u >= 0; u--) s = N.from(t[u].type.create(t[u].attrs, s));
  n.step(new Bt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new V(s, 0, 0), t.length, !0));
  let o = 0;
  for (let u = 0; u < t.length; u++) t[u].type == i && (o = u + 1);
  let a = t.length - o, l = e.start + t.length - (r ? 2 : 0), d = e.parent;
  for (let u = e.startIndex, f = e.endIndex, h = !0; u < f; u++, h = !1)
    !h && a && pr(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += d.child(u).nodeSize;
  return n;
}
function wo(n, e) {
  return n instanceof Ma ? e == n : n.indexOf(e) > -1;
}
function Rp(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, s = r.blockRange(i, (o) => o.childCount > 0 && wo(n, o.firstChild.type));
    return s ? t ? wo(n, r.node(s.depth - 1).type) ? Pp(e, t, s) : Bp(e, t, s) : !0 : !1;
  };
}
function Pp(n, e, t) {
  let r = n.tr, i = t.end, s = t.$to.end(t.depth), o = t.parent.child(t.endIndex - 1).type;
  i < s && (r.step(new Bt(i - 1, s, i, s, new V(N.from(o.create(null, t.parent.copy())), 1, 0), 1, !0)), t = new vo(r.doc.resolve(t.$from.pos), r.doc.resolve(s), t.depth));
  const a = ji(t);
  if (a == null) return !1;
  r.lift(t, a);
  let l = r.doc.resolve(r.mapping.map(i, -1) - 1);
  return Vr(r.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && r.join(l.pos), e(r.scrollIntoView()), !0;
}
function Bp(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let p = t.end, m = t.endIndex - 1, v = t.startIndex; m > v; m--)
    p -= i.child(m).nodeSize, r.delete(p - 1, p + 1);
  let s = r.doc.resolve(t.start), o = s.nodeAfter;
  if (r.mapping.map(t.end) != t.start + s.nodeAfter.nodeSize) return !1;
  let a = t.startIndex == 0, l = t.endIndex == i.childCount, d = s.node(-1), u = s.index(-1);
  if (!d.canReplace(u + (a ? 0 : 1), u + 1, o.content.append(l ? N.empty : N.from(i)))) return !1;
  let f = s.pos, h = f + o.nodeSize;
  return r.step(new Bt(f - (a ? 1 : 0), h + (l ? 1 : 0), f + 1, h - 1, new V((a ? N.empty : N.from(i.copy(N.empty))).append(l ? N.empty : N.from(i.copy(N.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function zp(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, s = r.blockRange(i, (d) => d.childCount > 0 && wo(n, d.firstChild.type));
    if (!s) return !1;
    let o = s.startIndex;
    if (o == 0) return !1;
    let a = s.parent, l = a.child(o - 1);
    if (!wo(n, l.type)) return !1;
    if (t) {
      let d = l.lastChild && l.lastChild.type == a.type, u = N.from(d ? l.lastChild.lastChild.type.create() : null), f = new V(N.from(l.type.create(null, N.from(a.type.create(null, u)))), d ? 3 : 1, 0), h = s.start, p = s.end;
      t(e.tr.step(new Bt(h - (d ? 3 : 1), p, h, p, f, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
const Wt = function(n) {
  for (var e = 0; ; e++)
    if (n = n.previousSibling, !n) return e;
}, Ri = function(n) {
  let e = n.assignedSlot || n.parentNode;
  return e && e.nodeType == 11 ? e.host : e;
};
let Oa = null;
const cr = function(n, e, t) {
  let r = Oa || (Oa = document.createRange());
  return r.setEnd(n, t ?? n.nodeValue.length), r.setStart(n, e || 0), r;
}, Lp = function() {
  Oa = null;
}, li = function(n, e, t, r) {
  return t && (dc(n, e, t, r, -1) || dc(n, e, t, r, 1));
}, Fp = /^(img|br|input|textarea|hr)$/i;
function dc(n, e, t, r, i) {
  for (var s; ; ) {
    if (n == t && e == r) return !0;
    if (e == (i < 0 ? 0 : Xt(n))) {
      let o = n.parentNode;
      if (!o || !ee(o) || Ds(n) || Fp.test(n.nodeName) || n.contentEditable == "false") return !1;
      e = Wt(n) + (i < 0 ? 0 : 1), n = o;
    } else if (ee(n)) {
      let o = n.childNodes[e + (i < 0 ? -1 : 0)];
      if (ee(o) && o.contentEditable == "false")
        if (!((s = o.pmViewDesc) === null || s === void 0) && s.ignoreForSelection) e += i;
        else return !1;
      else
        n = o, e = i < 0 ? Xt(n) : 0;
    } else
      return !1;
  }
}
function Xt(n) {
  return n.nodeType == 3 ? n.nodeValue.length : n.childNodes.length;
}
function ee(n) {
  return n.nodeType == 1;
}
function Nt(n) {
  return n.nodeType == 3;
}
function ci(n, e) {
  return e ? n.contains(ee(e) ? e : e.parentNode) : !1;
}
function Vp(n, e) {
  for (; ; ) {
    if (Nt(n) && e) return n;
    if (ee(n) && e > 0) {
      if (n.contentEditable == "false") return null;
      n = n.childNodes[e - 1], e = Xt(n);
    } else if (n.parentNode && !Ds(n))
      e = Wt(n), n = n.parentNode;
    else
      return null;
  }
}
function jp(n, e) {
  for (; ; ) {
    if (Nt(n) && e < n.nodeValue.length) return n;
    if (ee(n) && e < n.childNodes.length) {
      if (n.contentEditable == "false") return null;
      n = n.childNodes[e], e = 0;
    } else if (n.parentNode && !Ds(n))
      e = Wt(n) + 1, n = n.parentNode;
    else
      return null;
  }
}
function Wp(n, e, t) {
  for (let r = e == 0, i = e == Xt(n); r || i; ) {
    if (n == t) return !0;
    let s = Wt(n);
    if (n = n.parentNode, !n) return !1;
    r = r && s == 0, i = i && s == Xt(n);
  }
}
function Ds(n) {
  let e;
  for (let t = n; t && !(e = t.pmViewDesc); t = t.parentNode) ;
  return e && e.node && e.node.isBlock && (e.dom == n || e.contentDOM == n);
}
const Bo = function(n) {
  return n.focusNode && li(n.focusNode, n.focusOffset, n.anchorNode, n.anchorOffset);
};
function Up(n, e) {
  let t = document.createEvent("Event");
  return t.initEvent("keydown", !0, !0), t.keyCode = n, t.key = t.code = e, t;
}
function qp(n) {
  let e = n.activeElement;
  for (; e && e.shadowRoot; ) e = e.shadowRoot.activeElement;
  return e;
}
function Kp(n, e, t) {
  if (n.caretPositionFromPoint)
    try {
      let r = n.caretPositionFromPoint(e, t);
      if (r) return { node: r.offsetNode, offset: Math.min(Xt(r.offsetNode), r.offset) };
    } catch {
    }
  if (n.caretRangeFromPoint) {
    let r = n.caretRangeFromPoint(e, t);
    if (r) return { node: r.startContainer, offset: Math.min(Xt(r.startContainer), r.startOffset) };
  }
}
const rr = typeof navigator < "u" ? navigator : null, uc = typeof document < "u" ? document : null, jr = rr && rr.userAgent || "", Aa = /Edge\/(\d+)/.exec(jr), iu = /MSIE \d/.exec(jr), Da = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(jr), vn = !!(iu || Da || Aa), Pr = iu ? document.documentMode : Da ? +Da[1] : Aa ? +Aa[1] : 0, Mn = !vn && /gecko\/(\d+)/i.test(jr);
Mn && +(/Firefox\/(\d+)/.exec(jr) || [0, 0])[1];
const _a = !vn && /Chrome\/(\d+)/.exec(jr), qt = !!_a, su = _a ? +_a[1] : 0, Qt = !vn && !!rr && /Apple Computer/.test(rr.vendor), Pi = Qt && (/Mobile\/\w+/.test(jr) || !!rr && rr.maxTouchPoints > 2), Pn = Pi || (rr ? /Mac/.test(rr.platform) : !1), ou = rr ? /Win/.test(rr.platform) : !1, fr = /Android \d/.test(jr), zo = !!uc && "webkitFontSmoothing" in uc.documentElement.style, Hp = zo ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function Jp(n) {
  let e = n.defaultView && n.defaultView.visualViewport;
  return e ? { left: 0, right: e.width, top: 0, bottom: e.height } : { left: 0, right: n.documentElement.clientWidth, top: 0, bottom: n.documentElement.clientHeight };
}
function lr(n, e) {
  return typeof n == "number" ? n : n[e];
}
function $p(n) {
  let e = n.getBoundingClientRect(), t = e.width / n.offsetWidth || 1, r = e.height / n.offsetHeight || 1;
  return { left: e.left, right: e.left + n.clientWidth * t, top: e.top, bottom: e.top + n.clientHeight * r };
}
function fc(n, e, t) {
  if (!Ia(e) && e.left == 0) return;
  let r = n.someProp("scrollThreshold") || 0, i = n.someProp("scrollMargin") || 5, s = n.dom.ownerDocument;
  for (let o = t || n.dom; o; ) {
    if (!ee(o)) {
      o = Ri(o);
      continue;
    }
    let a = o == s.body, l = a ? Jp(s) : $p(o), d = 0, u = 0;
    if (e.top < l.top + lr(r, "top") ? u = -(l.top - e.top + lr(i, "top")) : e.bottom > l.bottom - lr(r, "bottom") && (u = e.bottom - e.top > l.bottom - l.top ? e.top + lr(i, "top") - l.top : e.bottom - l.bottom + lr(i, "bottom")), e.left < l.left + lr(r, "left") ? d = -(l.left - e.left + lr(i, "left")) : e.right > l.right - lr(r, "right") && (d = e.right - l.right + lr(i, "right")), d || u)
      if (a)
        s.defaultView.scrollBy(d, u);
      else {
        let h = o.scrollLeft, p = o.scrollTop;
        u && (o.scrollTop += u), d && (o.scrollLeft += d);
        let m = o.scrollLeft - h, v = o.scrollTop - p;
        e = { left: e.left - m, top: e.top - v, right: e.right - m, bottom: e.bottom - v };
      }
    let f = a ? "fixed" : getComputedStyle(o).position;
    if (/^(fixed|sticky)$/.test(f)) break;
    o = f == "absolute" ? o.offsetParent : Ri(o);
  }
}
function Yp(n) {
  let e = n.dom.getBoundingClientRect(), t = Math.max(0, e.top), r, i;
  for (let s = (e.left + e.right) / 2, o = t + 1; o < Math.min(innerHeight, e.bottom); o += 5) {
    let a = n.root.elementFromPoint(s, o);
    if (!a || a == n.dom || !n.dom.contains(a)) continue;
    let l = a.getBoundingClientRect();
    if (l.top >= t - 20) {
      r = a, i = l.top;
      break;
    }
  }
  return { refDOM: r, refTop: i, stack: au(n.dom) };
}
function au(n) {
  let e = [], t = n.ownerDocument;
  for (let r = n; r && (e.push({ dom: r, top: r.scrollTop, left: r.scrollLeft }), n != t); r = Ri(r))
    ;
  return e;
}
function Gp({ refDOM: n, refTop: e, stack: t }) {
  let r = n ? n.getBoundingClientRect().top : 0;
  lu(t, r == 0 ? 0 : r - e);
}
function lu(n, e) {
  for (let t = 0; t < n.length; t++) {
    let { dom: r, top: i, left: s } = n[t];
    r.scrollTop != i + e && (r.scrollTop = i + e), r.scrollLeft != s && (r.scrollLeft = s);
  }
}
let xi = null;
function Xp(n) {
  if (n.setActive) return n.setActive();
  if (xi) return n.focus(xi);
  let e = au(n);
  n.focus(xi == null ? { get preventScroll() {
    return xi = { preventScroll: !0 }, !0;
  } } : void 0), xi || (xi = !1, lu(e, 0));
}
function cu(n, e) {
  let t, r = 2e8, i, s = 0, o = e.top, a = e.top, l, d;
  for (let u = n.firstChild, f = 0; u; u = u.nextSibling, f++) {
    let h;
    if (ee(u)) h = u.getClientRects();
    else if (Nt(u)) h = cr(u).getClientRects();
    else continue;
    for (let p = 0; p < h.length; p++) {
      let m = h[p];
      if (m.top <= o && m.bottom >= a) {
        o = Math.max(m.bottom, o), a = Math.min(m.top, a);
        let v = m.left > e.left ? m.left - e.left : m.right < e.left ? e.left - m.right : 0;
        if (v < r) {
          t = u, r = v, i = v && Nt(t) ? { left: m.right < e.left ? m.right : m.left, top: e.top } : e, ee(u) && v && (s = f + (e.left >= (m.left + m.right) / 2 ? 1 : 0));
          continue;
        }
      } else m.top > e.top && !l && m.left <= e.left && m.right >= e.left && (l = u, d = { left: Math.max(m.left, Math.min(m.right, e.left)), top: m.top });
      !t && (e.left >= m.right && e.top >= m.top || e.left >= m.left && e.top >= m.bottom) && (s = f + 1);
    }
  }
  return !t && l && (t = l, i = d, r = 0), t && Nt(t) ? Qp(t, i) : !t || r ? { node: n, offset: s } : cu(t, i);
}
function Qp(n, e) {
  let t = n.nodeValue.length, r = document.createRange(), i;
  for (let s = 0; s < t; s++) {
    r.setEnd(n, s + 1), r.setStart(n, s);
    let o = Tr(r, 1);
    if (o.top != o.bottom && tl(e, o)) {
      i = { node: n, offset: s + (e.left >= (o.left + o.right) / 2 ? 1 : 0) };
      break;
    }
  }
  return r.detach(), i || { node: n, offset: 0 };
}
function tl(n, e) {
  return n.left >= e.left - 1 && n.left <= e.right + 1 && n.top >= e.top - 1 && n.top <= e.bottom + 1;
}
function Zp(n, e) {
  let t = n.parentNode;
  return t && /^li$/i.test(t.nodeName) && e.left < n.getBoundingClientRect().left ? t : n;
}
function em(n, e, t) {
  let { node: r, offset: i } = cu(e, t), s = -1;
  if (ee(r) && !r.firstChild) {
    let o = r.getBoundingClientRect();
    s = o.left != o.right && t.left > (o.left + o.right) / 2 ? 1 : -1;
  }
  return n.docView.posFromDOM(r, i, s);
}
function tm(n, e, t, r) {
  let i = -1;
  for (let s = e, o = !1; s != n.dom; ) {
    let a = n.docView.nearestDesc(s, !0), l;
    if (!a) return null;
    if (ee(a.dom) && (a.node.isBlock && a.parent || !a.contentDOM) && ((l = a.dom.getBoundingClientRect()).width || l.height) && (a.node.isBlock && a.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(a.dom.nodeName) && (!o && l.left > r.left || l.top > r.top ? i = a.posBefore : (!o && l.right < r.left || l.bottom < r.top) && (i = a.posAfter), o = !0), !a.contentDOM && i < 0 && !a.node.isText))
      return (a.node.isBlock ? r.top < (l.top + l.bottom) / 2 : r.left < (l.left + l.right) / 2) ? a.posBefore : a.posAfter;
    s = a.dom.parentNode;
  }
  return i > -1 ? i : n.docView.posFromDOM(e, t, -1);
}
function du(n, e, t) {
  let r = n.childNodes.length;
  if (r && t.top < t.bottom)
    for (let i = Math.max(0, Math.min(r - 1, Math.floor(r * (e.top - t.top) / (t.bottom - t.top)) - 2)), s = i; ; ) {
      let o = n.childNodes[s];
      if (ee(o)) {
        let a = o.getClientRects();
        for (let l = 0; l < a.length; l++) {
          let d = a[l];
          if (tl(e, d)) return du(o, e, d);
        }
      }
      if ((s = (s + 1) % r) == i) break;
    }
  return n;
}
function nm(n, e) {
  let t = n.dom.ownerDocument, r, i = 0, s = Kp(t, e.left, e.top);
  s && ({ node: r, offset: i } = s);
  let o = (n.root.elementFromPoint ? n.root : t).elementFromPoint(e.left, e.top), a;
  if (!o || !n.dom.contains(o)) {
    let d = n.dom.getBoundingClientRect();
    if (!tl(e, d) || (o = du(n.dom, e, d), !o)) return null;
  }
  if (Qt)
    for (let d = o; r && d; d = Ri(d)) d.draggable && (r = void 0);
  if (o = Zp(o, e), r) {
    if (Mn && ee(r) && (i = Math.min(i, r.childNodes.length), i < r.childNodes.length)) {
      let u = r.childNodes[i], f;
      u.nodeName == "IMG" && (f = u.getBoundingClientRect()).right <= e.left && f.bottom > e.top && i++;
    }
    let d;
    zo && i && ee(r) && ee(d = r.childNodes[i - 1]) && d.contentEditable == "false" && d.getBoundingClientRect().top >= e.top && i--, r == n.dom && i == r.childNodes.length - 1 && ee(r.lastChild) && e.top > r.lastChild.getBoundingClientRect().bottom ? a = n.state.doc.content.size : (i == 0 || !ee(r) || r.childNodes[i - 1].nodeName != "BR") && (a = tm(n, r, i, e));
  }
  a == null && (a = em(n, o, e));
  let l = n.docView.nearestDesc(o, !0);
  return { pos: a, inside: l ? l.posAtStart - l.border : -1 };
}
function Ia(n) {
  return n.top < n.bottom || n.left < n.right;
}
function Tr(n, e) {
  let t = n.getClientRects();
  if (t.length) {
    let r = t[e < 0 ? 0 : t.length - 1];
    if (Ia(r)) return r;
  }
  return Array.prototype.find.call(t, Ia) || n.getBoundingClientRect();
}
const rm = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function uu(n, e, t) {
  let { node: r, offset: i, atom: s } = n.docView.domFromPos(e, t < 0 ? -1 : 1), o = zo || Mn;
  if (Nt(r))
    if (o && (rm.test(r.nodeValue) || (t < 0 ? !i : i == r.nodeValue.length))) {
      let l = Tr(cr(r, i, i), t);
      if (Mn && i && /\s/.test(r.nodeValue[i - 1]) && i < r.nodeValue.length) {
        let d = Tr(cr(r, i - 1, i - 1), -1);
        if (d.top == l.top) {
          let u = Tr(cr(r, i, i + 1), -1);
          if (u.top != l.top) return ns(u, u.left < d.left);
        }
      }
      return l;
    } else {
      let l = i, d = i, u = t < 0 ? 1 : -1;
      return t < 0 && !i ? (d++, u = -1) : t >= 0 && i == r.nodeValue.length ? (l--, u = 1) : t < 0 ? l-- : d++, ns(Tr(cr(r, l, d), u), u < 0);
    }
  if (!n.state.doc.resolve(e - (s || 0)).parent.inlineContent) {
    if (s == null && i && (t < 0 || i == Xt(r))) {
      let l = r.childNodes[i - 1];
      if (ee(l)) return fa(l.getBoundingClientRect(), !1);
    }
    if (s == null && i < Xt(r)) {
      let l = r.childNodes[i];
      if (ee(l)) return fa(l.getBoundingClientRect(), !0);
    }
    return fa(r.getBoundingClientRect(), t >= 0);
  }
  if (s == null && i && (t < 0 || i == Xt(r))) {
    let l = r.childNodes[i - 1], d = Nt(l) ? cr(l, Xt(l) - (o ? 0 : 1)) : ee(l) && (l.nodeName != "BR" || !l.nextSibling) ? l : null;
    if (d) return ns(Tr(d, 1), !1);
  }
  if (s == null && i < Xt(r)) {
    let l = r.childNodes[i];
    for (; l.pmViewDesc && l.pmViewDesc.ignoreForCoords; ) l = l.nextSibling;
    let d = l ? Nt(l) ? cr(l, 0, o ? 0 : 1) : ee(l) ? l : null : null;
    if (d) return ns(Tr(d, -1), !0);
  }
  return ns(Tr(Nt(r) ? cr(r) : r, -t), t >= 0);
}
function ns(n, e) {
  if (n.width == 0) return n;
  let t = e ? n.left : n.right;
  return { top: n.top, bottom: n.bottom, left: t, right: t };
}
function fa(n, e) {
  if (n.height == 0) return n;
  let t = e ? n.top : n.bottom;
  return { top: t, bottom: t, left: n.left, right: n.right };
}
function fu(n, e, t) {
  let r = n.state, i = n.root.activeElement;
  r != e && n.updateState(e), i != n.dom && n.focus();
  try {
    return t();
  } finally {
    r != e && n.updateState(r), i != n.dom && i && i.focus();
  }
}
function im(n, e, t) {
  let r = e.selection, i = t == "up" ? r.$from : r.$to;
  return fu(n, e, () => {
    let { node: s } = n.docView.domFromPos(i.pos, t == "up" ? -1 : 1);
    for (; ; ) {
      let a = n.docView.nearestDesc(s, !0);
      if (!a) break;
      if (a.node.isBlock) {
        s = a.contentDOM || a.dom;
        break;
      }
      s = a.dom.parentNode;
    }
    let o = uu(n, i.pos, 1);
    for (let a = s.firstChild; a; a = a.nextSibling) {
      let l;
      if (ee(a)) l = a.getClientRects();
      else if (Nt(a)) l = cr(a, 0, a.nodeValue.length).getClientRects();
      else continue;
      for (let d = 0; d < l.length; d++) {
        let u = l[d];
        if (u.bottom > u.top + 1 && (t == "up" ? o.top - u.top > (u.bottom - o.top) * 2 : u.bottom - o.bottom > (o.bottom - u.top) * 2)) return !1;
      }
    }
    return !0;
  });
}
const sm = /[\u0590-\u08ac]/;
function om(n, e, t) {
  let { $head: r } = e.selection;
  if (!r.parent.isTextblock) return !1;
  let i = r.parentOffset, s = !i, o = i == r.parent.content.size, a = n.domSelection();
  return a ? !sm.test(r.parent.textContent) || !a.modify ? t == "left" || t == "backward" ? s : o : fu(n, e, () => {
    let { focusNode: l, focusOffset: d, anchorNode: u, anchorOffset: f } = n.domSelectionRange(), h = a.caretBidiLevel;
    a.modify("move", t, "character");
    let p = r.depth ? n.docView.domAfterPos(r.before()) : n.dom, { focusNode: m, focusOffset: v } = n.domSelectionRange(), k = m && !ci(p, m) || l == m && d == v;
    try {
      a.collapse(u, f), l && (l != u || d != f) && a.extend && a.extend(l, d);
    } catch {
    }
    return h != null && (a.caretBidiLevel = h), k;
  }) : r.pos == r.start() || r.pos == r.end();
}
let hc = null, pc = null, mc = !1;
function am(n, e, t) {
  return hc == e && pc == t ? mc : (hc = e, pc = t, mc = t == "up" || t == "down" ? im(n, e, t) : om(n, e, t));
}
const Bn = 0, gc = 1, Xr = 2, $n = 3;
class _s {
  constructor(e, t, r, i) {
    this.parent = e, this.children = t, this.dom = r, this.contentDOM = i, this.dirty = Bn, r.pmViewDesc = this;
  }
  matchesWidget(e) {
    return !1;
  }
  matchesMark(e) {
    return !1;
  }
  matchesNode(e, t, r) {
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
    for (let t = 0, r = this.posAtStart; ; t++) {
      let i = this.children[t];
      if (i == e) return r;
      r += i.size;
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
  localPosFromDOM(e, t, r) {
    if (this.contentDOM && ci(this.contentDOM, e))
      if (r < 0) {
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
    let i;
    if (e == this.dom && this.contentDOM)
      i = t > Wt(this.contentDOM);
    else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) {
      let s = e.compareDocumentPosition(this.contentDOM);
      s & 16 ? i = t > Array.from(e.childNodes).findIndex((o) => o.contains(this.contentDOM)) : i = !(s & 4);
    } else if (this.dom.firstChild) {
      if (t == 0) for (let s = e; ; s = s.parentNode) {
        if (s == this.dom) {
          i = !1;
          break;
        }
        if (s.previousSibling) break;
      }
      if (i == null && t == e.childNodes.length) for (let s = e; ; s = s.parentNode) {
        if (s == this.dom) {
          i = !0;
          break;
        }
        if (s.nextSibling) break;
      }
    }
    return i ?? r > 0 ? this.posAtEnd : this.posAtStart;
  }
  nearestDesc(e, t = !1) {
    for (let r = !0, i = e; i; i = i.parentNode) {
      let s = this.getDesc(i), o;
      if (s && (!t || s.node))
        if (r && (o = s.nodeDOM) && !(ee(o) ? ci(o, e) : o == e)) r = !1;
        else return s;
    }
  }
  getDesc(e) {
    let t = e.pmViewDesc;
    for (let r = t; r; r = r.parent) if (r == this) return t;
  }
  posFromDOM(e, t, r) {
    for (let i = e; i; i = i.parentNode) {
      let s = this.getDesc(i);
      if (s) return s.localPosFromDOM(e, t, r);
    }
    return -1;
  }
  descAt(e) {
    for (let t = 0, r = 0; t < this.children.length; t++) {
      let i = this.children[t], s = r + i.size;
      if (r == e && s != r) {
        for (; !i.border && i.children.length; )
          for (let o = 0; o < i.children.length; o++) {
            let a = i.children[o];
            if (a.size) {
              i = a;
              break;
            }
          }
        return i;
      }
      if (e < s) return i.descAt(e - r - i.border);
      r = s;
    }
  }
  domFromPos(e, t) {
    if (!this.contentDOM) return { node: this.dom, offset: 0, atom: e + 1 };
    let r = 0, i = 0;
    for (let s = 0; r < this.children.length; r++) {
      let o = this.children[r], a = s + o.size;
      if (a > e) {
        i = e - s;
        break;
      }
      s = a;
    }
    if (i) return this.children[r].domFromPos(i - this.children[r].border, t);
    for (; r > 0; r--) {
      let s = this.children[r - 1];
      if (s.size || !(s instanceof pu || s instanceof hu && s.side >= 0)) break;
    }
    if (t <= 0) {
      let s, o = !0;
      for (; s = r ? this.children[r - 1] : null, !(!s || s.dom.parentNode == this.contentDOM); r--, o = !1)
        ;
      return s && t && o && !s.border && !s.domAtom ? s.domFromPos(s.size, t) : { node: this.contentDOM, offset: s ? Wt(s.dom) + 1 : 0 };
    } else {
      let s, o = !0;
      for (; s = r < this.children.length ? this.children[r] : null, !(!s || s.dom.parentNode == this.contentDOM); r++, o = !1)
        ;
      return s && o && !s.border && !s.domAtom ? s.domFromPos(0, t) : { node: this.contentDOM, offset: s ? Wt(s.dom) : this.contentDOM.childNodes.length };
    }
  }
  parseRange(e, t, r = 0) {
    if (this.children.length == 0) return { node: this.contentDOM, from: e, to: t, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
    let i = -1, s = -1;
    for (let o = r, a = 0; ; a++) {
      let l = this.children[a], d = o + l.size;
      if (i == -1 && e <= d) {
        let u = o + l.border;
        if (e >= u && t <= d - l.border && l.node && l.contentDOM && this.contentDOM.contains(l.contentDOM)) return l.parseRange(e, t, u);
        e = o;
        for (let f = a; f > 0; f--) {
          let h = this.children[f - 1];
          if (h.size && h.dom.parentNode == this.contentDOM && !h.emptyChildAt(1)) {
            i = Wt(h.dom) + 1;
            break;
          }
          e -= h.size;
        }
        i == -1 && (i = 0);
      }
      if (i > -1 && (d > t || a == this.children.length - 1)) {
        t = d;
        for (let u = a + 1; u < this.children.length; u++) {
          let f = this.children[u];
          if (f.size && f.dom.parentNode == this.contentDOM && !f.emptyChildAt(-1)) {
            s = Wt(f.dom);
            break;
          }
          t += f.size;
        }
        s == -1 && (s = this.contentDOM.childNodes.length);
        break;
      }
      o = d;
    }
    return { node: this.contentDOM, from: e, to: t, fromOffset: i, toOffset: s };
  }
  emptyChildAt(e) {
    if (this.border || !this.contentDOM || !this.children.length) return !1;
    let t = this.children[e < 0 ? 0 : this.children.length - 1];
    return t.size == 0 || t.emptyChildAt(e);
  }
  domAfterPos(e) {
    let { node: t, offset: r } = this.domFromPos(e, 0);
    if (!ee(t) || r == t.childNodes.length) throw new RangeError("No node after pos " + e);
    return t.childNodes[r];
  }
  setSelection(e, t, r, i = !1) {
    let s = Math.min(e, t), o = Math.max(e, t);
    for (let p = 0, m = 0; p < this.children.length; p++) {
      let v = this.children[p], k = m + v.size;
      if (s > m && o < k) return v.setSelection(e - m - v.border, t - m - v.border, r, i);
      m = k;
    }
    let a = this.domFromPos(e, e ? -1 : 1), l = t == e ? a : this.domFromPos(t, t ? -1 : 1), d = r.root.getSelection(), u = r.domSelectionRange(), f = !1;
    if ((Mn || Qt) && e == t) {
      let { node: p, offset: m } = a;
      if (Nt(p)) {
        if (f = !!(m && p.nodeValue[m - 1] == `
`), f && m == p.nodeValue.length)
          for (let v = p, k; v; v = v.parentNode) {
            if (k = v.nextSibling) {
              k.nodeName == "BR" && (a = l = { node: k.parentNode, offset: Wt(k) + 1 });
              break;
            }
            let w = v.pmViewDesc;
            if (w && w.node && w.node.isBlock) break;
          }
      } else {
        let v = p.childNodes[m - 1];
        f = v && (v.nodeName == "BR" || v.contentEditable == "false");
      }
    }
    if (Mn && u.focusNode && u.focusNode != l.node && ee(u.focusNode)) {
      let p = u.focusNode.childNodes[u.focusOffset];
      p && p.contentEditable == "false" && (i = !0);
    }
    if (!(i || f && Qt) && li(a.node, a.offset, u.anchorNode, u.anchorOffset) && li(l.node, l.offset, u.focusNode, u.focusOffset)) return;
    let h = !1;
    if ((d.extend || e == t) && !(f && Mn)) {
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
    for (let r = 0, i = 0; i < this.children.length; i++) {
      let s = this.children[i], o = r + s.size;
      if (r == o ? e <= o && t >= r : e < o && t > r) {
        let a = r + s.border, l = o - s.border;
        if (e >= a && t <= l) {
          this.dirty = e == r || t == o ? Xr : gc, e == a && t == l && (s.contentLost || s.dom.parentNode != this.contentDOM) ? s.dirty = $n : s.markDirty(e - a, t - a);
          return;
        } else
          s.dirty = s.dom == s.contentDOM && s.dom.parentNode == this.contentDOM && !s.children.length ? Xr : $n;
      }
      r = o;
    }
    this.dirty = Xr;
  }
  markParentsDirty() {
    let e = 1;
    for (let t = this.parent; t; t = t.parent, e++) {
      let r = e == 1 ? Xr : gc;
      t.dirty < r && (t.dirty = r);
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
class hu extends _s {
  constructor(e, t, r, i) {
    let s, o = t.type.toDOM;
    if (typeof o == "function" && (o = o(r, () => {
      if (!s) return i;
      if (s.parent) return s.parent.posBeforeChild(s);
    })), !t.type.spec.raw) {
      let a = ee(o) ? o : document.createElement("span");
      a != o && (a.appendChild(o), o = a), a.hasAttribute("contenteditable") || (a.contentEditable = "false"), a.classList.add("ProseMirror-widget");
    }
    super(e, [], o, null), this.widget = t, this.widget = t, s = this;
  }
  matchesWidget(e) {
    return this.dirty == Bn && e.type.eq(this.widget.type);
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
class lm extends _s {
  constructor(e, t, r, i) {
    super(e, [], t, null), this.textDOM = r, this.text = i;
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
class Br extends _s {
  constructor(e, t, r, i, s) {
    super(e, [], r, i), this.mark = t, this.spec = s;
  }
  static create(e, t, r, i) {
    let s = i.nodeViews[t.type.name], o = s && s(t, i, r);
    return (!o || !o.dom) && (o = ui.renderSpec(document, t.type.spec.toDOM(t, r), null, t.attrs)), new Br(e, t, o.dom, o.contentDOM || o.dom, o);
  }
  parseRule() {
    return this.dirty & $n || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
  }
  matchesMark(e) {
    return this.dirty != $n && this.mark.eq(e);
  }
  markDirty(e, t) {
    if (super.markDirty(e, t), this.dirty != Bn) {
      let r = this.parent;
      for (; !r.node; ) r = r.parent;
      r.dirty < this.dirty && (r.dirty = this.dirty), this.dirty = Bn;
    }
  }
  slice(e, t, r) {
    let i = Br.create(this.parent, this.mark, !0, r), s = this.children, o = this.size;
    t < o && (s = Pa(s, t, o, r)), e > 0 && (s = Pa(s, 0, e, r));
    for (let a = 0; a < s.length; a++) s[a].parent = i;
    return i.children = s, i;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
}
class zr extends _s {
  constructor(e, t, r, i, s, o, a) {
    super(e, [], s, o), this.node = t, this.outerDeco = r, this.innerDeco = i, this.nodeDOM = a;
  }
  static create(e, t, r, i, s, o) {
    let a = s.nodeViews[t.type.name], l, d = a && a(t, s, () => {
      if (!l) return o;
      if (l.parent) return l.parent.posBeforeChild(l);
    }, r, i), u = d && d.dom, f = d && d.contentDOM;
    if (t.isText) {
      if (!u) u = document.createTextNode(t.text);
      else if (!Nt(u)) throw new RangeError("Text must be rendered as a DOM text node");
    } else u || ({ dom: u, contentDOM: f } = ui.renderSpec(document, t.type.spec.toDOM(t), null, t.attrs));
    !f && !t.isText && u.nodeName != "BR" && (u.hasAttribute("contenteditable") || (u.contentEditable = "false"), t.type.spec.draggable && (u.draggable = !0));
    let h = u;
    return u = yu(u, r, t), d ? l = new cm(e, t, r, i, u, f || null, h, d) : t.isText ? new Lo(e, t, r, i, u, h) : new zr(e, t, r, i, u, f || null, h);
  }
  parseRule(e) {
    if (this.node.type.spec.reparseInView) return null;
    let t = { node: this.node.type.name, attrs: this.node.attrs };
    if (this.node.type.whitespace == "pre" && (t.preserveWhitespace = "full"), !this.contentDOM)
      t.getContent = () => this.node.content;
    else if (!this.contentLost)
      t.contentElement = this.contentDOM;
    else {
      for (let r = this.children.length - 1; r >= 0; r--) {
        let i = this.children[r];
        if (this.dom.contains(i.dom.parentNode)) {
          t.contentElement = i.dom.parentNode;
          break;
        }
      }
      if (!t.contentElement) {
        let r = e && e.find((i) => ee(i) && e.indexOf(i.parentNode) < 0 && this.dom.contains(i));
        r ? t.contentElement = r : t.getContent = () => N.empty;
      }
    }
    return t;
  }
  matchesNode(e, t, r) {
    return this.dirty == Bn && e.eq(this.node) && xo(t, this.outerDeco) && r.eq(this.innerDeco);
  }
  get size() {
    return this.node.nodeSize;
  }
  get border() {
    return this.node.isLeaf ? 0 : 1;
  }
  updateChildren(e, t) {
    let r = this.node.inlineContent, i = t, s = e.composing ? this.localCompositionInfo(e, t) : null, o = s && s.pos > -1 ? s : null, a = s && s.pos < 0, l = new um(this, o && o.node, e), d = this.node.inlineContent, u = d && this.node.isBlock;
    pm(this.node, this.innerDeco, (f, h, p) => {
      f.spec.marks ? l.syncToMarks(f.spec.marks, r, e, h) : f.type.side >= 0 && !p && l.syncToMarks(h == this.node.childCount ? Ue.none : this.node.child(h).marks, r, e, h), l.placeWidget(f, e, i);
    }, (f, h, p, m) => {
      l.syncToMarks(f.marks, r, e, m), u && f.isAtom && !f.isText && l.addHackNode("IMG", l.top);
      let v;
      l.findNodeMatch(f, h, p, m) || a && e.state.selection.from > i && e.state.selection.to < i + f.nodeSize && (v = l.findIndexWithChild(s.node)) > -1 && l.updateNodeAt(f, h, p, v, e) || l.updateNextNode(f, h, p, e, m, i) || l.addNode(f, h, p, e, i), i += f.nodeSize, d && (u = f.isAtom && !f.isText);
    }), l.syncToMarks([], r, e, 0), this.node.isTextblock && l.addTextblockHacks(), l.destroyRest(), (l.changed || this.dirty == Xr) && (o && this.protectLocalComposition(e, o), mu(this.contentDOM, this.children, e), Pi && mm(this.dom));
  }
  localCompositionInfo(e, t) {
    let { from: r, to: i } = e.state.selection;
    if (!(e.state.selection instanceof oe) || r < t || i > t + this.node.content.size) return null;
    let s = e.input.compositionNode;
    if (!s || !this.dom.contains(s.parentNode)) return null;
    if (this.node.inlineContent) {
      let o = s.nodeValue, a = gm(this.node.content, o, r - t, i - t);
      return a < 0 ? null : { node: s, pos: a, text: o };
    } else
      return { node: s, pos: -1, text: "" };
  }
  protectLocalComposition(e, { node: t, pos: r, text: i }) {
    if (this.getDesc(t)) return;
    let s = t;
    for (; s.parentNode != this.contentDOM; s = s.parentNode) {
      for (; s.previousSibling; ) s.parentNode.removeChild(s.previousSibling);
      for (; s.nextSibling; ) s.parentNode.removeChild(s.nextSibling);
      s.pmViewDesc && (s.pmViewDesc = void 0);
    }
    let o = new lm(this, s, t, i);
    e.input.compositionNodes.push(o), this.children = Pa(this.children, r, r + i.length, e, o);
  }
  update(e, t, r, i) {
    return this.dirty == $n || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, t, r, i), !0);
  }
  updateInner(e, t, r, i) {
    this.updateOuterDeco(t), this.node = e, this.innerDeco = r, this.contentDOM && this.updateChildren(i, this.posAtStart), this.dirty = Bn;
  }
  updateOuterDeco(e) {
    if (xo(e, this.outerDeco)) return;
    let t = !ee(this.nodeDOM), r = this.dom;
    this.dom = gu(this.dom, this.nodeDOM, Ra(this.outerDeco, this.node, t), Ra(e, this.node, t)), this.dom != r && (r.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
  }
  selectNode() {
    ee(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
  }
  deselectNode() {
    ee(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
  }
  get domAtom() {
    return this.node.isAtom;
  }
}
function yc(n, e, t, r, i) {
  yu(r, e, n);
  let s = new zr(void 0, n, e, t, r, r, r);
  return s.contentDOM && s.updateChildren(i, 0), s;
}
class Lo extends zr {
  constructor(e, t, r, i, s, o) {
    super(e, t, r, i, s, null, o);
  }
  parseRule() {
    let e = this.nodeDOM.parentNode;
    for (; e && e != this.dom && !e.pmIsDeco; ) e = e.parentNode;
    return { skip: e || !0 };
  }
  update(e, t, r, i) {
    return this.dirty == $n || this.dirty != Bn && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(t), (this.dirty != Bn || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, i.trackWrites == this.nodeDOM && (i.trackWrites = null)), this.node = e, this.dirty = Bn, !0);
  }
  inParent() {
    let e = this.parent.contentDOM;
    for (let t = this.nodeDOM; t; t = t.parentNode) if (t == e) return !0;
    return !1;
  }
  domFromPos(e) {
    return { node: this.nodeDOM, offset: e };
  }
  localPosFromDOM(e, t, r) {
    return e == this.nodeDOM ? this.posAtStart + Math.min(t, this.node.text.length) : super.localPosFromDOM(e, t, r);
  }
  ignoreMutation(e) {
    return e.type != "characterData" && e.type != "selection";
  }
  slice(e, t, r) {
    let i = this.node.cut(e, t), s = document.createTextNode(i.text);
    return new Lo(this.parent, i, this.outerDeco, this.innerDeco, s, s);
  }
  markDirty(e, t) {
    super.markDirty(e, t), this.dom != this.nodeDOM && (e == 0 || t == this.nodeDOM.nodeValue.length) && (this.dirty = $n);
  }
  get domAtom() {
    return !1;
  }
  isText(e) {
    return this.node.text == e;
  }
}
class pu extends _s {
  parseRule() {
    return { ignore: !0 };
  }
  matchesHack(e) {
    return this.dirty == Bn && this.dom.nodeName == e;
  }
  get domAtom() {
    return !0;
  }
  get ignoreForCoords() {
    return this.dom.nodeName == "IMG";
  }
}
class cm extends zr {
  constructor(e, t, r, i, s, o, a, l) {
    super(e, t, r, i, s, o, a), this.spec = l;
  }
  update(e, t, r, i) {
    if (this.dirty == $n) return !1;
    if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
      let s = this.spec.update(e, t, r);
      return s && this.updateInner(e, t, r, i), s;
    } else return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, t, r, i);
  }
  selectNode() {
    this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
  }
  deselectNode() {
    this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
  }
  setSelection(e, t, r, i) {
    this.spec.setSelection ? this.spec.setSelection(e, t, r.root) : super.setSelection(e, t, r, i);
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
function mu(n, e, t) {
  let r = n.firstChild, i = !1;
  for (let s = 0; s < e.length; s++) {
    let o = e[s], a = o.dom;
    if (a.parentNode == n) {
      for (; a != r; )
        r = vc(r), i = !0;
      r = r.nextSibling;
    } else
      i = !0, n.insertBefore(a, r);
    if (o instanceof Br) {
      let l = r ? r.previousSibling : n.lastChild;
      mu(o.contentDOM, o.children, t), r = l ? l.nextSibling : n.firstChild;
    }
  }
  for (; r; )
    r = vc(r), i = !0;
  i && t.trackWrites == n && (t.trackWrites = null);
}
const gs = function(n) {
  n && (this.nodeName = n);
};
gs.prototype = /* @__PURE__ */ Object.create(null);
const Qr = [new gs()];
function Ra(n, e, t) {
  if (n.length == 0) return Qr;
  let r = t ? Qr[0] : new gs(), i = [r];
  for (let s = 0; s < n.length; s++) {
    let o = n[s].type.attrs;
    if (o) {
      o.nodeName && i.push(r = new gs(o.nodeName));
      for (let a in o) {
        let l = o[a];
        l != null && (t && i.length == 1 && i.push(r = new gs(e.isInline ? "span" : "div")), a == "class" ? r.class = (r.class ? r.class + " " : "") + l : a == "style" ? r.style = (r.style ? r.style + ";" : "") + l : a != "nodeName" && (r[a] = l));
      }
    }
  }
  return i;
}
function gu(n, e, t, r) {
  if (t == Qr && r == Qr) return e;
  let i = e;
  for (let s = 0; s < r.length; s++) {
    let o = r[s], a = t[s];
    if (s) {
      let l;
      a && a.nodeName == o.nodeName && i != n && (l = i.parentNode) && l.nodeName.toLowerCase() == o.nodeName || (l = document.createElement(o.nodeName), l.pmIsDeco = !0, l.appendChild(i), a = Qr[0]), i = l;
    }
    dm(i, a || Qr[0], o);
  }
  return i;
}
function dm(n, e, t) {
  for (let r in e) r != "class" && r != "style" && r != "nodeName" && !(r in t) && n.removeAttribute(r);
  for (let r in t) r != "class" && r != "style" && r != "nodeName" && t[r] != e[r] && n.setAttribute(r, t[r]);
  if (e.class != t.class) {
    let r = e.class ? e.class.split(" ").filter(Boolean) : [], i = t.class ? t.class.split(" ").filter(Boolean) : [];
    for (let s = 0; s < r.length; s++) i.indexOf(r[s]) == -1 && n.classList.remove(r[s]);
    for (let s = 0; s < i.length; s++) r.indexOf(i[s]) == -1 && n.classList.add(i[s]);
    n.classList.length == 0 && n.removeAttribute("class");
  }
  if (e.style != t.style) {
    if (e.style) {
      let r = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, i;
      for (; i = r.exec(e.style); ) n.style.removeProperty(i[1]);
    }
    t.style && (n.style.cssText += t.style);
  }
}
function yu(n, e, t) {
  return gu(n, n, Qr, Ra(e, t, !ee(n)));
}
function xo(n, e) {
  if (n.length != e.length) return !1;
  for (let t = 0; t < n.length; t++) if (!n[t].type.eq(e[t].type)) return !1;
  return !0;
}
function vc(n) {
  let e = n.nextSibling;
  return n.parentNode.removeChild(n), e;
}
class um {
  constructor(e, t, r) {
    this.lock = t, this.view = r, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = fm(e.node.content, e);
  }
  destroyBetween(e, t) {
    if (e != t) {
      for (let r = e; r < t; r++) this.top.children[r].destroy();
      this.top.children.splice(e, t - e), this.changed = !0;
    }
  }
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  syncToMarks(e, t, r, i) {
    let s = 0, o = this.stack.length >> 1, a = Math.min(o, e.length);
    for (; s < a && (s == o - 1 ? this.top : this.stack[s + 1 << 1]).matchesMark(e[s]) && e[s].type.spec.spanning !== !1; ) s++;
    for (; s < o; )
      this.destroyRest(), this.top.dirty = Bn, this.index = this.stack.pop(), this.top = this.stack.pop(), o--;
    for (; o < e.length; ) {
      this.stack.push(this.top, this.index + 1);
      let l = -1, d = this.top.children.length;
      i < this.preMatch.index && (d = Math.min(this.index + 3, d));
      for (let u = this.index; u < d; u++) {
        let f = this.top.children[u];
        if (f.matchesMark(e[o]) && !this.isLocked(f.dom)) {
          l = u;
          break;
        }
      }
      if (l < 0 && this.index < this.top.children.length) {
        let u = this.top.children[this.index];
        u instanceof Br && u.dirty != $n && u.mark.type == e[o].type && u.spec.update && !this.isLocked(u.dom) && u.spec.update(e[o]) && (u.mark = e[o], l = this.index, this.changed = !0);
      }
      if (l > -1)
        l > this.index && (this.changed = !0, this.destroyBetween(this.index, l)), this.top = this.top.children[this.index];
      else {
        let u = Br.create(this.top, e[o], t, r);
        this.top.children.splice(this.index, 0, u), this.top = u, this.changed = !0;
      }
      this.index = 0, o++;
    }
  }
  findNodeMatch(e, t, r, i) {
    let s = -1, o;
    if (i >= this.preMatch.index && (o = this.preMatch.matches[i - this.preMatch.index]).parent == this.top && o.matchesNode(e, t, r))
      s = this.top.children.indexOf(o, this.index);
    else
      for (let a = this.index, l = Math.min(this.top.children.length, a + 5); a < l; a++) {
        let d = this.top.children[a];
        if (d.matchesNode(e, t, r) && !this.preMatch.matched.has(d)) {
          s = a;
          break;
        }
      }
    return s < 0 ? !1 : (this.destroyBetween(this.index, s), this.index++, !0);
  }
  updateNodeAt(e, t, r, i, s) {
    let o = this.top.children[i];
    return o.dirty == $n && o.dom == o.contentDOM && (o.dirty = Xr), o.update(e, t, r, s) ? (this.destroyBetween(this.index, i), this.index++, !0) : !1;
  }
  findIndexWithChild(e) {
    for (; ; ) {
      let t = e.parentNode;
      if (!t) return -1;
      if (t == this.top.contentDOM) {
        let r = e.pmViewDesc;
        if (r) {
          for (let i = this.index; i < this.top.children.length; i++)
            if (this.top.children[i] == r) return i;
        }
        return -1;
      }
      e = t;
    }
  }
  updateNextNode(e, t, r, i, s, o) {
    for (let a = this.index; a < this.top.children.length; a++) {
      let l = this.top.children[a];
      if (l instanceof zr) {
        let d = this.preMatch.matched.get(l);
        if (d != null && d != s) return !1;
        let u = l.dom, f, h = this.isLocked(u) && !(e.isText && l.node && l.node.isText && l.nodeDOM.nodeValue == e.text && l.dirty != $n && xo(t, l.outerDeco));
        if (!h && l.update(e, t, r, i))
          return this.destroyBetween(this.index, a), l.dom != u && (this.changed = !0), this.index++, !0;
        if (!h && (f = this.recreateWrapper(l, e, t, r, i, o)))
          return this.destroyBetween(this.index, a), this.top.children[this.index] = f, f.contentDOM && (f.dirty = Xr, f.updateChildren(i, o + 1), f.dirty = Bn), this.changed = !0, this.index++, !0;
        break;
      }
    }
    return !1;
  }
  recreateWrapper(e, t, r, i, s, o) {
    if (e.dirty || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !xo(r, e.outerDeco) || !i.eq(e.innerDeco)) return null;
    let a = zr.create(this.top, t, r, i, s, o);
    if (a.contentDOM) {
      a.children = e.children, e.children = [];
      for (let l of a.children) l.parent = a;
    }
    return e.destroy(), a;
  }
  addNode(e, t, r, i, s) {
    let o = zr.create(this.top, e, t, r, i, s);
    o.contentDOM && o.updateChildren(i, s + 1), this.top.children.splice(this.index++, 0, o), this.changed = !0;
  }
  placeWidget(e, t, r) {
    let i = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (i && i.matchesWidget(e) && (e == i.widget || !i.widget.type.toDOM.parentNode))
      this.index++;
    else {
      let s = new hu(this.top, e, t, r);
      this.top.children.splice(this.index++, 0, s), this.changed = !0;
    }
  }
  addTextblockHacks() {
    let e = this.top.children[this.index - 1], t = this.top;
    for (; e instanceof Br; )
      t = e, e = t.children[t.children.length - 1];
    (!e || !(e instanceof Lo) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((Qt || qt) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", t), this.addHackNode("BR", this.top));
  }
  addHackNode(e, t) {
    if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e))
      this.index++;
    else {
      let r = document.createElement(e);
      e == "IMG" && (r.className = "ProseMirror-separator", r.alt = ""), e == "BR" && (r.className = "ProseMirror-trailingBreak");
      let i = new pu(this.top, [], r, null);
      t != this.top ? t.children.push(i) : t.children.splice(this.index++, 0, i), this.changed = !0;
    }
  }
  isLocked(e) {
    return this.lock && (e == this.lock || ee(e) && e.contains(this.lock.parentNode));
  }
}
function fm(n, e) {
  let t = e, r = t.children.length, i = n.childCount, s = /* @__PURE__ */ new Map(), o = [];
  e: for (; i > 0; ) {
    let a;
    for (; ; )
      if (r) {
        let d = t.children[r - 1];
        if (d instanceof Br)
          t = d, r = d.children.length;
        else {
          a = d, r--;
          break;
        }
      } else {
        if (t == e)
          break e;
        r = t.parent.children.indexOf(t), t = t.parent;
      }
    let l = a.node;
    if (l) {
      if (l != n.child(i - 1)) break;
      --i, s.set(a, i), o.push(a);
    }
  }
  return { index: i, matched: s, matches: o.reverse() };
}
function hm(n, e) {
  return n.type.side - e.type.side;
}
function pm(n, e, t, r) {
  let i = e.locals(n), s = 0;
  if (i.length == 0) {
    for (let d = 0; d < n.childCount; d++) {
      let u = n.child(d);
      r(u, i, e.forChild(s, u), d), s += u.nodeSize;
    }
    return;
  }
  let o = 0, a = [], l = null;
  for (let d = 0; ; ) {
    let u, f;
    for (; o < i.length && i[o].to == s; ) {
      let k = i[o++];
      k.widget && (u ? (f || (f = [u])).push(k) : u = k);
    }
    if (u)
      if (f) {
        f.sort(hm);
        for (let k = 0; k < f.length; k++) t(f[k], d, !!l);
      } else
        t(u, d, !!l);
    let h, p;
    if (l)
      p = -1, h = l, l = null;
    else if (d < n.childCount)
      p = d, h = n.child(d++);
    else
      break;
    for (let k = 0; k < a.length; k++) a[k].to <= s && a.splice(k--, 1);
    for (; o < i.length && i[o].from <= s && i[o].to > s; ) a.push(i[o++]);
    let m = s + h.nodeSize;
    if (h.isText) {
      let k = m;
      o < i.length && i[o].from < k && (k = i[o].from);
      for (let w = 0; w < a.length; w++) a[w].to < k && (k = a[w].to);
      k < m && (l = h.cut(k - s), h = h.cut(0, k - s), m = k, p = -1);
    } else
      for (; o < i.length && i[o].to < m; ) o++;
    let v = h.isInline && !h.isLeaf ? a.filter((k) => !k.inline) : a.slice();
    r(h, v, e.forChild(s, h), p), s = m;
  }
}
function mm(n) {
  if (n.nodeName == "UL" || n.nodeName == "OL") {
    let e = n.style.cssText;
    n.style.cssText = e + "; list-style: square !important", window.getComputedStyle(n).listStyle, n.style.cssText = e;
  }
}
function gm(n, e, t, r) {
  for (let i = 0, s = 0; i < n.childCount && s <= r; ) {
    let o = n.child(i++), a = s;
    if (s += o.nodeSize, !o.isText) continue;
    let l = o.text;
    for (; i < n.childCount; ) {
      let d = n.child(i++);
      if (s += d.nodeSize, !d.isText) break;
      l += d.text;
    }
    if (s >= t) {
      if (s >= r && l.slice(r - e.length - a, r - a) == e) return r - e.length;
      let d = a < r ? l.lastIndexOf(e, r - a - 1) : -1;
      if (d >= 0 && d + e.length + a >= t) return a + d;
      if (t == r && l.length >= r + e.length - a && l.slice(r - a, r - a + e.length) == e) return r;
    }
  }
  return -1;
}
function Pa(n, e, t, r, i) {
  let s = [];
  for (let o = 0, a = 0; o < n.length; o++) {
    let l = n[o], d = a, u = a += l.size;
    d >= t || u <= e ? s.push(l) : (d < e && s.push(l.slice(0, e - d, r)), i && (s.push(i), i = void 0), u > t && s.push(l.slice(t - d, l.size, r)));
  }
  return s;
}
function nl(n, e = null) {
  let t = n.domSelectionRange(), r = n.state.doc;
  if (!t.focusNode) return null;
  let i = n.docView.nearestDesc(t.focusNode), s = i && i.size == 0, o = n.docView.posFromDOM(t.focusNode, t.focusOffset, 1);
  if (o < 0) return null;
  let a = r.resolve(o), l, d;
  if (Bo(t)) {
    for (l = o; i && !i.node; ) i = i.parent;
    if (i && i.node.isAtom && re.isSelectable(i.node) && i.parent && !(i.node.isInline && Wp(t.focusNode, t.focusOffset, i.dom))) {
      let f = i.posBefore;
      d = new re(o == f ? a : r.resolve(f));
    } else if (Mn && e == "key" && o > n.state.selection.to && ee(t.focusNode) && t.focusOffset == t.focusNode.childNodes.length && i && i.posAtStart > n.state.selection.to)
      for (let f = t.focusNode; ; f = f.parentNode) {
        if (getComputedStyle(f).overflow != "visible") {
          d = Se.findFrom(r.resolve(i.posAtStart), 1);
          break;
        }
        if (f == i.dom || f.nextSibling || !f.parentNode || !ee(f.parentNode)) break;
      }
  } else {
    if (t instanceof n.dom.ownerDocument.defaultView.Selection && t.rangeCount > 1) {
      let f = o, h = o;
      for (let p = 0; p < t.rangeCount; p++) {
        let m = t.getRangeAt(p);
        f = Math.min(f, n.docView.posFromDOM(m.startContainer, m.startOffset, 1)), h = Math.max(h, n.docView.posFromDOM(m.endContainer, m.endOffset, -1));
      }
      if (f < 0) return null;
      [l, o] = h == n.state.selection.anchor ? [h, f] : [f, h], a = r.resolve(o);
    } else
      l = n.docView.posFromDOM(t.anchorNode, t.anchorOffset, 1);
    if (l < 0) return null;
  }
  let u = r.resolve(l);
  if (!d) {
    let f = e == "pointer" || n.state.selection.head < a.pos && !s ? 1 : -1;
    d = rl(n, u, a, f);
  }
  return d;
}
function vu(n) {
  return n.editable ? n.hasFocus() : ku(n) && document.activeElement && document.activeElement.contains(n.dom);
}
function mr(n, e = !1) {
  let t = n.state.selection;
  if (bu(n, t), !vu(n)) return;
  let r = n.input.mouseDown;
  if (!e && qt && r) {
    let i = n.domSelectionRange(), s = n.domObserver.currentSelection;
    if (i.anchorNode && s.anchorNode && li(i.anchorNode, i.anchorOffset, s.anchorNode, s.anchorOffset) && r.delaySelUpdate()) {
      n.domObserver.setCurSelection();
      return;
    }
  }
  if (n.domObserver.disconnectSelection(), n.cursorWrapper)
    vm(n);
  else {
    let { anchor: i, head: s } = t, o, a;
    bc && !(t instanceof oe) && (t.$from.parent.inlineContent || (o = kc(n, t.from)), !t.empty && !t.$from.parent.inlineContent && (a = kc(n, t.to))), n.docView.setSelection(i, s, n, e), bc && (o && wc(o), a && wc(a)), t.visible ? n.dom.classList.remove("ProseMirror-hideselection") : (n.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && ym(n));
  }
  n.domObserver.setCurSelection(), n.domObserver.connectSelection();
}
const bc = Qt || qt && su < 63;
function kc(n, e) {
  let { node: t, offset: r } = n.docView.domFromPos(e, 0), i = r < t.childNodes.length ? t.childNodes[r] : null, s = r ? t.childNodes[r - 1] : null;
  if (Qt && i && i.contentEditable == "false") return ha(i);
  if ((!i || i.contentEditable == "false") && (!s || s.contentEditable == "false")) {
    if (i) return ha(i);
    if (s) return ha(s);
  }
}
function ha(n) {
  return n.contentEditable = "true", Qt && n.draggable && (n.draggable = !1, n.wasDraggable = !0), n;
}
function wc(n) {
  n.contentEditable = "false", n.wasDraggable && (n.draggable = !0, n.wasDraggable = null);
}
function ym(n) {
  let e = n.dom.ownerDocument;
  e.removeEventListener("selectionchange", n.input.hideSelectionGuard);
  let t = n.domSelectionRange(), r = t.anchorNode, i = t.anchorOffset;
  e.addEventListener("selectionchange", n.input.hideSelectionGuard = () => {
    (t.anchorNode != r || t.anchorOffset != i) && (e.removeEventListener("selectionchange", n.input.hideSelectionGuard), setTimeout(() => {
      (!vu(n) || n.state.selection.visible) && n.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function vm(n) {
  let e = n.domSelection();
  if (!e) return;
  let t = n.cursorWrapper.dom, r = t.nodeName == "IMG";
  r ? e.collapse(t.parentNode, Wt(t) + 1) : e.collapse(t, 0), !r && !n.state.selection.visible && vn && Pr <= 11 && (t.disabled = !0, t.disabled = !1);
}
function bu(n, e) {
  if (e instanceof re) {
    let t = n.docView.descAt(e.from);
    t != n.lastSelectedViewDesc && (xc(n), t && t.selectNode(), n.lastSelectedViewDesc = t);
  } else
    xc(n);
}
function xc(n) {
  n.lastSelectedViewDesc && (n.lastSelectedViewDesc.parent && n.lastSelectedViewDesc.deselectNode(), n.lastSelectedViewDesc = void 0);
}
function rl(n, e, t, r) {
  return n.someProp("createSelectionBetween", (i) => i(n, e, t)) || oe.between(e, t, r);
}
function Sc(n) {
  return n.editable && !n.hasFocus() ? !1 : ku(n);
}
function ku(n) {
  let e = n.domSelectionRange();
  if (!e.anchorNode) return !1;
  try {
    return ci(n.dom, e.anchorNode) && (n.editable || ci(n.dom, e.focusNode));
  } catch {
    return !1;
  }
}
function bm(n) {
  let e = n.docView.domFromPos(n.state.selection.anchor, 0), t = n.domSelectionRange();
  return li(e.node, e.offset, t.anchorNode, t.anchorOffset);
}
function Ba(n, e) {
  let { $anchor: t, $head: r } = n.selection, i = e > 0 ? t.max(r) : t.min(r), s = i.parent.inlineContent ? i.depth ? n.doc.resolve(e > 0 ? i.after() : i.before()) : null : i;
  return s && Se.findFrom(s, e);
}
function Or(n, e) {
  return n.dispatch(n.state.tr.setSelection(e).scrollIntoView()), !0;
}
function Cc(n, e, t) {
  let r = n.state.selection;
  if (r instanceof oe)
    if (t.indexOf("s") > -1) {
      let { $head: i } = r, s = i.textOffset ? null : e < 0 ? i.nodeBefore : i.nodeAfter;
      if (!s || s.isText || !s.isLeaf) return !1;
      let o = n.state.doc.resolve(i.pos + s.nodeSize * (e < 0 ? -1 : 1));
      return Or(n, new oe(r.$anchor, o));
    } else if (r.empty) {
      if (n.endOfTextblock(e > 0 ? "forward" : "backward")) {
        let i = Ba(n.state, e);
        return i && i instanceof re ? Or(n, i) : !1;
      } else if (!Pn || t.indexOf("m") < 0) {
        let i = r.$head, s = i.textOffset ? null : e < 0 ? i.nodeBefore : i.nodeAfter, o;
        if (!s || s.isText) return !1;
        let a = e < 0 ? i.pos - s.nodeSize : i.pos;
        return s.isAtom || (o = n.docView.descAt(a)) && !o.contentDOM ? re.isSelectable(s) ? Or(n, new re(e < 0 ? n.state.doc.resolve(i.pos - s.nodeSize) : i)) : Or(n, new oe(n.state.doc.resolve(e < 0 ? a : a + s.nodeSize))) : !1;
      }
    } else return !1;
  else {
    if (r instanceof re && r.node.isInline)
      return Or(n, new oe(e > 0 ? r.$to : r.$from));
    {
      let i = Ba(n.state, e);
      return i ? Or(n, i) : !1;
    }
  }
}
function ys(n, e) {
  let t = n.pmViewDesc;
  return t ? t.size == 0 && (e < 0 || n.nextSibling || n.nodeName != "BR") : ee(n) && n.contentEditable == "false";
}
function Si(n, e) {
  return e < 0 ? km(n) : wm(n);
}
function km(n) {
  let e = n.domSelectionRange(), t = e.focusNode, r = e.focusOffset;
  if (!t) return;
  let i, s, o = !1;
  for (Mn && ee(t) && r < Xt(t) && ys(t.childNodes[r], -1) && (o = !0); ; )
    if (r > 0) {
      if (!ee(t)) break;
      let a = t.childNodes[r - 1];
      if (ys(a, -1))
        i = t, s = --r;
      else if (Nt(a))
        t = a, r = t.nodeValue.length;
      else
        break;
    } else {
      if (wu(t))
        break;
      {
        let a = t.previousSibling;
        for (; a && ys(a, -1); )
          i = t.parentNode, s = Wt(a), a = a.previousSibling;
        if (a)
          t = a, r = Xt(t);
        else {
          if (t = t.parentNode, t == n.dom) break;
          r = 0;
        }
      }
    }
  o ? za(n, t, r) : i && za(n, i, s);
}
function wm(n) {
  let e = n.domSelectionRange(), t = e.focusNode, r = e.focusOffset;
  if (!t) return;
  let i = Xt(t), s, o;
  for (; ; )
    if (r < i) {
      if (!ee(t)) break;
      let a = t.childNodes[r];
      if (ys(a, 1))
        s = t, o = ++r;
      else
        break;
    } else {
      if (wu(t))
        break;
      {
        let a = t.nextSibling;
        for (; a && ys(a, 1); )
          s = a.parentNode, o = Wt(a) + 1, a = a.nextSibling;
        if (a)
          t = a, r = 0, i = Xt(t);
        else {
          if (t = t.parentNode, t == n.dom) break;
          r = i = 0;
        }
      }
    }
  s && za(n, s, o);
}
function wu(n) {
  let e = n.pmViewDesc;
  return e && e.node && e.node.isBlock;
}
function xm(n, e) {
  for (; n && e == n.childNodes.length && !Ds(n); )
    e = Wt(n) + 1, n = n.parentNode;
  for (; n && e < n.childNodes.length; ) {
    let t = n.childNodes[e];
    if (Nt(t)) return t;
    if (ee(t) && t.contentEditable == "false") break;
    n = t, e = 0;
  }
}
function Sm(n, e) {
  for (; n && !e && !Ds(n); )
    e = Wt(n), n = n.parentNode;
  for (; n && e; ) {
    let t = n.childNodes[e - 1];
    if (Nt(t)) return t;
    if (ee(t) && t.contentEditable == "false") break;
    n = t, e = n.childNodes.length;
  }
}
function za(n, e, t) {
  if (!Nt(e)) {
    let o, a;
    (a = xm(e, t)) ? (e = a, t = 0) : (o = Sm(e, t)) && (e = o, t = o.nodeValue.length);
  }
  let r = n.domSelection(), i = n.domSelectionRange();
  if (!r) return;
  Bo(i) ? r.collapse(e, t) : r.extend && (r.collapse(i.anchorNode, i.anchorOffset), r.extend(e, t)), n.domObserver.setCurSelection();
  let { state: s } = n;
  setTimeout(() => {
    n.state == s && mr(n);
  }, 50);
}
function Mc(n, e) {
  let t = n.state.doc.resolve(e);
  if (!(qt || ou) && t.parent.inlineContent) {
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
  let r = n.dom;
  for (let s = t.depth; s > 0; s--) if (t.node(s).isBlock) {
    r = n.nodeDOM(t.before(s)) || r;
    break;
  }
  return getComputedStyle(r).direction == "rtl" ? "rtl" : "ltr";
}
function Ec(n, e, t) {
  let r = n.state.selection;
  if (r instanceof oe && !r.empty || t.indexOf("s") > -1 || Pn && t.indexOf("m") > -1) return !1;
  let { $from: i, $to: s } = r;
  if (!i.parent.inlineContent || n.endOfTextblock(e < 0 ? "up" : "down")) {
    let o = Ba(n.state, e);
    if (o && o instanceof re) return Or(n, o);
  }
  if (!i.parent.inlineContent) {
    let o = e < 0 ? i : s, a = r instanceof Cn ? Se.near(o, e) : Se.findFrom(o, e);
    return a ? Or(n, a) : !1;
  }
  return !1;
}
function Nc(n, e) {
  if (!(n.state.selection instanceof oe)) return !0;
  let { $head: t, $anchor: r, empty: i } = n.state.selection;
  if (!t.sameParent(r)) return !0;
  if (!i) return !1;
  if (n.endOfTextblock(e > 0 ? "forward" : "backward")) return !0;
  let s = !t.textOffset && (e < 0 ? t.nodeBefore : t.nodeAfter);
  if (s && !s.isText) {
    let o = n.state.tr;
    return e < 0 ? o.delete(t.pos - s.nodeSize, t.pos) : o.delete(t.pos, t.pos + s.nodeSize), n.dispatch(o), !0;
  }
  return !1;
}
function Tc(n, e, t) {
  n.domObserver.stop(), e.contentEditable = t, n.domObserver.start();
}
function Cm(n) {
  if (!Qt || n.state.selection.$head.parentOffset > 0) return !1;
  let { focusNode: e, focusOffset: t } = n.domSelectionRange();
  if (e && ee(e) && t == 0 && e.firstChild && ee(e.firstChild) && e.firstChild.contentEditable == "false") {
    let r = e.firstChild;
    Tc(n, r, "true"), setTimeout(() => Tc(n, r, "false"), 20);
  }
  return !1;
}
function Mm(n) {
  let e = "";
  return n.ctrlKey && (e += "c"), n.metaKey && (e += "m"), n.altKey && (e += "a"), n.shiftKey && (e += "s"), e;
}
function Em(n, e) {
  let t = e.keyCode, r = Mm(e);
  if (t == 8 || Pn && t == 72 && r == "c")
    return Nc(n, -1) || Si(n, -1);
  if (t == 46 && !e.shiftKey || Pn && t == 68 && r == "c")
    return Nc(n, 1) || Si(n, 1);
  if (t == 13 || t == 27)
    return !0;
  if (t == 37 || Pn && t == 66 && r == "c") {
    let i = t == 37 ? Mc(n, n.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return Cc(n, i, r) || Si(n, i);
  } else if (t == 39 || Pn && t == 70 && r == "c") {
    let i = t == 39 ? Mc(n, n.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return Cc(n, i, r) || Si(n, i);
  } else {
    if (t == 38 || Pn && t == 80 && r == "c")
      return Ec(n, -1, r) || Si(n, -1);
    if (t == 40 || Pn && t == 78 && r == "c")
      return Cm(n) || Ec(n, 1, r) || Si(n, 1);
    if (r == (Pn ? "m" : "c") && (t == 66 || t == 73 || t == 89 || t == 90))
      return !0;
  }
  return !1;
}
function il(n, e) {
  n.someProp("transformCopied", (p) => {
    e = p(e, n);
  });
  let t = [], { content: r, openStart: i, openEnd: s } = e;
  for (; i > 1 && s > 1 && r.childCount == 1 && r.firstChild.childCount == 1; ) {
    i--, s--;
    let p = r.firstChild;
    t.push(p.type.name, p.attrs != p.type.defaultAttrs ? p.attrs : null), r = p.content;
  }
  let o = n.someProp("clipboardSerializer") || ui.fromSchema(n.state.schema), a = Nu(), l = a.createElement("div");
  l.appendChild(o.serializeFragment(r, { document: a }));
  let d = l.firstChild, u, f = 0;
  for (; d && ee(d) && (u = Eu[d.nodeName.toLowerCase()]); ) {
    for (let p = u.length - 1; p >= 0; p--) {
      let m = a.createElement(u[p]);
      for (; l.firstChild; ) m.appendChild(l.firstChild);
      l.appendChild(m), f++;
    }
    d = l.firstChild;
  }
  d && ee(d) && d.setAttribute("data-pm-slice", `${i} ${s}${f ? ` -${f}` : ""} ${JSON.stringify(t)}`);
  let h = n.someProp("clipboardTextSerializer", (p) => p(e, n)) || e.content.textBetween(0, e.content.size, `

`);
  return { dom: l, text: h, slice: e };
}
function xu(n, e, t, r, i) {
  let s = i.parent.type.spec.code, o, a;
  if (!t && !e) return null;
  let l = !!e && (r || s || !t);
  if (l) {
    if (n.someProp("transformPastedText", (h) => {
      e = h(e, s || r, n);
    }), s)
      return a = new V(N.from(n.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), n.someProp("transformPasted", (h) => {
        a = h(a, n, !0);
      }), a;
    let f = n.someProp("clipboardTextParser", (h) => h(e, i, r, n));
    if (f)
      a = f;
    else {
      let h = i.marks(), { schema: p } = n.state, m = ui.fromSchema(p);
      o = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach((v) => {
        let k = o.appendChild(document.createElement("p"));
        v && k.appendChild(m.serializeNode(p.text(v, h)));
      });
    }
  } else
    n.someProp("transformPastedHTML", (f) => {
      t = f(t, n);
    }), o = Am(t), zo && Dm(o);
  let d = o && o.querySelector("[data-pm-slice]"), u = d && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(d.getAttribute("data-pm-slice") || "");
  if (u && u[3]) for (let f = +u[3]; f > 0; f--) {
    let h = o.firstChild;
    for (; h && !ee(h); ) h = h.nextSibling;
    if (!h) break;
    o = h;
  }
  if (a || (a = (n.someProp("clipboardParser") || n.someProp("domParser") || Rr.fromSchema(n.state.schema)).parseSlice(o, { preserveWhitespace: !!(l || u), context: i, ruleFromNode(h) {
    return h.nodeName == "BR" && !h.nextSibling && h.parentNode && !Nm.test(h.parentNode.nodeName) ? { ignore: !0 } : null;
  } })), u)
    a = _m(Oc(a, +u[1], +u[2]), u[4]);
  else if (a = V.maxOpen(Tm(a.content, i), !0), a.openStart || a.openEnd) {
    let f = 0, h = 0;
    for (let p = a.content.firstChild; f < a.openStart && !p.type.spec.isolating; f++, p = p.firstChild)
      ;
    for (let p = a.content.lastChild; h < a.openEnd && !p.type.spec.isolating; h++, p = p.lastChild)
      ;
    a = Oc(a, f, h);
  }
  return n.someProp("transformPasted", (f) => {
    a = f(a, n, l);
  }), a;
}
const Nm = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function Tm(n, e) {
  if (n.childCount < 2) return n;
  for (let t = e.depth; t >= 0; t--) {
    let i = e.node(t).contentMatchAt(e.index(t)), s, o = [];
    if (n.forEach((a) => {
      if (!o) return;
      let l = i.findWrapping(a.type), d;
      if (!l) return o = null;
      if (d = o.length && s.length && Cu(l, s, a, o[o.length - 1], 0))
        o[o.length - 1] = d;
      else {
        o.length && (o[o.length - 1] = Mu(o[o.length - 1], s.length));
        let u = Su(a, l);
        o.push(u), i = i.matchType(u.type), s = l;
      }
    }), o) return N.from(o);
  }
  return n;
}
function Su(n, e, t = 0) {
  for (let r = e.length - 1; r >= t; r--) n = e[r].create(null, N.from(n));
  return n;
}
function Cu(n, e, t, r, i) {
  if (i < n.length && i < e.length && n[i] == e[i]) {
    let s = Cu(n, e, t, r.lastChild, i + 1);
    if (s) return r.copy(r.content.replaceChild(r.childCount - 1, s));
    if (r.contentMatchAt(r.childCount).matchType(i == n.length - 1 ? t.type : n[i + 1])) return r.copy(r.content.append(N.from(Su(t, n, i + 1))));
  }
}
function Mu(n, e) {
  if (e == 0) return n;
  let t = n.content.replaceChild(n.childCount - 1, Mu(n.lastChild, e - 1)), r = n.contentMatchAt(n.childCount).fillBefore(N.empty, !0);
  return n.copy(t.append(r));
}
function La(n, e, t, r, i, s) {
  let o = e < 0 ? n.firstChild : n.lastChild, a = o.content;
  return n.childCount > 1 && (s = 0), i < r - 1 && (a = La(a, e, t, r, i + 1, s)), i >= t && (a = e < 0 ? o.contentMatchAt(0).fillBefore(a, s <= i).append(a) : a.append(o.contentMatchAt(o.childCount).fillBefore(N.empty, !0))), n.replaceChild(e < 0 ? 0 : n.childCount - 1, o.copy(a));
}
function Oc(n, e, t) {
  return e < n.openStart && (n = new V(La(n.content, -1, e, n.openStart, 0, n.openEnd), e, n.openEnd)), t < n.openEnd && (n = new V(La(n.content, 1, t, n.openEnd, 0, 0), n.openStart, t)), n;
}
const Eu = { thead: ["table"], tbody: ["table"], tfoot: ["table"], caption: ["table"], colgroup: ["table"], col: ["table", "colgroup"], tr: ["table", "tbody"], td: ["table", "tbody", "tr"], th: ["table", "tbody", "tr"] };
function Nu() {
  return document.implementation.createHTMLDocument("title");
}
let rs = null;
function Om(n) {
  let e = window.trustedTypes;
  if (!e) return n;
  if (!rs) {
    if (rs = e.defaultPolicy) try {
      return rs.createHTML(n);
    } catch {
    }
    rs = e.createPolicy("ProseMirrorClipboard", { createHTML: (t) => t });
  }
  return rs.createHTML(n);
}
function Am(n) {
  let e = /^(\s*<meta [^>]*>)*/.exec(n);
  e && (n = n.slice(e[0].length));
  let t = Nu(), r = t.body, i = /<([a-z][^>\s]+)/i.exec(n), s;
  if ((s = i && Eu[i[1].toLowerCase()]) && (n = s.map((o) => "<" + o + ">").join("") + n + s.map((o) => "</" + o + ">").reverse().join("")), r.innerHTML = Om(n), s) for (let o = 0; o < s.length; o++) r = r.querySelector(s[o]) || r;
  for (let o = 0; o < t.styleSheets.length; o++) {
    let a = t.styleSheets[o];
    for (let l = 0; l < a.rules.length; l++) {
      let d = a.rules[l];
      if (d instanceof CSSStyleRule) {
        let u = r.querySelectorAll(d.selectorText);
        for (let f = 0; f < u.length; f++) u[f].style.cssText += d.style.cssText;
      }
    }
  }
  return r;
}
function Dm(n) {
  let e = n.querySelectorAll(qt ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    r.childNodes.length == 1 && r.textContent == " " && r.parentNode && r.parentNode.replaceChild(n.ownerDocument.createTextNode(" "), r);
  }
}
function _m(n, e) {
  if (!n.size) return n;
  let t = n.content.firstChild.type.schema, r;
  try {
    r = JSON.parse(e);
  } catch {
    return n;
  }
  let { content: i, openStart: s, openEnd: o } = n;
  for (let a = r.length - 2; a >= 0; a -= 2) {
    let l = t.nodes[r[a]];
    if (!l || l.hasRequiredAttrs()) break;
    try {
      i = N.from(l.create(r[a + 1], i));
    } catch {
      break;
    }
    s++, o++;
  }
  return new V(i, s, o);
}
const cn = {}, dn = {}, Im = { touchstart: !0, touchmove: !0 };
class Rm {
  constructor() {
    this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastKeyDispatched = !1, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
  }
}
function Pm(n) {
  for (let e in cn) {
    let t = cn[e];
    n.dom.addEventListener(e, n.input.eventHandlers[e] = (r) => {
      zm(n, r) && !sl(n, r) && (n.editable || !(r.type in dn)) && t(n, r);
    }, Im[e] ? { passive: !0 } : void 0);
  }
  Qt && n.dom.addEventListener("input", () => null), Fa(n);
}
function hr(n, e) {
  n.input.lastSelectionOrigin = e, n.input.lastSelectionTime = Date.now();
}
function Bm(n) {
  n.input.mouseDown && n.input.mouseDown.done(), n.domObserver.stop();
  for (let e in n.input.eventHandlers) n.dom.removeEventListener(e, n.input.eventHandlers[e]);
  clearTimeout(n.input.composingTimeout), clearTimeout(n.input.lastIOSEnterFallbackTimeout);
}
function Fa(n) {
  n.someProp("handleDOMEvents", (e) => {
    for (let t in e) n.input.eventHandlers[t] || n.dom.addEventListener(t, n.input.eventHandlers[t] = (r) => sl(n, r));
  });
}
function sl(n, e) {
  return n.someProp("handleDOMEvents", (t) => {
    let r = t[e.type];
    return r ? r(n, e) || e.defaultPrevented : !1;
  });
}
function zm(n, e) {
  if (!e.bubbles) return !0;
  if (e.defaultPrevented) return !1;
  for (let t = e.target; t != n.dom; t = t.parentNode) if (!t || t.nodeType == 11 || t.pmViewDesc && t.pmViewDesc.stopEvent(e)) return !1;
  return !0;
}
function Lm(n, e) {
  !sl(n, e) && cn[e.type] && (n.editable || !(e.type in dn)) && cn[e.type](n, e);
}
function Dr(n, e) {
  let { input: t } = n;
  return t.lastKeyDispatched || n.composing ? !1 : (t.lastKeyDispatched = !0, typeof e == "string" && (e = Up(e == "Backspace" ? 8 : 13, e)), n.someProp("handleKeyDown", (r) => r(n, e)));
}
dn.keydown = (n, e) => {
  let t = e;
  if (n.input.shiftKey = t.keyCode == 16 || t.shiftKey, !Du(n) && (n.input.lastKeyCode = t.keyCode, n.input.lastKeyCodeTime = Date.now(), n.input.lastKeyDispatched = !1, !(fr && qt && t.keyCode == 13)))
    if (t.keyCode != 229 && n.domObserver.forceFlush(), Pi && t.keyCode == 13 && !t.ctrlKey && !t.altKey && !t.metaKey) {
      let r = Date.now();
      n.input.lastIOSEnter = r, n.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
        n.input.lastIOSEnter == r && (Dr(n, "Enter"), n.input.lastIOSEnter = 0);
      }, 200);
    } else Dr(n, t) || Em(n, t) ? t.preventDefault() : hr(n, "key");
};
dn.keyup = (n, e) => {
  e.keyCode == 16 && (n.input.shiftKey = !1);
};
dn.keypress = (n, e) => {
  let t = e;
  if (Du(n) || !t.charCode || t.ctrlKey && !t.altKey || Pn && t.metaKey) return;
  if (n.someProp("handleKeyPress", (i) => i(n, t))) {
    t.preventDefault();
    return;
  }
  let r = n.state.selection;
  if (!(r instanceof oe) || !r.$from.sameParent(r.$to)) {
    let i = String.fromCharCode(t.charCode), s = () => n.state.tr.insertText(i).scrollIntoView();
    !/[\r\n]/.test(i) && !n.someProp("handleTextInput", (o) => o(n, r.$from.pos, r.$to.pos, i, s)) && n.dispatch(s()), t.preventDefault();
  }
};
function Is(n) {
  return { left: n.clientX, top: n.clientY };
}
function Fm(n, e) {
  let t = e.x - n.clientX, r = e.y - n.clientY;
  return t * t + r * r < 100;
}
function ol(n, e, t, r, i) {
  if (r == -1) return !1;
  let s = n.state.doc.resolve(r);
  for (let o = s.depth + 1; o > 0; o--)
    if (n.someProp(e, (a) => o > s.depth ? a(n, t, s.nodeAfter, s.before(o), i, !0) : a(n, t, s.node(o), s.before(o), i, !1))) return !0;
  return !1;
}
function Rs(n, e, t) {
  if (n.focused || n.focus(), n.state.selection.eq(e)) return;
  let r = n.state.tr.setSelection(e);
  r.setMeta("pointer", !0), n.dispatch(r);
}
function Vm(n, e) {
  if (e == -1) return !1;
  let t = n.state.doc.resolve(e), r = t.nodeAfter;
  return r && r.isAtom && re.isSelectable(r) ? (Rs(n, new re(t)), !0) : !1;
}
function jm(n, e) {
  if (e == -1) return !1;
  let t = n.state.selection, r, i;
  t instanceof re && (r = t.node);
  let s = n.state.doc.resolve(e);
  for (let o = s.depth + 1; o > 0; o--) {
    let a = o > s.depth ? s.nodeAfter : s.node(o);
    if (re.isSelectable(a)) {
      r && t.$from.depth > 0 && o >= t.$from.depth && s.before(t.$from.depth + 1) == t.$from.pos ? i = s.before(t.$from.depth) : i = s.before(o);
      break;
    }
  }
  return i != null ? (Rs(n, re.create(n.state.doc, i)), !0) : !1;
}
function Wm(n, e, t, r, i) {
  return ol(n, "handleClickOn", e, t, r) || n.someProp("handleClick", (s) => s(n, e, r)) || (i ? jm(n, t) : Vm(n, t));
}
function Um(n, e, t, r) {
  return ol(n, "handleDoubleClickOn", e, t, r) || n.someProp("handleDoubleClick", (i) => i(n, e, r));
}
function qm(n, e, t, r) {
  return ol(n, "handleTripleClickOn", e, t, r) || n.someProp("handleTripleClick", (i) => i(n, e, r)) || Km(n, t, r);
}
function Km(n, e, t) {
  if (t.button != 0) return !1;
  let r = Tu(n, e, !0), i = n.state.doc;
  return r ? (Rs(n, r), r instanceof oe && i.eq(n.state.doc) && (n.input.mouseDown = new Jm(n, r)), !0) : !1;
}
function Tu(n, e, t) {
  let r = n.state.doc;
  if (e == -1) return r.inlineContent ? oe.create(r, 0, r.content.size) : null;
  let i = r.resolve(e);
  for (let s = i.depth + 1; s > 0; s--) {
    let o = s > i.depth ? i.nodeAfter : i.node(s), a = i.before(s);
    if (o.inlineContent) return oe.create(r, a + 1, a + 1 + o.content.size);
    if (t && re.isSelectable(o)) return re.create(r, a);
  }
  return null;
}
function al(n) {
  return So(n);
}
const Ou = Pn ? "metaKey" : "ctrlKey";
cn.mousedown = (n, e) => {
  let t = e;
  n.input.shiftKey = t.shiftKey;
  let r = al(n), i = Date.now(), s = "singleClick";
  i - n.input.lastClick.time < 500 && Fm(t, n.input.lastClick) && !t[Ou] && n.input.lastClick.button == t.button && (n.input.lastClick.type == "singleClick" ? s = "doubleClick" : n.input.lastClick.type == "doubleClick" && (s = "tripleClick")), n.input.lastClick = { time: i, x: t.clientX, y: t.clientY, type: s, button: t.button }, n.input.mouseDown && n.input.mouseDown.done();
  let o = n.posAtCoords(Is(t));
  o && (s == "singleClick" ? n.input.mouseDown = new Hm(n, o, t, !!r) : (s == "doubleClick" ? Um : qm)(n, o.pos, o.inside, t) ? t.preventDefault() : hr(n, "pointer"));
};
class Au {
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
class Hm extends Au {
  constructor(e, t, r, i) {
    super(e), this.pos = t, this.event = r, this.flushed = i, this.delayedSelectionSync = !1, this.startDoc = e.state.doc, this.selectNode = !!r[Ou], this.allowDefault = r.shiftKey;
    let s, o;
    if (t.inside > -1)
      s = e.state.doc.nodeAt(t.inside), o = t.inside;
    else {
      let u = e.state.doc.resolve(t.pos);
      s = u.parent, o = u.depth ? u.before() : 0;
    }
    const a = i ? null : r.target, l = a ? e.docView.nearestDesc(a, !0) : null;
    this.target = l && ee(l.nodeDOM) ? l.nodeDOM : null;
    let { selection: d } = e.state;
    r.button == 0 && (s.type.spec.draggable && s.type.spec.selectable !== !1 || d instanceof re && d.from <= o && d.to > o) && (this.mightDrag = { node: s, pos: o, addAttr: !!(this.target && !this.target.draggable), setUneditable: !!(this.target && Mn && !this.target.hasAttribute("contentEditable")) }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = !0), this.mightDrag.setUneditable && setTimeout(() => {
      this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
    }, 20), this.view.domObserver.start()), hr(e, "pointer");
  }
  done() {
    super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => {
      this.view.isDestroyed || mr(this.view);
    });
  }
  up(e) {
    if (this.done(), !this.view.dom.contains(e.target)) return;
    let t = this.pos;
    this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(Is(e))), this.updateAllowDefault(e), this.allowDefault || !t ? hr(this.view, "pointer") : Wm(this.view, t.pos, t.inside, e, this.selectNode) ? e.preventDefault() : e.button == 0 && (this.flushed || Qt && this.mightDrag && !this.mightDrag.node.isAtom || qt && !this.view.state.selection.visible && Math.min(Math.abs(t.pos - this.view.state.selection.from), Math.abs(t.pos - this.view.state.selection.to)) <= 2) ? (Rs(this.view, Se.near(this.view.state.doc.resolve(t.pos))), e.preventDefault()) : hr(this.view, "pointer");
  }
  move(e) {
    this.updateAllowDefault(e), hr(this.view, "pointer"), super.move(e);
  }
  updateAllowDefault(e) {
    !this.allowDefault && (Math.abs(this.event.x - e.clientX) > 4 || Math.abs(this.event.y - e.clientY) > 4) && (this.allowDefault = !0);
  }
  delaySelUpdate() {
    return this.allowDefault ? (this.delayedSelectionSync = !0, !0) : !1;
  }
}
class Jm extends Au {
  constructor(e, t) {
    super(e), this.startSelection = t, this.startDoc = e.state.doc;
  }
  move(e) {
    if (e.buttons == 0 || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) {
      this.done();
      return;
    }
    e.preventDefault(), hr(this.view, "pointer");
    let t = this.view.posAtCoords(Is(e)), r = t && Tu(this.view, t.inside, !1);
    if (!r) return;
    let { doc: i } = this.view.state, s = this.startSelection, [o, a] = r.from < s.from ? [s.to, r.from] : [s.from, r.to];
    Rs(this.view, oe.create(i, o, a));
  }
}
cn.touchstart = (n) => {
  n.input.lastTouch = Date.now(), al(n), hr(n, "pointer");
};
cn.touchmove = (n) => {
  n.input.lastTouch = Date.now(), hr(n, "pointer");
};
cn.contextmenu = (n) => al(n);
function Du(n, e) {
  return n.composing ? !0 : Qt && Math.abs(Date.now() - n.input.compositionEndedAt) < 500 ? (n.input.compositionEndedAt = -2e8, !0) : !1;
}
const $m = fr ? 5e3 : -1;
dn.compositionstart = dn.compositionupdate = (n) => {
  if (!n.composing) {
    n.domObserver.flush();
    let { state: e } = n, t = e.selection.$to;
    if (e.selection instanceof oe && e.selection.empty && (e.storedMarks || !t.textOffset && t.parentOffset && t.nodeBefore.marks.some((r) => r.type.spec.inclusive === !1) || qt && ou && Ym(n)))
      n.markCursor = n.state.storedMarks || t.marks(), So(n, !0), n.markCursor = null;
    else if (So(n, !e.selection.empty), Mn && e.selection.empty && t.parentOffset && !t.textOffset && t.nodeBefore.marks.length) {
      let r = n.domSelectionRange();
      for (let i = r.focusNode, s = r.focusOffset; i && ee(i) && s != 0; ) {
        let o = s < 0 ? i.lastChild : i.childNodes[s - 1];
        if (!o) break;
        if (Nt(o)) {
          let a = n.domSelection();
          a && a.collapse(o, o.nodeValue.length);
          break;
        } else
          i = o, s = -1;
      }
    }
    n.input.composing = !0;
  }
  _u(n, $m);
};
function Ym(n) {
  let { focusNode: e, focusOffset: t } = n.domSelectionRange();
  if (!e || !ee(e) || t >= e.childNodes.length) return !1;
  let r = e.childNodes[t];
  return ee(r) && r.contentEditable == "false";
}
dn.compositionend = (n, e) => {
  n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now(), n.input.compositionPendingChanges = n.domObserver.pendingRecords().length ? n.input.compositionID : 0, n.input.compositionNode = null, n.input.badSafariComposition ? n.domObserver.forceFlush() : n.input.compositionPendingChanges && Promise.resolve().then(() => n.domObserver.flush()), n.input.compositionID++, _u(n, 20));
};
function _u(n, e) {
  clearTimeout(n.input.composingTimeout), e > -1 && (n.input.composingTimeout = setTimeout(() => So(n), e));
}
function Iu(n) {
  for (n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now()); n.input.compositionNodes.length > 0; ) n.input.compositionNodes.pop().markParentsDirty();
}
function Gm(n) {
  let e = n.domSelectionRange();
  if (!e.focusNode) return null;
  let t = Vp(e.focusNode, e.focusOffset), r = jp(e.focusNode, e.focusOffset);
  if (t && r && t != r) {
    let i = r.pmViewDesc, s = n.domObserver.lastChangedTextNode;
    if (t == s || r == s) return s;
    if (!i || !i.isText(r.nodeValue))
      return r;
    if (n.input.compositionNode == r) {
      let o = t.pmViewDesc;
      if (!(!o || !o.isText(t.nodeValue))) return r;
    }
  }
  return t || r;
}
function So(n, e = !1) {
  if (!(fr && n.domObserver.flushingSoon >= 0)) {
    if (n.domObserver.forceFlush(), Iu(n), e || n.docView && n.docView.dirty) {
      let t = nl(n), r = n.state.selection;
      return t && !t.eq(r) ? n.dispatch(n.state.tr.setSelection(t)) : (n.markCursor || e) && !r.$from.node(r.$from.sharedDepth(r.to)).inlineContent ? n.dispatch(n.state.tr.deleteSelection()) : n.updateState(n.state), !0;
    }
    return !1;
  }
}
function Xm(n, e) {
  if (!n.dom.parentNode) return;
  let t = n.dom.parentNode.appendChild(document.createElement("div"));
  t.appendChild(e), t.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let r = getSelection(), i = document.createRange();
  i.selectNodeContents(e), n.dom.blur(), r.removeAllRanges(), r.addRange(i), setTimeout(() => {
    t.parentNode && t.parentNode.removeChild(t), n.focus();
  }, 50);
}
const Ms = vn && Pr < 15 || Pi && Hp < 604;
cn.copy = dn.cut = (n, e) => {
  let t = e, r = n.state.selection, i = t.type == "cut";
  if (r.empty) return;
  let s = Ms ? null : t.clipboardData, o = r.content(), { dom: a, text: l } = il(n, o);
  s ? (t.preventDefault(), s.clearData(), s.setData("text/html", a.innerHTML), s.setData("text/plain", l)) : Xm(n, a), i && n.dispatch(n.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function Qm(n) {
  return n.openStart == 0 && n.openEnd == 0 && n.content.childCount == 1 ? n.content.firstChild : null;
}
function Zm(n, e) {
  if (!n.dom.parentNode) return;
  let t = n.input.shiftKey || n.state.selection.$from.parent.type.spec.code, r = n.dom.parentNode.appendChild(document.createElement(t ? "textarea" : "div"));
  t || (r.contentEditable = "true"), r.style.cssText = "position: fixed; left: -10000px; top: 10px", r.focus();
  let i = n.input.shiftKey && n.input.lastKeyCode != 45;
  setTimeout(() => {
    n.focus(), r.parentNode && r.parentNode.removeChild(r), t ? Es(n, r.value, null, i, e) : Es(n, r.textContent, r.innerHTML, i, e);
  }, 50);
}
function Es(n, e, t, r, i) {
  let s = xu(n, e, t, r, n.state.selection.$from);
  if (n.someProp("handlePaste", (l) => l(n, i, s || V.empty))) return !0;
  if (!s) return !1;
  let o = Qm(s), a = o ? n.state.tr.replaceSelectionWith(o, r) : n.state.tr.replaceSelection(s);
  return n.dispatch(a.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function Ru(n) {
  let e = n.getData("text/plain") || n.getData("Text");
  if (e) return e;
  let t = n.getData("text/uri-list");
  return t ? t.replace(/\r?\n/g, " ") : "";
}
dn.paste = (n, e) => {
  let t = e;
  if (n.composing && !fr) return;
  let r = Ms ? null : t.clipboardData, i = n.input.shiftKey && n.input.lastKeyCode != 45;
  r && Es(n, Ru(r), r.getData("text/html"), i, t) ? t.preventDefault() : Zm(n, t);
};
class Pu {
  constructor(e, t, r) {
    this.slice = e, this.move = t, this.node = r;
  }
}
const eg = Pn ? "altKey" : "ctrlKey";
function Bu(n, e) {
  let t;
  return n.someProp("dragCopies", (r) => {
    t = t || r(e);
  }), t != null ? !t : !e[eg];
}
cn.dragstart = (n, e) => {
  let t = e, r = n.input.mouseDown;
  if (r && r.done(), !t.dataTransfer) return;
  let i = n.state.selection, s = i.empty ? null : n.posAtCoords(Is(t)), o;
  if (!(s && s.pos >= i.from && s.pos <= (i instanceof re ? i.to - 1 : i.to))) {
    if (r && r.mightDrag)
      o = re.create(n.state.doc, r.mightDrag.pos);
    else if (t.target && ee(t.target)) {
      let f = n.docView.nearestDesc(t.target, !0);
      f && f.node.type.spec.draggable && f != n.docView && (o = re.create(n.state.doc, f.posBefore));
    }
  }
  let a = (o || n.state.selection).content(), { dom: l, text: d, slice: u } = il(n, a);
  (!t.dataTransfer.files.length || !qt || su > 120) && t.dataTransfer.clearData(), t.dataTransfer.setData(Ms ? "Text" : "text/html", l.innerHTML), t.dataTransfer.effectAllowed = "copyMove", Ms || t.dataTransfer.setData("text/plain", d), n.dragging = new Pu(u, Bu(n, t), o);
};
cn.dragend = (n) => {
  let e = n.dragging;
  window.setTimeout(() => {
    n.dragging == e && (n.dragging = null);
  }, 50);
};
dn.dragover = dn.dragenter = (n, e) => e.preventDefault();
dn.drop = (n, e) => {
  try {
    tg(n, e, n.dragging);
  } finally {
    n.dragging = null;
  }
};
function tg(n, e, t) {
  if (!e.dataTransfer) return;
  let r = n.posAtCoords(Is(e));
  if (!r) return;
  let i = n.state.doc.resolve(r.pos), s = t && t.slice;
  s ? n.someProp("transformPasted", (p) => {
    s = p(s, n, !1);
  }) : s = xu(n, Ru(e.dataTransfer), Ms ? null : e.dataTransfer.getData("text/html"), !1, i);
  let o = !!(t && Bu(n, e));
  if (n.someProp("handleDrop", (p) => p(n, e, s || V.empty, o))) {
    e.preventDefault();
    return;
  }
  if (!s) return;
  e.preventDefault();
  let a = s ? sp(n.state.doc, i.pos, s) : i.pos;
  a == null && (a = i.pos);
  let l = n.state.tr;
  if (o) {
    let { node: p } = t;
    p ? p.replace(l) : l.deleteSelection();
  }
  let d = l.mapping.map(a), u = s.openStart == 0 && s.openEnd == 0 && s.content.childCount == 1, f = l.doc;
  if (u ? l.replaceRangeWith(d, d, s.content.firstChild) : l.replaceRange(d, d, s), l.doc.eq(f)) return;
  let h = l.doc.resolve(d);
  if (u && re.isSelectable(s.content.firstChild) && h.nodeAfter && h.nodeAfter.sameMarkup(s.content.firstChild))
    l.setSelection(new re(h));
  else {
    let p = l.mapping.map(a);
    l.mapping.maps[l.mapping.maps.length - 1].forEach((m, v, k, w) => p = w), l.setSelection(rl(n, h, l.doc.resolve(p)));
  }
  n.focus(), n.dispatch(l.setMeta("uiEvent", "drop"));
}
cn.focus = (n) => {
  if (n.input.lastFocus = Date.now(), !n.focused) {
    n.domObserver.stop(), n.dom.classList.add("ProseMirror-focused"), n.domObserver.start(), n.focused = !0;
    let e = n.domSelectionRange();
    if (!n.domObserver.currentSelection.eq(e)) {
      let { focusNode: t, focusOffset: r } = e;
      setTimeout(() => {
        let i = n.domSelectionRange();
        i.focusNode == t && i.focusOffset == r && n.docView && n.hasFocus() && mr(n);
      }, 20);
    }
  }
};
cn.blur = (n, e) => {
  let t = e;
  n.focused && (n.domObserver.stop(), n.dom.classList.remove("ProseMirror-focused"), n.domObserver.start(), t.relatedTarget && n.dom.contains(t.relatedTarget) && n.domObserver.currentSelection.clear(), n.focused = !1);
};
cn.beforeinput = (n, e) => {
  if (fr && e.inputType == "deleteContentBackward") {
    n.domObserver.flushSoon();
    let { domChangeCount: r } = n.input;
    setTimeout(() => {
      if (n.input.domChangeCount != r || n.domObserver.pendingRecords().length || (n.dom.blur(), n.focus(), Dr(n, "Backspace"))) return;
      let { $cursor: i } = n.state.selection;
      i && i.pos > 0 && n.dispatch(n.state.tr.delete(i.pos - 1, i.pos).scrollIntoView());
    }, 50);
  }
};
for (let n in dn) cn[n] = dn[n];
function Ns(n, e) {
  if (n == e) return !0;
  for (let t in n) if (n[t] !== e[t]) return !1;
  for (let t in e) if (!(t in n)) return !1;
  return !0;
}
class Va {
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
class Co {
  constructor(e, t) {
    this.toDOM = e, this.spec = t || ii, this.side = this.spec.side || 0;
  }
  map(e, t, r, i) {
    let { pos: s, deleted: o } = e.mapResult(t.from + i, this.side < 0 ? -1 : 1);
    return o ? null : new Jn(s - r, s - r, this);
  }
  valid() {
    return !0;
  }
  eq(e) {
    return this == e || e instanceof Co && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && Ns(this.spec, e.spec));
  }
  destroy(e) {
    this.spec.destroy && this.spec.destroy(e);
  }
}
class Lr {
  constructor(e, t) {
    this.attrs = e, this.spec = t || ii;
  }
  map(e, t, r, i) {
    let s = e.map(t.from + i, this.spec.inclusiveStart ? -1 : 1) - r, o = e.map(t.to + i, this.spec.inclusiveEnd ? 1 : -1) - r;
    return s >= o ? null : new Jn(s, o, this);
  }
  valid(e, t) {
    return t.from < t.to;
  }
  eq(e) {
    return this == e || e instanceof Lr && Ns(this.attrs, e.attrs) && Ns(this.spec, e.spec);
  }
  static is(e) {
    return e.type instanceof Lr;
  }
  destroy() {
  }
}
class ll {
  constructor(e, t) {
    this.attrs = e, this.spec = t || ii;
  }
  map(e, t, r, i) {
    let s = e.mapResult(t.from + i, 1);
    if (s.deleted) return null;
    let o = e.mapResult(t.to + i, -1);
    return o.deleted || o.pos <= s.pos ? null : new Jn(s.pos - r, o.pos - r, this);
  }
  valid(e, t, r) {
    let i = r.nodeAt(t.from);
    return !!i && !i.isText && t.from + i.nodeSize == t.to;
  }
  eq(e) {
    return this == e || e instanceof ll && Ns(this.attrs, e.attrs) && Ns(this.spec, e.spec);
  }
  destroy() {
  }
}
class Jn {
  constructor(e, t, r) {
    this.from = e, this.to = t, this.type = r;
  }
  copy(e, t) {
    return new Jn(e, t, this.type);
  }
  eq(e, t = 0) {
    return this.type.eq(e.type) && this.from + t == e.from && this.to + t == e.to;
  }
  map(e, t, r) {
    return this.type.map(e, this, t, r);
  }
  static widget(e, t, r) {
    return new Jn(e, e, new Co(t, r));
  }
  static inline(e, t, r, i) {
    return new Jn(e, t, new Lr(r, i));
  }
  static node(e, t, r, i) {
    return new Jn(e, t, new ll(r, i));
  }
  get spec() {
    return this.type.spec;
  }
  get inline() {
    return this.type instanceof Lr;
  }
  get widget() {
    return this.type instanceof Co;
  }
}
const Ni = [], ii = {};
class ct {
  constructor(e, t) {
    this.local = e.length ? e : Ni, this.children = t.length ? t : Ni;
  }
  static create(e, t) {
    return t.length ? Mo(t, e, 0, ii) : Gt;
  }
  find(e, t, r) {
    let i = [];
    return this.findInner(e ?? 0, t ?? 1e9, i, 0, r), i;
  }
  findInner(e, t, r, i, s) {
    for (let o = 0; o < this.local.length; o++) {
      let a = this.local[o];
      a.from <= t && a.to >= e && (!s || s(a.spec)) && r.push(a.copy(a.from + i, a.to + i));
    }
    for (let o = 0; o < this.children.length; o += 3)
      if (this.children[o] < t && this.children[o + 1] > e) {
        let a = this.children[o] + 1;
        this.children[o + 2].findInner(e - a, t - a, r, i + a, s);
      }
  }
  map(e, t, r) {
    return this == Gt || e.maps.length == 0 ? this : this.mapInner(e, t, 0, 0, r || ii);
  }
  mapInner(e, t, r, i, s) {
    let o;
    if (this.local.length) {
      let a = new Va(t.content);
      for (let l = 0; l < this.local.length; l++) {
        let d = this.local[l].map(e, r, i);
        d && d.type.valid(t, d, a) ? (o || (o = [])).push(d) : s.onRemove && s.onRemove(this.local[l].spec);
      }
    }
    return this.children.length ? ng(this.children, o || [], e, t, r, i, s) : o ? new ct(o.sort(si), Ni) : Gt;
  }
  add(e, t) {
    return t.length ? this == Gt ? ct.create(e, t) : this.addInner(e, t, 0) : this;
  }
  addInner(e, t, r) {
    let i, s = 0;
    e.forEach((a, l) => {
      let d = l + r, u;
      if (u = Lu(t, a, d)) {
        for (i || (i = this.children.slice()); s < i.length && i[s] < l; ) s += 3;
        i[s] == l ? i[s + 2] = i[s + 2].addInner(a, u, d + 1) : i.splice(s, 0, l, l + a.nodeSize, Mo(u, a, d + 1, ii)), s += 3;
      }
    });
    let o = zu(s ? Fu(t) : t, -r);
    if (o.length) {
      let a = new Va(e.content);
      for (let l = 0; l < o.length; l++) o[l].type.valid(e, o[l], a) || o.splice(l--, 1);
    }
    return new ct(o.length ? this.local.concat(o).sort(si) : this.local, i || this.children);
  }
  remove(e) {
    return e.length == 0 || this == Gt ? this : this.removeInner(e, 0);
  }
  removeInner(e, t) {
    let r = this.children, i = this.local;
    for (let s = 0; s < r.length; s += 3) {
      let o, a = r[s] + t, l = r[s + 1] + t;
      for (let u = 0, f; u < e.length; u++) (f = e[u]) && f.from > a && f.to < l && (e[u] = null, (o || (o = [])).push(f));
      if (!o) continue;
      r == this.children && (r = this.children.slice());
      let d = r[s + 2].removeInner(o, a + 1);
      d != Gt ? r[s + 2] = d : (r.splice(s, 3), s -= 3);
    }
    if (i.length) {
      for (let s = 0, o; s < e.length; s++) if (o = e[s])
        for (let a = 0; a < i.length; a++) i[a].eq(o, t) && (i == this.local && (i = this.local.slice()), i.splice(a--, 1));
    }
    return r == this.children && i == this.local ? this : i.length || r.length ? new ct(i, r) : Gt;
  }
  forChild(e, t) {
    if (this == Gt) return this;
    if (t.isLeaf) return ct.empty;
    let r, i;
    for (let a = 0; a < this.children.length; a += 3) if (this.children[a] >= e) {
      this.children[a] == e && (r = this.children[a + 2]);
      break;
    }
    let s = e + 1, o = s + t.content.size;
    for (let a = 0; a < this.local.length; a++) {
      let l = this.local[a];
      if (l.from < o && l.to > s && l.type instanceof Lr) {
        let d = Math.max(s, l.from) - s, u = Math.min(o, l.to) - s;
        d < u && (i || (i = [])).push(l.copy(d, u));
      }
    }
    if (i) {
      let a = new ct(i.sort(si), Ni);
      return r ? new _r([a, r]) : a;
    }
    return r || Gt;
  }
  eq(e) {
    if (this == e) return !0;
    if (!(e instanceof ct) || this.local.length != e.local.length || this.children.length != e.children.length) return !1;
    for (let t = 0; t < this.local.length; t++) if (!this.local[t].eq(e.local[t])) return !1;
    for (let t = 0; t < this.children.length; t += 3) if (this.children[t] != e.children[t] || this.children[t + 1] != e.children[t + 1] || !this.children[t + 2].eq(e.children[t + 2])) return !1;
    return !0;
  }
  locals(e) {
    return cl(this.localsInner(e));
  }
  localsInner(e) {
    if (this == Gt) return Ni;
    if (e.inlineContent || !this.local.some(Lr.is)) return this.local;
    let t = [];
    for (let r = 0; r < this.local.length; r++)
      this.local[r].type instanceof Lr || t.push(this.local[r]);
    return t;
  }
  forEachSet(e) {
    e(this);
  }
}
ct.empty = new ct([], []);
ct.removeOverlap = cl;
const Gt = ct.empty;
class _r {
  constructor(e) {
    this.members = e;
  }
  map(e, t) {
    const r = this.members.map((i) => i.map(e, t, ii));
    return _r.from(r);
  }
  forChild(e, t) {
    if (t.isLeaf) return ct.empty;
    let r = [];
    for (let i = 0; i < this.members.length; i++) {
      let s = this.members[i].forChild(e, t);
      s != Gt && (s instanceof _r ? r = r.concat(s.members) : r.push(s));
    }
    return _r.from(r);
  }
  eq(e) {
    if (!(e instanceof _r) || e.members.length != this.members.length) return !1;
    for (let t = 0; t < this.members.length; t++) if (!this.members[t].eq(e.members[t])) return !1;
    return !0;
  }
  locals(e) {
    let t, r = !0;
    for (let i = 0; i < this.members.length; i++) {
      let s = this.members[i].localsInner(e);
      if (s.length)
        if (!t)
          t = s;
        else {
          r && (t = t.slice(), r = !1);
          for (let o = 0; o < s.length; o++) t.push(s[o]);
        }
    }
    return t ? cl(r ? t : t.sort(si)) : Ni;
  }
  static from(e) {
    switch (e.length) {
      case 0:
        return Gt;
      case 1:
        return e[0];
      default:
        return new _r(e.every((t) => t instanceof ct) ? e : e.reduce((t, r) => t.concat(r instanceof ct ? r : r.members), []));
    }
  }
  forEachSet(e) {
    for (let t = 0; t < this.members.length; t++) this.members[t].forEachSet(e);
  }
}
function ng(n, e, t, r, i, s, o) {
  let a = n.slice();
  for (let d = 0, u = s; d < t.maps.length; d++) {
    let f = 0;
    t.maps[d].forEach((h, p, m, v) => {
      let k = v - m - (p - h);
      for (let w = 0; w < a.length; w += 3) {
        let P = a[w + 1];
        if (P < 0 || h > P + u - f) continue;
        let B = a[w] + u - f;
        p >= B ? a[w + 1] = h <= B ? -2 : -1 : h >= u && k && (a[w] += k, a[w + 1] += k);
      }
      f += k;
    }), u = t.maps[d].map(u, -1);
  }
  let l = !1;
  for (let d = 0; d < a.length; d += 3) if (a[d + 1] < 0) {
    if (a[d + 1] == -2) {
      l = !0, a[d + 1] = -1;
      continue;
    }
    let u = t.map(n[d] + s), f = u - i;
    if (f < 0 || f >= r.content.size) {
      l = !0;
      continue;
    }
    let h = t.map(n[d + 1] + s, -1), p = h - i, { index: m, offset: v } = r.content.findIndex(f), k = r.maybeChild(m);
    if (k && v == f && v + k.nodeSize == p) {
      let w = a[d + 2].mapInner(t, k, u + 1, n[d] + s + 1, o);
      w != Gt ? (a[d] = f, a[d + 1] = p, a[d + 2] = w) : (a[d + 1] = -2, l = !0);
    } else
      l = !0;
  }
  if (l) {
    let d = rg(a, n, e, t, i, s, o), u = Mo(d, r, 0, o);
    e = u.local;
    for (let f = 0; f < a.length; f += 3) a[f + 1] < 0 && (a.splice(f, 3), f -= 3);
    for (let f = 0, h = 0; f < u.children.length; f += 3) {
      let p = u.children[f];
      for (; h < a.length && a[h] < p; ) h += 3;
      a.splice(h, 0, u.children[f], u.children[f + 1], u.children[f + 2]);
    }
  }
  return new ct(e.sort(si), a);
}
function zu(n, e) {
  if (!e || !n.length) return n;
  let t = [];
  for (let r = 0; r < n.length; r++) {
    let i = n[r];
    t.push(new Jn(i.from + e, i.to + e, i.type));
  }
  return t;
}
function rg(n, e, t, r, i, s, o) {
  function a(l, d) {
    for (let u = 0; u < l.local.length; u++) {
      let f = l.local[u].map(r, i, d);
      f ? t.push(f) : o.onRemove && o.onRemove(l.local[u].spec);
    }
    for (let u = 0; u < l.children.length; u += 3) a(l.children[u + 2], l.children[u] + d + 1);
  }
  for (let l = 0; l < n.length; l += 3) n[l + 1] == -1 && a(n[l + 2], e[l] + s + 1);
  return t;
}
function Lu(n, e, t) {
  if (e.isLeaf) return null;
  let r = t + e.nodeSize, i = null;
  for (let s = 0, o; s < n.length; s++)
    (o = n[s]) && o.from > t && o.to < r && ((i || (i = [])).push(o), n[s] = null);
  return i;
}
function Fu(n) {
  let e = [];
  for (let t = 0; t < n.length; t++) n[t] != null && e.push(n[t]);
  return e;
}
function Mo(n, e, t, r) {
  let i = [], s = !1;
  e.forEach((a, l) => {
    let d = Lu(n, a, l + t);
    if (d) {
      s = !0;
      let u = Mo(d, a, t + l + 1, r);
      u != Gt && i.push(l, l + a.nodeSize, u);
    }
  });
  let o = zu(s ? Fu(n) : n, -t).sort(si);
  if (o.length) {
    let a = new Va(e.content);
    for (let l = 0; l < o.length; l++) o[l].type.valid(e, o[l], a) || (r.onRemove && r.onRemove(o[l].spec), o.splice(l--, 1));
  }
  return o.length || i.length ? new ct(o, i) : Gt;
}
function si(n, e) {
  return n.from - e.from || n.to - e.to;
}
function cl(n) {
  let e = n;
  for (let t = 0; t < e.length - 1; t++) {
    let r = e[t];
    if (r.from != r.to) for (let i = t + 1; i < e.length; i++) {
      let s = e[i];
      if (s.from == r.from) {
        s.to != r.to && (e == n && (e = n.slice()), e[i] = s.copy(s.from, r.to), Ac(e, i + 1, s.copy(r.to, s.to)));
        continue;
      } else {
        s.from < r.to && (e == n && (e = n.slice()), e[t] = r.copy(r.from, s.from), Ac(e, i, r.copy(s.from, r.to)));
        break;
      }
    }
  }
  return e;
}
function Ac(n, e, t) {
  for (; e < n.length && si(t, n[e]) > 0; ) e++;
  n.splice(e, 0, t);
}
function pa(n) {
  let e = [];
  return n.someProp("decorations", (t) => {
    let r = t(n.state);
    r && r != Gt && e.push(r);
  }), n.cursorWrapper && e.push(ct.create(n.state.doc, [n.cursorWrapper.deco])), _r.from(e);
}
const ig = { childList: !0, characterData: !0, characterDataOldValue: !0, attributes: !0, attributeOldValue: !0, subtree: !0 }, sg = vn && Pr <= 11;
class og {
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
class ag {
  constructor(e, t) {
    this.view = e, this.handleDOMChange = t, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new og(), this.onCharData = null, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver((r) => {
      for (let i = 0; i < r.length; i++) this.queue.push(r[i]);
      vn && Pr <= 11 && r.some((i) => i.type == "childList" && i.removedNodes.length || i.type == "characterData" && i.oldValue.length > i.target.nodeValue.length) ? this.flushSoon() : Qt && e.composing && r.some((i) => i.type == "childList" && i.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
    }), sg && (this.onCharData = (r) => {
      this.queue.push({ target: r.target, type: "characterData", oldValue: r.prevValue }), this.flushSoon();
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
    if (Sc(this.view)) {
      if (this.suppressingSelectionUpdates) return mr(this.view);
      if (vn && Pr <= 11 && !this.view.state.selection.empty) {
        let e = this.view.domSelectionRange();
        if (e.focusNode && li(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset)) return this.flushSoon();
      }
      this.flush();
    }
  }
  setCurSelection() {
    this.currentSelection.set(this.view.domSelectionRange());
  }
  ignoreSelectionChange(e) {
    if (!e.focusNode) return !0;
    let t = /* @__PURE__ */ new Set(), r;
    for (let s = e.focusNode; s; s = Ri(s)) t.add(s);
    for (let s = e.anchorNode; s; s = Ri(s)) if (t.has(s)) {
      r = s;
      break;
    }
    let i = r && this.view.docView.nearestDesc(r);
    if (i && i.ignoreMutation({ type: "selection", target: Nt(r) ? r.parentNode : r }))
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
    let r, i = !1;
    !this.suppressingSelectionUpdates && Sc(e) && (r = e.domSelectionRange(), i = !this.currentSelection.eq(r) && !this.ignoreSelectionChange(r));
    let s = -1, o = -1, a = !1, l = [];
    if (e.editable)
      for (let u = 0; u < t.length; u++) {
        let f = this.registerMutation(t[u], l);
        f && (s = s < 0 ? f.from : Math.min(f.from, s), o = o < 0 ? f.to : Math.max(f.to, o), f.typeOver && (a = !0));
      }
    if (l.some((u) => u.nodeName == "BR") && (e.input.lastKeyCode == 8 || e.input.lastKeyCode == 46 || qt && (e.composing || e.input.compositionEndedAt > Date.now() - 50) && t.some((u) => u.type == "childList" && u.removedNodes.length))) {
      for (let u of l) if (u.nodeName == "BR" && u.parentNode) {
        let f = u.nextSibling;
        for (; f && ee(f); ) {
          if (f.contentEditable == "false") {
            u.parentNode.removeChild(u);
            break;
          }
          f = f.firstChild;
        }
      }
    } else if (Mn && l.length) {
      let u = l.filter((f) => f.nodeName == "BR");
      if (u.length == 2) {
        let [f, h] = u;
        f.parentNode && f.parentNode.parentNode == h.parentNode ? h.remove() : f.remove();
      } else {
        let { focusNode: f } = this.currentSelection;
        for (let h of u) {
          let p = h.parentNode;
          p && p.nodeName == "LI" && (!f || dg(e, f) != p) && h.remove();
        }
      }
    }
    let d = null;
    s < 0 && i && e.input.lastFocus > Date.now() - 200 && Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 && Bo(r) && (d = nl(e)) && d.eq(Se.near(e.state.doc.resolve(0), 1)) ? (e.input.lastFocus = 0, mr(e), this.currentSelection.set(r), e.scrollToSelection()) : (s > -1 || i) && (s > -1 && (e.docView.markDirty(s, o), lg(e)), e.input.badSafariComposition && (e.input.badSafariComposition = !1, ug(e, l)), this.handleDOMChange(s, o, a, l), e.docView && e.docView.dirty ? e.updateState(e.state) : r && !this.currentSelection.eq(r) && mr(e), r && this.currentSelection.set(r));
  }
  registerMutation(e, t) {
    if (t.indexOf(e.target) > -1) return null;
    let r = this.view.docView.nearestDesc(e.target);
    if (e.type == "attributes" && (r == this.view.docView || e.attributeName == "contenteditable" || e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !r || r.ignoreMutation(e)) return null;
    if (e.type == "childList") {
      for (let u = 0; u < e.addedNodes.length; u++) {
        let f = e.addedNodes[u];
        t.push(f), Nt(f) && (this.lastChangedTextNode = f);
      }
      if (r.contentDOM && r.contentDOM != r.dom && !r.contentDOM.contains(e.target)) return { from: r.posBefore, to: r.posAfter };
      let i = e.previousSibling, s = e.nextSibling;
      if (vn && Pr <= 11 && e.addedNodes.length)
        for (let u = 0; u < e.addedNodes.length; u++) {
          let { previousSibling: f, nextSibling: h } = e.addedNodes[u];
          (!f || Array.prototype.indexOf.call(e.addedNodes, f) < 0) && (i = f), (!h || Array.prototype.indexOf.call(e.addedNodes, h) < 0) && (s = h);
        }
      let o = i && i.parentNode == e.target ? Wt(i) + 1 : 0, a = r.localPosFromDOM(e.target, o, -1), l = s && s.parentNode == e.target ? Wt(s) : e.target.childNodes.length, d = r.localPosFromDOM(e.target, l, 1);
      return { from: a, to: d };
    } else return e.type == "attributes" ? { from: r.posAtStart - r.border, to: r.posAtEnd + r.border } : (this.lastChangedTextNode = e.target, { from: r.posAtStart, to: r.posAtEnd, typeOver: e.target.nodeValue == e.oldValue });
  }
}
let Dc = /* @__PURE__ */ new WeakMap(), _c = !1;
function lg(n) {
  if (!Dc.has(n) && (Dc.set(n, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(n.dom).whiteSpace) !== -1)) {
    if (n.requiresGeckoHackNode = Mn, _c) return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), _c = !0;
  }
}
function Ic(n, e) {
  let t = e.startContainer, r = e.startOffset, i = e.endContainer, s = e.endOffset, o = n.domAtPos(n.state.selection.anchor);
  return li(o.node, o.offset, i, s) && ([t, r, i, s] = [i, s, t, r]), { anchorNode: t, anchorOffset: r, focusNode: i, focusOffset: s };
}
function cg(n, e) {
  if (e.getComposedRanges) {
    let i = e.getComposedRanges(n.root)[0];
    if (i) return Ic(n, i);
  }
  let t;
  function r(i) {
    i.preventDefault(), i.stopImmediatePropagation(), t = i.getTargetRanges()[0];
  }
  return n.dom.addEventListener("beforeinput", r, !0), document.execCommand("indent"), n.dom.removeEventListener("beforeinput", r, !0), t ? Ic(n, t) : null;
}
function dg(n, e) {
  for (let t = e.parentNode; t && t != n.dom; t = t.parentNode) {
    let r = n.docView.nearestDesc(t, !0);
    if (r && r.node.isBlock) return t;
  }
  return null;
}
function ug(n, e) {
  var t;
  let { focusNode: r, focusOffset: i } = n.domSelectionRange();
  for (let s of e)
    if (((t = s.parentNode) === null || t === void 0 ? void 0 : t.nodeName) == "TR") {
      let o = s.nextSibling;
      for (; o && o.nodeName != "TD" && o.nodeName != "TH"; ) o = o.nextSibling;
      if (o) {
        let a = o;
        for (; ; ) {
          let l = a.firstChild;
          if (!l || !ee(l) || l.contentEditable == "false" || /^(BR|IMG)$/.test(l.nodeName)) break;
          a = l;
        }
        a.insertBefore(s, a.firstChild), r == s && n.domSelection().collapse(s, i);
      } else
        s.parentNode.removeChild(s);
    }
}
function fg(n, e, t, r) {
  let { node: i, fromOffset: s, toOffset: o, from: a, to: l } = n.docView.parseRange(e, t), d = n.domSelectionRange(), u, f = d.anchorNode;
  if (f && ci(n.dom, f) && (u = [{ node: f, offset: d.anchorOffset }], Bo(d) || u.push({ node: d.focusNode, offset: d.focusOffset })), qt && n.input.lastKeyCode === 8)
    for (let w = o; w > s; w--) {
      let P = i.childNodes[w - 1], B = P.pmViewDesc;
      if (P.nodeName == "BR" && !B) {
        o = w;
        break;
      }
      if (!B || B.size) break;
    }
  let h = n.state.doc, p = n.someProp("domParser") || Rr.fromSchema(n.state.schema), m = h.resolve(a), v = null, k = p.parse(i, { topNode: m.parent, topMatch: m.parent.contentMatchAt(m.index()), topOpen: !0, from: s, to: o, preserveWhitespace: m.parent.type.whitespace == "pre" ? "full" : !0, findPositions: u, ruleFromNode: hg(r), context: m });
  if (u && u[0].pos != null) {
    let w = u[0].pos, P = u[1] && u[1].pos;
    P == null && (P = w), v = { anchor: w + a, head: P + a };
  }
  return { doc: k, sel: v, from: a, to: l };
}
const hg = (n) => (e) => {
  let t = e.pmViewDesc;
  if (t)
    return t.parseRule(n);
  if (e.nodeName == "BR" && e.parentNode) {
    if (Qt && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
      let r = document.createElement("div");
      return r.appendChild(document.createElement("li")), { skip: r };
    } else if (e.parentNode.lastChild == e || Qt && /^(tr|table)$/i.test(e.parentNode.nodeName))
      return { ignore: !0 };
  } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder"))
    return { ignore: !0 };
  return null;
}, pg = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function mg(n, e, t, r, i) {
  let s = n.input.compositionPendingChanges || (n.composing ? n.input.compositionID : 0);
  if (n.input.compositionPendingChanges = 0, e < 0) {
    let G = n.input.lastSelectionTime > Date.now() - 50 ? n.input.lastSelectionOrigin : null, ie = nl(n, G);
    if (ie && !n.state.selection.eq(ie)) {
      if (qt && fr && n.input.lastKeyCode === 13 && Date.now() - 100 < n.input.lastKeyCodeTime && Dr(n, "Enter")) return;
      let ue = n.state.tr.setSelection(ie);
      G == "pointer" ? ue.setMeta("pointer", !0) : G == "key" && ue.scrollIntoView(), s && ue.setMeta("composition", s), n.dispatch(ue);
    }
    return;
  }
  let o = n.state.doc.resolve(e), a = o.sharedDepth(t);
  e = o.before(a + 1), t = n.state.doc.resolve(t).after(a + 1);
  let l = n.state.selection, d = fg(n, e, t, i), u = n.state.doc, f = u.slice(d.from, d.to), h, p;
  n.input.lastKeyCode === 8 && Date.now() - 100 < n.input.lastKeyCodeTime ? (h = n.state.selection.to, p = "end") : (h = n.state.selection.from, p = "start"), n.input.lastKeyCode = null;
  let m = bg(f.content, d.doc.content, d.from, h, p);
  if (m && n.input.domChangeCount++, (Pi && n.input.lastIOSEnter > Date.now() - 225 || fr) && i.some((G) => ee(G) && !pg.test(G.nodeName)) && (!m || m.endA >= m.endB) && Dr(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (!m)
    if (r && l instanceof oe && !l.empty && l.$head.sameParent(l.$anchor) && !n.composing && !(d.sel && d.sel.anchor != d.sel.head))
      m = { start: l.from, endA: l.to, endB: l.to };
    else {
      if (d.sel) {
        let G = Rc(n, n.state.doc, d.sel);
        if (G && !G.eq(n.state.selection)) {
          let ie = n.state.tr.setSelection(G);
          s && ie.setMeta("composition", s), n.dispatch(ie);
        }
      }
      return;
    }
  n.state.selection.from < n.state.selection.to && m.start == m.endB && n.state.selection instanceof oe && (m.start > n.state.selection.from && m.start <= n.state.selection.from + 2 && n.state.selection.from >= d.from ? m.start = n.state.selection.from : m.endA < n.state.selection.to && m.endA >= n.state.selection.to - 2 && n.state.selection.to <= d.to && (m.endB += n.state.selection.to - m.endA, m.endA = n.state.selection.to)), vn && Pr <= 11 && m.endB == m.start + 1 && m.endA == m.start && m.start > d.from && d.doc.textBetween(m.start - d.from - 1, m.start - d.from + 1) == "  " && (m.start--, m.endA--, m.endB--);
  let v = d.doc.resolveNoCache(m.start - d.from), k = d.doc.resolveNoCache(m.endB - d.from), w = u.resolve(m.start), P = v.sameParent(k) && v.parent.inlineContent && w.end() >= m.endA;
  if ((Pi && n.input.lastIOSEnter > Date.now() - 225 && (!P || i.some((G) => G.nodeName == "DIV" || G.nodeName == "P")) || !P && vg(d.doc, v.pos, k.pos)) && Dr(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (n.state.selection.anchor > m.start && (P ? m.endA > m.start && m.endB == m.start : yg(u, m.start, m.endA, v, k)) && Dr(n, "Backspace")) {
    fr && qt && n.domObserver.suppressSelectionUpdates();
    return;
  }
  qt && m.endB == m.start && (n.input.lastChromeDelete = Date.now()), fr && !P && v.start() != k.start() && k.parentOffset == 0 && v.depth == k.depth && d.sel && d.sel.anchor == d.sel.head && d.sel.head == m.endA && (m.endB -= 2, k = d.doc.resolveNoCache(m.endB - d.from), setTimeout(() => Dr(n, "Enter"), 20));
  let B = m.start, K = m.endA, pe = (G) => {
    let ie = G || n.state.tr.replace(B, K, d.doc.slice(m.start - d.from, m.endB - d.from));
    if (d.sel) {
      let ue = Rc(n, ie.doc, d.sel);
      ue && !(qt && n.composing && ue.empty && (m.start != m.endB || n.input.lastChromeDelete < Date.now() - 100) && (ue.head == B || ue.head == ie.mapping.map(K) - 1) || vn && ue.empty && ue.head == B) && ie.setSelection(ue);
    }
    return s && ie.setMeta("composition", s), ie.scrollIntoView();
  }, Oe;
  if (P)
    if (v.pos == k.pos) {
      vn && Pr <= 11 && v.parentOffset == 0 && (n.domObserver.suppressSelectionUpdates(), setTimeout(() => mr(n), 20));
      let G = pe(n.state.tr.delete(B, K)), ie = u.resolve(m.start).marksAcross(u.resolve(m.endA));
      ie && G.ensureMarks(ie), n.dispatch(G);
    } else if (m.endA == m.endB && (Oe = gg(v.parent.content.cut(v.parentOffset, k.parentOffset), w.parent.content.cut(w.parentOffset, m.endA - w.start())))) {
      let G = pe(n.state.tr);
      Oe.type == "add" ? G.addMark(B, K, Oe.mark) : G.removeMark(B, K, Oe.mark), n.dispatch(G);
    } else if (v.parent.child(v.index()).isText && v.index() == k.index() - (k.textOffset ? 0 : 1)) {
      let G = v.parent.textBetween(v.parentOffset, k.parentOffset), ie = () => pe(n.state.tr.insertText(G, B, K));
      n.someProp("handleTextInput", (ue) => ue(n, B, K, G, ie)) || n.dispatch(ie());
    } else
      n.dispatch(pe());
  else
    n.dispatch(pe());
}
function Rc(n, e, t) {
  return Math.max(t.anchor, t.head) > e.content.size ? null : rl(n, e.resolve(t.anchor), e.resolve(t.head));
}
function gg(n, e) {
  let t = n.firstChild.marks, r = e.firstChild.marks, i = t, s = r, o, a, l;
  for (let u = 0; u < r.length; u++) i = r[u].removeFromSet(i);
  for (let u = 0; u < t.length; u++) s = t[u].removeFromSet(s);
  if (i.length == 1 && s.length == 0)
    a = i[0], o = "add", l = (u) => u.mark(a.addToSet(u.marks));
  else if (i.length == 0 && s.length == 1)
    a = s[0], o = "remove", l = (u) => u.mark(a.removeFromSet(u.marks));
  else
    return null;
  let d = [];
  for (let u = 0; u < e.childCount; u++) d.push(l(e.child(u)));
  if (N.from(d).eq(n)) return { mark: a, type: o };
}
function yg(n, e, t, r, i) {
  if (t - e <= i.pos - r.pos || ma(r, !0, !1) < i.pos) return !1;
  let s = n.resolve(e);
  if (!r.parent.inlineContent) {
    let a = s.nodeAfter;
    return a != null && t == e + a.nodeSize;
  }
  if (s.parentOffset < s.parent.content.size || !s.parent.isTextblock) return !1;
  let o = n.resolve(ma(s, !0, !0));
  return !o.parent.isTextblock || o.pos > t || ma(o, !0, !1) < t ? !1 : r.parent.content.cut(r.parentOffset).eq(o.parent.content);
}
function vg(n, e, t) {
  let r = 0, i = 0;
  return n.nodesBetween(e, t, (s, o) => {
    s.isTextblock && o >= e && o < t ? r++ : (s.isText ? /\S/.test(s.text.slice(Math.max(0, e - o), Math.min(s.nodeSize, t - o))) : s.isLeaf) && i++;
  }), i == 0 && r == 1;
}
function ma(n, e, t) {
  let r = n.depth, i = e ? n.end() : n.pos;
  for (; r > 0 && (e || n.indexAfter(r) == n.node(r).childCount); )
    r--, i++, e = !1;
  if (t) {
    let s = n.node(r).maybeChild(n.indexAfter(r));
    for (; s && !s.isLeaf; )
      s = s.firstChild, i++;
  }
  return i;
}
function bg(n, e, t, r, i) {
  let s = n.findDiffStart(e, t), o = t + n.size, a = t + e.size;
  if (s == null) return null;
  let { a: l, b: d } = n.findDiffEnd(e, o, a);
  if (i == "end") {
    let u = Math.max(0, s - Math.min(l, d));
    r -= l + u - s;
  }
  if (l < s && o < a) {
    let u = r <= s && r >= l ? s - r : 0;
    s -= u, d = s + (d - l), l = s;
  } else if (d < s) {
    let u = r <= s && r >= d ? s - r : 0;
    s -= u, l = s + (l - d), d = s;
  }
  return { start: s, endA: l, endB: d };
}
class Vu {
  constructor(e, t) {
    this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new Rm(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = t, this.state = t.state, this.directPlugins = t.plugins || [], this.directPlugins.forEach(Fc), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = zc(this), Bc(this), this.nodeViews = Lc(this), this.docView = yc(this.state.doc, Pc(this), pa(this), this.dom, this), this.domObserver = new ag(this, (r, i, s, o) => mg(this, r, i, s, o)), this.domObserver.start(), Pm(this), this.updatePluginViews();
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
    e.handleDOMEvents != this._props.handleDOMEvents && Fa(this);
    let t = this._props;
    this._props = e, e.plugins && (e.plugins.forEach(Fc), this.directPlugins = e.plugins), this.updateStateInner(e.state, t);
  }
  setProps(e) {
    let t = {};
    for (let r in this._props) t[r] = this._props[r];
    t.state = this.state;
    for (let r in e) t[r] = e[r];
    this.update(t);
  }
  updateState(e) {
    this.updateStateInner(e, this._props);
  }
  updateStateInner(e, t) {
    var r;
    let i = this.state, s = !1, o = !1;
    e.storedMarks && this.composing && (Iu(this), o = !0), this.state = e;
    let a = i.plugins != e.plugins || this._props.plugins != t.plugins;
    if (a || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
      let p = Lc(this);
      wg(p, this.nodeViews) && (this.nodeViews = p, s = !0);
    }
    (a || t.handleDOMEvents != this._props.handleDOMEvents) && Fa(this), this.editable = zc(this), Bc(this);
    let l = pa(this), d = Pc(this), u = i.plugins != e.plugins && !i.doc.eq(e.doc) ? "reset" : e.scrollToSelection > i.scrollToSelection ? "to selection" : "preserve", f = s || !this.docView.matchesNode(e.doc, d, l);
    (f || !e.selection.eq(i.selection)) && (o = !0);
    let h = u == "preserve" && o && this.dom.style.overflowAnchor == null && Yp(this);
    if (o) {
      this.domObserver.stop();
      let p = f && (vn || qt) && !this.composing && !i.selection.empty && !e.selection.empty && kg(i.selection, e.selection);
      if (f) {
        let v = qt ? this.trackWrites = this.domSelectionRange().focusNode : null;
        this.composing && (this.input.compositionNode = Gm(this)), (s || !this.docView.update(e.doc, d, l, this)) && (this.docView.updateOuterDeco(d), this.docView.destroy(), this.docView = yc(e.doc, d, l, this.dom, this)), v && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (p = !0);
      }
      let m = this.input.mouseDown;
      p || !(m && this.domObserver.currentSelection.eq(this.domSelectionRange()) && bm(this) && m.delaySelUpdate()) ? mr(this, p) : (bu(this, e.selection), this.domObserver.setCurSelection()), this.domObserver.start();
    }
    this.updatePluginViews(i), !((r = this.dragging) === null || r === void 0) && r.node && !i.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, i), u == "reset" ? this.dom.scrollTop = 0 : u == "to selection" ? this.scrollToSelection() : h && Gp(h);
  }
  scrollToSelection() {
    let e = this.domSelectionRange().focusNode;
    if (!(!e || !ci(this.dom, e))) {
      if (!this.someProp("handleScrollToSelection", (t) => t(this))) if (this.state.selection instanceof re) {
        let t = this.docView.domAfterPos(this.state.selection.from);
        ee(t) && fc(this, t.getBoundingClientRect(), e);
      } else
        fc(this, this.coordsAtPos(this.state.selection.head, 1), e);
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
        let r = this.directPlugins[t];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
      for (let t = 0; t < this.state.plugins.length; t++) {
        let r = this.state.plugins[t];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
    } else
      for (let t = 0; t < this.pluginViews.length; t++) {
        let r = this.pluginViews[t];
        r.update && r.update(this, e);
      }
  }
  updateDraggedNode(e, t) {
    let r = e.node, i = -1;
    if (r.from < this.state.doc.content.size && this.state.doc.nodeAt(r.from) == r.node)
      i = r.from;
    else {
      let s = r.from + (this.state.doc.content.size - t.doc.content.size);
      (s > 0 && s < this.state.doc.content.size && this.state.doc.nodeAt(s)) == r.node && (i = s);
    }
    this.dragging = new Pu(e.slice, e.move, i < 0 ? void 0 : re.create(this.state.doc, i));
  }
  someProp(e, t) {
    let r = this._props && this._props[e], i;
    if (r != null && (i = t ? t(r) : r)) return i;
    for (let o = 0; o < this.directPlugins.length; o++) {
      let a = this.directPlugins[o].props[e];
      if (a != null && (i = t ? t(a) : a)) return i;
    }
    let s = this.state.plugins;
    if (s) for (let o = 0; o < s.length; o++) {
      let a = s[o].props[e];
      if (a != null && (i = t ? t(a) : a)) return i;
    }
  }
  hasFocus() {
    if (vn) {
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
    this.domObserver.stop(), this.editable && Xp(this.dom), mr(this), this.domObserver.start();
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
    return nm(this, e);
  }
  coordsAtPos(e, t = 1) {
    return uu(this, e, t);
  }
  domAtPos(e, t = 0) {
    return this.docView.domFromPos(e, t);
  }
  nodeDOM(e) {
    let t = this.docView.descAt(e);
    return t ? t.nodeDOM : null;
  }
  posAtDOM(e, t, r = -1) {
    let i = this.docView.posFromDOM(e, t, r);
    if (i == null) throw new RangeError("DOM position not inside the editor");
    return i;
  }
  endOfTextblock(e, t) {
    return am(this, t || this.state, e);
  }
  pasteHTML(e, t) {
    return Es(this, "", e, !1, t || new ClipboardEvent("paste"));
  }
  pasteText(e, t) {
    return Es(this, e, null, !0, t || new ClipboardEvent("paste"));
  }
  serializeForClipboard(e) {
    return il(this, e);
  }
  destroy() {
    this.docView && (Bm(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], pa(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, Lp());
  }
  get isDestroyed() {
    return this.docView == null;
  }
  dispatchEvent(e) {
    return Lm(this, e);
  }
  domSelectionRange() {
    let e = this.dom.isConnected !== !1 && this.domSelection();
    return e ? Qt && this.root.nodeType === 11 && qp(this.dom.ownerDocument) == this.dom && cg(this, e) || e : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 };
  }
  domSelection() {
    return this.root.getSelection();
  }
}
Vu.prototype.dispatch = function(n) {
  let e = this._props.dispatchTransaction;
  e ? e.call(this, n) : this.updateState(this.state.apply(n));
};
function Pc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return e.class = "ProseMirror", e.contenteditable = String(n.editable), n.someProp("attributes", (t) => {
    if (typeof t == "function" && (t = t(n.state)), t) for (let r in t)
      r == "class" ? e.class += " " + t[r] : r == "style" ? e.style = (e.style ? e.style + ";" : "") + t[r] : !e[r] && r != "contenteditable" && r != "nodeName" && (e[r] = String(t[r]));
  }), e.translate || (e.translate = "no"), [Jn.node(0, n.state.doc.content.size, e)];
}
function Bc(n) {
  if (n.markCursor) {
    let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), n.cursorWrapper = { dom: e, deco: Jn.widget(n.state.selection.from, e, { raw: !0, marks: n.markCursor }) };
  } else
    n.cursorWrapper = null;
}
function zc(n) {
  return !n.someProp("editable", (e) => e(n.state) === !1);
}
function kg(n, e) {
  let t = Math.min(n.$anchor.sharedDepth(n.head), e.$anchor.sharedDepth(e.head));
  return n.$anchor.start(t) != e.$anchor.start(t);
}
function Lc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  function t(r) {
    for (let i in r) Object.prototype.hasOwnProperty.call(e, i) || (e[i] = r[i]);
  }
  return n.someProp("nodeViews", t), n.someProp("markViews", t), e;
}
function wg(n, e) {
  let t = 0, r = 0;
  for (let i in n) {
    if (n[i] != e[i]) return !0;
    t++;
  }
  for (let i in e) r++;
  return t != r;
}
function Fc(n) {
  if (n.spec.state || n.spec.filterTransaction || n.spec.appendTransaction) throw new RangeError("Plugins passed directly to the view must not have a state component");
}
var Fr = { 8: "Backspace", 9: "Tab", 10: "Enter", 12: "NumLock", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 44: "PrintScreen", 45: "Insert", 46: "Delete", 59: ";", 61: "=", 91: "Meta", 92: "Meta", 106: "*", 107: "+", 108: ",", 109: "-", 110: ".", 111: "/", 144: "NumLock", 145: "ScrollLock", 160: "Shift", 161: "Shift", 162: "Control", 163: "Control", 164: "Alt", 165: "Alt", 173: "-", 186: ";", 187: "=", 188: ",", 189: "-", 190: ".", 191: "/", 192: "`", 219: "[", 220: "\\", 221: "]", 222: "'" }, Eo = { 48: ")", 49: "!", 50: "@", 51: "#", 52: "$", 53: "%", 54: "^", 55: "&", 56: "*", 57: "(", 59: ":", 61: "+", 173: "_", 186: ":", 187: "+", 188: "<", 189: "_", 190: ">", 191: "?", 192: "~", 219: "{", 220: "|", 221: "}", 222: '"' }, xg = typeof navigator < "u" && /Mac/.test(navigator.platform), Sg = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var Ut = 0; Ut < 10; Ut++) Fr[48 + Ut] = Fr[96 + Ut] = String(Ut);
for (var Ut = 1; Ut <= 24; Ut++) Fr[Ut + 111] = "F" + Ut;
for (var Ut = 65; Ut <= 90; Ut++)
  Fr[Ut] = String.fromCharCode(Ut + 32), Eo[Ut] = String.fromCharCode(Ut);
for (var ga in Fr) Eo.hasOwnProperty(ga) || (Eo[ga] = Fr[ga]);
function Cg(n) {
  var e = xg && n.metaKey && n.shiftKey && !n.ctrlKey && !n.altKey || Sg && n.shiftKey && n.key && n.key.length == 1 || n.key == "Unidentified", t = !e && n.key || (n.shiftKey ? Eo : Fr)[n.keyCode] || n.key || "Unidentified";
  return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
}
const Mg = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), Eg = typeof navigator < "u" && /Win/.test(navigator.platform);
function Ng(n) {
  let e = n.split(/-(?!$)/), t = e[e.length - 1];
  t == "Space" && (t = " ");
  let r, i, s, o;
  for (let a = 0; a < e.length - 1; a++) {
    let l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) o = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) i = !0;
    else if (/^s(hift)?$/i.test(l)) s = !0;
    else if (/^mod$/i.test(l))
      Mg ? o = !0 : i = !0;
    else throw new Error("Unrecognized modifier name: " + l);
  }
  return r && (t = "Alt-" + t), i && (t = "Ctrl-" + t), o && (t = "Meta-" + t), s && (t = "Shift-" + t), t;
}
function Tg(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) e[Ng(t)] = n[t];
  return e;
}
function ya(n, e, t = !0) {
  return e.altKey && (n = "Alt-" + n), e.ctrlKey && (n = "Ctrl-" + n), e.metaKey && (n = "Meta-" + n), t && e.shiftKey && (n = "Shift-" + n), n;
}
function Og(n) {
  return new En({ props: { handleKeyDown: Ag(n) } });
}
function Ag(n) {
  let e = Tg(n);
  return function(t, r) {
    let i = Cg(r), s, o = e[ya(i, r)];
    if (o && o(t.state, t.dispatch, t)) return !0;
    if (i.length == 1 && i != " ") {
      if (r.shiftKey) {
        let a = e[ya(i, r, !1)];
        if (a && a(t.state, t.dispatch, t)) return !0;
      }
      if ((r.altKey || r.metaKey || r.ctrlKey) && !(Eg && r.ctrlKey && r.altKey) && (s = Fr[r.keyCode]) && s != i) {
        let a = e[ya(s, r)];
        if (a && a(t.state, t.dispatch, t)) return !0;
      }
    }
    return !1;
  };
}
var No = 200, zt = function() {
};
zt.prototype.append = function(e) {
  return e.length ? (e = zt.from(e), !this.length && e || e.length < No && this.leafAppend(e) || this.length < No && e.leafPrepend(this) || this.appendInner(e)) : this;
};
zt.prototype.prepend = function(e) {
  return e.length ? zt.from(e).append(this) : this;
};
zt.prototype.appendInner = function(e) {
  return new Dg(this, e);
};
zt.prototype.slice = function(e, t) {
  return e === void 0 && (e = 0), t === void 0 && (t = this.length), e >= t ? zt.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, t));
};
zt.prototype.get = function(e) {
  if (!(e < 0 || e >= this.length))
    return this.getInner(e);
};
zt.prototype.forEach = function(e, t, r) {
  t === void 0 && (t = 0), r === void 0 && (r = this.length), t <= r ? this.forEachInner(e, t, r, 0) : this.forEachInvertedInner(e, t, r, 0);
};
zt.prototype.map = function(e, t, r) {
  t === void 0 && (t = 0), r === void 0 && (r = this.length);
  var i = [];
  return this.forEach(function(s, o) {
    return i.push(e(s, o));
  }, t, r), i;
};
zt.from = function(e) {
  return e instanceof zt ? e : e && e.length ? new ju(e) : zt.empty;
};
var ju = (function(n) {
  function e(r) {
    n.call(this), this.values = r;
  }
  n && (e.__proto__ = n), e.prototype = Object.create(n && n.prototype), e.prototype.constructor = e;
  var t = { length: { configurable: !0 }, depth: { configurable: !0 } };
  return e.prototype.flatten = function() {
    return this.values;
  }, e.prototype.sliceInner = function(i, s) {
    return i == 0 && s == this.length ? this : new e(this.values.slice(i, s));
  }, e.prototype.getInner = function(i) {
    return this.values[i];
  }, e.prototype.forEachInner = function(i, s, o, a) {
    for (var l = s; l < o; l++)
      if (i(this.values[l], a + l) === !1)
        return !1;
  }, e.prototype.forEachInvertedInner = function(i, s, o, a) {
    for (var l = s - 1; l >= o; l--)
      if (i(this.values[l], a + l) === !1)
        return !1;
  }, e.prototype.leafAppend = function(i) {
    if (this.length + i.length <= No)
      return new e(this.values.concat(i.flatten()));
  }, e.prototype.leafPrepend = function(i) {
    if (this.length + i.length <= No)
      return new e(i.flatten().concat(this.values));
  }, t.length.get = function() {
    return this.values.length;
  }, t.depth.get = function() {
    return 0;
  }, Object.defineProperties(e.prototype, t), e;
})(zt);
zt.empty = new ju([]);
var Dg = (function(n) {
  function e(t, r) {
    n.call(this), this.left = t, this.right = r, this.length = t.length + r.length, this.depth = Math.max(t.depth, r.depth) + 1;
  }
  return n && (e.__proto__ = n), e.prototype = Object.create(n && n.prototype), e.prototype.constructor = e, e.prototype.flatten = function() {
    return this.left.flatten().concat(this.right.flatten());
  }, e.prototype.getInner = function(r) {
    return r < this.left.length ? this.left.get(r) : this.right.get(r - this.left.length);
  }, e.prototype.forEachInner = function(r, i, s, o) {
    var a = this.left.length;
    if (i < a && this.left.forEachInner(r, i, Math.min(s, a), o) === !1 || s > a && this.right.forEachInner(r, Math.max(i - a, 0), Math.min(this.length, s) - a, o + a) === !1)
      return !1;
  }, e.prototype.forEachInvertedInner = function(r, i, s, o) {
    var a = this.left.length;
    if (i > a && this.right.forEachInvertedInner(r, i - a, Math.max(s, a) - a, o + a) === !1 || s < a && this.left.forEachInvertedInner(r, Math.min(i, a), s, o) === !1)
      return !1;
  }, e.prototype.sliceInner = function(r, i) {
    if (r == 0 && i == this.length)
      return this;
    var s = this.left.length;
    return i <= s ? this.left.slice(r, i) : r >= s ? this.right.slice(r - s, i - s) : this.left.slice(r, s).append(this.right.slice(0, i - s));
  }, e.prototype.leafAppend = function(r) {
    var i = this.right.leafAppend(r);
    if (i)
      return new e(this.left, i);
  }, e.prototype.leafPrepend = function(r) {
    var i = this.left.leafPrepend(r);
    if (i)
      return new e(i, this.right);
  }, e.prototype.appendInner = function(r) {
    return this.left.depth >= Math.max(this.right.depth, r.depth) + 1 ? new e(this.left, new e(this.right, r)) : new e(this, r);
  }, e;
})(zt);
const _g = 500;
class Hn {
  constructor(e, t) {
    this.items = e, this.eventCount = t;
  }
  popEvent(e, t) {
    if (this.eventCount == 0) return null;
    let r = this.items.length;
    for (; ; r--)
      if (this.items.get(r - 1).selection) {
        --r;
        break;
      }
    let i, s;
    t && (i = this.remapping(r, this.items.length), s = i.maps.length);
    let o = e.tr, a, l, d = [], u = [];
    return this.items.forEach((f, h) => {
      if (!f.step) {
        i || (i = this.remapping(r, h + 1), s = i.maps.length), s--, u.push(f);
        return;
      }
      if (i) {
        u.push(new Qn(f.map));
        let p = f.step.map(i.slice(s)), m;
        p && o.maybeStep(p).doc && (m = o.mapping.maps[o.mapping.maps.length - 1], d.push(new Qn(m, void 0, void 0, d.length + u.length))), s--, m && i.appendMap(m, s);
      } else
        o.maybeStep(f.step);
      if (f.selection)
        return a = i ? f.selection.map(i.slice(s)) : f.selection, l = new Hn(this.items.slice(0, r).append(u.reverse().concat(d)), this.eventCount - 1), !1;
    }, this.items.length, 0), { remaining: l, transform: o, selection: a };
  }
  addTransform(e, t, r, i) {
    let s = [], o = this.eventCount, a = this.items, l = !i && a.length ? a.get(a.length - 1) : null;
    for (let u = 0; u < e.steps.length; u++) {
      let f = e.steps[u].invert(e.docs[u]), h = new Qn(e.mapping.maps[u], f, t), p;
      (p = l && l.merge(h)) && (h = p, u ? s.pop() : a = a.slice(0, a.length - 1)), s.push(h), t && (o++, t = void 0), i || (l = h);
    }
    let d = o - r.depth;
    return d > Rg && (a = Ig(a, d), o -= d), new Hn(a.append(s), o);
  }
  remapping(e, t) {
    let r = new Ss();
    return this.items.forEach((i, s) => {
      let o = i.mirrorOffset != null && s - i.mirrorOffset >= e ? r.maps.length - i.mirrorOffset : void 0;
      r.appendMap(i.map, o);
    }, e, t), r;
  }
  addMaps(e) {
    return this.eventCount == 0 ? this : new Hn(this.items.append(e.map((t) => new Qn(t))), this.eventCount);
  }
  rebased(e, t) {
    if (!this.eventCount) return this;
    t = Math.min(this.items.length, t);
    let r = [], i = this.items.length - t, s = e.mapping, o = e.steps.length, a = this.eventCount;
    this.items.forEach((h) => {
      h.selection && a--;
    }, i);
    let l = t;
    this.items.forEach((h) => {
      let p = s.getMirror(--l);
      if (p == null) return;
      o = Math.min(o, p);
      let m = s.maps[p];
      if (h.step) {
        let v = e.steps[p].invert(e.docs[p]), k = h.selection && h.selection.map(s.slice(l + 1, p));
        k && a++, r.push(new Qn(m, v, k));
      } else
        r.push(new Qn(m));
    }, i);
    let d = [];
    for (let h = t; h < o; h++) d.push(new Qn(s.maps[h]));
    let u = this.items.slice(0, i).append(d).append(r), f = new Hn(u, a);
    return f.emptyItemCount() > _g && (f = f.compress(this.items.length - r.length)), f;
  }
  emptyItemCount() {
    let e = 0;
    return this.items.forEach((t) => {
      t.step || e++;
    }), e;
  }
  compress(e = this.items.length) {
    let t = this.remapping(0, e), r = t.maps.length, i = [], s = 0;
    return this.items.forEach((o, a) => {
      if (a >= e)
        i.push(o), o.selection && s++;
      else if (o.step) {
        let l = o.step.map(t.slice(r)), d = l && l.getMap();
        if (r--, d && t.appendMap(d, r), l) {
          let u = o.selection && o.selection.map(t.slice(r));
          u && s++;
          let f = new Qn(d.invert(), l, u), h, p = i.length - 1;
          (h = i.length && i[p].merge(f)) ? i[p] = h : i.push(f);
        }
      } else o.map && r--;
    }, this.items.length, 0), new Hn(zt.from(i.reverse()), s);
  }
}
Hn.empty = new Hn(zt.empty, 0);
function Ig(n, e) {
  let t;
  return n.forEach((r, i) => {
    if (r.selection && e-- == 0)
      return t = i, !1;
  }), n.slice(t);
}
class Qn {
  constructor(e, t, r, i) {
    this.map = e, this.step = t, this.selection = r, this.mirrorOffset = i;
  }
  merge(e) {
    if (this.step && e.step && !e.selection) {
      let t = e.step.merge(this.step);
      if (t) return new Qn(t.getMap().invert(), t, this.selection);
    }
  }
}
class Ar {
  constructor(e, t, r, i, s) {
    this.done = e, this.undone = t, this.prevRanges = r, this.prevTime = i, this.prevComposition = s;
  }
}
const Rg = 20;
function Pg(n, e, t, r) {
  let i = t.getMeta(nr), s;
  if (i) return i.historyState;
  t.getMeta(Wu) && (n = new Ar(n.done, n.undone, null, 0, -1));
  let o = t.getMeta("appendedTransaction");
  if (t.steps.length == 0)
    return n;
  if (o && o.getMeta(nr))
    return o.getMeta(nr).redo ? new Ar(n.done.addTransform(t, void 0, r, fo(e)), n.undone, Vc(t.mapping.maps), n.prevTime, n.prevComposition) : new Ar(n.done, n.undone.addTransform(t, void 0, r, fo(e)), null, n.prevTime, n.prevComposition);
  if (t.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) {
    let a = t.getMeta("composition"), l = n.prevTime == 0 || !o && n.prevComposition != a && (n.prevTime < (t.time || 0) - r.newGroupDelay || !Bg(t, n.prevRanges)), d = o ? va(n.prevRanges, t.mapping) : Vc(t.mapping.maps);
    return new Ar(n.done.addTransform(t, l ? e.selection.getBookmark() : void 0, r, fo(e)), Hn.empty, d, t.time, a ?? n.prevComposition);
  } else return (s = t.getMeta("rebased")) ? new Ar(n.done.rebased(t, s), n.undone.rebased(t, s), va(n.prevRanges, t.mapping), n.prevTime, n.prevComposition) : new Ar(n.done.addMaps(t.mapping.maps), n.undone.addMaps(t.mapping.maps), va(n.prevRanges, t.mapping), n.prevTime, n.prevComposition);
}
function Bg(n, e) {
  if (!e) return !1;
  if (!n.docChanged) return !0;
  let t = !1;
  return n.mapping.maps[0].forEach((r, i) => {
    for (let s = 0; s < e.length; s += 2) r <= e[s + 1] && i >= e[s] && (t = !0);
  }), t;
}
function Vc(n) {
  let e = [];
  for (let t = n.length - 1; t >= 0 && e.length == 0; t--) n[t].forEach((r, i, s, o) => e.push(s, o));
  return e;
}
function va(n, e) {
  if (!n) return null;
  let t = [];
  for (let r = 0; r < n.length; r += 2) {
    let i = e.map(n[r], 1), s = e.map(n[r + 1], -1);
    i <= s && t.push(i, s);
  }
  return t;
}
function zg(n, e, t) {
  let r = fo(e), i = nr.get(e).spec.config, s = (t ? n.undone : n.done).popEvent(e, r);
  if (!s) return null;
  let o = s.selection.resolve(s.transform.doc), a = (t ? n.done : n.undone).addTransform(s.transform, e.selection.getBookmark(), i, r), l = new Ar(t ? a : s.remaining, t ? s.remaining : a, null, 0, -1);
  return s.transform.setSelection(o).setMeta(nr, { redo: t, historyState: l });
}
let ba = !1, jc = null;
function fo(n) {
  let e = n.plugins;
  if (jc != e) {
    ba = !1, jc = e;
    for (let t = 0; t < e.length; t++) if (e[t].spec.historyPreserveItems) {
      ba = !0;
      break;
    }
  }
  return ba;
}
function Wr(n) {
  return n.setMeta(Wu, !0);
}
const nr = new Yn("history"), Wu = new Yn("closeHistory");
function Qk(n = {}) {
  return n = { depth: n.depth || 100, newGroupDelay: n.newGroupDelay || 500 }, new En({ key: nr, state: { init() {
    return new Ar(Hn.empty, Hn.empty, null, 0, -1);
  }, apply(e, t, r) {
    return Pg(t, r, e, n);
  } }, config: n, props: { handleDOMEvents: { beforeinput(e, t) {
    let r = t.inputType, i = r == "historyUndo" ? Lg : r == "historyRedo" ? Fg : null;
    return !i || !e.editable ? !1 : (t.preventDefault(), i(e.state, e.dispatch));
  } } } });
}
function Uu(n, e) {
  return (t, r) => {
    let i = nr.getState(t);
    if (!i || (n ? i.undone : i.done).eventCount == 0) return !1;
    if (r) {
      let s = zg(i, t, n);
      s && r(e ? s.scrollIntoView() : s);
    }
    return !0;
  };
}
const Lg = Uu(!1, !0), Fg = Uu(!0, !0);
function Zk(n) {
  let e = nr.getState(n);
  return e ? e.done.eventCount : 0;
}
function e1(n) {
  let e = nr.getState(n);
  return e ? e.undone.eventCount : 0;
}
function t1(n) {
  return n.getMeta(nr) != null;
}
function Fo(n) {
  const { state: e, transaction: t } = n;
  let { selection: r } = t, { doc: i } = t, { storedMarks: s } = t;
  return { ...e, apply: e.apply.bind(e), applyTransaction: e.applyTransaction.bind(e), plugins: e.plugins, schema: e.schema, reconfigure: e.reconfigure.bind(e), toJSON: e.toJSON.bind(e), get storedMarks() {
    return s;
  }, get selection() {
    return r;
  }, get doc() {
    return i;
  }, get tr() {
    return r = t.selection, i = t.doc, s = t.storedMarks, t;
  } };
}
var Di = class qu {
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
    const { rawCommands: e, editor: t, state: r } = this, { view: i } = t, { tr: s } = r, o = this.buildProps(s);
    return Object.fromEntries(Object.entries(e).map(([a, l]) => [a, (...u) => {
      const f = l(...u)(o);
      return !s.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(s), f;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, t = !0) {
    const { rawCommands: r, editor: i, state: s } = this, { view: o } = i, a = [], l = !!e, d = e || s.tr, u = () => (!l && t && !d.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(d), a.every((h) => h === !0)), f = { ...Object.fromEntries(Object.entries(r).map(([h, p]) => [h, (...v) => {
      const k = this.buildProps(d, t), w = p(...v)(k);
      return a.push(w), f;
    }])), run: u };
    return f;
  }
  static createFakeChain() {
    const e = new Proxy({}, { get: (t, r) => {
      if (r !== "then")
        return r === "run" ? () => !1 : () => e;
    } });
    return e;
  }
  createCan(e) {
    const { rawCommands: t, state: r } = this, i = !1, s = e || r.tr, o = this.buildProps(s, i);
    return { ...Object.fromEntries(Object.entries(t).map(([a, l]) => [a, (...d) => l(...d)({ ...o, dispatch: void 0 })])), chain: () => this.createChain(s, i) };
  }
  static createFallbackCan() {
    const e = qu.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, r) => {
      if (r !== "then")
        return r === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: r, editor: i, state: s } = this, { view: o } = i, a = { tr: e, editor: i, view: o, state: Fo({ state: s, transaction: e }), dispatch: t ? () => {
    } : void 0, chain: () => this.createChain(e, t), can: () => this.createCan(e), get commands() {
      return Object.fromEntries(Object.entries(r).map(([l, d]) => [l, (...u) => d(...u)(a)]));
    } };
    return a;
  }
};
const Vg = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), jg = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Wg = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: s, $to: o }) => {
    n.doc.nodesBetween(s.pos, o.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: d, mapping: u } = e, f = d.resolve(u.map(l)), h = d.resolve(u.map(l + a.nodeSize)), p = f.blockRange(h);
      if (!p) return;
      const m = ji(p);
      if (a.type.isTextblock) {
        const { defaultType: v } = f.parent.contentMatchAt(f.index());
        e.setNodeMarkup(p.start, v);
      }
      (m || m === 0) && e.lift(p, m);
    });
  }), !0;
}, Ug = (n) => (e) => n(e), qg = () => ({ state: n, dispatch: e }) => eu(n, e), Kg = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, s = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const o = r.mapping.map(e);
  return r.insert(o, s.content), r.setSelection(new oe(r.doc.resolve(Math.max(o - 1, 0)))), !0;
}, Hg = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, r = t.$anchor.node();
  if (r.content.size > 0) return !1;
  const i = n.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1) if (i.node(s).type === r.type) {
    if (e) {
      const o = i.before(s), a = i.after(s);
      n.delete(o, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function Lt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Jg = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = Lt(n, t.schema), s = e.selection.$anchor;
  for (let o = s.depth; o > 0; o -= 1) if (s.node(o).type === i) {
    if (r) {
      const a = s.before(o), l = s.after(o);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, $g = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, Yg = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Wc = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Yg(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Gg = (n, e, t) => ({ from: Wc(n, t, "left"), to: Wc(e, t, "right") }), Xg = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = n.selection instanceof oe ? n.selection.$from.marksAcross(n.selection.$to) : null, s = t.steps.length;
    r.forEach((o) => {
      const a = t.mapping.slice(s), l = t.doc.resolve(a.map(o.$from.pos)), d = t.doc.resolve(a.map(o.$to.pos)), { from: u, to: f } = Gg(l, d, n.schema);
      t.deleteRange(u, f);
    }), t.selection.empty || t.setSelection(oe.near(t.doc.resolve(t.selection.from))), i && t.ensureMarks(i), t.scrollIntoView(), e(t);
  }
  return !0;
}, Qg = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Zg = () => ({ state: n, dispatch: e }) => Sp(n, e);
function dl(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function To(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : dl(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ku(n, e, t = {}) {
  return n.find((r) => r.type === e && To(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Uc(n, e, t = {}) {
  return !!Ku(n, e, t);
}
function ul(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((d) => d.type === e);
    l && (t = l.attrs);
  }
  if (!Ku([...r.node.marks], e, t)) return;
  let i = r.index, s = n.start() + r.offset, o = i + 1, a = s + r.node.nodeSize;
  for (; i > 0 && Uc([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, s -= n.parent.child(i).nodeSize;
  for (; o < n.parent.childCount && Uc([...n.parent.child(o).marks], e, t); )
    a += n.parent.child(o).nodeSize, o += 1;
  return { from: s, to: a };
}
function gr(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const ey = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const s = gr(n, r.schema), { doc: o, selection: a } = t, { $from: l, from: d, to: u } = a;
  if (i) {
    const f = ul(l, s, e);
    if (f && f.from <= d && f.to >= u) {
      const h = oe.create(o, f.from, f.to);
      t.setSelection(h);
    }
  }
  return !0;
}, ty = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Hu(n) {
  return n instanceof oe;
}
function Zr(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function ja(n, e = null) {
  if (!e) return null;
  const t = Se.atStart(n), r = Se.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, s = r.to;
  return e === "all" ? oe.create(n, Zr(0, i, s), Zr(n.content.size, i, s)) : oe.create(n, Zr(e, i, s), Zr(e, i, s));
}
function qc() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Oo() {
  return ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function ny() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const ry = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: s }) => {
  e = { scrollIntoView: !0, ...e };
  const o = () => {
    (Oo() || qc()) && r.dom.focus(), ny() && !Oo() && !qc() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (s && n === null && !Hu(t.state.selection))
    return o(), !0;
  const a = ja(i.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return s && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), o()), !0;
}, iy = (n, e) => (t) => n.every((r, i) => e(r, { ...t, index: i })), sy = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({ from: t.selection.from, to: t.selection.to }, n, e), Ju = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Ju(r);
  }
  return n;
};
function no(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Ju(t);
}
function $u(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Bi(n, e, t) {
  if ($u(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = { slice: !0, parseOptions: {}, ...t };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return N.fromArray(n.map((o) => e.nodeFromJSON(o)));
    const s = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && s.check(), s;
  } catch (s) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: s });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", s), Bi("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let o = !1, a = "";
      const l = new lo({ topNode: e.spec.topNode, marks: e.spec.marks, nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: { content: "inline*", group: "block", parseDOM: [{ tag: "*", getAttrs: (d) => (o = !0, a = typeof d == "string" ? d : d.outerHTML, null) }] } }) });
      if (t.slice ? Rr.fromSchema(l).parseSlice(no(n), t.parseOptions) : Rr.fromSchema(l).parse(no(n), t.parseOptions), t.errorOnInvalidContent && o) throw new Error("[tiptap error]: Invalid HTML content", { cause: new Error(`Invalid element found: ${a}`) });
    }
    const s = Rr.fromSchema(e);
    return t.slice ? s.parseSlice(no(n), t.parseOptions).content : s.parse(no(n), t.parseOptions);
  }
  return Bi("", e, t);
}
function Yu(n) {
  return !("type" in n);
}
function Gu(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof kt || i instanceof Bt)) return;
  const s = n.mapping.maps[r];
  let o = 0;
  s.forEach((a, l, d, u) => {
    o === 0 && (o = u);
  }), n.setSelection(Se.near(n.doc.resolve(o), t));
}
const oy = (n, e, t) => ({ tr: r, dispatch: i, editor: s }) => {
  if (i) {
    t = { parseOptions: s.options.parseOptions, updateSelection: !0, applyInputRules: !1, applyPasteRules: !1, ...t };
    let a;
    const l = (k) => {
      s.emit("contentError", { editor: s, error: k, disableCollaboration: () => {
        "collaboration" in s.storage && typeof s.storage.collaboration == "object" && s.storage.collaboration && (s.storage.collaboration.isDisabled = !0);
      } });
    }, d = { preserveWhitespace: "full", ...t.parseOptions };
    if (!t.errorOnInvalidContent && !s.options.enableContentCheck && s.options.emitContentError) try {
      Bi(e, s.schema, { parseOptions: d, errorOnInvalidContent: !0 });
    } catch (k) {
      l(k);
    }
    try {
      var o;
      a = Bi(e, s.schema, { parseOptions: d, errorOnInvalidContent: (o = t.errorOnInvalidContent) !== null && o !== void 0 ? o : s.options.enableContentCheck });
    } catch (k) {
      return l(k), !1;
    }
    let { from: u, to: f } = typeof n == "number" ? { from: n, to: n } : { from: n.from, to: n.to }, h = !0, p = !0;
    const m = Yu(a) ? a.content : [a];
    if (m.forEach((k) => {
      k.check(), h = h ? k.isText && k.marks.length === 0 : !1, p = p ? k.isBlock : !1;
    }), u === f && p) {
      const { parent: k } = r.doc.resolve(u);
      k.isTextblock && !k.type.spec.code && !k.childCount && (u -= 1, f += 1);
    }
    let v;
    if (h)
      Array.isArray(e) ? v = e.map((k) => k.text || "").join("") : $u(e) ? v = m.map((k) => {
        var w;
        return (w = k.text) !== null && w !== void 0 ? w : "";
      }).join("") : typeof e == "object" && e && e.text ? v = e.text : v = e, r.insertText(v, u, f);
    else {
      v = N.from(m);
      const k = r.doc.resolve(u), w = k.node(), P = k.parentOffset === 0, B = w.isText || w.isTextblock, K = w.content.size > 0;
      P && B && K && p && (u = Math.max(0, u - 1)), r.replaceWith(u, f, m);
    }
    t.updateSelection && Gu(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", { from: u, text: v }), t.applyPasteRules && r.setMeta("applyPasteRules", { from: u, text: v });
  }
  return !0;
};
function Xu(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const ay = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: s, content: o, updateSelection: a = !0 } = n;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const d = Xu(l.parent.contentMatchAt(l.index()));
  if (!d) return !1;
  const u = Object.keys(d.spec.attrs || {}), f = s ? Object.fromEntries(Object.entries(s).filter(([p]) => u.includes(p))) : {};
  let h;
  if (o) {
    const p = Bi(o, r.schema);
    h = d.createAndFill(f, p);
  } else h = d.createAndFill(f);
  return h ? (t && (e.insert(l.pos, h), a && Gu(e, e.steps.length - 1, -1)), !0) : !1;
}, ly = () => ({ state: n, dispatch: e }) => kp(n, e), cy = () => ({ state: n, dispatch: e }) => wp(n, e), dy = () => ({ state: n, dispatch: e }) => Jd(n, e), uy = () => ({ state: n, dispatch: e }) => Xd(n, e), Qu = (n, e) => {
  const t = n.resolve(e), r = t.nodeBefore, i = t.nodeAfter;
  return !r || !i ? !1 : !r.type.spec.isolating && !i.type.spec.isolating;
}, fy = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Io(n.doc, n.selection.$from.pos, -1);
    return r == null || !Qu(n.doc, r) ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, hy = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Io(n.doc, n.selection.$from.pos, 1);
    return r == null || !Qu(n.doc, r) ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, py = () => ({ state: n, dispatch: e }) => vp(n, e), my = () => ({ state: n, dispatch: e }) => bp(n, e);
function Zu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function gy(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, i, s, o;
  for (let a = 0; a < e.length - 1; a += 1) {
    const l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) o = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) i = !0;
    else if (/^s(hift)?$/i.test(l)) s = !0;
    else if (/^mod$/i.test(l))
      Oo() || Zu() ? o = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), o && (t = `Meta-${t}`), s && (t = `Shift-${t}`), t;
}
const yy = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const s = gy(n).split(/-(?!$)/), o = s.find((d) => !["Alt", "Ctrl", "Meta", "Shift"].includes(d)), a = new KeyboardEvent("keydown", { key: o === "Space" ? " " : o, altKey: s.includes("Alt"), ctrlKey: s.includes("Ctrl"), metaKey: s.includes("Meta"), shiftKey: s.includes("Shift"), bubbles: !0, cancelable: !0 }), l = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (d) => d(t, a));
  });
  return l == null || l.steps.forEach((d) => {
    const u = d.map(r.mapping);
    u && i && r.maybeStep(u);
  }), !0;
};
function Ts(n, e, t = {}) {
  const { from: r, to: i, empty: s } = n.selection, o = e ? Lt(e, n.schema) : null, a = [];
  n.doc.nodesBetween(r, i, (u, f) => {
    if (u.isText) return;
    const h = Math.max(r, f), p = Math.min(i, f + u.nodeSize);
    a.push({ node: u, from: h, to: p });
  });
  const l = i - r, d = a.filter((u) => o ? o.name === u.node.type.name : !0).filter((u) => To(u.node.attrs, t, { strict: !1 }));
  return s ? !!d.length : d.reduce((u, f) => u + f.to - f.from, 0) >= l;
}
const vy = (n, e = {}) => ({ state: t, dispatch: r }) => Ts(t, Lt(n, t.schema), e) ? xp(t, r) : !1, by = () => ({ state: n, dispatch: e }) => tu(n, e), ky = (n) => ({ state: e, dispatch: t }) => {
  const r = Lt(n, e.schema);
  return Rp(r)(e, t);
}, wy = () => ({ state: n, dispatch: e }) => Zd(n, e);
function Vo(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Kc(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const xy = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let s = null, o = null;
  const a = Vo(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (s = Lt(n, r.schema)), a === "mark" && (o = gr(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((d) => {
    r.doc.nodesBetween(d.$from.pos, d.$to.pos, (u, f) => {
      s && s === u.type && (l = !0, i && t.setNodeMarkup(f, void 0, Kc(u.attrs, e))), o && u.marks.length && u.marks.forEach((h) => {
        o === h.type && (l = !0, i && t.addMark(f, f + u.nodeSize, o.create(Kc(h.attrs, e))));
      });
    });
  }), l;
}, Sy = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Cy = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Cn(n.doc);
    n.setSelection(t);
  }
  return !0;
}, My = () => ({ state: n, dispatch: e }) => Yd(n, e), Ey = () => ({ state: n, dispatch: e }) => Qd(n, e), Ny = () => ({ state: n, dispatch: e }) => Ep(n, e), Ty = () => ({ state: n, dispatch: e }) => Op(n, e), Oy = () => ({ state: n, dispatch: e }) => Tp(n, e);
function Wa(n, e, t = {}, r = {}) {
  return Bi(n, e, { slice: !1, parseOptions: t, errorOnInvalidContent: r.errorOnInvalidContent });
}
const Ay = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: s, dispatch: o, commands: a }) => {
  const { doc: l } = s;
  if (r.preserveWhitespace !== "full") {
    const d = Wa(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (o) {
      const u = Yu(d) ? d.content : [d];
      s.replaceWith(0, l.content.size, u).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return o && s.setMeta("preventUpdate", !t), a.insertContentAt({ from: 0, to: l.content.size }, n, { parseOptions: r, errorOnInvalidContent: e ?? i.options.enableContentCheck });
};
function ef(n, e) {
  const t = gr(e, n.schema), { from: r, to: i, empty: s } = n.selection, o = [];
  s ? (n.storedMarks && o.push(...n.storedMarks), o.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (l) => {
    o.push(...l.marks);
  });
  const a = o.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function Dy(n, e) {
  const t = new jd(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function n1(n, e, t) {
  const r = [];
  return n.nodesBetween(e.from, e.to, (i, s) => {
    t(i) && r.push({ node: i, pos: s });
  }), r;
}
function _y(n, e) {
  for (let t = n.depth; t > 0; t -= 1) {
    const r = n.node(t);
    if (e(r)) return { pos: t > 0 ? n.before(t) : 0, start: n.start(t), depth: t, node: r };
  }
}
function jo(n) {
  return (e) => _y(e.$from, n);
}
function $(n, e, t) {
  return n.config[e] === void 0 && n.parent ? $(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({ ...t, parent: n.parent ? $(n.parent, e, t) : null }) : n.config[e];
}
function fl(n) {
  return n.map((e) => {
    const t = $(e, "addExtensions", { name: e.name, options: e.options, storage: e.storage });
    return t ? [e, ...fl(t())] : e;
  }).flat(10);
}
function hl(n, e) {
  const t = ui.fromSchema(e).serializeFragment(n), r = document.implementation.createHTMLDocument().createElement("div");
  return r.appendChild(t), r.innerHTML;
}
function tf(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of n) {
    var r;
    const s = (r = t.get(i.type)) !== null && r !== void 0 ? r : /* @__PURE__ */ new Map();
    s.set(i.name, i), t.set(i.type, s);
  }
  return [...Object.values(e.nodes), ...Object.values(e.marks)].flatMap((i) => {
    var s;
    return Object.entries((s = i.spec.attrs) !== null && s !== void 0 ? s : {}).map(([o, a]) => {
      var l;
      const d = (l = t.get(i.name)) === null || l === void 0 ? void 0 : l.get(o), u = Object.hasOwn(a, "default");
      return { type: i.name, name: o, attribute: { rendered: !0, renderHTML: null, parseHTML: null, keepOnSplit: !0, ...d == null ? void 0 : d.attribute, default: a.default, isRequired: !u, validate: a.validate } };
    });
  });
}
const Iy = { content: "string", marks: "string", group: "string", inline: "boolean", atom: "boolean", selectable: "boolean", draggable: "boolean", code: "boolean", whitespace: ["pre", "normal"], definingAsContext: "boolean", definingForContent: "boolean", defining: "boolean", isolating: "boolean", linebreakReplacement: "boolean" }, Ry = { inclusive: "boolean", excludes: "string", group: "string", spanning: "boolean", code: "boolean" };
function Py(n, e, t) {
  return Object.fromEntries(Object.entries(e).flatMap(([r, i]) => {
    const s = n[r];
    if (s === void 0) return [];
    if (!(typeof i == "string" ? typeof s === i : typeof s == "string" && i.includes(s))) throw new RangeError(`Invalid schemaSpec field '${t}.${r}'`);
    return [[r, s]];
  }));
}
function Hc(n, e, t, r) {
  return { ...Object.fromEntries(Object.entries(e).filter(([i]) => i !== "attrs" && !Object.hasOwn(r, i))), ...Py(t, r, n), attrs: t.attrs };
}
function Jc(n, e, t) {
  for (const r of Object.keys(e)) if (!Object.hasOwn(n, r)) throw new RangeError(`schemaSpec requires a local ${t} extension named '${r}'`);
  for (const r of Object.keys(n)) if (!Object.hasOwn(e, r)) throw new RangeError(`Local ${t} extension '${r}' is not in schemaSpec`);
}
function By(n, e) {
  Jc(n.nodes, e.nodes, "node"), Jc(n.marks, e.marks, "mark");
  let t = e.spec.nodes, r = e.spec.marks;
  return e.spec.nodes.forEach((i, s) => {
    t = t.update(i, Hc(i, n.nodes[i], s, Iy));
  }), e.spec.marks.forEach((i, s) => {
    r = r.update(i, Hc(i, n.marks[i], s, Ry));
  }), { topNode: e.topNodeType.name, nodes: t, marks: r };
}
function nf(n) {
  const e = n.filter((t, r) => n.indexOf(t) !== r);
  return Array.from(new Set(e));
}
function zi(n) {
  return { baseExtensions: n.filter((e) => e.type === "extension"), nodeExtensions: n.filter((e) => e.type === "node"), markExtensions: n.filter((e) => e.type === "mark") };
}
function pl(n) {
  const e = [], { nodeExtensions: t, markExtensions: r } = zi(n), i = [...t, ...r], s = { default: null, validate: void 0, rendered: !0, renderHTML: null, parseHTML: null, keepOnSplit: !0, isRequired: !1 }, o = t.filter((d) => d.name !== "text").map((d) => d.name), a = r.map((d) => d.name), l = [...o, ...a];
  return n.forEach((d) => {
    const u = $(d, "addGlobalAttributes", { name: d.name, options: d.options, storage: d.storage, extensions: i });
    u && u().forEach((f) => {
      let h;
      Array.isArray(f.types) ? h = f.types : f.types === "*" ? h = l : f.types === "nodes" ? h = o : f.types === "marks" ? h = a : h = [], h.forEach((p) => {
        Object.entries(f.attributes).forEach(([m, v]) => {
          e.push({ type: p, name: m, attribute: { ...s, ...v } });
        });
      });
    });
  }), i.forEach((d) => {
    const u = $(d, "addAttributes", { name: d.name, options: d.options, storage: d.storage });
    if (!u) return;
    const f = u();
    Object.entries(f).forEach(([h, p]) => {
      const m = { ...s, ...p };
      typeof (m == null ? void 0 : m.default) == "function" && (m.default = m.default()), m != null && m.isRequired && (m == null ? void 0 : m.default) === void 0 && delete m.default, e.push({ type: d.name, name: h, attribute: m });
    });
  }), e;
}
function Ua(n) {
  return typeof n == "function";
}
function Le(n, e = void 0, ...t) {
  return Ua(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function zy(n = {}) {
  return Object.keys(n).length === 0 && n.constructor === Object;
}
function Ly(n) {
  const e = [];
  let t = "", r = !1, i = !1, s = 0;
  const o = n.length;
  for (let a = 0; a < o; a += 1) {
    const l = n[a];
    if (l === "'" && !i) {
      r = !r, t += l;
      continue;
    }
    if (l === '"' && !r) {
      i = !i, t += l;
      continue;
    }
    if (!r && !i) {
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
function $c(n) {
  const e = [], t = Ly(n || ""), r = t.length;
  for (let i = 0; i < r; i += 1) {
    const s = t[i], o = s.indexOf(":");
    if (o === -1) continue;
    const a = s.slice(0, o).trim(), l = s.slice(o + 1).trim();
    a && l && e.push([a, l]);
  }
  return e;
}
function Fy(...n) {
  return n.filter((e) => !!e).reduce((e, t) => {
    const r = { ...e };
    return Object.entries(t).forEach(([i, s]) => {
      if (i === "__proto__") {
        Object.defineProperty(r, i, { configurable: !0, enumerable: !0, value: s, writable: !0 });
        return;
      }
      if (!r[i]) {
        r[i] = s;
        return;
      }
      if (i === "class") {
        const o = s ? String(s).split(" ") : [], a = r[i] ? r[i].split(" ") : [], l = o.filter((d) => !a.includes(d));
        r[i] = [...a, ...l].join(" ");
      } else if (i === "style") {
        const o = new Map([...$c(r[i]), ...$c(s)]);
        r[i] = Array.from(o.entries()).map(([a, l]) => `${a}: ${l}`).join("; ");
      } else r[i] = s;
    }), r;
  }, {});
}
function Ao(n, e) {
  return e.filter((t) => t.type === n.type.name).filter((t) => t.attribute.rendered).map((t) => t.attribute.renderHTML ? t.attribute.renderHTML(n.attrs) || {} : { [t.name]: n.attrs[t.name] }).reduce((t, r) => Fy(t, r), {});
}
function Vy(n) {
  return typeof n != "string" ? n : n.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(n) : n === "true" ? !0 : n === "false" ? !1 : n;
}
function Yc(n, e) {
  return "style" in n ? n : { ...n, getAttrs: (t) => {
    const r = n.getAttrs ? n.getAttrs(t) : n.attrs;
    if (r === !1) return !1;
    const i = e.reduce((s, o) => {
      const a = o.attribute.parseHTML ? o.attribute.parseHTML(t) : Vy(t.getAttribute(o.name));
      return a == null ? s : { ...s, [o.name]: a };
    }, {});
    return { ...r, ...i };
  } };
}
function Gc(n) {
  return Object.fromEntries(Object.entries(n).filter(([e, t]) => e === "attrs" && zy(t) ? !1 : t != null));
}
function Xc(n) {
  var e, t;
  const r = {};
  return !(!(n == null || (e = n.attribute) === null || e === void 0) && e.isRequired) && "default" in ((n == null ? void 0 : n.attribute) || {}) && (r.default = n.attribute.default), (n == null || (t = n.attribute) === null || t === void 0 ? void 0 : t.validate) !== void 0 && (r.validate = n.attribute.validate), [n.name, r];
}
function Qc(n, e, t = pl(n)) {
  var r;
  const { nodeExtensions: i, markExtensions: s } = zi(n);
  return { topNode: (r = i.find((o) => $(o, "topNode"))) === null || r === void 0 ? void 0 : r.name, nodes: Object.fromEntries(i.map((o) => {
    const a = t.filter((p) => p.type === o.name), l = { name: o.name, options: o.options, storage: o.storage, editor: e }, d = Gc({ ...n.reduce((p, m) => {
      const v = $(m, "extendNodeSchema", l);
      return { ...p, ...v ? v(o) : {} };
    }, {}), content: Le($(o, "content", l)), marks: Le($(o, "marks", l)), group: Le($(o, "group", l)), inline: Le($(o, "inline", l)), atom: Le($(o, "atom", l)), selectable: Le($(o, "selectable", l)), draggable: Le($(o, "draggable", l)), code: Le($(o, "code", l)), whitespace: Le($(o, "whitespace", l)), linebreakReplacement: Le($(o, "linebreakReplacement", l)), defining: Le($(o, "defining", l)), isolating: Le($(o, "isolating", l)), attrs: Object.fromEntries(a.map(Xc)) }), u = Le($(o, "parseHTML", l));
    u && (d.parseDOM = u.map((p) => Yc(p, a)));
    const f = $(o, "renderHTML", l);
    f && (d.toDOM = (p) => f({ node: p, HTMLAttributes: Ao(p, a) }));
    const h = $(o, "renderText", l);
    return h && (d.toText = h), [o.name, d];
  })), marks: Object.fromEntries(s.map((o) => {
    const a = t.filter((h) => h.type === o.name), l = { name: o.name, options: o.options, storage: o.storage, editor: e }, d = Gc({ ...n.reduce((h, p) => {
      const m = $(p, "extendMarkSchema", l);
      return { ...h, ...m ? m(o) : {} };
    }, {}), inclusive: Le($(o, "inclusive", l)), excludes: Le($(o, "excludes", l)), group: Le($(o, "group", l)), spanning: Le($(o, "spanning", l)), code: Le($(o, "code", l)), attrs: Object.fromEntries(a.map(Xc)) }), u = Le($(o, "parseHTML", l));
    u && (d.parseDOM = u.map((h) => Yc(h, a)));
    const f = $(o, "renderHTML", l);
    return f && (d.toDOM = (h) => f({ mark: h, HTMLAttributes: Ao(h, a) })), [o.name, d];
  })) };
}
function jy(n, e, t) {
  if (t === void 0) return new lo(Qc(n, e));
  const r = nf(n.filter((o) => o.type !== "extension").map((o) => o.name));
  if (r.length) throw new RangeError(`Duplicate local schema types: ${r.join(", ")}`);
  const i = new lo(t), s = Qc(n, e, tf(pl(n), i));
  return new lo(By(s, i));
}
function vs(n) {
  return n.sort((t, r) => {
    const i = $(t, "priority") || 100, s = $(r, "priority") || 100;
    return i > s ? -1 : i < s ? 1 : 0;
  });
}
function rf(n) {
  const e = vs(fl(n)), t = nf(e.map((r) => r.name));
  return t.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${t.map((r) => `'${r}'`).join(", ")}]. This can lead to issues.`), e;
}
function sf(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: s = `

`, textSerializers: o = {} } = t || {};
  let a = "";
  return n.nodesBetween(r, i, (l, d, u, f) => {
    l.isBlock && d > r && (a += s);
    const h = o == null ? void 0 : o[l.type.name];
    if (h)
      return u && (a += h({ node: l, pos: d, parent: u, index: f, range: e })), !1;
    if (l.isText) {
      var p;
      a += l == null || (p = l.text) === null || p === void 0 ? void 0 : p.slice(Math.max(r, d) - d, i - d);
    }
  }), a;
}
function Wy(n, e) {
  return sf(n, { from: 0, to: n.content.size }, e);
}
function of(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Uy(n, e) {
  const t = Lt(e, n.schema), { from: r, to: i } = n.selection, s = [];
  n.doc.nodesBetween(r, i, (a) => {
    s.push(a);
  });
  const o = s.reverse().find((a) => a.type.name === t.name);
  return o ? { ...o.attrs } : {};
}
function qy(n, e) {
  const t = Vo(typeof e == "string" ? e : e.name, n.schema);
  return t === "node" ? Uy(n, e) : t === "mark" ? ef(n, e) : {};
}
function Ky(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function Hy(n) {
  const e = Ky(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, s) => s !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function af(n) {
  const { mapping: e, steps: t } = n, r = [], i = e.invert();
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
      const f = l.map(d, -1), h = l.map(u), p = i.map(f, -1), m = i.map(h);
      r.push({ oldRange: { from: p, to: m }, newRange: { from: f, to: h } });
    });
  }), Hy(r);
}
function lf(n, e, t) {
  const r = [];
  return n === e ? t.resolve(n).marks().forEach((i) => {
    const s = ul(t.resolve(n), i.type);
    s && r.push({ mark: i, ...s });
  }) : t.nodesBetween(n, e, (i, s) => {
    !i || (i == null ? void 0 : i.nodeSize) === void 0 || r.push(...i.marks.map((o) => ({ from: s, to: s + i.nodeSize, mark: o })));
  }), r;
}
const r1 = (n, e, t, r = 20) => {
  const i = n.doc.resolve(t);
  let s = r, o = null;
  for (; s > 0 && o === null; ) {
    const a = i.node(s);
    (a == null ? void 0 : a.type.name) === e ? o = a : s -= 1;
  }
  return [o, s];
}, i1 = (n) => {
  const e = n.depth - 1;
  if (e < 0) return null;
  const t = n.index(e);
  return t === 0 ? null : n.node(e).child(t - 1);
};
function Ci(n, e) {
  return e.nodes[n] || e.marks[n] || null;
}
function ho(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((s) => s.type === e && s.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
const Jy = (n, e = 500) => {
  let t = "";
  const r = n.parentOffset;
  return n.parent.nodesBetween(Math.max(0, r - e), r, (i, s, o, a) => {
    var l, d;
    const u = ((l = (d = i.type.spec).toText) === null || l === void 0 ? void 0 : l.call(d, { node: i, pos: s, parent: o, index: a })) || i.textContent || "%leaf%";
    t += i.isAtom && !i.isText ? u : u.slice(0, Math.max(0, r - s));
  }), t;
};
function qa(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, s = e ? gr(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => s ? s.name === u.type.name : !0).find((u) => To(u.attrs, t, { strict: !1 }));
  let o = 0;
  const a = [];
  if (i.forEach(({ $from: u, $to: f }) => {
    const h = u.pos, p = f.pos;
    n.doc.nodesBetween(h, p, (m, v) => {
      if (s && m.inlineContent && !m.type.allowsMarkType(s)) return !1;
      if (!m.isText && !m.marks.length) return;
      const k = Math.max(h, v), w = Math.min(p, v + m.nodeSize), P = w - k;
      o += P, a.push(...m.marks.map((B) => ({ mark: B, from: k, to: w })));
    });
  }), o === 0) return !1;
  const l = a.filter((u) => s ? s.name === u.mark.type.name : !0).filter((u) => To(u.mark.attrs, t, { strict: !1 })).reduce((u, f) => u + f.to - f.from, 0), d = a.filter((u) => s ? u.mark.type !== s && u.mark.type.excludes(s) : !0).reduce((u, f) => u + f.to - f.from, 0);
  return (l > 0 ? l + d : l) >= o;
}
function $y(n, e, t = {}) {
  if (!e) return Ts(n, null, t) || qa(n, null, t);
  const r = Vo(e, n.schema);
  return r === "node" ? Ts(n, e, t) : r === "mark" ? qa(n, e, t) : !1;
}
const s1 = (n, e) => {
  const { $from: t, $to: r, $anchor: i } = n.selection;
  if (e) {
    const s = jo((a) => a.type.name === e)(n.selection);
    if (!s) return !1;
    const o = n.doc.resolve(s.pos + 1);
    return i.pos + 1 === o.end();
  }
  return !(r.parentOffset < r.parent.nodeSize - 2 || t.pos !== r.pos);
}, o1 = (n) => {
  const { $from: e, $to: t } = n.selection;
  return !(e.parentOffset > 0 || e.pos !== t.pos);
};
function Zc(n, e) {
  return Array.isArray(e) ? e.some((t) => (typeof t == "string" ? t : t.name) === n.name) : e;
}
function is(n, e) {
  const { nodeExtensions: t } = zi(e), r = t.find((s) => s.name === n);
  if (!r) return !1;
  const i = Le($(r, "group", { name: r.name, options: r.options, storage: r.storage }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function ml(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
  if (t) {
    if (n.type.name === "hardBreak") return !0;
    if (n.isText) {
      var r;
      return !/\S/.test((r = n.text) !== null && r !== void 0 ? r : "");
    }
  }
  if (n.isText) return !n.text;
  if (n.isAtom || n.isLeaf) return !1;
  if (n.content.childCount === 0) return !0;
  if (e) {
    let i = !0;
    return n.content.forEach((s) => {
      i !== !1 && (ml(s, { ignoreWhitespace: t, checkChildren: e }) || (i = !1));
    }), i;
  }
  return !1;
}
function a1(n) {
  return n instanceof re;
}
function Yy(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  return !(typeof e.apply != "function" || typeof e.getMap != "function" || typeof e.invert != "function" || typeof e.map != "function" || typeof e.merge != "function" || typeof e.toJSON != "function");
}
function Gy(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  if (!Yy(e)) return !1;
  const t = e.toJSON();
  return !(t === null || typeof t != "object" || t.stepType !== "replace");
}
var cf = class df {
  constructor(e) {
    this.position = e;
  }
  static fromJSON(e) {
    return new df(e.position);
  }
  toJSON() {
    return { position: this.position };
  }
};
function Xy(n, e) {
  const t = e.mapping.mapResult(n.position);
  return { position: new cf(t.pos), mapResult: t };
}
function Qy(n) {
  return new cf(n);
}
function Zy(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Hu(r) && (i = r.$cursor), i) {
    var s;
    const a = (s = n.storedMarks) !== null && s !== void 0 ? s : i.marks();
    return i.parent.type.allowsMarkType(t) && (!!t.isInSet(a) || !a.some((l) => l.type.excludes(t)));
  }
  const { ranges: o } = r;
  return o.some(({ $from: a, $to: l }) => {
    let d = a.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(a.pos, l.pos, (u, f, h) => {
      if (d) return !1;
      if (u.isInline) {
        const p = !h || h.type.allowsMarkType(t), m = !!t.isInSet(u.marks) || !u.marks.some((v) => v.type.excludes(t));
        d = p && m;
      }
      return !d;
    }), d;
  });
}
const ev = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: s } = t, { empty: o, ranges: a } = s, l = gr(n, r.schema);
  if (i)
    if (o) {
      const d = ef(r, l);
      t.addStoredMark(l.create({ ...d, ...e }));
    } else a.forEach((d) => {
      const u = d.$from.pos, f = d.$to.pos;
      r.doc.nodesBetween(u, f, (h, p) => {
        const m = Math.max(p, u), v = Math.min(p + h.nodeSize, f);
        h.marks.find((k) => k.type === l) ? h.marks.forEach((k) => {
          l === k.type && t.addMark(m, v, l.create({ ...k.attrs, ...e }));
        }) : t.addMark(m, v, l.create(e));
      });
    });
  return Zy(r, t, l);
}, tv = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), nv = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const s = Lt(n, t.schema);
  let o;
  return t.selection.$anchor.sameParent(t.selection.$head) && (o = t.selection.$anchor.parent.attrs), s.isTextblock ? i().command(({ commands: a }) => cc(s, { ...o, ...e })(t) ? !0 : a.clearNodes()).command(({ state: a }) => cc(s, { ...o, ...e })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, rv = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = Zr(n, 0, r.content.size), s = re.create(r, i);
    e.setSelection(s);
  }
  return !0;
}, iv = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: s } = r;
  let o, a;
  return typeof e == "number" ? (o = e, a = e) : e && "from" in e && "to" in e ? (o = e.from, a = e.to) : (o = s.from, a = s.to), i && t.doc.nodesBetween(o, a, (l, d) => {
    l.isText || t.setNodeMarkup(d, void 0, { ...l.attrs, dir: n });
  }), !0;
}, sv = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: s } = typeof n == "number" ? { from: n, to: n } : n, o = oe.atStart(r).from, a = oe.atEnd(r).to, l = Zr(i, o, a), d = Zr(s, o, a), u = oe.create(r, l, d);
    e.setSelection(u);
  }
  return !0;
}, ov = (n) => ({ state: e, dispatch: t }) => {
  const r = Lt(n, e.schema);
  return zp(r)(e, t);
};
function ed(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const av = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: s, doc: o } = e, { $from: a, $to: l } = s, d = i.extensionManager.attributes, u = ho(d, a.node().type.name, a.node().attrs);
  if (s instanceof re && s.node.isBlock)
    return !a.parentOffset || !pr(o, a.pos) ? !1 : (r && (n && ed(t, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const f = l.parentOffset === l.parent.content.size, h = a.depth === 0 ? void 0 : Xu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let p = f && h ? [{ type: h, attrs: u }] : void 0;
  const m = s instanceof oe && !s.empty ? ur.create({ doc: e.doc, selection: s }).tr.deleteSelection() : null, v = m ? m.doc : e.doc, k = m ? m.mapping.map(a.pos) : a.pos;
  let w = pr(v, k, 1, p);
  if (!p && !w && pr(v, k, 1, h ? [{ type: h }] : void 0) && (w = !0, p = h ? [{ type: h, attrs: u }] : void 0), r) {
    if (w) {
      const P = e.steps.length;
      if (s instanceof oe && e.deleteSelection(), e.split(e.mapping.slice(P).map(a.pos), 1, p), h && !f && !a.parentOffset && a.parent.type !== h) {
        const B = e.mapping.slice(P).map(a.before()), K = e.doc.resolve(B);
        a.node(-1).canReplaceWith(K.index(), K.index() + 1, h) && e.setNodeMarkup(e.mapping.slice(P).map(a.before()), h);
      }
    }
    n && ed(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return w;
}, lv = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: s }) => {
  const o = Lt(n, r.schema), { $from: a, $to: l } = r.selection, d = r.selection.node;
  if (d && d.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== o) return !1;
  const f = s.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== o || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (i) {
      var h;
      let K = N.empty;
      const pe = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let te = a.depth - pe; te >= a.depth - 3; te -= 1) K = N.from(a.node(te).copy(K));
      const Oe = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, G = { ...ho(f, a.node().type.name, a.node().attrs), ...e }, ie = ((h = o.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(G)) || void 0;
      K = K.append(N.from(o.createAndFill(null, ie) || void 0));
      const ue = a.before(a.depth - (pe - 1));
      t.replace(ue, a.after(-Oe), new V(K, 4 - pe, 0));
      let ye = -1;
      t.doc.nodesBetween(ue, t.doc.content.size, (te, ae) => {
        if (ye > -1) return !1;
        te.isTextblock && te.content.size === 0 && (ye = ae + 1);
      }), ye > -1 && t.setSelection(oe.near(t.doc.resolve(ye))), t.scrollIntoView();
    }
    return !0;
  }
  const p = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = { ...ho(f, u.type.name, u.attrs), ...e }, v = { ...ho(f, a.node().type.name, a.node().attrs), ...e }, k = a.parentOffset === 0 && a.index(-1) === 0, w = a.before(-1);
  t.delete(a.pos, l.pos);
  const P = k ? u.attrs : m, B = p ? [{ type: o, attrs: P }, { type: p, attrs: v }] : [{ type: o, attrs: P }];
  if (!pr(t.doc, a.pos, 2)) return !1;
  if (i) {
    const { selection: K, storedMarks: pe } = r, { splittableMarks: Oe } = s.extensionManager, G = pe || K.$to.parentOffset && K.$from.marks();
    if (t.split(a.pos, 2, B).scrollIntoView(), k && t.setNodeMarkup(w, void 0, m), !G || !i) return !0;
    const ie = G.filter((ue) => Oe.includes(ue.type.name));
    t.ensureMarks(ie);
  }
  return !0;
};
function uf(n, e, t) {
  if (!n.validContent(e)) return null;
  try {
    return n.create(t, e);
  } catch {
    return null;
  }
}
function gl(n, e) {
  if (n.pendingContent.length === 0) return !0;
  const t = uf(e, N.from(n.pendingContent));
  return t ? (n.items.push(t), n.pendingContent = [], !0) : !1;
}
function cv(n, e, t) {
  return t.validContent(N.from([...e.pendingContent, n])) ? (e.pendingContent.push(n), !0) : !gl(e, t) || !t.validContent(N.from(n)) ? !1 : (e.pendingContent.push(n), !0);
}
function dv(n, e, t, r) {
  const i = r(n, t);
  if (!i) return !1;
  const s = uf(t.listType, N.from(i), n.attrs);
  return s ? t.itemType.validContent(N.from([...e.pendingContent, s])) ? (e.pendingContent.push(s), !0) : gl(e, t.itemType) ? (e.items.push(...i), !0) : !1 : !1;
}
function uv(n, e, t) {
  const r = { items: [], pendingContent: [] };
  for (let i = 0; i < n.childCount; i += 1) {
    const s = n.child(i);
    if (!(e.isListNode(s) ? dv(s, r, e, t) : cv(s, r, e.itemType))) return null;
  }
  return gl(r, e.itemType) ? r.items : null;
}
function ff(n, e) {
  const t = [];
  for (let r = 0; r < n.childCount; r += 1) {
    const i = uv(n.child(r), e, ff);
    if (!i) return null;
    t.push(...i);
  }
  return t;
}
function td(n, e) {
  let t = null;
  return n.descendants((r, i) => r !== e ? !0 : (t = i, !1)), t;
}
function nd(n) {
  return !n || n === "1" ? null : n;
}
function hf(n, e) {
  return nd(n) === nd(e);
}
const ro = (n, e) => {
  const t = jo((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Vr(n.doc, t.pos)) || !hf(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, io = (n, e) => {
  const t = jo((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Vr(n.doc, r)) || !hf(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function fv(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return oe.between(r, i);
}
const hv = (n, e, t, r = {}) => ({ editor: i, tr: s, state: o, dispatch: a, chain: l, commands: d, can: u }) => {
  const { extensions: f, splittableMarks: h } = i.extensionManager, p = Lt(n, o.schema), m = Lt(e, o.schema), { selection: v, storedMarks: k } = o, { $from: w, $to: P } = v, B = w.blockRange(P), K = k || v.$to.parentOffset && v.$from.marks();
  if (!B) return !1;
  const pe = jo((nt) => is(nt.type.name, f))(v), Oe = v.from === 0 && v.to === o.doc.content.size, G = o.doc.content.content, ie = G.length === 1 ? G[0] : null, ue = Oe && ie && is(ie.type.name, f) ? { node: ie, pos: 0 } : null, ye = pe ?? ue, te = !!pe && B.depth >= 1 && B.depth - pe.depth <= 1, ae = !!ue;
  if ((te || ae) && ye) {
    if (ye.node.type === p)
      return Oe && ae ? l().command(({ tr: nt, dispatch: le }) => {
        const Fe = fv(nt);
        return Fe ? (nt.setSelection(Fe), le && le(nt), !0) : !1;
      }).liftListItem(m).run() : d.liftListItem(m);
    if (is(ye.node.type.name, f) && p.validContent(ye.node.content)) return l().command(() => (s.setNodeMarkup(ye.pos, p), !0)).command(() => ro(s, p)).command(() => io(s, p)).run();
    if (is(ye.node.type.name, f)) {
      var dt;
      const nt = (dt = ye.node.firstChild) === null || dt === void 0 ? void 0 : dt.type;
      if (nt && nt !== m) {
        const le = ff(ye.node, { listType: p, itemType: m, isListNode: (U) => is(U.type.name, f) }), Fe = le ? N.from(le) : null;
        return !Fe || !p.validContent(Fe) ? !1 : l().command(() => {
          const { $anchor: U, $head: ve } = s.selection, qe = U.parent, Ft = ve.parent, un = U.parentOffset, fn = ve.parentOffset;
          let ke;
          try {
            ke = p.create(r, Fe);
          } catch {
            return !1;
          }
          if (s.replaceWith(ye.pos, ye.pos + ye.node.nodeSize, ke), qe.inlineContent && Ft.inlineContent) {
            const Ae = td(ke, qe), xt = td(ke, Ft);
            if (Ae !== null && xt !== null) {
              const mt = ye.pos + Ae + 2 + un, Zt = ye.pos + xt + 2 + fn;
              s.setSelection(oe.create(s.doc, mt, Zt));
            }
          }
          return !0;
        }).command(() => ro(s, p)).command(() => io(s, p)).run();
      }
    }
  }
  return !t || !K || !a ? l().command(() => u().wrapInList(p, r) ? !0 : d.clearNodes()).wrapInList(p, r).command(() => ro(s, p)).command(() => io(s, p)).run() : l().command(() => {
    const nt = u().wrapInList(p, r), le = K.filter((Fe) => h.includes(Fe.type.name));
    return s.ensureMarks(le), nt ? !0 : d.clearNodes();
  }).wrapInList(p, r).command(() => ro(s, p)).command(() => io(s, p)).run();
}, pv = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: s = !1 } = t, o = gr(n, r.schema);
  return qa(r, o, e) ? i.unsetMark(o, { extendEmptyMarkRange: s }) : i.setMark(o, e);
}, mv = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const s = Lt(n, r.schema), o = Lt(e, r.schema), a = Ts(r, s, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? i.setNode(o, l) : i.setNode(s, { ...l, ...t });
}, gv = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = Lt(n, t.schema);
  return Ts(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, yv = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const i = t[r];
    let s;
    if (i.spec.isInputRules && (s = i.getState(n))) {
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
}, vv = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: i = !1 } = n, { selection: s } = e, { empty: o, ranges: a } = s;
  if (o) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (t) {
    const d = Object.values(r.schema.marks).filter((u) => i || !l.includes(u.name));
    a.forEach((u) => {
      for (const f of d) e.removeMark(u.$from.pos, u.$to.pos, f);
    });
  }
  return !0;
}, bv = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: s = !1 } = e, { selection: o } = t, a = gr(n, r.schema), { $from: l, empty: d, ranges: u } = o;
  if (!i) return !0;
  if (d && s) {
    var f;
    let { from: h, to: p } = o;
    const m = ul(l, a, (f = l.marks().find((v) => v.type === a)) === null || f === void 0 ? void 0 : f.attrs);
    m && (h = m.from, p = m.to), t.removeMark(h, p, a);
  } else u.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, kv = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let s, o;
  return typeof n == "number" ? (s = n, o = n) : n && "from" in n && "to" in n ? (s = n.from, o = n.to) : (s = i.from, o = i.to), r && e.doc.nodesBetween(s, o, (a, l) => {
    if (a.isText) return;
    const d = { ...a.attrs };
    delete d.dir, e.setNodeMarkup(l, void 0, d);
  }), !0;
}, wv = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let s = null, o = null;
  const a = Vo(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (s = Lt(n, r.schema)), a === "mark" && (o = gr(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((d) => {
    const u = d.$from.pos, f = d.$to.pos;
    let h, p, m, v;
    t.selection.empty ? r.doc.nodesBetween(u, f, (k, w) => {
      s && s === k.type && (l = !0, m = Math.max(w, u), v = Math.min(w + k.nodeSize, f), h = w, p = k);
    }) : r.doc.nodesBetween(u, f, (k, w) => {
      w < u && s && s === k.type && (l = !0, m = Math.max(w, u), v = Math.min(w + k.nodeSize, f), h = w, p = k), w >= u && w <= f && (s && s === k.type && (l = !0, i && t.setNodeMarkup(w, void 0, { ...k.attrs, ...e })), o && k.marks.length && k.marks.forEach((P) => {
        if (o === P.type && (l = !0, i)) {
          const B = Math.max(w, u), K = Math.min(w + k.nodeSize, f);
          t.addMark(B, K, o.create({ ...P.attrs, ...e }));
        }
      }));
    }), p && (h !== void 0 && i && t.setNodeMarkup(h, void 0, { ...p.attrs, ...e }), o && p.marks.length && p.marks.forEach((k) => {
      o === k.type && i && t.addMark(m, v, o.create({ ...k.attrs, ...e }));
    }));
  }), l;
}, Ti = new Yn("__tiptap_decorations__"), xv = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Ti, { type: "force", name: n }), !0), Sv = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Lt(n, t.schema);
  return Ap(i, e)(t, r);
}, Cv = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Lt(n, t.schema);
  return Dp(i, e)(t, r);
};
var Mv = yp({ blur: () => Vg, clearContent: () => jg, clearNodes: () => Wg, command: () => Ug, createParagraphNear: () => qg, cut: () => Kg, deleteCurrentNode: () => Hg, deleteNode: () => Jg, deleteRange: () => $g, deleteSelection: () => Xg, enter: () => Qg, exitCode: () => Zg, extendMarkRange: () => ey, first: () => ty, focus: () => ry, forEach: () => iy, insertContent: () => sy, insertContentAt: () => oy, insertDefaultBlock: () => ay, joinBackward: () => dy, joinDown: () => cy, joinForward: () => uy, joinItemBackward: () => fy, joinItemForward: () => hy, joinTextblockBackward: () => py, joinTextblockForward: () => my, joinUp: () => ly, keyboardShortcut: () => yy, lift: () => vy, liftEmptyBlock: () => by, liftListItem: () => ky, newlineInCode: () => wy, resetAttributes: () => xy, scrollIntoView: () => Sy, selectAll: () => Cy, selectNodeBackward: () => My, selectNodeForward: () => Ey, selectParentNode: () => Ny, selectTextblockEnd: () => Ty, selectTextblockStart: () => Oy, setContent: () => Ay, setMark: () => ev, setMeta: () => tv, setNode: () => nv, setNodeSelection: () => rv, setTextDirection: () => iv, setTextSelection: () => sv, sinkListItem: () => ov, splitBlock: () => av, splitListItem: () => lv, toggleList: () => hv, toggleMark: () => pv, toggleNode: () => mv, toggleWrap: () => gv, undoInputRule: () => yv, unsetAllMarks: () => vv, unsetMark: () => bv, unsetTextDirection: () => kv, updateAttributes: () => wv, updateDecorations: () => xv, wrapIn: () => Sv, wrapInList: () => Cv });
const Oi = /* @__PURE__ */ new WeakMap();
function Ev(n, e) {
  var t;
  Oi.set(n, ((t = Oi.get(n)) !== null && t !== void 0 ? t : 0) + 1);
  try {
    return e();
  } finally {
    var r;
    const i = ((r = Oi.get(n)) !== null && r !== void 0 ? r : 1) - 1;
    i > 0 ? Oi.set(n, i) : Oi.delete(n);
  }
}
function Nv(n) {
  return Oi.has(n);
}
var Tv = class {
  constructor() {
    this.callbacks = {};
  }
  on(n, e) {
    return this.callbacks[n] || (this.callbacks[n] = []), this.callbacks[n].push(e), this;
  }
  emit(n, ...e) {
    const t = this.callbacks[n];
    return t && t.forEach((r) => r.apply(this, e)), this;
  }
  off(n, e) {
    const t = this.callbacks[n];
    return t && (e ? this.callbacks[n] = t.filter((r) => r !== e) : delete this.callbacks[n]), this;
  }
  once(n, e) {
    const t = (...r) => {
      this.off(n, t), e.apply(this, r);
    };
    return this.on(n, t);
  }
  removeAllListeners() {
    this.callbacks = {};
  }
};
const pf = typeof process < "u" && process.env.NODE_ENV !== "production";
function Ov(n) {
  return n.kind === "widget";
}
function mf(n, e) {
  const t = [], r = /* @__PURE__ */ new Set();
  for (const i of n)
    i.kind === "widget" && Ov(i) && r.add(i.key), t.push(i.toPMDecoration(e));
  return { decorations: t, widgetKeys: r };
}
function Av(n, e, t) {
  const { decorations: r, widgetKeys: i } = mf(e, t);
  return { set: ct.create(n, r), widgetKeys: i };
}
function gf({ position: n, from: e, to: t, docSize: r }) {
  return n < e ? !1 : n < t ? !0 : n === t && t === r;
}
function Dv({ decorations: n, from: e, to: t, docSize: r, extensionName: i, warnedExtensions: s }) {
  return n.filter((o) => gf({ position: o.anchor, from: e, to: t, docSize: r }) ? !0 : (o.anchor === t || s.has(i) || (s.add(i), console.warn(`[tiptap warn]: Extension "${i}" returned a decoration outside the requested range [${e}, ${t}). It was ignored.`)), !1));
}
function yf(n) {
  var e;
  const t = (e = n.spec) === null || e === void 0 ? void 0 : e.key;
  return typeof t == "string" ? t : void 0;
}
function _v(n) {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  for (const o of n.find()) {
    var r, i, s;
    const a = yf(o);
    if (!a) continue;
    const l = (r = o.spec.extensionName) !== null && r !== void 0 ? r : "unknown", d = (i = e.get(a)) !== null && i !== void 0 ? i : /* @__PURE__ */ new Set();
    d.add(l), e.set(a, d), t.set(a, ((s = t.get(a)) !== null && s !== void 0 ? s : 0) + 1);
  }
  return Array.from(e, ([o, a]) => ({ key: o, extensions: a })).filter(({ key: o }) => {
    var a;
    return ((a = t.get(o)) !== null && a !== void 0 ? a : 0) > 1;
  });
}
function vf(n) {
  return n.jsonID === "attr";
}
function Iv(n) {
  let e = !1;
  if (n.getMap().forEach(() => {
    e = !0;
  }), e || vf(n)) return !0;
  const t = n;
  return typeof t.from == "number" && typeof t.to == "number";
}
function Rv(n, e) {
  let t = null, r = 0, i = 0;
  for (let s = 0; s < n.childCount && !(i > e.to); s += 1) {
    const o = i + n.child(s).nodeSize;
    o >= e.from && (t === null && (t = i), r = o), i = o;
  }
  return t === null ? null : { from: t, to: r };
}
function Pv(n, e) {
  if (n.steps.some((s) => !Iv(s))) return { type: "full" };
  const t = af(n).map(({ newRange: s }) => s);
  n.steps.forEach((s, o) => {
    if (!vf(s)) return;
    const a = n.mapping.slice(o);
    t.push({ from: a.map(s.pos, -1), to: a.map(s.pos + 1) });
  });
  const r = [];
  for (const s of t) {
    const o = Rv(e, s);
    o && r.push(o);
  }
  r.sort((s, o) => s.from - o.from);
  const i = [];
  for (const s of r) {
    const o = i[i.length - 1];
    o && s.from <= o.to ? o.to = Math.max(o.to, s.to) : i.push({ ...s });
  }
  return { type: "ranges", ranges: i };
}
function bf(n, e, t, r) {
  return n.map(e, t, { onRemove: (i) => {
    const s = i == null ? void 0 : i.key;
    typeof s == "string" && r.delete(s);
  } });
}
function Bv(n, e, t) {
  var r, i;
  const s = (r = e.decorationSetsByExtension[n]) !== null && r !== void 0 ? r : ct.empty, o = new Set((i = e.widgetKeysByExtension[n]) !== null && i !== void 0 ? i : []);
  return { set: bf(s, t.mapping, t.doc, o), widgetKeys: o };
}
function rd(n, e) {
  const t = Object.values(e).flatMap((r) => r.find());
  return ct.create(n, t);
}
function id(n) {
  const e = /* @__PURE__ */ new Set();
  for (const t of Object.values(n)) for (const r of t) e.add(r);
  return e;
}
function zv(n, e) {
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
function Lv(n, e, t) {
  return t ? !0 : n.update === "manual" ? !1 : n.shouldUpdate ? n.shouldUpdate(e) : e.tr.docChanged;
}
const Fv = /* @__PURE__ */ new Set();
var Vv = class {
  constructor(n) {
    this.warnedWidgetKeys = /* @__PURE__ */ new Set(), this.warnedOutOfRangeExtensions = /* @__PURE__ */ new Set(), this.handleBeforeTransaction = ({ nextState: e }) => {
      const t = Ti.getState(e);
      t && this.warnDuplicateWidgetKeys(t);
    }, this.editor = n.editor, this.entries = this.resolveEntries(n.entries), this.entries.forEach(({ name: e, spec: t }) => zv(e, t)), this.plugin = this.entries.length > 0 ? this.createPlugin() : null, this.editor.on("beforeTransaction", this.handleBeforeTransaction);
  }
  destroy() {
    this.editor.off("beforeTransaction", this.handleBeforeTransaction);
  }
  liveWidgetKeys() {
    var n, e;
    return (n = (e = Ti.getState(this.editor.state)) === null || e === void 0 ? void 0 : e.widgetKeys) !== null && n !== void 0 ? n : Fv;
  }
  get mountedView() {
    return this.editor.isDestroyed ? null : this.editor.view;
  }
  resolveEntries(n) {
    const e = [];
    for (const { name: t, addDecorations: r } of n) {
      const i = r();
      i && e.push({ name: t, spec: i });
    }
    return e;
  }
  createPlugin() {
    const { editor: n, entries: e } = this;
    return new En({ key: Ti, state: { init: (t, r) => {
      const i = {}, s = {};
      for (const { name: a, spec: l } of e) {
        const { set: d, widgetKeys: u } = this.buildFullSet(a, l, r);
        i[a] = d, s[a] = u;
      }
      const o = { decorationSetsByExtension: i, widgetKeysByExtension: s, mergedDecorationSet: this.buildMergedSet(r.doc, i), widgetKeys: id(s) };
      return this.warnDuplicateWidgetKeys(o), o;
    }, apply: (t, r, i, s) => {
      const o = t.getMeta(Ti), a = (o == null ? void 0 : o.type) === "force" && !o.name, l = (o == null ? void 0 : o.type) === "force" ? o.name : void 0, d = {}, u = {}, f = /* @__PURE__ */ new Set();
      return Ev(n, () => {
        for (const { name: h, spec: p } of e) {
          const m = a || l === h;
          if (Lv(p, { editor: n, tr: t, oldState: i, newState: s }, m))
            if (p.update === "changedRanges" && t.docChanged && !m) {
              const v = this.applyChangedRangesRecompute(h, p, r, t, s);
              d[h] = v.set, u[h] = v.widgetKeys, f.add(h);
            } else {
              const { set: v, widgetKeys: k } = this.buildFullSet(h, p, s);
              d[h] = v, u[h] = k, f.add(h);
            }
          else {
            const v = Bv(h, r, t);
            d[h] = v.set, u[h] = v.widgetKeys;
          }
        }
      }), f.size === 0 && !t.docChanged ? r : { decorationSetsByExtension: d, widgetKeysByExtension: u, mergedDecorationSet: this.mergeAfterApply({ entries: e, previous: r, tr: t, decorationSetsByExtension: d, recomputedNames: f }), widgetKeys: id(u) };
    } }, props: { decorations(t) {
      var r, i;
      return (r = (i = Ti.getState(t)) === null || i === void 0 ? void 0 : i.mergedDecorationSet) !== null && r !== void 0 ? r : ct.empty;
    } } });
  }
  applyChangedRangesRecompute(n, e, t, r, i) {
    const s = Pv(r, i.doc);
    return s.type === "full" ? this.buildFullSet(n, e, i) : this.rebuildRanges(n, e, t, r, i, s.ranges);
  }
  rebuildRanges(n, e, t, r, i, s) {
    var o, a;
    const l = (o = t.decorationSetsByExtension[n]) !== null && o !== void 0 ? o : ct.empty, d = new Set((a = t.widgetKeysByExtension[n]) !== null && a !== void 0 ? a : []);
    let u = bf(l, r.mapping, r.doc, d);
    const f = i.doc.content.size;
    for (const { from: h, to: p } of s) {
      const m = u.find(h, p).filter((w) => gf({ position: w.from, from: h, to: p, docSize: f }));
      for (const w of m) {
        const P = yf(w);
        P && d.delete(P);
      }
      u = u.remove(m);
      const { decorations: v, widgetKeys: k } = mf(Dv({ decorations: this.runCreate(n, "createInRange", () => e.createInRange({ editor: this.editor, state: i, view: this.mountedView, from: h, to: p })), from: h, to: p, docSize: f, extensionName: n, warnedExtensions: this.warnedOutOfRangeExtensions }), n);
      u = u.add(i.doc, v);
      for (const w of k) d.add(w);
    }
    return { set: u, widgetKeys: d };
  }
  buildFullSet(n, e, t) {
    const r = this.runCreate(n, "create", () => e.create({ editor: this.editor, state: t, view: this.mountedView }));
    return Av(t.doc, r, n);
  }
  runCreate(n, e, t) {
    try {
      return t();
    } catch (r) {
      return console.error(`[tiptap error]: Extension "${n}" threw in \`addDecorations().${e}()\`. Its decorations were dropped for this update.`, r), [];
    }
  }
  warnDuplicateWidgetKeys(n) {
    if (!pf) return;
    if (n.widgetKeys.size === 0) {
      this.warnedWidgetKeys.clear();
      return;
    }
    const e = _v(n.mergedDecorationSet), t = new Set(e.map(({ key: r }) => r));
    for (const { key: r, extensions: i } of e) {
      if (this.warnedWidgetKeys.has(r)) continue;
      const s = Array.from(i).map((o) => `"${o}"`).join(", ");
      console.warn(`[tiptap warn]: Duplicate widget decoration key "${r}" in extension${i.size === 1 ? "" : "s"} ${s}. Widget decoration keys must be globally unique, otherwise ProseMirror misplaces the widget DOM. Use a stable, unique key (e.g. \`comment-\${id}\`).`);
    }
    this.warnedWidgetKeys = t;
  }
  buildMergedSet(n, e) {
    const t = Object.keys(e);
    return t.length === 1 ? e[t[0]] : rd(n, e);
  }
  mergeAfterApply({ entries: n, previous: e, tr: t, decorationSetsByExtension: r, recomputedNames: i }) {
    return n.length === 1 ? r[n[0].name] : i.size === 0 ? e.mergedDecorationSet.map(t.mapping, t.doc) : rd(t.doc, r);
  }
};
function l1(n, e) {
  const { selection: t } = n, { $from: r } = t;
  if (t instanceof re) {
    const s = r.index();
    return r.parent.canReplaceWith(s, s + 1, e);
  }
  let i = r.depth;
  for (; i >= 0; ) {
    const s = r.index(i);
    if (r.node(i).contentMatchAt(s).matchType(e)) return !0;
    i -= 1;
  }
  return !1;
}
function jv(n, e, t) {
  const r = document.querySelector("style[data-tiptap-style]");
  if (r !== null) return r;
  const i = document.createElement("style");
  return e && i.setAttribute("nonce", e), i.setAttribute("data-tiptap-style", ""), i.innerHTML = n, document.getElementsByTagName("head")[0].appendChild(i), i;
}
function Wv(n) {
  return typeof n == "number";
}
function Uv(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function so(n) {
  return Uv(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function c1(n) {
  return typeof n == "string" && n.trim().length > 0 && !/[;{}]/.test(n);
}
function qv(n, e) {
  return n.replace(/^[ \t]*/, (t) => {
    let i = 0;
    for (const s of t) i += s === "	" ? 4 - i % 4 : 1;
    return " ".repeat(Math.max(0, i - e));
  });
}
function Kv(n, e) {
  const t = `text
${n}
`, r = e(t)[0];
  return ((r == null ? void 0 : r.type) === "paragraph" || (r == null ? void 0 : r.type) === "text") && r.raw === t;
}
function Hv(n, e, t) {
  var r;
  const i = e.split(`
`), s = (r = t.isParagraphContinuation) !== null && r !== void 0 ? r : ((a) => Kv(a, t.blockTokens));
  let o = 0;
  for (const a of i) {
    if (!a.trim() || !s(a)) break;
    o += 1;
  }
  return { mainContent: [n, ...i.slice(0, o).map((a) => a.trimStart())].join(`
`), nestedContent: i.slice(o).join(`
`) };
}
function d1(n, e, t) {
  const r = n.split(`
`), i = [];
  let s = "", o = 0;
  const a = e.baseIndentSize || 2;
  for (; o < r.length; ) {
    const u = r[o], f = u.match(e.itemPattern);
    if (!f) {
      if (i.length > 0) break;
      if (u.trim() === "") {
        o += 1, s = `${s}${u}
`;
        continue;
      } else return;
    }
    const h = e.extractItemData(f), { indentLevel: p, mainContent: m } = h;
    s = `${s}${u}
`;
    const v = [m];
    for (o += 1; o < r.length; ) {
      var l;
      const B = r[o];
      if (B.trim() === "") {
        var d;
        const K = r.slice(o + 1).findIndex((pe) => pe.trim() !== "");
        if (K === -1) break;
        if ((((d = r[o + 1 + K].match(/^(\s*)/)) === null || d === void 0 || (d = d[1]) === null || d === void 0 ? void 0 : d.length) || 0) > p) {
          v.push(B), s = `${s}${B}
`, o += 1;
          continue;
        } else break;
      }
      if ((((l = B.match(/^(\s*)/)) === null || l === void 0 || (l = l[1]) === null || l === void 0 ? void 0 : l.length) || 0) > p)
        v.push(B), s = `${s}${B}
`, o += 1;
      else break;
    }
    let k;
    const w = v.slice(1);
    if (w.length > 0) {
      const B = Hv(m, w.map((pe) => qv(pe, p + a)).join(`
`), t);
      h.mainContent = B.mainContent;
      const K = B.nestedContent;
      K.trim() && (e.customNestedParser ? k = e.customNestedParser(K) : k = t.blockTokens(K));
    }
    const P = e.createToken(h, k);
    i.push(P);
  }
  if (i.length !== 0)
    return { items: i, raw: s.slice(0, n.length) };
}
const sd = 4;
function od(n) {
  let e = 0;
  for (const t of n) e = t === "	" ? e + sd - e % sd : e + 1;
  return e;
}
function u1(n, e, t, r, i) {
  if (!n || !Array.isArray(n.content)) return "";
  const s = typeof t == "function" ? t(r) : t, [o, ...a] = n.content, l = e.renderChildren([o]);
  let d = `${s}${i != null && i.indentMainContent ? l.split(`
`).map((u, f) => f === 0 ? u : e.indent(u)).join(`
`) : l}`;
  return a && a.length > 0 && a.forEach((u, f) => {
    var h, p;
    const m = (h = (p = e.renderChild) === null || p === void 0 ? void 0 : p.call(e, u, f + 1)) !== null && h !== void 0 ? h : e.renderChildren([u]);
    if (m != null) {
      const v = (w) => {
        if (!(i != null && i.alignNestedToPrefix)) return e.indent(w);
        const P = e.indent(""), B = od(s);
        return (od(P) >= B ? P : " ".repeat(B)) + w;
      }, k = m.split(`
`).map((w) => v(w || "")).join(`
`);
      d += u.type === "paragraph" ? `

${k}` : `
${k}`;
    }
  }), d;
}
function kf(n, e) {
  const t = { ...n };
  return so(n) && so(e) && Object.keys(e).forEach((r) => {
    so(e[r]) && so(n[r]) ? t[r] = kf(n[r], e[r]) : t[r] = e[r];
  }), t;
}
function Jv(n, e, t = {}) {
  const { state: r } = e, { doc: i, tr: s } = r, o = n;
  i.descendants((a, l) => {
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
var Wo = class {
  constructor(n) {
    var e;
    this.find = n.find, this.handler = n.handler, this.undoable = (e = n.undoable) !== null && e !== void 0 ? e : !0;
  }
};
const $v = (n, e) => {
  if (dl(e)) return e.exec(n);
  const t = e(n);
  if (!t) return null;
  const r = [t.text];
  return r.index = t.index, r.input = n, r.data = t.data, t.replaceWith && (t.text.includes(t.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), r.push(t.replaceWith)), r;
};
function Yv(n) {
  const { editor: e, from: t, to: r, text: i, insertText: s } = n;
  if (!s) return { inputTransaction: null, tr: e.view.state.tr };
  const o = e.view.state.tr.insertText(i, t, r);
  return { inputTransaction: o, tr: ur.create({ doc: o.doc, selection: o.selection, storedMarks: o.storedMarks }).tr };
}
function Gv(n) {
  const { editor: e, from: t, to: r, text: i, rule: s, match: o, plugin: a, insertText: l } = n, { view: d } = e, { inputTransaction: u, tr: f } = Yv({ editor: e, from: t, to: r, text: i, insertText: l }), h = u ? t + i.length : r, p = Fo({ state: d.state, transaction: f }), m = { from: t - (o[0].length - i.length), to: h }, { commands: v, chain: k, can: w } = new Di({ editor: e, state: p });
  return s.handler({ state: p, range: m, match: o, commands: v, chain: k, can: w }) === null || !f.steps.length ? !1 : (u && (d.dispatch(u), !d.state.doc.eq(u.doc)) || (Wr(f), f.setMeta("inputRule", !0), s.undoable && f.setMeta(a, { transform: f, from: t, to: h, text: i }), d.dispatch(f)), !0);
}
function Xv(n, e, t) {
  const r = e[0].length - t.length;
  if (r <= 0) return !0;
  const i = n.parentOffset - r;
  return i >= 0 && n.parent.textBetween(i, n.parentOffset) === e[0].slice(0, r);
}
function oo(n) {
  var e;
  const { editor: t, from: r, to: i, text: s, rules: o, plugin: a, insertText: l } = n, { view: d } = t;
  if (d.composing) return !1;
  const u = d.state.doc.resolve(r);
  if (u.parent.type.spec.code || !((e = u.nodeBefore || u.nodeAfter) === null || e === void 0) && e.marks.find((h) => h.type.spec.code)) return !1;
  const f = Jy(u) + s;
  for (const h of o) {
    const p = $v(f, h.find);
    if (!(!p || !Xv(u, p, s)) && Gv({ editor: t, from: r, to: i, text: s, rule: h, match: p, plugin: a, insertText: l }))
      return !0;
  }
  return !1;
}
function Qv(n) {
  const { editor: e, rules: t } = n, r = new En({ state: { init() {
    return null;
  }, apply(i, s, o) {
    const a = i.getMeta(r);
    if (a) return a;
    const l = i.getMeta("applyInputRules");
    return l && setTimeout(() => {
      let { text: d } = l;
      typeof d == "string" ? d = d : d = hl(N.from(d), o.schema);
      const { from: u } = l, f = u + d.length;
      oo({ editor: e, from: u, to: f, text: d, rules: t, plugin: r });
    }), i.selectionSet || i.docChanged ? null : s;
  } }, props: { handleTextInput(i, s, o, a) {
    return oo({ editor: e, from: s, to: o, text: a, rules: t, plugin: r, insertText: !0 });
  }, handleDOMEvents: { compositionend: (i) => (setTimeout(() => {
    const { $cursor: s } = i.state.selection;
    s && oo({ editor: e, from: s.pos, to: s.pos, text: "", rules: t, plugin: r });
  }), !1) }, handleKeyDown(i, s) {
    if (s.key !== "Enter") return !1;
    const { $cursor: o } = i.state.selection;
    return o ? oo({ editor: e, from: o.pos, to: o.pos, text: `
`, rules: t, plugin: r }) : !1;
  } }, isInputRules: !0 });
  return r;
}
var yl = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = { ...this.config, ...n }, this.name = this.config.name;
  }
  get options() {
    return { ...Le($(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Le($(this, "addStorage", { name: this.name, options: this.options })) };
  }
  configure(n = {}) {
    const e = this.extend({ ...this.config, addOptions: () => kf(this.options, n) });
    return e.name = this.name, e.parent = this.parent, this.child = null, e;
  }
  extend(n = {}) {
    const e = new this.constructor({ ...this.config, ...n });
    return e.parent = this, this.child = e, e.name = "name" in n ? n.name : e.parent.name, e;
  }
}, Zv = class wf extends yl {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new wf(t);
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const s = i.marks();
      if (!s.find((a) => (a == null ? void 0 : a.type.name) === t.name)) return !1;
      const o = s.find((a) => (a == null ? void 0 : a.type.name) === t.name);
      return o && r.removeStoredMark(o), r.insertText(" ", i.pos), e.view.dispatch(r), !0;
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
}, eb = class {
  constructor(n) {
    this.find = n.find, this.handler = n.handler;
  }
};
const tb = (n, e, t) => {
  if (dl(e)) return [...n.matchAll(e)];
  const r = e(n, t);
  return r ? r.map((i) => {
    const s = [i.text];
    return s.index = i.index, s.input = n, s.data = i.data, i.replaceWith && (i.text.includes(i.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), s.push(i.replaceWith)), s;
  }) : [];
};
function nb(n) {
  const { editor: e, state: t, from: r, to: i, rule: s, pasteEvent: o, dropEvent: a } = n, { commands: l, chain: d, can: u } = new Di({ editor: e, state: t }), f = [];
  return t.doc.nodesBetween(r, i, (h, p) => {
    var m, v, k, w;
    if (!((m = h.type) === null || m === void 0 || (m = m.spec) === null || m === void 0) && m.code || !(h.isText || h.isTextblock || h.isInline)) return;
    const P = (v = (k = (w = h.content) === null || w === void 0 ? void 0 : w.size) !== null && k !== void 0 ? k : h.nodeSize) !== null && v !== void 0 ? v : 0, B = Math.max(r, p), K = Math.min(i, p + P);
    if (B >= K) return;
    const pe = h.isText ? h.text || "" : h.textBetween(B - p, K - p, void 0, "￼");
    tb(pe, s.find, o).forEach((Oe) => {
      if (Oe.index === void 0) return;
      const G = B + Oe.index + 1, ie = G + Oe[0].length, ue = { from: t.tr.mapping.map(G), to: t.tr.mapping.map(ie) }, ye = s.handler({ state: t, range: ue, match: Oe, commands: l, chain: d, can: u, pasteEvent: o, dropEvent: a });
      f.push(ye);
    });
  }), f.every((h) => h !== null);
}
let Mi = null;
const rb = (n) => {
  var e;
  const t = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
  return (e = t.clipboardData) === null || e === void 0 || e.setData("text/html", n), t;
};
function ib(n) {
  const { editor: e, rules: t } = n;
  let r = null, i = !1, s = !1, o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, a;
  try {
    a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    a = null;
  }
  const l = ({ state: d, from: u, to: f, rule: h, pasteEvt: p }) => {
    const m = d.tr, v = Fo({ state: d, transaction: m });
    if (!(!nb({ editor: e, state: v, from: Math.max(u - 1, 0), to: f.b - 1, rule: h, pasteEvent: p, dropEvent: a }) || !m.steps.length)) {
      try {
        a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        a = null;
      }
      return o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, m;
    }
  };
  return e.on("destroy", () => {
    Mi === e && (Mi = null);
  }), t.map((d) => new En({ view(u) {
    const f = (p) => {
      var m;
      r = !((m = u.dom.parentElement) === null || m === void 0) && m.contains(p.target) ? u.dom.parentElement : null, r && (Mi = e);
    }, h = () => {
      Mi && (Mi = null);
    };
    return window.addEventListener("dragstart", f), window.addEventListener("dragend", h), { destroy() {
      window.removeEventListener("dragstart", f), window.removeEventListener("dragend", h);
    } };
  }, props: { handleDOMEvents: { drop: (u, f) => {
    if (s = r === u.dom.parentElement, a = f, !s) {
      const h = Mi;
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
    return o = f, i = !!(p != null && p.includes("data-pm-slice")), !1;
  } } }, appendTransaction: (u, f, h) => {
    const p = u[0], m = p.getMeta("uiEvent") === "paste" && !i, v = p.getMeta("uiEvent") === "drop" && !s, k = p.getMeta("applyPasteRules"), w = !!k;
    if (!m && !v && !w) return;
    if (w) {
      let { text: K } = k;
      typeof K == "string" ? K = K : K = hl(N.from(K), h.schema);
      const { from: pe } = k, Oe = pe + K.length, G = rb(K);
      return l({ rule: d, state: h, from: pe, to: { b: Oe }, pasteEvt: G });
    }
    const P = f.doc.content.findDiffStart(h.doc.content), B = f.doc.content.findDiffEnd(h.doc.content);
    if (!(!Wv(P) || !B || P === B.b))
      return l({ rule: d, state: h, from: P, to: B, pasteEvt: o });
  } }));
}
var Uo = class {
  constructor(n, e) {
    this.splittableMarks = [], this.nonClearableMarks = [], this.decorationManager = null, this.editor = e, this.baseExtensions = n, this.extensions = rf(n), this.hasSchemaSpec = e.options.schemaSpec !== void 0, this.schema = jy(this.extensions, e, e.options.schemaSpec), this.setupExtensions();
  }
  get commands() {
    return this.extensions.reduce((n, e) => {
      const t = $(e, "addCommands", { name: e.name, options: e.options, storage: this.editor.extensionStorage[e.name], editor: this.editor, type: Ci(e.name, this.schema) });
      return t ? { ...n, ...t() } : n;
    }, {});
  }
  get plugins() {
    const { editor: n } = this, e = vs([...this.extensions].reverse()).flatMap((r) => {
      const i = { name: r.name, options: r.options, storage: this.editor.extensionStorage[r.name], editor: n, type: Ci(r.name, this.schema) }, s = [], o = $(r, "addKeyboardShortcuts", i);
      let a = {};
      if (r.type === "mark" && $(r, "exitable", i) && (a.ArrowRight = () => Zv.handleExit({ editor: n, mark: r })), o) {
        const h = Object.fromEntries(Object.entries(o()).map(([p, m]) => [p, () => m({ editor: n })]));
        a = { ...a, ...h };
      }
      const l = Og(a);
      s.push(l);
      const d = $(r, "addInputRules", i);
      if (Zc(r, n.options.enableInputRules) && d) {
        const h = d();
        if (h && h.length) {
          const p = Qv({ editor: n, rules: h }), m = Array.isArray(p) ? p : [p];
          s.push(...m);
        }
      }
      const u = $(r, "addPasteRules", i);
      if (Zc(r, n.options.enablePasteRules) && u) {
        const h = u();
        if (h && h.length) {
          const p = ib({ editor: n, rules: h });
          s.push(...p);
        }
      }
      const f = $(r, "addProseMirrorPlugins", i);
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
    return this.extensions.forEach((r) => {
      const i = $(r, "addDecorations", { name: r.name, options: r.options, storage: this.editor.extensionStorage[r.name], editor: e, type: Ci(r.name, this.schema) });
      i && t.push({ name: r.name, addDecorations: i });
    }), this.decorationManager = new Vv({ editor: e, entries: t }), this.decorationManager.plugin;
  }
  get attributes() {
    const n = pl(this.extensions);
    return this.hasSchemaSpec ? tf(n, this.schema) : n;
  }
  get nodeViews() {
    const { editor: n } = this, { nodeExtensions: e } = zi(this.extensions);
    return Object.fromEntries(e.filter((t) => !!$(t, "addNodeView")).map((t) => {
      const r = this.attributes.filter((a) => a.type === t.name), i = $(t, "addNodeView", { name: t.name, options: t.options, storage: this.editor.extensionStorage[t.name], editor: n, type: Lt(t.name, this.schema) });
      if (!i) return [];
      const s = i();
      if (!s) return [];
      const o = (a, l, d, u, f) => {
        const h = Ao(a, r);
        return s({ node: a, view: l, getPos: d, decorations: u, innerDecorations: f, editor: n, extension: t, HTMLAttributes: h });
      };
      return [t.name, o];
    }));
  }
  dispatchTransaction(n) {
    const { editor: e } = this;
    return vs([...this.extensions].reverse()).reduceRight((t, r) => {
      const i = { name: r.name, options: r.options, storage: this.editor.extensionStorage[r.name], editor: e, type: Ci(r.name, this.schema) }, s = $(r, "dispatchTransaction", i);
      return s ? (o) => {
        s.call(i, { transaction: o, next: t });
      } : t;
    }, n);
  }
  transformPastedHTML(n) {
    const { editor: e } = this;
    return vs([...this.extensions]).reduce((t, r) => {
      const i = { name: r.name, options: r.options, storage: this.editor.extensionStorage[r.name], editor: e, type: Ci(r.name, this.schema) }, s = $(r, "transformPastedHTML", i);
      return s ? (o, a) => {
        const l = t(o, a);
        return s.call(i, l);
      } : t;
    }, n || ((t) => t));
  }
  get markViews() {
    const { editor: n } = this, { markExtensions: e } = zi(this.extensions);
    return Object.fromEntries(e.filter((t) => !!$(t, "addMarkView")).map((t) => {
      const r = this.attributes.filter((o) => o.type === t.name), i = $(t, "addMarkView", { name: t.name, options: t.options, storage: this.editor.extensionStorage[t.name], editor: n, type: gr(t.name, this.schema) });
      if (!i) return [];
      const s = (o, a, l) => {
        const d = Ao(o, r);
        return i()({ mark: o, view: a, inline: l, editor: n, extension: t, HTMLAttributes: d, updateAttributes: (u) => {
          Jv(o, n, u);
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
        const r = t.parent;
        r.child === t && (r.child = null), t = r;
      }
    }), this.extensions = [], this.baseExtensions = [], this.decorationManager = null, this.schema = null, this.editor = null;
  }
  setupExtensions() {
    const n = this.extensions;
    this.editor.extensionStorage = Object.fromEntries(n.map((e) => [e.name, e.storage])), n.forEach((e) => {
      const t = { name: e.name, options: e.options, storage: this.editor.extensionStorage[e.name], editor: this.editor, type: Ci(e.name, this.schema) };
      if (e.type === "mark") {
        var r, i;
        (!((r = Le($(e, "keepOnSplit", t))) !== null && r !== void 0) || r) && this.splittableMarks.push(e.name), !((i = Le($(e, "clearable", t))) !== null && i !== void 0) || i || this.nonClearableMarks.push(e.name);
      }
      const s = $(e, "onBeforeCreate", t), o = $(e, "onCreate", t), a = $(e, "onUpdate", t), l = $(e, "onSelectionUpdate", t), d = $(e, "onTransaction", t), u = $(e, "onFocus", t), f = $(e, "onBlur", t), h = $(e, "onDestroy", t);
      s && this.editor.on("beforeCreate", s), o && this.editor.on("create", o), a && this.editor.on("update", a), l && this.editor.on("selectionUpdate", l), d && this.editor.on("transaction", d), u && this.editor.on("focus", u), f && this.editor.on("blur", f), h && this.editor.on("destroy", h);
    });
  }
};
Uo.resolve = rf;
Uo.sort = vs;
Uo.flatten = fl;
var ir = class xf extends yl {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new xf(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
const sb = ir.create({ name: "clipboardTextSerializer", addOptions() {
  return { blockSeparator: void 0 };
}, addProseMirrorPlugins() {
  return [new En({ key: new Yn("clipboardTextSerializer"), props: { clipboardTextSerializer: () => {
    const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, s = of(t), { blockSeparator: o } = this.options, a = { ...o !== void 0 ? { blockSeparator: o } : {}, textSerializers: s };
    return [...i.ranges].sort((l, d) => l.$from.pos - d.$from.pos).map(({ $from: l, $to: d }) => sf(r, { from: l.pos, to: d.pos }, a)).join(o ?? `

`);
  } } })];
} }), ob = ir.create({ name: "commands", addCommands() {
  return { ...Mv };
} }), ab = ir.create({ name: "delete", onUpdate({ transaction: n, appendedTransactions: e }) {
  var t, r;
  const i = () => {
    var s, o, a;
    if ((s = (o = this.editor.options.coreExtensionOptions) === null || o === void 0 || (o = o.delete) === null || o === void 0 || (a = o.filterTransaction) === null || a === void 0 ? void 0 : a.call(o, n)) !== null && s !== void 0 ? s : n.getMeta("y-sync$")) return;
    const l = Dy(n.before, [n, ...e]);
    af(l).forEach((u) => {
      l.mapping.mapResult(u.oldRange.from).deletedAfter && l.mapping.mapResult(u.oldRange.to).deletedBefore && l.before.nodesBetween(u.oldRange.from, u.oldRange.to, (f, h) => {
        const p = h + f.nodeSize - 2, m = u.oldRange.from <= h && p <= u.oldRange.to;
        this.editor.emit("delete", { type: "node", node: f, from: h, to: p, newFrom: l.mapping.map(h), newTo: l.mapping.map(p), deletedRange: u.oldRange, newRange: u.newRange, partial: !m, editor: this.editor, transaction: n, combinedTransform: l });
      });
    });
    const d = l.mapping;
    l.steps.forEach((u, f) => {
      if (u instanceof tr) {
        var h, p;
        const m = d.slice(f).map(u.from, -1), v = d.slice(f).map(u.to), k = d.invert().map(m, -1), w = d.invert().map(v), P = m > 0 ? (h = l.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some((K) => K.eq(u.mark)) : !1, B = (p = l.doc.nodeAt(v)) === null || p === void 0 ? void 0 : p.marks.some((K) => K.eq(u.mark));
        this.editor.emit("delete", { type: "mark", mark: u.mark, from: u.from, to: u.to, deletedRange: { from: k, to: w }, newRange: { from: m, to: v }, partial: !!(B || P), editor: this.editor, transaction: n, combinedTransform: l });
      }
    });
  };
  !((t = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && t !== void 0) || t ? setTimeout(i, 0) : i();
} }), lb = ir.create({ name: "drop", addProseMirrorPlugins() {
  return [new En({ key: new Yn("tiptapDrop"), props: { handleDrop: (n, e, t, r) => {
    this.editor.emit("drop", { editor: this.editor, event: e, slice: t, moved: r });
  } } })];
} }), cb = ir.create({ name: "editable", addProseMirrorPlugins() {
  return [new En({ key: new Yn("editable"), props: { editable: () => this.editor.options.editable } })];
} }), db = new Yn("focusEvents"), ub = ir.create({ name: "focusEvents", addProseMirrorPlugins() {
  const { editor: n } = this;
  return [new En({ key: db, props: { handleDOMEvents: { focus: (e, t) => {
    n.isFocused = !0;
    const r = n.state.tr.setMeta("focus", { event: t }).setMeta("addToHistory", !1);
    return e.dispatch(r), !1;
  }, blur: (e, t) => {
    n.isFocused = !1;
    const r = n.state.tr.setMeta("blur", { event: t }).setMeta("addToHistory", !1);
    return e.dispatch(r), !1;
  } } } })];
} }), fb = ir.create({ name: "keymap", addKeyboardShortcuts() {
  const n = () => this.editor.commands.first(({ commands: o }) => [() => o.undoInputRule(), () => o.command(({ tr: a }) => {
    const { selection: l, doc: d } = a, { empty: u, $anchor: f } = l, { pos: h, parent: p } = f, m = f.parent.isTextblock && h > 0 ? a.doc.resolve(h - 1) : f, v = m.parent.type.spec.isolating, k = f.pos - f.parentOffset, w = v && m.parent.childCount === 1 ? k === f.pos : Se.atStart(d).from === h;
    return !u || !p.type.isTextblock || p.textContent.length || !w || w && f.parent.type.name === "paragraph" ? !1 : o.clearNodes();
  }), () => o.deleteSelection(), () => o.joinBackward(), () => o.selectNodeBackward()]), e = () => this.editor.commands.first(({ commands: o }) => [() => o.deleteSelection(), () => o.deleteCurrentNode(), () => o.joinForward(), () => o.selectNodeForward()]), r = { Enter: () => this.editor.commands.first(({ commands: o }) => [() => o.newlineInCode(), () => o.createParagraphNear(), () => o.liftEmptyBlock(), () => o.splitBlock()]), "Mod-Enter": () => this.editor.commands.exitCode(), Backspace: n, "Mod-Backspace": n, "Shift-Backspace": n, Delete: e, "Mod-Delete": e, "Mod-a": () => this.editor.commands.selectAll() }, i = { ...r }, s = { ...r, "Ctrl-h": n, "Alt-Backspace": n, "Ctrl-d": e, "Ctrl-Alt-Backspace": e, "Alt-Delete": e, "Alt-d": e, "Ctrl-a": () => this.editor.commands.selectTextblockStart(), "Ctrl-e": () => this.editor.commands.selectTextblockEnd() };
  return Oo() || Zu() ? s : i;
}, addProseMirrorPlugins() {
  return [new En({ key: new Yn("clearDocument"), appendTransaction: (n, e, t) => {
    if (n.some((p) => p.getMeta("composition"))) return;
    const r = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), i = n.some((p) => p.getMeta("preventClearDocument"));
    if (!r || i) return;
    const { empty: s, from: o, to: a } = e.selection, l = Se.atStart(e.doc).from, d = Se.atEnd(e.doc).to;
    if (s || !(o === l && a === d) || !ml(t.doc)) return;
    const u = t.tr, f = Fo({ state: t, transaction: u }), { commands: h } = new Di({ editor: this.editor, state: f });
    if (h.clearNodes(), !!u.steps.length)
      return u;
  } })];
} }), hb = ir.create({ name: "paste", addProseMirrorPlugins() {
  return [new En({ key: new Yn("tiptapPaste"), props: { handlePaste: (n, e, t) => {
    this.editor.emit("paste", { editor: this.editor, event: e, slice: t });
  } } })];
} }), pb = ir.create({ name: "tabindex", addOptions() {
  return { value: void 0 };
}, addProseMirrorPlugins() {
  return [new En({ key: new Yn("tabindex"), props: { attributes: () => {
    var n;
    return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
  } } })];
} }), mb = ir.create({ name: "textDirection", addOptions() {
  return { direction: void 0 };
}, addGlobalAttributes() {
  if (!this.options.direction) return [];
  const { nodeExtensions: n } = zi(this.extensions);
  return [{ types: n.filter((e) => e.name !== "text").map((e) => e.name), attributes: { dir: { default: this.options.direction, parseHTML: (e) => {
    const t = e.getAttribute("dir");
    return t && (t === "ltr" || t === "rtl" || t === "auto") ? t : this.options.direction;
  }, renderHTML: (e) => e.dir ? { dir: e.dir } : {} } } }];
}, addProseMirrorPlugins() {
  return [new En({ key: new Yn("textDirection"), props: { attributes: () => {
    const n = this.options.direction;
    return n ? { dir: n } : {};
  } } })];
} });
let ad = !1;
function gb(n) {
  if (ad) return;
  ad = !0;
  let e;
  try {
    const t = kt.fromJSON(n, { from: 0, to: 0 });
    if (!Gy(t)) return;
    e = t.slice.content;
  } catch {
    return;
  }
  e instanceof N || console.warn("[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.");
}
var yb = class us {
  get name() {
    return this.node.type.name;
  }
  constructor(e, t, r = !1, i = null) {
    this.currentNode = null, this.actualDepth = null, this.isBlock = r, this.resolvedPos = e, this.editor = t, this.currentNode = i;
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
    let t = this.from, r = this.to;
    if (this.isBlock) {
      if (this.content.size === 0) {
        console.error(`You can’t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
        return;
      }
      t = this.from + 1, r = this.to - 1;
    }
    this.editor.commands.insertContentAt({ from: t, to: r }, e);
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
    return new us(t, this.editor);
  }
  get before() {
    let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.from - 3)), new us(e, this.editor);
  }
  get after() {
    let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.to + 3)), new us(e, this.editor);
  }
  get children() {
    const e = [];
    return this.node.content.forEach((t, r) => {
      const i = t.isBlock && !t.isTextblock, s = t.isAtom && !t.isText, o = t.isInline, a = this.pos + r + (s ? 0 : 1);
      if (a < 0 || a > this.resolvedPos.doc.nodeSize - 2) return;
      const l = this.resolvedPos.doc.resolve(a);
      if (!i && !o && l.depth <= this.depth) return;
      const d = new us(l, this.editor, i, i || o ? t : null);
      i && (d.actualDepth = this.depth + 1), e.push(d);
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
    let r = null, i = this.parent;
    for (; i && !r; ) {
      if (i.node.type.name === e)
        if (Object.keys(t).length > 0) {
          const s = i.node.attrs, o = Object.keys(t);
          for (let a = 0; a < o.length; a += 1) {
            const l = o[a];
            if (s[l] !== t[l]) break;
          }
        } else r = i;
      i = i.parent;
    }
    return r;
  }
  querySelector(e, t = {}) {
    return this.querySelectorAll(e, t, !0)[0] || null;
  }
  querySelectorAll(e, t = {}, r = !1) {
    let i = [];
    if (!this.children || this.children.length === 0) return i;
    const s = Object.keys(t);
    return this.children.forEach((o) => {
      r && i.length > 0 || (o.node.type.name === e && s.every((a) => t[a] === o.node.attrs[a]) && i.push(o), !(r && i.length > 0) && (i = i.concat(o.querySelectorAll(e, t, r))));
    }), i;
  }
  setAttribute(e) {
    const { tr: t } = this.editor.state;
    t.setNodeMarkup(this.from, void 0, { ...this.node.attrs, ...e }), this.editor.view.dispatch(t);
  }
};
const vb = `.ProseMirror {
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
var f1 = class extends Tv {
  constructor(n = {}) {
    super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = !1, this.destroyed = !1, this.isInitialized = !1, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.hasWarnedStaleDecorationRead = !1, this.options = { element: typeof document < "u" ? document.createElement("div") : null, content: "", injectCSS: !0, injectNonce: void 0, extensions: [], autofocus: !1, editable: !0, textDirection: void 0, editorProps: {}, parseOptions: {}, coreExtensionOptions: {}, enableInputRules: !0, enablePasteRules: !0, enableCoreExtensions: !0, enableContentCheck: !1, emitContentError: !1, onBeforeCreate: () => null, onCreate: () => null, onMount: () => null, onUnmount: () => null, onUpdate: () => null, onSelectionUpdate: () => null, onTransaction: () => null, onFocus: () => null, onBlur: () => null, onDestroy: () => null, onContentError: ({ error: t }) => {
      throw t;
    }, onPaste: () => null, onDrop: () => null, onDelete: () => null, enableExtensionDispatchTransaction: !0 }, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.utils = { getUpdatedPosition: Xy, createMappablePosition: Qy }, this.setOptions(n), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: t, slice: r, moved: i }) => this.options.onDrop(t, r, i)), this.on("paste", ({ event: t, slice: r }) => this.options.onPaste(t, r)), this.on("delete", this.options.onDelete);
    const e = this.createDoc();
    if (!this.editorState) {
      const t = ja(e, this.options.autofocus);
      this.editorState = ur.create({ doc: e, schema: this.schema, selection: t || void 0 });
    }
    gb(this.schema), this.options.element && this.mount(this.options.element);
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
    return this.commandManager ? this.commandManager.chain() : Di.createFakeChain();
  }
  can() {
    return this.commandManager ? this.commandManager.can() : Di.createFallbackCan();
  }
  injectCSS() {
    this.options.injectCSS && typeof document < "u" && (this.css = jv(vb, this.options.injectNonce));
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
    return pf && !this.hasWarnedStaleDecorationRead && Nv(this) && (this.hasWarnedStaleDecorationRead = !0, console.warn("[tiptap warn]: `editor.state` was read while decoration `create()` was running. It returns the pre-transaction document. Use the `state` argument passed to `create()` instead. Helpers like `editor.isActive()` read `editor.state` too, so pass `state` to their standalone versions instead of calling them on the editor.")), this.editorView && (this.editorState = this.view.state), this.editorState;
  }
  registerPlugin(n, e) {
    const t = Ua(e) ? e(n, [...this.state.plugins]) : [...this.state.plugins, n], r = this.state.reconfigure({ plugins: t });
    return this.view.updateState(r), r;
  }
  unregisterPlugin(n) {
    if (this.isDestroyed) return;
    const e = this.state.plugins;
    let t = e;
    if ([].concat(n).forEach((i) => {
      const s = typeof i == "string" ? `${i}$` : i.key;
      t = t.filter((o) => !o.key.startsWith(s));
    }), e.length === t.length) return;
    const r = this.state.reconfigure({ plugins: t });
    return this.view.updateState(r), r;
  }
  createExtensionManager() {
    var n, e;
    const t = [...this.options.enableCoreExtensions ? [cb, sb.configure({ blockSeparator: (n = this.options.coreExtensionOptions) === null || n === void 0 || (n = n.clipboardTextSerializer) === null || n === void 0 ? void 0 : n.blockSeparator }), ob, ub, fb, pb.configure({ value: (e = this.options.coreExtensionOptions) === null || e === void 0 || (e = e.tabindex) === null || e === void 0 ? void 0 : e.value }), lb, hb, ab, mb.configure({ direction: this.options.textDirection })].filter((r) => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[r.name] !== !1 : !0) : [], ...this.options.extensions].filter((r) => ["extension", "node", "mark"].includes(r == null ? void 0 : r.type));
    this.extensionManager = new Uo(t, this);
  }
  createCommandManager() {
    this.commandManager = new Di({ editor: this });
  }
  createSchema() {
    this.schema = this.extensionManager.schema;
  }
  createDoc() {
    let n;
    try {
      n = Wa(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
    } catch (e) {
      if (!(e instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(e.message)) throw e;
      const t = Wa(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: !1 });
      return this.editorState = ur.create({ doc: t, schema: this.schema, selection: ja(t, this.options.autofocus) || void 0 }), this.emit("contentError", { editor: this, error: e, disableCollaboration: () => {
        "collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter((r) => r.name !== "collaboration"), this.createExtensionManager();
      } }), this.editorState.doc;
    }
    return n;
  }
  getEditorViewAttributes() {
    var n;
    const e = (n = this.options.editorProps) === null || n === void 0 ? void 0 : n.attributes;
    return Ua(e) ? (t) => ({ role: "textbox", ...e(t) }) : { role: "textbox", ...e };
  }
  createView(n) {
    const { editorProps: e, enableExtensionDispatchTransaction: t } = this.options, r = e.dispatchTransaction || this.dispatchTransaction.bind(this), i = t ? this.extensionManager.dispatchTransaction(r) : r, s = e.transformPastedHTML, o = this.extensionManager.transformPastedHTML(s);
    this.editorView = new Vu(n, { ...e, attributes: this.getEditorViewAttributes(), dispatchTransaction: i, transformPastedHTML: o, state: this.editorState, markViews: this.extensionManager.markViews, nodeViews: this.extensionManager.nodeViews });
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
    const { state: e, transactions: t } = this.state.applyTransaction(n), r = !this.state.selection.eq(e.selection), i = t.includes(n), s = this.state;
    if (this.emit("beforeTransaction", { editor: this, transaction: n, nextState: e }), !i) return;
    this.view.updateState(e), this.emit("transaction", { editor: this, transaction: n, appendedTransactions: t.slice(1) }), r && this.emit("selectionUpdate", { editor: this, transaction: n });
    const o = t.findLast((d) => d.getMeta("focus") || d.getMeta("blur")), a = o == null ? void 0 : o.getMeta("focus"), l = o == null ? void 0 : o.getMeta("blur");
    a && this.emit("focus", { editor: this, event: a.event, transaction: o }), l && this.emit("blur", { editor: this, event: l.event, transaction: o }), !(n.getMeta("preventUpdate") || !t.some((d) => d.docChanged) || s.doc.eq(e.doc)) && this.emit("update", { editor: this, transaction: n, appendedTransactions: t.slice(1) });
  }
  getAttributes(n) {
    return qy(this.state, n);
  }
  isActive(n, e) {
    const t = typeof n == "string" ? n : null, r = typeof n == "string" ? e : n;
    return $y(this.state, t, r);
  }
  getJSON() {
    return this.state.doc.toJSON();
  }
  getHTML() {
    return hl(this.state.doc.content, this.schema);
  }
  getText(n) {
    const { blockSeparator: e = `

`, textSerializers: t = {} } = n || {};
    return Wy(this.state.doc, { blockSeparator: e, textSerializers: { ...of(this.schema), ...t } });
  }
  get isEmpty() {
    return ml(this.state.doc);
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
    return new yb(e, this, !1, t);
  }
  get $doc() {
    return this.$pos(0);
  }
};
function h1(n) {
  return new Wo({ find: n.find, handler: ({ state: e, range: t, match: r }) => {
    const i = Le(n.getAttributes, void 0, r);
    if (i === !1 || i === null) return null;
    const { tr: s } = e, o = r[r.length - 1], a = r[0];
    if (o) {
      const l = a.search(/\S/), d = t.from + a.indexOf(o), u = d + o.length;
      if (lf(t.from, t.to, e.doc).filter((h) => h.mark.type.excluded.find((p) => p === n.type && p !== h.mark.type)).filter((h) => h.to > d).length) return null;
      u < t.to && s.delete(u, t.to), d > t.from && s.delete(t.from + l, d);
      const f = t.from + l + o.length;
      s.addMark(t.from + l, f, n.type.create(i || {})), s.removeStoredMark(n.type);
    }
  }, undoable: n.undoable });
}
function p1(n) {
  return new Wo({ find: n.find, handler: ({ state: e, range: t, match: r }) => {
    const i = Le(n.getAttributes, void 0, r) || {}, { tr: s } = e, o = t.from;
    let a = t.to;
    const l = n.type.create(i);
    if (r[1]) {
      let d = o + r[0].lastIndexOf(r[1]);
      d > a ? d = a : a = d + r[1].length;
      const u = r[0][r[0].length - 1];
      s.insertText(u, o + r[0].length - 1), s.replaceWith(d, a, l);
    } else if (r[0]) {
      const d = n.type.isInline ? o : o - 1;
      s.insert(d, n.type.create(i)).delete(s.mapping.map(o), s.mapping.map(a));
    }
    s.scrollIntoView();
  }, undoable: n.undoable });
}
function m1(n) {
  return new Wo({ find: n.find, handler: ({ state: e, range: t, match: r }) => {
    const i = e.doc.resolve(t.from), s = Le(n.getAttributes, void 0, r) || {};
    if (!i.node(-1).canReplaceWith(i.index(-1), i.indexAfter(-1), n.type)) return null;
    e.tr.delete(t.from, t.to).setBlockType(t.from, t.from, n.type, s);
  }, undoable: n.undoable });
}
function g1(n) {
  return new Wo({ find: n.find, handler: ({ state: e, range: t, match: r, chain: i }) => {
    const s = Le(n.getAttributes, void 0, r) || {}, o = e.tr.delete(t.from, t.to), a = o.doc.resolve(t.from).blockRange(), l = a && Ya(a, n.type, s);
    if (!l) return null;
    if (o.wrap(a, l), n.keepMarks && n.editor) {
      const { selection: u, storedMarks: f } = e, { splittableMarks: h } = n.editor.extensionManager, p = f || u.$to.parentOffset && u.$from.marks();
      if (p) {
        const m = p.filter((v) => h.includes(v.type.name));
        o.ensureMarks(m);
      }
    }
    if (n.keepAttributes) {
      const u = n.type.name === "bulletList" || n.type.name === "orderedList" ? "listItem" : "taskList";
      i().updateAttributes(u, s).run();
    }
    const d = o.doc.resolve(t.from - 1).nodeBefore;
    d && d.type === n.type && Vr(o.doc, t.from - 1) && (!n.joinPredicate || n.joinPredicate(r, d)) && o.join(t.from - 1);
  }, undoable: n.undoable });
}
var vl = class Sf extends yl {
  constructor(...e) {
    super(...e), this.type = "node";
  }
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Sf(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
function y1(n) {
  return new eb({ find: n.find, handler: ({ state: e, range: t, match: r, pasteEvent: i }) => {
    const s = Le(n.getAttributes, void 0, r, i);
    if (s === !1 || s === null) return null;
    const { tr: o } = e, a = r[r.length - 1], l = r[0];
    let d = t.to;
    if (a) {
      const u = l.search(/\S/), f = t.from + l.indexOf(a), h = f + a.length;
      if (lf(t.from, t.to, e.doc).filter((p) => p.mark.type.excluded.find((m) => m === n.type && m !== p.mark.type)).filter((p) => p.to > f).length) return null;
      h < t.to && o.delete(h, t.to), f > t.from && o.delete(t.from + u, f), d = t.from + u + a.length, o.addMark(t.from + u, d, n.type.create(s || {})), r.index !== void 0 && r.input !== void 0 && r.index + r[0].length >= r.input.length || o.removeStoredMark(n.type);
    }
  } });
}
function Wi(n) {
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
function Do(n, e) {
  return Number.isInteger(n) && Number.isInteger(e) && n > 0 && e > 0 && n <= 2e7 && e <= 2e7 && n * e <= 2e7;
}
function Os(n = {}) {
  const e = Do(n.naturalWidth, n.naturalHeight);
  return { width: Number.isInteger(n.width) && n.width >= 10 && n.width <= 100 ? n.width : null, rotation: [0, 90, 180, 270].includes(n.rotation) && (e || ![90, 270].includes(n.rotation)) ? n.rotation : 0, flipX: n.flipX === !0, flipY: n.flipY === !0, imageAlign: ["left", "center", "right"].includes(n.imageAlign) ? n.imageAlign : "center", naturalWidth: e ? n.naturalWidth : null, naturalHeight: e ? n.naturalHeight : null };
}
function Cf(n, e = Wi) {
  const t = Os(n), r = { class: "content-image", "data-type": "imageBlock", "data-size": ["small", "medium", "full"].includes(n.size) ? n.size : "full" };
  t.width !== null && (r["data-width"] = String(t.width), r.style = "--image-width: " + t.width + "%"), t.rotation && (r["data-rotation"] = String(t.rotation)), t.flipX && (r["data-flip-x"] = "true"), t.flipY && (r["data-flip-y"] = "true"), t.imageAlign !== "center" && (r["data-image-align"] = t.imageAlign);
  const i = { class: "image-frame" };
  return t.naturalWidth !== null && (r["data-natural-width"] = String(t.naturalWidth), r["data-natural-height"] = String(t.naturalHeight), i.class += " has-dimensions", i.style = "--image-aspect: " + t.naturalWidth + " / " + t.naturalHeight + "; --image-ratio: " + t.naturalWidth / t.naturalHeight), { figureAttrs: r, frameAttrs: i, imageAttrs: { src: e(n.src) ? n.src : null, alt: n.alt || "", loading: "lazy", decoding: "async", draggable: "false" } };
}
function bb(n, e, t, r = "right", i = "center") {
  const s = Number.isFinite(n) ? n : 100;
  return !Number.isFinite(e) || !Number.isFinite(t) || t <= 0 ? Math.max(10, Math.min(100, Math.round(s))) : Math.max(10, Math.min(100, Math.round(s + (r === "left" ? -1 : 1) * (i === "center" ? 2 : 1) * e / t * 100)));
}
function kb(n, e, t = {}) {
  return ({ state: r, tr: i, dispatch: s }) => {
    if (!Number.isInteger(n) || n < 0 || n >= r.doc.content.size) return !1;
    const o = r.doc.nodeAt(n);
    if ((o == null ? void 0 : o.type.name) !== "image") return !1;
    const a = { ...o.attrs, ...Os(o.attrs) };
    if ("naturalWidth" in t || "naturalHeight" in t) {
      if (!Do(t.naturalWidth, t.naturalHeight)) return !1;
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
    return [90, 270].includes(a.rotation) && !Do(a.naturalWidth, a.naturalHeight) || Object.keys(a).every((l) => a[l] === o.attrs[l]) ? !1 : (s && (i.setNodeMarkup(n, null, a).setSelection(re.create(i.doc, n)), s(Wr(i).scrollIntoView())), !0);
  };
}
function ka(n, e, t = {}) {
  for (const r of Object.keys(t)) r in e || n.removeAttribute(r);
  for (const [r, i] of Object.entries(e))
    i == null ? n.removeAttribute(r) : n.getAttribute(r) !== String(i) && n.setAttribute(r, String(i));
  return e;
}
class wb {
  constructor({ node: e, editor: t, view: r, getPos: i, isImageSource: s }) {
    Object.assign(this, { node: e, editor: t, view: r, getPos: i, isImageSource: s }), this.dom = document.createElement("figure"), this.dom.contentEditable = "false", this.frame = document.createElement("div"), this.image = document.createElement("img"), this.caption = document.createElement("figcaption"), this.frame.append(this.image), this.dom.append(this.frame, this.caption), this.toolbar = document.createElement("div"), this.toolbar.className = "image-tools image-ui", this.toolbar.setAttribute("role", "toolbar"), this.toolbar.setAttribute("aria-label", "Image adjustments"), this.dom.append(this.toolbar), this.buttons = [];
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
      for (const [v, k] of Object.entries({ viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", "stroke-width": "1.7", "aria-hidden": "true" })) h.setAttribute(v, k);
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path"), m = u === "left" ? 3 : u === "center" ? 7 : 11;
      p.setAttribute("d", "M3 4h18 M" + m + " 8h10v8H" + m + "z M3 20h18"), h.append(p), f.append(h), f.addEventListener("pointerdown", (v) => v.preventDefault()), f.addEventListener("click", () => this.adjust("align", { imageAlign: u })), o.append(f), this.alignmentButtons.push({ button: f, align: u });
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
      Do(this.image.naturalWidth, this.image.naturalHeight) && (this.dimensions = { naturalWidth: this.image.naturalWidth, naturalHeight: this.image.naturalHeight }, this.paint());
    }, this.onError = () => {
      this.dimensions = null, this.paint();
    }, this.image.addEventListener("load", this.onLoad), this.image.addEventListener("error", this.onError), this.onTransaction = ({ transaction: u }) => {
      this.resizing && u.docChanged && this.finishResize(!1), this.controls();
    }, t.on("transaction", this.onTransaction), this.observer = new ResizeObserver(() => this.controls()), this.observer.observe(this.frame), this.frameId = requestAnimationFrame(() => {
      this.dom.parentElement && this.observer.observe(this.dom.parentElement), this.controls();
    }), this.paint();
  }
  percent() {
    return Os(this.node.attrs).width ?? { small: 45, medium: 70, full: 100 }[this.node.attrs.size] ?? 100;
  }
  knownDimensions() {
    const e = Os(this.node.attrs);
    return this.dimensions || (e.naturalWidth ? { naturalWidth: e.naturalWidth, naturalHeight: e.naturalHeight } : null);
  }
  availableWidth() {
    const e = this.dom.parentElement;
    if (!e) return 0;
    const t = getComputedStyle(e);
    return Math.max(0, e.clientWidth - (parseFloat(t.paddingLeft) || 0) - (parseFloat(t.paddingRight) || 0));
  }
  controls() {
    var r;
    const e = this.editor.isEditable;
    this.dom.classList.toggle("image-is-readonly", !e);
    for (const { button: i, action: s } of this.buttons) {
      const o = (this.node.attrs.rotation || 0) + (s === "rotateLeft" ? 270 : 90);
      i.disabled = !e || s.startsWith("rotate") && [90, 270].includes(o % 360) && !this.knownDimensions(), (s === "flipX" || s === "flipY") && i.setAttribute("aria-pressed", String(this.node.attrs[s] === !0));
    }
    for (const { button: i, align: s } of this.alignmentButtons)
      i.disabled = !e, i.setAttribute("aria-pressed", String((this.node.attrs.imageAlign || "center") === s)), i.title = "Align image " + s + (this.percent() === 100 ? " · Reduce image width to see its position" : "");
    this.captionButton.disabled = !e, this.captionButton.textContent = this.node.attrs.caption ? "Caption" : "Add caption", this.captionButton.setAttribute("aria-label", this.node.attrs.caption ? "Edit image caption" : "Add image caption"), this.captionButton.setAttribute("aria-expanded", String(!!this.editingCaption)), this.captionInput.disabled = !e, this.captionSave.disabled = !e, this.caption.tabIndex = e ? 0 : -1, this.caption.setAttribute("role", e ? "button" : "note"), this.caption.setAttribute("aria-label", e ? "Edit image caption: " + (this.node.attrs.caption || "") : "Image caption");
    for (const { handle: i } of this.handles)
      i.disabled = !e, i.style.top = Math.max(0, (this.frame.getBoundingClientRect().height - 32) / 2) + "px";
    this.widthLabel.textContent = (((r = this.resizing) == null ? void 0 : r.width) ?? this.percent()) + "%";
    const t = this.availableWidth();
    t && (this.toolbar.style.maxWidth = t + "px");
  }
  paint() {
    const e = { ...this.node.attrs, ...this.knownDimensions() || {} }, t = Cf(e, this.isImageSource);
    this.figureAttrs = ka(this.dom, t.figureAttrs, this.figureAttrs), this.dom.contentEditable = "false", this.dom.classList.toggle("ProseMirror-selectednode", !!this.selected), this.dom.classList.toggle("image-is-resizing", !!this.resizing), this.dom.classList.toggle("image-is-captioning", !!this.editingCaption), this.frameAttrs = ka(this.frame, t.frameAttrs, this.frameAttrs), this.image.getAttribute("src") !== t.imageAttrs.src && (this.dimensions = null), this.imageAttrs = ka(this.image, t.imageAttrs, this.imageAttrs), this.caption.textContent = this.node.attrs.caption || "", this.caption.hidden = !this.node.attrs.caption || !!this.editingCaption, this.captionEditor.hidden = !this.editingCaption, this.resizing && this.dom.style.setProperty("--image-width", this.resizing.width + "%"), this.controls();
  }
  editCaption() {
    if (!this.editor.isEditable || this.editingCaption) return;
    const e = this.getPos();
    typeof e == "number" && (this.editor.commands.setNodeSelection(e), this.editingCaption = !0, this.captionOriginal = this.node.attrs.caption || "", this.captionInput.value = this.captionOriginal, this.paint(), this.captionInput.focus(), this.captionInput.setSelectionRange(this.captionInput.value.length, this.captionInput.value.length));
  }
  finishCaption(e, t) {
    if (!this.editingCaption) return;
    const r = this.captionInput.value;
    this.editingCaption = !1, e && this.editor.isEditable && r !== this.captionOriginal && this.adjust("caption", { caption: r }, { focus: !1 }), this.paint(), t && this.view.focus();
  }
  adjust(e, t = {}, { focus: r = !0 } = {}) {
    var l, d;
    if (!this.editor.isEditable) return !1;
    const i = this.getPos();
    if (typeof i != "number") return !1;
    const s = this.dom.contains(document.activeElement) && ((d = (l = document.activeElement).closest) != null && d.call(l, ".image-ui")) ? document.activeElement : null, o = { ...this.knownDimensions() || {}, ...t }, a = this.editor.commands.command(kb(i, e, o));
    return a && (r && (s != null && s.isConnected ? s.focus() : this.view.focus()), this.status.textContent = e === "resize" ? "Image width " + t.width + " percent." : "Image updated."), a;
  }
  startResize(e, t) {
    if (!this.editor.isEditable || e.button !== 0 || this.resizing) return;
    e.preventDefault(), e.stopPropagation();
    const r = this.availableWidth();
    r && (this.resizing = { pointerId: e.pointerId, handle: e.currentTarget, startX: e.clientX, startWidth: this.percent(), containerWidth: r, side: t, align: this.node.attrs.imageAlign || "center", width: this.percent() }, this.resizing.handle.setPointerCapture(e.pointerId), this.dom.classList.add("image-is-resizing"), this.move = (i) => {
      if (!this.resizing || i.pointerId !== this.resizing.pointerId) return;
      i.preventDefault();
      const s = this.resizing;
      s.width = bb(s.startWidth, i.clientX - s.startX, s.containerWidth, s.side, s.align), this.dom.style.setProperty("--image-width", s.width + "%"), this.widthLabel.textContent = s.width + "%";
    }, this.up = (i) => {
      this.resizing && i.pointerId === this.resizing.pointerId && this.finishResize(!0);
    }, this.cancel = () => this.finishResize(!1), this.key = (i) => {
      i.key === "Escape" ? (i.preventDefault(), i.stopPropagation(), this.finishResize(!1)) : i.key === "Tab" && this.finishResize(!1);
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
    var t, r;
    return !!((r = (t = e.target).closest) != null && r.call(t, ".image-ui, .image-caption-display"));
  }
  ignoreMutation(e) {
    return e.type !== "selection";
  }
  destroy() {
    this.editingCaption = !1, this.finishResize(!1), cancelAnimationFrame(this.frameId), this.observer.disconnect(), this.editor.off("transaction", this.onTransaction), this.image.removeEventListener("load", this.onLoad), this.image.removeEventListener("error", this.onError);
  }
}
const v1 = vl.create({ name: "image", group: "block", atom: !0, selectable: !0, addOptions() {
  return { isImageSource: Wi };
}, addAttributes() {
  return { src: { default: "" }, alt: { default: "" }, caption: { default: "" }, size: { default: "full" }, width: { default: null }, rotation: { default: 0 }, flipX: { default: !1 }, flipY: { default: !1 }, imageAlign: { default: "center" }, naturalWidth: { default: null }, naturalHeight: { default: null } };
}, parseHTML() {
  const n = (e) => {
    var r, i, s;
    const t = ((r = e.querySelector("img")) == null ? void 0 : r.getAttribute("src")) || "";
    return this.options.isImageSource(t) ? { src: t, alt: ((i = e.querySelector("img")) == null ? void 0 : i.getAttribute("alt")) || "", caption: ((s = e.querySelector("figcaption")) == null ? void 0 : s.textContent) || "", size: e.dataset.size || "full", ...Os({ width: e.dataset.width ? Number(e.dataset.width) : null, rotation: Number(e.dataset.rotation || 0), flipX: e.dataset.flipX === "true", flipY: e.dataset.flipY === "true", imageAlign: e.dataset.imageAlign || "center", naturalWidth: e.dataset.naturalWidth ? Number(e.dataset.naturalWidth) : null, naturalHeight: e.dataset.naturalHeight ? Number(e.dataset.naturalHeight) : null }) } : !1;
  };
  return [{ tag: 'figure[data-type="imageBlock"]', getAttrs: n }, { tag: "figure.content-image", getAttrs: n }];
}, renderHTML({ node: n }) {
  const { figureAttrs: e, frameAttrs: t, imageAttrs: r } = Cf(n.attrs, this.options.isImageSource);
  return ["figure", { ...e, contenteditable: "false" }, ["div", t, ["img", r]], ...n.attrs.caption ? [["figcaption", n.attrs.caption]] : []];
}, addNodeView() {
  return (n) => new wb({ ...n, isImageSource: this.options.isImageSource });
} });
function xb(n, e) {
  return ({ editor: t, state: r, tr: i, dispatch: s }) => {
    var a;
    if ((t == null ? void 0 : t.isEditable) === !1 || !r.schema.nodes.image || !r.schema.nodes.paragraph || !e || !Number.isInteger(e.from) || !Number.isInteger(e.to) || e.from < 0 || e.to < e.from || e.to > r.doc.content.size) return !1;
    const o = ((a = t == null ? void 0 : t.extensionManager.extensions.find((l) => l.name === "image")) == null ? void 0 : a.options.isImageSource) || Wi;
    if (!n || typeof n != "object" || Array.isArray(n) || !o(n.src)) return !1;
    if (s) {
      i.delete(e.from, e.to);
      const l = r.schema.nodes.image.create(n), d = r.schema.nodes.paragraph.create();
      if (!qd(i, [l, d])) return !1;
      i.scrollIntoView(), s(Wr(i));
    }
    return !0;
  };
}
function Sb(n, e) {
  return ({ editor: t, state: r, tr: i, dispatch: s }) => {
    var a;
    if ((t == null ? void 0 : t.isEditable) === !1 || !Number.isInteger(n) || n < 0 || n >= r.doc.childCount || r.doc.child(n).type.name !== "image" || !e || typeof e != "object" || Array.isArray(e)) return !1;
    const o = ((a = t == null ? void 0 : t.extensionManager.extensions.find((l) => l.name === "image")) == null ? void 0 : a.options.isImageSource) || Wi;
    if ("src" in e && !o(e.src) || Object.keys(e).every((l) => e[l] === r.doc.child(n).attrs[l])) return !1;
    if (s) {
      let l = 0;
      for (let d = 0; d < n; d++) l += r.doc.child(d).nodeSize;
      s(Wr(i.setNodeMarkup(l, null, { ...r.doc.child(n).attrs, ...e })));
    }
    return !0;
  };
}
function Cb(n, e) {
  return ({ editor: t, state: r, tr: i, dispatch: s }) => {
    var l;
    const o = Number.isInteger(n) && n >= 0 && n < r.doc.content.size ? r.doc.nodeAt(n) : null;
    if ((t == null ? void 0 : t.isEditable) === !1 || (o == null ? void 0 : o.type.name) !== "image" || !e || typeof e != "object" || Array.isArray(e)) return !1;
    const a = ((l = t == null ? void 0 : t.extensionManager.extensions.find((d) => d.name === "image")) == null ? void 0 : l.options.isImageSource) || Wi;
    return "src" in e && !a(e.src) || Object.keys(e).every((d) => e[d] === o.attrs[d]) ? !1 : (s && s(Wr(i.setNodeMarkup(n, null, { ...o.attrs, ...e }))), !0);
  };
}
const Mf = Wi;
function di(n) {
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
  const r = e.pathname.replace(/\/$/, "");
  let i;
  if (["youtu.be", "www.youtu.be"].includes(t) ? i = r.slice(1) : ["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(t) && (i = r === "/watch" ? e.searchParams.get("v") : (l = /^\/(?:embed|shorts|live)\/([^/]+)$/.exec(r)) == null ? void 0 : l[1]), i !== void 0 && /^[a-zA-Z0-9_-]{11}$/.test(i || ""))
    return { provider: "youtube", sourceUrl: "https://www.youtube.com/watch?v=" + i, embedUrl: "https://www.youtube-nocookie.com/embed/" + i };
  if (!["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(t)) return null;
  const s = /^\/(?:video\/)?([1-9][0-9]{0,11})(?:\/([a-fA-F0-9]{6,32}))?$/.exec(r);
  if (!s) return null;
  const o = (s[2] || e.searchParams.get("h") || "").toLowerCase();
  return o && !/^[a-f0-9]{6,32}$/.test(o) ? null : { provider: "vimeo", sourceUrl: "https://vimeo.com/" + s[1] + (o ? "/" + o : ""), embedUrl: "https://player.vimeo.com/video/" + s[1] + (o ? "?h=" + o : "") };
}
function Ef(n) {
  return !Number.isSafeInteger(n) || n < 1 ? "PDF" : n < 1024 ? n + " B" : n < 1024 * 1024 ? Math.ceil(n / 1024) + " KB" : (n / (1024 * 1024)).toFixed(1) + " MB";
}
function Ka(n, e) {
  return n && e(n.src) && typeof n.name == "string" && n.name.length <= 255 && typeof n.title == "string" && n.title.length <= 255 && Number.isSafeInteger(n.size) && n.size >= 0 && n.size <= 1e8;
}
function Ha(n) {
  return n && di(n.src) && typeof n.title == "string" && n.title.length <= 255 && typeof n.caption == "string" && n.caption.length <= 1e3 && (!n.mediaId || /^[a-f0-9]{64}\.vid$/.test(n.mediaId));
}
function Nf(n, e) {
  const t = document.createElement("figure");
  t.className = "content-" + e + " editor-media-placeholder", t.contentEditable = "false";
  const r = document.createElement("span");
  r.className = "media-card-icon";
  const i = document.createElement("span");
  i.className = "media-card-copy";
  const s = document.createElement("strong"), o = document.createElement("small"), a = document.createElement("figcaption");
  function l(d) {
    const u = d.attrs, f = e === "video" ? di(u.src) : null;
    r.textContent = e === "file" ? "PDF" : "▶", s.textContent = u.title || (e === "file" ? u.name || "PDF document" : "Video"), o.textContent = e === "file" ? Ef(u.size) + " · " + (u.name || "PDF document") : ((f == null ? void 0 : f.provider) === "youtube" ? "YouTube" : "Vimeo") + " · " + ((f == null ? void 0 : f.sourceUrl) || "Video"), a.textContent = u.caption || "", a.hidden = !u.caption;
  }
  return i.append(s, o), t.append(r, i, a), l(n), { dom: t, update(d) {
    return d.type !== n.type ? !1 : (n = d, l(d), !0);
  } };
}
const b1 = vl.create({ name: "file", group: "rootBlock", atom: !0, selectable: !0, addOptions() {
  return { isFileSource: Mf };
}, addAttributes() {
  return { src: { default: "" }, name: { default: "" }, title: { default: "" }, size: { default: 0 } };
}, parseHTML() {
  return [{ tag: "figure.content-file", getAttrs: (n) => {
    var t;
    const e = { src: ((t = n.querySelector("a")) == null ? void 0 : t.getAttribute("href")) || "", name: n.dataset.name || "", title: n.dataset.title || "", size: Number(n.dataset.size || 0) };
    return Ka(e, this.options.isFileSource) ? e : !1;
  } }];
}, renderHTML({ node: n }) {
  const e = n.attrs, t = Ka(e, this.options.isFileSource);
  return ["figure", { class: "content-file", "data-type": "fileBlock", "data-name": e.name, "data-title": e.title, "data-size": e.size }, ["a", { href: t ? e.src : null, download: e.name || "", class: "media-file-card" }, ["span", { class: "media-card-icon", "aria-hidden": "true" }, "PDF"], ["span", { class: "media-card-copy" }, ["strong", e.title || e.name || "PDF document"], ["small", Ef(e.size)]], ["span", { class: "media-card-download", "aria-hidden": "true" }, "↓"]]];
}, addNodeView() {
  return ({ node: n }) => Nf(n, "file");
} }), k1 = vl.create({ name: "video", group: "rootBlock", atom: !0, selectable: !0, addAttributes() {
  return { src: { default: "" }, mediaId: { default: "" }, title: { default: "" }, caption: { default: "" } };
}, parseHTML() {
  return [{ tag: "figure.content-video", getAttrs: (n) => {
    var r;
    const e = { src: n.dataset.source || "", mediaId: n.dataset.mediaId || "", title: n.dataset.title || "", caption: ((r = n.querySelector("figcaption")) == null ? void 0 : r.textContent) || "" }, t = di(e.src);
    return Ha(e) ? { ...e, src: t.sourceUrl } : !1;
  } }];
}, renderHTML({ node: n }) {
  const e = n.attrs, t = Ha(e) ? di(e.src) : null;
  return ["figure", { class: "content-video", "data-type": "videoBlock", "data-source": (t == null ? void 0 : t.sourceUrl) || "", "data-media-id": e.mediaId || "", "data-title": e.title }, ...t ? [["div", { class: "video-frame" }, ["iframe", { src: t.embedUrl, title: e.title || (t.provider === "youtube" ? "YouTube video" : "Vimeo video"), loading: "lazy", referrerpolicy: "strict-origin-when-cross-origin", allow: "fullscreen; picture-in-picture; encrypted-media", allowfullscreen: "true" }]]] : [], ...e.caption ? [["figcaption", e.caption]] : []];
}, addNodeView() {
  return ({ node: n }) => Nf(n, "video");
} });
function bl(n, e, t) {
  var i;
  if (!["file", "video"].includes(e) || !t || typeof t != "object" || Array.isArray(t)) return !1;
  if (e === "video") return Ha({ title: "", caption: "", ...t });
  const r = ((i = n == null ? void 0 : n.extensionManager.extensions.find((s) => s.name === "file")) == null ? void 0 : i.options.isFileSource) || Mf;
  return Ka({ name: "", title: "", size: 0, ...t }, r);
}
function Mb(n, e, t) {
  return ({ editor: r, state: i, tr: s, dispatch: o }) => {
    if ((r == null ? void 0 : r.isEditable) === !1 || !i.schema.nodes[n] || !i.schema.nodes.paragraph || !t || !Number.isInteger(t.from) || !Number.isInteger(t.to) || t.from < 0 || t.to < t.from || t.to > i.doc.content.size || !bl(r, n, e)) return !1;
    if (o) {
      s.delete(t.from, t.to);
      const a = n === "video" ? { ...e, src: di(e.src).sourceUrl } : e, l = i.schema.nodes[n].create(a), d = i.schema.nodes.paragraph.create();
      if (!qd(s, [l, d])) return !1;
      s.scrollIntoView(), o(Wr(s));
    }
    return !0;
  };
}
function Eb(n, e, t) {
  return ({ editor: r, state: i, tr: s, dispatch: o }) => {
    if ((r == null ? void 0 : r.isEditable) === !1 || !Number.isInteger(e) || e < 0 || e >= i.doc.childCount || i.doc.child(e).type.name !== n || !bl(r, n, { ...i.doc.child(e).attrs, ...t })) return !1;
    const a = { ...i.doc.child(e).attrs, ...t };
    if (n === "video" && (a.src = di(a.src).sourceUrl), Object.keys(a).every((l) => a[l] === i.doc.child(e).attrs[l])) return !1;
    if (o) {
      let l = 0;
      for (let d = 0; d < e; d++) l += i.doc.child(d).nodeSize;
      o(Wr(s.setNodeMarkup(l, null, a)));
    }
    return !0;
  };
}
function Nb(n, e, t) {
  return ({ editor: r, state: i, tr: s, dispatch: o }) => {
    const a = Number.isInteger(e) && e >= 0 && e < i.doc.content.size ? i.doc.nodeAt(e) : null;
    if ((r == null ? void 0 : r.isEditable) === !1 || (a == null ? void 0 : a.type.name) !== n || !bl(r, n, { ...a.attrs, ...t })) return !1;
    const l = { ...a.attrs, ...t };
    return n === "video" && (l.src = di(l.src).sourceUrl), Object.keys(l).every((d) => l[d] === a.attrs[d]) ? !1 : (o && o(Wr(s.setNodeMarkup(e, null, l))), !0);
  };
}
var Tb = M('<button type="button" class="media-outline-button"> </button>'), Ob = M('<progress aria-label="Upload progress"></progress>'), Ab = M('<button type="button" class="button button-small"> </button>'), Db = M('<button type="button" class="media-outline-button">Retry unfinished files</button>'), _b = M('<button type="button" class="media-text-button">Clear results</button>'), Ib = M('<div class="media-upload-queue-actions"><!> <!> <!></div>'), Rb = M('<img alt="" loading="lazy" decoding="async"/>'), Pb = M("<span> </span>"), Bb = M('<p class="media-upload-message"> </p>'), zb = M('<span class="media-upload-selected">· Selected</span>'), Lb = M('<button type="button" class="media-text-button">Review</button>'), Fb = M('<li><span class="media-upload-file-preview" aria-hidden="true"><!></span> <div class="media-upload-file-copy"><strong> </strong><small> </small><!></div> <div class="media-upload-file-status"><span> <!></span><!></div></li>'), Vb = M('<section class="media-upload-queue" aria-label="Upload results"><div class="media-upload-summary" tabindex="-1"><div><strong role="status" aria-live="polite" aria-atomic="true"> </strong><p> </p></div> <!> <!></div> <!> <ul></ul></section>'), jb = M('<div role="group" aria-label="Upload files"><div class="media-upload-heading"><h3> </h3><p> </p></div> <div><span class="media-upload-drop-icon" aria-hidden="true">↑</span> <div class="media-upload-drop-copy"><strong> </strong><p>Up to 20 files at a time. Upload starts immediately.</p></div> <button type="button" class="button button-small">Choose files</button> <input class="media-upload-file-input" type="file" multiple="" tabindex="-1" aria-label="Choose files to upload"/> <p class="media-upload-limits"> </p></div> <!> <p class="media-upload-explainer">Files are saved to the library as they finish. Insert them into your content when you are ready.</p></div>');
function Wb(n, e) {
  const t = As();
  Fi(e, !0);
  let r = ce(e, "kind", 3, "all"), i = ce(e, "busy", 3, !1), s = ce(e, "checkingSession", 3, !1), o = ce(e, "collectionName", 3, ""), a = ce(e, "items", 19, () => []), l = ce(e, "onretry", 3, null), d = ce(e, "onclear", 3, null), u = ce(e, "onview", 3, null), f = ce(e, "onreview", 3, null), h = ce(e, "continueLabel", 3, "View uploaded files"), p = ce(e, "selectedIds", 19, () => []), m = R(!1), v = R(void 0), k = R(void 0);
  const w = se(() => r() === "document" ? "application/pdf,.pdf" : r() === "image" ? "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" : "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp,application/pdf,.pdf"), P = se(() => a().filter((W) => W.status === "saved").length), B = se(() => a().filter((W) => W.status === "failed").length), K = se(() => a().filter((W) => ["queued", "uploading", "stopped"].includes(W.status)).length), pe = se(() => a().findIndex((W) => W.status === "uploading") + 1), Oe = se(() => a().some((W) => W.status === "queued" || W.retryable && ["failed", "stopped"].includes(W.status))), G = se(() => s() ? "Checking your session…" : i() ? "Uploading " + (c(pe) || c(P) + c(B) + 1) + " of " + a().length : c(K) ? "Upload stopped" : c(B) ? "Upload finished with " + c(B) + " " + (c(B) === 1 ? "file to review" : "files to review") : c(P) + " " + (c(P) === 1 ? "file saved" : "files saved")), ie = (W) => {
    var Ke, Te;
    return ((Ke = W.media) == null ? void 0 : Ke.kind) === "document" || /\.pdf$/i.test(W.name) ? "PDF" : /\.(jpe?g|png|webp)$/i.test(W.name) || ((Te = W.media) == null ? void 0 : Te.kind) === "image" ? "Image" : "File";
  }, ue = (W) => ({ queued: "Waiting", uploading: "Uploading…", saved: "Saved", failed: "Failed", stopped: "Stopped" })[W] || W;
  function ye() {
    var W, Ke;
    (W = c(k)) == null || W.focus({ preventScroll: !0 }), (Ke = c(k)) == null || Ke.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function te(W) {
    const Ke = Array.from(W.currentTarget.files || []);
    W.currentTarget.value = "", Ke.length && !i() && e.onfiles(Ke);
  }
  function ae(W) {
    var Ke, Te, St;
    return Array.from(((Ke = W.dataTransfer) == null ? void 0 : Ke.types) || []).includes("Files") || !!((St = (Te = W.dataTransfer) == null ? void 0 : Te.files) != null && St.length);
  }
  function dt(W) {
    ae(W) && (W.preventDefault(), W.dataTransfer && (W.dataTransfer.dropEffect = i() ? "none" : "copy"), y(m, !i()));
  }
  function nt(W) {
    W.currentTarget.contains(W.relatedTarget) || y(m, !1);
  }
  function le(W) {
    var Te;
    if (!ae(W)) return;
    W.preventDefault(), y(m, !1);
    const Ke = Array.from(((Te = W.dataTransfer) == null ? void 0 : Te.files) || []);
    Ke.length && !i() && e.onfiles(Ke);
  }
  var Fe = { focusResults: ye }, U = jb();
  let ve;
  var qe = C(U), Ft = C(qe), un = _(Ft, !0), fn = b(Ft), ke = _(fn, !0), Ae = b(qe, 2);
  let xt;
  var mt = b(C(Ae), 2), Zt = C(mt), hn = _(Zt, !0), Xe = b(mt, 2), Et = b(Xe, 2);
  ln(Et, (W) => y(v, W), () => c(v));
  var bn = b(Et, 2), zn = _(bn, !0), fi = b(Ae, 2);
  {
    var Nn = (W) => {
      var Ke = Vb(), Te = C(Ke), St = C(Te), Kt = C(St), j = _(Kt, !0), pn = b(Kt), Tn = _(pn), On = b(St, 2);
      {
        var ut = (Me) => {
          var E = Tb(), H = _(E, !0);
          T(() => O(H, s() ? "Stop checking" : "Stop uploading")), I("click", E, function(...X) {
            var Ee;
            (Ee = e.onstop) == null || Ee.apply(this, X);
          }), S(Me, E);
        };
        D(On, (Me) => {
          i() && Me(ut);
        });
      }
      var Ce = b(On, 2);
      {
        var en = (Me) => {
          var E = Ob();
          T(() => {
            A(E, "max", a().length), bs(E, s() || a().length === 1 ? void 0 : c(P) + c(B));
          }), S(Me, E);
        };
        D(Ce, (Me) => {
          i() && Me(en);
        });
      }
      ln(Te, (Me) => y(k, Me), () => c(k));
      var tn = b(Te, 2);
      {
        var Ht = (Me) => {
          var E = Ib(), H = C(E);
          {
            var X = (rt) => {
              var Ot = Ab(), At = _(Ot, !0);
              T(() => O(At, h())), I("click", Ot, () => u()()), S(rt, Ot);
            };
            D(H, (rt) => {
              c(P) && u() && rt(X);
            });
          }
          var Ee = b(H, 2);
          {
            var gt = (rt) => {
              var Ot = Db();
              I("click", Ot, function(...At) {
                var Ve;
                (Ve = l()) == null || Ve.apply(this, At);
              }), S(rt, Ot);
            };
            D(Ee, (rt) => {
              l() && c(Oe) && rt(gt);
            });
          }
          var He = b(Ee, 2);
          {
            var Jt = (rt) => {
              var Ot = _b();
              I("click", Ot, function(...At) {
                var Ve;
                (Ve = d()) == null || Ve.apply(this, At);
              }), S(rt, Ot);
            };
            D(He, (rt) => {
              d() && rt(Jt);
            });
          }
          S(Me, E);
        };
        D(tn, (Me) => {
          i() || Me(Ht);
        });
      }
      var Gn = b(tn, 2);
      Zn(Gn, 21, a, (Me) => Me.id, (Me, E) => {
        var H = Fb(), X = C(H), Ee = C(X);
        {
          var gt = (Je) => {
            var Re = Rb();
            T(() => A(Re, "src", c(E).media.thumbnailSrc)), S(Je, Re);
          }, He = (Je) => {
            var Re = Pb(), ft = _(Re, !0);
            T((gi) => O(ft, gi), [() => ie(c(E)) === "PDF" ? "PDF" : ie(c(E)) === "Image" ? "▧" : "↥"]), S(Je, Re);
          };
          D(Ee, (Je) => {
            var Re;
            c(E).status === "saved" && ((Re = c(E).media) != null && Re.thumbnailSrc) ? Je(gt) : Je(He, -1);
          });
        }
        var Jt = b(X, 2), rt = C(Jt), Ot = _(rt, !0), At = b(rt), Ve = _(At), hi = b(At);
        {
          var nn = (Je) => {
            var Re = Bb(), ft = _(Re, !0);
            T(() => O(ft, c(E).message)), S(Je, Re);
          };
          D(hi, (Je) => {
            c(E).message && Je(nn);
          });
        }
        var $t = b(Jt, 2), pi = C($t), Ur = C(pi), Ps = b(Ur);
        {
          var yt = (Je) => {
            var Re = zb();
            S(Je, Re);
          }, Xn = se(() => c(E).status === "saved" && c(E).media && p().includes(c(E).media.id));
          D(Ps, (Je) => {
            c(Xn) && Je(yt);
          });
        }
        var mi = b(pi);
        {
          var vt = (Je) => {
            var Re = Lb();
            T(() => A(Re, "aria-label", "Review " + c(E).name)), I("click", Re, () => f()(c(E).media)), S(Je, Re);
          };
          D(mi, (Je) => {
            !i() && c(E).status === "saved" && c(E).media && f() && Je(vt);
          });
        }
        T((Je, Re, ft, gi) => {
          A(H, "data-upload-status", c(E).status), A(H, "data-selected", Je), O(Ot, c(E).name), O(Ve, `${Re ?? ""} · ${ft ?? ""}`), O(Ur, gi);
        }, [() => c(E).media && p().includes(c(E).media.id) ? "true" : void 0, () => ie(c(E)), () => po(c(E).bytes), () => ue(c(E).status)]), S(Me, H);
      }), T(() => {
        O(j, c(G)), O(Tn, `${c(P) ?? ""} saved · ${c(B) ?? ""} failed · ${c(K) ?? ""} remaining`);
      }), S(W, Ke);
    };
    D(fi, (W) => {
      a().length && W(Nn);
    });
  }
  return T(() => {
    ve = yn(U, 1, "media-upload-panel", null, ve, { "is-dragging": c(m) }), O(un, r() === "image" ? "Add images" : r() === "document" ? "Add PDF documents" : "Add files to your library"), O(ke, o() ? "New files are added to " + o() + "." : "Saved to your site library. Collections are optional."), xt = yn(Ae, 1, "media-upload-dropzone", null, xt, { "is-busy": i() }), O(hn, s() ? "Checking your session" : i() ? "Your files are uploading" : "Drop files here"), Xe.disabled = i(), A(Xe, "aria-controls", t + "-files"), A(Xe, "aria-describedby", t + "-limits"), A(Et, "id", t + "-files"), A(Et, "accept", c(w)), Et.disabled = i(), A(Et, "aria-describedby", t + "-limits"), A(bn, "id", t + "-limits"), O(zn, r() === "document" ? "PDF · Up to 10 MB each" : r() === "image" ? "JPEG, PNG, WebP · Up to 2 MB and 20 megapixels each" : "Images: JPEG, PNG, WebP · 2 MB / 20 megapixels each. PDFs: 10 MB each.");
  }), Gr("dragover", U, dt), Gr("dragleave", U, nt), Gr("drop", U, le), I("click", Xe, () => {
    var W;
    return (W = c(v)) == null ? void 0 : W.click();
  }), I("change", Et, te), S(n, U), Vi(Fe);
}
Li(["click", "change"]);
var Ub = M(`<div class="media-upload-panel media-video-link"><div class="media-upload-heading"><span aria-hidden="true">▷</span><h3>Add a video link</h3><p>Paste a YouTube or Vimeo link. Save it once, then reuse the video across your site.</p></div> <label>Video link</label> <input type="url" placeholder="https://www.youtube.com/watch?v=…"/> <p class="microcopy">Use the video's page or share link. No embed code or file upload needed.</p> <label>Library name <span class="muted">(optional)</span></label> <input type="text" maxlength="200" placeholder="A memorable name for this video"/> <button type="button" class="button media-upload-button"> </button></div>`);
function qb(n, e) {
  const t = As();
  Fi(e, !0);
  let r = ce(e, "url", 15, ""), i = ce(e, "name", 15, ""), s = ce(e, "busy", 3, !1), o;
  function a() {
    o == null || o.focus();
  }
  var l = { focus: a }, d = Ub(), u = b(C(d), 2), f = b(u, 2);
  ln(f, (k) => o = k, () => o);
  var h = b(f, 4), p = b(h, 2), m = b(p, 2), v = _(m, !0);
  return T((k) => {
    A(u, "for", t + "-url"), A(f, "id", t + "-url"), f.disabled = s(), A(h, "for", t + "-name"), A(p, "id", t + "-name"), p.disabled = s(), m.disabled = k, O(v, s() ? "Saving video…" : "Save video to library");
  }, [() => s() || !r().trim()]), I("keydown", f, (k) => {
    k.key === "Enter" && (k.preventDefault(), r().trim() && !s() && e.onsave());
  }), Kn(f, r), I("keydown", p, (k) => {
    k.key === "Enter" && (k.preventDefault(), r().trim() && !s() && e.onsave());
  }), Kn(p, i), I("click", m, function(...k) {
    var w;
    (w = e.onsave) == null || w.apply(this, k);
  }), S(n, d), Vi(l);
}
Li(["keydown", "click"]);
const Kb = () => globalThis.crypto.randomUUID().replaceAll("-", "");
class Hb {
  constructor({ upload: e, onItem: t = () => {
  }, onState: r = () => {
  }, onComplete: i = () => {
  }, makeKey: s = Kb }) {
    this.upload = e, this.onItem = t, this.onState = r, this.onComplete = i, this.makeKey = s, this.entries = [], this.running = !1, this.stopped = !1, this.destroyed = !1, this.controller = null;
  }
  state() {
    const e = this.entries.map(({ key: t, file: r, status: i, message: s, retryable: o, media: a }) => ({ id: t, name: r.name, bytes: r.size, status: i, message: s, retryable: o, media: a }));
    return { items: e, running: this.running, saved: e.filter((t) => t.status === "saved").length, failed: e.filter((t) => t.status === "failed").length, stopped: this.stopped };
  }
  notify() {
    this.destroyed || this.onState(this.state());
  }
  async start(e, { folderId: t = null, kind: r = "all" } = {}) {
    if (this.running || !e.length) return null;
    if (e.length > 20) throw new Error("Choose up to 20 files at a time.");
    return this.folderId = t, this.kind = r, this.entries = e.map((i) => ({ key: this.makeKey(), file: i, status: "queued", message: "", retryable: !0, media: null })), this.run();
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
        const r = gh(t.file, this.kind);
        if (r) {
          t.status = "failed", t.message = r, t.retryable = !1, this.notify();
          continue;
        }
        t.status = "uploading", t.message = "", this.controller = new AbortController(), this.notify();
        try {
          const i = await this.upload(t.file, this.folderId, { signal: this.controller.signal, uploadKey: t.key });
          if (this.destroyed) return null;
          t.status = "saved", t.retryable = !1, t.media = i;
          try {
            await this.onItem(i);
          } catch {
            t.message = "Saved. Refresh the library to view this item.";
          }
        } catch (i) {
          if (this.destroyed) return null;
          t.status = this.stopped ? "stopped" : "failed", t.message = this.stopped ? "Stopped. Retry to continue." : i.message || "This file could not be uploaded.", t.retryable = ![400, 413, 415, 422].includes(i.status), [401, 403].includes(i.status) && (this.stopped = !0);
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
var Jb = M('<img alt="" loading="lazy" decoding="async"/>'), $b = M('<span><span aria-hidden="true"> </span><small> </small></span>'), Yb = M('<span class="media-selected-check" aria-hidden="true">✓</span>'), Gb = M("<time> </time>"), Xb = M('<li><button type="button"><span class="media-image-thumb"><!> <!></span> <span class="media-item-copy"><strong> </strong><small> <!></small></span> <span class="media-item-state"><span> </span><!></span></button></li>'), Qb = M('<ul aria-label="Media"></ul>');
function Zb(n, e) {
  Fi(e, !0);
  let t = ce(e, "view", 3, "grid"), r = ce(e, "standalone", 3, !1), i = ce(e, "bulk", 3, !1), s = ce(e, "busy", 3, !1), o = ce(e, "excludedIds", 19, () => []), a = ce(e, "multiple", 3, !1);
  const l = (h) => h ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(h)) : "", d = (h) => {
    var p;
    return (h.usages || []).some((m) => m.published) ? "Live" : (p = h.usages) != null && p.length ? "In use" : "Unused";
  };
  var u = Qb();
  let f;
  Zn(u, 21, () => e.items, (h) => h.id, (h, p) => {
    var m = Xb(), v = C(m);
    let k;
    var w = C(v), P = C(w);
    {
      var B = (ke) => {
        var Ae = Jb();
        T(() => A(Ae, "src", c(p).thumbnailSrc || c(p).src)), S(ke, Ae);
      }, K = se(() => er(c(p)) === "image"), pe = (ke) => {
        var Ae = $b();
        let xt;
        var mt = C(Ae), Zt = _(mt, !0), hn = b(mt), Xe = _(hn, !0);
        T((Et, bn, zn) => {
          xt = yn(Ae, 1, "media-kind-thumbnail", null, xt, { "is-video": Et }), O(Zt, bn), O(Xe, zn);
        }, [() => er(c(p)) === "video", () => er(c(p)) === "video" ? "▷" : "PDF", () => mo(c(p))]), S(ke, Ae);
      };
      D(P, (ke) => {
        c(K) ? ke(B) : ke(pe, -1);
      });
    }
    var Oe = b(P, 2);
    {
      var G = (ke) => {
        var Ae = Yb();
        S(ke, Ae);
      }, ie = se(() => e.isSelected(c(p)));
      D(Oe, (ke) => {
        c(ie) && ke(G);
      });
    }
    var ue = b(w, 2), ye = C(ue), te = _(ye, !0), ae = b(ye), dt = C(ae), nt = b(dt);
    {
      var le = (ke) => {
        var Ae = ao();
        T((xt) => O(Ae, `· ${xt ?? ""}`), [() => po(c(p).bytes)]), S(ke, Ae);
      }, Fe = se(() => er(c(p)) !== "video");
      D(nt, (ke) => {
        c(Fe) && ke(le);
      });
    }
    var U = b(ue, 2), ve = C(U);
    let qe;
    var Ft = _(ve, !0), un = b(ve);
    {
      var fn = (ke) => {
        var Ae = Gb(), xt = _(Ae, !0);
        T((mt) => {
          A(Ae, "datetime", c(p).createdAt), O(xt, mt);
        }, [() => l(c(p).createdAt)]), S(ke, Ae);
      };
      D(un, (ke) => {
        t() === "list" && c(p).createdAt && ke(fn);
      });
    }
    T((ke, Ae, xt, mt, Zt, hn, Xe, Et) => {
      A(v, "data-media-id", c(p).id), A(v, "aria-pressed", ke), A(v, "aria-label", Ae), A(v, "title", xt), v.disabled = mt, k = yn(v, 1, "", null, k, { selected: Zt }), O(te, c(p).name), O(dt, hn), qe = yn(ve, 1, "media-usage-badge", null, qe, { "is-live": Xe }), O(Ft, Et);
    }, [() => e.isSelected(c(p)), () => (i() ? e.isSelected(c(p)) ? "Deselect " : "Select " : r() ? "View details for " : "Choose ") + c(p).name, () => a() && o().includes(c(p).id) ? "Already in this gallery" : void 0, () => s() || a() && o().includes(c(p).id), () => e.isSelected(c(p)), () => er(c(p)) === "image" ? c(p).width + " × " + c(p).height : mo(c(p)), () => d(c(p)) === "Live", () => c(p).archived ? "Archived" : d(c(p))]), I("click", v, (ke) => e.onchoose(c(p), ke)), S(h, m);
  }), T(() => f = yn(u, 1, "media-image-grid", null, f, { "media-list-view": t() === "list" })), S(n, u), Vi();
}
Li(["click"]);
var e0 = M('<p class="media-copy-status" role="status"> </p>'), t0 = M('<a target="_blank" rel="noopener noreferrer"> </a>'), n0 = M("<a>Download original</a>"), r0 = M('<p class="media-access-note"><strong> </strong> </p>'), i0 = M('<p class="media-access-note">Archived. Existing placements keep working.</p>'), s0 = M('<label>Default alternative text<input maxlength="500" placeholder="Describe the image, or leave empty for decoration"/></label>'), o0 = M('<label>Default caption<textarea maxlength="1000" rows="3" placeholder="Optional context for new insertions"></textarea></label>'), a0 = M("<div><dt>Original file</dt><dd> </dd></div>"), l0 = M("<div><dt>Added</dt><dd><time> </time></dd></div>"), c0 = M('<button type="button" class="media-outline-button">Reload latest details</button>'), d0 = M('<div class="media-metadata-error" role="alert"><p> </p><!></div>'), u0 = M('<div class="media-discard" role="alert"><strong>Discard unsaved library details?</strong><p>Your changes have not been saved.</p><div><button type="button" class="media-outline-button">Discard changes</button><button type="button" class="media-text-button">Keep editing</button></div></div>'), f0 = M('<section class="media-asset-details" aria-label="Library details"><div class="media-url-field"><label> </label> <div><input class="media-copy-link" readonly=""/><button type="button" class="media-outline-button">Copy URL</button></div></div> <!> <div class="media-original-actions"><!><!></div> <!> <!> <fieldset class="media-metadata-fields"><legend>Library details</legend> <label>Library name<input maxlength="200"/></label> <!> <!> <p class="media-defaults-note">Defaults fill new insertions. Existing pages and galleries keep their own text.</p> <button type="button" class="button button-small"> </button></fieldset> <dl class="media-file-details"><!> <!></dl> <div class="media-asset-archive"><button type="button" class="media-text-button"> </button><p> </p></div> <!> <!></section>');
function h0(n, e) {
  const t = As();
  Fi(e, !0);
  let r = ce(e, "ondirtychange", 3, () => {
  }), i = ce(e, "onbusychange", 3, () => {
  });
  const s = as(() => ({ name: e.item.name || "", alt: e.item.alt || "", caption: e.item.caption || "" }));
  let o = R(gn(s.name)), a = R(gn(s.alt)), l = R(gn(s.caption)), d = R(!1), u = R(""), f = R(!1), h = R(null), p = R(""), m = R(void 0), v = R(void 0), k = R(void 0);
  const w = se(() => er(e.item)), P = se(() => c(o) !== s.name || c(a) !== s.alt || c(l) !== s.caption), B = se(() => (e.item.usages || []).some((E) => E.published)), K = se(() => new URL(e.item.src, window.location.href).href);
  fs(() => {
    r()(c(P));
  }), fs(() => {
    if (c(d))
      return i()(!0), () => i()(!1);
  }), fs(() => {
    if (!c(P)) return;
    const E = (H) => {
      H.preventDefault(), H.returnValue = "";
    };
    return window.addEventListener("beforeunload", E), () => window.removeEventListener("beforeunload", E);
  });
  function pe(E) {
    return c(d) ? !1 : c(P) ? (y(h, E, !0), Rn().then(() => {
      var H;
      return (H = c(v)) == null ? void 0 : H.focus();
    }), !1) : (E == null || E(), !0);
  }
  async function Oe() {
    if (!(c(d) || c(f) || e.item.archived || !c(P))) {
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
  async function G() {
    if (!(c(d) || c(P))) {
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
  async function ie() {
    var E, H;
    try {
      await navigator.clipboard.writeText(c(K)), y(p, c(w) !== "video" && !c(B) ? "File URL copied. Editors must sign in to open it." : "URL copied.", !0);
    } catch {
      y(p, "Copy the selected URL."), (E = c(m)) == null || E.focus(), (H = c(m)) == null || H.select();
    }
  }
  var ue = { requestLeave: pe }, ye = f0(), te = C(ye), ae = C(te), dt = _(ae, !0), nt = b(ae, 2), le = C(nt);
  ln(le, (E) => y(m, E), () => c(m));
  var Fe = b(le), U = b(te, 2);
  {
    var ve = (E) => {
      var H = e0(), X = _(H, !0);
      T(() => O(X, c(p))), S(E, H);
    };
    D(U, (E) => {
      c(p) && E(ve);
    });
  }
  var qe = b(U, 2), Ft = C(qe);
  {
    var un = (E) => {
      var H = t0(), X = _(H, !0);
      T(() => {
        A(H, "href", e.item.src), O(X, c(w) === "video" ? "Open video ↗" : "Open original ↗");
      }), S(E, H);
    };
    D(Ft, (E) => {
      c(w) !== "document" && E(un);
    });
  }
  var fn = b(Ft);
  {
    var ke = (E) => {
      var H = n0();
      T(() => {
        A(H, "href", e.item.src), A(H, "download", e.item.filename || e.item.name);
      }), S(E, H);
    };
    D(fn, (E) => {
      c(w) !== "video" && E(ke);
    });
  }
  var Ae = b(qe, 2);
  {
    var xt = (E) => {
      var H = r0(), X = C(H), Ee = _(X, !0), gt = b(X);
      T(() => {
        O(Ee, c(B) ? "Live file" : "Not published"), O(gt, ` · ${c(B) ? "Visitors can open this file." : "Visible to editors until used in published content."}`);
      }), S(E, H);
    };
    D(Ae, (E) => {
      c(w) !== "video" && E(xt);
    });
  }
  var mt = b(Ae, 2);
  {
    var Zt = (E) => {
      var H = i0();
      S(E, H);
    };
    D(mt, (E) => {
      e.item.archived && E(Zt);
    });
  }
  var hn = b(mt, 2), Xe = b(C(hn), 2), Et = b(C(Xe));
  ln(Et, (E) => y(k, E), () => c(k));
  var bn = b(Xe, 2);
  {
    var zn = (E) => {
      var H = s0(), X = b(C(H));
      T(() => {
        A(H, "for", t + "-alt"), A(X, "id", t + "-alt");
      }), Kn(X, () => c(a), (Ee) => y(a, Ee)), S(E, H);
    };
    D(bn, (E) => {
      c(w) === "image" && E(zn);
    });
  }
  var fi = b(bn, 2);
  {
    var Nn = (E) => {
      var H = o0(), X = b(C(H));
      T(() => {
        A(H, "for", t + "-caption"), A(X, "id", t + "-caption");
      }), Kn(X, () => c(l), (Ee) => y(l, Ee)), S(E, H);
    };
    D(fi, (E) => {
      c(w) !== "document" && E(Nn);
    });
  }
  var W = b(fi, 4), Ke = _(W, !0), Te = b(hn, 2), St = C(Te);
  {
    var Kt = (E) => {
      var H = a0(), X = b(C(H)), Ee = _(X, !0);
      T(() => O(Ee, e.item.filename)), S(E, H);
    };
    D(St, (E) => {
      e.item.filename && E(Kt);
    });
  }
  var j = b(St, 2);
  {
    var pn = (E) => {
      var H = l0(), X = b(C(H)), Ee = C(X), gt = _(Ee, !0);
      T((He) => {
        A(Ee, "datetime", e.item.createdAt), O(gt, He);
      }, [() => new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(e.item.createdAt))]), S(E, H);
    };
    D(j, (E) => {
      e.item.createdAt && E(pn);
    });
  }
  var Tn = b(Te, 2), On = C(Tn), ut = _(On, !0), Ce = b(On), en = _(Ce, !0), tn = b(Tn, 2);
  {
    var Ht = (E) => {
      var H = d0(), X = C(H), Ee = _(X, !0), gt = b(X);
      {
        var He = (Jt) => {
          var rt = c0();
          I("click", rt, () => pe(e.onreload)), S(Jt, rt);
        };
        D(gt, (Jt) => {
          c(f) && Jt(He);
        });
      }
      T(() => O(Ee, c(u))), S(E, H);
    };
    D(tn, (E) => {
      c(u) && E(Ht);
    });
  }
  var Gn = b(tn, 2);
  {
    var Me = (E) => {
      var H = u0(), X = b(C(H), 2), Ee = C(X), gt = b(Ee);
      ln(gt, (He) => y(v, He), () => c(v)), I("click", Ee, () => {
        const He = c(h);
        y(h, null), He == null || He();
      }), I("click", gt, () => {
        y(h, null), Rn().then(() => {
          var He;
          return (He = c(k)) == null ? void 0 : He.focus();
        });
      }), S(E, H);
    };
    D(Gn, (E) => {
      c(h) && E(Me);
    });
  }
  return T((E) => {
    A(ae, "for", t + "-url"), O(dt, c(w) === "video" ? "Video URL" : "File URL"), A(le, "id", t + "-url"), bs(le, c(K)), hn.disabled = c(d) || e.item.archived, A(Xe, "for", t + "-name"), A(Et, "id", t + "-name"), W.disabled = E, O(Ke, c(d) ? "Saving…" : "Save library details"), On.disabled = c(d) || c(P) || c(f), O(ut, c(d) ? "Saving…" : e.item.archived ? "Restore media" : "Archive media"), O(en, e.item.archived ? "Restore to choose this item in new content." : "Hide from new selections. Existing content keeps working.");
  }, [() => !c(P) || !c(o).trim() || c(f)]), I("click", le, (E) => E.currentTarget.select()), I("click", Fe, ie), Kn(Et, () => c(o), (E) => y(o, E)), I("click", W, Oe), I("click", On, G), S(n, ye), Vi(ue);
}
Li(["click"]);
var p0 = M('<p class="image-adjustment-hint svelte-wbyke2">Rotation is available when the image finishes loading.</p>'), m0 = M('<button type="button" class="svelte-wbyke2"> </button>'), g0 = M('<fieldset class="image-adjustments svelte-wbyke2"><legend class="svelte-wbyke2">Image adjustments</legend> <label class="image-width-heading svelte-wbyke2">Width <span class="svelte-wbyke2"> </span></label> <div class="image-width-controls svelte-wbyke2"><input type="range" min="10" max="100" step="1" aria-label="Image width" class="svelte-wbyke2"/> <div class="image-width-number svelte-wbyke2"><input type="number" min="10" max="100" step="1" aria-label="Image width percent" class="svelte-wbyke2"/><span aria-hidden="true" class="svelte-wbyke2">%</span></div></div> <span class="image-adjustment-label svelte-wbyke2">Orientation <small class="svelte-wbyke2"> </small></span> <div class="image-orientation-controls svelte-wbyke2"><button type="button" title="Rotate 90° counterclockwise" aria-label="Rotate image left" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↶</span> Rotate left</button> <button type="button" title="Rotate 90° clockwise" aria-label="Rotate image right" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↷</span> Rotate right</button> <button type="button" aria-label="Flip image horizontally" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↔</span> Flip horizontal</button> <button type="button" aria-label="Flip image vertically" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↕</span> Flip vertical</button></div> <!> <span class="image-adjustment-label svelte-wbyke2">Position</span> <div class="image-position-controls svelte-wbyke2" role="group" aria-label="Image position"></div> <button type="button" class="image-reset-adjustments svelte-wbyke2">Reset adjustments</button></fieldset>');
function y0(n, e) {
  const t = As();
  Fi(e, !0);
  let r = ce(e, "value", 31, () => gn({ width: null, rotation: 0, flipX: !1, flipY: !1, imageAlign: "center" })), i = ce(e, "size", 15, "full"), s = ce(e, "disabled", 3, !1), o = ce(e, "canRotate", 3, !1);
  const a = t + "-image-width", l = se(() => r().width ?? ({ small: 45, medium: 70, full: 100 }[i()] || 100));
  function d(U) {
    const ve = U.currentTarget.valueAsNumber;
    Number.isFinite(ve) && ve >= 10 && ve <= 100 && r({ ...r(), width: Math.round(ve) });
  }
  function u(U) {
    const ve = U.currentTarget.valueAsNumber;
    Number.isFinite(ve) && r({ ...r(), width: Math.max(10, Math.min(100, Math.round(ve))) }), U.currentTarget.value = String(r().width ?? c(l));
  }
  function f(U) {
    !s() && o() && r({ ...r(), rotation: (r().rotation + U + 360) % 360 });
  }
  function h() {
    r({ width: null, rotation: 0, flipX: !1, flipY: !1, imageAlign: "center" }), i("full");
  }
  var p = g0(), m = b(C(p), 2), v = b(C(m)), k = _(v), w = b(m, 2), P = C(w), B = b(P, 2), K = C(B), pe = b(w, 2), Oe = b(C(pe)), G = _(Oe), ie = b(pe, 2), ue = C(ie), ye = b(ue, 2), te = b(ye, 2), ae = b(te, 2), dt = b(ie, 2);
  {
    var nt = (U) => {
      var ve = p0();
      S(U, ve);
    };
    D(dt, (U) => {
      o() || U(nt);
    });
  }
  var le = b(dt, 4);
  Zn(le, 20, () => ["left", "center", "right"], Nr, (U, ve) => {
    var qe = m0(), Ft = _(qe, !0);
    T((un) => {
      A(qe, "aria-label", "Align image " + ve), A(qe, "aria-pressed", r().imageAlign === ve), O(Ft, un);
    }, [() => ve[0].toUpperCase() + ve.slice(1)]), I("click", qe, () => {
      r({ ...r(), imageAlign: ve });
    }), S(U, qe);
  });
  var Fe = b(le, 2);
  T(() => {
    p.disabled = s(), A(m, "for", a), O(k, `${c(l) ?? ""}%`), A(P, "id", a), bs(P, c(l)), bs(K, c(l)), O(G, `${r().rotation ?? ""}°`), ue.disabled = s() || !o(), ye.disabled = s() || !o(), A(te, "aria-pressed", r().flipX), A(ae, "aria-pressed", r().flipY);
  }), I("input", P, d), I("input", K, d), I("change", K, u), I("click", ue, () => f(-90)), I("click", ye, () => f(90)), I("click", te, () => {
    r({ ...r(), flipX: !r().flipX });
  }), I("click", ae, () => {
    r({ ...r(), flipY: !r().flipY });
  }), I("click", Fe, h), S(n, p), Vi();
}
Li(["input", "change", "click"]);
const v0 = /^[a-f0-9]{64}\.(jpg|png|webp|pdf|vid)$/, wa = /^[a-f0-9]{32}$/, ss = (n, e, t, r) => t.includes(n.get(e)) ? n.get(e) : r;
function w1(n) {
  const e = n.searchParams, t = e.get("gallery"), r = e.get("folderId"), i = e.get("offset") || "";
  return { galleries: e.get("view") === "galleries" || wa.test(t || ""), gallery: wa.test(t || "") ? t : null, asset: v0.test(e.get("asset") || "") ? e.get("asset") : null, tab: ss(e, "view", ["upload", "video"], "library"), search: (e.get("q") || "").slice(0, 200), filter: r === "unfiled" ? { kind: "unfiled" } : wa.test(r || "") ? { kind: "folder", id: r } : { kind: "all" }, kind: ss(e, "kind", ["image", "document", "video"], "all"), status: ss(e, "status", ["archived"], "active"), usage: ss(e, "usage", ["unused", "live"], "all"), sort: ss(e, "sort", ["oldest", "name", "size"], "newest"), offset: /^\d{1,6}$/.test(i) && Number(i) <= hs ? Number(i) : 0 };
}
function Tf({ tab: n, asset: e, search: t, filter: r, kind: i, status: s, usage: o, sort: a, offset: l }) {
  return { view: n !== "library" && n, asset: n === "library" && e, q: t == null ? void 0 : t.trim(), folderId: (r == null ? void 0 : r.kind) === "folder" ? r.id : (r == null ? void 0 : r.kind) === "unfiled" && "unfiled", kind: i !== "all" && i, status: s !== "active" && s, usage: o !== "all" && o, sort: a !== "newest" && a, offset: n === "library" && l <= hs && l };
}
function b0(n, e, t = window.location.href) {
  const r = new URL(n, t);
  r.searchParams.set("back[from]", "media");
  for (const [i, s] of Object.entries(Tf(e)))
    s && i !== "view" && r.searchParams.set("back[" + (i === "status" ? "mediaStatus" : i) + "]", s);
  return r.pathname + r.search + r.hash;
}
function x1(n) {
  try {
    const e = new URL(window.location.href), t = e.searchParams, r = { ...Tf(n), gallery: n.gallery };
    for (const [i, s] of Object.entries(r))
      s ? t.set(i, s) : t.delete(i);
    e.href !== window.location.href && window.history.replaceState(window.history.state, "", e);
  } catch {
  }
}
var k0 = M('<div class="image-dialog-heading"><div><p class="eyebrow">Your site’s media</p><h2> </h2><p class="media-library-intro">Upload once. Reuse across pages and posts. Collections are optional.</p></div> <button type="button" class="icon-button">×</button></div>'), w0 = M('<button type="button" role="tab"> </button>'), x0 = M('<div class="media-library-tabs" role="tablist" tabindex="-1" aria-label="Media source"></div>'), S0 = M('<button type="button" class="media-mobile-folders">Browse collections <span aria-hidden="true"> </span></button>'), ld = M('<button type="button"> </button>'), C0 = M('<button type="button"><span> </span><small> </small></button>'), M0 = M('<details class="media-collection-tools"><summary>Rename collection</summary> <div class="media-folder-create"><label>Collection name</label> <input type="text" maxlength="80"/> <button type="button" class="media-outline-button">Save name</button></div></details>'), E0 = M('<p class="media-inline-error" role="alert"> </p><button type="button" class="media-text-button">Reload collections</button>', 1), N0 = M('<div class="media-kind-filters" role="group" aria-label="Media type"></div>'), T0 = M('<label>Usage<select aria-label="Filter by usage"><option>Any usage</option><option>Unused</option><option>Used in live content</option></select></label> <label>Sort<select aria-label="Sort media"><option>Newest first</option><option>Oldest first</option><option>Name A–Z</option><option>Largest files</option></select></label>', 1), O0 = M('<div class="media-browser-actions"><button type="button" class="media-outline-button"> </button> <button type="button" class="media-outline-button"> </button></div>'), A0 = M('<div class="media-browse-controls"><!></div>'), D0 = M('<div class="media-browse-controls media-extra-filters"><!> <label>Status<select aria-label="Filter by status"><option>Active</option><option>Archived</option></select></label></div>'), _0 = M('<div class="media-mobile-selection"><span role="status"> </span><button type="button" class="media-outline-button">Actions ↓</button></div>'), I0 = M('<div class="media-library-error" role="alert"><p> </p><button type="button" class="media-outline-button">Retry file details</button> <button type="button" class="media-text-button">Dismiss</button></div>'), R0 = M('<p class="media-loading" role="status">Opening file details…</p>'), P0 = M('<p class="media-browser-note"> </p>'), B0 = M('<div class="media-library-error" role="alert"><p> </p><button type="button" class="media-outline-button">Retry loading media</button></div>'), z0 = M('<div class="media-filter-summary"><span role="status"> </span><button type="button" class="media-text-button">Clear filters</button></div>'), L0 = M("<p>Try another search or clear the filters to browse the library.</p>"), F0 = M('<button type="button" class="media-outline-button">Upload files</button>'), V0 = M('<button type="button" class="media-outline-button">Add video link</button>'), j0 = M("<p> </p><div><!><!></div>", 1), W0 = M('<div class="media-library-empty"><h4> </h4> <!></div>'), U0 = M('<p class="media-loading" role="status">Loading media…</p>'), q0 = M('<button type="button" class="media-outline-button">Load earlier files</button>'), K0 = M('<button type="button" class="media-outline-button"> </button>'), H0 = M('<div class="media-pagination"><!><span> </span><!></div>'), J0 = M('<div class="media-library-panel"><aside aria-label="Browse media"><!> <span class="media-section-label">Library</span> <button type="button"> </button> <!> <button type="button">No collection</button> <span class="media-section-label">Collections</span> <!> <details class="media-collection-tools"><summary>New collection</summary> <div class="media-folder-create"><label>Collection name</label> <input type="text" maxlength="80" placeholder="For example, Brand assets"/> <button type="button" class="media-outline-button"> </button></div></details> <!> <!></aside> <section class="media-image-browser" tabindex="-1"><div class="media-browser-heading"><h3> </h3><label class="sr-only">Search media</label><input type="search" maxlength="200" placeholder="Search media"/></div> <!> <div class="media-results-toolbar"><!> <!> <div class="media-view-controls" role="group" aria-label="Media view"><button type="button" aria-label="Grid view">▦ <span>Grid</span></button><button type="button" aria-label="List view">☷ <span>List</span></button></div> <!></div> <!> <!> <!> <!> <!> <!> <!> <!> <!></section></div>'), $0 = M('<div class="media-source-panel" role="tabpanel"><!></div>'), cd = M("<li> </li>"), dd = M("<option> </option>"), Y0 = M('<button type="button" class="media-outline-button">Restore selected</button>'), G0 = M('<button type="button" class="media-outline-button">Archive selected</button><p class="media-bulk-note">Archiving hides files from new selections. Existing content keeps working.</p>', 1), X0 = M('<p class="media-bulk-note">Select 1–20 active images to create a gallery.</p>'), Q0 = M('<button type="button" class="button button-small">Create gallery</button><!>', 1), Z0 = M('<ul class="media-bulk-names"><!><!></ul> <label>Collection<select aria-label="Collection for selected files"><option disabled="">Choose collection</option><option>No collection</option><!></select></label> <button type="button" class="media-outline-button">Move selected</button> <!> <!>', 1), ek = M('<button type="button" class="media-outline-button">Reload library</button>'), tk = M('<div class="media-metadata-error" role="alert"><p> </p><!></div>'), nk = M('<aside class="media-placement media-bulk-panel" tabindex="-1" aria-label="Selected files"><button type="button" class="media-text-button media-back-to-library">← Back to files</button> <h3> </h3> <div class="media-bulk-selection"><button type="button" class="media-text-button"> </button><button type="button" class="media-text-button">Clear selection</button></div> <p class="media-bulk-note">Choose files in the results. Load more to include additional visible files.</p> <!> <!></aside>'), rk = M('<div class="media-inspector-paging" role="group" aria-label="Browse file details"><button type="button" class="media-outline-button" aria-label="Previous file">←</button> <span role="status"> </span> <button type="button" class="media-outline-button" aria-label="Next file">→</button></div>'), ik = M('<div class="media-inspector-heading"><h3>File details</h3><button type="button" class="media-outline-button" aria-label="Close file details">×</button></div> <!>', 1), sk = M('<img class="media-manager-preview" alt=""/>'), ok = M("<figcaption> </figcaption>"), ak = M('<div class="image-adjustment-preview writing-document svelte-1sngmk0"><figure class="content-image"><div><img/></div> <!></figure></div>'), lk = M('<a class="media-outline-button">Download PDF ↗</a>'), ck = M('<div class="media-document-preview"><span aria-hidden="true">PDF</span><strong> </strong><small> </small><!></div>'), dk = M('<iframe allow="fullscreen; picture-in-picture" allowfullscreen="" referrerpolicy="strict-origin-when-cross-origin"></iframe>'), uk = M('<button type="button" aria-label="Preview video"><span aria-hidden="true">▷</span>Preview video</button>'), fk = M('<div class="media-video-preview"><!></div> <p class="microcopy"> </p>', 1), hk = M('<div class="media-selected-info"><strong> </strong><small> <!><!></small></div>'), pk = M('<p class="media-selected-info"> </p>'), mk = M(`<p class="media-placement-note">Choose several images. Set their order, captions, and alternative text in the
                                    gallery's next step.</p>`), gk = M('<label>Caption<input maxlength="1000" placeholder="A little context, if it helps"/></label> <label>Display size<select><option>Full content width</option><option>Medium</option><option>Small</option></select></label> <!> <p class="media-placement-note">Caption, alternative text, alignment, and sizing apply to this placement only.</p>', 1), yk = M('<p class="media-placement-note"> </p>'), vk = M('<label>Alternative text<input maxlength="500" placeholder="Describe what matters in the image"/></label><p class="microcopy">Leave empty for decoration.</p> <!>', 1), bk = M('<label>Caption<input maxlength="1000" placeholder="A little context, if it helps"/></label>'), kk = M('<label> <input maxlength="200"/></label> <!> <p class="media-placement-note"> </p>', 1), wk = M("<div><dt>Added</dt><dd> </dd></div>"), xk = M('<dl class="media-file-details"><div><dt>Type</dt><dd> </dd></div><!></dl> <p class="media-placement-note">Placement text and presentation are set when you insert this item into content.</p>', 1), Sk = M("<a> </a>"), Ck = M("<strong> </strong>"), Mk = M("<li><!><small> <!></small></li>"), Ek = M("<ul></ul>"), Nk = M("<p>Not used in saved content yet.</p>"), Tk = M('<details class="media-selected-folder"><summary>Organize in a collection</summary><label>Collection<select><option>No collection</option><!></select></label><button type="button" class="media-outline-button"> </button></details> <div class="media-usage"><span class="media-section-label">Used in</span><!></div>', 1), Ok = M('<button type="button" class="media-text-button media-back-to-library">← Back to library</button> <!> <!> <!> <!> <!>', 1), Ak = M(`<div class="media-placement-empty"><span aria-hidden="true">▧</span><h3> </h3><p>Select an item to see its details and where it is used. Organize it into a collection
                                whenever you need.</p></div>`), Dk = M('<aside class="media-placement" tabindex="-1"><!></aside>'), _k = M(`<div class="media-discard media-upload-discard svelte-1sngmk0" tabindex="-1" role="alertdialog" aria-modal="false"><strong> </strong><p>Saved files stay in your library. Any unfinished files will no longer be available to retry in this
                    batch.</p><div><button type="button" class="media-outline-button"> </button><button type="button" class="media-text-button">Keep current batch</button></div></div>`), Ik = M('<p class="media-archived-choice">This item is archived. Existing placements keep working. <button type="button" class="media-text-button">Restore to use</button></p>'), Rk = M('· <button type="button" class="media-text-button">Clear selection</button>', 1), Pk = M('<p class="media-selection-count" role="status"> <!></p>'), Bk = M('<p class="media-inline-error" role="alert"> </p>'), zk = M('<p class="media-saved-notice" role="status"> </p>'), Lk = M("<p>Media is shared with this site. Collections do not affect existing links.</p>"), Fk = M('<div class="image-dialog-actions"><button type="button" class="button button-secondary"> </button><button class="button button-primary" type="submit"> </button></div>'), Vk = M('<div class="media-library-footer"><div><!><!><!></div> <!></div>'), jk = M('<form><!> <!> <div><div class="media-library-main"><!></div> <!></div> <!> <!></form>'), Wk = M('<div class="media-heading-actions"><button type="button" class="button button-secondary" data-media-tab="video">Add video link</button><button type="button" class="button" data-media-tab="upload">Add media</button></div>'), Uk = M('<div class="page-heading"><div><h1> </h1><p class="muted"> </p></div> <!></div> <section aria-label="Site media library"><!></section>', 1), qk = M('<dialog class="image-dialog media-library-dialog"><!></dialog>');
function Kk(n, e) {
  const t = As();
  Fi(e, !0);
  const r = (g) => {
    var x = jk(), F = C(x);
    {
      var Q = (Be) => {
        var me = k0(), bt = C(me), Qe = b(C(bt)), Ze = _(Qe, !0), _e = b(bt, 2);
        T(() => {
          O(Ze, c(sr) ? "Edit " + c(Fs) : c(yt) ? "Choose gallery images" : c(Xn) ? m() === "Use featured image" ? "Choose a featured image" : "Choose an image" : c(le) === "video" ? "Choose a video" : c(le) === "document" ? "Choose a PDF" : "Choose an image"), A(_e, "aria-label", c(Ee) ? "Stop upload and close media dialog" : "Close media dialog"), _e.disabled = c(gt) || c(He) || c(Jt);
        }), I("click", _e, ea), S(Be, me);
      };
      D(F, (Be) => {
        d() || Be(Q);
      });
    }
    var De = b(F, 2);
    {
      var at = (Be) => {
        var me = x0();
        Zn(me, 21, () => c(Hi), Nr, (bt, Qe) => {
          var Ze = w0(), _e = _(Ze, !0);
          T(() => {
            A(Ze, "id", t + "-media-tab-" + c(Qe)), A(Ze, "data-media-tab", c(Qe)), Ze.disabled = c(J), A(Ze, "aria-selected", c(ae) === c(Qe)), A(Ze, "aria-controls", t + "-media-panel-" + c(Qe)), A(Ze, "tabindex", c(ae) === c(Qe) ? 0 : -1), O(_e, c(Qe) === "library" ? "Library" : c(Qe) === "upload" ? "Upload files" : "Video link");
          }), I("click", Ze, () => Kr(c(Qe))), S(bt, Ze);
        }), I("keydown", me, nh), S(Be, me);
      };
      D(De, (Be) => {
        (!d() || c(ae) !== "library") && Be(at);
      });
    }
    var _t = b(De, 2);
    let kn;
    var or = C(_t), ta = C(or);
    {
      var Gi = (Be) => {
        var me = J0(), bt = C(me);
        let Qe;
        var Ze = C(bt);
        {
          var _e = (z) => {
            var L = S0(), Z = b(C(L)), fe = _(Z, !0);
            T(() => {
              A(L, "aria-expanded", c(Tn)), O(fe, c(Tn) ? "−" : "+");
            }), I("click", L, () => {
              y(Tn, !c(Tn));
            }), S(z, L);
          };
          D(Ze, (z) => {
            d() && z(_e);
          });
        }
        var Ie = b(Ze, 4);
        let rn;
        var sn = _(Ie, !0), ht = b(Ie, 2);
        {
          var xr = (z) => {
            var L = ld();
            let Z;
            var fe = _(L, !0);
            T(() => {
              A(L, "aria-pressed", c(Ce).kind === "page"), L.disabled = c(J), Z = yn(L, 1, "", null, Z, { active: c(Ce).kind === "page" }), O(fe, "Used in this " + c(Oe));
            }), I("click", L, () => $i({ kind: "page" })), S(z, L);
          };
          D(ht, (z) => {
            var L;
            !d() && ((L = e.config.page) == null ? void 0 : L.version) > 0 && z(xr);
          });
        }
        var Wn = b(ht, 2);
        let Sr;
        var we = b(Wn, 4);
        Zn(we, 17, () => c(pn), Nr, (z, L) => {
          var Z = C0();
          let fe;
          var de = C(Z), Ne = _(de, !0), lt = b(de), Pt = _(lt, !0);
          T(() => {
            A(Z, "aria-pressed", c(Ce).kind === "folder" && c(Ce).id === c(L).id), Z.disabled = c(J), fe = yn(Z, 1, "", null, fe, { active: c(Ce).kind === "folder" && c(Ce).id === c(L).id }), O(Ne, c(L).name), A(lt, "title", c(ft) === "archived" ? "Archived media in this collection" : "Active media in this collection"), O(Pt, c(ft) === "archived" ? c(L).archivedCount ?? 0 : c(L).count ?? 0);
          }), I("click", Z, () => $i({ kind: "folder", id: c(L).id })), S(z, Z);
        });
        var je = b(we, 2), st = b(C(je), 2), wn = C(st), Vt = b(wn, 2), on = b(Vt, 2), Yt = _(on, !0), It = b(je, 2);
        {
          var Jr = (z) => {
            var L = M0(), Z = b(C(L), 2), fe = C(Z), de = b(fe, 2), Ne = b(de, 2);
            T((lt) => {
              A(fe, "for", t + "-media-rename-folder"), A(de, "id", t + "-media-rename-folder"), de.disabled = c(J), Ne.disabled = lt;
            }, [() => c(J) || !c(At).trim() || c(At).trim() === c(Ls).name]), I("keydown", de, (lt) => {
              lt.key === "Enter" && (lt.preventDefault(), Ws(!0));
            }), Kn(de, () => c(At), (lt) => y(At, lt)), I("click", Ne, () => Ws(!0)), S(z, L);
          };
          D(It, (z) => {
            c(Ls) && z(Jr);
          });
        }
        var $r = b(It, 2);
        {
          var ge = (z) => {
            var L = E0(), Z = Mt(L), fe = _(Z, !0), de = b(Z);
            T(() => O(fe, c(H))), I("click", de, kr), S(z, L);
          };
          D($r, (z) => {
            c(H) && z(ge);
          });
        }
        var be = b(bt, 2), Pe = C(be), et = C(Pe), $e = _(et, !0), We = b(et), he = b(We), ne = b(Pe, 2);
        {
          var q = (z) => {
            var L = N0();
            Zn(L, 20, () => [["all", "All"], ["image", "Images"], ["video", "Videos"], ["document", "PDFs"]], Nr, (Z, fe) => {
              var de = ld(), Ne = _(de, !0);
              T(() => {
                A(de, "aria-pressed", c(Fe) === fe[0]), de.disabled = c(J), O(Ne, fe[1]);
              }), I("click", de, () => eh(fe[0])), S(Z, de);
            }), S(z, L);
          };
          D(ne, (z) => {
            c(le) === "all" && z(q);
          });
        }
        var Y = b(ne, 2);
        {
          const z = (L) => {
            var Z = T0(), fe = Mt(Z), de = b(C(fe)), Ne = C(de);
            Ne.value = Ne.__value = "all";
            var lt = b(Ne);
            lt.value = lt.__value = "unused";
            var Pt = b(lt);
            Pt.value = Pt.__value = "live";
            var pt;
            wi(de);
            var an = b(fe, 2), qn = b(C(an)), Qi = C(qn);
            Qi.value = Qi.__value = "newest";
            var bi = b(Qi);
            bi.value = bi.__value = "oldest";
            var Zi = b(bi);
            Zi.value = Zi.__value = "name";
            var $s = b(Zi);
            $s.value = $s.__value = "size";
            var ki;
            wi(qn), T(() => {
              de.disabled = c(J), pt !== (pt = c(Re)) && (de.value = (de.__value = pt) ?? "", Gs(de, pt)), qn.disabled = c(J), ki !== (ki = c(Je)) && (qn.value = (qn.__value = ki) ?? "", Gs(qn, ki));
            }), I("change", de, (es) => Go("usage", es.currentTarget.value)), I("change", qn, (es) => Go("sort", es.currentTarget.value)), S(L, Z);
          };
          var xe = C(Y);
          {
            var ze = (L) => {
              var Z = O0(), fe = C(Z), de = _(fe), Ne = b(fe, 2), lt = _(Ne, !0);
              T(() => {
                A(fe, "aria-controls", t + "-filters"), A(fe, "aria-expanded", c(On)), O(de, `Filters${c(ft) === "archived" || c(Re) !== "all" || c(Je) !== "newest" ? " •" : ""}`), Ne.disabled = c(J), A(Ne, "aria-pressed", c(mn)), O(lt, c(mn) ? "Finish selection" : "Select files");
              }), I("click", fe, () => {
                y(On, !c(On));
              }), I("click", Ne, jf), S(L, Z);
            };
            D(xe, (L) => {
              d() && L(ze);
            });
          }
          var Rt = b(xe, 2);
          {
            var Ye = (L) => {
              var Z = A0(), fe = C(Z);
              z(fe), S(L, Z);
            };
            D(Rt, (L) => {
              d() || L(Ye);
            });
          }
          var tt = b(Rt, 2), ot = C(tt), Ge = b(ot), Dn = b(tt, 2);
          {
            var _n = (L) => {
              var Z = D0(), fe = C(Z);
              z(fe);
              var de = b(fe, 2), Ne = b(C(de)), lt = C(Ne);
              lt.value = lt.__value = "active";
              var Pt = b(lt);
              Pt.value = Pt.__value = "archived";
              var pt;
              wi(Ne), T(() => {
                A(Z, "id", t + "-filters"), A(Z, "hidden", !c(On)), Ne.disabled = c(J), pt !== (pt = c(ft)) && (Ne.value = (Ne.__value = pt) ?? "", Gs(Ne, pt));
              }), I("change", Ne, (an) => Go("status", an.currentTarget.value)), S(L, Z);
            };
            D(Dn, (L) => {
              d() && L(_n);
            });
          }
          T((L) => {
            A(ot, "aria-pressed", c(Bs) === "grid"), A(Ge, "aria-pressed", c(Bs) === "list");
          }, [() => c(J) || !c(Ot).trim()]), I("click", ot, () => Ol("grid")), I("click", Ge, () => Ol("list"));
        }
        var ar = b(Y, 2);
        {
          var Cr = (z) => {
            var L = _0(), Z = C(L), fe = _(Z), de = b(Z);
            T(() => {
              O(fe, `${c(it).length ?? ""} selected`), A(de, "aria-controls", t + "-selected-files");
            }), I("click", de, Vf), S(z, L);
          };
          D(ar, (z) => {
            d() && c(mn) && z(Cr);
          });
        }
        var Mr = b(ar, 2);
        {
          var Er = (z) => {
            var L = I0(), Z = C(L), fe = _(Z, !0), de = b(Z), Ne = b(de, 2);
            T(() => O(fe, c(nt))), I("click", de, El), I("click", Ne, Ji), S(z, L);
          }, Xi = (z) => {
            var L = R0();
            S(z, L);
          };
          D(Mr, (z) => {
            c(nt) ? z(Er) : c(dt) && z(Xi, 1);
          });
        }
        var In = b(Mr, 2);
        {
          var Hs = (z) => {
            var L = P0(), Z = _(L);
            T(() => O(Z, `Media used in the saved draft or live version of this ${c(Oe) ?? ""}. New
                                    placements appear here after saving.`)), S(z, L);
          };
          D(In, (z) => {
            c(Ce).kind === "page" && z(Hs);
          });
        }
        var Js = b(In, 2);
        {
          var ra = (z) => {
            var L = B0(), Z = C(L), fe = _(Z, !0), de = b(Z);
            T(() => O(fe, c(E))), I("click", de, () => {
              var Ne;
              return Ct(!0, c(Ht), ((Ne = c(j)) == null ? void 0 : Ne.id) || c(dt));
            }), S(z, L);
          };
          D(Js, (z) => {
            c(E) && z(ra);
          });
        }
        var xn = b(Js, 2);
        {
          var Un = (z) => {
            var L = z0(), Z = C(L), fe = _(Z), de = b(Z);
            T((Ne) => O(fe, `${c(tn) ?? ""}
                                        ${c(tn) === 1 ? "result" : "results"}${Ne ?? ""}${c(ft) === "archived" ? " · Archived" : ""}${c(Re) === "unused" ? " · Unused" : c(Re) === "live" ? " · Used in live content" : ""}`), [() => c(en).trim() ? " for “" + c(en).trim() + "”" : ""]), I("click", de, Lf), S(z, L);
          };
          D(xn, (z) => {
            c(Ko) && !c(Me) && !c(E) && z(Un);
          });
        }
        var vi = b(xn, 2);
        {
          var ch = (z) => {
            var L = W0(), Z = C(L), fe = _(Z, !0), de = b(Z, 2);
            {
              var Ne = (Pt) => {
                var pt = L0();
                S(Pt, pt);
              }, lt = (Pt) => {
                var pt = j0(), an = Mt(pt), qn = _(an, !0), Qi = b(an), bi = C(Qi);
                {
                  var Zi = (Yr) => {
                    var ts = F0();
                    I("click", ts, () => Kr("upload")), S(Yr, ts);
                  };
                  D(bi, (Yr) => {
                    c(le) !== "video" && Yr(Zi);
                  });
                }
                var $s = b(bi);
                {
                  var ki = (Yr) => {
                    var ts = V0();
                    I("click", ts, () => Kr("video")), S(Yr, ts);
                  }, es = se(() => ["all", "video"].includes(c(le)));
                  D($s, (Yr) => {
                    c(es) && Yr(ki);
                  });
                }
                T(() => O(qn, c(le) === "video" ? "Add a YouTube or Vimeo link to get started." : "Upload a file to use it across your site.")), S(Pt, pt);
              };
              D(de, (Pt) => {
                c(Ko) ? Pt(Ne) : Pt(lt, -1);
              });
            }
            T((Pt) => O(fe, Pt), [() => c(en).trim() ? "No media matches your search." : c(ft) === "archived" ? "No archived media here." : c(Ce).kind === "page" ? "No media saved on this " + c(Oe) + " yet." : c(Ko) ? "No matching media." : "Your library is empty."]), S(z, L);
          };
          D(vi, (z) => {
            !c(Me) && !c(E) && !c(ut).length && z(ch);
          });
        }
        var Bl = b(vi, 2);
        {
          let z = se(() => d() && c(mn));
          Zb(Bl, { get items() {
            return c(ut);
          }, get view() {
            return c(Bs);
          }, get standalone() {
            return d();
          }, get bulk() {
            return c(z);
          }, get busy() {
            return c(J);
          }, get excludedIds() {
            return p();
          }, get multiple() {
            return c(yt);
          }, isSelected: Af, onchoose: (L, Z) => Vs(L, !1, d() && Z.detail === 0) });
        }
        var zl = b(Bl, 2);
        {
          var dh = (z) => {
            var L = U0();
            S(z, L);
          };
          D(zl, (z) => {
            c(Me) && z(dh);
          });
        }
        var uh = b(zl, 2);
        {
          var fh = (z) => {
            var L = H0(), Z = C(L);
            {
              var fe = (pt) => {
                var an = q0();
                T(() => an.disabled = c(Me) || c(J)), I("click", an, Nl), S(pt, an);
              };
              D(Z, (pt) => {
                c(Jo) && pt(fe);
              });
            }
            var de = b(Z), Ne = _(de), lt = b(de);
            {
              var Pt = (pt) => {
                var an = K0(), qn = _(an, !0);
                T(() => {
                  an.disabled = c(Me) || c(J), O(qn, c(Me) ? "Loading…" : "Load more");
                }), I("click", an, () => Ct(!1)), S(pt, an);
              };
              D(lt, (pt) => {
                c($o) && pt(Pt);
              });
            }
            T(() => O(Ne, `${(c(Ht) > 0 ? c(Ht) + 1 + "–" + c(Gn) : c(ut).length) ?? ""} of ${c(tn) ?? ""}
                                        items`)), S(z, L);
          };
          D(uh, (z) => {
            c(ut).length && z(fh);
          });
        }
        ln(be, (z) => y(ie, z), () => c(ie)), T((z) => {
          A(me, "id", t + "-media-panel-library"), A(me, "role", d() ? "region" : "tabpanel"), A(me, "aria-label", d() ? "Browse files" : void 0), A(me, "aria-labelledby", d() ? void 0 : t + "-media-tab-library"), Qe = yn(bt, 1, "media-folder-sidebar", null, Qe, { collapsed: d() && !c(Tn) }), A(Ie, "aria-pressed", c(Ce).kind === "all"), Ie.disabled = c(J), rn = yn(Ie, 1, "", null, rn, { active: c(Ce).kind === "all" }), O(sn, c(xl)), A(Wn, "aria-pressed", c(Ce).kind === "unfiled"), Wn.disabled = c(J), Sr = yn(Wn, 1, "", null, Sr, { active: c(Ce).kind === "unfiled" }), A(wn, "for", t + "-media-new-folder"), A(Vt, "id", t + "-media-new-folder"), Vt.disabled = c(J), on.disabled = z, O(Yt, c(gt) ? "Saving…" : "Create collection"), A(be, "aria-label", c(Sl)), O($e, c(Sl)), A(We, "for", t + "-media-image-search"), A(he, "id", t + "-media-image-search"), bs(he, c(en));
        }, [() => c(J) || !c(Ot).trim()]), I("click", Ie, () => $i({ kind: "all" })), I("click", Wn, () => $i({ kind: "unfiled" })), I("keydown", Vt, (z) => {
          z.key === "Enter" && (z.preventDefault(), Ws());
        }), Kn(Vt, () => c(Ot), (z) => y(Ot, z)), I("click", on, () => Ws()), I("input", he, Ff), I("keydown", he, (z) => {
          z.key === "Enter" && (z.preventDefault(), Ct(!0));
        }), S(Be, me);
      }, Us = (Be) => {
        var me = $0(), bt = C(me);
        {
          var Qe = (_e) => {
            {
              let Ie = se(() => {
                var ht;
                return ((ht = c(Ls)) == null ? void 0 : ht.name) || "";
              }), rn = se(() => d() ? [] : c(yt) ? c(vt).map((ht) => ht.id) : c(j) ? [c(j).id] : []), sn = se(() => c(yt) ? null : Il);
              ln(Wb(_e, { get kind() {
                return c(le);
              }, get busy() {
                return c(J);
              }, get checkingSession() {
                return c(mt);
              }, get collectionName() {
                return c(Ie);
              }, get items() {
                return c(Et);
              }, get selectedIds() {
                return c(rn);
              }, onfiles: Gf, onstop: Zo, onretry: Xf, onclear: Qf, onview: Il, get onreview() {
                return c(sn);
              }, get continueLabel() {
                return c(fi);
              } }), (ht) => y(Zt, ht, !0), () => c(Zt));
            }
          }, Ze = (_e) => {
            ln(qb(_e, { get busy() {
              return c(J);
            }, onsave: Zf, get url() {
              return c(fn);
            }, set url(Ie) {
              y(fn, Ie, !0);
            }, get name() {
              return c(ke);
            }, set name(Ie) {
              y(ke, Ie, !0);
            } }), (Ie) => y(xt, Ie, !0), () => c(xt));
          };
          D(bt, (_e) => {
            c(ae) === "upload" ? _e(Qe) : _e(Ze, -1);
          });
        }
        T(() => {
          A(me, "id", t + "-media-panel-" + c(ae)), A(me, "aria-labelledby", t + "-media-tab-" + c(ae));
        }), S(Be, me);
      };
      D(ta, (Be) => {
        c(ae) === "library" ? Be(Gi) : Be(Us, -1);
      });
    }
    var na = b(or, 2);
    {
      var Hr = (Be) => {
        var me = nk(), bt = C(me), Qe = b(bt, 2), Ze = _(Qe), _e = b(Qe, 2), Ie = C(_e), rn = _(Ie), sn = b(Ie), ht = b(_e, 4);
        {
          var xr = (we) => {
            var je = Z0(), st = Mt(je), wn = C(st);
            Zn(wn, 17, () => c(it).slice(0, 5), Nr, (ne, q) => {
              var Y = cd(), xe = _(Y, !0);
              T(() => O(xe, c(q).name)), S(ne, Y);
            });
            var Vt = b(wn);
            {
              var on = (ne) => {
                var q = cd(), Y = _(q);
                T(() => O(Y, `+${c(it).length - 5} more`)), S(ne, q);
              };
              D(Vt, (ne) => {
                c(it).length > 5 && ne(on);
              });
            }
            var Yt = b(st, 2), It = b(C(Yt)), Jr = C(It);
            Jr.value = Jr.__value = "__choose__";
            var $r = b(Jr);
            $r.value = $r.__value = "";
            var ge = b($r);
            Zn(ge, 17, () => c(pn), Nr, (ne, q) => {
              var Y = dd(), xe = _(Y, !0), ze = {};
              T(() => {
                O(xe, c(q).name), ze !== (ze = c(q).id) && (Y.value = (Y.__value = ze) ?? "");
              }), S(ne, Y);
            }), wi(It);
            var be = b(Yt, 2), Pe = b(be, 2);
            {
              var et = (ne) => {
                var q = Y0();
                T(() => q.disabled = c(J) || c(vr)), I("click", q, () => Xo("restore")), S(ne, q);
              }, $e = (ne) => {
                var q = G0(), Y = Mt(q);
                T(() => Y.disabled = c(J) || c(vr)), I("click", Y, () => Xo("archive")), S(ne, q);
              };
              D(Pe, (ne) => {
                c(ft) === "archived" ? ne(et) : ne($e, -1);
              });
            }
            var We = b(Pe, 2);
            {
              var he = (ne) => {
                var q = Q0(), Y = Mt(q), xe = b(Y);
                {
                  var ze = (Rt) => {
                    var Ye = X0();
                    S(Rt, Ye);
                  };
                  D(xe, (Rt) => {
                    c(qo) || Rt(ze);
                  });
                }
                T(() => Y.disabled = c(J) || !c(qo)), I("click", Y, Kf), S(ne, q);
              };
              D(We, (ne) => {
                P() && ne(he);
              });
            }
            T(() => {
              It.disabled = c(J), be.disabled = c(J) || c(vr) || c(Ui) === "__choose__";
            }), Ll(It, () => c(Ui), (ne) => y(Ui, ne)), I("click", be, () => Xo("move")), S(we, je);
          };
          D(ht, (we) => {
            c(it).length && we(xr);
          });
        }
        var Wn = b(ht, 2);
        {
          var Sr = (we) => {
            var je = tk(), st = C(je), wn = _(st, !0), Vt = b(st);
            {
              var on = (Yt) => {
                var It = ek();
                I("click", It, qf), S(Yt, It);
              };
              D(Vt, (Yt) => {
                c(vr) && Yt(on);
              });
            }
            T(() => O(wn, c(yr))), S(we, je);
          };
          D(Wn, (we) => {
            c(yr) && we(Sr);
          });
        }
        ln(me, (we) => y(ye, we), () => c(ye)), T(() => {
          A(me, "id", t + "-selected-files"), O(Ze, `${c(it).length ?? ""} ${c(it).length === 1 ? "file" : "files"} selected`), Ie.disabled = c(J) || !c(ut).length, O(rn, `Select visible${c(ut).length > qr ? " (up to " + qr + ")" : ""}`), sn.disabled = c(J) || !c(it).length;
        }), I("click", bt, Tl), I("click", Ie, Uf), I("click", sn, jn), S(Be, me);
      }, qs = (Be) => {
        var me = Dk(), bt = C(me);
        {
          var Qe = (_e) => {
            var Ie = Ok(), rn = Mt(Ie), sn = b(rn, 2);
            {
              var ht = (ge) => {
                var be = ik(), Pe = Mt(be), et = b(C(Pe)), $e = b(Pe, 2);
                {
                  var We = (he) => {
                    var ne = rk(), q = C(ne), Y = b(q, 2), xe = _(Y), ze = b(Y, 2);
                    T(() => {
                      q.disabled = c(J) || c(Me) || c(Vn) === 0 && !c(Jo), O(xe, `${c(Ht) + c(Vn) + 1} of ${c(tn) ?? ""}`), ze.disabled = c(J) || c(Me) || !c(Pf);
                    }), I("click", q, () => Ml(-1)), I("click", ze, () => Ml(1)), S(he, ne);
                  };
                  D($e, (he) => {
                    c(Vn) >= 0 && c(tn) > 1 && he(We);
                  });
                }
                T(() => et.disabled = c(J)), I("click", et, zf), S(ge, be);
              };
              D(sn, (ge) => {
                d() && ge(ht);
              });
            }
            var xr = b(sn, 2);
            {
              var Wn = (ge) => {
                var be = Ys(), Pe = Mt(be);
                {
                  var et = (We) => {
                    var he = sk();
                    T(() => {
                      var ne;
                      return A(he, "src", d() ? ((ne = c(j)) == null ? void 0 : ne.previewSrc) || c(U) : c(U));
                    }), Gr("load", he, wl), S(We, he);
                  }, $e = (We) => {
                    var he = ak();
                    let ne;
                    var q = C(he), Y = C(q);
                    let xe;
                    var ze = _(Y), Rt = b(Y, 2);
                    {
                      var Ye = (tt) => {
                        var ot = ok(), Ge = _(ot, !0);
                        T(() => O(Ge, c(W))), S(tt, ot);
                      };
                      D(Rt, (tt) => {
                        c(W) && tt(Ye);
                      });
                    }
                    T(() => {
                      ne = ia(he, "", ne, { "--preview-max-width": c(Fn) ? 180 * c(_f) + "px" : "100%" }), A(q, "data-size", c(Ke)), A(q, "data-rotation", c(Te).rotation || void 0), A(q, "data-flip-x", c(Te).flipX ? "true" : void 0), A(q, "data-flip-y", c(Te).flipY ? "true" : void 0), A(q, "data-image-align", c(Te).imageAlign === "center" ? void 0 : c(Te).imageAlign), ia(q, c(Te).width === null ? void 0 : "--image-width:" + c(Te).width + "%"), xe = yn(Y, 1, "image-frame", null, xe, { "has-dimensions": c(Fn) }), ia(Y, c(Fn) ? "--image-aspect:" + c(St) + " / " + c(Kt) + ";--image-ratio:" + c(St) / c(Kt) : void 0), A(ze, "src", c(U)), A(ze, "alt", c(Nn));
                    }), Gr("load", ze, wl), S(We, he);
                  };
                  D(Pe, (We) => {
                    d() || c(Xn) ? We(et) : We($e, -1);
                  });
                }
                S(ge, be);
              }, Sr = (ge) => {
                var be = ck(), Pe = b(C(be)), et = _(Pe, !0), $e = b(Pe), We = _($e, !0), he = b($e);
                {
                  var ne = (q) => {
                    var Y = lk();
                    T(() => {
                      A(Y, "href", c(U)), A(Y, "download", c(qe) || !0);
                    }), S(q, Y);
                  };
                  D(he, (q) => {
                    (!d() || typeof e.media.updateItem != "function") && q(ne);
                  });
                }
                T((q) => {
                  O(et, c(ve) || c(qe)), O(We, q);
                }, [() => po(c(Ft))]), S(ge, be);
              }, we = (ge) => {
                var be = fk(), Pe = Mt(be), et = C(Pe);
                {
                  var $e = (q) => {
                    var Y = dk();
                    T(() => {
                      A(Y, "src", c(j).embedUrl), A(Y, "title", c(ve) || "Video preview");
                    }), S(q, Y);
                  }, We = (q) => {
                    var Y = uk();
                    T(() => {
                      var xe;
                      return Y.disabled = c(J) || !((xe = c(j)) != null && xe.embedUrl);
                    }), I("click", Y, () => {
                      y(Ae, !0);
                    }), S(q, Y);
                  };
                  D(et, (q) => {
                    var Y;
                    c(Ae) && ((Y = c(j)) != null && Y.embedUrl) ? q($e) : q(We, -1);
                  });
                }
                var he = b(Pe, 2), ne = _(he);
                T(() => {
                  var q;
                  return O(ne, `${((q = c(j)) == null ? void 0 : q.provider) === "vimeo" ? "Vimeo" : "YouTube"} video. The player loads only when
                                you preview it.`);
                }), S(ge, be);
              };
              D(xr, (ge) => {
                c(Dt) === "image" ? ge(Wn) : c(Dt) === "document" ? ge(Sr, 1) : c(Dt) === "video" && ge(we, 2);
              });
            }
            var je = b(xr, 2);
            {
              var st = (ge) => {
                var be = hk(), Pe = C(be), et = _(Pe, !0), $e = b(Pe), We = C($e), he = b(We);
                {
                  var ne = (xe) => {
                    var ze = ao();
                    T(() => O(ze, `· ${c(j).width ?? ""} × ${c(j).height ?? ""}`)), S(xe, ze);
                  };
                  D(he, (xe) => {
                    c(Dt) === "image" && xe(ne);
                  });
                }
                var q = b(he);
                {
                  var Y = (xe) => {
                    var ze = ao();
                    T((Rt) => O(ze, `· ${Rt ?? ""}`), [() => po(c(j).bytes)]), S(xe, ze);
                  };
                  D(q, (xe) => {
                    c(Dt) !== "video" && xe(Y);
                  });
                }
                T((xe) => {
                  O(et, c(j).name), O(We, xe);
                }, [() => mo(c(j))]), S(ge, be);
              }, wn = (ge) => {
                var be = pk(), Pe = _(be);
                T(() => O(Pe, `Current ${c(Oe) ?? ""} ${c(Fs) ?? ""}`)), S(ge, be);
              };
              D(je, (ge) => {
                c(j) ? ge(st) : ge(wn, -1);
              });
            }
            var Vt = b(je, 2);
            {
              var on = (ge) => {
                var be = Ys(), Pe = Mt(be);
                {
                  var et = (he) => {
                    var ne = mk();
                    S(he, ne);
                  }, $e = (he) => {
                    var ne = vk(), q = Mt(ne), Y = b(C(q)), xe = b(q, 3);
                    {
                      var ze = (Ye) => {
                        var tt = gk(), ot = Mt(tt), Ge = b(C(ot)), Dn = b(ot, 2), _n = b(C(Dn)), ar = C(_n);
                        ar.value = ar.__value = "full";
                        var Cr = b(ar);
                        Cr.value = Cr.__value = "medium";
                        var Mr = b(Cr);
                        Mr.value = Mr.__value = "small";
                        var Er;
                        wi(_n);
                        var Xi = b(Dn, 2);
                        y0(Xi, { get disabled() {
                          return c(J);
                        }, get canRotate() {
                          return c(Fn);
                        }, get value() {
                          return c(Te);
                        }, set value(In) {
                          y(Te, In);
                        }, get size() {
                          return c(Ke);
                        }, set size(In) {
                          y(Ke, In, !0);
                        } }), T(() => {
                          Ge.disabled = c(J), _n.disabled = c(J), Er !== (Er = c(Ke)) && (_n.value = (_n.__value = Er) ?? "", Gs(_n, Er));
                        }), Kn(Ge, () => c(W), (In) => y(W, In)), I("change", _n, (In) => {
                          y(Ke, In.currentTarget.value, !0), y(Te, { ...c(Te), width: null });
                        }), S(Ye, tt);
                      }, Rt = (Ye) => {
                        var tt = yk(), ot = _(tt, !0);
                        T(() => O(ot, m() === "Use featured image" ? "Used as this post’s header and card thumbnail. The library original stays unchanged." : "The image is reused without changing its other placements.")), S(Ye, tt);
                      };
                      D(xe, (Ye) => {
                        c(Xn) ? Ye(Rt, -1) : Ye(ze);
                      });
                    }
                    T(() => Y.disabled = c(J)), Kn(Y, () => c(Nn), (Ye) => y(Nn, Ye)), S(he, ne);
                  }, We = (he) => {
                    var ne = kk(), q = Mt(ne), Y = C(q), xe = b(Y), ze = b(q, 2);
                    {
                      var Rt = (ot) => {
                        var Ge = bk(), Dn = b(C(Ge));
                        T(() => Dn.disabled = c(J)), Kn(Dn, () => c(W), (_n) => y(W, _n)), S(ot, Ge);
                      };
                      D(ze, (ot) => {
                        c(Dt) === "video" && ot(Rt);
                      });
                    }
                    var Ye = b(ze, 2), tt = _(Ye, !0);
                    T(() => {
                      O(Y, c(Dt) === "document" ? "Link text" : "Video title"), xe.disabled = c(J), A(xe, "placeholder", c(qe)), O(tt, c(Dt) === "document" ? "Readers get a clear download card with the document name and size." : "The video is embedded responsively. Title and caption apply to this placement.");
                    }), Kn(xe, () => c(ve), (ot) => y(ve, ot)), S(he, ne);
                  };
                  D(Pe, (he) => {
                    c(Dt) === "image" && c(yt) ? he(et) : c(Dt) === "image" ? he($e, 1) : he(We, -1);
                  });
                }
                S(ge, be);
              }, Yt = (ge) => {
                var be = Ys(), Pe = Mt(be);
                bh(Pe, () => c(j).id + ":" + c(j).version, (et) => {
                  ln(h0(et, { get item() {
                    return c(j);
                  }, get media() {
                    return e.media;
                  }, onupdated: Al, onreload: Hf, ondirtychange: ($e) => {
                    y(Ln, $e, !0);
                  }, onbusychange: Rf }), ($e) => y(An, $e, !0), () => c(An));
                }), S(ge, be);
              }, It = (ge) => {
                var be = xk(), Pe = Mt(be), et = C(Pe), $e = b(C(et)), We = _($e, !0), he = b(et);
                {
                  var ne = (q) => {
                    var Y = wk(), xe = b(C(Y)), ze = _(xe, !0);
                    T((Rt) => O(ze, Rt), [() => new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(c(j).createdAt))]), S(q, Y);
                  };
                  D(he, (q) => {
                    c(j).createdAt && q(ne);
                  });
                }
                T((q) => O(We, q), [() => c(Dt) === "video" ? mo(c(j)) : c(j).mimeType]), S(ge, be);
              };
              D(Vt, (ge) => {
                d() ? c(j) && typeof e.media.updateItem == "function" ? ge(Yt, 1) : c(j) && ge(It, 2) : ge(on);
              });
            }
            var Jr = b(Vt, 2);
            {
              var $r = (ge) => {
                var be = Tk(), Pe = Mt(be), et = b(C(Pe)), $e = b(C(et)), We = C($e);
                We.value = We.__value = "";
                var he = b(We);
                Zn(he, 17, () => c(pn), Nr, (Ye, tt) => {
                  var ot = dd(), Ge = _(ot, !0), Dn = {};
                  T(() => {
                    O(Ge, c(tt).name), Dn !== (Dn = c(tt).id) && (ot.value = (ot.__value = Dn) ?? "");
                  }), S(Ye, ot);
                }), wi($e);
                var ne = b(et), q = _(ne, !0), Y = b(Pe, 2), xe = b(C(Y));
                {
                  var ze = (Ye) => {
                    var tt = Ek();
                    Zn(tt, 21, () => c(j).usages, Nr, (ot, Ge, Dn, _n) => {
                      const ar = se(() => d() ? Bf(c(Ge)) : null);
                      var Cr = Mk(), Mr = C(Cr);
                      {
                        var Er = (xn) => {
                          var Un = Sk(), vi = _(Un, !0);
                          T(() => {
                            A(Un, "href", c(ar)), O(vi, c(Ge).title);
                          }), S(xn, Un);
                        }, Xi = (xn) => {
                          var Un = Ck(), vi = _(Un, !0);
                          T(() => O(vi, c(Ge).title)), S(xn, Un);
                        };
                        D(Mr, (xn) => {
                          c(ar) ? xn(Er) : xn(Xi, -1);
                        });
                      }
                      var In = b(Mr), Hs = C(In), Js = b(Hs);
                      {
                        var ra = (xn) => {
                          var Un = ao();
                          T(() => O(Un, `· ${c(Ge).draft && c(Ge).published ? "Draft and live" : c(Ge).published ? "Live" : "Draft"}`)), S(xn, Un);
                        };
                        D(Js, (xn) => {
                          (c(Ge).draft || c(Ge).published) && xn(ra);
                        });
                      }
                      T(() => O(Hs, c(Ge).type === "page" ? "Page" : c(Ge).type === "post" ? "Post" : c(Ge).type === "gallery" ? "Gallery" : c(Ge).type === "pattern" ? "Pattern" : c(Ge).type === "theme" ? "Theme area" : c(Ge).type)), S(ot, Cr);
                    }), S(Ye, tt);
                  }, Rt = (Ye) => {
                    var tt = Nk();
                    S(Ye, tt);
                  };
                  D(xe, (Ye) => {
                    var tt;
                    (tt = c(j).usages) != null && tt.length ? Ye(ze) : Ye(Rt, -1);
                  });
                }
                T(() => {
                  $e.disabled = c(J) || c(Ln) || c(j).archived, ne.disabled = c(J) || c(Ln) || c(j).archived || c(rt) === (c(j).folderId || ""), O(q, c(He) ? "Saving…" : "Update collection");
                }), Ll($e, () => c(rt), (Ye) => y(rt, Ye)), I("click", ne, Yf), S(ge, be);
              };
              D(Jr, (ge) => {
                c(j) && ge($r);
              });
            }
            I("click", rn, Tl), S(_e, Ie);
          }, Ze = (_e) => {
            var Ie = Ak(), rn = b(C(Ie)), sn = _(rn, !0);
            T(() => O(sn, d() ? "Media details" : "Choose your " + (c(le) === "document" ? "PDF" : c(le) === "video" ? "video" : "image"))), S(_e, Ie);
          };
          D(bt, (_e) => {
            c(U) ? _e(Qe) : _e(Ze, -1);
          });
        }
        ln(me, (_e) => y(ue, _e), () => c(ue)), T(() => A(me, "aria-label", d() ? "Media details" : c(Dt) === "image" ? "Image placement" : "Media placement")), S(Be, me);
      };
      D(na, (Be) => {
        c(ae) === "library" && d() && c(mn) ? Be(Hr) : c(ae) === "library" && (!d() || c(U)) && Be(qs, 1);
      });
    }
    var yi = b(_t, 2);
    {
      var Ks = (Be) => {
        var me = _k(), bt = C(me), Qe = _(bt, !0), Ze = b(bt), _e = b(Ze), Ie = C(_e), rn = _(Ie, !0), sn = b(Ie);
        ln(me, (ht) => y(hn, ht), () => c(hn)), T(() => {
          A(me, "aria-describedby", t + "-upload-discard-description"), A(me, "aria-label", c(Xe).title), O(Qe, c(Xe).title), A(Ze, "id", t + "-upload-discard-description"), O(rn, c(Xe).label);
        }), I("keydown", me, (ht) => {
          ht.key === "Escape" && (ht.preventDefault(), ht.stopPropagation(), Qo());
        }), I("click", Ie, $f), I("click", sn, Qo), S(Be, me);
      };
      D(yi, (Be) => {
        c(Xe) && Be(Ks);
      });
    }
    var ah = b(yi, 2);
    {
      var lh = (Be) => {
        var me = Vk(), bt = C(me), Qe = C(bt);
        {
          var Ze = (we) => {
            var je = Ik(), st = b(C(je));
            T(() => st.disabled = c(J)), I("click", st, Jf), S(we, je);
          };
          D(Qe, (we) => {
            c(br) && we(Ze);
          });
        }
        var _e = b(Qe);
        {
          var Ie = (we) => {
            var je = Pk(), st = C(je), wn = b(st);
            {
              var Vt = (on) => {
                var Yt = Rk(), It = b(Mt(Yt));
                T(() => It.disabled = c(J)), I("click", It, () => {
                  y(vt, []);
                }), S(on, Yt);
              };
              D(wn, (on) => {
                c(vt).length && on(Vt);
              });
            }
            T(() => O(st, `${c(vt).length ?? ""} of ${c(mi) ?? ""} images selected`)), S(we, je);
          };
          D(_e, (we) => {
            c(yt) && we(Ie);
          });
        }
        var rn = b(_e);
        {
          var sn = (we) => {
            var je = Bk(), st = _(je, !0);
            T(() => O(st, c(X))), S(we, je);
          }, ht = (we) => {
            var je = zk(), st = _(je, !0);
            T(() => O(st, c(Ve))), S(we, je);
          }, xr = (we) => {
            var je = Lk();
            S(we, je);
          };
          D(rn, (we) => {
            c(X) ? we(sn) : c(Ve) ? we(ht, 1) : we(xr, -1);
          });
        }
        var Wn = b(bt, 2);
        {
          var Sr = (we) => {
            var je = Fk(), st = C(je), wn = _(st, !0), Vt = b(st), on = _(Vt, !0);
            T(() => {
              var Yt, It;
              st.disabled = c(gt) || c(He) || c(Jt), O(wn, c(Ee) ? "Stop and close" : "Cancel"), Vt.disabled = c(J) || !c(yt) && c(ae) !== "library" || (c(yt) ? !c(vt).length : !c(U)) || ((Yt = c(j)) == null ? void 0 : Yt.archived) && !c(sr) && ((It = v()) == null ? void 0 : It.src) !== c(U), O(on, c(yt) ? "Add " + c(vt).length + " " + (c(vt).length === 1 ? "image" : "images") : c(Xn) ? m() : c(sr) ? "Save " + c(Fs) + " details" : "Insert " + c(Fs));
            }), I("click", st, ea), S(we, je);
          };
          D(Wn, (we) => {
            d() || we(Sr);
          });
        }
        S(Be, me);
      };
      D(ah, (Be) => {
        (!d() || c(X) || c(Ve)) && Be(lh);
      });
    }
    T(() => {
      A(x, "aria-busy", c(J)), kn = yn(_t, 1, "media-library-body", null, kn, { "without-placement": c(ae) !== "library" || d() && !c(U) && !c(mn) });
    }), Gr("submit", x, th), S(g, x);
  };
  let i = ce(e, "editor", 3, null), s = ce(e, "index", 3, null), o = ce(e, "position", 3, null), a = ce(e, "range", 3, null), l = ce(e, "onclose", 3, () => {
  }), d = ce(e, "standalone", 3, !1), u = ce(e, "onSelectImage", 3, null), f = ce(e, "onSelectImages", 3, null), h = ce(e, "maxSelection", 3, 20), p = ce(e, "excludedIds", 19, () => []), m = ce(e, "selectionLabel", 3, "Use featured image"), v = ce(e, "initialImage", 3, null), k = ce(e, "kind", 3, "image"), w = ce(e, "initialSource", 3, ""), P = ce(e, "onCreateGallery", 3, null), B = ce(e, "initialLocation", 3, null), K = ce(e, "onlocationchange", 3, null), pe = ce(e, "oninspectorbusychange", 3, null);
  const Oe = se(() => e.config.mediaContentLabel || (e.config.mediaContentType === "post" ? "post" : "page"));
  let G = R(void 0), ie = R(void 0), ue = R(void 0), ye = R(void 0);
  const te = as(() => B());
  let ae = R(gn((te == null ? void 0 : te.tab) || "library")), dt = R(gn((te == null ? void 0 : te.tab) === "library" ? te.asset : null)), nt = R("");
  const le = se(() => d() ? "all" : typeof u() == "function" || typeof f() == "function" ? "image" : k() === "file" ? "document" : k());
  let Fe = R(gn(as(() => d() ? (te == null ? void 0 : te.kind) || "all" : typeof u() == "function" || typeof f() == "function" ? "image" : k() === "file" ? "document" : k()))), U = R(""), ve = R(""), qe = R(""), Ft = R(0), un = R(""), fn = R(""), ke = R(""), Ae = R(!1), xt = R(void 0), mt = R(!1), Zt = R(void 0), hn = R(void 0), Xe = R(null), Et = R([]), bn = 0;
  const zn = se(() => c(Et).some((g) => ["queued", "uploading", "stopped"].includes(g.status) || g.status === "failed" && g.retryable)), fi = se(() => d() ? "View uploaded files" : c(yt) ? "Review selected images" : "Continue to " + (c(le) === "document" ? "PDF" : "image") + " details");
  let Nn = R(""), W = R(""), Ke = R("full"), Te = R({ width: null, rotation: 0, flipX: !1, flipY: !1, imageAlign: "center" }), St = R(null), Kt = R(null), j = R(null), pn = R([]), Tn = R(!1), On = R(gn(!!te && (te.status === "archived" || te.usage !== "all" || te.sort !== "newest"))), ut = R([]), Ce = R((te == null ? void 0 : te.filter) || { kind: "all" }), en = R(gn((te == null ? void 0 : te.search) || "")), tn = R(0), Ht = R(gn((te == null ? void 0 : te.offset) || 0)), Gn = R(0), Me = R(!1), E = R(""), H = R(""), X = R(""), Ee = R(!1), gt = R(!1), He = R(!1), Jt = R(!1), rt = R(""), Ot = R(""), At = R(""), Ve = R(""), hi, nn, $t = !1;
  const pi = new sa(), Ur = new sa(), Ps = new sa(), yt = se(() => typeof f() == "function"), Xn = se(() => typeof u() == "function" || c(yt)), mi = se(() => Math.max(1, Math.min(20, Number.isInteger(h()) ? h() : 20)));
  let vt = R([]), Je = R(gn((te == null ? void 0 : te.sort) || "newest")), Re = R(gn((te == null ? void 0 : te.usage) || "all")), ft = R(gn((te == null ? void 0 : te.status) || "active"));
  const gi = "cms89.media.view";
  function Of() {
    try {
      return localStorage.getItem(gi) === "list" ? "list" : "grid";
    } catch {
      return "grid";
    }
  }
  let Bs = R(gn(as(Of))), mn = R(!1), it = R([]), Ui = R("__choose__"), qi = R(!1), yr = R(""), vr = R(!1), Ln = R(!1), An = R(void 0), kl = R(!1), br = R(null);
  const qr = 60, qo = se(() => !!P() && c(it).length > 0 && c(it).length <= 20 && c(it).every((g) => er(g) === "image" && !g.archived)), Af = (g) => d() && c(mn) ? c(it).some((x) => x.id === g.id) : c(yt) ? c(vt).some((x) => x.id === g.id) : c(U) === g.src, sr = se(() => !d() && !c(Xn) && (o() !== null || s() !== null)), Ki = as(() => {
    var g, x;
    return o() !== null ? (g = i()) == null ? void 0 : g.state.doc.nodeAt(o()) : s() !== null ? (x = i()) == null ? void 0 : x.state.doc.maybeChild(s()) : null;
  }), Df = () => o() !== null ? i().state.doc.nodeAt(o()) === Ki : i().state.doc.maybeChild(s()) === Ki, Fn = se(() => Number.isInteger(c(St)) && c(St) > 0 && Number.isInteger(c(Kt)) && c(Kt) > 0 && c(St) * c(Kt) <= 2e7), _f = se(() => c(Fn) ? [90, 270].includes(c(Te).rotation) ? c(Kt) / c(St) : c(St) / c(Kt) : 1);
  function zs(g, x, F = !1) {
    c(Fn) && !F || !Number.isInteger(g) || !Number.isInteger(x) || g < 1 || x < 1 || g * x > 2e7 || (y(St, g, !0), y(Kt, x, !0));
  }
  function wl(g) {
    const x = g.currentTarget;
    x.currentSrc && x.currentSrc !== new URL(c(U), window.location.href).href || zs(x.naturalWidth, x.naturalHeight, !0);
  }
  function If(g) {
    y(Te, { width: Number.isInteger(g.width) && g.width >= 10 && g.width <= 100 ? g.width : null, rotation: [0, 90, 180, 270].includes(g.rotation) ? g.rotation : 0, flipX: g.flipX === !0, flipY: g.flipY === !0, imageAlign: ["left", "center", "right"].includes(g.imageAlign) ? g.imageAlign : "center" }), zs(g.naturalWidth, g.naturalHeight);
  }
  const J = se(() => c(Ee) || c(mt) || c(gt) || c(He) || c(Jt) || c(qi) || c(kl));
  function Rf(g) {
    var x;
    y(kl, g, !0), (x = pe()) == null || x(g);
  }
  const Ls = se(() => c(Ce).kind === "folder" ? c(pn).find((g) => g.id === c(Ce).id) : null), xl = se(() => c(le) === "image" ? "All images" : c(le) === "document" ? "All PDFs" : c(le) === "video" ? "All videos" : "All media"), Sl = se(() => {
    var g;
    return c(Ce).kind === "page" ? "Used in this " + c(Oe) : c(Ce).kind === "unfiled" ? "No collection" : ((g = c(Ls)) == null ? void 0 : g.name) || c(xl);
  }), Dt = se(() => c(j) ? er(c(j)) : c(le)), Hi = se(() => ["library", ...c(le) !== "video" ? ["upload"] : [], ...["all", "video"].includes(c(le)) ? ["video"] : []]), Fs = se(() => c(Dt) === "video" ? "video" : c(Dt) === "document" ? "PDF" : "image"), Ko = se(() => !!c(en).trim() || c(Ce).kind !== "all" || c(Fe) !== c(le) || c(Re) !== "all" || c(ft) !== "active"), Vn = se(() => d() && c(j) ? c(ut).findIndex((g) => g.id === c(j).id) : -1), Ho = se(() => c(Ht) + Math.floor(Math.max(0, c(Vn)) / Xs) * Xs), Cl = se(() => {
    var g;
    return { tab: c(ae), asset: c(mn) ? null : ((g = c(j)) == null ? void 0 : g.id) || c(dt), search: c(en), filter: c(Ce), kind: c(Fe), status: c(ft), usage: c(Re), sort: c(Je), offset: c(Ho) };
  }), Jo = se(() => c(Ht) > 0 && c(Ht) - Xs <= hs), $o = se(() => c(Gn) < c(tn) && c(Gn) <= hs), Pf = se(() => c(Vn) >= 0 && (c(Vn) + 1 < c(ut).length || c($o)));
  fs(() => {
    var g;
    (g = K()) == null || g(c(Cl));
  });
  function Bf(g) {
    const x = { site: e.config.siteSettingsUrl, page: e.config.pageEditUrl, post: e.config.postEditUrl, gallery: e.config.galleryEditUrl, pattern: e.config.patternEditUrl, theme: e.config.themeAreasUrl }[g.type];
    if (typeof x != "string") return null;
    const F = yh(x, g.id);
    return ["page", "post"].includes(g.type) ? b0(F, c(Cl)) : F;
  }
  async function Ml(g) {
    var Q, De;
    const x = (Q = c(j)) == null ? void 0 : Q.id;
    if (c(J) || c(Me) || !x || c(Vn) < 0 || (g === 1 && c(Vn) + 1 === c(ut).length && c($o) && await Ct(!1), g === -1 && c(Vn) === 0 && c(Jo) && await Nl(), ((De = c(j)) == null ? void 0 : De.id) !== x || c(Vn) < 0 || c(E))) return;
    const F = c(ut)[c(Vn) + g];
    F && Vs(F, !1, !0);
  }
  async function El() {
    y(nt, "");
    try {
      const g = await Ur.run((Q) => e.media.item(c(dt), { signal: Q }));
      if (g.stale || $t) return;
      const x = g.value;
      Yi(x, !1, !0);
      const F = x.archived ? "archived" : "active";
      c(ft) !== F && (y(ft, F, !0), Ct(!0, 0, x.id));
    } catch (g) {
      $t || y(nt, g.status === 404 ? "This file is no longer in the library." : "The file details could not be loaded.", !0);
    }
  }
  function Ji() {
    Ur.cancel(), y(dt, null), y(nt, "");
  }
  function zf() {
    const g = () => {
      var F;
      const x = (F = c(j)) == null ? void 0 : F.id;
      y(j, null), y(U, ""), y(Ln, !1), y(Ve, ""), Ji(), Rn().then(() => {
        var De, at;
        (at = Array.from(((De = c(ie)) == null ? void 0 : De.querySelectorAll("[data-media-id]")) || []).find((_t) => _t.dataset.mediaId === x) || c(ie)) == null || at.focus();
      });
    };
    c(An) ? c(An).requestLeave(g) : g();
  }
  function Lf() {
    jn(), y(en, ""), y(Ce, { kind: "all" }), y(Fe, c(le), !0), y(Re, "all"), y(ft, "active"), y(At, ""), Ct(!0), Rn().then(() => {
      var g, x;
      return (x = (g = c(ie)) == null ? void 0 : g.querySelector("input[type=search]")) == null ? void 0 : x.focus();
    });
  }
  function Nl() {
    return Ct(!1, Math.max(0, c(Ht) - Xs));
  }
  async function Ct(g = !0, x = g ? 0 : c(Gn), F = null) {
    clearTimeout(hi), y(Me, !0), y(E, "");
    const Q = !g && x < c(Ht);
    g && (y(ut, []), y(tn, 0), y(Ht, x, !0), y(Gn, x, !0));
    try {
      const De = await pi.run((kn) => {
        var or;
        return e.media.list({ filter: c(Ce), search: c(en), offset: Math.min(x, hs), pageId: (or = e.config.page) == null ? void 0 : or.id, contentType: e.config.mediaContentType || "page", kind: c(Fe) === "all" ? null : c(Fe), sort: c(Je), usage: c(Re), status: c(ft), focus: F }, { signal: kn });
      });
      if (De.stale || $t) return;
      const at = De.value;
      if (g && x > 0 && !at.items.length) return Ct(!0);
      const _t = at.items.filter((kn) => c(Fe) === "all" || er(kn) === c(Fe));
      if (y(ut, g ? _t : Q ? Vl(_t, c(ut)) : Vl(c(ut), _t)), y(tn, at.total, !0), (g || Q) && y(Ht, at.offset, !0), Q || y(Gn, at.offset + at.items.length), c(j) && !c(Ln)) {
        const kn = at.items.find((or) => or.id === c(j).id);
        kn && (!Number.isInteger(c(j).version) || Number.isInteger(kn.version) && kn.version >= c(j).version) && y(j, kn);
      }
      y(Me, !1);
    } catch (De) {
      if ($t) return;
      y(E, De.message === "Failed to fetch" ? "Could not reach the media library. Check your connection and retry." : De.message, !0), y(Me, !1);
    }
  }
  async function kr() {
    var g;
    y(H, "");
    try {
      const x = await Ps.run((F) => e.media.folders({ signal: F }));
      if (x.stale || $t) return;
      y(pn, x.value), c(Ce).kind === "folder" && !c(At) && y(At, ((g = c(pn).find((F) => F.id === c(Ce).id)) == null ? void 0 : g.name) || "", !0);
    } catch (x) {
      $t || y(H, x.message, !0);
    }
  }
  async function Yo(g, x = Fl(g)) {
    if (x)
      try {
        const F = await Ur.run((Q) => e.media.item(x, { signal: Q }));
        if (F.stale || $t || g !== c(U)) return;
        y(j, F.value), y(rt, c(j).folderId || "", !0);
      } catch (F) {
        F.status !== 404 && !$t && y(Ve, "Placement details are available here; library information could not be loaded.");
      }
  }
  function $i(g) {
    var F;
    jn();
    const x = c(Tn) && window.innerWidth <= 720;
    y(Tn, !1), y(Ce, g), y(At, g.kind === "folder" && ((F = c(pn).find((Q) => Q.id === g.id)) == null ? void 0 : F.name) || "", !0), Ct(!0), x && Rn().then(() => {
      var Q;
      return (Q = c(ie)) == null ? void 0 : Q.focus();
    });
  }
  function Ff(g) {
    jn(), y(en, g.currentTarget.value, !0), pi.cancel(), y(Me, !0), clearTimeout(hi), hi = setTimeout(() => Ct(!0), 300);
  }
  function Vs(g, x = !1, F = !1) {
    var Q;
    return d() && c(mn) ? (Wf(g), !0) : d() && ((Q = c(j)) == null ? void 0 : Q.id) === g.id && c(Ln) ? !0 : d() && g.src !== c(U) && c(An) ? (c(An).requestLeave(() => Yi(g, x, F)), !0) : Yi(g, x, F);
  }
  function Yi(g, x = !1, F = !1) {
    var De;
    if (g.archived && !d() && !(c(sr) && c(U) === g.src) && !(c(Xn) && ((De = v()) == null ? void 0 : De.src) === g.src))
      return y(br, g), y(X, "This item is archived. Restore it before adding it to new content."), y(Ve, ""), !1;
    if (c(le) !== "all" && er(g) !== c(le)) return;
    if (c(yt)) {
      if (p().includes(g.id)) return;
      const at = c(vt).some((_t) => _t.id === g.id);
      if (!at && c(vt).length >= c(mi)) {
        y(X, "Choose up to " + c(mi) + " images. Remove a selection to add another.");
        return;
      }
      y(vt, at ? x ? c(vt) : c(vt).filter((_t) => _t.id !== g.id) : [...c(vt), g]);
    }
    return Ji(), c(U) !== g.src && (y(Nn, g.alt || "", !0), y(W, g.caption || "", !0), y(ve, g.name, !0), y(Te, { ...c(Te), rotation: 0, flipX: !1, flipY: !1 }), y(St, null), y(Kt, null)), y(j, g), zs(g.width, g.height), y(U, g.src, !0), y(rt, g.folderId || "", !0), y(qe, g.filename || g.name, !0), y(Ft, g.bytes || 0, !0), y(un, g.id, !0), y(Ae, !1), y(X, ""), y(Ve, ""), y(br, null), y(Ln, !1), c(yt) || Rn().then(() => {
      var at, _t;
      (window.innerWidth <= 720 || F) && ((at = c(ue)) == null || at.scrollIntoView({ block: "nearest" }), (_t = c(ue)) == null || _t.focus({ preventScroll: !0 }));
    }), !0;
  }
  function Vf() {
    var g, x;
    (g = c(ye)) == null || g.scrollIntoView({ behavior: "smooth", block: "start" }), (x = c(ye)) == null || x.focus({ preventScroll: !0 });
  }
  function Tl() {
    var g, x;
    (g = c(ie)) == null || g.scrollIntoView({ behavior: "smooth", block: "start" }), (x = c(ie)) == null || x.focus({ preventScroll: !0 });
  }
  function jn() {
    y(it, []), y(Ui, "__choose__"), y(vr, !1), y(yr, "");
  }
  function Ol(g) {
    y(Bs, g, !0);
    try {
      localStorage.setItem(gi, g);
    } catch {
    }
  }
  function Go(g, x) {
    jn(), g === "sort" ? y(Je, x, !0) : g === "usage" ? y(Re, x, !0) : y(ft, x, !0), Ct(!0);
  }
  function jf() {
    const g = () => {
      Ji(), y(Ln, !1), y(mn, !c(mn)), jn();
    };
    c(An) ? c(An).requestLeave(g) : g();
  }
  function Wf(g) {
    c(it).some((x) => x.id === g.id) ? y(it, c(it).filter((x) => x.id !== g.id)) : c(it).length >= qr ? y(yr, "Choose up to " + qr + " files for one action.") : (y(it, [...c(it), g]), y(yr, ""));
  }
  function Uf() {
    y(it, c(ut).slice(0, qr)), y(yr, c(ut).length > qr ? "Selected the first " + qr + " visible files. Run one batch, then select more." : "", !0);
  }
  async function Xo(g) {
    if (!(c(J) || !c(it).length || c(vr))) {
      y(qi, !0), y(yr, "");
      try {
        const x = c(it).length;
        await e.media.batch({ items: c(it).map(({ id: F, version: Q }) => ({ id: F, version: Q })), action: g, ...g === "move" ? { folderId: c(Ui) || null } : {} }), jn(), y(j, null), y(U, ""), y(Ln, !1), y(Ve, x + " " + (x === 1 ? "file" : "files") + (g === "move" ? " organized." : g === "archive" ? " archived. Existing content keeps working." : " restored.")), await Promise.all([Ct(!0), kr()]);
      } catch (x) {
        y(vr, x.status === 409), y(yr, c(vr) ? "Some selected files changed. Your selection is still here. Reload the library and review them before retrying." : x.message || "The selected files could not be updated.", !0);
      } finally {
        y(qi, !1);
      }
    }
  }
  function qf() {
    jn(), Ct(!0);
  }
  function Kf() {
    !c(qo) || c(J) || P()([...c(it)]);
  }
  function Al(g) {
    var F;
    const x = (F = c(j)) == null ? void 0 : F.archived;
    y(j, g), y(U, g.src, !0), y(ve, g.name, !0), y(qe, g.filename || g.name, !0), y(ut, c(ut).map((Q) => Q.id === g.id ? g : Q)), y(Ln, !1), y(Ve, g.archived ? "Media archived. Existing content keeps working." : x ? "Media restored." : "Library details saved.", !0), Ct(!0, c(Ho), g.id), kr();
  }
  async function Hf() {
    if (c(j))
      try {
        const g = await e.media.item(c(j).id);
        Al(g);
      } catch (g) {
        y(X, g.message || "The latest details could not be loaded.", !0);
      }
  }
  async function Jf() {
    if (!(!c(br) || c(J))) {
      y(He, !0), y(X, "");
      try {
        const g = await e.media.restoreItem(c(br).id, c(br).version);
        y(br, null), Yi(g), y(Ve, "Media restored. It is ready to reuse."), await Ct(!0);
      } catch (g) {
        y(X, g.message || "The item could not be restored.", !0);
      } finally {
        y(He, !1);
      }
    }
  }
  function js(g, x, F) {
    return y(Xe, { title: g, label: x, next: F }), Rn().then(() => {
      var Q, De;
      (Q = c(hn)) == null || Q.scrollIntoView({ behavior: "smooth", block: "nearest" }), (De = c(hn)) == null || De.focus({ preventScroll: !0 });
    }), !1;
  }
  function $f() {
    var x;
    const g = (x = c(Xe)) == null ? void 0 : x.next;
    y(Xe, null), g == null || g();
  }
  function Qo() {
    y(Xe, null), Rn().then(() => {
      var g;
      return (g = c(Zt)) == null ? void 0 : g.focusResults();
    });
  }
  function Dl(g = l()) {
    if (c(gt) || c(He) || c(Jt) || c(qi)) return !1;
    const x = () => c(Ee) || c(zn) ? js("Leave unfinished uploads?", c(Ee) || c(mt) ? "Stop and close" : "Leave uploads", () => {
      Zo(), g == null || g();
    }) : (Zo(), g == null || g(), !0);
    return c(An) ? c(An).requestLeave(x) : x();
  }
  fs(() => {
    if (!c(Ee) && !c(zn)) return;
    const g = (x) => {
      x.preventDefault(), x.returnValue = "";
    };
    return window.addEventListener("beforeunload", g), () => window.removeEventListener("beforeunload", g);
  });
  async function Ws(g = !1) {
    if (c(J)) return;
    const x = (g ? c(At) : c(Ot)).trim();
    if (!x) {
      y(H, "Give the collection a name.");
      return;
    }
    y(gt, !0), y(H, "");
    try {
      const F = await (g ? e.media.renameFolder(c(Ce).id, x) : e.media.createFolder(x));
      y(pn, [...c(pn).filter((Q) => Q.id !== F.id), F].sort((Q, De) => Q.name.localeCompare(De.name))), g || y(Ot, ""), kr(), $i({ kind: "folder", id: F.id });
    } catch (F) {
      y(H, F.message, !0);
    } finally {
      y(gt, !1);
    }
  }
  async function Yf() {
    if (!(c(J) || !c(j))) {
      y(He, !0), y(X, "");
      try {
        y(j, await e.media.move(c(j).id, c(rt) || null, c(j).version)), y(Ve, "Collection updated. Existing placements keep working."), kr(), Ct(!0, c(Ho), c(j).id);
      } catch (g) {
        y(X, g.message, !0);
      } finally {
        y(He, !1);
      }
    }
  }
  const wr = new Hb({ upload: (g, x, F) => e.media.upload(g, x, F), onState: (g) => {
    y(Et, g.items), y(Ee, g.running, !0);
  }, onItem: (g) => {
    c(yt) && !c(vt).some((x) => x.id === g.id) && c(vt).length >= c(mi) ? bn++ : Vs(g, !0);
  }, onComplete: async (g) => {
    var x;
    $t || (y(X, g.failed ? g.failed + " " + (g.failed === 1 ? "file could" : "files could") + " not be uploaded. See the per-file results above." : "", !0), c(br) && y(X, "This item is archived. Restore it before adding it to new content."), y(Ve, g.saved ? (g.saved === 1 ? "File saved" : g.saved + " files saved") + " in your reusable media library." + (bn ? " " + bn + " extra " + (bn === 1 ? "image was" : "images were") + " saved without selecting; your gallery selection is full." : "") : "", !0), g.stopped && y(Ve, c(Ve) + ((c(Ve) ? " " : "") + "Upload stopped. Completed files remain saved; retry unfinished files to continue.")), g.saved && kr(), await Rn(), !c(Xe) && !c(Ee) && c(ae) === "upload" && ((x = c(Zt)) == null || x.focusResults()));
  } });
  async function _l(g) {
    wr.clear(), y(X, ""), y(Ve, ""), bn = 0, y(mn, !1), jn();
    try {
      await wr.start(g, { folderId: c(Ce).kind === "folder" ? c(Ce).id : null, kind: c(le) });
    } catch (x) {
      y(X, x.message, !0);
    }
  }
  function Gf(g) {
    if (!(c(J) || !g.length)) {
      if (g.length > 20) {
        y(X, "Choose up to 20 files at a time. No files from this selection were uploaded.");
        return;
      }
      return c(zn) ? js("Replace unfinished uploads?", "Replace batch", () => _l(g)) : _l(g);
    }
  }
  async function Xf() {
    var x, F, Q;
    if (c(J)) return;
    y(Xe, null), y(X, ""), y(Ve, ""), y(mt, !0);
    const g = new AbortController();
    nn = g;
    try {
      return await ((F = (x = e.media).refreshSession) == null ? void 0 : F.call(x, { signal: g.signal })), $t || g.signal.aborted ? void 0 : (y(mt, !1), await wr.retry());
    } catch (De) {
      !$t && !g.signal.aborted && (y(X, De.message || "Your session could not be checked. Please retry.", !0), await Rn(), (Q = c(Zt)) == null || Q.focusResults());
    } finally {
      nn === g && (nn = null), y(mt, !1);
    }
  }
  function Qf() {
    const g = () => {
      wr.clear(), y(X, ""), y(Ve, "");
    };
    if (c(zn)) return js("Clear unfinished uploads?", "Clear batch", g);
    g();
  }
  async function Il(g = null) {
    var F, Q;
    if (c(J) || (g && ((F = c(j)) == null ? void 0 : F.id) === g.id && c(j).version >= g.version && (g = c(j)), g && Yi(g, !0) === !1)) return;
    y(en, ""), y(Re, "all"), y(Je, "newest"), y(Ce, wr.folderId ? { kind: "folder", id: wr.folderId } : { kind: "all" }), y(ft, d() && ((Q = c(j)) != null && Q.archived) ? "archived" : "active", !0), d() && y(Fe, "all"), y(ae, "library"), await Rn();
    const x = (d() ? g : !c(yt) && c(U)) ? c(ue) : c(ie);
    x == null || x.scrollIntoView({ behavior: "smooth", block: "start" }), x == null || x.focus({ preventScroll: !0 }), await Ct(!0);
  }
  function Zo() {
    wr.stop(), nn == null || nn.abort();
  }
  function ea() {
    c(gt) || c(He) || c(Jt) || c(qi) || Dl(l());
  }
  async function Zf() {
    if (!(c(J) || !c(fn).trim())) {
      y(Ee, !0), y(X, ""), y(Ve, ""), nn = new AbortController();
      try {
        const g = await e.media.addVideo(c(fn).trim(), c(ke).trim(), c(Ce).kind === "folder" ? c(Ce).id : null, { signal: nn.signal });
        if ($t || nn.signal.aborted) return;
        Vs(g), y(Ve, g.archived ? d() ? "This video is already archived. Restore it to reuse." : "" : d() ? "Video saved. Reuse it from any page or post." : "Video saved in your library. Choose Insert video when you are ready.", !0), g.archived && d() && y(ft, "archived"), y(fn, ""), y(ke, ""), y(en, ""), c(Ce).kind !== "folder" && y(Ce, { kind: "all" }), d() && y(Fe, "video"), y(ae, "library"), Ct(!0), kr();
      } catch (g) {
        $t || y(X, g.name === "AbortError" ? "The request was interrupted. Check the library before retrying." : g.message, !0);
      } finally {
        y(Ee, !1), nn = null;
      }
    }
  }
  async function Kr(g) {
    const x = async () => {
      var F, Q, De, at;
      c(dt) && g !== c(ae) && Ji(), y(Ln, !1), y(ae, g, !0), g !== "library" && (y(mn, !1), jn()), await Rn(), g === "video" ? (F = c(xt)) == null || F.focus() : d() && g === "upload" ? (De = (Q = c(G)) == null ? void 0 : Q.querySelector(".media-upload-dropzone button")) == null || De.focus() : d() && g === "library" && ((at = c(ie)) == null || at.focus());
    };
    g !== c(ae) && c(An) ? c(An).requestLeave(x) : await x();
  }
  function eh(g) {
    jn(), y(Fe, g, !0), Ct(!0);
  }
  function th(g) {
    if (g.preventDefault(), !(c(J) || d())) {
      if (c(zn) && (c(yt) ? c(vt).length : c(U))) return js("Leave unfinished uploads?", c(yt) ? "Add images and close" : "Insert and close", Rl);
      Rl();
    }
  }
  function Rl() {
    if (!(c(J) || d())) {
      if (y(X, ""), c(yt)) {
        if (!c(vt).length) {
          y(X, "Choose at least one image.");
          return;
        }
        f()(c(vt)), l()();
        return;
      }
      if (!c(U)) {
        y(X, "Choose media from the library or add something new.");
        return;
      }
      y(Jt, !0);
      try {
        if (c(sr) && !Df()) throw new Error("This block changed. Close the picker and reopen its settings.");
        if (c(Dt) === "document" || c(Dt) === "video") {
          const F = c(Dt) === "document" ? "file" : "video", Q = c(Dt) === "document" ? { src: c(U), name: c(qe), title: c(ve).trim() || c(qe), size: c(Ft) } : { mediaId: c(un), src: c(U), title: c(ve).trim() || c(qe), caption: c(W) };
          if (!i().chain().focus().command(c(sr) ? o() !== null ? Nb(F, o(), Q) : Eb(F, s(), Q) : Mb(F, Q, a())).run()) throw new Error("The media could not be inserted. Close the picker and try again.");
          l()();
          return;
        }
        if ([90, 270].includes(c(Te).rotation) && !c(Fn)) throw new Error("Wait for the image to load before saving its rotation.");
        const g = { src: c(U), alt: c(Nn), caption: c(W), size: c(Ke), ...c(Te), naturalWidth: c(Fn) ? c(St) : null, naturalHeight: c(Fn) ? c(Kt) : null };
        if (c(Xn)) {
          u()({ src: c(U), alt: c(Nn), naturalWidth: c(Fn) ? c(St) : null, naturalHeight: c(Fn) ? c(Kt) : null }), l()();
          return;
        }
        if (!i().chain().focus().command(c(sr) ? o() !== null ? Cb(o(), g) : Sb(s(), g) : xb(g, a())).run()) throw new Error("The image could not be inserted. Close the picker and try again.");
        l()();
      } catch (g) {
        y(X, g.message, !0);
      } finally {
        y(Jt, !1);
      }
    }
  }
  async function nh(g) {
    var x;
    c(J) || !["ArrowLeft", "ArrowRight"].includes(g.key) || (g.preventDefault(), await Kr(c(Hi)[(c(Hi).indexOf(c(ae)) + (g.key === "ArrowRight" ? 1 : c(Hi).length - 1)) % c(Hi).length]), (x = c(G).querySelector('[data-media-tab="' + c(ae) + '"]')) == null || x.focus());
  }
  ph(() => {
    if (c(Xn) && v() && (y(U, v().src, !0), y(Nn, v().alt || "", !0), zs(v().naturalWidth, v().naturalHeight), Yo(c(U))), c(sr)) {
      const g = (Ki == null ? void 0 : Ki.attrs) || {};
      y(U, g.src, !0), y(W, g.caption || "", !0), c(le) === "image" ? (y(Nn, g.alt, !0), y(Ke, g.size, !0), If(g), Yo(c(U))) : (y(ve, g.title || g.name || "", !0), y(qe, g.name || g.title || "", !0), y(Ft, g.size || 0, !0), y(un, g.mediaId || "", !0), Yo(c(U), c(un) || Fl(c(U))));
    }
    return c(dt) && El(), w() && ["all", "video"].includes(c(le)) && (y(fn, w()), Kr("video")), d() || c(G).showModal(), kr(), Ct(!0, c(Ht), c(dt)), () => {
      $t = !0, clearTimeout(hi), pi.cancel(), Ur.cancel(), Ps.cancel(), wr.dispose(), nn == null || nn.abort();
    };
  });
  var rh = { requestClose: Dl }, Pl = Ys(), ih = Mt(Pl);
  {
    var sh = (g) => {
      var x = Uk(), F = Mt(x), Q = C(F), De = C(Q), at = _(De, !0), _t = b(De), kn = _(_t, !0), or = b(Q, 2);
      {
        var ta = (Hr) => {
          var qs = Wk(), yi = C(qs), Ks = b(yi);
          T(() => {
            yi.disabled = c(J), Ks.disabled = c(J);
          }), I("click", yi, () => Kr("video")), I("click", Ks, () => Kr("upload")), S(Hr, qs);
        };
        D(or, (Hr) => {
          c(ae) === "library" && Hr(ta);
        });
      }
      var Gi = b(F, 2);
      let Us;
      var na = C(Gi);
      r(na), ln(Gi, (Hr) => y(G, Hr), () => c(G)), T(() => {
        O(at, c(ae) === "upload" ? "Add media" : c(ae) === "video" ? "Add video link" : "Media Library"), O(kn, c(ae) === "library" ? "Upload JPEG, PNG, WebP or PDF files, or link a YouTube or Vimeo video." : c(ae) === "upload" ? "Upload JPEG, PNG, WebP or PDF files." : "Save a YouTube or Vimeo video to your library."), Us = yn(Gi, 1, "image-dialog media-library-dialog media-manager", null, Us, { "media-upload-view": c(ae) === "upload", "media-short-library": c(ae) === "library" && !c(U) && !c(mn) && !c(Me) && c(tn) <= 6 && c(pn).length <= 6 });
      }), S(g, x);
    }, oh = (g) => {
      var x = qk(), F = C(x);
      r(F), ln(x, (Q) => y(G, Q), () => c(G)), T(() => A(x, "aria-label", c(sr) ? "Media details and library" : "Choose media")), Gr("cancel", x, (Q) => {
        Q.preventDefault(), c(Xe) ? Qo() : ea();
      }), S(g, x);
    };
    D(ih, (g) => {
      d() ? g(sh) : g(oh, -1);
    });
  }
  return S(n, Pl), Vi(rh);
}
Li(["click", "keydown", "input", "change"]);
const S1 = Object.freeze(Object.defineProperty({ __proto__: null, default: Kk }, Symbol.toStringTag, { value: "Module" }));
export {
  jd as $,
  t1 as A,
  n1 as B,
  lf as C,
  ct as D,
  ir as E,
  N as F,
  qy as G,
  eb as H,
  Wo as I,
  d1 as J,
  u1 as K,
  Ao as L,
  Kk as M,
  re as N,
  Ts as O,
  En as P,
  i1 as Q,
  kt as R,
  V as S,
  oe as T,
  vp as U,
  o1 as V,
  s1 as W,
  bp as X,
  r1 as Y,
  Lt as Z,
  fp as _,
  Ag as a,
  _y as a0,
  c1 as a1,
  Wr as a2,
  ur as a3,
  qd as a4,
  Fo as a5,
  Zk as a6,
  e1 as a7,
  Wi as a8,
  k1 as a9,
  b1 as aa,
  v1 as ab,
  f1 as ac,
  di as ad,
  Xk as ae,
  S1 as af,
  Jn as b,
  Se as c,
  sp as d,
  Yn as e,
  Le as f,
  $ as g,
  Qk as h,
  Fg as i,
  ml as j,
  bh as k,
  af as l,
  a1 as m,
  vl as n,
  g1 as o,
  Fy as p,
  Zv as q,
  w1 as r,
  y1 as s,
  h1 as t,
  Lg as u,
  m1 as v,
  x1 as w,
  p1 as x,
  l1 as y,
  Dy as z
};
