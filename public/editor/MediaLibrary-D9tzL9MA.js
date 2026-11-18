import { B as Jf, p as ns, i as I, h as dn, s as A, c as x, f as N, d as qr, t as Ns, j as ys, a as Ir, e as Mo, b as al, k as Eo } from "./disclose-version-546AzsHs.js";
import { a as vn, b as On, o as $f } from "./index-client-C-6fwLyQ.js";
import { x as Yf, d as xr, p as Sr, b as k, c as C, s as b, g as u, e as T, f as O, m as Pi, h as R, i as Cr, j as B, n as ce, o as _, aA as Rs, aB as Gf, G as Wn, aC as Ps, a as Ts, l as hr, u as Uo, k as Ct, q as Ri, D as ll, L as No, H as Xf, F as Qf } from "./main-BEQVKXdx.js";
import { e as jn, i as pi } from "./each-DoZateXb.js";
import { p as de } from "./props-DrMvXJBK.js";
const Zf = Symbol("NaN");
function eh(n, e, t) {
  var i = new Jf(n);
  Yf(() => {
    var r = e();
    r !== r && (r = /** @type {any} */
    Zf), i.ensure(r, t);
  });
}
function Pt(n) {
  this.content = n;
}
Pt.prototype = {
  constructor: Pt,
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
    return r == -1 ? s.push(t || n, e) : (s[r + 1] = e, t && (s[r] = t)), new Pt(s);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Pt(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Pt([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Pt(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var i = this.remove(e), r = i.content.slice(), s = i.find(n);
    return r.splice(s == -1 ? r.length : s, 0, e, t), new Pt(r);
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
    return n = Pt.from(n), n.size ? new Pt(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Pt.from(n), n.size ? new Pt(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Pt.from(n);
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
Pt.from = function(n) {
  if (n instanceof Pt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Pt(e);
};
function _c(n, e, t) {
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
      return l && l < o.length && l < a.length && zc(o.charCodeAt(l - 1)) && Pc(o.charCodeAt(l)) && t--, t;
    }
    if (r.content.size || s.content.size) {
      let o = _c(r.content, s.content, t + 1);
      if (o != null)
        return o;
    }
    t += r.nodeSize;
  }
}
function Rc(n, e, t, i) {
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
      let c = o.text, d = a.text, f = c.length, h = d.length;
      for (; f > 0 && h > 0 && c[f - 1] == d[h - 1]; )
        f--, h--, t--, i--;
      return f && h && f < c.length && zc(c.charCodeAt(f - 1)) && Pc(c.charCodeAt(f)) && (t++, i++), { a: t, b: i };
    }
    if (o.content.size || a.content.size) {
      let c = Rc(o.content, a.content, t - 1, i - 1);
      if (c)
        return c;
    }
    t -= l, i -= l;
  }
}
function Pc(n) {
  return n >= 56320 && n < 57344;
}
function zc(n) {
  return n >= 55296 && n < 56320;
}
class E {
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
      let l = this.content[o], c = a + l.nodeSize;
      if (c > e && i(l, r + a, s || null, o) !== !1 && l.content.size) {
        let d = a + 1;
        l.nodesBetween(Math.max(0, e - d), Math.min(l.content.size, t - d), i, r + d);
      }
      a = c;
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
      let c = a.isText ? a.text.slice(Math.max(e, l) - l, t - l) : a.isLeaf ? r ? typeof r == "function" ? r(a) : r : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
      a.isBlock && (a.isLeaf && c || a.isTextblock) && i && (o ? o = !1 : s += i), s += c;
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
    return new E(r, this.size + e.size);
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
    return new E(i, r);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? E.empty : e == 0 && t == this.content.length ? this : new E(this.content.slice(e, t));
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
    return r[e] = t, new E(r, s);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new E([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new E(this.content.concat(e), this.size + e.nodeSize);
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
    return _c(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, i = e.size) {
    return Rc(this, e, t, i);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return bs(0, e);
    if (e == this.size)
      return bs(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, i = 0; ; t++) {
      let r = this.child(t), s = i + r.nodeSize;
      if (s >= e)
        return s == e ? bs(t + 1, s) : bs(t, i);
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
      return E.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return E.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return E.empty;
    let t, i = 0;
    for (let r = 0; r < e.length; r++) {
      let s = e[r];
      i += s.nodeSize, r && s.isText && e[r - 1].sameMarkup(s) ? (t || (t = e.slice(0, r)), t[t.length - 1] = s.withText(t[t.length - 1].text + s.text)) : t && t.push(s);
    }
    return new E(t || e, i);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return E.empty;
    if (e instanceof E)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new E([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
E.empty = new E([], 0);
const To = { index: 0, offset: 0 };
function bs(n, e) {
  return To.index = n, To.offset = e, To;
}
function zs(n, e) {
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
      if (!zs(n[i], e[i]))
        return !1;
  } else {
    for (let i in n)
      if (!(i in e) || !zs(n[i], e[i]))
        return !1;
    for (let i in e)
      if (!(i in n))
        return !1;
  }
  return !0;
}
let Be = class Ko {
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
    return this == e || this.type == e.type && zs(this.attrs, e.attrs);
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
      return Ko.none;
    if (e instanceof Ko)
      return [e];
    let t = e.slice();
    return t.sort((i, r) => i.type.rank - r.type.rank), t;
  }
};
Be.none = [];
class Hr extends Error {
}
class L {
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
    let i = Lc(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return i && new L(i, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new L(Bc(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return L.empty;
    let i = t.openStart || 0, r = t.openEnd || 0;
    if (typeof i != "number" || typeof r != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new L(E.fromJSON(e, t.content), i, r);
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
    return new L(e, i, r);
  }
}
L.empty = new L(E.empty, 0, 0);
function Bc(n, e, t) {
  let { index: i, offset: r } = n.findIndex(e), s = n.maybeChild(i), { index: o, offset: a } = n.findIndex(t);
  if (r == e || s.isText) {
    if (a != t && !n.child(o).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (i != o)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(i, s.copy(Bc(s.content, e - r - 1, t - r - 1)));
}
function Lc(n, e, t, i, r, s) {
  let { index: o, offset: a } = n.findIndex(e), l = n.maybeChild(o);
  if (a == e || l.isText)
    return s && i <= 0 && r <= 0 && !s.canReplace(o, o, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Lc(l.content, e - a - 1, t, o == 0 ? i - 1 : 0, o == n.childCount - 1 ? r - 1 : 0, l);
  return c && n.replaceChild(o, l.copy(c));
}
function th(n, e, t) {
  if (t.openStart > n.depth)
    throw new Hr("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Hr("Inconsistent open depths");
  return Fc(n, e, t, 0);
}
function Fc(n, e, t, i) {
  let r = n.index(i), s = n.node(i);
  if (r == e.index(i) && i < n.depth - t.openStart) {
    let o = Fc(n, e, t, i + 1);
    return s.copy(s.content.replaceChild(r, o));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == i && e.depth == i) {
      let o = n.parent, a = o.content;
      return Vi(o, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: o, end: a } = nh(t, n);
      return Vi(s, jc(n, o, a, e, i));
    }
  else return Vi(s, Bs(n, e, i));
}
function Vc(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Hr("Cannot join " + e.type.name + " onto " + n.type.name);
}
function qo(n, e, t) {
  let i = n.node(t);
  return Vc(i, e.node(t)), i;
}
function Fi(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Vr(n, e, t, i) {
  let r = (e || n).node(t), s = 0, o = e ? e.index(t) : r.childCount;
  n && (s = n.index(t), n.depth > t ? s++ : n.textOffset && (Fi(n.nodeAfter, i), s++));
  for (let a = s; a < o; a++)
    Fi(r.child(a), i);
  e && e.depth == t && e.textOffset && Fi(e.nodeBefore, i);
}
function Vi(n, e) {
  if (!n.type.validContent(e))
    throw new Hr("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function jc(n, e, t, i, r) {
  let s = n.depth > r && qo(n, e, r + 1), o = i.depth > r && qo(t, i, r + 1), a = [];
  return Vr(null, n, r, a), s && o && e.index(r) == t.index(r) ? (Vc(s, o), Fi(Vi(s, jc(n, e, t, i, r + 1)), a)) : (s && Fi(Vi(s, Bs(n, e, r + 1)), a), Vr(e, t, r, a), o && Fi(Vi(o, Bs(t, i, r + 1)), a)), Vr(i, null, r, a), new E(a);
}
function Bs(n, e, t) {
  let i = [];
  if (Vr(null, n, t, i), n.depth > t) {
    let r = qo(n, e, t + 1);
    Fi(Vi(r, Bs(n, e, t + 1)), i);
  }
  return Vr(e, null, t, i), new E(i);
}
function nh(n, e) {
  let t = e.depth - n.openStart, r = e.node(t).copy(n.content);
  for (let s = t - 1; s >= 0; s--)
    r = e.node(s).copy(E.from(r));
  return {
    start: r.resolveNoCache(n.openStart + t),
    end: r.resolveNoCache(r.content.size - n.openEnd - t)
  };
}
class Jr {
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
      return Be.none;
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
        return new Ls(this, e, i);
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
      let { index: a, offset: l } = o.content.findIndex(s), c = s - l;
      if (i.push(o, a, r + l), !c || (o = o.child(a), o.isText))
        break;
      s = c - 1, r += l + 1;
    }
    return new Jr(t, i, s);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let i = cl.get(e);
    if (i)
      for (let s = 0; s < i.elts.length; s++) {
        let o = i.elts[s];
        if (o.pos == t)
          return o;
      }
    else
      cl.set(e, i = new ih());
    let r = i.elts[i.i] = Jr.resolve(e, t);
    return i.i = (i.i + 1) % rh, r;
  }
}
class ih {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const rh = 12, cl = /* @__PURE__ */ new WeakMap();
class Ls {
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
const sh = /* @__PURE__ */ Object.create(null);
let ji = class Ho {
  /**
  @internal
  */
  constructor(e, t, i, r = Be.none) {
    this.type = e, this.attrs = t, this.marks = r, this.content = i || E.empty;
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
    return this.type == e && zs(this.attrs, t || e.defaultAttrs || sh) && Be.sameSet(this.marks, i || Be.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Ho(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Ho(this.type, this.attrs, this.content, e);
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
      return L.empty;
    let r = this.resolve(e), s = this.resolve(t), o = i ? 0 : r.sharedDepth(t), a = r.start(o), c = r.node(o).content.cut(r.pos - a, s.pos - a);
    return new L(c, r.depth - o, s.depth - o);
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
    return th(this.resolve(e), this.resolve(t), i);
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
    return Jr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Jr.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Wc(this.marks, e);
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
  canReplace(e, t, i = E.empty, r = 0, s = i.childCount) {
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
    this.type.checkContent(this.content), dl(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Be.none;
    for (let t = 0; t < this.marks.length; t++) {
      let i = this.marks[t];
      dl(i.type.attrs, i.attrs, "mark", i.type.name), e = i.addToSet(e);
    }
    if (!Be.sameSet(e, this.marks))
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
    let r = E.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, r, i);
  }
};
ji.prototype.text = void 0;
class Fs extends ji {
  /**
  @internal
  */
  constructor(e, t, i, r) {
    if (super(e, t, null, r), !i)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = i;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Wc(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Fs(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Fs(this.type, this.attrs, e, this.marks);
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
function Wc(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function dl(n, e, t, i) {
  for (let r in e)
    if (!(r in n))
      throw new RangeError(`Unsupported attribute ${r} for ${t} of type ${i}`);
  for (let r in n)
    n[r].validate && n[r].validate(e[r]);
}
class qi {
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
    let i = new oh(e, t);
    if (i.next == null)
      return qi.empty;
    let r = Uc(i);
    i.next && i.err("Unexpected trailing text");
    let s = hh(fh(r));
    return ph(s, i), s;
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
        return E.from(a.map((c) => c.createAndFill()));
      for (let c = 0; c < o.next.length; c++) {
        let { type: d, next: f } = o.next[c];
        if (!(d.isText || d.hasRequiredAttrs()) && r.indexOf(f) == -1) {
          r.push(f);
          let h = s(f, a.concat(d));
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
qi.empty = new qi(!0);
class oh {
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
function Uc(n) {
  let e = [];
  do
    e.push(ah(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function ah(n) {
  let e = [];
  do
    e.push(lh(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function lh(n) {
  let e = uh(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = ch(n, e);
    else
      break;
  return e;
}
function ul(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function ch(n, e) {
  let t = ul(n), i = t;
  return n.eat(",") && (n.next != "}" ? i = ul(n) : i = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: i, expr: e };
}
function dh(n, e) {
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
function uh(n) {
  if (n.eat("(")) {
    let e = Uc(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = dh(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function fh(n) {
  let e = [[]];
  return r(s(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function i(o, a, l) {
    let c = { term: l, to: a };
    return e[o].push(c), c;
  }
  function r(o, a) {
    o.forEach((l) => l.to = a);
  }
  function s(o, a) {
    if (o.type == "choice")
      return o.exprs.reduce((l, c) => l.concat(s(c, a)), []);
    if (o.type == "seq")
      for (let l = 0; ; l++) {
        let c = s(o.exprs[l], a);
        if (l == o.exprs.length - 1)
          return c;
        r(c, a = t());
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
        for (let c = 0; c < o.min; c++) {
          let d = t();
          r(s(o.expr, l), d), l = d;
        }
        if (o.max == -1)
          r(s(o.expr, l), l);
        else
          for (let c = o.min; c < o.max; c++) {
            let d = t();
            i(l, d), r(s(o.expr, l), d), l = d;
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
function Kc(n, e) {
  return e - n;
}
function fl(n, e) {
  let t = [];
  return i(e), t.sort(Kc);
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
function hh(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(fl(n, 0));
  function t(i) {
    let r = [];
    i.forEach((o) => {
      n[o].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let d = 0; d < r.length; d++)
          r[d][0] == a && (c = r[d][1]);
        fl(n, l).forEach((d) => {
          c || r.push([a, c = []]), c.indexOf(d) == -1 && c.push(d);
        });
      });
    });
    let s = e[i.join(",")] = new qi(i.indexOf(n.length - 1) > -1);
    for (let o = 0; o < r.length; o++) {
      let a = r[o][1].sort(Kc);
      s.next.push({ type: r[o][0], next: e[a.join(",")] || t(a) });
    }
    return s;
  }
}
function ph(n, e) {
  for (let t = 0, i = [n]; t < i.length; t++) {
    let r = i[t], s = !r.validEnd, o = [];
    for (let a = 0; a < r.next.length; a++) {
      let { type: l, next: c } = r.next[a];
      o.push(l.name), s && !(l.isText || l.hasRequiredAttrs()) && (s = !1), i.indexOf(c) == -1 && i.push(c);
    }
    s && e.err("Only non-generatable nodes (" + o.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function qc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let i = n[t];
    if (!i.hasDefault)
      return null;
    e[t] = i.default;
  }
  return e;
}
function Hc(n, e) {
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
function Jc(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let i in e)
      t[i] = new gh(n, i, e[i]);
  return t;
}
let Jo = class $c {
  /**
  @internal
  */
  constructor(e, t, i) {
    this.name = e, this.schema = t, this.spec = i, this.markSet = null, this.groups = i.group ? i.group.split(" ") : [], this.attrs = Jc(e, i.attrs), this.defaultAttrs = qc(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(i.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == qi.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Hc(this.attrs, e);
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
    return new ji(this, this.computeAttrs(e), E.from(t), Be.setFrom(i));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, i) {
    return t = E.from(t), this.checkContent(t), new ji(this, this.computeAttrs(e), t, Be.setFrom(i));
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
    if (e = this.computeAttrs(e), t = E.from(t), t.size) {
      let o = this.contentMatch.fillBefore(t);
      if (!o)
        return null;
      t = o.append(t);
    }
    let r = this.contentMatch.matchFragment(t), s = r && r.fillBefore(E.empty, !0);
    return s ? new ji(this, e, t.append(s), Be.setFrom(i)) : null;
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
    return t ? t.length ? t : Be.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let i = /* @__PURE__ */ Object.create(null);
    e.forEach((s, o) => i[s] = new $c(s, t, o));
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
function mh(n, e, t) {
  let i = t.split("|");
  return (r) => {
    let s = r === null ? "null" : typeof r;
    if (i.indexOf(s) < 0)
      throw new RangeError(`Expected value of type ${i} for attribute ${e} on type ${n}, got ${s}`);
  };
}
class gh {
  constructor(e, t, i) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(i, "default"), this.default = i.default, this.validate = typeof i.validate == "string" ? mh(e, t, i.validate) : i.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Qs {
  /**
  @internal
  */
  constructor(e, t, i, r) {
    this.name = e, this.rank = t, this.schema = i, this.spec = r, this.attrs = Jc(e, r.attrs), this.excluded = null;
    let s = qc(this.attrs);
    this.instance = s ? new Be(this, s) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Be(this, Hc(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let i = /* @__PURE__ */ Object.create(null), r = 0;
    return e.forEach((s, o) => i[s] = new Qs(s, r++, t, o)), i;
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
class Os {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let r in e)
      t[r] = e[r];
    t.nodes = Pt.from(e.nodes), t.marks = Pt.from(e.marks || {}), this.nodes = Jo.compile(this.spec.nodes, this), this.marks = Qs.compile(this.spec.marks, this);
    let i = /* @__PURE__ */ Object.create(null);
    for (let r in this.nodes) {
      if (r in this.marks)
        throw new RangeError(r + " can not be both a node and a mark");
      let s = this.nodes[r], o = s.spec.content || "", a = s.spec.marks;
      if (s.contentMatch = i[o] || (i[o] = qi.parse(o, this.nodes)), s.inlineContent = s.contentMatch.inlineContent, s.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!s.isInline || !s.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = s;
      }
      s.markSet = a == "_" ? null : a ? hl(this, a.split(" ")) : a == "" || !s.inlineContent ? [] : null;
    }
    for (let r in this.marks) {
      let s = this.marks[r], o = s.spec.excludes;
      s.excluded = o == null ? [s] : o == "" ? [] : hl(this, o.split(" "));
    }
    this.nodeFromJSON = (r) => ji.fromJSON(this, r), this.markFromJSON = (r) => Be.fromJSON(this, r), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof Jo) {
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
    return new Fs(i, i.defaultAttrs, e, Be.setFrom(t));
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
function hl(n, e) {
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
function yh(n) {
  return n.tag != null;
}
function bh(n) {
  return n.style != null;
}
class wi {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let i = this.matchedStyles = [];
    t.forEach((r) => {
      if (yh(r))
        this.tags.push(r);
      else if (bh(r)) {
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
    let i = new ml(this, t, !1);
    return i.addAll(e, Be.none, t.from, t.to), i.finish();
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
    let i = new ml(this, t, !0);
    return i.addAll(e, Be.none, t.from, t.to), L.maxOpen(i.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, i) {
    for (let r = i ? this.tags.indexOf(i) + 1 : 0; r < this.tags.length; r++) {
      let s = this.tags[r];
      if (wh(e, s.tag) && (s.namespace === void 0 || e.namespaceURI == s.namespace) && (!s.context || t.matchesContext(s.context))) {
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
        i(o = gl(o)), o.mark || o.ignore || o.clearMark || (o.mark = r);
      });
    }
    for (let r in e.nodes) {
      let s = e.nodes[r].spec.parseDOM;
      s && s.forEach((o) => {
        i(o = gl(o)), o.node || o.ignore || o.mark || (o.node = r);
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
    return e.cached.domParser || (e.cached.domParser = new wi(e, wi.schemaRules(e)));
  }
}
const Yc = {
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
}, vh = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Gc = { ol: !0, ul: !0 }, $r = 1, $o = 2, jr = 4;
function pl(n, e, t) {
  return e != null ? (e ? $r : 0) | (e === "full" ? $o : 0) : n && n.whitespace == "pre" ? $r | $o : t & ~jr;
}
class vs {
  constructor(e, t, i, r, s, o) {
    this.type = e, this.attrs = t, this.marks = i, this.solid = r, this.options = o, this.content = [], this.activeMarks = Be.none, this.match = s || (o & jr ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(E.from(e));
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
    if (!(this.options & $r)) {
      let i = this.content[this.content.length - 1], r;
      if (i && i.isText && (r = /[ \t\r\n\u000c]+$/.exec(i.text))) {
        let s = i;
        i.text.length == r[0].length ? this.content.pop() : this.content[this.content.length - 1] = s.withText(s.text.slice(0, s.text.length - r[0].length));
      }
    }
    let t = E.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(E.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Yc.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ml {
  constructor(e, t, i) {
    this.parser = e, this.options = t, this.isOpen = i, this.open = 0, this.localPreserveWS = !1;
    let r = t.topNode, s, o = pl(null, t.preserveWhitespace, 0) | (i ? jr : 0);
    r ? s = new vs(r.type, r.attrs, Be.none, !0, t.topMatch || r.type.contentMatch, o) : i ? s = new vs(null, null, Be.none, !0, null, o) : s = new vs(e.schema.topNodeType, null, Be.none, !0, null, o), this.nodes = [s], this.find = t.findPositions, this.needsBlock = !1;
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
    let i = e.nodeValue, r = this.top, s = r.options & $o ? "full" : this.localPreserveWS || (r.options & $r) > 0, { schema: o } = this.parser;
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
    Gc.hasOwnProperty(o) && this.parser.normalizeLists && kh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, i));
    e: if (l ? l.ignore : vh.hasOwnProperty(o))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, d = this.needsBlock;
      if (Yc.hasOwnProperty(o))
        s.content.length && s.content[0].isInline && this.open && (this.open--, s = this.top), c = !0, s.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let f = l && l.skip ? t : this.readStyles(e, t);
      f && this.addAll(e, f), c && this.sync(s), this.needsBlock = d;
    } else {
      let c = this.readStyles(e, t);
      c && this.addElementByRule(e, l, c, l.consuming === !1 ? a : void 0);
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
            if (l.clearMark ? t = t.filter((c) => !l.clearMark(c)) : t = t.concat(this.parser.schema.marks[l.mark].create(l.attrs)), l.consuming === !1)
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
      let l = this.nodes[o], c = l.findWrapping(e);
      if (c && (!r || r.length > c.length + a) && (r = c, s = l, !c.length))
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
      let o = Be.none;
      for (let a of r.concat(e.marks))
        (s.type ? s.type.allowsMarkType(a.type) : yl(a.type, e.type)) && (o = a.addToSet(o));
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
    let a = pl(e, s, o.options);
    o.options & jr && o.content.length == 0 && (a |= jr);
    let l = Be.none;
    return i = i.filter((c) => (o.type ? o.type.allowsMarkType(c.type) : yl(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new vs(e, t, l, r, null, a)), this.open++, i;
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
      this.localPreserveWS && (this.nodes[t].options |= $r);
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
        let c = t[a];
        if (c == "") {
          if (a == t.length - 1 || a == 0)
            continue;
          for (; l >= s; l--)
            if (o(a - 1, l))
              return !0;
          return !1;
        } else {
          let d = l > 0 || l == 0 && r ? this.nodes[l].type : i && l >= s ? i.node(l - s).type : null;
          if (!d || d.name != c && !d.isInGroup(c))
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
function kh(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let i = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    i && Gc.hasOwnProperty(i) && t ? (t.appendChild(e), e = t) : i == "li" ? t = e : i && (t = null);
  }
}
function wh(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function gl(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function yl(n, e) {
  let t = e.schema.nodes;
  for (let i in t) {
    let r = t[i];
    if (!r.allowsMarkType(n))
      continue;
    let s = [], o = (a) => {
      s.push(a);
      for (let l = 0; l < a.edgeCount; l++) {
        let { type: c, next: d } = a.edge(l);
        if (c == e || s.indexOf(d) < 0 && o(d))
          return !0;
      }
    };
    if (o(r.contentMatch))
      return !0;
  }
}
class Gi {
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
    i || (i = ks(t).createDocumentFragment());
    let r = i, s = [];
    return e.forEach((o) => {
      if (s.length || o.marks.length) {
        let a = 0, l = 0;
        for (; a < s.length && l < o.marks.length; ) {
          let c = o.marks[l];
          if (!this.marks[c.type.name]) {
            l++;
            continue;
          }
          if (!c.eq(s[a][0]) || c.type.spec.spanning === !1)
            break;
          a++, l++;
        }
        for (; a < s.length; )
          r = s.pop()[1];
        for (; l < o.marks.length; ) {
          let c = o.marks[l++], d = this.serializeMark(c, o.isInline, t);
          d && (s.push([c, r]), r.appendChild(d.dom), r = d.contentDOM || d.dom);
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
      return ks(t).createTextNode(e.text);
    let { dom: i, contentDOM: r } = As(ks(t), this.nodes[e.type.name](e), null, e.attrs);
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
    return r && As(ks(i), r(e, t), null, e.attrs);
  }
  static renderSpec(e, t, i = null, r) {
    return typeof t == "string" ? { dom: e.createTextNode(t) } : As(e, t, i, r);
  }
  /**
  Build a serializer using the [`toDOM`](https://prosemirror.net/docs/ref/#model.NodeSpec.toDOM)
  properties in a schema's node and mark specs.
  */
  static fromSchema(e) {
    return e.cached.domSerializer || (e.cached.domSerializer = new Gi(this.nodesFromSchema(e), this.marksFromSchema(e)));
  }
  /**
  Gather the serializers in a schema's node specs into an object.
  This can be useful as a base to build a custom serializer from.
  */
  static nodesFromSchema(e) {
    let t = bl(e.nodes);
    return t.text || (t.text = (i) => i.text), t;
  }
  /**
  Gather the serializers in a schema's mark specs into an object.
  */
  static marksFromSchema(e) {
    return bl(e.marks);
  }
}
function bl(n) {
  let e = {};
  for (let t in n) {
    let i = n[t].spec.toDOM;
    i && (e[t] = i);
  }
  return e;
}
function ks(n) {
  return n.document || window.document;
}
const vl = /* @__PURE__ */ new WeakMap();
function xh(n) {
  let e = vl.get(n);
  return e === void 0 && vl.set(n, e = Sh(n)), e;
}
function Sh(n) {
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
function As(n, e, t, i) {
  if (e.nodeType == 1)
    return { dom: e };
  if (e.dom && e.dom.nodeType == 1)
    return e;
  let r = e[0], s;
  if (typeof r != "string")
    throw new RangeError("Invalid array passed to renderSpec");
  if (i && (s = xh(i)) && s.indexOf(e) > -1)
    throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let o = r.indexOf(" ");
  o > 0 && (t = r.slice(0, o), r = r.slice(o + 1));
  let a, l = t ? n.createElementNS(t, r) : n.createElement(r), c = e[1], d = 1;
  if (c && typeof c == "object" && c.nodeType == null && !Array.isArray(c)) {
    d = 2;
    for (let f in c)
      if (c[f] != null) {
        let h = f.indexOf(" ");
        h > 0 ? l.setAttributeNS(f.slice(0, h), f.slice(h + 1), c[f]) : f == "style" && l.style ? l.style.cssText = c[f] : l.setAttribute(f, c[f]);
      }
  }
  for (let f = d; f < e.length; f++) {
    let h = e[f];
    if (h === 0) {
      if (f < e.length - 1 || f > d)
        throw new RangeError("Content hole must be the only child of its parent node");
      return { dom: l, contentDOM: l };
    } else if (typeof h == "string")
      l.appendChild(n.createTextNode(h));
    else {
      let { dom: p, contentDOM: m } = As(n, h, t, i);
      if (l.appendChild(p), m) {
        if (a)
          throw new RangeError("Multiple content holes");
        a = m;
      }
    }
  }
  return { dom: l, contentDOM: a };
}
const Xc = 65535, Qc = Math.pow(2, 16);
function Ch(n, e) {
  return n + e * Qc;
}
function kl(n) {
  return n & Xc;
}
function Mh(n) {
  return (n - (n & Xc)) / Qc;
}
const Zc = 1, ed = 2, Ds = 4, td = 8;
class Yo {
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
    return (this.delInfo & td) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Zc | Ds)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (ed | Ds)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Ds) > 0;
  }
}
class un {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && un.empty)
      return un.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, i = kl(e);
    if (!this.inverted)
      for (let r = 0; r < i; r++)
        t += this.ranges[r * 3 + 2] - this.ranges[r * 3 + 1];
    return this.ranges[i * 3] + t + Mh(e);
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
      let c = this.ranges[a + s], d = this.ranges[a + o], f = l + c;
      if (e <= f) {
        let h = c ? e == l ? -1 : e == f ? 1 : t : t, p = l + r + (h < 0 ? 0 : d);
        if (i)
          return p;
        let m = e == (t < 0 ? l : f) ? null : Ch(a / 3, e - l), y = 0;
        return c && (y |= e == l ? ed : e == f ? Zc : Ds, (t < 0 ? e != l : e != f) && (y |= td)), new Yo(p, y, m);
      }
      r += d - c;
    }
    return i ? e + r : new Yo(e + r, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let i = 0, r = kl(t), s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? i : 0);
      if (l > e)
        break;
      let c = this.ranges[a + s], d = l + c;
      if (e <= d && a == r * 3)
        return !0;
      i += this.ranges[a + o] - c;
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
      let o = this.ranges[r], a = o - (this.inverted ? s : 0), l = o + (this.inverted ? 0 : s), c = this.ranges[r + t], d = this.ranges[r + i];
      e(a, a + c, l, l + d), s += d - c;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new un(this.ranges, !this.inverted);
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
    return e == 0 ? un.empty : new un(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
un.empty = new un([]);
class Yr {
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
    return new Yr(this._maps, this.mirror, e, t);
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
    let e = new Yr();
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
    return i ? e : new Yo(e, r, null);
  }
}
const Oo = /* @__PURE__ */ Object.create(null);
class yt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return un.empty;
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
    let i = Oo[t.stepType];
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
    if (e in Oo)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Oo[e] = t, t.prototype.jsonID = e, t;
  }
}
class ut {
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
    return new ut(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new ut(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, i, r) {
    try {
      return ut.ok(e.replace(t, i, r));
    } catch (s) {
      if (s instanceof Hr)
        return ut.fail(s.message);
      throw s;
    }
  }
}
function ma(n, e, t) {
  let i = [];
  for (let r = 0; r < n.childCount; r++) {
    let s = n.child(r);
    s.content.size && (s = s.copy(ma(s.content, e, s))), s.isInline && (s = e(s, t, r)), i.push(s);
  }
  return E.fromArray(i);
}
class ei extends yt {
  /**
  Create a mark step.
  */
  constructor(e, t, i) {
    super(), this.from = e, this.to = t, this.mark = i;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), i = e.resolve(this.from), r = i.node(i.sharedDepth(this.to)), s = new L(ma(t.content, (o, a) => !o.isAtom || !a.type.allowsMarkType(this.mark.type) ? o : o.mark(this.mark.addToSet(o.marks)), r), t.openStart, t.openEnd);
    return ut.fromReplace(e, this.from, this.to, s);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (i, r) => {
      if (i.isInline && i.isAtom) {
        let s = this.mark.addToSet(i.marks);
        if (!Be.sameSet(s, i.marks)) {
          let o = Math.max(this.from, r), a = Math.min(this.to, r + i.nodeSize);
          Vs(Un, o, a, this.mark, t);
          for (let l of i.marks)
            l.isInSet(s) || Vs(ei, o, a, l, t);
        }
      }
    }), t.length == 1 ? t[0] : new Wi(t);
  }
  map(e) {
    let t = e.map(this.from, 1), i = e.map(this.to, -1);
    return t >= i ? null : new ei(t, i, this.mark);
  }
  merge(e) {
    return e instanceof ei && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new ei(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new ei(t.from, t.to, e.markFromJSON(t.mark));
  }
}
yt.jsonID("addMark", ei);
class Un extends yt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, i) {
    super(), this.from = e, this.to = t, this.mark = i;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), i = new L(ma(t.content, (r) => r.mark(this.mark.removeFromSet(r.marks)), e), t.openStart, t.openEnd);
    return ut.fromReplace(e, this.from, this.to, i);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (i, r) => {
      i.isInline && i.isAtom && this.mark.isInSet(i.marks) && Vs(ei, Math.max(this.from, r), Math.min(this.to, r + i.nodeSize), this.mark, t);
    }), t.length == 1 ? t[0] : new Wi(t);
  }
  map(e) {
    let t = e.map(this.from, 1), i = e.map(this.to, -1);
    return t >= i ? null : new Un(t, i, this.mark);
  }
  merge(e) {
    return e instanceof Un && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Un(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Un(t.from, t.to, e.markFromJSON(t.mark));
  }
}
yt.jsonID("removeMark", Un);
function Vs(n, e, t, i, r) {
  let s = r.length ? r[r.length - 1] : null;
  s && s instanceof n && s.to == e && s.mark.eq(i) ? r[r.length - 1] = new n(s.from, t, i) : r.push(new n(e, t, i));
}
class Wi extends yt {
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
    return new ut(e, null);
  }
  invert(e) {
    return new Wi(this.steps.map((t) => t.invert(e)));
  }
  map(e) {
    let t = [];
    for (let i of this.steps) {
      let r = i.map(e);
      r && t.push(r);
    }
    return t.length ? new Wi(t) : null;
  }
  toJSON() {
    return { stepType: "markSet", steps: this.steps.map((e) => e.toJSON()) };
  }
  static fromJSON(e, t) {
    if (!Array.isArray(t.steps) || !t.steps.every((i) => i.stepType == "addMark" || i.stepType == "removeMark"))
      throw new RangeError("Invalid JSON for MarkSetStep");
    return new Wi(t.steps.map((i) => yt.fromJSON(e, i)));
  }
}
yt.jsonID("markSet", Wi);
class ki extends yt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return ut.fail("No node at mark step's position");
    let i = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return ut.fromReplace(e, this.pos, this.pos + 1, new L(E.from(i), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let i = this.mark.addToSet(t.marks);
      if (i.length == t.marks.length) {
        for (let r = 0; r < t.marks.length; r++)
          if (!t.marks[r].isInSet(i))
            return new ki(this.pos, t.marks[r]);
        return new ki(this.pos, this.mark);
      }
    }
    return new Hi(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new ki(t.pos, this.mark);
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
    return new ki(t.pos, e.markFromJSON(t.mark));
  }
}
yt.jsonID("addNodeMark", ki);
class Hi extends yt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return ut.fail("No node at mark step's position");
    let i = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return ut.fromReplace(e, this.pos, this.pos + 1, new L(E.from(i), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new ki(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Hi(t.pos, this.mark);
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
    return new Hi(t.pos, e.markFromJSON(t.mark));
  }
}
yt.jsonID("removeNodeMark", Hi);
class dt extends yt {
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
    return this.structure && Go(e, this.from, this.to) ? ut.fail("Structure replace would overwrite content") : ut.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new un([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new dt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), i = this.from == this.to && dt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return i.deletedAcross && t.deletedAcross ? null : new dt(i.pos, Math.max(i.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof dt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? L.empty : new L(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new dt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? L.empty : new L(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new dt(e.from, this.to, t, this.structure);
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
    return new dt(t.from, t.to, L.fromJSON(e, t.slice), !!t.structure);
  }
}
dt.MAP_BIAS = 1;
yt.jsonID("replace", dt);
class Mt extends yt {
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
    if (this.structure && (Go(e, this.from, this.gapFrom) || Go(e, this.gapTo, this.to)))
      return ut.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return ut.fail("Gap is not a flat range");
    let i = this.slice.insertAt(this.insert, t.content);
    return i ? ut.fromReplace(e, this.from, this.to, i) : ut.fail("Content does not fit in gap");
  }
  getMap() {
    return new un([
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
    return new Mt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), i = e.mapResult(this.to, -1), r = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), s = this.to == this.gapTo ? i.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && i.deletedAcross || r < t.pos || s > i.pos ? null : new Mt(t.pos, i.pos, r, s, this.slice, this.insert, this.structure);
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
    return new Mt(t.from, t.to, t.gapFrom, t.gapTo, L.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
yt.jsonID("replaceAround", Mt);
function Go(n, e, t) {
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
function Eh(n, e, t, i) {
  let r = [];
  n.doc.nodesBetween(e, t, (s, o, a) => {
    if (!s.isInline)
      return;
    let l = s.marks;
    if (!i.isInSet(l) && a.type.allowsMarkType(i.type)) {
      let c = Math.max(o, e), d = Math.min(o + s.nodeSize, t);
      Vs(ei, c, d, i, r);
    }
  }), r.forEach((s) => n.step(s));
}
function Nh(n, e, t, i) {
  let r = [], s = 0;
  n.doc.nodesBetween(e, t, (o, a) => {
    if (!o.isInline || !o.isAtom)
      return;
    s++;
    let l = null;
    if (i instanceof Qs) {
      let c = o.marks, d;
      for (; d = i.isInSet(c); )
        (l || (l = [])).push(d), c = d.removeFromSet(c);
    } else i ? i.isInSet(o.marks) && (l = [i]) : l = o.marks;
    if (l && l.length) {
      let c = Math.min(a + o.nodeSize, t);
      for (let d = 0; d < l.length; d++) {
        let f = l[d], h;
        for (let p = 0; p < r.length; p++) {
          let m = r[p];
          m.step == s - 1 && f.eq(r[p].style) && (h = m);
        }
        h ? (h.to = c, h.step = s) : r.push({ style: f, from: Math.max(a, e), to: c, step: s });
      }
    }
  }), r.forEach((o) => n.step(new Un(o.from, o.to, o.style)));
}
function ga(n, e, t, i = t.contentMatch, r = !0) {
  let s = n.doc.nodeAt(e), o = [], a = e + 1;
  for (let l = 0; l < s.childCount; l++) {
    let c = s.child(l), d = a + c.nodeSize, f = i.matchType(c.type);
    if (!f)
      o.push(new dt(a, d, L.empty));
    else {
      i = f;
      for (let h = 0; h < c.marks.length; h++)
        t.allowsMarkType(c.marks[h].type) || n.step(new Un(a, d, c.marks[h]));
      if (r && c.isText && t.whitespace != "pre") {
        let h, p = /\r?\n|\r/g, m;
        for (; h = p.exec(c.text); )
          m || (m = new L(E.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), o.push(new dt(a + h.index, a + h.index + h[0].length, m));
      }
    }
    a = d;
  }
  if (!i.validEnd) {
    let l = i.fillBefore(E.empty, !0);
    n.replace(a, a, new L(l, 0, 0));
  }
  for (let l = o.length - 1; l >= 0; l--)
    n.step(o[l]);
}
function Th(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Mr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let i = n.depth, r = 0, s = 0; ; --i) {
    let o = n.$from.node(i), a = n.$from.index(i) + r, l = n.$to.indexAfter(i) - s;
    if (i < n.depth && o.canReplace(a, l, t))
      return i;
    if (i == 0 || o.type.spec.isolating || !Th(o, a, l))
      break;
    a && (r = 1), l < o.childCount && (s = 1);
  }
  return null;
}
function Oh(n, e, t) {
  let { $from: i, $to: r, depth: s } = e, o = i.before(s + 1), a = r.after(s + 1), l = o, c = a, d = E.empty, f = 0;
  for (let m = s, y = !1; m > t; m--)
    y || i.index(m) > 0 ? (y = !0, d = E.from(i.node(m).copy(d)), f++) : l--;
  let h = E.empty, p = 0;
  for (let m = s, y = !1; m > t; m--)
    y || r.after(m + 1) < r.end(m) ? (y = !0, h = E.from(r.node(m).copy(h)), p++) : c++;
  n.step(new Mt(l, c, o, a, new L(d.append(h), f, p), d.size - f, !0));
}
function ya(n, e, t = null, i = n) {
  let r = Ah(n, e), s = r && Dh(i, e);
  return s ? r.map(wl).concat({ type: e, attrs: t }).concat(s.map(wl)) : null;
}
function wl(n) {
  return { type: n, attrs: null };
}
function Ah(n, e) {
  let { parent: t, startIndex: i, endIndex: r } = n, s = t.contentMatchAt(i).findWrapping(e);
  if (!s)
    return null;
  let o = s.length ? s[0] : e;
  return t.canReplaceWith(i, r, o) ? s : null;
}
function Dh(n, e) {
  let { parent: t, startIndex: i, endIndex: r } = n, s = t.child(i), o = e.contentMatch.findWrapping(s.type);
  if (!o)
    return null;
  let l = (o.length ? o[o.length - 1] : e).contentMatch;
  for (let c = i; l && c < r; c++)
    l = l.matchType(t.child(c).type);
  return !l || !l.validEnd ? null : o;
}
function Ih(n, e, t) {
  let i = E.empty;
  for (let o = t.length - 1; o >= 0; o--) {
    if (i.size) {
      let a = t[o].type.contentMatch.matchFragment(i);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    i = E.from(t[o].type.create(t[o].attrs, i));
  }
  let r = e.start, s = e.end;
  n.step(new Mt(r, s, r, s, new L(i, 0, 0), t.length, !0));
}
function _h(n, e, t, i, r) {
  if (!i.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let s = n.steps.length;
  n.doc.nodesBetween(e, t, (o, a) => {
    let l = typeof r == "function" ? r(o) : r;
    if (o.isTextblock && !o.hasMarkup(i, l) && Rh(n.doc, n.mapping.slice(s).map(a), i)) {
      let c = null;
      if (i.schema.linebreakReplacement) {
        let p = i.whitespace == "pre", m = !!i.contentMatch.matchType(i.schema.linebreakReplacement);
        p && !m ? c = !1 : !p && m && (c = !0);
      }
      c === !1 && id(n, o, a, s), ga(n, n.mapping.slice(s).map(a, 1), i, void 0, c === null);
      let d = n.mapping.slice(s), f = d.map(a, 1), h = d.map(a + o.nodeSize, 1);
      return n.step(new Mt(f, h, f + 1, h - 1, new L(E.from(i.create(l, null, o.marks)), 0, 0), 1, !0)), c === !0 && nd(n, o, a, s), !1;
    }
  });
}
function nd(n, e, t, i) {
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
function id(n, e, t, i) {
  e.forEach((r, s) => {
    if (r.type == r.type.schema.linebreakReplacement) {
      let o = n.mapping.slice(i).map(t + 1 + s);
      n.replaceWith(o, o + 1, e.type.schema.text(`
`));
    }
  });
}
function Rh(n, e, t) {
  let i = n.resolve(e), r = i.index();
  return i.parent.canReplaceWith(r, r + 1, t);
}
function Ph(n, e, t, i, r) {
  let s = n.doc.nodeAt(e);
  if (!s)
    throw new RangeError("No node at given position");
  t || (t = s.type);
  let o = t.create(i, null, r || s.marks);
  if (s.isLeaf)
    return n.replaceWith(e, e + s.nodeSize, o);
  if (!t.validContent(s.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Mt(e, e + s.nodeSize, e + 1, e + s.nodeSize - 1, new L(E.from(o), 0, 0), 1, !0));
}
function ri(n, e, t = 1, i) {
  let r = n.resolve(e), s = r.depth - t, o = i && i[i.length - 1] || r.parent;
  if (s < 0 || r.parent.type.spec.isolating || !r.parent.canReplace(r.index(), r.parent.childCount) || !o.type.validContent(r.parent.content.cutByIndex(r.index(), r.parent.childCount)))
    return !1;
  for (let c = r.depth - 1, d = t - 2; c > s; c--, d--) {
    let f = r.node(c), h = r.index(c);
    if (f.type.spec.isolating)
      return !1;
    let p = f.content.cutByIndex(h, f.childCount), m = i && i[d + 1];
    m && (p = p.replaceChild(0, m.type.create(m.attrs)));
    let y = i && i[d] || f;
    if (!f.canReplace(h + 1, f.childCount) || !y.type.validContent(p))
      return !1;
  }
  let a = r.indexAfter(s), l = i && i[0];
  return r.node(s).canReplaceWith(a, a, l ? l.type : r.node(s + 1).type);
}
function zh(n, e, t = 1, i) {
  let r = n.doc.resolve(e), s = E.empty, o = E.empty;
  for (let a = r.depth, l = r.depth - t, c = t - 1; a > l; a--, c--) {
    s = E.from(r.node(a).copy(s));
    let d = i && i[c];
    o = E.from(d ? d.type.create(d.attrs, o) : r.node(a).copy(o));
  }
  n.step(new dt(e, e, new L(s.append(o), t, t), !0));
}
function Ni(n, e) {
  let t = n.resolve(e), i = t.index();
  return rd(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(i, i + 1);
}
function Bh(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: i } = n.type.schema;
  for (let r = 0; r < e.childCount; r++) {
    let s = e.child(r), o = s.type == i ? n.type.schema.nodes.text : s.type;
    if (t = t.matchType(o), !t || !n.type.allowsMarks(s.marks))
      return !1;
  }
  return t.validEnd;
}
function rd(n, e) {
  return !!(n && e && !n.isLeaf && Bh(n, e));
}
function Zs(n, e, t = -1) {
  let i = n.resolve(e);
  for (let r = i.depth; ; r--) {
    let s, o, a = i.index(r);
    if (r == i.depth ? (s = i.nodeBefore, o = i.nodeAfter) : t > 0 ? (s = i.node(r + 1), a++, o = i.node(r).maybeChild(a)) : (s = i.node(r).maybeChild(a - 1), o = i.node(r + 1)), s && !s.isTextblock && rd(s, o) && i.node(r).canReplace(a, a + 1))
      return e;
    if (r == 0)
      break;
    e = t < 0 ? i.before(r) : i.after(r);
  }
}
function Lh(n, e, t) {
  let i = null, { linebreakReplacement: r } = n.doc.type.schema, s = n.doc.resolve(e - t), o = s.node().type;
  if (r && o.inlineContent) {
    let d = o.whitespace == "pre", f = !!o.contentMatch.matchType(r);
    d && !f ? i = !1 : !d && f && (i = !0);
  }
  let a = n.steps.length;
  if (i === !1) {
    let d = n.doc.resolve(e + t);
    id(n, d.node(), d.before(), a);
  }
  o.inlineContent && ga(n, e + t - 1, o, s.node().contentMatchAt(s.index()), i == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new dt(c, l.map(e + t, -1), L.empty, !0)), i === !0) {
    let d = n.doc.resolve(c);
    nd(n, d.node(), d.before(), n.steps.length);
  }
  return n;
}
function Fh(n, e, t) {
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
function Vh(n, e, t) {
  let i = n.resolve(e);
  if (!t.content.size)
    return e;
  let r = t.content;
  for (let s = 0; s < t.openStart; s++)
    r = r.firstChild.content;
  for (let s = 1; s <= (t.openStart == 0 && t.size ? 2 : 1); s++)
    for (let o = i.depth; o >= 0; o--) {
      let a = o == i.depth ? 0 : i.pos <= (i.start(o + 1) + i.end(o + 1)) / 2 ? -1 : 1, l = i.index(o) + (a > 0 ? 1 : 0), c = i.node(o), d = !1;
      if (s == 1)
        d = c.canReplace(l, l, r);
      else {
        let f = c.contentMatchAt(l).findWrapping(r.firstChild.type);
        d = f && c.canReplaceWith(l, l, f[0]);
      }
      if (d)
        return a == 0 ? i.pos : a < 0 ? i.before(o + 1) : i.after(o + 1);
    }
  return null;
}
function eo(n, e, t = e, i = L.empty) {
  if (e == t && !i.size)
    return null;
  let r = n.resolve(e), s = n.resolve(t);
  return sd(r, s, i) ? new dt(e, t, i) : new jh(r, s, i).fit();
}
function sd(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class jh {
  constructor(e, t, i) {
    this.$from = e, this.$to = t, this.unplaced = i, this.frontier = [], this.placed = E.empty;
    for (let r = 0; r <= e.depth; r++) {
      let s = e.node(r);
      this.frontier.push({
        type: s.type,
        match: s.contentMatchAt(e.indexAfter(r))
      });
    }
    for (let r = e.depth; r > 0; r--)
      this.placed = E.from(e.node(r).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, i = this.$from, r = this.close(e < 0 ? this.$to : i.doc.resolve(e));
    if (!r)
      return null;
    let s = this.placed, o = i.depth, a = r.depth;
    for (; o && a && s.childCount == 1; )
      s = s.firstChild.content, o--, a--;
    let l = new L(s, o, a);
    return e > -1 ? new Mt(i.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || i.pos != this.$to.pos ? new dt(i.pos, r.pos, l) : null;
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
        i ? (s = xl(this.unplaced.content, i - 1).firstChild, r = s.content) : r = this.unplaced.content;
        let o = r.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], d, f = null;
          if (t == 1 && (o ? c.matchType(o.type) || (f = c.fillBefore(E.from(o), !1)) : s && l.compatibleContent(s.type)))
            return { sliceDepth: i, frontierDepth: a, parent: s, inject: f };
          if (t == 2 && o && (d = c.findWrapping(o.type)))
            return { sliceDepth: i, frontierDepth: a, parent: s, wrap: d };
          if (s && c.matchType(s.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: i } = this.unplaced;
    return Sl(e, -1) <= t ? !1 : (this.unplaced.size > 1 && Sl(e, 1) > i && i++, this.unplaced = new L(e, t + 1, i), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: i } = this.unplaced, r = xl(e, t);
    if (r.childCount <= 1 && t > 0) {
      let s = e.size - t <= t + r.size;
      this.unplaced = new L(zr(e, t - 1, 1), t - 1, s ? t - 1 : i);
    } else
      this.unplaced = new L(zr(e, t, 1), t, i);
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
    let o = this.unplaced, a = i ? i.content : o.content, l = o.openStart - e, c = 0, d = [], { match: f, type: h } = this.frontier[t];
    if (r) {
      for (let y = 0; y < r.childCount; y++)
        d.push(r.child(y));
      f = f.matchFragment(r);
    }
    let p = a.size + e - (o.content.size - o.openEnd);
    for (; c < a.childCount; ) {
      let y = a.child(c), v = f.matchType(y.type);
      if (!v)
        break;
      c++, (c > 1 || l == 0 || y.content.size) && (f = v, d.push(od(y.mark(h.allowedMarks(y.marks)), c == 1 ? l : 0, c == a.childCount ? p : -1)));
    }
    let m = c == a.childCount;
    m || (p = -1), this.placed = Br(this.placed, t, E.from(d)), this.frontier[t].match = f, m && p < 0 && i && i.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let y = 0, v = a; y < p; y++) {
      let w = v.lastChild;
      this.frontier.push({ type: w.type, match: w.contentMatchAt(w.childCount) }), v = w.content;
    }
    this.unplaced = m ? e == 0 ? L.empty : new L(zr(o.content, e - 1, 1), e - 1, p < 0 ? o.openEnd : e - 1) : new L(zr(o.content, e, c), o.openStart, o.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !Ao(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: i } = this.$to, r = this.$to.after(i);
    for (; i > 1 && r == this.$to.end(--i); )
      ++r;
    return r;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: i, type: r } = this.frontier[t], s = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), o = Ao(e, t, r, i, s);
      if (o) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], d = Ao(e, a, c, l, !0);
          if (!d || d.childCount)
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
    t.fit.childCount && (this.placed = Br(this.placed, t.depth, t.fit)), e = t.move;
    for (let i = t.depth + 1; i <= e.depth; i++) {
      let r = e.node(i), s = r.type.contentMatch.fillBefore(r.content, !0, e.index(i));
      this.openFrontierNode(r.type, r.attrs, s);
    }
    return e;
  }
  openFrontierNode(e, t = null, i) {
    let r = this.frontier[this.depth];
    r.match = r.match.matchType(e), this.placed = Br(this.placed, this.depth, E.from(e.create(t, i))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(E.empty, !0);
    t.childCount && (this.placed = Br(this.placed, this.frontier.length, t));
  }
}
function zr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(zr(n.firstChild.content, e - 1, t)));
}
function Br(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Br(n.lastChild.content, e - 1, t)));
}
function xl(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function od(n, e, t) {
  if (e <= 0)
    return n;
  let i = n.content;
  return e > 1 && (i = i.replaceChild(0, od(i.firstChild, e - 1, i.childCount == 1 ? t - 1 : 0))), e > 0 && (i = n.type.contentMatch.fillBefore(i).append(i), t <= 0 && (i = i.append(n.type.contentMatch.matchFragment(i).fillBefore(E.empty, !0)))), n.copy(i);
}
function Ao(n, e, t, i, r) {
  let s = n.node(e), o = r ? n.indexAfter(e) : n.index(e);
  if (o == s.childCount && !t.compatibleContent(s.type))
    return null;
  let a = i.fillBefore(s.content, !0, o);
  return a && !Wh(t, s.content, o) ? a : null;
}
function Wh(n, e, t) {
  for (let i = t; i < e.childCount; i++)
    if (!n.allowsMarks(e.child(i).marks))
      return !0;
  return !1;
}
function Uh(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Sl(n, e) {
  for (let t = 0; ; t++) {
    let i = e < 0 ? n.firstChild : n.lastChild;
    if (!i || i.isAtom)
      return t;
    n = i.content;
  }
}
function Kh(n, e, t, i) {
  if (!i.size)
    return n.deleteRange(e, t);
  let r = n.doc.resolve(e), s = n.doc.resolve(t);
  if (sd(r, s, i))
    return n.step(new dt(e, t, i));
  let o = ld(r, s);
  o[o.length - 1] == 0 && o.pop();
  let a = -(r.depth + 1);
  o.unshift(a);
  for (let h = r.depth, p = r.pos - 1; h > 0; h--, p--) {
    let m = r.node(h).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    o.indexOf(h) > -1 ? a = h : r.before(h) == p && o.splice(1, 0, -h);
  }
  let l = o.indexOf(a), c = [], d = i.openStart;
  for (let h = i.content, p = 0; ; p++) {
    let m = h.firstChild;
    if (c.push(m), p == i.openStart)
      break;
    h = m.content;
  }
  for (let h = d - 1; h >= 0; h--) {
    let p = c[h], m = Uh(p.type);
    if (m && !p.sameMarkup(r.node(Math.abs(a) - 1)))
      d = h;
    else if (m || !p.type.isTextblock)
      break;
  }
  for (let h = i.openStart; h >= 0; h--) {
    let p = (h + d + 1) % (i.openStart + 1), m = c[p];
    if (m)
      for (let y = 0; y < o.length; y++) {
        let v = o[(y + l) % o.length], w = !0;
        v < 0 && (w = !1, v = -v);
        let P = r.node(v - 1), D = r.index(v - 1);
        if (P.canReplaceWith(D, D, m.type, m.marks))
          return n.replace(r.before(v), w ? s.after(v) : t, new L(ad(i.content, 0, i.openStart, p), p, i.openEnd));
      }
  }
  let f = n.steps.length;
  for (let h = o.length - 1; h >= 0 && (n.replace(e, t, i), !(n.steps.length > f)); h--) {
    let p = o[h];
    p < 0 || (e = r.before(p), t = s.after(p));
  }
}
function ad(n, e, t, i, r) {
  if (e < t) {
    let s = n.firstChild;
    n = n.replaceChild(0, s.copy(ad(s.content, e + 1, t, i, s)));
  }
  if (e > i) {
    let s = r.contentMatchAt(0), o = s.fillBefore(n).append(n);
    n = o.append(s.matchFragment(o).fillBefore(E.empty, !0));
  }
  return n;
}
function qh(n, e, t, i) {
  if (!i.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let r = Fh(n.doc, e, i.type);
    r != null && (e = t = r);
  }
  n.replaceRange(e, t, new L(E.from(i), 0, 0));
}
function Hh(n, e, t) {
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
  let s = ld(i, r);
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
function ld(n, e) {
  let t = [], i = Math.min(n.depth, e.depth);
  for (let r = i; r >= 0; r--) {
    let s = n.start(r);
    if (s < n.pos - (n.depth - r) || e.end(r) > e.pos + (e.depth - r) || n.node(r).type.spec.isolating || e.node(r).type.spec.isolating)
      break;
    (s == e.start(r) || r == n.depth && r == e.depth && n.parent.inlineContent && e.parent.inlineContent && r && e.start(r - 1) == s - 1) && t.push(r);
  }
  return t;
}
class pr extends yt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, i) {
    super(), this.pos = e, this.attr = t, this.value = i;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return ut.fail("No node at attribute step's position");
    let i = /* @__PURE__ */ Object.create(null);
    for (let s in t.attrs)
      i[s] = t.attrs[s];
    i[this.attr] = this.value;
    let r = t.type.create(i, null, t.marks);
    return ut.fromReplace(e, this.pos, this.pos + 1, new L(E.from(r), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return un.empty;
  }
  invert(e) {
    return new pr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new pr(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new pr(t.pos, t.attr, t.value);
  }
}
yt.jsonID("attr", pr);
class Gr extends yt {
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
    return ut.ok(i);
  }
  getMap() {
    return un.empty;
  }
  invert(e) {
    return new Gr(this.attr, e.attrs[this.attr]);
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
    return new Gr(t.attr, t.value);
  }
}
yt.jsonID("docAttr", Gr);
let gr = class extends Error {
};
gr = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
gr.prototype = Object.create(Error.prototype);
gr.prototype.constructor = gr;
gr.prototype.name = "TransformError";
class cd {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Yr();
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
      throw new gr(t.failed);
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
  replace(e, t = e, i = L.empty) {
    let r = eo(this.doc, e, t, i);
    return r && this.step(r), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, i) {
    return this.replace(e, t, new L(E.from(i), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, L.empty);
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
    return Kh(this, e, t, i), this;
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
    return qh(this, e, t, i), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Hh(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Oh(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Lh(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Ih(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, i, r = null) {
    return _h(this, e, t, i, r), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, i = null, r) {
    return Ph(this, e, t, i, r), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, i) {
    return this.step(new pr(e, t, i)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new Gr(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new ki(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let i = this.doc.nodeAt(e);
    if (!i)
      throw new RangeError("No node at position " + e);
    if (t instanceof Be)
      t.isInSet(i.marks) && this.step(new Hi(e, t));
    else {
      let r = i.marks, s, o = [];
      for (; s = t.isInSet(r); )
        o.push(new Hi(e, s)), r = s.removeFromSet(r);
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
    return zh(this, e, t, i), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, i) {
    return Eh(this, e, t, i), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, i) {
    return Nh(this, e, t, i), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, i) {
    return ga(this, e, t, i), this;
  }
}
const Do = /* @__PURE__ */ Object.create(null);
class ge {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, i) {
    this.$anchor = e, this.$head = t, this.ranges = i || [new Jh(e.min(t), e.max(t))];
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
  replace(e, t = L.empty) {
    let i = t.content.lastChild, r = null;
    for (let a = 0; a < t.openEnd; a++)
      r = i, i = i.lastChild;
    let s = e.steps.length, o = this.ranges;
    for (let a = 0; a < o.length; a++) {
      let { $from: l, $to: c } = o[a], d = e.mapping.slice(s);
      e.replaceRange(d.map(l.pos), d.map(c.pos), a ? L.empty : t), a == 0 && El(e, s, (i ? i.isInline : r && r.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let i = e.steps.length, r = this.ranges;
    for (let s = 0; s < r.length; s++) {
      let { $from: o, $to: a } = r[s], l = e.mapping.slice(i), c = l.map(o.pos), d = l.map(a.pos);
      s ? e.deleteRange(c, d) : (e.replaceRangeWith(c, d, t), El(e, i, t.isInline ? -1 : 1));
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
    let r = e.parent.inlineContent ? new X(e) : cr(e.node(0), e.parent, e.pos, e.index(), t, i);
    if (r)
      return r;
    for (let s = e.depth - 1; s >= 0; s--) {
      let o = t < 0 ? cr(e.node(0), e.node(s), e.before(s + 1), e.index(s), t, i) : cr(e.node(0), e.node(s), e.after(s + 1), e.index(s) + 1, t, i);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new fn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return cr(e, e, 0, 0, 1) || new fn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return cr(e, e, e.content.size, e.childCount, -1) || new fn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let i = Do[t.type];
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
    if (e in Do)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Do[e] = t, t.prototype.jsonID = e, t;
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
    return X.between(this.$anchor, this.$head).getBookmark();
  }
}
ge.prototype.visible = !0;
class Jh {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Cl = !1;
function Ml(n) {
  !Cl && !n.parent.inlineContent && (Cl = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class X extends ge {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Ml(e), Ml(t), super(e, t);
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
      return ge.near(i);
    let r = e.resolve(t.map(this.anchor));
    return new X(r.parent.inlineContent ? r : i, i);
  }
  replace(e, t = L.empty) {
    if (super.replace(e, t), t == L.empty) {
      let i = this.$from.marksAcross(this.$to);
      i && e.ensureMarks(i);
    }
  }
  eq(e) {
    return e instanceof X && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new to(this.anchor, this.head);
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
    return new X(e.resolve(t.anchor), e.resolve(t.head));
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
      let s = ge.findFrom(t, i, !0) || ge.findFrom(t, -i, !0);
      if (s)
        t = s.$head;
      else
        return ge.near(t, i);
    }
    return e.parent.inlineContent || (r == 0 ? e = t : (e = (ge.findFrom(e, -i, !0) || ge.findFrom(e, i, !0)).$anchor, e.pos < t.pos != r < 0 && (e = t))), new X(e, t);
  }
}
ge.jsonID("text", X);
class to {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new to(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return X.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class G extends ge {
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
    return i ? ge.near(s) : new G(s);
  }
  content() {
    return new L(E.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof G && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new ba(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new G(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new G(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
G.prototype.visible = !1;
ge.jsonID("node", G);
class ba {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: i } = e.mapResult(this.anchor);
    return t ? new to(i, i) : new ba(i);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), i = t.nodeAfter;
    return i && G.isSelectable(i) ? new G(t) : ge.near(t);
  }
}
class fn extends ge {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = L.empty) {
    if (t == L.empty) {
      e.delete(0, e.doc.content.size);
      let i = ge.atStart(e.doc);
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
    return new fn(e);
  }
  map(e) {
    return new fn(e);
  }
  eq(e) {
    return e instanceof fn;
  }
  getBookmark() {
    return $h;
  }
}
ge.jsonID("all", fn);
const $h = {
  map() {
    return this;
  },
  resolve(n) {
    return new fn(n);
  }
};
function cr(n, e, t, i, r, s = !1) {
  if (e.inlineContent)
    return X.create(n, t);
  for (let o = i - (r > 0 ? 0 : 1); r > 0 ? o < e.childCount : o >= 0; o += r) {
    let a = e.child(o);
    if (a.isAtom) {
      if (!s && G.isSelectable(a))
        return G.create(n, t - (r < 0 ? a.nodeSize : 0));
    } else {
      let l = cr(n, a, t + r, r < 0 ? a.childCount : 0, r, s);
      if (l)
        return l;
    }
    t += a.nodeSize * r;
  }
  return null;
}
function El(n, e, t) {
  let i = n.steps.length - 1;
  if (i < e)
    return;
  let r = n.steps[i];
  if (!(r instanceof dt || r instanceof Mt))
    return;
  let s = n.mapping.maps[i], o;
  s.forEach((a, l, c, d) => {
    o == null && (o = d);
  }), n.setSelection(ge.near(n.doc.resolve(o), t));
}
const Nl = 1, ws = 2, Tl = 4;
class Yh extends cd {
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
    return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | Nl) & ~ws, this.storedMarks = null, this;
  }
  /**
  Whether the selection was explicitly updated by this transaction.
  */
  get selectionSet() {
    return (this.updated & Nl) > 0;
  }
  /**
  Set the current stored marks.
  */
  setStoredMarks(e) {
    return this.storedMarks = e, this.updated |= ws, this;
  }
  /**
  Make sure the current stored marks or, if that is null, the marks
  at the selection, match the given set of marks. Does nothing if
  this is already the case.
  */
  ensureMarks(e) {
    return Be.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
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
    return (this.updated & ws) > 0;
  }
  /**
  @internal
  */
  addStep(e, t) {
    super.addStep(e, t), this.updated = this.updated & ~ws, this.storedMarks = null;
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
    return t && (e = e.mark(this.storedMarks || (i.empty ? i.$from.marks() : i.$from.marksAcross(i.$to) || Be.none))), i.replaceWith(this, e), this;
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
      return this.replaceRangeWith(t, i, r.text(e, s)), !this.selection.empty && this.selection.to == t + e.length && this.setSelection(ge.near(this.selection.$to)), this;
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
    return this.updated |= Tl, this;
  }
  /**
  True when this transaction has had `scrollIntoView` called on it.
  */
  get scrolledIntoView() {
    return (this.updated & Tl) > 0;
  }
}
function Ol(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Lr {
  constructor(e, t, i) {
    this.name = e, this.init = Ol(t.init, i), this.apply = Ol(t.apply, i);
  }
}
const Gh = [
  new Lr("doc", {
    init(n) {
      return n.doc || n.schema.topNodeType.createAndFill();
    },
    apply(n) {
      return n.doc;
    }
  }),
  new Lr("selection", {
    init(n, e) {
      return n.selection || ge.atStart(e.doc);
    },
    apply(n) {
      return n.selection;
    }
  }),
  new Lr("storedMarks", {
    init(n) {
      return n.storedMarks || null;
    },
    apply(n, e, t, i) {
      return i.selection.$cursor ? n.storedMarks : null;
    }
  }),
  new Lr("scrollToSelection", {
    init() {
      return 0;
    },
    apply(n, e) {
      return n.scrolledIntoView ? e + 1 : e;
    }
  })
];
class Io {
  constructor(e, t) {
    this.schema = e, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = Gh.slice(), t && t.forEach((i) => {
      if (this.pluginsByKey[i.key])
        throw new RangeError("Adding different instances of a keyed plugin (" + i.key + ")");
      this.plugins.push(i), this.pluginsByKey[i.key] = i, i.spec.state && this.fields.push(new Lr(i.key, i.spec.state, i));
    });
  }
}
class ti {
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
          let l = r ? r[o].n : 0, c = r ? r[o].state : this, d = l < t.length && a.spec.appendTransaction.call(a, l ? t.slice(l) : t, c, i);
          if (d && i.filterTransaction(d, o)) {
            if (d.setMeta("appendedTransaction", e), !r) {
              r = [];
              for (let f = 0; f < this.config.plugins.length; f++)
                r.push(f < o ? { state: i, n: t.length } : { state: this, n: 0 });
            }
            t.push(d), i = i.applyInner(d), s = !0;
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
    let t = new ti(this.config), i = this.config.fields;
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
    return new Yh(this);
  }
  /**
  Create a new state.
  */
  static create(e) {
    let t = new Io(e.doc ? e.doc.type.schema : e.schema, e.plugins), i = new ti(t);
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
    let t = new Io(this.schema, e.plugins), i = t.fields, r = new ti(t);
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
    let r = new Io(e.schema, e.plugins), s = new ti(r);
    return r.fields.forEach((o) => {
      if (o.name == "doc")
        s.doc = ji.fromJSON(e.schema, t.doc);
      else if (o.name == "selection")
        s.selection = ge.fromJSON(s.doc, t.selection);
      else if (o.name == "storedMarks")
        t.storedMarks && (s.storedMarks = t.storedMarks.map(e.schema.markFromJSON));
      else {
        if (i)
          for (let a in i) {
            let l = i[a], c = l.spec.state;
            if (l.key == o.name && c && c.fromJSON && Object.prototype.hasOwnProperty.call(t, a)) {
              s[o.name] = c.fromJSON.call(l, e, t[a], s);
              return;
            }
          }
        s[o.name] = o.init(e, s);
      }
    }), s;
  }
}
function dd(n, e, t) {
  for (let i in n) {
    let r = n[i];
    r instanceof Function ? r = r.bind(e) : i == "handleDOMEvents" && (r = dd(r, e, {})), t[i] = r;
  }
  return t;
}
class pn {
  /**
  Create a plugin.
  */
  constructor(e) {
    this.spec = e, this.props = {}, e.props && dd(e.props, this, this.props), this.key = e.key ? e.key.key : ud("plugin");
  }
  /**
  Extract the plugin's state field from an editor state.
  */
  getState(e) {
    return e[this.key];
  }
}
const _o = /* @__PURE__ */ Object.create(null);
function ud(n) {
  return n in _o ? n + "$" + ++_o[n] : (_o[n] = 0, n + "$");
}
class _n {
  /**
  Create a plugin key.
  */
  constructor(e = "key") {
    this.key = ud(e);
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
function Xh(n, e = ["doc", "section", "column"]) {
  const t = n.selection.$from;
  for (let i = t.depth; i >= 0; i--) {
    const r = t.node(i);
    if (!e.includes(r.type.name)) continue;
    const s = t.index(i), o = r.maybeChild(s);
    let l = i === 0 ? 0 : t.start(i);
    for (let d = 0; d < s; d++) l += r.child(d).nodeSize;
    const c = (o == null ? void 0 : o.type.name) === "paragraph" && o.content.size === 0;
    return { parent: r, depth: i, index: s, from: c ? l : l + ((o == null ? void 0 : o.nodeSize) || 0), to: c ? l + o.nodeSize : l + ((o == null ? void 0 : o.nodeSize) || 0) };
  }
  return null;
}
function fd(n, e, { containers: t = ["doc", "section", "column"], selectInside: i = !1 } = {}) {
  const r = Xh(n, t);
  if (!r || !e.length) return null;
  const s = E.fromArray(e), o = r.parent.content.findIndex(r.from - (r.depth === 0 ? 0 : n.selection.$from.start(r.depth))).index, a = r.parent.content.findIndex(r.to - (r.depth === 0 ? 0 : n.selection.$from.start(r.depth))).index;
  if (!r.parent.canReplace(o, a, s)) return null;
  n.replaceWith(r.from, r.to, s);
  const l = i ? r.from + 1 : r.from + s.size - 1;
  return n.setSelection(X.near(n.doc.resolve(Math.min(n.doc.content.size, l)))), { from: r.from, to: r.from + s.size };
}
function mk(n, e) {
  var i;
  const t = n.selection;
  if (((i = t.node) == null ? void 0 : i.type.name) === e) return t.from;
  for (let r = t.$from.depth; r > 0; r--) if (t.$from.node(r).type.name === e) return t.$from.before(r);
  return null;
}
var Al = Object.defineProperty, Qh = (n, e) => {
  let t = {};
  for (var i in n) Al(t, i, {
    get: n[i],
    enumerable: !0
  });
  return Al(t, Symbol.toStringTag, { value: "Module" }), t;
};
const hd = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function pd(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const md = (n, e, t) => {
  let i = pd(n, t);
  if (!i)
    return !1;
  let r = va(i);
  if (!r) {
    let o = i.blockRange(), a = o && Mr(o);
    return a == null ? !1 : (e && e(n.tr.lift(o, a).scrollIntoView()), !0);
  }
  let s = r.nodeBefore;
  if (Cd(n, r, e, -1))
    return !0;
  if (i.parent.content.size == 0 && (yr(s, "end") || G.isSelectable(s)))
    for (let o = i.depth; ; o--) {
      let a = eo(n.doc, i.before(o), i.after(o), L.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(yr(s, "end") ? ge.findFrom(l.doc.resolve(l.mapping.map(r.pos, -1)), -1) : G.create(l.doc, r.pos - s.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (o == 1 || i.node(o - 1).childCount > 1)
        break;
    }
  return s.isAtom && r.depth == i.depth - 1 ? (e && e(n.tr.delete(r.pos - s.nodeSize, r.pos).scrollIntoView()), !0) : !1;
}, Zh = (n, e, t) => {
  let i = pd(n, t);
  if (!i)
    return !1;
  let r = va(i);
  return r ? gd(n, r, e) : !1;
}, ep = (n, e, t) => {
  let i = bd(n, t);
  if (!i)
    return !1;
  let r = ka(i);
  return r ? gd(n, r, e) : !1;
};
function gd(n, e, t) {
  let i = e.nodeBefore, r = i, s = e.pos - 1;
  for (; !r.isTextblock; s--) {
    if (r.type.spec.isolating)
      return !1;
    let d = r.lastChild;
    if (!d)
      return !1;
    r = d;
  }
  let o = e.nodeAfter, a = o, l = e.pos + 1;
  for (; !a.isTextblock; l++) {
    if (a.type.spec.isolating)
      return !1;
    let d = a.firstChild;
    if (!d)
      return !1;
    a = d;
  }
  let c = eo(n.doc, s, l, L.empty);
  if (!c || c.from != s || c instanceof dt && c.slice.size >= l - s)
    return !1;
  if (t) {
    let d = n.tr.step(c);
    d.setSelection(X.create(d.doc, s)), t(d.scrollIntoView());
  }
  return !0;
}
function yr(n, e, t = !1) {
  for (let i = n; i; i = e == "start" ? i.firstChild : i.lastChild) {
    if (i.isTextblock)
      return !0;
    if (t && i.childCount != 1)
      return !1;
  }
  return !1;
}
const yd = (n, e, t) => {
  let { $head: i, empty: r } = n.selection, s = i;
  if (!r)
    return !1;
  if (i.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : i.parentOffset > 0)
      return !1;
    s = va(i);
  }
  let o = s && s.nodeBefore;
  return !o || !G.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(G.create(n.doc, s.pos - o.nodeSize)).scrollIntoView()), !0);
};
function va(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function bd(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const vd = (n, e, t) => {
  let i = bd(n, t);
  if (!i)
    return !1;
  let r = ka(i);
  if (!r)
    return !1;
  let s = r.nodeAfter;
  if (Cd(n, r, e, 1))
    return !0;
  if (i.parent.content.size == 0 && (yr(s, "start") || G.isSelectable(s))) {
    let o = eo(n.doc, i.before(), i.after(), L.empty);
    if (o && o.slice.size < o.to - o.from) {
      if (e) {
        let a = n.tr.step(o);
        a.setSelection(yr(s, "start") ? ge.findFrom(a.doc.resolve(a.mapping.map(r.pos)), 1) : G.create(a.doc, a.mapping.map(r.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return s.isAtom && r.depth == i.depth - 1 ? (e && e(n.tr.delete(r.pos, r.pos + s.nodeSize).scrollIntoView()), !0) : !1;
}, kd = (n, e, t) => {
  let { $head: i, empty: r } = n.selection, s = i;
  if (!r)
    return !1;
  if (i.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : i.parentOffset < i.parent.content.size)
      return !1;
    s = ka(i);
  }
  let o = s && s.nodeAfter;
  return !o || !G.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(G.create(n.doc, s.pos)).scrollIntoView()), !0);
};
function ka(n) {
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
const tp = (n, e) => {
  let t = n.selection, i = t instanceof G, r;
  if (i) {
    if (t.node.isTextblock || !Ni(n.doc, t.from))
      return !1;
    r = t.from;
  } else if (r = Zs(n.doc, t.from, -1), r == null)
    return !1;
  if (e) {
    let s = n.tr.join(r);
    i && s.setSelection(G.create(s.doc, r - n.doc.resolve(r).nodeBefore.nodeSize)), e(s.scrollIntoView());
  }
  return !0;
}, np = (n, e) => {
  let t = n.selection, i;
  if (t instanceof G) {
    if (t.node.isTextblock || !Ni(n.doc, t.to))
      return !1;
    i = t.to;
  } else if (i = Zs(n.doc, t.to, 1), i == null)
    return !1;
  return e && e(n.tr.join(i).scrollIntoView()), !0;
}, ip = (n, e) => {
  let { $from: t, $to: i } = n.selection, r = t.blockRange(i), s = r && Mr(r);
  return s == null ? !1 : (e && e(n.tr.lift(r, s).scrollIntoView()), !0);
}, wd = (n, e) => {
  let { $head: t, $anchor: i } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(i) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function wa(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const rp = (n, e) => {
  let { $head: t, $anchor: i } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(i))
    return !1;
  let r = t.node(-1), s = t.indexAfter(-1), o = wa(r.contentMatchAt(s));
  if (!o || !r.canReplaceWith(s, s, o))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, o.createAndFill());
    l.setSelection(ge.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, xd = (n, e) => {
  let t = n.selection, { $from: i, $to: r } = t;
  if (t instanceof fn || i.parent.inlineContent || r.parent.inlineContent)
    return !1;
  let s = wa(r.parent.contentMatchAt(r.indexAfter()));
  if (!s || !s.isTextblock)
    return !1;
  if (e) {
    let o = (!i.parentOffset && r.index() < r.parent.childCount ? i : r).pos, a = n.tr.insert(o, s.createAndFill());
    a.setSelection(X.create(a.doc, o + 1)), e(a.scrollIntoView());
  }
  return !0;
}, Sd = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let s = t.before();
    if (ri(n.doc, s))
      return e && e(n.tr.split(s).scrollIntoView()), !0;
  }
  let i = t.blockRange(), r = i && Mr(i);
  return r == null ? !1 : (e && e(n.tr.lift(i, r).scrollIntoView()), !0);
};
function sp(n) {
  return (e, t) => {
    if (e.selection instanceof G && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !ri(e.doc, p.pos) ? !1 : (t && t(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let i = e.tr;
    !e.selection.empty && (e.selection instanceof X || e.selection instanceof fn) && i.deleteSelection();
    let { $from: r } = i.selection, s = i.steps.length, o = [], a, l, c = !1, d = !1;
    for (let p = r.depth; ; p--)
      if (r.node(p).isBlock) {
        c = r.end(p) == r.pos + (r.depth - p), d = r.start(p) == r.pos - (r.depth - p), l = wa(r.node(p - 1).contentMatchAt(r.indexAfter(p - 1))), o.unshift(c && l ? { type: l } : null), a = p;
        break;
      } else {
        if (p == 1)
          return !1;
        o.unshift(null);
      }
    let f = r.pos, h = ri(i.doc, f, o.length, o);
    if (h || (o[0] = l ? { type: l } : null, h = ri(i.doc, f, o.length, o)), !h)
      return !1;
    if (i.split(f, o.length, o), !c && d && r.node(a).type != l) {
      let p = i.mapping.slice(s), m = p.map(r.before(a)), y = i.doc.resolve(m);
      l && r.node(a - 1).canReplaceWith(y.index(), y.index() + 1, l) && i.setNodeMarkup(p.map(r.before(a)), l);
    }
    return t && t(i.scrollIntoView()), !0;
  };
}
const op = sp(), ap = (n, e) => {
  let { $from: t, to: i } = n.selection, r, s = t.sharedDepth(i);
  return s == 0 ? !1 : (r = t.before(s), e && e(n.tr.setSelection(G.create(n.doc, r))), !0);
};
function lp(n, e, t) {
  let i = e.nodeBefore, r = e.nodeAfter, s = e.index();
  return !i || !r || !i.type.compatibleContent(r.type) ? !1 : !i.content.size && e.parent.canReplace(s - 1, s) ? (t && t(n.tr.delete(e.pos - i.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(s, s + 1) || !(r.isTextblock || Ni(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Cd(n, e, t, i) {
  let r = e.nodeBefore, s = e.nodeAfter, o, a, l = r.type.spec.isolating || s.type.spec.isolating;
  if (!l && lp(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (o = (a = r.contentMatchAt(r.childCount)).findWrapping(s.type)) && a.matchType(o[0] || s.type).validEnd) {
    if (t) {
      let p = e.pos + s.nodeSize, m = E.empty;
      for (let w = o.length - 1; w >= 0; w--)
        m = E.from(o[w].create(null, m));
      m = E.from(r.copy(m));
      let y = n.tr.step(new Mt(e.pos - 1, p, e.pos, p, new L(m, 1, 0), o.length, !0)), v = y.doc.resolve(p + 2 * o.length);
      v.nodeAfter && v.nodeAfter.type == r.type && Ni(y.doc, v.pos) && y.join(v.pos), t(y.scrollIntoView());
    }
    return !0;
  }
  let d = s.type.spec.isolating || i > 0 && l ? null : ge.findFrom(e, 1), f = d && d.$from.blockRange(d.$to), h = f && Mr(f);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(f, h).scrollIntoView()), !0;
  if (c && yr(s, "start", !0) && yr(r, "end")) {
    let p = r, m = [];
    for (; m.push(p), !p.isTextblock; )
      p = p.lastChild;
    let y = s, v = 1;
    for (; !y.isTextblock; y = y.firstChild)
      v++;
    if (p.canReplace(p.childCount, p.childCount, y.content)) {
      if (t) {
        let w = E.empty;
        for (let D = m.length - 1; D >= 0; D--)
          w = E.from(m[D].copy(w));
        let P = n.tr.step(new Mt(e.pos - m.length, e.pos + s.nodeSize, e.pos + v, e.pos + s.nodeSize - v, new L(w, m.length, 0), 0, !0));
        t(P.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Md(n) {
  return function(e, t) {
    let i = e.selection, r = n < 0 ? i.$from : i.$to, s = r.depth;
    for (; r.node(s).isInline; ) {
      if (!s)
        return !1;
      s--;
    }
    return r.node(s).isTextblock ? (t && t(e.tr.setSelection(X.create(e.doc, n < 0 ? r.start(s) : r.end(s)))), !0) : !1;
  };
}
const cp = Md(-1), dp = Md(1);
function up(n, e = null) {
  return function(t, i) {
    let { $from: r, $to: s } = t.selection, o = r.blockRange(s), a = o && ya(o, n, e);
    return a ? (i && i(t.tr.wrap(o, a).scrollIntoView()), !0) : !1;
  };
}
function Dl(n, e = null) {
  return function(t, i) {
    let r = !1;
    for (let s = 0; s < t.selection.ranges.length && !r; s++) {
      let { $from: { pos: o }, $to: { pos: a } } = t.selection.ranges[s];
      t.doc.nodesBetween(o, a, (l, c) => {
        if (r)
          return !1;
        if (!(!l.isTextblock || l.hasMarkup(n, e)))
          if (l.type == n)
            r = !0;
          else {
            let d = t.doc.resolve(c), f = d.index();
            r = d.parent.canReplaceWith(f, f + 1, n);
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
function xa(...n) {
  return function(e, t, i) {
    for (let r = 0; r < n.length; r++)
      if (n[r](e, t, i))
        return !0;
    return !1;
  };
}
xa(hd, md, yd);
xa(hd, vd, kd);
xa(wd, xd, Sd, op);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function fp(n, e = null) {
  return function(t, i) {
    let { $from: r, $to: s } = t.selection, o = r.blockRange(s);
    if (!o)
      return !1;
    let a = i ? t.tr : null;
    return hp(a, o, n, e) ? (i && i(a.scrollIntoView()), !0) : !1;
  };
}
function hp(n, e, t, i = null) {
  let r = !1, s = e, o = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = o.resolve(e.start - 2);
    s = new Ls(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Ls(e.$from, o.resolve(e.$to.end(e.depth)), e.depth)), r = !0;
  }
  let a = ya(s, t, i, e);
  return a ? (n && pp(n, e, a, r, t), !0) : !1;
}
function pp(n, e, t, i, r) {
  let s = E.empty;
  for (let d = t.length - 1; d >= 0; d--)
    s = E.from(t[d].type.create(t[d].attrs, s));
  n.step(new Mt(e.start - (i ? 2 : 0), e.end, e.start, e.end, new L(s, 0, 0), t.length, !0));
  let o = 0;
  for (let d = 0; d < t.length; d++)
    t[d].type == r && (o = d + 1);
  let a = t.length - o, l = e.start + t.length - (i ? 2 : 0), c = e.parent;
  for (let d = e.startIndex, f = e.endIndex, h = !0; d < f; d++, h = !1)
    !h && a && ri(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(d).nodeSize;
  return n;
}
function js(n, e) {
  return n instanceof Jo ? e == n : n.indexOf(e) > -1;
}
function mp(n) {
  return function(e, t) {
    let { $from: i, $to: r } = e.selection, s = i.blockRange(r, (o) => o.childCount > 0 && js(n, o.firstChild.type));
    return s ? t ? js(n, i.node(s.depth - 1).type) ? gp(e, t, s) : yp(e, t, s) : !0 : !1;
  };
}
function gp(n, e, t) {
  let i = n.tr, r = t.end, s = t.$to.end(t.depth), o = t.parent.child(t.endIndex - 1).type;
  r < s && (i.step(new Mt(r - 1, s, r, s, new L(E.from(o.create(null, t.parent.copy())), 1, 0), 1, !0)), t = new Ls(i.doc.resolve(t.$from.pos), i.doc.resolve(s), t.depth));
  const a = Mr(t);
  if (a == null)
    return !1;
  i.lift(t, a);
  let l = i.doc.resolve(i.mapping.map(r, -1) - 1);
  return Ni(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function yp(n, e, t) {
  let i = n.tr, r = t.parent;
  for (let p = t.end, m = t.endIndex - 1, y = t.startIndex; m > y; m--)
    p -= r.child(m).nodeSize, i.delete(p - 1, p + 1);
  let s = i.doc.resolve(t.start), o = s.nodeAfter;
  if (i.mapping.map(t.end) != t.start + s.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == r.childCount, c = s.node(-1), d = s.index(-1);
  if (!c.canReplace(d + (a ? 0 : 1), d + 1, o.content.append(l ? E.empty : E.from(r))))
    return !1;
  let f = s.pos, h = f + o.nodeSize;
  return i.step(new Mt(f - (a ? 1 : 0), h + (l ? 1 : 0), f + 1, h - 1, new L((a ? E.empty : E.from(r.copy(E.empty))).append(l ? E.empty : E.from(r.copy(E.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(i.scrollIntoView()), !0;
}
function bp(n) {
  return function(e, t) {
    let { $from: i, $to: r } = e.selection, s = i.blockRange(r, (c) => c.childCount > 0 && js(n, c.firstChild.type));
    if (!s)
      return !1;
    let o = s.startIndex;
    if (o == 0)
      return !1;
    let a = s.parent, l = a.child(o - 1);
    if (!js(n, l.type))
      return !1;
    if (t) {
      let c = l.lastChild && l.lastChild.type == a.type, d = E.from(c ? l.lastChild.lastChild.type.create() : null), f = new L(E.from(l.type.create(null, E.from(a.type.create(null, d)))), c ? 3 : 1, 0), h = s.start, p = s.end;
      t(e.tr.step(new Mt(h - (c ? 3 : 1), p, h, p, f, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
const zt = function(n) {
  for (var e = 0; ; e++)
    if (n = n.previousSibling, !n)
      return e;
}, br = function(n) {
  let e = n.assignedSlot || n.parentNode;
  return e && e.nodeType == 11 ? e.host : e;
};
let Xo = null;
const Zn = function(n, e, t) {
  let i = Xo || (Xo = document.createRange());
  return i.setEnd(n, t ?? n.nodeValue.length), i.setStart(n, e || 0), i;
}, vp = function() {
  Xo = null;
}, Ji = function(n, e, t, i) {
  return t && (Il(n, e, t, i, -1) || Il(n, e, t, i, 1));
}, kp = /^(img|br|input|textarea|hr)$/i;
function Il(n, e, t, i, r) {
  for (var s; ; ) {
    if (n == t && e == i)
      return !0;
    if (e == (r < 0 ? 0 : Wt(n))) {
      let o = n.parentNode;
      if (!o || !H(o) || is(n) || kp.test(n.nodeName) || n.contentEditable == "false")
        return !1;
      e = zt(n) + (r < 0 ? 0 : 1), n = o;
    } else if (H(n)) {
      let o = n.childNodes[e + (r < 0 ? -1 : 0)];
      if (H(o) && o.contentEditable == "false")
        if (!((s = o.pmViewDesc) === null || s === void 0) && s.ignoreForSelection)
          e += r;
        else
          return !1;
      else
        n = o, e = r < 0 ? Wt(n) : 0;
    } else
      return !1;
  }
}
function Wt(n) {
  return n.nodeType == 3 ? n.nodeValue.length : n.childNodes.length;
}
function H(n) {
  return n.nodeType == 1;
}
function gt(n) {
  return n.nodeType == 3;
}
function $i(n, e) {
  return e ? n.contains(H(e) ? e : e.parentNode) : !1;
}
function wp(n, e) {
  for (; ; ) {
    if (gt(n) && e)
      return n;
    if (H(n) && e > 0) {
      if (n.contentEditable == "false")
        return null;
      n = n.childNodes[e - 1], e = Wt(n);
    } else if (n.parentNode && !is(n))
      e = zt(n), n = n.parentNode;
    else
      return null;
  }
}
function xp(n, e) {
  for (; ; ) {
    if (gt(n) && e < n.nodeValue.length)
      return n;
    if (H(n) && e < n.childNodes.length) {
      if (n.contentEditable == "false")
        return null;
      n = n.childNodes[e], e = 0;
    } else if (n.parentNode && !is(n))
      e = zt(n) + 1, n = n.parentNode;
    else
      return null;
  }
}
function Sp(n, e, t) {
  for (let i = e == 0, r = e == Wt(n); i || r; ) {
    if (n == t)
      return !0;
    let s = zt(n);
    if (n = n.parentNode, !n)
      return !1;
    i = i && s == 0, r = r && s == Wt(n);
  }
}
function is(n) {
  let e;
  for (let t = n; t && !(e = t.pmViewDesc); t = t.parentNode)
    ;
  return e && e.node && e.node.isBlock && (e.dom == n || e.contentDOM == n);
}
const no = function(n) {
  return n.focusNode && Ji(n.focusNode, n.focusOffset, n.anchorNode, n.anchorOffset);
};
function Cp(n, e) {
  let t = document.createEvent("Event");
  return t.initEvent("keydown", !0, !0), t.keyCode = n, t.key = t.code = e, t;
}
function Mp(n) {
  let e = n.activeElement;
  for (; e && e.shadowRoot; )
    e = e.shadowRoot.activeElement;
  return e;
}
function Ep(n, e, t) {
  if (n.caretPositionFromPoint)
    try {
      let i = n.caretPositionFromPoint(e, t);
      if (i)
        return { node: i.offsetNode, offset: Math.min(Wt(i.offsetNode), i.offset) };
    } catch {
    }
  if (n.caretRangeFromPoint) {
    let i = n.caretRangeFromPoint(e, t);
    if (i)
      return { node: i.startContainer, offset: Math.min(Wt(i.startContainer), i.startOffset) };
  }
}
const qn = typeof navigator < "u" ? navigator : null, _l = typeof document < "u" ? document : null, Ti = qn && qn.userAgent || "", Qo = /Edge\/(\d+)/.exec(Ti), Ed = /MSIE \d/.exec(Ti), Zo = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Ti), rn = !!(Ed || Zo || Qo), xi = Ed ? document.documentMode : Zo ? +Zo[1] : Qo ? +Qo[1] : 0, hn = !rn && /gecko\/(\d+)/i.test(Ti);
hn && +(/Firefox\/(\d+)/.exec(Ti) || [0, 0])[1];
const ea = !rn && /Chrome\/(\d+)/.exec(Ti), Lt = !!ea, Nd = ea ? +ea[1] : 0, Ut = !rn && !!qn && /Apple Computer/.test(qn.vendor), vr = Ut && (/Mobile\/\w+/.test(Ti) || !!qn && qn.maxTouchPoints > 2), kn = vr || (qn ? /Mac/.test(qn.platform) : !1), Td = qn ? /Win/.test(qn.platform) : !1, ni = /Android \d/.test(Ti), io = !!_l && "webkitFontSmoothing" in _l.documentElement.style, Np = io ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function Tp(n) {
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
function Qn(n, e) {
  return typeof n == "number" ? n : n[e];
}
function Op(n) {
  let e = n.getBoundingClientRect(), t = e.width / n.offsetWidth || 1, i = e.height / n.offsetHeight || 1;
  return {
    left: e.left,
    right: e.left + n.clientWidth * t,
    top: e.top,
    bottom: e.top + n.clientHeight * i
  };
}
function Rl(n, e, t) {
  if (!ta(e) && e.left == 0)
    return;
  let i = n.someProp("scrollThreshold") || 0, r = n.someProp("scrollMargin") || 5, s = n.dom.ownerDocument;
  for (let o = t || n.dom; o; ) {
    if (!H(o)) {
      o = br(o);
      continue;
    }
    let a = o == s.body, l = a ? Tp(s) : Op(o), c = 0, d = 0;
    if (e.top < l.top + Qn(i, "top") ? d = -(l.top - e.top + Qn(r, "top")) : e.bottom > l.bottom - Qn(i, "bottom") && (d = e.bottom - e.top > l.bottom - l.top ? e.top + Qn(r, "top") - l.top : e.bottom - l.bottom + Qn(r, "bottom")), e.left < l.left + Qn(i, "left") ? c = -(l.left - e.left + Qn(r, "left")) : e.right > l.right - Qn(i, "right") && (c = e.right - l.right + Qn(r, "right")), c || d)
      if (a)
        s.defaultView.scrollBy(c, d);
      else {
        let h = o.scrollLeft, p = o.scrollTop;
        d && (o.scrollTop += d), c && (o.scrollLeft += c);
        let m = o.scrollLeft - h, y = o.scrollTop - p;
        e = { left: e.left - m, top: e.top - y, right: e.right - m, bottom: e.bottom - y };
      }
    let f = a ? "fixed" : getComputedStyle(o).position;
    if (/^(fixed|sticky)$/.test(f))
      break;
    o = f == "absolute" ? o.offsetParent : br(o);
  }
}
function Ap(n) {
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
  return { refDOM: i, refTop: r, stack: Od(n.dom) };
}
function Od(n) {
  let e = [], t = n.ownerDocument;
  for (let i = n; i && (e.push({ dom: i, top: i.scrollTop, left: i.scrollLeft }), n != t); i = br(i))
    ;
  return e;
}
function Dp({ refDOM: n, refTop: e, stack: t }) {
  let i = n ? n.getBoundingClientRect().top : 0;
  Ad(t, i == 0 ? 0 : i - e);
}
function Ad(n, e) {
  for (let t = 0; t < n.length; t++) {
    let { dom: i, top: r, left: s } = n[t];
    i.scrollTop != r + e && (i.scrollTop = r + e), i.scrollLeft != s && (i.scrollLeft = s);
  }
}
let sr = null;
function Ip(n) {
  if (n.setActive)
    return n.setActive();
  if (sr)
    return n.focus(sr);
  let e = Od(n);
  n.focus(sr == null ? {
    get preventScroll() {
      return sr = { preventScroll: !0 }, !0;
    }
  } : void 0), sr || (sr = !1, Ad(e, 0));
}
function Dd(n, e) {
  let t, i = 2e8, r, s = 0, o = e.top, a = e.top, l, c;
  for (let d = n.firstChild, f = 0; d; d = d.nextSibling, f++) {
    let h;
    if (H(d))
      h = d.getClientRects();
    else if (gt(d))
      h = Zn(d).getClientRects();
    else
      continue;
    for (let p = 0; p < h.length; p++) {
      let m = h[p];
      if (m.top <= o && m.bottom >= a) {
        o = Math.max(m.bottom, o), a = Math.min(m.top, a);
        let y = m.left > e.left ? m.left - e.left : m.right < e.left ? e.left - m.right : 0;
        if (y < i) {
          t = d, i = y, r = y && gt(t) ? {
            left: m.right < e.left ? m.right : m.left,
            top: e.top
          } : e, H(d) && y && (s = f + (e.left >= (m.left + m.right) / 2 ? 1 : 0));
          continue;
        }
      } else m.top > e.top && !l && m.left <= e.left && m.right >= e.left && (l = d, c = { left: Math.max(m.left, Math.min(m.right, e.left)), top: m.top });
      !t && (e.left >= m.right && e.top >= m.top || e.left >= m.left && e.top >= m.bottom) && (s = f + 1);
    }
  }
  return !t && l && (t = l, r = c, i = 0), t && gt(t) ? _p(t, r) : !t || i ? { node: n, offset: s } : Dd(t, r);
}
function _p(n, e) {
  let t = n.nodeValue.length, i = document.createRange(), r;
  for (let s = 0; s < t; s++) {
    i.setEnd(n, s + 1), i.setStart(n, s);
    let o = mi(i, 1);
    if (o.top != o.bottom && Sa(e, o)) {
      r = { node: n, offset: s + (e.left >= (o.left + o.right) / 2 ? 1 : 0) };
      break;
    }
  }
  return i.detach(), r || { node: n, offset: 0 };
}
function Sa(n, e) {
  return n.left >= e.left - 1 && n.left <= e.right + 1 && n.top >= e.top - 1 && n.top <= e.bottom + 1;
}
function Rp(n, e) {
  let t = n.parentNode;
  return t && /^li$/i.test(t.nodeName) && e.left < n.getBoundingClientRect().left ? t : n;
}
function Pp(n, e, t) {
  let { node: i, offset: r } = Dd(e, t), s = -1;
  if (H(i) && !i.firstChild) {
    let o = i.getBoundingClientRect();
    s = o.left != o.right && t.left > (o.left + o.right) / 2 ? 1 : -1;
  }
  return n.docView.posFromDOM(i, r, s);
}
function zp(n, e, t, i) {
  let r = -1;
  for (let s = e, o = !1; s != n.dom; ) {
    let a = n.docView.nearestDesc(s, !0), l;
    if (!a)
      return null;
    if (H(a.dom) && (a.node.isBlock && a.parent || !a.contentDOM) && // Ignore elements with zero-size bounding rectangles
    ((l = a.dom.getBoundingClientRect()).width || l.height) && (a.node.isBlock && a.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(a.dom.nodeName) && (!o && l.left > i.left || l.top > i.top ? r = a.posBefore : (!o && l.right < i.left || l.bottom < i.top) && (r = a.posAfter), o = !0), !a.contentDOM && r < 0 && !a.node.isText))
      return (a.node.isBlock ? i.top < (l.top + l.bottom) / 2 : i.left < (l.left + l.right) / 2) ? a.posBefore : a.posAfter;
    s = a.dom.parentNode;
  }
  return r > -1 ? r : n.docView.posFromDOM(e, t, -1);
}
function Id(n, e, t) {
  let i = n.childNodes.length;
  if (i && t.top < t.bottom)
    for (let r = Math.max(0, Math.min(i - 1, Math.floor(i * (e.top - t.top) / (t.bottom - t.top)) - 2)), s = r; ; ) {
      let o = n.childNodes[s];
      if (H(o)) {
        let a = o.getClientRects();
        for (let l = 0; l < a.length; l++) {
          let c = a[l];
          if (Sa(e, c))
            return Id(o, e, c);
        }
      }
      if ((s = (s + 1) % i) == r)
        break;
    }
  return n;
}
function Bp(n, e) {
  let t = n.dom.ownerDocument, i, r = 0, s = Ep(t, e.left, e.top);
  s && ({ node: i, offset: r } = s);
  let o = (n.root.elementFromPoint ? n.root : t).elementFromPoint(e.left, e.top), a;
  if (!o || !n.dom.contains(o)) {
    let c = n.dom.getBoundingClientRect();
    if (!Sa(e, c) || (o = Id(n.dom, e, c), !o))
      return null;
  }
  if (Ut)
    for (let c = o; i && c; c = br(c))
      c.draggable && (i = void 0);
  if (o = Rp(o, e), i) {
    if (hn && H(i) && (r = Math.min(r, i.childNodes.length), r < i.childNodes.length)) {
      let d = i.childNodes[r], f;
      d.nodeName == "IMG" && (f = d.getBoundingClientRect()).right <= e.left && f.bottom > e.top && r++;
    }
    let c;
    io && r && H(i) && H(c = i.childNodes[r - 1]) && c.contentEditable == "false" && c.getBoundingClientRect().top >= e.top && r--, i == n.dom && r == i.childNodes.length - 1 && H(i.lastChild) && e.top > i.lastChild.getBoundingClientRect().bottom ? a = n.state.doc.content.size : (r == 0 || !H(i) || i.childNodes[r - 1].nodeName != "BR") && (a = zp(n, i, r, e));
  }
  a == null && (a = Pp(n, o, e));
  let l = n.docView.nearestDesc(o, !0);
  return { pos: a, inside: l ? l.posAtStart - l.border : -1 };
}
function ta(n) {
  return n.top < n.bottom || n.left < n.right;
}
function mi(n, e) {
  let t = n.getClientRects();
  if (t.length) {
    let i = t[e < 0 ? 0 : t.length - 1];
    if (ta(i))
      return i;
  }
  return Array.prototype.find.call(t, ta) || n.getBoundingClientRect();
}
const Lp = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function _d(n, e, t) {
  let { node: i, offset: r, atom: s } = n.docView.domFromPos(e, t < 0 ? -1 : 1), o = io || hn;
  if (gt(i))
    if (o && (Lp.test(i.nodeValue) || (t < 0 ? !r : r == i.nodeValue.length))) {
      let l = mi(Zn(i, r, r), t);
      if (hn && r && /\s/.test(i.nodeValue[r - 1]) && r < i.nodeValue.length) {
        let c = mi(Zn(i, r - 1, r - 1), -1);
        if (c.top == l.top) {
          let d = mi(Zn(i, r, r + 1), -1);
          if (d.top != l.top)
            return _r(d, d.left < c.left);
        }
      }
      return l;
    } else {
      let l = r, c = r, d = t < 0 ? 1 : -1;
      return t < 0 && !r ? (c++, d = -1) : t >= 0 && r == i.nodeValue.length ? (l--, d = 1) : t < 0 ? l-- : c++, _r(mi(Zn(i, l, c), d), d < 0);
    }
  if (!n.state.doc.resolve(e - (s || 0)).parent.inlineContent) {
    if (s == null && r && (t < 0 || r == Wt(i))) {
      let l = i.childNodes[r - 1];
      if (H(l))
        return Ro(l.getBoundingClientRect(), !1);
    }
    if (s == null && r < Wt(i)) {
      let l = i.childNodes[r];
      if (H(l))
        return Ro(l.getBoundingClientRect(), !0);
    }
    return Ro(i.getBoundingClientRect(), t >= 0);
  }
  if (s == null && r && (t < 0 || r == Wt(i))) {
    let l = i.childNodes[r - 1], c = gt(l) ? Zn(l, Wt(l) - (o ? 0 : 1)) : H(l) && (l.nodeName != "BR" || !l.nextSibling) ? l : null;
    if (c)
      return _r(mi(c, 1), !1);
  }
  if (s == null && r < Wt(i)) {
    let l = i.childNodes[r];
    for (; l.pmViewDesc && l.pmViewDesc.ignoreForCoords; )
      l = l.nextSibling;
    let c = l ? gt(l) ? Zn(l, 0, o ? 0 : 1) : H(l) ? l : null : null;
    if (c)
      return _r(mi(c, -1), !0);
  }
  return _r(mi(gt(i) ? Zn(i) : i, -t), t >= 0);
}
function _r(n, e) {
  if (n.width == 0)
    return n;
  let t = e ? n.left : n.right;
  return { top: n.top, bottom: n.bottom, left: t, right: t };
}
function Ro(n, e) {
  if (n.height == 0)
    return n;
  let t = e ? n.top : n.bottom;
  return { top: t, bottom: t, left: n.left, right: n.right };
}
function Rd(n, e, t) {
  let i = n.state, r = n.root.activeElement;
  i != e && n.updateState(e), r != n.dom && n.focus();
  try {
    return t();
  } finally {
    i != e && n.updateState(i), r != n.dom && r && r.focus();
  }
}
function Fp(n, e, t) {
  let i = e.selection, r = t == "up" ? i.$from : i.$to;
  return Rd(n, e, () => {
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
    let o = _d(n, r.pos, 1);
    for (let a = s.firstChild; a; a = a.nextSibling) {
      let l;
      if (H(a))
        l = a.getClientRects();
      else if (gt(a))
        l = Zn(a, 0, a.nodeValue.length).getClientRects();
      else
        continue;
      for (let c = 0; c < l.length; c++) {
        let d = l[c];
        if (d.bottom > d.top + 1 && (t == "up" ? o.top - d.top > (d.bottom - o.top) * 2 : d.bottom - o.bottom > (o.bottom - d.top) * 2))
          return !1;
      }
    }
    return !0;
  });
}
const Vp = /[\u0590-\u08ac]/;
function jp(n, e, t) {
  let { $head: i } = e.selection;
  if (!i.parent.isTextblock)
    return !1;
  let r = i.parentOffset, s = !r, o = r == i.parent.content.size, a = n.domSelection();
  return a ? !Vp.test(i.parent.textContent) || !a.modify ? t == "left" || t == "backward" ? s : o : Rd(n, e, () => {
    let { focusNode: l, focusOffset: c, anchorNode: d, anchorOffset: f } = n.domSelectionRange(), h = a.caretBidiLevel;
    a.modify("move", t, "character");
    let p = i.depth ? n.docView.domAfterPos(i.before()) : n.dom, { focusNode: m, focusOffset: y } = n.domSelectionRange(), v = m && !$i(p, m) || l == m && c == y;
    try {
      a.collapse(d, f), l && (l != d || c != f) && a.extend && a.extend(l, c);
    } catch {
    }
    return h != null && (a.caretBidiLevel = h), v;
  }) : i.pos == i.start() || i.pos == i.end();
}
let Pl = null, zl = null, Bl = !1;
function Wp(n, e, t) {
  return Pl == e && zl == t ? Bl : (Pl = e, zl = t, Bl = t == "up" || t == "down" ? Fp(n, e, t) : jp(n, e, t));
}
const wn = 0, Ll = 1, zi = 2, In = 3;
class rs {
  constructor(e, t, i, r) {
    this.parent = e, this.children = t, this.dom = i, this.contentDOM = r, this.dirty = wn, i.pmViewDesc = this;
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
    if (this.contentDOM && $i(this.contentDOM, e))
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
      r = t > zt(this.contentDOM);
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
        if (i && (o = s.nodeDOM) && !(H(o) ? $i(o, e) : o == e))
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
      if (s.size || !(s instanceof zd || s instanceof Pd && s.side >= 0))
        break;
    }
    if (t <= 0) {
      let s, o = !0;
      for (; s = i ? this.children[i - 1] : null, !(!s || s.dom.parentNode == this.contentDOM); i--, o = !1)
        ;
      return s && t && o && !s.border && !s.domAtom ? s.domFromPos(s.size, t) : { node: this.contentDOM, offset: s ? zt(s.dom) + 1 : 0 };
    } else {
      let s, o = !0;
      for (; s = i < this.children.length ? this.children[i] : null, !(!s || s.dom.parentNode == this.contentDOM); i++, o = !1)
        ;
      return s && o && !s.border && !s.domAtom ? s.domFromPos(0, t) : { node: this.contentDOM, offset: s ? zt(s.dom) : this.contentDOM.childNodes.length };
    }
  }
  // Used to find a DOM range in a single parent for a given changed
  // range.
  parseRange(e, t, i = 0) {
    if (this.children.length == 0)
      return { node: this.contentDOM, from: e, to: t, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
    let r = -1, s = -1;
    for (let o = i, a = 0; ; a++) {
      let l = this.children[a], c = o + l.size;
      if (r == -1 && e <= c) {
        let d = o + l.border;
        if (e >= d && t <= c - l.border && l.node && l.contentDOM && this.contentDOM.contains(l.contentDOM))
          return l.parseRange(e, t, d);
        e = o;
        for (let f = a; f > 0; f--) {
          let h = this.children[f - 1];
          if (h.size && h.dom.parentNode == this.contentDOM && !h.emptyChildAt(1)) {
            r = zt(h.dom) + 1;
            break;
          }
          e -= h.size;
        }
        r == -1 && (r = 0);
      }
      if (r > -1 && (c > t || a == this.children.length - 1)) {
        t = c;
        for (let d = a + 1; d < this.children.length; d++) {
          let f = this.children[d];
          if (f.size && f.dom.parentNode == this.contentDOM && !f.emptyChildAt(-1)) {
            s = zt(f.dom);
            break;
          }
          t += f.size;
        }
        s == -1 && (s = this.contentDOM.childNodes.length);
        break;
      }
      o = c;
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
    if (!H(t) || i == t.childNodes.length)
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
      let y = this.children[p], v = m + y.size;
      if (s > m && o < v)
        return y.setSelection(e - m - y.border, t - m - y.border, i, r);
      m = v;
    }
    let a = this.domFromPos(e, e ? -1 : 1), l = t == e ? a : this.domFromPos(t, t ? -1 : 1), c = i.root.getSelection(), d = i.domSelectionRange(), f = !1;
    if ((hn || Ut) && e == t) {
      let { node: p, offset: m } = a;
      if (gt(p)) {
        if (f = !!(m && p.nodeValue[m - 1] == `
`), f && m == p.nodeValue.length)
          for (let y = p, v; y; y = y.parentNode) {
            if (v = y.nextSibling) {
              v.nodeName == "BR" && (a = l = { node: v.parentNode, offset: zt(v) + 1 });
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
    if (hn && d.focusNode && d.focusNode != l.node && H(d.focusNode)) {
      let p = d.focusNode.childNodes[d.focusOffset];
      p && p.contentEditable == "false" && (r = !0);
    }
    if (!(r || f && Ut) && Ji(a.node, a.offset, d.anchorNode, d.anchorOffset) && Ji(l.node, l.offset, d.focusNode, d.focusOffset))
      return;
    let h = !1;
    if ((c.extend || e == t) && !(f && hn)) {
      c.collapse(a.node, a.offset);
      try {
        e != t && c.extend(l.node, l.offset), h = !0;
      } catch {
      }
    }
    if (!h) {
      if (e > t) {
        let m = a;
        a = l, l = m;
      }
      let p = document.createRange();
      p.setEnd(l.node, l.offset), p.setStart(a.node, a.offset), c.removeAllRanges(), c.addRange(p);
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
          this.dirty = e == i || t == o ? zi : Ll, e == a && t == l && (s.contentLost || s.dom.parentNode != this.contentDOM) ? s.dirty = In : s.markDirty(e - a, t - a);
          return;
        } else
          s.dirty = s.dom == s.contentDOM && s.dom.parentNode == this.contentDOM && !s.children.length ? zi : In;
      }
      i = o;
    }
    this.dirty = zi;
  }
  markParentsDirty() {
    let e = 1;
    for (let t = this.parent; t; t = t.parent, e++) {
      let i = e == 1 ? zi : Ll;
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
class Pd extends rs {
  constructor(e, t, i, r) {
    let s, o = t.type.toDOM;
    if (typeof o == "function" && (o = o(i, () => {
      if (!s)
        return r;
      if (s.parent)
        return s.parent.posBeforeChild(s);
    })), !t.type.spec.raw) {
      let a = H(o) ? o : document.createElement("span");
      a != o && (a.appendChild(o), o = a), a.hasAttribute("contenteditable") || (a.contentEditable = "false"), a.classList.add("ProseMirror-widget");
    }
    super(e, [], o, null), this.widget = t, this.widget = t, s = this;
  }
  matchesWidget(e) {
    return this.dirty == wn && e.type.eq(this.widget.type);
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
class Up extends rs {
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
class Si extends rs {
  constructor(e, t, i, r, s) {
    super(e, [], i, r), this.mark = t, this.spec = s;
  }
  static create(e, t, i, r) {
    let s = r.nodeViews[t.type.name], o = s && s(t, r, i);
    return (!o || !o.dom) && (o = Gi.renderSpec(document, t.type.spec.toDOM(t, i), null, t.attrs)), new Si(e, t, o.dom, o.contentDOM || o.dom, o);
  }
  parseRule() {
    return this.dirty & In || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
  }
  matchesMark(e) {
    return this.dirty != In && this.mark.eq(e);
  }
  markDirty(e, t) {
    if (super.markDirty(e, t), this.dirty != wn) {
      let i = this.parent;
      for (; !i.node; )
        i = i.parent;
      i.dirty < this.dirty && (i.dirty = this.dirty), this.dirty = wn;
    }
  }
  slice(e, t, i) {
    let r = Si.create(this.parent, this.mark, !0, i), s = this.children, o = this.size;
    t < o && (s = ia(s, t, o, i)), e > 0 && (s = ia(s, 0, e, i));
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
class Ci extends rs {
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
    let a = s.nodeViews[t.type.name], l, c = a && a(t, s, () => {
      if (!l)
        return o;
      if (l.parent)
        return l.parent.posBeforeChild(l);
    }, i, r), d = c && c.dom, f = c && c.contentDOM;
    if (t.isText) {
      if (!d)
        d = document.createTextNode(t.text);
      else if (!gt(d))
        throw new RangeError("Text must be rendered as a DOM text node");
    } else d || ({ dom: d, contentDOM: f } = Gi.renderSpec(document, t.type.spec.toDOM(t), null, t.attrs));
    !f && !t.isText && d.nodeName != "BR" && (d.hasAttribute("contenteditable") || (d.contentEditable = "false"), t.type.spec.draggable && (d.draggable = !0));
    let h = d;
    return d = Fd(d, i, t), c ? l = new Kp(e, t, i, r, d, f || null, h, c) : t.isText ? new ro(e, t, i, r, d, h) : new Ci(e, t, i, r, d, f || null, h);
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
        let i = e && e.find((r) => H(r) && e.indexOf(r.parentNode) < 0 && this.dom.contains(r));
        i ? t.contentElement = i : t.getContent = () => E.empty;
      }
    }
    return t;
  }
  matchesNode(e, t, i) {
    return this.dirty == wn && e.eq(this.node) && Ws(t, this.outerDeco) && i.eq(this.innerDeco);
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
    let i = this.node.inlineContent, r = t, s = e.composing ? this.localCompositionInfo(e, t) : null, o = s && s.pos > -1 ? s : null, a = s && s.pos < 0, l = new Hp(this, o && o.node, e), c = this.node.inlineContent, d = c && this.node.isBlock;
    Yp(this.node, this.innerDeco, (f, h, p) => {
      f.spec.marks ? l.syncToMarks(f.spec.marks, i, e, h) : f.type.side >= 0 && !p && l.syncToMarks(h == this.node.childCount ? Be.none : this.node.child(h).marks, i, e, h), l.placeWidget(f, e, r);
    }, (f, h, p, m) => {
      l.syncToMarks(f.marks, i, e, m), d && f.isAtom && !f.isText && l.addHackNode("IMG", l.top);
      let y;
      l.findNodeMatch(f, h, p, m) || a && e.state.selection.from > r && e.state.selection.to < r + f.nodeSize && (y = l.findIndexWithChild(s.node)) > -1 && l.updateNodeAt(f, h, p, y, e) || l.updateNextNode(f, h, p, e, m, r) || l.addNode(f, h, p, e, r), r += f.nodeSize, c && (d = f.isAtom && !f.isText);
    }), l.syncToMarks([], i, e, 0), this.node.isTextblock && l.addTextblockHacks(), l.destroyRest(), (l.changed || this.dirty == zi) && (o && this.protectLocalComposition(e, o), Bd(this.contentDOM, this.children, e), vr && Gp(this.dom));
  }
  localCompositionInfo(e, t) {
    let { from: i, to: r } = e.state.selection;
    if (!(e.state.selection instanceof X) || i < t || r > t + this.node.content.size)
      return null;
    let s = e.input.compositionNode;
    if (!s || !this.dom.contains(s.parentNode))
      return null;
    if (this.node.inlineContent) {
      let o = s.nodeValue, a = Xp(this.node.content, o, i - t, r - t);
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
    let o = new Up(this, s, t, r);
    e.input.compositionNodes.push(o), this.children = ia(this.children, i, i + r.length, e, o);
  }
  // If this desc must be updated to match the given node decoration,
  // do so and return true.
  update(e, t, i, r) {
    return this.dirty == In || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, t, i, r), !0);
  }
  updateInner(e, t, i, r) {
    this.updateOuterDeco(t), this.node = e, this.innerDeco = i, this.contentDOM && this.updateChildren(r, this.posAtStart), this.dirty = wn;
  }
  updateOuterDeco(e) {
    if (Ws(e, this.outerDeco))
      return;
    let t = !H(this.nodeDOM), i = this.dom;
    this.dom = Ld(this.dom, this.nodeDOM, na(this.outerDeco, this.node, t), na(e, this.node, t)), this.dom != i && (i.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
  }
  // Mark this node as being the selected node.
  selectNode() {
    H(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
  }
  // Remove selected node marking from this node.
  deselectNode() {
    H(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
  }
  get domAtom() {
    return this.node.isAtom;
  }
}
function Fl(n, e, t, i, r) {
  Fd(i, e, n);
  let s = new Ci(void 0, n, e, t, i, i, i);
  return s.contentDOM && s.updateChildren(r, 0), s;
}
class ro extends Ci {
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
    return this.dirty == In || this.dirty != wn && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(t), (this.dirty != wn || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, r.trackWrites == this.nodeDOM && (r.trackWrites = null)), this.node = e, this.dirty = wn, !0);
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
    return new ro(this.parent, r, this.outerDeco, this.innerDeco, s, s);
  }
  markDirty(e, t) {
    super.markDirty(e, t), this.dom != this.nodeDOM && (e == 0 || t == this.nodeDOM.nodeValue.length) && (this.dirty = In);
  }
  get domAtom() {
    return !1;
  }
  isText(e) {
    return this.node.text == e;
  }
}
class zd extends rs {
  parseRule() {
    return { ignore: !0 };
  }
  matchesHack(e) {
    return this.dirty == wn && this.dom.nodeName == e;
  }
  get domAtom() {
    return !0;
  }
  get ignoreForCoords() {
    return this.dom.nodeName == "IMG";
  }
}
class Kp extends Ci {
  constructor(e, t, i, r, s, o, a, l) {
    super(e, t, i, r, s, o, a), this.spec = l;
  }
  // A custom `update` method gets to decide whether the update goes
  // through. If it does, and there's a `contentDOM` node, our logic
  // updates the children.
  update(e, t, i, r) {
    if (this.dirty == In)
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
function Bd(n, e, t) {
  let i = n.firstChild, r = !1;
  for (let s = 0; s < e.length; s++) {
    let o = e[s], a = o.dom;
    if (a.parentNode == n) {
      for (; a != i; )
        i = Vl(i), r = !0;
      i = i.nextSibling;
    } else
      r = !0, n.insertBefore(a, i);
    if (o instanceof Si) {
      let l = i ? i.previousSibling : n.lastChild;
      Bd(o.contentDOM, o.children, t), i = l ? l.nextSibling : n.firstChild;
    }
  }
  for (; i; )
    i = Vl(i), r = !0;
  r && t.trackWrites == n && (t.trackWrites = null);
}
const Wr = function(n) {
  n && (this.nodeName = n);
};
Wr.prototype = /* @__PURE__ */ Object.create(null);
const Bi = [new Wr()];
function na(n, e, t) {
  if (n.length == 0)
    return Bi;
  let i = t ? Bi[0] : new Wr(), r = [i];
  for (let s = 0; s < n.length; s++) {
    let o = n[s].type.attrs;
    if (o) {
      o.nodeName && r.push(i = new Wr(o.nodeName));
      for (let a in o) {
        let l = o[a];
        l != null && (t && r.length == 1 && r.push(i = new Wr(e.isInline ? "span" : "div")), a == "class" ? i.class = (i.class ? i.class + " " : "") + l : a == "style" ? i.style = (i.style ? i.style + ";" : "") + l : a != "nodeName" && (i[a] = l));
      }
    }
  }
  return r;
}
function Ld(n, e, t, i) {
  if (t == Bi && i == Bi)
    return e;
  let r = e;
  for (let s = 0; s < i.length; s++) {
    let o = i[s], a = t[s];
    if (s) {
      let l;
      a && a.nodeName == o.nodeName && r != n && (l = r.parentNode) && l.nodeName.toLowerCase() == o.nodeName || (l = document.createElement(o.nodeName), l.pmIsDeco = !0, l.appendChild(r), a = Bi[0]), r = l;
    }
    qp(r, a || Bi[0], o);
  }
  return r;
}
function qp(n, e, t) {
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
function Fd(n, e, t) {
  return Ld(n, n, Bi, na(e, t, !H(n)));
}
function Ws(n, e) {
  if (n.length != e.length)
    return !1;
  for (let t = 0; t < n.length; t++)
    if (!n[t].type.eq(e[t].type))
      return !1;
  return !0;
}
function Vl(n) {
  let e = n.nextSibling;
  return n.parentNode.removeChild(n), e;
}
class Hp {
  constructor(e, t, i) {
    this.lock = t, this.view = i, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = Jp(e.node.content, e);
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
      this.destroyRest(), this.top.dirty = wn, this.index = this.stack.pop(), this.top = this.stack.pop(), o--;
    for (; o < e.length; ) {
      this.stack.push(this.top, this.index + 1);
      let l = -1, c = this.top.children.length;
      r < this.preMatch.index && (c = Math.min(this.index + 3, c));
      for (let d = this.index; d < c; d++) {
        let f = this.top.children[d];
        if (f.matchesMark(e[o]) && !this.isLocked(f.dom)) {
          l = d;
          break;
        }
      }
      if (l < 0 && this.index < this.top.children.length) {
        let d = this.top.children[this.index];
        d instanceof Si && d.dirty != In && d.mark.type == e[o].type && d.spec.update && !this.isLocked(d.dom) && d.spec.update(e[o]) && (d.mark = e[o], l = this.index, this.changed = !0);
      }
      if (l > -1)
        l > this.index && (this.changed = !0, this.destroyBetween(this.index, l)), this.top = this.top.children[this.index];
      else {
        let d = Si.create(this.top, e[o], t, i);
        this.top.children.splice(this.index, 0, d), this.top = d, this.changed = !0;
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
        let c = this.top.children[a];
        if (c.matchesNode(e, t, i) && !this.preMatch.matched.has(c)) {
          s = a;
          break;
        }
      }
    return s < 0 ? !1 : (this.destroyBetween(this.index, s), this.index++, !0);
  }
  updateNodeAt(e, t, i, r, s) {
    let o = this.top.children[r];
    return o.dirty == In && o.dom == o.contentDOM && (o.dirty = zi), o.update(e, t, i, s) ? (this.destroyBetween(this.index, r), this.index++, !0) : !1;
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
      if (l instanceof Ci) {
        let c = this.preMatch.matched.get(l);
        if (c != null && c != s)
          return !1;
        let d = l.dom, f, h = this.isLocked(d) && !(e.isText && l.node && l.node.isText && l.nodeDOM.nodeValue == e.text && l.dirty != In && Ws(t, l.outerDeco));
        if (!h && l.update(e, t, i, r))
          return this.destroyBetween(this.index, a), l.dom != d && (this.changed = !0), this.index++, !0;
        if (!h && (f = this.recreateWrapper(l, e, t, i, r, o)))
          return this.destroyBetween(this.index, a), this.top.children[this.index] = f, f.contentDOM && (f.dirty = zi, f.updateChildren(r, o + 1), f.dirty = wn), this.changed = !0, this.index++, !0;
        break;
      }
    }
    return !1;
  }
  // When a node with content is replaced by a different node with
  // identical content, move over its children.
  recreateWrapper(e, t, i, r, s, o) {
    if (e.dirty || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !Ws(i, e.outerDeco) || !r.eq(e.innerDeco))
      return null;
    let a = Ci.create(this.top, t, i, r, s, o);
    if (a.contentDOM) {
      a.children = e.children, e.children = [];
      for (let l of a.children)
        l.parent = a;
    }
    return e.destroy(), a;
  }
  // Insert the node as a newly created node desc.
  addNode(e, t, i, r, s) {
    let o = Ci.create(this.top, e, t, i, r, s);
    o.contentDOM && o.updateChildren(r, s + 1), this.top.children.splice(this.index++, 0, o), this.changed = !0;
  }
  placeWidget(e, t, i) {
    let r = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (r && r.matchesWidget(e) && (e == r.widget || !r.widget.type.toDOM.parentNode))
      this.index++;
    else {
      let s = new Pd(this.top, e, t, i);
      this.top.children.splice(this.index++, 0, s), this.changed = !0;
    }
  }
  // Make sure a textblock looks and behaves correctly in
  // contentEditable.
  addTextblockHacks() {
    let e = this.top.children[this.index - 1], t = this.top;
    for (; e instanceof Si; )
      t = e, e = t.children[t.children.length - 1];
    (!e || // Empty textblock
    !(e instanceof ro) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((Ut || Lt) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", t), this.addHackNode("BR", this.top));
  }
  addHackNode(e, t) {
    if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e))
      this.index++;
    else {
      let i = document.createElement(e);
      e == "IMG" && (i.className = "ProseMirror-separator", i.alt = ""), e == "BR" && (i.className = "ProseMirror-trailingBreak");
      let r = new zd(this.top, [], i, null);
      t != this.top ? t.children.push(r) : t.children.splice(this.index++, 0, r), this.changed = !0;
    }
  }
  isLocked(e) {
    return this.lock && (e == this.lock || H(e) && e.contains(this.lock.parentNode));
  }
}
function Jp(n, e) {
  let t = e, i = t.children.length, r = n.childCount, s = /* @__PURE__ */ new Map(), o = [];
  e: for (; r > 0; ) {
    let a;
    for (; ; )
      if (i) {
        let c = t.children[i - 1];
        if (c instanceof Si)
          t = c, i = c.children.length;
        else {
          a = c, i--;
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
function $p(n, e) {
  return n.type.side - e.type.side;
}
function Yp(n, e, t, i) {
  let r = e.locals(n), s = 0;
  if (r.length == 0) {
    for (let c = 0; c < n.childCount; c++) {
      let d = n.child(c);
      i(d, r, e.forChild(s, d), c), s += d.nodeSize;
    }
    return;
  }
  let o = 0, a = [], l = null;
  for (let c = 0; ; ) {
    let d, f;
    for (; o < r.length && r[o].to == s; ) {
      let v = r[o++];
      v.widget && (d ? (f || (f = [d])).push(v) : d = v);
    }
    if (d)
      if (f) {
        f.sort($p);
        for (let v = 0; v < f.length; v++)
          t(f[v], c, !!l);
      } else
        t(d, c, !!l);
    let h, p;
    if (l)
      p = -1, h = l, l = null;
    else if (c < n.childCount)
      p = c, h = n.child(c++);
    else
      break;
    for (let v = 0; v < a.length; v++)
      a[v].to <= s && a.splice(v--, 1);
    for (; o < r.length && r[o].from <= s && r[o].to > s; )
      a.push(r[o++]);
    let m = s + h.nodeSize;
    if (h.isText) {
      let v = m;
      o < r.length && r[o].from < v && (v = r[o].from);
      for (let w = 0; w < a.length; w++)
        a[w].to < v && (v = a[w].to);
      v < m && (l = h.cut(v - s), h = h.cut(0, v - s), m = v, p = -1);
    } else
      for (; o < r.length && r[o].to < m; )
        o++;
    let y = h.isInline && !h.isLeaf ? a.filter((v) => !v.inline) : a.slice();
    i(h, y, e.forChild(s, h), p), s = m;
  }
}
function Gp(n) {
  if (n.nodeName == "UL" || n.nodeName == "OL") {
    let e = n.style.cssText;
    n.style.cssText = e + "; list-style: square !important", window.getComputedStyle(n).listStyle, n.style.cssText = e;
  }
}
function Xp(n, e, t, i) {
  for (let r = 0, s = 0; r < n.childCount && s <= i; ) {
    let o = n.child(r++), a = s;
    if (s += o.nodeSize, !o.isText)
      continue;
    let l = o.text;
    for (; r < n.childCount; ) {
      let c = n.child(r++);
      if (s += c.nodeSize, !c.isText)
        break;
      l += c.text;
    }
    if (s >= t) {
      if (s >= i && l.slice(i - e.length - a, i - a) == e)
        return i - e.length;
      let c = a < i ? l.lastIndexOf(e, i - a - 1) : -1;
      if (c >= 0 && c + e.length + a >= t)
        return a + c;
      if (t == i && l.length >= i + e.length - a && l.slice(i - a, i - a + e.length) == e)
        return i;
    }
  }
  return -1;
}
function ia(n, e, t, i, r) {
  let s = [];
  for (let o = 0, a = 0; o < n.length; o++) {
    let l = n[o], c = a, d = a += l.size;
    c >= t || d <= e ? s.push(l) : (c < e && s.push(l.slice(0, e - c, i)), r && (s.push(r), r = void 0), d > t && s.push(l.slice(t - c, l.size, i)));
  }
  return s;
}
function Ca(n, e = null) {
  let t = n.domSelectionRange(), i = n.state.doc;
  if (!t.focusNode)
    return null;
  let r = n.docView.nearestDesc(t.focusNode), s = r && r.size == 0, o = n.docView.posFromDOM(t.focusNode, t.focusOffset, 1);
  if (o < 0)
    return null;
  let a = i.resolve(o), l, c;
  if (no(t)) {
    for (l = o; r && !r.node; )
      r = r.parent;
    if (r && r.node.isAtom && G.isSelectable(r.node) && r.parent && !(r.node.isInline && Sp(t.focusNode, t.focusOffset, r.dom))) {
      let f = r.posBefore;
      c = new G(o == f ? a : i.resolve(f));
    } else if (hn && e == "key" && o > n.state.selection.to && H(t.focusNode) && t.focusOffset == t.focusNode.childNodes.length && r && r.posAtStart > n.state.selection.to)
      for (let f = t.focusNode; ; f = f.parentNode) {
        if (getComputedStyle(f).overflow != "visible") {
          c = ge.findFrom(i.resolve(r.posAtStart), 1);
          break;
        }
        if (f == r.dom || f.nextSibling || !f.parentNode || !H(f.parentNode))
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
  let d = i.resolve(l);
  if (!c) {
    let f = e == "pointer" || n.state.selection.head < a.pos && !s ? 1 : -1;
    c = Ma(n, d, a, f);
  }
  return c;
}
function Vd(n) {
  return n.editable ? n.hasFocus() : Wd(n) && document.activeElement && document.activeElement.contains(n.dom);
}
function si(n, e = !1) {
  let t = n.state.selection;
  if (jd(n, t), !Vd(n))
    return;
  let i = n.input.mouseDown;
  if (!e && Lt && i) {
    let r = n.domSelectionRange(), s = n.domObserver.currentSelection;
    if (r.anchorNode && s.anchorNode && Ji(r.anchorNode, r.anchorOffset, s.anchorNode, s.anchorOffset) && i.delaySelUpdate()) {
      n.domObserver.setCurSelection();
      return;
    }
  }
  if (n.domObserver.disconnectSelection(), n.cursorWrapper)
    Zp(n);
  else {
    let { anchor: r, head: s } = t, o, a;
    jl && !(t instanceof X) && (t.$from.parent.inlineContent || (o = Wl(n, t.from)), !t.empty && !t.$from.parent.inlineContent && (a = Wl(n, t.to))), n.docView.setSelection(r, s, n, e), jl && (o && Ul(o), a && Ul(a)), t.visible ? n.dom.classList.remove("ProseMirror-hideselection") : (n.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && Qp(n));
  }
  n.domObserver.setCurSelection(), n.domObserver.connectSelection();
}
const jl = Ut || Lt && Nd < 63;
function Wl(n, e) {
  let { node: t, offset: i } = n.docView.domFromPos(e, 0), r = i < t.childNodes.length ? t.childNodes[i] : null, s = i ? t.childNodes[i - 1] : null;
  if (Ut && r && r.contentEditable == "false")
    return Po(r);
  if ((!r || r.contentEditable == "false") && (!s || s.contentEditable == "false")) {
    if (r)
      return Po(r);
    if (s)
      return Po(s);
  }
}
function Po(n) {
  return n.contentEditable = "true", Ut && n.draggable && (n.draggable = !1, n.wasDraggable = !0), n;
}
function Ul(n) {
  n.contentEditable = "false", n.wasDraggable && (n.draggable = !0, n.wasDraggable = null);
}
function Qp(n) {
  let e = n.dom.ownerDocument;
  e.removeEventListener("selectionchange", n.input.hideSelectionGuard);
  let t = n.domSelectionRange(), i = t.anchorNode, r = t.anchorOffset;
  e.addEventListener("selectionchange", n.input.hideSelectionGuard = () => {
    (t.anchorNode != i || t.anchorOffset != r) && (e.removeEventListener("selectionchange", n.input.hideSelectionGuard), setTimeout(() => {
      (!Vd(n) || n.state.selection.visible) && n.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function Zp(n) {
  let e = n.domSelection();
  if (!e)
    return;
  let t = n.cursorWrapper.dom, i = t.nodeName == "IMG";
  i ? e.collapse(t.parentNode, zt(t) + 1) : e.collapse(t, 0), !i && !n.state.selection.visible && rn && xi <= 11 && (t.disabled = !0, t.disabled = !1);
}
function jd(n, e) {
  if (e instanceof G) {
    let t = n.docView.descAt(e.from);
    t != n.lastSelectedViewDesc && (Kl(n), t && t.selectNode(), n.lastSelectedViewDesc = t);
  } else
    Kl(n);
}
function Kl(n) {
  n.lastSelectedViewDesc && (n.lastSelectedViewDesc.parent && n.lastSelectedViewDesc.deselectNode(), n.lastSelectedViewDesc = void 0);
}
function Ma(n, e, t, i) {
  return n.someProp("createSelectionBetween", (r) => r(n, e, t)) || X.between(e, t, i);
}
function ql(n) {
  return n.editable && !n.hasFocus() ? !1 : Wd(n);
}
function Wd(n) {
  let e = n.domSelectionRange();
  if (!e.anchorNode)
    return !1;
  try {
    return $i(n.dom, e.anchorNode) && (n.editable || $i(n.dom, e.focusNode));
  } catch {
    return !1;
  }
}
function em(n) {
  let e = n.docView.domFromPos(n.state.selection.anchor, 0), t = n.domSelectionRange();
  return Ji(e.node, e.offset, t.anchorNode, t.anchorOffset);
}
function ra(n, e) {
  let { $anchor: t, $head: i } = n.selection, r = e > 0 ? t.max(i) : t.min(i), s = r.parent.inlineContent ? r.depth ? n.doc.resolve(e > 0 ? r.after() : r.before()) : null : r;
  return s && ge.findFrom(s, e);
}
function gi(n, e) {
  return n.dispatch(n.state.tr.setSelection(e).scrollIntoView()), !0;
}
function Hl(n, e, t) {
  let i = n.state.selection;
  if (i instanceof X)
    if (t.indexOf("s") > -1) {
      let { $head: r } = i, s = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter;
      if (!s || s.isText || !s.isLeaf)
        return !1;
      let o = n.state.doc.resolve(r.pos + s.nodeSize * (e < 0 ? -1 : 1));
      return gi(n, new X(i.$anchor, o));
    } else if (i.empty) {
      if (n.endOfTextblock(e > 0 ? "forward" : "backward")) {
        let r = ra(n.state, e);
        return r && r instanceof G ? gi(n, r) : !1;
      } else if (!kn || t.indexOf("m") < 0) {
        let r = i.$head, s = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter, o;
        if (!s || s.isText)
          return !1;
        let a = e < 0 ? r.pos - s.nodeSize : r.pos;
        return s.isAtom || (o = n.docView.descAt(a)) && !o.contentDOM ? G.isSelectable(s) ? gi(n, new G(e < 0 ? n.state.doc.resolve(r.pos - s.nodeSize) : r)) : gi(n, new X(n.state.doc.resolve(e < 0 ? a : a + s.nodeSize))) : !1;
      }
    } else return !1;
  else {
    if (i instanceof G && i.node.isInline)
      return gi(n, new X(e > 0 ? i.$to : i.$from));
    {
      let r = ra(n.state, e);
      return r ? gi(n, r) : !1;
    }
  }
}
function Ur(n, e) {
  let t = n.pmViewDesc;
  return t ? t.size == 0 && (e < 0 || n.nextSibling || n.nodeName != "BR") : H(n) && n.contentEditable == "false";
}
function or(n, e) {
  return e < 0 ? tm(n) : nm(n);
}
function tm(n) {
  let e = n.domSelectionRange(), t = e.focusNode, i = e.focusOffset;
  if (!t)
    return;
  let r, s, o = !1;
  for (hn && H(t) && i < Wt(t) && Ur(t.childNodes[i], -1) && (o = !0); ; )
    if (i > 0) {
      if (!H(t))
        break;
      let a = t.childNodes[i - 1];
      if (Ur(a, -1))
        r = t, s = --i;
      else if (gt(a))
        t = a, i = t.nodeValue.length;
      else
        break;
    } else {
      if (Ud(t))
        break;
      {
        let a = t.previousSibling;
        for (; a && Ur(a, -1); )
          r = t.parentNode, s = zt(a), a = a.previousSibling;
        if (a)
          t = a, i = Wt(t);
        else {
          if (t = t.parentNode, t == n.dom)
            break;
          i = 0;
        }
      }
    }
  o ? sa(n, t, i) : r && sa(n, r, s);
}
function nm(n) {
  let e = n.domSelectionRange(), t = e.focusNode, i = e.focusOffset;
  if (!t)
    return;
  let r = Wt(t), s, o;
  for (; ; )
    if (i < r) {
      if (!H(t))
        break;
      let a = t.childNodes[i];
      if (Ur(a, 1))
        s = t, o = ++i;
      else
        break;
    } else {
      if (Ud(t))
        break;
      {
        let a = t.nextSibling;
        for (; a && Ur(a, 1); )
          s = a.parentNode, o = zt(a) + 1, a = a.nextSibling;
        if (a)
          t = a, i = 0, r = Wt(t);
        else {
          if (t = t.parentNode, t == n.dom)
            break;
          i = r = 0;
        }
      }
    }
  s && sa(n, s, o);
}
function Ud(n) {
  let e = n.pmViewDesc;
  return e && e.node && e.node.isBlock;
}
function im(n, e) {
  for (; n && e == n.childNodes.length && !is(n); )
    e = zt(n) + 1, n = n.parentNode;
  for (; n && e < n.childNodes.length; ) {
    let t = n.childNodes[e];
    if (gt(t))
      return t;
    if (H(t) && t.contentEditable == "false")
      break;
    n = t, e = 0;
  }
}
function rm(n, e) {
  for (; n && !e && !is(n); )
    e = zt(n), n = n.parentNode;
  for (; n && e; ) {
    let t = n.childNodes[e - 1];
    if (gt(t))
      return t;
    if (H(t) && t.contentEditable == "false")
      break;
    n = t, e = n.childNodes.length;
  }
}
function sa(n, e, t) {
  if (!gt(e)) {
    let o, a;
    (a = im(e, t)) ? (e = a, t = 0) : (o = rm(e, t)) && (e = o, t = o.nodeValue.length);
  }
  let i = n.domSelection(), r = n.domSelectionRange();
  if (!i)
    return;
  no(r) ? i.collapse(e, t) : i.extend && (i.collapse(r.anchorNode, r.anchorOffset), i.extend(e, t)), n.domObserver.setCurSelection();
  let { state: s } = n;
  setTimeout(() => {
    n.state == s && si(n);
  }, 50);
}
function Jl(n, e) {
  let t = n.state.doc.resolve(e);
  if (!(Lt || Td) && t.parent.inlineContent) {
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
function $l(n, e, t) {
  let i = n.state.selection;
  if (i instanceof X && !i.empty || t.indexOf("s") > -1 || kn && t.indexOf("m") > -1)
    return !1;
  let { $from: r, $to: s } = i;
  if (!r.parent.inlineContent || n.endOfTextblock(e < 0 ? "up" : "down")) {
    let o = ra(n.state, e);
    if (o && o instanceof G)
      return gi(n, o);
  }
  if (!r.parent.inlineContent) {
    let o = e < 0 ? r : s, a = i instanceof fn ? ge.near(o, e) : ge.findFrom(o, e);
    return a ? gi(n, a) : !1;
  }
  return !1;
}
function Yl(n, e) {
  if (!(n.state.selection instanceof X))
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
function Gl(n, e, t) {
  n.domObserver.stop(), e.contentEditable = t, n.domObserver.start();
}
function sm(n) {
  if (!Ut || n.state.selection.$head.parentOffset > 0)
    return !1;
  let { focusNode: e, focusOffset: t } = n.domSelectionRange();
  if (e && H(e) && t == 0 && e.firstChild && H(e.firstChild) && e.firstChild.contentEditable == "false") {
    let i = e.firstChild;
    Gl(n, i, "true"), setTimeout(() => Gl(n, i, "false"), 20);
  }
  return !1;
}
function om(n) {
  let e = "";
  return n.ctrlKey && (e += "c"), n.metaKey && (e += "m"), n.altKey && (e += "a"), n.shiftKey && (e += "s"), e;
}
function am(n, e) {
  let t = e.keyCode, i = om(e);
  if (t == 8 || kn && t == 72 && i == "c")
    return Yl(n, -1) || or(n, -1);
  if (t == 46 && !e.shiftKey || kn && t == 68 && i == "c")
    return Yl(n, 1) || or(n, 1);
  if (t == 13 || t == 27)
    return !0;
  if (t == 37 || kn && t == 66 && i == "c") {
    let r = t == 37 ? Jl(n, n.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return Hl(n, r, i) || or(n, r);
  } else if (t == 39 || kn && t == 70 && i == "c") {
    let r = t == 39 ? Jl(n, n.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return Hl(n, r, i) || or(n, r);
  } else {
    if (t == 38 || kn && t == 80 && i == "c")
      return $l(n, -1, i) || or(n, -1);
    if (t == 40 || kn && t == 78 && i == "c")
      return sm(n) || $l(n, 1, i) || or(n, 1);
    if (i == (kn ? "m" : "c") && (t == 66 || t == 73 || t == 89 || t == 90))
      return !0;
  }
  return !1;
}
function Ea(n, e) {
  n.someProp("transformCopied", (p) => {
    e = p(e, n);
  });
  let t = [], { content: i, openStart: r, openEnd: s } = e;
  for (; r > 1 && s > 1 && i.childCount == 1 && i.firstChild.childCount == 1; ) {
    r--, s--;
    let p = i.firstChild;
    t.push(p.type.name, p.attrs != p.type.defaultAttrs ? p.attrs : null), i = p.content;
  }
  let o = n.someProp("clipboardSerializer") || Gi.fromSchema(n.state.schema), a = Yd(), l = a.createElement("div");
  l.appendChild(o.serializeFragment(i, { document: a }));
  let c = l.firstChild, d, f = 0;
  for (; c && H(c) && (d = $d[c.nodeName.toLowerCase()]); ) {
    for (let p = d.length - 1; p >= 0; p--) {
      let m = a.createElement(d[p]);
      for (; l.firstChild; )
        m.appendChild(l.firstChild);
      l.appendChild(m), f++;
    }
    c = l.firstChild;
  }
  c && H(c) && c.setAttribute("data-pm-slice", `${r} ${s}${f ? ` -${f}` : ""} ${JSON.stringify(t)}`);
  let h = n.someProp("clipboardTextSerializer", (p) => p(e, n)) || e.content.textBetween(0, e.content.size, `

`);
  return { dom: l, text: h, slice: e };
}
function Kd(n, e, t, i, r) {
  let s = r.parent.type.spec.code, o, a;
  if (!t && !e)
    return null;
  let l = !!e && (i || s || !t);
  if (l) {
    if (n.someProp("transformPastedText", (h) => {
      e = h(e, s || i, n);
    }), s)
      return a = new L(E.from(n.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), n.someProp("transformPasted", (h) => {
        a = h(a, n, !0);
      }), a;
    let f = n.someProp("clipboardTextParser", (h) => h(e, r, i, n));
    if (f)
      a = f;
    else {
      let h = r.marks(), { schema: p } = n.state, m = Gi.fromSchema(p);
      o = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach((y) => {
        let v = o.appendChild(document.createElement("p"));
        y && v.appendChild(m.serializeNode(p.text(y, h)));
      });
    }
  } else
    n.someProp("transformPastedHTML", (f) => {
      t = f(t, n);
    }), o = um(t), io && fm(o);
  let c = o && o.querySelector("[data-pm-slice]"), d = c && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(c.getAttribute("data-pm-slice") || "");
  if (d && d[3])
    for (let f = +d[3]; f > 0; f--) {
      let h = o.firstChild;
      for (; h && !H(h); )
        h = h.nextSibling;
      if (!h)
        break;
      o = h;
    }
  if (a || (a = (n.someProp("clipboardParser") || n.someProp("domParser") || wi.fromSchema(n.state.schema)).parseSlice(o, {
    preserveWhitespace: !!(l || d),
    context: r,
    ruleFromNode(h) {
      return h.nodeName == "BR" && !h.nextSibling && h.parentNode && !lm.test(h.parentNode.nodeName) ? { ignore: !0 } : null;
    }
  })), d)
    a = hm(Xl(a, +d[1], +d[2]), d[4]);
  else if (a = L.maxOpen(cm(a.content, r), !0), a.openStart || a.openEnd) {
    let f = 0, h = 0;
    for (let p = a.content.firstChild; f < a.openStart && !p.type.spec.isolating; f++, p = p.firstChild)
      ;
    for (let p = a.content.lastChild; h < a.openEnd && !p.type.spec.isolating; h++, p = p.lastChild)
      ;
    a = Xl(a, f, h);
  }
  return n.someProp("transformPasted", (f) => {
    a = f(a, n, l);
  }), a;
}
const lm = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function cm(n, e) {
  if (n.childCount < 2)
    return n;
  for (let t = e.depth; t >= 0; t--) {
    let r = e.node(t).contentMatchAt(e.index(t)), s, o = [];
    if (n.forEach((a) => {
      if (!o)
        return;
      let l = r.findWrapping(a.type), c;
      if (!l)
        return o = null;
      if (c = o.length && s.length && Hd(l, s, a, o[o.length - 1], 0))
        o[o.length - 1] = c;
      else {
        o.length && (o[o.length - 1] = Jd(o[o.length - 1], s.length));
        let d = qd(a, l);
        o.push(d), r = r.matchType(d.type), s = l;
      }
    }), o)
      return E.from(o);
  }
  return n;
}
function qd(n, e, t = 0) {
  for (let i = e.length - 1; i >= t; i--)
    n = e[i].create(null, E.from(n));
  return n;
}
function Hd(n, e, t, i, r) {
  if (r < n.length && r < e.length && n[r] == e[r]) {
    let s = Hd(n, e, t, i.lastChild, r + 1);
    if (s)
      return i.copy(i.content.replaceChild(i.childCount - 1, s));
    if (i.contentMatchAt(i.childCount).matchType(r == n.length - 1 ? t.type : n[r + 1]))
      return i.copy(i.content.append(E.from(qd(t, n, r + 1))));
  }
}
function Jd(n, e) {
  if (e == 0)
    return n;
  let t = n.content.replaceChild(n.childCount - 1, Jd(n.lastChild, e - 1)), i = n.contentMatchAt(n.childCount).fillBefore(E.empty, !0);
  return n.copy(t.append(i));
}
function oa(n, e, t, i, r, s) {
  let o = e < 0 ? n.firstChild : n.lastChild, a = o.content;
  return n.childCount > 1 && (s = 0), r < i - 1 && (a = oa(a, e, t, i, r + 1, s)), r >= t && (a = e < 0 ? o.contentMatchAt(0).fillBefore(a, s <= r).append(a) : a.append(o.contentMatchAt(o.childCount).fillBefore(E.empty, !0))), n.replaceChild(e < 0 ? 0 : n.childCount - 1, o.copy(a));
}
function Xl(n, e, t) {
  return e < n.openStart && (n = new L(oa(n.content, -1, e, n.openStart, 0, n.openEnd), e, n.openEnd)), t < n.openEnd && (n = new L(oa(n.content, 1, t, n.openEnd, 0, 0), n.openStart, t)), n;
}
const $d = {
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
function Yd() {
  return document.implementation.createHTMLDocument("title");
}
let Rr = null;
function dm(n) {
  let e = window.trustedTypes;
  if (!e)
    return n;
  if (!Rr) {
    if (Rr = e.defaultPolicy)
      try {
        return Rr.createHTML(n);
      } catch {
      }
    Rr = e.createPolicy("ProseMirrorClipboard", { createHTML: (t) => t });
  }
  return Rr.createHTML(n);
}
function um(n) {
  let e = /^(\s*<meta [^>]*>)*/.exec(n);
  e && (n = n.slice(e[0].length));
  let t = Yd(), i = t.body, r = /<([a-z][^>\s]+)/i.exec(n), s;
  if ((s = r && $d[r[1].toLowerCase()]) && (n = s.map((o) => "<" + o + ">").join("") + n + s.map((o) => "</" + o + ">").reverse().join("")), i.innerHTML = dm(n), s)
    for (let o = 0; o < s.length; o++)
      i = i.querySelector(s[o]) || i;
  for (let o = 0; o < t.styleSheets.length; o++) {
    let a = t.styleSheets[o];
    for (let l = 0; l < a.rules.length; l++) {
      let c = a.rules[l];
      if (c instanceof CSSStyleRule) {
        let d = i.querySelectorAll(c.selectorText);
        for (let f = 0; f < d.length; f++)
          d[f].style.cssText += c.style.cssText;
      }
    }
  }
  return i;
}
function fm(n) {
  let e = n.querySelectorAll(Lt ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let t = 0; t < e.length; t++) {
    let i = e[t];
    i.childNodes.length == 1 && i.textContent == " " && i.parentNode && i.parentNode.replaceChild(n.ownerDocument.createTextNode(" "), i);
  }
}
function hm(n, e) {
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
      r = E.from(l.create(i[a + 1], r));
    } catch {
      break;
    }
    s++, o++;
  }
  return new L(r, s, o);
}
const Gt = {}, Xt = {}, pm = { touchstart: !0, touchmove: !0 };
class mm {
  constructor() {
    this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastKeyDispatched = !1, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
  }
}
function gm(n) {
  for (let e in Gt) {
    let t = Gt[e];
    n.dom.addEventListener(e, n.input.eventHandlers[e] = (i) => {
      bm(n, i) && !Na(n, i) && (n.editable || !(i.type in Xt)) && t(n, i);
    }, pm[e] ? { passive: !0 } : void 0);
  }
  Ut && n.dom.addEventListener("input", () => null), aa(n);
}
function ii(n, e) {
  n.input.lastSelectionOrigin = e, n.input.lastSelectionTime = Date.now();
}
function ym(n) {
  n.input.mouseDown && n.input.mouseDown.done(), n.domObserver.stop();
  for (let e in n.input.eventHandlers)
    n.dom.removeEventListener(e, n.input.eventHandlers[e]);
  clearTimeout(n.input.composingTimeout), clearTimeout(n.input.lastIOSEnterFallbackTimeout);
}
function aa(n) {
  n.someProp("handleDOMEvents", (e) => {
    for (let t in e)
      n.input.eventHandlers[t] || n.dom.addEventListener(t, n.input.eventHandlers[t] = (i) => Na(n, i));
  });
}
function Na(n, e) {
  return n.someProp("handleDOMEvents", (t) => {
    let i = t[e.type];
    return i ? i(n, e) || e.defaultPrevented : !1;
  });
}
function bm(n, e) {
  if (!e.bubbles)
    return !0;
  if (e.defaultPrevented)
    return !1;
  for (let t = e.target; t != n.dom; t = t.parentNode)
    if (!t || t.nodeType == 11 || t.pmViewDesc && t.pmViewDesc.stopEvent(e))
      return !1;
  return !0;
}
function vm(n, e) {
  !Na(n, e) && Gt[e.type] && (n.editable || !(e.type in Xt)) && Gt[e.type](n, e);
}
function bi(n, e) {
  let { input: t } = n;
  return t.lastKeyDispatched || n.composing ? !1 : (t.lastKeyDispatched = !0, typeof e == "string" && (e = Cp(e == "Backspace" ? 8 : 13, e)), n.someProp("handleKeyDown", (i) => i(n, e)));
}
Xt.keydown = (n, e) => {
  let t = e;
  if (n.input.shiftKey = t.keyCode == 16 || t.shiftKey, !Zd(n) && (n.input.lastKeyCode = t.keyCode, n.input.lastKeyCodeTime = Date.now(), n.input.lastKeyDispatched = !1, !(ni && Lt && t.keyCode == 13)))
    if (t.keyCode != 229 && n.domObserver.forceFlush(), vr && t.keyCode == 13 && !t.ctrlKey && !t.altKey && !t.metaKey) {
      let i = Date.now();
      n.input.lastIOSEnter = i, n.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
        n.input.lastIOSEnter == i && (bi(n, "Enter"), n.input.lastIOSEnter = 0);
      }, 200);
    } else bi(n, t) || am(n, t) ? t.preventDefault() : ii(n, "key");
};
Xt.keyup = (n, e) => {
  e.keyCode == 16 && (n.input.shiftKey = !1);
};
Xt.keypress = (n, e) => {
  let t = e;
  if (Zd(n) || !t.charCode || t.ctrlKey && !t.altKey || kn && t.metaKey)
    return;
  if (n.someProp("handleKeyPress", (r) => r(n, t))) {
    t.preventDefault();
    return;
  }
  let i = n.state.selection;
  if (!(i instanceof X) || !i.$from.sameParent(i.$to)) {
    let r = String.fromCharCode(t.charCode), s = () => n.state.tr.insertText(r).scrollIntoView();
    !/[\r\n]/.test(r) && !n.someProp("handleTextInput", (o) => o(n, i.$from.pos, i.$to.pos, r, s)) && n.dispatch(s()), t.preventDefault();
  }
};
function ss(n) {
  return { left: n.clientX, top: n.clientY };
}
function km(n, e) {
  let t = e.x - n.clientX, i = e.y - n.clientY;
  return t * t + i * i < 100;
}
function Ta(n, e, t, i, r) {
  if (i == -1)
    return !1;
  let s = n.state.doc.resolve(i);
  for (let o = s.depth + 1; o > 0; o--)
    if (n.someProp(e, (a) => o > s.depth ? a(n, t, s.nodeAfter, s.before(o), r, !0) : a(n, t, s.node(o), s.before(o), r, !1)))
      return !0;
  return !1;
}
function as(n, e, t) {
  if (n.focused || n.focus(), n.state.selection.eq(e))
    return;
  let i = n.state.tr.setSelection(e);
  i.setMeta("pointer", !0), n.dispatch(i);
}
function wm(n, e) {
  if (e == -1)
    return !1;
  let t = n.state.doc.resolve(e), i = t.nodeAfter;
  return i && i.isAtom && G.isSelectable(i) ? (as(n, new G(t)), !0) : !1;
}
function xm(n, e) {
  if (e == -1)
    return !1;
  let t = n.state.selection, i, r;
  t instanceof G && (i = t.node);
  let s = n.state.doc.resolve(e);
  for (let o = s.depth + 1; o > 0; o--) {
    let a = o > s.depth ? s.nodeAfter : s.node(o);
    if (G.isSelectable(a)) {
      i && t.$from.depth > 0 && o >= t.$from.depth && s.before(t.$from.depth + 1) == t.$from.pos ? r = s.before(t.$from.depth) : r = s.before(o);
      break;
    }
  }
  return r != null ? (as(n, G.create(n.state.doc, r)), !0) : !1;
}
function Sm(n, e, t, i, r) {
  return Ta(n, "handleClickOn", e, t, i) || n.someProp("handleClick", (s) => s(n, e, i)) || (r ? xm(n, t) : wm(n, t));
}
function Cm(n, e, t, i) {
  return Ta(n, "handleDoubleClickOn", e, t, i) || n.someProp("handleDoubleClick", (r) => r(n, e, i));
}
function Mm(n, e, t, i) {
  return Ta(n, "handleTripleClickOn", e, t, i) || n.someProp("handleTripleClick", (r) => r(n, e, i)) || Em(n, t, i);
}
function Em(n, e, t) {
  if (t.button != 0)
    return !1;
  let i = Gd(n, e, !0), r = n.state.doc;
  return i ? (as(n, i), i instanceof X && r.eq(n.state.doc) && (n.input.mouseDown = new Tm(n, i)), !0) : !1;
}
function Gd(n, e, t) {
  let i = n.state.doc;
  if (e == -1)
    return i.inlineContent ? X.create(i, 0, i.content.size) : null;
  let r = i.resolve(e);
  for (let s = r.depth + 1; s > 0; s--) {
    let o = s > r.depth ? r.nodeAfter : r.node(s), a = r.before(s);
    if (o.inlineContent)
      return X.create(i, a + 1, a + 1 + o.content.size);
    if (t && G.isSelectable(o))
      return G.create(i, a);
  }
  return null;
}
function Oa(n) {
  return Us(n);
}
const Xd = kn ? "metaKey" : "ctrlKey";
Gt.mousedown = (n, e) => {
  let t = e;
  n.input.shiftKey = t.shiftKey;
  let i = Oa(n), r = Date.now(), s = "singleClick";
  r - n.input.lastClick.time < 500 && km(t, n.input.lastClick) && !t[Xd] && n.input.lastClick.button == t.button && (n.input.lastClick.type == "singleClick" ? s = "doubleClick" : n.input.lastClick.type == "doubleClick" && (s = "tripleClick")), n.input.lastClick = { time: r, x: t.clientX, y: t.clientY, type: s, button: t.button }, n.input.mouseDown && n.input.mouseDown.done();
  let o = n.posAtCoords(ss(t));
  o && (s == "singleClick" ? n.input.mouseDown = new Nm(n, o, t, !!i) : (s == "doubleClick" ? Cm : Mm)(n, o.pos, o.inside, t) ? t.preventDefault() : ii(n, "pointer"));
};
class Qd {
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
class Nm extends Qd {
  constructor(e, t, i, r) {
    super(e), this.pos = t, this.event = i, this.flushed = r, this.delayedSelectionSync = !1, this.startDoc = e.state.doc, this.selectNode = !!i[Xd], this.allowDefault = i.shiftKey;
    let s, o;
    if (t.inside > -1)
      s = e.state.doc.nodeAt(t.inside), o = t.inside;
    else {
      let d = e.state.doc.resolve(t.pos);
      s = d.parent, o = d.depth ? d.before() : 0;
    }
    const a = r ? null : i.target, l = a ? e.docView.nearestDesc(a, !0) : null;
    this.target = l && H(l.nodeDOM) ? l.nodeDOM : null;
    let { selection: c } = e.state;
    i.button == 0 && (s.type.spec.draggable && s.type.spec.selectable !== !1 || c instanceof G && c.from <= o && c.to > o) && (this.mightDrag = {
      node: s,
      pos: o,
      addAttr: !!(this.target && !this.target.draggable),
      setUneditable: !!(this.target && hn && !this.target.hasAttribute("contentEditable"))
    }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = !0), this.mightDrag.setUneditable && setTimeout(() => {
      this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
    }, 20), this.view.domObserver.start()), ii(e, "pointer");
  }
  done() {
    super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => {
      this.view.isDestroyed || si(this.view);
    });
  }
  up(e) {
    if (this.done(), !this.view.dom.contains(e.target))
      return;
    let t = this.pos;
    this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(ss(e))), this.updateAllowDefault(e), this.allowDefault || !t ? ii(this.view, "pointer") : Sm(this.view, t.pos, t.inside, e, this.selectNode) ? e.preventDefault() : e.button == 0 && (this.flushed || // Safari ignores clicks on draggable elements
    Ut && this.mightDrag && !this.mightDrag.node.isAtom || // Chrome will sometimes treat a node selection as a
    // cursor, but still report that the node is selected
    // when asked through getSelection. You'll then get a
    // situation where clicking at the point where that
    // (hidden) cursor is doesn't change the selection, and
    // thus doesn't get a reaction from ProseMirror. This
    // works around that.
    Lt && !this.view.state.selection.visible && Math.min(Math.abs(t.pos - this.view.state.selection.from), Math.abs(t.pos - this.view.state.selection.to)) <= 2) ? (as(this.view, ge.near(this.view.state.doc.resolve(t.pos))), e.preventDefault()) : ii(this.view, "pointer");
  }
  move(e) {
    this.updateAllowDefault(e), ii(this.view, "pointer"), super.move(e);
  }
  updateAllowDefault(e) {
    !this.allowDefault && (Math.abs(this.event.x - e.clientX) > 4 || Math.abs(this.event.y - e.clientY) > 4) && (this.allowDefault = !0);
  }
  delaySelUpdate() {
    return this.allowDefault ? (this.delayedSelectionSync = !0, !0) : !1;
  }
}
class Tm extends Qd {
  constructor(e, t) {
    super(e), this.startSelection = t, this.startDoc = e.state.doc;
  }
  move(e) {
    if (e.buttons == 0 || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) {
      this.done();
      return;
    }
    e.preventDefault(), ii(this.view, "pointer");
    let t = this.view.posAtCoords(ss(e)), i = t && Gd(this.view, t.inside, !1);
    if (!i)
      return;
    let { doc: r } = this.view.state, s = this.startSelection, [o, a] = i.from < s.from ? [s.to, i.from] : [s.from, i.to];
    as(this.view, X.create(r, o, a));
  }
}
Gt.touchstart = (n) => {
  n.input.lastTouch = Date.now(), Oa(n), ii(n, "pointer");
};
Gt.touchmove = (n) => {
  n.input.lastTouch = Date.now(), ii(n, "pointer");
};
Gt.contextmenu = (n) => Oa(n);
function Zd(n, e) {
  return n.composing ? !0 : Ut && Math.abs(Date.now() - n.input.compositionEndedAt) < 500 ? (n.input.compositionEndedAt = -2e8, !0) : !1;
}
const Om = ni ? 5e3 : -1;
Xt.compositionstart = Xt.compositionupdate = (n) => {
  if (!n.composing) {
    n.domObserver.flush();
    let { state: e } = n, t = e.selection.$to;
    if (e.selection instanceof X && e.selection.empty && (e.storedMarks || !t.textOffset && t.parentOffset && t.nodeBefore.marks.some((i) => i.type.spec.inclusive === !1) || Lt && Td && Am(n)))
      n.markCursor = n.state.storedMarks || t.marks(), Us(n, !0), n.markCursor = null;
    else if (Us(n, !e.selection.empty), hn && e.selection.empty && t.parentOffset && !t.textOffset && t.nodeBefore.marks.length) {
      let i = n.domSelectionRange();
      for (let r = i.focusNode, s = i.focusOffset; r && H(r) && s != 0; ) {
        let o = s < 0 ? r.lastChild : r.childNodes[s - 1];
        if (!o)
          break;
        if (gt(o)) {
          let a = n.domSelection();
          a && a.collapse(o, o.nodeValue.length);
          break;
        } else
          r = o, s = -1;
      }
    }
    n.input.composing = !0;
  }
  eu(n, Om);
};
function Am(n) {
  let { focusNode: e, focusOffset: t } = n.domSelectionRange();
  if (!e || !H(e) || t >= e.childNodes.length)
    return !1;
  let i = e.childNodes[t];
  return H(i) && i.contentEditable == "false";
}
Xt.compositionend = (n, e) => {
  n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now(), n.input.compositionPendingChanges = n.domObserver.pendingRecords().length ? n.input.compositionID : 0, n.input.compositionNode = null, n.input.badSafariComposition ? n.domObserver.forceFlush() : n.input.compositionPendingChanges && Promise.resolve().then(() => n.domObserver.flush()), n.input.compositionID++, eu(n, 20));
};
function eu(n, e) {
  clearTimeout(n.input.composingTimeout), e > -1 && (n.input.composingTimeout = setTimeout(() => Us(n), e));
}
function tu(n) {
  for (n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now()); n.input.compositionNodes.length > 0; )
    n.input.compositionNodes.pop().markParentsDirty();
}
function Dm(n) {
  let e = n.domSelectionRange();
  if (!e.focusNode)
    return null;
  let t = wp(e.focusNode, e.focusOffset), i = xp(e.focusNode, e.focusOffset);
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
function Us(n, e = !1) {
  if (!(ni && n.domObserver.flushingSoon >= 0)) {
    if (n.domObserver.forceFlush(), tu(n), e || n.docView && n.docView.dirty) {
      let t = Ca(n), i = n.state.selection;
      return t && !t.eq(i) ? n.dispatch(n.state.tr.setSelection(t)) : (n.markCursor || e) && !i.$from.node(i.$from.sharedDepth(i.to)).inlineContent ? n.dispatch(n.state.tr.deleteSelection()) : n.updateState(n.state), !0;
    }
    return !1;
  }
}
function Im(n, e) {
  if (!n.dom.parentNode)
    return;
  let t = n.dom.parentNode.appendChild(document.createElement("div"));
  t.appendChild(e), t.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let i = getSelection(), r = document.createRange();
  r.selectNodeContents(e), n.dom.blur(), i.removeAllRanges(), i.addRange(r), setTimeout(() => {
    t.parentNode && t.parentNode.removeChild(t), n.focus();
  }, 50);
}
const Xr = rn && xi < 15 || vr && Np < 604;
Gt.copy = Xt.cut = (n, e) => {
  let t = e, i = n.state.selection, r = t.type == "cut";
  if (i.empty)
    return;
  let s = Xr ? null : t.clipboardData, o = i.content(), { dom: a, text: l } = Ea(n, o);
  s ? (t.preventDefault(), s.clearData(), s.setData("text/html", a.innerHTML), s.setData("text/plain", l)) : Im(n, a), r && n.dispatch(n.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function _m(n) {
  return n.openStart == 0 && n.openEnd == 0 && n.content.childCount == 1 ? n.content.firstChild : null;
}
function Rm(n, e) {
  if (!n.dom.parentNode)
    return;
  let t = n.input.shiftKey || n.state.selection.$from.parent.type.spec.code, i = n.dom.parentNode.appendChild(document.createElement(t ? "textarea" : "div"));
  t || (i.contentEditable = "true"), i.style.cssText = "position: fixed; left: -10000px; top: 10px", i.focus();
  let r = n.input.shiftKey && n.input.lastKeyCode != 45;
  setTimeout(() => {
    n.focus(), i.parentNode && i.parentNode.removeChild(i), t ? Qr(n, i.value, null, r, e) : Qr(n, i.textContent, i.innerHTML, r, e);
  }, 50);
}
function Qr(n, e, t, i, r) {
  let s = Kd(n, e, t, i, n.state.selection.$from);
  if (n.someProp("handlePaste", (l) => l(n, r, s || L.empty)))
    return !0;
  if (!s)
    return !1;
  let o = _m(s), a = o ? n.state.tr.replaceSelectionWith(o, i) : n.state.tr.replaceSelection(s);
  return n.dispatch(a.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function nu(n) {
  let e = n.getData("text/plain") || n.getData("Text");
  if (e)
    return e;
  let t = n.getData("text/uri-list");
  return t ? t.replace(/\r?\n/g, " ") : "";
}
Xt.paste = (n, e) => {
  let t = e;
  if (n.composing && !ni)
    return;
  let i = Xr ? null : t.clipboardData, r = n.input.shiftKey && n.input.lastKeyCode != 45;
  i && Qr(n, nu(i), i.getData("text/html"), r, t) ? t.preventDefault() : Rm(n, t);
};
class iu {
  constructor(e, t, i) {
    this.slice = e, this.move = t, this.node = i;
  }
}
const Pm = kn ? "altKey" : "ctrlKey";
function ru(n, e) {
  let t;
  return n.someProp("dragCopies", (i) => {
    t = t || i(e);
  }), t != null ? !t : !e[Pm];
}
Gt.dragstart = (n, e) => {
  let t = e, i = n.input.mouseDown;
  if (i && i.done(), !t.dataTransfer)
    return;
  let r = n.state.selection, s = r.empty ? null : n.posAtCoords(ss(t)), o;
  if (!(s && s.pos >= r.from && s.pos <= (r instanceof G ? r.to - 1 : r.to))) {
    if (i && i.mightDrag)
      o = G.create(n.state.doc, i.mightDrag.pos);
    else if (t.target && H(t.target)) {
      let f = n.docView.nearestDesc(t.target, !0);
      f && f.node.type.spec.draggable && f != n.docView && (o = G.create(n.state.doc, f.posBefore));
    }
  }
  let a = (o || n.state.selection).content(), { dom: l, text: c, slice: d } = Ea(n, a);
  (!t.dataTransfer.files.length || !Lt || Nd > 120) && t.dataTransfer.clearData(), t.dataTransfer.setData(Xr ? "Text" : "text/html", l.innerHTML), t.dataTransfer.effectAllowed = "copyMove", Xr || t.dataTransfer.setData("text/plain", c), n.dragging = new iu(d, ru(n, t), o);
};
Gt.dragend = (n) => {
  let e = n.dragging;
  window.setTimeout(() => {
    n.dragging == e && (n.dragging = null);
  }, 50);
};
Xt.dragover = Xt.dragenter = (n, e) => e.preventDefault();
Xt.drop = (n, e) => {
  try {
    zm(n, e, n.dragging);
  } finally {
    n.dragging = null;
  }
};
function zm(n, e, t) {
  if (!e.dataTransfer)
    return;
  let i = n.posAtCoords(ss(e));
  if (!i)
    return;
  let r = n.state.doc.resolve(i.pos), s = t && t.slice;
  s ? n.someProp("transformPasted", (p) => {
    s = p(s, n, !1);
  }) : s = Kd(n, nu(e.dataTransfer), Xr ? null : e.dataTransfer.getData("text/html"), !1, r);
  let o = !!(t && ru(n, e));
  if (n.someProp("handleDrop", (p) => p(n, e, s || L.empty, o))) {
    e.preventDefault();
    return;
  }
  if (!s)
    return;
  e.preventDefault();
  let a = s ? Vh(n.state.doc, r.pos, s) : r.pos;
  a == null && (a = r.pos);
  let l = n.state.tr;
  if (o) {
    let { node: p } = t;
    p ? p.replace(l) : l.deleteSelection();
  }
  let c = l.mapping.map(a), d = s.openStart == 0 && s.openEnd == 0 && s.content.childCount == 1, f = l.doc;
  if (d ? l.replaceRangeWith(c, c, s.content.firstChild) : l.replaceRange(c, c, s), l.doc.eq(f))
    return;
  let h = l.doc.resolve(c);
  if (d && G.isSelectable(s.content.firstChild) && h.nodeAfter && h.nodeAfter.sameMarkup(s.content.firstChild))
    l.setSelection(new G(h));
  else {
    let p = l.mapping.map(a);
    l.mapping.maps[l.mapping.maps.length - 1].forEach((m, y, v, w) => p = w), l.setSelection(Ma(n, h, l.doc.resolve(p)));
  }
  n.focus(), n.dispatch(l.setMeta("uiEvent", "drop"));
}
Gt.focus = (n) => {
  if (n.input.lastFocus = Date.now(), !n.focused) {
    n.domObserver.stop(), n.dom.classList.add("ProseMirror-focused"), n.domObserver.start(), n.focused = !0;
    let e = n.domSelectionRange();
    if (!n.domObserver.currentSelection.eq(e)) {
      let { focusNode: t, focusOffset: i } = e;
      setTimeout(() => {
        let r = n.domSelectionRange();
        r.focusNode == t && r.focusOffset == i && n.docView && n.hasFocus() && si(n);
      }, 20);
    }
  }
};
Gt.blur = (n, e) => {
  let t = e;
  n.focused && (n.domObserver.stop(), n.dom.classList.remove("ProseMirror-focused"), n.domObserver.start(), t.relatedTarget && n.dom.contains(t.relatedTarget) && n.domObserver.currentSelection.clear(), n.focused = !1);
};
Gt.beforeinput = (n, e) => {
  if (ni && e.inputType == "deleteContentBackward") {
    n.domObserver.flushSoon();
    let { domChangeCount: i } = n.input;
    setTimeout(() => {
      if (n.input.domChangeCount != i || n.domObserver.pendingRecords().length || (n.dom.blur(), n.focus(), bi(n, "Backspace")))
        return;
      let { $cursor: r } = n.state.selection;
      r && r.pos > 0 && n.dispatch(n.state.tr.delete(r.pos - 1, r.pos).scrollIntoView());
    }, 50);
  }
};
for (let n in Xt)
  Gt[n] = Xt[n];
function Zr(n, e) {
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
class la {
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
class Ks {
  constructor(e, t) {
    this.toDOM = e, this.spec = t || Ui, this.side = this.spec.side || 0;
  }
  map(e, t, i, r) {
    let { pos: s, deleted: o } = e.mapResult(t.from + r, this.side < 0 ? -1 : 1);
    return o ? null : new Dn(s - i, s - i, this);
  }
  valid() {
    return !0;
  }
  eq(e) {
    return this == e || e instanceof Ks && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && Zr(this.spec, e.spec));
  }
  destroy(e) {
    this.spec.destroy && this.spec.destroy(e);
  }
}
class Mi {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Ui;
  }
  map(e, t, i, r) {
    let s = e.map(t.from + r, this.spec.inclusiveStart ? -1 : 1) - i, o = e.map(t.to + r, this.spec.inclusiveEnd ? 1 : -1) - i;
    return s >= o ? null : new Dn(s, o, this);
  }
  valid(e, t) {
    return t.from < t.to;
  }
  eq(e) {
    return this == e || e instanceof Mi && Zr(this.attrs, e.attrs) && Zr(this.spec, e.spec);
  }
  static is(e) {
    return e.type instanceof Mi;
  }
  destroy() {
  }
}
class Aa {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Ui;
  }
  map(e, t, i, r) {
    let s = e.mapResult(t.from + r, 1);
    if (s.deleted)
      return null;
    let o = e.mapResult(t.to + r, -1);
    return o.deleted || o.pos <= s.pos ? null : new Dn(s.pos - i, o.pos - i, this);
  }
  valid(e, t, i) {
    let r = i.nodeAt(t.from);
    return !!r && !r.isText && t.from + r.nodeSize == t.to;
  }
  eq(e) {
    return this == e || e instanceof Aa && Zr(this.attrs, e.attrs) && Zr(this.spec, e.spec);
  }
  destroy() {
  }
}
class Dn {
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
    return new Dn(e, t, this.type);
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
    return new Dn(e, e, new Ks(t, i));
  }
  /**
  Creates an inline decoration, which adds the given attributes to
  each inline node between `from` and `to`.
  */
  static inline(e, t, i, r) {
    return new Dn(e, t, new Mi(i, r));
  }
  /**
  Creates a node decoration. `from` and `to` should point precisely
  before and after a node in the document. That node, and only that
  node, will receive the given attributes.
  */
  static node(e, t, i, r) {
    return new Dn(e, t, new Aa(i, r));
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
    return this.type instanceof Mi;
  }
  /**
  @internal
  */
  get widget() {
    return this.type instanceof Ks;
  }
}
const dr = [], Ui = {};
class nt {
  /**
  @internal
  */
  constructor(e, t) {
    this.local = e.length ? e : dr, this.children = t.length ? t : dr;
  }
  /**
  Create a set of decorations, using the structure of the given
  document. This will consume (modify) the `decorations` array, so
  you must make a copy if you want need to preserve that.
  */
  static create(e, t) {
    return t.length ? qs(t, e, 0, Ui) : jt;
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
    return this == jt || e.maps.length == 0 ? this : this.mapInner(e, t, 0, 0, i || Ui);
  }
  /**
  @internal
  */
  mapInner(e, t, i, r, s) {
    let o;
    if (this.local.length) {
      let a = new la(t.content);
      for (let l = 0; l < this.local.length; l++) {
        let c = this.local[l].map(e, i, r);
        c && c.type.valid(t, c, a) ? (o || (o = [])).push(c) : s.onRemove && s.onRemove(this.local[l].spec);
      }
    }
    return this.children.length ? Bm(this.children, o || [], e, t, i, r, s) : o ? new nt(o.sort(Ki), dr) : jt;
  }
  /**
  Add the given array of decorations to the ones in the set,
  producing a new set. Consumes the `decorations` array. Needs
  access to the current document to create the appropriate tree
  structure.
  */
  add(e, t) {
    return t.length ? this == jt ? nt.create(e, t) : this.addInner(e, t, 0) : this;
  }
  addInner(e, t, i) {
    let r, s = 0;
    e.forEach((a, l) => {
      let c = l + i, d;
      if (d = ou(t, a, c)) {
        for (r || (r = this.children.slice()); s < r.length && r[s] < l; )
          s += 3;
        r[s] == l ? r[s + 2] = r[s + 2].addInner(a, d, c + 1) : r.splice(s, 0, l, l + a.nodeSize, qs(d, a, c + 1, Ui)), s += 3;
      }
    });
    let o = su(s ? au(t) : t, -i);
    if (o.length) {
      let a = new la(e.content);
      for (let l = 0; l < o.length; l++)
        o[l].type.valid(e, o[l], a) || o.splice(l--, 1);
    }
    return new nt(o.length ? this.local.concat(o).sort(Ki) : this.local, r || this.children);
  }
  /**
  Create a new set that contains the decorations in this set, minus
  the ones in the given array.
  */
  remove(e) {
    return e.length == 0 || this == jt ? this : this.removeInner(e, 0);
  }
  removeInner(e, t) {
    let i = this.children, r = this.local;
    for (let s = 0; s < i.length; s += 3) {
      let o, a = i[s] + t, l = i[s + 1] + t;
      for (let d = 0, f; d < e.length; d++)
        (f = e[d]) && f.from > a && f.to < l && (e[d] = null, (o || (o = [])).push(f));
      if (!o)
        continue;
      i == this.children && (i = this.children.slice());
      let c = i[s + 2].removeInner(o, a + 1);
      c != jt ? i[s + 2] = c : (i.splice(s, 3), s -= 3);
    }
    if (r.length) {
      for (let s = 0, o; s < e.length; s++)
        if (o = e[s])
          for (let a = 0; a < r.length; a++)
            r[a].eq(o, t) && (r == this.local && (r = this.local.slice()), r.splice(a--, 1));
    }
    return i == this.children && r == this.local ? this : r.length || i.length ? new nt(r, i) : jt;
  }
  forChild(e, t) {
    if (this == jt)
      return this;
    if (t.isLeaf)
      return nt.empty;
    let i, r;
    for (let a = 0; a < this.children.length; a += 3)
      if (this.children[a] >= e) {
        this.children[a] == e && (i = this.children[a + 2]);
        break;
      }
    let s = e + 1, o = s + t.content.size;
    for (let a = 0; a < this.local.length; a++) {
      let l = this.local[a];
      if (l.from < o && l.to > s && l.type instanceof Mi) {
        let c = Math.max(s, l.from) - s, d = Math.min(o, l.to) - s;
        c < d && (r || (r = [])).push(l.copy(c, d));
      }
    }
    if (r) {
      let a = new nt(r.sort(Ki), dr);
      return i ? new vi([a, i]) : a;
    }
    return i || jt;
  }
  /**
  @internal
  */
  eq(e) {
    if (this == e)
      return !0;
    if (!(e instanceof nt) || this.local.length != e.local.length || this.children.length != e.children.length)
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
    return Da(this.localsInner(e));
  }
  /**
  @internal
  */
  localsInner(e) {
    if (this == jt)
      return dr;
    if (e.inlineContent || !this.local.some(Mi.is))
      return this.local;
    let t = [];
    for (let i = 0; i < this.local.length; i++)
      this.local[i].type instanceof Mi || t.push(this.local[i]);
    return t;
  }
  forEachSet(e) {
    e(this);
  }
}
nt.empty = new nt([], []);
nt.removeOverlap = Da;
const jt = nt.empty;
class vi {
  constructor(e) {
    this.members = e;
  }
  map(e, t) {
    const i = this.members.map((r) => r.map(e, t, Ui));
    return vi.from(i);
  }
  forChild(e, t) {
    if (t.isLeaf)
      return nt.empty;
    let i = [];
    for (let r = 0; r < this.members.length; r++) {
      let s = this.members[r].forChild(e, t);
      s != jt && (s instanceof vi ? i = i.concat(s.members) : i.push(s));
    }
    return vi.from(i);
  }
  eq(e) {
    if (!(e instanceof vi) || e.members.length != this.members.length)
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
    return t ? Da(i ? t : t.sort(Ki)) : dr;
  }
  // Create a group for the given array of decoration sets, or return
  // a single set when possible.
  static from(e) {
    switch (e.length) {
      case 0:
        return jt;
      case 1:
        return e[0];
      default:
        return new vi(e.every((t) => t instanceof nt) ? e : e.reduce((t, i) => t.concat(i instanceof nt ? i : i.members), []));
    }
  }
  forEachSet(e) {
    for (let t = 0; t < this.members.length; t++)
      this.members[t].forEachSet(e);
  }
}
function Bm(n, e, t, i, r, s, o) {
  let a = n.slice();
  for (let c = 0, d = s; c < t.maps.length; c++) {
    let f = 0;
    t.maps[c].forEach((h, p, m, y) => {
      let v = y - m - (p - h);
      for (let w = 0; w < a.length; w += 3) {
        let P = a[w + 1];
        if (P < 0 || h > P + d - f)
          continue;
        let D = a[w] + d - f;
        p >= D ? a[w + 1] = h <= D ? -2 : -1 : h >= d && v && (a[w] += v, a[w + 1] += v);
      }
      f += v;
    }), d = t.maps[c].map(d, -1);
  }
  let l = !1;
  for (let c = 0; c < a.length; c += 3)
    if (a[c + 1] < 0) {
      if (a[c + 1] == -2) {
        l = !0, a[c + 1] = -1;
        continue;
      }
      let d = t.map(n[c] + s), f = d - r;
      if (f < 0 || f >= i.content.size) {
        l = !0;
        continue;
      }
      let h = t.map(n[c + 1] + s, -1), p = h - r, { index: m, offset: y } = i.content.findIndex(f), v = i.maybeChild(m);
      if (v && y == f && y + v.nodeSize == p) {
        let w = a[c + 2].mapInner(t, v, d + 1, n[c] + s + 1, o);
        w != jt ? (a[c] = f, a[c + 1] = p, a[c + 2] = w) : (a[c + 1] = -2, l = !0);
      } else
        l = !0;
    }
  if (l) {
    let c = Lm(a, n, e, t, r, s, o), d = qs(c, i, 0, o);
    e = d.local;
    for (let f = 0; f < a.length; f += 3)
      a[f + 1] < 0 && (a.splice(f, 3), f -= 3);
    for (let f = 0, h = 0; f < d.children.length; f += 3) {
      let p = d.children[f];
      for (; h < a.length && a[h] < p; )
        h += 3;
      a.splice(h, 0, d.children[f], d.children[f + 1], d.children[f + 2]);
    }
  }
  return new nt(e.sort(Ki), a);
}
function su(n, e) {
  if (!e || !n.length)
    return n;
  let t = [];
  for (let i = 0; i < n.length; i++) {
    let r = n[i];
    t.push(new Dn(r.from + e, r.to + e, r.type));
  }
  return t;
}
function Lm(n, e, t, i, r, s, o) {
  function a(l, c) {
    for (let d = 0; d < l.local.length; d++) {
      let f = l.local[d].map(i, r, c);
      f ? t.push(f) : o.onRemove && o.onRemove(l.local[d].spec);
    }
    for (let d = 0; d < l.children.length; d += 3)
      a(l.children[d + 2], l.children[d] + c + 1);
  }
  for (let l = 0; l < n.length; l += 3)
    n[l + 1] == -1 && a(n[l + 2], e[l] + s + 1);
  return t;
}
function ou(n, e, t) {
  if (e.isLeaf)
    return null;
  let i = t + e.nodeSize, r = null;
  for (let s = 0, o; s < n.length; s++)
    (o = n[s]) && o.from > t && o.to < i && ((r || (r = [])).push(o), n[s] = null);
  return r;
}
function au(n) {
  let e = [];
  for (let t = 0; t < n.length; t++)
    n[t] != null && e.push(n[t]);
  return e;
}
function qs(n, e, t, i) {
  let r = [], s = !1;
  e.forEach((a, l) => {
    let c = ou(n, a, l + t);
    if (c) {
      s = !0;
      let d = qs(c, a, t + l + 1, i);
      d != jt && r.push(l, l + a.nodeSize, d);
    }
  });
  let o = su(s ? au(n) : n, -t).sort(Ki);
  if (o.length) {
    let a = new la(e.content);
    for (let l = 0; l < o.length; l++)
      o[l].type.valid(e, o[l], a) || (i.onRemove && i.onRemove(o[l].spec), o.splice(l--, 1));
  }
  return o.length || r.length ? new nt(o, r) : jt;
}
function Ki(n, e) {
  return n.from - e.from || n.to - e.to;
}
function Da(n) {
  let e = n;
  for (let t = 0; t < e.length - 1; t++) {
    let i = e[t];
    if (i.from != i.to)
      for (let r = t + 1; r < e.length; r++) {
        let s = e[r];
        if (s.from == i.from) {
          s.to != i.to && (e == n && (e = n.slice()), e[r] = s.copy(s.from, i.to), Ql(e, r + 1, s.copy(i.to, s.to)));
          continue;
        } else {
          s.from < i.to && (e == n && (e = n.slice()), e[t] = i.copy(i.from, s.from), Ql(e, r, i.copy(s.from, i.to)));
          break;
        }
      }
  }
  return e;
}
function Ql(n, e, t) {
  for (; e < n.length && Ki(t, n[e]) > 0; )
    e++;
  n.splice(e, 0, t);
}
function zo(n) {
  let e = [];
  return n.someProp("decorations", (t) => {
    let i = t(n.state);
    i && i != jt && e.push(i);
  }), n.cursorWrapper && e.push(nt.create(n.state.doc, [n.cursorWrapper.deco])), vi.from(e);
}
const Fm = {
  childList: !0,
  characterData: !0,
  characterDataOldValue: !0,
  attributes: !0,
  attributeOldValue: !0,
  subtree: !0
}, Vm = rn && xi <= 11;
class jm {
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
class Wm {
  constructor(e, t) {
    this.view = e, this.handleDOMChange = t, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new jm(), this.onCharData = null, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver((i) => {
      for (let r = 0; r < i.length; r++)
        this.queue.push(i[r]);
      rn && xi <= 11 && i.some((r) => r.type == "childList" && r.removedNodes.length || r.type == "characterData" && r.oldValue.length > r.target.nodeValue.length) ? this.flushSoon() : Ut && e.composing && i.some((r) => r.type == "childList" && r.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
    }), Vm && (this.onCharData = (i) => {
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
    this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, Fm)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection();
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
    if (ql(this.view)) {
      if (this.suppressingSelectionUpdates)
        return si(this.view);
      if (rn && xi <= 11 && !this.view.state.selection.empty) {
        let e = this.view.domSelectionRange();
        if (e.focusNode && Ji(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset))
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
    for (let s = e.focusNode; s; s = br(s))
      t.add(s);
    for (let s = e.anchorNode; s; s = br(s))
      if (t.has(s)) {
        i = s;
        break;
      }
    let r = i && this.view.docView.nearestDesc(i);
    if (r && r.ignoreMutation({
      type: "selection",
      target: gt(i) ? i.parentNode : i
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
    !this.suppressingSelectionUpdates && ql(e) && (i = e.domSelectionRange(), r = !this.currentSelection.eq(i) && !this.ignoreSelectionChange(i));
    let s = -1, o = -1, a = !1, l = [];
    if (e.editable)
      for (let d = 0; d < t.length; d++) {
        let f = this.registerMutation(t[d], l);
        f && (s = s < 0 ? f.from : Math.min(f.from, s), o = o < 0 ? f.to : Math.max(f.to, o), f.typeOver && (a = !0));
      }
    if (l.some((d) => d.nodeName == "BR") && (e.input.lastKeyCode == 8 || e.input.lastKeyCode == 46 || Lt && (e.composing || e.input.compositionEndedAt > Date.now() - 50) && t.some((d) => d.type == "childList" && d.removedNodes.length))) {
      for (let d of l)
        if (d.nodeName == "BR" && d.parentNode) {
          let f = d.nextSibling;
          for (; f && H(f); ) {
            if (f.contentEditable == "false") {
              d.parentNode.removeChild(d);
              break;
            }
            f = f.firstChild;
          }
        }
    } else if (hn && l.length) {
      let d = l.filter((f) => f.nodeName == "BR");
      if (d.length == 2) {
        let [f, h] = d;
        f.parentNode && f.parentNode.parentNode == h.parentNode ? h.remove() : f.remove();
      } else {
        let { focusNode: f } = this.currentSelection;
        for (let h of d) {
          let p = h.parentNode;
          p && p.nodeName == "LI" && (!f || qm(e, f) != p) && h.remove();
        }
      }
    }
    let c = null;
    s < 0 && r && e.input.lastFocus > Date.now() - 200 && Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 && no(i) && (c = Ca(e)) && c.eq(ge.near(e.state.doc.resolve(0), 1)) ? (e.input.lastFocus = 0, si(e), this.currentSelection.set(i), e.scrollToSelection()) : (s > -1 || r) && (s > -1 && (e.docView.markDirty(s, o), Um(e)), e.input.badSafariComposition && (e.input.badSafariComposition = !1, Hm(e, l)), this.handleDOMChange(s, o, a, l), e.docView && e.docView.dirty ? e.updateState(e.state) : i && !this.currentSelection.eq(i) && si(e), i && this.currentSelection.set(i));
  }
  registerMutation(e, t) {
    if (t.indexOf(e.target) > -1)
      return null;
    let i = this.view.docView.nearestDesc(e.target);
    if (e.type == "attributes" && (i == this.view.docView || e.attributeName == "contenteditable" || // Firefox sometimes fires spurious events for null/empty styles
    e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !i || i.ignoreMutation(e))
      return null;
    if (e.type == "childList") {
      for (let d = 0; d < e.addedNodes.length; d++) {
        let f = e.addedNodes[d];
        t.push(f), gt(f) && (this.lastChangedTextNode = f);
      }
      if (i.contentDOM && i.contentDOM != i.dom && !i.contentDOM.contains(e.target))
        return { from: i.posBefore, to: i.posAfter };
      let r = e.previousSibling, s = e.nextSibling;
      if (rn && xi <= 11 && e.addedNodes.length)
        for (let d = 0; d < e.addedNodes.length; d++) {
          let { previousSibling: f, nextSibling: h } = e.addedNodes[d];
          (!f || Array.prototype.indexOf.call(e.addedNodes, f) < 0) && (r = f), (!h || Array.prototype.indexOf.call(e.addedNodes, h) < 0) && (s = h);
        }
      let o = r && r.parentNode == e.target ? zt(r) + 1 : 0, a = i.localPosFromDOM(e.target, o, -1), l = s && s.parentNode == e.target ? zt(s) : e.target.childNodes.length, c = i.localPosFromDOM(e.target, l, 1);
      return { from: a, to: c };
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
let Zl = /* @__PURE__ */ new WeakMap(), ec = !1;
function Um(n) {
  if (!Zl.has(n) && (Zl.set(n, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(n.dom).whiteSpace) !== -1)) {
    if (n.requiresGeckoHackNode = hn, ec)
      return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), ec = !0;
  }
}
function tc(n, e) {
  let t = e.startContainer, i = e.startOffset, r = e.endContainer, s = e.endOffset, o = n.domAtPos(n.state.selection.anchor);
  return Ji(o.node, o.offset, r, s) && ([t, i, r, s] = [r, s, t, i]), { anchorNode: t, anchorOffset: i, focusNode: r, focusOffset: s };
}
function Km(n, e) {
  if (e.getComposedRanges) {
    let r = e.getComposedRanges(n.root)[0];
    if (r)
      return tc(n, r);
  }
  let t;
  function i(r) {
    r.preventDefault(), r.stopImmediatePropagation(), t = r.getTargetRanges()[0];
  }
  return n.dom.addEventListener("beforeinput", i, !0), document.execCommand("indent"), n.dom.removeEventListener("beforeinput", i, !0), t ? tc(n, t) : null;
}
function qm(n, e) {
  for (let t = e.parentNode; t && t != n.dom; t = t.parentNode) {
    let i = n.docView.nearestDesc(t, !0);
    if (i && i.node.isBlock)
      return t;
  }
  return null;
}
function Hm(n, e) {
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
          if (!l || !H(l) || l.contentEditable == "false" || /^(BR|IMG)$/.test(l.nodeName))
            break;
          a = l;
        }
        a.insertBefore(s, a.firstChild), i == s && n.domSelection().collapse(s, r);
      } else
        s.parentNode.removeChild(s);
    }
}
function Jm(n, e, t, i) {
  let { node: r, fromOffset: s, toOffset: o, from: a, to: l } = n.docView.parseRange(e, t), c = n.domSelectionRange(), d, f = c.anchorNode;
  if (f && $i(n.dom, f) && (d = [{ node: f, offset: c.anchorOffset }], no(c) || d.push({ node: c.focusNode, offset: c.focusOffset })), Lt && n.input.lastKeyCode === 8)
    for (let w = o; w > s; w--) {
      let P = r.childNodes[w - 1], D = P.pmViewDesc;
      if (P.nodeName == "BR" && !D) {
        o = w;
        break;
      }
      if (!D || D.size)
        break;
    }
  let h = n.state.doc, p = n.someProp("domParser") || wi.fromSchema(n.state.schema), m = h.resolve(a), y = null, v = p.parse(r, {
    topNode: m.parent,
    topMatch: m.parent.contentMatchAt(m.index()),
    topOpen: !0,
    from: s,
    to: o,
    preserveWhitespace: m.parent.type.whitespace == "pre" ? "full" : !0,
    findPositions: d,
    ruleFromNode: $m(i),
    context: m
  });
  if (d && d[0].pos != null) {
    let w = d[0].pos, P = d[1] && d[1].pos;
    P == null && (P = w), y = { anchor: w + a, head: P + a };
  }
  return { doc: v, sel: y, from: a, to: l };
}
const $m = (n) => (e) => {
  let t = e.pmViewDesc;
  if (t)
    return t.parseRule(n);
  if (e.nodeName == "BR" && e.parentNode) {
    if (Ut && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
      let i = document.createElement("div");
      return i.appendChild(document.createElement("li")), { skip: i };
    } else if (e.parentNode.lastChild == e || Ut && /^(tr|table)$/i.test(e.parentNode.nodeName))
      return { ignore: !0 };
  } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder"))
    return { ignore: !0 };
  return null;
}, Ym = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function Gm(n, e, t, i, r) {
  let s = n.input.compositionPendingChanges || (n.composing ? n.input.compositionID : 0);
  if (n.input.compositionPendingChanges = 0, e < 0) {
    let J = n.input.lastSelectionTime > Date.now() - 50 ? n.input.lastSelectionOrigin : null, Z = Ca(n, J);
    if (Z && !n.state.selection.eq(Z)) {
      if (Lt && ni && n.input.lastKeyCode === 13 && Date.now() - 100 < n.input.lastKeyCodeTime && bi(n, "Enter"))
        return;
      let q = n.state.tr.setSelection(Z);
      J == "pointer" ? q.setMeta("pointer", !0) : J == "key" && q.scrollIntoView(), s && q.setMeta("composition", s), n.dispatch(q);
    }
    return;
  }
  let o = n.state.doc.resolve(e), a = o.sharedDepth(t);
  e = o.before(a + 1), t = n.state.doc.resolve(t).after(a + 1);
  let l = n.state.selection, c = Jm(n, e, t, r), d = n.state.doc, f = d.slice(c.from, c.to), h, p;
  n.input.lastKeyCode === 8 && Date.now() - 100 < n.input.lastKeyCodeTime ? (h = n.state.selection.to, p = "end") : (h = n.state.selection.from, p = "start"), n.input.lastKeyCode = null;
  let m = eg(f.content, c.doc.content, c.from, h, p);
  if (m && n.input.domChangeCount++, (vr && n.input.lastIOSEnter > Date.now() - 225 || ni) && r.some((J) => H(J) && !Ym.test(J.nodeName)) && (!m || m.endA >= m.endB) && bi(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (!m)
    if (i && l instanceof X && !l.empty && l.$head.sameParent(l.$anchor) && !n.composing && !(c.sel && c.sel.anchor != c.sel.head))
      m = { start: l.from, endA: l.to, endB: l.to };
    else {
      if (c.sel) {
        let J = nc(n, n.state.doc, c.sel);
        if (J && !J.eq(n.state.selection)) {
          let Z = n.state.tr.setSelection(J);
          s && Z.setMeta("composition", s), n.dispatch(Z);
        }
      }
      return;
    }
  n.state.selection.from < n.state.selection.to && m.start == m.endB && n.state.selection instanceof X && (m.start > n.state.selection.from && m.start <= n.state.selection.from + 2 && n.state.selection.from >= c.from ? m.start = n.state.selection.from : m.endA < n.state.selection.to && m.endA >= n.state.selection.to - 2 && n.state.selection.to <= c.to && (m.endB += n.state.selection.to - m.endA, m.endA = n.state.selection.to)), rn && xi <= 11 && m.endB == m.start + 1 && m.endA == m.start && m.start > c.from && c.doc.textBetween(m.start - c.from - 1, m.start - c.from + 1) == "  " && (m.start--, m.endA--, m.endB--);
  let y = c.doc.resolveNoCache(m.start - c.from), v = c.doc.resolveNoCache(m.endB - c.from), w = d.resolve(m.start), P = y.sameParent(v) && y.parent.inlineContent && w.end() >= m.endA;
  if ((vr && n.input.lastIOSEnter > Date.now() - 225 && (!P || r.some((J) => J.nodeName == "DIV" || J.nodeName == "P")) || !P && Zm(c.doc, y.pos, v.pos)) && bi(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (n.state.selection.anchor > m.start && (P ? m.endA > m.start && m.endB == m.start : Qm(d, m.start, m.endA, y, v)) && bi(n, "Backspace")) {
    ni && Lt && n.domObserver.suppressSelectionUpdates();
    return;
  }
  Lt && m.endB == m.start && (n.input.lastChromeDelete = Date.now()), ni && !P && y.start() != v.start() && v.parentOffset == 0 && y.depth == v.depth && c.sel && c.sel.anchor == c.sel.head && c.sel.head == m.endA && (m.endB -= 2, v = c.doc.resolveNoCache(m.endB - c.from), setTimeout(() => bi(n, "Enter"), 20));
  let D = m.start, V = m.endA, se = (J) => {
    let Z = J || n.state.tr.replace(D, V, c.doc.slice(m.start - c.from, m.endB - c.from));
    if (c.sel) {
      let q = nc(n, Z.doc, c.sel);
      q && !(Lt && n.composing && q.empty && (m.start != m.endB || n.input.lastChromeDelete < Date.now() - 100) && (q.head == D || q.head == Z.mapping.map(V) - 1) || rn && q.empty && q.head == D) && Z.setSelection(q);
    }
    return s && Z.setMeta("composition", s), Z.scrollIntoView();
  }, be;
  if (P)
    if (y.pos == v.pos) {
      rn && xi <= 11 && y.parentOffset == 0 && (n.domObserver.suppressSelectionUpdates(), setTimeout(() => si(n), 20));
      let J = se(n.state.tr.delete(D, V)), Z = d.resolve(m.start).marksAcross(d.resolve(m.endA));
      Z && J.ensureMarks(Z), n.dispatch(J);
    } else if (
      // Adding or removing a mark
      m.endA == m.endB && (be = Xm(y.parent.content.cut(y.parentOffset, v.parentOffset), w.parent.content.cut(w.parentOffset, m.endA - w.start())))
    ) {
      let J = se(n.state.tr);
      be.type == "add" ? J.addMark(D, V, be.mark) : J.removeMark(D, V, be.mark), n.dispatch(J);
    } else if (y.parent.child(y.index()).isText && y.index() == v.index() - (v.textOffset ? 0 : 1)) {
      let J = y.parent.textBetween(y.parentOffset, v.parentOffset), Z = () => se(n.state.tr.insertText(J, D, V));
      n.someProp("handleTextInput", (q) => q(n, D, V, J, Z)) || n.dispatch(Z());
    } else
      n.dispatch(se());
  else
    n.dispatch(se());
}
function nc(n, e, t) {
  return Math.max(t.anchor, t.head) > e.content.size ? null : Ma(n, e.resolve(t.anchor), e.resolve(t.head));
}
function Xm(n, e) {
  let t = n.firstChild.marks, i = e.firstChild.marks, r = t, s = i, o, a, l;
  for (let d = 0; d < i.length; d++)
    r = i[d].removeFromSet(r);
  for (let d = 0; d < t.length; d++)
    s = t[d].removeFromSet(s);
  if (r.length == 1 && s.length == 0)
    a = r[0], o = "add", l = (d) => d.mark(a.addToSet(d.marks));
  else if (r.length == 0 && s.length == 1)
    a = s[0], o = "remove", l = (d) => d.mark(a.removeFromSet(d.marks));
  else
    return null;
  let c = [];
  for (let d = 0; d < e.childCount; d++)
    c.push(l(e.child(d)));
  if (E.from(c).eq(n))
    return { mark: a, type: o };
}
function Qm(n, e, t, i, r) {
  if (
    // The content must have shrunk
    t - e <= r.pos - i.pos || // newEnd must point directly at or after the end of the block that newStart points into
    Bo(i, !0, !1) < r.pos
  )
    return !1;
  let s = n.resolve(e);
  if (!i.parent.inlineContent) {
    let a = s.nodeAfter;
    return a != null && t == e + a.nodeSize;
  }
  if (s.parentOffset < s.parent.content.size || !s.parent.isTextblock)
    return !1;
  let o = n.resolve(Bo(s, !0, !0));
  return !o.parent.isTextblock || o.pos > t || Bo(o, !0, !1) < t ? !1 : i.parent.content.cut(i.parentOffset).eq(o.parent.content);
}
function Zm(n, e, t) {
  let i = 0, r = 0;
  return n.nodesBetween(e, t, (s, o) => {
    s.isTextblock && o >= e && o < t ? i++ : (s.isText ? /\S/.test(s.text.slice(Math.max(0, e - o), Math.min(s.nodeSize, t - o))) : s.isLeaf) && r++;
  }), r == 0 && i == 1;
}
function Bo(n, e, t) {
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
function eg(n, e, t, i, r) {
  let s = n.findDiffStart(e, t), o = t + n.size, a = t + e.size;
  if (s == null)
    return null;
  let { a: l, b: c } = n.findDiffEnd(e, o, a);
  if (r == "end") {
    let d = Math.max(0, s - Math.min(l, c));
    i -= l + d - s;
  }
  if (l < s && o < a) {
    let d = i <= s && i >= l ? s - i : 0;
    s -= d, c = s + (c - l), l = s;
  } else if (c < s) {
    let d = i <= s && i >= c ? s - i : 0;
    s -= d, l = s + (l - c), c = s;
  }
  return { start: s, endA: l, endB: c };
}
class lu {
  /**
  Create a view. `place` may be a DOM node that the editor should
  be appended to, a function that will place it into the document,
  or an object whose `mount` property holds the node to use as the
  document container. If it is `null`, the editor will not be
  added to the document.
  */
  constructor(e, t) {
    this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new mm(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = t, this.state = t.state, this.directPlugins = t.plugins || [], this.directPlugins.forEach(ac), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = sc(this), rc(this), this.nodeViews = oc(this), this.docView = Fl(this.state.doc, ic(this), zo(this), this.dom, this), this.domObserver = new Wm(this, (i, r, s, o) => Gm(this, i, r, s, o)), this.domObserver.start(), gm(this), this.updatePluginViews();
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
    e.handleDOMEvents != this._props.handleDOMEvents && aa(this);
    let t = this._props;
    this._props = e, e.plugins && (e.plugins.forEach(ac), this.directPlugins = e.plugins), this.updateStateInner(e.state, t);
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
    e.storedMarks && this.composing && (tu(this), o = !0), this.state = e;
    let a = r.plugins != e.plugins || this._props.plugins != t.plugins;
    if (a || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
      let p = oc(this);
      ng(p, this.nodeViews) && (this.nodeViews = p, s = !0);
    }
    (a || t.handleDOMEvents != this._props.handleDOMEvents) && aa(this), this.editable = sc(this), rc(this);
    let l = zo(this), c = ic(this), d = r.plugins != e.plugins && !r.doc.eq(e.doc) ? "reset" : e.scrollToSelection > r.scrollToSelection ? "to selection" : "preserve", f = s || !this.docView.matchesNode(e.doc, c, l);
    (f || !e.selection.eq(r.selection)) && (o = !0);
    let h = d == "preserve" && o && this.dom.style.overflowAnchor == null && Ap(this);
    if (o) {
      this.domObserver.stop();
      let p = f && (rn || Lt) && !this.composing && !r.selection.empty && !e.selection.empty && tg(r.selection, e.selection);
      if (f) {
        let y = Lt ? this.trackWrites = this.domSelectionRange().focusNode : null;
        this.composing && (this.input.compositionNode = Dm(this)), (s || !this.docView.update(e.doc, c, l, this)) && (this.docView.updateOuterDeco(c), this.docView.destroy(), this.docView = Fl(e.doc, c, l, this.dom, this)), y && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (p = !0);
      }
      let m = this.input.mouseDown;
      p || !(m && this.domObserver.currentSelection.eq(this.domSelectionRange()) && em(this) && m.delaySelUpdate()) ? si(this, p) : (jd(this, e.selection), this.domObserver.setCurSelection()), this.domObserver.start();
    }
    this.updatePluginViews(r), !((i = this.dragging) === null || i === void 0) && i.node && !r.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, r), d == "reset" ? this.dom.scrollTop = 0 : d == "to selection" ? this.scrollToSelection() : h && Dp(h);
  }
  /**
  @internal
  */
  scrollToSelection() {
    let e = this.domSelectionRange().focusNode;
    if (!(!e || !$i(this.dom, e))) {
      if (!this.someProp("handleScrollToSelection", (t) => t(this))) if (this.state.selection instanceof G) {
        let t = this.docView.domAfterPos(this.state.selection.from);
        H(t) && Rl(this, t.getBoundingClientRect(), e);
      } else
        Rl(this, this.coordsAtPos(this.state.selection.head, 1), e);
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
    this.dragging = new iu(e.slice, e.move, r < 0 ? void 0 : G.create(this.state.doc, r));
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
    if (rn) {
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
    this.domObserver.stop(), this.editable && Ip(this.dom), si(this), this.domObserver.start();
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
    return Bp(this, e);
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
    return _d(this, e, t);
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
    return Wp(this, t || this.state, e);
  }
  /**
  Run the editor's paste logic with the given HTML string. The
  `event`, if given, will be passed to the
  [`handlePaste`](https://prosemirror.net/docs/ref/#view.EditorProps.handlePaste) hook.
  */
  pasteHTML(e, t) {
    return Qr(this, "", e, !1, t || new ClipboardEvent("paste"));
  }
  /**
  Run the editor's paste logic with the given plain-text input.
  */
  pasteText(e, t) {
    return Qr(this, e, null, !0, t || new ClipboardEvent("paste"));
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
    return Ea(this, e);
  }
  /**
  Removes the editor from the DOM and destroys all [node
  views](https://prosemirror.net/docs/ref/#view.NodeView).
  */
  destroy() {
    this.docView && (ym(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], zo(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, vp());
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
    return vm(this, e);
  }
  /**
  @internal
  */
  domSelectionRange() {
    let e = this.dom.isConnected !== !1 && this.domSelection();
    return e ? Ut && this.root.nodeType === 11 && Mp(this.dom.ownerDocument) == this.dom && Km(this, e) || e : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 };
  }
  /**
  @internal
  */
  domSelection() {
    return this.root.getSelection();
  }
}
lu.prototype.dispatch = function(n) {
  let e = this._props.dispatchTransaction;
  e ? e.call(this, n) : this.updateState(this.state.apply(n));
};
function ic(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return e.class = "ProseMirror", e.contenteditable = String(n.editable), n.someProp("attributes", (t) => {
    if (typeof t == "function" && (t = t(n.state)), t)
      for (let i in t)
        i == "class" ? e.class += " " + t[i] : i == "style" ? e.style = (e.style ? e.style + ";" : "") + t[i] : !e[i] && i != "contenteditable" && i != "nodeName" && (e[i] = String(t[i]));
  }), e.translate || (e.translate = "no"), [Dn.node(0, n.state.doc.content.size, e)];
}
function rc(n) {
  if (n.markCursor) {
    let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), n.cursorWrapper = { dom: e, deco: Dn.widget(n.state.selection.from, e, { raw: !0, marks: n.markCursor }) };
  } else
    n.cursorWrapper = null;
}
function sc(n) {
  return !n.someProp("editable", (e) => e(n.state) === !1);
}
function tg(n, e) {
  let t = Math.min(n.$anchor.sharedDepth(n.head), e.$anchor.sharedDepth(e.head));
  return n.$anchor.start(t) != e.$anchor.start(t);
}
function oc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  function t(i) {
    for (let r in i)
      Object.prototype.hasOwnProperty.call(e, r) || (e[r] = i[r]);
  }
  return n.someProp("nodeViews", t), n.someProp("markViews", t), e;
}
function ng(n, e) {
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
function ac(n) {
  if (n.spec.state || n.spec.filterTransaction || n.spec.appendTransaction)
    throw new RangeError("Plugins passed directly to the view must not have a state component");
}
var Ei = {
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
}, Hs = {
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
}, ig = typeof navigator < "u" && /Mac/.test(navigator.platform), rg = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var Bt = 0; Bt < 10; Bt++) Ei[48 + Bt] = Ei[96 + Bt] = String(Bt);
for (var Bt = 1; Bt <= 24; Bt++) Ei[Bt + 111] = "F" + Bt;
for (var Bt = 65; Bt <= 90; Bt++)
  Ei[Bt] = String.fromCharCode(Bt + 32), Hs[Bt] = String.fromCharCode(Bt);
for (var Lo in Ei) Hs.hasOwnProperty(Lo) || (Hs[Lo] = Ei[Lo]);
function sg(n) {
  var e = ig && n.metaKey && n.shiftKey && !n.ctrlKey && !n.altKey || rg && n.shiftKey && n.key && n.key.length == 1 || n.key == "Unidentified", t = !e && n.key || (n.shiftKey ? Hs : Ei)[n.keyCode] || n.key || "Unidentified";
  return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
}
const og = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), ag = typeof navigator < "u" && /Win/.test(navigator.platform);
function lg(n) {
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
      og ? o = !0 : r = !0;
    else
      throw new Error("Unrecognized modifier name: " + l);
  }
  return i && (t = "Alt-" + t), r && (t = "Ctrl-" + t), o && (t = "Meta-" + t), s && (t = "Shift-" + t), t;
}
function cg(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n)
    e[lg(t)] = n[t];
  return e;
}
function Fo(n, e, t = !0) {
  return e.altKey && (n = "Alt-" + n), e.ctrlKey && (n = "Ctrl-" + n), e.metaKey && (n = "Meta-" + n), t && e.shiftKey && (n = "Shift-" + n), n;
}
function dg(n) {
  return new pn({ props: { handleKeyDown: ug(n) } });
}
function ug(n) {
  let e = cg(n);
  return function(t, i) {
    let r = sg(i), s, o = e[Fo(r, i)];
    if (o && o(t.state, t.dispatch, t))
      return !0;
    if (r.length == 1 && r != " ") {
      if (i.shiftKey) {
        let a = e[Fo(r, i, !1)];
        if (a && a(t.state, t.dispatch, t))
          return !0;
      }
      if ((i.altKey || i.metaKey || i.ctrlKey) && // Ctrl-Alt may be used for AltGr on Windows
      !(ag && i.ctrlKey && i.altKey) && (s = Ei[i.keyCode]) && s != r) {
        let a = e[Fo(s, i)];
        if (a && a(t.state, t.dispatch, t))
          return !0;
      }
    }
    return !1;
  };
}
var Js = 200, Et = function() {
};
Et.prototype.append = function(e) {
  return e.length ? (e = Et.from(e), !this.length && e || e.length < Js && this.leafAppend(e) || this.length < Js && e.leafPrepend(this) || this.appendInner(e)) : this;
};
Et.prototype.prepend = function(e) {
  return e.length ? Et.from(e).append(this) : this;
};
Et.prototype.appendInner = function(e) {
  return new fg(this, e);
};
Et.prototype.slice = function(e, t) {
  return e === void 0 && (e = 0), t === void 0 && (t = this.length), e >= t ? Et.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, t));
};
Et.prototype.get = function(e) {
  if (!(e < 0 || e >= this.length))
    return this.getInner(e);
};
Et.prototype.forEach = function(e, t, i) {
  t === void 0 && (t = 0), i === void 0 && (i = this.length), t <= i ? this.forEachInner(e, t, i, 0) : this.forEachInvertedInner(e, t, i, 0);
};
Et.prototype.map = function(e, t, i) {
  t === void 0 && (t = 0), i === void 0 && (i = this.length);
  var r = [];
  return this.forEach(function(s, o) {
    return r.push(e(s, o));
  }, t, i), r;
};
Et.from = function(e) {
  return e instanceof Et ? e : e && e.length ? new cu(e) : Et.empty;
};
var cu = /* @__PURE__ */ (function(n) {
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
    if (this.length + r.length <= Js)
      return new e(this.values.concat(r.flatten()));
  }, e.prototype.leafPrepend = function(r) {
    if (this.length + r.length <= Js)
      return new e(r.flatten().concat(this.values));
  }, t.length.get = function() {
    return this.values.length;
  }, t.depth.get = function() {
    return 0;
  }, Object.defineProperties(e.prototype, t), e;
})(Et);
Et.empty = new cu([]);
var fg = /* @__PURE__ */ (function(n) {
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
})(Et);
const hg = 500;
class An {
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
    let o = e.tr, a, l, c = [], d = [];
    return this.items.forEach((f, h) => {
      if (!f.step) {
        r || (r = this.remapping(i, h + 1), s = r.maps.length), s--, d.push(f);
        return;
      }
      if (r) {
        d.push(new Vn(f.map));
        let p = f.step.map(r.slice(s)), m;
        p && o.maybeStep(p).doc && (m = o.mapping.maps[o.mapping.maps.length - 1], c.push(new Vn(m, void 0, void 0, c.length + d.length))), s--, m && r.appendMap(m, s);
      } else
        o.maybeStep(f.step);
      if (f.selection)
        return a = r ? f.selection.map(r.slice(s)) : f.selection, l = new An(this.items.slice(0, i).append(d.reverse().concat(c)), this.eventCount - 1), !1;
    }, this.items.length, 0), { remaining: l, transform: o, selection: a };
  }
  // Create a new branch with the given transform added.
  addTransform(e, t, i, r) {
    let s = [], o = this.eventCount, a = this.items, l = !r && a.length ? a.get(a.length - 1) : null;
    for (let d = 0; d < e.steps.length; d++) {
      let f = e.steps[d].invert(e.docs[d]), h = new Vn(e.mapping.maps[d], f, t), p;
      (p = l && l.merge(h)) && (h = p, d ? s.pop() : a = a.slice(0, a.length - 1)), s.push(h), t && (o++, t = void 0), r || (l = h);
    }
    let c = o - i.depth;
    return c > mg && (a = pg(a, c), o -= c), new An(a.append(s), o);
  }
  remapping(e, t) {
    let i = new Yr();
    return this.items.forEach((r, s) => {
      let o = r.mirrorOffset != null && s - r.mirrorOffset >= e ? i.maps.length - r.mirrorOffset : void 0;
      i.appendMap(r.map, o);
    }, e, t), i;
  }
  addMaps(e) {
    return this.eventCount == 0 ? this : new An(this.items.append(e.map((t) => new Vn(t))), this.eventCount);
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
        let y = e.steps[p].invert(e.docs[p]), v = h.selection && h.selection.map(s.slice(l + 1, p));
        v && a++, i.push(new Vn(m, y, v));
      } else
        i.push(new Vn(m));
    }, r);
    let c = [];
    for (let h = t; h < o; h++)
      c.push(new Vn(s.maps[h]));
    let d = this.items.slice(0, r).append(c).append(i), f = new An(d, a);
    return f.emptyItemCount() > hg && (f = f.compress(this.items.length - i.length)), f;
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
        let l = o.step.map(t.slice(i)), c = l && l.getMap();
        if (i--, c && t.appendMap(c, i), l) {
          let d = o.selection && o.selection.map(t.slice(i));
          d && s++;
          let f = new Vn(c.invert(), l, d), h, p = r.length - 1;
          (h = r.length && r[p].merge(f)) ? r[p] = h : r.push(f);
        }
      } else o.map && i--;
    }, this.items.length, 0), new An(Et.from(r.reverse()), s);
  }
}
An.empty = new An(Et.empty, 0);
function pg(n, e) {
  let t;
  return n.forEach((i, r) => {
    if (i.selection && e-- == 0)
      return t = r, !1;
  }), n.slice(t);
}
class Vn {
  constructor(e, t, i, r) {
    this.map = e, this.step = t, this.selection = i, this.mirrorOffset = r;
  }
  merge(e) {
    if (this.step && e.step && !e.selection) {
      let t = e.step.merge(this.step);
      if (t)
        return new Vn(t.getMap().invert(), t, this.selection);
    }
  }
}
class yi {
  constructor(e, t, i, r, s) {
    this.done = e, this.undone = t, this.prevRanges = i, this.prevTime = r, this.prevComposition = s;
  }
}
const mg = 20;
function gg(n, e, t, i) {
  let r = t.getMeta(Kn), s;
  if (r)
    return r.historyState;
  t.getMeta(du) && (n = new yi(n.done, n.undone, null, 0, -1));
  let o = t.getMeta("appendedTransaction");
  if (t.steps.length == 0)
    return n;
  if (o && o.getMeta(Kn))
    return o.getMeta(Kn).redo ? new yi(n.done.addTransform(t, void 0, i, Is(e)), n.undone, lc(t.mapping.maps), n.prevTime, n.prevComposition) : new yi(n.done, n.undone.addTransform(t, void 0, i, Is(e)), null, n.prevTime, n.prevComposition);
  if (t.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) {
    let a = t.getMeta("composition"), l = n.prevTime == 0 || !o && n.prevComposition != a && (n.prevTime < (t.time || 0) - i.newGroupDelay || !yg(t, n.prevRanges)), c = o ? Vo(n.prevRanges, t.mapping) : lc(t.mapping.maps);
    return new yi(n.done.addTransform(t, l ? e.selection.getBookmark() : void 0, i, Is(e)), An.empty, c, t.time, a ?? n.prevComposition);
  } else return (s = t.getMeta("rebased")) ? new yi(n.done.rebased(t, s), n.undone.rebased(t, s), Vo(n.prevRanges, t.mapping), n.prevTime, n.prevComposition) : new yi(n.done.addMaps(t.mapping.maps), n.undone.addMaps(t.mapping.maps), Vo(n.prevRanges, t.mapping), n.prevTime, n.prevComposition);
}
function yg(n, e) {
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
function lc(n) {
  let e = [];
  for (let t = n.length - 1; t >= 0 && e.length == 0; t--)
    n[t].forEach((i, r, s, o) => e.push(s, o));
  return e;
}
function Vo(n, e) {
  if (!n)
    return null;
  let t = [];
  for (let i = 0; i < n.length; i += 2) {
    let r = e.map(n[i], 1), s = e.map(n[i + 1], -1);
    r <= s && t.push(r, s);
  }
  return t;
}
function bg(n, e, t) {
  let i = Is(e), r = Kn.get(e).spec.config, s = (t ? n.undone : n.done).popEvent(e, i);
  if (!s)
    return null;
  let o = s.selection.resolve(s.transform.doc), a = (t ? n.done : n.undone).addTransform(s.transform, e.selection.getBookmark(), r, i), l = new yi(t ? a : s.remaining, t ? s.remaining : a, null, 0, -1);
  return s.transform.setSelection(o).setMeta(Kn, { redo: t, historyState: l });
}
let jo = !1, cc = null;
function Is(n) {
  let e = n.plugins;
  if (cc != e) {
    jo = !1, cc = e;
    for (let t = 0; t < e.length; t++)
      if (e[t].spec.historyPreserveItems) {
        jo = !0;
        break;
      }
  }
  return jo;
}
function Oi(n) {
  return n.setMeta(du, !0);
}
const Kn = new _n("history"), du = new _n("closeHistory");
function gk(n = {}) {
  return n = {
    depth: n.depth || 100,
    newGroupDelay: n.newGroupDelay || 500
  }, new pn({
    key: Kn,
    state: {
      init() {
        return new yi(An.empty, An.empty, null, 0, -1);
      },
      apply(e, t, i) {
        return gg(t, i, e, n);
      }
    },
    config: n,
    props: {
      handleDOMEvents: {
        beforeinput(e, t) {
          let i = t.inputType, r = i == "historyUndo" ? vg : i == "historyRedo" ? kg : null;
          return !r || !e.editable ? !1 : (t.preventDefault(), r(e.state, e.dispatch));
        }
      }
    }
  });
}
function uu(n, e) {
  return (t, i) => {
    let r = Kn.getState(t);
    if (!r || (n ? r.undone : r.done).eventCount == 0)
      return !1;
    if (i) {
      let s = bg(r, t, n);
      s && i(e ? s.scrollIntoView() : s);
    }
    return !0;
  };
}
const vg = uu(!1, !0), kg = uu(!0, !0);
function yk(n) {
  let e = Kn.getState(n);
  return e ? e.done.eventCount : 0;
}
function bk(n) {
  let e = Kn.getState(n);
  return e ? e.undone.eventCount : 0;
}
function vk(n) {
  return n.getMeta(Kn) != null;
}
function so(n) {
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
var mr = class fu {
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
    return Object.fromEntries(Object.entries(e).map(([a, l]) => [a, (...d) => {
      const f = l(...d)(o);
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
    const { rawCommands: i, editor: r, state: s } = this, { view: o } = r, a = [], l = !!e, c = e || s.tr, d = () => (!l && t && !c.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(c), a.every((h) => h === !0)), f = {
      ...Object.fromEntries(Object.entries(i).map(([h, p]) => [h, (...y) => {
        const v = this.buildProps(c, t), w = p(...y)(v);
        return a.push(w), f;
      }])),
      run: d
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
      ...Object.fromEntries(Object.entries(t).map(([a, l]) => [a, (...c) => l(...c)({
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
    const e = fu.createFakeChain();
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
      state: so({
        state: s,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(i).map(([l, c]) => [l, (...d) => c(...d)(a)]));
      }
    };
    return a;
  }
};
const wg = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), xg = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Sg = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: i } = e, { ranges: r } = i;
  return t && r.forEach(({ $from: s, $to: o }) => {
    n.doc.nodesBetween(s.pos, o.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: d } = e, f = c.resolve(d.map(l)), h = c.resolve(d.map(l + a.nodeSize)), p = f.blockRange(h);
      if (!p) return;
      const m = Mr(p);
      if (a.type.isTextblock) {
        const { defaultType: y } = f.parent.contentMatchAt(f.index());
        e.setNodeMarkup(p.start, y);
      }
      (m || m === 0) && e.lift(p, m);
    });
  }), !0;
}, Cg = (n) => (e) => n(e), Mg = () => ({ state: n, dispatch: e }) => xd(n, e), Eg = (n, e) => ({ editor: t, tr: i }) => {
  const { state: r } = t, s = r.doc.slice(n.from, n.to);
  i.deleteRange(n.from, n.to);
  const o = i.mapping.map(e);
  return i.insert(o, s.content), i.setSelection(new X(i.doc.resolve(Math.max(o - 1, 0)))), !0;
}, Ng = () => ({ tr: n, dispatch: e }) => {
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
function Nt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Tg = (n) => ({ tr: e, state: t, dispatch: i }) => {
  const r = Nt(n, t.schema), s = e.selection.$anchor;
  for (let o = s.depth; o > 0; o -= 1) if (s.node(o).type === r) {
    if (i) {
      const a = s.before(o), l = s.after(o);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Og = (n) => ({ tr: e, dispatch: t }) => {
  const { from: i, to: r } = n;
  return t && e.delete(i, r), !0;
}, Ag = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, dc = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const i = e.nodes[n.parent.type.name].spec;
  return Ag(i) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Dg = (n, e, t) => ({
  from: dc(n, t, "left"),
  to: dc(e, t, "right")
}), Ig = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: i } = n.selection, r = n.selection instanceof X ? n.selection.$from.marksAcross(n.selection.$to) : null, s = t.steps.length;
    i.forEach((o) => {
      const a = t.mapping.slice(s), l = t.doc.resolve(a.map(o.$from.pos)), c = t.doc.resolve(a.map(o.$to.pos)), { from: d, to: f } = Dg(l, c, n.schema);
      t.deleteRange(d, f);
    }), t.selection.empty || t.setSelection(X.near(t.doc.resolve(t.selection.from))), r && t.ensureMarks(r), t.scrollIntoView(), e(t);
  }
  return !0;
}, _g = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Rg = () => ({ state: n, dispatch: e }) => rp(n, e);
function Ia(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function $s(n, e, t = { strict: !0 }) {
  const i = Object.keys(e);
  return i.length ? i.every((r) => t.strict ? e[r] === n[r] : Ia(e[r]) ? e[r].test(n[r]) : e[r] === n[r]) : !0;
}
function hu(n, e, t = {}) {
  return n.find((i) => i.type === e && $s(Object.fromEntries(Object.keys(t).map((r) => [r, i.attrs[r]])), t));
}
function uc(n, e, t = {}) {
  return !!hu(n, e, t);
}
function _a(n, e, t) {
  if (!n || !e) return;
  let i = n.parent.childAfter(n.parentOffset);
  if ((!i.node || !i.node.marks.some((l) => l.type === e)) && (i = n.parent.childBefore(n.parentOffset)), !i.node || !i.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = i.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!hu([...i.node.marks], e, t)) return;
  let r = i.index, s = n.start() + i.offset, o = r + 1, a = s + i.node.nodeSize;
  for (; r > 0 && uc([...n.parent.child(r - 1).marks], e, t); )
    r -= 1, s -= n.parent.child(r).nodeSize;
  for (; o < n.parent.childCount && uc([...n.parent.child(o).marks], e, t); )
    a += n.parent.child(o).nodeSize, o += 1;
  return {
    from: s,
    to: a
  };
}
function oi(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Pg = (n, e) => ({ tr: t, state: i, dispatch: r }) => {
  const s = oi(n, i.schema), { doc: o, selection: a } = t, { $from: l, from: c, to: d } = a;
  if (r) {
    const f = _a(l, s, e);
    if (f && f.from <= c && f.to >= d) {
      const h = X.create(o, f.from, f.to);
      t.setSelection(h);
    }
  }
  return !0;
}, zg = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let i = 0; i < t.length; i += 1) if (t[i](e)) return !0;
  return !1;
};
function pu(n) {
  return n instanceof X;
}
function Li(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function ca(n, e = null) {
  if (!e) return null;
  const t = ge.atStart(n), i = ge.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return i;
  const r = t.from, s = i.to;
  return e === "all" ? X.create(n, Li(0, r, s), Li(n.content.size, r, s)) : X.create(n, Li(e, r, s), Li(e, r, s));
}
function fc() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Ys() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Bg() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Lg = (n = null, e = {}) => ({ editor: t, view: i, tr: r, dispatch: s }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const o = () => {
    (Ys() || fc()) && i.dom.focus(), Bg() && !Ys() && !fc() && i.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (i.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (i.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (s && n === null && !pu(t.state.selection))
    return o(), !0;
  const a = ca(r.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return s && (l || r.setSelection(a), l && r.storedMarks && r.setStoredMarks(r.storedMarks), o()), !0;
}, Fg = (n, e) => (t) => n.every((i, r) => e(i, {
  ...t,
  index: r
})), Vg = (n, e) => ({ tr: t, commands: i }) => i.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), mu = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const i = e[t];
    i.nodeType === 3 && i.nodeValue && /^(\n\s\s|\n)$/.test(i.nodeValue) ? n.removeChild(i) : i.nodeType === 1 && mu(i);
  }
  return n;
};
function xs(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return mu(t);
}
function gu(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function kr(n, e, t) {
  if (gu(n)) return n;
  const i = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const r = typeof n == "string";
  if (i) try {
    if (Array.isArray(n) && n.length > 0) return E.fromArray(n.map((o) => e.nodeFromJSON(o)));
    const s = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && s.check(), s;
  } catch (s) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: s });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", s), kr("", e, t);
  }
  if (r) {
    if (t.errorOnInvalidContent) {
      let o = !1, a = "";
      const l = new Os({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
          content: "inline*",
          group: "block",
          parseDOM: [{
            tag: "*",
            getAttrs: (c) => (o = !0, a = typeof c == "string" ? c : c.outerHTML, null)
          }]
        } })
      });
      if (t.slice ? wi.fromSchema(l).parseSlice(xs(n), t.parseOptions) : wi.fromSchema(l).parse(xs(n), t.parseOptions), t.errorOnInvalidContent && o) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const s = wi.fromSchema(e);
    return t.slice ? s.parseSlice(xs(n), t.parseOptions).content : s.parse(xs(n), t.parseOptions);
  }
  return kr("", e, t);
}
function yu(n) {
  return !("type" in n);
}
function bu(n, e, t) {
  const i = n.steps.length - 1;
  if (i < e) return;
  const r = n.steps[i];
  if (!(r instanceof dt || r instanceof Mt)) return;
  const s = n.mapping.maps[i];
  let o = 0;
  s.forEach((a, l, c, d) => {
    o === 0 && (o = d);
  }), n.setSelection(ge.near(n.doc.resolve(o), t));
}
const jg = (n, e, t) => ({ tr: i, dispatch: r, editor: s }) => {
  if (r) {
    t = {
      parseOptions: s.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let a;
    const l = (v) => {
      s.emit("contentError", {
        editor: s,
        error: v,
        disableCollaboration: () => {
          "collaboration" in s.storage && typeof s.storage.collaboration == "object" && s.storage.collaboration && (s.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !s.options.enableContentCheck && s.options.emitContentError) try {
      kr(e, s.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      l(v);
    }
    try {
      var o;
      a = kr(e, s.schema, {
        parseOptions: c,
        errorOnInvalidContent: (o = t.errorOnInvalidContent) !== null && o !== void 0 ? o : s.options.enableContentCheck
      });
    } catch (v) {
      return l(v), !1;
    }
    let { from: d, to: f } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, h = !0, p = !0;
    const m = yu(a) ? a.content : [a];
    if (m.forEach((v) => {
      v.check(), h = h ? v.isText && v.marks.length === 0 : !1, p = p ? v.isBlock : !1;
    }), d === f && p) {
      const { parent: v } = i.doc.resolve(d);
      v.isTextblock && !v.type.spec.code && !v.childCount && (d -= 1, f += 1);
    }
    let y;
    if (h)
      Array.isArray(e) ? y = e.map((v) => v.text || "").join("") : gu(e) ? y = m.map((v) => {
        var w;
        return (w = v.text) !== null && w !== void 0 ? w : "";
      }).join("") : typeof e == "object" && e && e.text ? y = e.text : y = e, i.insertText(y, d, f);
    else {
      y = E.from(m);
      const v = i.doc.resolve(d), w = v.node(), P = v.parentOffset === 0, D = w.isText || w.isTextblock, V = w.content.size > 0;
      P && D && V && p && (d = Math.max(0, d - 1)), i.replaceWith(d, f, m);
    }
    t.updateSelection && bu(i, i.steps.length - 1, -1), t.applyInputRules && i.setMeta("applyInputRules", {
      from: d,
      text: y
    }), t.applyPasteRules && i.setMeta("applyPasteRules", {
      from: d,
      text: y
    });
  }
  return !0;
};
function vu(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Wg = (n = {}) => ({ tr: e, dispatch: t, editor: i }) => {
  const { pos: r, attrs: s, content: o, updateSelection: a = !0 } = n;
  let l;
  typeof r == "number" ? l = e.doc.resolve(r) : r ? l = r : l = e.selection.$from;
  const c = vu(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const d = Object.keys(c.spec.attrs || {}), f = s ? Object.fromEntries(Object.entries(s).filter(([p]) => d.includes(p))) : {};
  let h;
  if (o) {
    const p = kr(o, i.schema);
    h = c.createAndFill(f, p);
  } else h = c.createAndFill(f);
  return h ? (t && (e.insert(l.pos, h), a && bu(e, e.steps.length - 1, -1)), !0) : !1;
}, Ug = () => ({ state: n, dispatch: e }) => tp(n, e), Kg = () => ({ state: n, dispatch: e }) => np(n, e), qg = () => ({ state: n, dispatch: e }) => md(n, e), Hg = () => ({ state: n, dispatch: e }) => vd(n, e), ku = (n, e) => {
  const t = n.resolve(e), i = t.nodeBefore, r = t.nodeAfter;
  return !i || !r ? !1 : !i.type.spec.isolating && !r.type.spec.isolating;
}, Jg = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const i = Zs(n.doc, n.selection.$from.pos, -1);
    return i == null || !ku(n.doc, i) ? !1 : (t.join(i, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, $g = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const i = Zs(n.doc, n.selection.$from.pos, 1);
    return i == null || !ku(n.doc, i) ? !1 : (t.join(i, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Yg = () => ({ state: n, dispatch: e }) => Zh(n, e), Gg = () => ({ state: n, dispatch: e }) => ep(n, e);
function wu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Xg(n) {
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
      Ys() || wu() ? o = !0 : r = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return i && (t = `Alt-${t}`), r && (t = `Ctrl-${t}`), o && (t = `Meta-${t}`), s && (t = `Shift-${t}`), t;
}
const Qg = (n) => ({ editor: e, view: t, tr: i, dispatch: r }) => {
  const s = Xg(n).split(/-(?!$)/), o = s.find((c) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(c)), a = new KeyboardEvent("keydown", {
    key: o === "Space" ? " " : o,
    altKey: s.includes("Alt"),
    ctrlKey: s.includes("Ctrl"),
    metaKey: s.includes("Meta"),
    shiftKey: s.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), l = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (c) => c(t, a));
  });
  return l == null || l.steps.forEach((c) => {
    const d = c.map(i.mapping);
    d && r && i.maybeStep(d);
  }), !0;
};
function es(n, e, t = {}) {
  const { from: i, to: r, empty: s } = n.selection, o = e ? Nt(e, n.schema) : null, a = [];
  n.doc.nodesBetween(i, r, (d, f) => {
    if (d.isText) return;
    const h = Math.max(i, f), p = Math.min(r, f + d.nodeSize);
    a.push({
      node: d,
      from: h,
      to: p
    });
  });
  const l = r - i, c = a.filter((d) => o ? o.name === d.node.type.name : !0).filter((d) => $s(d.node.attrs, t, { strict: !1 }));
  return s ? !!c.length : c.reduce((d, f) => d + f.to - f.from, 0) >= l;
}
const Zg = (n, e = {}) => ({ state: t, dispatch: i }) => es(t, Nt(n, t.schema), e) ? ip(t, i) : !1, ey = () => ({ state: n, dispatch: e }) => Sd(n, e), ty = (n) => ({ state: e, dispatch: t }) => {
  const i = Nt(n, e.schema);
  return mp(i)(e, t);
}, ny = () => ({ state: n, dispatch: e }) => wd(n, e);
function oo(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function hc(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((i, r) => (t.includes(r) || (i[r] = n[r]), i), {});
}
const iy = (n, e) => ({ tr: t, state: i, dispatch: r }) => {
  let s = null, o = null;
  const a = oo(typeof n == "string" ? n : n.name, i.schema);
  if (!a) return !1;
  a === "node" && (s = Nt(n, i.schema)), a === "mark" && (o = oi(n, i.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    i.doc.nodesBetween(c.$from.pos, c.$to.pos, (d, f) => {
      s && s === d.type && (l = !0, r && t.setNodeMarkup(f, void 0, hc(d.attrs, e))), o && d.marks.length && d.marks.forEach((h) => {
        o === h.type && (l = !0, r && t.addMark(f, f + d.nodeSize, o.create(hc(h.attrs, e))));
      });
    });
  }), l;
}, ry = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), sy = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new fn(n.doc);
    n.setSelection(t);
  }
  return !0;
}, oy = () => ({ state: n, dispatch: e }) => yd(n, e), ay = () => ({ state: n, dispatch: e }) => kd(n, e), ly = () => ({ state: n, dispatch: e }) => ap(n, e), cy = () => ({ state: n, dispatch: e }) => dp(n, e), dy = () => ({ state: n, dispatch: e }) => cp(n, e);
function da(n, e, t = {}, i = {}) {
  return kr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: i.errorOnInvalidContent
  });
}
const uy = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: i = {} } = {}) => ({ editor: r, tr: s, dispatch: o, commands: a }) => {
  const { doc: l } = s;
  if (i.preserveWhitespace !== "full") {
    const c = da(n, r.schema, i, { errorOnInvalidContent: e ?? r.options.enableContentCheck });
    if (o) {
      const d = yu(c) ? c.content : [c];
      s.replaceWith(0, l.content.size, d).setMeta("preventUpdate", !t);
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
function xu(n, e) {
  const t = oi(e, n.schema), { from: i, to: r, empty: s } = n.selection, o = [];
  s ? (n.storedMarks && o.push(...n.storedMarks), o.push(...n.selection.$head.marks())) : n.doc.nodesBetween(i, r, (l) => {
    o.push(...l.marks);
  });
  const a = o.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function fy(n, e) {
  const t = new cd(n);
  return e.forEach((i) => {
    i.steps.forEach((r) => {
      t.step(r);
    });
  }), t;
}
function kk(n, e, t) {
  const i = [];
  return n.nodesBetween(e.from, e.to, (r, s) => {
    t(r) && i.push({
      node: r,
      pos: s
    });
  }), i;
}
function hy(n, e) {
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
function ao(n) {
  return (e) => hy(e.$from, n);
}
function j(n, e, t) {
  return n.config[e] === void 0 && n.parent ? j(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? j(n.parent, e, t) : null
  }) : n.config[e];
}
function Ra(n) {
  return n.map((e) => {
    const t = j(e, "addExtensions", {
      name: e.name,
      options: e.options,
      storage: e.storage
    });
    return t ? [e, ...Ra(t())] : e;
  }).flat(10);
}
function Pa(n, e) {
  const t = Gi.fromSchema(e).serializeFragment(n), i = document.implementation.createHTMLDocument().createElement("div");
  return i.appendChild(t), i.innerHTML;
}
function Su(n, e) {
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
      const c = (l = t.get(r.name)) === null || l === void 0 ? void 0 : l.get(o), d = Object.hasOwn(a, "default");
      return {
        type: r.name,
        name: o,
        attribute: {
          rendered: !0,
          renderHTML: null,
          parseHTML: null,
          keepOnSplit: !0,
          ...c == null ? void 0 : c.attribute,
          default: a.default,
          isRequired: !d,
          validate: a.validate
        }
      };
    });
  });
}
const py = {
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
}, my = {
  inclusive: "boolean",
  excludes: "string",
  group: "string",
  spanning: "boolean",
  code: "boolean"
};
function gy(n, e, t) {
  return Object.fromEntries(Object.entries(e).flatMap(([i, r]) => {
    const s = n[i];
    if (s === void 0) return [];
    if (!(typeof r == "string" ? typeof s === r : typeof s == "string" && r.includes(s))) throw new RangeError(`Invalid schemaSpec field '${t}.${i}'`);
    return [[i, s]];
  }));
}
function pc(n, e, t, i) {
  return {
    ...Object.fromEntries(Object.entries(e).filter(([r]) => r !== "attrs" && !Object.hasOwn(i, r))),
    ...gy(t, i, n),
    attrs: t.attrs
  };
}
function mc(n, e, t) {
  for (const i of Object.keys(e)) if (!Object.hasOwn(n, i)) throw new RangeError(`schemaSpec requires a local ${t} extension named '${i}'`);
  for (const i of Object.keys(n)) if (!Object.hasOwn(e, i)) throw new RangeError(`Local ${t} extension '${i}' is not in schemaSpec`);
}
function yy(n, e) {
  mc(n.nodes, e.nodes, "node"), mc(n.marks, e.marks, "mark");
  let t = e.spec.nodes, i = e.spec.marks;
  return e.spec.nodes.forEach((r, s) => {
    t = t.update(r, pc(r, n.nodes[r], s, py));
  }), e.spec.marks.forEach((r, s) => {
    i = i.update(r, pc(r, n.marks[r], s, my));
  }), {
    topNode: e.topNodeType.name,
    nodes: t,
    marks: i
  };
}
function Cu(n) {
  const e = n.filter((t, i) => n.indexOf(t) !== i);
  return Array.from(new Set(e));
}
function wr(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function za(n) {
  const e = [], { nodeExtensions: t, markExtensions: i } = wr(n), r = [...t, ...i], s = {
    default: null,
    validate: void 0,
    rendered: !0,
    renderHTML: null,
    parseHTML: null,
    keepOnSplit: !0,
    isRequired: !1
  }, o = t.filter((c) => c.name !== "text").map((c) => c.name), a = i.map((c) => c.name), l = [...o, ...a];
  return n.forEach((c) => {
    const d = j(c, "addGlobalAttributes", {
      name: c.name,
      options: c.options,
      storage: c.storage,
      extensions: r
    });
    d && d().forEach((f) => {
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
  }), r.forEach((c) => {
    const d = j(c, "addAttributes", {
      name: c.name,
      options: c.options,
      storage: c.storage
    });
    if (!d) return;
    const f = d();
    Object.entries(f).forEach(([h, p]) => {
      const m = {
        ...s,
        ...p
      };
      typeof (m == null ? void 0 : m.default) == "function" && (m.default = m.default()), m != null && m.isRequired && (m == null ? void 0 : m.default) === void 0 && delete m.default, e.push({
        type: c.name,
        name: h,
        attribute: m
      });
    });
  }), e;
}
function ua(n) {
  return typeof n == "function";
}
function De(n, e = void 0, ...t) {
  return ua(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function by(n = {}) {
  return Object.keys(n).length === 0 && n.constructor === Object;
}
function vy(n) {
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
function gc(n) {
  const e = [], t = vy(n || ""), i = t.length;
  for (let r = 0; r < i; r += 1) {
    const s = t[r], o = s.indexOf(":");
    if (o === -1) continue;
    const a = s.slice(0, o).trim(), l = s.slice(o + 1).trim();
    a && l && e.push([a, l]);
  }
  return e;
}
function ky(...n) {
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
        const o = s ? String(s).split(" ") : [], a = i[r] ? i[r].split(" ") : [], l = o.filter((c) => !a.includes(c));
        i[r] = [...a, ...l].join(" ");
      } else if (r === "style") {
        const o = new Map([...gc(i[r]), ...gc(s)]);
        i[r] = Array.from(o.entries()).map(([a, l]) => `${a}: ${l}`).join("; ");
      } else i[r] = s;
    }), i;
  }, {});
}
function Gs(n, e) {
  return e.filter((t) => t.type === n.type.name).filter((t) => t.attribute.rendered).map((t) => t.attribute.renderHTML ? t.attribute.renderHTML(n.attrs) || {} : { [t.name]: n.attrs[t.name] }).reduce((t, i) => ky(t, i), {});
}
function wy(n) {
  return typeof n != "string" ? n : n.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(n) : n === "true" ? !0 : n === "false" ? !1 : n;
}
function yc(n, e) {
  return "style" in n ? n : {
    ...n,
    getAttrs: (t) => {
      const i = n.getAttrs ? n.getAttrs(t) : n.attrs;
      if (i === !1) return !1;
      const r = e.reduce((s, o) => {
        const a = o.attribute.parseHTML ? o.attribute.parseHTML(t) : wy(t.getAttribute(o.name));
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
function bc(n) {
  return Object.fromEntries(Object.entries(n).filter(([e, t]) => e === "attrs" && by(t) ? !1 : t != null));
}
function vc(n) {
  var e, t;
  const i = {};
  return !(!(n == null || (e = n.attribute) === null || e === void 0) && e.isRequired) && "default" in ((n == null ? void 0 : n.attribute) || {}) && (i.default = n.attribute.default), (n == null || (t = n.attribute) === null || t === void 0 ? void 0 : t.validate) !== void 0 && (i.validate = n.attribute.validate), [n.name, i];
}
function kc(n, e, t = za(n)) {
  var i;
  const { nodeExtensions: r, markExtensions: s } = wr(n);
  return {
    topNode: (i = r.find((o) => j(o, "topNode"))) === null || i === void 0 ? void 0 : i.name,
    nodes: Object.fromEntries(r.map((o) => {
      const a = t.filter((p) => p.type === o.name), l = {
        name: o.name,
        options: o.options,
        storage: o.storage,
        editor: e
      }, c = bc({
        ...n.reduce((p, m) => {
          const y = j(m, "extendNodeSchema", l);
          return {
            ...p,
            ...y ? y(o) : {}
          };
        }, {}),
        content: De(j(o, "content", l)),
        marks: De(j(o, "marks", l)),
        group: De(j(o, "group", l)),
        inline: De(j(o, "inline", l)),
        atom: De(j(o, "atom", l)),
        selectable: De(j(o, "selectable", l)),
        draggable: De(j(o, "draggable", l)),
        code: De(j(o, "code", l)),
        whitespace: De(j(o, "whitespace", l)),
        linebreakReplacement: De(j(o, "linebreakReplacement", l)),
        defining: De(j(o, "defining", l)),
        isolating: De(j(o, "isolating", l)),
        attrs: Object.fromEntries(a.map(vc))
      }), d = De(j(o, "parseHTML", l));
      d && (c.parseDOM = d.map((p) => yc(p, a)));
      const f = j(o, "renderHTML", l);
      f && (c.toDOM = (p) => f({
        node: p,
        HTMLAttributes: Gs(p, a)
      }));
      const h = j(o, "renderText", l);
      return h && (c.toText = h), [o.name, c];
    })),
    marks: Object.fromEntries(s.map((o) => {
      const a = t.filter((h) => h.type === o.name), l = {
        name: o.name,
        options: o.options,
        storage: o.storage,
        editor: e
      }, c = bc({
        ...n.reduce((h, p) => {
          const m = j(p, "extendMarkSchema", l);
          return {
            ...h,
            ...m ? m(o) : {}
          };
        }, {}),
        inclusive: De(j(o, "inclusive", l)),
        excludes: De(j(o, "excludes", l)),
        group: De(j(o, "group", l)),
        spanning: De(j(o, "spanning", l)),
        code: De(j(o, "code", l)),
        attrs: Object.fromEntries(a.map(vc))
      }), d = De(j(o, "parseHTML", l));
      d && (c.parseDOM = d.map((h) => yc(h, a)));
      const f = j(o, "renderHTML", l);
      return f && (c.toDOM = (h) => f({
        mark: h,
        HTMLAttributes: Gs(h, a)
      })), [o.name, c];
    }))
  };
}
function xy(n, e, t) {
  if (t === void 0) return new Os(kc(n, e));
  const i = Cu(n.filter((o) => o.type !== "extension").map((o) => o.name));
  if (i.length) throw new RangeError(`Duplicate local schema types: ${i.join(", ")}`);
  const r = new Os(t), s = kc(n, e, Su(za(n), r));
  return new Os(yy(s, r));
}
function Kr(n) {
  return n.sort((t, i) => {
    const r = j(t, "priority") || 100, s = j(i, "priority") || 100;
    return r > s ? -1 : r < s ? 1 : 0;
  });
}
function Mu(n) {
  const e = Kr(Ra(n)), t = Cu(e.map((i) => i.name));
  return t.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${t.map((i) => `'${i}'`).join(", ")}]. This can lead to issues.`), e;
}
function Eu(n, e, t) {
  const { from: i, to: r } = e, { blockSeparator: s = `

`, textSerializers: o = {} } = t || {};
  let a = "";
  return n.nodesBetween(i, r, (l, c, d, f) => {
    l.isBlock && c > i && (a += s);
    const h = o == null ? void 0 : o[l.type.name];
    if (h)
      return d && (a += h({
        node: l,
        pos: c,
        parent: d,
        index: f,
        range: e
      })), !1;
    if (l.isText) {
      var p;
      a += l == null || (p = l.text) === null || p === void 0 ? void 0 : p.slice(Math.max(i, c) - c, r - c);
    }
  }), a;
}
function Sy(n, e) {
  return Eu(n, {
    from: 0,
    to: n.content.size
  }, e);
}
function Nu(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Cy(n, e) {
  const t = Nt(e, n.schema), { from: i, to: r } = n.selection, s = [];
  n.doc.nodesBetween(i, r, (a) => {
    s.push(a);
  });
  const o = s.reverse().find((a) => a.type.name === t.name);
  return o ? { ...o.attrs } : {};
}
function My(n, e) {
  const t = oo(typeof e == "string" ? e : e.name, n.schema);
  return t === "node" ? Cy(n, e) : t === "mark" ? xu(n, e) : {};
}
function Ey(n, e = JSON.stringify) {
  const t = {};
  return n.filter((i) => {
    const r = e(i);
    return Object.prototype.hasOwnProperty.call(t, r) ? !1 : t[r] = !0;
  });
}
function Ny(n) {
  const e = Ey(n);
  return e.length === 1 ? e : e.filter((t, i) => !e.filter((r, s) => s !== i).some((r) => t.oldRange.from >= r.oldRange.from && t.oldRange.to <= r.oldRange.to && t.newRange.from >= r.newRange.from && t.newRange.to <= r.newRange.to));
}
function Tu(n) {
  const { mapping: e, steps: t } = n, i = [], r = e.invert();
  return e.maps.forEach((s, o) => {
    const a = [];
    if (s.ranges.length)
      s.forEach((c, d) => {
        a.push({
          from: c,
          to: d
        });
      });
    else {
      const { from: c, to: d } = t[o];
      if (c === void 0 || d === void 0) return;
      a.push({
        from: c,
        to: d
      });
    }
    const l = e.slice(o);
    a.forEach(({ from: c, to: d }) => {
      const f = l.map(c, -1), h = l.map(d), p = r.map(f, -1), m = r.map(h);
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
  }), Ny(i);
}
function Ou(n, e, t) {
  const i = [];
  return n === e ? t.resolve(n).marks().forEach((r) => {
    const s = _a(t.resolve(n), r.type);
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
const wk = (n, e, t, i = 20) => {
  const r = n.doc.resolve(t);
  let s = i, o = null;
  for (; s > 0 && o === null; ) {
    const a = r.node(s);
    (a == null ? void 0 : a.type.name) === e ? o = a : s -= 1;
  }
  return [o, s];
}, xk = (n) => {
  const e = n.depth - 1;
  if (e < 0) return null;
  const t = n.index(e);
  return t === 0 ? null : n.node(e).child(t - 1);
};
function ar(n, e) {
  return e.nodes[n] || e.marks[n] || null;
}
function _s(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([i]) => {
    const r = n.find((s) => s.type === e && s.name === i);
    return r ? r.attribute.keepOnSplit : !1;
  }));
}
const Ty = (n, e = 500) => {
  let t = "";
  const i = n.parentOffset;
  return n.parent.nodesBetween(Math.max(0, i - e), i, (r, s, o, a) => {
    var l, c;
    const d = ((l = (c = r.type.spec).toText) === null || l === void 0 ? void 0 : l.call(c, {
      node: r,
      pos: s,
      parent: o,
      index: a
    })) || r.textContent || "%leaf%";
    t += r.isAtom && !r.isText ? d : d.slice(0, Math.max(0, i - s));
  }), t;
};
function fa(n, e, t = {}) {
  const { empty: i, ranges: r } = n.selection, s = e ? oi(e, n.schema) : null;
  if (i) return !!(n.storedMarks || n.selection.$from.marks()).filter((d) => s ? s.name === d.type.name : !0).find((d) => $s(d.attrs, t, { strict: !1 }));
  let o = 0;
  const a = [];
  if (r.forEach(({ $from: d, $to: f }) => {
    const h = d.pos, p = f.pos;
    n.doc.nodesBetween(h, p, (m, y) => {
      if (s && m.inlineContent && !m.type.allowsMarkType(s)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(h, y), w = Math.min(p, y + m.nodeSize), P = w - v;
      o += P, a.push(...m.marks.map((D) => ({
        mark: D,
        from: v,
        to: w
      })));
    });
  }), o === 0) return !1;
  const l = a.filter((d) => s ? s.name === d.mark.type.name : !0).filter((d) => $s(d.mark.attrs, t, { strict: !1 })).reduce((d, f) => d + f.to - f.from, 0), c = a.filter((d) => s ? d.mark.type !== s && d.mark.type.excludes(s) : !0).reduce((d, f) => d + f.to - f.from, 0);
  return (l > 0 ? l + c : l) >= o;
}
function Oy(n, e, t = {}) {
  if (!e) return es(n, null, t) || fa(n, null, t);
  const i = oo(e, n.schema);
  return i === "node" ? es(n, e, t) : i === "mark" ? fa(n, e, t) : !1;
}
const Sk = (n, e) => {
  const { $from: t, $to: i, $anchor: r } = n.selection;
  if (e) {
    const s = ao((a) => a.type.name === e)(n.selection);
    if (!s) return !1;
    const o = n.doc.resolve(s.pos + 1);
    return r.pos + 1 === o.end();
  }
  return !(i.parentOffset < i.parent.nodeSize - 2 || t.pos !== i.pos);
}, Ck = (n) => {
  const { $from: e, $to: t } = n.selection;
  return !(e.parentOffset > 0 || e.pos !== t.pos);
};
function wc(n, e) {
  return Array.isArray(e) ? e.some((t) => (typeof t == "string" ? t : t.name) === n.name) : e;
}
function Pr(n, e) {
  const { nodeExtensions: t } = wr(e), i = t.find((s) => s.name === n);
  if (!i) return !1;
  const r = De(j(i, "group", {
    name: i.name,
    options: i.options,
    storage: i.storage
  }));
  return typeof r != "string" ? !1 : r.split(" ").includes("list");
}
function Ba(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      r !== !1 && (Ba(s, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (r = !1));
    }), r;
  }
  return !1;
}
function Mk(n) {
  return n instanceof G;
}
function Ay(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  return !(typeof e.apply != "function" || typeof e.getMap != "function" || typeof e.invert != "function" || typeof e.map != "function" || typeof e.merge != "function" || typeof e.toJSON != "function");
}
function Dy(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  if (!Ay(e)) return !1;
  const t = e.toJSON();
  return !(t === null || typeof t != "object" || t.stepType !== "replace");
}
var Au = class Du {
  constructor(e) {
    this.position = e;
  }
  /**
  * Creates a MappablePosition from a JSON object.
  */
  static fromJSON(e) {
    return new Du(e.position);
  }
  /**
  * Converts the MappablePosition to a JSON object.
  */
  toJSON() {
    return { position: this.position };
  }
};
function Iy(n, e) {
  const t = e.mapping.mapResult(n.position);
  return {
    position: new Au(t.pos),
    mapResult: t
  };
}
function _y(n) {
  return new Au(n);
}
function Ry(n, e, t) {
  const { selection: i } = e;
  let r = null;
  if (pu(i) && (r = i.$cursor), r) {
    var s;
    const a = (s = n.storedMarks) !== null && s !== void 0 ? s : r.marks();
    return r.parent.type.allowsMarkType(t) && (!!t.isInSet(a) || !a.some((l) => l.type.excludes(t)));
  }
  const { ranges: o } = i;
  return o.some(({ $from: a, $to: l }) => {
    let c = a.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(a.pos, l.pos, (d, f, h) => {
      if (c) return !1;
      if (d.isInline) {
        const p = !h || h.type.allowsMarkType(t), m = !!t.isInSet(d.marks) || !d.marks.some((y) => y.type.excludes(t));
        c = p && m;
      }
      return !c;
    }), c;
  });
}
const Py = (n, e = {}) => ({ tr: t, state: i, dispatch: r }) => {
  const { selection: s } = t, { empty: o, ranges: a } = s, l = oi(n, i.schema);
  if (r)
    if (o) {
      const c = xu(i, l);
      t.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const d = c.$from.pos, f = c.$to.pos;
      i.doc.nodesBetween(d, f, (h, p) => {
        const m = Math.max(p, d), y = Math.min(p + h.nodeSize, f);
        h.marks.find((v) => v.type === l) ? h.marks.forEach((v) => {
          l === v.type && t.addMark(m, y, l.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(m, y, l.create(e));
      });
    });
  return Ry(i, t, l);
}, zy = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), By = (n, e = {}) => ({ state: t, dispatch: i, chain: r }) => {
  const s = Nt(n, t.schema);
  let o;
  return t.selection.$anchor.sameParent(t.selection.$head) && (o = t.selection.$anchor.parent.attrs), s.isTextblock ? r().command(({ commands: a }) => Dl(s, {
    ...o,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => Dl(s, {
    ...o,
    ...e
  })(a, i)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Ly = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: i } = e, r = Li(n, 0, i.content.size), s = G.create(i, r);
    e.setSelection(s);
  }
  return !0;
}, Fy = (n, e) => ({ tr: t, state: i, dispatch: r }) => {
  const { selection: s } = i;
  let o, a;
  return typeof e == "number" ? (o = e, a = e) : e && "from" in e && "to" in e ? (o = e.from, a = e.to) : (o = s.from, a = s.to), r && t.doc.nodesBetween(o, a, (l, c) => {
    l.isText || t.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, Vy = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: i } = e, { from: r, to: s } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, o = X.atStart(i).from, a = X.atEnd(i).to, l = Li(r, o, a), c = Li(s, o, a), d = X.create(i, l, c);
    e.setSelection(d);
  }
  return !0;
}, jy = (n) => ({ state: e, dispatch: t }) => {
  const i = Nt(n, e.schema);
  return bp(i)(e, t);
};
function xc(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const i = t.filter((r) => e == null ? void 0 : e.includes(r.type.name));
    n.tr.ensureMarks(i);
  }
}
const Wy = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: i, editor: r }) => {
  const { selection: s, doc: o } = e, { $from: a, $to: l } = s, c = r.extensionManager.attributes, d = _s(c, a.node().type.name, a.node().attrs);
  if (s instanceof G && s.node.isBlock)
    return !a.parentOffset || !ri(o, a.pos) ? !1 : (i && (n && xc(t, r.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const f = l.parentOffset === l.parent.content.size, h = a.depth === 0 ? void 0 : vu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let p = f && h ? [{
    type: h,
    attrs: d
  }] : void 0;
  const m = s instanceof X && !s.empty ? ti.create({
    doc: e.doc,
    selection: s
  }).tr.deleteSelection() : null, y = m ? m.doc : e.doc, v = m ? m.mapping.map(a.pos) : a.pos;
  let w = ri(y, v, 1, p);
  if (!p && !w && ri(y, v, 1, h ? [{ type: h }] : void 0) && (w = !0, p = h ? [{
    type: h,
    attrs: d
  }] : void 0), i) {
    if (w) {
      const P = e.steps.length;
      if (s instanceof X && e.deleteSelection(), e.split(e.mapping.slice(P).map(a.pos), 1, p), h && !f && !a.parentOffset && a.parent.type !== h) {
        const D = e.mapping.slice(P).map(a.before()), V = e.doc.resolve(D);
        a.node(-1).canReplaceWith(V.index(), V.index() + 1, h) && e.setNodeMarkup(e.mapping.slice(P).map(a.before()), h);
      }
    }
    n && xc(t, r.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return w;
}, Uy = (n, e = {}) => ({ tr: t, state: i, dispatch: r, editor: s }) => {
  const o = Nt(n, i.schema), { $from: a, $to: l } = i.selection, c = i.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const d = a.node(-1);
  if (d.type !== o) return !1;
  const f = s.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== o || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (r) {
      var h;
      let V = E.empty;
      const se = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let Le = a.depth - se; Le >= a.depth - 3; Le -= 1) V = E.from(a.node(Le).copy(V));
      const be = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, J = {
        ..._s(f, a.node().type.name, a.node().attrs),
        ...e
      }, Z = ((h = o.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(J)) || void 0;
      V = V.append(E.from(o.createAndFill(null, Z) || void 0));
      const q = a.before(a.depth - (se - 1));
      t.replace(q, a.after(-be), new L(V, 4 - se, 0));
      let $ = -1;
      t.doc.nodesBetween(q, t.doc.content.size, (Le, ne) => {
        if ($ > -1) return !1;
        Le.isTextblock && Le.content.size === 0 && ($ = ne + 1);
      }), $ > -1 && t.setSelection(X.near(t.doc.resolve($))), t.scrollIntoView();
    }
    return !0;
  }
  const p = l.pos === a.end() ? d.contentMatchAt(0).defaultType : null, m = {
    ..._s(f, d.type.name, d.attrs),
    ...e
  }, y = {
    ..._s(f, a.node().type.name, a.node().attrs),
    ...e
  }, v = a.parentOffset === 0 && a.index(-1) === 0, w = a.before(-1);
  t.delete(a.pos, l.pos);
  const P = v ? d.attrs : m, D = p ? [{
    type: o,
    attrs: P
  }, {
    type: p,
    attrs: y
  }] : [{
    type: o,
    attrs: P
  }];
  if (!ri(t.doc, a.pos, 2)) return !1;
  if (r) {
    const { selection: V, storedMarks: se } = i, { splittableMarks: be } = s.extensionManager, J = se || V.$to.parentOffset && V.$from.marks();
    if (t.split(a.pos, 2, D).scrollIntoView(), v && t.setNodeMarkup(w, void 0, m), !J || !r) return !0;
    const Z = J.filter((q) => be.includes(q.type.name));
    t.ensureMarks(Z);
  }
  return !0;
};
function Iu(n, e, t) {
  if (!n.validContent(e)) return null;
  try {
    return n.create(t, e);
  } catch {
    return null;
  }
}
function La(n, e) {
  if (n.pendingContent.length === 0) return !0;
  const t = Iu(e, E.from(n.pendingContent));
  return t ? (n.items.push(t), n.pendingContent = [], !0) : !1;
}
function Ky(n, e, t) {
  return t.validContent(E.from([...e.pendingContent, n])) ? (e.pendingContent.push(n), !0) : !La(e, t) || !t.validContent(E.from(n)) ? !1 : (e.pendingContent.push(n), !0);
}
function qy(n, e, t, i) {
  const r = i(n, t);
  if (!r) return !1;
  const s = Iu(t.listType, E.from(r), n.attrs);
  return s ? t.itemType.validContent(E.from([...e.pendingContent, s])) ? (e.pendingContent.push(s), !0) : La(e, t.itemType) ? (e.items.push(...r), !0) : !1 : !1;
}
function Hy(n, e, t) {
  const i = {
    items: [],
    pendingContent: []
  };
  for (let r = 0; r < n.childCount; r += 1) {
    const s = n.child(r);
    if (!(e.isListNode(s) ? qy(s, i, e, t) : Ky(s, i, e.itemType))) return null;
  }
  return La(i, e.itemType) ? i.items : null;
}
function _u(n, e) {
  const t = [];
  for (let i = 0; i < n.childCount; i += 1) {
    const r = Hy(n.child(i), e, _u);
    if (!r) return null;
    t.push(...r);
  }
  return t;
}
function Sc(n, e) {
  let t = null;
  return n.descendants((i, r) => i !== e ? !0 : (t = r, !1)), t;
}
function Cc(n) {
  return !n || n === "1" ? null : n;
}
function Ru(n, e) {
  return Cc(n) === Cc(e);
}
const Ss = (n, e) => {
  const t = ao((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const i = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (i === void 0) return !0;
  const r = n.doc.nodeAt(i);
  return !(t.node.type === (r == null ? void 0 : r.type) && Ni(n.doc, t.pos)) || !Ru(t.node.attrs.type, r == null ? void 0 : r.attrs.type) || n.join(t.pos), !0;
}, Cs = (n, e) => {
  const t = ao((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const i = n.doc.resolve(t.start).after(t.depth);
  if (i === void 0) return !0;
  const r = n.doc.nodeAt(i);
  return !(t.node.type === (r == null ? void 0 : r.type) && Ni(n.doc, i)) || !Ru(t.node.attrs.type, r == null ? void 0 : r.attrs.type) || n.join(i), !0;
};
function Jy(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const i = e.resolve(1), r = e.resolve(t.nodeSize - 1);
  return X.between(i, r);
}
const $y = (n, e, t, i = {}) => ({ editor: r, tr: s, state: o, dispatch: a, chain: l, commands: c, can: d }) => {
  const { extensions: f, splittableMarks: h } = r.extensionManager, p = Nt(n, o.schema), m = Nt(e, o.schema), { selection: y, storedMarks: v } = o, { $from: w, $to: P } = y, D = w.blockRange(P), V = v || y.$to.parentOffset && y.$from.marks();
  if (!D) return !1;
  const se = ao((Ie) => Pr(Ie.type.name, f))(y), be = y.from === 0 && y.to === o.doc.content.size, J = o.doc.content.content, Z = J.length === 1 ? J[0] : null, q = be && Z && Pr(Z.type.name, f) ? {
    node: Z,
    pos: 0
  } : null, $ = se ?? q, Le = !!se && D.depth >= 1 && D.depth - se.depth <= 1, ne = !!q;
  if ((Le || ne) && $) {
    if ($.node.type === p)
      return be && ne ? l().command(({ tr: Ie, dispatch: it }) => {
        const ot = Jy(Ie);
        return ot ? (Ie.setSelection(ot), it && it(Ie), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (Pr($.node.type.name, f) && p.validContent($.node.content)) return l().command(() => (s.setNodeMarkup($.pos, p), !0)).command(() => Ss(s, p)).command(() => Cs(s, p)).run();
    if (Pr($.node.type.name, f)) {
      var Ge;
      const Ie = (Ge = $.node.firstChild) === null || Ge === void 0 ? void 0 : Ge.type;
      if (Ie && Ie !== m) {
        const it = _u($.node, {
          listType: p,
          itemType: m,
          isListNode: (me) => Pr(me.type.name, f)
        }), ot = it ? E.from(it) : null;
        return !ot || !p.validContent(ot) ? !1 : l().command(() => {
          const { $anchor: me, $head: Se } = s.selection, rt = me.parent, Tt = Se.parent, Ot = me.parentOffset, Qt = Se.parentOffset;
          let ye;
          try {
            ye = p.create(i, ot);
          } catch {
            return !1;
          }
          if (s.replaceWith($.pos, $.pos + $.node.nodeSize, ye), rt.inlineContent && Tt.inlineContent) {
            const ue = Sc(ye, rt), ft = Sc(ye, Tt);
            if (ue !== null && ft !== null) {
              const at = $.pos + ue + 2 + Ot, Kt = $.pos + ft + 2 + Qt;
              s.setSelection(X.create(s.doc, at, Kt));
            }
          }
          return !0;
        }).command(() => Ss(s, p)).command(() => Cs(s, p)).run();
      }
    }
  }
  return !t || !V || !a ? l().command(() => d().wrapInList(p, i) ? !0 : c.clearNodes()).wrapInList(p, i).command(() => Ss(s, p)).command(() => Cs(s, p)).run() : l().command(() => {
    const Ie = d().wrapInList(p, i), it = V.filter((ot) => h.includes(ot.type.name));
    return s.ensureMarks(it), Ie ? !0 : c.clearNodes();
  }).wrapInList(p, i).command(() => Ss(s, p)).command(() => Cs(s, p)).run();
}, Yy = (n, e = {}, t = {}) => ({ state: i, commands: r }) => {
  const { extendEmptyMarkRange: s = !1 } = t, o = oi(n, i.schema);
  return fa(i, o, e) ? r.unsetMark(o, { extendEmptyMarkRange: s }) : r.setMark(o, e);
}, Gy = (n, e, t = {}) => ({ state: i, commands: r }) => {
  const s = Nt(n, i.schema), o = Nt(e, i.schema), a = es(i, s, t);
  let l;
  return i.selection.$anchor.sameParent(i.selection.$head) && (l = i.selection.$anchor.parent.attrs), a ? r.setNode(o, l) : r.setNode(s, {
    ...l,
    ...t
  });
}, Xy = (n, e = {}) => ({ state: t, commands: i }) => {
  const r = Nt(n, t.schema);
  return es(t, r, e) ? i.lift(r) : i.wrapIn(r, e);
}, Qy = () => ({ state: n, dispatch: e }) => {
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
}, Zy = (n = {}) => ({ tr: e, dispatch: t, editor: i }) => {
  const { ignoreClearable: r = !1 } = n, { selection: s } = e, { empty: o, ranges: a } = s;
  if (o) return !0;
  const { nonClearableMarks: l } = i.extensionManager;
  if (t) {
    const c = Object.values(i.schema.marks).filter((d) => r || !l.includes(d.name));
    a.forEach((d) => {
      for (const f of c) e.removeMark(d.$from.pos, d.$to.pos, f);
    });
  }
  return !0;
}, eb = (n, e = {}) => ({ tr: t, state: i, dispatch: r }) => {
  const { extendEmptyMarkRange: s = !1 } = e, { selection: o } = t, a = oi(n, i.schema), { $from: l, empty: c, ranges: d } = o;
  if (!r) return !0;
  if (c && s) {
    var f;
    let { from: h, to: p } = o;
    const m = _a(l, a, (f = l.marks().find((y) => y.type === a)) === null || f === void 0 ? void 0 : f.attrs);
    m && (h = m.from, p = m.to), t.removeMark(h, p, a);
  } else d.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, tb = (n) => ({ tr: e, state: t, dispatch: i }) => {
  const { selection: r } = t;
  let s, o;
  return typeof n == "number" ? (s = n, o = n) : n && "from" in n && "to" in n ? (s = n.from, o = n.to) : (s = r.from, o = r.to), i && e.doc.nodesBetween(s, o, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, nb = (n, e = {}) => ({ tr: t, state: i, dispatch: r }) => {
  let s = null, o = null;
  const a = oo(typeof n == "string" ? n : n.name, i.schema);
  if (!a) return !1;
  a === "node" && (s = Nt(n, i.schema)), a === "mark" && (o = oi(n, i.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    const d = c.$from.pos, f = c.$to.pos;
    let h, p, m, y;
    t.selection.empty ? i.doc.nodesBetween(d, f, (v, w) => {
      s && s === v.type && (l = !0, m = Math.max(w, d), y = Math.min(w + v.nodeSize, f), h = w, p = v);
    }) : i.doc.nodesBetween(d, f, (v, w) => {
      w < d && s && s === v.type && (l = !0, m = Math.max(w, d), y = Math.min(w + v.nodeSize, f), h = w, p = v), w >= d && w <= f && (s && s === v.type && (l = !0, r && t.setNodeMarkup(w, void 0, {
        ...v.attrs,
        ...e
      })), o && v.marks.length && v.marks.forEach((P) => {
        if (o === P.type && (l = !0, r)) {
          const D = Math.max(w, d), V = Math.min(w + v.nodeSize, f);
          t.addMark(D, V, o.create({
            ...P.attrs,
            ...e
          }));
        }
      }));
    }), p && (h !== void 0 && r && t.setNodeMarkup(h, void 0, {
      ...p.attrs,
      ...e
    }), o && p.marks.length && p.marks.forEach((v) => {
      o === v.type && r && t.addMark(m, y, o.create({
        ...v.attrs,
        ...e
      }));
    }));
  }), l;
}, ur = new _n("__tiptap_decorations__"), ib = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(ur, {
  type: "force",
  name: n
}), !0), rb = (n, e = {}) => ({ state: t, dispatch: i }) => {
  const r = Nt(n, t.schema);
  return up(r, e)(t, i);
}, sb = (n, e = {}) => ({ state: t, dispatch: i }) => {
  const r = Nt(n, t.schema);
  return fp(r, e)(t, i);
};
var ob = /* @__PURE__ */ Qh({
  blur: () => wg,
  clearContent: () => xg,
  clearNodes: () => Sg,
  command: () => Cg,
  createParagraphNear: () => Mg,
  cut: () => Eg,
  deleteCurrentNode: () => Ng,
  deleteNode: () => Tg,
  deleteRange: () => Og,
  deleteSelection: () => Ig,
  enter: () => _g,
  exitCode: () => Rg,
  extendMarkRange: () => Pg,
  first: () => zg,
  focus: () => Lg,
  forEach: () => Fg,
  insertContent: () => Vg,
  insertContentAt: () => jg,
  insertDefaultBlock: () => Wg,
  joinBackward: () => qg,
  joinDown: () => Kg,
  joinForward: () => Hg,
  joinItemBackward: () => Jg,
  joinItemForward: () => $g,
  joinTextblockBackward: () => Yg,
  joinTextblockForward: () => Gg,
  joinUp: () => Ug,
  keyboardShortcut: () => Qg,
  lift: () => Zg,
  liftEmptyBlock: () => ey,
  liftListItem: () => ty,
  newlineInCode: () => ny,
  resetAttributes: () => iy,
  scrollIntoView: () => ry,
  selectAll: () => sy,
  selectNodeBackward: () => oy,
  selectNodeForward: () => ay,
  selectParentNode: () => ly,
  selectTextblockEnd: () => cy,
  selectTextblockStart: () => dy,
  setContent: () => uy,
  setMark: () => Py,
  setMeta: () => zy,
  setNode: () => By,
  setNodeSelection: () => Ly,
  setTextDirection: () => Fy,
  setTextSelection: () => Vy,
  sinkListItem: () => jy,
  splitBlock: () => Wy,
  splitListItem: () => Uy,
  toggleList: () => $y,
  toggleMark: () => Yy,
  toggleNode: () => Gy,
  toggleWrap: () => Xy,
  undoInputRule: () => Qy,
  unsetAllMarks: () => Zy,
  unsetMark: () => eb,
  unsetTextDirection: () => tb,
  updateAttributes: () => nb,
  updateDecorations: () => ib,
  wrapIn: () => rb,
  wrapInList: () => sb
});
const fr = /* @__PURE__ */ new WeakMap();
function ab(n, e) {
  var t;
  fr.set(n, ((t = fr.get(n)) !== null && t !== void 0 ? t : 0) + 1);
  try {
    return e();
  } finally {
    var i;
    const r = ((i = fr.get(n)) !== null && i !== void 0 ? i : 1) - 1;
    r > 0 ? fr.set(n, r) : fr.delete(n);
  }
}
function lb(n) {
  return fr.has(n);
}
var cb = class {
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
const Pu = typeof process < "u" && process.env.NODE_ENV !== "production";
function db(n) {
  return n.kind === "widget";
}
function zu(n, e) {
  const t = [], i = /* @__PURE__ */ new Set();
  for (const r of n)
    r.kind === "widget" && db(r) && i.add(r.key), t.push(r.toPMDecoration(e));
  return {
    decorations: t,
    widgetKeys: i
  };
}
function ub(n, e, t) {
  const { decorations: i, widgetKeys: r } = zu(e, t);
  return {
    set: nt.create(n, i),
    widgetKeys: r
  };
}
function Bu({ position: n, from: e, to: t, docSize: i }) {
  return n < e ? !1 : n < t ? !0 : n === t && t === i;
}
function fb({ decorations: n, from: e, to: t, docSize: i, extensionName: r, warnedExtensions: s }) {
  return n.filter((o) => Bu({
    position: o.anchor,
    from: e,
    to: t,
    docSize: i
  }) ? !0 : (o.anchor === t || s.has(r) || (s.add(r), console.warn(`[tiptap warn]: Extension "${r}" returned a decoration outside the requested range [${e}, ${t}). It was ignored.`)), !1));
}
function Lu(n) {
  var e;
  const t = (e = n.spec) === null || e === void 0 ? void 0 : e.key;
  return typeof t == "string" ? t : void 0;
}
function hb(n) {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  for (const o of n.find()) {
    var i, r, s;
    const a = Lu(o);
    if (!a) continue;
    const l = (i = o.spec.extensionName) !== null && i !== void 0 ? i : "unknown", c = (r = e.get(a)) !== null && r !== void 0 ? r : /* @__PURE__ */ new Set();
    c.add(l), e.set(a, c), t.set(a, ((s = t.get(a)) !== null && s !== void 0 ? s : 0) + 1);
  }
  return Array.from(e, ([o, a]) => ({
    key: o,
    extensions: a
  })).filter(({ key: o }) => {
    var a;
    return ((a = t.get(o)) !== null && a !== void 0 ? a : 0) > 1;
  });
}
function Fu(n) {
  return n.jsonID === "attr";
}
function pb(n) {
  let e = !1;
  if (n.getMap().forEach(() => {
    e = !0;
  }), e || Fu(n)) return !0;
  const t = n;
  return typeof t.from == "number" && typeof t.to == "number";
}
function mb(n, e) {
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
function gb(n, e) {
  if (n.steps.some((s) => !pb(s))) return { type: "full" };
  const t = Tu(n).map(({ newRange: s }) => s);
  n.steps.forEach((s, o) => {
    if (!Fu(s)) return;
    const a = n.mapping.slice(o);
    t.push({
      from: a.map(s.pos, -1),
      to: a.map(s.pos + 1)
    });
  });
  const i = [];
  for (const s of t) {
    const o = mb(e, s);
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
function Vu(n, e, t, i) {
  return n.map(e, t, { onRemove: (r) => {
    const s = r == null ? void 0 : r.key;
    typeof s == "string" && i.delete(s);
  } });
}
function yb(n, e, t) {
  var i, r;
  const s = (i = e.decorationSetsByExtension[n]) !== null && i !== void 0 ? i : nt.empty, o = new Set((r = e.widgetKeysByExtension[n]) !== null && r !== void 0 ? r : []);
  return {
    set: Vu(s, t.mapping, t.doc, o),
    widgetKeys: o
  };
}
function Mc(n, e) {
  const t = Object.values(e).flatMap((i) => i.find());
  return nt.create(n, t);
}
function Ec(n) {
  const e = /* @__PURE__ */ new Set();
  for (const t of Object.values(n)) for (const i of t) e.add(i);
  return e;
}
function bb(n, e) {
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
function vb(n, e, t) {
  return t ? !0 : n.update === "manual" ? !1 : n.shouldUpdate ? n.shouldUpdate(e) : e.tr.docChanged;
}
const kb = /* @__PURE__ */ new Set();
var wb = class {
  constructor(n) {
    this.warnedWidgetKeys = /* @__PURE__ */ new Set(), this.warnedOutOfRangeExtensions = /* @__PURE__ */ new Set(), this.handleBeforeTransaction = ({ nextState: e }) => {
      const t = ur.getState(e);
      t && this.warnDuplicateWidgetKeys(t);
    }, this.editor = n.editor, this.entries = this.resolveEntries(n.entries), this.entries.forEach(({ name: e, spec: t }) => bb(e, t)), this.plugin = this.entries.length > 0 ? this.createPlugin() : null, this.editor.on("beforeTransaction", this.handleBeforeTransaction);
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
    return (n = (e = ur.getState(this.editor.state)) === null || e === void 0 ? void 0 : e.widgetKeys) !== null && n !== void 0 ? n : kb;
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
    return new pn({
      key: ur,
      state: {
        init: (t, i) => {
          const r = {}, s = {};
          for (const { name: a, spec: l } of e) {
            const { set: c, widgetKeys: d } = this.buildFullSet(a, l, i);
            r[a] = c, s[a] = d;
          }
          const o = {
            decorationSetsByExtension: r,
            widgetKeysByExtension: s,
            mergedDecorationSet: this.buildMergedSet(i.doc, r),
            widgetKeys: Ec(s)
          };
          return this.warnDuplicateWidgetKeys(o), o;
        },
        apply: (t, i, r, s) => {
          const o = t.getMeta(ur), a = (o == null ? void 0 : o.type) === "force" && !o.name, l = (o == null ? void 0 : o.type) === "force" ? o.name : void 0, c = {}, d = {}, f = /* @__PURE__ */ new Set();
          return ab(n, () => {
            for (const { name: h, spec: p } of e) {
              const m = a || l === h;
              if (vb(p, {
                editor: n,
                tr: t,
                oldState: r,
                newState: s
              }, m))
                if (p.update === "changedRanges" && t.docChanged && !m) {
                  const y = this.applyChangedRangesRecompute(h, p, i, t, s);
                  c[h] = y.set, d[h] = y.widgetKeys, f.add(h);
                } else {
                  const { set: y, widgetKeys: v } = this.buildFullSet(h, p, s);
                  c[h] = y, d[h] = v, f.add(h);
                }
              else {
                const y = yb(h, i, t);
                c[h] = y.set, d[h] = y.widgetKeys;
              }
            }
          }), f.size === 0 && !t.docChanged ? i : {
            decorationSetsByExtension: c,
            widgetKeysByExtension: d,
            mergedDecorationSet: this.mergeAfterApply({
              entries: e,
              previous: i,
              tr: t,
              decorationSetsByExtension: c,
              recomputedNames: f
            }),
            widgetKeys: Ec(d)
          };
        }
      },
      props: { decorations(t) {
        var i, r;
        return (i = (r = ur.getState(t)) === null || r === void 0 ? void 0 : r.mergedDecorationSet) !== null && i !== void 0 ? i : nt.empty;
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
    const s = gb(i, r.doc);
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
    const l = (o = t.decorationSetsByExtension[n]) !== null && o !== void 0 ? o : nt.empty, c = new Set((a = t.widgetKeysByExtension[n]) !== null && a !== void 0 ? a : []);
    let d = Vu(l, i.mapping, i.doc, c);
    const f = r.doc.content.size;
    for (const { from: h, to: p } of s) {
      const m = d.find(h, p).filter((w) => Bu({
        position: w.from,
        from: h,
        to: p,
        docSize: f
      }));
      for (const w of m) {
        const P = Lu(w);
        P && c.delete(P);
      }
      d = d.remove(m);
      const { decorations: y, widgetKeys: v } = zu(fb({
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
      d = d.add(r.doc, y);
      for (const w of v) c.add(w);
    }
    return {
      set: d,
      widgetKeys: c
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
    return ub(t.doc, i, n);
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
    if (!Pu) return;
    if (n.widgetKeys.size === 0) {
      this.warnedWidgetKeys.clear();
      return;
    }
    const e = hb(n.mergedDecorationSet), t = new Set(e.map(({ key: i }) => i));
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
    return t.length === 1 ? e[t[0]] : Mc(n, e);
  }
  /**
  * Computes the merged DecorationSet after apply. Single extension skips the
  * merge; nothing recomputed maps the previous merged set forward; otherwise
  * the merge is rebuilt from the per-extension sets.
  */
  mergeAfterApply({ entries: n, previous: e, tr: t, decorationSetsByExtension: i, recomputedNames: r }) {
    return n.length === 1 ? i[n[0].name] : r.size === 0 ? e.mergedDecorationSet.map(t.mapping, t.doc) : Mc(t.doc, i);
  }
};
function Ek(n, e) {
  const { selection: t } = n, { $from: i } = t;
  if (t instanceof G) {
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
function xb(n, e, t) {
  const i = document.querySelector("style[data-tiptap-style]");
  if (i !== null) return i;
  const r = document.createElement("style");
  return e && r.setAttribute("nonce", e), r.setAttribute("data-tiptap-style", ""), r.innerHTML = n, document.getElementsByTagName("head")[0].appendChild(r), r;
}
function Sb(n) {
  return typeof n == "number";
}
function Cb(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Ms(n) {
  return Cb(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Nk(n) {
  return typeof n == "string" && n.trim().length > 0 && !/[;{}]/.test(n);
}
function Mb(n, e) {
  return n.replace(/^[ \t]*/, (t) => {
    let r = 0;
    for (const s of t) r += s === "	" ? 4 - r % 4 : 1;
    return " ".repeat(Math.max(0, r - e));
  });
}
function Eb(n, e) {
  const t = `text
${n}
`, i = e(t)[0];
  return ((i == null ? void 0 : i.type) === "paragraph" || (i == null ? void 0 : i.type) === "text") && i.raw === t;
}
function Nb(n, e, t) {
  var i;
  const r = e.split(`
`), s = (i = t.isParagraphContinuation) !== null && i !== void 0 ? i : ((a) => Eb(a, t.blockTokens));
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
function Tk(n, e, t) {
  const i = n.split(`
`), r = [];
  let s = "", o = 0;
  const a = e.baseIndentSize || 2;
  for (; o < i.length; ) {
    const d = i[o], f = d.match(e.itemPattern);
    if (!f) {
      if (r.length > 0) break;
      if (d.trim() === "") {
        o += 1, s = `${s}${d}
`;
        continue;
      } else return;
    }
    const h = e.extractItemData(f), { indentLevel: p, mainContent: m } = h;
    s = `${s}${d}
`;
    const y = [m];
    for (o += 1; o < i.length; ) {
      var l;
      const D = i[o];
      if (D.trim() === "") {
        var c;
        const V = i.slice(o + 1).findIndex((se) => se.trim() !== "");
        if (V === -1) break;
        if ((((c = i[o + 1 + V].match(/^(\s*)/)) === null || c === void 0 || (c = c[1]) === null || c === void 0 ? void 0 : c.length) || 0) > p) {
          y.push(D), s = `${s}${D}
`, o += 1;
          continue;
        } else break;
      }
      if ((((l = D.match(/^(\s*)/)) === null || l === void 0 || (l = l[1]) === null || l === void 0 ? void 0 : l.length) || 0) > p)
        y.push(D), s = `${s}${D}
`, o += 1;
      else break;
    }
    let v;
    const w = y.slice(1);
    if (w.length > 0) {
      const D = Nb(m, w.map((se) => Mb(se, p + a)).join(`
`), t);
      h.mainContent = D.mainContent;
      const V = D.nestedContent;
      V.trim() && (e.customNestedParser ? v = e.customNestedParser(V) : v = t.blockTokens(V));
    }
    const P = e.createToken(h, v);
    r.push(P);
  }
  if (r.length !== 0)
    return {
      items: r,
      raw: s.slice(0, n.length)
    };
}
const Nc = 4;
function Tc(n) {
  let e = 0;
  for (const t of n) e = t === "	" ? e + Nc - e % Nc : e + 1;
  return e;
}
function Ok(n, e, t, i, r) {
  if (!n || !Array.isArray(n.content)) return "";
  const s = typeof t == "function" ? t(i) : t, [o, ...a] = n.content, l = e.renderChildren([o]);
  let c = `${s}${r != null && r.indentMainContent ? l.split(`
`).map((d, f) => f === 0 ? d : e.indent(d)).join(`
`) : l}`;
  return a && a.length > 0 && a.forEach((d, f) => {
    var h, p;
    const m = (h = (p = e.renderChild) === null || p === void 0 ? void 0 : p.call(e, d, f + 1)) !== null && h !== void 0 ? h : e.renderChildren([d]);
    if (m != null) {
      const y = (w) => {
        if (!(r != null && r.alignNestedToPrefix)) return e.indent(w);
        const P = e.indent(""), D = Tc(s);
        return (Tc(P) >= D ? P : " ".repeat(D)) + w;
      }, v = m.split(`
`).map((w) => y(w || "")).join(`
`);
      c += d.type === "paragraph" ? `

${v}` : `
${v}`;
    }
  }), c;
}
function ju(n, e) {
  const t = { ...n };
  return Ms(n) && Ms(e) && Object.keys(e).forEach((i) => {
    Ms(e[i]) && Ms(n[i]) ? t[i] = ju(n[i], e[i]) : t[i] = e[i];
  }), t;
}
function Tb(n, e, t = {}) {
  const { state: i } = e, { doc: r, tr: s } = i, o = n;
  r.descendants((a, l) => {
    const c = s.mapping.map(l), d = s.mapping.map(l) + a.nodeSize;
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
      s.removeMark(c, d, n.type), s.addMark(c, d, p);
    }
  }), s.docChanged && e.view.dispatch(s);
}
var lo = class {
  constructor(n) {
    var e;
    this.find = n.find, this.handler = n.handler, this.undoable = (e = n.undoable) !== null && e !== void 0 ? e : !0;
  }
};
const Ob = (n, e) => {
  if (Ia(e)) return e.exec(n);
  const t = e(n);
  if (!t) return null;
  const i = [t.text];
  return i.index = t.index, i.input = n, i.data = t.data, t.replaceWith && (t.text.includes(t.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), i.push(t.replaceWith)), i;
};
function Ab(n) {
  const { editor: e, from: t, to: i, text: r, insertText: s } = n;
  if (!s) return {
    inputTransaction: null,
    tr: e.view.state.tr
  };
  const o = e.view.state.tr.insertText(r, t, i);
  return {
    inputTransaction: o,
    tr: ti.create({
      doc: o.doc,
      selection: o.selection,
      storedMarks: o.storedMarks
    }).tr
  };
}
function Db(n) {
  const { editor: e, from: t, to: i, text: r, rule: s, match: o, plugin: a, insertText: l } = n, { view: c } = e, { inputTransaction: d, tr: f } = Ab({
    editor: e,
    from: t,
    to: i,
    text: r,
    insertText: l
  }), h = d ? t + r.length : i, p = so({
    state: c.state,
    transaction: f
  }), m = {
    from: t - (o[0].length - r.length),
    to: h
  }, { commands: y, chain: v, can: w } = new mr({
    editor: e,
    state: p
  });
  return s.handler({
    state: p,
    range: m,
    match: o,
    commands: y,
    chain: v,
    can: w
  }) === null || !f.steps.length ? !1 : (d && (c.dispatch(d), !c.state.doc.eq(d.doc)) || (Oi(f), f.setMeta("inputRule", !0), s.undoable && f.setMeta(a, {
    transform: f,
    from: t,
    to: h,
    text: r
  }), c.dispatch(f)), !0);
}
function Ib(n, e, t) {
  const i = e[0].length - t.length;
  if (i <= 0) return !0;
  const r = n.parentOffset - i;
  return r >= 0 && n.parent.textBetween(r, n.parentOffset) === e[0].slice(0, i);
}
function Es(n) {
  var e;
  const { editor: t, from: i, to: r, text: s, rules: o, plugin: a, insertText: l } = n, { view: c } = t;
  if (c.composing) return !1;
  const d = c.state.doc.resolve(i);
  if (d.parent.type.spec.code || !((e = d.nodeBefore || d.nodeAfter) === null || e === void 0) && e.marks.find((h) => h.type.spec.code)) return !1;
  const f = Ty(d) + s;
  for (const h of o) {
    const p = Ob(f, h.find);
    if (!(!p || !Ib(d, p, s)) && Db({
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
function _b(n) {
  const { editor: e, rules: t } = n, i = new pn({
    state: {
      init() {
        return null;
      },
      apply(r, s, o) {
        const a = r.getMeta(i);
        if (a) return a;
        const l = r.getMeta("applyInputRules");
        return l && setTimeout(() => {
          let { text: c } = l;
          typeof c == "string" ? c = c : c = Pa(E.from(c), o.schema);
          const { from: d } = l, f = d + c.length;
          Es({
            editor: e,
            from: d,
            to: f,
            text: c,
            rules: t,
            plugin: i
          });
        }), r.selectionSet || r.docChanged ? null : s;
      }
    },
    props: {
      handleTextInput(r, s, o, a) {
        return Es({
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
        s && Es({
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
        return o ? Es({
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
var Fa = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...De(j(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...De(j(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => ju(this.options, n)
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
}, Rb = class Wu extends Fa {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Wu(t);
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
}, Pb = class {
  constructor(n) {
    this.find = n.find, this.handler = n.handler;
  }
};
const zb = (n, e, t) => {
  if (Ia(e)) return [...n.matchAll(e)];
  const i = e(n, t);
  return i ? i.map((r) => {
    const s = [r.text];
    return s.index = r.index, s.input = n, s.data = r.data, r.replaceWith && (r.text.includes(r.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), s.push(r.replaceWith)), s;
  }) : [];
};
function Bb(n) {
  const { editor: e, state: t, from: i, to: r, rule: s, pasteEvent: o, dropEvent: a } = n, { commands: l, chain: c, can: d } = new mr({
    editor: e,
    state: t
  }), f = [];
  return t.doc.nodesBetween(i, r, (h, p) => {
    var m, y, v, w;
    if (!((m = h.type) === null || m === void 0 || (m = m.spec) === null || m === void 0) && m.code || !(h.isText || h.isTextblock || h.isInline)) return;
    const P = (y = (v = (w = h.content) === null || w === void 0 ? void 0 : w.size) !== null && v !== void 0 ? v : h.nodeSize) !== null && y !== void 0 ? y : 0, D = Math.max(i, p), V = Math.min(r, p + P);
    if (D >= V) return;
    const se = h.isText ? h.text || "" : h.textBetween(D - p, V - p, void 0, "￼");
    zb(se, s.find, o).forEach((be) => {
      if (be.index === void 0) return;
      const J = D + be.index + 1, Z = J + be[0].length, q = {
        from: t.tr.mapping.map(J),
        to: t.tr.mapping.map(Z)
      }, $ = s.handler({
        state: t,
        range: q,
        match: be,
        commands: l,
        chain: c,
        can: d,
        pasteEvent: o,
        dropEvent: a
      });
      f.push($);
    });
  }), f.every((h) => h !== null);
}
let lr = null;
const Lb = (n) => {
  var e;
  const t = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
  return (e = t.clipboardData) === null || e === void 0 || e.setData("text/html", n), t;
};
function Fb(n) {
  const { editor: e, rules: t } = n;
  let i = null, r = !1, s = !1, o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, a;
  try {
    a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    a = null;
  }
  const l = ({ state: c, from: d, to: f, rule: h, pasteEvt: p }) => {
    const m = c.tr, y = so({
      state: c,
      transaction: m
    });
    if (!(!Bb({
      editor: e,
      state: y,
      from: Math.max(d - 1, 0),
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
    lr === e && (lr = null);
  }), t.map((c) => new pn({
    view(d) {
      const f = (p) => {
        var m;
        i = !((m = d.dom.parentElement) === null || m === void 0) && m.contains(p.target) ? d.dom.parentElement : null, i && (lr = e);
      }, h = () => {
        lr && (lr = null);
      };
      return window.addEventListener("dragstart", f), window.addEventListener("dragend", h), { destroy() {
        window.removeEventListener("dragstart", f), window.removeEventListener("dragend", h);
      } };
    },
    props: { handleDOMEvents: {
      drop: (d, f) => {
        if (s = i === d.dom.parentElement, a = f, !s) {
          const h = lr;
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
      paste: (d, f) => {
        var h;
        const p = (h = f.clipboardData) === null || h === void 0 ? void 0 : h.getData("text/html");
        return o = f, r = !!(p != null && p.includes("data-pm-slice")), !1;
      }
    } },
    appendTransaction: (d, f, h) => {
      const p = d[0], m = p.getMeta("uiEvent") === "paste" && !r, y = p.getMeta("uiEvent") === "drop" && !s, v = p.getMeta("applyPasteRules"), w = !!v;
      if (!m && !y && !w) return;
      if (w) {
        let { text: V } = v;
        typeof V == "string" ? V = V : V = Pa(E.from(V), h.schema);
        const { from: se } = v, be = se + V.length, J = Lb(V);
        return l({
          rule: c,
          state: h,
          from: se,
          to: { b: be },
          pasteEvt: J
        });
      }
      const P = f.doc.content.findDiffStart(h.doc.content), D = f.doc.content.findDiffEnd(h.doc.content);
      if (!(!Sb(P) || !D || P === D.b))
        return l({
          rule: c,
          state: h,
          from: P,
          to: D,
          pasteEvt: o
        });
    }
  }));
}
var co = class {
  constructor(n, e) {
    this.splittableMarks = [], this.nonClearableMarks = [], this.decorationManager = null, this.editor = e, this.baseExtensions = n, this.extensions = Mu(n), this.hasSchemaSpec = e.options.schemaSpec !== void 0, this.schema = xy(this.extensions, e, e.options.schemaSpec), this.setupExtensions();
  }
  /**
  * Get all commands from the extensions.
  * @returns An object with all commands where the key is the command name and the value is the command function
  */
  get commands() {
    return this.extensions.reduce((n, e) => {
      const t = j(e, "addCommands", {
        name: e.name,
        options: e.options,
        storage: this.editor.extensionStorage[e.name],
        editor: this.editor,
        type: ar(e.name, this.schema)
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
    const { editor: n } = this, e = Kr([...this.extensions].reverse()).flatMap((i) => {
      const r = {
        name: i.name,
        options: i.options,
        storage: this.editor.extensionStorage[i.name],
        editor: n,
        type: ar(i.name, this.schema)
      }, s = [], o = j(i, "addKeyboardShortcuts", r);
      let a = {};
      if (i.type === "mark" && j(i, "exitable", r) && (a.ArrowRight = () => Rb.handleExit({
        editor: n,
        mark: i
      })), o) {
        const h = Object.fromEntries(Object.entries(o()).map(([p, m]) => [p, () => m({ editor: n })]));
        a = {
          ...a,
          ...h
        };
      }
      const l = dg(a);
      s.push(l);
      const c = j(i, "addInputRules", r);
      if (wc(i, n.options.enableInputRules) && c) {
        const h = c();
        if (h && h.length) {
          const p = _b({
            editor: n,
            rules: h
          }), m = Array.isArray(p) ? p : [p];
          s.push(...m);
        }
      }
      const d = j(i, "addPasteRules", r);
      if (wc(i, n.options.enablePasteRules) && d) {
        const h = d();
        if (h && h.length) {
          const p = Fb({
            editor: n,
            rules: h
          });
          s.push(...p);
        }
      }
      const f = j(i, "addProseMirrorPlugins", r);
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
      const r = j(i, "addDecorations", {
        name: i.name,
        options: i.options,
        storage: this.editor.extensionStorage[i.name],
        editor: e,
        type: ar(i.name, this.schema)
      });
      r && t.push({
        name: i.name,
        addDecorations: r
      });
    }), this.decorationManager = new wb({
      editor: e,
      entries: t
    }), this.decorationManager.plugin;
  }
  /**
  * Get all attributes from the extensions.
  * @returns An array of attributes
  */
  get attributes() {
    const n = za(this.extensions);
    return this.hasSchemaSpec ? Su(n, this.schema) : n;
  }
  /**
  * Get all node views from the extensions.
  * @returns An object with all node views where the key is the node name and the value is the node view function
  */
  get nodeViews() {
    const { editor: n } = this, { nodeExtensions: e } = wr(this.extensions);
    return Object.fromEntries(e.filter((t) => !!j(t, "addNodeView")).map((t) => {
      const i = this.attributes.filter((a) => a.type === t.name), r = j(t, "addNodeView", {
        name: t.name,
        options: t.options,
        storage: this.editor.extensionStorage[t.name],
        editor: n,
        type: Nt(t.name, this.schema)
      });
      if (!r) return [];
      const s = r();
      if (!s) return [];
      const o = (a, l, c, d, f) => {
        const h = Gs(a, i);
        return s({
          node: a,
          view: l,
          getPos: c,
          decorations: d,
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
    return Kr([...this.extensions].reverse()).reduceRight((t, i) => {
      const r = {
        name: i.name,
        options: i.options,
        storage: this.editor.extensionStorage[i.name],
        editor: e,
        type: ar(i.name, this.schema)
      }, s = j(i, "dispatchTransaction", r);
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
    return Kr([...this.extensions]).reduce((t, i) => {
      const r = {
        name: i.name,
        options: i.options,
        storage: this.editor.extensionStorage[i.name],
        editor: e,
        type: ar(i.name, this.schema)
      }, s = j(i, "transformPastedHTML", r);
      return s ? (o, a) => {
        const l = t(o, a);
        return s.call(r, l);
      } : t;
    }, n || ((t) => t));
  }
  get markViews() {
    const { editor: n } = this, { markExtensions: e } = wr(this.extensions);
    return Object.fromEntries(e.filter((t) => !!j(t, "addMarkView")).map((t) => {
      const i = this.attributes.filter((o) => o.type === t.name), r = j(t, "addMarkView", {
        name: t.name,
        options: t.options,
        storage: this.editor.extensionStorage[t.name],
        editor: n,
        type: oi(t.name, this.schema)
      });
      if (!r) return [];
      const s = (o, a, l) => {
        const c = Gs(o, i);
        return r()({
          mark: o,
          view: a,
          inline: l,
          editor: n,
          extension: t,
          HTMLAttributes: c,
          updateAttributes: (d) => {
            Tb(o, n, d);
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
        type: ar(e.name, this.schema)
      };
      if (e.type === "mark") {
        var i, r;
        (!((i = De(j(e, "keepOnSplit", t))) !== null && i !== void 0) || i) && this.splittableMarks.push(e.name), !((r = De(j(e, "clearable", t))) !== null && r !== void 0) || r || this.nonClearableMarks.push(e.name);
      }
      const s = j(e, "onBeforeCreate", t), o = j(e, "onCreate", t), a = j(e, "onUpdate", t), l = j(e, "onSelectionUpdate", t), c = j(e, "onTransaction", t), d = j(e, "onFocus", t), f = j(e, "onBlur", t), h = j(e, "onDestroy", t);
      s && this.editor.on("beforeCreate", s), o && this.editor.on("create", o), a && this.editor.on("update", a), l && this.editor.on("selectionUpdate", l), c && this.editor.on("transaction", c), d && this.editor.on("focus", d), f && this.editor.on("blur", f), h && this.editor.on("destroy", h);
    });
  }
};
co.resolve = Mu;
co.sort = Kr;
co.flatten = Ra;
var Hn = class Uu extends Fa {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Uu(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
const Vb = Hn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new pn({
      key: new _n("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: i, selection: r } = e, s = Nu(t), { blockSeparator: o } = this.options, a = {
          ...o !== void 0 ? { blockSeparator: o } : {},
          textSerializers: s
        };
        return [...r.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => Eu(i, {
          from: l.pos,
          to: c.pos
        }, a)).join(o ?? `

`);
      } }
    })];
  }
}), jb = Hn.create({
  name: "commands",
  addCommands() {
    return { ...ob };
  }
}), Wb = Hn.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, i;
    const r = () => {
      var s, o, a;
      if ((s = (o = this.editor.options.coreExtensionOptions) === null || o === void 0 || (o = o.delete) === null || o === void 0 || (a = o.filterTransaction) === null || a === void 0 ? void 0 : a.call(o, n)) !== null && s !== void 0 ? s : n.getMeta("y-sync$")) return;
      const l = fy(n.before, [n, ...e]);
      Tu(l).forEach((d) => {
        l.mapping.mapResult(d.oldRange.from).deletedAfter && l.mapping.mapResult(d.oldRange.to).deletedBefore && l.before.nodesBetween(d.oldRange.from, d.oldRange.to, (f, h) => {
          const p = h + f.nodeSize - 2, m = d.oldRange.from <= h && p <= d.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: f,
            from: h,
            to: p,
            newFrom: l.mapping.map(h),
            newTo: l.mapping.map(p),
            deletedRange: d.oldRange,
            newRange: d.newRange,
            partial: !m,
            editor: this.editor,
            transaction: n,
            combinedTransform: l
          });
        });
      });
      const c = l.mapping;
      l.steps.forEach((d, f) => {
        if (d instanceof Un) {
          var h, p;
          const m = c.slice(f).map(d.from, -1), y = c.slice(f).map(d.to), v = c.invert().map(m, -1), w = c.invert().map(y), P = m > 0 ? (h = l.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some((V) => V.eq(d.mark)) : !1, D = (p = l.doc.nodeAt(y)) === null || p === void 0 ? void 0 : p.marks.some((V) => V.eq(d.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: d.mark,
            from: d.from,
            to: d.to,
            deletedRange: {
              from: v,
              to: w
            },
            newRange: {
              from: m,
              to: y
            },
            partial: !!(D || P),
            editor: this.editor,
            transaction: n,
            combinedTransform: l
          });
        }
      });
    };
    !((t = (i = this.editor.options.coreExtensionOptions) === null || i === void 0 || (i = i.delete) === null || i === void 0 ? void 0 : i.async) !== null && t !== void 0) || t ? setTimeout(r, 0) : r();
  }
}), Ub = Hn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new pn({
      key: new _n("tiptapDrop"),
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
}), Kb = Hn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new pn({
      key: new _n("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
}), qb = new _n("focusEvents"), Hb = Hn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new pn({
      key: qb,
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
}), Jb = Hn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: o }) => [
      () => o.undoInputRule(),
      () => o.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: d, $anchor: f } = l, { pos: h, parent: p } = f, m = f.parent.isTextblock && h > 0 ? a.doc.resolve(h - 1) : f, y = m.parent.type.spec.isolating, v = f.pos - f.parentOffset, w = y && m.parent.childCount === 1 ? v === f.pos : ge.atStart(c).from === h;
        return !d || !p.type.isTextblock || p.textContent.length || !w || w && f.parent.type.name === "paragraph" ? !1 : o.clearNodes();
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
    return Ys() || wu() ? s : r;
  },
  addProseMirrorPlugins() {
    return [new pn({
      key: new _n("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((p) => p.getMeta("composition"))) return;
        const i = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), r = n.some((p) => p.getMeta("preventClearDocument"));
        if (!i || r) return;
        const { empty: s, from: o, to: a } = e.selection, l = ge.atStart(e.doc).from, c = ge.atEnd(e.doc).to;
        if (s || !(o === l && a === c) || !Ba(t.doc)) return;
        const d = t.tr, f = so({
          state: t,
          transaction: d
        }), { commands: h } = new mr({
          editor: this.editor,
          state: f
        });
        if (h.clearNodes(), !!d.steps.length)
          return d;
      }
    })];
  }
}), $b = Hn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new pn({
      key: new _n("tiptapPaste"),
      props: { handlePaste: (n, e, t) => {
        this.editor.emit("paste", {
          editor: this.editor,
          event: e,
          slice: t
        });
      } }
    })];
  }
}), Yb = Hn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new pn({
      key: new _n("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
}), Gb = Hn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = wr(this.extensions);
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
    return [new pn({
      key: new _n("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
let Oc = !1;
function Xb(n) {
  if (Oc) return;
  Oc = !0;
  let e;
  try {
    const t = dt.fromJSON(n, {
      from: 0,
      to: 0
    });
    if (!Dy(t)) return;
    e = t.slice.content;
  } catch {
    return;
  }
  e instanceof E || console.warn("[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.");
}
var Qb = class Fr {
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
    return new Fr(t, this.editor);
  }
  get before() {
    let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.from - 3)), new Fr(e, this.editor);
  }
  get after() {
    let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.to + 3)), new Fr(e, this.editor);
  }
  get children() {
    const e = [];
    return this.node.content.forEach((t, i) => {
      const r = t.isBlock && !t.isTextblock, s = t.isAtom && !t.isText, o = t.isInline, a = this.pos + i + (s ? 0 : 1);
      if (a < 0 || a > this.resolvedPos.doc.nodeSize - 2) return;
      const l = this.resolvedPos.doc.resolve(a);
      if (!r && !o && l.depth <= this.depth) return;
      const c = new Fr(l, this.editor, r, r || o ? t : null);
      r && (c.actualDepth = this.depth + 1), e.push(c);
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
const Zb = `.ProseMirror {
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
var Ak = class extends cb {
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
      getUpdatedPosition: Iy,
      createMappablePosition: _y
    }, this.setOptions(n), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: t, slice: i, moved: r }) => this.options.onDrop(t, i, r)), this.on("paste", ({ event: t, slice: i }) => this.options.onPaste(t, i)), this.on("delete", this.options.onDelete);
    const e = this.createDoc();
    if (!this.editorState) {
      const t = ca(e, this.options.autofocus);
      this.editorState = ti.create({
        doc: e,
        schema: this.schema,
        selection: t || void 0
      });
    }
    Xb(this.schema), this.options.element && this.mount(this.options.element);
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
    return this.commandManager ? this.commandManager.chain() : mr.createFakeChain();
  }
  /**
  * Check if a command or a command chain can be executed. Without executing it.
  */
  can() {
    return this.commandManager ? this.commandManager.can() : mr.createFallbackCan();
  }
  /**
  * Inject CSS styles.
  */
  injectCSS() {
    this.options.injectCSS && typeof document < "u" && (this.css = xb(Zb, this.options.injectNonce));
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
    return Pu && !this.hasWarnedStaleDecorationRead && lb(this) && (this.hasWarnedStaleDecorationRead = !0, console.warn("[tiptap warn]: `editor.state` was read while decoration `create()` was running. It returns the pre-transaction document. Use the `state` argument passed to `create()` instead. Helpers like `editor.isActive()` read `editor.state` too, so pass `state` to their standalone versions instead of calling them on the editor.")), this.editorView && (this.editorState = this.view.state), this.editorState;
  }
  /**
  * Register a ProseMirror plugin.
  *
  * @param plugin A ProseMirror plugin
  * @param handlePlugins Control how to merge the plugin into the existing plugins.
  * @returns The new editor state
  */
  registerPlugin(n, e) {
    const t = ua(e) ? e(n, [...this.state.plugins]) : [...this.state.plugins, n], i = this.state.reconfigure({ plugins: t });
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
      Kb,
      Vb.configure({ blockSeparator: (n = this.options.coreExtensionOptions) === null || n === void 0 || (n = n.clipboardTextSerializer) === null || n === void 0 ? void 0 : n.blockSeparator }),
      jb,
      Hb,
      Jb,
      Yb.configure({ value: (e = this.options.coreExtensionOptions) === null || e === void 0 || (e = e.tabindex) === null || e === void 0 ? void 0 : e.value }),
      Ub,
      $b,
      Wb,
      Gb.configure({ direction: this.options.textDirection })
    ].filter((i) => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[i.name] !== !1 : !0) : [], ...this.options.extensions].filter((i) => [
      "extension",
      "node",
      "mark"
    ].includes(i == null ? void 0 : i.type));
    this.extensionManager = new co(t, this);
  }
  /**
  * Creates an command manager.
  */
  createCommandManager() {
    this.commandManager = new mr({ editor: this });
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
      n = da(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
    } catch (e) {
      if (!(e instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(e.message)) throw e;
      const t = da(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: !1 });
      return this.editorState = ti.create({
        doc: t,
        schema: this.schema,
        selection: ca(t, this.options.autofocus) || void 0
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
    return ua(e) ? (t) => ({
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
    this.editorView = new lu(n, {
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
      n.steps.forEach((c) => {
        var d;
        return (d = this.capturedTransaction) === null || d === void 0 ? void 0 : d.step(c);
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
    const o = t.findLast((c) => c.getMeta("focus") || c.getMeta("blur")), a = o == null ? void 0 : o.getMeta("focus"), l = o == null ? void 0 : o.getMeta("blur");
    a && this.emit("focus", {
      editor: this,
      event: a.event,
      transaction: o
    }), l && this.emit("blur", {
      editor: this,
      event: l.event,
      transaction: o
    }), !(n.getMeta("preventUpdate") || !t.some((c) => c.docChanged) || s.doc.eq(e.doc)) && this.emit("update", {
      editor: this,
      transaction: n,
      appendedTransactions: t.slice(1)
    });
  }
  /**
  * Get attributes of the currently selected node or mark.
  */
  getAttributes(n) {
    return My(this.state, n);
  }
  isActive(n, e) {
    const t = typeof n == "string" ? n : null, i = typeof n == "string" ? e : n;
    return Oy(this.state, t, i);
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
    return Pa(this.state.doc.content, this.schema);
  }
  /**
  * Get the document as text.
  */
  getText(n) {
    const { blockSeparator: e = `

`, textSerializers: t = {} } = n || {};
    return Sy(this.state.doc, {
      blockSeparator: e,
      textSerializers: {
        ...Nu(this.schema),
        ...t
      }
    });
  }
  /**
  * Check if there is no content.
  */
  get isEmpty() {
    return Ba(this.state.doc);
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
    return new Qb(e, this, !1, t);
  }
  get $doc() {
    return this.$pos(0);
  }
};
function Dk(n) {
  return new lo({
    find: n.find,
    handler: ({ state: e, range: t, match: i }) => {
      const r = De(n.getAttributes, void 0, i);
      if (r === !1 || r === null) return null;
      const { tr: s } = e, o = i[i.length - 1], a = i[0];
      if (o) {
        const l = a.search(/\S/), c = t.from + a.indexOf(o), d = c + o.length;
        if (Ou(t.from, t.to, e.doc).filter((h) => h.mark.type.excluded.find((p) => p === n.type && p !== h.mark.type)).filter((h) => h.to > c).length) return null;
        d < t.to && s.delete(d, t.to), c > t.from && s.delete(t.from + l, c);
        const f = t.from + l + o.length;
        s.addMark(t.from + l, f, n.type.create(r || {})), s.removeStoredMark(n.type);
      }
    },
    undoable: n.undoable
  });
}
function Ik(n) {
  return new lo({
    find: n.find,
    handler: ({ state: e, range: t, match: i }) => {
      const r = De(n.getAttributes, void 0, i) || {}, { tr: s } = e, o = t.from;
      let a = t.to;
      const l = n.type.create(r);
      if (i[1]) {
        let c = o + i[0].lastIndexOf(i[1]);
        c > a ? c = a : a = c + i[1].length;
        const d = i[0][i[0].length - 1];
        s.insertText(d, o + i[0].length - 1), s.replaceWith(c, a, l);
      } else if (i[0]) {
        const c = n.type.isInline ? o : o - 1;
        s.insert(c, n.type.create(r)).delete(s.mapping.map(o), s.mapping.map(a));
      }
      s.scrollIntoView();
    },
    undoable: n.undoable
  });
}
function _k(n) {
  return new lo({
    find: n.find,
    handler: ({ state: e, range: t, match: i }) => {
      const r = e.doc.resolve(t.from), s = De(n.getAttributes, void 0, i) || {};
      if (!r.node(-1).canReplaceWith(r.index(-1), r.indexAfter(-1), n.type)) return null;
      e.tr.delete(t.from, t.to).setBlockType(t.from, t.from, n.type, s);
    },
    undoable: n.undoable
  });
}
function Rk(n) {
  return new lo({
    find: n.find,
    handler: ({ state: e, range: t, match: i, chain: r }) => {
      const s = De(n.getAttributes, void 0, i) || {}, o = e.tr.delete(t.from, t.to), a = o.doc.resolve(t.from).blockRange(), l = a && ya(a, n.type, s);
      if (!l) return null;
      if (o.wrap(a, l), n.keepMarks && n.editor) {
        const { selection: d, storedMarks: f } = e, { splittableMarks: h } = n.editor.extensionManager, p = f || d.$to.parentOffset && d.$from.marks();
        if (p) {
          const m = p.filter((y) => h.includes(y.type.name));
          o.ensureMarks(m);
        }
      }
      if (n.keepAttributes) {
        const d = n.type.name === "bulletList" || n.type.name === "orderedList" ? "listItem" : "taskList";
        r().updateAttributes(d, s).run();
      }
      const c = o.doc.resolve(t.from - 1).nodeBefore;
      c && c.type === n.type && Ni(o.doc, t.from - 1) && (!n.joinPredicate || n.joinPredicate(i, c)) && o.join(t.from - 1);
    },
    undoable: n.undoable
  });
}
var Va = class Ku extends Fa {
  constructor(...e) {
    super(...e), this.type = "node";
  }
  /**
  * Create a new Node instance
  * @param config - Node configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ku(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
function Pk(n) {
  return new Pb({
    find: n.find,
    handler: ({ state: e, range: t, match: i, pasteEvent: r }) => {
      const s = De(n.getAttributes, void 0, i, r);
      if (s === !1 || s === null) return null;
      const { tr: o } = e, a = i[i.length - 1], l = i[0];
      let c = t.to;
      if (a) {
        const d = l.search(/\S/), f = t.from + l.indexOf(a), h = f + a.length;
        if (Ou(t.from, t.to, e.doc).filter((p) => p.mark.type.excluded.find((m) => m === n.type && m !== p.mark.type)).filter((p) => p.to > f).length) return null;
        h < t.to && o.delete(h, t.to), f > t.from && o.delete(t.from + d, f), c = t.from + d + a.length, o.addMark(t.from + d, c, n.type.create(s || {})), i.index !== void 0 && i.input !== void 0 && i.index + i[0].length >= i.input.length || o.removeStoredMark(n.type);
      }
    }
  });
}
function Er(n) {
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
function Xs(n, e) {
  return Number.isInteger(n) && Number.isInteger(e) && n > 0 && e > 0 && n <= 2e7 && e <= 2e7 && n * e <= 2e7;
}
function ts(n = {}) {
  const e = Xs(n.naturalWidth, n.naturalHeight);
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
function qu(n, e = Er) {
  const t = ts(n), i = { class: "content-image", "data-type": "imageBlock", "data-size": ["small", "medium", "full"].includes(n.size) ? n.size : "full" };
  t.width !== null && (i["data-width"] = String(t.width), i.style = "--image-width: " + t.width + "%"), t.rotation && (i["data-rotation"] = String(t.rotation)), t.flipX && (i["data-flip-x"] = "true"), t.flipY && (i["data-flip-y"] = "true"), t.imageAlign !== "center" && (i["data-image-align"] = t.imageAlign);
  const r = { class: "image-frame" };
  return t.naturalWidth !== null && (i["data-natural-width"] = String(t.naturalWidth), i["data-natural-height"] = String(t.naturalHeight), r.class += " has-dimensions", r.style = "--image-aspect: " + t.naturalWidth + " / " + t.naturalHeight + "; --image-ratio: " + t.naturalWidth / t.naturalHeight), {
    figureAttrs: i,
    frameAttrs: r,
    imageAttrs: { src: e(n.src) ? n.src : null, alt: n.alt || "", loading: "lazy", decoding: "async", draggable: "false" }
  };
}
function ev(n, e, t, i = "right", r = "center") {
  const s = Number.isFinite(n) ? n : 100;
  return !Number.isFinite(e) || !Number.isFinite(t) || t <= 0 ? Math.max(10, Math.min(100, Math.round(s))) : Math.max(10, Math.min(100, Math.round(s + (i === "left" ? -1 : 1) * (r === "center" ? 2 : 1) * e / t * 100)));
}
function tv(n, e, t = {}) {
  return ({ state: i, tr: r, dispatch: s }) => {
    if (!Number.isInteger(n) || n < 0 || n >= i.doc.content.size) return !1;
    const o = i.doc.nodeAt(n);
    if ((o == null ? void 0 : o.type.name) !== "image") return !1;
    const a = { ...o.attrs, ...ts(o.attrs) };
    if ("naturalWidth" in t || "naturalHeight" in t) {
      if (!Xs(t.naturalWidth, t.naturalHeight)) return !1;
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
    return [90, 270].includes(a.rotation) && !Xs(a.naturalWidth, a.naturalHeight) || Object.keys(a).every((l) => a[l] === o.attrs[l]) ? !1 : (s && (r.setNodeMarkup(n, null, a).setSelection(G.create(r.doc, n)), s(Oi(r).scrollIntoView())), !0);
  };
}
function Wo(n, e, t = {}) {
  for (const i of Object.keys(t)) i in e || n.removeAttribute(i);
  for (const [i, r] of Object.entries(e))
    r == null ? n.removeAttribute(i) : n.getAttribute(i) !== String(r) && n.setAttribute(i, String(r));
  return e;
}
class nv {
  constructor({ node: e, editor: t, view: i, getPos: r, isImageSource: s }) {
    Object.assign(this, { node: e, editor: t, view: i, getPos: r, isImageSource: s }), this.dom = document.createElement("figure"), this.dom.contentEditable = "false", this.frame = document.createElement("div"), this.image = document.createElement("img"), this.caption = document.createElement("figcaption"), this.frame.append(this.image), this.dom.append(this.frame, this.caption), this.toolbar = document.createElement("div"), this.toolbar.className = "image-tools image-ui", this.toolbar.setAttribute("role", "toolbar"), this.toolbar.setAttribute("aria-label", "Image adjustments"), this.dom.append(this.toolbar), this.buttons = [];
    for (const [d, f, h] of [
      ["rotateLeft", "Rotate image left", "↶"],
      ["rotateRight", "Rotate image right", "↷"],
      ["flipX", "Flip image horizontally", "⇆"],
      ["flipY", "Flip image vertically", "⇅"],
      ["reset", "Reset image adjustments", "⟲"]
    ]) {
      const p = document.createElement("button");
      p.type = "button", p.textContent = h, p.title = f, p.setAttribute("aria-label", f), p.addEventListener("pointerdown", (m) => m.preventDefault()), p.addEventListener("click", () => this.adjust(d)), this.toolbar.append(p), this.buttons.push({ button: p, action: d });
    }
    this.alignmentButtons = [];
    const o = document.createElement("div");
    o.className = "image-alignment-tools", o.setAttribute("role", "group"), o.setAttribute("aria-label", "Image alignment");
    for (const d of ["left", "center", "right"]) {
      const f = document.createElement("button");
      f.type = "button", f.title = "Align image " + d, f.setAttribute("aria-label", f.title);
      const h = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      for (const [y, v] of Object.entries({ viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", "stroke-width": "1.7", "aria-hidden": "true" })) h.setAttribute(y, v);
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path"), m = d === "left" ? 3 : d === "center" ? 7 : 11;
      p.setAttribute("d", "M3 4h18 M" + m + " 8h10v8H" + m + "z M3 20h18"), h.append(p), f.append(h), f.addEventListener("pointerdown", (y) => y.preventDefault()), f.addEventListener("click", () => this.adjust("align", { imageAlign: d })), o.append(f), this.alignmentButtons.push({ button: f, align: d });
    }
    this.toolbar.append(o), this.captionButton = document.createElement("button"), this.captionButton.type = "button", this.captionButton.className = "image-caption-toggle", this.captionButton.addEventListener("pointerdown", (d) => d.preventDefault()), this.captionButton.addEventListener("click", () => this.editCaption()), this.toolbar.append(this.captionButton), this.captionEditor = document.createElement("div"), this.captionEditor.className = "image-caption-editor image-ui", this.captionEditor.hidden = !0;
    const a = document.createElement("label");
    a.textContent = "Image caption", this.captionInput = document.createElement("textarea"), this.captionInput.rows = 2, this.captionInput.maxLength = 2e3, this.captionInput.placeholder = "Write a caption…", a.append(this.captionInput);
    const l = document.createElement("div");
    l.className = "image-caption-actions", this.captionSave = document.createElement("button"), this.captionSave.type = "button", this.captionSave.textContent = "Save caption", this.captionSave.title = "Save caption · Ctrl/⌘+Enter", this.captionSave.addEventListener("click", () => this.finishCaption(!0, !0)), this.captionCancel = document.createElement("button"), this.captionCancel.type = "button", this.captionCancel.textContent = "Cancel", this.captionCancel.addEventListener("click", () => this.finishCaption(!1, !0)), l.append(this.captionSave, this.captionCancel), this.captionEditor.append(a, l), this.dom.append(this.captionEditor);
    const c = () => {
      const d = [...this.captionInput.value];
      d.length > 1e3 && (this.captionInput.value = d.slice(0, 1e3).join(""));
    };
    this.captionInput.addEventListener("input", (d) => {
      d.isComposing || c();
    }), this.captionInput.addEventListener("compositionend", c), this.captionInput.addEventListener("keydown", (d) => {
      d.isComposing || d.keyCode === 229 || (d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), this.finishCaption(!1, !0)), d.key === "Enter" && !d.isComposing && (d.ctrlKey || d.metaKey) && (d.preventDefault(), this.finishCaption(!0, !0)), d.key.toLowerCase() === "s" && (d.ctrlKey || d.metaKey) && this.finishCaption(!0, !1));
    }), this.captionEditor.addEventListener("focusout", (d) => {
      this.editingCaption && !this.captionEditor.contains(d.relatedTarget) && this.finishCaption(!0, !1);
    }), this.caption.classList.add("image-caption-display"), this.caption.addEventListener("click", () => this.editCaption()), this.caption.addEventListener("keydown", (d) => {
      (d.key === "Enter" || d.key === " ") && (d.preventDefault(), this.editCaption());
    }), this.widthLabel = document.createElement("span"), this.widthLabel.className = "image-width-label", this.toolbar.append(this.widthLabel), this.status = document.createElement("span"), this.status.className = "sr-only", this.status.setAttribute("role", "status"), this.dom.append(this.status), this.handles = [];
    for (const d of ["left", "right"]) {
      const f = document.createElement("button");
      f.type = "button", f.className = "image-resize-handle image-resize-" + d + " image-ui", f.setAttribute("aria-label", "Resize image from " + d), f.title = "Drag to resize · Left/Right arrows adjust width · Shift changes by 10%", f.addEventListener("pointerdown", (h) => this.startResize(h, d)), f.addEventListener("keydown", (h) => {
        if (!this.editor.isEditable || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(h.key)) return;
        h.preventDefault(), h.stopPropagation();
        const p = this.percent(), m = h.key === "Home" ? 10 : h.key === "End" ? 100 : Math.max(10, Math.min(100, p + (h.key === "ArrowRight" ? 1 : -1) * (h.shiftKey ? 10 : 1)));
        this.adjust("resize", { width: m });
      }), this.dom.append(f), this.handles.push({ handle: f, side: d });
    }
    this.onLoad = () => {
      Xs(this.image.naturalWidth, this.image.naturalHeight) && (this.dimensions = { naturalWidth: this.image.naturalWidth, naturalHeight: this.image.naturalHeight }, this.paint());
    }, this.onError = () => {
      this.dimensions = null, this.paint();
    }, this.image.addEventListener("load", this.onLoad), this.image.addEventListener("error", this.onError), this.onTransaction = ({ transaction: d }) => {
      this.resizing && d.docChanged && this.finishResize(!1), this.controls();
    }, t.on("transaction", this.onTransaction), this.observer = new ResizeObserver(() => this.controls()), this.observer.observe(this.frame), this.frameId = requestAnimationFrame(() => {
      this.dom.parentElement && this.observer.observe(this.dom.parentElement), this.controls();
    }), this.paint();
  }
  percent() {
    return ts(this.node.attrs).width ?? { small: 45, medium: 70, full: 100 }[this.node.attrs.size] ?? 100;
  }
  knownDimensions() {
    const e = ts(this.node.attrs);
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
    const e = { ...this.node.attrs, ...this.knownDimensions() || {} }, t = qu(e, this.isImageSource);
    this.figureAttrs = Wo(this.dom, t.figureAttrs, this.figureAttrs), this.dom.contentEditable = "false", this.dom.classList.toggle("ProseMirror-selectednode", !!this.selected), this.dom.classList.toggle("image-is-resizing", !!this.resizing), this.dom.classList.toggle("image-is-captioning", !!this.editingCaption), this.frameAttrs = Wo(this.frame, t.frameAttrs, this.frameAttrs), this.image.getAttribute("src") !== t.imageAttrs.src && (this.dimensions = null), this.imageAttrs = Wo(this.image, t.imageAttrs, this.imageAttrs), this.caption.textContent = this.node.attrs.caption || "", this.caption.hidden = !this.node.attrs.caption || !!this.editingCaption, this.captionEditor.hidden = !this.editingCaption, this.resizing && this.dom.style.setProperty("--image-width", this.resizing.width + "%"), this.controls();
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
    var l, c;
    if (!this.editor.isEditable) return !1;
    const r = this.getPos();
    if (typeof r != "number") return !1;
    const s = this.dom.contains(document.activeElement) && ((c = (l = document.activeElement).closest) != null && c.call(l, ".image-ui")) ? document.activeElement : null, o = { ...this.knownDimensions() || {}, ...t }, a = this.editor.commands.command(tv(r, e, o));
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
      s.width = ev(s.startWidth, r.clientX - s.startX, s.containerWidth, s.side, s.align), this.dom.style.setProperty("--image-width", s.width + "%"), this.widthLabel.textContent = s.width + "%";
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
const zk = Va.create({
  name: "image",
  group: "block",
  atom: !0,
  selectable: !0,
  addOptions() {
    return { isImageSource: Er };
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
        ...ts({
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
    const { figureAttrs: e, frameAttrs: t, imageAttrs: i } = qu(n.attrs, this.options.isImageSource);
    return [
      "figure",
      { ...e, contenteditable: "false" },
      ["div", t, ["img", i]],
      ...n.attrs.caption ? [["figcaption", n.attrs.caption]] : []
    ];
  },
  addNodeView() {
    return (n) => new nv({ ...n, isImageSource: this.options.isImageSource });
  }
});
function iv(n, e) {
  return ({ editor: t, state: i, tr: r, dispatch: s }) => {
    var a;
    if ((t == null ? void 0 : t.isEditable) === !1 || !i.schema.nodes.image || !i.schema.nodes.paragraph || !e || !Number.isInteger(e.from) || !Number.isInteger(e.to) || e.from < 0 || e.to < e.from || e.to > i.doc.content.size) return !1;
    const o = ((a = t == null ? void 0 : t.extensionManager.extensions.find((l) => l.name === "image")) == null ? void 0 : a.options.isImageSource) || Er;
    if (!n || typeof n != "object" || Array.isArray(n) || !o(n.src)) return !1;
    if (s) {
      r.delete(e.from, e.to);
      const l = i.schema.nodes.image.create(n), c = i.schema.nodes.paragraph.create();
      if (!fd(r, [l, c])) return !1;
      r.scrollIntoView(), s(Oi(r));
    }
    return !0;
  };
}
function rv(n, e) {
  return ({ editor: t, state: i, tr: r, dispatch: s }) => {
    var a;
    if ((t == null ? void 0 : t.isEditable) === !1 || !Number.isInteger(n) || n < 0 || n >= i.doc.childCount || i.doc.child(n).type.name !== "image" || !e || typeof e != "object" || Array.isArray(e)) return !1;
    const o = ((a = t == null ? void 0 : t.extensionManager.extensions.find((l) => l.name === "image")) == null ? void 0 : a.options.isImageSource) || Er;
    if ("src" in e && !o(e.src) || Object.keys(e).every((l) => e[l] === i.doc.child(n).attrs[l])) return !1;
    if (s) {
      let l = 0;
      for (let c = 0; c < n; c++) l += i.doc.child(c).nodeSize;
      s(Oi(r.setNodeMarkup(l, null, { ...i.doc.child(n).attrs, ...e })));
    }
    return !0;
  };
}
function sv(n, e) {
  return ({ editor: t, state: i, tr: r, dispatch: s }) => {
    var l;
    const o = Number.isInteger(n) && n >= 0 && n < i.doc.content.size ? i.doc.nodeAt(n) : null;
    if ((t == null ? void 0 : t.isEditable) === !1 || (o == null ? void 0 : o.type.name) !== "image" || !e || typeof e != "object" || Array.isArray(e)) return !1;
    const a = ((l = t == null ? void 0 : t.extensionManager.extensions.find((c) => c.name === "image")) == null ? void 0 : l.options.isImageSource) || Er;
    return "src" in e && !a(e.src) || Object.keys(e).every((c) => e[c] === o.attrs[c]) ? !1 : (s && s(Oi(r.setNodeMarkup(n, null, { ...o.attrs, ...e }))), !0);
  };
}
const Hu = Er;
function Yi(n) {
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
function Ju(n) {
  return !Number.isSafeInteger(n) || n < 1 ? "PDF" : n < 1024 ? n + " B" : n < 1024 * 1024 ? Math.ceil(n / 1024) + " KB" : (n / (1024 * 1024)).toFixed(1) + " MB";
}
function ha(n, e) {
  return n && e(n.src) && typeof n.name == "string" && n.name.length <= 255 && typeof n.title == "string" && n.title.length <= 255 && Number.isSafeInteger(n.size) && n.size >= 0 && n.size <= 1e8;
}
function pa(n) {
  return n && Yi(n.src) && typeof n.title == "string" && n.title.length <= 255 && typeof n.caption == "string" && n.caption.length <= 1e3 && (!n.mediaId || /^[a-f0-9]{64}\.vid$/.test(n.mediaId));
}
function $u(n, e) {
  const t = document.createElement("figure");
  t.className = "content-" + e + " editor-media-placeholder", t.contentEditable = "false";
  const i = document.createElement("span");
  i.className = "media-card-icon";
  const r = document.createElement("span");
  r.className = "media-card-copy";
  const s = document.createElement("strong"), o = document.createElement("small"), a = document.createElement("figcaption");
  function l(c) {
    const d = c.attrs, f = e === "video" ? Yi(d.src) : null;
    i.textContent = e === "file" ? "PDF" : "▶", s.textContent = d.title || (e === "file" ? d.name || "PDF document" : "Video"), o.textContent = e === "file" ? Ju(d.size) + " · " + (d.name || "PDF document") : ((f == null ? void 0 : f.provider) === "youtube" ? "YouTube" : "Vimeo") + " · " + ((f == null ? void 0 : f.sourceUrl) || "Video"), a.textContent = d.caption || "", a.hidden = !d.caption;
  }
  return r.append(s, o), t.append(i, r, a), l(n), { dom: t, update(c) {
    return c.type !== n.type ? !1 : (n = c, l(c), !0);
  } };
}
const Bk = Va.create({
  name: "file",
  group: "rootBlock",
  atom: !0,
  selectable: !0,
  addOptions() {
    return { isFileSource: Hu };
  },
  addAttributes() {
    return { src: { default: "" }, name: { default: "" }, title: { default: "" }, size: { default: 0 } };
  },
  parseHTML() {
    return [{ tag: "figure.content-file", getAttrs: (n) => {
      var t;
      const e = { src: ((t = n.querySelector("a")) == null ? void 0 : t.getAttribute("href")) || "", name: n.dataset.name || "", title: n.dataset.title || "", size: Number(n.dataset.size || 0) };
      return ha(e, this.options.isFileSource) ? e : !1;
    } }];
  },
  renderHTML({ node: n }) {
    const e = n.attrs, t = ha(e, this.options.isFileSource);
    return [
      "figure",
      { class: "content-file", "data-type": "fileBlock", "data-name": e.name, "data-title": e.title, "data-size": e.size },
      [
        "a",
        { href: t ? e.src : null, download: e.name || "", class: "media-file-card" },
        ["span", { class: "media-card-icon", "aria-hidden": "true" }, "PDF"],
        ["span", { class: "media-card-copy" }, ["strong", e.title || e.name || "PDF document"], ["small", Ju(e.size)]],
        ["span", { class: "media-card-download", "aria-hidden": "true" }, "↓"]
      ]
    ];
  },
  addNodeView() {
    return ({ node: n }) => $u(n, "file");
  }
}), Lk = Va.create({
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
      const e = { src: n.dataset.source || "", mediaId: n.dataset.mediaId || "", title: n.dataset.title || "", caption: ((i = n.querySelector("figcaption")) == null ? void 0 : i.textContent) || "" }, t = Yi(e.src);
      return pa(e) ? { ...e, src: t.sourceUrl } : !1;
    } }];
  },
  renderHTML({ node: n }) {
    const e = n.attrs, t = pa(e) ? Yi(e.src) : null;
    return [
      "figure",
      { class: "content-video", "data-type": "videoBlock", "data-source": (t == null ? void 0 : t.sourceUrl) || "", "data-media-id": e.mediaId || "", "data-title": e.title },
      ...t ? [["div", { class: "video-frame" }, ["iframe", { src: t.embedUrl, title: e.title || (t.provider === "youtube" ? "YouTube video" : "Vimeo video"), loading: "lazy", referrerpolicy: "strict-origin-when-cross-origin", allow: "fullscreen; picture-in-picture; encrypted-media", allowfullscreen: "true" }]]] : [],
      ...e.caption ? [["figcaption", e.caption]] : []
    ];
  },
  addNodeView() {
    return ({ node: n }) => $u(n, "video");
  }
});
function ja(n, e, t) {
  var r;
  if (!["file", "video"].includes(e) || !t || typeof t != "object" || Array.isArray(t)) return !1;
  if (e === "video") return pa({ title: "", caption: "", ...t });
  const i = ((r = n == null ? void 0 : n.extensionManager.extensions.find((s) => s.name === "file")) == null ? void 0 : r.options.isFileSource) || Hu;
  return ha({ name: "", title: "", size: 0, ...t }, i);
}
function ov(n, e, t) {
  return ({ editor: i, state: r, tr: s, dispatch: o }) => {
    if ((i == null ? void 0 : i.isEditable) === !1 || !r.schema.nodes[n] || !r.schema.nodes.paragraph || !t || !Number.isInteger(t.from) || !Number.isInteger(t.to) || t.from < 0 || t.to < t.from || t.to > r.doc.content.size || !ja(i, n, e)) return !1;
    if (o) {
      s.delete(t.from, t.to);
      const a = n === "video" ? { ...e, src: Yi(e.src).sourceUrl } : e, l = r.schema.nodes[n].create(a), c = r.schema.nodes.paragraph.create();
      if (!fd(s, [l, c])) return !1;
      s.scrollIntoView(), o(Oi(s));
    }
    return !0;
  };
}
function av(n, e, t) {
  return ({ editor: i, state: r, tr: s, dispatch: o }) => {
    if ((i == null ? void 0 : i.isEditable) === !1 || !Number.isInteger(e) || e < 0 || e >= r.doc.childCount || r.doc.child(e).type.name !== n || !ja(i, n, { ...r.doc.child(e).attrs, ...t })) return !1;
    const a = { ...r.doc.child(e).attrs, ...t };
    if (n === "video" && (a.src = Yi(a.src).sourceUrl), Object.keys(a).every((l) => a[l] === r.doc.child(e).attrs[l])) return !1;
    if (o) {
      let l = 0;
      for (let c = 0; c < e; c++) l += r.doc.child(c).nodeSize;
      o(Oi(s.setNodeMarkup(l, null, a)));
    }
    return !0;
  };
}
function lv(n, e, t) {
  return ({ editor: i, state: r, tr: s, dispatch: o }) => {
    const a = Number.isInteger(e) && e >= 0 && e < r.doc.content.size ? r.doc.nodeAt(e) : null;
    if ((i == null ? void 0 : i.isEditable) === !1 || (a == null ? void 0 : a.type.name) !== n || !ja(i, n, { ...a.attrs, ...t })) return !1;
    const l = { ...a.attrs, ...t };
    return n === "video" && (l.src = Yi(l.src).sourceUrl), Object.keys(l).every((c) => l[c] === a.attrs[c]) ? !1 : (o && o(Oi(s.setNodeMarkup(e, null, l))), !0);
  };
}
var cv = N('<button type="button" class="media-outline-button"> </button>'), dv = N('<progress aria-label="Upload progress"></progress>'), uv = N('<button type="button" class="button button-small"> </button>'), fv = N('<button type="button" class="media-outline-button">Retry unfinished files</button>'), hv = N('<button type="button" class="media-text-button">Clear results</button>'), pv = N('<div class="media-upload-queue-actions"><!> <!> <!></div>'), mv = N('<img alt="" loading="lazy" decoding="async"/>'), gv = N("<span> </span>"), yv = N('<p class="media-upload-message"> </p>'), bv = N('<span class="media-upload-selected">· Selected</span>'), vv = N('<button type="button" class="media-text-button">Review</button>'), kv = N('<li><span class="media-upload-file-preview" aria-hidden="true"><!></span> <div class="media-upload-file-copy"><strong> </strong><small> </small><!></div> <div class="media-upload-file-status"><span> <!></span><!></div></li>'), wv = N('<section class="media-upload-queue" aria-label="Upload results"><div class="media-upload-summary" tabindex="-1"><div><strong role="status" aria-live="polite" aria-atomic="true"> </strong><p> </p></div> <!> <!></div> <!> <ul></ul></section>'), xv = N('<div role="group" aria-label="Upload files"><div class="media-upload-heading"><h3> </h3><p> </p></div> <div><span class="media-upload-drop-icon" aria-hidden="true">↑</span> <div class="media-upload-drop-copy"><strong> </strong><p>Up to 20 files at a time. Upload starts immediately.</p></div> <button type="button" class="button button-small">Choose files</button> <input class="media-upload-file-input" type="file" multiple="" tabindex="-1" aria-label="Choose files to upload"/> <p class="media-upload-limits"> </p></div> <!> <p class="media-upload-explainer">Files are saved to the library as they finish. Insert them into your content when you are ready.</p></div>');
function Sv(n, e) {
  const t = ns();
  Sr(e, !0);
  let i = de(e, "kind", 3, "all"), r = de(e, "busy", 3, !1), s = de(e, "checkingSession", 3, !1), o = de(e, "collectionName", 3, ""), a = de(e, "items", 19, () => []), l = de(e, "onretry", 3, null), c = de(e, "onclear", 3, null), d = de(e, "onview", 3, null), f = de(e, "onreview", 3, null), h = de(e, "continueLabel", 3, "View uploaded files"), p = de(e, "selectedIds", 19, () => []), m = B(!1), y = B(void 0), v = B(void 0);
  const w = ce(() => i() === "document" ? "application/pdf,.pdf" : i() === "image" ? "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" : "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp,application/pdf,.pdf"), P = ce(() => a().filter((M) => M.status === "saved").length), D = ce(() => a().filter((M) => M.status === "failed").length), V = ce(() => a().filter((M) => ["queued", "uploading", "stopped"].includes(M.status)).length), se = ce(() => a().findIndex((M) => M.status === "uploading") + 1), be = ce(() => a().some((M) => M.status === "queued" || M.retryable && ["failed", "stopped"].includes(M.status))), J = ce(() => s() ? "Checking your session…" : r() ? "Uploading " + (u(se) || u(P) + u(D) + 1) + " of " + a().length : u(V) ? "Upload stopped" : u(D) ? "Upload finished with " + u(D) + " " + (u(D) === 1 ? "file to review" : "files to review") : u(P) + " " + (u(P) === 1 ? "file saved" : "files saved")), Z = (M) => {
    var Te, _e;
    return ((Te = M.media) == null ? void 0 : Te.kind) === "document" || /\.pdf$/i.test(M.name) ? "PDF" : /\.(jpe?g|png|webp)$/i.test(M.name) || ((_e = M.media) == null ? void 0 : _e.kind) === "image" ? "Image" : "File";
  }, q = (M) => ({
    queued: "Waiting",
    uploading: "Uploading…",
    saved: "Saved",
    failed: "Failed",
    stopped: "Stopped"
  })[M] || M;
  function $() {
    var M, Te;
    (M = u(v)) == null || M.focus({ preventScroll: !0 }), (Te = u(v)) == null || Te.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function Le(M) {
    const Te = Array.from(M.currentTarget.files || []);
    M.currentTarget.value = "", Te.length && !r() && e.onfiles(Te);
  }
  function ne(M) {
    var Te, _e, fe;
    return Array.from(((Te = M.dataTransfer) == null ? void 0 : Te.types) || []).includes("Files") || !!((fe = (_e = M.dataTransfer) == null ? void 0 : _e.files) != null && fe.length);
  }
  function Ge(M) {
    ne(M) && (M.preventDefault(), M.dataTransfer && (M.dataTransfer.dropEffect = r() ? "none" : "copy"), b(m, !r()));
  }
  function Ie(M) {
    M.currentTarget.contains(M.relatedTarget) || b(m, !1);
  }
  function it(M) {
    var _e;
    if (!ne(M)) return;
    M.preventDefault(), b(m, !1);
    const Te = Array.from(((_e = M.dataTransfer) == null ? void 0 : _e.files) || []);
    Te.length && !r() && e.onfiles(Te);
  }
  var ot = { focusResults: $ }, me = xv();
  let Se;
  var rt = C(me), Tt = C(rt), Ot = _(Tt, !0), Qt = k(Tt), ye = _(Qt, !0), ue = k(rt, 2);
  let ft;
  var at = k(C(ue), 2), Kt = C(at), Rn = _(Kt, !0), ht = k(at, 2), He = k(ht, 2);
  vn(He, (M) => b(y, M), () => u(y));
  var At = k(He, 2), Ze = _(At, !0), qt = k(ue, 2);
  {
    var Ht = (M) => {
      var Te = wv(), _e = C(Te), fe = C(_e), z = C(fe), oe = _(z, !0), Fe = k(z), Je = _(Fe), mt = k(fe, 2);
      {
        var Dt = (Xe) => {
          var he = cv(), bt = _(he, !0);
          T(() => O(bt, s() ? "Stop checking" : "Stop uploading")), R("click", he, function(...$e) {
            var gn;
            (gn = e.onstop) == null || gn.apply(this, $e);
          }), x(Xe, he);
        };
        I(mt, (Xe) => {
          r() && Xe(Dt);
        });
      }
      var Ee = k(mt, 2);
      {
        var Jt = (Xe) => {
          var he = dv();
          T(() => {
            A(he, "max", a().length), qr(he, s() || a().length === 1 ? void 0 : u(P) + u(D));
          }), x(Xe, he);
        };
        I(Ee, (Xe) => {
          r() && Xe(Jt);
        });
      }
      vn(_e, (Xe) => b(v, Xe), () => u(v));
      var xn = k(_e, 2);
      {
        var mn = (Xe) => {
          var he = pv(), bt = C(he);
          {
            var $e = (vt) => {
              var Zt = uv(), Re = _(Zt, !0);
              T(() => O(Re, h())), R("click", Zt, () => d()()), x(vt, Zt);
            };
            I(bt, (vt) => {
              u(P) && d() && vt($e);
            });
          }
          var gn = k(bt, 2);
          {
            var It = (vt) => {
              var Zt = fv();
              R("click", Zt, function(...Re) {
                var Vt;
                (Vt = l()) == null || Vt.apply(this, Re);
              }), x(vt, Zt);
            };
            I(gn, (vt) => {
              l() && u(be) && vt(It);
            });
          }
          var Ft = k(gn, 2);
          {
            var ai = (vt) => {
              var Zt = hv();
              R("click", Zt, function(...Re) {
                var Vt;
                (Vt = c()) == null || Vt.apply(this, Re);
              }), x(vt, Zt);
            };
            I(Ft, (vt) => {
              c() && vt(ai);
            });
          }
          x(Xe, he);
        };
        I(xn, (Xe) => {
          r() || Xe(mn);
        });
      }
      var Jn = k(xn, 2);
      jn(Jn, 21, a, (Xe) => Xe.id, (Xe, he) => {
        var bt = kv(), $e = C(bt), gn = C($e);
        {
          var It = (Ue) => {
            var Ye = mv();
            T(() => A(Ye, "src", u(he).media.thumbnailSrc)), x(Ue, Ye);
          }, Ft = (Ue) => {
            var Ye = gv(), en = _(Ye, !0);
            T((yn) => O(en, yn), [
              () => Z(u(he)) === "PDF" ? "PDF" : Z(u(he)) === "Image" ? "▧" : "↥"
            ]), x(Ue, Ye);
          };
          I(gn, (Ue) => {
            var Ye;
            u(he).status === "saved" && ((Ye = u(he).media) != null && Ye.thumbnailSrc) ? Ue(It) : Ue(Ft, -1);
          });
        }
        var ai = k($e, 2), vt = C(ai), Zt = _(vt, !0), Re = k(vt), Vt = _(Re), Xi = k(Re);
        {
          var lt = (Ue) => {
            var Ye = yv(), en = _(Ye, !0);
            T(() => O(en, u(he).message)), x(Ue, Ye);
          };
          I(Xi, (Ue) => {
            u(he).message && Ue(lt);
          });
        }
        var Qi = k(ai, 2), li = C(Qi), sn = C(li), ls = k(sn);
        {
          var uo = (Ue) => {
            var Ye = bv();
            x(Ue, Ye);
          }, Zi = ce(() => u(he).status === "saved" && u(he).media && p().includes(u(he).media.id));
          I(ls, (Ue) => {
            u(Zi) && Ue(uo);
          });
        }
        var on = k(li);
        {
          var We = (Ue) => {
            var Ye = vv();
            T(() => A(Ye, "aria-label", "Review " + u(he).name)), R("click", Ye, () => f()(u(he).media)), x(Ue, Ye);
          };
          I(on, (Ue) => {
            !r() && u(he).status === "saved" && u(he).media && f() && Ue(We);
          });
        }
        T(
          (Ue, Ye, en, yn) => {
            A(bt, "data-upload-status", u(he).status), A(bt, "data-selected", Ue), O(Zt, u(he).name), O(Vt, `${Ye ?? ""} · ${en ?? ""}`), O(sn, yn);
          },
          [
            () => u(he).media && p().includes(u(he).media.id) ? "true" : void 0,
            () => Z(u(he)),
            () => Rs(u(he).bytes),
            () => q(u(he).status)
          ]
        ), x(Xe, bt);
      }), T(() => {
        O(oe, u(J)), O(Je, `${u(P) ?? ""} saved · ${u(D) ?? ""} failed · ${u(V) ?? ""} remaining`);
      }), x(M, Te);
    };
    I(qt, (M) => {
      a().length && M(Ht);
    });
  }
  return T(() => {
    Se = dn(me, 1, "media-upload-panel", null, Se, { "is-dragging": u(m) }), O(Ot, i() === "image" ? "Add images" : i() === "document" ? "Add PDF documents" : "Add files to your library"), O(ye, o() ? "New files are added to " + o() + "." : "Saved to your site library. Collections are optional."), ft = dn(ue, 1, "media-upload-dropzone", null, ft, { "is-busy": r() }), O(Rn, s() ? "Checking your session" : r() ? "Your files are uploading" : "Drop files here"), ht.disabled = r(), A(ht, "aria-controls", t + "-files"), A(ht, "aria-describedby", t + "-limits"), A(He, "id", t + "-files"), A(He, "accept", u(w)), He.disabled = r(), A(He, "aria-describedby", t + "-limits"), A(At, "id", t + "-limits"), O(Ze, i() === "document" ? "PDF · Up to 10 MB each" : i() === "image" ? "JPEG, PNG, WebP · Up to 2 MB and 20 megapixels each" : "Images: JPEG, PNG, WebP · 2 MB / 20 megapixels each. PDFs: 10 MB each.");
  }), Pi("dragover", me, Ge), Pi("dragleave", me, Ie), Pi("drop", me, it), R("click", ht, () => {
    var M;
    return (M = u(y)) == null ? void 0 : M.click();
  }), R("change", He, Le), x(n, me), Cr(ot);
}
xr(["click", "change"]);
var Cv = N(`<div class="media-upload-panel media-video-link"><div class="media-upload-heading"><span aria-hidden="true">▷</span><h3>Add a video link</h3><p>Paste a YouTube or Vimeo link. Save it once, then reuse the video across your site.</p></div> <label>Video link</label> <input type="url" placeholder="https://www.youtube.com/watch?v=…"/> <p class="microcopy">Use the video's page or share link. No embed code or file upload needed.</p> <label>Library name <span class="muted">(optional)</span></label> <input type="text" maxlength="200" placeholder="A memorable name for this video"/> <button type="button" class="button media-upload-button"> </button></div>`);
function Mv(n, e) {
  const t = ns();
  Sr(e, !0);
  let i = de(e, "url", 15, ""), r = de(e, "name", 15, ""), s = de(e, "busy", 3, !1), o;
  function a() {
    o == null || o.focus();
  }
  var l = { focus: a }, c = Cv(), d = k(C(c), 2), f = k(d, 2);
  vn(f, (v) => o = v, () => o);
  var h = k(f, 4), p = k(h, 2), m = k(p, 2), y = _(m, !0);
  return T(
    (v) => {
      A(d, "for", t + "-url"), A(f, "id", t + "-url"), f.disabled = s(), A(h, "for", t + "-name"), A(p, "id", t + "-name"), p.disabled = s(), m.disabled = v, O(y, s() ? "Saving video…" : "Save video to library");
    },
    [() => s() || !i().trim()]
  ), R("keydown", f, (v) => {
    v.key === "Enter" && (v.preventDefault(), i().trim() && !s() && e.onsave());
  }), On(f, i), R("keydown", p, (v) => {
    v.key === "Enter" && (v.preventDefault(), i().trim() && !s() && e.onsave());
  }), On(p, r), R("click", m, function(...v) {
    var w;
    (w = e.onsave) == null || w.apply(this, v);
  }), x(n, c), Cr(l);
}
xr(["keydown", "click"]);
const Ev = () => globalThis.crypto.randomUUID().replaceAll("-", "");
class Nv {
  constructor({ upload: e, onItem: t = () => {
  }, onState: i = () => {
  }, onComplete: r = () => {
  }, makeKey: s = Ev }) {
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
        const i = Gf(t.file, this.kind);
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
var Tv = N('<img alt="" loading="lazy" decoding="async"/>'), Ov = N('<span><span aria-hidden="true"> </span><small> </small></span>'), Av = N('<span class="media-selected-check" aria-hidden="true">✓</span>'), Dv = N("<time> </time>"), Iv = N('<li><button type="button"><span class="media-image-thumb"><!> <!></span> <span class="media-item-copy"><strong> </strong><small> <!></small></span> <span class="media-item-state"><span> </span><!></span></button></li>'), _v = N('<ul aria-label="Media"></ul>');
function Rv(n, e) {
  Sr(e, !0);
  let t = de(e, "view", 3, "grid"), i = de(e, "standalone", 3, !1), r = de(e, "bulk", 3, !1), s = de(e, "busy", 3, !1), o = de(e, "excludedIds", 19, () => []), a = de(e, "multiple", 3, !1);
  const l = (h) => h ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(h)) : "", c = (h) => {
    var p;
    return (h.usages || []).some((m) => m.published) ? "Live" : (p = h.usages) != null && p.length ? "In use" : "Unused";
  };
  var d = _v();
  let f;
  jn(d, 21, () => e.items, (h) => h.id, (h, p) => {
    var m = Iv(), y = C(m);
    let v;
    var w = C(y), P = C(w);
    {
      var D = (ye) => {
        var ue = Tv();
        T(() => A(ue, "src", u(p).thumbnailSrc || u(p).src)), x(ye, ue);
      }, V = ce(() => Wn(u(p)) === "image"), se = (ye) => {
        var ue = Ov();
        let ft;
        var at = C(ue), Kt = _(at, !0), Rn = k(at), ht = _(Rn, !0);
        T(
          (He, At, Ze) => {
            ft = dn(ue, 1, "media-kind-thumbnail", null, ft, { "is-video": He }), O(Kt, At), O(ht, Ze);
          },
          [
            () => Wn(u(p)) === "video",
            () => Wn(u(p)) === "video" ? "▷" : "PDF",
            () => Ps(u(p))
          ]
        ), x(ye, ue);
      };
      I(P, (ye) => {
        u(V) ? ye(D) : ye(se, -1);
      });
    }
    var be = k(P, 2);
    {
      var J = (ye) => {
        var ue = Av();
        x(ye, ue);
      }, Z = ce(() => e.isSelected(u(p)));
      I(be, (ye) => {
        u(Z) && ye(J);
      });
    }
    var q = k(w, 2), $ = C(q), Le = _($, !0), ne = k($), Ge = C(ne), Ie = k(Ge);
    {
      var it = (ye) => {
        var ue = Ns();
        T((ft) => O(ue, `· ${ft ?? ""}`), [() => Rs(u(p).bytes)]), x(ye, ue);
      }, ot = ce(() => Wn(u(p)) !== "video");
      I(Ie, (ye) => {
        u(ot) && ye(it);
      });
    }
    var me = k(q, 2), Se = C(me);
    let rt;
    var Tt = _(Se, !0), Ot = k(Se);
    {
      var Qt = (ye) => {
        var ue = Dv(), ft = _(ue, !0);
        T(
          (at) => {
            A(ue, "datetime", u(p).createdAt), O(ft, at);
          },
          [() => l(u(p).createdAt)]
        ), x(ye, ue);
      };
      I(Ot, (ye) => {
        t() === "list" && u(p).createdAt && ye(Qt);
      });
    }
    T(
      (ye, ue, ft, at, Kt, Rn, ht, He) => {
        A(y, "aria-pressed", ye), A(y, "aria-label", ue), A(y, "title", ft), y.disabled = at, v = dn(y, 1, "", null, v, { selected: Kt }), O(Le, u(p).name), O(Ge, Rn), rt = dn(Se, 1, "media-usage-badge", null, rt, { "is-live": ht }), O(Tt, He);
      },
      [
        () => e.isSelected(u(p)),
        () => (r() ? e.isSelected(u(p)) ? "Deselect " : "Select " : i() ? "View details for " : "Choose ") + u(p).name,
        () => a() && o().includes(u(p).id) ? "Already in this gallery" : void 0,
        () => s() || a() && o().includes(u(p).id),
        () => e.isSelected(u(p)),
        () => Wn(u(p)) === "image" ? u(p).width + " × " + u(p).height : Ps(u(p)),
        () => c(u(p)) === "Live",
        () => u(p).archived ? "Archived" : c(u(p))
      ]
    ), R("click", y, () => e.onchoose(u(p))), x(h, m);
  }), T(() => f = dn(d, 1, "media-image-grid", null, f, { "media-list-view": t() === "list" })), x(n, d), Cr();
}
xr(["click"]);
var Pv = N('<a target="_blank" rel="noopener noreferrer"> </a>'), zv = N("<a>Download original</a>"), Bv = N('<p class="media-copy-status" role="status"> </p><input class="media-copy-link" aria-label="Media link" readonly=""/>', 1), Lv = N('<p class="media-access-note"><strong> </strong> </p>'), Fv = N('<p class="media-access-note">Archived. Existing placements keep working.</p>'), Vv = N('<label>Default alternative text<input maxlength="500" placeholder="Describe the image, or leave empty for decoration"/></label>'), jv = N('<label>Default caption<textarea maxlength="1000" rows="3" placeholder="Optional context for new insertions"></textarea></label>'), Wv = N('<dl class="media-file-details"><div><dt>Original file</dt><dd> </dd></div></dl>'), Uv = N('<button type="button" class="media-outline-button">Reload latest details</button>'), Kv = N('<div class="media-metadata-error" role="alert"><p> </p><!></div>'), qv = N('<div class="media-discard" role="alert"><strong>Discard unsaved library details?</strong><p>Your changes have not been saved.</p><div><button type="button" class="media-outline-button">Discard changes</button><button type="button" class="media-text-button">Keep editing</button></div></div>'), Hv = N('<section class="media-asset-details" aria-label="Library details"><div class="media-original-actions"><!><!><button type="button" class="media-text-button">Copy link</button></div> <!> <!> <!> <fieldset class="media-metadata-fields"><legend>Library details</legend> <label>Library name<input maxlength="200"/></label> <!> <!> <p class="media-defaults-note">Defaults fill new insertions. Existing pages and galleries keep their own text.</p> <button type="button" class="button button-small"> </button></fieldset> <!> <div class="media-asset-archive"><button type="button" class="media-text-button"> </button><p> </p></div> <!> <!></section>');
function Jv(n, e) {
  const t = ns();
  Sr(e, !0);
  let i = de(e, "ondirtychange", 3, () => {
  });
  const r = Ts(() => ({
    name: e.item.name || "",
    alt: e.item.alt || "",
    caption: e.item.caption || ""
  }));
  let s = B(hr(r.name)), o = B(hr(r.alt)), a = B(hr(r.caption)), l = B(!1), c = B(""), d = B(!1), f = B(null), h = B("");
  const p = ce(() => Wn(e.item)), m = ce(() => u(s) !== r.name || u(o) !== r.alt || u(a) !== r.caption), y = ce(() => (e.item.usages || []).some((z) => z.published)), v = ce(() => new URL(e.item.src, window.location.href).href);
  Uo(() => {
    i()(u(m));
  }), Uo(() => {
    if (!u(m)) return;
    const z = (oe) => {
      oe.preventDefault(), oe.returnValue = "";
    };
    return window.addEventListener("beforeunload", z), () => window.removeEventListener("beforeunload", z);
  });
  function w(z) {
    return u(l) ? !1 : u(m) ? (b(f, z, !0), !1) : (z == null || z(), !0);
  }
  async function P() {
    if (!(u(l) || u(d) || e.item.archived || !u(m))) {
      b(l, !0), b(c, "");
      try {
        const z = await e.media.updateItem(e.item.id, {
          version: e.item.version,
          name: u(s).trim(),
          alt: u(o),
          caption: u(a)
        });
        e.onupdated(z);
      } catch (z) {
        b(d, z.status === 409), b(
          c,
          u(d) ? "This item changed elsewhere. Your edits are still here. Reload the latest details before saving again." : z.message || "The details could not be saved.",
          !0
        );
      } finally {
        b(l, !1);
      }
    }
  }
  async function D() {
    if (!(u(l) || u(m))) {
      b(l, !0), b(c, "");
      try {
        e.onupdated(await (e.item.archived ? e.media.restoreItem(e.item.id, e.item.version) : e.media.archiveItem(e.item.id, e.item.version)));
      } catch (z) {
        b(d, z.status === 409), b(c, z.message || "The item could not be updated.", !0);
      } finally {
        b(l, !1);
      }
    }
  }
  async function V() {
    try {
      await navigator.clipboard.writeText(u(v)), b(h, "Link copied.");
    } catch {
      b(h, "Select and copy the link below.");
    }
  }
  var se = { requestLeave: w }, be = Hv(), J = C(be), Z = C(J);
  {
    var q = (z) => {
      var oe = Pv(), Fe = _(oe, !0);
      T(() => {
        A(oe, "href", e.item.src), O(Fe, u(p) === "video" ? "Open video ↗" : "Open original ↗");
      }), x(z, oe);
    };
    I(Z, (z) => {
      u(p) !== "document" && z(q);
    });
  }
  var $ = k(Z);
  {
    var Le = (z) => {
      var oe = zv();
      T(() => {
        A(oe, "href", e.item.src), A(oe, "download", e.item.filename || e.item.name);
      }), x(z, oe);
    };
    I($, (z) => {
      u(p) !== "video" && z(Le);
    });
  }
  var ne = k($), Ge = k(J, 2);
  {
    var Ie = (z) => {
      var oe = Bv(), Fe = Ct(oe), Je = _(Fe, !0), mt = k(Fe);
      T(() => {
        O(Je, u(h)), qr(mt, u(v));
      }), R("click", mt, (Dt) => Dt.currentTarget.select()), x(z, oe);
    };
    I(Ge, (z) => {
      u(h) && z(Ie);
    });
  }
  var it = k(Ge, 2);
  {
    var ot = (z) => {
      var oe = Lv(), Fe = C(oe), Je = _(Fe, !0), mt = k(Fe);
      T(() => {
        O(Je, u(y) ? "Live file" : "Not published"), O(mt, ` · ${u(y) ? "Visitors can open this file." : "Visible to editors until used in published content."}`);
      }), x(z, oe);
    };
    I(it, (z) => {
      u(p) !== "video" && z(ot);
    });
  }
  var me = k(it, 2);
  {
    var Se = (z) => {
      var oe = Fv();
      x(z, oe);
    };
    I(me, (z) => {
      e.item.archived && z(Se);
    });
  }
  var rt = k(me, 2), Tt = k(C(rt), 2), Ot = k(C(Tt)), Qt = k(Tt, 2);
  {
    var ye = (z) => {
      var oe = Vv(), Fe = k(C(oe));
      T(() => {
        A(oe, "for", t + "-alt"), A(Fe, "id", t + "-alt");
      }), On(Fe, () => u(o), (Je) => b(o, Je)), x(z, oe);
    };
    I(Qt, (z) => {
      u(p) === "image" && z(ye);
    });
  }
  var ue = k(Qt, 2);
  {
    var ft = (z) => {
      var oe = jv(), Fe = k(C(oe));
      T(() => {
        A(oe, "for", t + "-caption"), A(Fe, "id", t + "-caption");
      }), On(Fe, () => u(a), (Je) => b(a, Je)), x(z, oe);
    };
    I(ue, (z) => {
      u(p) !== "document" && z(ft);
    });
  }
  var at = k(ue, 4), Kt = _(at, !0), Rn = k(rt, 2);
  {
    var ht = (z) => {
      var oe = Wv(), Fe = C(oe), Je = k(C(Fe)), mt = _(Je, !0);
      T(() => O(mt, e.item.filename)), x(z, oe);
    };
    I(Rn, (z) => {
      e.item.filename && z(ht);
    });
  }
  var He = k(Rn, 2), At = C(He), Ze = _(At, !0), qt = k(At), Ht = _(qt, !0), M = k(He, 2);
  {
    var Te = (z) => {
      var oe = Kv(), Fe = C(oe), Je = _(Fe, !0), mt = k(Fe);
      {
        var Dt = (Ee) => {
          var Jt = Uv();
          R("click", Jt, () => w(e.onreload)), x(Ee, Jt);
        };
        I(mt, (Ee) => {
          u(d) && Ee(Dt);
        });
      }
      T(() => O(Je, u(c))), x(z, oe);
    };
    I(M, (z) => {
      u(c) && z(Te);
    });
  }
  var _e = k(M, 2);
  {
    var fe = (z) => {
      var oe = qv(), Fe = k(C(oe), 2), Je = C(Fe), mt = k(Je);
      R("click", Je, () => {
        const Dt = u(f);
        b(f, null), Dt == null || Dt();
      }), R("click", mt, () => {
        b(f, null);
      }), x(z, oe);
    };
    I(_e, (z) => {
      u(f) && z(fe);
    });
  }
  return T(
    (z) => {
      rt.disabled = u(l) || e.item.archived, A(Tt, "for", t + "-name"), A(Ot, "id", t + "-name"), at.disabled = z, O(Kt, u(l) ? "Saving…" : "Save library details"), At.disabled = u(l) || u(m) || u(d), O(Ze, u(l) ? "Saving…" : e.item.archived ? "Restore media" : "Archive media"), O(Ht, e.item.archived ? "Restore to choose this item in new content." : "Hide from new selections. Existing content keeps working.");
    },
    [
      () => !u(m) || !u(s).trim() || u(d)
    ]
  ), R("click", ne, V), On(Ot, () => u(s), (z) => b(s, z)), R("click", at, P), R("click", At, D), x(n, be), Cr(se);
}
xr(["click"]);
var $v = N('<p class="image-adjustment-hint svelte-wbyke2">Rotation is available when the image finishes loading.</p>'), Yv = N('<button type="button" class="svelte-wbyke2"> </button>'), Gv = N('<fieldset class="image-adjustments svelte-wbyke2"><legend class="svelte-wbyke2">Image adjustments</legend> <label class="image-width-heading svelte-wbyke2">Width <span class="svelte-wbyke2"> </span></label> <div class="image-width-controls svelte-wbyke2"><input type="range" min="10" max="100" step="1" aria-label="Image width" class="svelte-wbyke2"/> <div class="image-width-number svelte-wbyke2"><input type="number" min="10" max="100" step="1" aria-label="Image width percent" class="svelte-wbyke2"/><span aria-hidden="true" class="svelte-wbyke2">%</span></div></div> <span class="image-adjustment-label svelte-wbyke2">Orientation <small class="svelte-wbyke2"> </small></span> <div class="image-orientation-controls svelte-wbyke2"><button type="button" title="Rotate 90° counterclockwise" aria-label="Rotate image left" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↶</span> Rotate left</button> <button type="button" title="Rotate 90° clockwise" aria-label="Rotate image right" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↷</span> Rotate right</button> <button type="button" aria-label="Flip image horizontally" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↔</span> Flip horizontal</button> <button type="button" aria-label="Flip image vertically" class="svelte-wbyke2"><span aria-hidden="true" class="svelte-wbyke2">↕</span> Flip vertical</button></div> <!> <span class="image-adjustment-label svelte-wbyke2">Position</span> <div class="image-position-controls svelte-wbyke2" role="group" aria-label="Image position"></div> <button type="button" class="image-reset-adjustments svelte-wbyke2">Reset adjustments</button></fieldset>');
function Xv(n, e) {
  const t = ns();
  Sr(e, !0);
  let i = de(e, "value", 31, () => hr({
    width: null,
    rotation: 0,
    flipX: !1,
    flipY: !1,
    imageAlign: "center"
  })), r = de(e, "size", 15, "full"), s = de(e, "disabled", 3, !1), o = de(e, "canRotate", 3, !1);
  const a = t + "-image-width", l = ce(() => i().width ?? ({ small: 45, medium: 70, full: 100 }[r()] || 100));
  function c(me) {
    const Se = me.currentTarget.valueAsNumber;
    Number.isFinite(Se) && Se >= 10 && Se <= 100 && i({ ...i(), width: Math.round(Se) });
  }
  function d(me) {
    const Se = me.currentTarget.valueAsNumber;
    Number.isFinite(Se) && i({
      ...i(),
      width: Math.max(10, Math.min(100, Math.round(Se)))
    }), me.currentTarget.value = String(i().width ?? u(l));
  }
  function f(me) {
    !s() && o() && i({
      ...i(),
      rotation: (i().rotation + me + 360) % 360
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
  var p = Gv(), m = k(C(p), 2), y = k(C(m)), v = _(y), w = k(m, 2), P = C(w), D = k(P, 2), V = C(D), se = k(w, 2), be = k(C(se)), J = _(be), Z = k(se, 2), q = C(Z), $ = k(q, 2), Le = k($, 2), ne = k(Le, 2), Ge = k(Z, 2);
  {
    var Ie = (me) => {
      var Se = $v();
      x(me, Se);
    };
    I(Ge, (me) => {
      o() || me(Ie);
    });
  }
  var it = k(Ge, 4);
  jn(it, 20, () => ["left", "center", "right"], pi, (me, Se) => {
    var rt = Yv(), Tt = _(rt, !0);
    T(
      (Ot) => {
        A(rt, "aria-label", "Align image " + Se), A(rt, "aria-pressed", i().imageAlign === Se), O(Tt, Ot);
      },
      [() => Se[0].toUpperCase() + Se.slice(1)]
    ), R("click", rt, () => {
      i({ ...i(), imageAlign: Se });
    }), x(me, rt);
  });
  var ot = k(it, 2);
  T(() => {
    p.disabled = s(), A(m, "for", a), O(v, `${u(l) ?? ""}%`), A(P, "id", a), qr(P, u(l)), qr(V, u(l)), O(J, `${i().rotation ?? ""}°`), q.disabled = s() || !o(), $.disabled = s() || !o(), A(Le, "aria-pressed", i().flipX), A(ne, "aria-pressed", i().flipY);
  }), R("input", P, c), R("input", V, c), R("change", V, d), R("click", q, () => f(-90)), R("click", $, () => f(90)), R("click", Le, () => {
    i({ ...i(), flipX: !i().flipX });
  }), R("click", ne, () => {
    i({ ...i(), flipY: !i().flipY });
  }), R("click", ot, h), x(n, p), Cr();
}
xr(["input", "change", "click"]);
var Qv = N('<div class="image-dialog-heading"><div><p class="eyebrow">Your site’s media</p><h2> </h2><p class="media-library-intro">Upload once. Reuse across pages and posts. Collections are optional.</p></div> <button type="button" class="icon-button">×</button></div>'), Zv = N('<button type="button" role="tab"> </button>'), Ac = N('<button type="button"> </button>'), e0 = N('<button type="button"><span> </span><small> </small></button>'), t0 = N('<details class="media-collection-tools"><summary>Rename collection</summary> <div class="media-folder-create"><label>Collection name</label> <input type="text" maxlength="80"/> <button type="button" class="media-outline-button">Save name</button></div></details>'), n0 = N('<p class="media-inline-error" role="alert"> </p><button type="button" class="media-text-button">Reload collections</button>', 1), i0 = N('<div class="media-kind-filters" role="group" aria-label="Media type"></div>'), r0 = N('<div class="media-manage-toolbar"><div role="group" aria-label="Media status"><button type="button">Active</button><button type="button">Archived</button></div><button type="button" class="media-outline-button"> </button></div>'), s0 = N('<div class="media-mobile-selection"><span role="status"> </span><button type="button" class="media-outline-button">Actions ↓</button></div>'), o0 = N('<p class="media-browser-note"> </p>'), a0 = N('<div class="media-library-error" role="alert"><p> </p><button type="button" class="media-outline-button">Retry loading media</button></div>'), l0 = N('<button type="button" class="media-outline-button">Upload files</button>'), c0 = N('<button type="button" class="media-outline-button">Add video link</button>'), d0 = N('<button type="button" class="media-text-button"> </button>'), u0 = N('<div class="media-library-empty"><span aria-hidden="true">▧</span><h4> </h4><p> </p><div><!><!><!></div></div>'), f0 = N('<p class="media-loading" role="status">Loading media…</p>'), h0 = N('<button type="button" class="media-outline-button"> </button>'), p0 = N('<div class="media-pagination"><span> </span><!></div>'), m0 = N('<div class="media-library-panel" role="tabpanel"><aside class="media-folder-sidebar" aria-label="Browse media"><span class="media-section-label">Library</span> <button type="button"> </button> <!> <button type="button">No collection</button> <span class="media-section-label">Collections <small>Optional</small></span> <!> <details class="media-collection-tools"><summary>New collection</summary> <div class="media-folder-create"><label>Collection name</label> <input type="text" maxlength="80" placeholder="For example, Brand assets"/> <button type="button" class="media-outline-button"> </button></div></details> <!> <!></aside> <section class="media-image-browser" tabindex="-1"><div class="media-browser-heading"><h3> </h3><label class="sr-only">Search media</label><input type="search" placeholder="Search media names"/></div> <!> <div class="media-results-toolbar"><div class="media-browse-controls"><label>Usage<select aria-label="Filter by usage"><option>Any usage</option><option>Unused</option><option>Used in live content</option></select></label> <label>Sort<select aria-label="Sort media"><option>Newest first</option><option>Oldest first</option><option>Name A–Z</option><option>Largest files</option></select></label></div> <div class="media-view-controls" role="group" aria-label="Media view"><button type="button" aria-label="Grid view">▦ <span>Grid</span></button><button type="button" aria-label="List view">☷ <span>List</span></button></div></div> <!> <!> <!> <!> <!> <!> <!> <!></section></div>'), g0 = N('<div class="media-source-panel" role="tabpanel"><!></div>'), Dc = N("<li> </li>"), Ic = N("<option> </option>"), y0 = N('<button type="button" class="media-outline-button">Restore selected</button>'), b0 = N('<button type="button" class="media-outline-button">Archive selected</button><p class="media-bulk-note">Archiving hides files from new selections. Existing content keeps working.</p>', 1), v0 = N('<p class="media-bulk-note">Select 1–20 active images to create a gallery.</p>'), k0 = N('<button type="button" class="button button-small">Create gallery</button><!>', 1), w0 = N('<ul class="media-bulk-names"><!><!></ul> <label>Collection<select aria-label="Collection for selected files"><option disabled="">Choose collection</option><option>No collection</option><!></select></label> <button type="button" class="media-outline-button">Move selected</button> <!> <!>', 1), x0 = N('<button type="button" class="media-outline-button">Reload library</button>'), S0 = N('<div class="media-metadata-error" role="alert"><p> </p><!></div>'), C0 = N('<aside class="media-placement media-bulk-panel" tabindex="-1" aria-label="Selected files"><button type="button" class="media-text-button media-back-to-library">← Back to files</button> <h3> </h3> <div class="media-bulk-selection"><button type="button" class="media-text-button"> </button><button type="button" class="media-text-button">Clear selection</button></div> <p class="media-bulk-note">Choose files in the results. Load more to include additional visible files.</p> <!> <!></aside>'), M0 = N('<img class="media-manager-preview" alt=""/>'), E0 = N("<figcaption> </figcaption>"), N0 = N('<div class="image-adjustment-preview writing-document svelte-1sngmk0"><figure class="content-image"><div><img/></div> <!></figure></div>'), T0 = N('<a class="media-outline-button">Download PDF ↗</a>'), O0 = N('<div class="media-document-preview"><span aria-hidden="true">PDF</span><strong> </strong><small> </small><!></div>'), A0 = N('<iframe allow="fullscreen; picture-in-picture" allowfullscreen="" referrerpolicy="strict-origin-when-cross-origin"></iframe>'), D0 = N('<button type="button" aria-label="Preview video"><span aria-hidden="true">▷</span>Preview video</button>'), I0 = N('<div class="media-video-preview"><!></div> <p class="microcopy"> </p>', 1), _0 = N('<div class="media-selected-info"><strong> </strong><small> <!><!></small></div>'), R0 = N('<p class="media-selected-info"> </p>'), P0 = N(`<p class="media-placement-note">Choose several images. Set their order, captions, and alternative text in the gallery's next step.</p>`), z0 = N('<label>Caption<input maxlength="1000" placeholder="A little context, if it helps"/></label> <label>Display size<select><option>Full content width</option><option>Medium</option><option>Small</option></select></label> <!> <p class="media-placement-note">Caption, alternative text, alignment, and sizing apply to this placement only.</p>', 1), B0 = N('<p class="media-placement-note"> </p>'), L0 = N('<label>Alternative text<input maxlength="500" placeholder="Describe what matters in the image"/></label><p class="microcopy">Leave empty for decoration.</p> <!>', 1), F0 = N('<label>Caption<input maxlength="1000" placeholder="A little context, if it helps"/></label>'), V0 = N('<label> <input maxlength="200"/></label> <!> <p class="media-placement-note"> </p>', 1), j0 = N("<div><dt>Added</dt><dd> </dd></div>"), W0 = N('<dl class="media-file-details"><div><dt>Type</dt><dd> </dd></div><!></dl> <p class="media-placement-note">Placement text and presentation are set when you insert this item into content.</p>', 1), U0 = N("<a> </a>"), K0 = N("<strong> </strong>"), q0 = N("<li><!><small> <!></small></li>"), H0 = N("<ul></ul>"), J0 = N("<p>Not used in saved content yet.</p>"), $0 = N('<details class="media-selected-folder"><summary>Organize in a collection</summary><label>Collection<select><option>No collection</option><!></select></label><button type="button" class="media-outline-button"> </button></details> <div class="media-usage"><span class="media-section-label">Used in</span><!></div>', 1), Y0 = N('<button type="button" class="media-text-button media-back-to-library">← Back to library</button> <!> <!> <!> <!>', 1), G0 = N('<div class="media-placement-empty"><span aria-hidden="true">▧</span><h3> </h3><p>Select an item to see its details and where it is used. Organize it into a collection whenever you need.</p></div>'), X0 = N('<aside class="media-placement" tabindex="-1"><!></aside>'), Q0 = N('<div class="media-discard media-upload-discard svelte-1sngmk0" tabindex="-1" role="alertdialog" aria-modal="false"><strong> </strong><p>Saved files stay in your library. Any unfinished files will no longer be available to retry in this batch.</p><div><button type="button" class="media-outline-button"> </button><button type="button" class="media-text-button">Keep current batch</button></div></div>'), Z0 = N('<p class="media-archived-choice">This item is archived. Existing placements keep working. <button type="button" class="media-text-button">Restore to use</button></p>'), ek = N('· <button type="button" class="media-text-button">Clear selection</button>', 1), tk = N('<p class="media-selection-count" role="status"> <!></p>'), nk = N('<p class="media-inline-error" role="alert"> </p>'), ik = N('<p class="media-saved-notice" role="status"> </p>'), rk = N("<p>Media is shared with this site. Collections do not affect existing links.</p>"), sk = N('<div class="image-dialog-actions"><button type="button" class="button button-secondary"> </button><button class="button button-primary" type="submit"> </button></div>'), ok = N('<form><!> <div class="media-library-tabs" role="tablist" tabindex="-1" aria-label="Media source"></div> <div><div class="media-library-main"><!></div> <!></div> <!> <div class="media-library-footer"><div><!><!><!></div> <!></div></form>'), ak = N('<div class="page-heading"><div><p class="eyebrow">Your site’s library</p><h1>Media<span class="heading-dot">.</span></h1><p class="muted">Images, PDF documents, and video links. Add once, reuse anywhere.</p></div> <div class="media-heading-actions"><button type="button" class="button button-secondary">Add video link</button><button type="button" class="button">Upload files</button></div></div> <section aria-label="Site media library"><!></section>', 1), lk = N('<dialog class="image-dialog media-library-dialog"><!></dialog>');
function ck(n, e) {
  const t = ns();
  Sr(e, !0);
  const i = (g) => {
    var S = ok(), U = C(S);
    {
      var ae = (ee) => {
        var K = Qv(), le = C(K), et = k(C(le)), wt = _(et, !0), Ce = k(le, 2);
        T(() => {
          O(wt, u(Yn) ? "Edit " + u(us) : u(Re) ? "Choose gallery images" : u(Vt) ? m() === "Use featured image" ? "Choose a featured image" : "Choose an image" : u($) === "video" ? "Choose a video" : u($) === "document" ? "Choose a PDF" : "Choose an image"), A(Ce, "aria-label", u(Jt) ? "Stop upload and close media dialog" : "Close media dialog"), Ce.disabled = u(xn) || u(mn) || u(Jn);
        }), R("click", Ce, vo), x(ee, K);
      };
      I(U, (ee) => {
        c() || ee(ae);
      });
    }
    var Qe = k(U, 2);
    jn(Qe, 21, () => u(Tr), pi, (ee, K) => {
      var le = Zv(), et = _(le, !0);
      T(() => {
        A(le, "id", t + "-media-tab-" + u(K)), A(le, "data-media-tab", u(K)), le.disabled = u(Y), A(le, "aria-selected", u(q) === u(K)), A(le, "aria-controls", t + "-media-panel-" + u(K)), A(le, "tabindex", u(q) === u(K) ? 0 : -1), O(et, u(K) === "library" ? "Library" : u(K) === "upload" ? "Upload files" : "Video link");
      }), R("click", le, () => Di(u(K))), x(ee, le);
    });
    var st = k(Qe, 2);
    let Cn;
    var Or = C(st), ko = C(Or);
    {
      var wo = (ee) => {
        var K = m0(), le = C(K), et = k(C(le), 2);
        let wt;
        var Ce = _(et, !0), Me = k(et, 2);
        {
          var xt = (F) => {
            var te = Ac();
            let xe;
            var qe = _(te, !0);
            T(() => {
              A(te, "aria-pressed", u(fe).kind === "page"), te.disabled = u(Y), xe = dn(te, 1, "", null, xe, { active: u(fe).kind === "page" }), O(qe, "Used in this " + u(D));
            }), R("click", te, () => er({ kind: "page" })), x(F, te);
          };
          I(Me, (F) => {
            var te;
            !c() && ((te = e.config.page) == null ? void 0 : te.version) > 0 && F(xt);
          });
        }
        var _t = k(Me, 2);
        let pt;
        var tr = k(_t, 4);
        jn(tr, 17, () => u(Te), pi, (F, te) => {
          var xe = e0();
          let qe;
          var Ne = C(xe), Yt = _(Ne, !0), Rt = k(Ne), Gn = _(Rt, !0);
          T(() => {
            A(xe, "aria-pressed", u(fe).kind === "folder" && u(fe).id === u(te).id), xe.disabled = u(Y), qe = dn(xe, 1, "", null, qe, {
              active: u(fe).kind === "folder" && u(fe).id === u(te).id
            }), O(Yt, u(te).name), A(Rt, "title", u(sn) === "archived" ? "Archived media in this collection" : "Active media in this collection"), O(Gn, u(sn) === "archived" ? u(te).archivedCount ?? 0 : u(te).count ?? 0);
          }), R("click", xe, () => er({ kind: "folder", id: u(te).id })), x(F, xe);
        });
        var nr = k(tr, 2), ir = k(C(nr), 2), tn = C(ir), an = k(tn, 2), bn = k(an, 2), fi = _(bn, !0), hi = k(nr, 2);
        {
          var Ii = (F) => {
            var te = t0(), xe = k(C(te), 2), qe = C(xe), Ne = k(qe, 2), Yt = k(Ne, 2);
            T(
              (Rt) => {
                A(qe, "for", t + "-media-rename-folder"), A(Ne, "id", t + "-media-rename-folder"), Ne.disabled = u(Y), Yt.disabled = Rt;
              },
              [
                () => u(Y) || !u(bt).trim() || u(bt).trim() === u(ds).name
              ]
            ), R("keydown", Ne, (Rt) => {
              Rt.key === "Enter" && (Rt.preventDefault(), ms(!0));
            }), On(Ne, () => u(bt), (Rt) => b(bt, Rt)), R("click", Yt, () => ms(!0)), x(F, te);
          };
          I(hi, (F) => {
            u(ds) && F(Ii);
          });
        }
        var Bn = k(hi, 2);
        {
          var Mn = (F) => {
            var te = n0(), xe = Ct(te), qe = _(xe, !0), Ne = k(xe);
            T(() => O(qe, u(Dt))), R("click", Ne, di), x(F, te);
          };
          I(Bn, (F) => {
            u(Dt) && F(Mn);
          });
        }
        var pe = k(le, 2), ve = C(pe), Ke = C(ve), tt = _(Ke, !0), Ve = k(Ke), Pe = k(Ve), ke = k(ve, 2);
        {
          var Oe = (F) => {
            var te = i0();
            jn(
              te,
              20,
              () => [
                ["all", "All"],
                ["image", "Images"],
                ["video", "Videos"],
                ["document", "PDFs"]
              ],
              pi,
              (xe, qe) => {
                var Ne = Ac(), Yt = _(Ne, !0);
                T(() => {
                  A(Ne, "aria-pressed", u(Le) === qe[0]), Ne.disabled = u(Y), O(Yt, qe[1]);
                }), R("click", Ne, () => mf(qe[0])), x(xe, Ne);
              }
            ), x(F, te);
          };
          I(ke, (F) => {
            u($) === "all" && F(Oe);
          });
        }
        var ie = k(ke, 2), W = C(ie), Q = C(W), re = k(C(Q)), ct = C(re);
        ct.value = ct.__value = "all";
        var we = k(ct);
        we.value = we.__value = "unused";
        var Ae = k(we);
        Ae.value = Ae.__value = "live";
        var je;
        Ir(re);
        var ze = k(Q, 2), St = k(C(ze)), nn = C(St);
        nn.value = nn.__value = "newest";
        var Ln = k(nn);
        Ln.value = Ln.__value = "oldest";
        var Fn = k(Ln);
        Fn.value = Fn.__value = "name";
        var _i = k(Fn);
        _i.value = _i.__value = "size";
        var En;
        Ir(St);
        var Ar = k(W, 2), ln = C(Ar), Dr = k(ln), gs = k(ie, 2);
        {
          var xo = (F) => {
            var te = r0(), xe = C(te), qe = C(xe), Ne = k(qe), Yt = k(xe), Rt = _(Yt, !0);
            T(() => {
              A(qe, "aria-pressed", u(sn) === "active"), qe.disabled = u(Y), A(Ne, "aria-pressed", u(sn) === "archived"), Ne.disabled = u(Y), Yt.disabled = u(Y), A(Yt, "aria-pressed", u(on)), O(Rt, u(on) ? "Finish selection" : "Select files");
            }), R("click", qe, () => hs("status", "active")), R("click", Ne, () => hs("status", "archived")), R("click", Yt, tf), x(F, te);
          };
          I(gs, (F) => {
            c() && F(xo);
          });
        }
        var cn = k(gs, 2);
        {
          var Nn = (F) => {
            var te = s0(), xe = C(te), qe = _(xe), Ne = k(xe);
            T(() => {
              O(qe, `${u(We).length ?? ""} selected`), A(Ne, "aria-controls", t + "-selected-files");
            }), R("click", Ne, ef), x(F, te);
          };
          I(cn, (F) => {
            c() && u(on) && F(Nn);
          });
        }
        var rr = k(cn, 2);
        {
          var So = (F) => {
            var te = o0(), xe = _(te);
            T(() => O(xe, `Media used in the saved draft or live version of this ${u(D) ?? ""}. New placements appear here after saving.`)), x(F, te);
          };
          I(rr, (F) => {
            u(fe).kind === "page" && F(So);
          });
        }
        var nl = k(rr, 2);
        {
          var zf = (F) => {
            var te = a0(), xe = C(te), qe = _(xe, !0), Ne = k(xe);
            T(() => O(qe, u(mt))), R("click", Ne, () => $t(!0)), x(F, te);
          };
          I(nl, (F) => {
            u(mt) && F(zf);
          });
        }
        var il = k(nl, 2);
        {
          var Bf = (F) => {
            var te = u0(), xe = k(C(te)), qe = _(xe, !0), Ne = k(xe), Yt = _(Ne, !0), Rt = k(Ne), Gn = C(Rt);
            {
              var Co = (Tn) => {
                var Xn = l0();
                R("click", Xn, () => Di("upload")), x(Tn, Xn);
              };
              I(Gn, (Tn) => {
                u($) !== "video" && Tn(Co);
              });
            }
            var ol = k(Gn);
            {
              var jf = (Tn) => {
                var Xn = c0();
                R("click", Xn, () => Di("video")), x(Tn, Xn);
              }, Wf = ce(() => ["all", "video"].includes(u($)));
              I(ol, (Tn) => {
                u(Wf) && Tn(jf);
              });
            }
            var Uf = k(ol);
            {
              var Kf = (Tn) => {
                var Xn = d0(), qf = _(Xn);
                T((Hf) => O(qf, `Browse ${Hf ?? ""}`), [() => u(ho).toLowerCase()]), R("click", Xn, () => er({ kind: "all" })), x(Tn, Xn);
              };
              I(Uf, (Tn) => {
                u(fe).kind !== "all" && Tn(Kf);
              });
            }
            T(() => {
              O(qe, u(z) ? "No media matches your search." : u(sn) === "archived" ? "No archived media here." : u(li) === "unused" ? "No unused media here." : u(fe).kind === "page" ? "No media saved on this " + u(D) + " yet." : "There is room for something new."), O(Yt, u(fe).kind === "page" ? "Browse your site library, or add something new for this " + u(D) + "." : "Add a file or video to make it reusable across your site.");
            }), x(F, te);
          };
          I(il, (F) => {
            !u(Je) && !u(mt) && !u(_e).length && F(Bf);
          });
        }
        var rl = k(il, 2);
        {
          let F = ce(() => c() && u(on));
          Rv(rl, {
            get items() {
              return u(_e);
            },
            get view() {
              return u(Zi);
            },
            get standalone() {
              return c();
            },
            get bulk() {
              return u(F);
            },
            get busy() {
              return u(Y);
            },
            get excludedIds() {
              return p();
            },
            get multiple() {
              return u(Re);
            },
            isSelected: Yu,
            onchoose: mo
          });
        }
        var sl = k(rl, 2);
        {
          var Lf = (F) => {
            var te = f0();
            x(F, te);
          };
          I(sl, (F) => {
            u(Je) && F(Lf);
          });
        }
        var Ff = k(sl, 2);
        {
          var Vf = (F) => {
            var te = p0(), xe = C(te), qe = _(xe), Ne = k(xe);
            {
              var Yt = (Rt) => {
                var Gn = h0(), Co = _(Gn, !0);
                T(() => {
                  Gn.disabled = u(Je) || u(Y), O(Co, u(Je) ? "Loading…" : "Load more");
                }), R("click", Gn, () => $t(!1)), x(Rt, Gn);
              };
              I(Ne, (Rt) => {
                u(Fe) < u(oe) && Rt(Yt);
              });
            }
            T(() => O(qe, `${u(_e).length ?? ""} of ${u(oe) ?? ""} items`)), x(F, te);
          };
          I(Ff, (F) => {
            u(_e).length && F(Vf);
          });
        }
        vn(pe, (F) => b(be, F), () => u(be)), T(
          (F) => {
            A(K, "id", t + "-media-panel-library"), A(K, "aria-labelledby", t + "-media-tab-library"), A(et, "aria-pressed", u(fe).kind === "all"), et.disabled = u(Y), wt = dn(et, 1, "", null, wt, { active: u(fe).kind === "all" }), O(Ce, u(ho)), A(_t, "aria-pressed", u(fe).kind === "unfiled"), _t.disabled = u(Y), pt = dn(_t, 1, "", null, pt, { active: u(fe).kind === "unfiled" }), A(tn, "for", t + "-media-new-folder"), A(an, "id", t + "-media-new-folder"), an.disabled = u(Y), bn.disabled = F, O(fi, u(xn) ? "Saving…" : "Create collection"), A(pe, "aria-label", u(Ua)), O(tt, u(Ua)), A(Ve, "for", t + "-media-image-search"), A(Pe, "id", t + "-media-image-search"), qr(Pe, u(z)), re.disabled = u(Y), je !== (je = u(li)) && (re.value = (re.__value = je) ?? "", Mo(re, je)), St.disabled = u(Y), En !== (En = u(Qi)) && (St.value = (St.__value = En) ?? "", Mo(St, En)), A(ln, "aria-pressed", u(Zi) === "grid"), A(Dr, "aria-pressed", u(Zi) === "list");
          },
          [() => u(Y) || !u(he).trim()]
        ), R("click", et, () => er({ kind: "all" })), R("click", _t, () => er({ kind: "unfiled" })), R("keydown", an, (F) => {
          F.key === "Enter" && (F.preventDefault(), ms());
        }), On(an, () => u(he), (F) => b(he, F)), R("click", bn, () => ms()), R("input", Pe, Zu), R("keydown", Pe, (F) => {
          F.key === "Enter" && (F.preventDefault(), $t(!0));
        }), R("change", re, (F) => hs("usage", F.currentTarget.value)), R("change", St, (F) => hs("sort", F.currentTarget.value)), R("click", ln, () => qa("grid")), R("click", Dr, () => qa("list")), x(ee, K);
      }, xf = (ee) => {
        var K = g0(), le = C(K);
        {
          var et = (Ce) => {
            {
              let Me = ce(() => {
                var pt;
                return ((pt = u(ds)) == null ? void 0 : pt.name) || "";
              }), xt = ce(() => c() ? [] : u(Re) ? u(lt).map((pt) => pt.id) : u(M) ? [u(M).id] : []), _t = ce(() => u(Re) ? null : Ya);
              vn(
                Sv(Ce, {
                  get kind() {
                    return u($);
                  },
                  get busy() {
                    return u(Y);
                  },
                  get checkingSession() {
                    return u(Ot);
                  },
                  get collectionName() {
                    return u(Me);
                  },
                  get items() {
                    return u(ft);
                  },
                  get selectedIds() {
                    return u(xt);
                  },
                  onfiles: uf,
                  onstop: bo,
                  onretry: ff,
                  onclear: hf,
                  onview: Ya,
                  get onreview() {
                    return u(_t);
                  },
                  get continueLabel() {
                    return u(Rn);
                  }
                }),
                (pt) => b(Qt, pt, !0),
                () => u(Qt)
              );
            }
          }, wt = (Ce) => {
            vn(
              Mv(Ce, {
                get busy() {
                  return u(Y);
                },
                onsave: pf,
                get url() {
                  return u(me);
                },
                set url(Me) {
                  b(me, Me, !0);
                },
                get name() {
                  return u(Se);
                },
                set name(Me) {
                  b(Se, Me, !0);
                }
              }),
              (Me) => b(Tt, Me, !0),
              () => u(Tt)
            );
          };
          I(le, (Ce) => {
            u(q) === "upload" ? Ce(et) : Ce(wt, -1);
          });
        }
        T(() => {
          A(K, "id", t + "-media-panel-" + u(q)), A(K, "aria-labelledby", t + "-media-tab-" + u(q));
        }), x(ee, K);
      };
      I(ko, (ee) => {
        u(q) === "library" ? ee(wo) : ee(xf, -1);
      });
    }
    var Sf = k(Or, 2);
    {
      var Cf = (ee) => {
        var K = C0(), le = C(K), et = k(le, 2), wt = _(et), Ce = k(et, 2), Me = C(Ce), xt = _(Me), _t = k(Me), pt = k(Ce, 4);
        {
          var tr = (tn) => {
            var an = w0(), bn = Ct(an), fi = C(bn);
            jn(fi, 17, () => u(We).slice(0, 5), pi, (W, Q) => {
              var re = Dc(), ct = _(re, !0);
              T(() => O(ct, u(Q).name)), x(W, re);
            });
            var hi = k(fi);
            {
              var Ii = (W) => {
                var Q = Dc(), re = _(Q);
                T(() => O(re, `+${u(We).length - 5} more`)), x(W, Q);
              };
              I(hi, (W) => {
                u(We).length > 5 && W(Ii);
              });
            }
            var Bn = k(bn, 2), Mn = k(C(Bn)), pe = C(Mn);
            pe.value = pe.__value = "__choose__";
            var ve = k(pe);
            ve.value = ve.__value = "";
            var Ke = k(ve);
            jn(Ke, 17, () => u(Te), pi, (W, Q) => {
              var re = Ic(), ct = _(re, !0), we = {};
              T(() => {
                O(ct, u(Q).name), we !== (we = u(Q).id) && (re.value = (re.__value = we) ?? "");
              }), x(W, re);
            }), Ir(Mn);
            var tt = k(Bn, 2), Ve = k(tt, 2);
            {
              var Pe = (W) => {
                var Q = y0();
                T(() => Q.disabled = u(Y) || u(yn)), R("click", Q, () => go("restore")), x(W, Q);
              }, ke = (W) => {
                var Q = b0(), re = Ct(Q);
                T(() => re.disabled = u(Y) || u(yn)), R("click", re, () => go("archive")), x(W, Q);
              };
              I(Ve, (W) => {
                u(sn) === "archived" ? W(Pe) : W(ke, -1);
              });
            }
            var Oe = k(Ve, 2);
            {
              var ie = (W) => {
                var Q = k0(), re = Ct(Q), ct = k(re);
                {
                  var we = (Ae) => {
                    var je = v0();
                    x(Ae, je);
                  };
                  I(ct, (Ae) => {
                    u(fo) || Ae(we);
                  });
                }
                T(() => re.disabled = u(Y) || !u(fo)), R("click", re, of), x(W, Q);
              };
              I(Oe, (W) => {
                P() && W(ie);
              });
            }
            T(() => {
              Mn.disabled = u(Y), tt.disabled = u(Y) || u(yn) || u(Ue) === "__choose__";
            }), al(Mn, () => u(Ue), (W) => b(Ue, W)), R("click", tt, () => go("move")), x(tn, an);
          };
          I(pt, (tn) => {
            u(We).length && tn(tr);
          });
        }
        var nr = k(pt, 2);
        {
          var ir = (tn) => {
            var an = S0(), bn = C(an), fi = _(bn, !0), hi = k(bn);
            {
              var Ii = (Bn) => {
                var Mn = x0();
                R("click", Mn, sf), x(Bn, Mn);
              };
              I(hi, (Bn) => {
                u(yn) && Bn(Ii);
              });
            }
            T(() => O(fi, u(en))), x(tn, an);
          };
          I(nr, (tn) => {
            u(en) && tn(ir);
          });
        }
        vn(K, (tn) => b(Z, tn), () => u(Z)), T(() => {
          A(K, "id", t + "-selected-files"), O(wt, `${u(We).length ?? ""} ${u(We).length === 1 ? "file" : "files"} selected`), Me.disabled = u(Y) || !u(_e).length, O(xt, `Select visible${u(_e).length > Ai ? " (up to " + Ai + ")" : ""}`), _t.disabled = u(Y) || !u(We).length;
        }), R("click", le, Ka), R("click", Me, rf), R("click", _t, zn), x(ee, K);
      }, Mf = (ee) => {
        var K = X0(), le = C(K);
        {
          var et = (Ce) => {
            var Me = Y0(), xt = Ct(Me), _t = k(xt, 2);
            {
              var pt = (pe) => {
                var ve = ys(), Ke = Ct(ve);
                {
                  var tt = (Pe) => {
                    var ke = M0();
                    T(() => {
                      var Oe;
                      return A(ke, "src", c() ? ((Oe = u(M)) == null ? void 0 : Oe.previewSrc) || u(ne) : u(ne));
                    }), Pi("load", ke, Wa), x(Pe, ke);
                  }, Ve = (Pe) => {
                    var ke = N0();
                    let Oe;
                    var ie = C(ke), W = C(ie);
                    let Q;
                    var re = _(W), ct = k(W, 2);
                    {
                      var we = (Ae) => {
                        var je = E0(), ze = _(je, !0);
                        T(() => O(ze, u(He))), x(Ae, je);
                      };
                      I(ct, (Ae) => {
                        u(He) && Ae(we);
                      });
                    }
                    T(() => {
                      Oe = Eo(ke, "", Oe, {
                        "--preview-max-width": u(Sn) ? 180 * u(Xu) + "px" : "100%"
                      }), A(ie, "data-size", u(At)), A(ie, "data-rotation", u(Ze).rotation || void 0), A(ie, "data-flip-x", u(Ze).flipX ? "true" : void 0), A(ie, "data-flip-y", u(Ze).flipY ? "true" : void 0), A(ie, "data-image-align", u(Ze).imageAlign === "center" ? void 0 : u(Ze).imageAlign), Eo(ie, u(Ze).width === null ? void 0 : "--image-width:" + u(Ze).width + "%"), Q = dn(W, 1, "image-frame", null, Q, { "has-dimensions": u(Sn) }), Eo(W, u(Sn) ? "--image-aspect:" + u(qt) + " / " + u(Ht) + ";--image-ratio:" + u(qt) / u(Ht) : void 0), A(re, "src", u(ne)), A(re, "alt", u(ht));
                    }), Pi("load", re, Wa), x(Pe, ke);
                  };
                  I(Ke, (Pe) => {
                    c() || u(Vt) ? Pe(tt) : Pe(Ve, -1);
                  });
                }
                x(pe, ve);
              }, tr = (pe) => {
                var ve = O0(), Ke = k(C(ve)), tt = _(Ke, !0), Ve = k(Ke), Pe = _(Ve, !0), ke = k(Ve);
                {
                  var Oe = (ie) => {
                    var W = T0();
                    T(() => {
                      A(W, "href", u(ne)), A(W, "download", u(Ie) || !0);
                    }), x(ie, W);
                  };
                  I(ke, (ie) => {
                    (!c() || typeof e.media.updateItem != "function") && ie(Oe);
                  });
                }
                T(
                  (ie) => {
                    O(tt, u(Ge) || u(Ie)), O(Pe, ie);
                  },
                  [() => Rs(u(it))]
                ), x(pe, ve);
              }, nr = (pe) => {
                var ve = I0(), Ke = Ct(ve), tt = C(Ke);
                {
                  var Ve = (ie) => {
                    var W = A0();
                    T(() => {
                      A(W, "src", u(M).embedUrl), A(W, "title", u(Ge) || "Video preview");
                    }), x(ie, W);
                  }, Pe = (ie) => {
                    var W = D0();
                    T(() => {
                      var Q;
                      return W.disabled = u(Y) || !((Q = u(M)) != null && Q.embedUrl);
                    }), R("click", W, () => {
                      b(rt, !0);
                    }), x(ie, W);
                  };
                  I(tt, (ie) => {
                    var W;
                    u(rt) && ((W = u(M)) != null && W.embedUrl) ? ie(Ve) : ie(Pe, -1);
                  });
                }
                var ke = k(Ke, 2), Oe = _(ke);
                T(() => {
                  var ie;
                  return O(Oe, `${((ie = u(M)) == null ? void 0 : ie.provider) === "vimeo" ? "Vimeo" : "YouTube"} video. The player loads only when you preview it.`);
                }), x(pe, ve);
              };
              I(_t, (pe) => {
                u(kt) === "image" ? pe(pt) : u(kt) === "document" ? pe(tr, 1) : u(kt) === "video" && pe(nr, 2);
              });
            }
            var ir = k(_t, 2);
            {
              var tn = (pe) => {
                var ve = _0(), Ke = C(ve), tt = _(Ke, !0), Ve = k(Ke), Pe = C(Ve), ke = k(Pe);
                {
                  var Oe = (Q) => {
                    var re = Ns();
                    T(() => O(re, `· ${u(M).width ?? ""} × ${u(M).height ?? ""}`)), x(Q, re);
                  };
                  I(ke, (Q) => {
                    u(kt) === "image" && Q(Oe);
                  });
                }
                var ie = k(ke);
                {
                  var W = (Q) => {
                    var re = Ns();
                    T((ct) => O(re, `· ${ct ?? ""}`), [() => Rs(u(M).bytes)]), x(Q, re);
                  };
                  I(ie, (Q) => {
                    u(kt) !== "video" && Q(W);
                  });
                }
                T(
                  (Q) => {
                    O(tt, u(M).name), O(Pe, Q);
                  },
                  [() => Ps(u(M))]
                ), x(pe, ve);
              }, an = (pe) => {
                var ve = R0(), Ke = _(ve);
                T(() => O(Ke, `Current ${u(D) ?? ""} ${u(us) ?? ""}`)), x(pe, ve);
              };
              I(ir, (pe) => {
                u(M) ? pe(tn) : pe(an, -1);
              });
            }
            var bn = k(ir, 2);
            {
              var fi = (pe) => {
                var ve = ys(), Ke = Ct(ve);
                {
                  var tt = (ke) => {
                    var Oe = P0();
                    x(ke, Oe);
                  }, Ve = (ke) => {
                    var Oe = L0(), ie = Ct(Oe), W = k(C(ie)), Q = k(ie, 3);
                    {
                      var re = (we) => {
                        var Ae = z0(), je = Ct(Ae), ze = k(C(je)), St = k(je, 2), nn = k(C(St)), Ln = C(nn);
                        Ln.value = Ln.__value = "full";
                        var Fn = k(Ln);
                        Fn.value = Fn.__value = "medium";
                        var _i = k(Fn);
                        _i.value = _i.__value = "small";
                        var En;
                        Ir(nn);
                        var Ar = k(St, 2);
                        Xv(Ar, {
                          get disabled() {
                            return u(Y);
                          },
                          get canRotate() {
                            return u(Sn);
                          },
                          get value() {
                            return u(Ze);
                          },
                          set value(ln) {
                            b(Ze, ln);
                          },
                          get size() {
                            return u(At);
                          },
                          set size(ln) {
                            b(At, ln, !0);
                          }
                        }), T(() => {
                          ze.disabled = u(Y), nn.disabled = u(Y), En !== (En = u(At)) && (nn.value = (nn.__value = En) ?? "", Mo(nn, En));
                        }), On(ze, () => u(He), (ln) => b(He, ln)), R("change", nn, (ln) => {
                          b(At, ln.currentTarget.value, !0), b(Ze, { ...u(Ze), width: null });
                        }), x(we, Ae);
                      }, ct = (we) => {
                        var Ae = B0(), je = _(Ae, !0);
                        T(() => O(je, m() === "Use featured image" ? "Used as this post’s header and card thumbnail. The library original stays unchanged." : "The image is reused without changing its other placements.")), x(we, Ae);
                      };
                      I(Q, (we) => {
                        u(Vt) ? we(ct, -1) : we(re);
                      });
                    }
                    T(() => W.disabled = u(Y)), On(W, () => u(ht), (we) => b(ht, we)), x(ke, Oe);
                  }, Pe = (ke) => {
                    var Oe = V0(), ie = Ct(Oe), W = C(ie), Q = k(W), re = k(ie, 2);
                    {
                      var ct = (je) => {
                        var ze = F0(), St = k(C(ze));
                        T(() => St.disabled = u(Y)), On(St, () => u(He), (nn) => b(He, nn)), x(je, ze);
                      };
                      I(re, (je) => {
                        u(kt) === "video" && je(ct);
                      });
                    }
                    var we = k(re, 2), Ae = _(we, !0);
                    T(() => {
                      O(W, u(kt) === "document" ? "Link text" : "Video title"), Q.disabled = u(Y), A(Q, "placeholder", u(Ie)), O(Ae, u(kt) === "document" ? "Readers get a clear download card with the document name and size." : "The video is embedded responsively. Title and caption apply to this placement.");
                    }), On(Q, () => u(Ge), (je) => b(Ge, je)), x(ke, Oe);
                  };
                  I(Ke, (ke) => {
                    u(kt) === "image" && u(Re) ? ke(tt) : u(kt) === "image" ? ke(Ve, 1) : ke(Pe, -1);
                  });
                }
                x(pe, ve);
              }, hi = (pe) => {
                var ve = ys(), Ke = Ct(ve);
                eh(Ke, () => u(M).id + ":" + u(M).version, (tt) => {
                  vn(
                    Jv(tt, {
                      get item() {
                        return u(M);
                      },
                      get media() {
                        return e.media;
                      },
                      onupdated: Ha,
                      onreload: af,
                      ondirtychange: (Ve) => {
                        b($n, Ve, !0);
                      }
                    }),
                    (Ve) => b(Pn, Ve, !0),
                    () => u(Pn)
                  );
                }), x(pe, ve);
              }, Ii = (pe) => {
                var ve = W0(), Ke = Ct(ve), tt = C(Ke), Ve = k(C(tt)), Pe = _(Ve, !0), ke = k(tt);
                {
                  var Oe = (ie) => {
                    var W = j0(), Q = k(C(W)), re = _(Q, !0);
                    T((ct) => O(re, ct), [
                      () => new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(new Date(u(M).createdAt))
                    ]), x(ie, W);
                  };
                  I(ke, (ie) => {
                    u(M).createdAt && ie(Oe);
                  });
                }
                T((ie) => O(Pe, ie), [
                  () => u(kt) === "video" ? Ps(u(M)) : u(M).mimeType
                ]), x(pe, ve);
              };
              I(bn, (pe) => {
                c() ? u(M) && typeof e.media.updateItem == "function" ? pe(hi, 1) : u(M) && pe(Ii, 2) : pe(fi);
              });
            }
            var Bn = k(bn, 2);
            {
              var Mn = (pe) => {
                var ve = $0(), Ke = Ct(ve), tt = k(C(Ke)), Ve = k(C(tt)), Pe = C(Ve);
                Pe.value = Pe.__value = "";
                var ke = k(Pe);
                jn(ke, 17, () => u(Te), pi, (we, Ae) => {
                  var je = Ic(), ze = _(je, !0), St = {};
                  T(() => {
                    O(ze, u(Ae).name), St !== (St = u(Ae).id) && (je.value = (je.__value = St) ?? "");
                  }), x(we, je);
                }), Ir(Ve);
                var Oe = k(tt), ie = _(Oe, !0), W = k(Ke, 2), Q = k(C(W));
                {
                  var re = (we) => {
                    var Ae = H0();
                    jn(Ae, 21, () => u(M).usages, pi, (je, ze, St, nn) => {
                      var Ln = q0(), Fn = C(Ln);
                      {
                        var _i = (cn) => {
                          var Nn = U0(), rr = _(Nn, !0);
                          T(
                            (So) => {
                              A(Nn, "href", So), O(rr, u(ze).title);
                            },
                            [
                              () => Qf(V(u(ze)), u(ze).id)
                            ]
                          ), x(cn, Nn);
                        }, En = ce(() => c() && V(u(ze))), Ar = (cn) => {
                          var Nn = K0(), rr = _(Nn, !0);
                          T(() => O(rr, u(ze).title)), x(cn, Nn);
                        };
                        I(Fn, (cn) => {
                          u(En) ? cn(_i) : cn(Ar, -1);
                        });
                      }
                      var ln = k(Fn), Dr = C(ln), gs = k(Dr);
                      {
                        var xo = (cn) => {
                          var Nn = Ns();
                          T(() => O(Nn, `· ${u(ze).draft && u(ze).published ? "Draft and live" : u(ze).published ? "Live" : "Draft"}`)), x(cn, Nn);
                        };
                        I(gs, (cn) => {
                          (u(ze).draft || u(ze).published) && cn(xo);
                        });
                      }
                      T(() => O(Dr, u(ze).type === "page" ? "Page" : u(ze).type === "post" ? "Post" : u(ze).type === "gallery" ? "Gallery" : u(ze).type === "pattern" ? "Pattern" : u(ze).type === "theme" ? "Theme area" : u(ze).type)), x(je, Ln);
                    }), x(we, Ae);
                  }, ct = (we) => {
                    var Ae = J0();
                    x(we, Ae);
                  };
                  I(Q, (we) => {
                    var Ae;
                    (Ae = u(M).usages) != null && Ae.length ? we(re) : we(ct, -1);
                  });
                }
                T(() => {
                  Ve.disabled = u(Y) || u($n) || u(M).archived, Oe.disabled = u(Y) || u($n) || u(M).archived || u(Xe) === (u(M).folderId || ""), O(ie, u(mn) ? "Saving…" : "Update collection");
                }), al(Ve, () => u(Xe), (we) => b(Xe, we)), R("click", Oe, df), x(pe, ve);
              };
              I(Bn, (pe) => {
                u(M) && pe(Mn);
              });
            }
            R("click", xt, Ka), x(Ce, Me);
          }, wt = (Ce) => {
            var Me = G0(), xt = k(C(Me)), _t = _(xt, !0);
            T(() => O(_t, c() ? "Media details" : "Choose your " + (u($) === "document" ? "PDF" : u($) === "video" ? "video" : "image"))), x(Ce, Me);
          };
          I(le, (Ce) => {
            u(ne) ? Ce(et) : Ce(wt, -1);
          });
        }
        vn(K, (Ce) => b(J, Ce), () => u(J)), T(() => A(K, "aria-label", c() ? "Media details" : u(kt) === "image" ? "Image placement" : "Media placement")), x(ee, K);
      };
      I(Sf, (ee) => {
        u(q) === "library" && c() && u(on) ? ee(Cf) : u(q) === "library" && ee(Mf, 1);
      });
    }
    var Qa = k(st, 2);
    {
      var Ef = (ee) => {
        var K = Q0(), le = C(K), et = _(le, !0), wt = k(le), Ce = k(wt), Me = C(Ce), xt = _(Me, !0), _t = k(Me);
        vn(K, (pt) => b(ye, pt), () => u(ye)), T(() => {
          A(K, "aria-describedby", t + "-upload-discard-description"), A(K, "aria-label", u(ue).title), O(et, u(ue).title), A(wt, "id", t + "-upload-discard-description"), O(xt, u(ue).label);
        }), R("keydown", K, (pt) => {
          pt.key === "Escape" && (pt.preventDefault(), pt.stopPropagation(), yo());
        }), R("click", Me, cf), R("click", _t, yo), x(ee, K);
      };
      I(Qa, (ee) => {
        u(ue) && ee(Ef);
      });
    }
    var Nf = k(Qa, 2), Za = C(Nf), el = C(Za);
    {
      var Tf = (ee) => {
        var K = Z0(), le = k(C(K));
        T(() => le.disabled = u(Y)), R("click", le, lf), x(ee, K);
      };
      I(el, (ee) => {
        u(ci) && ee(Tf);
      });
    }
    var tl = k(el);
    {
      var Of = (ee) => {
        var K = tk(), le = C(K), et = k(le);
        {
          var wt = (Ce) => {
            var Me = ek(), xt = k(Ct(Me));
            T(() => xt.disabled = u(Y)), R("click", xt, () => {
              b(lt, []);
            }), x(Ce, Me);
          };
          I(et, (Ce) => {
            u(lt).length && Ce(wt);
          });
        }
        T(() => O(le, `${u(lt).length ?? ""} of ${u(Xi) ?? ""} images selected`)), x(ee, K);
      };
      I(tl, (ee) => {
        u(Re) && ee(Of);
      });
    }
    var Af = k(tl);
    {
      var Df = (ee) => {
        var K = nk(), le = _(K, !0);
        T(() => O(le, u(Ee))), x(ee, K);
      }, If = (ee) => {
        var K = ik(), le = _(K, !0);
        T(() => O(le, u($e))), x(ee, K);
      }, _f = (ee) => {
        var K = rk();
        x(ee, K);
      };
      I(Af, (ee) => {
        u(Ee) ? ee(Df) : u($e) ? ee(If, 1) : ee(_f, -1);
      });
    }
    var Rf = k(Za, 2);
    {
      var Pf = (ee) => {
        var K = sk(), le = C(K), et = _(le, !0), wt = k(le), Ce = _(wt, !0);
        T(() => {
          var Me, xt;
          le.disabled = u(xn) || u(mn) || u(Jn), O(et, u(Jt) ? "Stop and close" : "Cancel"), wt.disabled = u(Y) || !u(Re) && u(q) !== "library" || (u(Re) ? !u(lt).length : !u(ne)) || ((Me = u(M)) == null ? void 0 : Me.archived) && !u(Yn) && ((xt = y()) == null ? void 0 : xt.src) !== u(ne), O(Ce, u(Re) ? "Add " + u(lt).length + " " + (u(lt).length === 1 ? "image" : "images") : u(Vt) ? m() : u(Yn) ? "Save " + u(us) + " details" : "Insert " + u(us));
        }), R("click", le, vo), x(ee, K);
      };
      I(Rf, (ee) => {
        c() || ee(Pf);
      });
    }
    T(() => {
      A(S, "aria-busy", u(Y)), Cn = dn(st, 1, "media-library-body", null, Cn, { "without-placement": u(q) !== "library" });
    }), Pi("submit", S, gf), R("keydown", Qe, yf), x(g, S);
  };
  let r = de(e, "editor", 3, null), s = de(e, "index", 3, null), o = de(e, "position", 3, null), a = de(e, "range", 3, null), l = de(e, "onclose", 3, () => {
  }), c = de(e, "standalone", 3, !1), d = de(e, "onSelectImage", 3, null), f = de(e, "onSelectImages", 3, null), h = de(e, "maxSelection", 3, 20), p = de(e, "excludedIds", 19, () => []), m = de(e, "selectionLabel", 3, "Use featured image"), y = de(e, "initialImage", 3, null), v = de(e, "kind", 3, "image"), w = de(e, "initialSource", 3, ""), P = de(e, "onCreateGallery", 3, null);
  const D = ce(() => e.config.mediaContentLabel || (e.config.mediaContentType === "post" ? "post" : "page")), V = (g) => g.type === "site" ? e.config.siteSettingsUrl : g.type === "page" ? e.config.pageEditUrl : g.type === "post" ? e.config.postEditUrl : g.type === "gallery" ? e.config.galleryEditUrl : g.type === "pattern" ? e.config.patternEditUrl : g.type === "theme" ? e.config.themeAreasUrl : null;
  let se = B(void 0), be = B(void 0), J = B(void 0), Z = B(void 0), q = B("library");
  const $ = ce(() => c() ? "all" : typeof d() == "function" || typeof f() == "function" ? "image" : v() === "file" ? "document" : v());
  let Le = B(hr(Ts(() => c() ? "all" : typeof d() == "function" || typeof f() == "function" ? "image" : v() === "file" ? "document" : v()))), ne = B(""), Ge = B(""), Ie = B(""), it = B(0), ot = B(""), me = B(""), Se = B(""), rt = B(!1), Tt = B(void 0), Ot = B(!1), Qt = B(void 0), ye = B(void 0), ue = B(null), ft = B([]), at = 0;
  const Kt = ce(() => u(ft).some((g) => ["queued", "uploading", "stopped"].includes(g.status) || g.status === "failed" && g.retryable)), Rn = ce(() => c() ? "View uploaded files" : u(Re) ? "Review selected images" : "Continue to " + (u($) === "document" ? "PDF" : "image") + " details");
  let ht = B(""), He = B(""), At = B("full"), Ze = B({
    width: null,
    rotation: 0,
    flipX: !1,
    flipY: !1,
    imageAlign: "center"
  }), qt = B(null), Ht = B(null), M = B(null), Te = B([]), _e = B([]), fe = B({ kind: "all" }), z = B(""), oe = B(0), Fe = B(0), Je = B(!1), mt = B(""), Dt = B(""), Ee = B(""), Jt = B(!1), xn = B(!1), mn = B(!1), Jn = B(!1), Xe = B(""), he = B(""), bt = B(""), $e = B(""), gn, It, Ft = !1;
  const ai = new No(), vt = new No(), Zt = new No(), Re = ce(() => typeof f() == "function"), Vt = ce(() => typeof d() == "function" || u(Re)), Xi = ce(() => Math.max(1, Math.min(20, Number.isInteger(h()) ? h() : 20)));
  let lt = B([]), Qi = B("newest"), li = B("all"), sn = B("active");
  const ls = "cms89.media.view";
  function uo() {
    try {
      return localStorage.getItem(ls) === "list" ? "list" : "grid";
    } catch {
      return "grid";
    }
  }
  let Zi = B(hr(Ts(uo))), on = B(!1), We = B([]), Ue = B("__choose__"), Ye = B(!1), en = B(""), yn = B(!1), $n = B(!1), Pn = B(void 0), ci = B(null);
  const Ai = 60, fo = ce(() => !!P() && u(We).length > 0 && u(We).length <= 20 && u(We).every((g) => Wn(g) === "image" && !g.archived)), Yu = (g) => c() && u(on) ? u(We).some((S) => S.id === g.id) : u(Re) ? u(lt).some((S) => S.id === g.id) : u(ne) === g.src, Yn = ce(() => !c() && !u(Vt) && (o() !== null || s() !== null)), Nr = Ts(() => {
    var g, S;
    return o() !== null ? (g = r()) == null ? void 0 : g.state.doc.nodeAt(o()) : s() !== null ? (S = r()) == null ? void 0 : S.state.doc.maybeChild(s()) : null;
  }), Gu = () => o() !== null ? r().state.doc.nodeAt(o()) === Nr : r().state.doc.maybeChild(s()) === Nr, Sn = ce(() => Number.isInteger(u(qt)) && u(qt) > 0 && Number.isInteger(u(Ht)) && u(Ht) > 0 && u(qt) * u(Ht) <= 2e7), Xu = ce(() => u(Sn) ? [90, 270].includes(u(Ze).rotation) ? u(Ht) / u(qt) : u(qt) / u(Ht) : 1);
  function cs(g, S, U = !1) {
    u(Sn) && !U || !Number.isInteger(g) || !Number.isInteger(S) || g < 1 || S < 1 || g * S > 2e7 || (b(qt, g, !0), b(Ht, S, !0));
  }
  function Wa(g) {
    const S = g.currentTarget;
    S.currentSrc && S.currentSrc !== new URL(u(ne), window.location.href).href || cs(S.naturalWidth, S.naturalHeight, !0);
  }
  function Qu(g) {
    b(Ze, {
      width: Number.isInteger(g.width) && g.width >= 10 && g.width <= 100 ? g.width : null,
      rotation: [0, 90, 180, 270].includes(g.rotation) ? g.rotation : 0,
      flipX: g.flipX === !0,
      flipY: g.flipY === !0,
      imageAlign: ["left", "center", "right"].includes(g.imageAlign) ? g.imageAlign : "center"
    }), cs(g.naturalWidth, g.naturalHeight);
  }
  const Y = ce(() => u(Jt) || u(Ot) || u(xn) || u(mn) || u(Jn) || u(Ye)), ds = ce(() => u(fe).kind === "folder" ? u(Te).find((g) => g.id === u(fe).id) : null), ho = ce(() => u($) === "image" ? "All images" : u($) === "document" ? "All PDFs" : u($) === "video" ? "All videos" : "All media"), Ua = ce(() => {
    var g;
    return u(fe).kind === "page" ? "Used in this " + u(D) : u(fe).kind === "unfiled" ? "No collection" : ((g = u(ds)) == null ? void 0 : g.name) || u(ho);
  }), kt = ce(() => u(M) ? Wn(u(M)) : u($)), Tr = ce(() => [
    "library",
    ...u($) !== "video" ? ["upload"] : [],
    ...["all", "video"].includes(u($)) ? ["video"] : []
  ]), us = ce(() => u(kt) === "video" ? "video" : u(kt) === "document" ? "PDF" : "image");
  async function $t(g = !0) {
    clearTimeout(gn), b(Je, !0), b(mt, ""), g && (b(_e, []), b(oe, 0), b(Fe, 0));
    const S = g ? 0 : u(Fe);
    try {
      const U = await ai.run((st) => {
        var Cn;
        return e.media.list(
          {
            filter: u(fe),
            search: u(z),
            offset: S,
            pageId: (Cn = e.config.page) == null ? void 0 : Cn.id,
            contentType: e.config.mediaContentType || "page",
            kind: u(Le) === "all" ? null : u(Le),
            sort: u(Qi),
            usage: u(li),
            status: u(sn)
          },
          { signal: st }
        );
      });
      if (U.stale || Ft) return;
      const ae = U.value, Qe = ae.items.filter((st) => u(Le) === "all" || Wn(st) === u(Le));
      if (b(_e, g ? Qe : Xf(u(_e), Qe)), b(oe, ae.total, !0), b(Fe, ae.offset + ae.items.length), u(M) && !u($n)) {
        const st = ae.items.find((Cn) => Cn.id === u(M).id);
        st && (!Number.isInteger(u(M).version) || Number.isInteger(st.version) && st.version >= u(M).version) && b(M, st);
      }
      b(Je, !1);
    } catch (U) {
      if (Ft) return;
      b(
        mt,
        U.message === "Failed to fetch" ? "Could not reach the media library. Check your connection and retry." : U.message,
        !0
      ), b(Je, !1);
    }
  }
  async function di() {
    var g;
    b(Dt, "");
    try {
      const S = await Zt.run((U) => e.media.folders({ signal: U }));
      if (S.stale || Ft) return;
      b(Te, S.value), u(fe).kind === "folder" && !u(bt) && b(bt, ((g = u(Te).find((U) => U.id === u(fe).id)) == null ? void 0 : g.name) || "", !0);
    } catch (S) {
      Ft || b(Dt, S.message, !0);
    }
  }
  async function po(g, S = ll(g)) {
    if (S)
      try {
        const U = await vt.run((ae) => e.media.item(S, { signal: ae }));
        if (U.stale || Ft || g !== u(ne)) return;
        b(M, U.value), b(Xe, u(M).folderId || "", !0);
      } catch (U) {
        U.status !== 404 && !Ft && b($e, "Placement details are available here; library information could not be loaded.");
      }
  }
  function er(g) {
    var S;
    zn(), b(fe, g), b(
      bt,
      g.kind === "folder" && ((S = u(Te).find((U) => U.id === g.id)) == null ? void 0 : S.name) || "",
      !0
    ), $t(!0);
  }
  function Zu(g) {
    zn(), b(z, g.currentTarget.value, !0), ai.cancel(), b(Je, !0), clearTimeout(gn), gn = setTimeout(() => $t(!0), 300);
  }
  function mo(g, S = !1) {
    return c() && u(on) ? (nf(g), !0) : c() && g.src !== u(ne) && u(Pn) ? (u(Pn).requestLeave(() => fs(g, S)), !0) : fs(g, S);
  }
  function fs(g, S = !1) {
    var ae;
    if (g.archived && !c() && !(u(Yn) && u(ne) === g.src) && !(u(Vt) && ((ae = y()) == null ? void 0 : ae.src) === g.src))
      return b(ci, g), b(Ee, "This item is archived. Restore it before adding it to new content."), b($e, ""), !1;
    if (u($) !== "all" && Wn(g) !== u($)) return;
    if (u(Re)) {
      if (p().includes(g.id)) return;
      const Qe = u(lt).some((st) => st.id === g.id);
      if (!Qe && u(lt).length >= u(Xi)) {
        b(Ee, "Choose up to " + u(Xi) + " images. Remove a selection to add another.");
        return;
      }
      b(lt, Qe ? S ? u(lt) : u(lt).filter((st) => st.id !== g.id) : [...u(lt), g]);
    }
    return vt.cancel(), u(ne) !== g.src && (b(ht, g.alt || "", !0), b(He, g.caption || "", !0), b(Ge, g.name, !0), b(Ze, {
      ...u(Ze),
      rotation: 0,
      flipX: !1,
      flipY: !1
    }), b(qt, null), b(Ht, null)), b(M, g), cs(g.width, g.height), b(ne, g.src, !0), b(Xe, g.folderId || "", !0), b(Ie, g.filename || g.name, !0), b(it, g.bytes || 0, !0), b(ot, g.id, !0), b(rt, !1), b(Ee, ""), b($e, ""), b(ci, null), b($n, !1), u(Re) || Ri().then(() => {
      var Qe, st;
      window.innerWidth <= 720 && ((Qe = u(J)) == null || Qe.scrollIntoView({ behavior: "smooth", block: "start" }), (st = u(J)) == null || st.focus({ preventScroll: !0 }));
    }), !0;
  }
  function ef() {
    var g, S;
    (g = u(Z)) == null || g.scrollIntoView({ behavior: "smooth", block: "start" }), (S = u(Z)) == null || S.focus({ preventScroll: !0 });
  }
  function Ka() {
    var g, S;
    (g = u(be)) == null || g.scrollIntoView({ behavior: "smooth", block: "start" }), (S = u(be)) == null || S.focus({ preventScroll: !0 });
  }
  function zn() {
    b(We, []), b(Ue, "__choose__"), b(yn, !1), b(en, "");
  }
  function qa(g) {
    b(Zi, g, !0);
    try {
      localStorage.setItem(ls, g);
    } catch {
    }
  }
  function hs(g, S) {
    zn(), g === "sort" ? b(Qi, S, !0) : g === "usage" ? b(li, S, !0) : b(sn, S, !0), $t(!0);
  }
  function tf() {
    const g = () => {
      b($n, !1), b(on, !u(on)), zn();
    };
    u(Pn) ? u(Pn).requestLeave(g) : g();
  }
  function nf(g) {
    u(We).some((S) => S.id === g.id) ? b(We, u(We).filter((S) => S.id !== g.id)) : u(We).length >= Ai ? b(en, "Choose up to " + Ai + " files for one action.") : (b(We, [...u(We), g]), b(en, ""));
  }
  function rf() {
    b(We, u(_e).slice(0, Ai)), b(
      en,
      u(_e).length > Ai ? "Selected the first " + Ai + " visible files. Run one batch, then select more." : "",
      !0
    );
  }
  async function go(g) {
    if (!(u(Y) || !u(We).length || u(yn))) {
      b(Ye, !0), b(en, "");
      try {
        const S = u(We).length;
        await e.media.batch({
          items: u(We).map(({ id: U, version: ae }) => ({ id: U, version: ae })),
          action: g,
          ...g === "move" ? { folderId: u(Ue) || null } : {}
        }), zn(), b(M, null), b(ne, ""), b($n, !1), b($e, S + " " + (S === 1 ? "file" : "files") + (g === "move" ? " organized." : g === "archive" ? " archived. Existing content keeps working." : " restored.")), await Promise.all([$t(!0), di()]);
      } catch (S) {
        b(yn, S.status === 409), b(
          en,
          u(yn) ? "Some selected files changed. Your selection is still here. Reload the library and review them before retrying." : S.message || "The selected files could not be updated.",
          !0
        );
      } finally {
        b(Ye, !1);
      }
    }
  }
  function sf() {
    zn(), $t(!0);
  }
  function of() {
    !u(fo) || u(Y) || P()([...u(We)]);
  }
  function Ha(g) {
    var U;
    const S = (U = u(M)) == null ? void 0 : U.archived;
    b(M, g), b(ne, g.src, !0), b(Ge, g.name, !0), b(Ie, g.filename || g.name, !0), b(_e, u(_e).map((ae) => ae.id === g.id ? g : ae)), b($n, !1), b(
      $e,
      g.archived ? "Media archived. Existing content keeps working." : S ? "Media restored." : "Library details saved.",
      !0
    ), $t(!0), di();
  }
  async function af() {
    if (u(M))
      try {
        const g = await e.media.item(u(M).id);
        Ha(g);
      } catch (g) {
        b(Ee, g.message || "The latest details could not be loaded.", !0);
      }
  }
  async function lf() {
    if (!(!u(ci) || u(Y))) {
      b(mn, !0), b(Ee, "");
      try {
        const g = await e.media.restoreItem(u(ci).id, u(ci).version);
        b(ci, null), fs(g), b($e, "Media restored. It is ready to reuse."), await $t(!0);
      } catch (g) {
        b(Ee, g.message || "The item could not be restored.", !0);
      } finally {
        b(mn, !1);
      }
    }
  }
  function ps(g, S, U) {
    return b(ue, { title: g, label: S, next: U }), Ri().then(() => {
      var ae, Qe;
      (ae = u(ye)) == null || ae.scrollIntoView({ behavior: "smooth", block: "nearest" }), (Qe = u(ye)) == null || Qe.focus({ preventScroll: !0 });
    }), !1;
  }
  function cf() {
    var S;
    const g = (S = u(ue)) == null ? void 0 : S.next;
    b(ue, null), g == null || g();
  }
  function yo() {
    b(ue, null), Ri().then(() => {
      var g;
      return (g = u(Qt)) == null ? void 0 : g.focusResults();
    });
  }
  function Ja(g = l()) {
    if (u(xn) || u(mn) || u(Jn) || u(Ye)) return !1;
    const S = () => u(Jt) || u(Kt) ? ps("Leave unfinished uploads?", u(Jt) || u(Ot) ? "Stop and close" : "Leave uploads", () => {
      bo(), g == null || g();
    }) : (bo(), g == null || g(), !0);
    return u(Pn) ? u(Pn).requestLeave(S) : S();
  }
  Uo(() => {
    if (!u(Jt) && !u(Kt)) return;
    const g = (S) => {
      S.preventDefault(), S.returnValue = "";
    };
    return window.addEventListener("beforeunload", g), () => window.removeEventListener("beforeunload", g);
  });
  async function ms(g = !1) {
    if (u(Y)) return;
    const S = (g ? u(bt) : u(he)).trim();
    if (!S) {
      b(Dt, "Give the collection a name.");
      return;
    }
    b(xn, !0), b(Dt, "");
    try {
      const U = await (g ? e.media.renameFolder(u(fe).id, S) : e.media.createFolder(S));
      b(Te, [
        ...u(Te).filter((ae) => ae.id !== U.id),
        U
      ].sort((ae, Qe) => ae.name.localeCompare(Qe.name))), g || b(he, ""), di(), er({ kind: "folder", id: U.id });
    } catch (U) {
      b(Dt, U.message, !0);
    } finally {
      b(xn, !1);
    }
  }
  async function df() {
    if (!(u(Y) || !u(M))) {
      b(mn, !0), b(Ee, "");
      try {
        b(M, await e.media.move(u(M).id, u(Xe) || null, u(M).version)), b($e, "Collection updated. Existing placements keep working."), di(), $t(!0);
      } catch (g) {
        b(Ee, g.message, !0);
      } finally {
        b(mn, !1);
      }
    }
  }
  const ui = new Nv({
    upload: (g, S, U) => e.media.upload(g, S, U),
    onState: (g) => {
      b(ft, g.items), b(Jt, g.running, !0);
    },
    onItem: (g) => {
      u(Re) && !u(lt).some((S) => S.id === g.id) && u(lt).length >= u(Xi) ? at++ : mo(g, !0);
    },
    onComplete: async (g) => {
      var S;
      Ft || (b(
        Ee,
        g.failed ? g.failed + " " + (g.failed === 1 ? "file could" : "files could") + " not be uploaded. See the per-file results above." : "",
        !0
      ), u(ci) && b(Ee, "This item is archived. Restore it before adding it to new content."), b(
        $e,
        g.saved ? (g.saved === 1 ? "File saved" : g.saved + " files saved") + " in your reusable media library." + (at ? " " + at + " extra " + (at === 1 ? "image was" : "images were") + " saved without selecting; your gallery selection is full." : "") : "",
        !0
      ), g.stopped && b($e, u($e) + ((u($e) ? " " : "") + "Upload stopped. Completed files remain saved; retry unfinished files to continue.")), g.saved && di(), await Ri(), !u(ue) && !u(Jt) && u(q) === "upload" && ((S = u(Qt)) == null || S.focusResults()));
    }
  });
  async function $a(g) {
    ui.clear(), b(Ee, ""), b($e, ""), at = 0, b(on, !1), zn();
    try {
      await ui.start(g, {
        folderId: u(fe).kind === "folder" ? u(fe).id : null,
        kind: u($)
      });
    } catch (S) {
      b(Ee, S.message, !0);
    }
  }
  function uf(g) {
    if (!(u(Y) || !g.length)) {
      if (g.length > 20) {
        b(Ee, "Choose up to 20 files at a time. No files from this selection were uploaded.");
        return;
      }
      return u(Kt) ? ps("Replace unfinished uploads?", "Replace batch", () => $a(g)) : $a(g);
    }
  }
  async function ff() {
    var S, U, ae;
    if (u(Y)) return;
    b(ue, null), b(Ee, ""), b($e, ""), b(Ot, !0);
    const g = new AbortController();
    It = g;
    try {
      return await ((U = (S = e.media).refreshSession) == null ? void 0 : U.call(S, { signal: g.signal })), Ft || g.signal.aborted ? void 0 : (b(Ot, !1), await ui.retry());
    } catch (Qe) {
      !Ft && !g.signal.aborted && (b(Ee, Qe.message || "Your session could not be checked. Please retry.", !0), await Ri(), (ae = u(Qt)) == null || ae.focusResults());
    } finally {
      It === g && (It = null), b(Ot, !1);
    }
  }
  function hf() {
    const g = () => {
      ui.clear(), b(Ee, ""), b($e, "");
    };
    if (u(Kt)) return ps("Clear unfinished uploads?", "Clear batch", g);
    g();
  }
  async function Ya(g = null) {
    var U, ae;
    if (u(Y) || (g && ((U = u(M)) == null ? void 0 : U.id) === g.id && u(M).version >= g.version && (g = u(M)), g && fs(g, !0) === !1)) return;
    b(z, ""), b(li, "all"), b(Qi, "newest"), b(fe, ui.folderId ? { kind: "folder", id: ui.folderId } : { kind: "all" }), b(sn, c() && ((ae = u(M)) != null && ae.archived) ? "archived" : "active", !0), c() && b(Le, "all"), b(q, "library"), await Ri();
    const S = (c() ? g : !u(Re) && u(ne)) ? u(J) : u(be);
    S == null || S.scrollIntoView({ behavior: "smooth", block: "start" }), S == null || S.focus({ preventScroll: !0 }), await $t(!0);
  }
  function bo() {
    ui.stop(), It == null || It.abort();
  }
  function vo() {
    u(xn) || u(mn) || u(Jn) || u(Ye) || Ja(l());
  }
  async function pf() {
    if (!(u(Y) || !u(me).trim())) {
      b(Jt, !0), b(Ee, ""), b($e, ""), It = new AbortController();
      try {
        const g = await e.media.addVideo(u(me).trim(), u(Se).trim(), u(fe).kind === "folder" ? u(fe).id : null, { signal: It.signal });
        if (Ft || It.signal.aborted) return;
        mo(g), b(
          $e,
          g.archived ? c() ? "This video is already archived. Restore it to reuse." : "" : c() ? "Video saved. Reuse it from any page or post." : "Video saved in your library. Choose Insert video when you are ready.",
          !0
        ), g.archived && c() && b(sn, "archived"), b(me, ""), b(Se, ""), b(z, ""), u(fe).kind !== "folder" && b(fe, { kind: "all" }), c() && b(Le, "video"), b(q, "library"), $t(!0), di();
      } catch (g) {
        Ft || b(
          Ee,
          g.name === "AbortError" ? "The request was interrupted. Check the library before retrying." : g.message,
          !0
        );
      } finally {
        b(Jt, !1), It = null;
      }
    }
  }
  async function Di(g) {
    const S = async () => {
      var U;
      b($n, !1), b(q, g, !0), g !== "library" && (b(on, !1), zn()), await Ri(), g === "video" && ((U = u(Tt)) == null || U.focus());
    };
    g !== u(q) && u(Pn) ? u(Pn).requestLeave(S) : await S();
  }
  function mf(g) {
    zn(), b(Le, g, !0), $t(!0);
  }
  function gf(g) {
    if (g.preventDefault(), !(u(Y) || c())) {
      if (u(Kt) && (u(Re) ? u(lt).length : u(ne))) return ps("Leave unfinished uploads?", u(Re) ? "Add images and close" : "Insert and close", Ga);
      Ga();
    }
  }
  function Ga() {
    if (!(u(Y) || c())) {
      if (b(Ee, ""), u(Re)) {
        if (!u(lt).length) {
          b(Ee, "Choose at least one image.");
          return;
        }
        f()(u(lt)), l()();
        return;
      }
      if (!u(ne)) {
        b(Ee, "Choose media from the library or add something new.");
        return;
      }
      b(Jn, !0);
      try {
        if (u(Yn) && !Gu()) throw new Error("This block changed. Close the picker and reopen its settings.");
        if (u(kt) === "document" || u(kt) === "video") {
          const U = u(kt) === "document" ? "file" : "video", ae = u(kt) === "document" ? {
            src: u(ne),
            name: u(Ie),
            title: u(Ge).trim() || u(Ie),
            size: u(it)
          } : {
            mediaId: u(ot),
            src: u(ne),
            title: u(Ge).trim() || u(Ie),
            caption: u(He)
          };
          if (!r().chain().focus().command(u(Yn) ? o() !== null ? lv(U, o(), ae) : av(U, s(), ae) : ov(U, ae, a())).run()) throw new Error("The media could not be inserted. Close the picker and try again.");
          l()();
          return;
        }
        if ([90, 270].includes(u(Ze).rotation) && !u(Sn)) throw new Error("Wait for the image to load before saving its rotation.");
        const g = {
          src: u(ne),
          alt: u(ht),
          caption: u(He),
          size: u(At),
          ...u(Ze),
          naturalWidth: u(Sn) ? u(qt) : null,
          naturalHeight: u(Sn) ? u(Ht) : null
        };
        if (u(Vt)) {
          d()({
            src: u(ne),
            alt: u(ht),
            naturalWidth: u(Sn) ? u(qt) : null,
            naturalHeight: u(Sn) ? u(Ht) : null
          }), l()();
          return;
        }
        if (!r().chain().focus().command(u(Yn) ? o() !== null ? sv(o(), g) : rv(s(), g) : iv(g, a())).run()) throw new Error("The image could not be inserted. Close the picker and try again.");
        l()();
      } catch (g) {
        b(Ee, g.message, !0);
      } finally {
        b(Jn, !1);
      }
    }
  }
  async function yf(g) {
    var S;
    u(Y) || !["ArrowLeft", "ArrowRight"].includes(g.key) || (g.preventDefault(), await Di(u(Tr)[(u(Tr).indexOf(u(q)) + (g.key === "ArrowRight" ? 1 : u(Tr).length - 1)) % u(Tr).length]), (S = u(se).querySelector('[data-media-tab="' + u(q) + '"]')) == null || S.focus());
  }
  $f(() => {
    if (u(Vt) && y() && (b(ne, y().src, !0), b(ht, y().alt || "", !0), cs(y().naturalWidth, y().naturalHeight), po(u(ne))), u(Yn)) {
      const g = (Nr == null ? void 0 : Nr.attrs) || {};
      b(ne, g.src, !0), b(He, g.caption || "", !0), u($) === "image" ? (b(ht, g.alt, !0), b(At, g.size, !0), Qu(g), po(u(ne))) : (b(Ge, g.title || g.name || "", !0), b(Ie, g.name || g.title || "", !0), b(it, g.size || 0, !0), b(ot, g.mediaId || "", !0), po(u(ne), u(ot) || ll(u(ne))));
    }
    return b(fe, { kind: "all" }), w() && ["all", "video"].includes(u($)) && (b(me, w()), Di("video")), c() || u(se).showModal(), di(), $t(!0), () => {
      Ft = !0, clearTimeout(gn), ai.cancel(), vt.cancel(), Zt.cancel(), ui.dispose(), It == null || It.abort();
    };
  });
  var bf = { requestClose: Ja }, Xa = ys(), vf = Ct(Xa);
  {
    var kf = (g) => {
      var S = ak(), U = Ct(S), ae = k(C(U), 2), Qe = C(ae), st = k(Qe), Cn = k(U, 2);
      let Or;
      var ko = C(Cn);
      i(ko), vn(Cn, (wo) => b(se, wo), () => u(se)), T(() => {
        Qe.disabled = u(Y), st.disabled = u(Y), Or = dn(Cn, 1, "image-dialog media-library-dialog media-manager", null, Or, { "media-upload-view": u(q) === "upload" });
      }), R("click", Qe, () => Di("video")), R("click", st, () => Di("upload")), x(g, S);
    }, wf = (g) => {
      var S = lk(), U = C(S);
      i(U), vn(S, (ae) => b(se, ae), () => u(se)), T(() => A(S, "aria-label", u(Yn) ? "Media details and library" : "Choose media")), Pi("cancel", S, (ae) => {
        ae.preventDefault(), u(ue) ? yo() : vo();
      }), x(g, S);
    };
    I(vf, (g) => {
      c() ? g(kf) : g(wf, -1);
    });
  }
  return x(n, Xa), Cr(bf);
}
xr(["click", "keydown", "input", "change"]);
const Fk = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ck
}, Symbol.toStringTag, { value: "Module" }));
export {
  Nk as $,
  Ou as A,
  My as B,
  Pb as C,
  nt as D,
  Hn as E,
  E as F,
  Tk as G,
  Ok as H,
  lo as I,
  Gs as J,
  es as K,
  xk as L,
  ck as M,
  G as N,
  Zh as O,
  pn as P,
  Ck as Q,
  dt as R,
  L as S,
  X as T,
  Sk as U,
  ep as V,
  wk as W,
  Nt as X,
  Jh as Y,
  cd as Z,
  hy as _,
  ug as a,
  Oi as a0,
  ti as a1,
  fd as a2,
  so as a3,
  yk as a4,
  bk as a5,
  Er as a6,
  Lk as a7,
  Bk as a8,
  zk as a9,
  Ak as aa,
  Yi as ab,
  mk as ac,
  Fk as ad,
  Dn as b,
  ge as c,
  Vh as d,
  _n as e,
  De as f,
  j as g,
  gk as h,
  Ba as i,
  Tu as j,
  eh as k,
  Mk as l,
  Va as m,
  ky as n,
  Rb as o,
  Pk as p,
  Dk as q,
  kg as r,
  Ik as s,
  _k as t,
  vg as u,
  Ek as v,
  Rk as w,
  fy as x,
  vk as y,
  kk as z
};
