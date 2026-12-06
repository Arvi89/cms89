import { B as hh, p as As, i as D, d as bn, s as A, c as S, f as M, e as vs, t as ao, g as Ys, a as wr, h as Gs, b as Ll, k as ra } from "./disclose-version-it_X90gI.js";
import { a as ln, b as Kn, o as ph } from "./index-client-DHwHkas3.js";
import { x as mh, d as Lr, p as Fr, s as v, c as C, f as b, g as c, b as T, e as O, n as Gi, h as I, i as Vr, j as R, k as se, o as _, aA as po, aB as gh, G as ei, aC as mo, a as as, m as gn, u as fs, q as Rn, aD as hs, D as Fl, L as sa, l as Mt, H as Vl, aE as Xs, F as bh } from "./main-C9mseZiA.js";
import { e as Zn, i as Ni } from "./each-B_P0p6fH.js";
import { p as ce } from "./props-uXCzl9lQ.js";
const yh = Symbol("NaN");
function vh(n, e, t) {
  var i = new hh(n);
  mh(() => {
    var r = e();
    r !== r && (r = /** @type {any} */
    yh), i.ensure(r, t);
  });
}
function jt(n) {
  this.content = n;
}
jt.prototype = {
  constructor: jt,
  find: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      if (this.content[e] === n) return e;
    return -1;
  },
  // :: (string) → ?any
  // Retrieve the value stored under `key`, or return undefined when
  // no such key exists.
  get: function(n) {
    var e = this.find(n);
    return e == -1 ? void 0 : this.content[e + 1];
  },
  // :: (string, any, ?string) → OrderedMap
  // Create a new map by replacing the value of `key` with a new
  // value, or adding a binding to the end of the map. If `newKey` is
  // given, the key of the binding will be replaced with that key.
  update: function(n, e, t) {
    var i = t && t != n ? this.remove(t) : this, r = i.find(n), s = i.content.slice();
    return r == -1 ? s.push(t || n, e) : (s[r + 1] = e, t && (s[r] = t)), new jt(s);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new jt(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new jt([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new jt(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var i = this.remove(e), r = i.content.slice(), s = i.find(n);
    return r.splice(s == -1 ? r.length : s, 0, e, t), new jt(r);
  },
  // :: ((key: string, value: any))
  // Call the given function for each key/value pair in the map, in
  // order.
  forEach: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      n(this.content[e], this.content[e + 1]);
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by prepending the keys in this map that don't
  // appear in `map` before the keys in `map`.
  prepend: function(n) {
    return n = jt.from(n), n.size ? new jt(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = jt.from(n), n.size ? new jt(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = jt.from(n);
    for (var t = 0; t < n.content.length; t += 2)
      e = e.remove(n.content[t]);
    return e;
  },
  // :: () → Object
  // Turn ordered map into a plain object.
  toObject: function() {
    var n = {};
    return this.forEach(function(e, t) {
      n[e] = t;
    }), n;
  },
  // :: number
  // The amount of keys in this map.
  get size() {
    return this.content.length >> 1;
  }
};
jt.from = function(n) {
  if (n instanceof jt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new jt(e);
};
function ud(n, e, t) {
  for (let i = 0; ; i++) {
    if (i == n.childCount || i == e.childCount)
      return n.childCount == e.childCount ? null : t;
    let r = n.child(i), s = e.child(i);
    if (r == s) {
      t += r.nodeSize;
      continue;
    }
    if (!r.sameMarkup(s))
      return t;
    if (r.isText && r.text != s.text) {
      let o = r.text, a = s.text, l = 0;
      for (; o[l] == a[l]; l++)
        t++;
      return l && l < o.length && l < a.length && pd(o.charCodeAt(l - 1)) && hd(o.charCodeAt(l)) && t--, t;
    }
    if (r.content.size || s.content.size) {
      let o = ud(r.content, s.content, t + 1);
      if (o != null)
        return o;
    }
    t += r.nodeSize;
  }
}
function fd(n, e, t, i) {
  for (let r = n.childCount, s = e.childCount; ; ) {
    if (r == 0 || s == 0)
      return r == s ? null : { a: t, b: i };
    let o = n.child(--r), a = e.child(--s), l = o.nodeSize;
    if (o == a) {
      t -= l, i -= l;
      continue;
    }
    if (!o.sameMarkup(a))
      return { a: t, b: i };
    if (o.isText && o.text != a.text) {
      let d = o.text, u = a.text, f = d.length, h = u.length;
      for (; f > 0 && h > 0 && d[f - 1] == u[h - 1]; )
        f--, h--, t--, i--;
      return f && h && f < d.length && pd(d.charCodeAt(f - 1)) && hd(d.charCodeAt(f)) && (t++, i++), { a: t, b: i };
    }
    if (o.content.size || a.content.size) {
      let d = fd(o.content, a.content, t - 1, i - 1);
      if (d)
        return d;
    }
    t -= l, i -= l;
  }
}
function hd(n) {
  return n >= 56320 && n < 57344;
}
function pd(n) {
  return n >= 55296 && n < 56320;
}
class N {
  /**
  @internal
  */
  constructor(e, t) {
    if (this.content = e, this.size = t || 0, t == null)
      for (let i = 0; i < e.length; i++)
        this.size += e[i].nodeSize;
  }
  /**
  Invoke a callback for all descendant nodes between the given two
  positions (relative to start of this fragment). Doesn't descend
  into a node when the callback returns `false`.
  */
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
  /**
  Call the given callback for every descendant node. `pos` will be
  relative to the start of the fragment. The callback may return
  `false` to prevent traversal of a given node's children.
  */
  descendants(e) {
    this.nodesBetween(0, this.size, e);
  }
  /**
  Extract the text between `from` and `to`. See the same method on
  [`Node`](https://prosemirror.net/docs/ref/#model.Node.textBetween).
  */
  textBetween(e, t, i, r) {
    let s = "", o = !0;
    return this.nodesBetween(e, t, (a, l) => {
      let d = a.isText ? a.text.slice(Math.max(e, l) - l, t - l) : a.isLeaf ? r ? typeof r == "function" ? r(a) : r : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
      a.isBlock && (a.isLeaf && d || a.isTextblock) && i && (o ? o = !1 : s += i), s += d;
    }, 0), s;
  }
  /**
  Create a new fragment containing the combined content of this
  fragment and the other.
  */
  append(e) {
    if (!e.size)
      return this;
    if (!this.size)
      return e;
    let t = this.lastChild, i = e.firstChild, r = this.content.slice(), s = 0;
    for (t.isText && t.sameMarkup(i) && (r[r.length - 1] = t.withText(t.text + i.text), s = 1); s < e.content.length; s++)
      r.push(e.content[s]);
    return new N(r, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, t = this.size) {
    if (e == 0 && t == this.size)
      return this;
    let i = [], r = 0;
    if (t > e)
      for (let s = 0, o = 0; o < t; s++) {
        let a = this.content[s], l = o + a.nodeSize;
        l > e && ((o < e || l > t) && (a.isText ? a = a.cut(Math.max(0, e - o), Math.min(a.text.length, t - o)) : a = a.cut(Math.max(0, e - o - 1), Math.min(a.content.size, t - o - 1))), i.push(a), r += a.nodeSize), o = l;
      }
    return new N(i, r);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? N.empty : e == 0 && t == this.content.length ? this : new N(this.content.slice(e, t));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(e, t) {
    let i = this.content[e];
    if (i == t)
      return this;
    let r = this.content.slice(), s = this.size + t.nodeSize - i.nodeSize;
    return r[e] = t, new N(r, s);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new N([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new N(this.content.concat(e), this.size + e.nodeSize);
  }
  /**
  Compare this fragment to another one.
  */
  eq(e) {
    if (this.content.length != e.content.length)
      return !1;
    for (let t = 0; t < this.content.length; t++)
      if (!this.content[t].eq(e.content[t]))
        return !1;
    return !0;
  }
  /**
  The first child of the fragment, or `null` if it is empty.
  */
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  /**
  The last child of the fragment, or `null` if it is empty.
  */
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  /**
  The number of child nodes in this fragment.
  */
  get childCount() {
    return this.content.length;
  }
  /**
  Get the child node at the given index. Raise an error when the
  index is out of range.
  */
  child(e) {
    let t = this.content[e];
    if (!t)
      throw new RangeError("Index " + e + " out of range for " + this);
    return t;
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content[e] || null;
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    for (let t = 0, i = 0; t < this.content.length; t++) {
      let r = this.content[t];
      e(r, i, t), i += r.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, t = 0) {
    return ud(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, i = e.size) {
    return fd(this, e, t, i);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Qs(0, e);
    if (e == this.size)
      return Qs(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, i = 0; ; t++) {
      let r = this.child(t), s = i + r.nodeSize;
      if (s >= e)
        return s == e ? Qs(t + 1, s) : Qs(t, i);
      i = s;
    }
  }
  /**
  Return a debugging string that describes this fragment.
  */
  toString() {
    return "<" + this.toStringInner() + ">";
  }
  /**
  @internal
  */
  toStringInner() {
    return this.content.join(", ");
  }
  /**
  Create a JSON-serializeable representation of this fragment.
  */
  toJSON() {
    return this.content.length ? this.content.map((e) => e.toJSON()) : null;
  }
  /**
  Deserialize a fragment from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      return N.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return N.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return N.empty;
    let t, i = 0;
    for (let r = 0; r < e.length; r++) {
      let s = e[r];
      i += s.nodeSize, r && s.isText && e[r - 1].sameMarkup(s) ? (t || (t = e.slice(0, r)), t[t.length - 1] = s.withText(t[t.length - 1].text + s.text)) : t && t.push(s);
    }
    return new N(t || e, i);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return N.empty;
    if (e instanceof N)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new N([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
N.empty = new N([], 0);
const oa = { index: 0, offset: 0 };
function Qs(n, e) {
  return oa.index = n, oa.offset = e, oa;
}
function go(n, e) {
  if (n === e)
    return !0;
  if (!(n && typeof n == "object") || !(e && typeof e == "object"))
    return !1;
  let t = Array.isArray(n);
  if (Array.isArray(e) != t)
    return !1;
  if (t) {
    if (n.length != e.length)
      return !1;
    for (let i = 0; i < n.length; i++)
      if (!go(n[i], e[i]))
        return !1;
  } else {
    for (let i in n)
      if (!(i in e) || !go(n[i], e[i]))
        return !1;
    for (let i in e)
      if (!(i in n))
        return !1;
  }
  return !0;
}
let Ue = class xa {
  /**
  @internal
  */
  constructor(e, t) {
    this.type = e, this.attrs = t;
  }
  /**
  Given a set of marks, create a new set which contains this one as
  well, in the right position. If this mark is already in the set,
  the set itself is returned. If any marks that are set to be
  [exclusive](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) with this mark are present,
  those are replaced by this one.
  */
  addToSet(e) {
    let t, i = !1;
    for (let r = 0; r < e.length; r++) {
      let s = e[r];
      if (this.eq(s))
        return e;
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
  /**
  Remove this mark from the given set, returning a new set. If this
  mark is not in the set, the set itself is returned.
  */
  removeFromSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return e.slice(0, t).concat(e.slice(t + 1));
    return e;
  }
  /**
  Test whether this mark is in the given set of marks.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return !0;
    return !1;
  }
  /**
  Test whether this mark has the same type and attributes as
  another mark.
  */
  eq(e) {
    return this == e || this.type == e.type && go(this.attrs, e.attrs);
  }
  /**
  Convert this mark to a JSON-serializeable representation.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  /**
  Deserialize a mark from JSON.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Mark.fromJSON");
    let i = e.marks[t.type];
    if (!i)
      throw new RangeError(`There is no mark type ${t.type} in this schema`);
    return i.create(t.attrs);
  }
  /**
  Test whether two sets of marks are identical.
  */
  static sameSet(e, t) {
    if (e == t)
      return !0;
    if (e.length != t.length)
      return !1;
    for (let i = 0; i < e.length; i++)
      if (!e[i].eq(t[i]))
        return !1;
    return !0;
  }
  /**
  Create a properly sorted mark set from null, a single mark, or an
  unsorted array of marks.
  */
  static setFrom(e) {
    if (!e || Array.isArray(e) && e.length == 0)
      return xa.none;
    if (e instanceof xa)
      return [e];
    let t = e.slice();
    return t.sort((i, r) => i.type.rank - r.type.rank), t;
  }
};
Ue.none = [];
class ks extends Error {
}
class V {
  /**
  Create a slice. When specifying a non-zero open depth, you must
  make sure that there are nodes of at least that depth at the
  appropriate side of the fragment—i.e. if the fragment is an
  empty paragraph node, `openStart` and `openEnd` can't be greater
  than 1.
  
  It is not necessary for the content of open nodes to conform to
  the schema's content constraints, though it should be a valid
  start/end/middle for such a node, depending on which sides are
  open.
  */
  constructor(e, t, i) {
    this.content = e, this.openStart = t, this.openEnd = i;
  }
  /**
  The size this slice would add when inserted into a document.
  */
  get size() {
    return this.content.size - this.openStart - this.openEnd;
  }
  /**
  @internal
  */
  insertAt(e, t) {
    let i = gd(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return i && new V(i, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new V(md(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
  }
  /**
  Tests whether this slice is equal to another slice.
  */
  eq(e) {
    return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
  }
  /**
  @internal
  */
  toString() {
    return this.content + "(" + this.openStart + "," + this.openEnd + ")";
  }
  /**
  Convert a slice to a JSON-serializable representation.
  */
  toJSON() {
    if (!this.content.size)
      return null;
    let e = { content: this.content.toJSON() };
    return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e;
  }
  /**
  Deserialize a slice from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      return V.empty;
    let i = t.openStart || 0, r = t.openEnd || 0;
    if (typeof i != "number" || typeof r != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new V(N.fromJSON(e, t.content), i, r);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, t = !0) {
    let i = 0, r = 0;
    for (let s = e.firstChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.firstChild)
      i++;
    for (let s = e.lastChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.lastChild)
      r++;
    return new V(e, i, r);
  }
}
V.empty = new V(N.empty, 0, 0);
function md(n, e, t) {
  let { index: i, offset: r } = n.findIndex(e), s = n.maybeChild(i), { index: o, offset: a } = n.findIndex(t);
  if (r == e || s.isText) {
    if (a != t && !n.child(o).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (i != o)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(i, s.copy(md(s.content, e - r - 1, t - r - 1)));
}
function gd(n, e, t, i, r, s) {
  let { index: o, offset: a } = n.findIndex(e), l = n.maybeChild(o);
  if (a == e || l.isText)
    return s && i <= 0 && r <= 0 && !s.canReplace(o, o, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let d = gd(l.content, e - a - 1, t, o == 0 ? i - 1 : 0, o == n.childCount - 1 ? r - 1 : 0, l);
  return d && n.replaceChild(o, l.copy(d));
}
function kh(n, e, t) {
  if (t.openStart > n.depth)
    throw new ks("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new ks("Inconsistent open depths");
  return bd(n, e, t, 0);
}
function bd(n, e, t, i) {
  let r = n.index(i), s = n.node(i);
  if (r == e.index(i) && i < n.depth - t.openStart) {
    let o = bd(n, e, t, i + 1);
    return s.copy(s.content.replaceChild(r, o));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == i && e.depth == i) {
      let o = n.parent, a = o.content;
      return tr(o, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: o, end: a } = wh(t, n);
      return tr(s, vd(n, o, a, e, i));
    }
  else return tr(s, bo(n, e, i));
}
function yd(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new ks("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Sa(n, e, t) {
  let i = n.node(t);
  return yd(i, e.node(t)), i;
}
function er(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function ps(n, e, t, i) {
  let r = (e || n).node(t), s = 0, o = e ? e.index(t) : r.childCount;
  n && (s = n.index(t), n.depth > t ? s++ : n.textOffset && (er(n.nodeAfter, i), s++));
  for (let a = s; a < o; a++)
    er(r.child(a), i);
  e && e.depth == t && e.textOffset && er(e.nodeBefore, i);
}
function tr(n, e) {
  if (!n.type.validContent(e))
    throw new ks("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function vd(n, e, t, i, r) {
  let s = n.depth > r && Sa(n, e, r + 1), o = i.depth > r && Sa(t, i, r + 1), a = [];
  return ps(null, n, r, a), s && o && e.index(r) == t.index(r) ? (yd(s, o), er(tr(s, vd(n, e, t, i, r + 1)), a)) : (s && er(tr(s, bo(n, e, r + 1)), a), ps(e, t, r, a), o && er(tr(o, bo(t, i, r + 1)), a)), ps(i, null, r, a), new N(a);
}
function bo(n, e, t) {
  let i = [];
  if (ps(null, n, t, i), n.depth > t) {
    let r = Sa(n, e, t + 1);
    er(tr(r, bo(n, e, t + 1)), i);
  }
  return ps(e, null, t, i), new N(i);
}
function wh(n, e) {
  let t = e.depth - n.openStart, r = e.node(t).copy(n.content);
  for (let s = t - 1; s >= 0; s--)
    r = e.node(s).copy(N.from(r));
  return {
    start: r.resolveNoCache(n.openStart + t),
    end: r.resolveNoCache(r.content.size - n.openEnd - t)
  };
}
class ws {
  /**
  @internal
  */
  constructor(e, t, i) {
    this.pos = e, this.path = t, this.parentOffset = i, this.depth = t.length / 3 - 1;
  }
  /**
  @internal
  */
  resolveDepth(e) {
    return e == null ? this.depth : e < 0 ? this.depth + e : e;
  }
  /**
  The parent node that the position points into. Note that even if
  a position points into a text node, that node is not considered
  the parent—text nodes are ‘flat’ in this model, and have no content.
  */
  get parent() {
    return this.node(this.depth);
  }
  /**
  The root node in which the position was resolved.
  */
  get doc() {
    return this.node(0);
  }
  /**
  The ancestor node at the given level. `p.node(p.depth)` is the
  same as `p.parent`.
  */
  node(e) {
    return this.path[this.resolveDepth(e) * 3];
  }
  /**
  The index into the ancestor at the given level. If this points
  at the 3rd node in the 2nd paragraph on the top level, for
  example, `p.index(0)` is 1 and `p.index(1)` is 2.
  */
  index(e) {
    return this.path[this.resolveDepth(e) * 3 + 1];
  }
  /**
  The index pointing after this position into the ancestor at the
  given level.
  */
  indexAfter(e) {
    return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1);
  }
  /**
  The (absolute) position at the start of the node at the given
  level.
  */
  start(e) {
    return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1;
  }
  /**
  The (absolute) position at the end of the node at the given
  level.
  */
  end(e) {
    return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size;
  }
  /**
  The (absolute) position directly before the wrapping node at the
  given level, or, when `depth` is `this.depth + 1`, the original
  position.
  */
  before(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position before the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
  }
  /**
  The (absolute) position directly after the wrapping node at the
  given level, or the original position when `depth` is `this.depth + 1`.
  */
  after(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position after the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
  }
  /**
  When this position points into a text node, this returns the
  distance between the position and the start of the text node.
  Will be zero for positions that point between nodes.
  */
  get textOffset() {
    return this.pos - this.path[this.path.length - 1];
  }
  /**
  Get the node directly after the position, if any. If the position
  points into a text node, only the part of that node after the
  position is returned.
  */
  get nodeAfter() {
    let e = this.parent, t = this.index(this.depth);
    if (t == e.childCount)
      return null;
    let i = this.pos - this.path[this.path.length - 1], r = e.child(t);
    return i ? e.child(t).cut(i) : r;
  }
  /**
  Get the node directly before the position, if any. If the
  position points into a text node, only the part of that node
  before the position is returned.
  */
  get nodeBefore() {
    let e = this.index(this.depth), t = this.pos - this.path[this.path.length - 1];
    return t ? this.parent.child(e).cut(0, t) : e == 0 ? null : this.parent.child(e - 1);
  }
  /**
  Get the position at the given index in the parent node at the
  given depth (which defaults to `this.depth`).
  */
  posAtIndex(e, t) {
    t = this.resolveDepth(t);
    let i = this.path[t * 3], r = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
    for (let s = 0; s < e; s++)
      r += i.child(s).nodeSize;
    return r;
  }
  /**
  Get the marks at this position, factoring in the surrounding
  marks' [`inclusive`](https://prosemirror.net/docs/ref/#model.MarkSpec.inclusive) property. If the
  position is at the start of a non-empty node, the marks of the
  node after it (if any) are returned.
  */
  marks() {
    let e = this.parent, t = this.index();
    if (e.content.size == 0)
      return Ue.none;
    if (this.textOffset)
      return e.child(t).marks;
    let i = e.maybeChild(t - 1), r = e.maybeChild(t);
    if (!i) {
      let a = i;
      i = r, r = a;
    }
    let s = i.marks;
    for (var o = 0; o < s.length; o++)
      s[o].type.spec.inclusive === !1 && (!r || !s[o].isInSet(r.marks)) && (s = s[o--].removeFromSet(s));
    return s;
  }
  /**
  Get the marks after the current position, if any, except those
  that are non-inclusive and not present at position `$end`. This
  is mostly useful for getting the set of marks to preserve after a
  deletion. Will return `null` if this position is at the end of
  its parent node or its parent node isn't a textblock (in which
  case no marks should be preserved).
  */
  marksAcross(e) {
    let t = this.parent.maybeChild(this.index());
    if (!t || !t.isInline)
      return null;
    let i = t.marks, r = e.parent.maybeChild(e.index());
    for (var s = 0; s < i.length; s++)
      i[s].type.spec.inclusive === !1 && (!r || !i[s].isInSet(r.marks)) && (i = i[s--].removeFromSet(i));
    return i;
  }
  /**
  The depth up to which this position and the given (non-resolved)
  position share the same parent nodes.
  */
  sharedDepth(e) {
    for (let t = this.depth; t > 0; t--)
      if (this.start(t) <= e && this.end(t) >= e)
        return t;
    return 0;
  }
  /**
  Returns a range based on the place where this position and the
  given position diverge around block content. If both point into
  the same textblock, for example, a range around that textblock
  will be returned. If they point into different blocks, the range
  around those blocks in their shared ancestor is returned. You can
  pass in an optional predicate that will be called with a parent
  node to see if a range into that parent is acceptable.
  */
  blockRange(e = this, t) {
    if (e.pos < this.pos)
      return e.blockRange(this);
    for (let i = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); i >= 0; i--)
      if (e.pos <= this.end(i) && (!t || t(this.node(i))))
        return new yo(this, e, i);
    return null;
  }
  /**
  Query whether the given position shares the same parent node.
  */
  sameParent(e) {
    return this.pos - this.parentOffset == e.pos - e.parentOffset;
  }
  /**
  Return the greater of this and the given position.
  */
  max(e) {
    return e.pos > this.pos ? e : this;
  }
  /**
  Return the smaller of this and the given position.
  */
  min(e) {
    return e.pos < this.pos ? e : this;
  }
  /**
  @internal
  */
  toString() {
    let e = "";
    for (let t = 1; t <= this.depth; t++)
      e += (e ? "/" : "") + this.node(t).type.name + "_" + this.index(t - 1);
    return e + ":" + this.parentOffset;
  }
  /**
  @internal
  */
  static resolve(e, t) {
    if (!(t >= 0 && t <= e.content.size))
      throw new RangeError("Position " + t + " out of range");
    let i = [], r = 0, s = t;
    for (let o = e; ; ) {
      let { index: a, offset: l } = o.content.findIndex(s), d = s - l;
      if (i.push(o, a, r + l), !d || (o = o.child(a), o.isText))
        break;
      s = d - 1, r += l + 1;
    }
    return new ws(t, i, s);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let i = jl.get(e);
    if (i)
      for (let s = 0; s < i.elts.length; s++) {
        let o = i.elts[s];
        if (o.pos == t)
          return o;
      }
    else
      jl.set(e, i = new xh());
    let r = i.elts[i.i] = ws.resolve(e, t);
    return i.i = (i.i + 1) % Sh, r;
  }
}
class xh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Sh = 12, jl = /* @__PURE__ */ new WeakMap();
class yo {
  /**
  Construct a node range. `$from` and `$to` should point into the
  same node until at least the given `depth`, since a node range
  denotes an adjacent set of nodes in a single parent node.
  */
  constructor(e, t, i) {
    this.$from = e, this.$to = t, this.depth = i;
  }
  /**
  The position at the start of the range.
  */
  get start() {
    return this.$from.before(this.depth + 1);
  }
  /**
  The position at the end of the range.
  */
  get end() {
    return this.$to.after(this.depth + 1);
  }
  /**
  The parent node that the range points into.
  */
  get parent() {
    return this.$from.node(this.depth);
  }
  /**
  The start index of the range in the parent node.
  */
  get startIndex() {
    return this.$from.index(this.depth);
  }
  /**
  The end index of the range in the parent node.
  */
  get endIndex() {
    return this.$to.indexAfter(this.depth);
  }
}
const Ch = /* @__PURE__ */ Object.create(null);
let nr = class Ca {
  /**
  @internal
  */
  constructor(e, t, i, r = Ue.none) {
    this.type = e, this.attrs = t, this.marks = r, this.content = i || N.empty;
  }
  /**
  The array of this node's child nodes.
  */
  get children() {
    return this.content.content;
  }
  /**
  The size of this node, as defined by the integer-based [indexing
  scheme](https://prosemirror.net/docs/guide/#doc.indexing). For text nodes, this is the
  amount of characters. For other leaf nodes, it is one. For
  non-leaf nodes, it is the size of the content plus two (the
  start and end token).
  */
  get nodeSize() {
    return this.isLeaf ? 1 : 2 + this.content.size;
  }
  /**
  The number of children that the node has.
  */
  get childCount() {
    return this.content.childCount;
  }
  /**
  Get the child node at the given index. Raises an error when the
  index is out of range.
  */
  child(e) {
    return this.content.child(e);
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content.maybeChild(e);
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    this.content.forEach(e);
  }
  /**
  Invoke a callback for all descendant nodes recursively overlapping
  the given two positions that are relative to start of this
  node's content. This includes all ancestors of the nodes
  containing the two positions. The callback is invoked with the
  node, its position relative to the original node (method receiver),
  its parent node, and its child index. When the callback returns
  false for a given node, that node's children will not be
  recursed over. The last parameter can be used to specify a
  starting position to count from.
  */
  nodesBetween(e, t, i, r = 0) {
    this.content.nodesBetween(e, t, i, r, this);
  }
  /**
  Call the given callback for every descendant node. Doesn't
  descend into a node when the callback returns `false`.
  */
  descendants(e) {
    this.nodesBetween(0, this.content.size, e);
  }
  /**
  Concatenates all the text nodes found in this fragment and its
  children.
  */
  get textContent() {
    return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
  }
  /**
  Get all text between positions `from` and `to`. When
  `blockSeparator` is given, it will be inserted to separate text
  from different block nodes. If `leafText` is given, it'll be
  inserted for every non-text leaf node encountered, otherwise
  [`leafText`](https://prosemirror.net/docs/ref/#model.NodeSpec.leafText) will be used.
  */
  textBetween(e, t, i, r) {
    return this.content.textBetween(e, t, i, r);
  }
  /**
  Returns this node's first child, or `null` if there are no
  children.
  */
  get firstChild() {
    return this.content.firstChild;
  }
  /**
  Returns this node's last child, or `null` if there are no
  children.
  */
  get lastChild() {
    return this.content.lastChild;
  }
  /**
  Test whether two nodes represent the same piece of document.
  */
  eq(e) {
    return this == e || this.sameMarkup(e) && this.content.eq(e.content);
  }
  /**
  Compare the markup (type, attributes, and marks) of this node to
  those of another. Returns `true` if both have the same markup.
  */
  sameMarkup(e) {
    return this.hasMarkup(e.type, e.attrs, e.marks);
  }
  /**
  Check whether this node's markup correspond to the given type,
  attributes, and marks.
  */
  hasMarkup(e, t, i) {
    return this.type == e && go(this.attrs, t || e.defaultAttrs || Ch) && Ue.sameSet(this.marks, i || Ue.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Ca(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Ca(this.type, this.attrs, this.content, e);
  }
  /**
  Create a copy of this node with only the content between the
  given positions. If `to` is not given, it defaults to the end of
  the node.
  */
  cut(e, t = this.content.size) {
    return e == 0 && t == this.content.size ? this : this.copy(this.content.cut(e, t));
  }
  /**
  Cut out the part of the document between the given positions, and
  return it as a `Slice` object.
  */
  slice(e, t = this.content.size, i = !1) {
    if (e == t)
      return V.empty;
    let r = this.resolve(e), s = this.resolve(t), o = i ? 0 : r.sharedDepth(t), a = r.start(o), d = r.node(o).content.cut(r.pos - a, s.pos - a);
    return new V(d, r.depth - o, s.depth - o);
  }
  /**
  Replace the part of the document between the given positions with
  the given slice. The slice must 'fit', meaning its open sides
  must be able to connect to the surrounding content, and its
  content nodes must be valid children for the node they are placed
  into. If any of this is violated, an error of type
  [`ReplaceError`](https://prosemirror.net/docs/ref/#model.ReplaceError) is thrown.
  */
  replace(e, t, i) {
    return kh(this.resolve(e), this.resolve(t), i);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let t = this; ; ) {
      let { index: i, offset: r } = t.content.findIndex(e);
      if (t = t.maybeChild(i), !t)
        return null;
      if (r == e || t.isText)
        return t;
      e -= r + 1;
    }
  }
  /**
  Find the (direct) child node after the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childAfter(e) {
    let { index: t, offset: i } = this.content.findIndex(e);
    return { node: this.content.maybeChild(t), index: t, offset: i };
  }
  /**
  Find the (direct) child node before the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childBefore(e) {
    if (e == 0)
      return { node: null, index: 0, offset: 0 };
    let { index: t, offset: i } = this.content.findIndex(e);
    if (i < e)
      return { node: this.content.child(t), index: t, offset: i };
    let r = this.content.child(t - 1);
    return { node: r, index: t - 1, offset: i - r.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return ws.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return ws.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, t, i) {
    let r = !1;
    return t > e && this.nodesBetween(e, t, (s) => (i.isInSet(s.marks) && (r = !0), !r)), r;
  }
  /**
  True when this is a block (non-inline node)
  */
  get isBlock() {
    return this.type.isBlock;
  }
  /**
  True when this is a textblock node, a block node with inline
  content.
  */
  get isTextblock() {
    return this.type.isTextblock;
  }
  /**
  True when this node allows inline content.
  */
  get inlineContent() {
    return this.type.inlineContent;
  }
  /**
  True when this is an inline node (a text node or a node that can
  appear among text).
  */
  get isInline() {
    return this.type.isInline;
  }
  /**
  True when this is a text node.
  */
  get isText() {
    return this.type.isText;
  }
  /**
  True when this is a leaf node.
  */
  get isLeaf() {
    return this.type.isLeaf;
  }
  /**
  True when this is an atom, i.e. when it does not have directly
  editable content. This is usually the same as `isLeaf`, but can
  be configured with the [`atom` property](https://prosemirror.net/docs/ref/#model.NodeSpec.atom)
  on a node's spec (typically used when the node is displayed as
  an uneditable [node view](https://prosemirror.net/docs/ref/#view.NodeView)).
  */
  get isAtom() {
    return this.type.isAtom;
  }
  /**
  Return a string representation of this node for debugging
  purposes.
  */
  toString() {
    if (this.type.spec.toDebugString)
      return this.type.spec.toDebugString(this);
    let e = this.type.name;
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), kd(this.marks, e);
  }
  /**
  Get the content match in this node at the given index.
  */
  contentMatchAt(e) {
    let t = this.type.contentMatch.matchFragment(this.content, 0, e);
    if (!t)
      throw new Error("Called contentMatchAt on a node with invalid content");
    return t;
  }
  /**
  Test whether replacing the range between `from` and `to` (by
  child index) with the given replacement fragment (which defaults
  to the empty fragment) would leave the node's content valid. You
  can optionally pass `start` and `end` indices into the
  replacement fragment.
  */
  canReplace(e, t, i = N.empty, r = 0, s = i.childCount) {
    let o = this.contentMatchAt(e).matchFragment(i, r, s), a = o && o.matchFragment(this.content, t);
    if (!a || !a.validEnd)
      return !1;
    for (let l = r; l < s; l++)
      if (!this.type.allowsMarks(i.child(l).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(e, t, i, r) {
    if (r && !this.type.allowsMarks(r))
      return !1;
    let s = this.contentMatchAt(e).matchType(i), o = s && s.matchFragment(this.content, t);
    return o ? o.validEnd : !1;
  }
  /**
  Test whether the given node's content could be appended to this
  node. If that node is empty, this will only return true if there
  is at least one node type that can appear in both nodes (to avoid
  merging completely incompatible nodes).
  */
  canAppend(e) {
    return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
  }
  /**
  Check whether this node and its descendants conform to the
  schema, and raise an exception when they do not.
  */
  check() {
    this.type.checkContent(this.content), Wl(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Ue.none;
    for (let t = 0; t < this.marks.length; t++) {
      let i = this.marks[t];
      Wl(i.type.attrs, i.attrs, "mark", i.type.name), e = i.addToSet(e);
    }
    if (!Ue.sameSet(e, this.marks))
      throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((t) => t.type.name)}`);
    this.content.forEach((t) => t.check());
  }
  /**
  Return a JSON-serializeable representation of this node.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((t) => t.toJSON())), e;
  }
  /**
  Deserialize a node from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Node.fromJSON");
    let i;
    if (t.marks) {
      if (!Array.isArray(t.marks))
        throw new RangeError("Invalid mark data for Node.fromJSON");
      i = t.marks.map(e.markFromJSON);
    }
    if (t.type == "text") {
      if (typeof t.text != "string")
        throw new RangeError("Invalid text node in JSON");
      return e.text(t.text, i);
    }
    let r = N.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, r, i);
  }
};
nr.prototype.text = void 0;
class vo extends nr {
  /**
  @internal
  */
  constructor(e, t, i, r) {
    if (super(e, t, null, r), !i)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = i;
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
    return e == this.marks ? this : new vo(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new vo(this.type, this.attrs, e, this.marks);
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
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function Wl(n, e, t, i) {
  for (let r in e)
    if (!(r in n))
      throw new RangeError(`Unsupported attribute ${r} for ${t} of type ${i}`);
  for (let r in n)
    n[r].validate && n[r].validate(e[r]);
}
class or {
  /**
  @internal
  */
  constructor(e) {
    this.validEnd = e, this.next = [], this.wrapCache = [];
  }
  /**
  @internal
  */
  static parse(e, t) {
    let i = new Mh(e, t);
    if (i.next == null)
      return or.empty;
    let r = wd(i);
    i.next && i.err("Unexpected trailing text");
    let s = _h(Dh(r));
    return Ih(s, i), s;
  }
  /**
  Match a node type, returning a match after that node if
  successful.
  */
  matchType(e) {
    for (let t = 0; t < this.next.length; t++)
      if (this.next[t].type == e)
        return this.next[t].next;
    return null;
  }
  /**
  Try to match a fragment. Returns the resulting match when
  successful.
  */
  matchFragment(e, t = 0, i = e.childCount) {
    let r = this;
    for (let s = t; r && s < i; s++)
      r = r.matchType(e.child(s).type);
    return r;
  }
  /**
  @internal
  */
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  /**
  Get the first matching node type at this match position that can
  be generated.
  */
  get defaultType() {
    for (let e = 0; e < this.next.length; e++) {
      let { type: t } = this.next[e];
      if (!(t.isText || t.hasRequiredAttrs()))
        return t;
    }
    return null;
  }
  /**
  @internal
  */
  compatible(e) {
    for (let t = 0; t < this.next.length; t++)
      for (let i = 0; i < e.next.length; i++)
        if (this.next[t].type == e.next[i].type)
          return !0;
    return !1;
  }
  /**
  Try to match the given fragment, and if that fails, see if it can
  be made to match by inserting nodes in front of it. When
  successful, return a fragment of inserted nodes (which may be
  empty if nothing had to be inserted). When `toEnd` is true, only
  return a fragment if the resulting match goes to the end of the
  content expression.
  */
  fillBefore(e, t = !1, i = 0) {
    let r = [this];
    function s(o, a) {
      let l = o.matchFragment(e, i);
      if (l && (!t || l.validEnd))
        return N.from(a.map((d) => d.createAndFill()));
      for (let d = 0; d < o.next.length; d++) {
        let { type: u, next: f } = o.next[d];
        if (!(u.isText || u.hasRequiredAttrs()) && r.indexOf(f) == -1) {
          r.push(f);
          let h = s(f, a.concat(u));
          if (h)
            return h;
        }
      }
      return null;
    }
    return s(this, []);
  }
  /**
  Find a set of wrapping node types that would allow a node of the
  given type to appear at this position. The result may be empty
  (when it fits directly) and will be null when no such wrapping
  exists.
  */
  findWrapping(e) {
    for (let i = 0; i < this.wrapCache.length; i += 2)
      if (this.wrapCache[i] == e)
        return this.wrapCache[i + 1];
    let t = this.computeWrapping(e);
    return this.wrapCache.push(e, t), t;
  }
  /**
  @internal
  */
  computeWrapping(e) {
    let t = /* @__PURE__ */ Object.create(null), i = [{ match: this, type: null, via: null }];
    for (; i.length; ) {
      let r = i.shift(), s = r.match;
      if (s.matchType(e)) {
        let o = [];
        for (let a = r; a.type; a = a.via)
          o.push(a.type);
        return o.reverse();
      }
      for (let o = 0; o < s.next.length; o++) {
        let { type: a, next: l } = s.next[o];
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in t) && (!r.type || l.validEnd) && (i.push({ match: a.contentMatch, type: a, via: r }), t[a.name] = !0);
      }
    }
    return null;
  }
  /**
  The number of outgoing edges this node has in the finite
  automaton that describes the content expression.
  */
  get edgeCount() {
    return this.next.length;
  }
  /**
  Get the _n_​th outgoing edge from this node in the finite
  automaton that describes the content expression.
  */
  edge(e) {
    if (e >= this.next.length)
      throw new RangeError(`There's no ${e}th edge in this content match`);
    return this.next[e];
  }
  /**
  @internal
  */
  toString() {
    let e = [];
    function t(i) {
      e.push(i);
      for (let r = 0; r < i.next.length; r++)
        e.indexOf(i.next[r].next) == -1 && t(i.next[r].next);
    }
    return t(this), e.map((i, r) => {
      let s = r + (i.validEnd ? "*" : " ") + " ";
      for (let o = 0; o < i.next.length; o++)
        s += (o ? ", " : "") + i.next[o].type.name + "->" + e.indexOf(i.next[o].next);
      return s;
    }).join(`
`);
  }
}
or.empty = new or(!0);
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
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Th(n, e);
    else
      break;
  return e;
}
function Ul(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Th(n, e) {
  let t = Ul(n), i = t;
  return n.eat(",") && (n.next != "}" ? i = Ul(n) : i = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: i, expr: e };
}
function Oh(n, e) {
  let t = n.nodeTypes, i = t[e];
  if (i)
    return [i];
  let r = [];
  for (let s in t) {
    let o = t[s];
    o.isInGroup(e) && r.push(o);
  }
  return r.length == 0 && n.err("No node type or group '" + e + "' found"), r;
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
        if (l == o.exprs.length - 1)
          return d;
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
function xd(n, e) {
  return e - n;
}
function ql(n, e) {
  let t = [];
  return i(e), t.sort(xd);
  function i(r) {
    let s = n[r];
    if (s.length == 1 && !s[0].term)
      return i(s[0].to);
    t.push(r);
    for (let o = 0; o < s.length; o++) {
      let { term: a, to: l } = s[o];
      !a && t.indexOf(l) == -1 && i(l);
    }
  }
}
function _h(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(ql(n, 0));
  function t(i) {
    let r = [];
    i.forEach((o) => {
      n[o].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let d;
        for (let u = 0; u < r.length; u++)
          r[u][0] == a && (d = r[u][1]);
        ql(n, l).forEach((u) => {
          d || r.push([a, d = []]), d.indexOf(u) == -1 && d.push(u);
        });
      });
    });
    let s = e[i.join(",")] = new or(i.indexOf(n.length - 1) > -1);
    for (let o = 0; o < r.length; o++) {
      let a = r[o][1].sort(xd);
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
function Sd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let i = n[t];
    if (!i.hasDefault)
      return null;
    e[t] = i.default;
  }
  return e;
}
function Cd(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let i in n) {
    let r = n[i], s = e && e[i];
    if (s === void 0)
      if (r.hasDefault)
        s = r.default;
      else
        throw new RangeError("No value supplied for attribute " + i);
    else r.validate && r.validate(s);
    t[i] = s;
  }
  return t;
}
function Md(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let i in e)
      t[i] = new Ph(n, i, e[i]);
  return t;
}
let Ma = class Ed {
  /**
  @internal
  */
  constructor(e, t, i) {
    this.name = e, this.schema = t, this.spec = i, this.markSet = null, this.groups = i.group ? i.group.split(" ") : [], this.attrs = Md(e, i.attrs), this.defaultAttrs = Sd(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(i.inline || e == "text"), this.isText = e == "text";
  }
  /**
  True if this is an inline type.
  */
  get isInline() {
    return !this.isBlock;
  }
  /**
  True if this is a textblock type, a block that contains inline
  content.
  */
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  /**
  True for node types that allow no content.
  */
  get isLeaf() {
    return this.contentMatch == or.empty;
  }
  /**
  True when this node is an atom, i.e. when it does not have
  directly editable content.
  */
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  /**
  Return true when this node type is part of the given
  [group](https://prosemirror.net/docs/ref/#model.NodeSpec.group).
  */
  isInGroup(e) {
    return this.groups.indexOf(e) > -1;
  }
  /**
  The node type's [whitespace](https://prosemirror.net/docs/ref/#model.NodeSpec.whitespace) option.
  */
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
  }
  /**
  Tells you whether this node type has any required attributes.
  */
  hasRequiredAttrs() {
    for (let e in this.attrs)
      if (this.attrs[e].isRequired)
        return !0;
    return !1;
  }
  /**
  Indicates whether this node allows some of the same content as
  the given node type.
  */
  compatibleContent(e) {
    return this == e || this.contentMatch.compatible(e.contentMatch);
  }
  /**
  @internal
  */
  computeAttrs(e) {
    return !e && this.defaultAttrs ? this.defaultAttrs : Cd(this.attrs, e);
  }
  /**
  Create a `Node` of this type. The given attributes are
  checked and defaulted (you can pass `null` to use the type's
  defaults entirely, if no required attributes exist). `content`
  may be a `Fragment`, a node, an array of nodes, or
  `null`. Similarly `marks` may be `null` to default to the empty
  set of marks.
  */
  create(e = null, t, i) {
    if (this.isText)
      throw new Error("NodeType.create can't construct text nodes");
    return new nr(this, this.computeAttrs(e), N.from(t), Ue.setFrom(i));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, i) {
    return t = N.from(t), this.checkContent(t), new nr(this, this.computeAttrs(e), t, Ue.setFrom(i));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but see if it is
  necessary to add nodes to the start or end of the given fragment
  to make it fit the node. If no fitting wrapping can be found,
  return null. Note that, due to the fact that required nodes can
  always be created, this will always succeed if you pass null or
  `Fragment.empty` as content.
  */
  createAndFill(e = null, t, i) {
    if (e = this.computeAttrs(e), t = N.from(t), t.size) {
      let o = this.contentMatch.fillBefore(t);
      if (!o)
        return null;
      t = o.append(t);
    }
    let r = this.contentMatch.matchFragment(t), s = r && r.fillBefore(N.empty, !0);
    return s ? new nr(this, e, t.append(s), Ue.setFrom(i)) : null;
  }
  /**
  Returns true if the given fragment is valid content for this node
  type.
  */
  validContent(e) {
    let t = this.contentMatch.matchFragment(e);
    if (!t || !t.validEnd)
      return !1;
    for (let i = 0; i < e.childCount; i++)
      if (!this.allowsMarks(e.child(i).marks))
        return !1;
    return !0;
  }
  /**
  Throws a RangeError if the given fragment is not valid content for this
  node type.
  @internal
  */
  checkContent(e) {
    if (!this.validContent(e))
      throw new RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
  }
  /**
  @internal no longer useful, but called by old prosemirror-view versions
  */
  checkAttrs(e) {
  }
  /**
  Check whether the given mark type is allowed in this node.
  */
  allowsMarkType(e) {
    return this.markSet == null || this.markSet.indexOf(e) > -1;
  }
  /**
  Test whether the given set of marks are allowed in this node.
  */
  allowsMarks(e) {
    if (this.markSet == null)
      return !0;
    for (let t = 0; t < e.length; t++)
      if (!this.allowsMarkType(e[t].type))
        return !1;
    return !0;
  }
  /**
  Removes the marks that are not allowed in this node from the given set.
  */
  allowedMarks(e) {
    if (this.markSet == null)
      return e;
    let t;
    for (let i = 0; i < e.length; i++)
      this.allowsMarkType(e[i].type) ? t && t.push(e[i]) : t || (t = e.slice(0, i));
    return t ? t.length ? t : Ue.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let i = /* @__PURE__ */ Object.create(null);
    e.forEach((s, o) => i[s] = new Ed(s, t, o));
    let r = t.spec.topNode || "doc";
    if (!i[r])
      throw new RangeError("Schema is missing its top node type ('" + r + "')");
    if (!i.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let s in i.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return i;
  }
};
function Rh(n, e, t) {
  let i = t.split("|");
  return (r) => {
    let s = r === null ? "null" : typeof r;
    if (i.indexOf(s) < 0)
      throw new RangeError(`Expected value of type ${i} for attribute ${e} on type ${n}, got ${s}`);
  };
}
class Ph {
  constructor(e, t, i) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(i, "default"), this.default = i.default, this.validate = typeof i.validate == "string" ? Rh(e, t, i.validate) : i.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class _o {
  /**
  @internal
  */
  constructor(e, t, i, r) {
    this.name = e, this.rank = t, this.schema = i, this.spec = r, this.attrs = Md(e, r.attrs), this.excluded = null;
    let s = Sd(this.attrs);
    this.instance = s ? new Ue(this, s) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Ue(this, Cd(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let i = /* @__PURE__ */ Object.create(null), r = 0;
    return e.forEach((s, o) => i[s] = new _o(s, r++, t, o)), i;
  }
  /**
  When there is a mark of this type in the given set, a new set
  without it is returned. Otherwise, the input set is returned.
  */
  removeFromSet(e) {
    for (var t = 0; t < e.length; t++)
      e[t].type == this && (e = e.slice(0, t).concat(e.slice(t + 1)), t--);
    return e;
  }
  /**
  Tests whether there is a mark of this type in the given set.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (e[t].type == this)
        return e[t];
  }
  /**
  Queries whether a given mark type is
  [excluded](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) by this one.
  */
  excludes(e) {
    return this.excluded.indexOf(e) > -1;
  }
}
class lo {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let r in e)
      t[r] = e[r];
    t.nodes = jt.from(e.nodes), t.marks = jt.from(e.marks || {}), this.nodes = Ma.compile(this.spec.nodes, this), this.marks = _o.compile(this.spec.marks, this);
    let i = /* @__PURE__ */ Object.create(null);
    for (let r in this.nodes) {
      if (r in this.marks)
        throw new RangeError(r + " can not be both a node and a mark");
      let s = this.nodes[r], o = s.spec.content || "", a = s.spec.marks;
      if (s.contentMatch = i[o] || (i[o] = or.parse(o, this.nodes)), s.inlineContent = s.contentMatch.inlineContent, s.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!s.isInline || !s.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = s;
      }
      s.markSet = a == "_" ? null : a ? Kl(this, a.split(" ")) : a == "" || !s.inlineContent ? [] : null;
    }
    for (let r in this.marks) {
      let s = this.marks[r], o = s.spec.excludes;
      s.excluded = o == null ? [s] : o == "" ? [] : Kl(this, o.split(" "));
    }
    this.nodeFromJSON = (r) => nr.fromJSON(this, r), this.markFromJSON = (r) => Ue.fromJSON(this, r), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, t = null, i, r) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof Ma) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(t, i, r);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, t) {
    let i = this.nodes.text;
    return new vo(i, i.defaultAttrs, e, Ue.setFrom(t));
  }
  /**
  Create a mark with the given type and attributes.
  */
  mark(e, t) {
    return typeof e == "string" && (e = this.marks[e]), e.create(t);
  }
  /**
  @internal
  */
  nodeType(e) {
    let t = this.nodes[e];
    if (!t)
      throw new RangeError("Unknown node type: " + e);
    return t;
  }
}
function Kl(n, e) {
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
    if (!o)
      throw new SyntaxError("Unknown mark type: '" + e[i] + "'");
  }
  return t;
}
function zh(n) {
  return n.tag != null;
}
function Bh(n) {
  return n.style != null;
}
class Ri {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let i = this.matchedStyles = [];
    t.forEach((r) => {
      if (zh(r))
        this.tags.push(r);
      else if (Bh(r)) {
        let s = /[^=]*/.exec(r.style)[0];
        i.indexOf(s) < 0 && i.push(s), this.styles.push(r);
      }
    }), this.normalizeLists = !this.tags.some((r) => {
      if (!/^(ul|ol)\b/.test(r.tag) || !r.node)
        return !1;
      let s = e.nodes[r.node];
      return s.contentMatch.matchType(s);
    });
  }
  /**
  Parse a document from the content of a DOM node.
  */
  parse(e, t = {}) {
    let i = new Jl(this, t, !1);
    return i.addAll(e, Ue.none, t.from, t.to), i.finish();
  }
  /**
  Parses the content of the given DOM node, like
  [`parse`](https://prosemirror.net/docs/ref/#model.DOMParser.parse), and takes the same set of
  options. But unlike that method, which produces a whole node,
  this one returns a slice that is open at the sides, meaning that
  the schema constraints aren't applied to the start of nodes to
  the left of the input and the end of nodes at the end.
  */
  parseSlice(e, t = {}) {
    let i = new Jl(this, t, !0);
    return i.addAll(e, Ue.none, t.from, t.to), V.maxOpen(i.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, i) {
    for (let r = i ? this.tags.indexOf(i) + 1 : 0; r < this.tags.length; r++) {
      let s = this.tags[r];
      if (Vh(e, s.tag) && (s.namespace === void 0 || e.namespaceURI == s.namespace) && (!s.context || t.matchesContext(s.context))) {
        if (s.getAttrs) {
          let o = s.getAttrs(e);
          if (o === !1)
            continue;
          s.attrs = o || void 0;
        }
        return s;
      }
    }
  }
  /**
  @internal
  */
  matchStyle(e, t, i, r) {
    for (let s = r ? this.styles.indexOf(r) + 1 : 0; s < this.styles.length; s++) {
      let o = this.styles[s], a = o.style;
      if (!(a.indexOf(e) != 0 || o.context && !i.matchesContext(o.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      a.length > e.length && (a.charCodeAt(e.length) != 61 || a.slice(e.length + 1) != t))) {
        if (o.getAttrs) {
          let l = o.getAttrs(t);
          if (l === !1)
            continue;
          o.attrs = l || void 0;
        }
        return o;
      }
    }
  }
  /**
  @internal
  */
  static schemaRules(e) {
    let t = [];
    function i(r) {
      let s = r.priority == null ? 50 : r.priority, o = 0;
      for (; o < t.length; o++) {
        let a = t[o];
        if ((a.priority == null ? 50 : a.priority) < s)
          break;
      }
      t.splice(o, 0, r);
    }
    for (let r in e.marks) {
      let s = e.marks[r].spec.parseDOM;
      s && s.forEach((o) => {
        i(o = $l(o)), o.mark || o.ignore || o.clearMark || (o.mark = r);
      });
    }
    for (let r in e.nodes) {
      let s = e.nodes[r].spec.parseDOM;
      s && s.forEach((o) => {
        i(o = $l(o)), o.node || o.ignore || o.mark || (o.node = r);
      });
    }
    return t;
  }
  /**
  Construct a DOM parser using the parsing rules listed in a
  schema's [node specs](https://prosemirror.net/docs/ref/#model.NodeSpec.parseDOM), reordered by
  [priority](https://prosemirror.net/docs/ref/#model.GenericParseRule.priority).
  */
  static fromSchema(e) {
    return e.cached.domParser || (e.cached.domParser = new Ri(e, Ri.schemaRules(e)));
  }
}
const Nd = {
  address: !0,
  article: !0,
  aside: !0,
  blockquote: !0,
  body: !0,
  canvas: !0,
  dd: !0,
  div: !0,
  dl: !0,
  fieldset: !0,
  figcaption: !0,
  figure: !0,
  footer: !0,
  form: !0,
  h1: !0,
  h2: !0,
  h3: !0,
  h4: !0,
  h5: !0,
  h6: !0,
  header: !0,
  hgroup: !0,
  hr: !0,
  li: !0,
  noscript: !0,
  ol: !0,
  output: !0,
  p: !0,
  pre: !0,
  section: !0,
  table: !0,
  tfoot: !0,
  ul: !0
}, Lh = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Td = { ol: !0, ul: !0 }, xs = 1, Ea = 2, ms = 4;
function Hl(n, e, t) {
  return e != null ? (e ? xs : 0) | (e === "full" ? Ea : 0) : n && n.whitespace == "pre" ? xs | Ea : t & ~ms;
}
class Zs {
  constructor(e, t, i, r, s, o) {
    this.type = e, this.attrs = t, this.marks = i, this.solid = r, this.options = o, this.content = [], this.activeMarks = Ue.none, this.match = s || (o & ms ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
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
    if (!(this.options & xs)) {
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Nd.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Jl {
  constructor(e, t, i) {
    this.parser = e, this.options = t, this.isOpen = i, this.open = 0, this.localPreserveWS = !1;
    let r = t.topNode, s, o = Hl(null, t.preserveWhitespace, 0) | (i ? ms : 0);
    r ? s = new Zs(r.type, r.attrs, Ue.none, !0, t.topMatch || r.type.contentMatch, o) : i ? s = new Zs(null, null, Ue.none, !0, null, o) : s = new Zs(e.schema.topNodeType, null, Ue.none, !0, null, o), this.nodes = [s], this.find = t.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  // Add a DOM node to the content. Text is inserted as text node,
  // otherwise, the node is passed to `addElement` or, if it has a
  // `style` attribute, `addElementWithStyles`.
  addDOM(e, t) {
    e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
  }
  addTextNode(e, t) {
    let i = e.nodeValue, r = this.top, s = r.options & Ea ? "full" : this.localPreserveWS || (r.options & xs) > 0, { schema: o } = this.parser;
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
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, t, i) {
    let r = this.localPreserveWS, s = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let o = e.nodeName.toLowerCase(), a;
    Td.hasOwnProperty(o) && this.parser.normalizeLists && Fh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, i));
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
    this.localPreserveWS = r;
  }
  // Called for leaf DOM nodes that would otherwise be ignored
  leafFallback(e, t) {
    e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), t);
  }
  // Called for ignored nodes
  ignoreFallback(e, t) {
    e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), t, !0);
  }
  // Run any style parser associated with the node's styles. Either
  // return an updated array of marks, or null to indicate some of the
  // styles had a rule with `ignore` set.
  readStyles(e, t) {
    let i = e.style;
    if (i && i.length)
      for (let r = 0; r < this.parser.matchedStyles.length; r++) {
        let s = this.parser.matchedStyles[r], o = i.getPropertyValue(s);
        if (o)
          for (let a = void 0; ; ) {
            let l = this.parser.matchStyle(s, o, this, a);
            if (!l)
              break;
            if (l.ignore)
              return null;
            if (l.clearMark ? t = t.filter((d) => !l.clearMark(d)) : t = t.concat(this.parser.schema.marks[l.mark].create(l.attrs)), l.consuming === !1)
              a = l;
            else
              break;
          }
      }
    return t;
  }
  // Look up a handler for the given node. If none are found, return
  // false. Otherwise, apply it, use its return value to drive the way
  // the node's content is wrapped, and return true.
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
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, t, i, r) {
    let s = i || 0;
    for (let o = i ? e.childNodes[i] : e.firstChild, a = r == null ? null : e.childNodes[r]; o != a; o = o.nextSibling, ++s)
      this.findAtPoint(e, s), this.addDOM(o, t);
    this.findAtPoint(e, s);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, t, i) {
    let r, s;
    for (let o = this.open, a = 0; o >= 0; o--) {
      let l = this.nodes[o], d = l.findWrapping(e);
      if (d && (!r || r.length > d.length + a) && (r = d, s = l, !d.length))
        break;
      if (l.solid) {
        if (i)
          break;
        a += 2;
      }
    }
    if (!r)
      return null;
    this.sync(s);
    for (let o = 0; o < r.length; o++)
      t = this.enterInner(r[o], null, t, !1);
    return t;
  }
  // Try to insert the given node, adjusting the context when needed.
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
      let o = Ue.none;
      for (let a of r.concat(e.marks))
        (s.type ? s.type.allowsMarkType(a.type) : Yl(a.type, e.type)) && (o = a.addToSet(o));
      return s.content.push(e.mark(o)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, t, i, r) {
    let s = this.findPlace(e.create(t), i, !1);
    return s && (s = this.enterInner(e, t, i, !0, r)), s;
  }
  // Open a node of the given type
  enterInner(e, t, i, r = !1, s) {
    this.closeExtra();
    let o = this.top;
    o.match = o.match && o.match.matchType(e);
    let a = Hl(e, s, o.options);
    o.options & ms && o.content.length == 0 && (a |= ms);
    let l = Ue.none;
    return i = i.filter((d) => (o.type ? o.type.allowsMarkType(d.type) : Yl(d.type, e)) ? (l = d.addToSet(l), !1) : !0), this.nodes.push(new Zs(e, t, l, r, null, a)), this.open++, i;
  }
  // Make sure all nodes above this.open are finished and added to
  // their parents
  closeExtra(e = !1) {
    let t = this.nodes.length - 1;
    if (t > this.open) {
      for (; t > this.open; t--)
        this.nodes[t - 1].content.push(this.nodes[t].finish(e));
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
      let i = this.nodes[t].content;
      for (let r = i.length - 1; r >= 0; r--)
        e += i[r].nodeSize;
      t && e++;
    }
    return e;
  }
  findAtPoint(e, t) {
    if (this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].node == e && this.find[i].offset == t && (this.find[i].pos = this.currentPos);
  }
  findInside(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
  }
  findAround(e, t, i) {
    if (e != t && this.find)
      for (let r = 0; r < this.find.length; r++)
        this.find[r].pos == null && e.nodeType == 1 && e.contains(this.find[r].node) && t.compareDocumentPosition(this.find[r].node) & (i ? 2 : 4) && (this.find[r].pos = this.currentPos);
  }
  findInText(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
  }
  // Determines whether the given context string matches this context.
  matchesContext(e) {
    if (e.indexOf("|") > -1)
      return e.split(/\s*\|\s*/).some(this.matchesContext, this);
    let t = e.split("/"), i = this.options.context, r = !this.isOpen && (!i || i.parent.type == this.nodes[0].type), s = -(i ? i.depth + 1 : 0) + (r ? 0 : 1), o = (a, l) => {
      for (; a >= 0; a--) {
        let d = t[a];
        if (d == "") {
          if (a == t.length - 1 || a == 0)
            continue;
          for (; l >= s; l--)
            if (o(a - 1, l))
              return !0;
          return !1;
        } else {
          let u = l > 0 || l == 0 && r ? this.nodes[l].type : i && l >= s ? i.node(l - s).type : null;
          if (!u || u.name != d && !u.isInGroup(d))
            return !1;
          l--;
        }
      }
      return !0;
    };
    return o(t.length - 1, this.open);
  }
  textblockFromContext() {
    let e = this.options.context;
    if (e)
      for (let t = e.depth; t >= 0; t--) {
        let i = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
        if (i && i.isTextblock && i.defaultAttrs)
          return i;
      }
    for (let t in this.parser.schema.nodes) {
      let i = this.parser.schema.nodes[t];
      if (i.isTextblock && i.defaultAttrs)
        return i;
    }
  }
}
function Fh(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let i = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    i && Td.hasOwnProperty(i) && t ? (t.appendChild(e), e = t) : i == "li" ? t = e : i && (t = null);
  }
}
function Vh(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function $l(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Yl(n, e) {
  let t = e.schema.nodes;
  for (let i in t) {
    let r = t[i];
    if (!r.allowsMarkType(n))
      continue;
    let s = [], o = (a) => {
      s.push(a);
      for (let l = 0; l < a.edgeCount; l++) {
        let { type: d, next: u } = a.edge(l);
        if (d == e || s.indexOf(u) < 0 && o(u))
          return !0;
      }
    };
    if (o(r.contentMatch))
      return !0;
  }
}
class ur {
  /**
  Create a serializer. `nodes` should map node names to functions
  that take a node and return a description of the corresponding
  DOM. `marks` does the same for mark names, but also gets an
  argument that tells it whether the mark's content is block or
  inline content (for typical use, it'll always be inline). A mark
  serializer may be `null` to indicate that marks of that type
  should not be serialized.
  */
  constructor(e, t) {
    this.nodes = e, this.marks = t;
  }
  /**
  Serialize the content of this fragment to a DOM fragment. When
  not in the browser, the `document` option, containing a DOM
  document, should be passed so that the serializer can create
  nodes.
  */
  serializeFragment(e, t = {}, i) {
    i || (i = eo(t).createDocumentFragment());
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
          if (!d.eq(s[a][0]) || d.type.spec.spanning === !1)
            break;
          a++, l++;
        }
        for (; a < s.length; )
          r = s.pop()[1];
        for (; l < o.marks.length; ) {
          let d = o.marks[l++], u = this.serializeMark(d, o.isInline, t);
          u && (s.push([d, r]), r.appendChild(u.dom), r = u.contentDOM || u.dom);
        }
      }
      r.appendChild(this.serializeNodeInner(o, t));
    }), i;
  }
  /**
  @internal
  */
  serializeNodeInner(e, t) {
    if (e.isText)
      return eo(t).createTextNode(e.text);
    let { dom: i, contentDOM: r } = co(eo(t), this.nodes[e.type.name](e), null, e.attrs);
    if (r) {
      if (e.isLeaf)
        throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(e.content, t, r);
    }
    return i;
  }
  /**
  Serialize this node to a DOM node. This can be useful when you
  need to serialize a part of a document, as opposed to the whole
  document. To serialize a whole document, use
  [`serializeFragment`](https://prosemirror.net/docs/ref/#model.DOMSerializer.serializeFragment) on
  its [content](https://prosemirror.net/docs/ref/#model.Node.content).
  */
  serializeNode(e, t = {}) {
    let i = this.serializeNodeInner(e, t);
    for (let r = e.marks.length - 1; r >= 0; r--) {
      let s = this.serializeMark(e.marks[r], e.isInline, t);
      s && ((s.contentDOM || s.dom).appendChild(i), i = s.dom);
    }
    return i;
  }
  /**
  @internal
  */
  serializeMark(e, t, i = {}) {
    let r = this.marks[e.type.name];
    return r && co(eo(i), r(e, t), null, e.attrs);
  }
  static renderSpec(e, t, i = null, r) {
    return typeof t == "string" ? { dom: e.createTextNode(t) } : co(e, t, i, r);
  }
  /**
  Build a serializer using the [`toDOM`](https://prosemirror.net/docs/ref/#model.NodeSpec.toDOM)
  properties in a schema's node and mark specs.
  */
  static fromSchema(e) {
    return e.cached.domSerializer || (e.cached.domSerializer = new ur(this.nodesFromSchema(e), this.marksFromSchema(e)));
  }
  /**
  Gather the serializers in a schema's node specs into an object.
  This can be useful as a base to build a custom serializer from.
  */
  static nodesFromSchema(e) {
    let t = Gl(e.nodes);
    return t.text || (t.text = (i) => i.text), t;
  }
  /**
  Gather the serializers in a schema's mark specs into an object.
  */
  static marksFromSchema(e) {
    return Gl(e.marks);
  }
}
function Gl(n) {
  let e = {};
  for (let t in n) {
    let i = n[t].spec.toDOM;
    i && (e[t] = i);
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
  function t(i) {
    if (i && typeof i == "object")
      if (Array.isArray(i))
        if (typeof i[0] == "string")
          e || (e = []), e.push(i);
        else
          for (let r = 0; r < i.length; r++)
            t(i[r]);
      else
        for (let r in i)
          t(i[r]);
  }
  return t(n), e;
}
function co(n, e, t, i) {
  if (e.nodeType == 1)
    return { dom: e };
  if (e.dom && e.dom.nodeType == 1)
    return e;
  let r = e[0], s;
  if (typeof r != "string")
    throw new RangeError("Invalid array passed to renderSpec");
  if (i && (s = jh(i)) && s.indexOf(e) > -1)
    throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let o = r.indexOf(" ");
  o > 0 && (t = r.slice(0, o), r = r.slice(o + 1));
  let a, l = t ? n.createElementNS(t, r) : n.createElement(r), d = e[1], u = 1;
  if (d && typeof d == "object" && d.nodeType == null && !Array.isArray(d)) {
    u = 2;
    for (let f in d)
      if (d[f] != null) {
        let h = f.indexOf(" ");
        h > 0 ? l.setAttributeNS(f.slice(0, h), f.slice(h + 1), d[f]) : f == "style" && l.style ? l.style.cssText = d[f] : l.setAttribute(f, d[f]);
      }
  }
  for (let f = u; f < e.length; f++) {
    let h = e[f];
    if (h === 0) {
      if (f < e.length - 1 || f > u)
        throw new RangeError("Content hole must be the only child of its parent node");
      return { dom: l, contentDOM: l };
    } else if (typeof h == "string")
      l.appendChild(n.createTextNode(h));
    else {
      let { dom: p, contentDOM: m } = co(n, h, t, i);
      if (l.appendChild(p), m) {
        if (a)
          throw new RangeError("Multiple content holes");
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
  /**
  @internal
  */
  constructor(e, t, i) {
    this.pos = e, this.delInfo = t, this.recover = i;
  }
  /**
  Tells you whether the position was deleted, that is, whether the
  step removed the token on the side queried (via the `assoc`)
  argument from the document.
  */
  get deleted() {
    return (this.delInfo & Id) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Dd | uo)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (_d | uo)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & uo) > 0;
  }
}
class Sn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && Sn.empty)
      return Sn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, i = Ql(e);
    if (!this.inverted)
      for (let r = 0; r < i; r++)
        t += this.ranges[r * 3 + 2] - this.ranges[r * 3 + 1];
    return this.ranges[i * 3] + t + qh(e);
  }
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  map(e, t = 1) {
    return this._map(e, t, !0);
  }
  /**
  @internal
  */
  _map(e, t, i) {
    let r = 0, s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? r : 0);
      if (l > e)
        break;
      let d = this.ranges[a + s], u = this.ranges[a + o], f = l + d;
      if (e <= f) {
        let h = d ? e == l ? -1 : e == f ? 1 : t : t, p = l + r + (h < 0 ? 0 : u);
        if (i)
          return p;
        let m = e == (t < 0 ? l : f) ? null : Uh(a / 3, e - l), y = 0;
        return d && (y |= e == l ? _d : e == f ? Dd : uo, (t < 0 ? e != l : e != f) && (y |= Id)), new Na(p, y, m);
      }
      r += u - d;
    }
    return i ? e + r : new Na(e + r, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let i = 0, r = Ql(t), s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? i : 0);
      if (l > e)
        break;
      let d = this.ranges[a + s], u = l + d;
      if (e <= u && a == r * 3)
        return !0;
      i += this.ranges[a + o] - d;
    }
    return !1;
  }
  /**
  Calls the given function on each of the changed ranges included in
  this map.
  */
  forEach(e) {
    let t = this.inverted ? 2 : 1, i = this.inverted ? 1 : 2;
    for (let r = 0, s = 0; r < this.ranges.length; r += 3) {
      let o = this.ranges[r], a = o - (this.inverted ? s : 0), l = o + (this.inverted ? 0 : s), d = this.ranges[r + t], u = this.ranges[r + i];
      e(a, a + d, l, l + u), s += u - d;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new Sn(this.ranges, !this.inverted);
  }
  /**
  @internal
  */
  toString() {
    return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
  }
  /**
  Create a map that moves all positions by offset `n` (which may be
  negative). This can be useful when applying steps meant for a
  sub-document to a larger document, or vice-versa.
  */
  static offset(e) {
    return e == 0 ? Sn.empty : new Sn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Sn.empty = new Sn([]);
class Ss {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, t, i = 0, r = e ? e.length : 0) {
    this.mirror = t, this.from = i, this.to = r, this._maps = e || [], this.ownData = !(e || t);
  }
  /**
  The step maps in this mapping.
  */
  get maps() {
    return this._maps;
  }
  /**
  Create a mapping that maps only through a part of this one.
  */
  slice(e = 0, t = this.maps.length) {
    return new Ss(this._maps, this.mirror, e, t);
  }
  /**
  Add a step map to the end of this mapping. If `mirrors` is
  given, it should be the index of the step map that is the mirror
  image of this one.
  */
  appendMap(e, t) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), t != null && this.setMirror(this._maps.length - 1, t);
  }
  /**
  Add all the step maps in a given mapping to this one (preserving
  mirroring information).
  */
  appendMapping(e) {
    for (let t = 0, i = this._maps.length; t < e._maps.length; t++) {
      let r = e.getMirror(t);
      this.appendMap(e._maps[t], r != null && r < t ? i + r : void 0);
    }
  }
  /**
  Finds the offset of the step map that mirrors the map at the
  given offset, in this mapping (as per the second argument to
  `appendMap`).
  */
  getMirror(e) {
    if (this.mirror) {
      for (let t = 0; t < this.mirror.length; t++)
        if (this.mirror[t] == e)
          return this.mirror[t + (t % 2 ? -1 : 1)];
    }
  }
  /**
  @internal
  */
  setMirror(e, t) {
    this.mirror || (this.mirror = []), this.mirror.push(e, t);
  }
  /**
  Append the inverse of the given mapping to this one.
  */
  appendMappingInverted(e) {
    for (let t = e.maps.length - 1, i = this._maps.length + e._maps.length; t >= 0; t--) {
      let r = e.getMirror(t);
      this.appendMap(e._maps[t].invert(), r != null && r > t ? i - r - 1 : void 0);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new Ss();
    return e.appendMappingInverted(this), e;
  }
  /**
  Map a position through this mapping.
  */
  map(e, t = 1) {
    if (this.mirror)
      return this._map(e, t, !0);
    for (let i = this.from; i < this.to; i++)
      e = this._maps[i].map(e, t);
    return e;
  }
  /**
  Map a position through this mapping, returning a mapping
  result.
  */
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  /**
  @internal
  */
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
    return i ? e : new Na(e, r, null);
  }
}
const aa = /* @__PURE__ */ Object.create(null);
class Tt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Sn.empty;
  }
  /**
  Try to merge this step with another one, to be applied directly
  after it. Returns the merged step when possible, null if the
  steps can't be merged.
  */
  merge(e) {
    return null;
  }
  /**
  Deserialize a step from its JSON representation. Will call
  through to the step class' own implementation of this method.
  */
  static fromJSON(e, t) {
    if (!t || !t.stepType)
      throw new RangeError("Invalid input for Step.fromJSON");
    let i = aa[t.stepType];
    if (!i)
      throw new RangeError(`No step type ${t.stepType} defined`);
    return i.fromJSON(e, t);
  }
  /**
  To be able to serialize steps to JSON, each step needs a string
  ID to attach to its JSON representation. Use this method to
  register an ID for your step classes. Try to pick something
  that's unlikely to clash with steps from other modules.
  */
  static jsonID(e, t) {
    if (e in aa)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return aa[e] = t, t.prototype.jsonID = e, t;
  }
}
class wt {
  /**
  @internal
  */
  constructor(e, t) {
    this.doc = e, this.failed = t;
  }
  /**
  Create a successful step result.
  */
  static ok(e) {
    return new wt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new wt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, i, r) {
    try {
      return wt.ok(e.replace(t, i, r));
    } catch (s) {
      if (s instanceof ks)
        return wt.fail(s.message);
      throw s;
    }
  }
}
function Ja(n, e, t) {
  let i = [];
  for (let r = 0; r < n.childCount; r++) {
    let s = n.child(r);
    s.content.size && (s = s.copy(Ja(s.content, e, s))), s.isInline && (s = e(s, t, r)), i.push(s);
  }
  return N.fromArray(i);
}
class di extends Tt {
  /**
  Create a mark step.
  */
  constructor(e, t, i) {
    super(), this.from = e, this.to = t, this.mark = i;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), i = e.resolve(this.from), r = i.node(i.sharedDepth(this.to)), s = new V(Ja(t.content, (o, a) => !o.isAtom || !a.type.allowsMarkType(this.mark.type) ? o : o.mark(this.mark.addToSet(o.marks)), r), t.openStart, t.openEnd);
    return wt.fromReplace(e, this.from, this.to, s);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (i, r) => {
      if (i.isInline && i.isAtom) {
        let s = this.mark.addToSet(i.marks);
        if (!Ue.sameSet(s, i.marks)) {
          let o = Math.max(this.from, r), a = Math.min(this.to, r + i.nodeSize);
          ko(ti, o, a, this.mark, t);
          for (let l of i.marks)
            l.isInSet(s) || ko(di, o, a, l, t);
        }
      }
    }), t.length == 1 ? t[0] : new ir(t);
  }
  map(e) {
    let t = e.map(this.from, 1), i = e.map(this.to, -1);
    return t >= i ? null : new di(t, i, this.mark);
  }
  merge(e) {
    return e instanceof di && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new di(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "addMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new di(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Tt.jsonID("addMark", di);
class ti extends Tt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, i) {
    super(), this.from = e, this.to = t, this.mark = i;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), i = new V(Ja(t.content, (r) => r.mark(this.mark.removeFromSet(r.marks)), e), t.openStart, t.openEnd);
    return wt.fromReplace(e, this.from, this.to, i);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (i, r) => {
      i.isInline && i.isAtom && this.mark.isInSet(i.marks) && ko(di, Math.max(this.from, r), Math.min(this.to, r + i.nodeSize), this.mark, t);
    }), t.length == 1 ? t[0] : new ir(t);
  }
  map(e) {
    let t = e.map(this.from, 1), i = e.map(this.to, -1);
    return t >= i ? null : new ti(t, i, this.mark);
  }
  merge(e) {
    return e instanceof ti && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new ti(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "removeMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new ti(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Tt.jsonID("removeMark", ti);
function ko(n, e, t, i, r) {
  let s = r.length ? r[r.length - 1] : null;
  s && s instanceof n && s.to == e && s.mark.eq(i) ? r[r.length - 1] = new n(s.from, t, i) : r.push(new n(e, t, i));
}
class ir extends Tt {
  constructor(e) {
    super(), this.steps = e;
  }
  apply(e) {
    for (let t of this.steps) {
      let i = t.apply(e);
      if (!i.doc)
        return i;
      e = i.doc;
    }
    return new wt(e, null);
  }
  invert(e) {
    return new ir(this.steps.map((t) => t.invert(e)));
  }
  map(e) {
    let t = [];
    for (let i of this.steps) {
      let r = i.map(e);
      r && t.push(r);
    }
    return t.length ? new ir(t) : null;
  }
  toJSON() {
    return { stepType: "markSet", steps: this.steps.map((e) => e.toJSON()) };
  }
  static fromJSON(e, t) {
    if (!Array.isArray(t.steps) || !t.steps.every((i) => i.stepType == "addMark" || i.stepType == "removeMark"))
      throw new RangeError("Invalid JSON for MarkSetStep");
    return new ir(t.steps.map((i) => Tt.fromJSON(e, i)));
  }
}
Tt.jsonID("markSet", ir);
class Ii extends Tt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return wt.fail("No node at mark step's position");
    let i = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return wt.fromReplace(e, this.pos, this.pos + 1, new V(N.from(i), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let i = this.mark.addToSet(t.marks);
      if (i.length == t.marks.length) {
        for (let r = 0; r < t.marks.length; r++)
          if (!t.marks[r].isInSet(i))
            return new Ii(this.pos, t.marks[r]);
        return new Ii(this.pos, this.mark);
      }
    }
    return new ar(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Ii(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new Ii(t.pos, e.markFromJSON(t.mark));
  }
}
Tt.jsonID("addNodeMark", Ii);
class ar extends Tt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return wt.fail("No node at mark step's position");
    let i = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return wt.fromReplace(e, this.pos, this.pos + 1, new V(N.from(i), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Ii(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new ar(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new ar(t.pos, e.markFromJSON(t.mark));
  }
}
Tt.jsonID("removeNodeMark", ar);
class kt extends Tt {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(e, t, i, r = !1) {
    super(), this.from = e, this.to = t, this.slice = i, this.structure = r;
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
    let t = e.mapResult(this.to, -1), i = this.from == this.to && kt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return i.deletedAcross && t.deletedAcross ? null : new kt(i.pos, Math.max(i.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof kt) || e.structure || this.structure)
      return null;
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
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new kt(t.from, t.to, V.fromJSON(e, t.slice), !!t.structure);
  }
}
kt.MAP_BIAS = 1;
Tt.jsonID("replace", kt);
class zt extends Tt {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, t, i, r, s, o, a = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = i, this.gapTo = r, this.slice = s, this.insert = o, this.structure = a;
  }
  apply(e) {
    if (this.structure && (Ta(e, this.from, this.gapFrom) || Ta(e, this.gapTo, this.to)))
      return wt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return wt.fail("Gap is not a flat range");
    let i = this.slice.insertAt(this.insert, t.content);
    return i ? wt.fromReplace(e, this.from, this.to, i) : wt.fail("Content does not fit in gap");
  }
  getMap() {
    return new Sn([
      this.from,
      this.gapFrom - this.from,
      this.insert,
      this.gapTo,
      this.to - this.gapTo,
      this.slice.size - this.insert
    ]);
  }
  invert(e) {
    let t = this.gapTo - this.gapFrom;
    return new zt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), i = e.mapResult(this.to, -1), r = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), s = this.to == this.gapTo ? i.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && i.deletedAcross || r < t.pos || s > i.pos ? null : new zt(t.pos, i.pos, r, s, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = {
      stepType: "replaceAround",
      from: this.from,
      to: this.to,
      gapFrom: this.gapFrom,
      gapTo: this.gapTo,
      insert: this.insert
    };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number" || typeof t.gapFrom != "number" || typeof t.gapTo != "number" || typeof t.insert != "number")
      throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new zt(t.from, t.to, t.gapFrom, t.gapTo, V.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Tt.jsonID("replaceAround", zt);
function Ta(n, e, t) {
  let i = n.resolve(e), r = t - e, s = i.depth;
  for (; r > 0 && s > 0 && i.indexAfter(s) == i.node(s).childCount; )
    s--, r--;
  if (r > 0) {
    let o = i.node(s).maybeChild(i.indexAfter(s));
    for (; r > 0; ) {
      if (!o || o.isLeaf)
        return !0;
      o = o.firstChild, r--;
    }
  }
  return !1;
}
function Kh(n, e, t, i) {
  let r = [];
  n.doc.nodesBetween(e, t, (s, o, a) => {
    if (!s.isInline)
      return;
    let l = s.marks;
    if (!i.isInSet(l) && a.type.allowsMarkType(i.type)) {
      let d = Math.max(o, e), u = Math.min(o + s.nodeSize, t);
      ko(di, d, u, i, r);
    }
  }), r.forEach((s) => n.step(s));
}
function Hh(n, e, t, i) {
  let r = [], s = 0;
  n.doc.nodesBetween(e, t, (o, a) => {
    if (!o.isInline || !o.isAtom)
      return;
    s++;
    let l = null;
    if (i instanceof _o) {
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
  }), r.forEach((o) => n.step(new ti(o.from, o.to, o.style)));
}
function $a(n, e, t, i = t.contentMatch, r = !0) {
  let s = n.doc.nodeAt(e), o = [], a = e + 1;
  for (let l = 0; l < s.childCount; l++) {
    let d = s.child(l), u = a + d.nodeSize, f = i.matchType(d.type);
    if (!f)
      o.push(new kt(a, u, V.empty));
    else {
      i = f;
      for (let h = 0; h < d.marks.length; h++)
        t.allowsMarkType(d.marks[h].type) || n.step(new ti(a, u, d.marks[h]));
      if (r && d.isText && t.whitespace != "pre") {
        let h, p = /\r?\n|\r/g, m;
        for (; h = p.exec(d.text); )
          m || (m = new V(N.from(t.schema.text(" ", t.allowedMarks(d.marks))), 0, 0)), o.push(new kt(a + h.index, a + h.index + h[0].length, m));
      }
    }
    a = u;
  }
  if (!i.validEnd) {
    let l = i.fillBefore(N.empty, !0);
    n.replace(a, a, new V(l, 0, 0));
  }
  for (let l = o.length - 1; l >= 0; l--)
    n.step(o[l]);
}
function Jh(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function jr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let i = n.depth, r = 0, s = 0; ; --i) {
    let o = n.$from.node(i), a = n.$from.index(i) + r, l = n.$to.indexAfter(i) - s;
    if (i < n.depth && o.canReplace(a, l, t))
      return i;
    if (i == 0 || o.type.spec.isolating || !Jh(o, a, l))
      break;
    a && (r = 1), l < o.childCount && (s = 1);
  }
  return null;
}
function $h(n, e, t) {
  let { $from: i, $to: r, depth: s } = e, o = i.before(s + 1), a = r.after(s + 1), l = o, d = a, u = N.empty, f = 0;
  for (let m = s, y = !1; m > t; m--)
    y || i.index(m) > 0 ? (y = !0, u = N.from(i.node(m).copy(u)), f++) : l--;
  let h = N.empty, p = 0;
  for (let m = s, y = !1; m > t; m--)
    y || r.after(m + 1) < r.end(m) ? (y = !0, h = N.from(r.node(m).copy(h)), p++) : d++;
  n.step(new zt(l, d, o, a, new V(u.append(h), f, p), u.size - f, !0));
}
function Ya(n, e, t = null, i = n) {
  let r = Yh(n, e), s = r && Gh(i, e);
  return s ? r.map(Zl).concat({ type: e, attrs: t }).concat(s.map(Zl)) : null;
}
function Zl(n) {
  return { type: n, attrs: null };
}
function Yh(n, e) {
  let { parent: t, startIndex: i, endIndex: r } = n, s = t.contentMatchAt(i).findWrapping(e);
  if (!s)
    return null;
  let o = s.length ? s[0] : e;
  return t.canReplaceWith(i, r, o) ? s : null;
}
function Gh(n, e) {
  let { parent: t, startIndex: i, endIndex: r } = n, s = t.child(i), o = e.contentMatch.findWrapping(s.type);
  if (!o)
    return null;
  let l = (o.length ? o[o.length - 1] : e).contentMatch;
  for (let d = i; l && d < r; d++)
    l = l.matchType(t.child(d).type);
  return !l || !l.validEnd ? null : o;
}
function Xh(n, e, t) {
  let i = N.empty;
  for (let o = t.length - 1; o >= 0; o--) {
    if (i.size) {
      let a = t[o].type.contentMatch.matchFragment(i);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    i = N.from(t[o].type.create(t[o].attrs, i));
  }
  let r = e.start, s = e.end;
  n.step(new zt(r, s, r, s, new V(i, 0, 0), t.length, !0));
}
function Qh(n, e, t, i, r) {
  if (!i.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let s = n.steps.length;
  n.doc.nodesBetween(e, t, (o, a) => {
    let l = typeof r == "function" ? r(o) : r;
    if (o.isTextblock && !o.hasMarkup(i, l) && Zh(n.doc, n.mapping.slice(s).map(a), i)) {
      let d = null;
      if (i.schema.linebreakReplacement) {
        let p = i.whitespace == "pre", m = !!i.contentMatch.matchType(i.schema.linebreakReplacement);
        p && !m ? d = !1 : !p && m && (d = !0);
      }
      d === !1 && Pd(n, o, a, s), $a(n, n.mapping.slice(s).map(a, 1), i, void 0, d === null);
      let u = n.mapping.slice(s), f = u.map(a, 1), h = u.map(a + o.nodeSize, 1);
      return n.step(new zt(f, h, f + 1, h - 1, new V(N.from(i.create(l, null, o.marks)), 0, 0), 1, !0)), d === !0 && Rd(n, o, a, s), !1;
    }
  });
}
function Rd(n, e, t, i) {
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
function Pd(n, e, t, i) {
  e.forEach((r, s) => {
    if (r.type == r.type.schema.linebreakReplacement) {
      let o = n.mapping.slice(i).map(t + 1 + s);
      n.replaceWith(o, o + 1, e.type.schema.text(`
`));
    }
  });
}
function Zh(n, e, t) {
  let i = n.resolve(e), r = i.index();
  return i.parent.canReplaceWith(r, r + 1, t);
}
function ep(n, e, t, i, r) {
  let s = n.doc.nodeAt(e);
  if (!s)
    throw new RangeError("No node at given position");
  t || (t = s.type);
  let o = t.create(i, null, r || s.marks);
  if (s.isLeaf)
    return n.replaceWith(e, e + s.nodeSize, o);
  if (!t.validContent(s.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new zt(e, e + s.nodeSize, e + 1, e + s.nodeSize - 1, new V(N.from(o), 0, 0), 1, !0));
}
function pi(n, e, t = 1, i) {
  let r = n.resolve(e), s = r.depth - t, o = i && i[i.length - 1] || r.parent;
  if (s < 0 || r.parent.type.spec.isolating || !r.parent.canReplace(r.index(), r.parent.childCount) || !o.type.validContent(r.parent.content.cutByIndex(r.index(), r.parent.childCount)))
    return !1;
  for (let d = r.depth - 1, u = t - 2; d > s; d--, u--) {
    let f = r.node(d), h = r.index(d);
    if (f.type.spec.isolating)
      return !1;
    let p = f.content.cutByIndex(h, f.childCount), m = i && i[u + 1];
    m && (p = p.replaceChild(0, m.type.create(m.attrs)));
    let y = i && i[u] || f;
    if (!f.canReplace(h + 1, f.childCount) || !y.type.validContent(p))
      return !1;
  }
  let a = r.indexAfter(s), l = i && i[0];
  return r.node(s).canReplaceWith(a, a, l ? l.type : r.node(s + 1).type);
}
function tp(n, e, t = 1, i) {
  let r = n.doc.resolve(e), s = N.empty, o = N.empty;
  for (let a = r.depth, l = r.depth - t, d = t - 1; a > l; a--, d--) {
    s = N.from(r.node(a).copy(s));
    let u = i && i[d];
    o = N.from(u ? u.type.create(u.attrs, o) : r.node(a).copy(o));
  }
  n.step(new kt(e, e, new V(s.append(o), t, t), !0));
}
function Vi(n, e) {
  let t = n.resolve(e), i = t.index();
  return zd(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(i, i + 1);
}
function np(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: i } = n.type.schema;
  for (let r = 0; r < e.childCount; r++) {
    let s = e.child(r), o = s.type == i ? n.type.schema.nodes.text : s.type;
    if (t = t.matchType(o), !t || !n.type.allowsMarks(s.marks))
      return !1;
  }
  return t.validEnd;
}
function zd(n, e) {
  return !!(n && e && !n.isLeaf && np(n, e));
}
function Io(n, e, t = -1) {
  let i = n.resolve(e);
  for (let r = i.depth; ; r--) {
    let s, o, a = i.index(r);
    if (r == i.depth ? (s = i.nodeBefore, o = i.nodeAfter) : t > 0 ? (s = i.node(r + 1), a++, o = i.node(r).maybeChild(a)) : (s = i.node(r).maybeChild(a - 1), o = i.node(r + 1)), s && !s.isTextblock && zd(s, o) && i.node(r).canReplace(a, a + 1))
      return e;
    if (r == 0)
      break;
    e = t < 0 ? i.before(r) : i.after(r);
  }
}
function ip(n, e, t) {
  let i = null, { linebreakReplacement: r } = n.doc.type.schema, s = n.doc.resolve(e - t), o = s.node().type;
  if (r && o.inlineContent) {
    let u = o.whitespace == "pre", f = !!o.contentMatch.matchType(r);
    u && !f ? i = !1 : !u && f && (i = !0);
  }
  let a = n.steps.length;
  if (i === !1) {
    let u = n.doc.resolve(e + t);
    Pd(n, u.node(), u.before(), a);
  }
  o.inlineContent && $a(n, e + t - 1, o, s.node().contentMatchAt(s.index()), i == null);
  let l = n.mapping.slice(a), d = l.map(e - t);
  if (n.step(new kt(d, l.map(e + t, -1), V.empty, !0)), i === !0) {
    let u = n.doc.resolve(d);
    Rd(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function rp(n, e, t) {
  let i = n.resolve(e);
  if (i.parent.canReplaceWith(i.index(), i.index(), t))
    return e;
  if (i.parentOffset == 0)
    for (let r = i.depth - 1; r >= 0; r--) {
      let s = i.index(r);
      if (i.node(r).canReplaceWith(s, s, t))
        return i.before(r + 1);
      if (s > 0)
        return null;
    }
  if (i.parentOffset == i.parent.content.size)
    for (let r = i.depth - 1; r >= 0; r--) {
      let s = i.indexAfter(r);
      if (i.node(r).canReplaceWith(s, s, t))
        return i.after(r + 1);
      if (s < i.node(r).childCount)
        return null;
    }
  return null;
}
function sp(n, e, t) {
  let i = n.resolve(e);
  if (!t.content.size)
    return e;
  let r = t.content;
  for (let s = 0; s < t.openStart; s++)
    r = r.firstChild.content;
  for (let s = 1; s <= (t.openStart == 0 && t.size ? 2 : 1); s++)
    for (let o = i.depth; o >= 0; o--) {
      let a = o == i.depth ? 0 : i.pos <= (i.start(o + 1) + i.end(o + 1)) / 2 ? -1 : 1, l = i.index(o) + (a > 0 ? 1 : 0), d = i.node(o), u = !1;
      if (s == 1)
        u = d.canReplace(l, l, r);
      else {
        let f = d.contentMatchAt(l).findWrapping(r.firstChild.type);
        u = f && d.canReplaceWith(l, l, f[0]);
      }
      if (u)
        return a == 0 ? i.pos : a < 0 ? i.before(o + 1) : i.after(o + 1);
    }
  return null;
}
function Ro(n, e, t = e, i = V.empty) {
  if (e == t && !i.size)
    return null;
  let r = n.resolve(e), s = n.resolve(t);
  return Bd(r, s, i) ? new kt(e, t, i) : new op(r, s, i).fit();
}
function Bd(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class op {
  constructor(e, t, i) {
    this.$from = e, this.$to = t, this.unplaced = i, this.frontier = [], this.placed = N.empty;
    for (let r = 0; r <= e.depth; r++) {
      let s = e.node(r);
      this.frontier.push({
        type: s.type,
        match: s.contentMatchAt(e.indexAfter(r))
      });
    }
    for (let r = e.depth; r > 0; r--)
      this.placed = N.from(e.node(r).copy(this.placed));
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
    if (!r)
      return null;
    let s = this.placed, o = i.depth, a = r.depth;
    for (; o && a && s.childCount == 1; )
      s = s.firstChild.content, o--, a--;
    let l = new V(s, o, a);
    return e > -1 ? new zt(i.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || i.pos != this.$to.pos ? new kt(i.pos, r.pos, l) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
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
        i ? (s = ec(this.unplaced.content, i - 1).firstChild, r = s.content) : r = this.unplaced.content;
        let o = r.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: d } = this.frontier[a], u, f = null;
          if (t == 1 && (o ? d.matchType(o.type) || (f = d.fillBefore(N.from(o), !1)) : s && l.compatibleContent(s.type)))
            return { sliceDepth: i, frontierDepth: a, parent: s, inject: f };
          if (t == 2 && o && (u = d.findWrapping(o.type)))
            return { sliceDepth: i, frontierDepth: a, parent: s, wrap: u };
          if (s && d.matchType(s.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: i } = this.unplaced;
    return tc(e, -1) <= t ? !1 : (this.unplaced.size > 1 && tc(e, 1) > i && i++, this.unplaced = new V(e, t + 1, i), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: i } = this.unplaced, r = ec(e, t);
    if (r.childCount <= 1 && t > 0) {
      let s = e.size - t <= t + r.size;
      this.unplaced = new V(ls(e, t - 1, 1), t - 1, s ? t - 1 : i);
    } else
      this.unplaced = new V(ls(e, t, 1), t, i);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: i, inject: r, wrap: s }) {
    for (; this.depth > t; )
      this.closeFrontierNode();
    if (s)
      for (let y = 0; y < s.length; y++)
        this.openFrontierNode(s[y]);
    let o = this.unplaced, a = i ? i.content : o.content, l = o.openStart - e, d = 0, u = [], { match: f, type: h } = this.frontier[t];
    if (r) {
      for (let y = 0; y < r.childCount; y++)
        u.push(r.child(y));
      f = f.matchFragment(r);
    }
    let p = a.size + e - (o.content.size - o.openEnd);
    for (; d < a.childCount; ) {
      let y = a.child(d), k = f.matchType(y.type);
      if (!k)
        break;
      d++, (d > 1 || l == 0 || y.content.size) && (f = k, u.push(Ld(y.mark(h.allowedMarks(y.marks)), d == 1 ? l : 0, d == a.childCount ? p : -1)));
    }
    let m = d == a.childCount;
    m || (p = -1), this.placed = cs(this.placed, t, N.from(u)), this.frontier[t].match = f, m && p < 0 && i && i.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let y = 0, k = a; y < p; y++) {
      let w = k.lastChild;
      this.frontier.push({ type: w.type, match: w.contentMatchAt(w.childCount) }), k = w.content;
    }
    this.unplaced = m ? e == 0 ? V.empty : new V(ls(o.content, e - 1, 1), e - 1, p < 0 ? o.openEnd : e - 1) : new V(ls(o.content, e, d), o.openStart, o.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !la(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: i } = this.$to, r = this.$to.after(i);
    for (; i > 1 && r == this.$to.end(--i); )
      ++r;
    return r;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: i, type: r } = this.frontier[t], s = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), o = la(e, t, r, i, s);
      if (o) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: d } = this.frontier[a], u = la(e, a, d, l, !0);
          if (!u || u.childCount)
            continue e;
        }
        return { depth: t, fit: o, move: s ? e.doc.resolve(e.after(t + 1)) : e };
      }
    }
  }
  close(e) {
    let t = this.findCloseLevel(e);
    if (!t)
      return null;
    for (; this.depth > t.depth; )
      this.closeFrontierNode();
    t.fit.childCount && (this.placed = cs(this.placed, t.depth, t.fit)), e = t.move;
    for (let i = t.depth + 1; i <= e.depth; i++) {
      let r = e.node(i), s = r.type.contentMatch.fillBefore(r.content, !0, e.index(i));
      this.openFrontierNode(r.type, r.attrs, s);
    }
    return e;
  }
  openFrontierNode(e, t = null, i) {
    let r = this.frontier[this.depth];
    r.match = r.match.matchType(e), this.placed = cs(this.placed, this.depth, N.from(e.create(t, i))), this.frontier.push({ type: e, match: e.contentMatch });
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
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function Ld(n, e, t) {
  if (e <= 0)
    return n;
  let i = n.content;
  return e > 1 && (i = i.replaceChild(0, Ld(i.firstChild, e - 1, i.childCount == 1 ? t - 1 : 0))), e > 0 && (i = n.type.contentMatch.fillBefore(i).append(i), t <= 0 && (i = i.append(n.type.contentMatch.matchFragment(i).fillBefore(N.empty, !0)))), n.copy(i);
}
function la(n, e, t, i, r) {
  let s = n.node(e), o = r ? n.indexAfter(e) : n.index(e);
  if (o == s.childCount && !t.compatibleContent(s.type))
    return null;
  let a = i.fillBefore(s.content, !0, o);
  return a && !ap(t, s.content, o) ? a : null;
}
function ap(n, e, t) {
  for (let i = t; i < e.childCount; i++)
    if (!n.allowsMarks(e.child(i).marks))
      return !0;
  return !1;
}
function lp(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function tc(n, e) {
  for (let t = 0; ; t++) {
    let i = e < 0 ? n.firstChild : n.lastChild;
    if (!i || i.isAtom)
      return t;
    n = i.content;
  }
}
function cp(n, e, t, i) {
  if (!i.size)
    return n.deleteRange(e, t);
  let r = n.doc.resolve(e), s = n.doc.resolve(t);
  if (Bd(r, s, i))
    return n.step(new kt(e, t, i));
  let o = Vd(r, s);
  o[o.length - 1] == 0 && o.pop();
  let a = -(r.depth + 1);
  o.unshift(a);
  for (let h = r.depth, p = r.pos - 1; h > 0; h--, p--) {
    let m = r.node(h).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    o.indexOf(h) > -1 ? a = h : r.before(h) == p && o.splice(1, 0, -h);
  }
  let l = o.indexOf(a), d = [], u = i.openStart;
  for (let h = i.content, p = 0; ; p++) {
    let m = h.firstChild;
    if (d.push(m), p == i.openStart)
      break;
    h = m.content;
  }
  for (let h = u - 1; h >= 0; h--) {
    let p = d[h], m = lp(p.type);
    if (m && !p.sameMarkup(r.node(Math.abs(a) - 1)))
      u = h;
    else if (m || !p.type.isTextblock)
      break;
  }
  for (let h = i.openStart; h >= 0; h--) {
    let p = (h + u + 1) % (i.openStart + 1), m = d[p];
    if (m)
      for (let y = 0; y < o.length; y++) {
        let k = o[(y + l) % o.length], w = !0;
        k < 0 && (w = !1, k = -k);
        let P = r.node(k - 1), z = r.index(k - 1);
        if (P.canReplaceWith(z, z, m.type, m.marks))
          return n.replace(r.before(k), w ? s.after(k) : t, new V(Fd(i.content, 0, i.openStart, p), p, i.openEnd));
      }
  }
  let f = n.steps.length;
  for (let h = o.length - 1; h >= 0 && (n.replace(e, t, i), !(n.steps.length > f)); h--) {
    let p = o[h];
    p < 0 || (e = r.before(p), t = s.after(p));
  }
}
function Fd(n, e, t, i, r) {
  if (e < t) {
    let s = n.firstChild;
    n = n.replaceChild(0, s.copy(Fd(s.content, e + 1, t, i, s)));
  }
  if (e > i) {
    let s = r.contentMatchAt(0), o = s.fillBefore(n).append(n);
    n = o.append(s.matchFragment(o).fillBefore(N.empty, !0));
  }
  return n;
}
function dp(n, e, t, i) {
  if (!i.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let r = rp(n.doc, e, i.type);
    r != null && (e = t = r);
  }
  n.replaceRange(e, t, new V(N.from(i), 0, 0));
}
function up(n, e, t) {
  let i = n.doc.resolve(e), r = n.doc.resolve(t);
  if (i.parent.isTextblock && r.parent.isTextblock && i.start() != r.start() && i.parentOffset == 0 && r.parentOffset == 0) {
    let o = i.sharedDepth(t), a = !1;
    for (let l = i.depth; l > o; l--)
      i.node(l).type.spec.isolating && (a = !0);
    for (let l = r.depth; l > o; l--)
      r.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = i.depth; l > 0 && e == i.start(l); l--)
        e = i.before(l);
      for (let l = r.depth; l > 0 && t == r.start(l); l--)
        t = r.before(l);
      i = n.doc.resolve(e), r = n.doc.resolve(t);
    }
  }
  let s = Vd(i, r);
  for (let o = 0; o < s.length; o++) {
    let a = s[o], l = o == s.length - 1;
    if (l && a == 0 || i.node(a).type.contentMatch.validEnd)
      return n.delete(i.start(a), r.end(a));
    if (a > 0 && (l || i.node(a - 1).canReplace(i.index(a - 1), r.indexAfter(a - 1))))
      return n.delete(i.before(a), r.after(a));
  }
  for (let o = 1; o <= i.depth && o <= r.depth; o++)
    if (e - i.start(o) == i.depth - o && t > i.end(o) && r.end(o) - t != r.depth - o && i.start(o - 1) == r.start(o - 1) && i.node(o - 1).canReplace(i.index(o - 1), r.index(o - 1)))
      return n.delete(i.before(o), t);
  n.delete(e, t);
}
function Vd(n, e) {
  let t = [], i = Math.min(n.depth, e.depth);
  for (let r = i; r >= 0; r--) {
    let s = n.start(r);
    if (s < n.pos - (n.depth - r) || e.end(r) > e.pos + (e.depth - r) || n.node(r).type.spec.isolating || e.node(r).type.spec.isolating)
      break;
    (s == e.start(r) || r == n.depth && r == e.depth && n.parent.inlineContent && e.parent.inlineContent && r && e.start(r - 1) == s - 1) && t.push(r);
  }
  return t;
}
class Ar extends Tt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, i) {
    super(), this.pos = e, this.attr = t, this.value = i;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return wt.fail("No node at attribute step's position");
    let i = /* @__PURE__ */ Object.create(null);
    for (let s in t.attrs)
      i[s] = t.attrs[s];
    i[this.attr] = this.value;
    let r = t.type.create(i, null, t.marks);
    return wt.fromReplace(e, this.pos, this.pos + 1, new V(N.from(r), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Sn.empty;
  }
  invert(e) {
    return new Ar(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Ar(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Ar(t.pos, t.attr, t.value);
  }
}
Tt.jsonID("attr", Ar);
class Cs extends Tt {
  /**
  Construct an attribute step.
  */
  constructor(e, t) {
    super(), this.attr = e, this.value = t;
  }
  apply(e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let r in e.attrs)
      t[r] = e.attrs[r];
    t[this.attr] = this.value;
    let i = e.type.create(t, e.content, e.marks);
    return wt.ok(i);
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
    if (typeof t.attr != "string")
      throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new Cs(t.attr, t.value);
  }
}
Tt.jsonID("docAttr", Cs);
let _r = class extends Error {
};
_r = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
_r.prototype = Object.create(Error.prototype);
_r.prototype.constructor = _r;
_r.prototype.name = "TransformError";
class jd {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Ss();
  }
  /**
  The starting document.
  */
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  /**
  Apply a new step in this transform, saving the result. Throws an
  error when the step fails.
  */
  step(e) {
    let t = this.maybeStep(e);
    if (t.failed)
      throw new _r(t.failed);
    return this;
  }
  /**
  Try to apply a step in this transformation, ignoring it if it
  fails. Returns the step result.
  */
  maybeStep(e) {
    let t = e.apply(this.doc);
    return t.failed || this.addStep(e, t.doc), t;
  }
  /**
  True when the document has been changed (when there are any
  steps).
  */
  get docChanged() {
    return this.steps.length > 0;
  }
  /**
  Return a single range, in post-transform document positions,
  that covers all content changed by this transform. Returns null
  if no replacements are made. Note that this will ignore changes
  that add/remove marks without replacing the underlying content.
  */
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
  /**
  @internal
  */
  addStep(e, t) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
  }
  /**
  Replace the part of the document between `from` and `to` with the
  given `slice`.
  */
  replace(e, t = e, i = V.empty) {
    let r = Ro(this.doc, e, t, i);
    return r && this.step(r), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, i) {
    return this.replace(e, t, new V(N.from(i), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, V.empty);
  }
  /**
  Insert the given content at the given position.
  */
  insert(e, t) {
    return this.replaceWith(e, e, t);
  }
  /**
  Replace a range of the document with a given slice, using
  `from`, `to`, and the slice's
  [`openStart`](https://prosemirror.net/docs/ref/#model.Slice.openStart) property as hints, rather
  than fixed start and end points. This method may grow the
  replaced area or close open nodes in the slice in order to get a
  fit that is more in line with WYSIWYG expectations, by dropping
  fully covered parent nodes of the replaced region when they are
  marked [non-defining as
  context](https://prosemirror.net/docs/ref/#model.NodeSpec.definingAsContext), or including an
  open parent node from the slice that _is_ marked as [defining
  its content](https://prosemirror.net/docs/ref/#model.NodeSpec.definingForContent).
  
  This is the method, for example, to handle paste. The similar
  [`replace`](https://prosemirror.net/docs/ref/#transform.Transform.replace) method is a more
  primitive tool which will _not_ move the start and end of its given
  range, and is useful in situations where you need more precise
  control over what happens.
  */
  replaceRange(e, t, i) {
    return cp(this, e, t, i), this;
  }
  /**
  Replace the given range with a node, but use `from` and `to` as
  hints, rather than precise positions. When from and to are the same
  and are at the start or end of a parent node in which the given
  node doesn't fit, this method may _move_ them out towards a parent
  that does allow the given node to be placed. When the given range
  completely covers a parent node, this method may completely replace
  that parent node.
  */
  replaceRangeWith(e, t, i) {
    return dp(this, e, t, i), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return up(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return $h(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return ip(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Xh(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, i, r = null) {
    return Qh(this, e, t, i, r), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, i = null, r) {
    return ep(this, e, t, i, r), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, i) {
    return this.step(new Ar(e, t, i)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new Cs(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Ii(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let i = this.doc.nodeAt(e);
    if (!i)
      throw new RangeError("No node at position " + e);
    if (t instanceof Ue)
      t.isInSet(i.marks) && this.step(new ar(e, t));
    else {
      let r = i.marks, s, o = [];
      for (; s = t.isInSet(r); )
        o.push(new ar(e, s)), r = s.removeFromSet(r);
      for (let a = o.length - 1; a >= 0; a--)
        this.step(o[a]);
    }
    return this;
  }
  /**
  Split the node at the given position, and optionally, if `depth` is
  greater than one, any number of nodes above that. By default, the
  parts split off will inherit the node type of the original node.
  This can be changed by passing an array of types and attributes to
  use after the split (with the outermost nodes coming first).
  */
  split(e, t = 1, i) {
    return tp(this, e, t, i), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, i) {
    return Kh(this, e, t, i), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, i) {
    return Hh(this, e, t, i), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, i) {
    return $a(this, e, t, i), this;
  }
}
const ca = /* @__PURE__ */ Object.create(null);
class Se {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, i) {
    this.$anchor = e, this.$head = t, this.ranges = i || [new fp(e.min(t), e.max(t))];
  }
  /**
  The selection's anchor, as an unresolved position.
  */
  get anchor() {
    return this.$anchor.pos;
  }
  /**
  The selection's head.
  */
  get head() {
    return this.$head.pos;
  }
  /**
  The lower bound of the selection's main range.
  */
  get from() {
    return this.$from.pos;
  }
  /**
  The upper bound of the selection's main range.
  */
  get to() {
    return this.$to.pos;
  }
  /**
  The resolved lower  bound of the selection's main range.
  */
  get $from() {
    return this.ranges[0].$from;
  }
  /**
  The resolved upper bound of the selection's main range.
  */
  get $to() {
    return this.ranges[0].$to;
  }
  /**
  Indicates whether the selection contains any content.
  */
  get empty() {
    let e = this.ranges;
    for (let t = 0; t < e.length; t++)
      if (e[t].$from.pos != e[t].$to.pos)
        return !1;
    return !0;
  }
  /**
  Get the content of this selection as a slice.
  */
  content() {
    return this.$from.doc.slice(this.from, this.to, !0);
  }
  /**
  Replace the selection with a slice or, if no slice is given,
  delete the selection. Will append to the given transaction.
  */
  replace(e, t = V.empty) {
    let i = t.content.lastChild, r = null;
    for (let a = 0; a < t.openEnd; a++)
      r = i, i = i.lastChild;
    let s = e.steps.length, o = this.ranges;
    for (let a = 0; a < o.length; a++) {
      let { $from: l, $to: d } = o[a], u = e.mapping.slice(s);
      e.replaceRange(u.map(l.pos), u.map(d.pos), a ? V.empty : t), a == 0 && rc(e, s, (i ? i.isInline : r && r.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let i = e.steps.length, r = this.ranges;
    for (let s = 0; s < r.length; s++) {
      let { $from: o, $to: a } = r[s], l = e.mapping.slice(i), d = l.map(o.pos), u = l.map(a.pos);
      s ? e.deleteRange(d, u) : (e.replaceRangeWith(d, u, t), rc(e, i, t.isInline ? -1 : 1));
    }
  }
  /**
  Find a valid cursor or leaf node selection starting at the given
  position and searching back if `dir` is negative, and forward if
  positive. When `textOnly` is true, only consider cursor
  selections. Will return null when no valid selection position is
  found.
  */
  static findFrom(e, t, i = !1) {
    let r = e.parent.inlineContent ? new oe(e) : Er(e.node(0), e.parent, e.pos, e.index(), t, i);
    if (r)
      return r;
    for (let s = e.depth - 1; s >= 0; s--) {
      let o = t < 0 ? Er(e.node(0), e.node(s), e.before(s + 1), e.index(s), t, i) : Er(e.node(0), e.node(s), e.after(s + 1), e.index(s) + 1, t, i);
      if (o)
        return o;
    }
    return null;
  }
  /**
  Find a valid cursor or leaf node selection near the given
  position. Searches forward first by default, but if `bias` is
  negative, it will search backwards first.
  */
  static near(e, t = 1) {
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Cn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Er(e, e, 0, 0, 1) || new Cn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Er(e, e, e.content.size, e.childCount, -1) || new Cn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let i = ca[t.type];
    if (!i)
      throw new RangeError(`No selection type ${t.type} defined`);
    return i.fromJSON(e, t);
  }
  /**
  To be able to deserialize selections from JSON, custom selection
  classes must register themselves with an ID string, so that they
  can be disambiguated. Try to pick something that's unlikely to
  clash with classes from other modules.
  */
  static jsonID(e, t) {
    if (e in ca)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return ca[e] = t, t.prototype.jsonID = e, t;
  }
  /**
  Get a [bookmark](https://prosemirror.net/docs/ref/#state.SelectionBookmark) for this selection,
  which is a value that can be mapped without having access to a
  current document, and later resolved to a real selection for a
  given document again. (This is used mostly by the history to
  track and restore old selections.) The default implementation of
  this method just converts the selection to a text selection and
  returns the bookmark for that.
  */
  getBookmark() {
    return oe.between(this.$anchor, this.$head).getBookmark();
  }
}
Se.prototype.visible = !0;
class fp {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let nc = !1;
function ic(n) {
  !nc && !n.parent.inlineContent && (nc = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class oe extends Se {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    ic(e), ic(t), super(e, t);
  }
  /**
  Returns a resolved position if this is a cursor selection (an
  empty text selection), and null otherwise.
  */
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, t) {
    let i = e.resolve(t.map(this.head));
    if (!i.parent.inlineContent)
      return Se.near(i);
    let r = e.resolve(t.map(this.anchor));
    return new oe(r.parent.inlineContent ? r : i, i);
  }
  replace(e, t = V.empty) {
    if (super.replace(e, t), t == V.empty) {
      let i = this.$from.marksAcross(this.$to);
      i && e.ensureMarks(i);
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
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number" || typeof t.head != "number")
      throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new oe(e.resolve(t.anchor), e.resolve(t.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(e, t, i = t) {
    let r = e.resolve(t);
    return new this(r, i == t ? r : e.resolve(i));
  }
  /**
  Return a text selection that spans the given positions or, if
  they aren't text positions, find a text selection near them.
  `bias` determines whether the method searches forward (default)
  or backwards (negative number) first. Will fall back to calling
  [`Selection.near`](https://prosemirror.net/docs/ref/#state.Selection^near) when the document
  doesn't contain a valid text position.
  */
  static between(e, t, i) {
    let r = e.pos - t.pos;
    if ((!i || r) && (i = r >= 0 ? 1 : -1), !t.parent.inlineContent) {
      let s = Se.findFrom(t, i, !0) || Se.findFrom(t, -i, !0);
      if (s)
        t = s.$head;
      else
        return Se.near(t, i);
    }
    return e.parent.inlineContent || (r == 0 ? e = t : (e = (Se.findFrom(e, -i, !0) || Se.findFrom(e, i, !0)).$anchor, e.pos < t.pos != r < 0 && (e = t))), new oe(e, t);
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
class ie extends Se {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor(e) {
    let t = e.nodeAfter, i = e.node(0).resolve(e.pos + t.nodeSize);
    super(e, i), this.node = t;
  }
  map(e, t) {
    let { deleted: i, pos: r } = t.mapResult(this.anchor), s = e.resolve(r);
    return i ? Se.near(s) : new ie(s);
  }
  content() {
    return new V(N.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ie && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Ga(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new ie(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new ie(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
ie.prototype.visible = !1;
Se.jsonID("node", ie);
class Ga {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: i } = e.mapResult(this.anchor);
    return t ? new Po(i, i) : new Ga(i);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), i = t.nodeAfter;
    return i && ie.isSelectable(i) ? new ie(t) : Se.near(t);
  }
}
class Cn extends Se {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = V.empty) {
    if (t == V.empty) {
      e.delete(0, e.doc.content.size);
      let i = Se.atStart(e.doc);
      i.eq(e.selection) || e.setSelection(i);
    } else
      super.replace(e, t);
  }
  toJSON() {
    return { type: "all" };
  }
  /**
  @internal
  */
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
const hp = {
  map() {
    return this;
  },
  resolve(n) {
    return new Cn(n);
  }
};
function Er(n, e, t, i, r, s = !1) {
  if (e.inlineContent)
    return oe.create(n, t);
  for (let o = i - (r > 0 ? 0 : 1); r > 0 ? o < e.childCount : o >= 0; o += r) {
    let a = e.child(o);
    if (a.isAtom) {
      if (!s && ie.isSelectable(a))
        return ie.create(n, t - (r < 0 ? a.nodeSize : 0));
    } else {
      let l = Er(n, a, t + r, r < 0 ? a.childCount : 0, r, s);
      if (l)
        return l;
    }
    t += a.nodeSize * r;
  }
  return null;
}
function rc(n, e, t) {
  let i = n.steps.length - 1;
  if (i < e)
    return;
  let r = n.steps[i];
  if (!(r instanceof kt || r instanceof zt))
    return;
  let s = n.mapping.maps[i], o;
  s.forEach((a, l, d, u) => {
    o == null && (o = u);
  }), n.setSelection(Se.near(n.doc.resolve(o), t));
}
const sc = 1, to = 2, oc = 4;
class pp extends jd {
  /**
  @internal
  */
  constructor(e) {
    super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
  }
  /**
  The transaction's current selection. This defaults to the editor
  selection [mapped](https://prosemirror.net/docs/ref/#state.Selection.map) through the steps in the
  transaction, but can be overwritten with
  [`setSelection`](https://prosemirror.net/docs/ref/#state.Transaction.setSelection).
  */
  get selection() {
    return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
  }
  /**
  Update the transaction's current selection. Will determine the
  selection that the editor gets when the transaction is applied.
  */
  setSelection(e) {
    if (e.$from.doc != this.doc)
      throw new RangeError("Selection passed to setSelection must point at the current document");
    return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | sc) & ~to, this.storedMarks = null, this;
  }
  /**
  Whether the selection was explicitly updated by this transaction.
  */
  get selectionSet() {
    return (this.updated & sc) > 0;
  }
  /**
  Set the current stored marks.
  */
  setStoredMarks(e) {
    return this.storedMarks = e, this.updated |= to, this;
  }
  /**
  Make sure the current stored marks or, if that is null, the marks
  at the selection, match the given set of marks. Does nothing if
  this is already the case.
  */
  ensureMarks(e) {
    return Ue.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
  }
  /**
  Add a mark to the set of stored marks.
  */
  addStoredMark(e) {
    return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Remove a mark or mark type from the set of stored marks.
  */
  removeStoredMark(e) {
    return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Whether the stored marks were explicitly set for this transaction.
  */
  get storedMarksSet() {
    return (this.updated & to) > 0;
  }
  /**
  @internal
  */
  addStep(e, t) {
    super.addStep(e, t), this.updated = this.updated & ~to, this.storedMarks = null;
  }
  /**
  Update the timestamp for the transaction.
  */
  setTime(e) {
    return this.time = e, this;
  }
  /**
  Replace the current selection with the given slice.
  */
  replaceSelection(e) {
    return this.selection.replace(this, e), this;
  }
  /**
  Replace the selection with the given node. When `inheritMarks` is
  true and the content is inline, it inherits the marks from the
  place where it is inserted.
  */
  replaceSelectionWith(e, t = !0) {
    let i = this.selection;
    return t && (e = e.mark(this.storedMarks || (i.empty ? i.$from.marks() : i.$from.marksAcross(i.$to) || Ue.none))), i.replaceWith(this, e), this;
  }
  /**
  Delete the selection.
  */
  deleteSelection() {
    return this.selection.replace(this), this;
  }
  /**
  Replace the given range, or the selection if no range is given,
  with a text node containing the given string.
  */
  insertText(e, t, i) {
    let r = this.doc.type.schema;
    if (t == null)
      return e ? this.replaceSelectionWith(r.text(e), !0) : this.deleteSelection();
    {
      if (i == null && (i = t), !e)
        return this.deleteRange(t, i);
      let s = this.storedMarks;
      if (!s) {
        let o = this.doc.resolve(t);
        s = i == t ? o.marks() : o.marksAcross(this.doc.resolve(i));
      }
      return this.replaceRangeWith(t, i, r.text(e, s)), !this.selection.empty && this.selection.to == t + e.length && this.setSelection(Se.near(this.selection.$to)), this;
    }
  }
  /**
  Store a metadata property in this transaction, keyed either by
  name or by plugin.
  */
  setMeta(e, t) {
    return this.meta[typeof e == "string" ? e : e.key] = t, this;
  }
  /**
  Retrieve a metadata property for a given name or plugin.
  */
  getMeta(e) {
    return this.meta[typeof e == "string" ? e : e.key];
  }
  /**
  Returns true if this transaction doesn't contain any metadata,
  and can thus safely be extended.
  */
  get isGeneric() {
    for (let e in this.meta)
      return !1;
    return !0;
  }
  /**
  Indicate that the editor should scroll the selection into view
  when updated to the state produced by this transaction.
  */
  scrollIntoView() {
    return this.updated |= oc, this;
  }
  /**
  True when this transaction has had `scrollIntoView` called on it.
  */
  get scrolledIntoView() {
    return (this.updated & oc) > 0;
  }
}
function ac(n, e) {
  return !e || !n ? n : n.bind(e);
}
class ds {
  constructor(e, t, i) {
    this.name = e, this.init = ac(t.init, i), this.apply = ac(t.apply, i);
  }
}
const mp = [
  new ds("doc", {
    init(n) {
      return n.doc || n.schema.topNodeType.createAndFill();
    },
    apply(n) {
      return n.doc;
    }
  }),
  new ds("selection", {
    init(n, e) {
      return n.selection || Se.atStart(e.doc);
    },
    apply(n) {
      return n.selection;
    }
  }),
  new ds("storedMarks", {
    init(n) {
      return n.storedMarks || null;
    },
    apply(n, e, t, i) {
      return i.selection.$cursor ? n.storedMarks : null;
    }
  }),
  new ds("scrollToSelection", {
    init() {
      return 0;
    },
    apply(n, e) {
      return n.scrolledIntoView ? e + 1 : e;
    }
  })
];
class da {
  constructor(e, t) {
    this.schema = e, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = mp.slice(), t && t.forEach((i) => {
      if (this.pluginsByKey[i.key])
        throw new RangeError("Adding different instances of a keyed plugin (" + i.key + ")");
      this.plugins.push(i), this.pluginsByKey[i.key] = i, i.spec.state && this.fields.push(new ds(i.key, i.spec.state, i));
    });
  }
}
class ui {
  /**
  @internal
  */
  constructor(e) {
    this.config = e;
  }
  /**
  The schema of the state's document.
  */
  get schema() {
    return this.config.schema;
  }
  /**
  The plugins that are active in this state.
  */
  get plugins() {
    return this.config.plugins;
  }
  /**
  Apply the given transaction to produce a new state.
  */
  apply(e) {
    return this.applyTransaction(e).state;
  }
  /**
  @internal
  */
  filterTransaction(e, t = -1) {
    for (let i = 0; i < this.config.plugins.length; i++)
      if (i != t) {
        let r = this.config.plugins[i];
        if (r.spec.filterTransaction && !r.spec.filterTransaction.call(r, e, this))
          return !1;
      }
    return !0;
  }
  /**
  Verbose variant of [`apply`](https://prosemirror.net/docs/ref/#state.EditorState.apply) that
  returns the precise transactions that were applied (which might
  be influenced by the [transaction
  hooks](https://prosemirror.net/docs/ref/#state.PluginSpec.filterTransaction) of
  plugins) along with the new state.
  */
  applyTransaction(e) {
    if (!this.filterTransaction(e))
      return { state: this, transactions: [] };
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
              for (let f = 0; f < this.config.plugins.length; f++)
                r.push(f < o ? { state: i, n: t.length } : { state: this, n: 0 });
            }
            t.push(u), i = i.applyInner(u), s = !0;
          }
          r && (r[o] = { state: i, n: t.length });
        }
      }
      if (!s)
        return { state: i, transactions: t };
    }
  }
  /**
  @internal
  */
  applyInner(e) {
    if (!e.before.eq(this.doc))
      throw new RangeError("Applying a mismatched transaction");
    let t = new ui(this.config), i = this.config.fields;
    for (let r = 0; r < i.length; r++) {
      let s = i[r];
      t[s.name] = s.apply(e, this[s.name], this, t);
    }
    return t;
  }
  /**
  Accessor that constructs and returns a new [transaction](https://prosemirror.net/docs/ref/#state.Transaction) from this state.
  */
  get tr() {
    return new pp(this);
  }
  /**
  Create a new state.
  */
  static create(e) {
    let t = new da(e.doc ? e.doc.type.schema : e.schema, e.plugins), i = new ui(t);
    for (let r = 0; r < t.fields.length; r++)
      i[t.fields[r].name] = t.fields[r].init(e, i);
    return i;
  }
  /**
  Create a new state based on this one, but with an adjusted set
  of active plugins. State fields that exist in both sets of
  plugins are kept unchanged. Those that no longer exist are
  dropped, and those that are new are initialized using their
  [`init`](https://prosemirror.net/docs/ref/#state.StateField.init) method, passing in the new
  configuration object..
  */
  reconfigure(e) {
    let t = new da(this.schema, e.plugins), i = t.fields, r = new ui(t);
    for (let s = 0; s < i.length; s++) {
      let o = i[s].name;
      r[o] = this.hasOwnProperty(o) ? this[o] : i[s].init(e, r);
    }
    return r;
  }
  /**
  Serialize this state to JSON. If you want to serialize the state
  of plugins, pass an object mapping property names to use in the
  resulting JSON object to plugin objects. The argument may also be
  a string or number, in which case it is ignored, to support the
  way `JSON.stringify` calls `toString` methods.
  */
  toJSON(e) {
    let t = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
    if (this.storedMarks && (t.storedMarks = this.storedMarks.map((i) => i.toJSON())), e && typeof e == "object")
      for (let i in e) {
        if (i == "doc" || i == "selection")
          throw new RangeError("The JSON fields `doc` and `selection` are reserved");
        let r = e[i], s = r.spec.state;
        s && s.toJSON && (t[i] = s.toJSON.call(r, this[r.key]));
      }
    return t;
  }
  /**
  Deserialize a JSON representation of a state. `config` should
  have at least a `schema` field, and should contain array of
  plugins to initialize the state with. `pluginFields` can be used
  to deserialize the state of plugins, by associating plugin
  instances with the property names they use in the JSON object.
  */
  static fromJSON(e, t, i) {
    if (!t)
      throw new RangeError("Invalid input for EditorState.fromJSON");
    if (!e.schema)
      throw new RangeError("Required config field 'schema' missing");
    let r = new da(e.schema, e.plugins), s = new ui(r);
    return r.fields.forEach((o) => {
      if (o.name == "doc")
        s.doc = nr.fromJSON(e.schema, t.doc);
      else if (o.name == "selection")
        s.selection = Se.fromJSON(s.doc, t.selection);
      else if (o.name == "storedMarks")
        t.storedMarks && (s.storedMarks = t.storedMarks.map(e.schema.markFromJSON));
      else {
        if (i)
          for (let a in i) {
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
function Wd(n, e, t) {
  for (let i in n) {
    let r = n[i];
    r instanceof Function ? r = r.bind(e) : i == "handleDOMEvents" && (r = Wd(r, e, {})), t[i] = r;
  }
  return t;
}
class En {
  /**
  Create a plugin.
  */
  constructor(e) {
    this.spec = e, this.props = {}, e.props && Wd(e.props, this, this.props), this.key = e.key ? e.key.key : Ud("plugin");
  }
  /**
  Extract the plugin's state field from an editor state.
  */
  getState(e) {
    return e[this.key];
  }
}
const ua = /* @__PURE__ */ Object.create(null);
function Ud(n) {
  return n in ua ? n + "$" + ++ua[n] : (ua[n] = 0, n + "$");
}
class Yn {
  /**
  Create a plugin key.
  */
  constructor(e = "key") {
    this.key = Ud(e);
  }
  /**
  Get the active plugin with this key, if any, from an editor
  state.
  */
  get(e) {
    return e.config.pluginsByKey[this.key];
  }
  /**
  Get the plugin's state from an editor state.
  */
  getState(e) {
    return e[this.key];
  }
}
function gp(n, e = ["doc", "section", "column"]) {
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
function qd(n, e, { containers: t = ["doc", "section", "column"], selectInside: i = !1 } = {}) {
  const r = gp(n, t);
  if (!r || !e.length) return null;
  const s = N.fromArray(e), o = r.parent.content.findIndex(r.from - (r.depth === 0 ? 0 : n.selection.$from.start(r.depth))).index, a = r.parent.content.findIndex(r.to - (r.depth === 0 ? 0 : n.selection.$from.start(r.depth))).index;
  if (!r.parent.canReplace(o, a, s)) return null;
  n.replaceWith(r.from, r.to, s);
  const l = i ? r.from + 1 : r.from + s.size - 1;
  return n.setSelection(oe.near(n.doc.resolve(Math.min(n.doc.content.size, l)))), { from: r.from, to: r.from + s.size };
}
function Xk(n, e) {
  var i;
  const t = n.selection;
  if (((i = t.node) == null ? void 0 : i.type.name) === e) return t.from;
  for (let r = t.$from.depth; r > 0; r--) if (t.$from.node(r).type.name === e) return t.$from.before(r);
  return null;
}
var lc = Object.defineProperty, bp = (n, e) => {
  let t = {};
  for (var i in n) lc(t, i, {
    get: n[i],
    enumerable: !0
  });
  return lc(t, Symbol.toStringTag, { value: "Module" }), t;
};
const Kd = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function Hd(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Jd = (n, e, t) => {
  let i = Hd(n, t);
  if (!i)
    return !1;
  let r = Xa(i);
  if (!r) {
    let o = i.blockRange(), a = o && jr(o);
    return a == null ? !1 : (e && e(n.tr.lift(o, a).scrollIntoView()), !0);
  }
  let s = r.nodeBefore;
  if (nu(n, r, e, -1))
    return !0;
  if (i.parent.content.size == 0 && (Ir(s, "end") || ie.isSelectable(s)))
    for (let o = i.depth; ; o--) {
      let a = Ro(n.doc, i.before(o), i.after(o), V.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(Ir(s, "end") ? Se.findFrom(l.doc.resolve(l.mapping.map(r.pos, -1)), -1) : ie.create(l.doc, r.pos - s.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (o == 1 || i.node(o - 1).childCount > 1)
        break;
    }
  return s.isAtom && r.depth == i.depth - 1 ? (e && e(n.tr.delete(r.pos - s.nodeSize, r.pos).scrollIntoView()), !0) : !1;
}, yp = (n, e, t) => {
  let i = Hd(n, t);
  if (!i)
    return !1;
  let r = Xa(i);
  return r ? $d(n, r, e) : !1;
}, vp = (n, e, t) => {
  let i = Gd(n, t);
  if (!i)
    return !1;
  let r = Qa(i);
  return r ? $d(n, r, e) : !1;
};
function $d(n, e, t) {
  let i = e.nodeBefore, r = i, s = e.pos - 1;
  for (; !r.isTextblock; s--) {
    if (r.type.spec.isolating)
      return !1;
    let u = r.lastChild;
    if (!u)
      return !1;
    r = u;
  }
  let o = e.nodeAfter, a = o, l = e.pos + 1;
  for (; !a.isTextblock; l++) {
    if (a.type.spec.isolating)
      return !1;
    let u = a.firstChild;
    if (!u)
      return !1;
    a = u;
  }
  let d = Ro(n.doc, s, l, V.empty);
  if (!d || d.from != s || d instanceof kt && d.slice.size >= l - s)
    return !1;
  if (t) {
    let u = n.tr.step(d);
    u.setSelection(oe.create(u.doc, s)), t(u.scrollIntoView());
  }
  return !0;
}
function Ir(n, e, t = !1) {
  for (let i = n; i; i = e == "start" ? i.firstChild : i.lastChild) {
    if (i.isTextblock)
      return !0;
    if (t && i.childCount != 1)
      return !1;
  }
  return !1;
}
const Yd = (n, e, t) => {
  let { $head: i, empty: r } = n.selection, s = i;
  if (!r)
    return !1;
  if (i.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : i.parentOffset > 0)
      return !1;
    s = Xa(i);
  }
  let o = s && s.nodeBefore;
  return !o || !ie.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(ie.create(n.doc, s.pos - o.nodeSize)).scrollIntoView()), !0);
};
function Xa(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Gd(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const Xd = (n, e, t) => {
  let i = Gd(n, t);
  if (!i)
    return !1;
  let r = Qa(i);
  if (!r)
    return !1;
  let s = r.nodeAfter;
  if (nu(n, r, e, 1))
    return !0;
  if (i.parent.content.size == 0 && (Ir(s, "start") || ie.isSelectable(s))) {
    let o = Ro(n.doc, i.before(), i.after(), V.empty);
    if (o && o.slice.size < o.to - o.from) {
      if (e) {
        let a = n.tr.step(o);
        a.setSelection(Ir(s, "start") ? Se.findFrom(a.doc.resolve(a.mapping.map(r.pos)), 1) : ie.create(a.doc, a.mapping.map(r.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return s.isAtom && r.depth == i.depth - 1 ? (e && e(n.tr.delete(r.pos, r.pos + s.nodeSize).scrollIntoView()), !0) : !1;
}, Qd = (n, e, t) => {
  let { $head: i, empty: r } = n.selection, s = i;
  if (!r)
    return !1;
  if (i.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : i.parentOffset < i.parent.content.size)
      return !1;
    s = Qa(i);
  }
  let o = s && s.nodeAfter;
  return !o || !ie.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(ie.create(n.doc, s.pos)).scrollIntoView()), !0);
};
function Qa(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      let t = n.node(e);
      if (n.index(e) + 1 < t.childCount)
        return n.doc.resolve(n.after(e + 1));
      if (t.type.spec.isolating)
        break;
    }
  return null;
}
const kp = (n, e) => {
  let t = n.selection, i = t instanceof ie, r;
  if (i) {
    if (t.node.isTextblock || !Vi(n.doc, t.from))
      return !1;
    r = t.from;
  } else if (r = Io(n.doc, t.from, -1), r == null)
    return !1;
  if (e) {
    let s = n.tr.join(r);
    i && s.setSelection(ie.create(s.doc, r - n.doc.resolve(r).nodeBefore.nodeSize)), e(s.scrollIntoView());
  }
  return !0;
}, wp = (n, e) => {
  let t = n.selection, i;
  if (t instanceof ie) {
    if (t.node.isTextblock || !Vi(n.doc, t.to))
      return !1;
    i = t.to;
  } else if (i = Io(n.doc, t.to, 1), i == null)
    return !1;
  return e && e(n.tr.join(i).scrollIntoView()), !0;
}, xp = (n, e) => {
  let { $from: t, $to: i } = n.selection, r = t.blockRange(i), s = r && jr(r);
  return s == null ? !1 : (e && e(n.tr.lift(r, s).scrollIntoView()), !0);
}, Zd = (n, e) => {
  let { $head: t, $anchor: i } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(i) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Za(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const Sp = (n, e) => {
  let { $head: t, $anchor: i } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(i))
    return !1;
  let r = t.node(-1), s = t.indexAfter(-1), o = Za(r.contentMatchAt(s));
  if (!o || !r.canReplaceWith(s, s, o))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, o.createAndFill());
    l.setSelection(Se.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, eu = (n, e) => {
  let t = n.selection, { $from: i, $to: r } = t;
  if (t instanceof Cn || i.parent.inlineContent || r.parent.inlineContent)
    return !1;
  let s = Za(r.parent.contentMatchAt(r.indexAfter()));
  if (!s || !s.isTextblock)
    return !1;
  if (e) {
    let o = (!i.parentOffset && r.index() < r.parent.childCount ? i : r).pos, a = n.tr.insert(o, s.createAndFill());
    a.setSelection(oe.create(a.doc, o + 1)), e(a.scrollIntoView());
  }
  return !0;
}, tu = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let s = t.before();
    if (pi(n.doc, s))
      return e && e(n.tr.split(s).scrollIntoView()), !0;
  }
  let i = t.blockRange(), r = i && jr(i);
  return r == null ? !1 : (e && e(n.tr.lift(i, r).scrollIntoView()), !0);
};
function Cp(n) {
  return (e, t) => {
    if (e.selection instanceof ie && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !pi(e.doc, p.pos) ? !1 : (t && t(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let i = e.tr;
    !e.selection.empty && (e.selection instanceof oe || e.selection instanceof Cn) && i.deleteSelection();
    let { $from: r } = i.selection, s = i.steps.length, o = [], a, l, d = !1, u = !1;
    for (let p = r.depth; ; p--)
      if (r.node(p).isBlock) {
        d = r.end(p) == r.pos + (r.depth - p), u = r.start(p) == r.pos - (r.depth - p), l = Za(r.node(p - 1).contentMatchAt(r.indexAfter(p - 1))), o.unshift(d && l ? { type: l } : null), a = p;
        break;
      } else {
        if (p == 1)
          return !1;
        o.unshift(null);
      }
    let f = r.pos, h = pi(i.doc, f, o.length, o);
    if (h || (o[0] = l ? { type: l } : null, h = pi(i.doc, f, o.length, o)), !h)
      return !1;
    if (i.split(f, o.length, o), !d && u && r.node(a).type != l) {
      let p = i.mapping.slice(s), m = p.map(r.before(a)), y = i.doc.resolve(m);
      l && r.node(a - 1).canReplaceWith(y.index(), y.index() + 1, l) && i.setNodeMarkup(p.map(r.before(a)), l);
    }
    return t && t(i.scrollIntoView()), !0;
  };
}
const Mp = Cp(), Ep = (n, e) => {
  let { $from: t, to: i } = n.selection, r, s = t.sharedDepth(i);
  return s == 0 ? !1 : (r = t.before(s), e && e(n.tr.setSelection(ie.create(n.doc, r))), !0);
};
function Np(n, e, t) {
  let i = e.nodeBefore, r = e.nodeAfter, s = e.index();
  return !i || !r || !i.type.compatibleContent(r.type) ? !1 : !i.content.size && e.parent.canReplace(s - 1, s) ? (t && t(n.tr.delete(e.pos - i.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(s, s + 1) || !(r.isTextblock || Vi(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function nu(n, e, t, i) {
  let r = e.nodeBefore, s = e.nodeAfter, o, a, l = r.type.spec.isolating || s.type.spec.isolating;
  if (!l && Np(n, e, t))
    return !0;
  let d = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (d && (o = (a = r.contentMatchAt(r.childCount)).findWrapping(s.type)) && a.matchType(o[0] || s.type).validEnd) {
    if (t) {
      let p = e.pos + s.nodeSize, m = N.empty;
      for (let w = o.length - 1; w >= 0; w--)
        m = N.from(o[w].create(null, m));
      m = N.from(r.copy(m));
      let y = n.tr.step(new zt(e.pos - 1, p, e.pos, p, new V(m, 1, 0), o.length, !0)), k = y.doc.resolve(p + 2 * o.length);
      k.nodeAfter && k.nodeAfter.type == r.type && Vi(y.doc, k.pos) && y.join(k.pos), t(y.scrollIntoView());
    }
    return !0;
  }
  let u = s.type.spec.isolating || i > 0 && l ? null : Se.findFrom(e, 1), f = u && u.$from.blockRange(u.$to), h = f && jr(f);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(f, h).scrollIntoView()), !0;
  if (d && Ir(s, "start", !0) && Ir(r, "end")) {
    let p = r, m = [];
    for (; m.push(p), !p.isTextblock; )
      p = p.lastChild;
    let y = s, k = 1;
    for (; !y.isTextblock; y = y.firstChild)
      k++;
    if (p.canReplace(p.childCount, p.childCount, y.content)) {
      if (t) {
        let w = N.empty;
        for (let z = m.length - 1; z >= 0; z--)
          w = N.from(m[z].copy(w));
        let P = n.tr.step(new zt(e.pos - m.length, e.pos + s.nodeSize, e.pos + k, e.pos + s.nodeSize - k, new V(w, m.length, 0), 0, !0));
        t(P.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function iu(n) {
  return function(e, t) {
    let i = e.selection, r = n < 0 ? i.$from : i.$to, s = r.depth;
    for (; r.node(s).isInline; ) {
      if (!s)
        return !1;
      s--;
    }
    return r.node(s).isTextblock ? (t && t(e.tr.setSelection(oe.create(e.doc, n < 0 ? r.start(s) : r.end(s)))), !0) : !1;
  };
}
const Tp = iu(-1), Op = iu(1);
function Ap(n, e = null) {
  return function(t, i) {
    let { $from: r, $to: s } = t.selection, o = r.blockRange(s), a = o && Ya(o, n, e);
    return a ? (i && i(t.tr.wrap(o, a).scrollIntoView()), !0) : !1;
  };
}
function cc(n, e = null) {
  return function(t, i) {
    let r = !1;
    for (let s = 0; s < t.selection.ranges.length && !r; s++) {
      let { $from: { pos: o }, $to: { pos: a } } = t.selection.ranges[s];
      t.doc.nodesBetween(o, a, (l, d) => {
        if (r)
          return !1;
        if (!(!l.isTextblock || l.hasMarkup(n, e)))
          if (l.type == n)
            r = !0;
          else {
            let u = t.doc.resolve(d), f = u.index();
            r = u.parent.canReplaceWith(f, f + 1, n);
          }
      });
    }
    if (!r)
      return !1;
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
function el(...n) {
  return function(e, t, i) {
    for (let r = 0; r < n.length; r++)
      if (n[r](e, t, i))
        return !0;
    return !1;
  };
}
el(Kd, Jd, Yd);
el(Kd, Xd, Qd);
el(Zd, eu, tu, Mp);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Dp(n, e = null) {
  return function(t, i) {
    let { $from: r, $to: s } = t.selection, o = r.blockRange(s);
    if (!o)
      return !1;
    let a = i ? t.tr : null;
    return _p(a, o, n, e) ? (i && i(a.scrollIntoView()), !0) : !1;
  };
}
function _p(n, e, t, i = null) {
  let r = !1, s = e, o = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = o.resolve(e.start - 2);
    s = new yo(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new yo(e.$from, o.resolve(e.$to.end(e.depth)), e.depth)), r = !0;
  }
  let a = Ya(s, t, i, e);
  return a ? (n && Ip(n, e, a, r, t), !0) : !1;
}
function Ip(n, e, t, i, r) {
  let s = N.empty;
  for (let u = t.length - 1; u >= 0; u--)
    s = N.from(t[u].type.create(t[u].attrs, s));
  n.step(new zt(e.start - (i ? 2 : 0), e.end, e.start, e.end, new V(s, 0, 0), t.length, !0));
  let o = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == r && (o = u + 1);
  let a = t.length - o, l = e.start + t.length - (i ? 2 : 0), d = e.parent;
  for (let u = e.startIndex, f = e.endIndex, h = !0; u < f; u++, h = !1)
    !h && a && pi(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += d.child(u).nodeSize;
  return n;
}
function wo(n, e) {
  return n instanceof Ma ? e == n : n.indexOf(e) > -1;
}
function Rp(n) {
  return function(e, t) {
    let { $from: i, $to: r } = e.selection, s = i.blockRange(r, (o) => o.childCount > 0 && wo(n, o.firstChild.type));
    return s ? t ? wo(n, i.node(s.depth - 1).type) ? Pp(e, t, s) : zp(e, t, s) : !0 : !1;
  };
}
function Pp(n, e, t) {
  let i = n.tr, r = t.end, s = t.$to.end(t.depth), o = t.parent.child(t.endIndex - 1).type;
  r < s && (i.step(new zt(r - 1, s, r, s, new V(N.from(o.create(null, t.parent.copy())), 1, 0), 1, !0)), t = new yo(i.doc.resolve(t.$from.pos), i.doc.resolve(s), t.depth));
  const a = jr(t);
  if (a == null)
    return !1;
  i.lift(t, a);
  let l = i.doc.resolve(i.mapping.map(r, -1) - 1);
  return Vi(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function zp(n, e, t) {
  let i = n.tr, r = t.parent;
  for (let p = t.end, m = t.endIndex - 1, y = t.startIndex; m > y; m--)
    p -= r.child(m).nodeSize, i.delete(p - 1, p + 1);
  let s = i.doc.resolve(t.start), o = s.nodeAfter;
  if (i.mapping.map(t.end) != t.start + s.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == r.childCount, d = s.node(-1), u = s.index(-1);
  if (!d.canReplace(u + (a ? 0 : 1), u + 1, o.content.append(l ? N.empty : N.from(r))))
    return !1;
  let f = s.pos, h = f + o.nodeSize;
  return i.step(new zt(f - (a ? 1 : 0), h + (l ? 1 : 0), f + 1, h - 1, new V((a ? N.empty : N.from(r.copy(N.empty))).append(l ? N.empty : N.from(r.copy(N.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(i.scrollIntoView()), !0;
}
function Bp(n) {
  return function(e, t) {
    let { $from: i, $to: r } = e.selection, s = i.blockRange(r, (d) => d.childCount > 0 && wo(n, d.firstChild.type));
    if (!s)
      return !1;
    let o = s.startIndex;
    if (o == 0)
      return !1;
    let a = s.parent, l = a.child(o - 1);
    if (!wo(n, l.type))
      return !1;
    if (t) {
      let d = l.lastChild && l.lastChild.type == a.type, u = N.from(d ? l.lastChild.lastChild.type.create() : null), f = new V(N.from(l.type.create(null, N.from(a.type.create(null, u)))), d ? 3 : 1, 0), h = s.start, p = s.end;
      t(e.tr.step(new zt(h - (d ? 3 : 1), p, h, p, f, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
const Wt = function(n) {
  for (var e = 0; ; e++)
    if (n = n.previousSibling, !n)
      return e;
}, Rr = function(n) {
  let e = n.assignedSlot || n.parentNode;
  return e && e.nodeType == 11 ? e.host : e;
};
let Oa = null;
const ci = function(n, e, t) {
  let i = Oa || (Oa = document.createRange());
  return i.setEnd(n, t ?? n.nodeValue.length), i.setStart(n, e || 0), i;
}, Lp = function() {
  Oa = null;
}, lr = function(n, e, t, i) {
  return t && (dc(n, e, t, i, -1) || dc(n, e, t, i, 1));
}, Fp = /^(img|br|input|textarea|hr)$/i;
function dc(n, e, t, i, r) {
  for (var s; ; ) {
    if (n == t && e == i)
      return !0;
    if (e == (r < 0 ? 0 : Xt(n))) {
      let o = n.parentNode;
      if (!o || !ee(o) || Ds(n) || Fp.test(n.nodeName) || n.contentEditable == "false")
        return !1;
      e = Wt(n) + (r < 0 ? 0 : 1), n = o;
    } else if (ee(n)) {
      let o = n.childNodes[e + (r < 0 ? -1 : 0)];
      if (ee(o) && o.contentEditable == "false")
        if (!((s = o.pmViewDesc) === null || s === void 0) && s.ignoreForSelection)
          e += r;
        else
          return !1;
      else
        n = o, e = r < 0 ? Xt(n) : 0;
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
function cr(n, e) {
  return e ? n.contains(ee(e) ? e : e.parentNode) : !1;
}
function Vp(n, e) {
  for (; ; ) {
    if (Nt(n) && e)
      return n;
    if (ee(n) && e > 0) {
      if (n.contentEditable == "false")
        return null;
      n = n.childNodes[e - 1], e = Xt(n);
    } else if (n.parentNode && !Ds(n))
      e = Wt(n), n = n.parentNode;
    else
      return null;
  }
}
function jp(n, e) {
  for (; ; ) {
    if (Nt(n) && e < n.nodeValue.length)
      return n;
    if (ee(n) && e < n.childNodes.length) {
      if (n.contentEditable == "false")
        return null;
      n = n.childNodes[e], e = 0;
    } else if (n.parentNode && !Ds(n))
      e = Wt(n) + 1, n = n.parentNode;
    else
      return null;
  }
}
function Wp(n, e, t) {
  for (let i = e == 0, r = e == Xt(n); i || r; ) {
    if (n == t)
      return !0;
    let s = Wt(n);
    if (n = n.parentNode, !n)
      return !1;
    i = i && s == 0, r = r && s == Xt(n);
  }
}
function Ds(n) {
  let e;
  for (let t = n; t && !(e = t.pmViewDesc); t = t.parentNode)
    ;
  return e && e.node && e.node.isBlock && (e.dom == n || e.contentDOM == n);
}
const zo = function(n) {
  return n.focusNode && lr(n.focusNode, n.focusOffset, n.anchorNode, n.anchorOffset);
};
function Up(n, e) {
  let t = document.createEvent("Event");
  return t.initEvent("keydown", !0, !0), t.keyCode = n, t.key = t.code = e, t;
}
function qp(n) {
  let e = n.activeElement;
  for (; e && e.shadowRoot; )
    e = e.shadowRoot.activeElement;
  return e;
}
function Kp(n, e, t) {
  if (n.caretPositionFromPoint)
    try {
      let i = n.caretPositionFromPoint(e, t);
      if (i)
        return { node: i.offsetNode, offset: Math.min(Xt(i.offsetNode), i.offset) };
    } catch {
    }
  if (n.caretRangeFromPoint) {
    let i = n.caretRangeFromPoint(e, t);
    if (i)
      return { node: i.startContainer, offset: Math.min(Xt(i.startContainer), i.startOffset) };
  }
}
const ii = typeof navigator < "u" ? navigator : null, uc = typeof document < "u" ? document : null, ji = ii && ii.userAgent || "", Aa = /Edge\/(\d+)/.exec(ji), ru = /MSIE \d/.exec(ji), Da = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(ji), yn = !!(ru || Da || Aa), Pi = ru ? document.documentMode : Da ? +Da[1] : Aa ? +Aa[1] : 0, Mn = !yn && /gecko\/(\d+)/i.test(ji);
Mn && +(/Firefox\/(\d+)/.exec(ji) || [0, 0])[1];
const _a = !yn && /Chrome\/(\d+)/.exec(ji), qt = !!_a, su = _a ? +_a[1] : 0, Qt = !yn && !!ii && /Apple Computer/.test(ii.vendor), Pr = Qt && (/Mobile\/\w+/.test(ji) || !!ii && ii.maxTouchPoints > 2), Pn = Pr || (ii ? /Mac/.test(ii.platform) : !1), ou = ii ? /Win/.test(ii.platform) : !1, fi = /Android \d/.test(ji), Bo = !!uc && "webkitFontSmoothing" in uc.documentElement.style, Hp = Bo ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function Jp(n) {
  let e = n.defaultView && n.defaultView.visualViewport;
  return e ? {
    left: 0,
    right: e.width,
    top: 0,
    bottom: e.height
  } : {
    left: 0,
    right: n.documentElement.clientWidth,
    top: 0,
    bottom: n.documentElement.clientHeight
  };
}
function li(n, e) {
  return typeof n == "number" ? n : n[e];
}
function $p(n) {
  let e = n.getBoundingClientRect(), t = e.width / n.offsetWidth || 1, i = e.height / n.offsetHeight || 1;
  return {
    left: e.left,
    right: e.left + n.clientWidth * t,
    top: e.top,
    bottom: e.top + n.clientHeight * i
  };
}
function fc(n, e, t) {
  if (!Ia(e) && e.left == 0)
    return;
  let i = n.someProp("scrollThreshold") || 0, r = n.someProp("scrollMargin") || 5, s = n.dom.ownerDocument;
  for (let o = t || n.dom; o; ) {
    if (!ee(o)) {
      o = Rr(o);
      continue;
    }
    let a = o == s.body, l = a ? Jp(s) : $p(o), d = 0, u = 0;
    if (e.top < l.top + li(i, "top") ? u = -(l.top - e.top + li(r, "top")) : e.bottom > l.bottom - li(i, "bottom") && (u = e.bottom - e.top > l.bottom - l.top ? e.top + li(r, "top") - l.top : e.bottom - l.bottom + li(r, "bottom")), e.left < l.left + li(i, "left") ? d = -(l.left - e.left + li(r, "left")) : e.right > l.right - li(i, "right") && (d = e.right - l.right + li(r, "right")), d || u)
      if (a)
        s.defaultView.scrollBy(d, u);
      else {
        let h = o.scrollLeft, p = o.scrollTop;
        u && (o.scrollTop += u), d && (o.scrollLeft += d);
        let m = o.scrollLeft - h, y = o.scrollTop - p;
        e = { left: e.left - m, top: e.top - y, right: e.right - m, bottom: e.bottom - y };
      }
    let f = a ? "fixed" : getComputedStyle(o).position;
    if (/^(fixed|sticky)$/.test(f))
      break;
    o = f == "absolute" ? o.offsetParent : Rr(o);
  }
}
function Yp(n) {
  let e = n.dom.getBoundingClientRect(), t = Math.max(0, e.top), i, r;
  for (let s = (e.left + e.right) / 2, o = t + 1; o < Math.min(innerHeight, e.bottom); o += 5) {
    let a = n.root.elementFromPoint(s, o);
    if (!a || a == n.dom || !n.dom.contains(a))
      continue;
    let l = a.getBoundingClientRect();
    if (l.top >= t - 20) {
      i = a, r = l.top;
      break;
    }
  }
  return { refDOM: i, refTop: r, stack: au(n.dom) };
}
function au(n) {
  let e = [], t = n.ownerDocument;
  for (let i = n; i && (e.push({ dom: i, top: i.scrollTop, left: i.scrollLeft }), n != t); i = Rr(i))
    ;
  return e;
}
function Gp({ refDOM: n, refTop: e, stack: t }) {
  let i = n ? n.getBoundingClientRect().top : 0;
  lu(t, i == 0 ? 0 : i - e);
}
function lu(n, e) {
  for (let t = 0; t < n.length; t++) {
    let { dom: i, top: r, left: s } = n[t];
    i.scrollTop != r + e && (i.scrollTop = r + e), i.scrollLeft != s && (i.scrollLeft = s);
  }
}
let xr = null;
function Xp(n) {
  if (n.setActive)
    return n.setActive();
  if (xr)
    return n.focus(xr);
  let e = au(n);
  n.focus(xr == null ? {
    get preventScroll() {
      return xr = { preventScroll: !0 }, !0;
    }
  } : void 0), xr || (xr = !1, lu(e, 0));
}
function cu(n, e) {
  let t, i = 2e8, r, s = 0, o = e.top, a = e.top, l, d;
  for (let u = n.firstChild, f = 0; u; u = u.nextSibling, f++) {
    let h;
    if (ee(u))
      h = u.getClientRects();
    else if (Nt(u))
      h = ci(u).getClientRects();
    else
      continue;
    for (let p = 0; p < h.length; p++) {
      let m = h[p];
      if (m.top <= o && m.bottom >= a) {
        o = Math.max(m.bottom, o), a = Math.min(m.top, a);
        let y = m.left > e.left ? m.left - e.left : m.right < e.left ? e.left - m.right : 0;
        if (y < i) {
          t = u, i = y, r = y && Nt(t) ? {
            left: m.right < e.left ? m.right : m.left,
            top: e.top
          } : e, ee(u) && y && (s = f + (e.left >= (m.left + m.right) / 2 ? 1 : 0));
          continue;
        }
      } else m.top > e.top && !l && m.left <= e.left && m.right >= e.left && (l = u, d = { left: Math.max(m.left, Math.min(m.right, e.left)), top: m.top });
      !t && (e.left >= m.right && e.top >= m.top || e.left >= m.left && e.top >= m.bottom) && (s = f + 1);
    }
  }
  return !t && l && (t = l, r = d, i = 0), t && Nt(t) ? Qp(t, r) : !t || i ? { node: n, offset: s } : cu(t, r);
}
function Qp(n, e) {
  let t = n.nodeValue.length, i = document.createRange(), r;
  for (let s = 0; s < t; s++) {
    i.setEnd(n, s + 1), i.setStart(n, s);
    let o = Ti(i, 1);
    if (o.top != o.bottom && tl(e, o)) {
      r = { node: n, offset: s + (e.left >= (o.left + o.right) / 2 ? 1 : 0) };
      break;
    }
  }
  return i.detach(), r || { node: n, offset: 0 };
}
function tl(n, e) {
  return n.left >= e.left - 1 && n.left <= e.right + 1 && n.top >= e.top - 1 && n.top <= e.bottom + 1;
}
function Zp(n, e) {
  let t = n.parentNode;
  return t && /^li$/i.test(t.nodeName) && e.left < n.getBoundingClientRect().left ? t : n;
}
function em(n, e, t) {
  let { node: i, offset: r } = cu(e, t), s = -1;
  if (ee(i) && !i.firstChild) {
    let o = i.getBoundingClientRect();
    s = o.left != o.right && t.left > (o.left + o.right) / 2 ? 1 : -1;
  }
  return n.docView.posFromDOM(i, r, s);
}
function tm(n, e, t, i) {
  let r = -1;
  for (let s = e, o = !1; s != n.dom; ) {
    let a = n.docView.nearestDesc(s, !0), l;
    if (!a)
      return null;
    if (ee(a.dom) && (a.node.isBlock && a.parent || !a.contentDOM) && // Ignore elements with zero-size bounding rectangles
    ((l = a.dom.getBoundingClientRect()).width || l.height) && (a.node.isBlock && a.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(a.dom.nodeName) && (!o && l.left > i.left || l.top > i.top ? r = a.posBefore : (!o && l.right < i.left || l.bottom < i.top) && (r = a.posAfter), o = !0), !a.contentDOM && r < 0 && !a.node.isText))
      return (a.node.isBlock ? i.top < (l.top + l.bottom) / 2 : i.left < (l.left + l.right) / 2) ? a.posBefore : a.posAfter;
    s = a.dom.parentNode;
  }
  return r > -1 ? r : n.docView.posFromDOM(e, t, -1);
}
function du(n, e, t) {
  let i = n.childNodes.length;
  if (i && t.top < t.bottom)
    for (let r = Math.max(0, Math.min(i - 1, Math.floor(i * (e.top - t.top) / (t.bottom - t.top)) - 2)), s = r; ; ) {
      let o = n.childNodes[s];
      if (ee(o)) {
        let a = o.getClientRects();
        for (let l = 0; l < a.length; l++) {
          let d = a[l];
          if (tl(e, d))
            return du(o, e, d);
        }
      }
      if ((s = (s + 1) % i) == r)
        break;
    }
  return n;
}
function nm(n, e) {
  let t = n.dom.ownerDocument, i, r = 0, s = Kp(t, e.left, e.top);
  s && ({ node: i, offset: r } = s);
  let o = (n.root.elementFromPoint ? n.root : t).elementFromPoint(e.left, e.top), a;
  if (!o || !n.dom.contains(o)) {
    let d = n.dom.getBoundingClientRect();
    if (!tl(e, d) || (o = du(n.dom, e, d), !o))
      return null;
  }
  if (Qt)
    for (let d = o; i && d; d = Rr(d))
      d.draggable && (i = void 0);
  if (o = Zp(o, e), i) {
    if (Mn && ee(i) && (r = Math.min(r, i.childNodes.length), r < i.childNodes.length)) {
      let u = i.childNodes[r], f;
      u.nodeName == "IMG" && (f = u.getBoundingClientRect()).right <= e.left && f.bottom > e.top && r++;
    }
    let d;
    Bo && r && ee(i) && ee(d = i.childNodes[r - 1]) && d.contentEditable == "false" && d.getBoundingClientRect().top >= e.top && r--, i == n.dom && r == i.childNodes.length - 1 && ee(i.lastChild) && e.top > i.lastChild.getBoundingClientRect().bottom ? a = n.state.doc.content.size : (r == 0 || !ee(i) || i.childNodes[r - 1].nodeName != "BR") && (a = tm(n, i, r, e));
  }
  a == null && (a = em(n, o, e));
  let l = n.docView.nearestDesc(o, !0);
  return { pos: a, inside: l ? l.posAtStart - l.border : -1 };
}
function Ia(n) {
  return n.top < n.bottom || n.left < n.right;
}
function Ti(n, e) {
  let t = n.getClientRects();
  if (t.length) {
    let i = t[e < 0 ? 0 : t.length - 1];
    if (Ia(i))
      return i;
  }
  return Array.prototype.find.call(t, Ia) || n.getBoundingClientRect();
}
const im = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function uu(n, e, t) {
  let { node: i, offset: r, atom: s } = n.docView.domFromPos(e, t < 0 ? -1 : 1), o = Bo || Mn;
  if (Nt(i))
    if (o && (im.test(i.nodeValue) || (t < 0 ? !r : r == i.nodeValue.length))) {
      let l = Ti(ci(i, r, r), t);
      if (Mn && r && /\s/.test(i.nodeValue[r - 1]) && r < i.nodeValue.length) {
        let d = Ti(ci(i, r - 1, r - 1), -1);
        if (d.top == l.top) {
          let u = Ti(ci(i, r, r + 1), -1);
          if (u.top != l.top)
            return ns(u, u.left < d.left);
        }
      }
      return l;
    } else {
      let l = r, d = r, u = t < 0 ? 1 : -1;
      return t < 0 && !r ? (d++, u = -1) : t >= 0 && r == i.nodeValue.length ? (l--, u = 1) : t < 0 ? l-- : d++, ns(Ti(ci(i, l, d), u), u < 0);
    }
  if (!n.state.doc.resolve(e - (s || 0)).parent.inlineContent) {
    if (s == null && r && (t < 0 || r == Xt(i))) {
      let l = i.childNodes[r - 1];
      if (ee(l))
        return fa(l.getBoundingClientRect(), !1);
    }
    if (s == null && r < Xt(i)) {
      let l = i.childNodes[r];
      if (ee(l))
        return fa(l.getBoundingClientRect(), !0);
    }
    return fa(i.getBoundingClientRect(), t >= 0);
  }
  if (s == null && r && (t < 0 || r == Xt(i))) {
    let l = i.childNodes[r - 1], d = Nt(l) ? ci(l, Xt(l) - (o ? 0 : 1)) : ee(l) && (l.nodeName != "BR" || !l.nextSibling) ? l : null;
    if (d)
      return ns(Ti(d, 1), !1);
  }
  if (s == null && r < Xt(i)) {
    let l = i.childNodes[r];
    for (; l.pmViewDesc && l.pmViewDesc.ignoreForCoords; )
      l = l.nextSibling;
    let d = l ? Nt(l) ? ci(l, 0, o ? 0 : 1) : ee(l) ? l : null : null;
    if (d)
      return ns(Ti(d, -1), !0);
  }
  return ns(Ti(Nt(i) ? ci(i) : i, -t), t >= 0);
}
function ns(n, e) {
  if (n.width == 0)
    return n;
  let t = e ? n.left : n.right;
  return { top: n.top, bottom: n.bottom, left: t, right: t };
}
function fa(n, e) {
  if (n.height == 0)
    return n;
  let t = e ? n.top : n.bottom;
  return { top: t, bottom: t, left: n.left, right: n.right };
}
function fu(n, e, t) {
  let i = n.state, r = n.root.activeElement;
  i != e && n.updateState(e), r != n.dom && n.focus();
  try {
    return t();
  } finally {
    i != e && n.updateState(i), r != n.dom && r && r.focus();
  }
}
function rm(n, e, t) {
  let i = e.selection, r = t == "up" ? i.$from : i.$to;
  return fu(n, e, () => {
    let { node: s } = n.docView.domFromPos(r.pos, t == "up" ? -1 : 1);
    for (; ; ) {
      let a = n.docView.nearestDesc(s, !0);
      if (!a)
        break;
      if (a.node.isBlock) {
        s = a.contentDOM || a.dom;
        break;
      }
      s = a.dom.parentNode;
    }
    let o = uu(n, r.pos, 1);
    for (let a = s.firstChild; a; a = a.nextSibling) {
      let l;
      if (ee(a))
        l = a.getClientRects();
      else if (Nt(a))
        l = ci(a, 0, a.nodeValue.length).getClientRects();
      else
        continue;
      for (let d = 0; d < l.length; d++) {
        let u = l[d];
        if (u.bottom > u.top + 1 && (t == "up" ? o.top - u.top > (u.bottom - o.top) * 2 : u.bottom - o.bottom > (o.bottom - u.top) * 2))
          return !1;
      }
    }
    return !0;
  });
}
const sm = /[\u0590-\u08ac]/;
function om(n, e, t) {
  let { $head: i } = e.selection;
  if (!i.parent.isTextblock)
    return !1;
  let r = i.parentOffset, s = !r, o = r == i.parent.content.size, a = n.domSelection();
  return a ? !sm.test(i.parent.textContent) || !a.modify ? t == "left" || t == "backward" ? s : o : fu(n, e, () => {
    let { focusNode: l, focusOffset: d, anchorNode: u, anchorOffset: f } = n.domSelectionRange(), h = a.caretBidiLevel;
    a.modify("move", t, "character");
    let p = i.depth ? n.docView.domAfterPos(i.before()) : n.dom, { focusNode: m, focusOffset: y } = n.domSelectionRange(), k = m && !cr(p, m) || l == m && d == y;
    try {
      a.collapse(u, f), l && (l != u || d != f) && a.extend && a.extend(l, d);
    } catch {
    }
    return h != null && (a.caretBidiLevel = h), k;
  }) : i.pos == i.start() || i.pos == i.end();
}
let hc = null, pc = null, mc = !1;
function am(n, e, t) {
  return hc == e && pc == t ? mc : (hc = e, pc = t, mc = t == "up" || t == "down" ? rm(n, e, t) : om(n, e, t));
}
const zn = 0, gc = 1, Xi = 2, $n = 3;
class _s {
  constructor(e, t, i, r) {
    this.parent = e, this.children = t, this.dom = i, this.contentDOM = r, this.dirty = zn, i.pmViewDesc = this;
  }
  // Used to check whether a given description corresponds to a
  // widget/mark/node.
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
  // When parsing in-editor content (in domchange.js), we allow
  // descriptions to determine the parse rules that should be used to
  // parse them.
  parseRule(e) {
    return null;
  }
  // Used by the editor's event handler to ignore events that come
  // from certain descs.
  stopEvent(e) {
    return !1;
  }
  // The size of the content represented by this desc.
  get size() {
    let e = 0;
    for (let t = 0; t < this.children.length; t++)
      e += this.children[t].size;
    return e;
  }
  // For block nodes, this represents the space taken up by their
  // start/end tokens.
  get border() {
    return 0;
  }
  destroy() {
    this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
    for (let e = 0; e < this.children.length; e++)
      this.children[e].destroy();
  }
  posBeforeChild(e) {
    for (let t = 0, i = this.posAtStart; ; t++) {
      let r = this.children[t];
      if (r == e)
        return i;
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
    if (this.contentDOM && cr(this.contentDOM, e))
      if (i < 0) {
        let s, o;
        if (e == this.contentDOM)
          s = e.childNodes[t - 1];
        else {
          for (; e.parentNode != this.contentDOM; )
            e = e.parentNode;
          s = e.previousSibling;
        }
        for (; s && !((o = s.pmViewDesc) && o.parent == this); )
          s = s.previousSibling;
        return s ? this.posBeforeChild(o) + o.size : this.posAtStart;
      } else {
        let s, o;
        if (e == this.contentDOM)
          s = e.childNodes[t];
        else {
          for (; e.parentNode != this.contentDOM; )
            e = e.parentNode;
          s = e.nextSibling;
        }
        for (; s && !((o = s.pmViewDesc) && o.parent == this); )
          s = s.nextSibling;
        return s ? this.posBeforeChild(o) : this.posAtEnd;
      }
    let r;
    if (e == this.dom && this.contentDOM)
      r = t > Wt(this.contentDOM);
    else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) {
      let s = e.compareDocumentPosition(this.contentDOM);
      s & 16 ? r = t > Array.from(e.childNodes).findIndex((o) => o.contains(this.contentDOM)) : r = !(s & 4);
    } else if (this.dom.firstChild) {
      if (t == 0)
        for (let s = e; ; s = s.parentNode) {
          if (s == this.dom) {
            r = !1;
            break;
          }
          if (s.previousSibling)
            break;
        }
      if (r == null && t == e.childNodes.length)
        for (let s = e; ; s = s.parentNode) {
          if (s == this.dom) {
            r = !0;
            break;
          }
          if (s.nextSibling)
            break;
        }
    }
    return r ?? i > 0 ? this.posAtEnd : this.posAtStart;
  }
  nearestDesc(e, t = !1) {
    for (let i = !0, r = e; r; r = r.parentNode) {
      let s = this.getDesc(r), o;
      if (s && (!t || s.node))
        if (i && (o = s.nodeDOM) && !(ee(o) ? cr(o, e) : o == e))
          i = !1;
        else
          return s;
    }
  }
  getDesc(e) {
    let t = e.pmViewDesc;
    for (let i = t; i; i = i.parent)
      if (i == this)
        return t;
  }
  posFromDOM(e, t, i) {
    for (let r = e; r; r = r.parentNode) {
      let s = this.getDesc(r);
      if (s)
        return s.localPosFromDOM(e, t, i);
    }
    return -1;
  }
  // Find the desc for the node after the given pos, if any. (When a
  // parent node overrode rendering, there might not be one.)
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
      if (e < s)
        return r.descAt(e - i - r.border);
      i = s;
    }
  }
  domFromPos(e, t) {
    if (!this.contentDOM)
      return { node: this.dom, offset: 0, atom: e + 1 };
    let i = 0, r = 0;
    for (let s = 0; i < this.children.length; i++) {
      let o = this.children[i], a = s + o.size;
      if (a > e) {
        r = e - s;
        break;
      }
      s = a;
    }
    if (r)
      return this.children[i].domFromPos(r - this.children[i].border, t);
    for (; i > 0; i--) {
      let s = this.children[i - 1];
      if (s.size || !(s instanceof pu || s instanceof hu && s.side >= 0))
        break;
    }
    if (t <= 0) {
      let s, o = !0;
      for (; s = i ? this.children[i - 1] : null, !(!s || s.dom.parentNode == this.contentDOM); i--, o = !1)
        ;
      return s && t && o && !s.border && !s.domAtom ? s.domFromPos(s.size, t) : { node: this.contentDOM, offset: s ? Wt(s.dom) + 1 : 0 };
    } else {
      let s, o = !0;
      for (; s = i < this.children.length ? this.children[i] : null, !(!s || s.dom.parentNode == this.contentDOM); i++, o = !1)
        ;
      return s && o && !s.border && !s.domAtom ? s.domFromPos(0, t) : { node: this.contentDOM, offset: s ? Wt(s.dom) : this.contentDOM.childNodes.length };
    }
  }
  // Used to find a DOM range in a single parent for a given changed
  // range.
  parseRange(e, t, i = 0) {
    if (this.children.length == 0)
      return { node: this.contentDOM, from: e, to: t, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
    let r = -1, s = -1;
    for (let o = i, a = 0; ; a++) {
      let l = this.children[a], d = o + l.size;
      if (r == -1 && e <= d) {
        let u = o + l.border;
        if (e >= u && t <= d - l.border && l.node && l.contentDOM && this.contentDOM.contains(l.contentDOM))
          return l.parseRange(e, t, u);
        e = o;
        for (let f = a; f > 0; f--) {
          let h = this.children[f - 1];
          if (h.size && h.dom.parentNode == this.contentDOM && !h.emptyChildAt(1)) {
            r = Wt(h.dom) + 1;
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
    return { node: this.contentDOM, from: e, to: t, fromOffset: r, toOffset: s };
  }
  emptyChildAt(e) {
    if (this.border || !this.contentDOM || !this.children.length)
      return !1;
    let t = this.children[e < 0 ? 0 : this.children.length - 1];
    return t.size == 0 || t.emptyChildAt(e);
  }
  domAfterPos(e) {
    let { node: t, offset: i } = this.domFromPos(e, 0);
    if (!ee(t) || i == t.childNodes.length)
      throw new RangeError("No node after pos " + e);
    return t.childNodes[i];
  }
  // View descs are responsible for setting any selection that falls
  // entirely inside of them, so that custom implementations can do
  // custom things with the selection. Note that this falls apart when
  // a selection starts in such a node and ends in another, in which
  // case we just use whatever domFromPos produces as a best effort.
  setSelection(e, t, i, r = !1) {
    let s = Math.min(e, t), o = Math.max(e, t);
    for (let p = 0, m = 0; p < this.children.length; p++) {
      let y = this.children[p], k = m + y.size;
      if (s > m && o < k)
        return y.setSelection(e - m - y.border, t - m - y.border, i, r);
      m = k;
    }
    let a = this.domFromPos(e, e ? -1 : 1), l = t == e ? a : this.domFromPos(t, t ? -1 : 1), d = i.root.getSelection(), u = i.domSelectionRange(), f = !1;
    if ((Mn || Qt) && e == t) {
      let { node: p, offset: m } = a;
      if (Nt(p)) {
        if (f = !!(m && p.nodeValue[m - 1] == `
`), f && m == p.nodeValue.length)
          for (let y = p, k; y; y = y.parentNode) {
            if (k = y.nextSibling) {
              k.nodeName == "BR" && (a = l = { node: k.parentNode, offset: Wt(k) + 1 });
              break;
            }
            let w = y.pmViewDesc;
            if (w && w.node && w.node.isBlock)
              break;
          }
      } else {
        let y = p.childNodes[m - 1];
        f = y && (y.nodeName == "BR" || y.contentEditable == "false");
      }
    }
    if (Mn && u.focusNode && u.focusNode != l.node && ee(u.focusNode)) {
      let p = u.focusNode.childNodes[u.focusOffset];
      p && p.contentEditable == "false" && (r = !0);
    }
    if (!(r || f && Qt) && lr(a.node, a.offset, u.anchorNode, u.anchorOffset) && lr(l.node, l.offset, u.focusNode, u.focusOffset))
      return;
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
  // Remove a subtree of the element tree that has been touched
  // by a DOM change, so that the next update will redraw it.
  markDirty(e, t) {
    for (let i = 0, r = 0; r < this.children.length; r++) {
      let s = this.children[r], o = i + s.size;
      if (i == o ? e <= o && t >= i : e < o && t > i) {
        let a = i + s.border, l = o - s.border;
        if (e >= a && t <= l) {
          this.dirty = e == i || t == o ? Xi : gc, e == a && t == l && (s.contentLost || s.dom.parentNode != this.contentDOM) ? s.dirty = $n : s.markDirty(e - a, t - a);
          return;
        } else
          s.dirty = s.dom == s.contentDOM && s.dom.parentNode == this.contentDOM && !s.children.length ? Xi : $n;
      }
      i = o;
    }
    this.dirty = Xi;
  }
  markParentsDirty() {
    let e = 1;
    for (let t = this.parent; t; t = t.parent, e++) {
      let i = e == 1 ? Xi : gc;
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
class hu extends _s {
  constructor(e, t, i, r) {
    let s, o = t.type.toDOM;
    if (typeof o == "function" && (o = o(i, () => {
      if (!s)
        return r;
      if (s.parent)
        return s.parent.posBeforeChild(s);
    })), !t.type.spec.raw) {
      let a = ee(o) ? o : document.createElement("span");
      a != o && (a.appendChild(o), o = a), a.hasAttribute("contenteditable") || (a.contentEditable = "false"), a.classList.add("ProseMirror-widget");
    }
    super(e, [], o, null), this.widget = t, this.widget = t, s = this;
  }
  matchesWidget(e) {
    return this.dirty == zn && e.type.eq(this.widget.type);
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
class zi extends _s {
  constructor(e, t, i, r, s) {
    super(e, [], i, r), this.mark = t, this.spec = s;
  }
  static create(e, t, i, r) {
    let s = r.nodeViews[t.type.name], o = s && s(t, r, i);
    return (!o || !o.dom) && (o = ur.renderSpec(document, t.type.spec.toDOM(t, i), null, t.attrs)), new zi(e, t, o.dom, o.contentDOM || o.dom, o);
  }
  parseRule() {
    return this.dirty & $n || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
  }
  matchesMark(e) {
    return this.dirty != $n && this.mark.eq(e);
  }
  markDirty(e, t) {
    if (super.markDirty(e, t), this.dirty != zn) {
      let i = this.parent;
      for (; !i.node; )
        i = i.parent;
      i.dirty < this.dirty && (i.dirty = this.dirty), this.dirty = zn;
    }
  }
  slice(e, t, i) {
    let r = zi.create(this.parent, this.mark, !0, i), s = this.children, o = this.size;
    t < o && (s = Pa(s, t, o, i)), e > 0 && (s = Pa(s, 0, e, i));
    for (let a = 0; a < s.length; a++)
      s[a].parent = r;
    return r.children = s, r;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
}
class Bi extends _s {
  constructor(e, t, i, r, s, o, a) {
    super(e, [], s, o), this.node = t, this.outerDeco = i, this.innerDeco = r, this.nodeDOM = a;
  }
  // By default, a node is rendered using the `toDOM` method from the
  // node type spec. But client code can use the `nodeViews` spec to
  // supply a custom node view, which can influence various aspects of
  // the way the node works.
  //
  // (Using subclassing for this was intentionally decided against,
  // since it'd require exposing a whole slew of finicky
  // implementation details to the user code that they probably will
  // never need.)
  static create(e, t, i, r, s, o) {
    let a = s.nodeViews[t.type.name], l, d = a && a(t, s, () => {
      if (!l)
        return o;
      if (l.parent)
        return l.parent.posBeforeChild(l);
    }, i, r), u = d && d.dom, f = d && d.contentDOM;
    if (t.isText) {
      if (!u)
        u = document.createTextNode(t.text);
      else if (!Nt(u))
        throw new RangeError("Text must be rendered as a DOM text node");
    } else u || ({ dom: u, contentDOM: f } = ur.renderSpec(document, t.type.spec.toDOM(t), null, t.attrs));
    !f && !t.isText && u.nodeName != "BR" && (u.hasAttribute("contenteditable") || (u.contentEditable = "false"), t.type.spec.draggable && (u.draggable = !0));
    let h = u;
    return u = bu(u, i, t), d ? l = new cm(e, t, i, r, u, f || null, h, d) : t.isText ? new Lo(e, t, i, r, u, h) : new Bi(e, t, i, r, u, f || null, h);
  }
  parseRule(e) {
    if (this.node.type.spec.reparseInView)
      return null;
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
        let i = e && e.find((r) => ee(r) && e.indexOf(r.parentNode) < 0 && this.dom.contains(r));
        i ? t.contentElement = i : t.getContent = () => N.empty;
      }
    }
    return t;
  }
  matchesNode(e, t, i) {
    return this.dirty == zn && e.eq(this.node) && xo(t, this.outerDeco) && i.eq(this.innerDeco);
  }
  get size() {
    return this.node.nodeSize;
  }
  get border() {
    return this.node.isLeaf ? 0 : 1;
  }
  // Syncs `this.children` to match `this.node.content` and the local
  // decorations, possibly introducing nesting for marks. Then, in a
  // separate step, syncs the DOM inside `this.contentDOM` to
  // `this.children`.
  updateChildren(e, t) {
    let i = this.node.inlineContent, r = t, s = e.composing ? this.localCompositionInfo(e, t) : null, o = s && s.pos > -1 ? s : null, a = s && s.pos < 0, l = new um(this, o && o.node, e), d = this.node.inlineContent, u = d && this.node.isBlock;
    pm(this.node, this.innerDeco, (f, h, p) => {
      f.spec.marks ? l.syncToMarks(f.spec.marks, i, e, h) : f.type.side >= 0 && !p && l.syncToMarks(h == this.node.childCount ? Ue.none : this.node.child(h).marks, i, e, h), l.placeWidget(f, e, r);
    }, (f, h, p, m) => {
      l.syncToMarks(f.marks, i, e, m), u && f.isAtom && !f.isText && l.addHackNode("IMG", l.top);
      let y;
      l.findNodeMatch(f, h, p, m) || a && e.state.selection.from > r && e.state.selection.to < r + f.nodeSize && (y = l.findIndexWithChild(s.node)) > -1 && l.updateNodeAt(f, h, p, y, e) || l.updateNextNode(f, h, p, e, m, r) || l.addNode(f, h, p, e, r), r += f.nodeSize, d && (u = f.isAtom && !f.isText);
    }), l.syncToMarks([], i, e, 0), this.node.isTextblock && l.addTextblockHacks(), l.destroyRest(), (l.changed || this.dirty == Xi) && (o && this.protectLocalComposition(e, o), mu(this.contentDOM, this.children, e), Pr && mm(this.dom));
  }
  localCompositionInfo(e, t) {
    let { from: i, to: r } = e.state.selection;
    if (!(e.state.selection instanceof oe) || i < t || r > t + this.node.content.size)
      return null;
    let s = e.input.compositionNode;
    if (!s || !this.dom.contains(s.parentNode))
      return null;
    if (this.node.inlineContent) {
      let o = s.nodeValue, a = gm(this.node.content, o, i - t, r - t);
      return a < 0 ? null : { node: s, pos: a, text: o };
    } else
      return { node: s, pos: -1, text: "" };
  }
  protectLocalComposition(e, { node: t, pos: i, text: r }) {
    if (this.getDesc(t))
      return;
    let s = t;
    for (; s.parentNode != this.contentDOM; s = s.parentNode) {
      for (; s.previousSibling; )
        s.parentNode.removeChild(s.previousSibling);
      for (; s.nextSibling; )
        s.parentNode.removeChild(s.nextSibling);
      s.pmViewDesc && (s.pmViewDesc = void 0);
    }
    let o = new lm(this, s, t, r);
    e.input.compositionNodes.push(o), this.children = Pa(this.children, i, i + r.length, e, o);
  }
  // If this desc must be updated to match the given node decoration,
  // do so and return true.
  update(e, t, i, r) {
    return this.dirty == $n || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, t, i, r), !0);
  }
  updateInner(e, t, i, r) {
    this.updateOuterDeco(t), this.node = e, this.innerDeco = i, this.contentDOM && this.updateChildren(r, this.posAtStart), this.dirty = zn;
  }
  updateOuterDeco(e) {
    if (xo(e, this.outerDeco))
      return;
    let t = !ee(this.nodeDOM), i = this.dom;
    this.dom = gu(this.dom, this.nodeDOM, Ra(this.outerDeco, this.node, t), Ra(e, this.node, t)), this.dom != i && (i.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
  }
  // Mark this node as being the selected node.
  selectNode() {
    ee(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
  }
  // Remove selected node marking from this node.
  deselectNode() {
    ee(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
  }
  get domAtom() {
    return this.node.isAtom;
  }
}
function bc(n, e, t, i, r) {
  bu(i, e, n);
  let s = new Bi(void 0, n, e, t, i, i, i);
  return s.contentDOM && s.updateChildren(r, 0), s;
}
class Lo extends Bi {
  constructor(e, t, i, r, s, o) {
    super(e, t, i, r, s, null, o);
  }
  parseRule() {
    let e = this.nodeDOM.parentNode;
    for (; e && e != this.dom && !e.pmIsDeco; )
      e = e.parentNode;
    return { skip: e || !0 };
  }
  update(e, t, i, r) {
    return this.dirty == $n || this.dirty != zn && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(t), (this.dirty != zn || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, r.trackWrites == this.nodeDOM && (r.trackWrites = null)), this.node = e, this.dirty = zn, !0);
  }
  inParent() {
    let e = this.parent.contentDOM;
    for (let t = this.nodeDOM; t; t = t.parentNode)
      if (t == e)
        return !0;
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
    return new Lo(this.parent, r, this.outerDeco, this.innerDeco, s, s);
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
    return this.dirty == zn && this.dom.nodeName == e;
  }
  get domAtom() {
    return !0;
  }
  get ignoreForCoords() {
    return this.dom.nodeName == "IMG";
  }
}
class cm extends Bi {
  constructor(e, t, i, r, s, o, a, l) {
    super(e, t, i, r, s, o, a), this.spec = l;
  }
  // A custom `update` method gets to decide whether the update goes
  // through. If it does, and there's a `contentDOM` node, our logic
  // updates the children.
  update(e, t, i, r) {
    if (this.dirty == $n)
      return !1;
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
function mu(n, e, t) {
  let i = n.firstChild, r = !1;
  for (let s = 0; s < e.length; s++) {
    let o = e[s], a = o.dom;
    if (a.parentNode == n) {
      for (; a != i; )
        i = yc(i), r = !0;
      i = i.nextSibling;
    } else
      r = !0, n.insertBefore(a, i);
    if (o instanceof zi) {
      let l = i ? i.previousSibling : n.lastChild;
      mu(o.contentDOM, o.children, t), i = l ? l.nextSibling : n.firstChild;
    }
  }
  for (; i; )
    i = yc(i), r = !0;
  r && t.trackWrites == n && (t.trackWrites = null);
}
const gs = function(n) {
  n && (this.nodeName = n);
};
gs.prototype = /* @__PURE__ */ Object.create(null);
const Qi = [new gs()];
function Ra(n, e, t) {
  if (n.length == 0)
    return Qi;
  let i = t ? Qi[0] : new gs(), r = [i];
  for (let s = 0; s < n.length; s++) {
    let o = n[s].type.attrs;
    if (o) {
      o.nodeName && r.push(i = new gs(o.nodeName));
      for (let a in o) {
        let l = o[a];
        l != null && (t && r.length == 1 && r.push(i = new gs(e.isInline ? "span" : "div")), a == "class" ? i.class = (i.class ? i.class + " " : "") + l : a == "style" ? i.style = (i.style ? i.style + ";" : "") + l : a != "nodeName" && (i[a] = l));
      }
    }
  }
  return r;
}
function gu(n, e, t, i) {
  if (t == Qi && i == Qi)
    return e;
  let r = e;
  for (let s = 0; s < i.length; s++) {
    let o = i[s], a = t[s];
    if (s) {
      let l;
      a && a.nodeName == o.nodeName && r != n && (l = r.parentNode) && l.nodeName.toLowerCase() == o.nodeName || (l = document.createElement(o.nodeName), l.pmIsDeco = !0, l.appendChild(r), a = Qi[0]), r = l;
    }
    dm(r, a || Qi[0], o);
  }
  return r;
}
function dm(n, e, t) {
  for (let i in e)
    i != "class" && i != "style" && i != "nodeName" && !(i in t) && n.removeAttribute(i);
  for (let i in t)
    i != "class" && i != "style" && i != "nodeName" && t[i] != e[i] && n.setAttribute(i, t[i]);
  if (e.class != t.class) {
    let i = e.class ? e.class.split(" ").filter(Boolean) : [], r = t.class ? t.class.split(" ").filter(Boolean) : [];
    for (let s = 0; s < i.length; s++)
      r.indexOf(i[s]) == -1 && n.classList.remove(i[s]);
    for (let s = 0; s < r.length; s++)
      i.indexOf(r[s]) == -1 && n.classList.add(r[s]);
    n.classList.length == 0 && n.removeAttribute("class");
  }
  if (e.style != t.style) {
    if (e.style) {
      let i = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, r;
      for (; r = i.exec(e.style); )
        n.style.removeProperty(r[1]);
    }
    t.style && (n.style.cssText += t.style);
  }
}
function bu(n, e, t) {
  return gu(n, n, Qi, Ra(e, t, !ee(n)));
}
function xo(n, e) {
  if (n.length != e.length)
    return !1;
  for (let t = 0; t < n.length; t++)
    if (!n[t].type.eq(e[t].type))
      return !1;
  return !0;
}
function yc(n) {
  let e = n.nextSibling;
  return n.parentNode.removeChild(n), e;
}
class um {
  constructor(e, t, i) {
    this.lock = t, this.view = i, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = fm(e.node.content, e);
  }
  // Destroy and remove the children between the given indices in
  // `this.top`.
  destroyBetween(e, t) {
    if (e != t) {
      for (let i = e; i < t; i++)
        this.top.children[i].destroy();
      this.top.children.splice(e, t - e), this.changed = !0;
    }
  }
  // Destroy all remaining children in `this.top`.
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  // Sync the current stack of mark descs with the given array of
  // marks, reusing existing mark descs when possible.
  syncToMarks(e, t, i, r) {
    let s = 0, o = this.stack.length >> 1, a = Math.min(o, e.length);
    for (; s < a && (s == o - 1 ? this.top : this.stack[s + 1 << 1]).matchesMark(e[s]) && e[s].type.spec.spanning !== !1; )
      s++;
    for (; s < o; )
      this.destroyRest(), this.top.dirty = zn, this.index = this.stack.pop(), this.top = this.stack.pop(), o--;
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
        u instanceof zi && u.dirty != $n && u.mark.type == e[o].type && u.spec.update && !this.isLocked(u.dom) && u.spec.update(e[o]) && (u.mark = e[o], l = this.index, this.changed = !0);
      }
      if (l > -1)
        l > this.index && (this.changed = !0, this.destroyBetween(this.index, l)), this.top = this.top.children[this.index];
      else {
        let u = zi.create(this.top, e[o], t, i);
        this.top.children.splice(this.index, 0, u), this.top = u, this.changed = !0;
      }
      this.index = 0, o++;
    }
  }
  // Try to find a node desc matching the given data. Skip over it and
  // return true when successful.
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
    return o.dirty == $n && o.dom == o.contentDOM && (o.dirty = Xi), o.update(e, t, i, s) ? (this.destroyBetween(this.index, r), this.index++, !0) : !1;
  }
  findIndexWithChild(e) {
    for (; ; ) {
      let t = e.parentNode;
      if (!t)
        return -1;
      if (t == this.top.contentDOM) {
        let i = e.pmViewDesc;
        if (i) {
          for (let r = this.index; r < this.top.children.length; r++)
            if (this.top.children[r] == i)
              return r;
        }
        return -1;
      }
      e = t;
    }
  }
  // Try to update the next node, if any, to the given data. Checks
  // pre-matches to avoid overwriting nodes that could still be used.
  updateNextNode(e, t, i, r, s, o) {
    for (let a = this.index; a < this.top.children.length; a++) {
      let l = this.top.children[a];
      if (l instanceof Bi) {
        let d = this.preMatch.matched.get(l);
        if (d != null && d != s)
          return !1;
        let u = l.dom, f, h = this.isLocked(u) && !(e.isText && l.node && l.node.isText && l.nodeDOM.nodeValue == e.text && l.dirty != $n && xo(t, l.outerDeco));
        if (!h && l.update(e, t, i, r))
          return this.destroyBetween(this.index, a), l.dom != u && (this.changed = !0), this.index++, !0;
        if (!h && (f = this.recreateWrapper(l, e, t, i, r, o)))
          return this.destroyBetween(this.index, a), this.top.children[this.index] = f, f.contentDOM && (f.dirty = Xi, f.updateChildren(r, o + 1), f.dirty = zn), this.changed = !0, this.index++, !0;
        break;
      }
    }
    return !1;
  }
  // When a node with content is replaced by a different node with
  // identical content, move over its children.
  recreateWrapper(e, t, i, r, s, o) {
    if (e.dirty || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !xo(i, e.outerDeco) || !r.eq(e.innerDeco))
      return null;
    let a = Bi.create(this.top, t, i, r, s, o);
    if (a.contentDOM) {
      a.children = e.children, e.children = [];
      for (let l of a.children)
        l.parent = a;
    }
    return e.destroy(), a;
  }
  // Insert the node as a newly created node desc.
  addNode(e, t, i, r, s) {
    let o = Bi.create(this.top, e, t, i, r, s);
    o.contentDOM && o.updateChildren(r, s + 1), this.top.children.splice(this.index++, 0, o), this.changed = !0;
  }
  placeWidget(e, t, i) {
    let r = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (r && r.matchesWidget(e) && (e == r.widget || !r.widget.type.toDOM.parentNode))
      this.index++;
    else {
      let s = new hu(this.top, e, t, i);
      this.top.children.splice(this.index++, 0, s), this.changed = !0;
    }
  }
  // Make sure a textblock looks and behaves correctly in
  // contentEditable.
  addTextblockHacks() {
    let e = this.top.children[this.index - 1], t = this.top;
    for (; e instanceof zi; )
      t = e, e = t.children[t.children.length - 1];
    (!e || // Empty textblock
    !(e instanceof Lo) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((Qt || qt) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", t), this.addHackNode("BR", this.top));
  }
  addHackNode(e, t) {
    if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e))
      this.index++;
    else {
      let i = document.createElement(e);
      e == "IMG" && (i.className = "ProseMirror-separator", i.alt = ""), e == "BR" && (i.className = "ProseMirror-trailingBreak");
      let r = new pu(this.top, [], i, null);
      t != this.top ? t.children.push(r) : t.children.splice(this.index++, 0, r), this.changed = !0;
    }
  }
  isLocked(e) {
    return this.lock && (e == this.lock || ee(e) && e.contains(this.lock.parentNode));
  }
}
function fm(n, e) {
  let t = e, i = t.children.length, r = n.childCount, s = /* @__PURE__ */ new Map(), o = [];
  e: for (; r > 0; ) {
    let a;
    for (; ; )
      if (i) {
        let d = t.children[i - 1];
        if (d instanceof zi)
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
      if (l != n.child(r - 1))
        break;
      --r, s.set(a, r), o.push(a);
    }
  }
  return { index: r, matched: s, matches: o.reverse() };
}
function hm(n, e) {
  return n.type.side - e.type.side;
}
function pm(n, e, t, i) {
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
      let k = r[o++];
      k.widget && (u ? (f || (f = [u])).push(k) : u = k);
    }
    if (u)
      if (f) {
        f.sort(hm);
        for (let k = 0; k < f.length; k++)
          t(f[k], d, !!l);
      } else
        t(u, d, !!l);
    let h, p;
    if (l)
      p = -1, h = l, l = null;
    else if (d < n.childCount)
      p = d, h = n.child(d++);
    else
      break;
    for (let k = 0; k < a.length; k++)
      a[k].to <= s && a.splice(k--, 1);
    for (; o < r.length && r[o].from <= s && r[o].to > s; )
      a.push(r[o++]);
    let m = s + h.nodeSize;
    if (h.isText) {
      let k = m;
      o < r.length && r[o].from < k && (k = r[o].from);
      for (let w = 0; w < a.length; w++)
        a[w].to < k && (k = a[w].to);
      k < m && (l = h.cut(k - s), h = h.cut(0, k - s), m = k, p = -1);
    } else
      for (; o < r.length && r[o].to < m; )
        o++;
    let y = h.isInline && !h.isLeaf ? a.filter((k) => !k.inline) : a.slice();
    i(h, y, e.forChild(s, h), p), s = m;
  }
}
function mm(n) {
  if (n.nodeName == "UL" || n.nodeName == "OL") {
    let e = n.style.cssText;
    n.style.cssText = e + "; list-style: square !important", window.getComputedStyle(n).listStyle, n.style.cssText = e;
  }
}
function gm(n, e, t, i) {
  for (let r = 0, s = 0; r < n.childCount && s <= i; ) {
    let o = n.child(r++), a = s;
    if (s += o.nodeSize, !o.isText)
      continue;
    let l = o.text;
    for (; r < n.childCount; ) {
      let d = n.child(r++);
      if (s += d.nodeSize, !d.isText)
        break;
      l += d.text;
    }
    if (s >= t) {
      if (s >= i && l.slice(i - e.length - a, i - a) == e)
        return i - e.length;
      let d = a < i ? l.lastIndexOf(e, i - a - 1) : -1;
      if (d >= 0 && d + e.length + a >= t)
        return a + d;
      if (t == i && l.length >= i + e.length - a && l.slice(i - a, i - a + e.length) == e)
        return i;
    }
  }
  return -1;
}
function Pa(n, e, t, i, r) {
  let s = [];
  for (let o = 0, a = 0; o < n.length; o++) {
    let l = n[o], d = a, u = a += l.size;
    d >= t || u <= e ? s.push(l) : (d < e && s.push(l.slice(0, e - d, i)), r && (s.push(r), r = void 0), u > t && s.push(l.slice(t - d, l.size, i)));
  }
  return s;
}
function nl(n, e = null) {
  let t = n.domSelectionRange(), i = n.state.doc;
  if (!t.focusNode)
    return null;
  let r = n.docView.nearestDesc(t.focusNode), s = r && r.size == 0, o = n.docView.posFromDOM(t.focusNode, t.focusOffset, 1);
  if (o < 0)
    return null;
  let a = i.resolve(o), l, d;
  if (zo(t)) {
    for (l = o; r && !r.node; )
      r = r.parent;
    if (r && r.node.isAtom && ie.isSelectable(r.node) && r.parent && !(r.node.isInline && Wp(t.focusNode, t.focusOffset, r.dom))) {
      let f = r.posBefore;
      d = new ie(o == f ? a : i.resolve(f));
    } else if (Mn && e == "key" && o > n.state.selection.to && ee(t.focusNode) && t.focusOffset == t.focusNode.childNodes.length && r && r.posAtStart > n.state.selection.to)
      for (let f = t.focusNode; ; f = f.parentNode) {
        if (getComputedStyle(f).overflow != "visible") {
          d = Se.findFrom(i.resolve(r.posAtStart), 1);
          break;
        }
        if (f == r.dom || f.nextSibling || !f.parentNode || !ee(f.parentNode))
          break;
      }
  } else {
    if (t instanceof n.dom.ownerDocument.defaultView.Selection && t.rangeCount > 1) {
      let f = o, h = o;
      for (let p = 0; p < t.rangeCount; p++) {
        let m = t.getRangeAt(p);
        f = Math.min(f, n.docView.posFromDOM(m.startContainer, m.startOffset, 1)), h = Math.max(h, n.docView.posFromDOM(m.endContainer, m.endOffset, -1));
      }
      if (f < 0)
        return null;
      [l, o] = h == n.state.selection.anchor ? [h, f] : [f, h], a = i.resolve(o);
    } else
      l = n.docView.posFromDOM(t.anchorNode, t.anchorOffset, 1);
    if (l < 0)
      return null;
  }
  let u = i.resolve(l);
  if (!d) {
    let f = e == "pointer" || n.state.selection.head < a.pos && !s ? 1 : -1;
    d = il(n, u, a, f);
  }
  return d;
}
function yu(n) {
  return n.editable ? n.hasFocus() : ku(n) && document.activeElement && document.activeElement.contains(n.dom);
}
function mi(n, e = !1) {
  let t = n.state.selection;
  if (vu(n, t), !yu(n))
    return;
  let i = n.input.mouseDown;
  if (!e && qt && i) {
    let r = n.domSelectionRange(), s = n.domObserver.currentSelection;
    if (r.anchorNode && s.anchorNode && lr(r.anchorNode, r.anchorOffset, s.anchorNode, s.anchorOffset) && i.delaySelUpdate()) {
      n.domObserver.setCurSelection();
      return;
    }
  }
  if (n.domObserver.disconnectSelection(), n.cursorWrapper)
    ym(n);
  else {
    let { anchor: r, head: s } = t, o, a;
    vc && !(t instanceof oe) && (t.$from.parent.inlineContent || (o = kc(n, t.from)), !t.empty && !t.$from.parent.inlineContent && (a = kc(n, t.to))), n.docView.setSelection(r, s, n, e), vc && (o && wc(o), a && wc(a)), t.visible ? n.dom.classList.remove("ProseMirror-hideselection") : (n.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && bm(n));
  }
  n.domObserver.setCurSelection(), n.domObserver.connectSelection();
}
const vc = Qt || qt && su < 63;
function kc(n, e) {
  let { node: t, offset: i } = n.docView.domFromPos(e, 0), r = i < t.childNodes.length ? t.childNodes[i] : null, s = i ? t.childNodes[i - 1] : null;
  if (Qt && r && r.contentEditable == "false")
    return ha(r);
  if ((!r || r.contentEditable == "false") && (!s || s.contentEditable == "false")) {
    if (r)
      return ha(r);
    if (s)
      return ha(s);
  }
}
function ha(n) {
  return n.contentEditable = "true", Qt && n.draggable && (n.draggable = !1, n.wasDraggable = !0), n;
}
function wc(n) {
  n.contentEditable = "false", n.wasDraggable && (n.draggable = !0, n.wasDraggable = null);
}
function bm(n) {
  let e = n.dom.ownerDocument;
  e.removeEventListener("selectionchange", n.input.hideSelectionGuard);
  let t = n.domSelectionRange(), i = t.anchorNode, r = t.anchorOffset;
  e.addEventListener("selectionchange", n.input.hideSelectionGuard = () => {
    (t.anchorNode != i || t.anchorOffset != r) && (e.removeEventListener("selectionchange", n.input.hideSelectionGuard), setTimeout(() => {
      (!yu(n) || n.state.selection.visible) && n.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function ym(n) {
  let e = n.domSelection();
  if (!e)
    return;
  let t = n.cursorWrapper.dom, i = t.nodeName == "IMG";
  i ? e.collapse(t.parentNode, Wt(t) + 1) : e.collapse(t, 0), !i && !n.state.selection.visible && yn && Pi <= 11 && (t.disabled = !0, t.disabled = !1);
}
function vu(n, e) {
  if (e instanceof ie) {
    let t = n.docView.descAt(e.from);
    t != n.lastSelectedViewDesc && (xc(n), t && t.selectNode(), n.lastSelectedViewDesc = t);
  } else
    xc(n);
}
function xc(n) {
  n.lastSelectedViewDesc && (n.lastSelectedViewDesc.parent && n.lastSelectedViewDesc.deselectNode(), n.lastSelectedViewDesc = void 0);
}
function il(n, e, t, i) {
  return n.someProp("createSelectionBetween", (r) => r(n, e, t)) || oe.between(e, t, i);
}
function Sc(n) {
  return n.editable && !n.hasFocus() ? !1 : ku(n);
}
function ku(n) {
  let e = n.domSelectionRange();
  if (!e.anchorNode)
    return !1;
  try {
    return cr(n.dom, e.anchorNode) && (n.editable || cr(n.dom, e.focusNode));
  } catch {
    return !1;
  }
}
function vm(n) {
  let e = n.docView.domFromPos(n.state.selection.anchor, 0), t = n.domSelectionRange();
  return lr(e.node, e.offset, t.anchorNode, t.anchorOffset);
}
function za(n, e) {
  let { $anchor: t, $head: i } = n.selection, r = e > 0 ? t.max(i) : t.min(i), s = r.parent.inlineContent ? r.depth ? n.doc.resolve(e > 0 ? r.after() : r.before()) : null : r;
  return s && Se.findFrom(s, e);
}
function Oi(n, e) {
  return n.dispatch(n.state.tr.setSelection(e).scrollIntoView()), !0;
}
function Cc(n, e, t) {
  let i = n.state.selection;
  if (i instanceof oe)
    if (t.indexOf("s") > -1) {
      let { $head: r } = i, s = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter;
      if (!s || s.isText || !s.isLeaf)
        return !1;
      let o = n.state.doc.resolve(r.pos + s.nodeSize * (e < 0 ? -1 : 1));
      return Oi(n, new oe(i.$anchor, o));
    } else if (i.empty) {
      if (n.endOfTextblock(e > 0 ? "forward" : "backward")) {
        let r = za(n.state, e);
        return r && r instanceof ie ? Oi(n, r) : !1;
      } else if (!Pn || t.indexOf("m") < 0) {
        let r = i.$head, s = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter, o;
        if (!s || s.isText)
          return !1;
        let a = e < 0 ? r.pos - s.nodeSize : r.pos;
        return s.isAtom || (o = n.docView.descAt(a)) && !o.contentDOM ? ie.isSelectable(s) ? Oi(n, new ie(e < 0 ? n.state.doc.resolve(r.pos - s.nodeSize) : r)) : Oi(n, new oe(n.state.doc.resolve(e < 0 ? a : a + s.nodeSize))) : !1;
      }
    } else return !1;
  else {
    if (i instanceof ie && i.node.isInline)
      return Oi(n, new oe(e > 0 ? i.$to : i.$from));
    {
      let r = za(n.state, e);
      return r ? Oi(n, r) : !1;
    }
  }
}
function bs(n, e) {
  let t = n.pmViewDesc;
  return t ? t.size == 0 && (e < 0 || n.nextSibling || n.nodeName != "BR") : ee(n) && n.contentEditable == "false";
}
function Sr(n, e) {
  return e < 0 ? km(n) : wm(n);
}
function km(n) {
  let e = n.domSelectionRange(), t = e.focusNode, i = e.focusOffset;
  if (!t)
    return;
  let r, s, o = !1;
  for (Mn && ee(t) && i < Xt(t) && bs(t.childNodes[i], -1) && (o = !0); ; )
    if (i > 0) {
      if (!ee(t))
        break;
      let a = t.childNodes[i - 1];
      if (bs(a, -1))
        r = t, s = --i;
      else if (Nt(a))
        t = a, i = t.nodeValue.length;
      else
        break;
    } else {
      if (wu(t))
        break;
      {
        let a = t.previousSibling;
        for (; a && bs(a, -1); )
          r = t.parentNode, s = Wt(a), a = a.previousSibling;
        if (a)
          t = a, i = Xt(t);
        else {
          if (t = t.parentNode, t == n.dom)
            break;
          i = 0;
        }
      }
    }
  o ? Ba(n, t, i) : r && Ba(n, r, s);
}
function wm(n) {
  let e = n.domSelectionRange(), t = e.focusNode, i = e.focusOffset;
  if (!t)
    return;
  let r = Xt(t), s, o;
  for (; ; )
    if (i < r) {
      if (!ee(t))
        break;
      let a = t.childNodes[i];
      if (bs(a, 1))
        s = t, o = ++i;
      else
        break;
    } else {
      if (wu(t))
        break;
      {
        let a = t.nextSibling;
        for (; a && bs(a, 1); )
          s = a.parentNode, o = Wt(a) + 1, a = a.nextSibling;
        if (a)
          t = a, i = 0, r = Xt(t);
        else {
          if (t = t.parentNode, t == n.dom)
            break;
          i = r = 0;
        }
      }
    }
  s && Ba(n, s, o);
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
    if (Nt(t))
      return t;
    if (ee(t) && t.contentEditable == "false")
      break;
    n = t, e = 0;
  }
}
function Sm(n, e) {
  for (; n && !e && !Ds(n); )
    e = Wt(n), n = n.parentNode;
  for (; n && e; ) {
    let t = n.childNodes[e - 1];
    if (Nt(t))
      return t;
    if (ee(t) && t.contentEditable == "false")
      break;
    n = t, e = n.childNodes.length;
  }
}
function Ba(n, e, t) {
  if (!Nt(e)) {
    let o, a;
    (a = xm(e, t)) ? (e = a, t = 0) : (o = Sm(e, t)) && (e = o, t = o.nodeValue.length);
  }
  let i = n.domSelection(), r = n.domSelectionRange();
  if (!i)
    return;
  zo(r) ? i.collapse(e, t) : i.extend && (i.collapse(r.anchorNode, r.anchorOffset), i.extend(e, t)), n.domObserver.setCurSelection();
  let { state: s } = n;
  setTimeout(() => {
    n.state == s && mi(n);
  }, 50);
}
function Mc(n, e) {
  let t = n.state.doc.resolve(e);
  if (!(qt || ou) && t.parent.inlineContent) {
    let s = n.coordsAtPos(e);
    if (e > t.start()) {
      let o = n.coordsAtPos(e - 1), a = (o.top + o.bottom) / 2;
      if (a > s.top && a < s.bottom && Math.abs(o.left - s.left) > 1)
        return o.left < s.left ? "ltr" : "rtl";
    }
    if (e < t.end()) {
      let o = n.coordsAtPos(e + 1), a = (o.top + o.bottom) / 2;
      if (a > s.top && a < s.bottom && Math.abs(o.left - s.left) > 1)
        return o.left > s.left ? "ltr" : "rtl";
    }
  }
  let i = n.dom;
  for (let s = t.depth; s > 0; s--)
    if (t.node(s).isBlock) {
      i = n.nodeDOM(t.before(s)) || i;
      break;
    }
  return getComputedStyle(i).direction == "rtl" ? "rtl" : "ltr";
}
function Ec(n, e, t) {
  let i = n.state.selection;
  if (i instanceof oe && !i.empty || t.indexOf("s") > -1 || Pn && t.indexOf("m") > -1)
    return !1;
  let { $from: r, $to: s } = i;
  if (!r.parent.inlineContent || n.endOfTextblock(e < 0 ? "up" : "down")) {
    let o = za(n.state, e);
    if (o && o instanceof ie)
      return Oi(n, o);
  }
  if (!r.parent.inlineContent) {
    let o = e < 0 ? r : s, a = i instanceof Cn ? Se.near(o, e) : Se.findFrom(o, e);
    return a ? Oi(n, a) : !1;
  }
  return !1;
}
function Nc(n, e) {
  if (!(n.state.selection instanceof oe))
    return !0;
  let { $head: t, $anchor: i, empty: r } = n.state.selection;
  if (!t.sameParent(i))
    return !0;
  if (!r)
    return !1;
  if (n.endOfTextblock(e > 0 ? "forward" : "backward"))
    return !0;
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
  if (!Qt || n.state.selection.$head.parentOffset > 0)
    return !1;
  let { focusNode: e, focusOffset: t } = n.domSelectionRange();
  if (e && ee(e) && t == 0 && e.firstChild && ee(e.firstChild) && e.firstChild.contentEditable == "false") {
    let i = e.firstChild;
    Tc(n, i, "true"), setTimeout(() => Tc(n, i, "false"), 20);
  }
  return !1;
}
function Mm(n) {
  let e = "";
  return n.ctrlKey && (e += "c"), n.metaKey && (e += "m"), n.altKey && (e += "a"), n.shiftKey && (e += "s"), e;
}
function Em(n, e) {
  let t = e.keyCode, i = Mm(e);
  if (t == 8 || Pn && t == 72 && i == "c")
    return Nc(n, -1) || Sr(n, -1);
  if (t == 46 && !e.shiftKey || Pn && t == 68 && i == "c")
    return Nc(n, 1) || Sr(n, 1);
  if (t == 13 || t == 27)
    return !0;
  if (t == 37 || Pn && t == 66 && i == "c") {
    let r = t == 37 ? Mc(n, n.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return Cc(n, r, i) || Sr(n, r);
  } else if (t == 39 || Pn && t == 70 && i == "c") {
    let r = t == 39 ? Mc(n, n.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return Cc(n, r, i) || Sr(n, r);
  } else {
    if (t == 38 || Pn && t == 80 && i == "c")
      return Ec(n, -1, i) || Sr(n, -1);
    if (t == 40 || Pn && t == 78 && i == "c")
      return Cm(n) || Ec(n, 1, i) || Sr(n, 1);
    if (i == (Pn ? "m" : "c") && (t == 66 || t == 73 || t == 89 || t == 90))
      return !0;
  }
  return !1;
}
function rl(n, e) {
  n.someProp("transformCopied", (p) => {
    e = p(e, n);
  });
  let t = [], { content: i, openStart: r, openEnd: s } = e;
  for (; r > 1 && s > 1 && i.childCount == 1 && i.firstChild.childCount == 1; ) {
    r--, s--;
    let p = i.firstChild;
    t.push(p.type.name, p.attrs != p.type.defaultAttrs ? p.attrs : null), i = p.content;
  }
  let o = n.someProp("clipboardSerializer") || ur.fromSchema(n.state.schema), a = Nu(), l = a.createElement("div");
  l.appendChild(o.serializeFragment(i, { document: a }));
  let d = l.firstChild, u, f = 0;
  for (; d && ee(d) && (u = Eu[d.nodeName.toLowerCase()]); ) {
    for (let p = u.length - 1; p >= 0; p--) {
      let m = a.createElement(u[p]);
      for (; l.firstChild; )
        m.appendChild(l.firstChild);
      l.appendChild(m), f++;
    }
    d = l.firstChild;
  }
  d && ee(d) && d.setAttribute("data-pm-slice", `${r} ${s}${f ? ` -${f}` : ""} ${JSON.stringify(t)}`);
  let h = n.someProp("clipboardTextSerializer", (p) => p(e, n)) || e.content.textBetween(0, e.content.size, `

`);
  return { dom: l, text: h, slice: e };
}
function xu(n, e, t, i, r) {
  let s = r.parent.type.spec.code, o, a;
  if (!t && !e)
    return null;
  let l = !!e && (i || s || !t);
  if (l) {
    if (n.someProp("transformPastedText", (h) => {
      e = h(e, s || i, n);
    }), s)
      return a = new V(N.from(n.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), n.someProp("transformPasted", (h) => {
        a = h(a, n, !0);
      }), a;
    let f = n.someProp("clipboardTextParser", (h) => h(e, r, i, n));
    if (f)
      a = f;
    else {
      let h = r.marks(), { schema: p } = n.state, m = ur.fromSchema(p);
      o = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach((y) => {
        let k = o.appendChild(document.createElement("p"));
        y && k.appendChild(m.serializeNode(p.text(y, h)));
      });
    }
  } else
    n.someProp("transformPastedHTML", (f) => {
      t = f(t, n);
    }), o = Am(t), Bo && Dm(o);
  let d = o && o.querySelector("[data-pm-slice]"), u = d && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(d.getAttribute("data-pm-slice") || "");
  if (u && u[3])
    for (let f = +u[3]; f > 0; f--) {
      let h = o.firstChild;
      for (; h && !ee(h); )
        h = h.nextSibling;
      if (!h)
        break;
      o = h;
    }
  if (a || (a = (n.someProp("clipboardParser") || n.someProp("domParser") || Ri.fromSchema(n.state.schema)).parseSlice(o, {
    preserveWhitespace: !!(l || u),
    context: r,
    ruleFromNode(h) {
      return h.nodeName == "BR" && !h.nextSibling && h.parentNode && !Nm.test(h.parentNode.nodeName) ? { ignore: !0 } : null;
    }
  })), u)
    a = _m(Oc(a, +u[1], +u[2]), u[4]);
  else if (a = V.maxOpen(Tm(a.content, r), !0), a.openStart || a.openEnd) {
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
  if (n.childCount < 2)
    return n;
  for (let t = e.depth; t >= 0; t--) {
    let r = e.node(t).contentMatchAt(e.index(t)), s, o = [];
    if (n.forEach((a) => {
      if (!o)
        return;
      let l = r.findWrapping(a.type), d;
      if (!l)
        return o = null;
      if (d = o.length && s.length && Cu(l, s, a, o[o.length - 1], 0))
        o[o.length - 1] = d;
      else {
        o.length && (o[o.length - 1] = Mu(o[o.length - 1], s.length));
        let u = Su(a, l);
        o.push(u), r = r.matchType(u.type), s = l;
      }
    }), o)
      return N.from(o);
  }
  return n;
}
function Su(n, e, t = 0) {
  for (let i = e.length - 1; i >= t; i--)
    n = e[i].create(null, N.from(n));
  return n;
}
function Cu(n, e, t, i, r) {
  if (r < n.length && r < e.length && n[r] == e[r]) {
    let s = Cu(n, e, t, i.lastChild, r + 1);
    if (s)
      return i.copy(i.content.replaceChild(i.childCount - 1, s));
    if (i.contentMatchAt(i.childCount).matchType(r == n.length - 1 ? t.type : n[r + 1]))
      return i.copy(i.content.append(N.from(Su(t, n, r + 1))));
  }
}
function Mu(n, e) {
  if (e == 0)
    return n;
  let t = n.content.replaceChild(n.childCount - 1, Mu(n.lastChild, e - 1)), i = n.contentMatchAt(n.childCount).fillBefore(N.empty, !0);
  return n.copy(t.append(i));
}
function La(n, e, t, i, r, s) {
  let o = e < 0 ? n.firstChild : n.lastChild, a = o.content;
  return n.childCount > 1 && (s = 0), r < i - 1 && (a = La(a, e, t, i, r + 1, s)), r >= t && (a = e < 0 ? o.contentMatchAt(0).fillBefore(a, s <= r).append(a) : a.append(o.contentMatchAt(o.childCount).fillBefore(N.empty, !0))), n.replaceChild(e < 0 ? 0 : n.childCount - 1, o.copy(a));
}
function Oc(n, e, t) {
  return e < n.openStart && (n = new V(La(n.content, -1, e, n.openStart, 0, n.openEnd), e, n.openEnd)), t < n.openEnd && (n = new V(La(n.content, 1, t, n.openEnd, 0, 0), n.openStart, t)), n;
}
const Eu = {
  thead: ["table"],
  tbody: ["table"],
  tfoot: ["table"],
  caption: ["table"],
  colgroup: ["table"],
  col: ["table", "colgroup"],
  tr: ["table", "tbody"],
  td: ["table", "tbody", "tr"],
  th: ["table", "tbody", "tr"]
};
function Nu() {
  return document.implementation.createHTMLDocument("title");
}
let is = null;
function Om(n) {
  let e = window.trustedTypes;
  if (!e)
    return n;
  if (!is) {
    if (is = e.defaultPolicy)
      try {
        return is.createHTML(n);
      } catch {
      }
    is = e.createPolicy("ProseMirrorClipboard", { createHTML: (t) => t });
  }
  return is.createHTML(n);
}
function Am(n) {
  let e = /^(\s*<meta [^>]*>)*/.exec(n);
  e && (n = n.slice(e[0].length));
  let t = Nu(), i = t.body, r = /<([a-z][^>\s]+)/i.exec(n), s;
  if ((s = r && Eu[r[1].toLowerCase()]) && (n = s.map((o) => "<" + o + ">").join("") + n + s.map((o) => "</" + o + ">").reverse().join("")), i.innerHTML = Om(n), s)
    for (let o = 0; o < s.length; o++)
      i = i.querySelector(s[o]) || i;
  for (let o = 0; o < t.styleSheets.length; o++) {
    let a = t.styleSheets[o];
    for (let l = 0; l < a.rules.length; l++) {
      let d = a.rules[l];
      if (d instanceof CSSStyleRule) {
        let u = i.querySelectorAll(d.selectorText);
        for (let f = 0; f < u.length; f++)
          u[f].style.cssText += d.style.cssText;
      }
    }
  }
  return i;
}
function Dm(n) {
  let e = n.querySelectorAll(qt ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let t = 0; t < e.length; t++) {
    let i = e[t];
    i.childNodes.length == 1 && i.textContent == " " && i.parentNode && i.parentNode.replaceChild(n.ownerDocument.createTextNode(" "), i);
  }
}
function _m(n, e) {
  if (!n.size)
    return n;
  let t = n.content.firstChild.type.schema, i;
  try {
    i = JSON.parse(e);
  } catch {
    return n;
  }
  let { content: r, openStart: s, openEnd: o } = n;
  for (let a = i.length - 2; a >= 0; a -= 2) {
    let l = t.nodes[i[a]];
    if (!l || l.hasRequiredAttrs())
      break;
    try {
      r = N.from(l.create(i[a + 1], r));
    } catch {
      break;
    }
    s++, o++;
  }
  return new V(r, s, o);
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
    n.dom.addEventListener(e, n.input.eventHandlers[e] = (i) => {
      Bm(n, i) && !sl(n, i) && (n.editable || !(i.type in dn)) && t(n, i);
    }, Im[e] ? { passive: !0 } : void 0);
  }
  Qt && n.dom.addEventListener("input", () => null), Fa(n);
}
function hi(n, e) {
  n.input.lastSelectionOrigin = e, n.input.lastSelectionTime = Date.now();
}
function zm(n) {
  n.input.mouseDown && n.input.mouseDown.done(), n.domObserver.stop();
  for (let e in n.input.eventHandlers)
    n.dom.removeEventListener(e, n.input.eventHandlers[e]);
  clearTimeout(n.input.composingTimeout), clearTimeout(n.input.lastIOSEnterFallbackTimeout);
}
function Fa(n) {
  n.someProp("handleDOMEvents", (e) => {
    for (let t in e)
      n.input.eventHandlers[t] || n.dom.addEventListener(t, n.input.eventHandlers[t] = (i) => sl(n, i));
  });
}
function sl(n, e) {
  return n.someProp("handleDOMEvents", (t) => {
    let i = t[e.type];
    return i ? i(n, e) || e.defaultPrevented : !1;
  });
}
function Bm(n, e) {
  if (!e.bubbles)
    return !0;
  if (e.defaultPrevented)
    return !1;
  for (let t = e.target; t != n.dom; t = t.parentNode)
    if (!t || t.nodeType == 11 || t.pmViewDesc && t.pmViewDesc.stopEvent(e))
      return !1;
  return !0;
}
function Lm(n, e) {
  !sl(n, e) && cn[e.type] && (n.editable || !(e.type in dn)) && cn[e.type](n, e);
}
function Di(n, e) {
  let { input: t } = n;
  return t.lastKeyDispatched || n.composing ? !1 : (t.lastKeyDispatched = !0, typeof e == "string" && (e = Up(e == "Backspace" ? 8 : 13, e)), n.someProp("handleKeyDown", (i) => i(n, e)));
}
dn.keydown = (n, e) => {
  let t = e;
  if (n.input.shiftKey = t.keyCode == 16 || t.shiftKey, !Du(n) && (n.input.lastKeyCode = t.keyCode, n.input.lastKeyCodeTime = Date.now(), n.input.lastKeyDispatched = !1, !(fi && qt && t.keyCode == 13)))
    if (t.keyCode != 229 && n.domObserver.forceFlush(), Pr && t.keyCode == 13 && !t.ctrlKey && !t.altKey && !t.metaKey) {
      let i = Date.now();
      n.input.lastIOSEnter = i, n.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
        n.input.lastIOSEnter == i && (Di(n, "Enter"), n.input.lastIOSEnter = 0);
      }, 200);
    } else Di(n, t) || Em(n, t) ? t.preventDefault() : hi(n, "key");
};
dn.keyup = (n, e) => {
  e.keyCode == 16 && (n.input.shiftKey = !1);
};
dn.keypress = (n, e) => {
  let t = e;
  if (Du(n) || !t.charCode || t.ctrlKey && !t.altKey || Pn && t.metaKey)
    return;
  if (n.someProp("handleKeyPress", (r) => r(n, t))) {
    t.preventDefault();
    return;
  }
  let i = n.state.selection;
  if (!(i instanceof oe) || !i.$from.sameParent(i.$to)) {
    let r = String.fromCharCode(t.charCode), s = () => n.state.tr.insertText(r).scrollIntoView();
    !/[\r\n]/.test(r) && !n.someProp("handleTextInput", (o) => o(n, i.$from.pos, i.$to.pos, r, s)) && n.dispatch(s()), t.preventDefault();
  }
};
function Is(n) {
  return { left: n.clientX, top: n.clientY };
}
function Fm(n, e) {
  let t = e.x - n.clientX, i = e.y - n.clientY;
  return t * t + i * i < 100;
}
function ol(n, e, t, i, r) {
  if (i == -1)
    return !1;
  let s = n.state.doc.resolve(i);
  for (let o = s.depth + 1; o > 0; o--)
    if (n.someProp(e, (a) => o > s.depth ? a(n, t, s.nodeAfter, s.before(o), r, !0) : a(n, t, s.node(o), s.before(o), r, !1)))
      return !0;
  return !1;
}
function Rs(n, e, t) {
  if (n.focused || n.focus(), n.state.selection.eq(e))
    return;
  let i = n.state.tr.setSelection(e);
  i.setMeta("pointer", !0), n.dispatch(i);
}
function Vm(n, e) {
  if (e == -1)
    return !1;
  let t = n.state.doc.resolve(e), i = t.nodeAfter;
  return i && i.isAtom && ie.isSelectable(i) ? (Rs(n, new ie(t)), !0) : !1;
}
function jm(n, e) {
  if (e == -1)
    return !1;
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
  return r != null ? (Rs(n, ie.create(n.state.doc, r)), !0) : !1;
}
function Wm(n, e, t, i, r) {
  return ol(n, "handleClickOn", e, t, i) || n.someProp("handleClick", (s) => s(n, e, i)) || (r ? jm(n, t) : Vm(n, t));
}
function Um(n, e, t, i) {
  return ol(n, "handleDoubleClickOn", e, t, i) || n.someProp("handleDoubleClick", (r) => r(n, e, i));
}
function qm(n, e, t, i) {
  return ol(n, "handleTripleClickOn", e, t, i) || n.someProp("handleTripleClick", (r) => r(n, e, i)) || Km(n, t, i);
}
function Km(n, e, t) {
  if (t.button != 0)
    return !1;
  let i = Tu(n, e, !0), r = n.state.doc;
  return i ? (Rs(n, i), i instanceof oe && r.eq(n.state.doc) && (n.input.mouseDown = new Jm(n, i)), !0) : !1;
}
function Tu(n, e, t) {
  let i = n.state.doc;
  if (e == -1)
    return i.inlineContent ? oe.create(i, 0, i.content.size) : null;
  let r = i.resolve(e);
  for (let s = r.depth + 1; s > 0; s--) {
    let o = s > r.depth ? r.nodeAfter : r.node(s), a = r.before(s);
    if (o.inlineContent)
      return oe.create(i, a + 1, a + 1 + o.content.size);
    if (t && ie.isSelectable(o))
      return ie.create(i, a);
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
  let i = al(n), r = Date.now(), s = "singleClick";
  r - n.input.lastClick.time < 500 && Fm(t, n.input.lastClick) && !t[Ou] && n.input.lastClick.button == t.button && (n.input.lastClick.type == "singleClick" ? s = "doubleClick" : n.input.lastClick.type == "doubleClick" && (s = "tripleClick")), n.input.lastClick = { time: r, x: t.clientX, y: t.clientY, type: s, button: t.button }, n.input.mouseDown && n.input.mouseDown.done();
  let o = n.posAtCoords(Is(t));
  o && (s == "singleClick" ? n.input.mouseDown = new Hm(n, o, t, !!i) : (s == "doubleClick" ? Um : qm)(n, o.pos, o.inside, t) ? t.preventDefault() : hi(n, "pointer"));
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
  constructor(e, t, i, r) {
    super(e), this.pos = t, this.event = i, this.flushed = r, this.delayedSelectionSync = !1, this.startDoc = e.state.doc, this.selectNode = !!i[Ou], this.allowDefault = i.shiftKey;
    let s, o;
    if (t.inside > -1)
      s = e.state.doc.nodeAt(t.inside), o = t.inside;
    else {
      let u = e.state.doc.resolve(t.pos);
      s = u.parent, o = u.depth ? u.before() : 0;
    }
    const a = r ? null : i.target, l = a ? e.docView.nearestDesc(a, !0) : null;
    this.target = l && ee(l.nodeDOM) ? l.nodeDOM : null;
    let { selection: d } = e.state;
    i.button == 0 && (s.type.spec.draggable && s.type.spec.selectable !== !1 || d instanceof ie && d.from <= o && d.to > o) && (this.mightDrag = {
      node: s,
      pos: o,
      addAttr: !!(this.target && !this.target.draggable),
      setUneditable: !!(this.target && Mn && !this.target.hasAttribute("contentEditable"))
    }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = !0), this.mightDrag.setUneditable && setTimeout(() => {
      this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
    }, 20), this.view.domObserver.start()), hi(e, "pointer");
  }
  done() {
    super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => {
      this.view.isDestroyed || mi(this.view);
    });
  }
  up(e) {
    if (this.done(), !this.view.dom.contains(e.target))
      return;
    let t = this.pos;
    this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(Is(e))), this.updateAllowDefault(e), this.allowDefault || !t ? hi(this.view, "pointer") : Wm(this.view, t.pos, t.inside, e, this.selectNode) ? e.preventDefault() : e.button == 0 && (this.flushed || // Safari ignores clicks on draggable elements
    Qt && this.mightDrag && !this.mightDrag.node.isAtom || // Chrome will sometimes treat a node selection as a
    // cursor, but still report that the node is selected
    // when asked through getSelection. You'll then get a
    // situation where clicking at the point where that
    // (hidden) cursor is doesn't change the selection, and
    // thus doesn't get a reaction from ProseMirror. This
    // works around that.
    qt && !this.view.state.selection.visible && Math.min(Math.abs(t.pos - this.view.state.selection.from), Math.abs(t.pos - this.view.state.selection.to)) <= 2) ? (Rs(this.view, Se.near(this.view.state.doc.resolve(t.pos))), e.preventDefault()) : hi(this.view, "pointer");
  }
  move(e) {
    this.updateAllowDefault(e), hi(this.view, "pointer"), super.move(e);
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
    e.preventDefault(), hi(this.view, "pointer");
    let t = this.view.posAtCoords(Is(e)), i = t && Tu(this.view, t.inside, !1);
    if (!i)
      return;
    let { doc: r } = this.view.state, s = this.startSelection, [o, a] = i.from < s.from ? [s.to, i.from] : [s.from, i.to];
    Rs(this.view, oe.create(r, o, a));
  }
}
cn.touchstart = (n) => {
  n.input.lastTouch = Date.now(), al(n), hi(n, "pointer");
};
cn.touchmove = (n) => {
  n.input.lastTouch = Date.now(), hi(n, "pointer");
};
cn.contextmenu = (n) => al(n);
function Du(n, e) {
  return n.composing ? !0 : Qt && Math.abs(Date.now() - n.input.compositionEndedAt) < 500 ? (n.input.compositionEndedAt = -2e8, !0) : !1;
}
const $m = fi ? 5e3 : -1;
dn.compositionstart = dn.compositionupdate = (n) => {
  if (!n.composing) {
    n.domObserver.flush();
    let { state: e } = n, t = e.selection.$to;
    if (e.selection instanceof oe && e.selection.empty && (e.storedMarks || !t.textOffset && t.parentOffset && t.nodeBefore.marks.some((i) => i.type.spec.inclusive === !1) || qt && ou && Ym(n)))
      n.markCursor = n.state.storedMarks || t.marks(), So(n, !0), n.markCursor = null;
    else if (So(n, !e.selection.empty), Mn && e.selection.empty && t.parentOffset && !t.textOffset && t.nodeBefore.marks.length) {
      let i = n.domSelectionRange();
      for (let r = i.focusNode, s = i.focusOffset; r && ee(r) && s != 0; ) {
        let o = s < 0 ? r.lastChild : r.childNodes[s - 1];
        if (!o)
          break;
        if (Nt(o)) {
          let a = n.domSelection();
          a && a.collapse(o, o.nodeValue.length);
          break;
        } else
          r = o, s = -1;
      }
    }
    n.input.composing = !0;
  }
  _u(n, $m);
};
function Ym(n) {
  let { focusNode: e, focusOffset: t } = n.domSelectionRange();
  if (!e || !ee(e) || t >= e.childNodes.length)
    return !1;
  let i = e.childNodes[t];
  return ee(i) && i.contentEditable == "false";
}
dn.compositionend = (n, e) => {
  n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now(), n.input.compositionPendingChanges = n.domObserver.pendingRecords().length ? n.input.compositionID : 0, n.input.compositionNode = null, n.input.badSafariComposition ? n.domObserver.forceFlush() : n.input.compositionPendingChanges && Promise.resolve().then(() => n.domObserver.flush()), n.input.compositionID++, _u(n, 20));
};
function _u(n, e) {
  clearTimeout(n.input.composingTimeout), e > -1 && (n.input.composingTimeout = setTimeout(() => So(n), e));
}
function Iu(n) {
  for (n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now()); n.input.compositionNodes.length > 0; )
    n.input.compositionNodes.pop().markParentsDirty();
}
function Gm(n) {
  let e = n.domSelectionRange();
  if (!e.focusNode)
    return null;
  let t = Vp(e.focusNode, e.focusOffset), i = jp(e.focusNode, e.focusOffset);
  if (t && i && t != i) {
    let r = i.pmViewDesc, s = n.domObserver.lastChangedTextNode;
    if (t == s || i == s)
      return s;
    if (!r || !r.isText(i.nodeValue))
      return i;
    if (n.input.compositionNode == i) {
      let o = t.pmViewDesc;
      if (!(!o || !o.isText(t.nodeValue)))
        return i;
    }
  }
  return t || i;
}
function So(n, e = !1) {
  if (!(fi && n.domObserver.flushingSoon >= 0)) {
    if (n.domObserver.forceFlush(), Iu(n), e || n.docView && n.docView.dirty) {
      let t = nl(n), i = n.state.selection;
      return t && !t.eq(i) ? n.dispatch(n.state.tr.setSelection(t)) : (n.markCursor || e) && !i.$from.node(i.$from.sharedDepth(i.to)).inlineContent ? n.dispatch(n.state.tr.deleteSelection()) : n.updateState(n.state), !0;
    }
    return !1;
  }
}
function Xm(n, e) {
  if (!n.dom.parentNode)
    return;
  let t = n.dom.parentNode.appendChild(document.createElement("div"));
  t.appendChild(e), t.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let i = getSelection(), r = document.createRange();
  r.selectNodeContents(e), n.dom.blur(), i.removeAllRanges(), i.addRange(r), setTimeout(() => {
    t.parentNode && t.parentNode.removeChild(t), n.focus();
  }, 50);
}
const Ms = yn && Pi < 15 || Pr && Hp < 604;
cn.copy = dn.cut = (n, e) => {
  let t = e, i = n.state.selection, r = t.type == "cut";
  if (i.empty)
    return;
  let s = Ms ? null : t.clipboardData, o = i.content(), { dom: a, text: l } = rl(n, o);
  s ? (t.preventDefault(), s.clearData(), s.setData("text/html", a.innerHTML), s.setData("text/plain", l)) : Xm(n, a), r && n.dispatch(n.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function Qm(n) {
  return n.openStart == 0 && n.openEnd == 0 && n.content.childCount == 1 ? n.content.firstChild : null;
}
function Zm(n, e) {
  if (!n.dom.parentNode)
    return;
  let t = n.input.shiftKey || n.state.selection.$from.parent.type.spec.code, i = n.dom.parentNode.appendChild(document.createElement(t ? "textarea" : "div"));
  t || (i.contentEditable = "true"), i.style.cssText = "position: fixed; left: -10000px; top: 10px", i.focus();
  let r = n.input.shiftKey && n.input.lastKeyCode != 45;
  setTimeout(() => {
    n.focus(), i.parentNode && i.parentNode.removeChild(i), t ? Es(n, i.value, null, r, e) : Es(n, i.textContent, i.innerHTML, r, e);
  }, 50);
}
function Es(n, e, t, i, r) {
  let s = xu(n, e, t, i, n.state.selection.$from);
  if (n.someProp("handlePaste", (l) => l(n, r, s || V.empty)))
    return !0;
  if (!s)
    return !1;
  let o = Qm(s), a = o ? n.state.tr.replaceSelectionWith(o, i) : n.state.tr.replaceSelection(s);
  return n.dispatch(a.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function Ru(n) {
  let e = n.getData("text/plain") || n.getData("Text");
  if (e)
    return e;
  let t = n.getData("text/uri-list");
  return t ? t.replace(/\r?\n/g, " ") : "";
}
dn.paste = (n, e) => {
  let t = e;
  if (n.composing && !fi)
    return;
  let i = Ms ? null : t.clipboardData, r = n.input.shiftKey && n.input.lastKeyCode != 45;
  i && Es(n, Ru(i), i.getData("text/html"), r, t) ? t.preventDefault() : Zm(n, t);
};
class Pu {
  constructor(e, t, i) {
    this.slice = e, this.move = t, this.node = i;
  }
}
const eg = Pn ? "altKey" : "ctrlKey";
function zu(n, e) {
  let t;
  return n.someProp("dragCopies", (i) => {
    t = t || i(e);
  }), t != null ? !t : !e[eg];
}
cn.dragstart = (n, e) => {
  let t = e, i = n.input.mouseDown;
  if (i && i.done(), !t.dataTransfer)
    return;
  let r = n.state.selection, s = r.empty ? null : n.posAtCoords(Is(t)), o;
  if (!(s && s.pos >= r.from && s.pos <= (r instanceof ie ? r.to - 1 : r.to))) {
    if (i && i.mightDrag)
      o = ie.create(n.state.doc, i.mightDrag.pos);
    else if (t.target && ee(t.target)) {
      let f = n.docView.nearestDesc(t.target, !0);
      f && f.node.type.spec.draggable && f != n.docView && (o = ie.create(n.state.doc, f.posBefore));
    }
  }
  let a = (o || n.state.selection).content(), { dom: l, text: d, slice: u } = rl(n, a);
  (!t.dataTransfer.files.length || !qt || su > 120) && t.dataTransfer.clearData(), t.dataTransfer.setData(Ms ? "Text" : "text/html", l.innerHTML), t.dataTransfer.effectAllowed = "copyMove", Ms || t.dataTransfer.setData("text/plain", d), n.dragging = new Pu(u, zu(n, t), o);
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
  if (!e.dataTransfer)
    return;
  let i = n.posAtCoords(Is(e));
  if (!i)
    return;
  let r = n.state.doc.resolve(i.pos), s = t && t.slice;
  s ? n.someProp("transformPasted", (p) => {
    s = p(s, n, !1);
  }) : s = xu(n, Ru(e.dataTransfer), Ms ? null : e.dataTransfer.getData("text/html"), !1, r);
  let o = !!(t && zu(n, e));
  if (n.someProp("handleDrop", (p) => p(n, e, s || V.empty, o))) {
    e.preventDefault();
    return;
  }
  if (!s)
    return;
  e.preventDefault();
  let a = s ? sp(n.state.doc, r.pos, s) : r.pos;
  a == null && (a = r.pos);
  let l = n.state.tr;
  if (o) {
    let { node: p } = t;
    p ? p.replace(l) : l.deleteSelection();
  }
  let d = l.mapping.map(a), u = s.openStart == 0 && s.openEnd == 0 && s.content.childCount == 1, f = l.doc;
  if (u ? l.replaceRangeWith(d, d, s.content.firstChild) : l.replaceRange(d, d, s), l.doc.eq(f))
    return;
  let h = l.doc.resolve(d);
  if (u && ie.isSelectable(s.content.firstChild) && h.nodeAfter && h.nodeAfter.sameMarkup(s.content.firstChild))
    l.setSelection(new ie(h));
  else {
    let p = l.mapping.map(a);
    l.mapping.maps[l.mapping.maps.length - 1].forEach((m, y, k, w) => p = w), l.setSelection(il(n, h, l.doc.resolve(p)));
  }
  n.focus(), n.dispatch(l.setMeta("uiEvent", "drop"));
}
cn.focus = (n) => {
  if (n.input.lastFocus = Date.now(), !n.focused) {
    n.domObserver.stop(), n.dom.classList.add("ProseMirror-focused"), n.domObserver.start(), n.focused = !0;
    let e = n.domSelectionRange();
    if (!n.domObserver.currentSelection.eq(e)) {
      let { focusNode: t, focusOffset: i } = e;
      setTimeout(() => {
        let r = n.domSelectionRange();
        r.focusNode == t && r.focusOffset == i && n.docView && n.hasFocus() && mi(n);
      }, 20);
    }
  }
};
cn.blur = (n, e) => {
  let t = e;
  n.focused && (n.domObserver.stop(), n.dom.classList.remove("ProseMirror-focused"), n.domObserver.start(), t.relatedTarget && n.dom.contains(t.relatedTarget) && n.domObserver.currentSelection.clear(), n.focused = !1);
};
cn.beforeinput = (n, e) => {
  if (fi && e.inputType == "deleteContentBackward") {
    n.domObserver.flushSoon();
    let { domChangeCount: i } = n.input;
    setTimeout(() => {
      if (n.input.domChangeCount != i || n.domObserver.pendingRecords().length || (n.dom.blur(), n.focus(), Di(n, "Backspace")))
        return;
      let { $cursor: r } = n.state.selection;
      r && r.pos > 0 && n.dispatch(n.state.tr.delete(r.pos - 1, r.pos).scrollIntoView());
    }, 50);
  }
};
for (let n in dn)
  cn[n] = dn[n];
function Ns(n, e) {
  if (n == e)
    return !0;
  for (let t in n)
    if (n[t] !== e[t])
      return !1;
  for (let t in e)
    if (!(t in n))
      return !1;
  return !0;
}
class Va {
  constructor(e) {
    this.frag = e, this.index = 0, this.off = 0;
  }
  nodeAt(e) {
    for (; this.off <= e && this.index < this.frag.childCount; ) {
      let t = this.frag.child(this.index);
      if (this.off == e)
        return t;
      this.off += t.nodeSize, this.index++;
    }
    return null;
  }
}
class Co {
  constructor(e, t) {
    this.toDOM = e, this.spec = t || rr, this.side = this.spec.side || 0;
  }
  map(e, t, i, r) {
    let { pos: s, deleted: o } = e.mapResult(t.from + r, this.side < 0 ? -1 : 1);
    return o ? null : new Jn(s - i, s - i, this);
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
class Li {
  constructor(e, t) {
    this.attrs = e, this.spec = t || rr;
  }
  map(e, t, i, r) {
    let s = e.map(t.from + r, this.spec.inclusiveStart ? -1 : 1) - i, o = e.map(t.to + r, this.spec.inclusiveEnd ? 1 : -1) - i;
    return s >= o ? null : new Jn(s, o, this);
  }
  valid(e, t) {
    return t.from < t.to;
  }
  eq(e) {
    return this == e || e instanceof Li && Ns(this.attrs, e.attrs) && Ns(this.spec, e.spec);
  }
  static is(e) {
    return e.type instanceof Li;
  }
  destroy() {
  }
}
class ll {
  constructor(e, t) {
    this.attrs = e, this.spec = t || rr;
  }
  map(e, t, i, r) {
    let s = e.mapResult(t.from + r, 1);
    if (s.deleted)
      return null;
    let o = e.mapResult(t.to + r, -1);
    return o.deleted || o.pos <= s.pos ? null : new Jn(s.pos - i, o.pos - i, this);
  }
  valid(e, t, i) {
    let r = i.nodeAt(t.from);
    return !!r && !r.isText && t.from + r.nodeSize == t.to;
  }
  eq(e) {
    return this == e || e instanceof ll && Ns(this.attrs, e.attrs) && Ns(this.spec, e.spec);
  }
  destroy() {
  }
}
class Jn {
  /**
  @internal
  */
  constructor(e, t, i) {
    this.from = e, this.to = t, this.type = i;
  }
  /**
  @internal
  */
  copy(e, t) {
    return new Jn(e, t, this.type);
  }
  /**
  @internal
  */
  eq(e, t = 0) {
    return this.type.eq(e.type) && this.from + t == e.from && this.to + t == e.to;
  }
  /**
  @internal
  */
  map(e, t, i) {
    return this.type.map(e, this, t, i);
  }
  /**
  Creates a widget decoration, which is a DOM node that's shown in
  the document at the given position. It is recommended that you
  delay rendering the widget by passing a function that will be
  called when the widget is actually drawn in a view, but you can
  also directly pass a DOM node. `getPos` can be used to find the
  widget's current document position.
  */
  static widget(e, t, i) {
    return new Jn(e, e, new Co(t, i));
  }
  /**
  Creates an inline decoration, which adds the given attributes to
  each inline node between `from` and `to`.
  */
  static inline(e, t, i, r) {
    return new Jn(e, t, new Li(i, r));
  }
  /**
  Creates a node decoration. `from` and `to` should point precisely
  before and after a node in the document. That node, and only that
  node, will receive the given attributes.
  */
  static node(e, t, i, r) {
    return new Jn(e, t, new ll(i, r));
  }
  /**
  The spec provided when creating this decoration. Can be useful
  if you've stored extra information in that object.
  */
  get spec() {
    return this.type.spec;
  }
  /**
  @internal
  */
  get inline() {
    return this.type instanceof Li;
  }
  /**
  @internal
  */
  get widget() {
    return this.type instanceof Co;
  }
}
const Nr = [], rr = {};
class ct {
  /**
  @internal
  */
  constructor(e, t) {
    this.local = e.length ? e : Nr, this.children = t.length ? t : Nr;
  }
  /**
  Create a set of decorations, using the structure of the given
  document. This will consume (modify) the `decorations` array, so
  you must make a copy if you want need to preserve that.
  */
  static create(e, t) {
    return t.length ? Mo(t, e, 0, rr) : Gt;
  }
  /**
  Find all decorations in this set which touch the given range
  (including decorations that start or end directly at the
  boundaries) and match the given predicate on their spec. When
  `start` and `end` are omitted, all decorations in the set are
  considered. When `predicate` isn't given, all decorations are
  assumed to match.
  */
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
  /**
  Map the set of decorations in response to a change in the
  document.
  */
  map(e, t, i) {
    return this == Gt || e.maps.length == 0 ? this : this.mapInner(e, t, 0, 0, i || rr);
  }
  /**
  @internal
  */
  mapInner(e, t, i, r, s) {
    let o;
    if (this.local.length) {
      let a = new Va(t.content);
      for (let l = 0; l < this.local.length; l++) {
        let d = this.local[l].map(e, i, r);
        d && d.type.valid(t, d, a) ? (o || (o = [])).push(d) : s.onRemove && s.onRemove(this.local[l].spec);
      }
    }
    return this.children.length ? ng(this.children, o || [], e, t, i, r, s) : o ? new ct(o.sort(sr), Nr) : Gt;
  }
  /**
  Add the given array of decorations to the ones in the set,
  producing a new set. Consumes the `decorations` array. Needs
  access to the current document to create the appropriate tree
  structure.
  */
  add(e, t) {
    return t.length ? this == Gt ? ct.create(e, t) : this.addInner(e, t, 0) : this;
  }
  addInner(e, t, i) {
    let r, s = 0;
    e.forEach((a, l) => {
      let d = l + i, u;
      if (u = Lu(t, a, d)) {
        for (r || (r = this.children.slice()); s < r.length && r[s] < l; )
          s += 3;
        r[s] == l ? r[s + 2] = r[s + 2].addInner(a, u, d + 1) : r.splice(s, 0, l, l + a.nodeSize, Mo(u, a, d + 1, rr)), s += 3;
      }
    });
    let o = Bu(s ? Fu(t) : t, -i);
    if (o.length) {
      let a = new Va(e.content);
      for (let l = 0; l < o.length; l++)
        o[l].type.valid(e, o[l], a) || o.splice(l--, 1);
    }
    return new ct(o.length ? this.local.concat(o).sort(sr) : this.local, r || this.children);
  }
  /**
  Create a new set that contains the decorations in this set, minus
  the ones in the given array.
  */
  remove(e) {
    return e.length == 0 || this == Gt ? this : this.removeInner(e, 0);
  }
  removeInner(e, t) {
    let i = this.children, r = this.local;
    for (let s = 0; s < i.length; s += 3) {
      let o, a = i[s] + t, l = i[s + 1] + t;
      for (let u = 0, f; u < e.length; u++)
        (f = e[u]) && f.from > a && f.to < l && (e[u] = null, (o || (o = [])).push(f));
      if (!o)
        continue;
      i == this.children && (i = this.children.slice());
      let d = i[s + 2].removeInner(o, a + 1);
      d != Gt ? i[s + 2] = d : (i.splice(s, 3), s -= 3);
    }
    if (r.length) {
      for (let s = 0, o; s < e.length; s++)
        if (o = e[s])
          for (let a = 0; a < r.length; a++)
            r[a].eq(o, t) && (r == this.local && (r = this.local.slice()), r.splice(a--, 1));
    }
    return i == this.children && r == this.local ? this : r.length || i.length ? new ct(r, i) : Gt;
  }
  forChild(e, t) {
    if (this == Gt)
      return this;
    if (t.isLeaf)
      return ct.empty;
    let i, r;
    for (let a = 0; a < this.children.length; a += 3)
      if (this.children[a] >= e) {
        this.children[a] == e && (i = this.children[a + 2]);
        break;
      }
    let s = e + 1, o = s + t.content.size;
    for (let a = 0; a < this.local.length; a++) {
      let l = this.local[a];
      if (l.from < o && l.to > s && l.type instanceof Li) {
        let d = Math.max(s, l.from) - s, u = Math.min(o, l.to) - s;
        d < u && (r || (r = [])).push(l.copy(d, u));
      }
    }
    if (r) {
      let a = new ct(r.sort(sr), Nr);
      return i ? new _i([a, i]) : a;
    }
    return i || Gt;
  }
  /**
  @internal
  */
  eq(e) {
    if (this == e)
      return !0;
    if (!(e instanceof ct) || this.local.length != e.local.length || this.children.length != e.children.length)
      return !1;
    for (let t = 0; t < this.local.length; t++)
      if (!this.local[t].eq(e.local[t]))
        return !1;
    for (let t = 0; t < this.children.length; t += 3)
      if (this.children[t] != e.children[t] || this.children[t + 1] != e.children[t + 1] || !this.children[t + 2].eq(e.children[t + 2]))
        return !1;
    return !0;
  }
  /**
  @internal
  */
  locals(e) {
    return cl(this.localsInner(e));
  }
  /**
  @internal
  */
  localsInner(e) {
    if (this == Gt)
      return Nr;
    if (e.inlineContent || !this.local.some(Li.is))
      return this.local;
    let t = [];
    for (let i = 0; i < this.local.length; i++)
      this.local[i].type instanceof Li || t.push(this.local[i]);
    return t;
  }
  forEachSet(e) {
    e(this);
  }
}
ct.empty = new ct([], []);
ct.removeOverlap = cl;
const Gt = ct.empty;
class _i {
  constructor(e) {
    this.members = e;
  }
  map(e, t) {
    const i = this.members.map((r) => r.map(e, t, rr));
    return _i.from(i);
  }
  forChild(e, t) {
    if (t.isLeaf)
      return ct.empty;
    let i = [];
    for (let r = 0; r < this.members.length; r++) {
      let s = this.members[r].forChild(e, t);
      s != Gt && (s instanceof _i ? i = i.concat(s.members) : i.push(s));
    }
    return _i.from(i);
  }
  eq(e) {
    if (!(e instanceof _i) || e.members.length != this.members.length)
      return !1;
    for (let t = 0; t < this.members.length; t++)
      if (!this.members[t].eq(e.members[t]))
        return !1;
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
          for (let o = 0; o < s.length; o++)
            t.push(s[o]);
        }
    }
    return t ? cl(i ? t : t.sort(sr)) : Nr;
  }
  // Create a group for the given array of decoration sets, or return
  // a single set when possible.
  static from(e) {
    switch (e.length) {
      case 0:
        return Gt;
      case 1:
        return e[0];
      default:
        return new _i(e.every((t) => t instanceof ct) ? e : e.reduce((t, i) => t.concat(i instanceof ct ? i : i.members), []));
    }
  }
  forEachSet(e) {
    for (let t = 0; t < this.members.length; t++)
      this.members[t].forEachSet(e);
  }
}
function ng(n, e, t, i, r, s, o) {
  let a = n.slice();
  for (let d = 0, u = s; d < t.maps.length; d++) {
    let f = 0;
    t.maps[d].forEach((h, p, m, y) => {
      let k = y - m - (p - h);
      for (let w = 0; w < a.length; w += 3) {
        let P = a[w + 1];
        if (P < 0 || h > P + u - f)
          continue;
        let z = a[w] + u - f;
        p >= z ? a[w + 1] = h <= z ? -2 : -1 : h >= u && k && (a[w] += k, a[w + 1] += k);
      }
      f += k;
    }), u = t.maps[d].map(u, -1);
  }
  let l = !1;
  for (let d = 0; d < a.length; d += 3)
    if (a[d + 1] < 0) {
      if (a[d + 1] == -2) {
        l = !0, a[d + 1] = -1;
        continue;
      }
      let u = t.map(n[d] + s), f = u - r;
      if (f < 0 || f >= i.content.size) {
        l = !0;
        continue;
      }
      let h = t.map(n[d + 1] + s, -1), p = h - r, { index: m, offset: y } = i.content.findIndex(f), k = i.maybeChild(m);
      if (k && y == f && y + k.nodeSize == p) {
        let w = a[d + 2].mapInner(t, k, u + 1, n[d] + s + 1, o);
        w != Gt ? (a[d] = f, a[d + 1] = p, a[d + 2] = w) : (a[d + 1] = -2, l = !0);
      } else
        l = !0;
    }
  if (l) {
    let d = ig(a, n, e, t, r, s, o), u = Mo(d, i, 0, o);
    e = u.local;
    for (let f = 0; f < a.length; f += 3)
      a[f + 1] < 0 && (a.splice(f, 3), f -= 3);
    for (let f = 0, h = 0; f < u.children.length; f += 3) {
      let p = u.children[f];
      for (; h < a.length && a[h] < p; )
        h += 3;
      a.splice(h, 0, u.children[f], u.children[f + 1], u.children[f + 2]);
    }
  }
  return new ct(e.sort(sr), a);
}
function Bu(n, e) {
  if (!e || !n.length)
    return n;
  let t = [];
  for (let i = 0; i < n.length; i++) {
    let r = n[i];
    t.push(new Jn(r.from + e, r.to + e, r.type));
  }
  return t;
}
function ig(n, e, t, i, r, s, o) {
  function a(l, d) {
    for (let u = 0; u < l.local.length; u++) {
      let f = l.local[u].map(i, r, d);
      f ? t.push(f) : o.onRemove && o.onRemove(l.local[u].spec);
    }
    for (let u = 0; u < l.children.length; u += 3)
      a(l.children[u + 2], l.children[u] + d + 1);
  }
  for (let l = 0; l < n.length; l += 3)
    n[l + 1] == -1 && a(n[l + 2], e[l] + s + 1);
  return t;
}
function Lu(n, e, t) {
  if (e.isLeaf)
    return null;
  let i = t + e.nodeSize, r = null;
  for (let s = 0, o; s < n.length; s++)
    (o = n[s]) && o.from > t && o.to < i && ((r || (r = [])).push(o), n[s] = null);
  return r;
}
function Fu(n) {
  let e = [];
  for (let t = 0; t < n.length; t++)
    n[t] != null && e.push(n[t]);
  return e;
}
function Mo(n, e, t, i) {
  let r = [], s = !1;
  e.forEach((a, l) => {
    let d = Lu(n, a, l + t);
    if (d) {
      s = !0;
      let u = Mo(d, a, t + l + 1, i);
      u != Gt && r.push(l, l + a.nodeSize, u);
    }
  });
  let o = Bu(s ? Fu(n) : n, -t).sort(sr);
  if (o.length) {
    let a = new Va(e.content);
    for (let l = 0; l < o.length; l++)
      o[l].type.valid(e, o[l], a) || (i.onRemove && i.onRemove(o[l].spec), o.splice(l--, 1));
  }
  return o.length || r.length ? new ct(o, r) : Gt;
}
function sr(n, e) {
  return n.from - e.from || n.to - e.to;
}
function cl(n) {
  let e = n;
  for (let t = 0; t < e.length - 1; t++) {
    let i = e[t];
    if (i.from != i.to)
      for (let r = t + 1; r < e.length; r++) {
        let s = e[r];
        if (s.from == i.from) {
          s.to != i.to && (e == n && (e = n.slice()), e[r] = s.copy(s.from, i.to), Ac(e, r + 1, s.copy(i.to, s.to)));
          continue;
        } else {
          s.from < i.to && (e == n && (e = n.slice()), e[t] = i.copy(i.from, s.from), Ac(e, r, i.copy(s.from, i.to)));
          break;
        }
      }
  }
  return e;
}
function Ac(n, e, t) {
  for (; e < n.length && sr(t, n[e]) > 0; )
    e++;
  n.splice(e, 0, t);
}
function pa(n) {
  let e = [];
  return n.someProp("decorations", (t) => {
    let i = t(n.state);
    i && i != Gt && e.push(i);
  }), n.cursorWrapper && e.push(ct.create(n.state.doc, [n.cursorWrapper.deco])), _i.from(e);
}
const rg = {
  childList: !0,
  characterData: !0,
  characterDataOldValue: !0,
  attributes: !0,
  attributeOldValue: !0,
  subtree: !0
}, sg = yn && Pi <= 11;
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
    this.view = e, this.handleDOMChange = t, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new og(), this.onCharData = null, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver((i) => {
      for (let r = 0; r < i.length; r++)
        this.queue.push(i[r]);
      yn && Pi <= 11 && i.some((r) => r.type == "childList" && r.removedNodes.length || r.type == "characterData" && r.oldValue.length > r.target.nodeValue.length) ? this.flushSoon() : Qt && e.composing && i.some((r) => r.type == "childList" && r.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
    }), sg && (this.onCharData = (i) => {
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
    this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, rg)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection();
  }
  stop() {
    if (this.observer) {
      let e = this.observer.takeRecords();
      if (e.length) {
        for (let t = 0; t < e.length; t++)
          this.queue.push(e[t]);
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
      if (this.suppressingSelectionUpdates)
        return mi(this.view);
      if (yn && Pi <= 11 && !this.view.state.selection.empty) {
        let e = this.view.domSelectionRange();
        if (e.focusNode && lr(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset))
          return this.flushSoon();
      }
      this.flush();
    }
  }
  setCurSelection() {
    this.currentSelection.set(this.view.domSelectionRange());
  }
  ignoreSelectionChange(e) {
    if (!e.focusNode)
      return !0;
    let t = /* @__PURE__ */ new Set(), i;
    for (let s = e.focusNode; s; s = Rr(s))
      t.add(s);
    for (let s = e.anchorNode; s; s = Rr(s))
      if (t.has(s)) {
        i = s;
        break;
      }
    let r = i && this.view.docView.nearestDesc(i);
    if (r && r.ignoreMutation({
      type: "selection",
      target: Nt(i) ? i.parentNode : i
    }))
      return this.setCurSelection(), !0;
  }
  pendingRecords() {
    if (this.observer)
      for (let e of this.observer.takeRecords())
        this.queue.push(e);
    return this.queue;
  }
  flush() {
    let { view: e } = this;
    if (!e.docView || this.flushingSoon > -1)
      return;
    let t = this.pendingRecords();
    t.length && (this.queue = []);
    let i, r = !1;
    !this.suppressingSelectionUpdates && Sc(e) && (i = e.domSelectionRange(), r = !this.currentSelection.eq(i) && !this.ignoreSelectionChange(i));
    let s = -1, o = -1, a = !1, l = [];
    if (e.editable)
      for (let u = 0; u < t.length; u++) {
        let f = this.registerMutation(t[u], l);
        f && (s = s < 0 ? f.from : Math.min(f.from, s), o = o < 0 ? f.to : Math.max(f.to, o), f.typeOver && (a = !0));
      }
    if (l.some((u) => u.nodeName == "BR") && (e.input.lastKeyCode == 8 || e.input.lastKeyCode == 46 || qt && (e.composing || e.input.compositionEndedAt > Date.now() - 50) && t.some((u) => u.type == "childList" && u.removedNodes.length))) {
      for (let u of l)
        if (u.nodeName == "BR" && u.parentNode) {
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
    s < 0 && r && e.input.lastFocus > Date.now() - 200 && Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 && zo(i) && (d = nl(e)) && d.eq(Se.near(e.state.doc.resolve(0), 1)) ? (e.input.lastFocus = 0, mi(e), this.currentSelection.set(i), e.scrollToSelection()) : (s > -1 || r) && (s > -1 && (e.docView.markDirty(s, o), lg(e)), e.input.badSafariComposition && (e.input.badSafariComposition = !1, ug(e, l)), this.handleDOMChange(s, o, a, l), e.docView && e.docView.dirty ? e.updateState(e.state) : i && !this.currentSelection.eq(i) && mi(e), i && this.currentSelection.set(i));
  }
  registerMutation(e, t) {
    if (t.indexOf(e.target) > -1)
      return null;
    let i = this.view.docView.nearestDesc(e.target);
    if (e.type == "attributes" && (i == this.view.docView || e.attributeName == "contenteditable" || // Firefox sometimes fires spurious events for null/empty styles
    e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !i || i.ignoreMutation(e))
      return null;
    if (e.type == "childList") {
      for (let u = 0; u < e.addedNodes.length; u++) {
        let f = e.addedNodes[u];
        t.push(f), Nt(f) && (this.lastChangedTextNode = f);
      }
      if (i.contentDOM && i.contentDOM != i.dom && !i.contentDOM.contains(e.target))
        return { from: i.posBefore, to: i.posAfter };
      let r = e.previousSibling, s = e.nextSibling;
      if (yn && Pi <= 11 && e.addedNodes.length)
        for (let u = 0; u < e.addedNodes.length; u++) {
          let { previousSibling: f, nextSibling: h } = e.addedNodes[u];
          (!f || Array.prototype.indexOf.call(e.addedNodes, f) < 0) && (r = f), (!h || Array.prototype.indexOf.call(e.addedNodes, h) < 0) && (s = h);
        }
      let o = r && r.parentNode == e.target ? Wt(r) + 1 : 0, a = i.localPosFromDOM(e.target, o, -1), l = s && s.parentNode == e.target ? Wt(s) : e.target.childNodes.length, d = i.localPosFromDOM(e.target, l, 1);
      return { from: a, to: d };
    } else return e.type == "attributes" ? { from: i.posAtStart - i.border, to: i.posAtEnd + i.border } : (this.lastChangedTextNode = e.target, {
      from: i.posAtStart,
      to: i.posAtEnd,
      // An event was generated for a text change that didn't change
      // any text. Mark the dom change to fall back to assuming the
      // selection was typed over with an identical value if it can't
      // find another change.
      typeOver: e.target.nodeValue == e.oldValue
    });
  }
}
let Dc = /* @__PURE__ */ new WeakMap(), _c = !1;
function lg(n) {
  if (!Dc.has(n) && (Dc.set(n, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(n.dom).whiteSpace) !== -1)) {
    if (n.requiresGeckoHackNode = Mn, _c)
      return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), _c = !0;
  }
}
function Ic(n, e) {
  let t = e.startContainer, i = e.startOffset, r = e.endContainer, s = e.endOffset, o = n.domAtPos(n.state.selection.anchor);
  return lr(o.node, o.offset, r, s) && ([t, i, r, s] = [r, s, t, i]), { anchorNode: t, anchorOffset: i, focusNode: r, focusOffset: s };
}
function cg(n, e) {
  if (e.getComposedRanges) {
    let r = e.getComposedRanges(n.root)[0];
    if (r)
      return Ic(n, r);
  }
  let t;
  function i(r) {
    r.preventDefault(), r.stopImmediatePropagation(), t = r.getTargetRanges()[0];
  }
  return n.dom.addEventListener("beforeinput", i, !0), document.execCommand("indent"), n.dom.removeEventListener("beforeinput", i, !0), t ? Ic(n, t) : null;
}
function dg(n, e) {
  for (let t = e.parentNode; t && t != n.dom; t = t.parentNode) {
    let i = n.docView.nearestDesc(t, !0);
    if (i && i.node.isBlock)
      return t;
  }
  return null;
}
function ug(n, e) {
  var t;
  let { focusNode: i, focusOffset: r } = n.domSelectionRange();
  for (let s of e)
    if (((t = s.parentNode) === null || t === void 0 ? void 0 : t.nodeName) == "TR") {
      let o = s.nextSibling;
      for (; o && o.nodeName != "TD" && o.nodeName != "TH"; )
        o = o.nextSibling;
      if (o) {
        let a = o;
        for (; ; ) {
          let l = a.firstChild;
          if (!l || !ee(l) || l.contentEditable == "false" || /^(BR|IMG)$/.test(l.nodeName))
            break;
          a = l;
        }
        a.insertBefore(s, a.firstChild), i == s && n.domSelection().collapse(s, r);
      } else
        s.parentNode.removeChild(s);
    }
}
function fg(n, e, t, i) {
  let { node: r, fromOffset: s, toOffset: o, from: a, to: l } = n.docView.parseRange(e, t), d = n.domSelectionRange(), u, f = d.anchorNode;
  if (f && cr(n.dom, f) && (u = [{ node: f, offset: d.anchorOffset }], zo(d) || u.push({ node: d.focusNode, offset: d.focusOffset })), qt && n.input.lastKeyCode === 8)
    for (let w = o; w > s; w--) {
      let P = r.childNodes[w - 1], z = P.pmViewDesc;
      if (P.nodeName == "BR" && !z) {
        o = w;
        break;
      }
      if (!z || z.size)
        break;
    }
  let h = n.state.doc, p = n.someProp("domParser") || Ri.fromSchema(n.state.schema), m = h.resolve(a), y = null, k = p.parse(r, {
    topNode: m.parent,
    topMatch: m.parent.contentMatchAt(m.index()),
    topOpen: !0,
    from: s,
    to: o,
    preserveWhitespace: m.parent.type.whitespace == "pre" ? "full" : !0,
    findPositions: u,
    ruleFromNode: hg(i),
    context: m
  });
  if (u && u[0].pos != null) {
    let w = u[0].pos, P = u[1] && u[1].pos;
    P == null && (P = w), y = { anchor: w + a, head: P + a };
  }
  return { doc: k, sel: y, from: a, to: l };
}
const hg = (n) => (e) => {
  let t = e.pmViewDesc;
  if (t)
    return t.parseRule(n);
  if (e.nodeName == "BR" && e.parentNode) {
    if (Qt && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
      let i = document.createElement("div");
      return i.appendChild(document.createElement("li")), { skip: i };
    } else if (e.parentNode.lastChild == e || Qt && /^(tr|table)$/i.test(e.parentNode.nodeName))
      return { ignore: !0 };
  } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder"))
    return { ignore: !0 };
  return null;
}, pg = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function mg(n, e, t, i, r) {
  let s = n.input.compositionPendingChanges || (n.composing ? n.input.compositionID : 0);
  if (n.input.compositionPendingChanges = 0, e < 0) {
    let G = n.input.lastSelectionTime > Date.now() - 50 ? n.input.lastSelectionOrigin : null, re = nl(n, G);
    if (re && !n.state.selection.eq(re)) {
      if (qt && fi && n.input.lastKeyCode === 13 && Date.now() - 100 < n.input.lastKeyCodeTime && Di(n, "Enter"))
        return;
      let ue = n.state.tr.setSelection(re);
      G == "pointer" ? ue.setMeta("pointer", !0) : G == "key" && ue.scrollIntoView(), s && ue.setMeta("composition", s), n.dispatch(ue);
    }
    return;
  }
  let o = n.state.doc.resolve(e), a = o.sharedDepth(t);
  e = o.before(a + 1), t = n.state.doc.resolve(t).after(a + 1);
  let l = n.state.selection, d = fg(n, e, t, r), u = n.state.doc, f = u.slice(d.from, d.to), h, p;
  n.input.lastKeyCode === 8 && Date.now() - 100 < n.input.lastKeyCodeTime ? (h = n.state.selection.to, p = "end") : (h = n.state.selection.from, p = "start"), n.input.lastKeyCode = null;
  let m = vg(f.content, d.doc.content, d.from, h, p);
  if (m && n.input.domChangeCount++, (Pr && n.input.lastIOSEnter > Date.now() - 225 || fi) && r.some((G) => ee(G) && !pg.test(G.nodeName)) && (!m || m.endA >= m.endB) && Di(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (!m)
    if (i && l instanceof oe && !l.empty && l.$head.sameParent(l.$anchor) && !n.composing && !(d.sel && d.sel.anchor != d.sel.head))
      m = { start: l.from, endA: l.to, endB: l.to };
    else {
      if (d.sel) {
        let G = Rc(n, n.state.doc, d.sel);
        if (G && !G.eq(n.state.selection)) {
          let re = n.state.tr.setSelection(G);
          s && re.setMeta("composition", s), n.dispatch(re);
        }
      }
      return;
    }
  n.state.selection.from < n.state.selection.to && m.start == m.endB && n.state.selection instanceof oe && (m.start > n.state.selection.from && m.start <= n.state.selection.from + 2 && n.state.selection.from >= d.from ? m.start = n.state.selection.from : m.endA < n.state.selection.to && m.endA >= n.state.selection.to - 2 && n.state.selection.to <= d.to && (m.endB += n.state.selection.to - m.endA, m.endA = n.state.selection.to)), yn && Pi <= 11 && m.endB == m.start + 1 && m.endA == m.start && m.start > d.from && d.doc.textBetween(m.start - d.from - 1, m.start - d.from + 1) == "  " && (m.start--, m.endA--, m.endB--);
  let y = d.doc.resolveNoCache(m.start - d.from), k = d.doc.resolveNoCache(m.endB - d.from), w = u.resolve(m.start), P = y.sameParent(k) && y.parent.inlineContent && w.end() >= m.endA;
  if ((Pr && n.input.lastIOSEnter > Date.now() - 225 && (!P || r.some((G) => G.nodeName == "DIV" || G.nodeName == "P")) || !P && yg(d.doc, y.pos, k.pos)) && Di(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (n.state.selection.anchor > m.start && (P ? m.endA > m.start && m.endB == m.start : bg(u, m.start, m.endA, y, k)) && Di(n, "Backspace")) {
    fi && qt && n.domObserver.suppressSelectionUpdates();
    return;
  }
  qt && m.endB == m.start && (n.input.lastChromeDelete = Date.now()), fi && !P && y.start() != k.start() && k.parentOffset == 0 && y.depth == k.depth && d.sel && d.sel.anchor == d.sel.head && d.sel.head == m.endA && (m.endB -= 2, k = d.doc.resolveNoCache(m.endB - d.from), setTimeout(() => Di(n, "Enter"), 20));
  let z = m.start, K = m.endA, pe = (G) => {
    let re = G || n.state.tr.replace(z, K, d.doc.slice(m.start - d.from, m.endB - d.from));
    if (d.sel) {
      let ue = Rc(n, re.doc, d.sel);
      ue && !(qt && n.composing && ue.empty && (m.start != m.endB || n.input.lastChromeDelete < Date.now() - 100) && (ue.head == z || ue.head == re.mapping.map(K) - 1) || yn && ue.empty && ue.head == z) && re.setSelection(ue);
    }
    return s && re.setMeta("composition", s), re.scrollIntoView();
  }, Oe;
  if (P)
    if (y.pos == k.pos) {
      yn && Pi <= 11 && y.parentOffset == 0 && (n.domObserver.suppressSelectionUpdates(), setTimeout(() => mi(n), 20));
      let G = pe(n.state.tr.delete(z, K)), re = u.resolve(m.start).marksAcross(u.resolve(m.endA));
      re && G.ensureMarks(re), n.dispatch(G);
    } else if (
      // Adding or removing a mark
      m.endA == m.endB && (Oe = gg(y.parent.content.cut(y.parentOffset, k.parentOffset), w.parent.content.cut(w.parentOffset, m.endA - w.start())))
    ) {
      let G = pe(n.state.tr);
      Oe.type == "add" ? G.addMark(z, K, Oe.mark) : G.removeMark(z, K, Oe.mark), n.dispatch(G);
    } else if (y.parent.child(y.index()).isText && y.index() == k.index() - (k.textOffset ? 0 : 1)) {
      let G = y.parent.textBetween(y.parentOffset, k.parentOffset), re = () => pe(n.state.tr.insertText(G, z, K));
      n.someProp("handleTextInput", (ue) => ue(n, z, K, G, re)) || n.dispatch(re());
    } else
      n.dispatch(pe());
  else
    n.dispatch(pe());
}
function Rc(n, e, t) {
  return Math.max(t.anchor, t.head) > e.content.size ? null : il(n, e.resolve(t.anchor), e.resolve(t.head));
}
function gg(n, e) {
  let t = n.firstChild.marks, i = e.firstChild.marks, r = t, s = i, o, a, l;
  for (let u = 0; u < i.length; u++)
    r = i[u].removeFromSet(r);
  for (let u = 0; u < t.length; u++)
    s = t[u].removeFromSet(s);
  if (r.length == 1 && s.length == 0)
    a = r[0], o = "add", l = (u) => u.mark(a.addToSet(u.marks));
  else if (r.length == 0 && s.length == 1)
    a = s[0], o = "remove", l = (u) => u.mark(a.removeFromSet(u.marks));
  else
    return null;
  let d = [];
  for (let u = 0; u < e.childCount; u++)
    d.push(l(e.child(u)));
  if (N.from(d).eq(n))
    return { mark: a, type: o };
}
function bg(n, e, t, i, r) {
  if (
    // The content must have shrunk
    t - e <= r.pos - i.pos || // newEnd must point directly at or after the end of the block that newStart points into
    ma(i, !0, !1) < r.pos
  )
    return !1;
  let s = n.resolve(e);
  if (!i.parent.inlineContent) {
    let a = s.nodeAfter;
    return a != null && t == e + a.nodeSize;
  }
  if (s.parentOffset < s.parent.content.size || !s.parent.isTextblock)
    return !1;
  let o = n.resolve(ma(s, !0, !0));
  return !o.parent.isTextblock || o.pos > t || ma(o, !0, !1) < t ? !1 : i.parent.content.cut(i.parentOffset).eq(o.parent.content);
}
function yg(n, e, t) {
  let i = 0, r = 0;
  return n.nodesBetween(e, t, (s, o) => {
    s.isTextblock && o >= e && o < t ? i++ : (s.isText ? /\S/.test(s.text.slice(Math.max(0, e - o), Math.min(s.nodeSize, t - o))) : s.isLeaf) && r++;
  }), r == 0 && i == 1;
}
function ma(n, e, t) {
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
function vg(n, e, t, i, r) {
  let s = n.findDiffStart(e, t), o = t + n.size, a = t + e.size;
  if (s == null)
    return null;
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
class Vu {
  /**
  Create a view. `place` may be a DOM node that the editor should
  be appended to, a function that will place it into the document,
  or an object whose `mount` property holds the node to use as the
  document container. If it is `null`, the editor will not be
  added to the document.
  */
  constructor(e, t) {
    this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new Rm(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = t, this.state = t.state, this.directPlugins = t.plugins || [], this.directPlugins.forEach(Fc), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = Bc(this), zc(this), this.nodeViews = Lc(this), this.docView = bc(this.state.doc, Pc(this), pa(this), this.dom, this), this.domObserver = new ag(this, (i, r, s, o) => mg(this, i, r, s, o)), this.domObserver.start(), Pm(this), this.updatePluginViews();
  }
  /**
  Holds `true` when a
  [composition](https://w3c.github.io/uievents/#events-compositionevents)
  is active.
  */
  get composing() {
    return this.input.composing;
  }
  /**
  The view's current [props](https://prosemirror.net/docs/ref/#view.EditorProps).
  */
  get props() {
    if (this._props.state != this.state) {
      let e = this._props;
      this._props = {};
      for (let t in e)
        this._props[t] = e[t];
      this._props.state = this.state;
    }
    return this._props;
  }
  /**
  Update the view's props. Will immediately cause an update to
  the DOM.
  */
  update(e) {
    e.handleDOMEvents != this._props.handleDOMEvents && Fa(this);
    let t = this._props;
    this._props = e, e.plugins && (e.plugins.forEach(Fc), this.directPlugins = e.plugins), this.updateStateInner(e.state, t);
  }
  /**
  Update the view by updating existing props object with the object
  given as argument. Equivalent to `view.update(Object.assign({},
  view.props, props))`.
  */
  setProps(e) {
    let t = {};
    for (let i in this._props)
      t[i] = this._props[i];
    t.state = this.state;
    for (let i in e)
      t[i] = e[i];
    this.update(t);
  }
  /**
  Update the editor's `state` prop, without touching any of the
  other props.
  */
  updateState(e) {
    this.updateStateInner(e, this._props);
  }
  updateStateInner(e, t) {
    var i;
    let r = this.state, s = !1, o = !1;
    e.storedMarks && this.composing && (Iu(this), o = !0), this.state = e;
    let a = r.plugins != e.plugins || this._props.plugins != t.plugins;
    if (a || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
      let p = Lc(this);
      wg(p, this.nodeViews) && (this.nodeViews = p, s = !0);
    }
    (a || t.handleDOMEvents != this._props.handleDOMEvents) && Fa(this), this.editable = Bc(this), zc(this);
    let l = pa(this), d = Pc(this), u = r.plugins != e.plugins && !r.doc.eq(e.doc) ? "reset" : e.scrollToSelection > r.scrollToSelection ? "to selection" : "preserve", f = s || !this.docView.matchesNode(e.doc, d, l);
    (f || !e.selection.eq(r.selection)) && (o = !0);
    let h = u == "preserve" && o && this.dom.style.overflowAnchor == null && Yp(this);
    if (o) {
      this.domObserver.stop();
      let p = f && (yn || qt) && !this.composing && !r.selection.empty && !e.selection.empty && kg(r.selection, e.selection);
      if (f) {
        let y = qt ? this.trackWrites = this.domSelectionRange().focusNode : null;
        this.composing && (this.input.compositionNode = Gm(this)), (s || !this.docView.update(e.doc, d, l, this)) && (this.docView.updateOuterDeco(d), this.docView.destroy(), this.docView = bc(e.doc, d, l, this.dom, this)), y && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (p = !0);
      }
      let m = this.input.mouseDown;
      p || !(m && this.domObserver.currentSelection.eq(this.domSelectionRange()) && vm(this) && m.delaySelUpdate()) ? mi(this, p) : (vu(this, e.selection), this.domObserver.setCurSelection()), this.domObserver.start();
    }
    this.updatePluginViews(r), !((i = this.dragging) === null || i === void 0) && i.node && !r.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, r), u == "reset" ? this.dom.scrollTop = 0 : u == "to selection" ? this.scrollToSelection() : h && Gp(h);
  }
  /**
  @internal
  */
  scrollToSelection() {
    let e = this.domSelectionRange().focusNode;
    if (!(!e || !cr(this.dom, e))) {
      if (!this.someProp("handleScrollToSelection", (t) => t(this))) if (this.state.selection instanceof ie) {
        let t = this.docView.domAfterPos(this.state.selection.from);
        ee(t) && fc(this, t.getBoundingClientRect(), e);
      } else
        fc(this, this.coordsAtPos(this.state.selection.head, 1), e);
    }
  }
  destroyPluginViews() {
    let e;
    for (; e = this.pluginViews.pop(); )
      e.destroy && e.destroy();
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
    this.dragging = new Pu(e.slice, e.move, r < 0 ? void 0 : ie.create(this.state.doc, r));
  }
  someProp(e, t) {
    let i = this._props && this._props[e], r;
    if (i != null && (r = t ? t(i) : i))
      return r;
    for (let o = 0; o < this.directPlugins.length; o++) {
      let a = this.directPlugins[o].props[e];
      if (a != null && (r = t ? t(a) : a))
        return r;
    }
    let s = this.state.plugins;
    if (s)
      for (let o = 0; o < s.length; o++) {
        let a = s[o].props[e];
        if (a != null && (r = t ? t(a) : a))
          return r;
      }
  }
  /**
  Query whether the view has focus.
  */
  hasFocus() {
    if (yn) {
      let e = this.root.activeElement;
      if (e == this.dom)
        return !0;
      if (!e || !this.dom.contains(e))
        return !1;
      for (; e && this.dom != e && this.dom.contains(e); ) {
        if (e.contentEditable == "false")
          return !1;
        e = e.parentElement;
      }
      return !0;
    }
    return this.root.activeElement == this.dom;
  }
  /**
  Focus the editor.
  */
  focus() {
    this.domObserver.stop(), this.editable && Xp(this.dom), mi(this), this.domObserver.start();
  }
  /**
  Get the document root in which the editor exists. This will
  usually be the top-level `document`, but might be a [shadow
  DOM](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Shadow_DOM)
  root if the editor is inside one.
  */
  get root() {
    let e = this._root;
    if (e == null) {
      for (let t = this.dom.parentNode; t; t = t.parentNode)
        if (t.nodeType == 9 || t.nodeType == 11 && t.host)
          return t.getSelection || (Object.getPrototypeOf(t).getSelection = () => t.ownerDocument.getSelection()), this._root = t;
    }
    return e || document;
  }
  /**
  When an existing editor view is moved to a new document or
  shadow tree, call this to make it recompute its root.
  */
  updateRoot() {
    this._root = null;
  }
  /**
  Given a pair of viewport coordinates, return the document
  position that corresponds to them. May return null if the given
  coordinates aren't inside of the editor. When an object is
  returned, its `pos` property is the position nearest to the
  coordinates, and its `inside` property holds the position of the
  inner node that the position falls inside of, or -1 if it is at
  the top level, not in any node.
  */
  posAtCoords(e) {
    return nm(this, e);
  }
  /**
  Returns the viewport rectangle at a given document position.
  `left` and `right` will be the same number, as this returns a
  flat cursor-ish rectangle. If the position is between two things
  that aren't directly adjacent, `side` determines which element
  is used. When < 0, the element before the position is used,
  otherwise the element after.
  */
  coordsAtPos(e, t = 1) {
    return uu(this, e, t);
  }
  /**
  Find the DOM position that corresponds to the given document
  position. When `side` is negative, find the position as close as
  possible to the content before the position. When positive,
  prefer positions close to the content after the position. When
  zero, prefer as shallow a position as possible.
  
  Note that you should **not** mutate the editor's internal DOM,
  only inspect it (and even that is usually not necessary).
  */
  domAtPos(e, t = 0) {
    return this.docView.domFromPos(e, t);
  }
  /**
  Find the DOM node that represents the document node after the
  given position. May return `null` when the position doesn't point
  in front of a node or if the node is inside an opaque node view.
  
  This is intended to be able to call things like
  `getBoundingClientRect` on that DOM node. Do **not** mutate the
  editor DOM directly, or add styling this way, since that will be
  immediately overriden by the editor as it redraws the node.
  */
  nodeDOM(e) {
    let t = this.docView.descAt(e);
    return t ? t.nodeDOM : null;
  }
  /**
  Find the document position that corresponds to a given DOM
  position. (Whenever possible, it is preferable to inspect the
  document structure directly, rather than poking around in the
  DOM, but sometimes—for example when interpreting an event
  target—you don't have a choice.)
  
  The `bias` parameter can be used to influence which side of a DOM
  node to use when the position is inside a leaf node.
  */
  posAtDOM(e, t, i = -1) {
    let r = this.docView.posFromDOM(e, t, i);
    if (r == null)
      throw new RangeError("DOM position not inside the editor");
    return r;
  }
  /**
  Find out whether the selection is at the end of a textblock when
  moving in a given direction. When, for example, given `"left"`,
  it will return true if moving left from the current cursor
  position would leave that position's parent textblock. Will apply
  to the view's current state by default, but it is possible to
  pass a different state.
  */
  endOfTextblock(e, t) {
    return am(this, t || this.state, e);
  }
  /**
  Run the editor's paste logic with the given HTML string. The
  `event`, if given, will be passed to the
  [`handlePaste`](https://prosemirror.net/docs/ref/#view.EditorProps.handlePaste) hook.
  */
  pasteHTML(e, t) {
    return Es(this, "", e, !1, t || new ClipboardEvent("paste"));
  }
  /**
  Run the editor's paste logic with the given plain-text input.
  */
  pasteText(e, t) {
    return Es(this, e, null, !0, t || new ClipboardEvent("paste"));
  }
  /**
  Serialize the given slice as it would be if it was copied from
  this editor. Returns a DOM element that contains a
  representation of the slice as its children, a textual
  representation, and the transformed slice (which can be
  different from the given input due to hooks like
  [`transformCopied`](https://prosemirror.net/docs/ref/#view.EditorProps.transformCopied)).
  */
  serializeForClipboard(e) {
    return rl(this, e);
  }
  /**
  Removes the editor from the DOM and destroys all [node
  views](https://prosemirror.net/docs/ref/#view.NodeView).
  */
  destroy() {
    this.docView && (zm(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], pa(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, Lp());
  }
  /**
  This is true when the view has been
  [destroyed](https://prosemirror.net/docs/ref/#view.EditorView.destroy) (and thus should not be
  used anymore).
  */
  get isDestroyed() {
    return this.docView == null;
  }
  /**
  Used for testing.
  */
  dispatchEvent(e) {
    return Lm(this, e);
  }
  /**
  @internal
  */
  domSelectionRange() {
    let e = this.dom.isConnected !== !1 && this.domSelection();
    return e ? Qt && this.root.nodeType === 11 && qp(this.dom.ownerDocument) == this.dom && cg(this, e) || e : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 };
  }
  /**
  @internal
  */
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
    if (typeof t == "function" && (t = t(n.state)), t)
      for (let i in t)
        i == "class" ? e.class += " " + t[i] : i == "style" ? e.style = (e.style ? e.style + ";" : "") + t[i] : !e[i] && i != "contenteditable" && i != "nodeName" && (e[i] = String(t[i]));
  }), e.translate || (e.translate = "no"), [Jn.node(0, n.state.doc.content.size, e)];
}
function zc(n) {
  if (n.markCursor) {
    let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), n.cursorWrapper = { dom: e, deco: Jn.widget(n.state.selection.from, e, { raw: !0, marks: n.markCursor }) };
  } else
    n.cursorWrapper = null;
}
function Bc(n) {
  return !n.someProp("editable", (e) => e(n.state) === !1);
}
function kg(n, e) {
  let t = Math.min(n.$anchor.sharedDepth(n.head), e.$anchor.sharedDepth(e.head));
  return n.$anchor.start(t) != e.$anchor.start(t);
}
function Lc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  function t(i) {
    for (let r in i)
      Object.prototype.hasOwnProperty.call(e, r) || (e[r] = i[r]);
  }
  return n.someProp("nodeViews", t), n.someProp("markViews", t), e;
}
function wg(n, e) {
  let t = 0, i = 0;
  for (let r in n) {
    if (n[r] != e[r])
      return !0;
    t++;
  }
  for (let r in e)
    i++;
  return t != i;
}
function Fc(n) {
  if (n.spec.state || n.spec.filterTransaction || n.spec.appendTransaction)
    throw new RangeError("Plugins passed directly to the view must not have a state component");
}
var Fi = {
  8: "Backspace",
  9: "Tab",
  10: "Enter",
  12: "NumLock",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  44: "PrintScreen",
  45: "Insert",
  46: "Delete",
  59: ";",
  61: "=",
  91: "Meta",
  92: "Meta",
  106: "*",
  107: "+",
  108: ",",
  109: "-",
  110: ".",
  111: "/",
  144: "NumLock",
  145: "ScrollLock",
  160: "Shift",
  161: "Shift",
  162: "Control",
  163: "Control",
  164: "Alt",
  165: "Alt",
  173: "-",
  186: ";",
  187: "=",
  188: ",",
  189: "-",
  190: ".",
  191: "/",
  192: "`",
  219: "[",
  220: "\\",
  221: "]",
  222: "'"
}, Eo = {
  48: ")",
  49: "!",
  50: "@",
  51: "#",
  52: "$",
  53: "%",
  54: "^",
  55: "&",
  56: "*",
  57: "(",
  59: ":",
  61: "+",
  173: "_",
  186: ":",
  187: "+",
  188: "<",
  189: "_",
  190: ">",
  191: "?",
  192: "~",
  219: "{",
  220: "|",
  221: "}",
  222: '"'
}, xg = typeof navigator < "u" && /Mac/.test(navigator.platform), Sg = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var Ut = 0; Ut < 10; Ut++) Fi[48 + Ut] = Fi[96 + Ut] = String(Ut);
for (var Ut = 1; Ut <= 24; Ut++) Fi[Ut + 111] = "F" + Ut;
for (var Ut = 65; Ut <= 90; Ut++)
  Fi[Ut] = String.fromCharCode(Ut + 32), Eo[Ut] = String.fromCharCode(Ut);
for (var ga in Fi) Eo.hasOwnProperty(ga) || (Eo[ga] = Fi[ga]);
function Cg(n) {
  var e = xg && n.metaKey && n.shiftKey && !n.ctrlKey && !n.altKey || Sg && n.shiftKey && n.key && n.key.length == 1 || n.key == "Unidentified", t = !e && n.key || (n.shiftKey ? Eo : Fi)[n.keyCode] || n.key || "Unidentified";
  return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
}
const Mg = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), Eg = typeof navigator < "u" && /Win/.test(navigator.platform);
function Ng(n) {
  let e = n.split(/-(?!$)/), t = e[e.length - 1];
  t == "Space" && (t = " ");
  let i, r, s, o;
  for (let a = 0; a < e.length - 1; a++) {
    let l = e[a];
    if (/^(cmd|meta|m)$/i.test(l))
      o = !0;
    else if (/^a(lt)?$/i.test(l))
      i = !0;
    else if (/^(c|ctrl|control)$/i.test(l))
      r = !0;
    else if (/^s(hift)?$/i.test(l))
      s = !0;
    else if (/^mod$/i.test(l))
      Mg ? o = !0 : r = !0;
    else
      throw new Error("Unrecognized modifier name: " + l);
  }
  return i && (t = "Alt-" + t), r && (t = "Ctrl-" + t), o && (t = "Meta-" + t), s && (t = "Shift-" + t), t;
}
function Tg(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n)
    e[Ng(t)] = n[t];
  return e;
}
function ba(n, e, t = !0) {
  return e.altKey && (n = "Alt-" + n), e.ctrlKey && (n = "Ctrl-" + n), e.metaKey && (n = "Meta-" + n), t && e.shiftKey && (n = "Shift-" + n), n;
}
function Og(n) {
  return new En({ props: { handleKeyDown: Ag(n) } });
}
function Ag(n) {
  let e = Tg(n);
  return function(t, i) {
    let r = Cg(i), s, o = e[ba(r, i)];
    if (o && o(t.state, t.dispatch, t))
      return !0;
    if (r.length == 1 && r != " ") {
      if (i.shiftKey) {
        let a = e[ba(r, i, !1)];
        if (a && a(t.state, t.dispatch, t))
          return !0;
      }
      if ((i.altKey || i.metaKey || i.ctrlKey) && // Ctrl-Alt may be used for AltGr on Windows
      !(Eg && i.ctrlKey && i.altKey) && (s = Fi[i.keyCode]) && s != r) {
        let a = e[ba(s, i)];
        if (a && a(t.state, t.dispatch, t))
          return !0;
      }
    }
    return !1;
  };
}
var No = 200, Bt = function() {
};
Bt.prototype.append = function(e) {
  return e.length ? (e = Bt.from(e), !this.length && e || e.length < No && this.leafAppend(e) || this.length < No && e.leafPrepend(this) || this.appendInner(e)) : this;
};
Bt.prototype.prepend = function(e) {
  return e.length ? Bt.from(e).append(this) : this;
};
Bt.prototype.appendInner = function(e) {
  return new Dg(this, e);
};
Bt.prototype.slice = function(e, t) {
  return e === void 0 && (e = 0), t === void 0 && (t = this.length), e >= t ? Bt.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, t));
};
Bt.prototype.get = function(e) {
  if (!(e < 0 || e >= this.length))
    return this.getInner(e);
};
Bt.prototype.forEach = function(e, t, i) {
  t === void 0 && (t = 0), i === void 0 && (i = this.length), t <= i ? this.forEachInner(e, t, i, 0) : this.forEachInvertedInner(e, t, i, 0);
};
Bt.prototype.map = function(e, t, i) {
  t === void 0 && (t = 0), i === void 0 && (i = this.length);
  var r = [];
  return this.forEach(function(s, o) {
    return r.push(e(s, o));
  }, t, i), r;
};
Bt.from = function(e) {
  return e instanceof Bt ? e : e && e.length ? new ju(e) : Bt.empty;
};
var ju = /* @__PURE__ */ (function(n) {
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
    if (this.length + r.length <= No)
      return new e(this.values.concat(r.flatten()));
  }, e.prototype.leafPrepend = function(r) {
    if (this.length + r.length <= No)
      return new e(r.flatten().concat(this.values));
  }, t.length.get = function() {
    return this.values.length;
  }, t.depth.get = function() {
    return 0;
  }, Object.defineProperties(e.prototype, t), e;
})(Bt);
Bt.empty = new ju([]);
var Dg = /* @__PURE__ */ (function(n) {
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
})(Bt);
const _g = 500;
class Hn {
  constructor(e, t) {
    this.items = e, this.eventCount = t;
  }
  // Pop the latest event off the branch's history and apply it
  // to a document transform.
  popEvent(e, t) {
    if (this.eventCount == 0)
      return null;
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
        u.push(new Qn(f.map));
        let p = f.step.map(r.slice(s)), m;
        p && o.maybeStep(p).doc && (m = o.mapping.maps[o.mapping.maps.length - 1], d.push(new Qn(m, void 0, void 0, d.length + u.length))), s--, m && r.appendMap(m, s);
      } else
        o.maybeStep(f.step);
      if (f.selection)
        return a = r ? f.selection.map(r.slice(s)) : f.selection, l = new Hn(this.items.slice(0, i).append(u.reverse().concat(d)), this.eventCount - 1), !1;
    }, this.items.length, 0), { remaining: l, transform: o, selection: a };
  }
  // Create a new branch with the given transform added.
  addTransform(e, t, i, r) {
    let s = [], o = this.eventCount, a = this.items, l = !r && a.length ? a.get(a.length - 1) : null;
    for (let u = 0; u < e.steps.length; u++) {
      let f = e.steps[u].invert(e.docs[u]), h = new Qn(e.mapping.maps[u], f, t), p;
      (p = l && l.merge(h)) && (h = p, u ? s.pop() : a = a.slice(0, a.length - 1)), s.push(h), t && (o++, t = void 0), r || (l = h);
    }
    let d = o - i.depth;
    return d > Rg && (a = Ig(a, d), o -= d), new Hn(a.append(s), o);
  }
  remapping(e, t) {
    let i = new Ss();
    return this.items.forEach((r, s) => {
      let o = r.mirrorOffset != null && s - r.mirrorOffset >= e ? i.maps.length - r.mirrorOffset : void 0;
      i.appendMap(r.map, o);
    }, e, t), i;
  }
  addMaps(e) {
    return this.eventCount == 0 ? this : new Hn(this.items.append(e.map((t) => new Qn(t))), this.eventCount);
  }
  // When the collab module receives remote changes, the history has
  // to know about those, so that it can adjust the steps that were
  // rebased on top of the remote changes, and include the position
  // maps for the remote changes in its array of items.
  rebased(e, t) {
    if (!this.eventCount)
      return this;
    t = Math.min(this.items.length, t);
    let i = [], r = this.items.length - t, s = e.mapping, o = e.steps.length, a = this.eventCount;
    this.items.forEach((h) => {
      h.selection && a--;
    }, r);
    let l = t;
    this.items.forEach((h) => {
      let p = s.getMirror(--l);
      if (p == null)
        return;
      o = Math.min(o, p);
      let m = s.maps[p];
      if (h.step) {
        let y = e.steps[p].invert(e.docs[p]), k = h.selection && h.selection.map(s.slice(l + 1, p));
        k && a++, i.push(new Qn(m, y, k));
      } else
        i.push(new Qn(m));
    }, r);
    let d = [];
    for (let h = t; h < o; h++)
      d.push(new Qn(s.maps[h]));
    let u = this.items.slice(0, r).append(d).append(i), f = new Hn(u, a);
    return f.emptyItemCount() > _g && (f = f.compress(this.items.length - i.length)), f;
  }
  emptyItemCount() {
    let e = 0;
    return this.items.forEach((t) => {
      t.step || e++;
    }), e;
  }
  // Compressing a branch means rewriting it to push the air (map-only
  // items) out. During collaboration, these naturally accumulate
  // because each remote change adds one. The `upto` argument is used
  // to ensure that only the items below a given level are compressed,
  // because `rebased` relies on a clean, untouched set of items in
  // order to associate old items with rebased steps.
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
          let f = new Qn(d.invert(), l, u), h, p = r.length - 1;
          (h = r.length && r[p].merge(f)) ? r[p] = h : r.push(f);
        }
      } else o.map && i--;
    }, this.items.length, 0), new Hn(Bt.from(r.reverse()), s);
  }
}
Hn.empty = new Hn(Bt.empty, 0);
function Ig(n, e) {
  let t;
  return n.forEach((i, r) => {
    if (i.selection && e-- == 0)
      return t = r, !1;
  }), n.slice(t);
}
class Qn {
  constructor(e, t, i, r) {
    this.map = e, this.step = t, this.selection = i, this.mirrorOffset = r;
  }
  merge(e) {
    if (this.step && e.step && !e.selection) {
      let t = e.step.merge(this.step);
      if (t)
        return new Qn(t.getMap().invert(), t, this.selection);
    }
  }
}
class Ai {
  constructor(e, t, i, r, s) {
    this.done = e, this.undone = t, this.prevRanges = i, this.prevTime = r, this.prevComposition = s;
  }
}
const Rg = 20;
function Pg(n, e, t, i) {
  let r = t.getMeta(ni), s;
  if (r)
    return r.historyState;
  t.getMeta(Wu) && (n = new Ai(n.done, n.undone, null, 0, -1));
  let o = t.getMeta("appendedTransaction");
  if (t.steps.length == 0)
    return n;
  if (o && o.getMeta(ni))
    return o.getMeta(ni).redo ? new Ai(n.done.addTransform(t, void 0, i, fo(e)), n.undone, Vc(t.mapping.maps), n.prevTime, n.prevComposition) : new Ai(n.done, n.undone.addTransform(t, void 0, i, fo(e)), null, n.prevTime, n.prevComposition);
  if (t.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) {
    let a = t.getMeta("composition"), l = n.prevTime == 0 || !o && n.prevComposition != a && (n.prevTime < (t.time || 0) - i.newGroupDelay || !zg(t, n.prevRanges)), d = o ? ya(n.prevRanges, t.mapping) : Vc(t.mapping.maps);
    return new Ai(n.done.addTransform(t, l ? e.selection.getBookmark() : void 0, i, fo(e)), Hn.empty, d, t.time, a ?? n.prevComposition);
  } else return (s = t.getMeta("rebased")) ? new Ai(n.done.rebased(t, s), n.undone.rebased(t, s), ya(n.prevRanges, t.mapping), n.prevTime, n.prevComposition) : new Ai(n.done.addMaps(t.mapping.maps), n.undone.addMaps(t.mapping.maps), ya(n.prevRanges, t.mapping), n.prevTime, n.prevComposition);
}
function zg(n, e) {
  if (!e)
    return !1;
  if (!n.docChanged)
    return !0;
  let t = !1;
  return n.mapping.maps[0].forEach((i, r) => {
    for (let s = 0; s < e.length; s += 2)
      i <= e[s + 1] && r >= e[s] && (t = !0);
  }), t;
}
function Vc(n) {
  let e = [];
  for (let t = n.length - 1; t >= 0 && e.length == 0; t--)
    n[t].forEach((i, r, s, o) => e.push(s, o));
  return e;
}
function ya(n, e) {
  if (!n)
    return null;
  let t = [];
  for (let i = 0; i < n.length; i += 2) {
    let r = e.map(n[i], 1), s = e.map(n[i + 1], -1);
    r <= s && t.push(r, s);
  }
  return t;
}
function Bg(n, e, t) {
  let i = fo(e), r = ni.get(e).spec.config, s = (t ? n.undone : n.done).popEvent(e, i);
  if (!s)
    return null;
  let o = s.selection.resolve(s.transform.doc), a = (t ? n.done : n.undone).addTransform(s.transform, e.selection.getBookmark(), r, i), l = new Ai(t ? a : s.remaining, t ? s.remaining : a, null, 0, -1);
  return s.transform.setSelection(o).setMeta(ni, { redo: t, historyState: l });
}
let va = !1, jc = null;
function fo(n) {
  let e = n.plugins;
  if (jc != e) {
    va = !1, jc = e;
    for (let t = 0; t < e.length; t++)
      if (e[t].spec.historyPreserveItems) {
        va = !0;
        break;
      }
  }
  return va;
}
function Wi(n) {
  return n.setMeta(Wu, !0);
}
const ni = new Yn("history"), Wu = new Yn("closeHistory");
function Qk(n = {}) {
  return n = {
    depth: n.depth || 100,
    newGroupDelay: n.newGroupDelay || 500
  }, new En({
    key: ni,
    state: {
      init() {
        return new Ai(Hn.empty, Hn.empty, null, 0, -1);
      },
      apply(e, t, i) {
        return Pg(t, i, e, n);
      }
    },
    config: n,
    props: {
      handleDOMEvents: {
        beforeinput(e, t) {
          let i = t.inputType, r = i == "historyUndo" ? Lg : i == "historyRedo" ? Fg : null;
          return !r || !e.editable ? !1 : (t.preventDefault(), r(e.state, e.dispatch));
        }
      }
    }
  });
}
function Uu(n, e) {
  return (t, i) => {
    let r = ni.getState(t);
    if (!r || (n ? r.undone : r.done).eventCount == 0)
      return !1;
    if (i) {
      let s = Bg(r, t, n);
      s && i(e ? s.scrollIntoView() : s);
    }
    return !0;
  };
}
const Lg = Uu(!1, !0), Fg = Uu(!0, !0);
function Zk(n) {
  let e = ni.getState(n);
  return e ? e.done.eventCount : 0;
}
function e1(n) {
  let e = ni.getState(n);
  return e ? e.undone.eventCount : 0;
}
function t1(n) {
  return n.getMeta(ni) != null;
}
function Fo(n) {
  const { state: e, transaction: t } = n;
  let { selection: i } = t, { doc: r } = t, { storedMarks: s } = t;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return s;
    },
    get selection() {
      return i;
    },
    get doc() {
      return r;
    },
    get tr() {
      return i = t.selection, r = t.doc, s = t.storedMarks, t;
    }
  };
}
var Dr = class qu {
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
    const { rawCommands: i, editor: r, state: s } = this, { view: o } = r, a = [], l = !!e, d = e || s.tr, u = () => (!l && t && !d.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(d), a.every((h) => h === !0)), f = {
      ...Object.fromEntries(Object.entries(i).map(([h, p]) => [h, (...y) => {
        const k = this.buildProps(d, t), w = p(...y)(k);
        return a.push(w), f;
      }])),
      run: u
    };
    return f;
  }
  /**
  * Creates a chain that safely returns `false` when run.
  * @returns A non-dispatching command chain.
  * @example
  * const chain = CommandManager.createFakeChain()
  * chain.focus().run() // false
  */
  static createFakeChain() {
    const e = new Proxy({}, { get: (t, i) => {
      if (i !== "then")
        return i === "run" ? () => !1 : () => e;
    } });
    return e;
  }
  createCan(e) {
    const { rawCommands: t, state: i } = this, r = !1, s = e || i.tr, o = this.buildProps(s, r);
    return {
      ...Object.fromEntries(Object.entries(t).map(([a, l]) => [a, (...d) => l(...d)({
        ...o,
        dispatch: void 0
      })])),
      chain: () => this.createChain(s, r)
    };
  }
  /**
  * Creates capability checks that safely return `false`.
  * @returns A non-dispatching capability checker.
  * @example
  * const can = CommandManager.createFallbackCan()
  * can.focus() // false
  */
  static createFallbackCan() {
    const e = qu.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, i) => {
      if (i !== "then")
        return i === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: i, editor: r, state: s } = this, { view: o } = r, a = {
      tr: e,
      editor: r,
      view: o,
      state: Fo({
        state: s,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(i).map(([l, d]) => [l, (...u) => d(...u)(a)]));
      }
    };
    return a;
  }
};
const Vg = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), jg = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Wg = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: i } = e, { ranges: r } = i;
  return t && r.forEach(({ $from: s, $to: o }) => {
    n.doc.nodesBetween(s.pos, o.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: d, mapping: u } = e, f = d.resolve(u.map(l)), h = d.resolve(u.map(l + a.nodeSize)), p = f.blockRange(h);
      if (!p) return;
      const m = jr(p);
      if (a.type.isTextblock) {
        const { defaultType: y } = f.parent.contentMatchAt(f.index());
        e.setNodeMarkup(p.start, y);
      }
      (m || m === 0) && e.lift(p, m);
    });
  }), !0;
}, Ug = (n) => (e) => n(e), qg = () => ({ state: n, dispatch: e }) => eu(n, e), Kg = (n, e) => ({ editor: t, tr: i }) => {
  const { state: r } = t, s = r.doc.slice(n.from, n.to);
  i.deleteRange(n.from, n.to);
  const o = i.mapping.map(e);
  return i.insert(o, s.content), i.setSelection(new oe(i.doc.resolve(Math.max(o - 1, 0)))), !0;
}, Hg = () => ({ tr: n, dispatch: e }) => {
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
function Lt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Jg = (n) => ({ tr: e, state: t, dispatch: i }) => {
  const r = Lt(n, t.schema), s = e.selection.$anchor;
  for (let o = s.depth; o > 0; o -= 1) if (s.node(o).type === r) {
    if (i) {
      const a = s.before(o), l = s.after(o);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, $g = (n) => ({ tr: e, dispatch: t }) => {
  const { from: i, to: r } = n;
  return t && e.delete(i, r), !0;
}, Yg = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Wc = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const i = e.nodes[n.parent.type.name].spec;
  return Yg(i) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Gg = (n, e, t) => ({
  from: Wc(n, t, "left"),
  to: Wc(e, t, "right")
}), Xg = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: i } = n.selection, r = n.selection instanceof oe ? n.selection.$from.marksAcross(n.selection.$to) : null, s = t.steps.length;
    i.forEach((o) => {
      const a = t.mapping.slice(s), l = t.doc.resolve(a.map(o.$from.pos)), d = t.doc.resolve(a.map(o.$to.pos)), { from: u, to: f } = Gg(l, d, n.schema);
      t.deleteRange(u, f);
    }), t.selection.empty || t.setSelection(oe.near(t.doc.resolve(t.selection.from))), r && t.ensureMarks(r), t.scrollIntoView(), e(t);
  }
  return !0;
}, Qg = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Zg = () => ({ state: n, dispatch: e }) => Sp(n, e);
function dl(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function To(n, e, t = { strict: !0 }) {
  const i = Object.keys(e);
  return i.length ? i.every((r) => t.strict ? e[r] === n[r] : dl(e[r]) ? e[r].test(n[r]) : e[r] === n[r]) : !0;
}
function Ku(n, e, t = {}) {
  return n.find((i) => i.type === e && To(Object.fromEntries(Object.keys(t).map((r) => [r, i.attrs[r]])), t));
}
function Uc(n, e, t = {}) {
  return !!Ku(n, e, t);
}
function ul(n, e, t) {
  if (!n || !e) return;
  let i = n.parent.childAfter(n.parentOffset);
  if ((!i.node || !i.node.marks.some((l) => l.type === e)) && (i = n.parent.childBefore(n.parentOffset)), !i.node || !i.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = i.node.marks.find((d) => d.type === e);
    l && (t = l.attrs);
  }
  if (!Ku([...i.node.marks], e, t)) return;
  let r = i.index, s = n.start() + i.offset, o = r + 1, a = s + i.node.nodeSize;
  for (; r > 0 && Uc([...n.parent.child(r - 1).marks], e, t); )
    r -= 1, s -= n.parent.child(r).nodeSize;
  for (; o < n.parent.childCount && Uc([...n.parent.child(o).marks], e, t); )
    a += n.parent.child(o).nodeSize, o += 1;
  return {
    from: s,
    to: a
  };
}
function gi(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const eb = (n, e) => ({ tr: t, state: i, dispatch: r }) => {
  const s = gi(n, i.schema), { doc: o, selection: a } = t, { $from: l, from: d, to: u } = a;
  if (r) {
    const f = ul(l, s, e);
    if (f && f.from <= d && f.to >= u) {
      const h = oe.create(o, f.from, f.to);
      t.setSelection(h);
    }
  }
  return !0;
}, tb = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let i = 0; i < t.length; i += 1) if (t[i](e)) return !0;
  return !1;
};
function Hu(n) {
  return n instanceof oe;
}
function Zi(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function ja(n, e = null) {
  if (!e) return null;
  const t = Se.atStart(n), i = Se.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return i;
  const r = t.from, s = i.to;
  return e === "all" ? oe.create(n, Zi(0, r, s), Zi(n.content.size, r, s)) : oe.create(n, Zi(e, r, s), Zi(e, r, s));
}
function qc() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Oo() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function nb() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const ib = (n = null, e = {}) => ({ editor: t, view: i, tr: r, dispatch: s }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const o = () => {
    (Oo() || qc()) && i.dom.focus(), nb() && !Oo() && !qc() && i.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (i.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (i.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (s && n === null && !Hu(t.state.selection))
    return o(), !0;
  const a = ja(r.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return s && (l || r.setSelection(a), l && r.storedMarks && r.setStoredMarks(r.storedMarks), o()), !0;
}, rb = (n, e) => (t) => n.every((i, r) => e(i, {
  ...t,
  index: r
})), sb = (n, e) => ({ tr: t, commands: i }) => i.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Ju = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const i = e[t];
    i.nodeType === 3 && i.nodeValue && /^(\n\s\s|\n)$/.test(i.nodeValue) ? n.removeChild(i) : i.nodeType === 1 && Ju(i);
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
function zr(n, e, t) {
  if ($u(n)) return n;
  const i = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const r = typeof n == "string";
  if (i) try {
    if (Array.isArray(n) && n.length > 0) return N.fromArray(n.map((o) => e.nodeFromJSON(o)));
    const s = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && s.check(), s;
  } catch (s) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: s });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", s), zr("", e, t);
  }
  if (r) {
    if (t.errorOnInvalidContent) {
      let o = !1, a = "";
      const l = new lo({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
          content: "inline*",
          group: "block",
          parseDOM: [{
            tag: "*",
            getAttrs: (d) => (o = !0, a = typeof d == "string" ? d : d.outerHTML, null)
          }]
        } })
      });
      if (t.slice ? Ri.fromSchema(l).parseSlice(no(n), t.parseOptions) : Ri.fromSchema(l).parse(no(n), t.parseOptions), t.errorOnInvalidContent && o) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const s = Ri.fromSchema(e);
    return t.slice ? s.parseSlice(no(n), t.parseOptions).content : s.parse(no(n), t.parseOptions);
  }
  return zr("", e, t);
}
function Yu(n) {
  return !("type" in n);
}
function Gu(n, e, t) {
  const i = n.steps.length - 1;
  if (i < e) return;
  const r = n.steps[i];
  if (!(r instanceof kt || r instanceof zt)) return;
  const s = n.mapping.maps[i];
  let o = 0;
  s.forEach((a, l, d, u) => {
    o === 0 && (o = u);
  }), n.setSelection(Se.near(n.doc.resolve(o), t));
}
const ob = (n, e, t) => ({ tr: i, dispatch: r, editor: s }) => {
  if (r) {
    t = {
      parseOptions: s.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let a;
    const l = (k) => {
      s.emit("contentError", {
        editor: s,
        error: k,
        disableCollaboration: () => {
          "collaboration" in s.storage && typeof s.storage.collaboration == "object" && s.storage.collaboration && (s.storage.collaboration.isDisabled = !0);
        }
      });
    }, d = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !s.options.enableContentCheck && s.options.emitContentError) try {
      zr(e, s.schema, {
        parseOptions: d,
        errorOnInvalidContent: !0
      });
    } catch (k) {
      l(k);
    }
    try {
      var o;
      a = zr(e, s.schema, {
        parseOptions: d,
        errorOnInvalidContent: (o = t.errorOnInvalidContent) !== null && o !== void 0 ? o : s.options.enableContentCheck
      });
    } catch (k) {
      return l(k), !1;
    }
    let { from: u, to: f } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, h = !0, p = !0;
    const m = Yu(a) ? a.content : [a];
    if (m.forEach((k) => {
      k.check(), h = h ? k.isText && k.marks.length === 0 : !1, p = p ? k.isBlock : !1;
    }), u === f && p) {
      const { parent: k } = i.doc.resolve(u);
      k.isTextblock && !k.type.spec.code && !k.childCount && (u -= 1, f += 1);
    }
    let y;
    if (h)
      Array.isArray(e) ? y = e.map((k) => k.text || "").join("") : $u(e) ? y = m.map((k) => {
        var w;
        return (w = k.text) !== null && w !== void 0 ? w : "";
      }).join("") : typeof e == "object" && e && e.text ? y = e.text : y = e, i.insertText(y, u, f);
    else {
      y = N.from(m);
      const k = i.doc.resolve(u), w = k.node(), P = k.parentOffset === 0, z = w.isText || w.isTextblock, K = w.content.size > 0;
      P && z && K && p && (u = Math.max(0, u - 1)), i.replaceWith(u, f, m);
    }
    t.updateSelection && Gu(i, i.steps.length - 1, -1), t.applyInputRules && i.setMeta("applyInputRules", {
      from: u,
      text: y
    }), t.applyPasteRules && i.setMeta("applyPasteRules", {
      from: u,
      text: y
    });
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
const ab = (n = {}) => ({ tr: e, dispatch: t, editor: i }) => {
  const { pos: r, attrs: s, content: o, updateSelection: a = !0 } = n;
  let l;
  typeof r == "number" ? l = e.doc.resolve(r) : r ? l = r : l = e.selection.$from;
  const d = Xu(l.parent.contentMatchAt(l.index()));
  if (!d) return !1;
  const u = Object.keys(d.spec.attrs || {}), f = s ? Object.fromEntries(Object.entries(s).filter(([p]) => u.includes(p))) : {};
  let h;
  if (o) {
    const p = zr(o, i.schema);
    h = d.createAndFill(f, p);
  } else h = d.createAndFill(f);
  return h ? (t && (e.insert(l.pos, h), a && Gu(e, e.steps.length - 1, -1)), !0) : !1;
}, lb = () => ({ state: n, dispatch: e }) => kp(n, e), cb = () => ({ state: n, dispatch: e }) => wp(n, e), db = () => ({ state: n, dispatch: e }) => Jd(n, e), ub = () => ({ state: n, dispatch: e }) => Xd(n, e), Qu = (n, e) => {
  const t = n.resolve(e), i = t.nodeBefore, r = t.nodeAfter;
  return !i || !r ? !1 : !i.type.spec.isolating && !r.type.spec.isolating;
}, fb = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const i = Io(n.doc, n.selection.$from.pos, -1);
    return i == null || !Qu(n.doc, i) ? !1 : (t.join(i, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, hb = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const i = Io(n.doc, n.selection.$from.pos, 1);
    return i == null || !Qu(n.doc, i) ? !1 : (t.join(i, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, pb = () => ({ state: n, dispatch: e }) => yp(n, e), mb = () => ({ state: n, dispatch: e }) => vp(n, e);
function Zu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function gb(n) {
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
      Oo() || Zu() ? o = !0 : r = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return i && (t = `Alt-${t}`), r && (t = `Ctrl-${t}`), o && (t = `Meta-${t}`), s && (t = `Shift-${t}`), t;
}
const bb = (n) => ({ editor: e, view: t, tr: i, dispatch: r }) => {
  const s = gb(n).split(/-(?!$)/), o = s.find((d) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(d)), a = new KeyboardEvent("keydown", {
    key: o === "Space" ? " " : o,
    altKey: s.includes("Alt"),
    ctrlKey: s.includes("Ctrl"),
    metaKey: s.includes("Meta"),
    shiftKey: s.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), l = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (d) => d(t, a));
  });
  return l == null || l.steps.forEach((d) => {
    const u = d.map(i.mapping);
    u && r && i.maybeStep(u);
  }), !0;
};
function Ts(n, e, t = {}) {
  const { from: i, to: r, empty: s } = n.selection, o = e ? Lt(e, n.schema) : null, a = [];
  n.doc.nodesBetween(i, r, (u, f) => {
    if (u.isText) return;
    const h = Math.max(i, f), p = Math.min(r, f + u.nodeSize);
    a.push({
      node: u,
      from: h,
      to: p
    });
  });
  const l = r - i, d = a.filter((u) => o ? o.name === u.node.type.name : !0).filter((u) => To(u.node.attrs, t, { strict: !1 }));
  return s ? !!d.length : d.reduce((u, f) => u + f.to - f.from, 0) >= l;
}
const yb = (n, e = {}) => ({ state: t, dispatch: i }) => Ts(t, Lt(n, t.schema), e) ? xp(t, i) : !1, vb = () => ({ state: n, dispatch: e }) => tu(n, e), kb = (n) => ({ state: e, dispatch: t }) => {
  const i = Lt(n, e.schema);
  return Rp(i)(e, t);
}, wb = () => ({ state: n, dispatch: e }) => Zd(n, e);
function Vo(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Kc(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((i, r) => (t.includes(r) || (i[r] = n[r]), i), {});
}
const xb = (n, e) => ({ tr: t, state: i, dispatch: r }) => {
  let s = null, o = null;
  const a = Vo(typeof n == "string" ? n : n.name, i.schema);
  if (!a) return !1;
  a === "node" && (s = Lt(n, i.schema)), a === "mark" && (o = gi(n, i.schema));
  let l = !1;
  return t.selection.ranges.forEach((d) => {
    i.doc.nodesBetween(d.$from.pos, d.$to.pos, (u, f) => {
      s && s === u.type && (l = !0, r && t.setNodeMarkup(f, void 0, Kc(u.attrs, e))), o && u.marks.length && u.marks.forEach((h) => {
        o === h.type && (l = !0, r && t.addMark(f, f + u.nodeSize, o.create(Kc(h.attrs, e))));
      });
    });
  }), l;
}, Sb = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Cb = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Cn(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Mb = () => ({ state: n, dispatch: e }) => Yd(n, e), Eb = () => ({ state: n, dispatch: e }) => Qd(n, e), Nb = () => ({ state: n, dispatch: e }) => Ep(n, e), Tb = () => ({ state: n, dispatch: e }) => Op(n, e), Ob = () => ({ state: n, dispatch: e }) => Tp(n, e);
function Wa(n, e, t = {}, i = {}) {
  return zr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: i.errorOnInvalidContent
  });
}
const Ab = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: i = {} } = {}) => ({ editor: r, tr: s, dispatch: o, commands: a }) => {
  const { doc: l } = s;
  if (i.preserveWhitespace !== "full") {
    const d = Wa(n, r.schema, i, { errorOnInvalidContent: e ?? r.options.enableContentCheck });
    if (o) {
      const u = Yu(d) ? d.content : [d];
      s.replaceWith(0, l.content.size, u).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return o && s.setMeta("preventUpdate", !t), a.insertContentAt({
    from: 0,
    to: l.content.size
  }, n, {
    parseOptions: i,
    errorOnInvalidContent: e ?? r.options.enableContentCheck
  });
};
function ef(n, e) {
  const t = gi(e, n.schema), { from: i, to: r, empty: s } = n.selection, o = [];
  s ? (n.storedMarks && o.push(...n.storedMarks), o.push(...n.selection.$head.marks())) : n.doc.nodesBetween(i, r, (l) => {
    o.push(...l.marks);
  });
  const a = o.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function Db(n, e) {
  const t = new jd(n);
  return e.forEach((i) => {
    i.steps.forEach((r) => {
      t.step(r);
    });
  }), t;
}
function n1(n, e, t) {
  const i = [];
  return n.nodesBetween(e.from, e.to, (r, s) => {
    t(r) && i.push({
      node: r,
      pos: s
    });
  }), i;
}
function _b(n, e) {
  for (let t = n.depth; t > 0; t -= 1) {
    const i = n.node(t);
    if (e(i)) return {
      pos: t > 0 ? n.before(t) : 0,
      start: n.start(t),
      depth: t,
      node: i
    };
  }
}
function jo(n) {
  return (e) => _b(e.$from, n);
}
function $(n, e, t) {
  return n.config[e] === void 0 && n.parent ? $(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? $(n.parent, e, t) : null
  }) : n.config[e];
}
function fl(n) {
  return n.map((e) => {
    const t = $(e, "addExtensions", {
      name: e.name,
      options: e.options,
      storage: e.storage
    });
    return t ? [e, ...fl(t())] : e;
  }).flat(10);
}
function hl(n, e) {
  const t = ur.fromSchema(e).serializeFragment(n), i = document.implementation.createHTMLDocument().createElement("div");
  return i.appendChild(t), i.innerHTML;
}
function tf(n, e) {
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
      return {
        type: r.name,
        name: o,
        attribute: {
          rendered: !0,
          renderHTML: null,
          parseHTML: null,
          keepOnSplit: !0,
          ...d == null ? void 0 : d.attribute,
          default: a.default,
          isRequired: !u,
          validate: a.validate
        }
      };
    });
  });
}
const Ib = {
  content: "string",
  marks: "string",
  group: "string",
  inline: "boolean",
  atom: "boolean",
  selectable: "boolean",
  draggable: "boolean",
  code: "boolean",
  whitespace: ["pre", "normal"],
  definingAsContext: "boolean",
  definingForContent: "boolean",
  defining: "boolean",
  isolating: "boolean",
  linebreakReplacement: "boolean"
}, Rb = {
  inclusive: "boolean",
  excludes: "string",
  group: "string",
  spanning: "boolean",
  code: "boolean"
};
function Pb(n, e, t) {
  return Object.fromEntries(Object.entries(e).flatMap(([i, r]) => {
    const s = n[i];
    if (s === void 0) return [];
    if (!(typeof r == "string" ? typeof s === r : typeof s == "string" && r.includes(s))) throw new RangeError(`Invalid schemaSpec field '${t}.${i}'`);
    return [[i, s]];
  }));
}
function Hc(n, e, t, i) {
  return {
    ...Object.fromEntries(Object.entries(e).filter(([r]) => r !== "attrs" && !Object.hasOwn(i, r))),
    ...Pb(t, i, n),
    attrs: t.attrs
  };
}
function Jc(n, e, t) {
  for (const i of Object.keys(e)) if (!Object.hasOwn(n, i)) throw new RangeError(`schemaSpec requires a local ${t} extension named '${i}'`);
  for (const i of Object.keys(n)) if (!Object.hasOwn(e, i)) throw new RangeError(`Local ${t} extension '${i}' is not in schemaSpec`);
}
function zb(n, e) {
  Jc(n.nodes, e.nodes, "node"), Jc(n.marks, e.marks, "mark");
  let t = e.spec.nodes, i = e.spec.marks;
  return e.spec.nodes.forEach((r, s) => {
    t = t.update(r, Hc(r, n.nodes[r], s, Ib));
  }), e.spec.marks.forEach((r, s) => {
    i = i.update(r, Hc(r, n.marks[r], s, Rb));
  }), {
    topNode: e.topNodeType.name,
    nodes: t,
    marks: i
  };
}
function nf(n) {
  const e = n.filter((t, i) => n.indexOf(t) !== i);
  return Array.from(new Set(e));
}
function Br(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function pl(n) {
  const e = [], { nodeExtensions: t, markExtensions: i } = Br(n), r = [...t, ...i], s = {
    default: null,
    validate: void 0,
    rendered: !0,
    renderHTML: null,
    parseHTML: null,
    keepOnSplit: !0,
    isRequired: !1
  }, o = t.filter((d) => d.name !== "text").map((d) => d.name), a = i.map((d) => d.name), l = [...o, ...a];
  return n.forEach((d) => {
    const u = $(d, "addGlobalAttributes", {
      name: d.name,
      options: d.options,
      storage: d.storage,
      extensions: r
    });
    u && u().forEach((f) => {
      let h;
      Array.isArray(f.types) ? h = f.types : f.types === "*" ? h = l : f.types === "nodes" ? h = o : f.types === "marks" ? h = a : h = [], h.forEach((p) => {
        Object.entries(f.attributes).forEach(([m, y]) => {
          e.push({
            type: p,
            name: m,
            attribute: {
              ...s,
              ...y
            }
          });
        });
      });
    });
  }), r.forEach((d) => {
    const u = $(d, "addAttributes", {
      name: d.name,
      options: d.options,
      storage: d.storage
    });
    if (!u) return;
    const f = u();
    Object.entries(f).forEach(([h, p]) => {
      const m = {
        ...s,
        ...p
      };
      typeof (m == null ? void 0 : m.default) == "function" && (m.default = m.default()), m != null && m.isRequired && (m == null ? void 0 : m.default) === void 0 && delete m.default, e.push({
        type: d.name,
        name: h,
        attribute: m
      });
    });
  }), e;
}
function Ua(n) {
  return typeof n == "function";
}
function Le(n, e = void 0, ...t) {
  return Ua(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Bb(n = {}) {
  return Object.keys(n).length === 0 && n.constructor === Object;
}
function Lb(n) {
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
function $c(n) {
  const e = [], t = Lb(n || ""), i = t.length;
  for (let r = 0; r < i; r += 1) {
    const s = t[r], o = s.indexOf(":");
    if (o === -1) continue;
    const a = s.slice(0, o).trim(), l = s.slice(o + 1).trim();
    a && l && e.push([a, l]);
  }
  return e;
}
function Fb(...n) {
  return n.filter((e) => !!e).reduce((e, t) => {
    const i = { ...e };
    return Object.entries(t).forEach(([r, s]) => {
      if (r === "__proto__") {
        Object.defineProperty(i, r, {
          configurable: !0,
          enumerable: !0,
          value: s,
          writable: !0
        });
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
        const o = new Map([...$c(i[r]), ...$c(s)]);
        i[r] = Array.from(o.entries()).map(([a, l]) => `${a}: ${l}`).join("; ");
      } else i[r] = s;
    }), i;
  }, {});
}
function Ao(n, e) {
  return e.filter((t) => t.type === n.type.name).filter((t) => t.attribute.rendered).map((t) => t.attribute.renderHTML ? t.attribute.renderHTML(n.attrs) || {} : { [t.name]: n.attrs[t.name] }).reduce((t, i) => Fb(t, i), {});
}
function Vb(n) {
  return typeof n != "string" ? n : n.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(n) : n === "true" ? !0 : n === "false" ? !1 : n;
}
function Yc(n, e) {
  return "style" in n ? n : {
    ...n,
    getAttrs: (t) => {
      const i = n.getAttrs ? n.getAttrs(t) : n.attrs;
      if (i === !1) return !1;
      const r = e.reduce((s, o) => {
        const a = o.attribute.parseHTML ? o.attribute.parseHTML(t) : Vb(t.getAttribute(o.name));
        return a == null ? s : {
          ...s,
          [o.name]: a
        };
      }, {});
      return {
        ...i,
        ...r
      };
    }
  };
}
function Gc(n) {
  return Object.fromEntries(Object.entries(n).filter(([e, t]) => e === "attrs" && Bb(t) ? !1 : t != null));
}
function Xc(n) {
  var e, t;
  const i = {};
  return !(!(n == null || (e = n.attribute) === null || e === void 0) && e.isRequired) && "default" in ((n == null ? void 0 : n.attribute) || {}) && (i.default = n.attribute.default), (n == null || (t = n.attribute) === null || t === void 0 ? void 0 : t.validate) !== void 0 && (i.validate = n.attribute.validate), [n.name, i];
}
function Qc(n, e, t = pl(n)) {
  var i;
  const { nodeExtensions: r, markExtensions: s } = Br(n);
  return {
    topNode: (i = r.find((o) => $(o, "topNode"))) === null || i === void 0 ? void 0 : i.name,
    nodes: Object.fromEntries(r.map((o) => {
      const a = t.filter((p) => p.type === o.name), l = {
        name: o.name,
        options: o.options,
        storage: o.storage,
        editor: e
      }, d = Gc({
        ...n.reduce((p, m) => {
          const y = $(m, "extendNodeSchema", l);
          return {
            ...p,
            ...y ? y(o) : {}
          };
        }, {}),
        content: Le($(o, "content", l)),
        marks: Le($(o, "marks", l)),
        group: Le($(o, "group", l)),
        inline: Le($(o, "inline", l)),
        atom: Le($(o, "atom", l)),
        selectable: Le($(o, "selectable", l)),
        draggable: Le($(o, "draggable", l)),
        code: Le($(o, "code", l)),
        whitespace: Le($(o, "whitespace", l)),
        linebreakReplacement: Le($(o, "linebreakReplacement", l)),
        defining: Le($(o, "defining", l)),
        isolating: Le($(o, "isolating", l)),
        attrs: Object.fromEntries(a.map(Xc))
      }), u = Le($(o, "parseHTML", l));
      u && (d.parseDOM = u.map((p) => Yc(p, a)));
      const f = $(o, "renderHTML", l);
      f && (d.toDOM = (p) => f({
        node: p,
        HTMLAttributes: Ao(p, a)
      }));
      const h = $(o, "renderText", l);
      return h && (d.toText = h), [o.name, d];
    })),
    marks: Object.fromEntries(s.map((o) => {
      const a = t.filter((h) => h.type === o.name), l = {
        name: o.name,
        options: o.options,
        storage: o.storage,
        editor: e
      }, d = Gc({
        ...n.reduce((h, p) => {
          const m = $(p, "extendMarkSchema", l);
          return {
            ...h,
            ...m ? m(o) : {}
          };
        }, {}),
        inclusive: Le($(o, "inclusive", l)),
        excludes: Le($(o, "excludes", l)),
        group: Le($(o, "group", l)),
        spanning: Le($(o, "spanning", l)),
        code: Le($(o, "code", l)),
        attrs: Object.fromEntries(a.map(Xc))
      }), u = Le($(o, "parseHTML", l));
      u && (d.parseDOM = u.map((h) => Yc(h, a)));
      const f = $(o, "renderHTML", l);
      return f && (d.toDOM = (h) => f({
        mark: h,
        HTMLAttributes: Ao(h, a)
      })), [o.name, d];
    }))
  };
}
function jb(n, e, t) {
  if (t === void 0) return new lo(Qc(n, e));
  const i = nf(n.filter((o) => o.type !== "extension").map((o) => o.name));
  if (i.length) throw new RangeError(`Duplicate local schema types: ${i.join(", ")}`);
  const r = new lo(t), s = Qc(n, e, tf(pl(n), r));
  return new lo(zb(s, r));
}
function ys(n) {
  return n.sort((t, i) => {
    const r = $(t, "priority") || 100, s = $(i, "priority") || 100;
    return r > s ? -1 : r < s ? 1 : 0;
  });
}
function rf(n) {
  const e = ys(fl(n)), t = nf(e.map((i) => i.name));
  return t.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${t.map((i) => `'${i}'`).join(", ")}]. This can lead to issues.`), e;
}
function sf(n, e, t) {
  const { from: i, to: r } = e, { blockSeparator: s = `

`, textSerializers: o = {} } = t || {};
  let a = "";
  return n.nodesBetween(i, r, (l, d, u, f) => {
    l.isBlock && d > i && (a += s);
    const h = o == null ? void 0 : o[l.type.name];
    if (h)
      return u && (a += h({
        node: l,
        pos: d,
        parent: u,
        index: f,
        range: e
      })), !1;
    if (l.isText) {
      var p;
      a += l == null || (p = l.text) === null || p === void 0 ? void 0 : p.slice(Math.max(i, d) - d, r - d);
    }
  }), a;
}
function Wb(n, e) {
  return sf(n, {
    from: 0,
    to: n.content.size
  }, e);
}
function of(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Ub(n, e) {
  const t = Lt(e, n.schema), { from: i, to: r } = n.selection, s = [];
  n.doc.nodesBetween(i, r, (a) => {
    s.push(a);
  });
  const o = s.reverse().find((a) => a.type.name === t.name);
  return o ? { ...o.attrs } : {};
}
function qb(n, e) {
  const t = Vo(typeof e == "string" ? e : e.name, n.schema);
  return t === "node" ? Ub(n, e) : t === "mark" ? ef(n, e) : {};
}
function Kb(n, e = JSON.stringify) {
  const t = {};
  return n.filter((i) => {
    const r = e(i);
    return Object.prototype.hasOwnProperty.call(t, r) ? !1 : t[r] = !0;
  });
}
function Hb(n) {
  const e = Kb(n);
  return e.length === 1 ? e : e.filter((t, i) => !e.filter((r, s) => s !== i).some((r) => t.oldRange.from >= r.oldRange.from && t.oldRange.to <= r.oldRange.to && t.newRange.from >= r.newRange.from && t.newRange.to <= r.newRange.to));
}
function af(n) {
  const { mapping: e, steps: t } = n, i = [], r = e.invert();
  return e.maps.forEach((s, o) => {
    const a = [];
    if (s.ranges.length)
      s.forEach((d, u) => {
        a.push({
          from: d,
          to: u
        });
      });
    else {
      const { from: d, to: u } = t[o];
      if (d === void 0 || u === void 0) return;
      a.push({
        from: d,
        to: u
      });
    }
    const l = e.slice(o);
    a.forEach(({ from: d, to: u }) => {
      const f = l.map(d, -1), h = l.map(u), p = r.map(f, -1), m = r.map(h);
      i.push({
        oldRange: {
          from: p,
          to: m
        },
        newRange: {
          from: f,
          to: h
        }
      });
    });
  }), Hb(i);
}
function lf(n, e, t) {
  const i = [];
  return n === e ? t.resolve(n).marks().forEach((r) => {
    const s = ul(t.resolve(n), r.type);
    s && i.push({
      mark: r,
      ...s
    });
  }) : t.nodesBetween(n, e, (r, s) => {
    !r || (r == null ? void 0 : r.nodeSize) === void 0 || i.push(...r.marks.map((o) => ({
      from: s,
      to: s + r.nodeSize,
      mark: o
    })));
  }), i;
}
const i1 = (n, e, t, i = 20) => {
  const r = n.doc.resolve(t);
  let s = i, o = null;
  for (; s > 0 && o === null; ) {
    const a = r.node(s);
    (a == null ? void 0 : a.type.name) === e ? o = a : s -= 1;
  }
  return [o, s];
}, r1 = (n) => {
  const e = n.depth - 1;
  if (e < 0) return null;
  const t = n.index(e);
  return t === 0 ? null : n.node(e).child(t - 1);
};
function Cr(n, e) {
  return e.nodes[n] || e.marks[n] || null;
}
function ho(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([i]) => {
    const r = n.find((s) => s.type === e && s.name === i);
    return r ? r.attribute.keepOnSplit : !1;
  }));
}
const Jb = (n, e = 500) => {
  let t = "";
  const i = n.parentOffset;
  return n.parent.nodesBetween(Math.max(0, i - e), i, (r, s, o, a) => {
    var l, d;
    const u = ((l = (d = r.type.spec).toText) === null || l === void 0 ? void 0 : l.call(d, {
      node: r,
      pos: s,
      parent: o,
      index: a
    })) || r.textContent || "%leaf%";
    t += r.isAtom && !r.isText ? u : u.slice(0, Math.max(0, i - s));
  }), t;
};
function qa(n, e, t = {}) {
  const { empty: i, ranges: r } = n.selection, s = e ? gi(e, n.schema) : null;
  if (i) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => s ? s.name === u.type.name : !0).find((u) => To(u.attrs, t, { strict: !1 }));
  let o = 0;
  const a = [];
  if (r.forEach(({ $from: u, $to: f }) => {
    const h = u.pos, p = f.pos;
    n.doc.nodesBetween(h, p, (m, y) => {
      if (s && m.inlineContent && !m.type.allowsMarkType(s)) return !1;
      if (!m.isText && !m.marks.length) return;
      const k = Math.max(h, y), w = Math.min(p, y + m.nodeSize), P = w - k;
      o += P, a.push(...m.marks.map((z) => ({
        mark: z,
        from: k,
        to: w
      })));
    });
  }), o === 0) return !1;
  const l = a.filter((u) => s ? s.name === u.mark.type.name : !0).filter((u) => To(u.mark.attrs, t, { strict: !1 })).reduce((u, f) => u + f.to - f.from, 0), d = a.filter((u) => s ? u.mark.type !== s && u.mark.type.excludes(s) : !0).reduce((u, f) => u + f.to - f.from, 0);
  return (l > 0 ? l + d : l) >= o;
}
function $b(n, e, t = {}) {
  if (!e) return Ts(n, null, t) || qa(n, null, t);
  const i = Vo(e, n.schema);
  return i === "node" ? Ts(n, e, t) : i === "mark" ? qa(n, e, t) : !1;
}
const s1 = (n, e) => {
  const { $from: t, $to: i, $anchor: r } = n.selection;
  if (e) {
    const s = jo((a) => a.type.name === e)(n.selection);
    if (!s) return !1;
    const o = n.doc.resolve(s.pos + 1);
    return r.pos + 1 === o.end();
  }
  return !(i.parentOffset < i.parent.nodeSize - 2 || t.pos !== i.pos);
}, o1 = (n) => {
  const { $from: e, $to: t } = n.selection;
  return !(e.parentOffset > 0 || e.pos !== t.pos);
};
function Zc(n, e) {
  return Array.isArray(e) ? e.some((t) => (typeof t == "string" ? t : t.name) === n.name) : e;
}
function rs(n, e) {
  const { nodeExtensions: t } = Br(e), i = t.find((s) => s.name === n);
  if (!i) return !1;
  const r = Le($(i, "group", {
    name: i.name,
    options: i.options,
    storage: i.storage
  }));
  return typeof r != "string" ? !1 : r.split(" ").includes("list");
}
function ml(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      r !== !1 && (ml(s, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (r = !1));
    }), r;
  }
  return !1;
}
function a1(n) {
  return n instanceof ie;
}
function Yb(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  return !(typeof e.apply != "function" || typeof e.getMap != "function" || typeof e.invert != "function" || typeof e.map != "function" || typeof e.merge != "function" || typeof e.toJSON != "function");
}
function Gb(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  if (!Yb(e)) return !1;
  const t = e.toJSON();
  return !(t === null || typeof t != "object" || t.stepType !== "replace");
}
var cf = class df {
  constructor(e) {
    this.position = e;
  }
  /**
  * Creates a MappablePosition from a JSON object.
  */
  static fromJSON(e) {
    return new df(e.position);
  }
  /**
  * Converts the MappablePosition to a JSON object.
  */
  toJSON() {
    return { position: this.position };
  }
};
function Xb(n, e) {
  const t = e.mapping.mapResult(n.position);
  return {
    position: new cf(t.pos),
    mapResult: t
  };
}
function Qb(n) {
  return new cf(n);
}
function Zb(n, e, t) {
  const { selection: i } = e;
  let r = null;
  if (Hu(i) && (r = i.$cursor), r) {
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
        const p = !h || h.type.allowsMarkType(t), m = !!t.isInSet(u.marks) || !u.marks.some((y) => y.type.excludes(t));
        d = p && m;
      }
      return !d;
    }), d;
  });
}
const ey = (n, e = {}) => ({ tr: t, state: i, dispatch: r }) => {
  const { selection: s } = t, { empty: o, ranges: a } = s, l = gi(n, i.schema);
  if (r)
    if (o) {
      const d = ef(i, l);
      t.addStoredMark(l.create({
        ...d,
        ...e
      }));
    } else a.forEach((d) => {
      const u = d.$from.pos, f = d.$to.pos;
      i.doc.nodesBetween(u, f, (h, p) => {
        const m = Math.max(p, u), y = Math.min(p + h.nodeSize, f);
        h.marks.find((k) => k.type === l) ? h.marks.forEach((k) => {
          l === k.type && t.addMark(m, y, l.create({
            ...k.attrs,
            ...e
          }));
        }) : t.addMark(m, y, l.create(e));
      });
    });
  return Zb(i, t, l);
}, ty = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), ny = (n, e = {}) => ({ state: t, dispatch: i, chain: r }) => {
  const s = Lt(n, t.schema);
  let o;
  return t.selection.$anchor.sameParent(t.selection.$head) && (o = t.selection.$anchor.parent.attrs), s.isTextblock ? r().command(({ commands: a }) => cc(s, {
    ...o,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => cc(s, {
    ...o,
    ...e
  })(a, i)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, iy = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: i } = e, r = Zi(n, 0, i.content.size), s = ie.create(i, r);
    e.setSelection(s);
  }
  return !0;
}, ry = (n, e) => ({ tr: t, state: i, dispatch: r }) => {
  const { selection: s } = i;
  let o, a;
  return typeof e == "number" ? (o = e, a = e) : e && "from" in e && "to" in e ? (o = e.from, a = e.to) : (o = s.from, a = s.to), r && t.doc.nodesBetween(o, a, (l, d) => {
    l.isText || t.setNodeMarkup(d, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, sy = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: i } = e, { from: r, to: s } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, o = oe.atStart(i).from, a = oe.atEnd(i).to, l = Zi(r, o, a), d = Zi(s, o, a), u = oe.create(i, l, d);
    e.setSelection(u);
  }
  return !0;
}, oy = (n) => ({ state: e, dispatch: t }) => {
  const i = Lt(n, e.schema);
  return Bp(i)(e, t);
};
function ed(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const i = t.filter((r) => e == null ? void 0 : e.includes(r.type.name));
    n.tr.ensureMarks(i);
  }
}
const ay = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: i, editor: r }) => {
  const { selection: s, doc: o } = e, { $from: a, $to: l } = s, d = r.extensionManager.attributes, u = ho(d, a.node().type.name, a.node().attrs);
  if (s instanceof ie && s.node.isBlock)
    return !a.parentOffset || !pi(o, a.pos) ? !1 : (i && (n && ed(t, r.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const f = l.parentOffset === l.parent.content.size, h = a.depth === 0 ? void 0 : Xu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let p = f && h ? [{
    type: h,
    attrs: u
  }] : void 0;
  const m = s instanceof oe && !s.empty ? ui.create({
    doc: e.doc,
    selection: s
  }).tr.deleteSelection() : null, y = m ? m.doc : e.doc, k = m ? m.mapping.map(a.pos) : a.pos;
  let w = pi(y, k, 1, p);
  if (!p && !w && pi(y, k, 1, h ? [{ type: h }] : void 0) && (w = !0, p = h ? [{
    type: h,
    attrs: u
  }] : void 0), i) {
    if (w) {
      const P = e.steps.length;
      if (s instanceof oe && e.deleteSelection(), e.split(e.mapping.slice(P).map(a.pos), 1, p), h && !f && !a.parentOffset && a.parent.type !== h) {
        const z = e.mapping.slice(P).map(a.before()), K = e.doc.resolve(z);
        a.node(-1).canReplaceWith(K.index(), K.index() + 1, h) && e.setNodeMarkup(e.mapping.slice(P).map(a.before()), h);
      }
    }
    n && ed(t, r.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return w;
}, ly = (n, e = {}) => ({ tr: t, state: i, dispatch: r, editor: s }) => {
  const o = Lt(n, i.schema), { $from: a, $to: l } = i.selection, d = i.selection.node;
  if (d && d.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== o) return !1;
  const f = s.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== o || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (r) {
      var h;
      let K = N.empty;
      const pe = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let te = a.depth - pe; te >= a.depth - 3; te -= 1) K = N.from(a.node(te).copy(K));
      const Oe = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, G = {
        ...ho(f, a.node().type.name, a.node().attrs),
        ...e
      }, re = ((h = o.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(G)) || void 0;
      K = K.append(N.from(o.createAndFill(null, re) || void 0));
      const ue = a.before(a.depth - (pe - 1));
      t.replace(ue, a.after(-Oe), new V(K, 4 - pe, 0));
      let be = -1;
      t.doc.nodesBetween(ue, t.doc.content.size, (te, ae) => {
        if (be > -1) return !1;
        te.isTextblock && te.content.size === 0 && (be = ae + 1);
      }), be > -1 && t.setSelection(oe.near(t.doc.resolve(be))), t.scrollIntoView();
    }
    return !0;
  }
  const p = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = {
    ...ho(f, u.type.name, u.attrs),
    ...e
  }, y = {
    ...ho(f, a.node().type.name, a.node().attrs),
    ...e
  }, k = a.parentOffset === 0 && a.index(-1) === 0, w = a.before(-1);
  t.delete(a.pos, l.pos);
  const P = k ? u.attrs : m, z = p ? [{
    type: o,
    attrs: P
  }, {
    type: p,
    attrs: y
  }] : [{
    type: o,
    attrs: P
  }];
  if (!pi(t.doc, a.pos, 2)) return !1;
  if (r) {
    const { selection: K, storedMarks: pe } = i, { splittableMarks: Oe } = s.extensionManager, G = pe || K.$to.parentOffset && K.$from.marks();
    if (t.split(a.pos, 2, z).scrollIntoView(), k && t.setNodeMarkup(w, void 0, m), !G || !r) return !0;
    const re = G.filter((ue) => Oe.includes(ue.type.name));
    t.ensureMarks(re);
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
function cy(n, e, t) {
  return t.validContent(N.from([...e.pendingContent, n])) ? (e.pendingContent.push(n), !0) : !gl(e, t) || !t.validContent(N.from(n)) ? !1 : (e.pendingContent.push(n), !0);
}
function dy(n, e, t, i) {
  const r = i(n, t);
  if (!r) return !1;
  const s = uf(t.listType, N.from(r), n.attrs);
  return s ? t.itemType.validContent(N.from([...e.pendingContent, s])) ? (e.pendingContent.push(s), !0) : gl(e, t.itemType) ? (e.items.push(...r), !0) : !1 : !1;
}
function uy(n, e, t) {
  const i = {
    items: [],
    pendingContent: []
  };
  for (let r = 0; r < n.childCount; r += 1) {
    const s = n.child(r);
    if (!(e.isListNode(s) ? dy(s, i, e, t) : cy(s, i, e.itemType))) return null;
  }
  return gl(i, e.itemType) ? i.items : null;
}
function ff(n, e) {
  const t = [];
  for (let i = 0; i < n.childCount; i += 1) {
    const r = uy(n.child(i), e, ff);
    if (!r) return null;
    t.push(...r);
  }
  return t;
}
function td(n, e) {
  let t = null;
  return n.descendants((i, r) => i !== e ? !0 : (t = r, !1)), t;
}
function nd(n) {
  return !n || n === "1" ? null : n;
}
function hf(n, e) {
  return nd(n) === nd(e);
}
const io = (n, e) => {
  const t = jo((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const i = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (i === void 0) return !0;
  const r = n.doc.nodeAt(i);
  return !(t.node.type === (r == null ? void 0 : r.type) && Vi(n.doc, t.pos)) || !hf(t.node.attrs.type, r == null ? void 0 : r.attrs.type) || n.join(t.pos), !0;
}, ro = (n, e) => {
  const t = jo((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const i = n.doc.resolve(t.start).after(t.depth);
  if (i === void 0) return !0;
  const r = n.doc.nodeAt(i);
  return !(t.node.type === (r == null ? void 0 : r.type) && Vi(n.doc, i)) || !hf(t.node.attrs.type, r == null ? void 0 : r.attrs.type) || n.join(i), !0;
};
function fy(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const i = e.resolve(1), r = e.resolve(t.nodeSize - 1);
  return oe.between(i, r);
}
const hy = (n, e, t, i = {}) => ({ editor: r, tr: s, state: o, dispatch: a, chain: l, commands: d, can: u }) => {
  const { extensions: f, splittableMarks: h } = r.extensionManager, p = Lt(n, o.schema), m = Lt(e, o.schema), { selection: y, storedMarks: k } = o, { $from: w, $to: P } = y, z = w.blockRange(P), K = k || y.$to.parentOffset && y.$from.marks();
  if (!z) return !1;
  const pe = jo((nt) => rs(nt.type.name, f))(y), Oe = y.from === 0 && y.to === o.doc.content.size, G = o.doc.content.content, re = G.length === 1 ? G[0] : null, ue = Oe && re && rs(re.type.name, f) ? {
    node: re,
    pos: 0
  } : null, be = pe ?? ue, te = !!pe && z.depth >= 1 && z.depth - pe.depth <= 1, ae = !!ue;
  if ((te || ae) && be) {
    if (be.node.type === p)
      return Oe && ae ? l().command(({ tr: nt, dispatch: le }) => {
        const Fe = fy(nt);
        return Fe ? (nt.setSelection(Fe), le && le(nt), !0) : !1;
      }).liftListItem(m).run() : d.liftListItem(m);
    if (rs(be.node.type.name, f) && p.validContent(be.node.content)) return l().command(() => (s.setNodeMarkup(be.pos, p), !0)).command(() => io(s, p)).command(() => ro(s, p)).run();
    if (rs(be.node.type.name, f)) {
      var dt;
      const nt = (dt = be.node.firstChild) === null || dt === void 0 ? void 0 : dt.type;
      if (nt && nt !== m) {
        const le = ff(be.node, {
          listType: p,
          itemType: m,
          isListNode: (U) => rs(U.type.name, f)
        }), Fe = le ? N.from(le) : null;
        return !Fe || !p.validContent(Fe) ? !1 : l().command(() => {
          const { $anchor: U, $head: ye } = s.selection, qe = U.parent, Ft = ye.parent, un = U.parentOffset, fn = ye.parentOffset;
          let ke;
          try {
            ke = p.create(i, Fe);
          } catch {
            return !1;
          }
          if (s.replaceWith(be.pos, be.pos + be.node.nodeSize, ke), qe.inlineContent && Ft.inlineContent) {
            const Ae = td(ke, qe), xt = td(ke, Ft);
            if (Ae !== null && xt !== null) {
              const mt = be.pos + Ae + 2 + un, Zt = be.pos + xt + 2 + fn;
              s.setSelection(oe.create(s.doc, mt, Zt));
            }
          }
          return !0;
        }).command(() => io(s, p)).command(() => ro(s, p)).run();
      }
    }
  }
  return !t || !K || !a ? l().command(() => u().wrapInList(p, i) ? !0 : d.clearNodes()).wrapInList(p, i).command(() => io(s, p)).command(() => ro(s, p)).run() : l().command(() => {
    const nt = u().wrapInList(p, i), le = K.filter((Fe) => h.includes(Fe.type.name));
    return s.ensureMarks(le), nt ? !0 : d.clearNodes();
  }).wrapInList(p, i).command(() => io(s, p)).command(() => ro(s, p)).run();
}, py = (n, e = {}, t = {}) => ({ state: i, commands: r }) => {
  const { extendEmptyMarkRange: s = !1 } = t, o = gi(n, i.schema);
  return qa(i, o, e) ? r.unsetMark(o, { extendEmptyMarkRange: s }) : r.setMark(o, e);
}, my = (n, e, t = {}) => ({ state: i, commands: r }) => {
  const s = Lt(n, i.schema), o = Lt(e, i.schema), a = Ts(i, s, t);
  let l;
  return i.selection.$anchor.sameParent(i.selection.$head) && (l = i.selection.$anchor.parent.attrs), a ? r.setNode(o, l) : r.setNode(s, {
    ...l,
    ...t
  });
}, gy = (n, e = {}) => ({ state: t, commands: i }) => {
  const r = Lt(n, t.schema);
  return Ts(t, r, e) ? i.lift(r) : i.wrapIn(r, e);
}, by = () => ({ state: n, dispatch: e }) => {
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
}, yy = (n = {}) => ({ tr: e, dispatch: t, editor: i }) => {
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
}, vy = (n, e = {}) => ({ tr: t, state: i, dispatch: r }) => {
  const { extendEmptyMarkRange: s = !1 } = e, { selection: o } = t, a = gi(n, i.schema), { $from: l, empty: d, ranges: u } = o;
  if (!r) return !0;
  if (d && s) {
    var f;
    let { from: h, to: p } = o;
    const m = ul(l, a, (f = l.marks().find((y) => y.type === a)) === null || f === void 0 ? void 0 : f.attrs);
    m && (h = m.from, p = m.to), t.removeMark(h, p, a);
  } else u.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, ky = (n) => ({ tr: e, state: t, dispatch: i }) => {
  const { selection: r } = t;
  let s, o;
  return typeof n == "number" ? (s = n, o = n) : n && "from" in n && "to" in n ? (s = n.from, o = n.to) : (s = r.from, o = r.to), i && e.doc.nodesBetween(s, o, (a, l) => {
    if (a.isText) return;
    const d = { ...a.attrs };
    delete d.dir, e.setNodeMarkup(l, void 0, d);
  }), !0;
}, wy = (n, e = {}) => ({ tr: t, state: i, dispatch: r }) => {
  let s = null, o = null;
  const a = Vo(typeof n == "string" ? n : n.name, i.schema);
  if (!a) return !1;
  a === "node" && (s = Lt(n, i.schema)), a === "mark" && (o = gi(n, i.schema));
  let l = !1;
  return t.selection.ranges.forEach((d) => {
    const u = d.$from.pos, f = d.$to.pos;
    let h, p, m, y;
    t.selection.empty ? i.doc.nodesBetween(u, f, (k, w) => {
      s && s === k.type && (l = !0, m = Math.max(w, u), y = Math.min(w + k.nodeSize, f), h = w, p = k);
    }) : i.doc.nodesBetween(u, f, (k, w) => {
      w < u && s && s === k.type && (l = !0, m = Math.max(w, u), y = Math.min(w + k.nodeSize, f), h = w, p = k), w >= u && w <= f && (s && s === k.type && (l = !0, r && t.setNodeMarkup(w, void 0, {
        ...k.attrs,
        ...e
      })), o && k.marks.length && k.marks.forEach((P) => {
        if (o === P.type && (l = !0, r)) {
          const z = Math.max(w, u), K = Math.min(w + k.nodeSize, f);
          t.addMark(z, K, o.create({
            ...P.attrs,
            ...e
          }));
        }
      }));
    }), p && (h !== void 0 && r && t.setNodeMarkup(h, void 0, {
      ...p.attrs,
      ...e
    }), o && p.marks.length && p.marks.forEach((k) => {
      o === k.type && r && t.addMark(m, y, o.create({
        ...k.attrs,
        ...e
      }));
    }));
  }), l;
}, Tr = new Yn("__tiptap_decorations__"), xy = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Tr, {
  type: "force",
  name: n
}), !0), Sy = (n, e = {}) => ({ state: t, dispatch: i }) => {
  const r = Lt(n, t.schema);
  return Ap(r, e)(t, i);
}, Cy = (n, e = {}) => ({ state: t, dispatch: i }) => {
  const r = Lt(n, t.schema);
  return Dp(r, e)(t, i);
};
var My = /* @__PURE__ */ bp({
  blur: () => Vg,
  clearContent: () => jg,
  clearNodes: () => Wg,
  command: () => Ug,
  createParagraphNear: () => qg,
  cut: () => Kg,
  deleteCurrentNode: () => Hg,
  deleteNode: () => Jg,
  deleteRange: () => $g,
  deleteSelection: () => Xg,
  enter: () => Qg,
  exitCode: () => Zg,
  extendMarkRange: () => eb,
  first: () => tb,
  focus: () => ib,
  forEach: () => rb,
  insertContent: () => sb,
  insertContentAt: () => ob,
  insertDefaultBlock: () => ab,
  joinBackward: () => db,
  joinDown: () => cb,
  joinForward: () => ub,
  joinItemBackward: () => fb,
  joinItemForward: () => hb,
  joinTextblockBackward: () => pb,
  joinTextblockForward: () => mb,
  joinUp: () => lb,
  keyboardShortcut: () => bb,
  lift: () => yb,
  liftEmptyBlock: () => vb,
  liftListItem: () => kb,
  newlineInCode: () => wb,
  resetAttributes: () => xb,
  scrollIntoView: () => Sb,
  selectAll: () => Cb,
  selectNodeBackward: () => Mb,
  selectNodeForward: () => Eb,
  selectParentNode: () => Nb,
  selectTextblockEnd: () => Tb,
  selectTextblockStart: () => Ob,
  setContent: () => Ab,
  setMark: () => ey,
  setMeta: () => ty,
  setNode: () => ny,
  setNodeSelection: () => iy,
  setTextDirection: () => ry,
  setTextSelection: () => sy,
  sinkListItem: () => oy,
  splitBlock: () => ay,
  splitListItem: () => ly,
  toggleList: () => hy,
  toggleMark: () => py,
  toggleNode: () => my,
  toggleWrap: () => gy,
  undoInputRule: () => by,
  unsetAllMarks: () => yy,
  unsetMark: () => vy,
  unsetTextDirection: () => ky,
  updateAttributes: () => wy,
  updateDecorations: () => xy,
  wrapIn: () => Sy,
  wrapInList: () => Cy
});
const Or = /* @__PURE__ */ new WeakMap();
function Ey(n, e) {
  var t;
  Or.set(n, ((t = Or.get(n)) !== null && t !== void 0 ? t : 0) + 1);
  try {
    return e();
  } finally {
    var i;
    const r = ((i = Or.get(n)) !== null && i !== void 0 ? i : 1) - 1;
    r > 0 ? Or.set(n, r) : Or.delete(n);
  }
}
function Ny(n) {
  return Or.has(n);
}
var Ty = class {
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
const pf = typeof process < "u" && process.env.NODE_ENV !== "production";
function Oy(n) {
  return n.kind === "widget";
}
function mf(n, e) {
  const t = [], i = /* @__PURE__ */ new Set();
  for (const r of n)
    r.kind === "widget" && Oy(r) && i.add(r.key), t.push(r.toPMDecoration(e));
  return {
    decorations: t,
    widgetKeys: i
  };
}
function Ay(n, e, t) {
  const { decorations: i, widgetKeys: r } = mf(e, t);
  return {
    set: ct.create(n, i),
    widgetKeys: r
  };
}
function gf({ position: n, from: e, to: t, docSize: i }) {
  return n < e ? !1 : n < t ? !0 : n === t && t === i;
}
function Dy({ decorations: n, from: e, to: t, docSize: i, extensionName: r, warnedExtensions: s }) {
  return n.filter((o) => gf({
    position: o.anchor,
    from: e,
    to: t,
    docSize: i
  }) ? !0 : (o.anchor === t || s.has(r) || (s.add(r), console.warn(`[tiptap warn]: Extension "${r}" returned a decoration outside the requested range [${e}, ${t}). It was ignored.`)), !1));
}
function bf(n) {
  var e;
  const t = (e = n.spec) === null || e === void 0 ? void 0 : e.key;
  return typeof t == "string" ? t : void 0;
}
function _y(n) {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  for (const o of n.find()) {
    var i, r, s;
    const a = bf(o);
    if (!a) continue;
    const l = (i = o.spec.extensionName) !== null && i !== void 0 ? i : "unknown", d = (r = e.get(a)) !== null && r !== void 0 ? r : /* @__PURE__ */ new Set();
    d.add(l), e.set(a, d), t.set(a, ((s = t.get(a)) !== null && s !== void 0 ? s : 0) + 1);
  }
  return Array.from(e, ([o, a]) => ({
    key: o,
    extensions: a
  })).filter(({ key: o }) => {
    var a;
    return ((a = t.get(o)) !== null && a !== void 0 ? a : 0) > 1;
  });
}
function yf(n) {
  return n.jsonID === "attr";
}
function Iy(n) {
  let e = !1;
  if (n.getMap().forEach(() => {
    e = !0;
  }), e || yf(n)) return !0;
  const t = n;
  return typeof t.from == "number" && typeof t.to == "number";
}
function Ry(n, e) {
  let t = null, i = 0, r = 0;
  for (let s = 0; s < n.childCount && !(r > e.to); s += 1) {
    const o = r + n.child(s).nodeSize;
    o >= e.from && (t === null && (t = r), i = o), r = o;
  }
  return t === null ? null : {
    from: t,
    to: i
  };
}
function Py(n, e) {
  if (n.steps.some((s) => !Iy(s))) return { type: "full" };
  const t = af(n).map(({ newRange: s }) => s);
  n.steps.forEach((s, o) => {
    if (!yf(s)) return;
    const a = n.mapping.slice(o);
    t.push({
      from: a.map(s.pos, -1),
      to: a.map(s.pos + 1)
    });
  });
  const i = [];
  for (const s of t) {
    const o = Ry(e, s);
    o && i.push(o);
  }
  i.sort((s, o) => s.from - o.from);
  const r = [];
  for (const s of i) {
    const o = r[r.length - 1];
    o && s.from <= o.to ? o.to = Math.max(o.to, s.to) : r.push({ ...s });
  }
  return {
    type: "ranges",
    ranges: r
  };
}
function vf(n, e, t, i) {
  return n.map(e, t, { onRemove: (r) => {
    const s = r == null ? void 0 : r.key;
    typeof s == "string" && i.delete(s);
  } });
}
function zy(n, e, t) {
  var i, r;
  const s = (i = e.decorationSetsByExtension[n]) !== null && i !== void 0 ? i : ct.empty, o = new Set((r = e.widgetKeysByExtension[n]) !== null && r !== void 0 ? r : []);
  return {
    set: vf(s, t.mapping, t.doc, o),
    widgetKeys: o
  };
}
function id(n, e) {
  const t = Object.values(e).flatMap((i) => i.find());
  return ct.create(n, t);
}
function rd(n) {
  const e = /* @__PURE__ */ new Set();
  for (const t of Object.values(n)) for (const i of t) e.add(i);
  return e;
}
function By(n, e) {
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
function Ly(n, e, t) {
  return t ? !0 : n.update === "manual" ? !1 : n.shouldUpdate ? n.shouldUpdate(e) : e.tr.docChanged;
}
const Fy = /* @__PURE__ */ new Set();
var Vy = class {
  constructor(n) {
    this.warnedWidgetKeys = /* @__PURE__ */ new Set(), this.warnedOutOfRangeExtensions = /* @__PURE__ */ new Set(), this.handleBeforeTransaction = ({ nextState: e }) => {
      const t = Tr.getState(e);
      t && this.warnDuplicateWidgetKeys(t);
    }, this.editor = n.editor, this.entries = this.resolveEntries(n.entries), this.entries.forEach(({ name: e, spec: t }) => By(e, t)), this.plugin = this.entries.length > 0 ? this.createPlugin() : null, this.editor.on("beforeTransaction", this.handleBeforeTransaction);
  }
  destroy() {
    this.editor.off("beforeTransaction", this.handleBeforeTransaction);
  }
  /**
  * Returns the set of live widget keys from all decoration extensions.
  * @returns A readonly set of widget keys
  */
  liveWidgetKeys() {
    var n, e;
    return (n = (e = Tr.getState(this.editor.state)) === null || e === void 0 ? void 0 : e.widgetKeys) !== null && n !== void 0 ? n : Fy;
  }
  /**
  * The mounted editor view, or `null` when destroyed. Decoration callbacks
  * must never receive the placeholder view `editor.view` falls back to.
  * @returns The mounted editor view, or `null`
  */
  get mountedView() {
    return this.editor.isDestroyed ? null : this.editor.view;
  }
  /**
  * Resolves decoration entries by calling the addDecorations function for each extension entry.
  * @param entries The decoration manager entries to resolve
  * @returns An array of resolved decoration entries
  */
  resolveEntries(n) {
    const e = [];
    for (const { name: t, addDecorations: i } of n) {
      const r = i();
      r && e.push({
        name: t,
        spec: r
      });
    }
    return e;
  }
  /**
  * Creates the ProseMirror plugin for managing decorations.
  * @returns A ProseMirror plugin with state management
  */
  createPlugin() {
    const { editor: n, entries: e } = this;
    return new En({
      key: Tr,
      state: {
        init: (t, i) => {
          const r = {}, s = {};
          for (const { name: a, spec: l } of e) {
            const { set: d, widgetKeys: u } = this.buildFullSet(a, l, i);
            r[a] = d, s[a] = u;
          }
          const o = {
            decorationSetsByExtension: r,
            widgetKeysByExtension: s,
            mergedDecorationSet: this.buildMergedSet(i.doc, r),
            widgetKeys: rd(s)
          };
          return this.warnDuplicateWidgetKeys(o), o;
        },
        apply: (t, i, r, s) => {
          const o = t.getMeta(Tr), a = (o == null ? void 0 : o.type) === "force" && !o.name, l = (o == null ? void 0 : o.type) === "force" ? o.name : void 0, d = {}, u = {}, f = /* @__PURE__ */ new Set();
          return Ey(n, () => {
            for (const { name: h, spec: p } of e) {
              const m = a || l === h;
              if (Ly(p, {
                editor: n,
                tr: t,
                oldState: r,
                newState: s
              }, m))
                if (p.update === "changedRanges" && t.docChanged && !m) {
                  const y = this.applyChangedRangesRecompute(h, p, i, t, s);
                  d[h] = y.set, u[h] = y.widgetKeys, f.add(h);
                } else {
                  const { set: y, widgetKeys: k } = this.buildFullSet(h, p, s);
                  d[h] = y, u[h] = k, f.add(h);
                }
              else {
                const y = zy(h, i, t);
                d[h] = y.set, u[h] = y.widgetKeys;
              }
            }
          }), f.size === 0 && !t.docChanged ? i : {
            decorationSetsByExtension: d,
            widgetKeysByExtension: u,
            mergedDecorationSet: this.mergeAfterApply({
              entries: e,
              previous: i,
              tr: t,
              decorationSetsByExtension: d,
              recomputedNames: f
            }),
            widgetKeys: rd(u)
          };
        }
      },
      props: { decorations(t) {
        var i, r;
        return (i = (r = Tr.getState(t)) === null || r === void 0 ? void 0 : r.mergedDecorationSet) !== null && i !== void 0 ? i : ct.empty;
      } }
    });
  }
  /**
  * Applies changed ranges recomputation to a decoration set, dropping stale decorations and rebuilding only the touched blocks.
  * @param name The name of the decoration extension
  * @param spec The decoration spec
  * @param previous The previous decoration manager state
  * @param tr The transaction to apply
  * @param newState The new editor state
  * @returns The updated decoration set and widget keys
  */
  applyChangedRangesRecompute(n, e, t, i, r) {
    const s = Py(i, r.doc);
    return s.type === "full" ? this.buildFullSet(n, e, r) : this.rebuildRanges(n, e, t, i, r, s.ranges);
  }
  /**
  * Rebuilds decorations for the changed block ranges: maps the previous set
  * forward, then for each range removes stale decorations, calls
  * `createInRange`, and adds the new ones while syncing widget keys.
  * @param name The extension name.
  * @param spec The decoration spec.
  * @param previous The previous decoration manager state.
  * @param tr The transaction to apply.
  * @param newState The new editor state.
  * @param ranges The block ranges to rebuild.
  * @returns The updated decoration set and widget keys.
  */
  rebuildRanges(n, e, t, i, r, s) {
    var o, a;
    const l = (o = t.decorationSetsByExtension[n]) !== null && o !== void 0 ? o : ct.empty, d = new Set((a = t.widgetKeysByExtension[n]) !== null && a !== void 0 ? a : []);
    let u = vf(l, i.mapping, i.doc, d);
    const f = r.doc.content.size;
    for (const { from: h, to: p } of s) {
      const m = u.find(h, p).filter((w) => gf({
        position: w.from,
        from: h,
        to: p,
        docSize: f
      }));
      for (const w of m) {
        const P = bf(w);
        P && d.delete(P);
      }
      u = u.remove(m);
      const { decorations: y, widgetKeys: k } = mf(Dy({
        decorations: this.runCreate(n, "createInRange", () => e.createInRange({
          editor: this.editor,
          state: r,
          view: this.mountedView,
          from: h,
          to: p
        })),
        from: h,
        to: p,
        docSize: f,
        extensionName: n,
        warnedExtensions: this.warnedOutOfRangeExtensions
      }), n);
      u = u.add(r.doc, y);
      for (const w of k) d.add(w);
    }
    return {
      set: u,
      widgetKeys: d
    };
  }
  /**
  * Builds a full decoration set for the entire document.
  * @param name The name of the decoration extension
  * @param spec The decoration spec
  * @param state The editor state
  * @returns The decoration set and widget keys
  */
  buildFullSet(n, e, t) {
    const i = this.runCreate(n, "create", () => e.create({
      editor: this.editor,
      state: t,
      view: this.mountedView
    }));
    return Ay(t.doc, i, n);
  }
  /**
  * Runs a decoration callback and swallows anything it throws. These run inside
  * `state.apply`, where an uncaught error would abort the whole transaction.
  * @param name The extension name.
  * @param method The callback name, used in the error message.
  * @param create The callback to run.
  * @returns The decorations, or an empty array if the callback threw.
  */
  runCreate(n, e, t) {
    try {
      return t();
    } catch (i) {
      return console.error(`[tiptap error]: Extension "${n}" threw in \`addDecorations().${e}()\`. Its decorations were dropped for this update.`, i), [];
    }
  }
  warnDuplicateWidgetKeys(n) {
    if (!pf) return;
    if (n.widgetKeys.size === 0) {
      this.warnedWidgetKeys.clear();
      return;
    }
    const e = _y(n.mergedDecorationSet), t = new Set(e.map(({ key: i }) => i));
    for (const { key: i, extensions: r } of e) {
      if (this.warnedWidgetKeys.has(i)) continue;
      const s = Array.from(r).map((o) => `"${o}"`).join(", ");
      console.warn(`[tiptap warn]: Duplicate widget decoration key "${i}" in extension${r.size === 1 ? "" : "s"} ${s}. Widget decoration keys must be globally unique, otherwise ProseMirror misplaces the widget DOM. Use a stable, unique key (e.g. \`comment-\${id}\`).`);
    }
    this.warnedWidgetKeys = t;
  }
  /**
  * Builds the merged DecorationSet during init. Skips the merge for a
  * single extension since its per-extension set is already correct.
  * @param doc The document to build the merged set for.
  * @param decorationSetsByExtension The per-extension decoration sets.
  * @returns The merged decoration set.
  */
  buildMergedSet(n, e) {
    const t = Object.keys(e);
    return t.length === 1 ? e[t[0]] : id(n, e);
  }
  /**
  * Computes the merged DecorationSet after apply. Single extension skips the
  * merge; nothing recomputed maps the previous merged set forward; otherwise
  * the merge is rebuilt from the per-extension sets.
  */
  mergeAfterApply({ entries: n, previous: e, tr: t, decorationSetsByExtension: i, recomputedNames: r }) {
    return n.length === 1 ? i[n[0].name] : r.size === 0 ? e.mergedDecorationSet.map(t.mapping, t.doc) : id(t.doc, i);
  }
};
function l1(n, e) {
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
function jy(n, e, t) {
  const i = document.querySelector("style[data-tiptap-style]");
  if (i !== null) return i;
  const r = document.createElement("style");
  return e && r.setAttribute("nonce", e), r.setAttribute("data-tiptap-style", ""), r.innerHTML = n, document.getElementsByTagName("head")[0].appendChild(r), r;
}
function Wy(n) {
  return typeof n == "number";
}
function Uy(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function so(n) {
  return Uy(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function c1(n) {
  return typeof n == "string" && n.trim().length > 0 && !/[;{}]/.test(n);
}
function qy(n, e) {
  return n.replace(/^[ \t]*/, (t) => {
    let r = 0;
    for (const s of t) r += s === "	" ? 4 - r % 4 : 1;
    return " ".repeat(Math.max(0, r - e));
  });
}
function Ky(n, e) {
  const t = `text
${n}
`, i = e(t)[0];
  return ((i == null ? void 0 : i.type) === "paragraph" || (i == null ? void 0 : i.type) === "text") && i.raw === t;
}
function Hy(n, e, t) {
  var i;
  const r = e.split(`
`), s = (i = t.isParagraphContinuation) !== null && i !== void 0 ? i : ((a) => Ky(a, t.blockTokens));
  let o = 0;
  for (const a of r) {
    if (!a.trim() || !s(a)) break;
    o += 1;
  }
  return {
    mainContent: [n, ...r.slice(0, o).map((a) => a.trimStart())].join(`
`),
    nestedContent: r.slice(o).join(`
`)
  };
}
function d1(n, e, t) {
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
    const y = [m];
    for (o += 1; o < i.length; ) {
      var l;
      const z = i[o];
      if (z.trim() === "") {
        var d;
        const K = i.slice(o + 1).findIndex((pe) => pe.trim() !== "");
        if (K === -1) break;
        if ((((d = i[o + 1 + K].match(/^(\s*)/)) === null || d === void 0 || (d = d[1]) === null || d === void 0 ? void 0 : d.length) || 0) > p) {
          y.push(z), s = `${s}${z}
`, o += 1;
          continue;
        } else break;
      }
      if ((((l = z.match(/^(\s*)/)) === null || l === void 0 || (l = l[1]) === null || l === void 0 ? void 0 : l.length) || 0) > p)
        y.push(z), s = `${s}${z}
`, o += 1;
      else break;
    }
    let k;
    const w = y.slice(1);
    if (w.length > 0) {
      const z = Hy(m, w.map((pe) => qy(pe, p + a)).join(`
`), t);
      h.mainContent = z.mainContent;
      const K = z.nestedContent;
      K.trim() && (e.customNestedParser ? k = e.customNestedParser(K) : k = t.blockTokens(K));
    }
    const P = e.createToken(h, k);
    r.push(P);
  }
  if (r.length !== 0)
    return {
      items: r,
      raw: s.slice(0, n.length)
    };
}
const sd = 4;
function od(n) {
  let e = 0;
  for (const t of n) e = t === "	" ? e + sd - e % sd : e + 1;
  return e;
}
function u1(n, e, t, i, r) {
  if (!n || !Array.isArray(n.content)) return "";
  const s = typeof t == "function" ? t(i) : t, [o, ...a] = n.content, l = e.renderChildren([o]);
  let d = `${s}${r != null && r.indentMainContent ? l.split(`
`).map((u, f) => f === 0 ? u : e.indent(u)).join(`
`) : l}`;
  return a && a.length > 0 && a.forEach((u, f) => {
    var h, p;
    const m = (h = (p = e.renderChild) === null || p === void 0 ? void 0 : p.call(e, u, f + 1)) !== null && h !== void 0 ? h : e.renderChildren([u]);
    if (m != null) {
      const y = (w) => {
        if (!(r != null && r.alignNestedToPrefix)) return e.indent(w);
        const P = e.indent(""), z = od(s);
        return (od(P) >= z ? P : " ".repeat(z)) + w;
      }, k = m.split(`
`).map((w) => y(w || "")).join(`
`);
      d += u.type === "paragraph" ? `

${k}` : `
${k}`;
    }
  }), d;
}
function kf(n, e) {
  const t = { ...n };
  return so(n) && so(e) && Object.keys(e).forEach((i) => {
    so(e[i]) && so(n[i]) ? t[i] = kf(n[i], e[i]) : t[i] = e[i];
  }), t;
}
function Jy(n, e, t = {}) {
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
      const p = n.type.create({
        ...n.attrs,
        ...t
      });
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
const $y = (n, e) => {
  if (dl(e)) return e.exec(n);
  const t = e(n);
  if (!t) return null;
  const i = [t.text];
  return i.index = t.index, i.input = n, i.data = t.data, t.replaceWith && (t.text.includes(t.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), i.push(t.replaceWith)), i;
};
function Yy(n) {
  const { editor: e, from: t, to: i, text: r, insertText: s } = n;
  if (!s) return {
    inputTransaction: null,
    tr: e.view.state.tr
  };
  const o = e.view.state.tr.insertText(r, t, i);
  return {
    inputTransaction: o,
    tr: ui.create({
      doc: o.doc,
      selection: o.selection,
      storedMarks: o.storedMarks
    }).tr
  };
}
function Gy(n) {
  const { editor: e, from: t, to: i, text: r, rule: s, match: o, plugin: a, insertText: l } = n, { view: d } = e, { inputTransaction: u, tr: f } = Yy({
    editor: e,
    from: t,
    to: i,
    text: r,
    insertText: l
  }), h = u ? t + r.length : i, p = Fo({
    state: d.state,
    transaction: f
  }), m = {
    from: t - (o[0].length - r.length),
    to: h
  }, { commands: y, chain: k, can: w } = new Dr({
    editor: e,
    state: p
  });
  return s.handler({
    state: p,
    range: m,
    match: o,
    commands: y,
    chain: k,
    can: w
  }) === null || !f.steps.length ? !1 : (u && (d.dispatch(u), !d.state.doc.eq(u.doc)) || (Wi(f), f.setMeta("inputRule", !0), s.undoable && f.setMeta(a, {
    transform: f,
    from: t,
    to: h,
    text: r
  }), d.dispatch(f)), !0);
}
function Xy(n, e, t) {
  const i = e[0].length - t.length;
  if (i <= 0) return !0;
  const r = n.parentOffset - i;
  return r >= 0 && n.parent.textBetween(r, n.parentOffset) === e[0].slice(0, i);
}
function oo(n) {
  var e;
  const { editor: t, from: i, to: r, text: s, rules: o, plugin: a, insertText: l } = n, { view: d } = t;
  if (d.composing) return !1;
  const u = d.state.doc.resolve(i);
  if (u.parent.type.spec.code || !((e = u.nodeBefore || u.nodeAfter) === null || e === void 0) && e.marks.find((h) => h.type.spec.code)) return !1;
  const f = Jb(u) + s;
  for (const h of o) {
    const p = $y(f, h.find);
    if (!(!p || !Xy(u, p, s)) && Gy({
      editor: t,
      from: i,
      to: r,
      text: s,
      rule: h,
      match: p,
      plugin: a,
      insertText: l
    }))
      return !0;
  }
  return !1;
}
function Qy(n) {
  const { editor: e, rules: t } = n, i = new En({
    state: {
      init() {
        return null;
      },
      apply(r, s, o) {
        const a = r.getMeta(i);
        if (a) return a;
        const l = r.getMeta("applyInputRules");
        return l && setTimeout(() => {
          let { text: d } = l;
          typeof d == "string" ? d = d : d = hl(N.from(d), o.schema);
          const { from: u } = l, f = u + d.length;
          oo({
            editor: e,
            from: u,
            to: f,
            text: d,
            rules: t,
            plugin: i
          });
        }), r.selectionSet || r.docChanged ? null : s;
      }
    },
    props: {
      handleTextInput(r, s, o, a) {
        return oo({
          editor: e,
          from: s,
          to: o,
          text: a,
          rules: t,
          plugin: i,
          insertText: !0
        });
      },
      handleDOMEvents: { compositionend: (r) => (setTimeout(() => {
        const { $cursor: s } = r.state.selection;
        s && oo({
          editor: e,
          from: s.pos,
          to: s.pos,
          text: "",
          rules: t,
          plugin: i
        });
      }), !1) },
      handleKeyDown(r, s) {
        if (s.key !== "Enter") return !1;
        const { $cursor: o } = r.state.selection;
        return o ? oo({
          editor: e,
          from: o.pos,
          to: o.pos,
          text: `
`,
          rules: t,
          plugin: i
        }) : !1;
      }
    },
    isInputRules: !0
  });
  return i;
}
var bl = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Le($(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Le($(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => kf(this.options, n)
    });
    return e.name = this.name, e.parent = this.parent, this.child = null, e;
  }
  extend(n = {}) {
    const e = new this.constructor({
      ...this.config,
      ...n
    });
    return e.parent = this, this.child = e, e.name = "name" in n ? n.name : e.parent.name, e;
  }
}, Zy = class wf extends bl {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new wf(t);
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
}, ev = class {
  constructor(n) {
    this.find = n.find, this.handler = n.handler;
  }
};
const tv = (n, e, t) => {
  if (dl(e)) return [...n.matchAll(e)];
  const i = e(n, t);
  return i ? i.map((r) => {
    const s = [r.text];
    return s.index = r.index, s.input = n, s.data = r.data, r.replaceWith && (r.text.includes(r.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), s.push(r.replaceWith)), s;
  }) : [];
};
function nv(n) {
  const { editor: e, state: t, from: i, to: r, rule: s, pasteEvent: o, dropEvent: a } = n, { commands: l, chain: d, can: u } = new Dr({
    editor: e,
    state: t
  }), f = [];
  return t.doc.nodesBetween(i, r, (h, p) => {
    var m, y, k, w;
    if (!((m = h.type) === null || m === void 0 || (m = m.spec) === null || m === void 0) && m.code || !(h.isText || h.isTextblock || h.isInline)) return;
    const P = (y = (k = (w = h.content) === null || w === void 0 ? void 0 : w.size) !== null && k !== void 0 ? k : h.nodeSize) !== null && y !== void 0 ? y : 0, z = Math.max(i, p), K = Math.min(r, p + P);
    if (z >= K) return;
    const pe = h.isText ? h.text || "" : h.textBetween(z - p, K - p, void 0, "￼");
    tv(pe, s.find, o).forEach((Oe) => {
      if (Oe.index === void 0) return;
      const G = z + Oe.index + 1, re = G + Oe[0].length, ue = {
        from: t.tr.mapping.map(G),
        to: t.tr.mapping.map(re)
      }, be = s.handler({
        state: t,
        range: ue,
        match: Oe,
        commands: l,
        chain: d,
        can: u,
        pasteEvent: o,
        dropEvent: a
      });
      f.push(be);
    });
  }), f.every((h) => h !== null);
}
let Mr = null;
const iv = (n) => {
  var e;
  const t = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
  return (e = t.clipboardData) === null || e === void 0 || e.setData("text/html", n), t;
};
function rv(n) {
  const { editor: e, rules: t } = n;
  let i = null, r = !1, s = !1, o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, a;
  try {
    a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    a = null;
  }
  const l = ({ state: d, from: u, to: f, rule: h, pasteEvt: p }) => {
    const m = d.tr, y = Fo({
      state: d,
      transaction: m
    });
    if (!(!nv({
      editor: e,
      state: y,
      from: Math.max(u - 1, 0),
      to: f.b - 1,
      rule: h,
      pasteEvent: p,
      dropEvent: a
    }) || !m.steps.length)) {
      try {
        a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        a = null;
      }
      return o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, m;
    }
  };
  return e.on("destroy", () => {
    Mr === e && (Mr = null);
  }), t.map((d) => new En({
    view(u) {
      const f = (p) => {
        var m;
        i = !((m = u.dom.parentElement) === null || m === void 0) && m.contains(p.target) ? u.dom.parentElement : null, i && (Mr = e);
      }, h = () => {
        Mr && (Mr = null);
      };
      return window.addEventListener("dragstart", f), window.addEventListener("dragend", h), { destroy() {
        window.removeEventListener("dragstart", f), window.removeEventListener("dragend", h);
      } };
    },
    props: { handleDOMEvents: {
      drop: (u, f) => {
        if (s = i === u.dom.parentElement, a = f, !s) {
          const h = Mr;
          h != null && h.isEditable && setTimeout(() => {
            if (h.isDestroyed) return;
            const p = h.state.selection;
            p && h.commands.deleteRange({
              from: p.from,
              to: p.to
            });
          }, 10);
        }
        return !1;
      },
      paste: (u, f) => {
        var h;
        const p = (h = f.clipboardData) === null || h === void 0 ? void 0 : h.getData("text/html");
        return o = f, r = !!(p != null && p.includes("data-pm-slice")), !1;
      }
    } },
    appendTransaction: (u, f, h) => {
      const p = u[0], m = p.getMeta("uiEvent") === "paste" && !r, y = p.getMeta("uiEvent") === "drop" && !s, k = p.getMeta("applyPasteRules"), w = !!k;
      if (!m && !y && !w) return;
      if (w) {
        let { text: K } = k;
        typeof K == "string" ? K = K : K = hl(N.from(K), h.schema);
        const { from: pe } = k, Oe = pe + K.length, G = iv(K);
        return l({
          rule: d,
          state: h,
          from: pe,
          to: { b: Oe },
          pasteEvt: G
        });
      }
      const P = f.doc.content.findDiffStart(h.doc.content), z = f.doc.content.findDiffEnd(h.doc.content);
      if (!(!Wy(P) || !z || P === z.b))
        return l({
          rule: d,
          state: h,
          from: P,
          to: z,
          pasteEvt: o
        });
    }
  }));
}
var Uo = class {
  constructor(n, e) {
    this.splittableMarks = [], this.nonClearableMarks = [], this.decorationManager = null, this.editor = e, this.baseExtensions = n, this.extensions = rf(n), this.hasSchemaSpec = e.options.schemaSpec !== void 0, this.schema = jb(this.extensions, e, e.options.schemaSpec), this.setupExtensions();
  }
  /**
  * Get all commands from the extensions.
  * @returns An object with all commands where the key is the command name and the value is the command function
  */
  get commands() {
    return this.extensions.reduce((n, e) => {
      const t = $(e, "addCommands", {
        name: e.name,
        options: e.options,
        storage: this.editor.extensionStorage[e.name],
        editor: this.editor,
        type: Cr(e.name, this.schema)
      });
      return t ? {
        ...n,
        ...t()
      } : n;
    }, {});
  }
  /**
  * Get all registered Prosemirror plugins from the extensions.
  * @returns An array of Prosemirror plugins
  */
  get plugins() {
    const { editor: n } = this, e = ys([...this.extensions].reverse()).flatMap((i) => {
      const r = {
        name: i.name,
        options: i.options,
        storage: this.editor.extensionStorage[i.name],
        editor: n,
        type: Cr(i.name, this.schema)
      }, s = [], o = $(i, "addKeyboardShortcuts", r);
      let a = {};
      if (i.type === "mark" && $(i, "exitable", r) && (a.ArrowRight = () => Zy.handleExit({
        editor: n,
        mark: i
      })), o) {
        const h = Object.fromEntries(Object.entries(o()).map(([p, m]) => [p, () => m({ editor: n })]));
        a = {
          ...a,
          ...h
        };
      }
      const l = Og(a);
      s.push(l);
      const d = $(i, "addInputRules", r);
      if (Zc(i, n.options.enableInputRules) && d) {
        const h = d();
        if (h && h.length) {
          const p = Qy({
            editor: n,
            rules: h
          }), m = Array.isArray(p) ? p : [p];
          s.push(...m);
        }
      }
      const u = $(i, "addPasteRules", r);
      if (Zc(i, n.options.enablePasteRules) && u) {
        const h = u();
        if (h && h.length) {
          const p = rv({
            editor: n,
            rules: h
          });
          s.push(...p);
        }
      }
      const f = $(i, "addProseMirrorPlugins", r);
      if (f) {
        const h = f();
        s.push(...h);
      }
      return s;
    }), t = this.createDecorationPlugin();
    return t && e.push(t), e;
  }
  /**
  * Aggregates decorations from extensions into a single plugin, or returns null
  * if none exist. Destroys the previous manager to avoid orphaned listeners.
  * @returns A ProseMirror plugin or `null`
  * @example
  * const plugin = editor.extensionManager.createDecorationPlugin()
  */
  createDecorationPlugin() {
    var n;
    const { editor: e } = this;
    (n = this.decorationManager) === null || n === void 0 || n.destroy();
    const t = [];
    return this.extensions.forEach((i) => {
      const r = $(i, "addDecorations", {
        name: i.name,
        options: i.options,
        storage: this.editor.extensionStorage[i.name],
        editor: e,
        type: Cr(i.name, this.schema)
      });
      r && t.push({
        name: i.name,
        addDecorations: r
      });
    }), this.decorationManager = new Vy({
      editor: e,
      entries: t
    }), this.decorationManager.plugin;
  }
  /**
  * Get all attributes from the extensions.
  * @returns An array of attributes
  */
  get attributes() {
    const n = pl(this.extensions);
    return this.hasSchemaSpec ? tf(n, this.schema) : n;
  }
  /**
  * Get all node views from the extensions.
  * @returns An object with all node views where the key is the node name and the value is the node view function
  */
  get nodeViews() {
    const { editor: n } = this, { nodeExtensions: e } = Br(this.extensions);
    return Object.fromEntries(e.filter((t) => !!$(t, "addNodeView")).map((t) => {
      const i = this.attributes.filter((a) => a.type === t.name), r = $(t, "addNodeView", {
        name: t.name,
        options: t.options,
        storage: this.editor.extensionStorage[t.name],
        editor: n,
        type: Lt(t.name, this.schema)
      });
      if (!r) return [];
      const s = r();
      if (!s) return [];
      const o = (a, l, d, u, f) => {
        const h = Ao(a, i);
        return s({
          node: a,
          view: l,
          getPos: d,
          decorations: u,
          innerDecorations: f,
          editor: n,
          extension: t,
          HTMLAttributes: h
        });
      };
      return [t.name, o];
    }));
  }
  /**
  * Get the composed dispatchTransaction function from all extensions.
  * @param baseDispatch The base dispatch function (e.g. from the editor or user props)
  * @returns A composed dispatch function
  */
  dispatchTransaction(n) {
    const { editor: e } = this;
    return ys([...this.extensions].reverse()).reduceRight((t, i) => {
      const r = {
        name: i.name,
        options: i.options,
        storage: this.editor.extensionStorage[i.name],
        editor: e,
        type: Cr(i.name, this.schema)
      }, s = $(i, "dispatchTransaction", r);
      return s ? (o) => {
        s.call(r, {
          transaction: o,
          next: t
        });
      } : t;
    }, n);
  }
  /**
  * Get the composed transformPastedHTML function from all extensions.
  * @param baseTransform The base transform function (e.g. from the editor props)
  * @returns A composed transform function that chains all extension transforms
  */
  transformPastedHTML(n) {
    const { editor: e } = this;
    return ys([...this.extensions]).reduce((t, i) => {
      const r = {
        name: i.name,
        options: i.options,
        storage: this.editor.extensionStorage[i.name],
        editor: e,
        type: Cr(i.name, this.schema)
      }, s = $(i, "transformPastedHTML", r);
      return s ? (o, a) => {
        const l = t(o, a);
        return s.call(r, l);
      } : t;
    }, n || ((t) => t));
  }
  get markViews() {
    const { editor: n } = this, { markExtensions: e } = Br(this.extensions);
    return Object.fromEntries(e.filter((t) => !!$(t, "addMarkView")).map((t) => {
      const i = this.attributes.filter((o) => o.type === t.name), r = $(t, "addMarkView", {
        name: t.name,
        options: t.options,
        storage: this.editor.extensionStorage[t.name],
        editor: n,
        type: gi(t.name, this.schema)
      });
      if (!r) return [];
      const s = (o, a, l) => {
        const d = Ao(o, i);
        return r()({
          mark: o,
          view: a,
          inline: l,
          editor: n,
          extension: t,
          HTMLAttributes: d,
          updateAttributes: (u) => {
            Jy(o, n, u);
          }
        });
      };
      return [t.name, s];
    }));
  }
  /**
  * Destroy the extension manager and clean up all extension references
  * to prevent memory leaks through parent/child extension chains.
  *
  * Walks each extension's full parent chain and nulls every forward
  * `parent.child → current` link where the parent still points to the
  * current node. This breaks the retention path from module-scope
  * singleton roots through deep extend() chains.
  *
  * Only ancestor `.child` links matching the current chain are cleared.
  * The `.parent` pointer on ancestors is never touched — extensions
  * may be shared across live editors, so their own backward references
  * and non-matching forward links must remain intact.
  */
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
  /**
  * Go through all extensions, create extension storages & setup marks
  * & bind editor event listener.
  */
  setupExtensions() {
    const n = this.extensions;
    this.editor.extensionStorage = Object.fromEntries(n.map((e) => [e.name, e.storage])), n.forEach((e) => {
      const t = {
        name: e.name,
        options: e.options,
        storage: this.editor.extensionStorage[e.name],
        editor: this.editor,
        type: Cr(e.name, this.schema)
      };
      if (e.type === "mark") {
        var i, r;
        (!((i = Le($(e, "keepOnSplit", t))) !== null && i !== void 0) || i) && this.splittableMarks.push(e.name), !((r = Le($(e, "clearable", t))) !== null && r !== void 0) || r || this.nonClearableMarks.push(e.name);
      }
      const s = $(e, "onBeforeCreate", t), o = $(e, "onCreate", t), a = $(e, "onUpdate", t), l = $(e, "onSelectionUpdate", t), d = $(e, "onTransaction", t), u = $(e, "onFocus", t), f = $(e, "onBlur", t), h = $(e, "onDestroy", t);
      s && this.editor.on("beforeCreate", s), o && this.editor.on("create", o), a && this.editor.on("update", a), l && this.editor.on("selectionUpdate", l), d && this.editor.on("transaction", d), u && this.editor.on("focus", u), f && this.editor.on("blur", f), h && this.editor.on("destroy", h);
    });
  }
};
Uo.resolve = rf;
Uo.sort = ys;
Uo.flatten = fl;
var ri = class xf extends bl {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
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
const sv = ri.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new En({
      key: new Yn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: i, selection: r } = e, s = of(t), { blockSeparator: o } = this.options, a = {
          ...o !== void 0 ? { blockSeparator: o } : {},
          textSerializers: s
        };
        return [...r.ranges].sort((l, d) => l.$from.pos - d.$from.pos).map(({ $from: l, $to: d }) => sf(i, {
          from: l.pos,
          to: d.pos
        }, a)).join(o ?? `

`);
      } }
    })];
  }
}), ov = ri.create({
  name: "commands",
  addCommands() {
    return { ...My };
  }
}), av = ri.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, i;
    const r = () => {
      var s, o, a;
      if ((s = (o = this.editor.options.coreExtensionOptions) === null || o === void 0 || (o = o.delete) === null || o === void 0 || (a = o.filterTransaction) === null || a === void 0 ? void 0 : a.call(o, n)) !== null && s !== void 0 ? s : n.getMeta("y-sync$")) return;
      const l = Db(n.before, [n, ...e]);
      af(l).forEach((u) => {
        l.mapping.mapResult(u.oldRange.from).deletedAfter && l.mapping.mapResult(u.oldRange.to).deletedBefore && l.before.nodesBetween(u.oldRange.from, u.oldRange.to, (f, h) => {
          const p = h + f.nodeSize - 2, m = u.oldRange.from <= h && p <= u.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: f,
            from: h,
            to: p,
            newFrom: l.mapping.map(h),
            newTo: l.mapping.map(p),
            deletedRange: u.oldRange,
            newRange: u.newRange,
            partial: !m,
            editor: this.editor,
            transaction: n,
            combinedTransform: l
          });
        });
      });
      const d = l.mapping;
      l.steps.forEach((u, f) => {
        if (u instanceof ti) {
          var h, p;
          const m = d.slice(f).map(u.from, -1), y = d.slice(f).map(u.to), k = d.invert().map(m, -1), w = d.invert().map(y), P = m > 0 ? (h = l.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some((K) => K.eq(u.mark)) : !1, z = (p = l.doc.nodeAt(y)) === null || p === void 0 ? void 0 : p.marks.some((K) => K.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: k,
              to: w
            },
            newRange: {
              from: m,
              to: y
            },
            partial: !!(z || P),
            editor: this.editor,
            transaction: n,
            combinedTransform: l
          });
        }
      });
    };
    !((t = (i = this.editor.options.coreExtensionOptions) === null || i === void 0 || (i = i.delete) === null || i === void 0 ? void 0 : i.async) !== null && t !== void 0) || t ? setTimeout(r, 0) : r();
  }
}), lv = ri.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new En({
      key: new Yn("tiptapDrop"),
      props: { handleDrop: (n, e, t, i) => {
        this.editor.emit("drop", {
          editor: this.editor,
          event: e,
          slice: t,
          moved: i
        });
      } }
    })];
  }
}), cv = ri.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new En({
      key: new Yn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
}), dv = new Yn("focusEvents"), uv = ri.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new En({
      key: dv,
      props: { handleDOMEvents: {
        focus: (e, t) => {
          n.isFocused = !0;
          const i = n.state.tr.setMeta("focus", { event: t }).setMeta("addToHistory", !1);
          return e.dispatch(i), !1;
        },
        blur: (e, t) => {
          n.isFocused = !1;
          const i = n.state.tr.setMeta("blur", { event: t }).setMeta("addToHistory", !1);
          return e.dispatch(i), !1;
        }
      } }
    })];
  }
}), fv = ri.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: o }) => [
      () => o.undoInputRule(),
      () => o.command(({ tr: a }) => {
        const { selection: l, doc: d } = a, { empty: u, $anchor: f } = l, { pos: h, parent: p } = f, m = f.parent.isTextblock && h > 0 ? a.doc.resolve(h - 1) : f, y = m.parent.type.spec.isolating, k = f.pos - f.parentOffset, w = y && m.parent.childCount === 1 ? k === f.pos : Se.atStart(d).from === h;
        return !u || !p.type.isTextblock || p.textContent.length || !w || w && f.parent.type.name === "paragraph" ? !1 : o.clearNodes();
      }),
      () => o.deleteSelection(),
      () => o.joinBackward(),
      () => o.selectNodeBackward()
    ]), e = () => this.editor.commands.first(({ commands: o }) => [
      () => o.deleteSelection(),
      () => o.deleteCurrentNode(),
      () => o.joinForward(),
      () => o.selectNodeForward()
    ]), i = {
      Enter: () => this.editor.commands.first(({ commands: o }) => [
        () => o.newlineInCode(),
        () => o.createParagraphNear(),
        () => o.liftEmptyBlock(),
        () => o.splitBlock()
      ]),
      "Mod-Enter": () => this.editor.commands.exitCode(),
      Backspace: n,
      "Mod-Backspace": n,
      "Shift-Backspace": n,
      Delete: e,
      "Mod-Delete": e,
      "Mod-a": () => this.editor.commands.selectAll()
    }, r = { ...i }, s = {
      ...i,
      "Ctrl-h": n,
      "Alt-Backspace": n,
      "Ctrl-d": e,
      "Ctrl-Alt-Backspace": e,
      "Alt-Delete": e,
      "Alt-d": e,
      "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
      "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
    };
    return Oo() || Zu() ? s : r;
  },
  addProseMirrorPlugins() {
    return [new En({
      key: new Yn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((p) => p.getMeta("composition"))) return;
        const i = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), r = n.some((p) => p.getMeta("preventClearDocument"));
        if (!i || r) return;
        const { empty: s, from: o, to: a } = e.selection, l = Se.atStart(e.doc).from, d = Se.atEnd(e.doc).to;
        if (s || !(o === l && a === d) || !ml(t.doc)) return;
        const u = t.tr, f = Fo({
          state: t,
          transaction: u
        }), { commands: h } = new Dr({
          editor: this.editor,
          state: f
        });
        if (h.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
}), hv = ri.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new En({
      key: new Yn("tiptapPaste"),
      props: { handlePaste: (n, e, t) => {
        this.editor.emit("paste", {
          editor: this.editor,
          event: e,
          slice: t
        });
      } }
    })];
  }
}), pv = ri.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new En({
      key: new Yn("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
}), mv = ri.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = Br(this.extensions);
    return [{
      types: n.filter((e) => e.name !== "text").map((e) => e.name),
      attributes: { dir: {
        default: this.options.direction,
        parseHTML: (e) => {
          const t = e.getAttribute("dir");
          return t && (t === "ltr" || t === "rtl" || t === "auto") ? t : this.options.direction;
        },
        renderHTML: (e) => e.dir ? { dir: e.dir } : {}
      } }
    }];
  },
  addProseMirrorPlugins() {
    return [new En({
      key: new Yn("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
let ad = !1;
function gv(n) {
  if (ad) return;
  ad = !0;
  let e;
  try {
    const t = kt.fromJSON(n, {
      from: 0,
      to: 0
    });
    if (!Gb(t)) return;
    e = t.slice.content;
  } catch {
    return;
  }
  e instanceof N || console.warn("[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.");
}
var bv = class us {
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
    this.editor.commands.insertContentAt({
      from: t,
      to: i
    }, e);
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
    return {
      from: this.from,
      to: this.to
    };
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
    return this.node.content.forEach((t, i) => {
      const r = t.isBlock && !t.isTextblock, s = t.isAtom && !t.isText, o = t.isInline, a = this.pos + i + (s ? 0 : 1);
      if (a < 0 || a > this.resolvedPos.doc.nodeSize - 2) return;
      const l = this.resolvedPos.doc.resolve(a);
      if (!r && !o && l.depth <= this.depth) return;
      const d = new us(l, this.editor, r, r || o ? t : null);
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
    t.setNodeMarkup(this.from, void 0, {
      ...this.node.attrs,
      ...e
    }), this.editor.view.dispatch(t);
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
var f1 = class extends Ty {
  constructor(n = {}) {
    super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = !1, this.destroyed = !1, this.isInitialized = !1, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.hasWarnedStaleDecorationRead = !1, this.options = {
      element: typeof document < "u" ? document.createElement("div") : null,
      content: "",
      injectCSS: !0,
      injectNonce: void 0,
      extensions: [],
      autofocus: !1,
      editable: !0,
      textDirection: void 0,
      editorProps: {},
      parseOptions: {},
      coreExtensionOptions: {},
      enableInputRules: !0,
      enablePasteRules: !0,
      enableCoreExtensions: !0,
      enableContentCheck: !1,
      emitContentError: !1,
      onBeforeCreate: () => null,
      onCreate: () => null,
      onMount: () => null,
      onUnmount: () => null,
      onUpdate: () => null,
      onSelectionUpdate: () => null,
      onTransaction: () => null,
      onFocus: () => null,
      onBlur: () => null,
      onDestroy: () => null,
      onContentError: ({ error: t }) => {
        throw t;
      },
      onPaste: () => null,
      onDrop: () => null,
      onDelete: () => null,
      enableExtensionDispatchTransaction: !0
    }, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.utils = {
      getUpdatedPosition: Xb,
      createMappablePosition: Qb
    }, this.setOptions(n), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: t, slice: i, moved: r }) => this.options.onDrop(t, i, r)), this.on("paste", ({ event: t, slice: i }) => this.options.onPaste(t, i)), this.on("delete", this.options.onDelete);
    const e = this.createDoc();
    if (!this.editorState) {
      const t = ja(e, this.options.autofocus);
      this.editorState = ui.create({
        doc: e,
        schema: this.schema,
        selection: t || void 0
      });
    }
    gv(this.schema), this.options.element && this.mount(this.options.element);
  }
  /**
  * Attach the editor to the DOM, creating a new editor view.
  */
  mount(n) {
    if (typeof document > "u") throw new Error("[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.");
    this.createView(n), this.emit("mount", { editor: this }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => {
      this.isDestroyed || (this.options.autofocus !== !1 && this.options.autofocus !== null && this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = !0);
    }, 0);
  }
  /**
  * Remove the editor from the DOM, but still allow remounting at a different point in time
  */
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
  /**
  * Returns the editor storage.
  */
  get storage() {
    return this.extensionStorage;
  }
  /**
  * An object of all registered commands.
  */
  get commands() {
    return this.commandManager.commands;
  }
  /**
  * Create a command chain to call multiple commands at once.
  */
  chain() {
    return this.commandManager ? this.commandManager.chain() : Dr.createFakeChain();
  }
  /**
  * Check if a command or a command chain can be executed. Without executing it.
  */
  can() {
    return this.commandManager ? this.commandManager.can() : Dr.createFallbackCan();
  }
  /**
  * Inject CSS styles.
  */
  injectCSS() {
    this.options.injectCSS && typeof document < "u" && (this.css = jy(yv, this.options.injectNonce));
  }
  /**
  * Update editor options.
  *
  * @param options A list of options
  */
  setOptions(n = {}) {
    this.options = {
      ...this.options,
      ...n
    }, !(!this.editorView || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps({
      ...this.options.editorProps,
      attributes: this.getEditorViewAttributes()
    }), this.view.updateState(this.state));
  }
  /**
  * Update editable state of the editor.
  */
  setEditable(n, e = !0) {
    this.setOptions({ editable: n }), e && this.emit("update", {
      editor: this,
      transaction: this.state.tr,
      appendedTransactions: []
    });
  }
  /**
  * Returns whether the editor is editable.
  */
  get isEditable() {
    return this.options.editable && this.view && this.view.editable;
  }
  /**
  * Returns the editor view.
  */
  get view() {
    return this.editorView ? this.editorView : new Proxy({
      state: this.editorState,
      updateState: (n) => {
        this.editorState = n;
      },
      dispatch: (n) => {
        this.dispatchTransaction(n);
      },
      composing: !1,
      dragging: null,
      editable: !0,
      isDestroyed: !1
    }, { get: (n, e) => {
      if (this.editorView) return this.editorView[e];
      if (e === "state") return this.editorState;
      if (e in n) return Reflect.get(n, e);
      throw new Error(`[tiptap error]: The editor view is not available. Cannot access view['${e}']. The editor may not be mounted yet.`);
    } });
  }
  /**
  * Returns the editor state.
  */
  get state() {
    return pf && !this.hasWarnedStaleDecorationRead && Ny(this) && (this.hasWarnedStaleDecorationRead = !0, console.warn("[tiptap warn]: `editor.state` was read while decoration `create()` was running. It returns the pre-transaction document. Use the `state` argument passed to `create()` instead. Helpers like `editor.isActive()` read `editor.state` too, so pass `state` to their standalone versions instead of calling them on the editor.")), this.editorView && (this.editorState = this.view.state), this.editorState;
  }
  /**
  * Register a ProseMirror plugin.
  *
  * @param plugin A ProseMirror plugin
  * @param handlePlugins Control how to merge the plugin into the existing plugins.
  * @returns The new editor state
  */
  registerPlugin(n, e) {
    const t = Ua(e) ? e(n, [...this.state.plugins]) : [...this.state.plugins, n], i = this.state.reconfigure({ plugins: t });
    return this.view.updateState(i), i;
  }
  /**
  * Unregister a ProseMirror plugin.
  *
  * @param nameOrPluginKeyToRemove The plugins name
  * @returns The new editor state or undefined if the editor is destroyed
  */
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
  /**
  * Creates an extension manager.
  */
  createExtensionManager() {
    var n, e;
    const t = [...this.options.enableCoreExtensions ? [
      cv,
      sv.configure({ blockSeparator: (n = this.options.coreExtensionOptions) === null || n === void 0 || (n = n.clipboardTextSerializer) === null || n === void 0 ? void 0 : n.blockSeparator }),
      ov,
      uv,
      fv,
      pv.configure({ value: (e = this.options.coreExtensionOptions) === null || e === void 0 || (e = e.tabindex) === null || e === void 0 ? void 0 : e.value }),
      lv,
      hv,
      av,
      mv.configure({ direction: this.options.textDirection })
    ].filter((i) => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[i.name] !== !1 : !0) : [], ...this.options.extensions].filter((i) => [
      "extension",
      "node",
      "mark"
    ].includes(i == null ? void 0 : i.type));
    this.extensionManager = new Uo(t, this);
  }
  /**
  * Creates an command manager.
  */
  createCommandManager() {
    this.commandManager = new Dr({ editor: this });
  }
  /**
  * Creates a ProseMirror schema.
  */
  createSchema() {
    this.schema = this.extensionManager.schema;
  }
  /**
  * Creates the initial document.
  */
  createDoc() {
    let n;
    try {
      n = Wa(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
    } catch (e) {
      if (!(e instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(e.message)) throw e;
      const t = Wa(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: !1 });
      return this.editorState = ui.create({
        doc: t,
        schema: this.schema,
        selection: ja(t, this.options.autofocus) || void 0
      }), this.emit("contentError", {
        editor: this,
        error: e,
        disableCollaboration: () => {
          "collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter((i) => i.name !== "collaboration"), this.createExtensionManager();
        }
      }), this.editorState.doc;
    }
    return n;
  }
  /**
  * Returns the attributes for the editor element.
  * Merges the default `role="textbox"` with the attributes from `editorProps`,
  * so the role is kept no matter when the props are applied.
  */
  getEditorViewAttributes() {
    var n;
    const e = (n = this.options.editorProps) === null || n === void 0 ? void 0 : n.attributes;
    return Ua(e) ? (t) => ({
      role: "textbox",
      ...e(t)
    }) : {
      role: "textbox",
      ...e
    };
  }
  /**
  * Creates a ProseMirror view.
  */
  createView(n) {
    const { editorProps: e, enableExtensionDispatchTransaction: t } = this.options, i = e.dispatchTransaction || this.dispatchTransaction.bind(this), r = t ? this.extensionManager.dispatchTransaction(i) : i, s = e.transformPastedHTML, o = this.extensionManager.transformPastedHTML(s);
    this.editorView = new Vu(n, {
      ...e,
      attributes: this.getEditorViewAttributes(),
      dispatchTransaction: r,
      transformPastedHTML: o,
      state: this.editorState,
      markViews: this.extensionManager.markViews,
      nodeViews: this.extensionManager.nodeViews
    });
    const a = this.state.reconfigure({ plugins: this.extensionManager.plugins });
    this.view.updateState(a), this.prependClass(), this.injectCSS();
    const l = this.view.dom;
    l.editor = this;
  }
  /**
  * Creates all node and mark views.
  */
  createNodeViews() {
    this.view.isDestroyed || this.view.setProps({
      markViews: this.extensionManager.markViews,
      nodeViews: this.extensionManager.nodeViews
    });
  }
  /**
  * Prepend class name to element.
  */
  prependClass() {
    this.view.dom.className = `${this.className} ${this.view.dom.className}`;
  }
  captureTransaction(n) {
    this.isCapturingTransaction = !0, n(), this.isCapturingTransaction = !1;
    const e = this.capturedTransaction;
    return this.capturedTransaction = null, e;
  }
  /**
  * The callback over which to send transactions (state updates) produced by the view.
  *
  * @param transaction An editor state transaction
  */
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
    if (this.emit("beforeTransaction", {
      editor: this,
      transaction: n,
      nextState: e
    }), !r) return;
    this.view.updateState(e), this.emit("transaction", {
      editor: this,
      transaction: n,
      appendedTransactions: t.slice(1)
    }), i && this.emit("selectionUpdate", {
      editor: this,
      transaction: n
    });
    const o = t.findLast((d) => d.getMeta("focus") || d.getMeta("blur")), a = o == null ? void 0 : o.getMeta("focus"), l = o == null ? void 0 : o.getMeta("blur");
    a && this.emit("focus", {
      editor: this,
      event: a.event,
      transaction: o
    }), l && this.emit("blur", {
      editor: this,
      event: l.event,
      transaction: o
    }), !(n.getMeta("preventUpdate") || !t.some((d) => d.docChanged) || s.doc.eq(e.doc)) && this.emit("update", {
      editor: this,
      transaction: n,
      appendedTransactions: t.slice(1)
    });
  }
  /**
  * Get attributes of the currently selected node or mark.
  */
  getAttributes(n) {
    return qb(this.state, n);
  }
  isActive(n, e) {
    const t = typeof n == "string" ? n : null, i = typeof n == "string" ? e : n;
    return $b(this.state, t, i);
  }
  /**
  * Get the document as JSON.
  */
  getJSON() {
    return this.state.doc.toJSON();
  }
  /**
  * Get the document as HTML.
  */
  getHTML() {
    return hl(this.state.doc.content, this.schema);
  }
  /**
  * Get the document as text.
  */
  getText(n) {
    const { blockSeparator: e = `

`, textSerializers: t = {} } = n || {};
    return Wb(this.state.doc, {
      blockSeparator: e,
      textSerializers: {
        ...of(this.schema),
        ...t
      }
    });
  }
  /**
  * Check if there is no content.
  */
  get isEmpty() {
    return ml(this.state.doc);
  }
  /**
  * Destroy the editor.
  */
  destroy() {
    this.destroyed || (this.destroyed = !0, this.emit("destroy"), this.unmount(), this.removeAllListeners(), this.extensionManager.destroy(), this.extensionManager = null, this.schema = null, this.commandManager = null, this.extensionStorage = {});
  }
  /**
  * Check if the editor is already destroyed.
  */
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
    return new bv(e, this, !1, t);
  }
  get $doc() {
    return this.$pos(0);
  }
};
function h1(n) {
  return new Wo({
    find: n.find,
    handler: ({ state: e, range: t, match: i }) => {
      const r = Le(n.getAttributes, void 0, i);
      if (r === !1 || r === null) return null;
      const { tr: s } = e, o = i[i.length - 1], a = i[0];
      if (o) {
        const l = a.search(/\S/), d = t.from + a.indexOf(o), u = d + o.length;
        if (lf(t.from, t.to, e.doc).filter((h) => h.mark.type.excluded.find((p) => p === n.type && p !== h.mark.type)).filter((h) => h.to > d).length) return null;
        u < t.to && s.delete(u, t.to), d > t.from && s.delete(t.from + l, d);
        const f = t.from + l + o.length;
        s.addMark(t.from + l, f, n.type.create(r || {})), s.removeStoredMark(n.type);
      }
    },
    undoable: n.undoable
  });
}
function p1(n) {
  return new Wo({
    find: n.find,
    handler: ({ state: e, range: t, match: i }) => {
      const r = Le(n.getAttributes, void 0, i) || {}, { tr: s } = e, o = t.from;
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
    },
    undoable: n.undoable
  });
}
function m1(n) {
  return new Wo({
    find: n.find,
    handler: ({ state: e, range: t, match: i }) => {
      const r = e.doc.resolve(t.from), s = Le(n.getAttributes, void 0, i) || {};
      if (!r.node(-1).canReplaceWith(r.index(-1), r.indexAfter(-1), n.type)) return null;
      e.tr.delete(t.from, t.to).setBlockType(t.from, t.from, n.type, s);
    },
    undoable: n.undoable
  });
}
function g1(n) {
  return new Wo({
    find: n.find,
    handler: ({ state: e, range: t, match: i, chain: r }) => {
      const s = Le(n.getAttributes, void 0, i) || {}, o = e.tr.delete(t.from, t.to), a = o.doc.resolve(t.from).blockRange(), l = a && Ya(a, n.type, s);
      if (!l) return null;
      if (o.wrap(a, l), n.keepMarks && n.editor) {
        const { selection: u, storedMarks: f } = e, { splittableMarks: h } = n.editor.extensionManager, p = f || u.$to.parentOffset && u.$from.marks();
        if (p) {
          const m = p.filter((y) => h.includes(y.type.name));
          o.ensureMarks(m);
        }
      }
      if (n.keepAttributes) {
        const u = n.type.name === "bulletList" || n.type.name === "orderedList" ? "listItem" : "taskList";
        r().updateAttributes(u, s).run();
      }
      const d = o.doc.resolve(t.from - 1).nodeBefore;
      d && d.type === n.type && Vi(o.doc, t.from - 1) && (!n.joinPredicate || n.joinPredicate(i, d)) && o.join(t.from - 1);
    },
    undoable: n.undoable
  });
}
var yl = class Sf extends bl {
  constructor(...e) {
    super(...e), this.type = "node";
  }
  /**
  * Create a new Node instance
  * @param config - Node configuration object or a function that returns a configuration object
  */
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
function b1(n) {
  return new ev({
    find: n.find,
    handler: ({ state: e, range: t, match: i, pasteEvent: r }) => {
      const s = Le(n.getAttributes, void 0, i, r);
      if (s === !1 || s === null) return null;
      const { tr: o } = e, a = i[i.length - 1], l = i[0];
      let d = t.to;
      if (a) {
        const u = l.search(/\S/), f = t.from + l.indexOf(a), h = f + a.length;
        if (lf(t.from, t.to, e.doc).filter((p) => p.mark.type.excluded.find((m) => m === n.type && m !== p.mark.type)).filter((p) => p.to > f).length) return null;
        h < t.to && o.delete(h, t.to), f > t.from && o.delete(t.from + u, f), d = t.from + u + a.length, o.addMark(t.from + u, d, n.type.create(s || {})), i.index !== void 0 && i.input !== void 0 && i.index + i[0].length >= i.input.length || o.removeStoredMark(n.type);
      }
    }
  });
}
function Wr(n) {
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
  return {
    width: Number.isInteger(n.width) && n.width >= 10 && n.width <= 100 ? n.width : null,
    rotation: [0, 90, 180, 270].includes(n.rotation) && (e || ![90, 270].includes(n.rotation)) ? n.rotation : 0,
    flipX: n.flipX === !0,
    flipY: n.flipY === !0,
    imageAlign: ["left", "center", "right"].includes(n.imageAlign) ? n.imageAlign : "center",
    naturalWidth: e ? n.naturalWidth : null,
    naturalHeight: e ? n.naturalHeight : null
  };
}
function Cf(n, e = Wr) {
  const t = Os(n), i = { class: "content-image", "data-type": "imageBlock", "data-size": ["small", "medium", "full"].includes(n.size) ? n.size : "full" };
  t.width !== null && (i["data-width"] = String(t.width), i.style = "--image-width: " + t.width + "%"), t.rotation && (i["data-rotation"] = String(t.rotation)), t.flipX && (i["data-flip-x"] = "true"), t.flipY && (i["data-flip-y"] = "true"), t.imageAlign !== "center" && (i["data-image-align"] = t.imageAlign);
  const r = { class: "image-frame" };
  return t.naturalWidth !== null && (i["data-natural-width"] = String(t.naturalWidth), i["data-natural-height"] = String(t.naturalHeight), r.class += " has-dimensions", r.style = "--image-aspect: " + t.naturalWidth + " / " + t.naturalHeight + "; --image-ratio: " + t.naturalWidth / t.naturalHeight), {
    figureAttrs: i,
    frameAttrs: r,
    imageAttrs: { src: e(n.src) ? n.src : null, alt: n.alt || "", loading: "lazy", decoding: "async", draggable: "false" }
  };
}
function vv(n, e, t, i = "right", r = "center") {
  const s = Number.isFinite(n) ? n : 100;
  return !Number.isFinite(e) || !Number.isFinite(t) || t <= 0 ? Math.max(10, Math.min(100, Math.round(s))) : Math.max(10, Math.min(100, Math.round(s + (i === "left" ? -1 : 1) * (r === "center" ? 2 : 1) * e / t * 100)));
}
function kv(n, e, t = {}) {
  return ({ state: i, tr: r, dispatch: s }) => {
    if (!Number.isInteger(n) || n < 0 || n >= i.doc.content.size) return !1;
    const o = i.doc.nodeAt(n);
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
    return [90, 270].includes(a.rotation) && !Do(a.naturalWidth, a.naturalHeight) || Object.keys(a).every((l) => a[l] === o.attrs[l]) ? !1 : (s && (r.setNodeMarkup(n, null, a).setSelection(ie.create(r.doc, n)), s(Wi(r).scrollIntoView())), !0);
  };
}
function ka(n, e, t = {}) {
  for (const i of Object.keys(t)) i in e || n.removeAttribute(i);
  for (const [i, r] of Object.entries(e))
    r == null ? n.removeAttribute(i) : n.getAttribute(i) !== String(r) && n.setAttribute(i, String(r));
  return e;
}
class wv {
  constructor({ node: e, editor: t, view: i, getPos: r, isImageSource: s }) {
    Object.assign(this, { node: e, editor: t, view: i, getPos: r, isImageSource: s }), this.dom = document.createElement("figure"), this.dom.contentEditable = "false", this.frame = document.createElement("div"), this.image = document.createElement("img"), this.caption = document.createElement("figcaption"), this.frame.append(this.image), this.dom.append(this.frame, this.caption), this.toolbar = document.createElement("div"), this.toolbar.className = "image-tools image-ui", this.toolbar.setAttribute("role", "toolbar"), this.toolbar.setAttribute("aria-label", "Image adjustments"), this.dom.append(this.toolbar), this.buttons = [];
    for (const [u, f, h] of [
      ["rotateLeft", "Rotate image left", "↶"],
      ["rotateRight", "Rotate image right", "↷"],
      ["flipX", "Flip image horizontally", "⇆"],
      ["flipY", "Flip image vertically", "⇅"],
      ["reset", "Reset image adjustments", "⟲"]
    ]) {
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
      for (const [y, k] of Object.entries({ viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", "stroke-width": "1.7", "aria-hidden": "true" })) h.setAttribute(y, k);
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path"), m = u === "left" ? 3 : u === "center" ? 7 : 11;
      p.setAttribute("d", "M3 4h18 M" + m + " 8h10v8H" + m + "z M3 20h18"), h.append(p), f.append(h), f.addEventListener("pointerdown", (y) => y.preventDefault()), f.addEventListener("click", () => this.adjust("align", { imageAlign: u })), o.append(f), this.alignmentButtons.push({ button: f, align: u });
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
    const i = this.captionInput.value;
    this.editingCaption = !1, e && this.editor.isEditable && i !== this.captionOriginal && this.adjust("caption", { caption: i }, { focus: !1 }), this.paint(), t && this.view.focus();
  }
  adjust(e, t = {}, { focus: i = !0 } = {}) {
    var l, d;
    if (!this.editor.isEditable) return !1;
    const r = this.getPos();
    if (typeof r != "number") return !1;
    const s = this.dom.contains(document.activeElement) && ((d = (l = document.activeElement).closest) != null && d.call(l, ".image-ui")) ? document.activeElement : null, o = { ...this.knownDimensions() || {}, ...t }, a = this.editor.commands.command(kv(r, e, o));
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
      s.width = vv(s.startWidth, r.clientX - s.startX, s.containerWidth, s.side, s.align), this.dom.style.setProperty("--image-width", s.width + "%"), this.widthLabel.textContent = s.width + "%";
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
const y1 = yl.create({
  name: "image",
  group: "block",
  atom: !0,
  selectable: !0,
  addOptions() {
    return { isImageSource: Wr };
  },
  addAttributes() {
    return { src: { default: "" }, alt: { default: "" }, caption: { default: "" }, size: { default: "full" }, width: { default: null }, rotation: { default: 0 }, flipX: { default: !1 }, flipY: { default: !1 }, imageAlign: { default: "center" }, naturalWidth: { default: null }, naturalHeight: { default: null } };
  },
  parseHTML() {
    const n = (e) => {
      var i, r, s;
      const t = ((i = e.querySelector("img")) == null ? void 0 : i.getAttribute("src")) || "";
      return this.options.isImageSource(t) ? {
        src: t,
        alt: ((r = e.querySelector("img")) == null ? void 0 : r.getAttribute("alt")) || "",
        caption: ((s = e.querySelector("figcaption")) == null ? void 0 : s.textContent) || "",
        size: e.dataset.size || "full",
        ...Os({
          width: e.dataset.width ? Number(e.dataset.width) : null,
          rotation: Number(e.dataset.rotation || 0),
          flipX: e.dataset.flipX === "true",
          flipY: e.dataset.flipY === "true",
          imageAlign: e.dataset.imageAlign || "center",
          naturalWidth: e.dataset.naturalWidth ? Number(e.dataset.naturalWidth) : null,
          naturalHeight: e.dataset.naturalHeight ? Number(e.dataset.naturalHeight) : null
        })
      } : !1;
    };
    return [{ tag: 'figure[data-type="imageBlock"]', getAttrs: n }, { tag: "figure.content-image", getAttrs: n }];
  },
  renderHTML({ node: n }) {
    const { figureAttrs: e, frameAttrs: t, imageAttrs: i } = Cf(n.attrs, this.options.isImageSource);
    return [
      "figure",
      { ...e, contenteditable: "false" },
      ["div", t, ["img", i]],
      ...n.attrs.caption ? [["figcaption", n.attrs.caption]] : []
    ];
  },
  addNodeView() {
    return (n) => new wv({ ...n, isImageSource: this.options.isImageSource });
  }
});
function xv(n, e) {
  return ({ editor: t, state: i, tr: r, dispatch: s }) => {
    var a;
    if ((t == null ? void 0 : t.isEditable) === !1 || !i.schema.nodes.image || !i.schema.nodes.paragraph || !e || !Number.isInteger(e.from) || !Number.isInteger(e.to) || e.from < 0 || e.to < e.from || e.to > i.doc.content.size) return !1;
    const o = ((a = t == null ? void 0 : t.extensionManager.extensions.find((l) => l.name === "image")) == null ? void 0 : a.options.isImageSource) || Wr;
    if (!n || typeof n != "object" || Array.isArray(n) || !o(n.src)) return !1;
    if (s) {
      r.delete(e.from, e.to);
      const l = i.schema.nodes.image.create(n), d = i.schema.nodes.paragraph.create();
      if (!qd(r, [l, d])) return !1;
      r.scrollIntoView(), s(Wi(r));
    }
    return !0;
  };
}
function Sv(n, e) {
  return ({ editor: t, state: i, tr: r, dispatch: s }) => {
    var a;
    if ((t == null ? void 0 : t.isEditable) === !1 || !Number.isInteger(n) || n < 0 || n >= i.doc.childCount || i.doc.child(n).type.name !== "image" || !e || typeof e != "object" || Array.isArray(e)) return !1;
    const o = ((a = t == null ? void 0 : t.extensionManager.extensions.find((l) => l.name === "image")) == null ? void 0 : a.options.isImageSource) || Wr;
    if ("src" in e && !o(e.src) || Object.keys(e).every((l) => e[l] === i.doc.child(n).attrs[l])) return !1;
    if (s) {
      let l = 0;
      for (let d = 0; d < n; d++) l += i.doc.child(d).nodeSize;
      s(Wi(r.setNodeMarkup(l, null, { ...i.doc.child(n).attrs, ...e })));
    }
    return !0;
  };
}
function Cv(n, e) {
  return ({ editor: t, state: i, tr: r, dispatch: s }) => {
    var l;
    const o = Number.isInteger(n) && n >= 0 && n < i.doc.content.size ? i.doc.nodeAt(n) : null;
    if ((t == null ? void 0 : t.isEditable) === !1 || (o == null ? void 0 : o.type.name) !== "image" || !e || typeof e != "object" || Array.isArray(e)) return !1;
    const a = ((l = t == null ? void 0 : t.extensionManager.extensions.find((d) => d.name === "image")) == null ? void 0 : l.options.isImageSource) || Wr;
    return "src" in e && !a(e.src) || Object.keys(e).every((d) => e[d] === o.attrs[d]) ? !1 : (s && s(Wi(r.setNodeMarkup(n, null, { ...o.attrs, ...e }))), !0);
  };
}
const Mf = Wr;
function dr(n) {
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
function Ef(n) {
  return !Number.isSafeInteger(n) || n < 1 ? "PDF" : n < 1024 ? n + " B" : n < 1024 * 1024 ? Math.ceil(n / 1024) + " KB" : (n / (1024 * 1024)).toFixed(1) + " MB";
}
function Ka(n, e) {
  return n && e(n.src) && typeof n.name == "string" && n.name.length <= 255 && typeof n.title == "string" && n.title.length <= 255 && Number.isSafeInteger(n.size) && n.size >= 0 && n.size <= 1e8;
}
function Ha(n) {
  return n && dr(n.src) && typeof n.title == "string" && n.title.length <= 255 && typeof n.caption == "string" && n.caption.length <= 1e3 && (!n.mediaId || /^[a-f0-9]{64}\.vid$/.test(n.mediaId));
}
function Nf(n, e) {
  const t = document.createElement("figure");
  t.className = "content-" + e + " editor-media-placeholder", t.contentEditable = "false";
  const i = document.createElement("span");
  i.className = "media-card-icon";
  const r = document.createElement("span");
  r.className = "media-card-copy";
  const s = document.createElement("strong"), o = document.createElement("small"), a = document.createElement("figcaption");
  function l(d) {
    const u = d.attrs, f = e === "video" ? dr(u.src) : null;
    i.textContent = e === "file" ? "PDF" : "▶", s.textContent = u.title || (e === "file" ? u.name || "PDF document" : "Video"), o.textContent = e === "file" ? Ef(u.size) + " · " + (u.name || "PDF document") : ((f == null ? void 0 : f.provider) === "youtube" ? "YouTube" : "Vimeo") + " · " + ((f == null ? void 0 : f.sourceUrl) || "Video"), a.textContent = u.caption || "", a.hidden = !u.caption;
  }
  return r.append(s, o), t.append(i, r, a), l(n), { dom: t, update(d) {
    return d.type !== n.type ? !1 : (n = d, l(d), !0);
  } };
}
const v1 = yl.create({
  name: "file",
  group: "rootBlock",
  atom: !0,
  selectable: !0,
  addOptions() {
    return { isFileSource: Mf };
  },
  addAttributes() {
    return { src: { default: "" }, name: { default: "" }, title: { default: "" }, size: { default: 0 } };
  },
  parseHTML() {
    return [{ tag: "figure.content-file", getAttrs: (n) => {
      var t;
      const e = { src: ((t = n.querySelector("a")) == null ? void 0 : t.getAttribute("href")) || "", name: n.dataset.name || "", title: n.dataset.title || "", size: Number(n.dataset.size || 0) };
      return Ka(e, this.options.isFileSource) ? e : !1;
    } }];
  },
  renderHTML({ node: n }) {
    const e = n.attrs, t = Ka(e, this.options.isFileSource);
    return [
      "figure",
      { class: "content-file", "data-type": "fileBlock", "data-name": e.name, "data-title": e.title, "data-size": e.size },
      [
        "a",
        { href: t ? e.src : null, download: e.name || "", class: "media-file-card" },
        ["span", { class: "media-card-icon", "aria-hidden": "true" }, "PDF"],
        ["span", { class: "media-card-copy" }, ["strong", e.title || e.name || "PDF document"], ["small", Ef(e.size)]],
        ["span", { class: "media-card-download", "aria-hidden": "true" }, "↓"]
      ]
    ];
  },
  addNodeView() {
    return ({ node: n }) => Nf(n, "file");
  }
}), k1 = yl.create({
  name: "video",
  group: "rootBlock",
  atom: !0,
  selectable: !0,
  addAttributes() {
    return { src: { default: "" }, mediaId: { default: "" }, title: { default: "" }, caption: { default: "" } };
  },
  parseHTML() {
    return [{ tag: "figure.content-video", getAttrs: (n) => {
      var i;
      const e = { src: n.dataset.source || "", mediaId: n.dataset.mediaId || "", title: n.dataset.title || "", caption: ((i = n.querySelector("figcaption")) == null ? void 0 : i.textContent) || "" }, t = dr(e.src);
      return Ha(e) ? { ...e, src: t.sourceUrl } : !1;
    } }];
  },
  renderHTML({ node: n }) {
    const e = n.attrs, t = Ha(e) ? dr(e.src) : null;
    return [
      "figure",
      { class: "content-video", "data-type": "videoBlock", "data-source": (t == null ? void 0 : t.sourceUrl) || "", "data-media-id": e.mediaId || "", "data-title": e.title },
      ...t ? [["div", { class: "video-frame" }, ["iframe", { src: t.embedUrl, title: e.title || (t.provider === "youtube" ? "YouTube video" : "Vimeo video"), loading: "lazy", referrerpolicy: "strict-origin-when-cross-origin", allow: "fullscreen; picture-in-picture; encrypted-media", allowfullscreen: "true" }]]] : [],
      ...e.caption ? [["figcaption", e.caption]] : []
    ];
  },
  addNodeView() {
    return ({ node: n }) => Nf(n, "video");
  }
});
function vl(n, e, t) {
  var r;
  if (!["file", "video"].includes(e) || !t || typeof t != "object" || Array.isArray(t)) return !1;
  if (e === "video") return Ha({ title: "", caption: "", ...t });
  const i = ((r = n == null ? void 0 : n.extensionManager.extensions.find((s) => s.name === "file")) == null ? void 0 : r.options.isFileSource) || Mf;
  return Ka({ name: "", title: "", size: 0, ...t }, i);
}
function Mv(n, e, t) {
  return ({ editor: i, state: r, tr: s, dispatch: o }) => {
    if ((i == null ? void 0 : i.isEditable) === !1 || !r.schema.nodes[n] || !r.schema.nodes.paragraph || !t || !Number.isInteger(t.from) || !Number.isInteger(t.to) || t.from < 0 || t.to < t.from || t.to > r.doc.content.size || !vl(i, n, e)) return !1;
    if (o) {
      s.delete(t.from, t.to);
      const a = n === "video" ? { ...e, src: dr(e.src).sourceUrl } : e, l = r.schema.nodes[n].create(a), d = r.schema.nodes.paragraph.create();
      if (!qd(s, [l, d])) return !1;
      s.scrollIntoView(), o(Wi(s));
    }
    return !0;
  };
}
function Ev(n, e, t) {
  return ({ editor: i, state: r, tr: s, dispatch: o }) => {
    if ((i == null ? void 0 : i.isEditable) === !1 || !Number.isInteger(e) || e < 0 || e >= r.doc.childCount || r.doc.child(e).type.name !== n || !vl(i, n, { ...r.doc.child(e).attrs, ...t })) return !1;
    const a = { ...r.doc.child(e).attrs, ...t };
    if (n === "video" && (a.src = dr(a.src).sourceUrl), Object.keys(a).every((l) => a[l] === r.doc.child(e).attrs[l])) return !1;
    if (o) {
      let l = 0;
      for (let d = 0; d < e; d++) l += r.doc.child(d).nodeSize;
      o(Wi(s.setNodeMarkup(l, null, a)));
    }
    return !0;
  };
}
function Nv(n, e, t) {
  return ({ editor: i, state: r, tr: s, dispatch: o }) => {
    const a = Number.isInteger(e) && e >= 0 && e < r.doc.content.size ? r.doc.nodeAt(e) : null;
    if ((i == null ? void 0 : i.isEditable) === !1 || (a == null ? void 0 : a.type.name) !== n || !vl(i, n, { ...a.attrs, ...t })) return !1;
    const l = { ...a.attrs, ...t };
    return n === "video" && (l.src = dr(l.src).sourceUrl), Object.keys(l).every((d) => l[d] === a.attrs[d]) ? !1 : (o && o(Wi(s.setNodeMarkup(e, null, l))), !0);
  };
}
var Tv = M('<button type="button" class="media-outline-button"> </button>'), Ov = M('<progress aria-label="Upload progress"></progress>'), Av = M('<button type="button" class="button button-small"> </button>'), Dv = M('<button type="button" class="media-outline-button">Retry unfinished files</button>'), _v = M('<button type="button" class="media-text-button">Clear results</button>'), Iv = M('<div class="media-upload-queue-actions"><!> <!> <!></div>'), Rv = M('<img alt="" loading="lazy" decoding="async"/>'), Pv = M("<span> </span>"), zv = M('<p class="media-upload-message"> </p>'), Bv = M('<span class="media-upload-selected">· Selected</span>'), Lv = M('<button type="button" class="media-text-button">Review</button>'), Fv = M('<li><span class="media-upload-file-preview" aria-hidden="true"><!></span> <div class="media-upload-file-copy"><strong> </strong><small> </small><!></div> <div class="media-upload-file-status"><span> <!></span><!></div></li>'), Vv = M('<section class="media-upload-queue" aria-label="Upload results"><div class="media-upload-summary" tabindex="-1"><div><strong role="status" aria-live="polite" aria-atomic="true"> </strong><p> </p></div> <!> <!></div> <!> <ul></ul></section>'), jv = M('<div role="group" aria-label="Upload files"><div class="media-upload-heading"><h3> </h3><p> </p></div> <div><span class="media-upload-drop-icon" aria-hidden="true">↑</span> <div class="media-upload-drop-copy"><strong> </strong><p>Up to 20 files at a time. Upload starts immediately.</p></div> <button type="button" class="button button-small">Choose files</button> <input class="media-upload-file-input" type="file" multiple="" tabindex="-1" aria-label="Choose files to upload"/> <p class="media-upload-limits"> </p></div> <!> <p class="media-upload-explainer">Files are saved to the library as they finish. Insert them into your content when you are ready.</p></div>');
function Wv(n, e) {
  const t = As();
  Fr(e, !0);
  let i = ce(e, "kind", 3, "all"), r = ce(e, "busy", 3, !1), s = ce(e, "checkingSession", 3, !1), o = ce(e, "collectionName", 3, ""), a = ce(e, "items", 19, () => []), l = ce(e, "onretry", 3, null), d = ce(e, "onclear", 3, null), u = ce(e, "onview", 3, null), f = ce(e, "onreview", 3, null), h = ce(e, "continueLabel", 3, "View uploaded files"), p = ce(e, "selectedIds", 19, () => []), m = R(!1), y = R(void 0), k = R(void 0);
  const w = se(() => i() === "document" ? "application/pdf,.pdf" : i() === "image" ? "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" : "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp,application/pdf,.pdf"), P = se(() => a().filter((W) => W.status === "saved").length), z = se(() => a().filter((W) => W.status === "failed").length), K = se(() => a().filter((W) => ["queued", "uploading", "stopped"].includes(W.status)).length), pe = se(() => a().findIndex((W) => W.status === "uploading") + 1), Oe = se(() => a().some((W) => W.status === "queued" || W.retryable && ["failed", "stopped"].includes(W.status))), G = se(() => s() ? "Checking your session…" : r() ? "Uploading " + (c(pe) || c(P) + c(z) + 1) + " of " + a().length : c(K) ? "Upload stopped" : c(z) ? "Upload finished with " + c(z) + " " + (c(z) === 1 ? "file to review" : "files to review") : c(P) + " " + (c(P) === 1 ? "file saved" : "files saved")), re = (W) => {
    var Ke, Te;
    return ((Ke = W.media) == null ? void 0 : Ke.kind) === "document" || /\.pdf$/i.test(W.name) ? "PDF" : /\.(jpe?g|png|webp)$/i.test(W.name) || ((Te = W.media) == null ? void 0 : Te.kind) === "image" ? "Image" : "File";
  }, ue = (W) => ({
    queued: "Waiting",
    uploading: "Uploading…",
    saved: "Saved",
    failed: "Failed",
    stopped: "Stopped"
  })[W] || W;
  function be() {
    var W, Ke;
    (W = c(k)) == null || W.focus({ preventScroll: !0 }), (Ke = c(k)) == null || Ke.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function te(W) {
    const Ke = Array.from(W.currentTarget.files || []);
    W.currentTarget.value = "", Ke.length && !r() && e.onfiles(Ke);
  }
  function ae(W) {
    var Ke, Te, St;
    return Array.from(((Ke = W.dataTransfer) == null ? void 0 : Ke.types) || []).includes("Files") || !!((St = (Te = W.dataTransfer) == null ? void 0 : Te.files) != null && St.length);
  }
  function dt(W) {
    ae(W) && (W.preventDefault(), W.dataTransfer && (W.dataTransfer.dropEffect = r() ? "none" : "copy"), b(m, !r()));
  }
  function nt(W) {
    W.currentTarget.contains(W.relatedTarget) || b(m, !1);
  }
  function le(W) {
    var Te;
    if (!ae(W)) return;
    W.preventDefault(), b(m, !1);
    const Ke = Array.from(((Te = W.dataTransfer) == null ? void 0 : Te.files) || []);
    Ke.length && !r() && e.onfiles(Ke);
  }
  var Fe = { focusResults: be }, U = jv();
  let ye;
  var qe = C(U), Ft = C(qe), un = _(Ft, !0), fn = v(Ft), ke = _(fn, !0), Ae = v(qe, 2);
  let xt;
  var mt = v(C(Ae), 2), Zt = C(mt), hn = _(Zt, !0), Xe = v(mt, 2), Et = v(Xe, 2);
  ln(Et, (W) => b(y, W), () => c(y));
  var vn = v(Et, 2), Bn = _(vn, !0), fr = v(Ae, 2);
  {
    var Nn = (W) => {
      var Ke = Vv(), Te = C(Ke), St = C(Te), Kt = C(St), j = _(Kt, !0), pn = v(Kt), Tn = _(pn), On = v(St, 2);
      {
        var ut = (Me) => {
          var E = Tv(), H = _(E, !0);
          T(() => O(H, s() ? "Stop checking" : "Stop uploading")), I("click", E, function(...X) {
            var Ee;
            (Ee = e.onstop) == null || Ee.apply(this, X);
          }), S(Me, E);
        };
        D(On, (Me) => {
          r() && Me(ut);
        });
      }
      var Ce = v(On, 2);
      {
        var en = (Me) => {
          var E = Ov();
          T(() => {
            A(E, "max", a().length), vs(E, s() || a().length === 1 ? void 0 : c(P) + c(z));
          }), S(Me, E);
        };
        D(Ce, (Me) => {
          r() && Me(en);
        });
      }
      ln(Te, (Me) => b(k, Me), () => c(k));
      var tn = v(Te, 2);
      {
        var Ht = (Me) => {
          var E = Iv(), H = C(E);
          {
            var X = (it) => {
              var Ot = Av(), At = _(Ot, !0);
              T(() => O(At, h())), I("click", Ot, () => u()()), S(it, Ot);
            };
            D(H, (it) => {
              c(P) && u() && it(X);
            });
          }
          var Ee = v(H, 2);
          {
            var gt = (it) => {
              var Ot = Dv();
              I("click", Ot, function(...At) {
                var Ve;
                (Ve = l()) == null || Ve.apply(this, At);
              }), S(it, Ot);
            };
            D(Ee, (it) => {
              l() && c(Oe) && it(gt);
            });
          }
          var He = v(Ee, 2);
          {
            var Jt = (it) => {
              var Ot = _v();
              I("click", Ot, function(...At) {
                var Ve;
                (Ve = d()) == null || Ve.apply(this, At);
              }), S(it, Ot);
            };
            D(He, (it) => {
              d() && it(Jt);
            });
          }
          S(Me, E);
        };
        D(tn, (Me) => {
          r() || Me(Ht);
        });
      }
      var Gn = v(tn, 2);
      Zn(Gn, 21, a, (Me) => Me.id, (Me, E) => {
        var H = Fv(), X = C(H), Ee = C(X);
        {
          var gt = (Je) => {
            var Re = Rv();
            T(() => A(Re, "src", c(E).media.thumbnailSrc)), S(Je, Re);
          }, He = (Je) => {
            var Re = Pv(), ft = _(Re, !0);
            T((gr) => O(ft, gr), [
              () => re(c(E)) === "PDF" ? "PDF" : re(c(E)) === "Image" ? "▧" : "↥"
            ]), S(Je, Re);
          };
          D(Ee, (Je) => {
            var Re;
            c(E).status === "saved" && ((Re = c(E).media) != null && Re.thumbnailSrc) ? Je(gt) : Je(He, -1);
          });
        }
        var Jt = v(X, 2), it = C(Jt), Ot = _(it, !0), At = v(it), Ve = _(At), hr = v(At);
        {
          var nn = (Je) => {
            var Re = zv(), ft = _(Re, !0);
            T(() => O(ft, c(E).message)), S(Je, Re);
          };
          D(hr, (Je) => {
            c(E).message && Je(nn);
          });
        }
        var $t = v(Jt, 2), pr = C($t), Ui = C(pr), Ps = v(Ui);
        {
          var bt = (Je) => {
            var Re = Bv();
            S(Je, Re);
          }, Xn = se(() => c(E).status === "saved" && c(E).media && p().includes(c(E).media.id));
          D(Ps, (Je) => {
            c(Xn) && Je(bt);
          });
        }
        var mr = v(pr);
        {
          var yt = (Je) => {
            var Re = Lv();
            T(() => A(Re, "aria-label", "Review " + c(E).name)), I("click", Re, () => f()(c(E).media)), S(Je, Re);
          };
          D(mr, (Je) => {
            !r() && c(E).status === "saved" && c(E).media && f() && Je(yt);
          });
        }
        T(
          (Je, Re, ft, gr) => {
            A(H, "data-upload-status", c(E).status), A(H, "data-selected", Je), O(Ot, c(E).name), O(Ve, `${Re ?? ""} · ${ft ?? ""}`), O(Ui, gr);
          },
          [
            () => c(E).media && p().includes(c(E).media.id) ? "true" : void 0,
            () => re(c(E)),
            () => po(c(E).bytes),
            () => ue(c(E).status)
          ]
        ), S(Me, H);
      }), T(() => {
        O(j, c(G)), O(Tn, `${c(P) ?? ""} saved · ${c(z) ?? ""} failed · ${c(K) ?? ""} remaining`);
      }), S(W, Ke);
    };
    D(fr, (W) => {
      a().length && W(Nn);
    });
  }
  return T(() => {
    ye = bn(U, 1, "media-upload-panel", null, ye, { "is-dragging": c(m) }), O(un, i() === "image" ? "Add images" : i() === "document" ? "Add PDF documents" : "Add files to your library"), O(ke, o() ? "New files are added to " + o() + "." : "Saved to your site library. Collections are optional."), xt = bn(Ae, 1, "media-upload-dropzone", null, xt, { "is-busy": r() }), O(hn, s() ? "Checking your session" : r() ? "Your files are uploading" : "Drop files here"), Xe.disabled = r(), A(Xe, "aria-controls", t + "-files"), A(Xe, "aria-describedby", t + "-limits"), A(Et, "id", t + "-files"), A(Et, "accept", c(w)), Et.disabled = r(), A(Et, "aria-describedby", t + "-limits"), A(vn, "id", t + "-limits"), O(Bn, i() === "document" ? "PDF · Up to 10 MB each" : i() === "image" ? "JPEG, PNG, WebP · Up to 2 MB and 20 megapixels each" : "Images: JPEG, PNG, WebP · 2 MB / 20 megapixels each. PDFs: 10 MB each.");
  }), Gi("dragover", U, dt), Gi("dragleave", U, nt), Gi("drop", U, le), I("click", Xe, () => {
    var W;
    return (W = c(y)) == null ? void 0 : W.click();
  }), I("change", Et, te), S(n, U), Vr(Fe);
}
Lr(["click", "change"]);
var Uv = M(`<div class="media-upload-panel media-video-link"><div class="media-upload-heading"><span aria-hidden="true">▷</span><h3>Add a video link</h3><p>Paste a YouTube or Vimeo link. Save it once, then reuse the video across your site.</p></div> <label>Video link</label> <input type="url" placeholder="https://www.youtube.com/watch?v=…"/> <p class="microcopy">Use the video's page or share link. No embed code or file upload needed.</p> <label>Library name <span class="muted">(optional)</span></label> <input type="text" maxlength="200" placeholder="A memorable name for this video"/> <button type="button" class="button media-upload-button"> </button></div>`);
function qv(n, e) {
  const t = As();
  Fr(e, !0);
  let i = ce(e, "url", 15, ""), r = ce(e, "name", 15, ""), s = ce(e, "busy", 3, !1), o;
  function a() {
    o == null || o.focus();
  }
  var l = { focus: a }, d = Uv(), u = v(C(d), 2), f = v(u, 2);
  ln(f, (k) => o = k, () => o);
  var h = v(f, 4), p = v(h, 2), m = v(p, 2), y = _(m, !0);
  return T(
    (k) => {
      A(u, "for", t + "-url"), A(f, "id", t + "-url"), f.disabled = s(), A(h, "for", t + "-name"), A(p, "id", t + "-name"), p.disabled = s(), m.disabled = k, O(y, s() ? "Saving video…" : "Save video to library");
    },
    [() => s() || !i().trim()]
  ), I("keydown", f, (k) => {
    k.key === "Enter" && (k.preventDefault(), i().trim() && !s() && e.onsave());
  }), Kn(f, i), I("keydown", p, (k) => {
    k.key === "Enter" && (k.preventDefault(), i().trim() && !s() && e.onsave());
  }), Kn(p, r), I("click", m, function(...k) {
    var w;
    (w = e.onsave) == null || w.apply(this, k);
  }), S(n, d), Vr(l);
}
Lr(["keydown", "click"]);
const Kv = () => globalThis.crypto.randomUUID().replaceAll("-", "");
class Hv {
  constructor({ upload: e, onItem: t = () => {
  }, onState: i = () => {
  }, onComplete: r = () => {
  }, makeKey: s = Kv }) {
    this.upload = e, this.onItem = t, this.onState = i, this.onComplete = r, this.makeKey = s, this.entries = [], this.running = !1, this.stopped = !1, this.destroyed = !1, this.controller = null;
  }
  state() {
    const e = this.entries.map(({ key: t, file: i, status: r, message: s, retryable: o, media: a }) => ({ id: t, name: i.name, bytes: i.size, status: r, message: s, retryable: o, media: a }));
    return {
      items: e,
      running: this.running,
      saved: e.filter((t) => t.status === "saved").length,
      failed: e.filter((t) => t.status === "failed").length,
      stopped: this.stopped
    };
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
        const i = gh(t.file, this.kind);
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
var Jv = M('<img alt="" loading="lazy" decoding="async"/>'), $v = M('<span><span aria-hidden="true"> </span><small> </small></span>'), Yv = M('<span class="media-selected-check" aria-hidden="true">✓</span>'), Gv = M("<time> </time>"), Xv = M('<li><button type="button"><span class="media-image-thumb"><!> <!></span> <span class="media-item-copy"><strong> </strong><small> <!></small></span> <span class="media-item-state"><span> </span><!></span></button></li>'), Qv = M('<ul aria-label="Media"></ul>');
function Zv(n, e) {
  Fr(e, !0);
  let t = ce(e, "view", 3, "grid"), i = ce(e, "standalone", 3, !1), r = ce(e, "bulk", 3, !1), s = ce(e, "busy", 3, !1), o = ce(e, "excludedIds", 19, () => []), a = ce(e, "multiple", 3, !1);
  const l = (h) => h ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(h)) : "", d = (h) => {
    var p;
    return (h.usages || []).some((m) => m.published) ? "Live" : (p = h.usages) != null && p.length ? "In use" : "Unused";
  };
  var u = Qv();
  let f;
  Zn(u, 21, () => e.items, (h) => h.id, (h, p) => {
    var m = Xv(), y = C(m);
    let k;
    var w = C(y), P = C(w);
    {
      var z = (ke) => {
        var Ae = Jv();
        T(() => A(Ae, "src", c(p).thumbnailSrc || c(p).src)), S(ke, Ae);
      }, K = se(() => ei(c(p)) === "image"), pe = (ke) => {
        var Ae = $v();
        let xt;
        var mt = C(Ae), Zt = _(mt, !0), hn = v(mt), Xe = _(hn, !0);
        T(
          (Et, vn, Bn) => {
            xt = bn(Ae, 1, "media-kind-thumbnail", null, xt, { "is-video": Et }), O(Zt, vn), O(Xe, Bn);
          },
          [
            () => ei(c(p)) === "video",
            () => ei(c(p)) === "video" ? "▷" : "PDF",
            () => mo(c(p))
          ]
        ), S(ke, Ae);
      };
      D(P, (ke) => {
        c(K) ? ke(z) : ke(pe, -1);
      });
    }
    var Oe = v(P, 2);
    {
      var G = (ke) => {
        var Ae = Yv();
        S(ke, Ae);
      }, re = se(() => e.isSelected(c(p)));
      D(Oe, (ke) => {
        c(re) && ke(G);
      });
    }
    var ue = v(w, 2), be = C(ue), te = _(be, !0), ae = v(be), dt = C(ae), nt = v(dt);
    {
      var le = (ke) => {
        var Ae = ao();
        T((xt) => O(Ae, `· ${xt ?? ""}`), [() => po(c(p).bytes)]), S(ke, Ae);
      }, Fe = se(() => ei(c(p)) !== "video");
      D(nt, (ke) => {
        c(Fe) && ke(le);
      });
    }
    var U = v(ue, 2), ye = C(U);
    let qe;
    var Ft = _(ye, !0), un = v(ye);
    {
      var fn = (ke) => {
        var Ae = Gv(), xt = _(Ae, !0);
        T(
          (mt) => {
            A(Ae, "datetime", c(p).createdAt), O(xt, mt);
          },
          [() => l(c(p).createdAt)]
        ), S(ke, Ae);
      };
      D(un, (ke) => {
        t() === "list" && c(p).createdAt && ke(fn);
      });
    }
    T(
      (ke, Ae, xt, mt, Zt, hn, Xe, Et) => {
        A(y, "data-media-id", c(p).id), A(y, "aria-pressed", ke), A(y, "aria-label", Ae), A(y, "title", xt), y.disabled = mt, k = bn(y, 1, "", null, k, { selected: Zt }), O(te, c(p).name), O(dt, hn), qe = bn(ye, 1, "media-usage-badge", null, qe, { "is-live": Xe }), O(Ft, Et);
      },
      [
        () => e.isSelected(c(p)),
        () => (r() ? e.isSelected(c(p)) ? "Deselect " : "Select " : i() ? "View details for " : "Choose ") + c(p).name,
        () => a() && o().includes(c(p).id) ? "Already in this gallery" : void 0,
        () => s() || a() && o().includes(c(p).id),
        () => e.isSelected(c(p)),
        () => ei(c(p)) === "image" ? c(p).width + " × " + c(p).height : mo(c(p)),
        () => d(c(p)) === "Live",
        () => c(p).archived ? "Archived" : d(c(p))
      ]
    ), I("click", y, (ke) => e.onchoose(c(p), ke)), S(h, m);
  }), T(() => f = bn(u, 1, "media-image-grid", null, f, { "media-list-view": t() === "list" })), S(n, u), Vr();
}
Lr(["click"]);
var e0 = M('<p class="media-copy-status" role="status"> </p>'), t0 = M('<a target="_blank" rel="noopener noreferrer"> </a>'), n0 = M("<a>Download original</a>"), i0 = M('<p class="media-access-note"><strong> </strong> </p>'), r0 = M('<p class="media-access-note">Archived. Existing placements keep working.</p>'), s0 = M('<label>Default alternative text<input maxlength="500" placeholder="Describe the image, or leave empty for decoration"/></label>'), o0 = M('<label>Default caption<textarea maxlength="1000" rows="3" placeholder="Optional context for new insertions"></textarea></label>'), a0 = M("<div><dt>Original file</dt><dd> </dd></div>"), l0 = M("<div><dt>Added</dt><dd><time> </time></dd></div>"), c0 = M('<button type="button" class="media-outline-button">Reload latest details</button>'), d0 = M('<div class="media-metadata-error" role="alert"><p> </p><!></div>'), u0 = M('<div class="media-discard" role="alert"><strong>Discard unsaved library details?</strong><p>Your changes have not been saved.</p><div><button type="button" class="media-outline-button">Discard changes</button><button type="button" class="media-text-button">Keep editing</button></div></div>'), f0 = M('<section class="media-asset-details" aria-label="Library details"><div class="media-url-field"><label> </label> <div><input class="media-copy-link" readonly=""/><button type="button" class="media-outline-button">Copy URL</button></div></div> <!> <div class="media-original-actions"><!><!></div> <!> <!> <fieldset class="media-metadata-fields"><legend>Library details</legend> <label>Library name<input maxlength="200"/></label> <!> <!> <p class="media-defaults-note">Defaults fill new insertions. Existing pages and galleries keep their own text.</p> <button type="button" class="button button-small"> </button></fieldset> <dl class="media-file-details"><!> <!></dl> <div class="media-asset-archive"><button type="button" class="media-text-button"> </button><p> </p></div> <!> <!></section>');
function h0(n, e) {
  const t = As();
  Fr(e, !0);
  let i = ce(e, "ondirtychange", 3, () => {
  }), r = ce(e, "onbusychange", 3, () => {
  });
  const s = as(() => ({
    name: e.item.name || "",
    alt: e.item.alt || "",
    caption: e.item.caption || ""
  }));
  let o = R(gn(s.name)), a = R(gn(s.alt)), l = R(gn(s.caption)), d = R(!1), u = R(""), f = R(!1), h = R(null), p = R(""), m = R(void 0), y = R(void 0), k = R(void 0);
  const w = se(() => ei(e.item)), P = se(() => c(o) !== s.name || c(a) !== s.alt || c(l) !== s.caption), z = se(() => (e.item.usages || []).some((E) => E.published)), K = se(() => new URL(e.item.src, window.location.href).href);
  fs(() => {
    i()(c(P));
  }), fs(() => {
    if (c(d))
      return r()(!0), () => r()(!1);
  }), fs(() => {
    if (!c(P)) return;
    const E = (H) => {
      H.preventDefault(), H.returnValue = "";
    };
    return window.addEventListener("beforeunload", E), () => window.removeEventListener("beforeunload", E);
  });
  function pe(E) {
    return c(d) ? !1 : c(P) ? (b(h, E, !0), Rn().then(() => {
      var H;
      return (H = c(y)) == null ? void 0 : H.focus();
    }), !1) : (E == null || E(), !0);
  }
  async function Oe() {
    if (!(c(d) || c(f) || e.item.archived || !c(P))) {
      b(d, !0), b(u, "");
      try {
        const E = await e.media.updateItem(e.item.id, {
          version: e.item.version,
          name: c(o).trim(),
          alt: c(a),
          caption: c(l)
        });
        e.onupdated(E);
      } catch (E) {
        b(f, E.status === 409), b(
          u,
          c(f) ? "This item changed elsewhere. Your edits are still here. Reload the latest details before saving again." : E.message || "The details could not be saved.",
          !0
        );
      } finally {
        b(d, !1);
      }
    }
  }
  async function G() {
    if (!(c(d) || c(P))) {
      b(d, !0), b(u, "");
      try {
        e.onupdated(await (e.item.archived ? e.media.restoreItem(e.item.id, e.item.version) : e.media.archiveItem(e.item.id, e.item.version)));
      } catch (E) {
        b(f, E.status === 409), b(u, E.message || "The item could not be updated.", !0);
      } finally {
        b(d, !1);
      }
    }
  }
  async function re() {
    var E, H;
    try {
      await navigator.clipboard.writeText(c(K)), b(
        p,
        c(w) !== "video" && !c(z) ? "File URL copied. Editors must sign in to open it." : "URL copied.",
        !0
      );
    } catch {
      b(p, "Copy the selected URL."), (E = c(m)) == null || E.focus(), (H = c(m)) == null || H.select();
    }
  }
  var ue = { requestLeave: pe }, be = f0(), te = C(be), ae = C(te), dt = _(ae, !0), nt = v(ae, 2), le = C(nt);
  ln(le, (E) => b(m, E), () => c(m));
  var Fe = v(le), U = v(te, 2);
  {
    var ye = (E) => {
      var H = e0(), X = _(H, !0);
      T(() => O(X, c(p))), S(E, H);
    };
    D(U, (E) => {
      c(p) && E(ye);
    });
  }
  var qe = v(U, 2), Ft = C(qe);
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
  var fn = v(Ft);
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
  var Ae = v(qe, 2);
  {
    var xt = (E) => {
      var H = i0(), X = C(H), Ee = _(X, !0), gt = v(X);
      T(() => {
        O(Ee, c(z) ? "Live file" : "Not published"), O(gt, ` · ${c(z) ? "Visitors can open this file." : "Visible to editors until used in published content."}`);
      }), S(E, H);
    };
    D(Ae, (E) => {
      c(w) !== "video" && E(xt);
    });
  }
  var mt = v(Ae, 2);
  {
    var Zt = (E) => {
      var H = r0();
      S(E, H);
    };
    D(mt, (E) => {
      e.item.archived && E(Zt);
    });
  }
  var hn = v(mt, 2), Xe = v(C(hn), 2), Et = v(C(Xe));
  ln(Et, (E) => b(k, E), () => c(k));
  var vn = v(Xe, 2);
  {
    var Bn = (E) => {
      var H = s0(), X = v(C(H));
      T(() => {
        A(H, "for", t + "-alt"), A(X, "id", t + "-alt");
      }), Kn(X, () => c(a), (Ee) => b(a, Ee)), S(E, H);
    };
    D(vn, (E) => {
      c(w) === "image" && E(Bn);
    });
  }
  var fr = v(vn, 2);
  {
    var Nn = (E) => {
      var H = o0(), X = v(C(H));
      T(() => {
        A(H, "for", t + "-caption"), A(X, "id", t + "-caption");
      }), Kn(X, () => c(l), (Ee) => b(l, Ee)), S(E, H);
    };
    D(fr, (E) => {
      c(w) !== "document" && E(Nn);
    });
  }
  var W = v(fr, 4), Ke = _(W, !0), Te = v(hn, 2), St = C(Te);
  {
    var Kt = (E) => {
      var H = a0(), X = v(C(H)), Ee = _(X, !0);
      T(() => O(Ee, e.item.filename)), S(E, H);
    };
    D(St, (E) => {
      e.item.filename && E(Kt);
    });
  }
  var j = v(St, 2);
  {
    var pn = (E) => {
      var H = l0(), X = v(C(H)), Ee = C(X), gt = _(Ee, !0);
      T(
        (He) => {
          A(Ee, "datetime", e.item.createdAt), O(gt, He);
        },
        [
          () => new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(e.item.createdAt))
        ]
      ), S(E, H);
    };
    D(j, (E) => {
      e.item.createdAt && E(pn);
    });
  }
  var Tn = v(Te, 2), On = C(Tn), ut = _(On, !0), Ce = v(On), en = _(Ce, !0), tn = v(Tn, 2);
  {
    var Ht = (E) => {
      var H = d0(), X = C(H), Ee = _(X, !0), gt = v(X);
      {
        var He = (Jt) => {
          var it = c0();
          I("click", it, () => pe(e.onreload)), S(Jt, it);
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
  var Gn = v(tn, 2);
  {
    var Me = (E) => {
      var H = u0(), X = v(C(H), 2), Ee = C(X), gt = v(Ee);
      ln(gt, (He) => b(y, He), () => c(y)), I("click", Ee, () => {
        const He = c(h);
        b(h, null), He == null || He();
      }), I("click", gt, () => {
        b(h, null), Rn().then(() => {
          var He;
          return (He = c(k)) == null ? void 0 : He.focus();
        });
      }), S(E, H);
    };
    D(Gn, (E) => {
      c(h) && E(Me);
    });
  }
  return T(
    (E) => {
      A(ae, "for", t + "-url"), O(dt, c(w) === "video" ? "Video URL" : "File URL"), A(le, "id", t + "-url"), vs(le, c(K)), hn.disabled = c(d) || e.item.archived, A(Xe, "for", t + "-name"), A(Et, "id", t + "-name"), W.disabled = E, O(Ke, c(d) ? "Saving…" : "Save library details"), On.disabled = c(d) || c(P) || c(f), O(ut, c(d) ? "Saving…" : e.item.archived ? "Restore media" : "Archive media"), O(en, e.item.archived ? "Restore to choose this item in new content." : "Hide from new selections. Existing content keeps working.");
    },
    [
      () => !c(P) || !c(o).trim() || c(f)
    ]
  ), I("click", le, (E) => E.currentTarget.select()), I("click", Fe, re), Kn(Et, () => c(o), (E) => b(o, E)), I("click", W, Oe), I("click", On, G), S(n, be), Vr(ue);
}
Lr(["click"]);
var p0 = M('<p class="image-adjustment-hint svelte-wbyke2">Rotation is available when the image finishes loading.</p>'), m0 = M('<button type="button" class="svelte-wbyke2"> </button>'), g0 = M('<fieldset class="image-adjustments svelte-wbyke2"><legend class="svelte-wbyke2">Image adjustments</legend> <label class="image-width-heading svelte-wbyke2">Width <span class="svelte-wbyke2"> </span></label> <div class="image-width-controls svelte-wbyke2"><input type="range" min="10" max="100" step="1" aria-label="Image width" class="svelte-wbyke2"/> <div class="image-width-number svelte-wbyke2"><input type="number" min="10" max="100" step="1" aria-label="Image width percent" class="svelte-wbyke2"/><span aria-hidden="true" class="svelte-wbyke2">%</span></div></div> <span class="image-adjustment-label svelte-wbyke2">Orientation <small class="svelte-wbyke2"> </small></span> <div class="image-orientation-controls svelte-wbyke2"><button type="button" title="Rotate 90° counterclockwise" aria-label="Rotate image left" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↶</span> Rotate left</button> <button type="button" title="Rotate 90° clockwise" aria-label="Rotate image right" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↷</span> Rotate right</button> <button type="button" aria-label="Flip image horizontally" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↔</span> Flip horizontal</button> <button type="button" aria-label="Flip image vertically" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↕</span> Flip vertical</button></div> <!> <span class="image-adjustment-label svelte-wbyke2">Position</span> <div class="image-position-controls svelte-wbyke2" role="group" aria-label="Image position"></div> <button type="button" class="image-reset-adjustments svelte-wbyke2">Reset adjustments</button></fieldset>');
function b0(n, e) {
  const t = As();
  Fr(e, !0);
  let i = ce(e, "value", 31, () => gn({
    width: null,
    rotation: 0,
    flipX: !1,
    flipY: !1,
    imageAlign: "center"
  })), r = ce(e, "size", 15, "full"), s = ce(e, "disabled", 3, !1), o = ce(e, "canRotate", 3, !1);
  const a = t + "-image-width", l = se(() => i().width ?? ({ small: 45, medium: 70, full: 100 }[r()] || 100));
  function d(U) {
    const ye = U.currentTarget.valueAsNumber;
    Number.isFinite(ye) && ye >= 10 && ye <= 100 && i({ ...i(), width: Math.round(ye) });
  }
  function u(U) {
    const ye = U.currentTarget.valueAsNumber;
    Number.isFinite(ye) && i({
      ...i(),
      width: Math.max(10, Math.min(100, Math.round(ye)))
    }), U.currentTarget.value = String(i().width ?? c(l));
  }
  function f(U) {
    !s() && o() && i({
      ...i(),
      rotation: (i().rotation + U + 360) % 360
    });
  }
  function h() {
    i({
      width: null,
      rotation: 0,
      flipX: !1,
      flipY: !1,
      imageAlign: "center"
    }), r("full");
  }
  var p = g0(), m = v(C(p), 2), y = v(C(m)), k = _(y), w = v(m, 2), P = C(w), z = v(P, 2), K = C(z), pe = v(w, 2), Oe = v(C(pe)), G = _(Oe), re = v(pe, 2), ue = C(re), be = v(ue, 2), te = v(be, 2), ae = v(te, 2), dt = v(re, 2);
  {
    var nt = (U) => {
      var ye = p0();
      S(U, ye);
    };
    D(dt, (U) => {
      o() || U(nt);
    });
  }
  var le = v(dt, 4);
  Zn(le, 20, () => ["left", "center", "right"], Ni, (U, ye) => {
    var qe = m0(), Ft = _(qe, !0);
    T(
      (un) => {
        A(qe, "aria-label", "Align image " + ye), A(qe, "aria-pressed", i().imageAlign === ye), O(Ft, un);
      },
      [() => ye[0].toUpperCase() + ye.slice(1)]
    ), I("click", qe, () => {
      i({ ...i(), imageAlign: ye });
    }), S(U, qe);
  });
  var Fe = v(le, 2);
  T(() => {
    p.disabled = s(), A(m, "for", a), O(k, `${c(l) ?? ""}%`), A(P, "id", a), vs(P, c(l)), vs(K, c(l)), O(G, `${i().rotation ?? ""}°`), ue.disabled = s() || !o(), be.disabled = s() || !o(), A(te, "aria-pressed", i().flipX), A(ae, "aria-pressed", i().flipY);
  }), I("input", P, d), I("input", K, d), I("change", K, u), I("click", ue, () => f(-90)), I("click", be, () => f(90)), I("click", te, () => {
    i({ ...i(), flipX: !i().flipX });
  }), I("click", ae, () => {
    i({ ...i(), flipY: !i().flipY });
  }), I("click", Fe, h), S(n, p), Vr();
}
Lr(["input", "change", "click"]);
const y0 = /^[a-f0-9]{64}\.(jpg|png|webp|pdf|vid)$/, wa = /^[a-f0-9]{32}$/, ss = (n, e, t, i) => t.includes(n.get(e)) ? n.get(e) : i;
function w1(n) {
  const e = n.searchParams, t = e.get("gallery"), i = e.get("folderId"), r = e.get("offset") || "";
  return {
    galleries: e.get("view") === "galleries" || wa.test(t || ""),
    gallery: wa.test(t || "") ? t : null,
    asset: y0.test(e.get("asset") || "") ? e.get("asset") : null,
    tab: ss(e, "view", ["upload", "video"], "library"),
    search: (e.get("q") || "").slice(0, 200),
    filter: i === "unfiled" ? { kind: "unfiled" } : wa.test(i || "") ? { kind: "folder", id: i } : { kind: "all" },
    kind: ss(e, "kind", ["image", "document", "video"], "all"),
    status: ss(e, "status", ["archived"], "active"),
    usage: ss(e, "usage", ["unused", "live"], "all"),
    sort: ss(e, "sort", ["oldest", "name", "size"], "newest"),
    offset: /^\d{1,6}$/.test(r) && Number(r) <= hs ? Number(r) : 0
  };
}
function Tf({ tab: n, asset: e, search: t, filter: i, kind: r, status: s, usage: o, sort: a, offset: l }) {
  return {
    view: n !== "library" && n,
    asset: n === "library" && e,
    q: t == null ? void 0 : t.trim(),
    folderId: (i == null ? void 0 : i.kind) === "folder" ? i.id : (i == null ? void 0 : i.kind) === "unfiled" && "unfiled",
    kind: r !== "all" && r,
    status: s !== "active" && s,
    usage: o !== "all" && o,
    sort: a !== "newest" && a,
    offset: n === "library" && l <= hs && l
  };
}
function v0(n, e, t = window.location.href) {
  const i = new URL(n, t);
  i.searchParams.set("back[from]", "media");
  for (const [r, s] of Object.entries(Tf(e)))
    s && r !== "view" && i.searchParams.set("back[" + (r === "status" ? "mediaStatus" : r) + "]", s);
  return i.pathname + i.search + i.hash;
}
function x1(n) {
  try {
    const e = new URL(window.location.href), t = e.searchParams, i = { ...Tf(n), gallery: n.gallery };
    for (const [r, s] of Object.entries(i))
      s ? t.set(r, s) : t.delete(r);
    e.href !== window.location.href && window.history.replaceState(window.history.state, "", e);
  } catch {
  }
}
var k0 = M('<div class="image-dialog-heading"><div><p class="eyebrow">Your site’s media</p><h2> </h2><p class="media-library-intro">Upload once. Reuse across pages and posts. Collections are optional.</p></div> <button type="button" class="icon-button">×</button></div>'), w0 = M('<button type="button" role="tab"> </button>'), x0 = M('<div class="media-library-tabs" role="tablist" tabindex="-1" aria-label="Media source"></div>'), S0 = M('<button type="button" class="media-mobile-folders">Browse collections <span aria-hidden="true"> </span></button>'), ld = M('<button type="button"> </button>'), C0 = M('<button type="button"><span> </span><small> </small></button>'), M0 = M('<details class="media-collection-tools"><summary>Rename collection</summary> <div class="media-folder-create"><label>Collection name</label> <input type="text" maxlength="80"/> <button type="button" class="media-outline-button">Save name</button></div></details>'), E0 = M('<p class="media-inline-error" role="alert"> </p><button type="button" class="media-text-button">Reload collections</button>', 1), N0 = M('<div class="media-kind-filters" role="group" aria-label="Media type"></div>'), T0 = M('<label>Usage<select aria-label="Filter by usage"><option>Any usage</option><option>Unused</option><option>Used in live content</option></select></label> <label>Sort<select aria-label="Sort media"><option>Newest first</option><option>Oldest first</option><option>Name A–Z</option><option>Largest files</option></select></label>', 1), O0 = M('<div class="media-browser-actions"><button type="button" class="media-outline-button"> </button> <button type="button" class="media-outline-button"> </button></div>'), A0 = M('<div class="media-browse-controls"><!></div>'), D0 = M('<div class="media-browse-controls media-extra-filters"><!> <label>Status<select aria-label="Filter by status"><option>Active</option><option>Archived</option></select></label></div>'), _0 = M('<div class="media-mobile-selection"><span role="status"> </span><button type="button" class="media-outline-button">Actions ↓</button></div>'), I0 = M('<div class="media-library-error" role="alert"><p> </p><button type="button" class="media-outline-button">Retry file details</button> <button type="button" class="media-text-button">Dismiss</button></div>'), R0 = M('<p class="media-loading" role="status">Opening file details…</p>'), P0 = M('<p class="media-browser-note"> </p>'), z0 = M('<div class="media-library-error" role="alert"><p> </p><button type="button" class="media-outline-button">Retry loading media</button></div>'), B0 = M('<div class="media-filter-summary"><span role="status"> </span><button type="button" class="media-text-button">Clear filters</button></div>'), L0 = M("<p>Try another search or clear the filters to browse the library.</p>"), F0 = M('<button type="button" class="media-outline-button">Upload files</button>'), V0 = M('<button type="button" class="media-outline-button">Add video link</button>'), j0 = M("<p> </p><div><!><!></div>", 1), W0 = M('<div class="media-library-empty"><h4> </h4> <!></div>'), U0 = M('<p class="media-loading" role="status">Loading media…</p>'), q0 = M('<button type="button" class="media-outline-button">Load earlier files</button>'), K0 = M('<button type="button" class="media-outline-button"> </button>'), H0 = M('<div class="media-pagination"><!><span> </span><!></div>'), J0 = M('<div class="media-library-panel"><aside aria-label="Browse media"><!> <span class="media-section-label">Library</span> <button type="button"> </button> <!> <button type="button">No collection</button> <span class="media-section-label">Collections</span> <!> <details class="media-collection-tools"><summary>New collection</summary> <div class="media-folder-create"><label>Collection name</label> <input type="text" maxlength="80" placeholder="For example, Brand assets"/> <button type="button" class="media-outline-button"> </button></div></details> <!> <!></aside> <section class="media-image-browser" tabindex="-1"><div class="media-browser-heading"><h3> </h3><label class="sr-only">Search media</label><input type="search" maxlength="200" placeholder="Search media"/></div> <!> <div class="media-results-toolbar"><!> <!> <div class="media-view-controls" role="group" aria-label="Media view"><button type="button" aria-label="Grid view">▦ <span>Grid</span></button><button type="button" aria-label="List view">☷ <span>List</span></button></div> <!></div> <!> <!> <!> <!> <!> <!> <!> <!> <!></section></div>'), $0 = M('<div class="media-source-panel" role="tabpanel"><!></div>'), cd = M("<li> </li>"), dd = M("<option> </option>"), Y0 = M('<button type="button" class="media-outline-button">Restore selected</button>'), G0 = M('<button type="button" class="media-outline-button">Archive selected</button><p class="media-bulk-note">Archiving hides files from new selections. Existing content keeps working.</p>', 1), X0 = M('<p class="media-bulk-note">Select 1–20 active images to create a gallery.</p>'), Q0 = M('<button type="button" class="button button-small">Create gallery</button><!>', 1), Z0 = M('<ul class="media-bulk-names"><!><!></ul> <label>Collection<select aria-label="Collection for selected files"><option disabled="">Choose collection</option><option>No collection</option><!></select></label> <button type="button" class="media-outline-button">Move selected</button> <!> <!>', 1), ek = M('<button type="button" class="media-outline-button">Reload library</button>'), tk = M('<div class="media-metadata-error" role="alert"><p> </p><!></div>'), nk = M('<aside class="media-placement media-bulk-panel" tabindex="-1" aria-label="Selected files"><button type="button" class="media-text-button media-back-to-library">← Back to files</button> <h3> </h3> <div class="media-bulk-selection"><button type="button" class="media-text-button"> </button><button type="button" class="media-text-button">Clear selection</button></div> <p class="media-bulk-note">Choose files in the results. Load more to include additional visible files.</p> <!> <!></aside>'), ik = M('<div class="media-inspector-paging" role="group" aria-label="Browse file details"><button type="button" class="media-outline-button" aria-label="Previous file">←</button> <span role="status"> </span> <button type="button" class="media-outline-button" aria-label="Next file">→</button></div>'), rk = M('<div class="media-inspector-heading"><h3>File details</h3><button type="button" class="media-outline-button" aria-label="Close file details">×</button></div> <!>', 1), sk = M('<img class="media-manager-preview" alt=""/>'), ok = M("<figcaption> </figcaption>"), ak = M('<div class="image-adjustment-preview writing-document svelte-1sngmk0"><figure class="content-image"><div><img/></div> <!></figure></div>'), lk = M('<a class="media-outline-button">Download PDF ↗</a>'), ck = M('<div class="media-document-preview"><span aria-hidden="true">PDF</span><strong> </strong><small> </small><!></div>'), dk = M('<iframe allow="fullscreen; picture-in-picture" allowfullscreen="" referrerpolicy="strict-origin-when-cross-origin"></iframe>'), uk = M('<button type="button" aria-label="Preview video"><span aria-hidden="true">▷</span>Preview video</button>'), fk = M('<div class="media-video-preview"><!></div> <p class="microcopy"> </p>', 1), hk = M('<div class="media-selected-info"><strong> </strong><small> <!><!></small></div>'), pk = M('<p class="media-selected-info"> </p>'), mk = M(`<p class="media-placement-note">Choose several images. Set their order, captions, and alternative text in the gallery's next step.</p>`), gk = M('<label>Caption<input maxlength="1000" placeholder="A little context, if it helps"/></label> <label>Display size<select><option>Full content width</option><option>Medium</option><option>Small</option></select></label> <!> <p class="media-placement-note">Caption, alternative text, alignment, and sizing apply to this placement only.</p>', 1), bk = M('<p class="media-placement-note"> </p>'), yk = M('<label>Alternative text<input maxlength="500" placeholder="Describe what matters in the image"/></label><p class="microcopy">Leave empty for decoration.</p> <!>', 1), vk = M('<label>Caption<input maxlength="1000" placeholder="A little context, if it helps"/></label>'), kk = M('<label> <input maxlength="200"/></label> <!> <p class="media-placement-note"> </p>', 1), wk = M("<div><dt>Added</dt><dd> </dd></div>"), xk = M('<dl class="media-file-details"><div><dt>Type</dt><dd> </dd></div><!></dl> <p class="media-placement-note">Placement text and presentation are set when you insert this item into content.</p>', 1), Sk = M("<a> </a>"), Ck = M("<strong> </strong>"), Mk = M("<li><!><small> <!></small></li>"), Ek = M("<ul></ul>"), Nk = M("<p>Not used in saved content yet.</p>"), Tk = M('<details class="media-selected-folder"><summary>Organize in a collection</summary><label>Collection<select><option>No collection</option><!></select></label><button type="button" class="media-outline-button"> </button></details> <div class="media-usage"><span class="media-section-label">Used in</span><!></div>', 1), Ok = M('<button type="button" class="media-text-button media-back-to-library">← Back to library</button> <!> <!> <!> <!> <!>', 1), Ak = M('<div class="media-placement-empty"><span aria-hidden="true">▧</span><h3> </h3><p>Select an item to see its details and where it is used. Organize it into a collection whenever you need.</p></div>'), Dk = M('<aside class="media-placement" tabindex="-1"><!></aside>'), _k = M('<div class="media-discard media-upload-discard svelte-1sngmk0" tabindex="-1" role="alertdialog" aria-modal="false"><strong> </strong><p>Saved files stay in your library. Any unfinished files will no longer be available to retry in this batch.</p><div><button type="button" class="media-outline-button"> </button><button type="button" class="media-text-button">Keep current batch</button></div></div>'), Ik = M('<p class="media-archived-choice">This item is archived. Existing placements keep working. <button type="button" class="media-text-button">Restore to use</button></p>'), Rk = M('· <button type="button" class="media-text-button">Clear selection</button>', 1), Pk = M('<p class="media-selection-count" role="status"> <!></p>'), zk = M('<p class="media-inline-error" role="alert"> </p>'), Bk = M('<p class="media-saved-notice" role="status"> </p>'), Lk = M("<p>Media is shared with this site. Collections do not affect existing links.</p>"), Fk = M('<div class="image-dialog-actions"><button type="button" class="button button-secondary"> </button><button class="button button-primary" type="submit"> </button></div>'), Vk = M('<div class="media-library-footer"><div><!><!><!></div> <!></div>'), jk = M('<form><!> <!> <div><div class="media-library-main"><!></div> <!></div> <!> <!></form>'), Wk = M('<div class="media-heading-actions"><button type="button" class="button button-secondary" data-media-tab="video">Add video link</button><button type="button" class="button" data-media-tab="upload">Add media</button></div>'), Uk = M('<div class="page-heading"><div><h1> </h1><p class="muted"> </p></div> <!></div> <section aria-label="Site media library"><!></section>', 1), qk = M('<dialog class="image-dialog media-library-dialog"><!></dialog>');
function Kk(n, e) {
  const t = As();
  Fr(e, !0);
  const i = (g) => {
    var x = jk(), F = C(x);
    {
      var Q = (ze) => {
        var me = k0(), vt = C(me), Qe = v(C(vt)), Ze = _(Qe, !0), _e = v(vt, 2);
        T(() => {
          O(Ze, c(si) ? "Edit " + c(Fs) : c(bt) ? "Choose gallery images" : c(Xn) ? m() === "Use featured image" ? "Choose a featured image" : "Choose an image" : c(le) === "video" ? "Choose a video" : c(le) === "document" ? "Choose a PDF" : "Choose an image"), A(_e, "aria-label", c(Ee) ? "Stop upload and close media dialog" : "Close media dialog"), _e.disabled = c(gt) || c(He) || c(Jt);
        }), I("click", _e, ea), S(ze, me);
      };
      D(F, (ze) => {
        d() || ze(Q);
      });
    }
    var De = v(F, 2);
    {
      var at = (ze) => {
        var me = x0();
        Zn(me, 21, () => c(Hr), Ni, (vt, Qe) => {
          var Ze = w0(), _e = _(Ze, !0);
          T(() => {
            A(Ze, "id", t + "-media-tab-" + c(Qe)), A(Ze, "data-media-tab", c(Qe)), Ze.disabled = c(J), A(Ze, "aria-selected", c(ae) === c(Qe)), A(Ze, "aria-controls", t + "-media-panel-" + c(Qe)), A(Ze, "tabindex", c(ae) === c(Qe) ? 0 : -1), O(_e, c(Qe) === "library" ? "Library" : c(Qe) === "upload" ? "Upload files" : "Video link");
          }), I("click", Ze, () => Ki(c(Qe))), S(vt, Ze);
        }), I("keydown", me, nh), S(ze, me);
      };
      D(De, (ze) => {
        (!d() || c(ae) !== "library") && ze(at);
      });
    }
    var _t = v(De, 2);
    let kn;
    var oi = C(_t), ta = C(oi);
    {
      var Gr = (ze) => {
        var me = J0(), vt = C(me);
        let Qe;
        var Ze = C(vt);
        {
          var _e = (B) => {
            var L = S0(), Z = v(C(L)), fe = _(Z, !0);
            T(() => {
              A(L, "aria-expanded", c(Tn)), O(fe, c(Tn) ? "−" : "+");
            }), I("click", L, () => {
              b(Tn, !c(Tn));
            }), S(B, L);
          };
          D(Ze, (B) => {
            d() && B(_e);
          });
        }
        var Ie = v(Ze, 4);
        let rn;
        var sn = _(Ie, !0), ht = v(Ie, 2);
        {
          var xi = (B) => {
            var L = ld();
            let Z;
            var fe = _(L, !0);
            T(() => {
              A(L, "aria-pressed", c(Ce).kind === "page"), L.disabled = c(J), Z = bn(L, 1, "", null, Z, { active: c(Ce).kind === "page" }), O(fe, "Used in this " + c(Oe));
            }), I("click", L, () => $r({ kind: "page" })), S(B, L);
          };
          D(ht, (B) => {
            var L;
            !d() && ((L = e.config.page) == null ? void 0 : L.version) > 0 && B(xi);
          });
        }
        var Wn = v(ht, 2);
        let Si;
        var we = v(Wn, 4);
        Zn(we, 17, () => c(pn), Ni, (B, L) => {
          var Z = C0();
          let fe;
          var de = C(Z), Ne = _(de, !0), lt = v(de), Pt = _(lt, !0);
          T(() => {
            A(Z, "aria-pressed", c(Ce).kind === "folder" && c(Ce).id === c(L).id), Z.disabled = c(J), fe = bn(Z, 1, "", null, fe, {
              active: c(Ce).kind === "folder" && c(Ce).id === c(L).id
            }), O(Ne, c(L).name), A(lt, "title", c(ft) === "archived" ? "Archived media in this collection" : "Active media in this collection"), O(Pt, c(ft) === "archived" ? c(L).archivedCount ?? 0 : c(L).count ?? 0);
          }), I("click", Z, () => $r({ kind: "folder", id: c(L).id })), S(B, Z);
        });
        var je = v(we, 2), st = v(C(je), 2), wn = C(st), Vt = v(wn, 2), on = v(Vt, 2), Yt = _(on, !0), It = v(je, 2);
        {
          var Ji = (B) => {
            var L = M0(), Z = v(C(L), 2), fe = C(Z), de = v(fe, 2), Ne = v(de, 2);
            T(
              (lt) => {
                A(fe, "for", t + "-media-rename-folder"), A(de, "id", t + "-media-rename-folder"), de.disabled = c(J), Ne.disabled = lt;
              },
              [
                () => c(J) || !c(At).trim() || c(At).trim() === c(Ls).name
              ]
            ), I("keydown", de, (lt) => {
              lt.key === "Enter" && (lt.preventDefault(), Ws(!0));
            }), Kn(de, () => c(At), (lt) => b(At, lt)), I("click", Ne, () => Ws(!0)), S(B, L);
          };
          D(It, (B) => {
            c(Ls) && B(Ji);
          });
        }
        var $i = v(It, 2);
        {
          var ge = (B) => {
            var L = E0(), Z = Mt(L), fe = _(Z, !0), de = v(Z);
            T(() => O(fe, c(H))), I("click", de, ki), S(B, L);
          };
          D($i, (B) => {
            c(H) && B(ge);
          });
        }
        var ve = v(vt, 2), Pe = C(ve), et = C(Pe), $e = _(et, !0), We = v(et), he = v(We), ne = v(Pe, 2);
        {
          var q = (B) => {
            var L = N0();
            Zn(
              L,
              20,
              () => [
                ["all", "All"],
                ["image", "Images"],
                ["video", "Videos"],
                ["document", "PDFs"]
              ],
              Ni,
              (Z, fe) => {
                var de = ld(), Ne = _(de, !0);
                T(() => {
                  A(de, "aria-pressed", c(Fe) === fe[0]), de.disabled = c(J), O(Ne, fe[1]);
                }), I("click", de, () => eh(fe[0])), S(Z, de);
              }
            ), S(B, L);
          };
          D(ne, (B) => {
            c(le) === "all" && B(q);
          });
        }
        var Y = v(ne, 2);
        {
          const B = (L) => {
            var Z = T0(), fe = Mt(Z), de = v(C(fe)), Ne = C(de);
            Ne.value = Ne.__value = "all";
            var lt = v(Ne);
            lt.value = lt.__value = "unused";
            var Pt = v(lt);
            Pt.value = Pt.__value = "live";
            var pt;
            wr(de);
            var an = v(fe, 2), qn = v(C(an)), Qr = C(qn);
            Qr.value = Qr.__value = "newest";
            var vr = v(Qr);
            vr.value = vr.__value = "oldest";
            var Zr = v(vr);
            Zr.value = Zr.__value = "name";
            var $s = v(Zr);
            $s.value = $s.__value = "size";
            var kr;
            wr(qn), T(() => {
              de.disabled = c(J), pt !== (pt = c(Re)) && (de.value = (de.__value = pt) ?? "", Gs(de, pt)), qn.disabled = c(J), kr !== (kr = c(Je)) && (qn.value = (qn.__value = kr) ?? "", Gs(qn, kr));
            }), I("change", de, (es) => Go("usage", es.currentTarget.value)), I("change", qn, (es) => Go("sort", es.currentTarget.value)), S(L, Z);
          };
          var xe = C(Y);
          {
            var Be = (L) => {
              var Z = O0(), fe = C(Z), de = _(fe), Ne = v(fe, 2), lt = _(Ne, !0);
              T(() => {
                A(fe, "aria-controls", t + "-filters"), A(fe, "aria-expanded", c(On)), O(de, `Filters${c(ft) === "archived" || c(Re) !== "all" || c(Je) !== "newest" ? " •" : ""}`), Ne.disabled = c(J), A(Ne, "aria-pressed", c(mn)), O(lt, c(mn) ? "Finish selection" : "Select files");
              }), I("click", fe, () => {
                b(On, !c(On));
              }), I("click", Ne, jf), S(L, Z);
            };
            D(xe, (L) => {
              d() && L(Be);
            });
          }
          var Rt = v(xe, 2);
          {
            var Ye = (L) => {
              var Z = A0(), fe = C(Z);
              B(fe), S(L, Z);
            };
            D(Rt, (L) => {
              d() || L(Ye);
            });
          }
          var tt = v(Rt, 2), ot = C(tt), Ge = v(ot), Dn = v(tt, 2);
          {
            var _n = (L) => {
              var Z = D0(), fe = C(Z);
              B(fe);
              var de = v(fe, 2), Ne = v(C(de)), lt = C(Ne);
              lt.value = lt.__value = "active";
              var Pt = v(lt);
              Pt.value = Pt.__value = "archived";
              var pt;
              wr(Ne), T(() => {
                A(Z, "id", t + "-filters"), A(Z, "hidden", !c(On)), Ne.disabled = c(J), pt !== (pt = c(ft)) && (Ne.value = (Ne.__value = pt) ?? "", Gs(Ne, pt));
              }), I("change", Ne, (an) => Go("status", an.currentTarget.value)), S(L, Z);
            };
            D(Dn, (L) => {
              d() && L(_n);
            });
          }
          T(
            (L) => {
              A(ot, "aria-pressed", c(zs) === "grid"), A(Ge, "aria-pressed", c(zs) === "list");
            },
            [() => c(J) || !c(Ot).trim()]
          ), I("click", ot, () => Ol("grid")), I("click", Ge, () => Ol("list"));
        }
        var ai = v(Y, 2);
        {
          var Ci = (B) => {
            var L = _0(), Z = C(L), fe = _(Z), de = v(Z);
            T(() => {
              O(fe, `${c(rt).length ?? ""} selected`), A(de, "aria-controls", t + "-selected-files");
            }), I("click", de, Vf), S(B, L);
          };
          D(ai, (B) => {
            d() && c(mn) && B(Ci);
          });
        }
        var Mi = v(ai, 2);
        {
          var Ei = (B) => {
            var L = I0(), Z = C(L), fe = _(Z, !0), de = v(Z), Ne = v(de, 2);
            T(() => O(fe, c(nt))), I("click", de, El), I("click", Ne, Jr), S(B, L);
          }, Xr = (B) => {
            var L = R0();
            S(B, L);
          };
          D(Mi, (B) => {
            c(nt) ? B(Ei) : c(dt) && B(Xr, 1);
          });
        }
        var In = v(Mi, 2);
        {
          var Hs = (B) => {
            var L = P0(), Z = _(L);
            T(() => O(Z, `Media used in the saved draft or live version of this ${c(Oe) ?? ""}. New placements appear here after saving.`)), S(B, L);
          };
          D(In, (B) => {
            c(Ce).kind === "page" && B(Hs);
          });
        }
        var Js = v(In, 2);
        {
          var ia = (B) => {
            var L = z0(), Z = C(L), fe = _(Z, !0), de = v(Z);
            T(() => O(fe, c(E))), I("click", de, () => {
              var Ne;
              return Ct(!0, c(Ht), ((Ne = c(j)) == null ? void 0 : Ne.id) || c(dt));
            }), S(B, L);
          };
          D(Js, (B) => {
            c(E) && B(ia);
          });
        }
        var xn = v(Js, 2);
        {
          var Un = (B) => {
            var L = B0(), Z = C(L), fe = _(Z), de = v(Z);
            T(
              (Ne) => O(fe, `${c(tn) ?? ""} ${c(tn) === 1 ? "result" : "results"}${Ne ?? ""}${c(ft) === "archived" ? " · Archived" : ""}${c(Re) === "unused" ? " · Unused" : c(Re) === "live" ? " · Used in live content" : ""}`),
              [
                () => c(en).trim() ? " for “" + c(en).trim() + "”" : ""
              ]
            ), I("click", de, Lf), S(B, L);
          };
          D(xn, (B) => {
            c(Ko) && !c(Me) && !c(E) && B(Un);
          });
        }
        var yr = v(xn, 2);
        {
          var ch = (B) => {
            var L = W0(), Z = C(L), fe = _(Z, !0), de = v(Z, 2);
            {
              var Ne = (Pt) => {
                var pt = L0();
                S(Pt, pt);
              }, lt = (Pt) => {
                var pt = j0(), an = Mt(pt), qn = _(an, !0), Qr = v(an), vr = C(Qr);
                {
                  var Zr = (Yi) => {
                    var ts = F0();
                    I("click", ts, () => Ki("upload")), S(Yi, ts);
                  };
                  D(vr, (Yi) => {
                    c(le) !== "video" && Yi(Zr);
                  });
                }
                var $s = v(vr);
                {
                  var kr = (Yi) => {
                    var ts = V0();
                    I("click", ts, () => Ki("video")), S(Yi, ts);
                  }, es = se(() => ["all", "video"].includes(c(le)));
                  D($s, (Yi) => {
                    c(es) && Yi(kr);
                  });
                }
                T(() => O(qn, c(le) === "video" ? "Add a YouTube or Vimeo link to get started." : "Upload a file to use it across your site.")), S(Pt, pt);
              };
              D(de, (Pt) => {
                c(Ko) ? Pt(Ne) : Pt(lt, -1);
              });
            }
            T((Pt) => O(fe, Pt), [
              () => c(en).trim() ? "No media matches your search." : c(ft) === "archived" ? "No archived media here." : c(Ce).kind === "page" ? "No media saved on this " + c(Oe) + " yet." : c(Ko) ? "No matching media." : "Your library is empty."
            ]), S(B, L);
          };
          D(yr, (B) => {
            !c(Me) && !c(E) && !c(ut).length && B(ch);
          });
        }
        var zl = v(yr, 2);
        {
          let B = se(() => d() && c(mn));
          Zv(zl, {
            get items() {
              return c(ut);
            },
            get view() {
              return c(zs);
            },
            get standalone() {
              return d();
            },
            get bulk() {
              return c(B);
            },
            get busy() {
              return c(J);
            },
            get excludedIds() {
              return p();
            },
            get multiple() {
              return c(bt);
            },
            isSelected: Af,
            onchoose: (L, Z) => Vs(L, !1, d() && Z.detail === 0)
          });
        }
        var Bl = v(zl, 2);
        {
          var dh = (B) => {
            var L = U0();
            S(B, L);
          };
          D(Bl, (B) => {
            c(Me) && B(dh);
          });
        }
        var uh = v(Bl, 2);
        {
          var fh = (B) => {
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
            var de = v(Z), Ne = _(de), lt = v(de);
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
            T(() => O(Ne, `${(c(Ht) > 0 ? c(Ht) + 1 + "–" + c(Gn) : c(ut).length) ?? ""} of ${c(tn) ?? ""} items`)), S(B, L);
          };
          D(uh, (B) => {
            c(ut).length && B(fh);
          });
        }
        ln(ve, (B) => b(re, B), () => c(re)), T(
          (B) => {
            A(me, "id", t + "-media-panel-library"), A(me, "role", d() ? "region" : "tabpanel"), A(me, "aria-label", d() ? "Browse files" : void 0), A(me, "aria-labelledby", d() ? void 0 : t + "-media-tab-library"), Qe = bn(vt, 1, "media-folder-sidebar", null, Qe, { collapsed: d() && !c(Tn) }), A(Ie, "aria-pressed", c(Ce).kind === "all"), Ie.disabled = c(J), rn = bn(Ie, 1, "", null, rn, { active: c(Ce).kind === "all" }), O(sn, c(xl)), A(Wn, "aria-pressed", c(Ce).kind === "unfiled"), Wn.disabled = c(J), Si = bn(Wn, 1, "", null, Si, { active: c(Ce).kind === "unfiled" }), A(wn, "for", t + "-media-new-folder"), A(Vt, "id", t + "-media-new-folder"), Vt.disabled = c(J), on.disabled = B, O(Yt, c(gt) ? "Saving…" : "Create collection"), A(ve, "aria-label", c(Sl)), O($e, c(Sl)), A(We, "for", t + "-media-image-search"), A(he, "id", t + "-media-image-search"), vs(he, c(en));
          },
          [() => c(J) || !c(Ot).trim()]
        ), I("click", Ie, () => $r({ kind: "all" })), I("click", Wn, () => $r({ kind: "unfiled" })), I("keydown", Vt, (B) => {
          B.key === "Enter" && (B.preventDefault(), Ws());
        }), Kn(Vt, () => c(Ot), (B) => b(Ot, B)), I("click", on, () => Ws()), I("input", he, Ff), I("keydown", he, (B) => {
          B.key === "Enter" && (B.preventDefault(), Ct(!0));
        }), S(ze, me);
      }, Us = (ze) => {
        var me = $0(), vt = C(me);
        {
          var Qe = (_e) => {
            {
              let Ie = se(() => {
                var ht;
                return ((ht = c(Ls)) == null ? void 0 : ht.name) || "";
              }), rn = se(() => d() ? [] : c(bt) ? c(yt).map((ht) => ht.id) : c(j) ? [c(j).id] : []), sn = se(() => c(bt) ? null : Il);
              ln(
                Wv(_e, {
                  get kind() {
                    return c(le);
                  },
                  get busy() {
                    return c(J);
                  },
                  get checkingSession() {
                    return c(mt);
                  },
                  get collectionName() {
                    return c(Ie);
                  },
                  get items() {
                    return c(Et);
                  },
                  get selectedIds() {
                    return c(rn);
                  },
                  onfiles: Gf,
                  onstop: Zo,
                  onretry: Xf,
                  onclear: Qf,
                  onview: Il,
                  get onreview() {
                    return c(sn);
                  },
                  get continueLabel() {
                    return c(fr);
                  }
                }),
                (ht) => b(Zt, ht, !0),
                () => c(Zt)
              );
            }
          }, Ze = (_e) => {
            ln(
              qv(_e, {
                get busy() {
                  return c(J);
                },
                onsave: Zf,
                get url() {
                  return c(fn);
                },
                set url(Ie) {
                  b(fn, Ie, !0);
                },
                get name() {
                  return c(ke);
                },
                set name(Ie) {
                  b(ke, Ie, !0);
                }
              }),
              (Ie) => b(xt, Ie, !0),
              () => c(xt)
            );
          };
          D(vt, (_e) => {
            c(ae) === "upload" ? _e(Qe) : _e(Ze, -1);
          });
        }
        T(() => {
          A(me, "id", t + "-media-panel-" + c(ae)), A(me, "aria-labelledby", t + "-media-tab-" + c(ae));
        }), S(ze, me);
      };
      D(ta, (ze) => {
        c(ae) === "library" ? ze(Gr) : ze(Us, -1);
      });
    }
    var na = v(oi, 2);
    {
      var Hi = (ze) => {
        var me = nk(), vt = C(me), Qe = v(vt, 2), Ze = _(Qe), _e = v(Qe, 2), Ie = C(_e), rn = _(Ie), sn = v(Ie), ht = v(_e, 4);
        {
          var xi = (we) => {
            var je = Z0(), st = Mt(je), wn = C(st);
            Zn(wn, 17, () => c(rt).slice(0, 5), Ni, (ne, q) => {
              var Y = cd(), xe = _(Y, !0);
              T(() => O(xe, c(q).name)), S(ne, Y);
            });
            var Vt = v(wn);
            {
              var on = (ne) => {
                var q = cd(), Y = _(q);
                T(() => O(Y, `+${c(rt).length - 5} more`)), S(ne, q);
              };
              D(Vt, (ne) => {
                c(rt).length > 5 && ne(on);
              });
            }
            var Yt = v(st, 2), It = v(C(Yt)), Ji = C(It);
            Ji.value = Ji.__value = "__choose__";
            var $i = v(Ji);
            $i.value = $i.__value = "";
            var ge = v($i);
            Zn(ge, 17, () => c(pn), Ni, (ne, q) => {
              var Y = dd(), xe = _(Y, !0), Be = {};
              T(() => {
                O(xe, c(q).name), Be !== (Be = c(q).id) && (Y.value = (Y.__value = Be) ?? "");
              }), S(ne, Y);
            }), wr(It);
            var ve = v(Yt, 2), Pe = v(ve, 2);
            {
              var et = (ne) => {
                var q = Y0();
                T(() => q.disabled = c(J) || c(yi)), I("click", q, () => Xo("restore")), S(ne, q);
              }, $e = (ne) => {
                var q = G0(), Y = Mt(q);
                T(() => Y.disabled = c(J) || c(yi)), I("click", Y, () => Xo("archive")), S(ne, q);
              };
              D(Pe, (ne) => {
                c(ft) === "archived" ? ne(et) : ne($e, -1);
              });
            }
            var We = v(Pe, 2);
            {
              var he = (ne) => {
                var q = Q0(), Y = Mt(q), xe = v(Y);
                {
                  var Be = (Rt) => {
                    var Ye = X0();
                    S(Rt, Ye);
                  };
                  D(xe, (Rt) => {
                    c(qo) || Rt(Be);
                  });
                }
                T(() => Y.disabled = c(J) || !c(qo)), I("click", Y, Kf), S(ne, q);
              };
              D(We, (ne) => {
                P() && ne(he);
              });
            }
            T(() => {
              It.disabled = c(J), ve.disabled = c(J) || c(yi) || c(Ur) === "__choose__";
            }), Ll(It, () => c(Ur), (ne) => b(Ur, ne)), I("click", ve, () => Xo("move")), S(we, je);
          };
          D(ht, (we) => {
            c(rt).length && we(xi);
          });
        }
        var Wn = v(ht, 2);
        {
          var Si = (we) => {
            var je = tk(), st = C(je), wn = _(st, !0), Vt = v(st);
            {
              var on = (Yt) => {
                var It = ek();
                I("click", It, qf), S(Yt, It);
              };
              D(Vt, (Yt) => {
                c(yi) && Yt(on);
              });
            }
            T(() => O(wn, c(bi))), S(we, je);
          };
          D(Wn, (we) => {
            c(bi) && we(Si);
          });
        }
        ln(me, (we) => b(be, we), () => c(be)), T(() => {
          A(me, "id", t + "-selected-files"), O(Ze, `${c(rt).length ?? ""} ${c(rt).length === 1 ? "file" : "files"} selected`), Ie.disabled = c(J) || !c(ut).length, O(rn, `Select visible${c(ut).length > qi ? " (up to " + qi + ")" : ""}`), sn.disabled = c(J) || !c(rt).length;
        }), I("click", vt, Tl), I("click", Ie, Uf), I("click", sn, jn), S(ze, me);
      }, qs = (ze) => {
        var me = Dk(), vt = C(me);
        {
          var Qe = (_e) => {
            var Ie = Ok(), rn = Mt(Ie), sn = v(rn, 2);
            {
              var ht = (ge) => {
                var ve = rk(), Pe = Mt(ve), et = v(C(Pe)), $e = v(Pe, 2);
                {
                  var We = (he) => {
                    var ne = ik(), q = C(ne), Y = v(q, 2), xe = _(Y), Be = v(Y, 2);
                    T(() => {
                      q.disabled = c(J) || c(Me) || c(Vn) === 0 && !c(Jo), O(xe, `${c(Ht) + c(Vn) + 1} of ${c(tn) ?? ""}`), Be.disabled = c(J) || c(Me) || !c(Pf);
                    }), I("click", q, () => Ml(-1)), I("click", Be, () => Ml(1)), S(he, ne);
                  };
                  D($e, (he) => {
                    c(Vn) >= 0 && c(tn) > 1 && he(We);
                  });
                }
                T(() => et.disabled = c(J)), I("click", et, Bf), S(ge, ve);
              };
              D(sn, (ge) => {
                d() && ge(ht);
              });
            }
            var xi = v(sn, 2);
            {
              var Wn = (ge) => {
                var ve = Ys(), Pe = Mt(ve);
                {
                  var et = (We) => {
                    var he = sk();
                    T(() => {
                      var ne;
                      return A(he, "src", d() ? ((ne = c(j)) == null ? void 0 : ne.previewSrc) || c(U) : c(U));
                    }), Gi("load", he, wl), S(We, he);
                  }, $e = (We) => {
                    var he = ak();
                    let ne;
                    var q = C(he), Y = C(q);
                    let xe;
                    var Be = _(Y), Rt = v(Y, 2);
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
                      ne = ra(he, "", ne, {
                        "--preview-max-width": c(Fn) ? 180 * c(_f) + "px" : "100%"
                      }), A(q, "data-size", c(Ke)), A(q, "data-rotation", c(Te).rotation || void 0), A(q, "data-flip-x", c(Te).flipX ? "true" : void 0), A(q, "data-flip-y", c(Te).flipY ? "true" : void 0), A(q, "data-image-align", c(Te).imageAlign === "center" ? void 0 : c(Te).imageAlign), ra(q, c(Te).width === null ? void 0 : "--image-width:" + c(Te).width + "%"), xe = bn(Y, 1, "image-frame", null, xe, { "has-dimensions": c(Fn) }), ra(Y, c(Fn) ? "--image-aspect:" + c(St) + " / " + c(Kt) + ";--image-ratio:" + c(St) / c(Kt) : void 0), A(Be, "src", c(U)), A(Be, "alt", c(Nn));
                    }), Gi("load", Be, wl), S(We, he);
                  };
                  D(Pe, (We) => {
                    d() || c(Xn) ? We(et) : We($e, -1);
                  });
                }
                S(ge, ve);
              }, Si = (ge) => {
                var ve = ck(), Pe = v(C(ve)), et = _(Pe, !0), $e = v(Pe), We = _($e, !0), he = v($e);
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
                T(
                  (q) => {
                    O(et, c(ye) || c(qe)), O(We, q);
                  },
                  [() => po(c(Ft))]
                ), S(ge, ve);
              }, we = (ge) => {
                var ve = fk(), Pe = Mt(ve), et = C(Pe);
                {
                  var $e = (q) => {
                    var Y = dk();
                    T(() => {
                      A(Y, "src", c(j).embedUrl), A(Y, "title", c(ye) || "Video preview");
                    }), S(q, Y);
                  }, We = (q) => {
                    var Y = uk();
                    T(() => {
                      var xe;
                      return Y.disabled = c(J) || !((xe = c(j)) != null && xe.embedUrl);
                    }), I("click", Y, () => {
                      b(Ae, !0);
                    }), S(q, Y);
                  };
                  D(et, (q) => {
                    var Y;
                    c(Ae) && ((Y = c(j)) != null && Y.embedUrl) ? q($e) : q(We, -1);
                  });
                }
                var he = v(Pe, 2), ne = _(he);
                T(() => {
                  var q;
                  return O(ne, `${((q = c(j)) == null ? void 0 : q.provider) === "vimeo" ? "Vimeo" : "YouTube"} video. The player loads only when you preview it.`);
                }), S(ge, ve);
              };
              D(xi, (ge) => {
                c(Dt) === "image" ? ge(Wn) : c(Dt) === "document" ? ge(Si, 1) : c(Dt) === "video" && ge(we, 2);
              });
            }
            var je = v(xi, 2);
            {
              var st = (ge) => {
                var ve = hk(), Pe = C(ve), et = _(Pe, !0), $e = v(Pe), We = C($e), he = v(We);
                {
                  var ne = (xe) => {
                    var Be = ao();
                    T(() => O(Be, `· ${c(j).width ?? ""} × ${c(j).height ?? ""}`)), S(xe, Be);
                  };
                  D(he, (xe) => {
                    c(Dt) === "image" && xe(ne);
                  });
                }
                var q = v(he);
                {
                  var Y = (xe) => {
                    var Be = ao();
                    T((Rt) => O(Be, `· ${Rt ?? ""}`), [() => po(c(j).bytes)]), S(xe, Be);
                  };
                  D(q, (xe) => {
                    c(Dt) !== "video" && xe(Y);
                  });
                }
                T(
                  (xe) => {
                    O(et, c(j).name), O(We, xe);
                  },
                  [() => mo(c(j))]
                ), S(ge, ve);
              }, wn = (ge) => {
                var ve = pk(), Pe = _(ve);
                T(() => O(Pe, `Current ${c(Oe) ?? ""} ${c(Fs) ?? ""}`)), S(ge, ve);
              };
              D(je, (ge) => {
                c(j) ? ge(st) : ge(wn, -1);
              });
            }
            var Vt = v(je, 2);
            {
              var on = (ge) => {
                var ve = Ys(), Pe = Mt(ve);
                {
                  var et = (he) => {
                    var ne = mk();
                    S(he, ne);
                  }, $e = (he) => {
                    var ne = yk(), q = Mt(ne), Y = v(C(q)), xe = v(q, 3);
                    {
                      var Be = (Ye) => {
                        var tt = gk(), ot = Mt(tt), Ge = v(C(ot)), Dn = v(ot, 2), _n = v(C(Dn)), ai = C(_n);
                        ai.value = ai.__value = "full";
                        var Ci = v(ai);
                        Ci.value = Ci.__value = "medium";
                        var Mi = v(Ci);
                        Mi.value = Mi.__value = "small";
                        var Ei;
                        wr(_n);
                        var Xr = v(Dn, 2);
                        b0(Xr, {
                          get disabled() {
                            return c(J);
                          },
                          get canRotate() {
                            return c(Fn);
                          },
                          get value() {
                            return c(Te);
                          },
                          set value(In) {
                            b(Te, In);
                          },
                          get size() {
                            return c(Ke);
                          },
                          set size(In) {
                            b(Ke, In, !0);
                          }
                        }), T(() => {
                          Ge.disabled = c(J), _n.disabled = c(J), Ei !== (Ei = c(Ke)) && (_n.value = (_n.__value = Ei) ?? "", Gs(_n, Ei));
                        }), Kn(Ge, () => c(W), (In) => b(W, In)), I("change", _n, (In) => {
                          b(Ke, In.currentTarget.value, !0), b(Te, { ...c(Te), width: null });
                        }), S(Ye, tt);
                      }, Rt = (Ye) => {
                        var tt = bk(), ot = _(tt, !0);
                        T(() => O(ot, m() === "Use featured image" ? "Used as this post’s header and card thumbnail. The library original stays unchanged." : "The image is reused without changing its other placements.")), S(Ye, tt);
                      };
                      D(xe, (Ye) => {
                        c(Xn) ? Ye(Rt, -1) : Ye(Be);
                      });
                    }
                    T(() => Y.disabled = c(J)), Kn(Y, () => c(Nn), (Ye) => b(Nn, Ye)), S(he, ne);
                  }, We = (he) => {
                    var ne = kk(), q = Mt(ne), Y = C(q), xe = v(Y), Be = v(q, 2);
                    {
                      var Rt = (ot) => {
                        var Ge = vk(), Dn = v(C(Ge));
                        T(() => Dn.disabled = c(J)), Kn(Dn, () => c(W), (_n) => b(W, _n)), S(ot, Ge);
                      };
                      D(Be, (ot) => {
                        c(Dt) === "video" && ot(Rt);
                      });
                    }
                    var Ye = v(Be, 2), tt = _(Ye, !0);
                    T(() => {
                      O(Y, c(Dt) === "document" ? "Link text" : "Video title"), xe.disabled = c(J), A(xe, "placeholder", c(qe)), O(tt, c(Dt) === "document" ? "Readers get a clear download card with the document name and size." : "The video is embedded responsively. Title and caption apply to this placement.");
                    }), Kn(xe, () => c(ye), (ot) => b(ye, ot)), S(he, ne);
                  };
                  D(Pe, (he) => {
                    c(Dt) === "image" && c(bt) ? he(et) : c(Dt) === "image" ? he($e, 1) : he(We, -1);
                  });
                }
                S(ge, ve);
              }, Yt = (ge) => {
                var ve = Ys(), Pe = Mt(ve);
                vh(Pe, () => c(j).id + ":" + c(j).version, (et) => {
                  ln(
                    h0(et, {
                      get item() {
                        return c(j);
                      },
                      get media() {
                        return e.media;
                      },
                      onupdated: Al,
                      onreload: Hf,
                      ondirtychange: ($e) => {
                        b(Ln, $e, !0);
                      },
                      onbusychange: Rf
                    }),
                    ($e) => b(An, $e, !0),
                    () => c(An)
                  );
                }), S(ge, ve);
              }, It = (ge) => {
                var ve = xk(), Pe = Mt(ve), et = C(Pe), $e = v(C(et)), We = _($e, !0), he = v(et);
                {
                  var ne = (q) => {
                    var Y = wk(), xe = v(C(Y)), Be = _(xe, !0);
                    T((Rt) => O(Be, Rt), [
                      () => new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(c(j).createdAt))
                    ]), S(q, Y);
                  };
                  D(he, (q) => {
                    c(j).createdAt && q(ne);
                  });
                }
                T((q) => O(We, q), [
                  () => c(Dt) === "video" ? mo(c(j)) : c(j).mimeType
                ]), S(ge, ve);
              };
              D(Vt, (ge) => {
                d() ? c(j) && typeof e.media.updateItem == "function" ? ge(Yt, 1) : c(j) && ge(It, 2) : ge(on);
              });
            }
            var Ji = v(Vt, 2);
            {
              var $i = (ge) => {
                var ve = Tk(), Pe = Mt(ve), et = v(C(Pe)), $e = v(C(et)), We = C($e);
                We.value = We.__value = "";
                var he = v(We);
                Zn(he, 17, () => c(pn), Ni, (Ye, tt) => {
                  var ot = dd(), Ge = _(ot, !0), Dn = {};
                  T(() => {
                    O(Ge, c(tt).name), Dn !== (Dn = c(tt).id) && (ot.value = (ot.__value = Dn) ?? "");
                  }), S(Ye, ot);
                }), wr($e);
                var ne = v(et), q = _(ne, !0), Y = v(Pe, 2), xe = v(C(Y));
                {
                  var Be = (Ye) => {
                    var tt = Ek();
                    Zn(tt, 21, () => c(j).usages, Ni, (ot, Ge, Dn, _n) => {
                      const ai = se(() => d() ? zf(c(Ge)) : null);
                      var Ci = Mk(), Mi = C(Ci);
                      {
                        var Ei = (xn) => {
                          var Un = Sk(), yr = _(Un, !0);
                          T(() => {
                            A(Un, "href", c(ai)), O(yr, c(Ge).title);
                          }), S(xn, Un);
                        }, Xr = (xn) => {
                          var Un = Ck(), yr = _(Un, !0);
                          T(() => O(yr, c(Ge).title)), S(xn, Un);
                        };
                        D(Mi, (xn) => {
                          c(ai) ? xn(Ei) : xn(Xr, -1);
                        });
                      }
                      var In = v(Mi), Hs = C(In), Js = v(Hs);
                      {
                        var ia = (xn) => {
                          var Un = ao();
                          T(() => O(Un, `· ${c(Ge).draft && c(Ge).published ? "Draft and live" : c(Ge).published ? "Live" : "Draft"}`)), S(xn, Un);
                        };
                        D(Js, (xn) => {
                          (c(Ge).draft || c(Ge).published) && xn(ia);
                        });
                      }
                      T(() => O(Hs, c(Ge).type === "page" ? "Page" : c(Ge).type === "post" ? "Post" : c(Ge).type === "gallery" ? "Gallery" : c(Ge).type === "pattern" ? "Pattern" : c(Ge).type === "theme" ? "Theme area" : c(Ge).type)), S(ot, Ci);
                    }), S(Ye, tt);
                  }, Rt = (Ye) => {
                    var tt = Nk();
                    S(Ye, tt);
                  };
                  D(xe, (Ye) => {
                    var tt;
                    (tt = c(j).usages) != null && tt.length ? Ye(Be) : Ye(Rt, -1);
                  });
                }
                T(() => {
                  $e.disabled = c(J) || c(Ln) || c(j).archived, ne.disabled = c(J) || c(Ln) || c(j).archived || c(it) === (c(j).folderId || ""), O(q, c(He) ? "Saving…" : "Update collection");
                }), Ll($e, () => c(it), (Ye) => b(it, Ye)), I("click", ne, Yf), S(ge, ve);
              };
              D(Ji, (ge) => {
                c(j) && ge($i);
              });
            }
            I("click", rn, Tl), S(_e, Ie);
          }, Ze = (_e) => {
            var Ie = Ak(), rn = v(C(Ie)), sn = _(rn, !0);
            T(() => O(sn, d() ? "Media details" : "Choose your " + (c(le) === "document" ? "PDF" : c(le) === "video" ? "video" : "image"))), S(_e, Ie);
          };
          D(vt, (_e) => {
            c(U) ? _e(Qe) : _e(Ze, -1);
          });
        }
        ln(me, (_e) => b(ue, _e), () => c(ue)), T(() => A(me, "aria-label", d() ? "Media details" : c(Dt) === "image" ? "Image placement" : "Media placement")), S(ze, me);
      };
      D(na, (ze) => {
        c(ae) === "library" && d() && c(mn) ? ze(Hi) : c(ae) === "library" && (!d() || c(U)) && ze(qs, 1);
      });
    }
    var br = v(_t, 2);
    {
      var Ks = (ze) => {
        var me = _k(), vt = C(me), Qe = _(vt, !0), Ze = v(vt), _e = v(Ze), Ie = C(_e), rn = _(Ie, !0), sn = v(Ie);
        ln(me, (ht) => b(hn, ht), () => c(hn)), T(() => {
          A(me, "aria-describedby", t + "-upload-discard-description"), A(me, "aria-label", c(Xe).title), O(Qe, c(Xe).title), A(Ze, "id", t + "-upload-discard-description"), O(rn, c(Xe).label);
        }), I("keydown", me, (ht) => {
          ht.key === "Escape" && (ht.preventDefault(), ht.stopPropagation(), Qo());
        }), I("click", Ie, $f), I("click", sn, Qo), S(ze, me);
      };
      D(br, (ze) => {
        c(Xe) && ze(Ks);
      });
    }
    var ah = v(br, 2);
    {
      var lh = (ze) => {
        var me = Vk(), vt = C(me), Qe = C(vt);
        {
          var Ze = (we) => {
            var je = Ik(), st = v(C(je));
            T(() => st.disabled = c(J)), I("click", st, Jf), S(we, je);
          };
          D(Qe, (we) => {
            c(vi) && we(Ze);
          });
        }
        var _e = v(Qe);
        {
          var Ie = (we) => {
            var je = Pk(), st = C(je), wn = v(st);
            {
              var Vt = (on) => {
                var Yt = Rk(), It = v(Mt(Yt));
                T(() => It.disabled = c(J)), I("click", It, () => {
                  b(yt, []);
                }), S(on, Yt);
              };
              D(wn, (on) => {
                c(yt).length && on(Vt);
              });
            }
            T(() => O(st, `${c(yt).length ?? ""} of ${c(mr) ?? ""} images selected`)), S(we, je);
          };
          D(_e, (we) => {
            c(bt) && we(Ie);
          });
        }
        var rn = v(_e);
        {
          var sn = (we) => {
            var je = zk(), st = _(je, !0);
            T(() => O(st, c(X))), S(we, je);
          }, ht = (we) => {
            var je = Bk(), st = _(je, !0);
            T(() => O(st, c(Ve))), S(we, je);
          }, xi = (we) => {
            var je = Lk();
            S(we, je);
          };
          D(rn, (we) => {
            c(X) ? we(sn) : c(Ve) ? we(ht, 1) : we(xi, -1);
          });
        }
        var Wn = v(vt, 2);
        {
          var Si = (we) => {
            var je = Fk(), st = C(je), wn = _(st, !0), Vt = v(st), on = _(Vt, !0);
            T(() => {
              var Yt, It;
              st.disabled = c(gt) || c(He) || c(Jt), O(wn, c(Ee) ? "Stop and close" : "Cancel"), Vt.disabled = c(J) || !c(bt) && c(ae) !== "library" || (c(bt) ? !c(yt).length : !c(U)) || ((Yt = c(j)) == null ? void 0 : Yt.archived) && !c(si) && ((It = y()) == null ? void 0 : It.src) !== c(U), O(on, c(bt) ? "Add " + c(yt).length + " " + (c(yt).length === 1 ? "image" : "images") : c(Xn) ? m() : c(si) ? "Save " + c(Fs) + " details" : "Insert " + c(Fs));
            }), I("click", st, ea), S(we, je);
          };
          D(Wn, (we) => {
            d() || we(Si);
          });
        }
        S(ze, me);
      };
      D(ah, (ze) => {
        (!d() || c(X) || c(Ve)) && ze(lh);
      });
    }
    T(() => {
      A(x, "aria-busy", c(J)), kn = bn(_t, 1, "media-library-body", null, kn, {
        "without-placement": c(ae) !== "library" || d() && !c(U) && !c(mn)
      });
    }), Gi("submit", x, th), S(g, x);
  };
  let r = ce(e, "editor", 3, null), s = ce(e, "index", 3, null), o = ce(e, "position", 3, null), a = ce(e, "range", 3, null), l = ce(e, "onclose", 3, () => {
  }), d = ce(e, "standalone", 3, !1), u = ce(e, "onSelectImage", 3, null), f = ce(e, "onSelectImages", 3, null), h = ce(e, "maxSelection", 3, 20), p = ce(e, "excludedIds", 19, () => []), m = ce(e, "selectionLabel", 3, "Use featured image"), y = ce(e, "initialImage", 3, null), k = ce(e, "kind", 3, "image"), w = ce(e, "initialSource", 3, ""), P = ce(e, "onCreateGallery", 3, null), z = ce(e, "initialLocation", 3, null), K = ce(e, "onlocationchange", 3, null), pe = ce(e, "oninspectorbusychange", 3, null);
  const Oe = se(() => e.config.mediaContentLabel || (e.config.mediaContentType === "post" ? "post" : "page"));
  let G = R(void 0), re = R(void 0), ue = R(void 0), be = R(void 0);
  const te = as(() => z());
  let ae = R(gn((te == null ? void 0 : te.tab) || "library")), dt = R(gn((te == null ? void 0 : te.tab) === "library" ? te.asset : null)), nt = R("");
  const le = se(() => d() ? "all" : typeof u() == "function" || typeof f() == "function" ? "image" : k() === "file" ? "document" : k());
  let Fe = R(gn(as(() => d() ? (te == null ? void 0 : te.kind) || "all" : typeof u() == "function" || typeof f() == "function" ? "image" : k() === "file" ? "document" : k()))), U = R(""), ye = R(""), qe = R(""), Ft = R(0), un = R(""), fn = R(""), ke = R(""), Ae = R(!1), xt = R(void 0), mt = R(!1), Zt = R(void 0), hn = R(void 0), Xe = R(null), Et = R([]), vn = 0;
  const Bn = se(() => c(Et).some((g) => ["queued", "uploading", "stopped"].includes(g.status) || g.status === "failed" && g.retryable)), fr = se(() => d() ? "View uploaded files" : c(bt) ? "Review selected images" : "Continue to " + (c(le) === "document" ? "PDF" : "image") + " details");
  let Nn = R(""), W = R(""), Ke = R("full"), Te = R({
    width: null,
    rotation: 0,
    flipX: !1,
    flipY: !1,
    imageAlign: "center"
  }), St = R(null), Kt = R(null), j = R(null), pn = R([]), Tn = R(!1), On = R(gn(!!te && (te.status === "archived" || te.usage !== "all" || te.sort !== "newest"))), ut = R([]), Ce = R((te == null ? void 0 : te.filter) || { kind: "all" }), en = R(gn((te == null ? void 0 : te.search) || "")), tn = R(0), Ht = R(gn((te == null ? void 0 : te.offset) || 0)), Gn = R(0), Me = R(!1), E = R(""), H = R(""), X = R(""), Ee = R(!1), gt = R(!1), He = R(!1), Jt = R(!1), it = R(""), Ot = R(""), At = R(""), Ve = R(""), hr, nn, $t = !1;
  const pr = new sa(), Ui = new sa(), Ps = new sa(), bt = se(() => typeof f() == "function"), Xn = se(() => typeof u() == "function" || c(bt)), mr = se(() => Math.max(1, Math.min(20, Number.isInteger(h()) ? h() : 20)));
  let yt = R([]), Je = R(gn((te == null ? void 0 : te.sort) || "newest")), Re = R(gn((te == null ? void 0 : te.usage) || "all")), ft = R(gn((te == null ? void 0 : te.status) || "active"));
  const gr = "cms89.media.view";
  function Of() {
    try {
      return localStorage.getItem(gr) === "list" ? "list" : "grid";
    } catch {
      return "grid";
    }
  }
  let zs = R(gn(as(Of))), mn = R(!1), rt = R([]), Ur = R("__choose__"), qr = R(!1), bi = R(""), yi = R(!1), Ln = R(!1), An = R(void 0), kl = R(!1), vi = R(null);
  const qi = 60, qo = se(() => !!P() && c(rt).length > 0 && c(rt).length <= 20 && c(rt).every((g) => ei(g) === "image" && !g.archived)), Af = (g) => d() && c(mn) ? c(rt).some((x) => x.id === g.id) : c(bt) ? c(yt).some((x) => x.id === g.id) : c(U) === g.src, si = se(() => !d() && !c(Xn) && (o() !== null || s() !== null)), Kr = as(() => {
    var g, x;
    return o() !== null ? (g = r()) == null ? void 0 : g.state.doc.nodeAt(o()) : s() !== null ? (x = r()) == null ? void 0 : x.state.doc.maybeChild(s()) : null;
  }), Df = () => o() !== null ? r().state.doc.nodeAt(o()) === Kr : r().state.doc.maybeChild(s()) === Kr, Fn = se(() => Number.isInteger(c(St)) && c(St) > 0 && Number.isInteger(c(Kt)) && c(Kt) > 0 && c(St) * c(Kt) <= 2e7), _f = se(() => c(Fn) ? [90, 270].includes(c(Te).rotation) ? c(Kt) / c(St) : c(St) / c(Kt) : 1);
  function Bs(g, x, F = !1) {
    c(Fn) && !F || !Number.isInteger(g) || !Number.isInteger(x) || g < 1 || x < 1 || g * x > 2e7 || (b(St, g, !0), b(Kt, x, !0));
  }
  function wl(g) {
    const x = g.currentTarget;
    x.currentSrc && x.currentSrc !== new URL(c(U), window.location.href).href || Bs(x.naturalWidth, x.naturalHeight, !0);
  }
  function If(g) {
    b(Te, {
      width: Number.isInteger(g.width) && g.width >= 10 && g.width <= 100 ? g.width : null,
      rotation: [0, 90, 180, 270].includes(g.rotation) ? g.rotation : 0,
      flipX: g.flipX === !0,
      flipY: g.flipY === !0,
      imageAlign: ["left", "center", "right"].includes(g.imageAlign) ? g.imageAlign : "center"
    }), Bs(g.naturalWidth, g.naturalHeight);
  }
  const J = se(() => c(Ee) || c(mt) || c(gt) || c(He) || c(Jt) || c(qr) || c(kl));
  function Rf(g) {
    var x;
    b(kl, g, !0), (x = pe()) == null || x(g);
  }
  const Ls = se(() => c(Ce).kind === "folder" ? c(pn).find((g) => g.id === c(Ce).id) : null), xl = se(() => c(le) === "image" ? "All images" : c(le) === "document" ? "All PDFs" : c(le) === "video" ? "All videos" : "All media"), Sl = se(() => {
    var g;
    return c(Ce).kind === "page" ? "Used in this " + c(Oe) : c(Ce).kind === "unfiled" ? "No collection" : ((g = c(Ls)) == null ? void 0 : g.name) || c(xl);
  }), Dt = se(() => c(j) ? ei(c(j)) : c(le)), Hr = se(() => [
    "library",
    ...c(le) !== "video" ? ["upload"] : [],
    ...["all", "video"].includes(c(le)) ? ["video"] : []
  ]), Fs = se(() => c(Dt) === "video" ? "video" : c(Dt) === "document" ? "PDF" : "image"), Ko = se(() => !!c(en).trim() || c(Ce).kind !== "all" || c(Fe) !== c(le) || c(Re) !== "all" || c(ft) !== "active"), Vn = se(() => d() && c(j) ? c(ut).findIndex((g) => g.id === c(j).id) : -1), Ho = se(() => c(Ht) + Math.floor(Math.max(0, c(Vn)) / Xs) * Xs), Cl = se(() => {
    var g;
    return {
      tab: c(ae),
      asset: c(mn) ? null : ((g = c(j)) == null ? void 0 : g.id) || c(dt),
      search: c(en),
      filter: c(Ce),
      kind: c(Fe),
      status: c(ft),
      usage: c(Re),
      sort: c(Je),
      offset: c(Ho)
    };
  }), Jo = se(() => c(Ht) > 0 && c(Ht) - Xs <= hs), $o = se(() => c(Gn) < c(tn) && c(Gn) <= hs), Pf = se(() => c(Vn) >= 0 && (c(Vn) + 1 < c(ut).length || c($o)));
  fs(() => {
    var g;
    (g = K()) == null || g(c(Cl));
  });
  function zf(g) {
    const x = {
      site: e.config.siteSettingsUrl,
      page: e.config.pageEditUrl,
      post: e.config.postEditUrl,
      gallery: e.config.galleryEditUrl,
      pattern: e.config.patternEditUrl,
      theme: e.config.themeAreasUrl
    }[g.type];
    if (typeof x != "string") return null;
    const F = bh(x, g.id);
    return ["page", "post"].includes(g.type) ? v0(F, c(Cl)) : F;
  }
  async function Ml(g) {
    var Q, De;
    const x = (Q = c(j)) == null ? void 0 : Q.id;
    if (c(J) || c(Me) || !x || c(Vn) < 0 || (g === 1 && c(Vn) + 1 === c(ut).length && c($o) && await Ct(!1), g === -1 && c(Vn) === 0 && c(Jo) && await Nl(), ((De = c(j)) == null ? void 0 : De.id) !== x || c(Vn) < 0 || c(E))) return;
    const F = c(ut)[c(Vn) + g];
    F && Vs(F, !1, !0);
  }
  async function El() {
    b(nt, "");
    try {
      const g = await Ui.run((Q) => e.media.item(c(dt), { signal: Q }));
      if (g.stale || $t) return;
      const x = g.value;
      Yr(x, !1, !0);
      const F = x.archived ? "archived" : "active";
      c(ft) !== F && (b(ft, F, !0), Ct(!0, 0, x.id));
    } catch (g) {
      $t || b(
        nt,
        g.status === 404 ? "This file is no longer in the library." : "The file details could not be loaded.",
        !0
      );
    }
  }
  function Jr() {
    Ui.cancel(), b(dt, null), b(nt, "");
  }
  function Bf() {
    const g = () => {
      var F;
      const x = (F = c(j)) == null ? void 0 : F.id;
      b(j, null), b(U, ""), b(Ln, !1), b(Ve, ""), Jr(), Rn().then(() => {
        var De, at;
        (at = Array.from(((De = c(re)) == null ? void 0 : De.querySelectorAll("[data-media-id]")) || []).find((_t) => _t.dataset.mediaId === x) || c(re)) == null || at.focus();
      });
    };
    c(An) ? c(An).requestLeave(g) : g();
  }
  function Lf() {
    jn(), b(en, ""), b(Ce, { kind: "all" }), b(Fe, c(le), !0), b(Re, "all"), b(ft, "active"), b(At, ""), Ct(!0), Rn().then(() => {
      var g, x;
      return (x = (g = c(re)) == null ? void 0 : g.querySelector("input[type=search]")) == null ? void 0 : x.focus();
    });
  }
  function Nl() {
    return Ct(!1, Math.max(0, c(Ht) - Xs));
  }
  async function Ct(g = !0, x = g ? 0 : c(Gn), F = null) {
    clearTimeout(hr), b(Me, !0), b(E, "");
    const Q = !g && x < c(Ht);
    g && (b(ut, []), b(tn, 0), b(Ht, x, !0), b(Gn, x, !0));
    try {
      const De = await pr.run((kn) => {
        var oi;
        return e.media.list(
          {
            filter: c(Ce),
            search: c(en),
            offset: Math.min(x, hs),
            pageId: (oi = e.config.page) == null ? void 0 : oi.id,
            contentType: e.config.mediaContentType || "page",
            kind: c(Fe) === "all" ? null : c(Fe),
            sort: c(Je),
            usage: c(Re),
            status: c(ft),
            focus: F
          },
          { signal: kn }
        );
      });
      if (De.stale || $t) return;
      const at = De.value;
      if (g && x > 0 && !at.items.length) return Ct(!0);
      const _t = at.items.filter((kn) => c(Fe) === "all" || ei(kn) === c(Fe));
      if (b(ut, g ? _t : Q ? Vl(_t, c(ut)) : Vl(c(ut), _t)), b(tn, at.total, !0), (g || Q) && b(Ht, at.offset, !0), Q || b(Gn, at.offset + at.items.length), c(j) && !c(Ln)) {
        const kn = at.items.find((oi) => oi.id === c(j).id);
        kn && (!Number.isInteger(c(j).version) || Number.isInteger(kn.version) && kn.version >= c(j).version) && b(j, kn);
      }
      b(Me, !1);
    } catch (De) {
      if ($t) return;
      b(
        E,
        De.message === "Failed to fetch" ? "Could not reach the media library. Check your connection and retry." : De.message,
        !0
      ), b(Me, !1);
    }
  }
  async function ki() {
    var g;
    b(H, "");
    try {
      const x = await Ps.run((F) => e.media.folders({ signal: F }));
      if (x.stale || $t) return;
      b(pn, x.value), c(Ce).kind === "folder" && !c(At) && b(At, ((g = c(pn).find((F) => F.id === c(Ce).id)) == null ? void 0 : g.name) || "", !0);
    } catch (x) {
      $t || b(H, x.message, !0);
    }
  }
  async function Yo(g, x = Fl(g)) {
    if (x)
      try {
        const F = await Ui.run((Q) => e.media.item(x, { signal: Q }));
        if (F.stale || $t || g !== c(U)) return;
        b(j, F.value), b(it, c(j).folderId || "", !0);
      } catch (F) {
        F.status !== 404 && !$t && b(Ve, "Placement details are available here; library information could not be loaded.");
      }
  }
  function $r(g) {
    var F;
    jn();
    const x = c(Tn) && window.innerWidth <= 720;
    b(Tn, !1), b(Ce, g), b(
      At,
      g.kind === "folder" && ((F = c(pn).find((Q) => Q.id === g.id)) == null ? void 0 : F.name) || "",
      !0
    ), Ct(!0), x && Rn().then(() => {
      var Q;
      return (Q = c(re)) == null ? void 0 : Q.focus();
    });
  }
  function Ff(g) {
    jn(), b(en, g.currentTarget.value, !0), pr.cancel(), b(Me, !0), clearTimeout(hr), hr = setTimeout(() => Ct(!0), 300);
  }
  function Vs(g, x = !1, F = !1) {
    var Q;
    return d() && c(mn) ? (Wf(g), !0) : d() && ((Q = c(j)) == null ? void 0 : Q.id) === g.id && c(Ln) ? !0 : d() && g.src !== c(U) && c(An) ? (c(An).requestLeave(() => Yr(g, x, F)), !0) : Yr(g, x, F);
  }
  function Yr(g, x = !1, F = !1) {
    var De;
    if (g.archived && !d() && !(c(si) && c(U) === g.src) && !(c(Xn) && ((De = y()) == null ? void 0 : De.src) === g.src))
      return b(vi, g), b(X, "This item is archived. Restore it before adding it to new content."), b(Ve, ""), !1;
    if (c(le) !== "all" && ei(g) !== c(le)) return;
    if (c(bt)) {
      if (p().includes(g.id)) return;
      const at = c(yt).some((_t) => _t.id === g.id);
      if (!at && c(yt).length >= c(mr)) {
        b(X, "Choose up to " + c(mr) + " images. Remove a selection to add another.");
        return;
      }
      b(yt, at ? x ? c(yt) : c(yt).filter((_t) => _t.id !== g.id) : [...c(yt), g]);
    }
    return Jr(), c(U) !== g.src && (b(Nn, g.alt || "", !0), b(W, g.caption || "", !0), b(ye, g.name, !0), b(Te, {
      ...c(Te),
      rotation: 0,
      flipX: !1,
      flipY: !1
    }), b(St, null), b(Kt, null)), b(j, g), Bs(g.width, g.height), b(U, g.src, !0), b(it, g.folderId || "", !0), b(qe, g.filename || g.name, !0), b(Ft, g.bytes || 0, !0), b(un, g.id, !0), b(Ae, !1), b(X, ""), b(Ve, ""), b(vi, null), b(Ln, !1), c(bt) || Rn().then(() => {
      var at, _t;
      (window.innerWidth <= 720 || F) && ((at = c(ue)) == null || at.scrollIntoView({ block: "nearest" }), (_t = c(ue)) == null || _t.focus({ preventScroll: !0 }));
    }), !0;
  }
  function Vf() {
    var g, x;
    (g = c(be)) == null || g.scrollIntoView({ behavior: "smooth", block: "start" }), (x = c(be)) == null || x.focus({ preventScroll: !0 });
  }
  function Tl() {
    var g, x;
    (g = c(re)) == null || g.scrollIntoView({ behavior: "smooth", block: "start" }), (x = c(re)) == null || x.focus({ preventScroll: !0 });
  }
  function jn() {
    b(rt, []), b(Ur, "__choose__"), b(yi, !1), b(bi, "");
  }
  function Ol(g) {
    b(zs, g, !0);
    try {
      localStorage.setItem(gr, g);
    } catch {
    }
  }
  function Go(g, x) {
    jn(), g === "sort" ? b(Je, x, !0) : g === "usage" ? b(Re, x, !0) : b(ft, x, !0), Ct(!0);
  }
  function jf() {
    const g = () => {
      Jr(), b(Ln, !1), b(mn, !c(mn)), jn();
    };
    c(An) ? c(An).requestLeave(g) : g();
  }
  function Wf(g) {
    c(rt).some((x) => x.id === g.id) ? b(rt, c(rt).filter((x) => x.id !== g.id)) : c(rt).length >= qi ? b(bi, "Choose up to " + qi + " files for one action.") : (b(rt, [...c(rt), g]), b(bi, ""));
  }
  function Uf() {
    b(rt, c(ut).slice(0, qi)), b(
      bi,
      c(ut).length > qi ? "Selected the first " + qi + " visible files. Run one batch, then select more." : "",
      !0
    );
  }
  async function Xo(g) {
    if (!(c(J) || !c(rt).length || c(yi))) {
      b(qr, !0), b(bi, "");
      try {
        const x = c(rt).length;
        await e.media.batch({
          items: c(rt).map(({ id: F, version: Q }) => ({ id: F, version: Q })),
          action: g,
          ...g === "move" ? { folderId: c(Ur) || null } : {}
        }), jn(), b(j, null), b(U, ""), b(Ln, !1), b(Ve, x + " " + (x === 1 ? "file" : "files") + (g === "move" ? " organized." : g === "archive" ? " archived. Existing content keeps working." : " restored.")), await Promise.all([Ct(!0), ki()]);
      } catch (x) {
        b(yi, x.status === 409), b(
          bi,
          c(yi) ? "Some selected files changed. Your selection is still here. Reload the library and review them before retrying." : x.message || "The selected files could not be updated.",
          !0
        );
      } finally {
        b(qr, !1);
      }
    }
  }
  function qf() {
    jn(), Ct(!0);
  }
  function Kf() {
    !c(qo) || c(J) || P()([...c(rt)]);
  }
  function Al(g) {
    var F;
    const x = (F = c(j)) == null ? void 0 : F.archived;
    b(j, g), b(U, g.src, !0), b(ye, g.name, !0), b(qe, g.filename || g.name, !0), b(ut, c(ut).map((Q) => Q.id === g.id ? g : Q)), b(Ln, !1), b(
      Ve,
      g.archived ? "Media archived. Existing content keeps working." : x ? "Media restored." : "Library details saved.",
      !0
    ), Ct(!0, c(Ho), g.id), ki();
  }
  async function Hf() {
    if (c(j))
      try {
        const g = await e.media.item(c(j).id);
        Al(g);
      } catch (g) {
        b(X, g.message || "The latest details could not be loaded.", !0);
      }
  }
  async function Jf() {
    if (!(!c(vi) || c(J))) {
      b(He, !0), b(X, "");
      try {
        const g = await e.media.restoreItem(c(vi).id, c(vi).version);
        b(vi, null), Yr(g), b(Ve, "Media restored. It is ready to reuse."), await Ct(!0);
      } catch (g) {
        b(X, g.message || "The item could not be restored.", !0);
      } finally {
        b(He, !1);
      }
    }
  }
  function js(g, x, F) {
    return b(Xe, { title: g, label: x, next: F }), Rn().then(() => {
      var Q, De;
      (Q = c(hn)) == null || Q.scrollIntoView({ behavior: "smooth", block: "nearest" }), (De = c(hn)) == null || De.focus({ preventScroll: !0 });
    }), !1;
  }
  function $f() {
    var x;
    const g = (x = c(Xe)) == null ? void 0 : x.next;
    b(Xe, null), g == null || g();
  }
  function Qo() {
    b(Xe, null), Rn().then(() => {
      var g;
      return (g = c(Zt)) == null ? void 0 : g.focusResults();
    });
  }
  function Dl(g = l()) {
    if (c(gt) || c(He) || c(Jt) || c(qr)) return !1;
    const x = () => c(Ee) || c(Bn) ? js("Leave unfinished uploads?", c(Ee) || c(mt) ? "Stop and close" : "Leave uploads", () => {
      Zo(), g == null || g();
    }) : (Zo(), g == null || g(), !0);
    return c(An) ? c(An).requestLeave(x) : x();
  }
  fs(() => {
    if (!c(Ee) && !c(Bn)) return;
    const g = (x) => {
      x.preventDefault(), x.returnValue = "";
    };
    return window.addEventListener("beforeunload", g), () => window.removeEventListener("beforeunload", g);
  });
  async function Ws(g = !1) {
    if (c(J)) return;
    const x = (g ? c(At) : c(Ot)).trim();
    if (!x) {
      b(H, "Give the collection a name.");
      return;
    }
    b(gt, !0), b(H, "");
    try {
      const F = await (g ? e.media.renameFolder(c(Ce).id, x) : e.media.createFolder(x));
      b(pn, [
        ...c(pn).filter((Q) => Q.id !== F.id),
        F
      ].sort((Q, De) => Q.name.localeCompare(De.name))), g || b(Ot, ""), ki(), $r({ kind: "folder", id: F.id });
    } catch (F) {
      b(H, F.message, !0);
    } finally {
      b(gt, !1);
    }
  }
  async function Yf() {
    if (!(c(J) || !c(j))) {
      b(He, !0), b(X, "");
      try {
        b(j, await e.media.move(c(j).id, c(it) || null, c(j).version)), b(Ve, "Collection updated. Existing placements keep working."), ki(), Ct(!0, c(Ho), c(j).id);
      } catch (g) {
        b(X, g.message, !0);
      } finally {
        b(He, !1);
      }
    }
  }
  const wi = new Hv({
    upload: (g, x, F) => e.media.upload(g, x, F),
    onState: (g) => {
      b(Et, g.items), b(Ee, g.running, !0);
    },
    onItem: (g) => {
      c(bt) && !c(yt).some((x) => x.id === g.id) && c(yt).length >= c(mr) ? vn++ : Vs(g, !0);
    },
    onComplete: async (g) => {
      var x;
      $t || (b(
        X,
        g.failed ? g.failed + " " + (g.failed === 1 ? "file could" : "files could") + " not be uploaded. See the per-file results above." : "",
        !0
      ), c(vi) && b(X, "This item is archived. Restore it before adding it to new content."), b(
        Ve,
        g.saved ? (g.saved === 1 ? "File saved" : g.saved + " files saved") + " in your reusable media library." + (vn ? " " + vn + " extra " + (vn === 1 ? "image was" : "images were") + " saved without selecting; your gallery selection is full." : "") : "",
        !0
      ), g.stopped && b(Ve, c(Ve) + ((c(Ve) ? " " : "") + "Upload stopped. Completed files remain saved; retry unfinished files to continue.")), g.saved && ki(), await Rn(), !c(Xe) && !c(Ee) && c(ae) === "upload" && ((x = c(Zt)) == null || x.focusResults()));
    }
  });
  async function _l(g) {
    wi.clear(), b(X, ""), b(Ve, ""), vn = 0, b(mn, !1), jn();
    try {
      await wi.start(g, {
        folderId: c(Ce).kind === "folder" ? c(Ce).id : null,
        kind: c(le)
      });
    } catch (x) {
      b(X, x.message, !0);
    }
  }
  function Gf(g) {
    if (!(c(J) || !g.length)) {
      if (g.length > 20) {
        b(X, "Choose up to 20 files at a time. No files from this selection were uploaded.");
        return;
      }
      return c(Bn) ? js("Replace unfinished uploads?", "Replace batch", () => _l(g)) : _l(g);
    }
  }
  async function Xf() {
    var x, F, Q;
    if (c(J)) return;
    b(Xe, null), b(X, ""), b(Ve, ""), b(mt, !0);
    const g = new AbortController();
    nn = g;
    try {
      return await ((F = (x = e.media).refreshSession) == null ? void 0 : F.call(x, { signal: g.signal })), $t || g.signal.aborted ? void 0 : (b(mt, !1), await wi.retry());
    } catch (De) {
      !$t && !g.signal.aborted && (b(X, De.message || "Your session could not be checked. Please retry.", !0), await Rn(), (Q = c(Zt)) == null || Q.focusResults());
    } finally {
      nn === g && (nn = null), b(mt, !1);
    }
  }
  function Qf() {
    const g = () => {
      wi.clear(), b(X, ""), b(Ve, "");
    };
    if (c(Bn)) return js("Clear unfinished uploads?", "Clear batch", g);
    g();
  }
  async function Il(g = null) {
    var F, Q;
    if (c(J) || (g && ((F = c(j)) == null ? void 0 : F.id) === g.id && c(j).version >= g.version && (g = c(j)), g && Yr(g, !0) === !1)) return;
    b(en, ""), b(Re, "all"), b(Je, "newest"), b(Ce, wi.folderId ? { kind: "folder", id: wi.folderId } : { kind: "all" }), b(ft, d() && ((Q = c(j)) != null && Q.archived) ? "archived" : "active", !0), d() && b(Fe, "all"), b(ae, "library"), await Rn();
    const x = (d() ? g : !c(bt) && c(U)) ? c(ue) : c(re);
    x == null || x.scrollIntoView({ behavior: "smooth", block: "start" }), x == null || x.focus({ preventScroll: !0 }), await Ct(!0);
  }
  function Zo() {
    wi.stop(), nn == null || nn.abort();
  }
  function ea() {
    c(gt) || c(He) || c(Jt) || c(qr) || Dl(l());
  }
  async function Zf() {
    if (!(c(J) || !c(fn).trim())) {
      b(Ee, !0), b(X, ""), b(Ve, ""), nn = new AbortController();
      try {
        const g = await e.media.addVideo(c(fn).trim(), c(ke).trim(), c(Ce).kind === "folder" ? c(Ce).id : null, { signal: nn.signal });
        if ($t || nn.signal.aborted) return;
        Vs(g), b(
          Ve,
          g.archived ? d() ? "This video is already archived. Restore it to reuse." : "" : d() ? "Video saved. Reuse it from any page or post." : "Video saved in your library. Choose Insert video when you are ready.",
          !0
        ), g.archived && d() && b(ft, "archived"), b(fn, ""), b(ke, ""), b(en, ""), c(Ce).kind !== "folder" && b(Ce, { kind: "all" }), d() && b(Fe, "video"), b(ae, "library"), Ct(!0), ki();
      } catch (g) {
        $t || b(
          X,
          g.name === "AbortError" ? "The request was interrupted. Check the library before retrying." : g.message,
          !0
        );
      } finally {
        b(Ee, !1), nn = null;
      }
    }
  }
  async function Ki(g) {
    const x = async () => {
      var F, Q, De, at;
      c(dt) && g !== c(ae) && Jr(), b(Ln, !1), b(ae, g, !0), g !== "library" && (b(mn, !1), jn()), await Rn(), g === "video" ? (F = c(xt)) == null || F.focus() : d() && g === "upload" ? (De = (Q = c(G)) == null ? void 0 : Q.querySelector(".media-upload-dropzone button")) == null || De.focus() : d() && g === "library" && ((at = c(re)) == null || at.focus());
    };
    g !== c(ae) && c(An) ? c(An).requestLeave(x) : await x();
  }
  function eh(g) {
    jn(), b(Fe, g, !0), Ct(!0);
  }
  function th(g) {
    if (g.preventDefault(), !(c(J) || d())) {
      if (c(Bn) && (c(bt) ? c(yt).length : c(U))) return js("Leave unfinished uploads?", c(bt) ? "Add images and close" : "Insert and close", Rl);
      Rl();
    }
  }
  function Rl() {
    if (!(c(J) || d())) {
      if (b(X, ""), c(bt)) {
        if (!c(yt).length) {
          b(X, "Choose at least one image.");
          return;
        }
        f()(c(yt)), l()();
        return;
      }
      if (!c(U)) {
        b(X, "Choose media from the library or add something new.");
        return;
      }
      b(Jt, !0);
      try {
        if (c(si) && !Df()) throw new Error("This block changed. Close the picker and reopen its settings.");
        if (c(Dt) === "document" || c(Dt) === "video") {
          const F = c(Dt) === "document" ? "file" : "video", Q = c(Dt) === "document" ? {
            src: c(U),
            name: c(qe),
            title: c(ye).trim() || c(qe),
            size: c(Ft)
          } : {
            mediaId: c(un),
            src: c(U),
            title: c(ye).trim() || c(qe),
            caption: c(W)
          };
          if (!r().chain().focus().command(c(si) ? o() !== null ? Nv(F, o(), Q) : Ev(F, s(), Q) : Mv(F, Q, a())).run()) throw new Error("The media could not be inserted. Close the picker and try again.");
          l()();
          return;
        }
        if ([90, 270].includes(c(Te).rotation) && !c(Fn)) throw new Error("Wait for the image to load before saving its rotation.");
        const g = {
          src: c(U),
          alt: c(Nn),
          caption: c(W),
          size: c(Ke),
          ...c(Te),
          naturalWidth: c(Fn) ? c(St) : null,
          naturalHeight: c(Fn) ? c(Kt) : null
        };
        if (c(Xn)) {
          u()({
            src: c(U),
            alt: c(Nn),
            naturalWidth: c(Fn) ? c(St) : null,
            naturalHeight: c(Fn) ? c(Kt) : null
          }), l()();
          return;
        }
        if (!r().chain().focus().command(c(si) ? o() !== null ? Cv(o(), g) : Sv(s(), g) : xv(g, a())).run()) throw new Error("The image could not be inserted. Close the picker and try again.");
        l()();
      } catch (g) {
        b(X, g.message, !0);
      } finally {
        b(Jt, !1);
      }
    }
  }
  async function nh(g) {
    var x;
    c(J) || !["ArrowLeft", "ArrowRight"].includes(g.key) || (g.preventDefault(), await Ki(c(Hr)[(c(Hr).indexOf(c(ae)) + (g.key === "ArrowRight" ? 1 : c(Hr).length - 1)) % c(Hr).length]), (x = c(G).querySelector('[data-media-tab="' + c(ae) + '"]')) == null || x.focus());
  }
  ph(() => {
    if (c(Xn) && y() && (b(U, y().src, !0), b(Nn, y().alt || "", !0), Bs(y().naturalWidth, y().naturalHeight), Yo(c(U))), c(si)) {
      const g = (Kr == null ? void 0 : Kr.attrs) || {};
      b(U, g.src, !0), b(W, g.caption || "", !0), c(le) === "image" ? (b(Nn, g.alt, !0), b(Ke, g.size, !0), If(g), Yo(c(U))) : (b(ye, g.title || g.name || "", !0), b(qe, g.name || g.title || "", !0), b(Ft, g.size || 0, !0), b(un, g.mediaId || "", !0), Yo(c(U), c(un) || Fl(c(U))));
    }
    return c(dt) && El(), w() && ["all", "video"].includes(c(le)) && (b(fn, w()), Ki("video")), d() || c(G).showModal(), ki(), Ct(!0, c(Ht), c(dt)), () => {
      $t = !0, clearTimeout(hr), pr.cancel(), Ui.cancel(), Ps.cancel(), wi.dispose(), nn == null || nn.abort();
    };
  });
  var ih = { requestClose: Dl }, Pl = Ys(), rh = Mt(Pl);
  {
    var sh = (g) => {
      var x = Uk(), F = Mt(x), Q = C(F), De = C(Q), at = _(De, !0), _t = v(De), kn = _(_t, !0), oi = v(Q, 2);
      {
        var ta = (Hi) => {
          var qs = Wk(), br = C(qs), Ks = v(br);
          T(() => {
            br.disabled = c(J), Ks.disabled = c(J);
          }), I("click", br, () => Ki("video")), I("click", Ks, () => Ki("upload")), S(Hi, qs);
        };
        D(oi, (Hi) => {
          c(ae) === "library" && Hi(ta);
        });
      }
      var Gr = v(F, 2);
      let Us;
      var na = C(Gr);
      i(na), ln(Gr, (Hi) => b(G, Hi), () => c(G)), T(() => {
        O(at, c(ae) === "upload" ? "Add media" : c(ae) === "video" ? "Add video link" : "Media Library"), O(kn, c(ae) === "library" ? "Upload JPEG, PNG, WebP or PDF files, or link a YouTube or Vimeo video." : c(ae) === "upload" ? "Upload JPEG, PNG, WebP or PDF files." : "Save a YouTube or Vimeo video to your library."), Us = bn(Gr, 1, "image-dialog media-library-dialog media-manager", null, Us, {
          "media-upload-view": c(ae) === "upload",
          "media-short-library": c(ae) === "library" && !c(U) && !c(mn) && !c(Me) && c(tn) <= 6 && c(pn).length <= 6
        });
      }), S(g, x);
    }, oh = (g) => {
      var x = qk(), F = C(x);
      i(F), ln(x, (Q) => b(G, Q), () => c(G)), T(() => A(x, "aria-label", c(si) ? "Media details and library" : "Choose media")), Gi("cancel", x, (Q) => {
        Q.preventDefault(), c(Xe) ? Qo() : ea();
      }), S(g, x);
    };
    D(rh, (g) => {
      d() ? g(sh) : g(oh, -1);
    });
  }
  return S(n, Pl), Vr(ih);
}
Lr(["click", "keydown", "input", "change"]);
const S1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kk
}, Symbol.toStringTag, { value: "Module" }));
export {
  jd as $,
  t1 as A,
  n1 as B,
  lf as C,
  ct as D,
  ri as E,
  N as F,
  qb as G,
  ev as H,
  Wo as I,
  d1 as J,
  u1 as K,
  Ao as L,
  Kk as M,
  ie as N,
  Ts as O,
  En as P,
  r1 as Q,
  kt as R,
  V as S,
  oe as T,
  yp as U,
  o1 as V,
  s1 as W,
  vp as X,
  i1 as Y,
  Lt as Z,
  fp as _,
  Ag as a,
  _b as a0,
  c1 as a1,
  Wi as a2,
  ui as a3,
  qd as a4,
  Fo as a5,
  Zk as a6,
  e1 as a7,
  Wr as a8,
  k1 as a9,
  v1 as aa,
  y1 as ab,
  f1 as ac,
  dr as ad,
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
  vh as k,
  af as l,
  a1 as m,
  yl as n,
  g1 as o,
  Fb as p,
  Zy as q,
  w1 as r,
  b1 as s,
  h1 as t,
  Lg as u,
  m1 as v,
  x1 as w,
  p1 as x,
  l1 as y,
  Db as z
};
