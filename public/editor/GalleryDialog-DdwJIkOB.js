import { B as vs, p as Bn, i as ye, d as qt, k as kt, s as Z, c as D, f as J, a as to, h as no, e as jr, g as To } from "./disclose-version-it_X90gI.js";
import { o as en, a as rt, b as ln, c as ao } from "./index-client-DHwHkas3.js";
import { x as _s, E as Cs, d as _t, p as gt, f as k, g as c, l as ot, s as v, b as ae, h as M, c as H, e as $, n as $e, i as bt, j as Q, q as ea, o as ee, k as ue, y as Lo, z as sn, u as bn, a as vt, w as tr, m as on } from "./main-C9mseZiA.js";
import { p as fe } from "./props-uXCzl9lQ.js";
import { P as je, d as xs, F as Je, S as xt, T as we, a as Ur, N as hn, D as ft, b as Ht, c as ct, E as Xe, e as dt, f as Gr, g as Kr, h as Ss, i as Ms, u as As, j as Vr, l as Jr, m as Xr, n as Ae, o as cn, p as Be, q as It, s as jt, t as Yt, v as oo, x as Ts, y as Ls, z as Es, A as Fs, R as Bs, B as Rs, C as Yr, G as Ps, H as Hs, I as Is, J as nr, K as Qr, L as Ns, O as ta, Q as Ds, U as Os, V as zs, W as Ws, X as qs, Y as js, Z as Us, _ as Gs, $ as Eo, a0 as na, a1 as Ks, a2 as Oe, a3 as Zr, a4 as Sn, a5 as $r, a6 as Vs, a7 as Js, a8 as Fo, a9 as Xs, aa as Ys, ab as Qs, ac as Zs, ad as $s, ae as el, M as tl } from "./MediaLibrary-CoWEHwZF.js";
import { e as Ge, i as et } from "./each-B_P0p6fH.js";
import { i as nl, G as al } from "./GalleriesWorkspace-D3Ld9Kyn.js";
function Vn(t, e, ...n) {
  var a = new vs(t);
  _s(() => {
    const o = e() ?? null;
    a.ensure(o, o && ((r) => o(r, ...n)));
  }, Cs);
}
function ol(t = {}) {
  return new je({
    view(e) {
      return new rl(e, t);
    }
  });
}
class rl {
  constructor(e, n) {
    var a;
    this.editorView = e, this.cursorPos = null, this.element = null, this.timeout = -1, this.lastDragEvent = null, this.width = (a = n.width) !== null && a !== void 0 ? a : 1, this.color = n.color === !1 ? void 0 : n.color || "black", this.class = n.class, this.handlers = ["dragover", "dragend", "drop", "dragleave"].map((o) => {
      let r = (i) => {
        this[o](i);
      };
      return e.dom.addEventListener(o, r), { name: o, handler: r };
    });
  }
  destroy() {
    this.setCursor(null), this.handlers.forEach(({ name: e, handler: n }) => this.editorView.dom.removeEventListener(e, n));
  }
  update(e, n) {
    if (this.cursorPos != null && n.doc != e.state.doc)
      if (this.lastDragEvent) {
        let a = this.computeTarget(this.lastDragEvent);
        a == this.cursorPos ? this.updateOverlay() : this.setCursor(a);
      } else
        this.updateOverlay();
  }
  setCursor(e) {
    e != this.cursorPos && (this.cursorPos = e, e == null ? (this.element.parentNode.removeChild(this.element), this.element = null) : this.updateOverlay());
  }
  updateOverlay() {
    let e = this.editorView.state.doc.resolve(this.cursorPos), n = !e.parent.inlineContent, a, o = this.editorView.dom, r = o.getBoundingClientRect(), i = r.width / o.offsetWidth, s = r.height / o.offsetHeight;
    if (n) {
      let h = e.nodeBefore, p = e.nodeAfter;
      if (h || p) {
        let m = this.editorView.nodeDOM(this.cursorPos - (h ? h.nodeSize : 0));
        if (m) {
          let f = m.getBoundingClientRect(), g = h ? f.bottom : f.top;
          h && p && (g = (g + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2);
          let b = this.width / 2 * s;
          a = { left: f.left, right: f.right, top: g - b, bottom: g + b };
        }
      }
    }
    if (!a) {
      let h = this.editorView.coordsAtPos(this.cursorPos), p = this.width / 2 * i;
      a = { left: h.left - p, right: h.left + p, top: h.top, bottom: h.bottom };
    }
    let l = this.editorView.dom.offsetParent;
    this.element || (this.element = l.appendChild(document.createElement("div")), this.class && (this.element.className = this.class), this.element.style.cssText = "position: absolute; z-index: 50; pointer-events: none;", this.color && (this.element.style.backgroundColor = this.color)), this.element.classList.toggle("prosemirror-dropcursor-block", n), this.element.classList.toggle("prosemirror-dropcursor-inline", !n);
    let u, d;
    if (!l || l == document.body && getComputedStyle(l).position == "static")
      u = -pageXOffset, d = -pageYOffset;
    else {
      let h = l.getBoundingClientRect(), p = h.width / l.offsetWidth, m = h.height / l.offsetHeight;
      u = h.left - l.scrollLeft * p, d = h.top - l.scrollTop * m;
    }
    this.element.style.left = (a.left - u) / i + "px", this.element.style.top = (a.top - d) / s + "px", this.element.style.width = (a.right - a.left) / i + "px", this.element.style.height = (a.bottom - a.top) / s + "px";
  }
  scheduleRemoval(e) {
    clearTimeout(this.timeout), this.timeout = setTimeout(() => this.setCursor(null), e);
  }
  computeTarget(e) {
    let n = this.editorView.posAtCoords({ left: e.clientX, top: e.clientY }), a = n && n.inside >= 0 && this.editorView.state.doc.nodeAt(n.inside), o = a && a.type.spec.disableDropCursor, r = typeof o == "function" ? o(this.editorView, n, e) : o;
    if (!n || r)
      return null;
    let i = n.pos;
    if (this.editorView.dragging && this.editorView.dragging.slice) {
      let s = xs(this.editorView.state.doc, i, this.editorView.dragging.slice);
      s != null && (i = s);
    }
    return i;
  }
  dragover(e) {
    if (!this.editorView.editable)
      return;
    this.lastDragEvent = e;
    let n = this.computeTarget(e);
    n != null && (this.setCursor(n), this.scheduleRemoval(5e3));
  }
  dragend() {
    this.scheduleRemoval(20);
  }
  drop() {
    this.scheduleRemoval(20);
  }
  dragleave(e) {
    this.editorView.dom.contains(e.relatedTarget) || this.setCursor(null);
  }
}
class De extends ct {
  /**
  Create a gap cursor.
  */
  constructor(e) {
    super(e, e);
  }
  map(e, n) {
    let a = e.resolve(n.map(this.head));
    return De.valid(a) ? new De(a) : ct.near(a);
  }
  content() {
    return xt.empty;
  }
  eq(e) {
    return e instanceof De && e.head == this.head;
  }
  toJSON() {
    return { type: "gapcursor", pos: this.head };
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.pos != "number")
      throw new RangeError("Invalid input for GapCursor.fromJSON");
    return new De(e.resolve(n.pos));
  }
  /**
  @internal
  */
  getBookmark() {
    return new Bo(this.anchor);
  }
  /**
  @internal
  */
  static valid(e) {
    let n = e.parent;
    if (n.inlineContent || !il(e) || !sl(e))
      return !1;
    let a = n.type.spec.allowGapCursor;
    if (a != null)
      return a;
    let o = n.contentMatchAt(e.index()).defaultType;
    return o && o.isTextblock;
  }
  /**
  @internal
  */
  static findGapCursorFrom(e, n, a = !1) {
    e: for (; ; ) {
      if (!a && De.valid(e))
        return e;
      let o = e.pos, r = null;
      for (let i = e.depth; ; i--) {
        let s = e.node(i);
        if (n > 0 ? e.indexAfter(i) < s.childCount : e.index(i) > 0) {
          r = s.child(n > 0 ? e.indexAfter(i) : e.index(i) - 1);
          break;
        } else if (i == 0)
          return null;
        o += n;
        let l = e.doc.resolve(o);
        if (De.valid(l))
          return l;
      }
      for (; ; ) {
        let i = n > 0 ? r.firstChild : r.lastChild;
        if (!i) {
          if (r.isAtom && !r.isText && !hn.isSelectable(r)) {
            e = e.doc.resolve(o + r.nodeSize * n), a = !1;
            continue e;
          }
          break;
        }
        r = i, o += n;
        let s = e.doc.resolve(o);
        if (De.valid(s))
          return s;
      }
      return null;
    }
  }
}
De.prototype.visible = !1;
De.findFrom = De.findGapCursorFrom;
ct.jsonID("gapcursor", De);
class Bo {
  constructor(e) {
    this.pos = e;
  }
  map(e) {
    return new Bo(e.map(this.pos));
  }
  resolve(e) {
    let n = e.resolve(this.pos);
    return De.valid(n) ? new De(n) : ct.near(n);
  }
}
function ei(t) {
  return t.isAtom || t.spec.isolating || t.spec.createGapCursor;
}
function il(t) {
  for (let e = t.depth; e >= 0; e--) {
    let n = t.index(e), a = t.node(e);
    if (n == 0) {
      if (a.type.spec.isolating)
        return !0;
      continue;
    }
    for (let o = a.child(n - 1); ; o = o.lastChild) {
      if (o.childCount == 0 && !o.inlineContent || ei(o.type))
        return !0;
      if (o.inlineContent)
        return !1;
    }
  }
  return !0;
}
function sl(t) {
  for (let e = t.depth; e >= 0; e--) {
    let n = t.indexAfter(e), a = t.node(e);
    if (n == a.childCount) {
      if (a.type.spec.isolating)
        return !0;
      continue;
    }
    for (let o = a.child(n); ; o = o.firstChild) {
      if (o.childCount == 0 && !o.inlineContent || ei(o.type))
        return !0;
      if (o.inlineContent)
        return !1;
    }
  }
  return !0;
}
function ll() {
  return new je({
    props: {
      decorations: hl,
      createSelectionBetween(t, e, n) {
        return e.pos == n.pos && De.valid(n) ? new De(n) : null;
      },
      handleClick: ul,
      handleKeyDown: cl,
      handleDOMEvents: { beforeinput: dl }
    }
  });
}
const cl = Ur({
  ArrowLeft: Pn("horiz", -1),
  ArrowRight: Pn("horiz", 1),
  ArrowUp: Pn("vert", -1),
  ArrowDown: Pn("vert", 1)
});
function Pn(t, e) {
  const n = t == "vert" ? e > 0 ? "down" : "up" : e > 0 ? "right" : "left";
  return function(a, o, r) {
    let i = a.selection, s = e > 0 ? i.$to : i.$from, l = i.empty;
    if (i instanceof we) {
      if (!r.endOfTextblock(n) || s.depth == 0)
        return !1;
      l = !1, s = a.doc.resolve(e > 0 ? s.after() : s.before());
    }
    let u = De.findGapCursorFrom(s, e, l);
    return u ? (o && o(a.tr.setSelection(new De(u))), !0) : !1;
  };
}
function ul(t, e, n) {
  if (!t || !t.editable)
    return !1;
  let a = t.state.doc.resolve(e);
  if (!De.valid(a))
    return !1;
  let o = t.posAtCoords({ left: n.clientX, top: n.clientY });
  return o && o.inside > -1 && hn.isSelectable(t.state.doc.nodeAt(o.inside)) ? !1 : (t.dispatch(t.state.tr.setSelection(new De(a))), !0);
}
function dl(t, e) {
  if (e.inputType != "insertCompositionText" || !(t.state.selection instanceof De))
    return !1;
  let { $from: n } = t.state.selection, a = n.parent.contentMatchAt(n.index()).findWrapping(t.state.schema.nodes.text);
  if (!a)
    return !1;
  let o = Je.empty;
  for (let i = a.length - 1; i >= 0; i--)
    o = Je.from(a[i].createAndFill(null, o));
  let r = t.state.tr.replace(n.pos, n.pos, new xt(o, 0, 0));
  return r.setSelection(we.near(r.doc.resolve(n.pos + 1))), t.dispatch(r), !1;
}
function hl(t) {
  if (!(t.selection instanceof De))
    return null;
  let e = document.createElement("div");
  return e.className = "ProseMirror-gapcursor", ft.create(t.doc, [Ht.widget(t.selection.head, e, { key: "gapcursor" })]);
}
Xe.create({
  name: "characterCount",
  addOptions() {
    return {
      limit: null,
      autoTrim: !0,
      mode: "textSize",
      textCounter: (t) => t.length,
      wordCounter: (t) => t.split(" ").filter((e) => e !== "").length
    };
  },
  addStorage() {
    return {
      characters: () => 0,
      words: () => 0
    };
  },
  onBeforeCreate() {
    this.storage.characters = (t) => {
      const e = (t == null ? void 0 : t.node) || this.editor.state.doc;
      if (((t == null ? void 0 : t.mode) || this.options.mode) === "textSize") {
        const n = e.textBetween(0, e.content.size, void 0, " ");
        return this.options.textCounter(n);
      }
      return e.nodeSize;
    }, this.storage.words = (t) => {
      const e = (t == null ? void 0 : t.node) || this.editor.state.doc, n = e.textBetween(0, e.content.size, " ", " ");
      return this.options.wordCounter(n);
    };
  },
  addProseMirrorPlugins() {
    let t = !1;
    return [new je({
      key: new dt("characterCount"),
      appendTransaction: (e, n, a) => {
        if (t) return;
        const o = this.options.limit, r = this.options.autoTrim;
        if (o == null || o === 0 || r === !1) {
          t = !0;
          return;
        }
        const i = this.storage.characters({ node: a.doc });
        if (i > o) {
          const s = i - o, l = 0, u = s;
          console.warn(`[CharacterCount] Initial content exceeded limit of ${o} characters. Content was automatically trimmed.`);
          const d = a.tr.deleteRange(l, u);
          return t = !0, d;
        }
        t = !0;
      },
      filterTransaction: (e, n) => {
        const a = this.options.limit;
        if (!e.docChanged || a === 0 || a === null || a === void 0) return !0;
        const o = this.storage.characters({ node: n.doc }), r = this.storage.characters({ node: e.doc });
        if (r <= a || o > a && r > a && r <= o) return !0;
        if (o > a && r > a && r > o || !e.getMeta("paste")) return !1;
        const i = e.selection.$head.pos, s = i - (r - a), l = i;
        return e.deleteRange(s, l), !(this.storage.characters({ node: e.doc }) > a);
      }
    })];
  }
});
const pl = Xe.create({
  name: "dropCursor",
  addOptions() {
    return {
      color: "currentColor",
      width: 1,
      class: void 0
    };
  },
  addProseMirrorPlugins() {
    return [ol(this.options)];
  }
});
Xe.create({
  name: "focus",
  addOptions() {
    return {
      className: "has-focus",
      mode: "all"
    };
  },
  addProseMirrorPlugins() {
    return [new je({
      key: new dt("focus"),
      props: { decorations: ({ doc: t, selection: e }) => {
        const { isEditable: n, isFocused: a } = this.editor, { anchor: o } = e, r = [];
        if (!n || !a) return ft.create(t, []);
        let i = 0;
        this.options.mode === "deepest" && t.descendants((l, u) => {
          if (!l.isText) {
            if (!(o >= u && o <= u + l.nodeSize - 1)) return !1;
            i += 1;
          }
        });
        let s = 0;
        return t.descendants((l, u) => {
          if (l.isText || !(o >= u && o <= u + l.nodeSize - 1)) return !1;
          if (s += 1, this.options.mode === "deepest" && i - s > 0 || this.options.mode === "shallowest" && s > 1) return this.options.mode === "deepest";
          r.push(Ht.node(u, u + l.nodeSize, { class: this.options.className }));
        }), ft.create(t, r);
      } }
    })];
  }
});
const ml = Xe.create({
  name: "gapCursor",
  addProseMirrorPlugins() {
    return [ll()];
  },
  extendNodeSchema(t) {
    var e;
    const n = {
      name: t.name,
      options: t.options,
      storage: t.storage
    };
    return { allowGapCursor: (e = Gr(Kr(t, "allowGapCursor", n))) !== null && e !== void 0 ? e : null };
  }
}), ti = "placeholder", ar = new dt("tiptap__placeholder");
function ni(t) {
  const { editor: e, placeholder: n, dataAttribute: a, pos: o, node: r, isEmptyDoc: i, hasAnchor: s, classes: { emptyNode: l, emptyEditor: u } } = t, d = [l];
  return i && d.push(u), Ht.node(o, o + r.nodeSize, {
    class: d.join(" "),
    [a]: typeof n == "function" ? n({
      editor: e,
      node: r,
      pos: o,
      hasAnchor: s
    }) : n
  });
}
function ai(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function oi({ editor: t, options: e, dataAttribute: n, doc: a, selection: o, from: r, to: i }) {
  const { anchor: s } = o, l = [], u = t.isEmpty;
  return a.nodesBetween(r, i, (d, h) => {
    const p = s >= h && s <= h + d.nodeSize, m = !d.isLeaf && Vr(d);
    return d.type.isTextblock && (p || !e.showOnlyCurrent) && m && l.push(ni({
      editor: t,
      isEmptyDoc: u,
      dataAttribute: n,
      hasAnchor: p,
      placeholder: e.placeholder,
      classes: {
        emptyEditor: e.emptyEditorClass,
        emptyNode: ai(e.emptyNodeClass, {
          editor: t,
          node: d,
          pos: h,
          hasAnchor: p
        })
      },
      node: d,
      pos: h
    })), e.includeChildren;
  }), l;
}
function ri({ editor: t, options: e, dataAttribute: n, doc: a, selection: o }) {
  if (!(t.isEditable || !e.showOnlyWhenEditable)) return null;
  const { anchor: r } = o, i = [], s = t.isEmpty;
  if (e.showOnlyCurrent && !e.includeChildren) {
    const l = a.resolve(r), u = l.depth > 0 ? l.node(1) : l.nodeAfter, d = l.depth > 0 ? l.before(1) : r;
    if (u && u.type.isTextblock && Vr(u)) {
      const h = r >= d && r <= d + u.nodeSize;
      i.push(ni({
        editor: t,
        isEmptyDoc: s,
        dataAttribute: n,
        hasAnchor: h,
        placeholder: e.placeholder,
        classes: {
          emptyEditor: e.emptyEditorClass,
          emptyNode: ai(e.emptyNodeClass, {
            editor: t,
            node: u,
            pos: d,
            hasAnchor: h
          })
        },
        node: u,
        pos: d
      }));
    }
  } else i.push(...oi({
    editor: t,
    options: e,
    dataAttribute: n,
    doc: a,
    selection: o,
    from: 0,
    to: a.content.size
  }));
  return ft.create(a, i);
}
function yn(t, e) {
  const n = t.resolve(e);
  if (n.depth === 0) {
    var a;
    const r = (a = n.nodeAfter) !== null && a !== void 0 ? a : n.nodeBefore;
    if (!r) return {
      from: e,
      to: e
    };
    const i = n.nodeAfter ? e : e - r.nodeSize;
    return {
      from: i,
      to: i + r.nodeSize
    };
  }
  const o = n.before(1);
  return {
    from: o,
    to: o + n.node(1).nodeSize
  };
}
function wn(t, e) {
  return {
    from: Math.max(0, e.from - 1),
    to: Math.min(t.content.size, e.to - 1)
  };
}
function fl(t, e, n) {
  const a = [];
  return t.forEach((o, r) => {
    const i = r, s = i + o.nodeSize, l = i + 1, u = s + 1;
    l < n && u > e && a.push({
      from: i,
      to: s
    });
  }), a;
}
function gl(t) {
  if (t.length === 0) return [];
  const e = [...t].sort((a, o) => a.from - o.from), n = [{ ...e[0] }];
  for (let a = 1; a < e.length; a += 1) {
    const o = n[n.length - 1], r = e[a];
    r.from <= o.to ? o.to = Math.max(o.to, r.to) : n.push({ ...r });
  }
  return n;
}
function bl(t, e) {
  const n = fl(t, e.from, e.to);
  return n.push(wn(t, yn(t, e.from))), e.to > e.from ? n.push(wn(t, yn(t, Math.min(e.to, t.content.size + 1) - 1))) : e.from < t.content.size + 1 && n.push(wn(t, yn(t, Math.min(e.from + 1, t.content.size)))), n;
}
function yl(t, e, n) {
  const a = [];
  if (t.docChanged) {
    const o = Jr(t);
    for (const r of o) a.push(...bl(n.doc, r.newRange));
  }
  return t.selectionSet && (a.push(wn(n.doc, yn(n.doc, t.mapping.map(e.selection.anchor)))), a.push(wn(n.doc, yn(n.doc, n.selection.anchor)))), gl(a);
}
function wl(t, e, n) {
  const a = Math.max(0, Math.min(t, n.content.size));
  return {
    from: a,
    to: Math.max(a, Math.min(e, n.content.size))
  };
}
function kl({ decorations: t, ranges: e, editor: n, options: a, dataAttribute: o, doc: r, selection: i }) {
  let s = t;
  for (const l of e) {
    const { from: u, to: d } = wl(l.from, l.to, r), h = s.find(u, d).filter((m) => m.from >= u && m.to <= d);
    h.length && (s = s.remove(h));
    const p = oi({
      editor: n,
      options: a,
      dataAttribute: o,
      doc: r,
      selection: i,
      from: u,
      to: d
    });
    p.length && (s = s.add(r, p));
  }
  return s;
}
function vl({ editor: t, options: e, dataAttribute: n }) {
  return {
    init(a, o) {
      const r = ri({
        editor: t,
        options: e,
        dataAttribute: n,
        doc: o.doc,
        selection: o.selection
      });
      return r ?? ft.empty;
    },
    apply(a, o, r, i) {
      return !a.docChanged && !a.selectionSet ? o : kl({
        decorations: o.map(a.mapping, a.doc),
        ranges: yl(a, r, i),
        editor: t,
        options: e,
        dataAttribute: n,
        doc: i.doc,
        selection: i.selection
      });
    }
  };
}
function _l(t) {
  return t.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "").replace(/^[0-9-]+/, "").replace(/^-+/, "").toLowerCase();
}
function Cl({ editor: t, options: e }) {
  const n = e.dataAttribute ? `data-${_l(e.dataAttribute)}` : `data-${ti}`, a = e.showOnlyCurrent && !e.includeChildren;
  return new je({
    key: ar,
    ...a ? {} : { state: vl({
      editor: t,
      options: e,
      dataAttribute: n
    }) },
    props: { decorations: a ? ({ doc: o, selection: r }) => ri({
      editor: t,
      options: e,
      dataAttribute: n,
      doc: o,
      selection: r
    }) : (o) => {
      var r;
      return e.showOnlyWhenEditable && !t.isEditable ? ft.empty : (r = ar.getState(o)) !== null && r !== void 0 ? r : ft.empty;
    } }
  });
}
const xl = Xe.create({
  name: "placeholder",
  addOptions() {
    return {
      emptyEditorClass: "is-editor-empty",
      emptyNodeClass: "is-empty",
      dataAttribute: ti,
      placeholder: "Write something …",
      showOnlyWhenEditable: !0,
      showOnlyCurrent: !0,
      includeChildren: !1
    };
  },
  addProseMirrorPlugins() {
    return [Cl({
      editor: this.editor,
      options: this.options
    })];
  }
});
function ro(t, e) {
  return !t.selection.empty && !Xr(t.selection) && e.isEditable;
}
function Sl(t, e) {
  return ro(t, e) && !e.isFocused && !e.view.dragging;
}
function Ml() {
  var t;
  (t = window.getSelection()) === null || t === void 0 || t.removeAllRanges();
}
function Al(t) {
  t.focus();
}
Xe.create({
  name: "selection",
  addOptions() {
    return { className: "selection" };
  },
  addProseMirrorPlugins() {
    const { editor: t, options: e } = this;
    return [new je({
      key: new dt("selection"),
      props: {
        decorations(n) {
          return Sl(n, t) ? ft.create(n.doc, [Ht.inline(n.selection.from, n.selection.to, { class: e.className })]) : null;
        },
        handleDOMEvents: {
          blur(n) {
            return ro(n.state, t) && Ml(), !1;
          },
          focus(n) {
            return ro(n.state, t) && requestAnimationFrame(() => {
              !t.isDestroyed && n.hasFocus() && Al(n);
            }), !1;
          }
        }
      }
    })];
  }
});
function or({ types: t, node: e }) {
  return e && Array.isArray(t) && t.includes(e.type) || (e == null ? void 0 : e.type) === t;
}
const Tl = Xe.create({
  name: "trailingNode",
  addOptions() {
    return {
      node: void 0,
      notAfter: []
    };
  },
  addProseMirrorPlugins() {
    var t;
    const e = new dt(this.name), n = this.options.node || ((t = this.editor.schema.topNodeType.contentMatch.defaultType) === null || t === void 0 ? void 0 : t.name) || "paragraph", a = Object.entries(this.editor.schema.nodes).map(([, o]) => o).filter((o) => (this.options.notAfter || []).concat(n).includes(o.name));
    return [new je({
      key: e,
      appendTransaction: (o, r, i) => {
        const { doc: s, tr: l, schema: u } = i, d = e.getState(i), h = s.content.size, p = u.nodes[n];
        if (!o.some((m) => m.getMeta("skipTrailingNode")) && d)
          return l.insert(h, p.create());
      },
      state: {
        init: (o, r) => {
          const i = r.tr.doc.lastChild;
          return !or({
            node: i,
            types: a
          });
        },
        apply: (o, r) => {
          if (!o.docChanged || o.getMeta("__uniqueIDTransaction")) return r;
          const i = o.doc.lastChild;
          return !or({
            node: i,
            types: a
          });
        }
      }
    })];
  }
}), Ll = Xe.create({
  name: "undoRedo",
  addOptions() {
    return {
      depth: 100,
      newGroupDelay: 500
    };
  },
  addCommands() {
    return {
      undo: () => ({ state: t, dispatch: e }) => As(t, e),
      redo: () => ({ state: t, dispatch: e }) => Ms(t, e)
    };
  },
  addProseMirrorPlugins() {
    return [Ss(this.options)];
  },
  addKeyboardShortcuts() {
    return {
      "Mod-z": () => this.editor.commands.undo(),
      "Shift-Mod-z": () => this.editor.commands.redo(),
      "Mod-y": () => this.editor.commands.redo(),
      "Mod-я": () => this.editor.commands.undo(),
      "Shift-Mod-я": () => this.editor.commands.redo()
    };
  }
});
var El = xl;
const ii = /* @__PURE__ */ new WeakSet(), si = /* @__PURE__ */ new WeakSet();
function Gt(t) {
  const e = t;
  return ii.add(e), e;
}
function io(t) {
  return Array.isArray(t) && ii.has(t);
}
function li(t) {
  return t.flatMap((e) => e == null ? [] : Array.isArray(e) && si.has(e) && !io(e) ? li(e) : [e]);
}
function Fl(t, e) {
  if (t === "slot") return 0;
  if (t instanceof Function) {
    const o = t(e);
    return Array.isArray(o) && !io(o) && !si.has(o) ? Gt(o) : o;
  }
  const { children: n, ...a } = e ?? {};
  if (t === "svg") throw new Error("SVG elements are not supported in the JSX syntax, use the array syntax instead");
  if (Array.isArray(n)) {
    if (io(n)) return Gt([
      t,
      a,
      n
    ]);
    if (n.length === 0) return Gt([t, a]);
    const o = li(n);
    return o.length === 0 ? Gt([t, a]) : Gt([
      t,
      a,
      ...o
    ]);
  }
  return n != null ? Gt([
    t,
    a,
    n
  ]) : Gt([t, a]);
}
const aa = (t, e) => Fl(t, e), Bl = (t, e) => {
  var n;
  const { state: a } = t, { selection: o } = a;
  if (!o.empty) return !1;
  const { $from: r } = o;
  if (r.parentOffset !== 0) return !1;
  const i = r.depth - 1;
  if (i < 0) return !1;
  const s = r.node(i), l = r.index(i);
  if (l === 0) return !1;
  if (s.type === e) return t.commands.lift(e.name);
  const u = s.child(l - 1);
  if (u.type !== e || !(!((n = u.lastChild) === null || n === void 0) && n.isTextblock)) return !1;
  const d = r.before() - 1 - 1;
  return t.commands.command(({ tr: h, dispatch: p }) => {
    if (!p) return !0;
    const m = r.parent.content, f = new xt(m, 0, 0);
    return h.replace(d, r.after(), f), h.setSelection(we.create(h.doc, d + m.size)), h.scrollIntoView(), p(h), !0;
  });
}, Rl = /^\s*>\s$/, Pl = Ae.create({
  name: "blockquote",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  content: "block+",
  group: "block",
  defining: !0,
  parseHTML() {
    return [{ tag: "blockquote" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return /* @__PURE__ */ aa("blockquote", {
      ...Be(this.options.HTMLAttributes, t),
      children: /* @__PURE__ */ aa("slot", {})
    });
  },
  parseMarkdown: (t, e) => {
    var n;
    const a = (n = e.parseBlockChildren) !== null && n !== void 0 ? n : e.parseChildren;
    return e.createNode("blockquote", void 0, a(t.tokens || []));
  },
  renderMarkdown: (t, e) => {
    if (!t.content) return "";
    const n = ">", a = [];
    return t.content.forEach((o, r) => {
      var i, s;
      const l = ((i = (s = e.renderChild) === null || s === void 0 ? void 0 : s.call(e, o, r)) !== null && i !== void 0 ? i : e.renderChildren([o])).split(`
`).map((u) => u.trim() === "" ? n : `${n} ${u}`);
      a.push(l.join(`
`));
    }), a.join(`
${n}
`);
  },
  addCommands() {
    return {
      setBlockquote: () => ({ commands: t }) => t.wrapIn(this.name),
      toggleBlockquote: () => ({ commands: t }) => t.toggleWrap(this.name),
      unsetBlockquote: () => ({ commands: t }) => t.lift(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-b": () => this.editor.commands.toggleBlockquote(),
      Backspace: () => Bl(this.editor, this.type)
    };
  },
  addInputRules() {
    return [cn({
      find: Rl,
      type: this.type
    })];
  }
}), Hl = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, Il = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, Nl = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, Dl = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, Ol = It.create({
  name: "bold",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "strong" },
      {
        tag: "b",
        getAttrs: (t) => t.style.fontWeight !== "normal" && null
      },
      {
        style: "font-weight=400",
        clearMark: (t) => t.type.name === this.name
      },
      {
        style: "font-weight",
        getAttrs: (t) => /^(bold(er)?|[5-9]\d{2,})$/.test(t) && null
      }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return /* @__PURE__ */ aa("strong", {
      ...Be(this.options.HTMLAttributes, t),
      children: /* @__PURE__ */ aa("slot", {})
    });
  },
  markdownTokenName: "strong",
  parseMarkdown: (t, e) => e.applyMark("bold", e.parseInline(t.tokens || [])),
  markdownOptions: { htmlReopen: {
    open: "<strong>",
    close: "</strong>"
  } },
  renderMarkdown: (t, e) => `**${e.renderChildren(t)}**`,
  addCommands() {
    return {
      setBold: () => ({ commands: t }) => t.setMark(this.name),
      toggleBold: () => ({ commands: t }) => t.toggleMark(this.name),
      unsetBold: () => ({ commands: t }) => t.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-b": () => this.editor.commands.toggleBold(),
      "Mod-B": () => this.editor.commands.toggleBold()
    };
  },
  addInputRules() {
    return [Yt({
      find: Hl,
      type: this.type
    }), Yt({
      find: Nl,
      type: this.type
    })];
  },
  addPasteRules() {
    return [jt({
      find: Il,
      type: this.type
    }), jt({
      find: Dl,
      type: this.type
    })];
  }
}), zl = (t) => {
  const e = /`([^`]+)`(?!`)$/.exec(t);
  return !e || e.index > 0 && t[e.index - 1] === "`" ? null : {
    index: e.index,
    text: e[0],
    replaceWith: e[1]
  };
}, Wl = (t) => {
  const e = /`([^`]+)`(?!`)/g, n = [];
  let a;
  for (; (a = e.exec(t)) !== null; )
    a.index > 0 && t[a.index - 1] === "`" || n.push({
      index: a.index,
      text: a[0],
      replaceWith: a[1]
    });
  return n;
};
function ql(t) {
  const e = new Set((t.match(/`+/g) || []).map((a) => a.length));
  let n = 1;
  for (; e.has(n); ) n += 1;
  return n;
}
const jl = It.create({
  name: "code",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  excludes: "_",
  code: !0,
  exitable: !0,
  parseHTML() {
    return [{ tag: "code" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return [
      "code",
      Be(this.options.HTMLAttributes, t),
      0
    ];
  },
  markdownTokenName: "codespan",
  parseMarkdown: (t, e) => e.applyMark("code", [{
    type: "text",
    text: t.text || ""
  }]),
  renderMarkdown: (t, e, n) => {
    var a;
    if (!t.content) return "";
    const o = typeof (n == null || (a = n.meta) === null || a === void 0 ? void 0 : a.markText) == "string" ? n.meta.markText : "", r = "`".repeat(ql(o)), i = o.startsWith("`") || o.endsWith("`") ? " " : "";
    return `${r}${i}${e.renderChildren(t.content)}${i}${r}`;
  },
  addCommands() {
    return {
      setCode: () => ({ commands: t }) => t.setMark(this.name),
      toggleCode: () => ({ commands: t }) => t.toggleMark(this.name),
      unsetCode: () => ({ commands: t }) => t.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return { "Mod-e": () => this.editor.commands.toggleCode() };
  },
  addInputRules() {
    return [Yt({
      find: zl,
      type: this.type
    })];
  },
  addPasteRules() {
    return [jt({
      find: Wl,
      type: this.type
    })];
  }
}), Ga = 4, Ul = /^```([a-z]+)?[\s\n]$/, Gl = /^~~~([a-z]+)?[\s\n]$/, Kl = Ae.create({
  name: "codeBlock",
  addOptions() {
    return {
      languageClassPrefix: "language-",
      exitOnTripleEnter: !0,
      exitOnArrowDown: !0,
      exitOnArrowUp: !0,
      defaultLanguage: null,
      enableTabIndentation: !1,
      tabSize: Ga,
      HTMLAttributes: {}
    };
  },
  content: "text*",
  marks: "",
  group: "block",
  code: !0,
  defining: !0,
  addAttributes() {
    return { language: {
      default: this.options.defaultLanguage,
      parseHTML: (t) => {
        var e;
        const { languageClassPrefix: n } = this.options;
        if (!n) return null;
        const a = [...((e = t.firstElementChild) === null || e === void 0 ? void 0 : e.classList) || []].filter((o) => o.startsWith(n)).map((o) => o.replace(n, ""))[0];
        return a || null;
      },
      rendered: !1
    } };
  },
  parseHTML() {
    return [{
      tag: "pre",
      preserveWhitespace: "full"
    }];
  },
  renderHTML({ node: t, HTMLAttributes: e }) {
    return [
      "pre",
      Be(this.options.HTMLAttributes, e),
      [
        "code",
        { class: t.attrs.language ? this.options.languageClassPrefix + t.attrs.language : null },
        0
      ]
    ];
  },
  markdownTokenName: "code",
  parseMarkdown: (t, e) => {
    var n, a;
    return ((n = t.raw) === null || n === void 0 ? void 0 : n.startsWith("```")) === !1 && ((a = t.raw) === null || a === void 0 ? void 0 : a.startsWith("~~~")) === !1 && t.codeBlockStyle !== "indented" ? [] : e.createNode("codeBlock", { language: t.lang || null }, t.text ? [e.createTextNode(t.text)] : []);
  },
  renderMarkdown: (t, e) => {
    var n;
    let a = "";
    const o = ((n = t.attrs) === null || n === void 0 ? void 0 : n.language) || "";
    return t.content ? a = [
      `\`\`\`${o}`,
      e.renderChildren(t.content),
      "```"
    ].join(`
`) : a = `\`\`\`${o}

\`\`\``, a;
  },
  addCommands() {
    return {
      setCodeBlock: (t) => ({ commands: e }) => e.setNode(this.name, t),
      toggleCodeBlock: (t) => ({ commands: e }) => e.toggleNode(this.name, "paragraph", t)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(),
      Backspace: () => {
        const { empty: t, $anchor: e } = this.editor.state.selection, n = e.pos === 1;
        return !t || e.parent.type.name !== this.name ? !1 : n || !e.parent.textContent.length ? this.editor.commands.clearNodes() : !1;
      },
      Tab: ({ editor: t }) => {
        var e;
        if (!this.options.enableTabIndentation) return !1;
        const n = (e = this.options.tabSize) !== null && e !== void 0 ? e : Ga, { state: a } = t, { selection: o } = a, { $from: r, empty: i } = o;
        if (r.parent.type !== this.type) return !1;
        const s = " ".repeat(n);
        return i ? t.commands.insertContent(s) : t.commands.command(({ tr: l }) => {
          const { from: u, to: d } = o, h = a.doc.textBetween(u, d, `
`, `
`).split(`
`).map((p) => s + p).join(`
`);
          return l.replaceWith(u, d, a.schema.text(h)), !0;
        });
      },
      "Shift-Tab": ({ editor: t }) => {
        var e;
        if (!this.options.enableTabIndentation) return !1;
        const n = (e = this.options.tabSize) !== null && e !== void 0 ? e : Ga, { state: a } = t, { selection: o } = a, { $from: r, empty: i } = o;
        return r.parent.type !== this.type ? !1 : i ? t.commands.command(({ tr: s }) => {
          var l;
          const { pos: u } = r, d = r.start(), h = r.end(), p = a.doc.textBetween(d, h, `
`, `
`).split(`
`);
          let m = 0, f = 0;
          const g = u - d;
          for (let B = 0; B < p.length; B += 1) {
            if (f + p[B].length >= g) {
              m = B;
              break;
            }
            f += p[B].length + 1;
          }
          const b = ((l = p[m].match(/^ */)) === null || l === void 0 ? void 0 : l[0]) || "", w = Math.min(b.length, n);
          if (w === 0) return !0;
          let y = d;
          for (let B = 0; B < m; B += 1) y += p[B].length + 1;
          return s.delete(y, y + w), u - y <= w && s.setSelection(we.create(s.doc, y)), !0;
        }) : t.commands.command(({ tr: s }) => {
          const { from: l, to: u } = o, d = a.doc.textBetween(l, u, `
`, `
`).split(`
`).map((h) => {
            var p;
            const m = ((p = h.match(/^ */)) === null || p === void 0 ? void 0 : p[0]) || "", f = Math.min(m.length, n);
            return h.slice(f);
          }).join(`
`);
          return s.replaceWith(l, u, a.schema.text(d)), !0;
        });
      },
      Enter: ({ editor: t }) => {
        if (!this.options.exitOnTripleEnter) return !1;
        const { state: e } = t, { selection: n } = e, { $from: a, empty: o } = n;
        if (!o || a.parent.type !== this.type) return !1;
        const r = a.parentOffset === a.parent.nodeSize - 2, i = a.parent.textContent.endsWith(`

`);
        return !r || !i ? !1 : t.chain().command(({ tr: s }) => (s.delete(a.pos - 2, a.pos), !0)).exitCode().run();
      },
      ArrowUp: ({ editor: t }) => {
        if (!this.options.exitOnArrowUp) return !1;
        const { state: e } = t, { selection: n } = e, { $from: a, empty: o } = n;
        if (!o || a.parent.type !== this.type || a.parentOffset !== 0) return !1;
        const r = a.before();
        return r > 0 ? !1 : t.commands.insertDefaultBlock({ pos: r });
      },
      ArrowDown: ({ editor: t }) => {
        if (!this.options.exitOnArrowDown) return !1;
        const { state: e } = t, { selection: n, doc: a } = e, { $from: o, empty: r } = n;
        if (!r || o.parent.type !== this.type || o.parentOffset !== o.parent.nodeSize - 2) return !1;
        const i = o.after();
        return i === void 0 ? !1 : a.nodeAt(i) ? t.commands.command(({ tr: s }) => (s.setSelection(ct.near(a.resolve(i))), !0)) : t.commands.exitCode();
      }
    };
  },
  addInputRules() {
    return [oo({
      find: Ul,
      type: this.type,
      getAttributes: (t) => ({ language: t[1] })
    }), oo({
      find: Gl,
      type: this.type,
      getAttributes: (t) => ({ language: t[1] })
    })];
  },
  addProseMirrorPlugins() {
    return [new je({
      key: new dt("codeBlockVSCodeHandler"),
      props: { handlePaste: (t, e) => {
        if (!e.clipboardData || this.editor.isActive(this.type.name)) return !1;
        const n = e.clipboardData.getData("text/plain"), a = e.clipboardData.getData("vscode-editor-data"), o = a ? JSON.parse(a) : void 0, r = o == null ? void 0 : o.mode;
        if (!n || !r) return !1;
        const { tr: i, schema: s } = t.state, l = s.text(n.replace(/\r\n?/g, `
`));
        return i.replaceSelectionWith(this.type.create({ language: r }, l)), i.selection.$from.parent.type !== this.type && i.setSelection(we.near(i.doc.resolve(Math.max(0, i.selection.from - 2)))), i.setMeta("paste", !0), t.dispatch(i), !0;
      } }
    })];
  }
}), Vl = Ae.create({
  name: "doc",
  topNode: !0,
  content: "block+",
  renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `

`) : ""
}), Jl = Ae.create({
  name: "hardBreak",
  markdownTokenName: "br",
  addOptions() {
    return {
      keepMarks: !0,
      HTMLAttributes: {}
    };
  },
  inline: !0,
  group: "inline",
  selectable: !1,
  linebreakReplacement: !0,
  parseHTML() {
    return [{ tag: "br" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["br", Be(this.options.HTMLAttributes, t)];
  },
  renderText() {
    return `
`;
  },
  renderMarkdown: () => `  
`,
  parseMarkdown: () => ({ type: "hardBreak" }),
  addCommands() {
    return { setHardBreak: () => ({ commands: t, chain: e, state: n, editor: a }) => t.first([() => t.exitCode(), () => t.command(() => {
      const { selection: o, storedMarks: r } = n;
      if (o.$from.parent.type.spec.isolating) return !1;
      const { keepMarks: i } = this.options, { splittableMarks: s } = a.extensionManager, l = r || o.$to.parentOffset && o.$from.marks();
      return e().insertContent({ type: this.name }).command(({ tr: u, dispatch: d }) => {
        if (d && l && i) {
          const h = l.filter((p) => s.includes(p.type.name));
          u.ensureMarks(h);
        }
        return !0;
      }).scrollIntoView().run();
    })]) };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Enter": () => this.editor.commands.setHardBreak(),
      "Shift-Enter": () => this.editor.commands.setHardBreak()
    };
  }
}), Xl = Ae.create({
  name: "heading",
  addOptions() {
    return {
      levels: [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      HTMLAttributes: {}
    };
  },
  content: "inline*",
  group: "block",
  defining: !0,
  addAttributes() {
    return { level: {
      default: 1,
      rendered: !1
    } };
  },
  parseHTML() {
    return this.options.levels.map((t) => ({
      tag: `h${t}`,
      attrs: { level: t }
    }));
  },
  renderHTML({ node: t, HTMLAttributes: e }) {
    return [
      `h${this.options.levels.includes(t.attrs.level) ? t.attrs.level : this.options.levels[0]}`,
      Be(this.options.HTMLAttributes, e),
      0
    ];
  },
  parseMarkdown(t, e) {
    const n = t.depth || 1;
    return this.options.levels.includes(n) ? e.createNode("heading", { level: n }, e.parseInline(t.tokens || [])) : e.createNode("paragraph", void 0, e.parseInline(t.tokens || []));
  },
  renderMarkdown: (t, e) => {
    var n;
    const a = !((n = t.attrs) === null || n === void 0) && n.level ? parseInt(t.attrs.level, 10) : 1, o = "#".repeat(a);
    return t.content ? `${o} ${e.renderChildren(t.content)}` : "";
  },
  addCommands() {
    return {
      setHeading: (t) => ({ commands: e }) => this.options.levels.includes(t.level) ? e.setNode(this.name, t) : !1,
      toggleHeading: (t) => ({ commands: e }) => this.options.levels.includes(t.level) ? e.toggleNode(this.name, "paragraph", t) : !1
    };
  },
  addKeyboardShortcuts() {
    return this.options.levels.reduce((t, e) => ({
      ...t,
      [`Mod-Alt-${e}`]: () => this.editor.commands.toggleHeading({ level: e })
    }), {});
  },
  addInputRules() {
    return this.options.levels.map((t) => oo({
      find: new RegExp(`^(#{${Math.min(...this.options.levels)},${t}})\\s$`),
      type: this.type,
      getAttributes: { level: t }
    }));
  }
}), Yl = Ae.create({
  name: "horizontalRule",
  addOptions() {
    return {
      HTMLAttributes: {},
      nextNodeType: "paragraph"
    };
  },
  group: "block",
  parseHTML() {
    return [{ tag: "hr" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["hr", Be(this.options.HTMLAttributes, t)];
  },
  markdownTokenName: "hr",
  parseMarkdown: (t, e) => e.createNode("horizontalRule"),
  renderMarkdown: () => "---",
  addCommands() {
    return { setHorizontalRule: () => ({ chain: t, state: e }) => {
      if (!Ls(e, e.schema.nodes[this.name])) return !1;
      const { selection: n } = e, { $to: a } = n, o = t();
      return Xr(n) ? o.insertContentAt(a.pos, { type: this.name }) : o.insertContent({ type: this.name }), o.command(({ state: r, tr: i, dispatch: s }) => {
        if (s) {
          const { $to: l } = i.selection, u = l.end();
          if (l.nodeAfter)
            l.nodeAfter.isTextblock ? i.setSelection(we.create(i.doc, l.pos + 1)) : l.nodeAfter.isBlock ? i.setSelection(hn.create(i.doc, l.pos)) : i.setSelection(we.create(i.doc, l.pos));
          else {
            const d = r.schema.nodes[this.options.nextNodeType] || l.parent.type.contentMatch.defaultType, h = d == null ? void 0 : d.create();
            h && (i.insert(u, h), i.setSelection(we.create(i.doc, u + 1)));
          }
          i.scrollIntoView();
        }
        return !0;
      }).run();
    } };
  },
  addInputRules() {
    return [Ts({
      find: /^(?:---|—-|___\s|\*\*\*\s)$/,
      type: this.type
    })];
  }
}), Ql = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, Zl = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, $l = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, ec = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, tc = It.create({
  name: "italic",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "em" },
      {
        tag: "i",
        getAttrs: (t) => t.style.fontStyle !== "normal" && null
      },
      {
        style: "font-style=normal",
        clearMark: (t) => t.type.name === this.name
      },
      { style: "font-style=italic" }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return [
      "em",
      Be(this.options.HTMLAttributes, t),
      0
    ];
  },
  addCommands() {
    return {
      setItalic: () => ({ commands: t }) => t.setMark(this.name),
      toggleItalic: () => ({ commands: t }) => t.toggleMark(this.name),
      unsetItalic: () => ({ commands: t }) => t.unsetMark(this.name)
    };
  },
  markdownTokenName: "em",
  parseMarkdown: (t, e) => e.applyMark("italic", e.parseInline(t.tokens || [])),
  markdownOptions: { htmlReopen: {
    open: "<em>",
    close: "</em>"
  } },
  renderMarkdown: (t, e) => `*${e.renderChildren(t)}*`,
  addKeyboardShortcuts() {
    return {
      "Mod-i": () => this.editor.commands.toggleItalic(),
      "Mod-I": () => this.editor.commands.toggleItalic()
    };
  },
  addInputRules() {
    return [Yt({
      find: Ql,
      type: this.type
    }), Yt({
      find: $l,
      type: this.type
    })];
  },
  addPasteRules() {
    return [jt({
      find: Zl,
      type: this.type
    }), jt({
      find: ec,
      type: this.type
    })];
  }
}), nc = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", ac = "ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2", so = "numeric", lo = "ascii", co = "alpha", kn = "asciinumeric", fn = "alphanumeric", uo = "domain", ci = "emoji", oc = "scheme", rc = "slashscheme", Ka = "whitespace";
function ic(t, e) {
  return t in e || (e[t] = []), e[t];
}
function Jt(t, e, n) {
  e[so] && (e[kn] = !0, e[fn] = !0), e[lo] && (e[kn] = !0, e[co] = !0), e[kn] && (e[fn] = !0), e[co] && (e[fn] = !0), e[fn] && (e[uo] = !0), e[ci] && (e[uo] = !0);
  for (const a in e) {
    const o = ic(a, n);
    o.indexOf(t) < 0 && o.push(t);
  }
}
function sc(t, e) {
  const n = {};
  for (const a in e)
    e[a].indexOf(t) >= 0 && (n[a] = !0);
  return n;
}
function lt(t = null) {
  this.j = {}, this.jr = [], this.jd = null, this.t = t;
}
lt.groups = {};
lt.prototype = {
  accepts() {
    return !!this.t;
  },
  /**
   * Follow an existing transition from the given input to the next state.
   * Does not mutate.
   * @param {string} input character or token type to transition on
   * @returns {?State<T>} the next state, if any
   */
  go(t) {
    const e = this, n = e.j[t];
    if (n)
      return n;
    for (let a = 0; a < e.jr.length; a++) {
      const o = e.jr[a][0], r = e.jr[a][1];
      if (r && o.test(t))
        return r;
    }
    return e.jd;
  },
  /**
   * Whether the state has a transition for the given input. Set the second
   * argument to true to only look for an exact match (and not a default or
   * regular-expression-based transition)
   * @param {string} input
   * @param {boolean} exactOnly
   */
  has(t, e = !1) {
    return e ? t in this.j : !!this.go(t);
  },
  /**
   * Short for "transition all"; create a transition from the array of items
   * in the given list to the same final resulting state.
   * @param {string | string[]} inputs Group of inputs to transition on
   * @param {Transition<T> | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   */
  ta(t, e, n, a) {
    for (let o = 0; o < t.length; o++)
      this.tt(t[o], e, n, a);
  },
  /**
   * Short for "take regexp transition"; defines a transition for this state
   * when it encounters a token which matches the given regular expression
   * @param {RegExp} regexp Regular expression transition (populate first)
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  tr(t, e, n, a) {
    a = a || lt.groups;
    let o;
    return e && e.j ? o = e : (o = new lt(e), n && a && Jt(e, n, a)), this.jr.push([t, o]), o;
  },
  /**
   * Short for "take transitions", will take as many sequential transitions as
   * the length of the given input and returns the
   * resulting final state.
   * @param {string | string[]} input
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  ts(t, e, n, a) {
    let o = this;
    const r = t.length;
    if (!r)
      return o;
    for (let i = 0; i < r - 1; i++)
      o = o.tt(t[i]);
    return o.tt(t[r - 1], e, n, a);
  },
  /**
   * Short for "take transition", this is a method for building/working with
   * state machines.
   *
   * If a state already exists for the given input, returns it.
   *
   * If a token is specified, that state will emit that token when reached by
   * the linkify engine.
   *
   * If no state exists, it will be initialized with some default transitions
   * that resemble existing default transitions.
   *
   * If a state is given for the second argument, that state will be
   * transitioned to on the given input regardless of what that input
   * previously did.
   *
   * Specify a token group flags to define groups that this token belongs to.
   * The token will be added to corresponding entires in the given groups
   * object.
   *
   * @param {string} input character, token type to transition on
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of groups
   * @returns {State<T>} taken after the given input
   */
  tt(t, e, n, a) {
    a = a || lt.groups;
    const o = this;
    if (e && e.j)
      return o.j[t] = e, e;
    const r = e;
    let i, s = o.go(t);
    if (s ? (i = new lt(), Object.assign(i.j, s.j), i.jr.push.apply(i.jr, s.jr), i.jd = s.jd, i.t = s.t) : i = new lt(), r) {
      if (a)
        if (i.t && typeof i.t == "string") {
          const l = Object.assign(sc(i.t, a), n);
          Jt(r, l, a);
        } else n && Jt(r, n, a);
      i.t = r;
    }
    return o.j[t] = i, i;
  }
};
const de = (t, e, n, a, o) => t.ta(e, n, a, o), Ne = (t, e, n, a, o) => t.tr(e, n, a, o), rr = (t, e, n, a, o) => t.ts(e, n, a, o), x = (t, e, n, a, o) => t.tt(e, n, a, o), Bt = "WORD", ho = "UWORD", ui = "ASCIINUMERICAL", di = "ALPHANUMERICAL", Mn = "LOCALHOST", po = "TLD", mo = "UTLD", Jn = "SCHEME", tn = "SLASH_SCHEME", Ro = "NUM", fo = "WS", Po = "NL", vn = "OPENBRACE", _n = "CLOSEBRACE", oa = "OPENBRACKET", ra = "CLOSEBRACKET", ia = "OPENPAREN", sa = "CLOSEPAREN", la = "OPENANGLEBRACKET", ca = "CLOSEANGLEBRACKET", ua = "FULLWIDTHLEFTPAREN", da = "FULLWIDTHRIGHTPAREN", ha = "LEFTCORNERBRACKET", pa = "RIGHTCORNERBRACKET", ma = "LEFTWHITECORNERBRACKET", fa = "RIGHTWHITECORNERBRACKET", ga = "FULLWIDTHLESSTHAN", ba = "FULLWIDTHGREATERTHAN", ya = "AMPERSAND", wa = "APOSTROPHE", ka = "ASTERISK", Dt = "AT", va = "BACKSLASH", _a = "BACKTICK", Ca = "CARET", Xt = "COLON", Ho = "COMMA", xa = "DOLLAR", At = "DOT", Sa = "EQUALS", Io = "EXCLAMATION", wt = "HYPHEN", Cn = "PERCENT", Ma = "PIPE", Aa = "PLUS", rn = "POUND", Vt = "QUERY", No = "QUOTE", hi = "FULLWIDTHMIDDLEDOT", Do = "SEMI", Tt = "SLASH", xn = "TILDE", Ta = "UNDERSCORE", pi = "EMOJI", La = "SYM";
var mi = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ALPHANUMERICAL: di,
  AMPERSAND: ya,
  APOSTROPHE: wa,
  ASCIINUMERICAL: ui,
  ASTERISK: ka,
  AT: Dt,
  BACKSLASH: va,
  BACKTICK: _a,
  CARET: Ca,
  CLOSEANGLEBRACKET: ca,
  CLOSEBRACE: _n,
  CLOSEBRACKET: ra,
  CLOSEPAREN: sa,
  COLON: Xt,
  COMMA: Ho,
  DOLLAR: xa,
  DOT: At,
  EMOJI: pi,
  EQUALS: Sa,
  EXCLAMATION: Io,
  FULLWIDTHGREATERTHAN: ba,
  FULLWIDTHLEFTPAREN: ua,
  FULLWIDTHLESSTHAN: ga,
  FULLWIDTHMIDDLEDOT: hi,
  FULLWIDTHRIGHTPAREN: da,
  HYPHEN: wt,
  LEFTCORNERBRACKET: ha,
  LEFTWHITECORNERBRACKET: ma,
  LOCALHOST: Mn,
  NL: Po,
  NUM: Ro,
  OPENANGLEBRACKET: la,
  OPENBRACE: vn,
  OPENBRACKET: oa,
  OPENPAREN: ia,
  PERCENT: Cn,
  PIPE: Ma,
  PLUS: Aa,
  POUND: rn,
  QUERY: Vt,
  QUOTE: No,
  RIGHTCORNERBRACKET: pa,
  RIGHTWHITECORNERBRACKET: fa,
  SCHEME: Jn,
  SEMI: Do,
  SLASH: Tt,
  SLASH_SCHEME: tn,
  SYM: La,
  TILDE: xn,
  TLD: po,
  UNDERSCORE: Ta,
  UTLD: mo,
  UWORD: ho,
  WORD: Bt,
  WS: fo
});
const Lt = /[a-z]/;
let nn = /[a-z]/i, Xn = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;
try {
  nn = new RegExp("\\p{L}", "u"), Xn = new RegExp("\\p{Emoji}", "u");
} catch {
}
const Et = /\d/, Va = /\s/, ir = "\r", Ja = `
`, lc = "️", cc = "‍", Xa = "￼";
let Hn = null, In = null;
function uc(t = []) {
  const e = {};
  lt.groups = e;
  const n = new lt();
  Hn == null && (Hn = sr(nc)), In == null && (In = sr(ac)), x(n, "'", wa), x(n, "{", vn), x(n, "}", _n), x(n, "[", oa), x(n, "]", ra), x(n, "(", ia), x(n, ")", sa), x(n, "<", la), x(n, ">", ca), x(n, "（", ua), x(n, "）", da), x(n, "「", ha), x(n, "」", pa), x(n, "『", ma), x(n, "』", fa), x(n, "＜", ga), x(n, "＞", ba), x(n, "&", ya), x(n, "*", ka), x(n, "@", Dt), x(n, "`", _a), x(n, "^", Ca), x(n, ":", Xt), x(n, ",", Ho), x(n, "$", xa), x(n, ".", At), x(n, "=", Sa), x(n, "!", Io), x(n, "-", wt), x(n, "%", Cn), x(n, "|", Ma), x(n, "+", Aa), x(n, "#", rn), x(n, "?", Vt), x(n, '"', No), x(n, "/", Tt), x(n, ";", Do), x(n, "~", xn), x(n, "_", Ta), x(n, "\\", va), x(n, "・", hi);
  const a = Ne(n, Et, Ro, {
    [so]: !0
  });
  Ne(a, Et, a);
  const o = Ne(a, Lt, ui, {
    [kn]: !0
  }), r = Ne(a, nn, di, {
    [fn]: !0
  }), i = Ne(n, Lt, Bt, {
    [lo]: !0
  });
  Ne(i, Et, o), Ne(i, Lt, i), Ne(o, Et, o), Ne(o, Lt, o);
  const s = Ne(n, nn, ho, {
    [co]: !0
  });
  Ne(s, Lt), Ne(s, Et, r), Ne(s, nn, s), Ne(r, Et, r), Ne(r, Lt), Ne(r, nn, r);
  const l = x(n, Ja, Po, {
    [Ka]: !0
  }), u = x(n, ir, fo, {
    [Ka]: !0
  }), d = Ne(n, Va, fo, {
    [Ka]: !0
  });
  x(n, Xa, d), x(u, Ja, l), x(u, Xa, d), Ne(u, Va, d), x(d, ir), x(d, Ja), Ne(d, Va, d), x(d, Xa, d);
  const h = Ne(n, Xn, pi, {
    [ci]: !0
  });
  x(h, "#"), Ne(h, Xn, h), x(h, lc, h);
  const p = x(h, cc);
  x(p, "#"), Ne(p, Xn, h);
  const m = [[Lt, i], [Et, o]], f = [[Lt, null], [nn, s], [Et, r]];
  for (let g = 0; g < Hn.length; g++)
    Nt(n, Hn[g], po, Bt, m);
  for (let g = 0; g < In.length; g++)
    Nt(n, In[g], mo, ho, f);
  Jt(po, {
    tld: !0,
    ascii: !0
  }, e), Jt(mo, {
    utld: !0,
    alpha: !0
  }, e), Nt(n, "file", Jn, Bt, m), Nt(n, "mailto", Jn, Bt, m), Nt(n, "http", tn, Bt, m), Nt(n, "https", tn, Bt, m), Nt(n, "ftp", tn, Bt, m), Nt(n, "ftps", tn, Bt, m), Jt(Jn, {
    scheme: !0,
    ascii: !0
  }, e), Jt(tn, {
    slashscheme: !0,
    ascii: !0
  }, e), t = t.sort((g, b) => g[0] > b[0] ? 1 : -1);
  for (let g = 0; g < t.length; g++) {
    const b = t[g][0], y = t[g][1] ? {
      [oc]: !0
    } : {
      [rc]: !0
    };
    b.indexOf("-") >= 0 ? y[uo] = !0 : Lt.test(b) ? Et.test(b) ? y[kn] = !0 : y[lo] = !0 : y[so] = !0, rr(n, b, b, y);
  }
  return rr(n, "localhost", Mn, {
    ascii: !0
  }), n.jd = new lt(La), {
    start: n,
    tokens: Object.assign({
      groups: e
    }, mi)
  };
}
function fi(t, e) {
  const n = dc(e.replace(/[A-Z]/g, (s) => s.toLowerCase())), a = n.length, o = [];
  let r = 0, i = 0;
  for (; i < a; ) {
    let s = t, l = null, u = 0, d = null, h = -1, p = -1;
    for (; i < a && (l = s.go(n[i])); )
      s = l, s.accepts() ? (h = 0, p = 0, d = s) : h >= 0 && (h += n[i].length, p++), u += n[i].length, r += n[i].length, i++;
    r -= h, i -= p, u -= h, o.push({
      t: d.t,
      // token type/name
      v: e.slice(r - u, r),
      // string value
      s: r - u,
      // start index
      e: r
      // end index (excluding)
    });
  }
  return o;
}
function dc(t) {
  const e = [], n = t.length;
  let a = 0;
  for (; a < n; ) {
    let o = t.charCodeAt(a), r, i = o < 55296 || o > 56319 || a + 1 === n || (r = t.charCodeAt(a + 1)) < 56320 || r > 57343 ? t[a] : t.slice(a, a + 2);
    e.push(i), a += i.length;
  }
  return e;
}
function Nt(t, e, n, a, o) {
  let r;
  const i = e.length;
  for (let s = 0; s < i - 1; s++) {
    const l = e[s];
    t.j[l] ? r = t.j[l] : (r = new lt(a), r.jr = o.slice(), t.j[l] = r), t = r;
  }
  return r = new lt(n), r.jr = o.slice(), t.j[e[i - 1]] = r, r;
}
function sr(t) {
  const e = [], n = [];
  let a = 0, o = "0123456789";
  for (; a < t.length; ) {
    let r = 0;
    for (; o.indexOf(t[a + r]) >= 0; )
      r++;
    if (r > 0) {
      e.push(n.join(""));
      for (let i = parseInt(t.substring(a, a + r), 10); i > 0; i--)
        n.pop();
      a += r;
    } else
      n.push(t[a]), a++;
  }
  return e;
}
const An = {
  defaultProtocol: "http",
  events: null,
  format: lr,
  formatHref: lr,
  nl2br: !1,
  tagName: "a",
  target: null,
  rel: null,
  validate: !0,
  truncate: 1 / 0,
  className: null,
  attributes: null,
  ignoreTags: [],
  ignoreClasses: [],
  render: null
};
function Oo(t, e = null) {
  let n = Object.assign({}, An);
  t && (n = Object.assign(n, t instanceof Oo ? t.o : t));
  const a = n.ignoreTags, o = [];
  for (let r = 0; r < a.length; r++)
    o.push(a[r].toUpperCase());
  this.o = n, e && (this.defaultRender = e), this.ignoreTags = o, this.ignoreClasses = n.ignoreClasses.slice();
}
Oo.prototype = {
  o: An,
  /**
   * @type string[]
   */
  ignoreTags: [],
  /**
   * @type string[]
   */
  ignoreClasses: [],
  /**
   * Returns whether a whitespace-separated class attribute contains an
   * ignored class name.
   * @param {unknown} classNames
   * @returns {boolean}
   */
  isIgnoredClass(t) {
    if (typeof t != "string" || this.ignoreClasses.length === 0)
      return !1;
    const e = t.split(/\s+/);
    for (let n = 0; n < e.length; n++)
      if (this.ignoreClasses.indexOf(e[n]) >= 0)
        return !0;
    return !1;
  },
  /**
   * @param {IntermediateRepresentation} ir
   * @returns {any}
   */
  defaultRender(t) {
    return t;
  },
  /**
   * Returns true or false based on whether a token should be displayed as a
   * link based on the user options.
   * @param {MultiToken} token
   * @returns {boolean}
   */
  check(t) {
    return this.get("validate", t.toString(), t);
  },
  // Private methods
  /**
   * Resolve an option's value based on the value of the option and the given
   * params. If operator and token are specified and the target option is
   * callable, automatically calls the function with the given argument.
   * @template {keyof Opts} K
   * @param {K} key Name of option to use
   * @param {string} [operator] will be passed to the target option if it's a
   * function. If not specified, RAW function value gets returned
   * @param {MultiToken} [token] The token from linkify.tokenize
   * @returns {Opts[K] | any}
   */
  get(t, e, n) {
    const a = e != null;
    let o = this.o[t];
    return o && (typeof o == "object" ? (o = n.t in o ? o[n.t] : An[t], typeof o == "function" && a && (o = o(e, n))) : typeof o == "function" && a && (o = o(e, n.t, n)), o);
  },
  /**
   * @template {keyof Opts} L
   * @param {L} key Name of options object to use
   * @param {string} [operator]
   * @param {MultiToken} [token]
   * @returns {Opts[L] | any}
   */
  getObj(t, e, n) {
    let a = this.o[t];
    return typeof a == "function" && e != null && (a = a(e, n.t, n)), a;
  },
  /**
   * Convert the given token to a rendered element that may be added to the
   * calling-interface's DOM
   * @param {MultiToken} token Token to render to an HTML element
   * @returns {any} Render result; e.g., HTML string, DOM element, React
   *   Component, etc.
   */
  render(t) {
    const e = t.render(this);
    return (this.get("render", null, t) || this.defaultRender)(e, t.t, t);
  }
};
function lr(t) {
  return t;
}
function gi(t, e) {
  this.t = "token", this.v = t, this.tk = e;
}
gi.prototype = {
  isLink: !1,
  /**
   * Return the string this token represents.
   * @return {string}
   */
  toString() {
    return this.v;
  },
  /**
   * What should the value for this token be in the `href` HTML attribute?
   * Returns the `.toString` value by default.
   * @param {string} [scheme]
   * @return {string}
   */
  toHref(t) {
    return this.toString();
  },
  /**
   * @param {Options} options Formatting options
   * @returns {string}
   */
  toFormattedString(t) {
    const e = this.toString(), n = t.get("truncate", e, this), a = t.get("format", e, this);
    return n && a.length > n ? a.substring(0, n) + "…" : a;
  },
  /**
   *
   * @param {Options} options
   * @returns {string}
   */
  toFormattedHref(t) {
    return t.get("formatHref", this.toHref(t.get("defaultProtocol")), this);
  },
  /**
   * The start index of this token in the original input string
   * @returns {number}
   */
  startIndex() {
    return this.tk[0].s;
  },
  /**
   * The end index of this token in the original input string (up to this
   * index but not including it)
   * @returns {number}
   */
  endIndex() {
    return this.tk[this.tk.length - 1].e;
  },
  /**
  	Returns an object  of relevant values for this token, which includes keys
  	* type - Kind of token ('url', 'email', etc.)
  	* value - Original text
  	* href - The value that should be added to the anchor tag's href
  		attribute
  		@method toObject
  	@param {string} [protocol] `'http'` by default
  */
  toObject(t = An.defaultProtocol) {
    return {
      type: this.t,
      value: this.toString(),
      isLink: this.isLink,
      href: this.toHref(t),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   *
   * @param {Options} options Formatting option
   */
  toFormattedObject(t) {
    return {
      type: this.t,
      value: this.toFormattedString(t),
      isLink: this.isLink,
      href: this.toFormattedHref(t),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   * Whether this token should be rendered as a link according to the given options
   * @param {Options} options
   * @returns {boolean}
   */
  validate(t) {
    return t.get("validate", this.toString(), this);
  },
  /**
   * Return an object that represents how this link should be rendered.
   * @param {Options} options Formattinng options
   */
  render(t) {
    const e = this, n = this.toHref(t.get("defaultProtocol")), a = t.get("formatHref", n, this), o = t.get("tagName", n, e), r = this.toFormattedString(t), i = {}, s = t.get("className", n, e), l = t.get("target", n, e), u = t.get("rel", n, e), d = t.getObj("attributes", n, e), h = t.getObj("events", n, e);
    return i.href = a, s && (i.class = s), l && (i.target = l), u && (i.rel = u), d && Object.assign(i, d), {
      tagName: o,
      attributes: i,
      content: r,
      eventListeners: h
    };
  }
};
function Da(t, e) {
  class n extends gi {
    constructor(o, r) {
      super(o, r), this.t = t;
    }
  }
  for (const a in e)
    n.prototype[a] = e[a];
  return n.t = t, n;
}
const hc = Da("email", {
  isLink: !0,
  toHref() {
    return "mailto:" + this.toString();
  }
}), cr = Da("text"), pc = Da("nl"), Nn = Da("url", {
  isLink: !0,
  /**
  	Lowercases relevant parts of the domain and adds the protocol if
  	required. Note that this will not escape unsafe HTML characters in the
  	URL.
  		@param {string} [scheme] default scheme (e.g., 'https')
  	@return {string} the full href
  */
  toHref(t = An.defaultProtocol) {
    return this.hasProtocol() ? this.v : `${t}://${this.v}`;
  },
  /**
   * Check whether this URL token has a protocol
   * @return {boolean}
   */
  hasProtocol() {
    const t = this.tk;
    return t.length >= 2 && t[0].t !== Mn && t[1].t === Xt;
  }
}), yt = (t) => new lt(t);
function mc({
  groups: t
}) {
  const e = t.domain.concat([ya, ka, Dt, va, _a, Ca, xa, Sa, wt, Ro, Cn, Ma, Aa, rn, Tt, La, xn, Ta]), n = [wa, Xt, Ho, At, Io, Cn, Vt, No, Do, la, ca, vn, _n, ra, oa, ia, sa, ua, da, ha, pa, ma, fa, ga, ba], a = [ya, wa, ka, va, _a, Ca, xa, Sa, wt, vn, _n, Cn, Ma, Aa, rn, Vt, Tt, La, xn, Ta], o = yt(), r = x(o, xn);
  de(r, a, r), de(r, t.domain, r);
  const i = yt(), s = yt(), l = yt();
  de(o, t.domain, i), de(o, t.scheme, s), de(o, t.slashscheme, l), de(i, a, r), de(i, t.domain, i);
  const u = x(i, Dt);
  x(r, Dt, u), x(s, Dt, u), x(l, Dt, u);
  const d = x(r, At);
  de(d, a, r), de(d, t.domain, r);
  const h = yt();
  de(u, t.domain, h), de(h, t.domain, h);
  const p = x(h, At);
  de(p, t.domain, h);
  const m = yt(hc);
  de(p, t.tld, m), de(p, t.utld, m), x(u, Mn, m);
  const f = x(h, wt);
  x(f, wt, f), de(f, t.domain, h), de(m, t.domain, h), x(m, At, p), x(m, wt, f);
  const g = x(i, wt), b = x(i, At);
  x(g, wt, g), de(g, t.domain, i), de(b, a, r), de(b, t.domain, i);
  const w = yt(Nn);
  de(b, t.tld, w), de(b, t.utld, w), de(w, t.domain, i), de(w, a, r), x(w, At, b), x(w, wt, g), x(w, Dt, u);
  const y = x(w, Xt), B = yt(Nn);
  de(y, t.numeric, B);
  const _ = yt(Nn), L = yt();
  de(_, e, _), de(_, n, L), de(L, e, _), de(L, n, L), x(w, Tt, _), x(B, Tt, _), x(w, Vt, L), x(w, rn, _), x(B, Vt, L), x(B, rn, _);
  const te = x(s, Xt), X = x(l, Xt), j = x(X, Tt), A = x(j, Tt);
  de(s, t.domain, i), x(s, At, b), x(s, wt, g), de(l, t.domain, i), x(l, At, b), x(l, wt, g), de(te, t.domain, _), x(te, Tt, _), x(te, Vt, _), de(A, t.domain, _), de(A, e, _), x(A, Tt, _);
  const O = [
    [vn, _n],
    // {}
    [oa, ra],
    // []
    [ia, sa],
    // ()
    [la, ca],
    // <>
    [ua, da],
    // （）
    [ha, pa],
    // 「」
    [ma, fa],
    // 『』
    [ga, ba]
    // ＜＞
  ];
  for (let C = 0; C < O.length; C++) {
    const [ie, T] = O[C], R = x(_, ie);
    x(L, ie, R);
    const z = yt(Nn);
    de(R, e, z);
    const W = yt();
    de(R, n, W), x(R, T, _), de(z, e, z), de(z, n, W), de(W, e, z), de(W, n, W), x(z, T, _), x(W, T, _);
  }
  return x(o, Mn, w), x(o, Po, pc), {
    start: o,
    tokens: mi
  };
}
function fc(t, e, n) {
  let a = n.length, o = 0, r = [], i = [];
  const s = [];
  for (; o < a; ) {
    let l = t, u = null, d = null, h = 0, p = null, m = -1, f = [];
    for (; o < a && !(u = l.go(n[o].t)); )
      i.push(n[o++]);
    for (; o < a && (d = u || l.go(n[o].t)); )
      if (u = null, l = d, o++, h++, l.accepts())
        m = 0, p = l, f = [];
      else if (m >= 0 && m++, f.push(l), s[o] && s[o].has(l))
        break;
    for (let g = 0, b = o - f.length + 1; g < f.length; g++, b++)
      (s[b] || (s[b] = /* @__PURE__ */ new Set())).add(f[g]);
    if (m < 0)
      o -= h, o < a && (i.push(n[o]), o++);
    else {
      i.length > 0 && (r.push(Ya(cr, e, i)), i = []), o -= m, h -= m;
      const g = p.t, b = n.slice(o - h, o);
      r.push(Ya(g, e, b));
    }
  }
  return i.length > 0 && r.push(Ya(cr, e, i)), r;
}
function Ya(t, e, n) {
  const a = n[0].s, o = n[n.length - 1].e, r = e.slice(a, o);
  return new t(r, n);
}
const gc = typeof console < "u" && console && console.warn || (() => {
}), bc = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", Ee = {
  scanner: null,
  parser: null,
  tokenQueue: [],
  pluginQueue: [],
  customSchemes: [],
  initialized: !1
};
function yc() {
  return lt.groups = {}, Ee.scanner = null, Ee.parser = null, Ee.tokenQueue = [], Ee.pluginQueue = [], Ee.customSchemes = [], Ee.initialized = !1, Ee;
}
function ur(t, e = !1) {
  if (Ee.initialized && gc(`linkifyjs: already initialized - will not register custom scheme "${t}" ${bc}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(t))
    throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  Ee.customSchemes.push([t, e]);
}
function wc() {
  Ee.scanner = uc(Ee.customSchemes);
  for (let t = 0; t < Ee.tokenQueue.length; t++)
    Ee.tokenQueue[t][1]({
      scanner: Ee.scanner
    });
  Ee.parser = mc(Ee.scanner.tokens);
  for (let t = 0; t < Ee.pluginQueue.length; t++)
    Ee.pluginQueue[t][1]({
      scanner: Ee.scanner,
      parser: Ee.parser
    });
  return Ee.initialized = !0, Ee;
}
function zo(t) {
  return Ee.initialized || wc(), fc(Ee.parser.start, t, fi(Ee.scanner.start, t));
}
zo.scan = fi;
function bi(t, e = null, n = null) {
  if (e && typeof e == "object") {
    if (n)
      throw Error(`linkifyjs: Invalid link type ${e}; must be a string`);
    n = e, e = null;
  }
  const a = new Oo(n), o = zo(t), r = [];
  for (let i = 0; i < o.length; i++) {
    const s = o[i];
    s.isLink && (!e || s.t === e) && a.check(s) && r.push(s.toFormattedObject(a));
  }
  return r;
}
const Oa = "[\0-   ᠎ -\u2029 　]", kc = new RegExp(Oa), vc = new RegExp(`${Oa}$`), _c = new RegExp(`${Oa}+$`), Cc = new RegExp(Oa, "g");
function xc(t, e, n) {
  var a, o;
  const r = t.doc.resolve(e.to);
  if (!(!((a = r.nodeBefore) === null || a === void 0) && a.isText)) return;
  const i = (o = t.doc.textBetween(e.from, e.to, "￼", "￼").match(_c)) === null || o === void 0 ? void 0 : o[0];
  if (!i) return;
  const s = e.to - i.length, l = Yr(s, e.to, t.doc).filter((h) => h.mark.type === n);
  if (!l.length) return;
  const { nodeAfter: u } = r;
  if (u && l.some((h) => h.mark.isInSet(u.marks))) return;
  const d = t.storedMarks;
  t.removeMark(s, e.to, n), t.setStoredMarks(d), t.selection.empty && t.selection.from === e.to && t.removeStoredMark(n);
}
function Sc(t) {
  return t.length === 1 ? t[0].isLink : t.length === 3 && t[1].isLink ? ["()", "[]"].includes(t[0].value + t[2].value) : !1;
}
function Mc(t) {
  return new je({
    key: new dt("autolink"),
    appendTransaction: (e, n, a) => {
      const o = e.some((l) => l.docChanged) && !n.doc.eq(a.doc), r = e.some((l) => l.getMeta("preventAutolink"));
      if (!o || r) return;
      const { tr: i } = a, s = Es(n.doc, [...e]);
      if (!e.some(Fs)) {
        const l = [];
        s.steps.forEach((u, d) => {
          if (!(u instanceof Bs) || !u.slice.size) return;
          const h = s.mapping.slice(d + 1), p = h.map(u.from, 1), m = h.map(u.from + u.slice.size, -1);
          p < m && l.push({
            from: p,
            to: m
          });
        }), l.sort((u, d) => d.to - u.to), l.forEach((u) => xc(i, u, t.type));
      }
      if (Jr(s).forEach(({ newRange: l }) => {
        const u = Rs(a.doc, l, (p) => p.isTextblock);
        let d, h;
        if (u.length > 1)
          d = u[0], h = a.doc.textBetween(d.pos, d.pos + d.node.nodeSize, void 0, " ");
        else if (u.length) {
          const p = a.doc.textBetween(l.from, l.to, " ", " ");
          if (!vc.test(p)) return;
          d = u[0], h = a.doc.textBetween(d.pos, l.to, void 0, " ");
        }
        if (d && h) {
          const p = h.split(kc).filter(Boolean);
          if (p.length <= 0) return !1;
          const m = p[p.length - 1], f = d.pos + h.lastIndexOf(m);
          if (!m) return !1;
          const g = zo(m).map((b) => b.toObject(t.defaultProtocol));
          if (!Sc(g)) return !1;
          g.filter((b) => b.isLink).map((b) => ({
            ...b,
            from: f + b.start + 1,
            to: f + b.end + 1
          })).filter((b) => a.schema.marks.code ? !a.doc.rangeHasMark(b.from, b.to, a.schema.marks.code) : !0).filter((b) => t.validate(b.value)).filter((b) => t.shouldAutoLink(b.value)).forEach((b) => {
            Yr(b.from, b.to, a.doc).some((w) => w.mark.type === t.type) || i.addMark(b.from, b.to, t.type.create({ href: b.href }));
          });
        }
      }), !!i.steps.length)
        return i;
    }
  });
}
function Ac(t) {
  return new je({
    key: new dt("handleClickLink"),
    props: { handleClick: (e, n, a) => {
      if (a.button !== 0 || !e.editable) return !1;
      let o = null;
      if (a.target instanceof HTMLAnchorElement) o = a.target;
      else {
        const l = a.target;
        if (!l) return !1;
        const u = t.editor.view.dom;
        o = l.closest("a"), o && !u.contains(o) && (o = null);
      }
      if (!o) return !1;
      let r = !1;
      if (t.enableClickSelection && (r = t.editor.commands.extendMarkRange(t.type.name)), t.openOnClick) {
        var i, s;
        const l = Ps(e.state, t.type.name), u = (i = o.href) !== null && i !== void 0 ? i : l.href, d = (s = o.target) !== null && s !== void 0 ? s : l.target;
        u && (window.open(u, d), r = !0);
      }
      return r;
    } }
  });
}
const Tc = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)$/, Lc = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)/g;
function yi(t, e) {
  let n = 0;
  for (let a = e - 1; a >= 0 && t[a] === "\\"; a -= 1) n += 1;
  return n % 2 === 1;
}
function Ec(t, e) {
  let n = 0, a = 0;
  for (; a < e; ) {
    if (t[a] !== "`") {
      a += 1;
      continue;
    }
    if (n === 0 && yi(t, a)) {
      a += 1;
      continue;
    }
    let o = 0;
    for (; a < e && t[a] === "`"; )
      o += 1, a += 1;
    n === 0 ? n = o : o === n && (n = 0);
  }
  return n > 0;
}
function wi(t, e, n) {
  var a, o;
  const [, r, i] = e;
  return (e.index ? t[e.index - 1] : void 0) === "!" || yi(t, (a = e.index) !== null && a !== void 0 ? a : 0) || Ec(t, (o = e.index) !== null && o !== void 0 ? o : 0) ? !1 : !!r.trim() && n(i);
}
function ki(t) {
  var e, n;
  const [a, o, r, , i, s, l] = t, u = (e = i ?? s) !== null && e !== void 0 ? e : l;
  return {
    index: (n = t.index) !== null && n !== void 0 ? n : 0,
    text: a,
    replaceWith: o,
    data: {
      href: r,
      title: u || null,
      markdown: !0
    }
  };
}
function Fc(t, e) {
  return t.index < e.index + e.text.length && e.index < t.index + t.text.length;
}
function vi(t) {
  var e, n, a;
  return {
    href: (e = t.data) === null || e === void 0 ? void 0 : e.href,
    title: (n = (a = t.data) === null || a === void 0 ? void 0 : a.title) !== null && n !== void 0 ? n : null
  };
}
function Bc(t) {
  const e = Yt({
    find: (n) => {
      const a = Tc.exec(n);
      return !a || !wi(n, a, t.isAllowedHref) ? null : ki(a);
    },
    type: t.type,
    getAttributes: vi
  });
  return new Is({
    find: e.find,
    handler: (n) => {
      const a = e.handler(n);
      return a !== null && n.state.tr.steps.length && n.state.tr.setMeta("preventAutolink", !0), a;
    }
  });
}
function Rc(t) {
  const e = jt({
    find: (n) => {
      var a, o;
      const r = [];
      for (const s of n.matchAll(Lc)) wi(n, s, t.isAllowedHref) && r.push(ki(s));
      const i = ((a = (o = t.findPlainUrls) === null || o === void 0 ? void 0 : o.call(t, n)) !== null && a !== void 0 ? a : []).filter((s) => !r.some((l) => Fc(l, s)));
      return [...r, ...i];
    },
    type: t.type,
    getAttributes: vi
  });
  return new Hs({
    find: e.find,
    handler: (n) => {
      var a;
      const o = e.handler(n);
      return o !== null && n.state.tr.steps.length && (!((a = n.match.data) === null || a === void 0) && a.markdown) && n.state.tr.setMeta("preventAutolink", !0), o;
    }
  });
}
function Pc(t) {
  return new je({
    key: new dt("handlePasteLink"),
    props: { handlePaste: (e, n, a) => {
      const { shouldAutoLink: o } = t, { state: r } = e, { selection: i } = r, { empty: s } = i;
      if (s) return !1;
      let l = "";
      a.content.forEach((d) => {
        l += d.textContent;
      });
      const u = bi(l, { defaultProtocol: t.defaultProtocol }).find((d) => d.isLink && d.value === l);
      return !l || !u || o !== void 0 && !o(u.value) ? !1 : t.editor.commands.setMark(t.type, { href: u.href });
    } }
  });
}
function Ft(t, e) {
  const n = [
    "http",
    "https",
    "ftp",
    "ftps",
    "mailto",
    "tel",
    "callto",
    "sms",
    "cid",
    "xmpp"
  ];
  return e && e.forEach((a) => {
    const o = typeof a == "string" ? a : a.scheme;
    o && n.push(o);
  }), !t || t.replace(Cc, "").match(new RegExp(`^(?:(?:${n.map((a) => a.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")).join("|")}):|[^a-z]|[a-z0-9+.\\-]+(?:[^a-z+.\\-:]|$))`, "i"));
}
const Hc = It.create({
  name: "link",
  priority: 1e3,
  keepOnSplit: !1,
  exitable: !0,
  onCreate() {
    this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach((t) => {
      if (typeof t == "string") {
        ur(t);
        return;
      }
      ur(t.scheme, t.optionalSlashes);
    });
  },
  onDestroy() {
    yc();
  },
  inclusive() {
    return this.options.autolink;
  },
  addOptions() {
    return {
      openOnClick: !0,
      enableClickSelection: !1,
      linkOnPaste: !0,
      markdownLinks: !1,
      autolink: !0,
      protocols: [],
      defaultProtocol: "http",
      HTMLAttributes: {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
        class: null
      },
      isAllowedUri: (t, e) => !!Ft(t, e.protocols),
      validate: (t) => !!t,
      shouldAutoLink: (t) => {
        const e = /^[a-z][a-z0-9+.-]*:\/\//i.test(t), n = /^[a-z][a-z0-9+.-]*:/i.test(t);
        if (e || n && !t.includes("@")) return !0;
        const a = (t.includes("@") ? t.split("@").pop() : t).split(/[/?#:]/)[0];
        return !(/^\d{1,3}(\.\d{1,3}){3}$/.test(a) || !/\./.test(a));
      }
    };
  },
  addAttributes() {
    var t, e, n;
    return {
      href: {
        default: null,
        parseHTML(a) {
          return a.getAttribute("href");
        }
      },
      target: { default: (t = this.options.HTMLAttributes.target) !== null && t !== void 0 ? t : null },
      rel: { default: (e = this.options.HTMLAttributes.rel) !== null && e !== void 0 ? e : null },
      class: { default: (n = this.options.HTMLAttributes.class) !== null && n !== void 0 ? n : null },
      title: { default: null }
    };
  },
  parseHTML() {
    return [{
      tag: "a[href]",
      getAttrs: (t) => {
        const e = t.getAttribute("href");
        return !e || !this.options.isAllowedUri(e, {
          defaultValidate: (n) => !!Ft(n, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? !1 : null;
      }
    }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return this.options.isAllowedUri(t.href, {
      defaultValidate: (e) => !!Ft(e, this.options.protocols),
      protocols: this.options.protocols,
      defaultProtocol: this.options.defaultProtocol
    }) ? [
      "a",
      Be(this.options.HTMLAttributes, t),
      0
    ] : [
      "a",
      Be(this.options.HTMLAttributes, {
        ...t,
        href: ""
      }),
      0
    ];
  },
  markdownTokenName: "link",
  parseMarkdown: (t, e) => e.applyMark("link", e.parseInline(t.tokens || []), {
    href: t.href,
    title: t.title || null
  }),
  renderMarkdown: (t, e) => {
    var n, a, o, r;
    const i = (n = (a = t.attrs) === null || a === void 0 ? void 0 : a.href) !== null && n !== void 0 ? n : "", s = (o = (r = t.attrs) === null || r === void 0 ? void 0 : r.title) !== null && o !== void 0 ? o : "", l = e.renderChildren(t);
    return s ? `[${l}](${i} "${s}")` : `[${l}](${i})`;
  },
  addCommands() {
    return {
      setLink: (t) => ({ chain: e }) => {
        const { href: n } = t;
        return this.options.isAllowedUri(n, {
          defaultValidate: (a) => !!Ft(a, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? e().setMark(this.name, t).setMeta("preventAutolink", !0).run() : !1;
      },
      toggleLink: (t) => ({ chain: e }) => {
        const { href: n } = t || {};
        return n && !this.options.isAllowedUri(n, {
          defaultValidate: (a) => !!Ft(a, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? !1 : e().toggleMark(this.name, t, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run();
      },
      unsetLink: () => ({ chain: t }) => t().unsetMark(this.name, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run()
    };
  },
  addInputRules() {
    return this.options.markdownLinks ? [Bc({
      type: this.type,
      isAllowedHref: (t) => this.options.isAllowedUri(t, {
        defaultValidate: (e) => !!Ft(e, this.options.protocols),
        protocols: this.options.protocols,
        defaultProtocol: this.options.defaultProtocol
      })
    })] : [];
  },
  addPasteRules() {
    const t = (e) => {
      const n = [];
      if (e) {
        const { protocols: a, defaultProtocol: o } = this.options;
        bi(e).filter((r) => r.isLink && this.options.isAllowedUri(r.value, {
          defaultValidate: (i) => !!Ft(i, a),
          protocols: a,
          defaultProtocol: o
        })).forEach((r) => {
          this.options.shouldAutoLink(r.value) && n.push({
            text: r.value,
            data: { href: r.href },
            index: r.start
          });
        });
      }
      return n;
    };
    return this.options.markdownLinks ? [Rc({
      type: this.type,
      isAllowedHref: (e) => this.options.isAllowedUri(e, {
        defaultValidate: (n) => !!Ft(n, this.options.protocols),
        protocols: this.options.protocols,
        defaultProtocol: this.options.defaultProtocol
      }),
      findPlainUrls: t
    })] : [jt({
      find: t,
      type: this.type,
      getAttributes: (e) => {
        var n;
        return { href: (n = e.data) === null || n === void 0 ? void 0 : n.href };
      }
    })];
  },
  addProseMirrorPlugins() {
    const t = [], { protocols: e, defaultProtocol: n } = this.options;
    return this.options.autolink && t.push(Mc({
      type: this.type,
      defaultProtocol: this.options.defaultProtocol,
      validate: (a) => this.options.isAllowedUri(a, {
        defaultValidate: (o) => !!Ft(o, e),
        protocols: e,
        defaultProtocol: n
      }),
      shouldAutoLink: this.options.shouldAutoLink
    })), t.push(Ac({
      type: this.type,
      editor: this.editor,
      openOnClick: this.options.openOnClick === "whenNotEditable" ? !0 : this.options.openOnClick,
      enableClickSelection: this.options.enableClickSelection
    })), this.options.linkOnPaste && t.push(Pc({
      editor: this.editor,
      defaultProtocol: this.options.defaultProtocol,
      type: this.type,
      shouldAutoLink: this.options.shouldAutoLink
    })), t;
  }
}), Ic = "listItem", dr = "textStyle", hr = /^\s*([-+*])\s$/, _i = Ae.create({
  name: "bulletList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  parseHTML() {
    return [{ tag: "ul" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return [
      "ul",
      Be(this.options.HTMLAttributes, t),
      0
    ];
  },
  markdownTokenName: "list",
  parseMarkdown: (t, e) => t.type !== "list" || t.ordered ? [] : {
    type: "bulletList",
    content: t.items ? e.parseChildren(t.items) : []
  },
  renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "",
  markdownOptions: { indentsContent: !0 },
  addCommands() {
    return { toggleBulletList: () => ({ commands: t, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(Ic, this.editor.getAttributes(dr)).run() : t.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-8": () => this.editor.commands.toggleBulletList() };
  },
  addInputRules() {
    let t = cn({
      find: hr,
      type: this.type
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (t = cn({
      find: hr,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: () => this.editor.getAttributes(dr),
      editor: this.editor
    })), [t];
  }
}), Nc = (t, e, n) => {
  const { selection: a } = t;
  if (!a.empty) return null;
  const { $from: o } = a;
  if (!o.parent.isTextblock || o.parentOffset !== o.parent.content.size) return null;
  let r = -1;
  for (let m = o.depth; m > 0; m -= 1) if (o.node(m).type.name === e) {
    r = m;
    break;
  }
  if (r < 0) return null;
  const i = o.node(r), s = o.index(r);
  if (s + 1 >= i.childCount) return null;
  const l = i.child(s + 1);
  if (!n.includes(l.type.name)) return null;
  const u = t.schema.nodes[e];
  let d = !1;
  if (l.forEach((m) => {
    m.type === u && m.childCount > 1 && (d = !0);
  }), !d) return null;
  const h = t.doc.resolve(o.after()).nodeAfter;
  if (!h || !n.includes(h.type.name)) return null;
  const p = [];
  return h.forEach((m) => {
    p.push(m);
  }), p.length === 0 ? null : {
    listItemDepth: r,
    nestedList: h,
    nestedListPos: o.after(),
    insertPos: o.after(r),
    items: p
  };
}, Dc = (t, e, n, a) => {
  const o = Nc(t, n, a);
  if (!o) return !1;
  const { selection: r } = t, { nestedList: i, nestedListPos: s, insertPos: l, items: u } = o, d = t.tr;
  d.delete(s, s + i.nodeSize);
  const h = d.mapping.map(l);
  return d.insert(h, Je.from(u)), d.setSelection(r.map(d.doc, d.mapping)), e && e(d), !0;
}, Oc = (t, e, n) => Dc(t.state, t.view.dispatch, e, n), Ci = (t, e) => Xe.create({
  name: `${t}BranchingDeleteKeymap`,
  priority: 101,
  addKeyboardShortcuts() {
    const n = () => Oc(this.editor, t, e);
    return {
      Delete: n,
      "Mod-Delete": n
    };
  }
}), xi = [
  [1e3, "m"],
  [900, "cm"],
  [500, "d"],
  [400, "cd"],
  [100, "c"],
  [90, "xc"],
  [50, "l"],
  [40, "xl"],
  [10, "x"],
  [9, "ix"],
  [5, "v"],
  [4, "iv"],
  [1, "i"]
], Dn = "abcdefghijklmnopqrstuvwxyz", Si = String.raw`\d+|[ivxlcdmIVXLCDM]+|${"[a-zA-Z]{1,2}"}`;
function za(t) {
  let e = t, n = "";
  for (const [a, o] of xi) for (; e >= a; )
    n += o, e -= a;
  return n;
}
function Wo(t) {
  return za(t).toUpperCase();
}
function Mi(t) {
  const e = t.toLowerCase();
  let n = 0, a = 0;
  for (; n < e.length; ) {
    let o = !1;
    for (const [r, i] of xi) if (e.startsWith(i, n)) {
      a += r, n += i.length, o = !0;
      break;
    }
    if (!o) return 0;
  }
  return a;
}
function zc(t) {
  if (!/^[ivxlcdmIVXLCDM]+$/.test(t)) return !1;
  const e = Mi(t);
  return e <= 0 ? !1 : (t === t.toLowerCase() ? za(e) : Wo(e)) === t;
}
function Wc(t) {
  const e = t.toLowerCase();
  if (e.length === 1) return e.charCodeAt(0) - 97 + 1;
  if (e.length === 2) {
    const n = e.charCodeAt(0) - 97, a = e.charCodeAt(1) - 97;
    return (n + 1) * 26 + a + 1;
  }
  return 0;
}
function Ea(t) {
  if (t <= 26) return Dn[t - 1];
  const e = Math.floor((t - 1) / 26) - 1, n = (t - 1) % 26;
  return e < 0 ? Dn[n] : Dn[e] + Dn[n];
}
function Wa(t) {
  if (!(!t || /^\d+$/.test(t))) {
    if (zc(t)) return t === t.toLowerCase() ? "i" : "I";
    if (/^[a-z]{1,2}$/.test(t)) return "a";
    if (/^[A-Z]{1,2}$/.test(t)) return "A";
  }
}
function qo(t) {
  if (/^\d+$/.test(t)) return parseInt(t, 10);
  const e = Wa(t);
  if (e === "i" || e === "I") return Mi(t);
  if (e === "a" || e === "A") {
    const a = Wc(t);
    return a > 0 ? a : 1;
  }
  const n = parseInt(t, 10);
  return Number.isNaN(n) ? 1 : n;
}
function qc(t, e) {
  if (t === "numeric") return String(e);
  switch (t) {
    case "a":
      return Ea(e);
    case "A":
      return Ea(e).toUpperCase();
    case "i":
      return za(e);
    case "I":
      return Wo(e);
    default:
      return String(e);
  }
}
function jc(t) {
  var e;
  if (t.length === 0) return !1;
  const n = (e = Wa(t[0])) !== null && e !== void 0 ? e : "numeric", a = qo(t[0]);
  if (a < 1) return !1;
  for (let o = 0; o < t.length; o++) {
    const r = qc(n, a + o);
    if (t[o] !== r) return !1;
  }
  return !0;
}
function Uc(t) {
  return {
    type: Wa(t),
    start: qo(t)
  };
}
function Gc(t) {
  const { type: e, start: n } = Uc(t), a = {};
  return e && (a.type = e), n !== 1 && (a.start = n), a;
}
function Kc(t, e, n = ". ") {
  const a = e + 1;
  if (!t || t === "1") return `${a}${n}`;
  switch (t) {
    case "a":
      return `${Ea(a)}${n}`;
    case "A":
      return `${Ea(a).toUpperCase()}${n}`;
    case "i":
      return `${za(a)}${n}`;
    case "I":
      return `${Wo(a)}${n}`;
    default:
      return `${a}${n}`;
  }
}
function Vc(t) {
  return !t[0] || t[0].type === "paragraph" ? t : [{
    type: "paragraph",
    content: []
  }, ...t];
}
function Jc(t) {
  var e, n;
  const a = (e = t.content) === null || e === void 0 ? void 0 : e[0];
  return (a == null ? void 0 : a.type) === "paragraph" && !(!((n = a.content) === null || n === void 0) && n.length);
}
const Xc = "&nbsp;", pr = 1, Yc = (t) => {
  var e;
  return ((e = t == null ? void 0 : t.level) !== null && e !== void 0 ? e : pr) > pr;
};
function Qc(t) {
  var e, n;
  const a = (e = t.tokens) === null || e === void 0 ? void 0 : e[0];
  return !!(t.text && ((n = t.tokens) === null || n === void 0 ? void 0 : n.length) === 1 && (a == null ? void 0 : a.type) === "list" && a.ordered && a.raw === t.text);
}
function Zc(t, e) {
  return e.tokenizeInline ? e.parseInline(e.tokenizeInline(t)) : e.parseInline([{
    type: "text",
    raw: t,
    text: t
  }]);
}
const jo = Ae.create({
  name: "listItem",
  addOptions() {
    return {
      HTMLAttributes: {},
      bulletListTypeName: "bulletList",
      orderedListTypeName: "orderedList"
    };
  },
  content: "paragraph block*",
  defining: !0,
  parseHTML() {
    return [{ tag: "li" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return [
      "li",
      Be(this.options.HTMLAttributes, t),
      0
    ];
  },
  markdownTokenName: "list_item",
  parseMarkdown: (t, e) => {
    var n;
    if (t.type !== "list_item") return [];
    const a = (n = e.parseBlockChildren) !== null && n !== void 0 ? n : e.parseChildren;
    let o = [];
    if (t.tokens && t.tokens.length > 0) {
      if (Qc(t)) return {
        type: "listItem",
        content: [{
          type: "paragraph",
          content: Zc(t.text || "", e)
        }]
      };
      const [i, ...s] = t.tokens;
      if (i.type === "heading") {
        var r;
        return {
          type: "listItem",
          content: [{
            type: "paragraph",
            content: e.parseInline((r = i.tokens) !== null && r !== void 0 ? r : [])
          }, ...s.length > 0 ? a(s) : []]
        };
      }
      if (t.tokens.some((l) => l.type === "paragraph")) o = a(t.tokens);
      else if (i.type === "text" && i.tokens && i.tokens.length > 0) {
        if (o = [{
          type: "paragraph",
          content: e.parseInline(i.tokens)
        }], t.tokens.length > 1) {
          const l = a(t.tokens.slice(1));
          o.push(...l);
        }
      } else o = a(t.tokens);
    }
    return o.length === 0 && (o = [{
      type: "paragraph",
      content: []
    }]), {
      type: "listItem",
      content: Vc(o)
    };
  },
  renderMarkdown: (t, e, n) => {
    const a = (i) => {
      if (i.parentType === "bulletList") return "- ";
      if (i.parentType === "orderedList") {
        var s, l;
        const u = ((s = i.meta) === null || s === void 0 || (s = s.parentAttrs) === null || s === void 0 ? void 0 : s.start) || 1;
        return Kc((l = i.meta) === null || l === void 0 || (l = l.parentAttrs) === null || l === void 0 ? void 0 : l.type, u - 1 + (i.index || 0), ". ");
      }
      return "- ";
    }, o = Qr(t, e, a, n, { alignNestedToPrefix: (n == null ? void 0 : n.parentType) === "orderedList" });
    if (!Jc(t) || !Yc(n)) return o;
    const r = a(n);
    return `${r}${Xc}${o.slice(r.length)}`;
  },
  addExtensions() {
    return [Ci(this.name, [this.options.bulletListTypeName, this.options.orderedListTypeName])];
  },
  addKeyboardShortcuts() {
    return {
      Enter: () => this.editor.commands.splitListItem(this.name),
      Tab: () => this.editor.commands.sinkListItem(this.name),
      "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
    };
  }
}), Uo = (t, e) => {
  const { $from: n } = e.selection, a = Us(t, e.schema);
  let o = null, r = n.depth, i = n.pos, s = null;
  for (; r > 0 && s === null; )
    o = n.node(r), o.type === a ? s = r : (r -= 1, i -= 1);
  return s === null ? null : {
    $pos: e.doc.resolve(i),
    depth: s
  };
}, Ai = (t, e) => {
  const n = Uo(t, e);
  if (!n) return !1;
  const [, a] = js(e, t, n.$pos.pos + 4);
  return a;
}, $c = (t, e, n) => {
  const { $anchor: a } = t.selection, o = Math.max(0, a.pos - 2), r = t.doc.resolve(o).node();
  return !(!r || !n.includes(r.type.name));
}, mr = (t, e, n) => {
  if (t.commands.undoInputRule()) return !0;
  if (t.state.selection.from !== t.state.selection.to) return !1;
  if (!ta(t.state, e) && $c(t.state, e, n)) {
    const { $anchor: r } = t.state.selection, i = t.state.doc.resolve(r.before() - 1), s = [];
    i.node().descendants((d, h) => {
      d.type.name === e && s.push({
        node: d,
        pos: h
      });
    });
    const l = s.at(-1);
    if (!l) return !1;
    const u = t.state.doc.resolve(i.start() + l.pos + 1);
    return t.chain().command(({ tr: d }) => {
      const h = u.end();
      return d.delete(r.before(), r.after()).insert(h, r.parent), d.setSelection(we.create(d.doc, h + 1)), !0;
    }).command(({ state: d, dispatch: h }) => (Os(d, h), !0)).run();
  }
  if (!ta(t.state, e) || !zs(t.state)) return !1;
  const { $from: a } = t.state.selection, o = a.depth - 1;
  return a.node(o).type !== t.schema.nodes[e] || a.index(o) !== 0 ? !1 : t.chain().liftListItem(e).run();
}, eu = (t, e) => {
  const n = Ai(t, e), a = Uo(t, e);
  return !a || !n ? !1 : n > a.depth;
}, tu = (t, e) => {
  const n = Ai(t, e), a = Uo(t, e);
  return !a || !n ? !1 : n < a.depth;
}, fr = (t, e) => !ta(t.state, e) || !Ws(t.state, e) || !t.state.selection.empty ? !1 : eu(e, t.state) ? t.chain().focus(t.state.selection.from + 4).lift(e).joinBackward().run() : tu(e, t.state) ? t.commands.command(({ state: n, dispatch: a }) => qs(n, a)) : t.commands.joinItemForward(), nu = (t, e, n) => {
  const { state: a } = t, { selection: o } = a;
  if (!o.empty) return !1;
  const { $from: r } = o;
  if (r.parentOffset !== 0 || !r.parent.isTextblock || ta(a, e)) return !1;
  const i = Ds(r);
  if (!i || !n.includes(i.type.name)) return !1;
  const s = i.lastChild;
  if (!s || s.type.name !== e) return !1;
  const l = r.parent;
  if (!s.canReplace(s.childCount, s.childCount, Je.from(l))) return !1;
  const u = r.before(), d = r.after(), h = u - 2;
  return t.commands.command(({ tr: p, dispatch: m }) => (m && (p.delete(u, d).insert(h, Je.from(l)), p.setSelection(we.create(p.doc, h + 1)), p.scrollIntoView()), !0));
}, Ti = Xe.create({
  name: "listKeymap",
  addOptions() {
    return { listTypes: [{
      itemName: "listItem",
      wrapperNames: ["bulletList", "orderedList"]
    }, {
      itemName: "taskItem",
      wrapperNames: ["taskList"]
    }] };
  },
  addKeyboardShortcuts() {
    return {
      Delete: ({ editor: t }) => {
        let e = !1;
        return this.options.listTypes.forEach(({ itemName: n }) => {
          t.state.schema.nodes[n] !== void 0 && fr(t, n) && (e = !0);
        }), e;
      },
      "Mod-Delete": ({ editor: t }) => {
        let e = !1;
        return this.options.listTypes.forEach(({ itemName: n }) => {
          t.state.schema.nodes[n] !== void 0 && fr(t, n) && (e = !0);
        }), e;
      },
      Backspace: ({ editor: t }) => {
        let e = !1;
        return this.options.listTypes.forEach(({ itemName: n, wrapperNames: a }) => {
          t.state.schema.nodes[n] !== void 0 && mr(t, n, a) && (e = !0);
        }), e;
      },
      "Mod-Backspace": ({ editor: t }) => {
        let e = !1;
        return this.options.listTypes.forEach(({ itemName: n, wrapperNames: a }) => {
          t.state.schema.nodes[n] !== void 0 && mr(t, n, a) && (e = !0);
        }), e;
      },
      Tab: ({ editor: t }) => {
        for (const { itemName: e, wrapperNames: n } of this.options.listTypes)
          if (t.state.schema.nodes[e] !== void 0 && nu(t, e, n))
            return !0;
        return !1;
      }
    };
  }
}), Fa = new RegExp(`^(\\s*)(${Si})([.)])\\s+(.*)$`), au = /^\s/, an = {
  heading: /^#{1,6}(?:\s|$)/,
  bulletItem: /^[-+*]\s+/,
  codeFence: /^(?:```|~~~)/,
  blockMath: /^\$\$/,
  thematicBreak: /^(?:(?:-[ \t]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})$/
};
function ou(t) {
  return Fa.test(t.trimStart());
}
function ru(t) {
  const e = t.trimStart();
  return an.bulletItem.test(e) || ou(e) || an.heading.test(e) || an.thematicBreak.test(e) && !e.startsWith("-") || /^>\s?/.test(e) || an.codeFence.test(e) || an.blockMath.test(e);
}
function iu(t) {
  return Object.values(an).some((e) => e.test(t));
}
function su(t) {
  const e = [], n = [];
  let a = !1;
  return t.forEach((o) => {
    if (a) {
      n.push(o);
      return;
    }
    if (o.trim() === "") {
      a = !0, n.push(o);
      return;
    }
    if (e.length > 0 && ru(o)) {
      a = !0, n.push(o);
      return;
    }
    e.push(o);
  }), {
    paragraphLines: e,
    blockLines: n
  };
}
function gr(t) {
  const e = [];
  let n = 0, a = 0;
  for (; n < t.length; ) {
    const o = t[n], r = o.match(Fa);
    if (!r) break;
    const [, i, s, l, u] = r, d = i.length, h = parseInt(s, 10), p = isNaN(h) ? Wa(s) : void 0, m = isNaN(h) ? qo(s) : h, f = [u];
    let g = n + 1;
    const b = [o];
    let w = !1;
    for (; g < t.length; ) {
      const y = t[g];
      if (y.match(Fa)) break;
      if (y.trim() === "")
        b.push(y), f.push(""), w = !0, g += 1;
      else if (y.match(au)) {
        const B = y.length - y.trimStart().length, _ = d + s.length + 1;
        b.push(y), f.push(y.slice(Math.min(B, _))), g += 1;
      } else {
        if (w || iu(y)) break;
        b.push(y), f.push(y), g += 1;
      }
    }
    e.push({
      indent: d,
      number: m,
      type: p,
      content: f.join(`
`).trim(),
      contentLines: f,
      raw: b.join(`
`)
    }), a = g, n = g;
  }
  return [e, a];
}
const lu = new RegExp(`^(${Si})([.)])\\s+(.+)$`);
function cu(t) {
  const e = t.split(`
`).filter((a) => a.trim().length > 0);
  if (e.length === 0) return null;
  const n = [];
  for (const a of e) {
    const o = a.trim().match(lu);
    if (!o) return null;
    n.push({
      marker: o[1],
      content: o[3]
    });
  }
  return jc(n.map((a) => a.marker)) ? {
    type: "orderedList",
    attrs: Gc(n[0].marker),
    content: n.map((a) => ({
      type: "listItem",
      content: [{
        type: "paragraph",
        content: [{
          type: "text",
          text: a.content
        }]
      }]
    }))
  } : null;
}
function Li(t, e, n) {
  const a = [];
  let o = 0;
  for (; o < t.length; ) {
    const r = t[o];
    if (r.indent === e) {
      const { paragraphLines: i, blockLines: s } = su(r.contentLines), l = i.join(`
`).trim(), u = [];
      l && u.push({
        type: "paragraph",
        raw: l,
        tokens: n.inlineTokens(l)
      });
      const d = s.join(`
`).trim();
      if (d) {
        const m = n.blockTokens(d);
        u.push(...m);
      }
      let h = o + 1;
      const p = [];
      for (; h < t.length && t[h].indent > e; )
        p.push(t[h]), h += 1;
      if (p.length > 0) {
        const m = Li(p, Math.min(...p.map((f) => f.indent)), n);
        u.push({
          type: "list",
          ordered: !0,
          start: p[0].number,
          typeMarker: p[0].type,
          items: m,
          raw: p.map((f) => f.raw).join(`
`)
        });
      }
      a.push({
        type: "list_item",
        raw: r.raw,
        tokens: u
      }), o = h;
    } else o += 1;
  }
  return a;
}
function uu(t, e) {
  return t.map((n) => {
    if (n.type !== "list_item") return e.parseChildren([n])[0];
    const a = [];
    return n.tokens && n.tokens.length > 0 && n.tokens.forEach((o) => {
      if (o.type === "paragraph" || o.type === "list" || o.type === "blockquote" || o.type === "code") a.push(...e.parseChildren([o]));
      else if (o.type === "text" && o.tokens) {
        const r = e.parseChildren([o]);
        a.push({
          type: "paragraph",
          content: r
        });
      } else {
        const r = e.parseChildren([o]);
        r.length > 0 && a.push(...r);
      }
    }), {
      type: "listItem",
      content: a
    };
  });
}
const du = 64;
function br(t, e) {
  const n = [];
  let a = 0;
  for (; n.length < e; ) {
    const o = t.indexOf(`
`, a);
    if (o === -1)
      return n.push(t.slice(a)), n;
    n.push(t.slice(a, o)), a = o + 1;
  }
  return n;
}
function hu(t) {
  const e = t.indexOf(`
`), n = e === -1 ? t : t.slice(0, e);
  if (!Fa.test(n)) return [
    [],
    0,
    []
  ];
  let a = du, o = br(t, a), r = gr(o);
  for (; r[1] === o.length && o.length === a; )
    a *= 2, o = br(t, a), r = gr(o);
  return [
    r[0],
    r[1],
    o
  ];
}
const pu = "listItem", yr = "textStyle", wr = /^(\d+)\.\s$/;
function kr(t) {
  const e = t.match(/list-style-type\s*:\s*([^;]+)/i);
  if (!e) return null;
  switch (e[1].trim().toLowerCase()) {
    case "upper-roman":
      return "I";
    case "lower-roman":
      return "i";
    case "upper-alpha":
    case "upper-latin":
      return "A";
    case "lower-alpha":
    case "lower-latin":
      return "a";
    default:
      return null;
  }
}
const Ei = Ae.create({
  name: "orderedList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  addAttributes() {
    return {
      start: {
        default: 1,
        parseHTML: (t) => t.hasAttribute("start") ? parseInt(t.getAttribute("start") || "", 10) : 1
      },
      type: {
        default: null,
        parseHTML: (t) => {
          const e = t.getAttribute("type");
          if (e) return e;
          const n = t.getAttribute("style");
          if (n) {
            const o = kr(n);
            if (o) return o;
          }
          const a = t.querySelector("li");
          if (a) {
            const o = a.getAttribute("style");
            if (o) {
              const r = kr(o);
              if (r) return r;
            }
          }
          return null;
        }
      }
    };
  },
  parseHTML() {
    return [{ tag: "ol" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    const { start: e, type: n, ...a } = t, o = Be(this.options.HTMLAttributes, a);
    return e !== 1 && (o.start = e), n && n !== "1" && (o.type = n), [
      "ol",
      o,
      0
    ];
  },
  markdownTokenName: "list",
  parseMarkdown: (t, e) => {
    if (t.type !== "list" || !t.ordered) return [];
    const n = t.start || 1, a = t.typeMarker, o = t.items ? uu(t.items, e) : [], r = {};
    return n !== 1 && (r.start = n), a && (r.type = a), Object.keys(r).length > 0 ? {
      type: "orderedList",
      attrs: r,
      content: o
    } : {
      type: "orderedList",
      content: o
    };
  },
  renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "",
  markdownTokenizer: {
    name: "orderedList",
    level: "block",
    start: () => -1,
    tokenize: (t, e, n) => {
      var a, o;
      const [r, i, s] = hu(t);
      if (r.length === 0) return;
      const l = Li(r, r[0].indent, n);
      if (l.length !== 0)
        return {
          type: "list",
          ordered: !0,
          start: ((a = r[0]) === null || a === void 0 ? void 0 : a.number) || 1,
          typeMarker: (o = r[0]) === null || o === void 0 ? void 0 : o.type,
          items: l,
          raw: s.slice(0, i).join(`
`)
        };
    }
  },
  markdownOptions: { indentsContent: !0 },
  addCommands() {
    return { toggleOrderedList: () => ({ commands: t, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(pu, this.editor.getAttributes(yr)).run() : t.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-7": () => this.editor.commands.toggleOrderedList() };
  },
  addProseMirrorPlugins() {
    return [new je({ props: { handlePaste: (t, e) => {
      var n, a;
      const o = (n = e.clipboardData) === null || n === void 0 ? void 0 : n.getData("text/html");
      if (o != null && o.trim()) return !1;
      const r = (a = e.clipboardData) === null || a === void 0 ? void 0 : a.getData("text/plain");
      if (!r) return !1;
      const i = cu(r);
      if (!i) return !1;
      try {
        const s = t.state.schema.nodeFromJSON(i), l = t.state.tr.replaceSelectionWith(s);
        return t.dispatch(l), !0;
      } catch {
        return !1;
      }
    } } })];
  },
  addInputRules() {
    const t = (n, a) => (!a.attrs.type || a.attrs.type === "1") && a.childCount + a.attrs.start === +n[1];
    let e = cn({
      find: wr,
      type: this.type,
      getAttributes: (n) => ({ start: +n[1] }),
      joinPredicate: t
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (e = cn({
      find: wr,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: (n) => ({
        start: +n[1],
        ...this.editor.getAttributes(yr)
      }),
      joinPredicate: t,
      editor: this.editor
    })), [e];
  }
}), mu = /^\s*(\[([( |x])?\])\s$/, fu = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0", gu = (t, e, n) => {
  var a;
  return (n == null || (a = n.checkboxLabel) === null || a === void 0 ? void 0 : a.call(n, t, e)) || `Task item checkbox for ${t.textContent || "empty task item"}`;
}, Fi = Ae.create({
  name: "taskItem",
  addOptions() {
    return {
      nested: !1,
      HTMLAttributes: {},
      taskListTypeName: "taskList",
      a11y: void 0
    };
  },
  content() {
    return this.options.nested ? "paragraph block*" : "paragraph+";
  },
  defining: !0,
  addAttributes() {
    return { checked: {
      default: !1,
      keepOnSplit: !1,
      parseHTML: (t) => {
        const e = t.getAttribute("data-checked");
        return e === "" || e === "true";
      },
      renderHTML: (t) => ({ "data-checked": t.checked })
    } };
  },
  parseHTML() {
    return [{
      tag: `li[data-type="${this.name}"]`,
      priority: 51,
      contentElement: (t) => {
        var e;
        return (e = t.querySelector("div")) !== null && e !== void 0 ? e : t;
      }
    }];
  },
  renderHTML({ node: t, HTMLAttributes: e }) {
    return [
      "li",
      Be(this.options.HTMLAttributes, e, { "data-type": this.name }),
      [
        "label",
        ["input", {
          type: "checkbox",
          checked: t.attrs.checked ? "checked" : null
        }],
        ["span"]
      ],
      ["div", 0]
    ];
  },
  parseMarkdown: (t, e) => {
    const n = [];
    if (t.tokens && t.tokens.length > 0 ? n.push(e.createNode("paragraph", {}, e.parseInline(t.tokens))) : t.text ? n.push(e.createNode("paragraph", {}, [e.createNode("text", { text: t.text })])) : n.push(e.createNode("paragraph", {}, [])), t.nestedTokens && t.nestedTokens.length > 0) {
      const a = e.parseChildren(t.nestedTokens);
      n.push(...a);
    }
    return e.createNode("taskItem", { checked: t.checked || !1 }, n);
  },
  renderMarkdown: (t, e) => {
    var n;
    const a = `- [${!((n = t.attrs) === null || n === void 0) && n.checked ? "x" : " "}] `;
    return Qr(t, e, a, void 0, { indentMainContent: !0 });
  },
  addExtensions() {
    return this.options.nested ? [Ci(this.name, [this.options.taskListTypeName])] : [];
  },
  addKeyboardShortcuts() {
    const t = {
      Enter: () => this.editor.commands.splitListItem(this.name),
      "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
    };
    return this.options.nested ? {
      ...t,
      Tab: () => this.editor.commands.sinkListItem(this.name)
    } : t;
  },
  addNodeView() {
    return ({ node: t, HTMLAttributes: e, getPos: n, editor: a }) => {
      const o = document.createElement("li"), r = document.createElement("label"), i = document.createElement("span"), s = document.createElement("input"), l = document.createElement("div");
      i.style.cssText = fu;
      const u = (h) => {
        const p = gu(h, h.attrs.checked, this.options.a11y);
        s.setAttribute("aria-label", p), i.textContent = p;
      };
      u(t), r.contentEditable = "false", s.type = "checkbox", s.addEventListener("mousedown", (h) => h.preventDefault()), s.addEventListener("change", (h) => {
        if (!a.isEditable && !this.options.onReadOnlyChecked) {
          s.checked = !s.checked;
          return;
        }
        const { checked: p } = h.target;
        a.isEditable && typeof n == "function" && a.chain().focus(void 0, { scrollIntoView: !1 }).command(({ tr: m }) => {
          const f = n();
          if (typeof f != "number") return !1;
          const g = m.doc.nodeAt(f);
          return m.setNodeMarkup(f, void 0, {
            ...g == null ? void 0 : g.attrs,
            checked: p
          }), !0;
        }).run(), !a.isEditable && this.options.onReadOnlyChecked && (this.options.onReadOnlyChecked(t, p) || (s.checked = !s.checked));
      }), Object.entries(this.options.HTMLAttributes).forEach(([h, p]) => {
        o.setAttribute(h, p);
      }), o.dataset.checked = t.attrs.checked, s.checked = t.attrs.checked, r.append(s, i), o.append(r, l), Object.entries(e).forEach(([h, p]) => {
        o.setAttribute(h, p);
      });
      let d = new Set(Object.keys(e));
      return {
        dom: o,
        contentDOM: l,
        update: (h) => {
          if (h.type !== this.type) return !1;
          o.dataset.checked = h.attrs.checked, s.checked = h.attrs.checked, u(h);
          const p = a.extensionManager.attributes, m = Ns(h, p), f = new Set(Object.keys(m)), g = this.options.HTMLAttributes;
          return d.forEach((b) => {
            f.has(b) || (b in g ? o.setAttribute(b, g[b]) : o.removeAttribute(b));
          }), Object.entries(m).forEach(([b, w]) => {
            w == null ? b in g ? o.setAttribute(b, g[b]) : o.removeAttribute(b) : o.setAttribute(b, w);
          }), d = f, !0;
        }
      };
    };
  },
  addInputRules() {
    return [cn({
      find: mu,
      type: this.type,
      getAttributes: (t) => ({ checked: t[t.length - 1] === "x" })
    })];
  }
}), Bi = Ae.create({
  name: "taskList",
  addOptions() {
    return {
      itemTypeName: "taskItem",
      HTMLAttributes: {}
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  parseHTML() {
    return [{
      tag: `ul[data-type="${this.name}"]`,
      priority: 51
    }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return [
      "ul",
      Be(this.options.HTMLAttributes, t, { "data-type": this.name }),
      0
    ];
  },
  parseMarkdown: (t, e) => e.createNode("taskList", {}, e.parseChildren(t.items || [])),
  renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "",
  markdownTokenizer: {
    name: "taskList",
    level: "block",
    start(t) {
      var e;
      const n = (e = t.match(/^\s*[-+*]\s+\[([ xX])\]\s+/)) === null || e === void 0 ? void 0 : e.index;
      return n !== void 0 ? n : -1;
    },
    tokenize(t, e, n) {
      const a = (r) => {
        const i = nr(r, {
          itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
          extractItemData: (s) => ({
            indentLevel: s[1].length,
            mainContent: s[4],
            checked: s[3].toLowerCase() === "x"
          }),
          createToken: (s, l) => ({
            type: "taskItem",
            raw: "",
            mainContent: s.mainContent,
            indentLevel: s.indentLevel,
            checked: s.checked,
            text: s.mainContent,
            tokens: n.inlineTokens(s.mainContent),
            nestedTokens: l
          }),
          customNestedParser: a
        }, n);
        if (i) {
          const s = {
            type: "taskList",
            raw: i.raw,
            items: i.items
          }, l = r.slice(i.raw.length);
          return l.trim() ? [s, ...n.blockTokens(l)] : [s];
        }
        return n.blockTokens(r);
      }, o = nr(t, {
        itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
        extractItemData: (r) => ({
          indentLevel: r[1].length,
          mainContent: r[4],
          checked: r[3].toLowerCase() === "x"
        }),
        createToken: (r, i) => ({
          type: "taskItem",
          raw: "",
          mainContent: r.mainContent,
          indentLevel: r.indentLevel,
          checked: r.checked,
          text: r.mainContent,
          tokens: n.inlineTokens(r.mainContent),
          nestedTokens: i
        }),
        customNestedParser: a
      }, n);
      if (o)
        return {
          type: "taskList",
          raw: o.raw,
          items: o.items
        };
    }
  },
  markdownOptions: { indentsContent: !0 },
  addCommands() {
    return { toggleTaskList: () => ({ commands: t }) => t.toggleList(this.name, this.options.itemTypeName) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-9": () => this.editor.commands.toggleTaskList() };
  }
});
Xe.create({
  name: "listKit",
  addExtensions() {
    const t = [];
    return this.options.bulletList !== !1 && t.push(_i.configure(this.options.bulletList)), this.options.listItem !== !1 && t.push(jo.configure(this.options.listItem)), this.options.listKeymap !== !1 && t.push(Ti.configure(this.options.listKeymap)), this.options.orderedList !== !1 && t.push(Ei.configure(this.options.orderedList)), this.options.taskItem !== !1 && t.push(Fi.configure(this.options.taskItem)), this.options.taskList !== !1 && t.push(Bi.configure(this.options.taskList)), t;
  }
});
const On = "&nbsp;", Qa = " ", bu = Ae.create({
  name: "paragraph",
  priority: 1e3,
  addOptions() {
    return { HTMLAttributes: {} };
  },
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return [
      "p",
      Be(this.options.HTMLAttributes, t),
      0
    ];
  },
  parseMarkdown: (t, e) => {
    const n = t.tokens || [];
    if (n.length === 1 && n[0].type === "image") return e.parseChildren([n[0]]);
    const a = e.parseInline(n);
    return n.length === 1 && n[0].type === "text" && (n[0].raw === On || n[0].text === On || n[0].raw === Qa || n[0].text === Qa) && a.length === 1 && a[0].type === "text" && (a[0].text === On || a[0].text === Qa) ? e.createNode("paragraph", void 0, []) : e.createNode("paragraph", void 0, a);
  },
  renderMarkdown: (t, e, n) => {
    if (!t) return "";
    const a = Array.isArray(t.content) ? t.content : [];
    if (a.length === 0) {
      var o, r;
      const i = Array.isArray(n == null || (o = n.previousNode) === null || o === void 0 ? void 0 : o.content) ? n.previousNode.content : [];
      return (n == null || (r = n.previousNode) === null || r === void 0 ? void 0 : r.type) === "paragraph" && i.length === 0 ? On : "";
    }
    return e.renderChildren(a);
  },
  addCommands() {
    return { setParagraph: () => ({ commands: t }) => t.setNode(this.name) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Alt-0": () => this.editor.commands.setParagraph() };
  }
}), yu = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, wu = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, ku = It.create({
  name: "strike",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "s" },
      { tag: "del" },
      { tag: "strike" },
      {
        style: "text-decoration",
        consuming: !1,
        getAttrs: (t) => t.includes("line-through") ? {} : !1
      }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return [
      "s",
      Be(this.options.HTMLAttributes, t),
      0
    ];
  },
  markdownTokenName: "del",
  parseMarkdown: (t, e) => e.applyMark("strike", e.parseInline(t.tokens || [])),
  renderMarkdown: (t, e) => `~~${e.renderChildren(t)}~~`,
  addCommands() {
    return {
      setStrike: () => ({ commands: t }) => t.setMark(this.name),
      toggleStrike: () => ({ commands: t }) => t.toggleMark(this.name),
      unsetStrike: () => ({ commands: t }) => t.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-s": () => this.editor.commands.toggleStrike() };
  },
  addInputRules() {
    return [Yt({
      find: yu,
      type: this.type
    })];
  },
  addPasteRules() {
    return [jt({
      find: wu,
      type: this.type
    })];
  }
}), vu = Ae.create({
  name: "text",
  group: "inline",
  parseMarkdown: (t) => ({
    type: "text",
    text: t.text || ""
  }),
  renderMarkdown: (t) => t.text || ""
}), _u = It.create({
  name: "underline",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [{ tag: "u" }, {
      style: "text-decoration",
      consuming: !1,
      getAttrs: (t) => t.includes("underline") ? {} : !1
    }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return [
      "u",
      Be(this.options.HTMLAttributes, t),
      0
    ];
  },
  parseMarkdown(t, e) {
    return e.applyMark(this.name || "underline", e.parseInline(t.tokens || []));
  },
  renderMarkdown(t, e) {
    return `<u>${e.renderChildren(t)}</u>`;
  },
  markdownTokenizer: {
    name: "underline",
    level: "inline",
    start(t) {
      return t.toLowerCase().indexOf("<u>");
    },
    tokenize(t, e, n) {
      if (!/^<u>/i.test(t)) return;
      const a = /\\[\s\S]|`+|<\/u>/gi;
      a.lastIndex = 3;
      let o = a.exec(t);
      for (; o; ) {
        if (o[0].startsWith("`")) {
          const r = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/.exec(t.slice(o.index));
          r && (a.lastIndex = o.index + r[0].length);
        } else if (!o[0].startsWith("\\")) {
          const r = t.slice(3, o.index);
          return r ? {
            type: "underline",
            raw: t.slice(0, a.lastIndex),
            text: r,
            tokens: n.inlineTokens(r)
          } : void 0;
        }
        o = a.exec(t);
      }
    }
  },
  addCommands() {
    return {
      setUnderline: () => ({ commands: t }) => t.setMark(this.name),
      toggleUnderline: () => ({ commands: t }) => t.toggleMark(this.name),
      unsetUnderline: () => ({ commands: t }) => t.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-u": () => this.editor.commands.toggleUnderline(),
      "Mod-U": () => this.editor.commands.toggleUnderline()
    };
  }
}), Cu = Xe.create({
  name: "starterKit",
  addExtensions() {
    const t = [];
    if (this.options.bold !== !1 && t.push(Ol.configure(this.options.bold)), this.options.blockquote !== !1 && t.push(Pl.configure(this.options.blockquote)), this.options.bulletList !== !1 && t.push(_i.configure(this.options.bulletList)), this.options.code !== !1 && t.push(jl.configure(this.options.code)), this.options.codeBlock !== !1 && t.push(Kl.configure(this.options.codeBlock)), this.options.document !== !1 && t.push(Vl.configure(this.options.document)), this.options.dropcursor !== !1 && t.push(pl.configure(this.options.dropcursor)), this.options.gapcursor !== !1 && t.push(ml.configure(this.options.gapcursor)), this.options.hardBreak !== !1 && t.push(Jl.configure(this.options.hardBreak)), this.options.heading !== !1 && t.push(Xl.configure(this.options.heading)), this.options.undoRedo !== !1 && t.push(Ll.configure(this.options.undoRedo)), this.options.horizontalRule !== !1 && t.push(Yl.configure(this.options.horizontalRule)), this.options.italic !== !1 && t.push(tc.configure(this.options.italic)), this.options.listItem !== !1 && t.push(jo.configure(this.options.listItem)), this.options.listKeymap !== !1) {
      var e;
      t.push(Ti.configure((e = this.options) === null || e === void 0 ? void 0 : e.listKeymap));
    }
    if (this.options.link !== !1) {
      var n;
      t.push(Hc.configure((n = this.options) === null || n === void 0 ? void 0 : n.link));
    }
    if (this.options.orderedList !== !1 && t.push(Ei.configure(this.options.orderedList)), this.options.paragraph !== !1 && t.push(bu.configure(this.options.paragraph)), this.options.strike !== !1 && t.push(ku.configure(this.options.strike)), this.options.text !== !1 && t.push(vu.configure(this.options.text)), this.options.underline !== !1) {
      var a;
      t.push(_u.configure((a = this.options) === null || a === void 0 ? void 0 : a.underline));
    }
    if (this.options.trailingNode !== !1) {
      var o;
      t.push(Tl.configure((o = this.options) === null || o === void 0 ? void 0 : o.trailingNode));
    }
    return t;
  }
});
var xu = Cu;
let go, bo;
if (typeof WeakMap < "u") {
  let t = /* @__PURE__ */ new WeakMap();
  go = (e) => t.get(e), bo = (e, n) => (t.set(e, n), n);
} else {
  const t = [];
  let n = 0;
  go = (a) => {
    for (let o = 0; o < t.length; o += 2) if (t[o] == a) return t[o + 1];
  }, bo = (a, o) => (n == 10 && (n = 0), t[n++] = a, t[n++] = o);
}
var xe = class {
  constructor(t, e, n, a) {
    this.width = t, this.height = e, this.map = n, this.problems = a;
  }
  findCell(t) {
    for (let e = 0; e < this.map.length; e++) {
      const n = this.map[e];
      if (n != t) continue;
      const a = e % this.width, o = e / this.width | 0;
      let r = a + 1, i = o + 1;
      for (let s = 1; r < this.width && this.map[e + s] == n; s++) r++;
      for (let s = 1; i < this.height && this.map[e + this.width * s] == n; s++) i++;
      return {
        left: a,
        top: o,
        right: r,
        bottom: i
      };
    }
    throw new RangeError(`No cell with offset ${t} found`);
  }
  colCount(t) {
    for (let e = 0; e < this.map.length; e++) if (this.map[e] == t) return e % this.width;
    throw new RangeError(`No cell with offset ${t} found`);
  }
  nextCell(t, e, n) {
    const { left: a, right: o, top: r, bottom: i } = this.findCell(t);
    return e == "horiz" ? (n < 0 ? a == 0 : o == this.width) ? null : this.map[r * this.width + (n < 0 ? a - 1 : o)] : (n < 0 ? r == 0 : i == this.height) ? null : this.map[a + this.width * (n < 0 ? r - 1 : i)];
  }
  rectBetween(t, e) {
    const { left: n, right: a, top: o, bottom: r } = this.findCell(t), { left: i, right: s, top: l, bottom: u } = this.findCell(e);
    return {
      left: Math.min(n, i),
      top: Math.min(o, l),
      right: Math.max(a, s),
      bottom: Math.max(r, u)
    };
  }
  cellsInRect(t) {
    const e = [], n = {};
    for (let a = t.top; a < t.bottom; a++) for (let o = t.left; o < t.right; o++) {
      const r = a * this.width + o, i = this.map[r];
      n[i] || (n[i] = !0, !(o == t.left && o && this.map[r - 1] == i || a == t.top && a && this.map[r - this.width] == i) && e.push(i));
    }
    return e;
  }
  positionAt(t, e, n) {
    for (let a = 0, o = 0; ; a++) {
      const r = o + n.child(a).nodeSize;
      if (a == t) {
        let i = e + t * this.width;
        const s = (t + 1) * this.width;
        for (; i < s && this.map[i] < o; ) i++;
        return i == s ? r - 1 : this.map[i];
      }
      o = r;
    }
  }
  static get(t) {
    return go(t) || bo(t, Su(t));
  }
};
function Su(t) {
  if (t.type.spec.tableRole != "table") throw new RangeError("Not a table node: " + t.type.name);
  const e = Mu(t), n = t.childCount, a = [];
  let o = 0, r = null;
  const i = [];
  for (let u = 0, d = e * n; u < d; u++) a[u] = 0;
  for (let u = 0, d = 0; u < n; u++) {
    const h = t.child(u);
    d++;
    for (let f = 0; ; f++) {
      for (; o < a.length && a[o] != 0; ) o++;
      if (f == h.childCount) break;
      const g = h.child(f), { colspan: b, rowspan: w, colwidth: y } = g.attrs;
      for (let B = 0; B < w; B++) {
        if (B + u >= n) {
          (r || (r = [])).push({
            type: "overlong_rowspan",
            pos: d,
            n: w - B
          });
          break;
        }
        const _ = o + B * e;
        for (let L = 0; L < b; L++) {
          a[_ + L] == 0 ? a[_ + L] = d : (r || (r = [])).push({
            type: "collision",
            row: u,
            pos: d,
            n: b - L
          });
          const te = y && y[L];
          if (te) {
            const X = (_ + L) % e * 2, j = i[X];
            j == null || j != te && i[X + 1] == 1 ? (i[X] = te, i[X + 1] = 1) : j == te && i[X + 1]++;
          }
        }
      }
      o += b, d += g.nodeSize;
    }
    const p = (u + 1) * e;
    let m = 0;
    for (; o < p; ) a[o++] == 0 && m++;
    m && (r || (r = [])).push({
      type: "missing",
      row: u,
      n: m
    }), d++;
  }
  (e === 0 || n === 0) && (r || (r = [])).push({ type: "zero_sized" });
  const s = new xe(e, n, a, r);
  let l = !1;
  for (let u = 0; !l && u < i.length; u += 2) i[u] != null && i[u + 1] < n && (l = !0);
  return l && Au(s, i, t), s;
}
function Mu(t) {
  let e = -1, n = !1;
  for (let a = 0; a < t.childCount; a++) {
    const o = t.child(a);
    let r = 0;
    if (n) for (let i = 0; i < a; i++) {
      const s = t.child(i);
      for (let l = 0; l < s.childCount; l++) {
        const u = s.child(l);
        i + u.attrs.rowspan > a && (r += u.attrs.colspan);
      }
    }
    for (let i = 0; i < o.childCount; i++) {
      const s = o.child(i);
      r += s.attrs.colspan, s.attrs.rowspan > 1 && (n = !0);
    }
    e == -1 ? e = r : e != r && (e = Math.max(e, r));
  }
  return e;
}
function Au(t, e, n) {
  t.problems || (t.problems = []);
  const a = {};
  for (let o = 0; o < t.map.length; o++) {
    const r = t.map[o];
    if (a[r]) continue;
    a[r] = !0;
    const i = n.nodeAt(r);
    if (!i) throw new RangeError(`No cell with offset ${r} found`);
    let s = null;
    const l = i.attrs;
    for (let u = 0; u < l.colspan; u++) {
      const d = e[(o + u) % t.width * 2];
      d != null && (!l.colwidth || l.colwidth[u] != d) && ((s || (s = Tu(l)))[u] = d);
    }
    s && t.problems.unshift({
      type: "colwidth mismatch",
      pos: r,
      colwidth: s
    });
  }
}
function Tu(t) {
  if (t.colwidth) return t.colwidth.slice();
  const e = [];
  for (let n = 0; n < t.colspan; n++) e.push(0);
  return e;
}
function tt(t) {
  let e = t.cached.tableNodeTypes;
  if (!e) {
    e = t.cached.tableNodeTypes = {};
    for (const n in t.nodes) {
      const a = t.nodes[n], o = a.spec.tableRole;
      o && (e[o] = a);
    }
  }
  return e;
}
const Ot = new dt("selectingCells");
function Qt(t) {
  for (let e = t.depth - 1; e > 0; e--) if (t.node(e).type.spec.tableRole == "row") return t.node(0).resolve(t.before(e + 1));
  return null;
}
function Lu(t) {
  for (let e = t.depth; e > 0; e--) {
    const n = t.node(e).type.spec.tableRole;
    if (n === "cell" || n === "header_cell") return t.node(e);
  }
  return null;
}
function St(t) {
  const e = t.selection.$head;
  for (let n = e.depth; n > 0; n--) if (e.node(n).type.spec.tableRole == "row") return !0;
  return !1;
}
function qa(t) {
  const e = t.selection;
  if ("$anchorCell" in e && e.$anchorCell) return e.$anchorCell.pos > e.$headCell.pos ? e.$anchorCell : e.$headCell;
  if ("node" in e && e.node && e.node.type.spec.tableRole == "cell") return e.$anchor;
  const n = Qt(e.$head) || Eu(e.$head);
  if (n) return n;
  throw new RangeError(`No cell found around position ${e.head}`);
}
function Eu(t) {
  for (let e = t.nodeAfter, n = t.pos; e; e = e.firstChild, n++) {
    const a = e.type.spec.tableRole;
    if (a == "cell" || a == "header_cell") return t.doc.resolve(n);
  }
  for (let e = t.nodeBefore, n = t.pos; e; e = e.lastChild, n--) {
    const a = e.type.spec.tableRole;
    if (a == "cell" || a == "header_cell") return t.doc.resolve(n - e.nodeSize);
  }
}
function yo(t) {
  return t.parent.type.spec.tableRole == "row" && !!t.nodeAfter;
}
function Fu(t) {
  return t.node(0).resolve(t.pos + t.nodeAfter.nodeSize);
}
function Go(t, e) {
  return t.depth == e.depth && t.pos >= e.start(-1) && t.pos <= e.end(-1);
}
function Ri(t, e, n) {
  const a = t.node(-1), o = xe.get(a), r = t.start(-1), i = o.nextCell(t.pos - r, e, n);
  return i == null ? null : t.node(0).resolve(r + i);
}
function Zt(t, e, n = 1) {
  const a = {
    ...t,
    colspan: t.colspan - n
  };
  return a.colwidth && (a.colwidth = a.colwidth.slice(), a.colwidth.splice(e, n), a.colwidth.some((o) => o > 0) || (a.colwidth = null)), a;
}
function Pi(t, e, n = 1) {
  const a = {
    ...t,
    colspan: t.colspan + n
  };
  if (a.colwidth) {
    a.colwidth = a.colwidth.slice();
    for (let o = 0; o < n; o++) a.colwidth.splice(e, 0, 0);
  }
  return a;
}
function Bu(t, e, n) {
  const a = tt(e.type.schema).header_cell;
  for (let o = 0; o < t.height; o++) if (e.nodeAt(t.map[n + o * t.width]).type != a) return !1;
  return !0;
}
var ve = class Rt extends ct {
  constructor(e, n = e) {
    const a = e.node(-1), o = xe.get(a), r = e.start(-1), i = o.rectBetween(e.pos - r, n.pos - r), s = e.node(0), l = o.cellsInRect(i).filter((d) => d != n.pos - r);
    l.unshift(n.pos - r);
    const u = l.map((d) => {
      const h = a.nodeAt(d);
      if (!h) throw new RangeError(`No cell with offset ${d} found`);
      const p = r + d + 1;
      return new Gs(s.resolve(p), s.resolve(p + h.content.size));
    });
    super(u[0].$from, u[0].$to, u), this.$anchorCell = e, this.$headCell = n;
  }
  map(e, n) {
    const a = e.resolve(n.map(this.$anchorCell.pos)), o = e.resolve(n.map(this.$headCell.pos));
    if (yo(a) && yo(o) && Go(a, o)) {
      const r = this.$anchorCell.node(-1) != a.node(-1);
      return r && this.isRowSelection() ? Rt.rowSelection(a, o) : r && this.isColSelection() ? Rt.colSelection(a, o) : new Rt(a, o);
    }
    return we.between(a, o);
  }
  content() {
    const e = this.$anchorCell.node(-1), n = xe.get(e), a = this.$anchorCell.start(-1), o = n.rectBetween(this.$anchorCell.pos - a, this.$headCell.pos - a), r = {}, i = [];
    for (let l = o.top; l < o.bottom; l++) {
      const u = [];
      for (let d = l * n.width + o.left, h = o.left; h < o.right; h++, d++) {
        const p = n.map[d];
        if (r[p]) continue;
        r[p] = !0;
        const m = n.findCell(p);
        let f = e.nodeAt(p);
        if (!f) throw new RangeError(`No cell with offset ${p} found`);
        const g = o.left - m.left, b = m.right - o.right;
        if (g > 0 || b > 0) {
          let w = f.attrs;
          if (g > 0 && (w = Zt(w, 0, g)), b > 0 && (w = Zt(w, w.colspan - b, b)), m.left < o.left) {
            if (f = f.type.createAndFill(w), !f) throw new RangeError(`Could not create cell with attrs ${JSON.stringify(w)}`);
          } else f = f.type.create(w, f.content);
        }
        if (m.top < o.top || m.bottom > o.bottom) {
          const w = {
            ...f.attrs,
            rowspan: Math.min(m.bottom, o.bottom) - Math.max(m.top, o.top)
          };
          m.top < o.top ? f = f.type.createAndFill(w) : f = f.type.create(w, f.content);
        }
        u.push(f);
      }
      i.push(e.child(l).copy(Je.from(u)));
    }
    const s = this.isColSelection() && this.isRowSelection() ? e : i;
    return new xt(Je.from(s), 1, 1);
  }
  replace(e, n = xt.empty) {
    const a = e.steps.length, o = this.ranges;
    for (let i = 0; i < o.length; i++) {
      const { $from: s, $to: l } = o[i], u = e.mapping.slice(a);
      e.replace(u.map(s.pos), u.map(l.pos), i ? xt.empty : n);
    }
    const r = ct.findFrom(e.doc.resolve(e.mapping.slice(a).map(this.to)), -1);
    r && e.setSelection(r);
  }
  replaceWith(e, n) {
    this.replace(e, new xt(Je.from(n), 0, 0));
  }
  forEachCell(e) {
    const n = this.$anchorCell.node(-1), a = xe.get(n), o = this.$anchorCell.start(-1), r = a.cellsInRect(a.rectBetween(this.$anchorCell.pos - o, this.$headCell.pos - o));
    for (let i = 0; i < r.length; i++) e(n.nodeAt(r[i]), o + r[i]);
  }
  isColSelection() {
    const e = this.$anchorCell.index(-1), n = this.$headCell.index(-1);
    if (Math.min(e, n) > 0) return !1;
    const a = e + this.$anchorCell.nodeAfter.attrs.rowspan, o = n + this.$headCell.nodeAfter.attrs.rowspan;
    return Math.max(a, o) == this.$headCell.node(-1).childCount;
  }
  static colSelection(e, n = e) {
    const a = e.node(-1), o = xe.get(a), r = e.start(-1), i = o.findCell(e.pos - r), s = o.findCell(n.pos - r), l = e.node(0);
    return i.top <= s.top ? (i.top > 0 && (e = l.resolve(r + o.map[i.left])), s.bottom < o.height && (n = l.resolve(r + o.map[o.width * (o.height - 1) + s.right - 1]))) : (s.top > 0 && (n = l.resolve(r + o.map[s.left])), i.bottom < o.height && (e = l.resolve(r + o.map[o.width * (o.height - 1) + i.right - 1]))), new Rt(e, n);
  }
  isRowSelection() {
    const e = this.$anchorCell.node(-1), n = xe.get(e), a = this.$anchorCell.start(-1), o = n.colCount(this.$anchorCell.pos - a), r = n.colCount(this.$headCell.pos - a);
    if (Math.min(o, r) > 0) return !1;
    const i = o + this.$anchorCell.nodeAfter.attrs.colspan, s = r + this.$headCell.nodeAfter.attrs.colspan;
    return Math.max(i, s) == n.width;
  }
  eq(e) {
    return e instanceof Rt && e.$anchorCell.pos == this.$anchorCell.pos && e.$headCell.pos == this.$headCell.pos;
  }
  static rowSelection(e, n = e) {
    const a = e.node(-1), o = xe.get(a), r = e.start(-1), i = o.findCell(e.pos - r), s = o.findCell(n.pos - r), l = e.node(0);
    return i.left <= s.left ? (i.left > 0 && (e = l.resolve(r + o.map[i.top * o.width])), s.right < o.width && (n = l.resolve(r + o.map[o.width * (s.top + 1) - 1]))) : (s.left > 0 && (n = l.resolve(r + o.map[s.top * o.width])), i.right < o.width && (e = l.resolve(r + o.map[o.width * (i.top + 1) - 1]))), new Rt(e, n);
  }
  toJSON() {
    return {
      type: "cell",
      anchor: this.$anchorCell.pos,
      head: this.$headCell.pos
    };
  }
  static fromJSON(e, n) {
    return new Rt(e.resolve(n.anchor), e.resolve(n.head));
  }
  static create(e, n, a = n) {
    return new Rt(e.resolve(n), e.resolve(a));
  }
  getBookmark() {
    return new Ru(this.$anchorCell.pos, this.$headCell.pos);
  }
};
ve.prototype.visible = !1;
ct.jsonID("cell", ve);
var Ru = class Hi {
  constructor(e, n) {
    this.anchor = e, this.head = n;
  }
  map(e) {
    return new Hi(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    const n = e.resolve(this.anchor), a = e.resolve(this.head);
    return n.parent.type.spec.tableRole == "row" && a.parent.type.spec.tableRole == "row" && n.index() < n.parent.childCount && a.index() < a.parent.childCount && Go(n, a) ? new ve(n, a) : ct.near(a, 1);
  }
};
function Pu(t) {
  if (!(t.selection instanceof ve)) return null;
  const e = [];
  return t.selection.forEachCell((n, a) => {
    e.push(Ht.node(a, a + n.nodeSize, { class: "selectedCell" }));
  }), ft.create(t.doc, e);
}
function Hu({ $from: t, $to: e }) {
  if (t.pos == e.pos || t.pos < e.pos - 6) return !1;
  let n = t.pos, a = e.pos, o = t.depth;
  for (; o >= 0 && !(t.after(o + 1) < t.end(o)); o--, n++) ;
  for (let r = e.depth; r >= 0 && !(e.before(r + 1) > e.start(r)); r--, a--) ;
  return n == a && /row|table/.test(t.node(o).type.spec.tableRole);
}
function Iu({ $from: t, $to: e }) {
  let n, a;
  for (let o = t.depth; o > 0; o--) {
    const r = t.node(o);
    if (r.type.spec.tableRole === "cell" || r.type.spec.tableRole === "header_cell") {
      n = r;
      break;
    }
  }
  for (let o = e.depth; o > 0; o--) {
    const r = e.node(o);
    if (r.type.spec.tableRole === "cell" || r.type.spec.tableRole === "header_cell") {
      a = r;
      break;
    }
  }
  return n !== a && e.parentOffset === 0;
}
function Nu(t, e, n) {
  const a = (e || t).selection, o = (e || t).doc;
  let r, i;
  if (a instanceof hn && (i = a.node.type.spec.tableRole)) {
    if (i == "cell" || i == "header_cell") r = ve.create(o, a.from);
    else if (i == "row") {
      const s = o.resolve(a.from + 1);
      r = ve.rowSelection(s, s);
    } else if (!n) {
      const s = xe.get(a.node), l = a.from + 1, u = l + s.map[s.width * s.height - 1];
      r = ve.create(o, l + 1, u);
    }
  } else a instanceof we && Hu(a) ? r = we.create(o, a.from) : a instanceof we && Iu(a) && (r = we.create(o, a.$from.start(), a.$from.end()));
  return r && (e || (e = t.tr)).setSelection(r), e;
}
const Du = new dt("fix-tables");
function Ii(t, e, n, a) {
  const o = t.childCount, r = e.childCount;
  e: for (let i = 0, s = 0; i < r; i++) {
    const l = e.child(i);
    for (let u = s, d = Math.min(o, i + 3); u < d; u++) if (t.child(u) == l) {
      s = u + 1, n += l.nodeSize;
      continue e;
    }
    a(l, n), s < o && t.child(s).sameMarkup(l) ? Ii(t.child(s), l, n + 1, a) : l.nodesBetween(0, l.content.size, a, n + 1), n += l.nodeSize;
  }
}
function Ni(t, e) {
  let n;
  const a = (o, r) => {
    o.type.spec.tableRole == "table" && (n = Ou(t, o, r, n));
  };
  return e ? e.doc != t.doc && Ii(e.doc, t.doc, 0, a) : t.doc.descendants(a), n;
}
function Ou(t, e, n, a) {
  const o = xe.get(e);
  if (!o.problems) return a;
  a || (a = t.tr);
  const r = [];
  for (let l = 0; l < o.height; l++) r.push(0);
  for (let l = 0; l < o.problems.length; l++) {
    const u = o.problems[l];
    if (u.type == "collision") {
      const d = e.nodeAt(u.pos);
      if (!d) continue;
      const h = d.attrs;
      for (let p = 0; p < h.rowspan; p++) r[u.row + p] += u.n;
      a.setNodeMarkup(a.mapping.map(n + 1 + u.pos), null, Zt(h, h.colspan - u.n, u.n));
    } else if (u.type == "missing") r[u.row] += u.n;
    else if (u.type == "overlong_rowspan") {
      const d = e.nodeAt(u.pos);
      if (!d) continue;
      a.setNodeMarkup(a.mapping.map(n + 1 + u.pos), null, {
        ...d.attrs,
        rowspan: d.attrs.rowspan - u.n
      });
    } else if (u.type == "colwidth mismatch") {
      const d = e.nodeAt(u.pos);
      if (!d) continue;
      a.setNodeMarkup(a.mapping.map(n + 1 + u.pos), null, {
        ...d.attrs,
        colwidth: u.colwidth
      });
    } else if (u.type == "zero_sized") {
      const d = a.mapping.map(n);
      a.delete(d, d + e.nodeSize);
    }
  }
  let i, s;
  for (let l = 0; l < r.length; l++) r[l] && (i == null && (i = l), s = l);
  for (let l = 0, u = n + 1; l < o.height; l++) {
    const d = e.child(l), h = u + d.nodeSize, p = r[l];
    if (p > 0) {
      let m = "cell";
      d.firstChild && (m = d.firstChild.type.spec.tableRole);
      const f = [];
      for (let b = 0; b < p; b++) {
        const w = tt(t.schema)[m].createAndFill();
        w && f.push(w);
      }
      const g = (l == 0 || i == l - 1) && s == l ? u + 1 : h - 1;
      a.insert(a.mapping.map(g), f);
    }
    u = h;
  }
  return a.setMeta(Du, { fixTables: !0 });
}
function Mt(t) {
  const e = t.selection, n = qa(t), a = n.node(-1), o = n.start(-1), r = xe.get(a);
  return {
    ...e instanceof ve ? r.rectBetween(e.$anchorCell.pos - o, e.$headCell.pos - o) : r.findCell(n.pos - o),
    tableStart: o,
    map: r,
    table: a
  };
}
function Di(t, { map: e, tableStart: n, table: a }, o) {
  let r = o > 0 ? -1 : 0;
  Bu(e, a, o + r) && (r = o == 0 || o == e.width ? null : 0);
  for (let i = 0; i < e.height; i++) {
    const s = i * e.width + o;
    if (o > 0 && o < e.width && e.map[s - 1] == e.map[s]) {
      const l = e.map[s], u = a.nodeAt(l);
      t.setNodeMarkup(t.mapping.map(n + l), null, Pi(u.attrs, o - e.colCount(l))), i += u.attrs.rowspan - 1;
    } else {
      const l = r == null ? tt(a.type.schema).cell : a.nodeAt(e.map[s + r]).type, u = e.positionAt(i, o, a);
      t.insert(t.mapping.map(n + u), l.createAndFill());
    }
  }
  return t;
}
function zu(t, e) {
  if (!St(t)) return !1;
  if (e) {
    const n = Mt(t);
    e(Di(t.tr, n, n.left));
  }
  return !0;
}
function Oi(t, e) {
  if (!St(t)) return !1;
  if (e) {
    const n = Mt(t);
    e(Di(t.tr, n, n.right));
  }
  return !0;
}
function Wu(t, { map: e, table: n, tableStart: a }, o) {
  const r = t.mapping.maps.length;
  for (let i = 0; i < e.height; ) {
    const s = i * e.width + o, l = e.map[s], u = n.nodeAt(l), d = u.attrs;
    if (o > 0 && e.map[s - 1] == l || o < e.width - 1 && e.map[s + 1] == l) t.setNodeMarkup(t.mapping.slice(r).map(a + l), null, Zt(d, o - e.colCount(l)));
    else {
      const h = t.mapping.slice(r).map(a + l);
      t.delete(h, h + u.nodeSize);
    }
    i += d.rowspan;
  }
}
function qu(t, e) {
  if (!St(t)) return !1;
  if (e) {
    const n = Mt(t), a = t.tr;
    if (n.left == 0 && n.right == n.map.width) return !1;
    for (let o = n.right - 1; Wu(a, n, o), o != n.left; o--) {
      const r = n.tableStart ? a.doc.nodeAt(n.tableStart - 1) : a.doc;
      if (!r) throw new RangeError("No table found");
      n.table = r, n.map = xe.get(r);
    }
    e(a);
  }
  return !0;
}
function ju(t, e, n) {
  var a;
  const o = tt(e.type.schema).header_cell;
  for (let r = 0; r < t.width; r++) if (((a = e.nodeAt(t.map[r + n * t.width])) === null || a === void 0 ? void 0 : a.type) != o) return !1;
  return !0;
}
function zi(t, { map: e, tableStart: n, table: a }, o) {
  let r = n;
  for (let u = 0; u < o; u++) r += a.child(u).nodeSize;
  const i = [];
  let s = o > 0 ? -1 : 0;
  ju(e, a, o + s) && (s = o == 0 || o == e.height ? null : 0);
  for (let u = 0, d = e.width * o; u < e.width; u++, d++) if (o > 0 && o < e.height && e.map[d] == e.map[d - e.width]) {
    const h = e.map[d], p = a.nodeAt(h).attrs;
    t.setNodeMarkup(n + h, null, {
      ...p,
      rowspan: p.rowspan + 1
    }), u += p.colspan - 1;
  } else {
    var l;
    const h = s == null ? tt(a.type.schema).cell : (l = a.nodeAt(e.map[d + s * e.width])) === null || l === void 0 ? void 0 : l.type, p = h == null ? void 0 : h.createAndFill();
    p && i.push(p);
  }
  return t.insert(r, tt(a.type.schema).row.create(null, i)), t;
}
function Uu(t, e) {
  if (!St(t)) return !1;
  if (e) {
    const n = Mt(t);
    e(zi(t.tr, n, n.top));
  }
  return !0;
}
function Wi(t, e) {
  if (!St(t)) return !1;
  if (e) {
    const n = Mt(t);
    e(zi(t.tr, n, n.bottom));
  }
  return !0;
}
function Gu(t, { map: e, table: n, tableStart: a }, o) {
  let r = 0;
  for (let u = 0; u < o; u++) r += n.child(u).nodeSize;
  const i = r + n.child(o).nodeSize, s = t.mapping.maps.length;
  t.delete(r + a, i + a);
  const l = /* @__PURE__ */ new Set();
  for (let u = 0, d = o * e.width; u < e.width; u++, d++) {
    const h = e.map[d];
    if (!l.has(h)) {
      if (l.add(h), o > 0 && h == e.map[d - e.width]) {
        const p = n.nodeAt(h).attrs;
        t.setNodeMarkup(t.mapping.slice(s).map(h + a), null, {
          ...p,
          rowspan: p.rowspan - 1
        }), u += p.colspan - 1;
      } else if (o < e.height && h == e.map[d + e.width]) {
        const p = n.nodeAt(h), m = p.attrs, f = p.type.create({
          ...m,
          rowspan: p.attrs.rowspan - 1
        }, p.content), g = e.positionAt(o + 1, u, n);
        t.insert(t.mapping.slice(s).map(a + g), f), u += m.colspan - 1;
      }
    }
  }
}
function Ku(t, e) {
  if (!St(t)) return !1;
  if (e) {
    const n = Mt(t), a = t.tr;
    if (n.top == 0 && n.bottom == n.map.height) return !1;
    for (let o = n.bottom - 1; Gu(a, n, o), o != n.top; o--) {
      const r = n.tableStart ? a.doc.nodeAt(n.tableStart - 1) : a.doc;
      if (!r) throw new RangeError("No table found");
      n.table = r, n.map = xe.get(n.table);
    }
    e(a);
  }
  return !0;
}
function vr(t) {
  const e = t.content;
  return e.childCount == 1 && e.child(0).isTextblock && e.child(0).childCount == 0;
}
function Vu({ width: t, height: e, map: n }, a) {
  let o = a.top * t + a.left, r = o, i = (a.bottom - 1) * t + a.left, s = o + (a.right - a.left - 1);
  for (let l = a.top; l < a.bottom; l++) {
    if (a.left > 0 && n[r] == n[r - 1] || a.right < t && n[s] == n[s + 1]) return !0;
    r += t, s += t;
  }
  for (let l = a.left; l < a.right; l++) {
    if (a.top > 0 && n[o] == n[o - t] || a.bottom < e && n[i] == n[i + t]) return !0;
    o++, i++;
  }
  return !1;
}
function Ba(t, e) {
  const n = t.selection;
  if (!(n instanceof ve) || n.$anchorCell.pos == n.$headCell.pos) return !1;
  const a = Mt(t), { map: o } = a;
  if (Vu(o, a)) return !1;
  if (e) {
    const r = t.tr, i = {};
    let s = Je.empty, l, u;
    for (let d = a.top; d < a.bottom; d++) for (let h = a.left; h < a.right; h++) {
      const p = o.map[d * o.width + h], m = a.table.nodeAt(p);
      if (!(i[p] || !m))
        if (i[p] = !0, l == null)
          l = p, u = m;
        else {
          vr(m) || (s = s.append(m.content));
          const f = r.mapping.map(p + a.tableStart);
          r.delete(f, f + m.nodeSize);
        }
    }
    if (l == null || u == null) return !0;
    if (r.setNodeMarkup(l + a.tableStart, null, {
      ...Pi(u.attrs, u.attrs.colspan, a.right - a.left - u.attrs.colspan),
      rowspan: a.bottom - a.top
    }), s.size > 0) {
      const d = l + 1 + u.content.size, h = vr(u) ? l + 1 : d;
      r.replaceWith(h + a.tableStart, d + a.tableStart, s);
    }
    r.setSelection(new ve(r.doc.resolve(l + a.tableStart))), e(r);
  }
  return !0;
}
function _r(t, e) {
  const n = tt(t.schema);
  return Ju(({ node: a }) => n[a.type.spec.tableRole])(t, e);
}
function Ju(t) {
  return (e, n) => {
    const a = e.selection;
    let o, r;
    if (a instanceof ve) {
      if (a.$anchorCell.pos != a.$headCell.pos) return !1;
      o = a.$anchorCell.nodeAfter, r = a.$anchorCell.pos;
    } else {
      var i;
      if (o = Lu(a.$from), !o) return !1;
      r = (i = Qt(a.$from)) === null || i === void 0 ? void 0 : i.pos;
    }
    if (o == null || r == null || o.attrs.colspan == 1 && o.attrs.rowspan == 1) return !1;
    if (n) {
      let s = o.attrs;
      const l = [], u = s.colwidth;
      s.rowspan > 1 && (s = {
        ...s,
        rowspan: 1
      }), s.colspan > 1 && (s = {
        ...s,
        colspan: 1
      });
      const d = Mt(e), h = e.tr;
      for (let m = 0; m < d.right - d.left; m++) l.push(u ? {
        ...s,
        colwidth: u && u[m] ? [u[m]] : null
      } : s);
      let p;
      for (let m = d.top; m < d.bottom; m++) {
        let f = d.map.positionAt(m, d.left, d.table);
        m == d.top && (f += o.nodeSize);
        for (let g = d.left, b = 0; g < d.right; g++, b++)
          g == d.left && m == d.top || h.insert(p = h.mapping.map(f + d.tableStart, 1), t({
            node: o,
            row: m,
            col: g
          }).createAndFill(l[b]));
      }
      h.setNodeMarkup(r, t({
        node: o,
        row: d.top,
        col: d.left
      }), l[0]), a instanceof ve && h.setSelection(new ve(h.doc.resolve(a.$anchorCell.pos), p ? h.doc.resolve(p) : void 0)), n(h);
    }
    return !0;
  };
}
function Xu(t, e) {
  return function(n, a) {
    if (!St(n)) return !1;
    const o = qa(n);
    if (o.nodeAfter.attrs[t] === e) return !1;
    if (a) {
      const r = n.tr;
      n.selection instanceof ve ? n.selection.forEachCell((i, s) => {
        i.attrs[t] !== e && r.setNodeMarkup(s, null, {
          ...i.attrs,
          [t]: e
        });
      }) : r.setNodeMarkup(o.pos, null, {
        ...o.nodeAfter.attrs,
        [t]: e
      }), a(r);
    }
    return !0;
  };
}
function Yu(t) {
  return function(e, n) {
    if (!St(e)) return !1;
    if (n) {
      const a = tt(e.schema), o = Mt(e), r = e.tr, i = o.map.cellsInRect(t == "column" ? {
        left: o.left,
        top: 0,
        right: o.right,
        bottom: o.map.height
      } : t == "row" ? {
        left: 0,
        top: o.top,
        right: o.map.width,
        bottom: o.bottom
      } : o), s = i.map((l) => o.table.nodeAt(l));
      for (let l = 0; l < i.length; l++) s[l].type == a.header_cell && r.setNodeMarkup(o.tableStart + i[l], a.cell, s[l].attrs);
      if (r.steps.length === 0) for (let l = 0; l < i.length; l++) r.setNodeMarkup(o.tableStart + i[l], a.header_cell, s[l].attrs);
      n(r);
    }
    return !0;
  };
}
function Cr(t, e, n) {
  const a = e.map.cellsInRect({
    left: 0,
    top: 0,
    right: t == "row" ? e.map.width : 1,
    bottom: t == "column" ? e.map.height : 1
  });
  for (let o = 0; o < a.length; o++) {
    const r = e.table.nodeAt(a[o]);
    if (r && r.type !== n.header_cell) return !1;
  }
  return !0;
}
function Tn(t, e) {
  return e = e || { useDeprecatedLogic: !1 }, e.useDeprecatedLogic ? Yu(t) : function(n, a) {
    if (!St(n)) return !1;
    if (a) {
      const o = tt(n.schema), r = Mt(n), i = n.tr, s = Cr("row", r, o), l = Cr("column", r, o), u = (t === "column" ? s : t === "row" && l) ? 1 : 0, d = t == "column" ? {
        left: 0,
        top: u,
        right: 1,
        bottom: r.map.height
      } : t == "row" ? {
        left: u,
        top: 0,
        right: r.map.width,
        bottom: 1
      } : r, h = t == "column" ? l ? o.cell : o.header_cell : t == "row" ? s ? o.cell : o.header_cell : o.cell;
      r.map.cellsInRect(d).forEach((p) => {
        const m = p + r.tableStart, f = i.doc.nodeAt(m);
        f && i.setNodeMarkup(m, h, f.attrs);
      }), a(i);
    }
    return !0;
  };
}
Tn("row", { useDeprecatedLogic: !0 });
Tn("column", { useDeprecatedLogic: !0 });
const Qu = Tn("cell", { useDeprecatedLogic: !0 });
function Zu(t, e) {
  if (e < 0) {
    const n = t.nodeBefore;
    if (n) return t.pos - n.nodeSize;
    for (let a = t.index(-1) - 1, o = t.before(); a >= 0; a--) {
      const r = t.node(-1).child(a), i = r.lastChild;
      if (i) return o - 1 - i.nodeSize;
      o -= r.nodeSize;
    }
  } else {
    if (t.index() < t.parent.childCount - 1) return t.pos + t.nodeAfter.nodeSize;
    const n = t.node(-1);
    for (let a = t.indexAfter(-1), o = t.after(); a < n.childCount; a++) {
      const r = n.child(a);
      if (r.childCount) return o + 1;
      o += r.nodeSize;
    }
  }
  return null;
}
function xr(t) {
  return function(e, n) {
    if (!St(e)) return !1;
    const a = Zu(qa(e), t);
    if (a == null) return !1;
    if (n) {
      const o = e.doc.resolve(a);
      n(e.tr.setSelection(we.between(o, Fu(o))).scrollIntoView());
    }
    return !0;
  };
}
function $u(t, e) {
  const n = t.selection.$anchor;
  for (let a = n.depth; a > 0; a--) if (n.node(a).type.spec.tableRole == "table")
    return e && e(t.tr.delete(n.before(a), n.after(a)).scrollIntoView()), !0;
  return !1;
}
function zn(t, e) {
  const n = t.selection;
  if (!(n instanceof ve)) return !1;
  if (e) {
    const a = t.tr, o = tt(t.schema).cell.createAndFill().content;
    n.forEachCell((r, i) => {
      r.content.eq(o) || a.replace(a.mapping.map(i + 1), a.mapping.map(i + r.nodeSize - 1), new xt(o, 0, 0));
    }), a.docChanged && e(a);
  }
  return !0;
}
function ed(t) {
  if (t.size === 0) return null;
  let { content: e, openStart: n, openEnd: a } = t;
  for (; e.childCount == 1 && (n > 0 && a > 0 || e.child(0).type.spec.tableRole == "table"); )
    n--, a--, e = e.child(0).content;
  const o = e.child(0), r = o.type.spec.tableRole, i = o.type.schema, s = [];
  if (r == "row") for (let l = 0; l < e.childCount; l++) {
    let u = e.child(l).content;
    const d = l ? 0 : Math.max(0, n - 1), h = l < e.childCount - 1 ? 0 : Math.max(0, a - 1);
    (d || h) && (u = wo(tt(i).row, new xt(u, d, h)).content), s.push(u);
  }
  else if (r == "cell" || r == "header_cell") s.push(n || a ? wo(tt(i).row, new xt(e, n, a)).content : e);
  else return null;
  return td(i, s);
}
function td(t, e) {
  const n = [];
  for (let o = 0; o < e.length; o++) {
    const r = e[o];
    for (let i = r.childCount - 1; i >= 0; i--) {
      const { rowspan: s, colspan: l } = r.child(i).attrs;
      for (let u = o; u < o + s; u++) n[u] = (n[u] || 0) + l;
    }
  }
  let a = 0;
  for (let o = 0; o < n.length; o++) a = Math.max(a, n[o]);
  for (let o = 0; o < n.length; o++)
    if (o >= e.length && e.push(Je.empty), n[o] < a) {
      const r = tt(t).cell.createAndFill(), i = [];
      for (let s = n[o]; s < a; s++) i.push(r);
      e[o] = e[o].append(Je.from(i));
    }
  return {
    height: e.length,
    width: a,
    rows: e
  };
}
function wo(t, e) {
  const n = t.createAndFill();
  return new Eo(n).replace(0, n.content.size, e).doc;
}
function nd({ width: t, height: e, rows: n }, a, o) {
  if (t != a) {
    const r = [], i = [];
    for (let s = 0; s < n.length; s++) {
      const l = n[s], u = [];
      for (let d = r[s] || 0, h = 0; d < a; h++) {
        let p = l.child(h % l.childCount);
        d + p.attrs.colspan > a && (p = p.type.createChecked(Zt(p.attrs, p.attrs.colspan, d + p.attrs.colspan - a), p.content)), u.push(p), d += p.attrs.colspan;
        for (let m = 1; m < p.attrs.rowspan; m++) r[s + m] = (r[s + m] || 0) + p.attrs.colspan;
      }
      i.push(Je.from(u));
    }
    n = i, t = a;
  }
  if (e != o) {
    const r = [];
    for (let i = 0, s = 0; i < o; i++, s++) {
      const l = [], u = n[s % e];
      for (let d = 0; d < u.childCount; d++) {
        let h = u.child(d);
        i + h.attrs.rowspan > o && (h = h.type.create({
          ...h.attrs,
          rowspan: Math.max(1, o - h.attrs.rowspan)
        }, h.content)), l.push(h);
      }
      r.push(Je.from(l));
    }
    n = r, e = o;
  }
  return {
    width: t,
    height: e,
    rows: n
  };
}
function ad(t, e, n, a, o, r, i) {
  const s = t.doc.type.schema, l = tt(s);
  let u, d;
  if (o > e.width) for (let h = 0, p = 0; h < e.height; h++) {
    const m = n.child(h);
    p += m.nodeSize;
    const f = [];
    let g;
    m.lastChild == null || m.lastChild.type == l.cell ? g = u || (u = l.cell.createAndFill()) : g = d || (d = l.header_cell.createAndFill());
    for (let b = e.width; b < o; b++) f.push(g);
    t.insert(t.mapping.slice(i).map(p - 1 + a), f);
  }
  if (r > e.height) {
    const h = [];
    for (let f = 0, g = (e.height - 1) * e.width; f < Math.max(e.width, o); f++) {
      const b = f >= e.width ? !1 : n.nodeAt(e.map[g + f]).type == l.header_cell;
      h.push(b ? d || (d = l.header_cell.createAndFill()) : u || (u = l.cell.createAndFill()));
    }
    const p = l.row.create(null, Je.from(h)), m = [];
    for (let f = e.height; f < r; f++) m.push(p);
    t.insert(t.mapping.slice(i).map(a + n.nodeSize - 2), m);
  }
  return !!(u || d);
}
function Sr(t, e, n, a, o, r, i, s) {
  if (i == 0 || i == e.height) return !1;
  let l = !1;
  for (let u = o; u < r; u++) {
    const d = i * e.width + u, h = e.map[d];
    if (e.map[d - e.width] == h) {
      l = !0;
      const p = n.nodeAt(h), { top: m, left: f } = e.findCell(h);
      t.setNodeMarkup(t.mapping.slice(s).map(h + a), null, {
        ...p.attrs,
        rowspan: i - m
      }), t.insert(t.mapping.slice(s).map(e.positionAt(i, f, n)), p.type.createAndFill({
        ...p.attrs,
        rowspan: m + p.attrs.rowspan - i
      })), u += p.attrs.colspan - 1;
    }
  }
  return l;
}
function Mr(t, e, n, a, o, r, i, s) {
  if (i == 0 || i == e.width) return !1;
  let l = !1;
  for (let u = o; u < r; u++) {
    const d = u * e.width + i, h = e.map[d];
    if (e.map[d - 1] == h) {
      l = !0;
      const p = n.nodeAt(h), m = e.colCount(h), f = t.mapping.slice(s).map(h + a);
      t.setNodeMarkup(f, null, Zt(p.attrs, i - m, p.attrs.colspan - (i - m))), t.insert(f + p.nodeSize, p.type.createAndFill(Zt(p.attrs, 0, i - m))), u += p.attrs.rowspan - 1;
    }
  }
  return l;
}
function Ar(t, e, n, a, o) {
  let r = n ? t.doc.nodeAt(n - 1) : t.doc;
  if (!r) throw new Error("No table found");
  let i = xe.get(r);
  const { top: s, left: l } = a, u = l + o.width, d = s + o.height, h = t.tr;
  let p = 0;
  function m() {
    if (r = n ? h.doc.nodeAt(n - 1) : h.doc, !r) throw new Error("No table found");
    i = xe.get(r), p = h.mapping.maps.length;
  }
  ad(h, i, r, n, u, d, p) && m(), Sr(h, i, r, n, l, u, s, p) && m(), Sr(h, i, r, n, l, u, d, p) && m(), Mr(h, i, r, n, s, d, l, p) && m(), Mr(h, i, r, n, s, d, u, p) && m();
  for (let f = s; f < d; f++) {
    const g = i.positionAt(f, l, r), b = i.positionAt(f, u, r);
    h.replace(h.mapping.slice(p).map(g + n), h.mapping.slice(p).map(b + n), new xt(o.rows[f - s], 0, 0));
  }
  m(), h.setSelection(new ve(h.doc.resolve(n + i.positionAt(s, l, r)), h.doc.resolve(n + i.positionAt(d - 1, u - 1, r)))), e(h);
}
const od = Ur({
  ArrowLeft: Wn("horiz", -1),
  ArrowRight: Wn("horiz", 1),
  ArrowUp: Wn("vert", -1),
  ArrowDown: Wn("vert", 1),
  "Shift-ArrowLeft": qn("horiz", -1),
  "Shift-ArrowRight": qn("horiz", 1),
  "Shift-ArrowUp": qn("vert", -1),
  "Shift-ArrowDown": qn("vert", 1),
  Backspace: zn,
  "Mod-Backspace": zn,
  Delete: zn,
  "Mod-Delete": zn
});
function Yn(t, e, n) {
  return n.eq(t.selection) ? !1 : (e && e(t.tr.setSelection(n).scrollIntoView()), !0);
}
function Wn(t, e) {
  return (n, a, o) => {
    if (!o) return !1;
    const r = n.selection;
    if (r instanceof ve) return Yn(n, a, ct.near(r.$headCell, e));
    if (t != "horiz" && !r.empty) return !1;
    const i = qi(o, t, e);
    if (i == null) return !1;
    if (t == "horiz") return Yn(n, a, ct.near(n.doc.resolve(r.head + e), e));
    {
      const s = n.doc.resolve(i), l = Ri(s, t, e);
      let u;
      return l ? u = ct.near(l, 1) : e < 0 ? u = ct.near(n.doc.resolve(s.before(-1)), -1) : u = ct.near(n.doc.resolve(s.after(-1)), 1), Yn(n, a, u);
    }
  };
}
function qn(t, e) {
  return (n, a, o) => {
    if (!o) return !1;
    const r = n.selection;
    let i;
    if (r instanceof ve) i = r;
    else {
      const l = qi(o, t, e);
      if (l == null) return !1;
      i = new ve(n.doc.resolve(l));
    }
    const s = Ri(i.$headCell, t, e);
    return s ? Yn(n, a, new ve(i.$anchorCell, s)) : !1;
  };
}
function rd(t, e) {
  const n = t.state.doc, a = Qt(n.resolve(e));
  return a ? (t.dispatch(t.state.tr.setSelection(new ve(a))), !0) : !1;
}
function id(t, e, n) {
  if (!St(t.state)) return !1;
  let a = ed(n);
  const o = t.state.selection;
  if (o instanceof ve) {
    a || (a = {
      width: 1,
      height: 1,
      rows: [Je.from(wo(tt(t.state.schema).cell, n))]
    });
    const r = o.$anchorCell.node(-1), i = o.$anchorCell.start(-1), s = xe.get(r).rectBetween(o.$anchorCell.pos - i, o.$headCell.pos - i);
    return a = nd(a, s.right - s.left, s.bottom - s.top), Ar(t.state, t.dispatch, i, s, a), !0;
  } else if (a) {
    const r = qa(t.state), i = r.start(-1);
    return Ar(t.state, t.dispatch, i, xe.get(r.node(-1)).findCell(r.pos - i), a), !0;
  } else return !1;
}
function sd(t, e) {
  var n;
  if (e.button != 0 || e.ctrlKey || e.metaKey) return;
  const a = Tr(t, e.target);
  let o;
  if (e.shiftKey && t.state.selection instanceof ve)
    r(t.state.selection.$anchorCell, e), e.preventDefault();
  else if (e.shiftKey && a && (o = Qt(t.state.selection.$anchor)) != null && ((n = Za(t, e)) === null || n === void 0 ? void 0 : n.pos) != o.pos)
    r(o, e), e.preventDefault();
  else if (!a) return;
  function r(l, u) {
    let d = Za(t, u);
    const h = Ot.getState(t.state) == null;
    if (!d || !Go(l, d)) if (h) d = l;
    else return;
    const p = new ve(l, d);
    if (h || !t.state.selection.eq(p)) {
      const m = t.state.tr.setSelection(p);
      h && m.setMeta(Ot, l.pos), t.dispatch(m);
    }
  }
  function i() {
    t.root.removeEventListener("mouseup", i), t.root.removeEventListener("dragstart", i), t.root.removeEventListener("mousemove", s), Ot.getState(t.state) != null && t.dispatch(t.state.tr.setMeta(Ot, -1));
  }
  function s(l) {
    const u = l, d = Ot.getState(t.state);
    let h;
    if (d != null) h = t.state.doc.resolve(d);
    else if (Tr(t, u.target) != a && (h = Za(t, e), !h))
      return i();
    h && r(h, u);
  }
  t.root.addEventListener("mouseup", i), t.root.addEventListener("dragstart", i), t.root.addEventListener("mousemove", s);
}
function qi(t, e, n) {
  if (!(t.state.selection instanceof we)) return null;
  const { $head: a } = t.state.selection;
  for (let o = a.depth - 1; o >= 0; o--) {
    const r = a.node(o);
    if ((n < 0 ? a.index(o) : a.indexAfter(o)) != (n < 0 ? 0 : r.childCount)) return null;
    if (r.type.spec.tableRole == "cell" || r.type.spec.tableRole == "header_cell") {
      const i = a.before(o), s = e == "vert" ? n > 0 ? "down" : "up" : n > 0 ? "right" : "left";
      return t.endOfTextblock(s) ? i : null;
    }
  }
  return null;
}
function Tr(t, e) {
  for (; e && e != t.dom; e = e.parentNode) if (e.nodeName == "TD" || e.nodeName == "TH") return e;
  return null;
}
function Za(t, e) {
  const n = t.posAtCoords({
    left: e.clientX,
    top: e.clientY
  });
  if (!n) return null;
  let { inside: a, pos: o } = n;
  return a >= 0 && Qt(t.state.doc.resolve(a)) || Qt(t.state.doc.resolve(o));
}
var ld = class {
  constructor(e, n) {
    this.node = e, this.defaultCellMinWidth = n, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), this.table.style.setProperty("--default-cell-min-width", `${n}px`), this.colgroup = this.table.appendChild(document.createElement("colgroup")), ko(e, this.colgroup, this.table, n), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
  }
  update(e) {
    return e.type != this.node.type ? !1 : (this.node = e, ko(e, this.colgroup, this.table, this.defaultCellMinWidth), !0);
  }
  ignoreMutation(e) {
    return e.type == "attributes" && (e.target == this.table || this.colgroup.contains(e.target));
  }
};
function ko(t, e, n, a, o, r) {
  let i = 0, s = !0, l = e.firstChild;
  const u = t.firstChild;
  if (u) {
    for (let h = 0, p = 0; h < u.childCount; h++) {
      const { colspan: m, colwidth: f } = u.child(h).attrs;
      for (let g = 0; g < m; g++, p++) {
        const b = o == p ? r : f && f[g], w = b ? b + "px" : "";
        if (i += b || a, b || (s = !1), l)
          l.style.width != w && (l.style.width = w), l = l.nextSibling;
        else {
          const y = document.createElement("col");
          y.style.width = w, e.appendChild(y);
        }
      }
    }
    for (; l; ) {
      var d;
      const h = l.nextSibling;
      (d = l.parentNode) === null || d === void 0 || d.removeChild(l), l = h;
    }
    s ? (n.style.width = i + "px", n.style.minWidth = "") : (n.style.width = "", n.style.minWidth = i + "px");
  }
}
const ut = new dt("tableColumnResizing");
function cd({ handleWidth: t = 5, cellMinWidth: e = 25, defaultCellMinWidth: n = 100, View: a = ld, lastColumnResizable: o = !0 } = {}) {
  const r = new je({
    key: ut,
    state: {
      init(i, s) {
        var l;
        const u = (l = r.spec) === null || l === void 0 || (l = l.props) === null || l === void 0 ? void 0 : l.nodeViews, d = tt(s.schema).table.name;
        return a && u && (u[d] = (h, p) => new a(h, n, p)), new ud(-1, !1);
      },
      apply(i, s) {
        return s.apply(i);
      }
    },
    props: {
      attributes: (i) => {
        const s = ut.getState(i);
        return s && s.activeHandle > -1 ? { class: "resize-cursor" } : {};
      },
      handleDOMEvents: {
        mousemove: (i, s) => {
          dd(i, s, t, o);
        },
        mouseleave: (i) => {
          hd(i);
        },
        mousedown: (i, s) => {
          pd(i, s, e, n);
        }
      },
      decorations: (i) => {
        const s = ut.getState(i);
        if (s && s.activeHandle > -1) return yd(i, s.activeHandle);
      },
      nodeViews: {}
    }
  });
  return r;
}
var ud = class Qn {
  constructor(e, n) {
    this.activeHandle = e, this.dragging = n;
  }
  apply(e) {
    const n = this, a = e.getMeta(ut);
    if (a && a.setHandle != null) return new Qn(a.setHandle, !1);
    if (a && a.setDragging !== void 0) return new Qn(n.activeHandle, a.setDragging);
    if (n.activeHandle > -1 && e.docChanged) {
      let o = e.mapping.map(n.activeHandle, -1);
      return yo(e.doc.resolve(o)) || (o = -1), new Qn(o, n.dragging);
    }
    return n;
  }
};
function dd(t, e, n, a) {
  if (!t.editable) return;
  const o = ut.getState(t.state);
  if (o && !o.dragging) {
    const r = fd(e.target);
    let i = -1;
    if (r) {
      const { left: s, right: l } = r.getBoundingClientRect();
      e.clientX - s <= n ? i = Lr(t, e, "left", n) : l - e.clientX <= n && (i = Lr(t, e, "right", n));
    }
    if (i != o.activeHandle) {
      if (!a && i !== -1) {
        const s = t.state.doc.resolve(i), l = s.node(-1), u = xe.get(l), d = s.start(-1);
        if (u.colCount(s.pos - d) + s.nodeAfter.attrs.colspan - 1 == u.width - 1) return;
      }
      ji(t, i);
    }
  }
}
function hd(t) {
  if (!t.editable) return;
  const e = ut.getState(t.state);
  e && e.activeHandle > -1 && !e.dragging && ji(t, -1);
}
function pd(t, e, n, a) {
  var o;
  if (!t.editable) return !1;
  const r = (o = t.dom.ownerDocument.defaultView) !== null && o !== void 0 ? o : window, i = ut.getState(t.state);
  if (!i || i.activeHandle == -1 || i.dragging) return !1;
  const s = t.state.doc.nodeAt(i.activeHandle), l = md(t, i.activeHandle, s.attrs);
  t.dispatch(t.state.tr.setMeta(ut, { setDragging: {
    startX: e.clientX,
    startWidth: l
  } }));
  function u(h) {
    r.removeEventListener("mouseup", u), r.removeEventListener("mousemove", d);
    const p = ut.getState(t.state);
    p != null && p.dragging && (gd(t, p.activeHandle, Er(p.dragging, h, n)), t.dispatch(t.state.tr.setMeta(ut, { setDragging: null })));
  }
  function d(h) {
    if (!h.which) return u(h);
    const p = ut.getState(t.state);
    if (p && p.dragging) {
      const m = Er(p.dragging, h, n);
      Fr(t, p.activeHandle, m, a);
    }
  }
  return Fr(t, i.activeHandle, l, a), r.addEventListener("mouseup", u), r.addEventListener("mousemove", d), e.preventDefault(), !0;
}
function md(t, e, { colspan: n, colwidth: a }) {
  const o = a && a[a.length - 1];
  if (o) return o;
  const r = t.domAtPos(e);
  let i = r.node.childNodes[r.offset].offsetWidth, s = n;
  if (a)
    for (let l = 0; l < n; l++) a[l] && (i -= a[l], s--);
  return i / s;
}
function fd(t) {
  for (; t && t.nodeName != "TD" && t.nodeName != "TH"; ) t = t.classList && t.classList.contains("ProseMirror") ? null : t.parentNode;
  return t;
}
function Lr(t, e, n, a) {
  const o = n == "right" ? -a : a, r = t.posAtCoords({
    left: e.clientX + o,
    top: e.clientY
  });
  if (!r) return -1;
  const { pos: i } = r, s = Qt(t.state.doc.resolve(i));
  if (!s) return -1;
  if (n == "right") return s.pos;
  const l = xe.get(s.node(-1)), u = s.start(-1), d = l.map.indexOf(s.pos - u);
  return d % l.width == 0 ? -1 : u + l.map[d - 1];
}
function Er(t, e, n) {
  const a = e.clientX - t.startX;
  return Math.max(n, t.startWidth + a);
}
function ji(t, e) {
  t.dispatch(t.state.tr.setMeta(ut, { setHandle: e }));
}
function gd(t, e, n) {
  const a = t.state.doc.resolve(e), o = a.node(-1), r = xe.get(o), i = a.start(-1), s = r.colCount(a.pos - i) + a.nodeAfter.attrs.colspan - 1, l = t.state.tr;
  for (let u = 0; u < r.height; u++) {
    const d = u * r.width + s;
    if (u && r.map[d] == r.map[d - r.width]) continue;
    const h = r.map[d], p = o.nodeAt(h).attrs, m = p.colspan == 1 ? 0 : s - r.colCount(h);
    if (p.colwidth && p.colwidth[m] == n) continue;
    const f = p.colwidth ? p.colwidth.slice() : bd(p.colspan);
    f[m] = n, l.setNodeMarkup(i + h, null, {
      ...p,
      colwidth: f
    });
  }
  l.docChanged && t.dispatch(l);
}
function Fr(t, e, n, a) {
  const o = t.state.doc.resolve(e), r = o.node(-1), i = o.start(-1), s = xe.get(r).colCount(o.pos - i) + o.nodeAfter.attrs.colspan - 1;
  let l = t.domAtPos(o.start(-1)).node;
  for (; l && l.nodeName != "TABLE"; ) l = l.parentNode;
  l && ko(r, l.firstChild, l, a, s, n);
}
function bd(t) {
  return Array(t).fill(0);
}
function yd(t, e) {
  const n = [], a = t.doc.resolve(e), o = a.node(-1);
  if (!o) return ft.empty;
  const r = xe.get(o), i = a.start(-1), s = r.colCount(a.pos - i) + a.nodeAfter.attrs.colspan - 1;
  for (let u = 0; u < r.height; u++) {
    const d = s + u * r.width;
    if ((s == r.width - 1 || r.map[d] != r.map[d + 1]) && (u == 0 || r.map[d] != r.map[d - r.width])) {
      var l;
      const h = r.map[d], p = i + h + o.nodeAt(h).nodeSize - 1, m = document.createElement("div");
      m.className = "column-resize-handle", !((l = ut.getState(t)) === null || l === void 0) && l.dragging && n.push(Ht.node(i + h, i + h + o.nodeAt(h).nodeSize, { class: "column-resize-dragging" })), n.push(Ht.widget(p, m));
    }
  }
  return ft.create(t.doc, n);
}
function wd({ allowTableNodeSelection: t = !1 } = {}) {
  return new je({
    key: Ot,
    state: {
      init() {
        return null;
      },
      apply(e, n) {
        const a = e.getMeta(Ot);
        if (a != null) return a == -1 ? null : a;
        if (n == null || !e.docChanged) return n;
        const { deleted: o, pos: r } = e.mapping.mapResult(n);
        return o ? null : r;
      }
    },
    props: {
      decorations: Pu,
      handleDOMEvents: { mousedown: sd },
      createSelectionBetween(e) {
        return Ot.getState(e.state) != null ? e.state.selection : null;
      },
      handleTripleClick: rd,
      handleKeyDown: od,
      handlePaste: id
    },
    appendTransaction(e, n, a) {
      return Nu(a, Ni(a, n), t);
    }
  });
}
function Ln(t) {
  return t === "left" || t === "right" || t === "center" ? t : null;
}
function kd(t) {
  const e = (t.style.textAlign || "").trim().toLowerCase(), n = (t.getAttribute("align") || "").trim().toLowerCase();
  return Ln(e || n);
}
function vd(t) {
  return Ln(t == null ? void 0 : t.align);
}
function Ui() {
  return {
    default: null,
    parseHTML: (t) => kd(t),
    renderHTML: (t) => {
      const e = Ln(t.align);
      return Ks(e) ? { style: `text-align: ${e}` } : {};
    }
  };
}
function _d(t) {
  var e;
  const n = t.parentElement, a = t.closest("table");
  if (!n || !a) return null;
  const o = Array.from(n.children).indexOf(t), r = (e = a.querySelectorAll("colgroup > col")[o]) === null || e === void 0 ? void 0 : e.getAttribute("width");
  return r ? [parseInt(r, 10)] : null;
}
function Gi(t) {
  const e = t.getAttribute("colwidth");
  return e ? e.split(",").map((n) => parseInt(n, 10)) : _d(t);
}
const Cd = /[ \t\r\n\f]+/g;
function Ki(t) {
  var e;
  return t.children.length > 0 ? !1 : ((e = t.textContent) !== null && e !== void 0 ? e : "").replace(Cd, "") === "";
}
function Vi(t) {
  const e = t.createAndFill();
  if (!e) throw new Error(`[tiptap error]: "${t.name}" has no default content to backfill.`);
  return e.content;
}
function Ra(t, e, n) {
  if (!(n in e)) return;
  const a = e[n];
  (a === 1 || a === "1" || a === null || a === void 0) && delete t[n];
}
const Ji = Ae.create({
  name: "tableCell",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  content: "block+",
  addAttributes() {
    return {
      colspan: { default: 1 },
      rowspan: { default: 1 },
      colwidth: {
        default: null,
        parseHTML: Gi
      },
      align: Ui()
    };
  },
  tableRole: "cell",
  isolating: !0,
  parseHTML() {
    return [{
      tag: "td",
      getAttrs: (t) => Ki(t) ? {} : !1,
      getContent: (t, e) => Vi(e.nodes[this.name])
    }, { tag: "td" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    const e = Be(this.options.HTMLAttributes, t);
    return Ra(e, t, "colspan"), Ra(e, t, "rowspan"), [
      "td",
      e,
      0
    ];
  }
}), Xi = Ae.create({
  name: "tableHeader",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  content: "block+",
  addAttributes() {
    return {
      colspan: { default: 1 },
      rowspan: { default: 1 },
      colwidth: {
        default: null,
        parseHTML: Gi
      },
      align: Ui()
    };
  },
  tableRole: "header_cell",
  isolating: !0,
  parseHTML() {
    return [{
      tag: "th",
      getAttrs: (t) => Ki(t) ? {} : !1,
      getContent: (t, e) => Vi(e.nodes[this.name])
    }, { tag: "th" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    const e = Be(this.options.HTMLAttributes, t);
    return Ra(e, t, "colspan"), Ra(e, t, "rowspan"), [
      "th",
      e,
      0
    ];
  }
}), xd = Ae.create({
  name: "tableRow",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  content: "(tableCell | tableHeader)*",
  tableRole: "row",
  parseHTML() {
    return [{ tag: "tr" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return [
      "tr",
      Be(this.options.HTMLAttributes, t),
      0
    ];
  }
});
function vo(t, e) {
  return e ? ["width", `${Math.max(e, t)}px`] : ["min-width", `${t}px`];
}
function Br(t, e, n, a, o, r) {
  let i = 0, s = !0, l = e.firstChild;
  const u = t.firstChild;
  if (u !== null) for (let p = 0, m = 0; p < u.childCount; p += 1) {
    const { colspan: f, colwidth: g } = u.child(p).attrs;
    for (let b = 0; b < f; b += 1, m += 1) {
      const w = o === m ? r : g && g[b], y = w ? `${w}px` : "";
      if (i += w || a, w || (s = !1), l) {
        if (l.style.width !== y) {
          const [B, _] = vo(a, w);
          l.style.setProperty(B, _);
        }
        l = l.nextSibling;
      } else {
        const B = document.createElement("col"), [_, L] = vo(a, w);
        B.style.setProperty(_, L), e.appendChild(B);
      }
    }
  }
  for (; l; ) {
    var d;
    const p = l.nextSibling;
    (d = l.parentNode) === null || d === void 0 || d.removeChild(l), l = p;
  }
  const h = t.attrs.style && typeof t.attrs.style == "string" && /\bwidth\s*:/i.test(t.attrs.style);
  s && !h ? (n.style.width = `${i}px`, n.style.minWidth = "") : (n.style.width = "", n.style.minWidth = `${i}px`);
}
var Yi = class {
  constructor(t, e, n, a = {}) {
    this.node = t, this.cellMinWidth = e, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table"));
    for (const [o, r] of Object.entries(a)) r != null && (o === "style" ? this.table.style.cssText = String(r) : this.table.setAttribute(o, String(r)));
    t.attrs.style && (this.table.style.cssText = t.attrs.style), this.colgroup = this.table.appendChild(document.createElement("colgroup")), Br(t, this.colgroup, this.table, e), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
  }
  update(t) {
    return t.sameMarkup(this.node) ? (this.node = t, Br(t, this.colgroup, this.table, this.cellMinWidth), !0) : !1;
  }
  ignoreMutation(t) {
    const e = t.target, n = this.dom.contains(e), a = this.contentDOM.contains(e);
    return !!(n && !a && (t.type === "attributes" || t.type === "childList" || t.type === "characterData"));
  }
};
function Sd(t, e, n, a) {
  let o = 0, r = !0;
  const i = [], s = t.firstChild;
  if (!s) return {};
  for (let d = 0, h = 0; d < s.childCount; d += 1) {
    const { colspan: p, colwidth: m } = s.child(d).attrs;
    for (let f = 0; f < p; f += 1, h += 1) {
      const g = n === h ? a : m && m[f];
      o += g || e, g || (r = !1);
      const [b, w] = vo(e, g);
      i.push(["col", { style: `${b}: ${w}` }]);
    }
  }
  const l = r ? `${o}px` : "", u = r ? "" : `${o}px`;
  return {
    colgroup: [
      "colgroup",
      {},
      ...i
    ],
    tableWidth: l,
    tableMinWidth: u
  };
}
function Rr(t, e) {
  return t.createAndFill();
}
function Md(t) {
  if (t.cached.tableNodeTypes) return t.cached.tableNodeTypes;
  const e = {};
  return Object.keys(t.nodes).forEach((n) => {
    const a = t.nodes[n];
    a.spec.tableRole && (e[a.spec.tableRole] = a);
  }), t.cached.tableNodeTypes = e, e;
}
function Ad(t, e, n, a, o) {
  const r = Md(t), i = [], s = [];
  for (let u = 0; u < n; u += 1) {
    const d = Rr(r.cell);
    if (d && s.push(d), a) {
      const h = Rr(r.header_cell);
      h && i.push(h);
    }
  }
  const l = [];
  for (let u = 0; u < e; u += 1) l.push(r.row.createChecked(null, a && u === 0 ? i : s));
  return r.table.createChecked(null, l);
}
function Qi(t) {
  return t instanceof ve;
}
const jn = ({ editor: t }) => {
  const { selection: e } = t.state;
  if (!Qi(e)) return !1;
  let n = 0;
  const a = na(e.ranges[0].$from, (o) => o.type.name === "table");
  return a == null || a.node.descendants((o) => {
    if (o.type.name === "table") return !1;
    ["tableCell", "tableHeader"].includes(o.type.name) && (n += 1);
  }), n !== e.ranges.length ? !1 : (t.commands.deleteTable(), !0);
};
function Pr(t, e) {
  const n = t.mapping.map(e), a = na(t.selection.$from, (i) => i.type.name === "table");
  if ((a == null ? void 0 : a.pos) === n) return;
  const o = t.doc.nodeAt(n);
  if (!o) return;
  const r = n + o.nodeSize - 1;
  t.setSelection(we.near(t.doc.resolve(r), -1));
}
function Td(t) {
  let e = "", n = 0;
  for (; n < t.length; ) {
    if (t[n] === "\\" && n + 1 < t.length) {
      e += t[n] + t[n + 1], n += 2;
      continue;
    }
    if (t[n] !== "`") {
      e += t[n++];
      continue;
    }
    let a = 0;
    for (; n + a < t.length && t[n + a] === "`"; ) a += 1;
    let o = n + a, r = !1;
    for (; o < t.length; ) {
      if (t[o] !== "`") {
        o += 1;
        continue;
      }
      let i = 0;
      for (; o + i < t.length && t[o + i] === "`"; ) i += 1;
      if (i === a) {
        const s = t.slice(n + a, o);
        e += t.slice(n, n + a) + s.replace(/\\\||\|/g, (l) => l === "|" ? "\\|" : l) + t.slice(o, o + a), n = o + a, r = !0;
        break;
      }
      o += i;
    }
    r || (e += t.slice(n, n + a), n += a);
  }
  return e;
}
function Ld(t) {
  return t.split(`
`).map((e) => !e.includes("|") || !e.includes("`") ? e : Td(e)).join(`
`);
}
function Ed(t) {
  return (t || "").replaceAll("", " ").replace(/\s+/g, " ").trim();
}
function Hr(t, e) {
  return e ? t.split(e).join(`
`) : t;
}
function Fd(t) {
  return t.replace(/\\.|\|/g, (e) => e === "|" ? "\\|" : e);
}
function Bd(t, e, n = {}) {
  if (!t || !t.content || t.content.length === 0) return "";
  const a = [];
  t.content.forEach((p) => {
    const m = [];
    p.content && p.content.forEach((f) => {
      let g = "";
      f.content && Array.isArray(f.content) && f.content.length > 1 ? g = f.content.map((B) => Hr(e.renderChildren(B), n.cellLineSeparator)).join(`
`) : g = Hr(f.content ? e.renderChildren(f.content) : "", n.cellLineSeparator);
      const b = Fd(Ed(g.replace(/[ \t]*\r?\n[ \t]*/g, "<br>"))), w = f.type === "tableHeader", y = vd(f.attrs);
      m.push({
        text: b,
        isHeader: w,
        align: y
      });
    }), a.push(m);
  });
  const o = a.reduce((p, m) => Math.max(p, m.length), 0);
  if (o === 0) return "";
  const r = Array.from({ length: o }).fill(0);
  a.forEach((p) => {
    for (let f = 0; f < o; f += 1) {
      var m;
      const g = (((m = p[f]) === null || m === void 0 ? void 0 : m.text) || "").length;
      g > r[f] && (r[f] = g), r[f] < 3 && (r[f] = 3);
    }
  });
  const i = (p, m) => p + " ".repeat(Math.max(0, m - p.length)), s = a[0], l = s.some((p) => p.isHeader), u = Array.from({ length: o }).fill(null);
  a.forEach((p) => {
    for (let f = 0; f < o; f += 1) {
      var m;
      !u[f] && (!((m = p[f]) === null || m === void 0) && m.align) && (u[f] = p[f].align);
    }
  });
  let d = `
`;
  const h = Array.from({ length: o }).map((p, m) => l && s[m] && s[m].text || "");
  return d += `| ${h.map((p, m) => i(p, r[m])).join(" | ")} |
`, d += `| ${r.map((p, m) => {
    const f = Math.max(3, p), g = u[m];
    return g === "left" ? `:${"-".repeat(f)}` : g === "right" ? `${"-".repeat(f)}:` : g === "center" ? `:${"-".repeat(f)}:` : "-".repeat(f);
  }).join(" | ")} |
`, (l ? a.slice(1) : a).forEach((p) => {
    d += `| ${Array.from({ length: o }).fill(0).map((m, f) => i(p[f] && p[f].text || "", r[f])).join(" | ")} |
`;
  }), d;
}
const Rd = new dt("preserveCellSelectionOnContextMenu");
function Pd(t, e) {
  const n = t.posAtCoords({
    left: e.clientX,
    top: e.clientY
  });
  if (n) return n.pos;
  if (!(e.target instanceof Node)) return null;
  try {
    return t.posAtDOM(e.target, 0);
  } catch {
    return null;
  }
}
function Hd(t, e) {
  let n = !1;
  return t.forEachCell((a, o) => {
    e >= o && e < o + a.nodeSize && (n = !0);
  }), n;
}
function Id() {
  return new je({
    key: Rd,
    props: { handleDOMEvents: { mousedown(t, e) {
      if (e.button !== 2) return !1;
      const { selection: n } = t.state;
      if (!Qi(n) || n.ranges.length < 2) return !1;
      const a = Pd(t, e);
      return a == null || !Hd(n, a) ? !1 : (e.preventDefault(), !0);
    } } }
  });
}
const Zi = Ae.create({
  name: "table",
  addOptions() {
    return {
      HTMLAttributes: {},
      resizable: !1,
      renderWrapper: !1,
      handleWidth: 5,
      cellMinWidth: 25,
      View: Yi,
      lastColumnResizable: !0,
      allowTableNodeSelection: !1
    };
  },
  content: "tableRow+",
  tableRole: "table",
  isolating: !0,
  group: "block",
  parseHTML() {
    return [{ tag: "table" }];
  },
  renderHTML({ node: t, HTMLAttributes: e }) {
    const { colgroup: n, tableWidth: a, tableMinWidth: o } = Sd(t, this.options.cellMinWidth), r = e.style;
    function i() {
      return r || (a ? `width: ${a}` : `min-width: ${o}`);
    }
    const s = [
      "table",
      Be(this.options.HTMLAttributes, e, { style: i() }),
      n,
      ["tbody", 0]
    ];
    return this.options.renderWrapper ? [
      "div",
      { class: "tableWrapper" },
      s
    ] : s;
  },
  parseMarkdown: (t, e) => {
    const n = [], a = Array.isArray(t.align) ? t.align : [];
    if (t.header) {
      const o = [];
      t.header.forEach((r, i) => {
        var s;
        const l = Ln((s = a[i]) !== null && s !== void 0 ? s : r.align), u = l ? { align: l } : {};
        o.push(e.createNode("tableHeader", u, [{
          type: "paragraph",
          content: e.parseInline(r.tokens)
        }]));
      }), n.push(e.createNode("tableRow", {}, o));
    }
    return t.rows && t.rows.forEach((o) => {
      const r = [];
      o.forEach((i, s) => {
        var l;
        const u = Ln((l = a[s]) !== null && l !== void 0 ? l : i.align), d = u ? { align: u } : {};
        r.push(e.createNode("tableCell", d, [{
          type: "paragraph",
          content: e.parseInline(i.tokens)
        }]));
      }), n.push(e.createNode("tableRow", {}, r));
    }), e.createNode("table", void 0, n);
  },
  renderMarkdown: (t, e) => Bd(t, e),
  markdownTokenizer: {
    name: "table",
    level: "block",
    start: (t) => {
      const e = t.split(`
`);
      if (e.length < 2) return -1;
      const n = e[1];
      return !/^[ \t|:]*-[ \t|:-]*$/.test(n) || !n.includes("|") ? -1 : e[0].includes("|") ? 0 : -1;
    },
    tokenize(t, e, n) {
      const a = t.indexOf(`

`), o = a >= 0 ? t.slice(0, a) : t, r = o.split(`
`);
      if (r.length < 2) return;
      const i = r[1];
      if (!/^[ \t|:]*-[ \t|:-]*$/.test(i) || !i.includes("|")) return;
      const s = Ld(o);
      if (s === o) return;
      const l = n.blockTokens(s)[0];
      if ((l == null ? void 0 : l.type) !== "table" || !l.raw) return;
      const u = l.raw.split(`
`).length, d = t.split(`
`).slice(0, u).join(`
`);
      return {
        ...l,
        raw: d
      };
    }
  },
  addCommands() {
    return {
      insertTable: ({ rows: t = 3, cols: e = 3, withHeaderRow: n = !0 } = {}) => ({ tr: a, dispatch: o, editor: r }) => {
        const i = Ad(r.schema, t, e, n);
        if (o) {
          const s = a.selection.from + 1;
          a.replaceSelectionWith(i).scrollIntoView().setSelection(we.near(a.doc.resolve(s)));
        }
        return !0;
      },
      addColumnBefore: () => ({ state: t, dispatch: e }) => zu(t, e),
      addColumnAfter: () => ({ state: t, dispatch: e }) => Oi(t, e),
      deleteColumn: () => ({ state: t, dispatch: e }) => {
        const n = na(t.selection.$from, (a) => a.type.name === "table");
        return qu(t, e && ((a) => {
          n && Pr(a, n.pos), e(a);
        }));
      },
      addRowBefore: () => ({ state: t, dispatch: e }) => Uu(t, e),
      addRowAfter: () => ({ state: t, dispatch: e }) => Wi(t, e),
      deleteRow: () => ({ state: t, dispatch: e }) => {
        const n = na(t.selection.$from, (a) => a.type.name === "table");
        return Ku(t, e && ((a) => {
          n && Pr(a, n.pos), e(a);
        }));
      },
      deleteTable: () => ({ state: t, dispatch: e }) => $u(t, e),
      mergeCells: () => ({ state: t, dispatch: e }) => Ba(t, e),
      splitCell: () => ({ state: t, dispatch: e }) => _r(t, e),
      toggleHeaderColumn: () => ({ state: t, dispatch: e }) => Tn("column")(t, e),
      toggleHeaderRow: () => ({ state: t, dispatch: e }) => Tn("row")(t, e),
      toggleHeaderCell: () => ({ state: t, dispatch: e }) => Qu(t, e),
      mergeOrSplit: () => ({ state: t, dispatch: e }) => Ba(t, e) ? !0 : _r(t, e),
      setCellAttribute: (t, e) => ({ state: n, dispatch: a }) => Xu(t, e)(n, a),
      goToNextCell: () => ({ state: t, dispatch: e }) => xr(1)(t, e),
      goToPreviousCell: () => ({ state: t, dispatch: e }) => xr(-1)(t, e),
      fixTables: () => ({ state: t, dispatch: e }) => (e && Ni(t), !0),
      setCellSelection: (t) => ({ tr: e, dispatch: n }) => {
        if (n) {
          const a = ve.create(e.doc, t.anchorCell, t.headCell);
          e.setSelection(a);
        }
        return !0;
      }
    };
  },
  addKeyboardShortcuts() {
    return {
      Tab: () => this.editor.commands.goToNextCell() ? !0 : this.editor.can().addRowAfter() ? this.editor.chain().addRowAfter().goToNextCell().run() : !1,
      "Shift-Tab": () => this.editor.commands.goToPreviousCell(),
      Backspace: jn,
      "Mod-Backspace": jn,
      Delete: jn,
      "Mod-Delete": jn
    };
  },
  addProseMirrorPlugins() {
    return [
      ...this.options.resizable && this.editor.isEditable ? [cd({
        handleWidth: this.options.handleWidth,
        cellMinWidth: this.options.cellMinWidth,
        defaultCellMinWidth: this.options.cellMinWidth,
        View: null,
        lastColumnResizable: this.options.lastColumnResizable
      })] : [],
      wd({ allowTableNodeSelection: this.options.allowTableNodeSelection }),
      Id()
    ];
  },
  addNodeView() {
    const t = this.options.View;
    return t ? ({ node: e, view: n, HTMLAttributes: a }) => {
      const o = Be(this.options.HTMLAttributes, a);
      return new t(e, this.options.cellMinWidth, n, o);
    } : null;
  },
  extendNodeSchema(t) {
    const e = {
      name: t.name,
      options: t.options,
      storage: t.storage
    };
    return { tableRole: Gr(Kr(t, "tableRole", e)) };
  }
}), Nd = Xe.create({
  name: "tableKit",
  addExtensions() {
    const t = [];
    return this.options.table !== !1 && t.push(Zi.configure(this.options.table)), this.options.tableCell !== !1 && t.push(Ji.configure(this.options.tableCell)), this.options.tableHeader !== !1 && t.push(Xi.configure(this.options.tableHeader)), this.options.tableRow !== !1 && t.push(xd.configure(this.options.tableRow)), t;
  }
});
function En(t, e, n, a = 6) {
  const r = Math.min(e.width, Math.max(0, n.width - 16)), i = Math.min(e.height, Math.max(0, n.height - 16)), s = t.bottom + a, l = s + i <= n.height - 8 ? s : t.top - i - a;
  return {
    x: Math.max(8, Math.min(n.width - r - 8, t.left)),
    y: Math.max(8, Math.min(n.height - i - 8, l))
  };
}
const Ir = (t, e) => {
  if (typeof t != "string") return !1;
  const n = t.split(",");
  if (n.length !== e || n.some((o) => !/^-?[0-9]+(?:\.[0-9]+)?$/.test(o))) return !1;
  const a = n.map(Number);
  return e === 2 ? Math.abs(a[0]) <= 90 && Math.abs(a[1]) <= 180 : Math.abs(a[0]) <= 180 && Math.abs(a[2]) <= 180 && Math.abs(a[1]) <= 90 && Math.abs(a[3]) <= 90 && a[0] < a[2] && a[1] < a[3];
};
function Fn(t) {
  if (typeof t != "string") return null;
  const e = t.trim();
  if (!e || e.length > 2e3 || /[\x00-\x20\x7f\x22\x27\x3c\x3e\\]/.test(e)) return null;
  const n = e.match(/^https:\/\/([^/?#]+)([^?#]*)(\?[^#]*)?$/i);
  if (!n || n[1].includes("@") || n[1].includes(":") || /%(?:2f|5c|00|0a|0d)|(?:^|\/)\.\.?(\/|$)/i.test(n[2])) return null;
  let a;
  try {
    a = new URL(e);
  } catch {
    return null;
  }
  const o = a.hostname.toLowerCase(), r = a.pathname, i = a.search, s = "https://" + o + r + i;
  if (o === "calendar.google.com" && r === "/calendar/embed") {
    const u = a.searchParams.getAll("src");
    if (u.length && u.length <= 10 && u.every((d) => d.trim() && d.length <= 300 && !/[\x00-\x1f\x7f]/.test(d)))
      return { sourceUrl: s, embedUrl: s, provider: "google-calendar" };
  }
  const l = r.match(/^(\/associations\/[a-z0-9][a-z0-9-]*\/(?:adhesions|evenements|formulaires|collectes|boutiques)\/[a-z0-9][a-z0-9-]*)(\/widget(?:-vignette|-bouton|-compteur)?)?\/?$/);
  if (["helloasso.com", "www.helloasso.com"].includes(o) && l) {
    const u = "https://www.helloasso.com" + l[1];
    return { sourceUrl: u + (l[2] || "") + i, embedUrl: u + (l[2] || "/widget") + i, provider: "helloasso" };
  }
  return ["openstreetmap.org", "www.openstreetmap.org"].includes(o) && r === "/export/embed.html" && Ir(a.searchParams.get("bbox"), 4) && (!a.searchParams.has("marker") || Ir(a.searchParams.get("marker"), 2)) ? { sourceUrl: s, embedUrl: s, provider: "openstreetmap" } : o === "eepurl.com" && /^\/[a-zA-Z0-9_-]+\/?$/.test(r) || /^[a-z0-9-]+(?:\.us[0-9]+)?\.list-manage\.com$/.test(o) && r.replace(/\/$/, "") === "/subscribe" && a.searchParams.has("u") && a.searchParams.has("id") || ["mailchi.mp", "www.mailchi.mp"].includes(o) && /^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)?\/?$/.test(r) ? { sourceUrl: s, embedUrl: null, provider: "mailchimp" } : null;
}
const Dd = {
  section: [["tone", "Background", [["default", "Default"], ["subtle", "Subtle"], ["accent", "Accent"]]], ["width", "Width", [["content", "Content"], ["wide", "Wide"]]], ["spacing", "Spacing", [["compact", "Compact"], ["normal", "Normal"], ["spacious", "Spacious"]]]],
  columns: [["layout", "Layout", [["two", "Two equal columns"], ["left-wide", "Wide left column"], ["right-wide", "Wide right column"], ["three", "Three equal columns"]]]],
  button: [["label", "Button text", 120], ["href", "Link", 2e3], ["variant", "Style", [["primary", "Primary"], ["secondary", "Secondary"]]], ["align", "Alignment", [["left", "Left"], ["center", "Center"], ["right", "Right"]]]],
  linkCard: [["title", "Title", 160], ["description", "Description", 500], ["href", "Link", 2e3]],
  embed: [["title", "Accessible title", 160], ["url", "Provider link or embed code", 8e3]]
};
class Ko {
  constructor({ node: e, editor: n, view: a, getPos: o, mediaDetailsKinds: r = [] }) {
    if (Object.assign(this, { node: e, editor: n, view: a, getPos: o, mediaDetailsKinds: r }), this.document = a.dom.ownerDocument, this.dom = this.document.createElement(e.type.name === "section" ? "section" : "div"), this.dom.className = "composer-" + (e.type.name === "linkCard" ? "link-card" : e.type.name) + " editor-composer-node", this.container = ["section", "columns", "column"].includes(e.type.name), this.inputs = [], e.type.name !== "column" && this.createControls(), this.container) {
      if (this.contentDOM = this.document.createElement("div"), this.contentDOM.className = e.type.name === "section" ? "composer-section-inner" : e.type.name === "columns" ? "composer-columns-content" : "composer-column-content", this.dom.append(this.contentDOM), e.type.name === "column" || e.type.name === "section") {
        const i = this.document.createElement("button");
        i.className = "composer-add-content", i.type = "button", i.contentEditable = "false", i.textContent = "+ Add content", i.addEventListener("click", () => {
          this.editor.commands.command(qd(this.position())) && this.editor.commands.focus();
        }), this.dom.append(i), this.addButton = i, this.mediaButton = this.document.createElement("button"), this.mediaButton.type = "button", this.mediaButton.contentEditable = "false", this.mediaButton.className = "composer-media-details", this.mediaButton.hidden = !0, this.mediaButton.addEventListener("pointerdown", (s) => s.preventDefault()), this.mediaButton.addEventListener("click", () => {
          var l;
          const s = this.editor.state.selection;
          this.editor.isEditable && this.mediaDetailsKinds.includes((l = s.node) == null ? void 0 : l.type.name) && this.editor.emit("mediaDetailsRequested", { kind: s.node.type.name, position: s.from });
        }), this.dom.append(this.mediaButton);
      }
    } else
      this.dom.contentEditable = "false", this.preview = this.document.createElement("div"), this.preview.className = "composer-block-preview", this.preview.addEventListener("click", () => {
        var i;
        this.editor.isEditable && (this.options.open = !0, (i = this.inputs[0]) == null || i.input.focus());
      }), this.dom.prepend(this.preview);
    this.render(), this.onEditable = () => this.refreshControls(), n.on("transaction", this.onEditable), n.on("update", this.onEditable);
  }
  position() {
    try {
      return this.getPos();
    } catch {
      return null;
    }
  }
  createControls() {
    this.options = this.document.createElement("details"), this.options.className = "composer-local-controls", this.options.contentEditable = "false";
    const e = this.document.createElement("summary");
    e.textContent = Vo[this.node.type.name] + " settings", this.options.append(e);
    const n = this.document.createElement("div");
    n.className = "composer-settings-panel";
    for (const [r, i, s] of Dd[this.node.type.name] || []) {
      const l = this.document.createElement("label"), u = this.document.createElement("span");
      u.textContent = i;
      const d = this.document.createElement(Array.isArray(s) ? "select" : r === "description" ? "textarea" : "input");
      if (d.dataset.composerSetting = r, Array.isArray(s)) for (const [h, p] of s) {
        const m = this.document.createElement("option");
        m.value = h, m.textContent = p, d.append(m);
      }
      else
        d.maxLength = s, (r === "href" || r === "url") && (d.placeholder = r === "url" ? "Paste a provider link or iframe code" : "https://… or /page");
      d.addEventListener("change", () => {
        if (!this.editor.isEditable) {
          this.refreshControls();
          return;
        }
        let h = d.value;
        if (r === "url" && h.trim().startsWith("<")) {
          const f = this.document.createElement("template");
          f.innerHTML = h;
          const g = f.content.querySelectorAll("iframe");
          g.length === 1 && g[0].getAttribute("src") && (h = g[0].getAttribute("src"));
        }
        if (r === "url" && h.trim()) {
          const f = Fn(h);
          f && (h = f.sourceUrl);
        }
        const p = this.node.attrs[r] === h, m = this.editor.commands.command(zd(this.position(), { [r]: h }));
        this.error.textContent = m || p ? "" : r === "url" ? "Paste a supported Google Calendar, HelloAsso, OpenStreetMap or Mailchimp link or embed code." : "Enter valid text and an http, https, mailto, /path or #anchor link.", d.setAttribute("aria-invalid", String(!m && !p));
      }), l.append(u, d), n.append(l), this.inputs.push({ key: r, input: d });
    }
    this.error = this.document.createElement("p"), this.error.className = "composer-setting-error", this.error.setAttribute("role", "status"), n.append(this.error);
    const a = this.document.createElement("div");
    if (a.className = "composer-local-actions", this.container) {
      const r = this.document.createElement("button");
      r.type = "button", r.textContent = this.node.type.name === "columns" ? "Stack content" : "Ungroup section", r.addEventListener("click", () => this.editor.commands.command(Wd(this.position()))), a.append(r);
    } else {
      const r = this.document.createElement("button");
      r.type = "button", r.textContent = "Duplicate", r.addEventListener("click", () => this.duplicate()), a.append(r);
      const i = this.document.createElement("button");
      i.type = "button", i.textContent = "Remove", i.className = "danger-text", i.addEventListener("click", () => this.remove()), a.append(i);
    }
    const o = this.document.createElement("button");
    o.type = "button", o.textContent = "Done", o.addEventListener("click", () => {
      this.options.open = !1, this.editor.commands.focus();
    }), a.append(o), n.append(a), this.options.append(n), this.dom.append(this.options), !this.container && (this.node.attrs.label === "Button" || this.node.attrs.title === "Useful link" || this.node.attrs.url === "") && (this.options.open = !0);
  }
  duplicate() {
    const e = this.position();
    if (!this.editor.isEditable || e === null) return;
    const n = this.editor.state.tr.insert(e + this.node.nodeSize, this.node);
    n.setSelection(hn.create(n.doc, e + this.node.nodeSize)), this.view.dispatch(Oe(n));
  }
  remove() {
    const e = this.position();
    if (!this.editor.isEditable || e === null) return;
    const n = this.editor.state.tr;
    n.doc.resolve(e).parent.childCount === 1 ? n.replaceWith(e, e + this.node.nodeSize, this.editor.schema.nodes.paragraph.create()) : n.delete(e, e + this.node.nodeSize), n.setSelection(we.near(n.doc.resolve(Math.min(e, n.doc.content.size)))), this.view.dispatch(Oe(n));
  }
  refreshControls() {
    var n, a;
    const e = this.editor.isEditable;
    for (const { key: o, input: r } of this.inputs)
      r.disabled = !e, this.document.activeElement !== r && (r.value = String(this.node.attrs[o] ?? ""));
    for (const o of ((n = this.options) == null ? void 0 : n.querySelectorAll("button")) || []) o.disabled = !e;
    if (this.addButton && (this.addButton.hidden = !e), this.mediaButton) {
      const o = this.editor.state.selection, r = o.node && o.$from.parent.type === this.node.type && o.$from.start(o.$from.depth) - 1 === this.position(), i = (a = o.node) == null ? void 0 : a.type.name;
      this.mediaButton.hidden = !e || !r || !this.mediaDetailsKinds.includes(i), this.mediaButton.textContent = "Edit " + (i === "file" ? "file" : i || "media") + " details";
    }
    this.options && (this.options.hidden = !e);
  }
  render() {
    const { attrs: e, type: n } = this.node;
    for (const a of ["tone", "width", "spacing", "layout", "align"]) e[a] !== void 0 && (this.dom.dataset[a] = e[a]);
    if (this.preview) {
      this.preview.replaceChildren();
      const a = this.document.createElement("strong"), o = this.document.createElement("span");
      if (n.name === "button")
        a.className = "composer-button-link", a.dataset.variant = e.variant, a.textContent = e.label, o.textContent = e.href;
      else if (n.name === "linkCard")
        a.className = "composer-link-card-title", a.textContent = e.title, o.className = "composer-link-card-description", o.textContent = e.description || e.href;
      else {
        const r = Fn(e.url);
        a.textContent = e.title || "Embedded content", o.textContent = r ? r.provider + " · " + r.sourceUrl : "Paste a Google Calendar, HelloAsso, OpenStreetMap or Mailchimp URL in Embed settings.";
      }
      this.preview.append(a, o);
    }
    this.refreshControls();
  }
  update(e) {
    return e.type !== this.node.type ? !1 : (this.node = e, this.render(), !0);
  }
  stopEvent(e) {
    var n, a;
    return !!((n = this.options) != null && n.contains(e.target)) || e.target === this.addButton || e.target === this.mediaButton || !!((a = this.preview) != null && a.contains(e.target));
  }
  ignoreMutation(e) {
    return !this.contentDOM || !this.contentDOM.contains(e.target);
  }
  destroy() {
    this.editor.off("transaction", this.onEditable), this.editor.off("update", this.onEditable);
  }
}
const _o = ["two", "three", "left-wide", "right-wide"], $i = "paragraph | heading | bulletList | orderedList | taskList | blockquote | codeBlock | horizontalRule | callout | table | image | gallery | file | video | dynamicBlock | button | linkCard | embed", Zn = (t, e, n) => e.includes(t) ? t : n, Kt = (t, e) => typeof t == "string" && Array.from(t).length <= e && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(t), Vo = { section: "Section", columns: "Columns", button: "Button", linkCard: "Link card", embed: "Embed" };
function un(t, e) {
  return t === "section" ? ["default", "subtle", "accent"].includes(e.tone) && ["content", "wide"].includes(e.width) && ["compact", "normal", "spacious"].includes(e.spacing) : t === "columns" ? _o.includes(e.layout) : t === "button" ? Kt(e.label, 120) && e.label.trim() !== "" && Kt(e.href, 2e3) && Co(e.href) && ["primary", "secondary"].includes(e.variant) && ["left", "center", "right"].includes(e.align) : t === "linkCard" ? Kt(e.title, 160) && e.title.trim() !== "" && Kt(e.description, 500) && Kt(e.href, 2e3) && Co(e.href) : t === "embed" && Kt(e.title, 160) && e.title.trim() !== "" && Kt(e.url, 2e3) && (e.url === "" || !!Fn(e.url));
}
function Od(t) {
  return ({ editor: e, state: n, tr: a, dispatch: o }) => {
    if (!(e != null && e.isEditable) || !n.schema.nodes[t] || !Vo[t]) return !1;
    const r = () => n.schema.nodes.paragraph.create();
    let i;
    t === "section" ? i = n.schema.nodes.section.create(null, [r()]) : t === "columns" ? i = n.schema.nodes.columns.create(null, [n.schema.nodes.column.create(null, [r()]), n.schema.nodes.column.create(null, [r()])]) : i = n.schema.nodes[t].create();
    const s = t === "section" ? ["doc"] : t === "columns" ? ["doc", "section"] : ["doc", "section", "column"];
    if (!o) {
      const l = Zr.create({ schema: n.schema, doc: a.doc, selection: a.selection }).tr;
      return !!Sn(l, [i, r()], { containers: s, selectInside: t === "section" || t === "columns" });
    }
    return Sn(a, [i, r()], { containers: s, selectInside: t === "section" || t === "columns" }) ? (o(Oe(a.scrollIntoView())), !0) : !1;
  };
}
function zd(t, e) {
  return ({ editor: n, state: a, tr: o, dispatch: r }) => {
    if (!(n != null && n.isEditable) || !Number.isInteger(t) || t < 0 || t >= o.doc.content.size) return !1;
    const i = o.doc.nodeAt(t);
    if (!i || !Vo[i.type.name]) return !1;
    const s = { ...i.attrs, ...e };
    if (!un(i.type.name, s) || (i.type.name === "embed" && s.url && (s.url = Fn(s.url).sourceUrl), JSON.stringify(s) === JSON.stringify(i.attrs))) return !1;
    if (r) {
      if (i.type.name === "columns") {
        const l = s.layout === "three" ? 3 : 2, u = [];
        for (i.forEach((d) => u.push(d)); u.length < l; ) u.push(a.schema.nodes.column.create(null, [a.schema.nodes.paragraph.create()]));
        for (; u.length > l; ) {
          const d = u.pop(), h = u.pop();
          u.push(a.schema.nodes.column.create(null, h.content.append(d.content)));
        }
        o.replaceWith(t, t + i.nodeSize, i.type.create(s, u));
      } else o.setNodeMarkup(t, null, s);
      r(Oe(o));
    }
    return !0;
  };
}
function Wd(t) {
  return ({ editor: e, tr: n, dispatch: a }) => {
    const o = Number.isInteger(t) ? n.doc.nodeAt(t) : null;
    if (!(e != null && e.isEditable) || !o || !["section", "columns"].includes(o.type.name)) return !1;
    const r = [];
    o.forEach((l) => {
      o.type.name === "columns" ? l.forEach((u) => r.push(u)) : r.push(l);
    });
    const i = n.doc.resolve(t).parent, s = n.doc.resolve(t).index();
    return i.canReplace(s, s + 1, Je.fromArray(r)) ? (a && (n.replaceWith(t, t + o.nodeSize, r), n.setSelection(we.near(n.doc.resolve(t + 1))), a(Oe(n))), !0) : !1;
  };
}
function qd(t) {
  return ({ editor: e, tr: n, state: a, dispatch: o }) => {
    const r = Number.isInteger(t) ? n.doc.nodeAt(t) : null;
    if (!(e != null && e.isEditable) || !r || !["section", "column"].includes(r.type.name)) return !1;
    const i = r.lastChild;
    let s = t + r.nodeSize - 1;
    return (i == null ? void 0 : i.type.name) === "paragraph" && !i.content.size ? s -= i.nodeSize : o && n.insert(s, a.schema.nodes.paragraph.create()), o && (n.setSelection(we.near(n.doc.resolve(s + 1))).scrollIntoView(), o(Oe(n))), !0;
  };
}
function jd(t, e) {
  return Object.fromEntries(Object.entries(e).map(([n, a]) => [n, t.dataset[n] || a]));
}
const ja = (t) => new Ko(t), Ud = Ae.create({
  addOptions() {
    return { mediaDetailsKinds: [] };
  },
  name: "section",
  group: "composerRoot",
  content: "(" + $i + " | columns)+",
  defining: !0,
  isolating: !0,
  addAttributes() {
    return { tone: { default: "default" }, width: { default: "content" }, spacing: { default: "normal" } };
  },
  parseHTML() {
    return [{ tag: "section.composer-section", contentElement: ".composer-section-inner", getAttrs: (t) => ({ tone: Zn(t.dataset.tone, ["default", "subtle", "accent"], "default"), width: Zn(t.dataset.width, ["content", "wide"], "content"), spacing: Zn(t.dataset.spacing, ["compact", "normal", "spacious"], "normal") }) }];
  },
  renderHTML({ node: t }) {
    return ["section", { class: "composer-section", "data-tone": t.attrs.tone, "data-width": t.attrs.width, "data-spacing": t.attrs.spacing }, ["div", { class: "composer-section-inner" }, 0]];
  },
  addNodeView() {
    return (t) => new Ko({ ...t, mediaDetailsKinds: this.options.mediaDetailsKinds });
  }
}), Gd = Ae.create({
  name: "columns",
  group: "composerRoot",
  content: "column{2,3}",
  defining: !0,
  isolating: !0,
  addAttributes() {
    return { layout: { default: "two" } };
  },
  parseHTML() {
    return [{ tag: "div.composer-columns", getAttrs: (t) => ({ layout: Zn(t.dataset.layout, _o, t.children.length === 3 ? "three" : "two") }) }];
  },
  renderHTML({ node: t }) {
    return ["div", { class: "composer-columns", "data-layout": t.attrs.layout }, 0];
  },
  addNodeView() {
    return ja;
  },
  addProseMirrorPlugins() {
    return [new je({ filterTransaction: (t) => {
      if (!t.docChanged) return !0;
      let e = !0;
      return t.doc.descendants((n) => {
        n.type.name === "columns" && (!_o.includes(n.attrs.layout) || n.childCount !== (n.attrs.layout === "three" ? 3 : 2)) && (e = !1);
      }), e;
    } })];
  }
}), Kd = Ae.create({
  addOptions() {
    return { mediaDetailsKinds: [] };
  },
  name: "column",
  content: "(" + $i + ")+",
  defining: !0,
  isolating: !0,
  parseHTML() {
    return [{ tag: "div.composer-column" }];
  },
  renderHTML() {
    return ["div", { class: "composer-column" }, 0];
  },
  addNodeView() {
    return (t) => new Ko({ ...t, mediaDetailsKinds: this.options.mediaDetailsKinds });
  }
}), Vd = Ae.create({
  name: "button",
  group: "rootBlock",
  atom: !0,
  selectable: !0,
  addAttributes() {
    return { label: { default: "Button" }, href: { default: "/" }, variant: { default: "primary" }, align: { default: "left" } };
  },
  parseHTML() {
    return [{ tag: "div.composer-button", getAttrs: (t) => {
      const e = t.querySelector("a"), n = { label: (e == null ? void 0 : e.textContent) || "Button", href: (e == null ? void 0 : e.getAttribute("href")) || "/", variant: (e == null ? void 0 : e.dataset.variant) || "primary", align: t.dataset.align || "left" };
      return un("button", n) ? n : !1;
    } }];
  },
  renderHTML({ node: t }) {
    return ["div", { class: "composer-button", "data-align": t.attrs.align }, ["a", { class: "composer-button-link", "data-variant": t.attrs.variant, href: un("button", t.attrs) ? t.attrs.href : null }, t.attrs.label]];
  },
  addNodeView() {
    return ja;
  }
}), Jd = Ae.create({
  name: "linkCard",
  group: "rootBlock",
  atom: !0,
  selectable: !0,
  addAttributes() {
    return { title: { default: "Useful link" }, description: { default: "" }, href: { default: "/" } };
  },
  parseHTML() {
    return [{ tag: "a.composer-link-card", priority: 100, getAttrs: (t) => {
      var n, a;
      const e = { title: ((n = t.querySelector(".composer-link-card-title")) == null ? void 0 : n.textContent) || t.textContent || "Useful link", description: ((a = t.querySelector(".composer-link-card-description")) == null ? void 0 : a.textContent) || "", href: t.getAttribute("href") || "/" };
      return un("linkCard", e) ? e : !1;
    } }];
  },
  renderHTML({ node: t }) {
    return ["a", { class: "composer-link-card", href: un("linkCard", t.attrs) ? t.attrs.href : null }, ["strong", { class: "composer-link-card-title" }, t.attrs.title], ["span", { class: "composer-link-card-description" }, t.attrs.description]];
  },
  addNodeView() {
    return ja;
  }
}), Xd = Ae.create({
  name: "embed",
  group: "rootBlock",
  atom: !0,
  selectable: !0,
  addAttributes() {
    return { url: { default: "" }, title: { default: "Embedded content" } };
  },
  parseHTML() {
    return [{ tag: "figure.composer-embed", getAttrs: (t) => {
      const e = jd(t, { url: "", title: "Embedded content" });
      return un("embed", e) ? e : !1;
    } }];
  },
  renderHTML({ node: t }) {
    const e = Fn(t.attrs.url);
    return ["figure", { class: "composer-embed", "data-url": (e == null ? void 0 : e.sourceUrl) || "", "data-title": t.attrs.title }, ["a", { href: (e == null ? void 0 : e.sourceUrl) || null }, t.attrs.title || "Embedded content"]];
  },
  addNodeView() {
    return ja;
  }
}), Yd = [Ud, Gd, Kd, Vd, Jd, Xd], Jo = ["info", "tip", "warning", "success"], Qd = [
  ...[
    ["section", "Section", "Group content with theme-controlled spacing and background", "▤"],
    ["columns", "Columns", "Arrange content side by side", "▥"],
    ["button", "Button", "Add a clear call to action", "↗"],
    ["linkCard", "Link card", "Present a useful link with a description", "▣"],
    ["embed", "Embed", "Add a calendar, membership widget, map or signup link", "◫"]
  ].map(([t, e, n, a]) => ({ id: t, label: e, hint: n, glyph: a, apply: (o) => o.command(Od(t)) })),
  { id: "paragraph", label: "Text", hint: "Just start writing", glyph: "T", apply: (t) => t.setParagraph() },
  { id: "heading1", label: "Display heading", hint: "The main title of a landing page", glyph: "H₁", apply: (t) => t.setHeading({ level: 1 }) },
  { id: "heading2", label: "Heading", hint: "Start a new section", glyph: "H₂", apply: (t) => t.setHeading({ level: 2 }) },
  { id: "heading3", label: "Subheading", hint: "A little more structure", glyph: "H₃", apply: (t) => t.setHeading({ level: 3 }) },
  { id: "bulletList", label: "Bullet list", hint: "A list without an order", glyph: "•", apply: (t) => t.toggleBulletList() },
  { id: "orderedList", label: "Numbered list", hint: "One thing after another", glyph: "1.", apply: (t) => t.toggleOrderedList() },
  { id: "taskList", label: "Checklist", hint: "Tasks you can tick off", glyph: "☑", apply: (t) => t.toggleTaskList() },
  { id: "image", label: "Image", hint: "Upload a picture with a caption", glyph: "▧", action: "image" },
  { id: "gallery", label: "Gallery", hint: "Arrange reusable images in a grid or slideshow", glyph: "▥", action: "gallery" },
  { id: "file", label: "File", hint: "Upload or reuse a PDF document", glyph: "⇩", action: "file" },
  { id: "video", label: "Video", hint: "Embed a YouTube or Vimeo video", glyph: "▶", action: "video" },
  { id: "patterns", label: "Patterns", hint: "Insert saved blocks from your library", glyph: "▣", action: "patterns" },
  { id: "table", label: "Table", hint: "Compare ideas in rows and columns", glyph: "▦", apply: (t) => t.insertTable({ rows: 3, cols: 3, withHeaderRow: !0 }) },
  { id: "callout", label: "Callout", hint: "Highlight a note, tip, or warning", glyph: "!", apply: (t) => t.toggleWrap("callout", { tone: "info" }) },
  { id: "blockquote", label: "Quote", hint: "Make a thought stand out", glyph: "“", apply: (t) => t.toggleBlockquote() },
  { id: "codeBlock", label: "Code", hint: "Keep code as code", glyph: "</>", apply: (t) => t.toggleCodeBlock() },
  { id: "horizontalRule", label: "Divider", hint: "Give your ideas some space", glyph: "—", apply: (t) => t.setHorizontalRule() }
];
function Co(t) {
  return !t || t.length > 2e3 || /[\x00-\x20\x7f\\\\]/.test(t) ? !1 : t.startsWith("#") || t.startsWith("/") && !t.startsWith("//") || /^(https?:\/\/[^/]+|mailto:[^@]+@[^@]+)/i.test(t);
}
const Xo = [
  ["gray", "Gray", "#687466"],
  ["brown", "Brown", "#8b6244"],
  ["orange", "Orange", "#a95b26"],
  ["green", "Green", "#2f704c"],
  ["blue", "Blue", "#3169a4"],
  ["purple", "Purple", "#7952a1"],
  ["red", "Red", "#b54040"],
  ["pink", "Pink", "#a5437e"]
], Yo = [
  ["gray", "Gray", "#edf0ea"],
  ["brown", "Brown", "#efe2d4"],
  ["orange", "Orange", "#fff0d5"],
  ["yellow", "Yellow", "#fff2ad"],
  ["green", "Green", "#e0f1df"],
  ["blue", "Blue", "#dfedfb"],
  ["purple", "Purple", "#ece4f7"],
  ["pink", "Pink", "#fae2ef"]
];
function es(t, e, n, a) {
  return It.create({
    name: t,
    addAttributes() {
      return { tone: {
        default: n[0][0],
        parseHTML: (o) => n.some(([r]) => r === o.getAttribute(e)) ? o.getAttribute(e) : n[0][0],
        renderHTML: (o) => ({ [e]: o.tone })
      } };
    },
    parseHTML() {
      return [{ tag: a + "[" + e + "]" }];
    },
    renderHTML({ HTMLAttributes: o }) {
      return [a, o, 0];
    }
  });
}
const Zd = es("textColor", "data-text-color", Xo, "span"), $d = es("highlight", "data-highlight", Yo, "mark"), eh = It.create({
  name: "superscript",
  excludes: "subscript",
  parseHTML() {
    return [{ tag: "sup" }];
  },
  renderHTML() {
    return ["sup", 0];
  }
}), th = It.create({
  name: "subscript",
  excludes: "superscript",
  parseHTML() {
    return [{ tag: "sub" }];
  },
  renderHTML() {
    return ["sub", 0];
  }
});
function nh(t, e) {
  return ({ state: n, tr: a, dispatch: o }) => {
    const r = n.doc.childCount;
    if (!Number.isInteger(t) || !Number.isInteger(e) || t < 0 || t >= r || e < 0 || e > r) return !1;
    const i = e > t ? e - 1 : e;
    if (i === t) return !1;
    if (o) {
      const s = [];
      n.doc.forEach((u) => s.push(u)), s.splice(i, 0, s.splice(t, 1)[0]);
      let l = 0;
      for (let u = 0; u < i; u++) l += s[u].nodeSize;
      a.replaceWith(0, n.doc.content.size, s), a.setSelection(we.near(a.doc.resolve(l + 1))).scrollIntoView(), o(Oe(a));
    }
    return !0;
  };
}
function $a(t, e = null) {
  return ({ state: n, tr: a, dispatch: o }) => {
    const r = e ?? n.selection.$from.index(0), i = [];
    if (n.doc.forEach((l) => i.push(l)), !i[r]) return !1;
    let s = r;
    if (t === "up" || t === "down") {
      if (s += t === "up" ? -1 : 1, s < 0 || s >= i.length) return !1;
      [i[r], i[s]] = [i[s], i[r]];
    } else if (t === "duplicate")
      s++, i.splice(s, 0, i[r]);
    else if (t === "remove")
      i.splice(r, 1), i.length || i.push(n.schema.nodes.paragraph.create()), s = Math.min(r, i.length - 1);
    else if (t === "after")
      s++, i.splice(s, 0, n.schema.nodes.paragraph.create());
    else return !1;
    if (o) {
      let l = 0;
      for (let u = 0; u < s; u++) l += i[u].nodeSize;
      a.replaceWith(0, n.doc.content.size, i), a.setSelection(we.near(a.doc.resolve(l + 1))).scrollIntoView(), o(Oe(a));
    }
    return !0;
  };
}
const ts = [
  ["paragraph", "Text"],
  ["heading2", "Heading"],
  ["heading3", "Subheading"],
  ["bulletList", "Bullet list"],
  ["orderedList", "Numbered list"],
  ["taskList", "Checklist"],
  ["blockquote", "Quote"],
  ["callout", "Callout"]
], pn = ["bulletList", "orderedList", "taskList"], Nr = (t) => ["paragraph", "heading"].includes(t.type.name), Un = (t) => Array.from({ length: t.childCount }, (e, n) => t.child(n));
function ah(t, e, n) {
  const a = t.type.name;
  if (!["paragraph", "heading", "blockquote", "callout", ...pn].includes(a)) return null;
  let o = pn.includes(a) ? Un(t).flatMap(Un) : ["blockquote", "callout"].includes(a) ? Un(t) : [t], r;
  if (e === "paragraph" || e.startsWith("heading")) {
    if (!o.every(Nr)) return null;
    r = o.map((i) => e === "paragraph" ? n.nodes.paragraph.create({ textAlign: i.attrs.textAlign ?? null }, i.content) : n.nodes.heading.create({ level: Number(e.slice(-1)), textAlign: i.attrs.textAlign ?? null }, i.content));
  } else if (pn.includes(e)) {
    const i = e === "taskList" ? "taskItem" : "listItem";
    let s;
    if (pn.includes(a))
      s = Un(t).map((l) => n.nodes[i].create(
        e === "taskList" ? { checked: l.attrs.checked === !0 } : null,
        l.content
      ));
    else {
      if (!o.every(Nr)) return null;
      s = o.map((l) => n.nodes[i].create(
        e === "taskList" ? { checked: !1 } : null,
        n.nodes.paragraph.create({ textAlign: l.attrs.textAlign ?? null }, l.content)
      ));
    }
    r = [n.nodes[e].create(null, s)];
  } else if (e === "blockquote" || e === "callout") {
    pn.includes(a) && (o = [t]);
    const i = Je.from(o);
    if (!n.nodes[e].validContent(i)) return null;
    r = [n.nodes[e].create(e === "callout" ? { tone: t.attrs.tone || "info" } : null, i)];
  } else return null;
  return r.length === 1 && r[0].eq(t) ? null : r;
}
function oh(t, e) {
  return ({ state: n, tr: a, dispatch: o }) => {
    if (t < 0 || t >= n.doc.childCount) return !1;
    const r = n.doc.child(t), i = ah(r, e, n.schema);
    if (!i) return !1;
    if (o) {
      let s = 0;
      for (let l = 0; l < t; l++) s += n.doc.child(l).nodeSize;
      a.replaceWith(s, s + r.nodeSize, i), a.setSelection(we.near(a.doc.resolve(s + 1))).scrollIntoView(), o(Oe(a));
    }
    return !0;
  };
}
const xo = ["left", "center", "right", "justify"], rh = Xe.create({
  name: "textAlignment",
  addGlobalAttributes() {
    return [{ types: ["paragraph", "heading"], attributes: { textAlign: {
      default: null,
      parseHTML: (t) => {
        const e = t.getAttribute("data-text-align") || t.style.textAlign;
        return xo.includes(e) && e !== "left" ? e : null;
      },
      renderHTML: (t) => xo.includes(t.textAlign) && t.textAlign !== "left" ? { "data-text-align": t.textAlign } : {}
    } } }];
  }
});
function ih(t) {
  return ({ state: e, tr: n, dispatch: a }) => {
    if (!xo.includes(t)) return !1;
    const o = /* @__PURE__ */ new Set();
    for (const r of e.selection.ranges) {
      const i = r.$from.pos, s = r.$to.pos;
      if (i === s)
        for (let l = r.$from.depth; l > 0; l--) {
          const u = r.$from.node(l);
          if (["paragraph", "heading"].includes(u.type.name)) {
            o.add(r.$from.before(l));
            break;
          }
        }
      else
        e.doc.nodesBetween(i, s, (l, u) => {
          ["paragraph", "heading"].includes(l.type.name) && s !== u + 1 && o.add(u);
        });
    }
    if (!o.size) return !1;
    if (a) {
      const r = t === "left" ? null : t;
      for (const i of o) {
        const s = n.doc.nodeAt(i);
        s.attrs.textAlign !== r && n.setNodeMarkup(i, null, { ...s.attrs, textAlign: r });
      }
      n.docChanged && a(Oe(n));
    }
    return !0;
  };
}
function sh(t, e) {
  var a;
  if (!Number.isInteger(e) || e < 0 || e >= t.doc.content.size || !["tableCell", "tableHeader"].includes((a = t.doc.nodeAt(e)) == null ? void 0 : a.type.name)) return null;
  const n = t.selection;
  if (n instanceof ve) {
    let o = !1;
    if (n.forEachCell((r, i) => {
      i === e && (o = !0);
    }), o) return n;
  }
  return ve.create(t.doc, e);
}
function ns(t, e) {
  var o;
  if (!Ba(t)) return !1;
  if (!e) return !0;
  const n = Mt(t), a = [];
  for (let r = n.left; r < n.right; r++) {
    let i = 0;
    for (let s = 0; s < n.map.height && !i; s++) {
      const l = n.map.map[s * n.map.width + r];
      i = ((o = n.table.nodeAt(l).attrs.colwidth) == null ? void 0 : o[r - n.map.findCell(l).left]) || 0;
    }
    a.push(i);
  }
  return Ba(t, (r) => {
    const i = r.selection.$anchorCell.pos, s = r.doc.nodeAt(i);
    r.setNodeMarkup(i, null, { ...s.attrs, colwidth: a.some(Boolean) ? a : null }), e(r);
  });
}
function lh(t, e, n) {
  return ({ editor: a, state: o, tr: r, dispatch: i }) => {
    if ((a == null ? void 0 : a.isEditable) === !1 || !Number.isInteger(t) || t < 0 || t >= r.doc.content.size || !Number.isInteger(e)) return !1;
    const s = r.doc.nodeAt(t);
    if ((s == null ? void 0 : s.type.name) !== "table" || !["right", "below"].includes(n)) return !1;
    const l = xe.get(s), u = e - t - 1;
    if (!l.map.includes(u)) return !1;
    const d = l.findCell(u), h = n === "below" ? d.bottom : d.top, p = n === "right" ? d.right : d.left;
    if (h >= l.height || p >= l.width) return !1;
    r.setSelection(ve.create(r.doc, e, t + 1 + l.map[h * l.width + p]));
    const m = $r({ state: o, transaction: r });
    return ns(m, i ? (f) => i(Oe(f)) : void 0);
  };
}
function So(t, e, n, a) {
  if (!Number.isInteger(e) || e < 0 || e >= t.doc.content.size || !["row", "column"].includes(n) || !Number.isInteger(a)) return null;
  const o = t.doc.nodeAt(e);
  if ((o == null ? void 0 : o.type.name) !== "table") return null;
  const r = xe.get(o);
  if (a < 0 || a >= (n === "row" ? r.height : r.width)) return null;
  const i = r.map[n === "row" ? a * r.width : a], s = t.doc.resolve(e + 1 + i);
  return n === "row" ? ve.rowSelection(s) : ve.colSelection(s);
}
function Pa(t, e) {
  if ((t == null ? void 0 : t.type.name) !== "table" || !["row", "column"].includes(e)) return !1;
  const n = xe.get(t);
  return e === "row" ? n.height < 100 && n.width * (n.height + 1) <= 1e3 : n.width < 20 && (n.width + 1) * n.height <= 1e3;
}
function ch(t, e) {
  return ({ editor: n, state: a, tr: o, dispatch: r }) => {
    if ((n == null ? void 0 : n.isEditable) === !1 || !Number.isInteger(t) || t < 0 || t >= o.doc.content.size) return !1;
    const i = o.doc.nodeAt(t);
    if (!Pa(i, e)) return !1;
    const s = xe.get(i), l = So({ doc: o.doc }, t, e, (e === "row" ? s.height : s.width) - 1);
    o.setSelection(l);
    const u = $r({ state: a, transaction: o }), h = (e === "row" ? Wi : Oi)(u, r ? () => {
    } : void 0);
    if (h && r) {
      const p = xe.get(o.doc.nodeAt(t)), m = p.map[e === "row" ? (p.height - 1) * p.width : p.width - 1];
      o.setSelection(we.near(o.doc.resolve(t + 2 + m))), r(Oe(o));
    }
    return h;
  };
}
function uh(t) {
  return ({ state: e, tr: n, dispatch: a }) => {
    if (!["upper", "lower", "title"].includes(t)) return !1;
    const o = e.selection, r = [];
    if (o.empty && o.$from.parent.isTextblock)
      r.push({ from: o.$from.start(), to: o.$from.end() });
    else for (const s of o.ranges) r.push({ from: s.$from.pos, to: s.$to.pos });
    const i = [];
    for (const s of r)
      e.doc.nodesBetween(s.from, s.to, (l, u) => {
        if (!l.isTextblock) return;
        const d = Math.max(s.from, u + 1), h = Math.min(s.to, u + 1 + l.content.size);
        if (d >= h) return !1;
        const p = e.doc.textBetween(d, h, "", "￼"), m = p.toLowerCase(), f = p.toUpperCase(), g = new Set(t === "title" ? [...new Intl.Segmenter("en", { granularity: "word" }).segment(p)].filter((_) => _.isWordLike).map((_) => _.index) : []), b = /* @__PURE__ */ new Map();
        let w = 0, y = 0, B = 0;
        for (const _ of p) {
          const L = _.toLowerCase().length, te = _.toUpperCase().length;
          b.set(w, t === "upper" ? f.slice(B, B + te) : t === "title" && g.has(w) ? _.toUpperCase() : m.slice(y, y + L)), w += _.length, y += L, B += te;
        }
        return e.doc.nodesBetween(d, h, (_, L) => {
          if (!_.isText) return;
          const te = Math.max(d, L), X = Math.min(h, L + _.nodeSize), j = _.text.slice(te - L, X - L);
          let A = "", O = te - d;
          for (const C of j)
            A += b.get(O) ?? C, O += C.length;
          A !== j && i.push({ from: te, to: X, text: A, marks: _.marks });
        }), !1;
      });
    if (!i.length) return !1;
    if (a) {
      for (const l of i.reverse()) n.replaceWith(l.from, l.to, e.schema.text(l.text, l.marks));
      const s = r[0];
      n.setSelection(we.create(n.doc, n.mapping.map(s.from, -1), n.mapping.map(r.at(-1).to, 1))), a(Oe(n));
    }
    return !0;
  };
}
const dh = [
  ["em-dash", "Em dash", "—", "dash punctuation"],
  ["en-dash", "En dash", "–", "range dash punctuation"],
  ["ellipsis", "Ellipsis", "…", "dots punctuation"],
  ["copyright", "Copyright", "©", "copyright legal"],
  ["trademark", "Trademark", "™", "brand legal"],
  ["degree", "Degree sign", "°", "temperature angle"],
  ["arrow", "Right arrow", "→", "arrow direction"],
  ["check", "Check mark", "✓", "tick done"],
  ["sparkles", "Sparkles", "✨", "emoji sparkle"],
  ["lightbulb", "Light bulb", "💡", "emoji idea"],
  ["warning", "Warning sign", "⚠", "emoji warning"],
  ["heart", "Heart", "♥", "emoji love"]
], as = (t) => typeof t == "string" && /^[a-z][a-z0-9_.-]{0,79}$/.test(t), os = (t) => typeof t == "string" && /^[a-z][a-zA-Z0-9_]{0,39}$/.test(t), Dr = (t) => t === null ? "" : String(t);
function dn(t) {
  return !t || typeof t != "object" || Array.isArray(t) ? {} : Object.fromEntries(Object.entries(t).slice(0, 20).filter(
    ([e, n]) => os(e) && (n === null || typeof n == "boolean" || typeof n == "string" && n.length <= 500 || typeof n == "number" && Number.isFinite(n))
  ));
}
function hh(t) {
  const e = /* @__PURE__ */ new Set();
  return t.map((n) => {
    if (!as(n == null ? void 0 : n.name) || !n.label || e.has(n.name)) throw new Error("Custom blocks need unique names and labels.");
    return e.add(n.name), { ...n, maxInstances: Number.isInteger(n.maxInstances) ? Math.max(1, Math.min(10, n.maxInstances)) : 10, defaults: dn(n.defaults), fields: (n.fields || []).filter(
      (a) => os(a.key) && ["select", "number", "checkbox", "text", "textarea"].includes(a.type)
    ) };
  });
}
const rs = (t) => {
  var e;
  return ((e = t == null ? void 0 : t.storage.dynamicBlock) == null ? void 0 : e.definitions) || [];
}, $t = (t, e) => rs(t).find((n) => n.name === e);
function Ha(t, e) {
  const n = [];
  return t.descendants((a) => {
    a.type.name === "dynamicBlock" && a.attrs.name === e.name && n.push({ ...e.defaults, ...a.attrs.settings });
  }), n;
}
function is(t, e, n = {}) {
  var a;
  return { ...t.defaults, ...dn((a = t.defaultsForDocument) == null ? void 0 : a.call(t, { document: e })), ...dn(n) };
}
function ss(t, e) {
  const n = Ha(t, e);
  let a = 0;
  return t.descendants((o) => {
    o.type.name === "dynamicBlock" && a++;
  }), a <= 10 && n.length <= e.maxInstances && (!e.validateInstances || e.validateInstances(n));
}
function Qo(t, e, n = t == null ? void 0 : t.state.doc) {
  const a = $t(t, e);
  if (!a || !n) return !1;
  const o = Ha(n, a);
  let r = 0;
  return n.descendants((i) => {
    i.type.name === "dynamicBlock" && r++;
  }), r < 10 && o.length < a.maxInstances && (!a.validateInstances || a.validateInstances([...o, is(a, n)]));
}
const ph = (t, e) => {
  var n;
  return ((n = $t(t, e.attrs.name)) == null ? void 0 : n.label) || "Unavailable block";
};
function mh(t, e = {}) {
  return ({ editor: n, state: a, tr: o, dispatch: r }) => {
    const i = $t(n, t);
    if (!(n != null && n.isEditable) || !i || !a.schema.nodes.dynamicBlock || !Qo(n, t, o.doc)) return !1;
    const s = a.schema.nodes.dynamicBlock.create({ name: t, settings: is(i, o.doc, e) }), l = a.schema.nodes.paragraph.create();
    return !Sn(o, [s, l]) || !ss(o.doc, i) ? !1 : (r && r(Oe(o.scrollIntoView())), !0);
  };
}
function fh(t, e) {
  return ({ editor: n, state: a, tr: o, dispatch: r }) => {
    if (!(n != null && n.isEditable) || !Number.isInteger(t) || t < 0 || t >= a.doc.content.size || !["doc", "section", "column"].includes(a.doc.resolve(t).parent.type.name)) return !1;
    const i = a.doc.nodeAt(t);
    if ((i == null ? void 0 : i.type.name) !== "dynamicBlock" || !$t(n, i.attrs.name)) return !1;
    const s = { ...i.attrs.settings, ...dn(e) };
    return JSON.stringify(s) === JSON.stringify(i.attrs.settings) || (o.setNodeMarkup(t, null, { ...i.attrs, settings: s }), !ss(o.doc, $t(n, i.attrs.name))) ? !1 : (r && r(Oe(o)), !0);
  };
}
class gh {
  constructor({ node: e, editor: n, getPos: a, storage: o, view: r }) {
    var h;
    Object.assign(this, { node: e, editor: n, getPos: a, storage: o, view: r });
    const i = r.dom.ownerDocument;
    this.document = i, this.dom = i.createElement("section"), this.dom.className = "dynamic-block-node", this.dom.contentEditable = "false", this.dom.dataset.type = "dynamicBlock";
    const s = i.createElement("div");
    s.className = "dynamic-block-heading", this.label = i.createElement("strong");
    const l = i.createElement("span");
    l.className = "dynamic-block-badge", l.textContent = "Live content", s.append(this.label, l), this.preview = i.createElement("div"), this.preview.className = "dynamic-block-preview", this.options = i.createElement("details"), this.options.className = "dynamic-block-settings";
    const u = i.createElement("summary");
    u.textContent = "Block settings", this.controls = i.createElement("div"), this.controls.className = "dynamic-block-fields", this.options.append(u, this.controls);
    const d = (h = this.definition()) == null ? void 0 : h.help;
    if (d) {
      const p = i.createElement("p");
      p.textContent = d, p.className = "dynamic-block-help", this.options.append(p);
    }
    this.dom.append(s, this.preview, this.options), this.fields = [], this.renderFields(), this.refresh(), o.views.add(this);
  }
  definition() {
    return $t(this.editor, this.node.attrs.name);
  }
  renderFields() {
    const e = this.definition();
    for (const n of (e == null ? void 0 : e.fields) || []) {
      const a = this.document.createElement("label"), o = this.document.createElement("span");
      o.textContent = n.label;
      const r = this.document.createElement(n.type === "select" ? "select" : n.type === "textarea" ? "textarea" : "input");
      if (n.type === "select") for (const i of n.options || []) {
        const s = this.document.createElement("option");
        s.value = Dr(i.value), s.textContent = i.label, r.append(s);
      }
      else
        n.type !== "textarea" && (r.type = n.type), (n.type === "text" || n.type === "textarea") && (r.maxLength = Number.isInteger(n.maxLength) ? Math.max(1, Math.min(500, n.maxLength)) : 500, n.type === "textarea" && (r.rows = 3)), n.type === "number" && (n.min !== void 0 && (r.min = String(n.min)), n.max !== void 0 && (r.max = String(n.max)), r.step = String(n.step || 1));
      r.dataset.setting = n.key, r.addEventListener("change", () => {
        if (!this.editor.isEditable) {
          this.refreshControls();
          return;
        }
        let i = n.type === "checkbox" ? r.checked : r.value;
        if ((n.type === "text" || n.type === "textarea") && i.length > r.maxLength) {
          this.refreshControls();
          return;
        }
        if (n.type === "number") {
          if (i = Number(i), !Number.isFinite(i) || !Number.isInteger(i)) {
            this.refreshControls();
            return;
          }
          n.min !== void 0 && (i = Math.max(n.min, i)), n.max !== void 0 && (i = Math.min(n.max, i));
        }
        if (n.type === "select") {
          const l = (n.options || []).find((u) => Dr(u.value) === i);
          if (!l) return;
          i = l.value;
        }
        const s = this.getPos();
        typeof s == "number" && this.editor.commands.command(fh(s, { [n.key]: i })), this.refreshControls();
      }), a.append(o, r), this.controls.append(a), this.fields.push({ field: n, input: r });
    }
    this.options.hidden = !this.fields.length;
  }
  refreshControls() {
    var e;
    for (const { field: n, input: a } of this.fields) {
      const o = Object.hasOwn(this.node.attrs.settings, n.key) ? this.node.attrs.settings[n.key] : (e = this.definition()) == null ? void 0 : e.defaults[n.key];
      a.disabled = !(this.editor.options.editable && this.view.editable), n.type === "checkbox" ? a.checked = o === !0 : a.value = String(o ?? "");
    }
  }
  refresh() {
    var a;
    const e = this.definition();
    this.dom.dataset.blockName = this.node.attrs.name, this.label.textContent = (e == null ? void 0 : e.label) || "Unavailable block: " + this.node.attrs.name, this.preview.replaceChildren();
    const n = (a = e == null ? void 0 : e.renderPreview) == null ? void 0 : a.call(e, { node: this.node, document: this.document });
    if (n && n.ownerDocument === this.document && typeof n.nodeType == "number") this.preview.append(n);
    else {
      const o = this.document.createElement("p");
      o.textContent = e ? "Live content appears here when you preview or publish." : "This block is preserved. Its plugin or editor extension is unavailable. Re-enable it to edit this block.", this.preview.append(o);
    }
    this.refreshControls();
  }
  update(e) {
    if (e.type.name !== "dynamicBlock" || e.attrs.name !== this.node.attrs.name) return !1;
    const n = JSON.stringify(e.attrs) !== JSON.stringify(this.node.attrs);
    return this.node = e, n ? this.refresh() : this.refreshControls(), !0;
  }
  selectNode() {
    this.dom.classList.add("ProseMirror-selectednode");
  }
  deselectNode() {
    this.dom.classList.remove("ProseMirror-selectednode");
  }
  stopEvent(e) {
    var n, a;
    return !!((a = (n = e.target).closest) != null && a.call(n, ".dynamic-block-settings"));
  }
  ignoreMutation() {
    return !0;
  }
  destroy() {
    this.storage.views.delete(this);
  }
}
const bh = Ae.create({
  name: "dynamicBlock",
  group: "rootBlock",
  atom: !0,
  selectable: !0,
  draggable: !0,
  addOptions() {
    return { customBlocks: [] };
  },
  addStorage() {
    return { definitions: hh(this.options.customBlocks), views: /* @__PURE__ */ new Set() };
  },
  addAttributes() {
    return { name: { default: "" }, settings: { default: {} } };
  },
  parseHTML() {
    return [{
      tag: 'section[data-type="dynamicBlock"]',
      getAttrs: (t) => {
        if (!as(t.dataset.blockName)) return !1;
        try {
          return { name: t.dataset.blockName, settings: dn(JSON.parse(t.dataset.blockSettings || "{}")) };
        } catch {
          return !1;
        }
      }
    }];
  },
  renderHTML({ node: t }) {
    return ["section", { "data-type": "dynamicBlock", "data-block-name": t.attrs.name, "data-block-settings": JSON.stringify(dn(t.attrs.settings)) }, "Live content: " + t.attrs.name];
  },
  addNodeView() {
    return (t) => new gh({ ...t, storage: this.storage });
  },
  addProseMirrorPlugins() {
    const t = this.storage;
    return [new je({
      filterTransaction: (e, n) => {
        if (!e.docChanged) return !0;
        let a = 0;
        return e.doc.descendants((o) => {
          o.type.name === "dynamicBlock" && a++;
        }), a > 10 ? !1 : t.definitions.every((o) => {
          const r = Ha(e.doc, o), i = Ha(n.doc, o);
          return (r.length <= o.maxInstances || r.length <= i.length) && (!o.validateInstances || o.validateInstances(r));
        });
      },
      view: () => ({ update: () => {
        for (const e of t.views) e.refreshControls();
      } })
    })];
  }
}), mn = (t, e, n, a, o = "") => ({ id: t, label: e, glyph: n, group: "Formatting", hint: "Format selected text or what you type next", keywords: o, apply: (r) => r[a]() }), ls = [
  ...Qd.map((t) => ({ ...t, group: "Blocks", external: t.action || null })),
  { id: "heading4", label: "Small heading", glyph: "H₄", group: "Blocks", hint: "Heading level 4", apply: (t) => t.setHeading({ level: 4 }) },
  mn("bold", "Bold", "B", "toggleBold", "strong"),
  mn("italic", "Italic", "I", "toggleItalic", "emphasis"),
  mn("underline", "Underline", "U", "toggleUnderline"),
  mn("strike", "Strikethrough", "S", "toggleStrike", "strike crossed out"),
  mn("code", "Inline code", "‹›", "toggleCode", "monospace"),
  { id: "link", label: "Link", glyph: "↗", group: "Formatting", hint: "Add or edit a link", external: "link", apply: (t, e) => t.extendMarkRange("link").setLink({ href: e.href }) },
  { id: "unlink", label: "Remove link", glyph: "↗", group: "Formatting", hint: "Keep the text and remove its link", apply: (t) => t.extendMarkRange("link").unsetLink() },
  ...[["superscript", "Superscript", "x²"], ["subscript", "Subscript", "x₂"]].map(([t, e, n]) => ({ id: t, label: e, glyph: n, group: "Formatting", hint: "Format selected text or what you type next", apply: (a) => a.toggleMark(t) })),
  { id: "clearFormatting", label: "Clear formatting", glyph: "Tx", group: "Formatting", hint: "Remove inline styles and links", keywords: "reset plain", apply: (t) => t.unsetAllMarks() },
  ...Xo.map(([t, e, n]) => ({ id: "textColor:" + t, label: e + " text", glyph: "A", color: n, group: "Text color", hint: "Set text color to " + e.toLowerCase(), apply: (a) => a.setMark("textColor", { tone: t }) })),
  { id: "defaultTextColor", label: "Default text color", glyph: "A", group: "Text color", hint: "Reset text color", apply: (t) => t.unsetMark("textColor") },
  ...Yo.map(([t, e, n]) => ({ id: "highlight:" + t, label: e + " highlight", glyph: "▰", color: n, group: "Highlight", hint: "Highlight text in " + e.toLowerCase(), apply: (a) => a.setMark("highlight", { tone: t }) })),
  { id: "removeHighlight", label: "Remove highlight", glyph: "▱", group: "Highlight", hint: "Remove the highlight background", apply: (t) => t.unsetMark("highlight") },
  ...["left", "center", "right", "justify"].map((t) => ({ id: "align:" + t, label: t === "justify" ? "Justify text" : "Align " + t, glyph: { left: "≡", center: "≡", right: "≡", justify: "☰" }[t], group: "Alignment", hint: "Align selected paragraphs and headings", apply: (e) => e.command(ih(t)) })),
  ...[["upperCase", "Uppercase", "upper"], ["lowerCase", "Lowercase", "lower"], ["titleCase", "Title case", "title"]].map(([t, e, n]) => ({ id: t, label: e, glyph: "Aa", group: "Writing", hint: "Change selected text, or the current paragraph", keywords: "case transform", apply: (a) => a.command(uh(n)) })),
  ...dh.map(([t, e, n, a]) => ({ id: "symbol:" + t, label: e, glyph: n, group: "Symbols", hint: "Insert " + n, keywords: "special character " + a, apply: (o) => o.insertContent({ type: "text", text: n }) })),
  { id: "blockAfter", label: "Add text below", glyph: "＋", group: "Block actions", hint: "Add a paragraph below the whole block", apply: (t) => t.command($a("after")) },
  { id: "blockDuplicate", label: "Duplicate block", glyph: "⧉", group: "Block actions", hint: "Duplicate the whole block", apply: (t) => t.command($a("duplicate")) },
  { id: "blockRemove", label: "Delete block", glyph: "×", group: "Block actions", hint: "Delete the whole block · Undo to restore", danger: !0, apply: (t) => t.command($a("remove")) },
  ...ts.map(([t, e]) => ({ id: "convert:" + t, label: "Convert to " + e.toLowerCase(), glyph: "↪", group: "Turn into", hint: "Convert the whole block while preserving its content", apply: (n) => n.command((a) => oh(a.state.selection.$from.index(0), t)(a)) })),
  ...[["row", "Append row"], ["column", "Append column"]].map(([t, e]) => ({ id: "tableAppend:" + t, label: e, glyph: "＋", group: "Table", hint: "Add at the bottom or right edge of this table", requires: "table", grow: t, apply: (n) => n.command(vh(t)) })),
  ...Jo.map((t) => ({ id: "callout:" + t, label: t[0].toUpperCase() + t.slice(1) + " callout", glyph: "!", group: "Block actions", hint: "Change this callout’s style", requires: "callout", apply: (e) => e.updateAttributes("callout", { tone: t }) })),
  ...[
    ["tableRowBefore", "Insert row above", "addRowBefore", "row"],
    ["tableRowAfter", "Insert row below", "addRowAfter", "row"],
    ["tableColumnBefore", "Insert column before", "addColumnBefore", "column"],
    ["tableColumnAfter", "Insert column after", "addColumnAfter", "column"],
    ["tableDeleteRow", "Delete row", "deleteRow"],
    ["tableDeleteColumn", "Delete column", "deleteColumn"],
    ["tableToggleHeading", "Toggle heading cells", "toggleHeaderCell"],
    ["tableSplit", "Split cell", "splitCell"]
  ].map(([t, e, n, a]) => ({ id: t, label: e, glyph: "▦", group: "Table", hint: "Edit the table at the cursor", requires: "table", grow: a, danger: e.startsWith("Delete"), apply: (o) => o[n]() })),
  { id: "tableMerge", label: "Merge selected cells", glyph: "▦", group: "Table", hint: "Merge a rectangular cell selection", requires: "table", apply: (t) => t.command(({ state: e, dispatch: n }) => ns(e, n)) },
  ...[["right", "Merge with cell to right"], ["below", "Merge with cell below"]].map(([t, e]) => ({ id: "tableMerge:" + t, label: e, glyph: "▦", group: "Table", hint: "Merge an adjacent cell and keep all text", requires: "table", apply: (n) => n.command(_h(t)) })),
  { id: "imageDetails", label: "Image details", glyph: "▧", group: "Block actions", hint: "Edit image, alternative text, caption, and size", requires: "image", external: "imageDetails" },
  ...["file", "video", "gallery"].map((t) => ({ id: t + "Details", label: t === "file" ? "File details" : t === "gallery" ? "Gallery details" : "Video details", glyph: t === "file" ? "⇩" : t === "gallery" ? "▥" : "▶", group: "Block actions", hint: "Replace this " + t + " or edit its details", requires: t, external: t + "Details" })),
  { id: "undo", label: "Undo", glyph: "↶", group: "History", hint: "Undo your last edit", apply: (t) => t.undo() },
  { id: "redo", label: "Redo", glyph: "↷", group: "History", hint: "Redo your last undone edit", apply: (t) => t.redo() },
  { id: "find", label: "Find and replace", glyph: "⌕", group: "Editor", hint: "Search and replace document content", keywords: "search", external: "find" }
], yh = new Map(ls.map((t) => [t.id, t]));
function Zo(t) {
  return rs(t).map((e) => ({
    id: "dynamic:" + e.name,
    label: e.label,
    glyph: e.glyph || "▦",
    group: "Blocks",
    hint: e.description || "Insert live content",
    keywords: e.keywords || "",
    apply: (n) => n.command(mh(e.name))
  }));
}
const Ke = (t, e = null) => yh.get(t) || Zo(e).find((n) => n.id === t);
function wh(t = "", e = null) {
  const n = t.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return [...ls, ...Zo(e)].filter((a) => {
    const o = a.id.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[:_-]/g, " "), r = /^heading([234])$/.exec(a.id), i = r ? " h" + r[1] + " heading " + r[1] : "", s = (a.label + " " + a.group + " " + a.hint + " " + a.id + " " + o + " " + i + " " + (a.keywords || "")).toLowerCase();
    return n.every((l) => s.includes(l));
  });
}
const kh = {
  slash: ["Blocks"],
  selection: ["Formatting", "Text color", "Highlight", "Writing"],
  toolbar: ["Blocks", "Formatting", "Text color", "Highlight", "Alignment", "Writing", "Symbols", "History", "Editor"],
  symbols: ["Symbols"]
};
function cs(t, e = "", n = null) {
  const a = kh[t] || [];
  return wh(e, n).filter((o) => a.includes(o.group));
}
function zt(t, e = null) {
  return { bookmark: t.selection.getBookmark(), range: e ? { ...e } : null };
}
function Or(t, e) {
  return !t || !e.docChanged ? t : { ...t, bookmark: t.bookmark.map(e.mapping), range: t.range ? { from: e.mapping.map(t.range.from, -1), to: e.mapping.map(t.range.to, 1) } : null };
}
function Mo(t, e) {
  return e ? t.command(({ tr: n }) => (n.setSelection(e.bookmark.resolve(n.doc)), e.range && e.range.to > e.range.from && n.delete(e.range.from, e.range.to), !0)) : t;
}
function $o(t) {
  const e = t.selection.$anchorCell || t.selection.$from;
  let n, a, o;
  for (let r = e.depth; r > 0; r--)
    e.node(r).type.name === "table" && (n = e.before(r), a = e.node(r)), ["tableCell", "tableHeader"].includes(e.node(r).type.name) && (o = e.before(r));
  return t.selection.$anchorCell && (o = e.pos), a && o !== void 0 ? { table: a, tablePos: n, cellPos: o } : null;
}
function vh(t) {
  return (e) => {
    const n = $o(e.state);
    return !!n && ch(n.tablePos, t)(e);
  };
}
function _h(t) {
  return (e) => {
    const n = $o(e.state);
    return !!n && lh(n.tablePos, n.cellPos, t)(e);
  };
}
function Ch(t, e, n) {
  var a, o;
  if (t.id === "blockDuplicate") {
    const r = e.doc.maybeChild(e.selection.$from.index(0));
    if ((r == null ? void 0 : r.type.name) === "dynamicBlock" && !Qo(n, r.attrs.name, e.doc)) return !1;
  }
  if (t.requires === "table") {
    const r = $o(e);
    if (!r || t.grow && !Pa(r.table, t.grow)) return !1;
  } else if (t.requires) {
    let r = ((a = e.selection.node) == null ? void 0 : a.type.name) === t.requires;
    for (let i = e.selection.$from.depth; i > 0; i--) e.selection.$from.node(i).type.name === t.requires && (r = !0);
    if (((o = e.doc.child(e.selection.$from.index(0))) == null ? void 0 : o.type.name) === t.requires && (r = !0), !r) return !1;
  }
  return !0;
}
function Ze(t, e, n = null) {
  const a = Ke(e, t);
  if (!t || !a || !t.isEditable) return !1;
  let o = Mo(t.can().chain(), n).command(({ state: r }) => Ch(a, r, t));
  return a.external === "link" ? a.apply(o, { href: "https://example.test" }).run() : a.external ? o.run() : a.apply(o, {}).run();
}
function us(t, e, n = null) {
  if (Ze(t, e, n)) return "";
  const a = Ke(e, t);
  return e.startsWith("dynamic:") && $t(t, e.slice(8)) && !Qo(t, e.slice(8)) ? "This document already contains the maximum number of " + a.label.toLowerCase() + " blocks" : (a == null ? void 0 : a.requires) === "table" ? "Select the relevant table cells first; grid limits also apply" : a != null && a.requires ? "Place the cursor in an " + a.requires + " block" : ["upperCase", "lowerCase", "titleCase"].includes(e) ? "Select text or place the cursor in text that can change case" : "Unavailable for this selection";
}
function Pt(t, e, n = null, a = {}, o = { focus: !0 }) {
  const r = Ke(e, t);
  if (!Ze(t, e, n) || r.external && !r.apply || r.external === "link" && !a.href) return !1;
  if (["undo", "redo"].includes(e) && (n != null && n.range) && n.range.to > n.range.from) {
    Mo(t.chain(), n).command(({ tr: h }) => (h.setMeta("addToHistory", !1), !0)).run();
    const s = t.state.doc, l = e === "undo" ? Vs : Js;
    let u = l(t.state), d = !1;
    for (; u-- > 0; ) {
      const h = l(t.state);
      if (!t.commands[e]() || (d = !0, !s.eq(t.state.doc) || l(t.state) >= h)) break;
    }
    return o.focus !== !1 && t.commands.focus(), d;
  }
  let i = Mo(t.chain(), n);
  return o.focus !== !1 && (i = i.focus()), r.apply(i, a).command(({ tr: s }) => (["undo", "redo"].includes(e) || Oe(s), !0)).run();
}
class xh extends Yi {
  constructor(e, n, a, o, r, i) {
    super(e, n, a, o), this.view = a, this.editor = i, this.getPos = r, this.viewport = this.dom, this.viewport.className = "table-viewport", this.dom = document.createElement("div"), this.dom.className = "table-block", this.dom.append(this.viewport), this.row = 0, this.column = 0, this.rowHandle = this.button("Row actions", "⋮", "table-row-handle", () => this.openAxis("row")), this.colHandle = this.button("Column actions", "⋯", "table-column-handle", () => this.openAxis("column")), this.cellHandle = this.button("Cell actions", "⋯", "table-cell-handle", () => this.openCell()), this.cellPos = null, this.addRow = this.button("Add row to table", "＋", "table-add-row", () => this.grow("row")), this.addColumn = this.button("Add column to table", "＋", "table-add-column", () => this.grow("column")), this.addRow.title = "Add a row at the bottom", this.addColumn.title = "Add a column at the right", this.menu = document.createElement("div"), this.menu.className = "table-context-menu table-ui", this.menu.setAttribute("popover", "auto"), this.menu.setAttribute("role", "menu"), this.menu.contentEditable = "false";
    for (const s of [this.rowHandle, this.colHandle, this.cellHandle]) s.setAttribute("aria-haspopup", "menu");
    this.menu.ontoggle = (s) => {
      this.rowHandle.setAttribute("aria-expanded", String(s.newState === "open" && this.axis === "row")), this.colHandle.setAttribute("aria-expanded", String(s.newState === "open" && this.axis === "column")), this.cellHandle.setAttribute("aria-expanded", String(s.newState === "open" && this.axis === "cell"));
    }, this.dom.append(this.menu), this.onMove = (s) => {
      var d, h;
      const l = (h = (d = s.target).closest) == null ? void 0 : h.call(d, "td,th");
      if (!l || !this.table.contains(l) || this.menu.matches(":popover-open")) return;
      const u = this.getPos();
      if (typeof u == "number")
        try {
          const p = this.view.posAtDOM(l, 0) - 1;
          this.cellPos = p;
          const m = xe.get(this.node).findCell(p - u - 1);
          this.row = m.top, this.column = m.left, this.positionHandles();
        } catch {
        }
    }, this.onScroll = () => {
      this.menu.matches(":popover-open") && this.menu.hidePopover(), this.positionHandles();
    }, this.viewport.addEventListener("pointermove", this.onMove), this.onContext = (s) => {
      var u, d;
      const l = (d = (u = s.target).closest) == null ? void 0 : d.call(u, "td,th");
      !l || !this.table.contains(l) || !this.view.editable || (s.preventDefault(), this.cellPos = this.view.posAtDOM(l, 0) - 1, this.openCell({ left: s.clientX, bottom: s.clientY }));
    }, this.viewport.addEventListener("contextmenu", this.onContext), this.viewport.addEventListener("scroll", this.onScroll), window.addEventListener("scroll", this.onScroll, !0), window.addEventListener("resize", this.onScroll), this.observer = new ResizeObserver(() => this.positionHandles()), this.observer.observe(this.viewport), this.frame = requestAnimationFrame(() => this.positionHandles());
  }
  button(e, n, a, o) {
    const r = document.createElement("button");
    return r.type = "button", r.className = a + " table-ui", r.setAttribute("aria-label", e), r.title = e, r.textContent = n, r.contentEditable = "false", r.addEventListener("mousedown", (i) => i.preventDefault()), r.addEventListener("click", (i) => {
      i.preventDefault(), this.view.editable && o();
    }), this.dom.append(r), r;
  }
  positionHandles() {
    var u, d;
    if (!this.dom.isConnected) return;
    const e = xe.get(this.node);
    this.row = Math.min(this.row, e.height - 1), this.column = Math.min(this.column, e.width - 1);
    const n = this.dom.getBoundingClientRect(), a = (u = this.table.rows[this.row]) == null ? void 0 : u.getBoundingClientRect();
    a && (this.rowHandle.style.top = a.top - n.top + Math.max(0, (a.height - 24) / 2) + "px");
    let o = 0;
    for (const h of ((d = this.table.rows[0]) == null ? void 0 : d.cells) || []) {
      const p = h.colSpan || 1;
      if (this.column >= o && this.column < o + p) {
        const m = h.getBoundingClientRect(), f = m.left + m.width * (this.column - o + 0.5) / p - n.left;
        this.colHandle.style.left = f - 12 + "px", this.colHandle.style.visibility = f < 0 || f > this.viewport.clientWidth ? "hidden" : "";
        break;
      }
      o += p;
    }
    const r = this.getPos(), i = this.view.state.selection.$from;
    let s = this.cellPos;
    s === null && i.depth >= 3 && i.node(1) === this.node && (s = i.before(3)), (s === null || !e.map.includes(s - r - 1)) && (s = r + 1 + e.map[0]), this.cellPos = s;
    const l = this.view.nodeDOM(s);
    if (l instanceof HTMLElement) {
      const h = l.getBoundingClientRect(), p = h.right - n.left - 27;
      this.cellHandle.style.left = p + "px", this.cellHandle.style.top = h.top - n.top + 3 + "px", this.cellHandle.style.visibility = p < 0 || p + 24 > this.viewport.clientWidth ? "hidden" : "";
    }
    this.rowHandle.disabled = this.colHandle.disabled = this.cellHandle.disabled = !this.view.editable, this.addRow.disabled = !this.view.editable || !Pa(this.node, "row"), this.addColumn.disabled = !this.view.editable || !Pa(this.node, "column");
  }
  grow(e) {
    const n = this.getPos();
    if (typeof n != "number") return;
    const a = So(this.view.state, n, e, 0), o = zt({ ...this.view.state, selection: a });
    Pt(this.editor, "tableAppend:" + e, o);
  }
  openAxis(e) {
    this.axis = e;
    const n = this.getPos();
    if (typeof n != "number") return;
    const a = So(this.view.state, n, e, e === "row" ? this.row : this.column);
    if (!a) return;
    this.view.dispatch(this.view.state.tr.setSelection(a));
    const o = e === "row" ? this.rowHandle : this.colHandle, r = e === "row" ? ["tableRowBefore", "tableRowAfter", "tableToggleHeading", "tableDeleteRow"] : ["tableColumnBefore", "tableColumnAfter", "tableToggleHeading", "tableDeleteColumn"];
    this.openMenu(o, e === "row" ? "Row actions" : "Column actions", r, e);
  }
  openCell(e) {
    if (this.axis = "cell", typeof this.getPos() != "number") return;
    const a = sh(this.view.state, this.cellPos);
    a && (this.view.dispatch(this.view.state.tr.setSelection(a)), this.openMenu(this.cellHandle, "Cell actions", [
      "tableMerge",
      "tableMerge:right",
      "tableMerge:below",
      "tableSplit"
    ], null, e));
  }
  openMenu(e, n, a, o, r) {
    var d;
    this.menu.replaceChildren(), this.menu.setAttribute("aria-label", n);
    const i = zt(this.view.state);
    for (const h of a) {
      const p = Ke(h), m = document.createElement("button");
      m.type = "button", m.textContent = p.label, m.setAttribute("role", "menuitem"), m.className = p.danger ? "danger-action" : "", m.disabled = !Ze(this.editor, h, i), m.addEventListener("click", () => {
        this.menu.hidePopover(), this.view.editable && (Pt(this.editor, h, i), this.view.focus());
      }), this.menu.append(m);
    }
    this.menu.onkeydown = (h) => {
      var f;
      const p = [...this.menu.querySelectorAll("button:not(:disabled)")], m = p.indexOf(document.activeElement);
      (h.key === "ArrowDown" || h.key === "ArrowUp") && (h.preventDefault(), (f = p[(m + (h.key === "ArrowDown" ? 1 : -1) + p.length) % p.length]) == null || f.focus()), h.key === "Escape" && (this.menu.hidePopover(), e.focus());
    };
    const s = r || e.getBoundingClientRect();
    this.menu.showPopover();
    const { x: l, y: u } = En(s, this.menu.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight });
    this.menu.style.left = l + "px", this.menu.style.top = u + "px", (d = this.menu.querySelector("button:not(:disabled)")) == null || d.focus();
  }
  update(e) {
    return super.update(e) ? (cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.positionHandles()), !0) : !1;
  }
  stopEvent(e) {
    var n, a;
    return !!((a = (n = e.target).closest) != null && a.call(n, ".table-ui"));
  }
  destroy() {
    cancelAnimationFrame(this.frame), this.observer.disconnect(), this.viewport.removeEventListener("pointermove", this.onMove), this.viewport.removeEventListener("contextmenu", this.onContext), this.viewport.removeEventListener("scroll", this.onScroll), window.removeEventListener("scroll", this.onScroll, !0), window.removeEventListener("resize", this.onScroll), this.menu.matches(":popover-open") && this.menu.hidePopover();
  }
}
const Sh = Zi.extend({
  addNodeView() {
    return ({ node: t, view: e, HTMLAttributes: n, getPos: a, editor: o }) => new xh(t, this.options.cellMinWidth, e, n, a, o);
  }
}), Mh = Xe.create({
  name: "tableInteraction",
  addProseMirrorPlugins() {
    return [new je({ props: {
      attributes: (t) => {
        var e;
        return { class: (e = ut.getState(t)) != null && e.dragging ? "is-resizing-table" : "" };
      },
      decorations: (t) => {
        const e = t.selection;
        if (!(e instanceof ve) || !e.isRowSelection()) return null;
        const n = /* @__PURE__ */ new Map();
        return e.forEachCell((a, o) => {
          const r = t.doc.resolve(o), i = r.before(r.depth);
          n.set(i, r.parent);
        }), ft.create(t.doc, [...n].map(([a, o]) => Ht.node(a, a + o.nodeSize, { class: "table-selected-row" })));
      }
    } })];
  }
}), gn = 20;
function Ut(t, e = Fo) {
  if (!t || !Array.isArray(t.images) || !t.images.length || t.images.length > gn || !["grid", "slideshow"].includes(t.layout ?? "grid") || ![2, 3, 4].includes(t.columns ?? 3) || typeof (t.lightbox ?? !0) != "boolean" || t.galleryId != null && (typeof t.galleryId != "string" || !/^[a-f0-9]{32}$/.test(t.galleryId))) return null;
  const n = [];
  for (const a of t.images) {
    if (!a || !e(a.src) || typeof (a.alt ?? "") != "string" || Array.from(a.alt ?? "").length > 500 || typeof (a.caption ?? "") != "string" || Array.from(a.caption ?? "").length > 1e3) return null;
    n.push({ src: a.src, alt: a.alt ?? "", caption: a.caption ?? "" });
  }
  return { images: n, layout: t.layout ?? "grid", columns: t.columns ?? 3, lightbox: t.lightbox ?? !0, ...t.galleryId != null ? { galleryId: t.galleryId } : {} };
}
function Ah(t, e, n) {
  const a = document.createElement("figure");
  a.className = "content-gallery editor-gallery", a.contentEditable = "false";
  let o = null, r = 0, i = !1, s = null;
  function l(d, h = "", p = !1) {
    if (a.replaceChildren(), !d) {
      a.textContent = "Gallery unavailable";
      return;
    }
    a.dataset.columns = d.columns, a.dataset.galleryLayout = d.layout, d.galleryId ? a.dataset.galleryId = d.galleryId : delete a.dataset.galleryId;
    const m = document.createElement("p");
    m.className = "editor-gallery-label", m.textContent = (h ? h + " · " : "") + (d.galleryId ? "Shared gallery · " : "") + d.images.length + " images · " + (d.layout === "slideshow" ? "Slideshow" : "Grid") + (d.lightbox ? " · Lightbox" : "") + (p ? " · Saved preview" : "");
    const f = document.createElement("div");
    f.className = "gallery-items";
    for (const g of d.images.slice(0, 6)) {
      const b = document.createElement("figure");
      b.className = "gallery-item";
      const w = document.createElement("img");
      w.src = g.src, w.alt = g.alt, w.loading = "lazy", w.decoding = "async", b.append(w), f.append(b);
    }
    if (d.images.length > 6) {
      const g = document.createElement("span");
      g.className = "editor-gallery-more", g.textContent = "+" + (d.images.length - 6) + " more images", f.append(g);
    }
    a.append(m, f);
  }
  function u(d) {
    const h = Ut(d.attrs, e), p = JSON.stringify(h);
    if (p === o) return;
    o = p;
    const m = ++r;
    if (s == null || s.abort(), l(h), !(h != null && h.galleryId) || typeof n != "function") return;
    s = new AbortController();
    const f = s.signal;
    Promise.resolve().then(() => i || m !== r || f.aborted ? null : n(h.galleryId, { signal: f })).then((g) => {
      if (i || m !== r || f.aborted) return;
      const b = Ut({ ...g, galleryId: h.galleryId }, e);
      b ? l(b, typeof g.name == "string" ? g.name : "") : l(h, "", !0);
    }).catch(() => {
      !i && m === r && !f.aborted && l(h, "", !0);
    });
  }
  return u(t), {
    dom: a,
    update(d) {
      return d.type !== t.type ? !1 : (t = d, u(d), !0);
    },
    refresh(d) {
      return i || t.attrs.galleryId !== d ? !1 : (o = null, u(t), !0);
    },
    destroy() {
      i = !0, ++r, s == null || s.abort();
    }
  };
}
const Th = Ae.create({
  name: "gallery",
  group: "rootBlock",
  atom: !0,
  selectable: !0,
  addOptions() {
    return { isImageSource: Fo, resolveGallery: null };
  },
  addStorage() {
    return { previews: /* @__PURE__ */ new Set() };
  },
  addAttributes() {
    return { images: { default: [] }, layout: { default: "grid" }, columns: { default: 3 }, lightbox: { default: !0 }, galleryId: { default: void 0 } };
  },
  parseHTML() {
    return [{ tag: "figure.content-gallery", getAttrs: (t) => {
      const e = Array.from(t.querySelectorAll(".gallery-item")).map((n) => {
        var a, o, r, i;
        return {
          src: n.dataset.gallerySource || ((a = n.querySelector("a")) == null ? void 0 : a.getAttribute("href")) || ((o = n.querySelector("img")) == null ? void 0 : o.getAttribute("src")) || "",
          alt: ((r = n.querySelector("img")) == null ? void 0 : r.getAttribute("alt")) || "",
          caption: ((i = n.querySelector("figcaption")) == null ? void 0 : i.textContent) || ""
        };
      });
      return Ut({ images: e, layout: t.dataset.galleryLayout || "grid", columns: Number(t.dataset.columns || 3), lightbox: t.dataset.galleryLightbox !== "false", galleryId: t.dataset.galleryId || null }, this.options.isImageSource) || !1;
    } }];
  },
  renderHTML({ node: t }) {
    const e = Ut(t.attrs, this.options.isImageSource);
    return [
      "figure",
      { class: "content-gallery", "data-type": "gallery", "data-columns": (e == null ? void 0 : e.columns) || 3, "data-gallery-layout": (e == null ? void 0 : e.layout) || "grid", "data-gallery-lightbox": String((e == null ? void 0 : e.lightbox) ?? !0), ...e != null && e.galleryId ? { "data-gallery-id": e.galleryId } : {} },
      ["div", { class: "gallery-items" }, ...((e == null ? void 0 : e.images) || []).map((n, a) => [
        "figure",
        { class: "gallery-item", "data-gallery-source": n.src },
        ...e.lightbox ? [["a", { href: n.src, "aria-label": n.alt ? "Open " + n.alt : "Open image " + (a + 1) }, ["img", { src: n.src, alt: n.alt, loading: "lazy", decoding: "async" }]]] : [["img", { src: n.src, alt: n.alt, loading: "lazy", decoding: "async" }]],
        ...n.caption ? [["figcaption", n.caption]] : []
      ])]
    ];
  },
  addNodeView() {
    return ({ node: t }) => {
      const e = Ah(t, this.options.isImageSource, this.options.resolveGallery), n = this.storage.previews;
      return n.add(e.refresh), { ...e, destroy() {
        n.delete(e.refresh), e.destroy();
      } };
    };
  }
});
function Lh(t, e) {
  var a;
  if (typeof e != "string" || !/^[a-f0-9]{32}$/.test(e)) return 0;
  let n = 0;
  for (const o of ((a = t == null ? void 0 : t.storage.gallery) == null ? void 0 : a.previews) || []) o(e) && n++;
  return n;
}
function er(t, e) {
  var a;
  const n = ((a = t == null ? void 0 : t.extensionManager.extensions.find((o) => o.name === "gallery")) == null ? void 0 : a.options.isImageSource) || Fo;
  return Ut(e, n);
}
function ds(t, e, n = null) {
  return ({ editor: a, state: o, tr: r, dispatch: i }) => {
    const s = er(a, t);
    if ((a == null ? void 0 : a.isEditable) === !1 || !o.schema.nodes.gallery || !s || !e || !Number.isInteger(e.from) || !Number.isInteger(e.to) || e.from < 0 || e.to < e.from || e.to > o.doc.content.size) return !1;
    if (i) {
      const l = Zr.create({ schema: o.schema, doc: r.doc, selection: r.selection }).tr;
      l.delete(e.from, e.to);
      const u = o.schema.nodes.gallery.create(s), d = o.schema.nodes.paragraph.create();
      if (!Sn(l, [u, d]) || n && !n({ ...l.doc.toJSON(), version: 1 })) return !1;
      for (const h of l.steps) r.step(h);
      r.setSelection(l.selection.getBookmark().resolve(r.doc)).scrollIntoView(), i(Oe(r));
    }
    return !0;
  };
}
function hs(t, e, n = null) {
  return ({ editor: a, state: o, tr: r, dispatch: i }) => {
    if ((a == null ? void 0 : a.isEditable) === !1 || !Number.isInteger(t) || t < 0 || t >= o.doc.childCount || o.doc.child(t).type.name !== "gallery") return !1;
    const s = er(a, { ...o.doc.child(t).attrs, ...e });
    if (!s || JSON.stringify(s) === JSON.stringify(o.doc.child(t).attrs)) return !1;
    if (i) {
      let l = 0;
      for (let d = 0; d < t; d++) l += o.doc.child(d).nodeSize;
      const u = new Eo(r.doc).setNodeMarkup(l, null, s);
      if (n && !n({ ...u.doc.toJSON(), version: 1 })) return !1;
      for (const d of u.steps) r.step(d);
      i(Oe(r));
    }
    return !0;
  };
}
function ps(t, e, n = null) {
  return ({ editor: a, state: o, tr: r, dispatch: i }) => {
    const s = Number.isInteger(t) && t >= 0 && t < o.doc.content.size ? o.doc.nodeAt(t) : null;
    if ((a == null ? void 0 : a.isEditable) === !1 || (s == null ? void 0 : s.type.name) !== "gallery") return !1;
    const l = er(a, { ...s.attrs, ...e });
    if (!l || JSON.stringify(l) === JSON.stringify(s.attrs)) return !1;
    if (i) {
      const u = new Eo(r.doc).setNodeMarkup(t, null, l);
      if (n && !n({ ...u.doc.toJSON(), version: 1 })) return !1;
      for (const d of u.steps) r.step(d);
      i(Oe(r));
    }
    return !0;
  };
}
const Wt = new dt("documentSearch");
function ms(t, e, n = !1, a = !1) {
  const o = [];
  let r = !1;
  if (!e || e.length > 200) return { matches: o, limited: r };
  const i = e.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&"), s = new RegExp(i, n ? "gu" : "giu");
  return t.descendants((l, u) => {
    if (r) return !1;
    if (!l.isTextblock) return;
    const d = l.textBetween(0, l.content.size, "", "￼");
    for (const h of d.matchAll(s)) {
      const p = h.index, m = p + h[0].length;
      if (!(a && (/[\p{L}\p{M}\p{N}_]$/u.test(d.slice(Math.max(0, p - 2), p)) || /^[\p{L}\p{M}\p{N}_]/u.test(d.slice(m, m + 2))))) {
        if (o.length === 5e3) {
          r = !0;
          break;
        }
        o.push({ from: u + 1 + p, to: u + 1 + m });
      }
    }
    return !1;
  }), { matches: o, limited: r };
}
const Eh = Xe.create({
  name: "documentSearch",
  addProseMirrorPlugins() {
    return [new je({
      key: Wt,
      state: {
        init: () => ({ query: "", caseSensitive: !1, wholeWord: !1, index: 0, matches: [], limited: !1 }),
        apply(t, e) {
          const n = t.getMeta(Wt);
          if (!t.docChanged && !n) return e;
          const a = { ...e, ...n };
          return (t.docChanged || (n == null ? void 0 : n.query) !== void 0 || (n == null ? void 0 : n.caseSensitive) !== void 0 || (n == null ? void 0 : n.wholeWord) !== void 0) && Object.assign(a, ms(t.doc, a.query, a.caseSensitive, a.wholeWord)), a.index = a.matches.length ? (a.index % a.matches.length + a.matches.length) % a.matches.length : 0, a;
        }
      },
      props: {
        decorations(t) {
          const e = Wt.getState(t);
          return ft.create(t.doc, e.matches.map((n, a) => Ht.inline(n.from, n.to, { class: "search-match" + (a === e.index ? " search-current" : "") })));
        }
      }
    })];
  }
});
function eo(t, e = !1) {
  return ({ state: n, tr: a, dispatch: o }) => {
    if (!Wt.getState(n)) return !1;
    if (a.setMeta(Wt, t).setMeta("addToHistory", !1), e) {
      const r = { ...Wt.getState(n), ...t }, { matches: i } = ms(n.doc, r.query, r.caseSensitive, r.wholeWord), s = i.length ? (r.index % i.length + i.length) % i.length : 0, l = i[s];
      l && a.setSelection(we.create(a.doc, l.from, l.to)).scrollIntoView();
    }
    return o && o(a), !0;
  };
}
function Fh(t, e = !1) {
  return ({ state: n, tr: a, dispatch: o }) => {
    var s;
    const r = Wt.getState(n);
    if (!(r != null && r.matches.length) || r.limited || t.length > 1e3) return !1;
    const i = e ? r.matches : [r.matches[r.index]];
    if (o) {
      for (const l of [...i].reverse()) {
        const u = ((s = n.doc.resolve(l.from).nodeAfter) == null ? void 0 : s.marks) || [];
        a.replaceWith(l.from, l.to, t ? n.schema.text(t, u) : []);
      }
      a.setSelection(we.near(a.doc.resolve(Math.min(i[0].from + t.length, a.doc.content.size)))).scrollIntoView(), o(Oe(a));
    }
    return !0;
  };
}
const Ao = "(paragraph | heading | bulletList | orderedList | taskList | blockquote | codeBlock)+", zr = "paragraph (paragraph | bulletList | orderedList | taskList)*", Bh = Xe.create({
  name: "trailingNodeOnEdit",
  addProseMirrorPlugins() {
    return [new je({
      filterTransaction(t) {
        return t.docChanged || t.setMeta("skipTrailingNode", !0), !0;
      }
    })];
  }
}), Rh = Ae.create({
  name: "callout",
  group: "block",
  content: Ao,
  defining: !0,
  isolating: !0,
  addAttributes() {
    return { tone: {
      default: "info",
      parseHTML: (t) => Jo.includes(t.dataset.tone) ? t.dataset.tone : "info",
      renderHTML: (t) => ({ "data-tone": t.tone })
    } };
  },
  parseHTML() {
    return [{ tag: "aside[data-tone]" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["aside", Be(t, { class: "content-callout" }), 0];
  }
});
function Ph({ isImageSource: t, isFileSource: e, resolveGallery: n, customBlocks: a = [], mediaDetailsKinds: o = [] } = {}) {
  return [
    Ae.create({ name: "doc", topNode: !0, content: "(block | rootBlock | composerRoot)+" }),
    xu.configure({
      document: !1,
      heading: { levels: [1, 2, 3, 4] },
      listItem: !1,
      link: { openOnClick: !1, autolink: !1, defaultProtocol: "https" }
    }),
    Bh,
    jo.extend({ content: zr }),
    Bi,
    Fi.extend({ content: zr }).configure({
      nested: !0,
      HTMLAttributes: { "data-type": "taskItem" },
      a11y: { checkboxLabel: (r) => "Complete task: " + (r.textContent || "Untitled task") }
    }),
    Nd.configure({ table: !1, tableCell: !1, tableHeader: !1 }),
    Sh.configure({ resizable: !0, renderWrapper: !0, cellMinWidth: 100, handleWidth: 6 }),
    Mh,
    Ji.extend({ content: Ao }),
    Xi.extend({ content: Ao }),
    bh.configure({ customBlocks: a }),
    ...Yd.map((r) => ["section", "column"].includes(r.name) ? r.configure({ mediaDetailsKinds: o }) : r),
    Ys.configure(e ? { isFileSource: e } : {}),
    Xs,
    Th.configure({ ...t ? { isImageSource: t } : {}, resolveGallery: n }),
    Rh,
    Zd,
    $d,
    eh,
    th,
    Qs.configure(t ? { isImageSource: t } : {}),
    Eh,
    rh
  ];
}
const Hh = () => ({ version: 1, type: "doc", content: [{ type: "paragraph" }] });
function Ih({ document: t = Hh(), isImageSource: e, isFileSource: n, resolveGallery: a, customBlocks: o = [], mediaDetailsKinds: r = [], placeholder: i = "Write something, / for blocks, : for emoji…", ...s } = {}) {
  return new Zs({
    ...s,
    content: t,
    extensions: [...Ph({ isImageSource: e, isFileSource: n, resolveGallery: a, customBlocks: o, mediaDetailsKinds: r }), El.configure({ placeholder: i })]
  });
}
function Nh(t) {
  return { ...t.getJSON(), version: 1 };
}
function Dh(t) {
  var n;
  const e = [];
  return t.state.doc.descendants((a, o) => {
    a.type.name === "heading" && e.push({ title: a.textContent || "Untitled heading", level: a.attrs.level, pos: o });
  }), { words: ((n = t.getText().trim().match(/\S+/gu)) == null ? void 0 : n.length) ?? 0, outline: e };
}
function Oh(t, e) {
  const n = t.findIndex((a) => e < (a.top + a.bottom) / 2);
  return n < 0 ? t.length : n;
}
class zh {
  constructor(e, n, a, o) {
    Object.assign(this, { editor: e, host: n, update: a, announce: o }), this.move = (r) => {
      r.pointerId === this.pointerId && (this.x = r.clientX, this.y = r.clientY, !(!this.started && Math.hypot(this.x - this.startX, this.y - this.startY) < 6) && (r.preventDefault(), this.started || this.begin(), this.paint()));
    }, this.up = (r) => {
      r.pointerId === this.pointerId && this.finish(!0);
    }, this.cancel = () => this.finish(!1), this.key = (r) => {
      if (r.key === "Escape") {
        r.preventDefault(), this.finish(!1);
        return;
      }
      if (this.keyboard)
        if (r.key === "ArrowUp" || r.key === "ArrowDown") {
          r.preventDefault(), this.destination = Math.max(0, Math.min(this.editor.state.doc.childCount - 1, this.destination + (r.key === "ArrowUp" ? -1 : 1))), this.boundary = this.destination > this.source ? this.destination + 1 : this.destination, this.paint();
          const i = this.rects()[this.destination];
          (i == null ? void 0 : i.top) < 100 ? window.scrollBy(0, i.top - 120) : (i == null ? void 0 : i.bottom) > window.innerHeight - 70 && window.scrollBy(0, Math.min(i.top - 120, i.bottom - window.innerHeight + 90)), this.announce("Position " + (this.destination + 1) + " of " + this.editor.state.doc.childCount + ". Press Space to drop or Escape to cancel.");
        } else (r.key === " " || r.key === "Enter") && (r.preventDefault(), r.stopPropagation(), this.finish(!0));
    }, this.transaction = ({ transaction: r }) => {
      r.docChanged && this.finish(!1);
    }, this.tick = () => {
      if (!this.started || this.keyboard) return;
      const r = this.y < 90 ? -Math.ceil((90 - this.y) / 5) : this.y > window.innerHeight - 70 ? Math.ceil((this.y - window.innerHeight + 70) / 5) : 0;
      r && (window.scrollBy(0, Math.max(-22, Math.min(22, r))), this.paint()), this.frame = requestAnimationFrame(this.tick);
    };
  }
  rects() {
    const e = [];
    return this.editor.state.doc.forEach((n, a) => e.push(this.editor.view.nodeDOM(a).getBoundingClientRect())), e;
  }
  start(e, n, a, o = !1) {
    !this.editor.isEditable || this.handle || !o && e.button !== 0 || (e.preventDefault(), this.handle = e.currentTarget, this.suppressClick = !1, this.source = this.destination = n, this.label = a, this.keyboard = o, this.pointerId = e.pointerId, this.startX = this.x = e.clientX, this.startY = this.y = e.clientY, this.boundary = n, window.addEventListener("keydown", this.key, !0), window.addEventListener("blur", this.cancel), this.editor.on("transaction", this.transaction), o ? (this.begin(), this.paint()) : (this.handle.setPointerCapture(e.pointerId), window.addEventListener("pointermove", this.move, { passive: !1 }), window.addEventListener("pointerup", this.up), window.addEventListener("pointercancel", this.cancel)));
  }
  begin() {
    this.started = !0, document.body.classList.add("is-dragging-block");
    let e = 0;
    for (let n = 0; n < this.source; n++) e += this.editor.state.doc.child(n).nodeSize;
    this.element = this.editor.view.nodeDOM(e), this.element.classList.add("block-being-dragged"), this.announce(this.label + " picked up. Use arrow keys to choose a position, Space to drop, or Escape to cancel."), this.frame = requestAnimationFrame(this.tick);
  }
  paint() {
    const e = this.rects(), n = this.host.getBoundingClientRect(), a = this.keyboard || this.x >= n.left - 60 && this.x <= n.right + 40;
    this.keyboard || (this.boundary = Oh(e, this.y));
    const o = this.boundary, r = e[o - 1], i = e[o], s = r && i ? (r.bottom + i.top) / 2 : i ? i.top - 5 : r.bottom + 5;
    this.valid = a, this.update({ source: this.source, top: s - n.top, showLine: a && o !== this.source && o !== this.source + 1, label: this.label, x: this.x, y: this.y, keyboard: this.keyboard });
  }
  finish(e) {
    var l, u;
    if (!this.handle) return;
    const { source: n, boundary: a, started: o, valid: r, handle: i, keyboard: s } = this;
    if (this.editor.off("transaction", this.transaction), window.removeEventListener("pointermove", this.move), window.removeEventListener("pointerup", this.up), window.removeEventListener("pointercancel", this.cancel), window.removeEventListener("keydown", this.key, !0), window.removeEventListener("blur", this.cancel), cancelAnimationFrame(this.frame), !s && i.hasPointerCapture(this.pointerId) && i.releasePointerCapture(this.pointerId), (l = this.element) == null || l.classList.remove("block-being-dragged"), document.body.classList.remove("is-dragging-block"), this.handle = null, this.element = null, this.started = !1, this.update(null), this.suppressClick = o && !s, o) {
      const d = e && r && this.editor.isEditable && this.editor.commands.command(nh(n, a));
      this.announce(d ? "Block moved to position " + (a > n ? a : a + 1) + "." : "Block move cancelled."), s && ((u = this.host.querySelectorAll(".block-grip")[d ? a > n ? a - 1 : a : n]) == null || u.focus());
    }
  }
  destroy() {
    this.finish(!1);
  }
}
var Wh = J('<div class="block-drop-line" aria-hidden="true"></div>'), qh = J('<div class="block-drag-preview" aria-hidden="true"> </div>'), jh = J('<div><button type="button" class="block-add" title="Add a block">＋</button> <button type="button" class="block-grip" title="Drag to move · Click for settings" aria-haspopup="menu">⠿</button></div>'), Gn = J('<button type="button" role="menuitem"> </button>'), Uh = J('<button type="button" role="menuitem">‹ Back</button> <span class="context-menu-label menu-section">Turn into</span> <!>', 1), Gh = J('<button type="button" role="menuitem">Turn into<span aria-hidden="true">›</span></button>'), Kh = J('<button type="button" role="menuitem">Save as pattern<span aria-hidden="true">▣</span></button>'), Vh = J('<button type="button" role="menuitem"> <span aria-hidden="true"> </span></button>'), Jh = J('<span class="context-menu-label menu-section">Callout style</span> <!>', 1), Xh = J('<span class="context-menu-label"> </span> <!> <!> <!> <!> <!> <!>', 1), Yh = J('<span class="block-announcement">Drag to move. Click for settings. Press Space to pick up, use arrow keys, then Space to drop. Escape cancels.</span> <span class="block-announcement" role="status" aria-live="polite"> </span> <!> <!> <!> <div class="block-context-menu" popover="auto" role="menu" aria-label="Block settings" tabindex="-1"><!></div>', 1);
function Qh(t, e) {
  const n = Bn();
  gt(e, !0);
  let a = fe(e, "onmedia", 3, null), o = fe(e, "onpattern", 3, null);
  const r = n + "-block-drag-help";
  let i = Q([]), s = Q(-1), l = Q(-1), u = Q(!1), d = Q(0), h = Q(0), p = Q(!1), m = Q([]), f = Q(null), g = Q(""), b, w, y;
  const B = {
    section: "Section",
    columns: "Columns",
    button: "Button",
    linkCard: "Link card",
    embed: "Embed",
    image: "Image",
    file: "File",
    video: "Video",
    paragraph: "Text",
    heading: "Heading",
    table: "Table",
    callout: "Callout",
    bulletList: "Bullet list",
    orderedList: "Numbered list",
    taskList: "Checklist",
    blockquote: "Quote",
    codeBlock: "Code",
    horizontalRule: "Divider"
  }, _ = ["blockAfter", "blockDuplicate", "blockRemove"], L = ue(() => c(i).find((q) => q.index === c(l)));
  function te(q) {
    let Y = 0;
    for (let be = 0; be < q; be++) Y += e.editor.state.doc.child(be).nodeSize;
    return zt({
      ...e.editor.state,
      selection: hn.create(e.editor.state.doc, Y)
    });
  }
  function X(q, Y) {
    e.locked || (Pt(e.editor, "blockAfter", te(Y.index)), e.onblocks(q));
  }
  async function j(q, Y) {
    var be;
    if (!(b != null && b.started)) {
      if (b != null && b.suppressClick) {
        b.suppressClick = !1;
        return;
      }
      k(l, Y.index, !0), k(p, !1), k(m, ts.filter(([Ce]) => Ze(e.editor, "convert:" + Ce, te(c(l))))), y = q.currentTarget.getBoundingClientRect(), await ea(), w.showPopover(), ((Ce) => {
        k(d, Ce.x, !0), k(h, Ce.y, !0);
      })(En(y, w.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight })), (be = w.querySelector('[role="menuitem"]:not(:disabled)')) == null || be.focus();
    }
  }
  async function A() {
    var q;
    k(p, !0), await ea(), ((Y) => {
      k(d, Y.x, !0), k(h, Y.y, !0);
    })(En(y, w.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight })), (q = w.querySelector('[role="menuitem"]')) == null || q.focus();
  }
  function O(q) {
    w.hidePopover(), e.locked || Pt(e.editor, "convert:" + q, te(c(l)));
  }
  function C(q, Y) {
    q.key === " " && !(b != null && b.started) && !e.locked && (b == null || b.start(q, Y.index, Y.label, !0));
  }
  function ie(q) {
    w.hidePopover(), e.locked || Pt(e.editor, q, te(c(l)));
  }
  function T(q) {
    w.hidePopover(), !e.locked && c(L) && Pt(e.editor, "callout:" + q, te(c(l)));
  }
  function R(q) {
    var Ce;
    const Y = [
      ...w.querySelectorAll('[role="menuitem"]:not(:disabled)')
    ], be = Y.indexOf(window.document.activeElement);
    (q.key === "ArrowDown" || q.key === "ArrowUp") && (q.preventDefault(), (Ce = Y[(be + (q.key === "ArrowDown" ? 1 : -1) + Y.length) % Y.length]) == null || Ce.focus());
  }
  en(() => {
    const q = e.editor.view.dom.closest(".tiptap-host");
    b = new zh(
      e.editor,
      q,
      (P) => {
        k(f, P);
      },
      (P) => {
        k(g, P, !0);
      }
    );
    let Y;
    function be() {
      const P = q.getBoundingClientRect(), K = [];
      e.editor.state.doc.forEach((N, pe, he) => {
        const ke = e.editor.view.nodeDOM(pe);
        if (!(ke instanceof HTMLElement)) return;
        const He = ke.getBoundingClientRect();
        K.push({
          index: he,
          pos: pe,
          type: N.type.name,
          label: N.type.name === "dynamicBlock" ? ph(e.editor, N) : B[N.type.name] || "Block",
          top: He.top - P.top + (N.type.name === "table" ? -24 : 1)
        });
      }), k(i, K);
    }
    const Ce = () => {
      cancelAnimationFrame(Y), Y = requestAnimationFrame(be);
    }, ze = (P) => {
      var he;
      if (c(f) || c(u) || P.target.closest(".block-gutter")) return;
      const K = q.getBoundingClientRect(), N = P.clientY - K.top;
      let pe = -1;
      for (let ke = 0; ke < c(i).length; ke++) {
        const He = ((he = c(i)[ke + 1]) == null ? void 0 : he.top) ?? q.offsetHeight;
        if (N >= c(i)[ke].top - 5 && N < He) {
          pe = c(i)[ke].index;
          break;
        }
      }
      k(s, pe, !0);
    }, qe = () => {
      c(u) || k(s, -1);
    }, Pe = (P) => {
      c(u) && !w.contains(P.target) && w.hidePopover();
    }, Se = new ResizeObserver(Ce);
    return Se.observe(e.editor.view.dom), e.editor.on("transaction", Ce), q.addEventListener("pointermove", ze), q.addEventListener("pointerleave", qe), window.addEventListener("resize", Ce), window.addEventListener("scroll", Pe, !0), Ce(), () => {
      b.destroy(), Se.disconnect(), cancelAnimationFrame(Y), e.editor.off("transaction", Ce), q.removeEventListener("pointermove", ze), q.removeEventListener("pointerleave", qe), window.removeEventListener("resize", Ce), window.removeEventListener("scroll", Pe, !0);
    };
  });
  var z = Yh(), W = ot(z), oe = v(W, 2), I = ee(oe, !0), ge = v(oe, 2);
  {
    var We = (q) => {
      var Y = Wh();
      let be;
      ae(() => be = kt(Y, "", be, { top: `${c(f).top ?? ""}px` })), D(q, Y);
    };
    ye(ge, (q) => {
      var Y;
      (Y = c(f)) != null && Y.showLine && q(We);
    });
  }
  var nt = v(ge, 2);
  {
    var it = (q) => {
      var Y = qh();
      let be;
      var Ce = ee(Y);
      ae(
        (ze) => {
          be = kt(Y, "", be, { left: ze, top: `${c(f).y + 16}px` }), $(Ce, `⠿ ${c(f).label ?? ""}`);
        },
        [
          () => `${Math.min(c(f).x + 16, window.innerWidth - 160)}px`
        ]
      ), D(q, Y);
    };
    ye(nt, (q) => {
      c(f) && !c(f).keyboard && q(it);
    });
  }
  var Ye = v(nt, 2);
  Ge(Ye, 17, () => c(i), (q) => q.index, (q, Y) => {
    var be = jh();
    let Ce, ze;
    var qe = H(be), Pe = v(qe, 2);
    ae(() => {
      var Se;
      Ce = qt(be, 1, "block-gutter", null, Ce, {
        revealed: c(s) === c(Y).index || c(u) && c(l) === c(Y).index || ((Se = c(f)) == null ? void 0 : Se.source) === c(Y).index
      }), ze = kt(be, "", ze, { top: `${c(Y).top ?? ""}px` }), qe.disabled = e.locked, Z(qe, "aria-label", "Add block after " + c(Y).label + " " + (c(Y).index + 1)), Pe.disabled = e.locked, Z(Pe, "aria-label", "Settings for " + c(Y).label + " " + (c(Y).index + 1)), Z(Pe, "aria-describedby", r), Z(Pe, "aria-expanded", c(u) && c(l) === c(Y).index);
    }), M("pointerdown", qe, (Se) => Se.preventDefault()), M("click", qe, (Se) => X(Se, c(Y))), M("keydown", Pe, (Se) => C(Se, c(Y))), M("pointerdown", Pe, (Se) => {
      c(u) && w.hidePopover(), e.locked || b == null || b.start(Se, c(Y).index, c(Y).label);
    }), M("click", Pe, (Se) => j(Se, c(Y))), D(q, be);
  });
  var Te = v(Ye, 2);
  let Qe;
  var ht = H(Te);
  {
    var pt = (q) => {
      var Y = Uh(), be = ot(Y), Ce = v(be, 4);
      Ge(Ce, 17, () => c(m), et, (ze, qe) => {
        var Pe = ue(() => Lo(c(qe), 2));
        let Se = () => c(Pe)[0];
        var P = Gn(), K = ee(P, !0);
        ae(
          (N) => {
            P.disabled = e.locked, $(K, N);
          },
          [() => Ke("convert:" + Se()).label]
        ), M("click", P, () => O(Se())), D(ze, P);
      }), M("click", be, () => {
        k(p, !1);
      }), D(q, Y);
    }, Ct = (q) => {
      var Y = Xh(), be = ot(Y), Ce = ee(be), ze = v(be, 2);
      {
        var qe = (le) => {
          var S = Gn(), G = ee(S, !0);
          ae(
            (V) => {
              S.disabled = e.locked, $(G, V);
            },
            [() => Ke("imageDetails").label]
          ), M("click", S, () => {
            var V;
            w.hidePopover(), (V = e.onimage) == null || V.call(e, c(l));
          }), D(le, S);
        };
        ye(ze, (le) => {
          var S;
          ((S = c(L)) == null ? void 0 : S.type) === "image" && e.onimage && le(qe);
        });
      }
      var Pe = v(ze, 2);
      {
        var Se = (le) => {
          var S = Gn(), G = ee(S, !0);
          ae(
            (V) => {
              S.disabled = e.locked, $(G, V);
            },
            [() => Ke(c(L).type + "Details").label]
          ), M("click", S, () => {
            w.hidePopover(), a()(c(L).type, c(l));
          }), D(le, S);
        }, P = ue(() => {
          var le;
          return ["file", "video", "gallery"].includes((le = c(L)) == null ? void 0 : le.type) && a();
        });
        ye(Pe, (le) => {
          c(P) && le(Se);
        });
      }
      var K = v(Pe, 2);
      {
        var N = (le) => {
          var S = Gh();
          M("click", S, A), D(le, S);
        };
        ye(K, (le) => {
          c(m).length && le(N);
        });
      }
      var pe = v(K, 2);
      {
        var he = (le) => {
          var S = Kh();
          ae(() => S.disabled = e.locked), M("click", S, () => {
            w.hidePopover(), o()(c(l));
          }), D(le, S);
        };
        ye(pe, (le) => {
          o() && le(he);
        });
      }
      var ke = v(pe, 2);
      Ge(ke, 17, () => _, et, (le, S) => {
        const G = ue(() => Ke(c(S)));
        var V = Vh();
        let Le;
        var _e = H(V), Ve = v(_e), Me = ee(Ve, !0);
        ae(() => {
          V.disabled = e.locked, Le = qt(V, 1, "", null, Le, { "danger-action": c(G).danger }), $(_e, c(G).label), $(Me, c(G).glyph);
        }), M("click", V, () => ie(c(S))), D(le, V);
      });
      var He = v(ke, 2);
      {
        var mt = (le) => {
          var S = Jh(), G = v(ot(S), 2);
          Ge(G, 17, () => Jo, et, (V, Le) => {
            var _e = Gn(), Ve = ee(_e, !0);
            ae(
              (Me) => {
                _e.disabled = e.locked, $(Ve, Me);
              },
              [() => Ke("callout:" + c(Le)).label]
            ), M("click", _e, () => T(c(Le))), D(V, _e);
          }), D(le, S);
        };
        ye(He, (le) => {
          var S;
          ((S = c(L)) == null ? void 0 : S.type) === "callout" && le(mt);
        });
      }
      ae(() => {
        var le;
        return $(Ce, `${(((le = c(L)) == null ? void 0 : le.label) || "Block") ?? ""} · Drag ⠿ to move`);
      }), D(q, Y);
    };
    ye(ht, (q) => {
      c(p) ? q(pt) : q(Ct, -1);
    });
  }
  rt(Te, (q) => w = q, () => w), ae(() => {
    Z(W, "id", r), $(I, c(g)), Qe = kt(Te, "", Qe, {
      left: `${c(d) ?? ""}px`,
      top: `${c(h) ?? ""}px`
    });
  }), M("keydown", Te, R), $e("toggle", Te, (q) => {
    k(u, q.newState === "open");
  }), D(t, z), bt();
}
_t(["pointerdown", "click", "keydown"]);
function fs(t, e, n = 1) {
  var i, s;
  const a = [...e.querySelectorAll("button:not(:disabled)")], o = a.indexOf(document.activeElement), r = { ArrowDown: n, ArrowUp: -n, ArrowRight: 1, ArrowLeft: -1 }[t.key];
  r !== void 0 ? (t.preventDefault(), (i = a[(o + r + a.length) % a.length]) == null || i.focus()) : (t.key === "Home" || t.key === "End") && (t.preventDefault(), (s = a[t.key === "Home" ? 0 : a.length - 1]) == null || s.focus());
}
var Zh = J('<button type="button"><span></span></button>'), $h = J('<button type="button" class="color-menu-trigger" aria-haspopup="dialog"><span> </span></button> <div class="color-palette" popover="auto" role="dialog" tabindex="-1"><span class="context-menu-label"> </span> <div class="palette-grid"></div> <button type="button" class="palette-reset"> </button></div>', 1);
function Wr(t, e) {
  gt(e, !0);
  let n = fe(e, "highlight", 3, !1), a, o = Q(!1), r = Q(0), i = Q(0);
  const s = ue(() => n() ? "highlight" : "textColor"), l = ue(() => n() ? "Highlight" : "Text color"), u = ue(() => n() ? Yo : Xo), d = ue(() => {
    var C;
    return e.transaction >= 0 ? (C = e.editor) == null ? void 0 : C.getAttributes(c(s)).tone : null;
  }), h = ue(() => {
    var C;
    return ((C = c(u).find(([ie]) => ie === c(d))) == null ? void 0 : C[2]) || (n() ? "#fff2ad" : "#53664e");
  });
  function p(C) {
    var T;
    const ie = C.currentTarget.getBoundingClientRect();
    a.showPopover(), ((R) => {
      k(r, R.x, !0), k(i, R.y, !0);
    })(En(ie, a.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight })), (T = a.querySelector("button")) == null || T.focus();
  }
  function m(C) {
    a.hidePopover(), e.locked || e.onaction(C ? c(s) + ":" + C : n() ? "removeHighlight" : "defaultTextColor");
  }
  var f = $h(), g = ot(f), b = H(g);
  let w, y;
  var B = ee(b, !0), _ = v(g, 2);
  let L;
  var te = H(_), X = ee(te, !0), j = v(te, 2);
  Ge(j, 21, () => c(u), et, (C, ie) => {
    var T = ue(() => Lo(c(ie), 3));
    let R = () => c(T)[0], z = () => c(T)[1], W = () => c(T)[2];
    var oe = Zh(), I = H(oe);
    let ge;
    ae(
      (We) => {
        Z(oe, "aria-label", We), Z(oe, "title", z()), Z(oe, "aria-pressed", c(d) === R()), oe.disabled = e.locked, ge = kt(I, "", ge, { background: W() });
      },
      [() => Ke(c(s) + ":" + R()).label]
    ), M("click", oe, () => m(R())), D(C, oe);
  });
  var A = v(j, 2), O = ee(A, !0);
  rt(_, (C) => a = C, () => a), ae(() => {
    Z(g, "aria-label", c(l)), Z(g, "title", c(l)), g.disabled = e.locked, Z(g, "aria-expanded", c(o)), w = qt(b, 1, "", null, w, { "highlight-swatch": n() }), y = kt(b, "", y, { "--swatch": c(h) }), $(B, n() ? "▰" : "A"), Z(_, "aria-label", c(l) + " palette"), L = kt(_, "", L, { left: `${c(r) ?? ""}px`, top: `${c(i) ?? ""}px` }), $(X, c(l)), A.disabled = e.locked, $(O, n() ? "Remove highlight" : "Default text color");
  }), M("pointerdown", g, (C) => C.preventDefault()), M("click", g, p), M("keydown", _, (C) => fs(C, a, 4)), $e("toggle", _, (C) => {
    k(o, C.newState === "open");
  }), M("click", A, () => m(null)), D(t, f), bt();
}
_t(["pointerdown", "click", "keydown"]);
var ep = J('<button type="button" role="menuitem"> <span> </span></button>'), tp = J('<span class="context-menu-label"> </span> <!>', 1), np = J('<button type="button" aria-label="More text formatting" title="More text formatting" aria-haspopup="menu">···</button> <div class="block-context-menu text-options-menu" popover="auto" role="menu" aria-label="Text options" tabindex="-1"></div>', 1);
function ap(t, e) {
  gt(e, !0);
  let n, a = Q(!1), o = Q(0), r = Q(0);
  const i = [
    [
      "Text formatting",
      ["superscript", "subscript", "unlink", "clearFormatting"]
    ],
    ["Change case", ["upperCase", "lowerCase", "titleCase"]]
  ];
  function s(m) {
    var g;
    const f = m.currentTarget.getBoundingClientRect();
    n.showPopover(), ((b) => {
      k(o, b.x, !0), k(r, b.y, !0);
    })(En(f, n.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight })), (g = n.querySelector("button:not(:disabled)")) == null || g.focus();
  }
  function l(m) {
    n.hidePopover(), e.onaction(m);
  }
  var u = np(), d = ot(u), h = v(d, 2);
  let p;
  Ge(h, 21, () => i, et, (m, f) => {
    var g = ue(() => Lo(c(f), 2));
    let b = () => c(g)[0], w = () => c(g)[1];
    var y = tp(), B = ot(y), _ = ee(B, !0), L = v(B, 2);
    Ge(L, 17, w, et, (te, X) => {
      const j = ue(() => Ke(c(X)));
      var A = ep(), O = H(A), C = v(O), ie = ee(C, !0);
      ae(
        (T) => {
          A.disabled = T, $(O, c(j).label), $(ie, c(j).glyph);
        },
        [
          () => e.locked || e.transaction >= 0 && !Ze(e.editor, c(X))
        ]
      ), M("click", A, () => l(c(X))), D(te, A);
    }), ae(() => $(_, b())), D(m, y);
  }), rt(h, (m) => n = m, () => n), ae(() => {
    Z(d, "aria-expanded", c(a)), d.disabled = e.locked || !e.editor, p = kt(h, "", p, { left: `${c(o) ?? ""}px`, top: `${c(r) ?? ""}px` });
  }), M("pointerdown", d, (m) => m.preventDefault()), M("click", d, s), M("keydown", h, (m) => fs(m, n)), $e("toggle", h, (m) => {
    k(a, m.newState === "open");
  }), D(t, u), bt();
}
_t(["pointerdown", "click", "keydown"]);
var op = J('<button type="button"> </button>'), rp = J('<div class="toolbar-group shared-formatting"><!> <!> <!> <!></div>');
function gs(t, e) {
  gt(e, !0);
  const n = ["bold", "italic", "underline", "strike", "code", "link"];
  var a = rp(), o = H(a);
  Ge(o, 17, () => n, et, (l, u) => {
    const d = ue(() => Ke(c(u)));
    var h = op();
    let p;
    var m = ee(h, !0);
    ae(
      (f, g) => {
        Z(h, "aria-label", c(d).label), Z(h, "title", c(d).label), Z(h, "aria-pressed", f), h.disabled = g, p = qt(h, 1, "", null, p, {
          "format-bold": c(u) === "bold",
          "format-italic": c(u) === "italic",
          "format-underline": c(u) === "underline",
          "format-strike": c(u) === "strike",
          "format-code": c(u) === "code"
        }), $(m, c(d).glyph);
      },
      [
        () => {
          var f;
          return c(u) !== "link" ? e.transaction >= 0 && !!((f = e.editor) != null && f.isActive(c(u))) : void 0;
        },
        () => e.locked || !e.editor || e.transaction >= 0 && !Ze(e.editor, c(u))
      ]
    ), M("pointerdown", h, (f) => f.preventDefault()), M("click", h, () => e.onaction(c(u))), D(l, h);
  });
  var r = v(o, 2);
  Wr(r, {
    get editor() {
      return e.editor;
    },
    get transaction() {
      return e.transaction;
    },
    get locked() {
      return e.locked;
    },
    get onaction() {
      return e.onaction;
    }
  });
  var i = v(r, 2);
  Wr(i, {
    get editor() {
      return e.editor;
    },
    get transaction() {
      return e.transaction;
    },
    get locked() {
      return e.locked;
    },
    get onaction() {
      return e.onaction;
    },
    highlight: !0
  });
  var s = v(i, 2);
  ap(s, {
    get editor() {
      return e.editor;
    },
    get transaction() {
      return e.transaction;
    },
    get locked() {
      return e.locked;
    },
    get onaction() {
      return e.onaction;
    }
  }), D(t, a), bt();
}
_t(["pointerdown", "click"]);
var Kn = J('<button type="button"> </button>'), ip = J("<option> </option>"), sp = J('<button type="button"><span aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>'), lp = J('<button type="button" aria-label="Patterns" title="Insert reusable blocks">▣</button>'), cp = J('<div class="writing-toolbar rich-writing-toolbar" role="toolbar" aria-label="Editor toolbar"><div class="toolbar-main-row"><div class="toolbar-group toolbar-history" role="group" aria-label="History"></div> <span class="toolbar-rule"></span> <select class="text-style-select" aria-label="Text style"></select> <span class="toolbar-rule"></span> <!> <div class="toolbar-compact-actions"><button type="button" aria-label="Insert block" title="Insert block">+</button> <button type="button" aria-label="More editor tools" title="More editor tools">⋯</button></div></div> <div class="toolbar-main-row toolbar-structure-row"><div class="toolbar-group" role="group" aria-label="Lists and blocks"></div> <span class="toolbar-rule"></span> <div class="toolbar-group" role="group" aria-label="Text alignment"></div> <span class="toolbar-rule"></span> <div class="toolbar-group" role="group" aria-label="Insert"><!> <!> <!> <button type="button" aria-label="Special characters" title="Special characters and emoji">Ω</button></div> <span class="toolbar-spacer"></span> <button type="button" aria-label="Find and replace" title="Find and replace">⌕</button> <!></div></div>');
function up(t, e) {
  gt(e, !0);
  let n = fe(e, "imageEnabled", 3, !0), a = fe(e, "mediaEnabled", 3, !1), o = fe(e, "patternsEnabled", 3, !1);
  const r = ue(() => {
    var T;
    return e.transaction, (T = e.editor) != null && T.isActive("heading") ? "heading" + e.editor.getAttributes("heading").level : "paragraph";
  }), i = [
    "bulletList",
    "orderedList",
    "taskList",
    "blockquote",
    "callout",
    "codeBlock",
    "horizontalRule"
  ], s = ue(() => (e.transaction, Zo(e.editor))), l = ["left", "center", "right", "justify"];
  var u = cp(), d = H(u), h = H(d);
  Ge(h, 20, () => ["undo", "redo"], et, (T, R) => {
    const z = ue(() => Ke(R));
    var W = Kn(), oe = ee(W, !0);
    ae(
      (I) => {
        Z(W, "aria-label", c(z).label), Z(W, "title", c(z).label), W.disabled = I, $(oe, c(z).glyph);
      },
      [
        () => e.locked || !e.editor || e.transaction >= 0 && !Ze(e.editor, R)
      ]
    ), M("pointerdown", W, (I) => I.preventDefault()), M("click", W, () => e.onaction(R)), D(T, W);
  });
  var p = v(h, 4);
  Ge(p, 20, () => ["paragraph", "heading1", "heading2", "heading3", "heading4"], et, (T, R) => {
    var z = ip(), W = ee(z, !0), oe = {};
    ae(
      (I, ge) => {
        z.disabled = I, $(W, ge), oe !== (oe = R) && (z.value = (z.__value = oe) ?? "");
      },
      [
        () => e.transaction >= 0 && (!e.editor || !Ze(e.editor, R)),
        () => Ke(R).label
      ]
    ), D(T, z);
  });
  var m;
  to(p);
  var f = v(p, 4);
  gs(f, {
    get editor() {
      return e.editor;
    },
    get transaction() {
      return e.transaction;
    },
    get locked() {
      return e.locked;
    },
    get onaction() {
      return e.onaction;
    }
  });
  var g = v(f, 2), b = H(g), w = v(b, 2), y = v(d, 2), B = H(y);
  Ge(B, 21, () => i, et, (T, R) => {
    const z = ue(() => Ke(c(R)));
    var W = Kn(), oe = ee(W, !0);
    ae(
      (I, ge) => {
        Z(W, "aria-label", c(z).label), Z(W, "title", c(z).label), Z(W, "aria-pressed", I), W.disabled = ge, $(oe, c(z).glyph);
      },
      [
        () => {
          var I;
          return e.transaction >= 0 && !!((I = e.editor) != null && I.isActive(c(R)));
        },
        () => e.locked || !e.editor || e.transaction >= 0 && !Ze(e.editor, c(R))
      ]
    ), M("pointerdown", W, (I) => I.preventDefault()), M("click", W, () => e.onaction(c(R))), D(T, W);
  });
  var _ = v(B, 4);
  Ge(_, 21, () => l, et, (T, R) => {
    const z = ue(() => Ke("align:" + c(R)));
    var W = sp(), oe = ee(W);
    ae(
      (I, ge) => {
        Z(W, "aria-label", c(z).label), Z(W, "title", c(z).label), Z(W, "aria-pressed", I), W.disabled = ge, qt(oe, 1, `alignment-icon align-${c(R) ?? ""}`);
      },
      [
        () => {
          var I;
          return e.transaction >= 0 && !!((I = e.editor) != null && I.isActive({ textAlign: c(R) === "left" ? null : c(R) }));
        },
        () => e.locked || !e.editor || e.transaction >= 0 && !Ze(e.editor, c(z).id)
      ]
    ), M("pointerdown", W, (I) => I.preventDefault()), M("click", W, () => e.onaction(c(z).id)), D(T, W);
  });
  var L = v(_, 4), te = H(L);
  Ge(
    te,
    17,
    () => [
      "table",
      "image",
      ...a() ? ["gallery", "file", "video"] : []
    ],
    et,
    (T, R) => {
      const z = ue(() => Ke(c(R)));
      var W = Kn(), oe = ee(W, !0);
      ae(
        (I) => {
          Z(W, "aria-label", c(z).label), Z(W, "title", c(z).label), W.disabled = I, $(oe, c(z).glyph);
        },
        [
          () => e.locked || !e.editor || c(R) === "image" && !n() || e.transaction >= 0 && !Ze(e.editor, c(R))
        ]
      ), M("pointerdown", W, (I) => I.preventDefault()), M("click", W, () => e.onaction(c(R))), D(T, W);
    }
  );
  var X = v(te, 2);
  {
    var j = (T) => {
      var R = lp();
      ae(() => R.disabled = e.locked || !e.editor), M("pointerdown", R, (z) => z.preventDefault()), M("click", R, () => e.onaction("patterns")), D(T, R);
    };
    ye(X, (T) => {
      o() && T(j);
    });
  }
  var A = v(X, 2);
  Ge(A, 17, () => c(s), et, (T, R) => {
    var z = Kn(), W = ee(z, !0);
    ae(
      (oe, I) => {
        Z(z, "aria-label", c(R).label), Z(z, "title", oe), z.disabled = I, $(W, c(R).glyph);
      },
      [
        () => e.editor && !Ze(e.editor, c(R).id) ? us(e.editor, c(R).id) : c(R).label,
        () => e.locked || !e.editor || e.transaction >= 0 && !Ze(e.editor, c(R).id)
      ]
    ), M("pointerdown", z, (oe) => oe.preventDefault()), M("click", z, () => e.onaction(c(R).id)), D(T, z);
  });
  var O = v(A, 2), C = v(L, 4), ie = v(C, 2);
  Vn(ie, () => e.children ?? sn), ae(() => {
    p.disabled = e.locked || !e.editor, m !== (m = c(r)) && (p.value = (p.__value = m) ?? "", no(p, m)), b.disabled = e.locked || !e.editor, w.disabled = e.locked || !e.editor, O.disabled = e.locked || !e.editor, Z(C, "aria-pressed", e.findOpen), C.disabled = e.locked || !e.editor;
  }), M("change", p, (T) => e.onaction(T.currentTarget.value)), M("pointerdown", b, (T) => T.preventDefault()), M("click", b, function(...T) {
    var R;
    (R = e.oninsert) == null || R.apply(this, T);
  }), M("pointerdown", w, (T) => T.preventDefault()), M("click", w, function(...T) {
    var R;
    (R = e.ontools) == null || R.apply(this, T);
  }), M("pointerdown", O, (T) => T.preventDefault()), M("click", O, function(...T) {
    var R;
    (R = e.onsymbols) == null || R.apply(this, T);
  }), M("click", C, () => e.onaction("find")), D(t, u), bt();
}
_t(["pointerdown", "click", "change"]);
var dp = J('<label class="sr-only"> </label> <input type="search" autocomplete="off"/> <span class="sr-only" role="status"> </span>', 1), hp = J("<strong>Block types <span> </span></strong>"), pp = J('<span class="action-picker-group"> </span>'), mp = J('<!> <button type="button" role="menuitem"><span class="action-glyph"> </span><span><strong> </strong><small> </small></span></button>', 1), fp = J('<p class="microcopy">No matches. Try a different search.</p>'), gp = J('<div class="action-picker" role="dialog" tabindex="-1"><div class="action-picker-heading"><!></div> <div class="action-picker-list" role="menu"></div> <div class="action-picker-footer">↑ ↓ to choose · Enter to apply · Esc to close</div></div>');
function bp(t, e) {
  const n = Bn();
  gt(e, !0);
  let a = fe(e, "imageEnabled", 3, !0), o = fe(e, "mediaEnabled", 3, !1), r = fe(e, "patternsEnabled", 3, !1);
  const i = n + "-action-query", s = n + "-action-options";
  let l = Q(null), u = Q(""), d;
  const h = ue(() => e.picker.surface === "symbols" ? "Special characters" : e.picker.surface === "toolbar" ? "Editor tools" : "Block types"), p = ue(() => "Search " + (e.picker.surface === "symbols" ? "symbols and emoji" : c(h).toLowerCase())), m = ue(() => {
    const A = cs(e.picker.surface || "slash", e.picker.query, e.editor).filter((C) => (e.picker.surface !== "toolbar" || C.group !== "Blocks") && (a() || !["image", "imageDetails"].includes(C.external)) && (o() || ![
      "file",
      "fileDetails",
      "video",
      "videoDetails",
      "gallery",
      "galleryDetails"
    ].includes(C.external)) && (r() || C.external !== "patterns"));
    if (e.picker.surface !== "toolbar") return A;
    const O = { History: 0, Editor: 1 };
    return A.sort((C, ie) => (O[C.group] ?? 2) - (O[ie.group] ?? 2));
  }), f = ue(() => (e.transaction, c(m).map((A) => ({
    action: A,
    enabled: !e.locked && Ze(e.editor, A.id, e.picker.context),
    reason: us(e.editor, A.id, e.picker.context)
  })))), g = ue(() => {
    var A;
    return (A = c(f)[e.index]) != null && A.enabled ? e.index : c(f).findIndex((O) => O.enabled);
  });
  function b(A, O) {
    var C;
    if (c(g) !== -1)
      for (let ie = 1; ie <= c(f).length; ie++) {
        const T = (c(g) + A * ie + c(f).length) % c(f).length;
        if (c(f)[T].enabled) {
          e.onindex(T), O === c(l) ? k(u, c(f)[T].action.label, !0) : d.contains(O) && ((C = d.querySelector('[data-choice-index="' + T + '"]')) == null || C.focus());
          return;
        }
      }
  }
  function w(A) {
    A.isComposing || A.keyCode === 229 || ((A.key === "ArrowDown" || A.key === "ArrowUp") && (A.preventDefault(), b(A.key === "ArrowDown" ? 1 : -1, A.target)), A.key === "Enter" && A.target === c(l) && (A.preventDefault(), c(g) !== -1 && e.onchoose(c(f)[c(g)].action.id)), A.key === "Escape" && (A.preventDefault(), A.stopPropagation(), e.onclose()));
  }
  en(() => {
    var A;
    e.picker.manual && ((A = c(l)) == null || A.focus());
  }), bn(() => {
    const A = c(g);
    e.picker.query;
    const O = requestAnimationFrame(() => {
      const C = d == null ? void 0 : d.querySelector('[data-choice-index="' + A + '"]');
      !C || !d || (C.offsetTop < d.scrollTop ? d.scrollTop = C.offsetTop : C.offsetTop + C.offsetHeight > d.scrollTop + d.clientHeight && (d.scrollTop = C.offsetTop + C.offsetHeight - d.clientHeight));
    });
    return () => cancelAnimationFrame(O);
  });
  var y = gp();
  let B;
  var _ = H(y), L = H(_);
  {
    var te = (A) => {
      var O = dp(), C = ot(O), ie = ee(C, !0), T = v(C, 2);
      rt(T, (W) => k(l, W), () => c(l));
      var R = v(T, 2), z = ee(R, !0);
      ae(() => {
        Z(C, "for", i), $(ie, c(p)), Z(T, "id", i), jr(T, e.picker.query), Z(T, "aria-controls", s), Z(T, "placeholder", c(p) + "…"), $(z, c(u));
      }), M("input", T, (W) => {
        k(u, ""), e.onquery(W.currentTarget.value);
      }), D(A, O);
    }, X = (A) => {
      var O = hp(), C = v(H(O)), ie = ee(C);
      ae(() => $(ie, `/${e.picker.query ?? ""}`)), D(A, O);
    };
    ye(L, (A) => {
      e.picker.manual ? A(te) : A(X, -1);
    });
  }
  var j = v(_, 2);
  Ge(
    j,
    21,
    () => c(f),
    et,
    (A, O, C) => {
      var ie = mp(), T = ot(ie);
      {
        var R = (Qe) => {
          var ht = pp(), pt = ee(ht, !0);
          ae(() => $(pt, c(O).action.group)), D(Qe, ht);
        };
        ye(T, (Qe) => {
          (C === 0 || c(f)[C - 1].action.group !== c(O).action.group) && Qe(R);
        });
      }
      var z = v(T, 2);
      Z(z, "data-choice-index", C);
      let W;
      var oe = H(z);
      let I;
      var ge = ee(oe, !0), We = v(oe), nt = H(We), it = ee(nt, !0), Ye = v(nt), Te = ee(Ye, !0);
      ae(() => {
        Z(z, "tabindex", C === c(g) ? 0 : -1), z.disabled = !c(O).enabled, Z(z, "title", c(O).enabled ? c(O).action.hint : c(O).reason), W = qt(z, 1, "", null, W, {
          chosen: C === c(g),
          "danger-action": c(O).action.danger
        }), I = kt(oe, "", I, { "--action-color": c(O).action.color || "transparent" }), $(ge, c(O).action.glyph), $(it, c(O).action.label), $(Te, c(O).enabled ? c(O).action.hint : c(O).reason);
      }), $e("focus", z, () => e.onindex(C)), M("pointerdown", z, (Qe) => Qe.preventDefault()), M("click", z, () => e.onchoose(c(O).action.id)), D(A, ie);
    },
    (A) => {
      var O = fp();
      D(A, O);
    }
  ), rt(j, (A) => d = A, () => d), ae(() => {
    Z(y, "aria-label", c(h)), B = kt(y, "", B, {
      left: `${e.picker.x ?? ""}px`,
      top: `${e.picker.y ?? ""}px`
    }), Z(j, "id", s), Z(j, "aria-label", e.picker.surface === "slash" ? "Available blocks" : c(h));
  }), M("keydown", y, w), D(t, y), bt();
}
_t(["keydown", "input", "pointerdown", "click"]);
var yp = J('<button type="button" role="option" tabindex="-1"><span class="emoji-picker-glyph svelte-i2382q" aria-hidden="true"> </span> <span class="svelte-i2382q"><strong class="svelte-i2382q"> </strong><small class="svelte-i2382q"> </small></span></button>'), wp = J('<p class="emoji-picker-empty svelte-i2382q" role="status">No matching emoji. Keep typing or press Esc.</p>'), kp = J('<div class="emoji-picker svelte-i2382q"><div class="emoji-picker-heading svelte-i2382q"><strong class="svelte-i2382q">Emoji <span class="svelte-i2382q"> </span></strong> <button type="button" aria-label="Close emoji suggestions" title="Close · Escape" class="svelte-i2382q">×</button></div> <div class="emoji-picker-list svelte-i2382q" role="listbox" aria-label="Emoji suggestions"></div> <!> <div class="emoji-picker-footer svelte-i2382q" aria-hidden="true">↑ ↓ to choose · Enter or Tab to insert · Esc to close</div></div>');
function vp(t, e) {
  const n = Bn();
  gt(e, !0);
  let a = fe(e, "id", 3, n), o = Q(null);
  bn(() => {
    e.index, e.picker.query, ea().then(() => {
      var b;
      const g = (b = c(o)) == null ? void 0 : b.querySelector('[data-emoji-index="' + e.index + '"]');
      !g || !c(o) || (g.offsetTop < c(o).scrollTop ? c(o).scrollTop = g.offsetTop : g.offsetTop + g.offsetHeight > c(o).scrollTop + c(o).clientHeight && (c(o).scrollTop = g.offsetTop + g.offsetHeight - c(o).clientHeight));
    });
  });
  var r = kp();
  let i;
  var s = H(r), l = H(s), u = v(H(l)), d = ee(u), h = v(l, 2), p = v(s, 2);
  Ge(p, 23, () => e.options, (g) => g.id, (g, b, w) => {
    var y = yp();
    let B;
    var _ = H(y), L = ee(_, !0), te = v(_, 2), X = H(te), j = ee(X, !0), A = v(X), O = ee(A);
    ae(() => {
      Z(y, "id", a() + "-option-" + c(w)), Z(y, "aria-selected", c(w) === e.index), Z(y, "aria-label", c(b).name + ", :" + c(b).id + ":"), Z(y, "data-emoji-index", c(w)), B = qt(y, 1, "svelte-i2382q", null, B, { chosen: c(w) === e.index }), $(L, c(b).emoji), $(j, c(b).name), $(O, `:${c(b).id ?? ""}:`);
    }), M("pointerdown", y, (C) => C.preventDefault()), M("pointermove", y, () => e.onindex(c(w))), M("click", y, () => e.onchoose(c(b).id)), D(g, y);
  }), rt(p, (g) => k(o, g), () => c(o));
  var m = v(p, 2);
  {
    var f = (g) => {
      var b = wp();
      D(g, b);
    };
    ye(m, (g) => {
      e.options.length || g(f);
    });
  }
  ae(() => {
    i = kt(r, "", i, {
      left: `${e.picker.x ?? ""}px`,
      top: `${e.picker.y ?? ""}px`
    }), $(d, `:${e.picker.query ?? ""}${e.picker.complete ? ":" : ""}`), Z(p, "id", a() + "-list");
  }), M("pointerdown", h, (g) => g.preventDefault()), M("click", h, function(...g) {
    var b;
    (b = e.onclose) == null || b.apply(this, g);
  }), D(t, r), bt();
}
_t(["pointerdown", "click", "pointermove"]);
/*!
 * Native emoji names, aliases and keywords derived from @emoji-mart/data@1.2.1
 * https://github.com/missive/emoji-mart
 * Regenerate: node frontend/editor/core/generate-emoji-data.mjs
 * MIT License
 * 
 * Copyright (c) Missive.
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
const _p = [
  ["100", "Hundred Points", "💯", [], ["100", "score", "perfect", "numbers", "century", "exam", "quiz", "test", "pass"]],
  ["1234", "Input Numbers", "🔢", [], ["1234", "blue", "square", "1", "2", "3", "4"]],
  ["grinning", "Grinning Face", "😀", [], ["smile", "happy", "joy", ":D", "grin"]],
  ["smiley", "Grinning Face with Big Eyes", "😃", [], ["smiley", "happy", "joy", "haha", ":D", ":)", "smile", "funny"]],
  ["smile", "Grinning Face with Smiling Eyes", "😄", [], ["smile", "happy", "joy", "funny", "haha", "laugh", "like", ":D", ":)"]],
  ["grin", "Beaming Face with Smiling Eyes", "😁", [], ["grin", "happy", "smile", "joy", "kawaii"]],
  ["laughing", "Grinning Squinting Face", "😆", ["satisfied"], ["laughing", "satisfied", "happy", "joy", "lol", "haha", "glad", "XD", "laugh"]],
  ["sweat_smile", "Grinning Face with Sweat", "😅", [], ["smile", "hot", "happy", "laugh", "relief"]],
  ["rolling_on_the_floor_laughing", "Rolling on the Floor Laughing", "🤣", [], ["face", "lol", "haha", "rofl"]],
  ["joy", "Face with Tears of Joy", "😂", [], ["cry", "weep", "happy", "happytears", "haha"]],
  ["slightly_smiling_face", "Slightly Smiling Face", "🙂", [], ["smile"]],
  ["upside_down_face", "Upside-Down Face", "🙃", [], ["upside", "down", "flipped", "silly", "smile"]],
  ["melting_face", "Melting Face", "🫠", [], ["hot", "heat"]],
  ["wink", "Winking Face", "😉", [], ["wink", "happy", "mischievous", "secret", ";)", "smile", "eye"]],
  ["blush", "Smiling Face with Smiling Eyes", "😊", [], ["blush", "smile", "happy", "flushed", "crush", "embarrassed", "shy", "joy"]],
  ["innocent", "Smiling Face with Halo", "😇", [], ["innocent", "angel", "heaven"]],
  ["smiling_face_with_3_hearts", "Smiling Face with Hearts", "🥰", [], ["3", "love", "like", "affection", "valentines", "infatuation", "crush", "adore"]],
  ["heart_eyes", "Smiling Face with Heart-Eyes", "😍", [], ["heart", "eyes", "love", "like", "affection", "valentines", "infatuation", "crush"]],
  ["star-struck", "Star-Struck", "🤩", ["grinning_face_with_star_eyes"], ["star", "struck", "grinning", "face", "with", "eyes", "smile", "starry"]],
  ["kissing_heart", "Face Blowing a Kiss", "😘", [], ["kissing", "heart", "love", "like", "affection", "valentines", "infatuation"]],
  ["kissing", "Kissing Face", "😗", [], ["love", "like", "3", "valentines", "infatuation", "kiss"]],
  ["relaxed", "Smiling Face", "☺️", [], ["relaxed", "blush", "massage", "happiness"]],
  ["kissing_closed_eyes", "Kissing Face with Closed Eyes", "😚", [], ["love", "like", "affection", "valentines", "infatuation", "kiss"]],
  ["kissing_smiling_eyes", "Kissing Face with Smiling Eyes", "😙", [], ["affection", "valentines", "infatuation", "kiss"]],
  ["smiling_face_with_tear", "Smiling Face with Tear", "🥲", [], ["sad", "cry", "pretend"]],
  ["yum", "Face Savoring Food", "😋", [], ["yum", "happy", "joy", "tongue", "smile", "silly", "yummy", "nom", "delicious", "savouring"]],
  ["stuck_out_tongue", "Face with Tongue", "😛", [], ["stuck", "out", "prank", "childish", "playful", "mischievous", "smile"]],
  ["stuck_out_tongue_winking_eye", "Winking Face with Tongue", "😜", [], ["stuck", "out", "eye", "prank", "childish", "playful", "mischievous", "smile", "wink"]],
  ["zany_face", "Zany Face", "🤪", ["grinning_face_with_one_large_and_one_small_eye"], ["grinning", "with", "one", "large", "and", "small", "eye", "goofy", "crazy"]],
  ["stuck_out_tongue_closed_eyes", "Squinting Face with Tongue", "😝", [], ["stuck", "out", "closed", "eyes", "prank", "playful", "mischievous", "smile"]],
  ["money_mouth_face", "Money-Mouth Face", "🤑", [], ["money", "mouth", "rich", "dollar"]],
  ["hugging_face", "Hugging Face", "🤗", [], ["smile", "hug"]],
  ["face_with_hand_over_mouth", "Face with Hand over Mouth", "🤭", ["smiling_face_with_smiling_eyes_and_hand_covering_mouth"], ["smiling", "eyes", "and", "covering", "whoops", "shock", "surprise"]],
  ["face_with_open_eyes_and_hand_over_mouth", "Face with Open Eyes and Hand over Mouth", "🫢", [], ["silence", "secret", "shock", "surprise"]],
  ["face_with_peeking_eye", "Face with Peeking Eye", "🫣", [], ["scared", "frightening", "embarrassing", "shy"]],
  ["shushing_face", "Shushing Face", "🤫", ["face_with_finger_covering_closed_lips"], ["with", "finger", "covering", "closed", "lips", "quiet", "shhh"]],
  ["thinking_face", "Thinking Face", "🤔", [], ["hmmm", "think", "consider"]],
  ["saluting_face", "Saluting Face", "🫡", [], ["respect", "salute"]],
  ["zipper_mouth_face", "Zipper-Mouth Face", "🤐", [], ["zipper", "mouth", "sealed", "secret"]],
  ["face_with_raised_eyebrow", "Face with Raised Eyebrow", "🤨", ["face_with_one_eyebrow_raised"], ["one", "distrust", "scepticism", "disapproval", "disbelief", "surprise"]],
  ["neutral_face", "Neutral Face", "😐", [], ["indifference", "meh", ":", ""]],
  ["expressionless", "Expressionless Face", "😑", [], ["indifferent", "-", "", "meh", "deadpan"]],
  ["no_mouth", "Face Without Mouth", "😶", [], ["no", "hellokitty"]],
  ["dotted_line_face", "Dotted Line Face", "🫥", [], ["invisible", "lonely", "isolation", "depression"]],
  ["face_in_clouds", "Face in Clouds", "😶‍🌫️", [], ["shower", "steam", "dream"]],
  ["smirk", "Smirking Face", "😏", [], ["smirk", "smile", "mean", "prank", "smug", "sarcasm"]],
  ["unamused", "Unamused Face", "😒", [], ["indifference", "bored", "straight", "serious", "sarcasm", "unimpressed", "skeptical", "dubious", "side", "eye"]],
  ["face_with_rolling_eyes", "Face with Rolling Eyes", "🙄", [], ["eyeroll", "frustrated"]],
  ["grimacing", "Grimacing Face", "😬", [], ["grimace", "teeth"]],
  ["face_exhaling", "Face Exhaling", "😮‍💨", [], ["relieve", "relief", "tired", "sigh"]],
  ["lying_face", "Lying Face", "🤥", [], ["lie", "pinocchio"]],
  ["shaking_face", "Shaking Face", "🫨", [], ["dizzy", "shock", "blurry", "earthquake"]],
  ["relieved", "Relieved Face", "😌", [], ["relaxed", "phew", "massage", "happiness"]],
  ["pensive", "Pensive Face", "😔", [], ["sad", "depressed", "upset"]],
  ["sleepy", "Sleepy Face", "😪", [], ["tired", "rest", "nap"]],
  ["drooling_face", "Drooling Face", "🤤", [], []],
  ["sleeping", "Sleeping Face", "😴", [], ["tired", "sleepy", "night", "zzz"]],
  ["mask", "Face with Medical Mask", "😷", [], ["sick", "ill", "disease", "covid"]],
  ["face_with_thermometer", "Face with Thermometer", "🤒", [], ["sick", "temperature", "cold", "fever", "covid"]],
  ["face_with_head_bandage", "Face with Head-Bandage", "🤕", [], ["head", "bandage", "injured", "clumsy", "hurt"]],
  ["nauseated_face", "Nauseated Face", "🤢", [], ["vomit", "gross", "green", "sick", "throw", "up", "ill"]],
  ["face_vomiting", "Face Vomiting", "🤮", ["face_with_open_mouth_vomiting"], ["with", "open", "mouth", "sick"]],
  ["sneezing_face", "Sneezing Face", "🤧", [], ["gesundheit", "sneeze", "sick", "allergy"]],
  ["hot_face", "Hot Face", "🥵", [], ["feverish", "heat", "red", "sweating"]],
  ["cold_face", "Cold Face", "🥶", [], ["blue", "freezing", "frozen", "frostbite", "icicles"]],
  ["woozy_face", "Woozy Face", "🥴", [], ["dizzy", "intoxicated", "tipsy", "wavy"]],
  ["dizzy_face", "Dizzy Face", "😵", [], ["spent", "unconscious", "xox"]],
  ["face_with_spiral_eyes", "Face with Spiral Eyes", "😵‍💫", [], ["sick", "ill", "confused", "nauseous", "nausea"]],
  ["exploding_head", "Exploding Head", "🤯", ["shocked_face_with_exploding_head"], ["shocked", "face", "with", "mind", "blown"]],
  ["face_with_cowboy_hat", "Cowboy Hat Face", "🤠", [], ["with", "cowgirl"]],
  ["partying_face", "Partying Face", "🥳", [], ["celebration", "woohoo"]],
  ["disguised_face", "Disguised Face", "🥸", [], ["pretent", "brows", "glasses", "moustache"]],
  ["sunglasses", "Smiling Face with Sunglasses", "😎", [], ["cool", "smile", "summer", "beach", "sunglass"]],
  ["nerd_face", "Nerd Face", "🤓", [], ["nerdy", "geek", "dork"]],
  ["face_with_monocle", "Face with Monocle", "🧐", [], ["stuffy", "wealthy"]],
  ["confused", "Confused Face", "😕", [], ["indifference", "huh", "weird", "hmmm", ":/"]],
  ["face_with_diagonal_mouth", "Face with Diagonal Mouth", "🫤", [], ["skeptic", "confuse", "frustrated", "indifferent"]],
  ["worried", "Worried Face", "😟", [], ["concern", "nervous", ":("]],
  ["slightly_frowning_face", "Slightly Frowning Face", "🙁", [], ["disappointed", "sad", "upset"]],
  ["white_frowning_face", "Frowning Face", "☹️", [], ["white", "sad", "upset", "frown"]],
  ["open_mouth", "Face with Open Mouth", "😮", [], ["surprise", "impressed", "wow", "whoa", ":O"]],
  ["hushed", "Hushed Face", "😯", [], ["woo", "shh"]],
  ["astonished", "Astonished Face", "😲", [], ["xox", "surprised", "poisoned"]],
  ["flushed", "Flushed Face", "😳", [], ["blush", "shy", "flattered"]],
  ["pleading_face", "Pleading Face", "🥺", [], ["begging", "mercy", "cry", "tears", "sad", "grievance"]],
  ["face_holding_back_tears", "Face Holding Back Tears", "🥹", [], ["touched", "gratitude", "cry"]],
  ["frowning", "Frowning Face with Open Mouth", "😦", [], ["aw", "what"]],
  ["anguished", "Anguished Face", "😧", [], ["stunned", "nervous"]],
  ["fearful", "Fearful Face", "😨", [], ["scared", "terrified", "nervous"]],
  ["cold_sweat", "Anxious Face with Sweat", "😰", [], ["cold", "nervous"]],
  ["disappointed_relieved", "Sad but Relieved Face", "😥", [], ["disappointed", "phew", "sweat", "nervous"]],
  ["cry", "Crying Face", "😢", [], ["cry", "tears", "sad", "depressed", "upset", ":'("]],
  ["sob", "Loudly Crying Face", "😭", [], ["sob", "cry", "tears", "sad", "upset", "depressed"]],
  ["scream", "Face Screaming in Fear", "😱", [], ["scream", "munch", "scared", "omg"]],
  ["confounded", "Confounded Face", "😖", [], ["confused", "sick", "unwell", "oops", ":S"]],
  ["persevere", "Persevering Face", "😣", [], ["persevere", "sick", "no", "upset", "oops"]],
  ["disappointed", "Disappointed Face", "😞", [], ["sad", "upset", "depressed", ":("]],
  ["sweat", "Face with Cold Sweat", "😓", [], ["downcast", "hot", "sad", "tired", "exercise"]],
  ["weary", "Weary Face", "😩", [], ["tired", "sleepy", "sad", "frustrated", "upset"]],
  ["tired_face", "Tired Face", "😫", [], ["sick", "whine", "upset", "frustrated"]],
  ["yawning_face", "Yawning Face", "🥱", [], ["tired", "sleepy"]],
  ["triumph", "Face with Look of Triumph", "😤", [], ["steam", "from", "nose", "gas", "phew", "proud", "pride"]],
  ["rage", "Pouting Face", "😡", [], ["rage", "angry", "mad", "hate", "despise"]],
  ["angry", "Angry Face", "😠", [], ["mad", "annoyed", "frustrated"]],
  ["face_with_symbols_on_mouth", "Face with Symbols on Mouth", "🤬", ["serious_face_with_symbols_covering_mouth"], ["serious", "covering", "swearing", "cursing", "cussing", "profanity", "expletive"]],
  ["smiling_imp", "Smiling Face with Horns", "😈", [], ["imp", "devil"]],
  ["imp", "Imp", "👿", [], ["angry", "face", "with", "horns", "devil"]],
  ["skull", "Skull", "💀", [], ["dead", "skeleton", "creepy", "death"]],
  ["skull_and_crossbones", "Skull and Crossbones", "☠️", [], ["poison", "danger", "deadly", "scary", "death", "pirate", "evil"]],
  ["hankey", "Pile of Poo", "💩", ["poop", "shit"], ["hankey", "poop", "shit", "shitface", "fail", "turd"]],
  ["clown_face", "Clown Face", "🤡", [], []],
  ["japanese_ogre", "Ogre", "👹", [], ["japanese", "monster", "red", "mask", "halloween", "scary", "creepy", "devil", "demon"]],
  ["japanese_goblin", "Goblin", "👺", [], ["japanese", "red", "evil", "mask", "monster", "scary", "creepy"]],
  ["ghost", "Ghost", "👻", [], ["halloween", "spooky", "scary"]],
  ["alien", "Alien", "👽", [], ["UFO", "paul", "weird", "outer", "space"]],
  ["space_invader", "Alien Monster", "👾", [], ["space", "invader", "game", "arcade", "play"]],
  ["robot_face", "Robot", "🤖", [], ["face", "computer", "machine", "bot"]],
  ["smiley_cat", "Grinning Cat", "😺", [], ["smiley", "animal", "cats", "happy", "smile"]],
  ["smile_cat", "Grinning Cat with Smiling Eyes", "😸", [], ["smile", "animal", "cats"]],
  ["joy_cat", "Cat with Tears of Joy", "😹", [], ["animal", "cats", "haha", "happy"]],
  ["heart_eyes_cat", "Smiling Cat with Heart-Eyes", "😻", [], ["heart", "eyes", "animal", "love", "like", "affection", "cats", "valentines"]],
  ["smirk_cat", "Cat with Wry Smile", "😼", [], ["smirk", "animal", "cats"]],
  ["kissing_cat", "Kissing Cat", "😽", [], ["animal", "cats", "kiss"]],
  ["scream_cat", "Weary Cat", "🙀", [], ["scream", "animal", "cats", "munch", "scared"]],
  ["crying_cat_face", "Crying Cat", "😿", [], ["face", "animal", "tears", "weep", "sad", "cats", "upset", "cry"]],
  ["pouting_cat", "Pouting Cat", "😾", [], ["animal", "cats"]],
  ["see_no_evil", "See-No-Evil Monkey", "🙈", [], ["see", "no", "evil", "animal", "nature", "haha"]],
  ["hear_no_evil", "Hear-No-Evil Monkey", "🙉", [], ["hear", "no", "evil", "animal", "nature"]],
  ["speak_no_evil", "Speak-No-Evil Monkey", "🙊", [], ["speak", "no", "evil", "animal", "nature", "omg"]],
  ["love_letter", "Love Letter", "💌", [], ["email", "like", "affection", "envelope", "valentines"]],
  ["cupid", "Heart with Arrow", "💘", [], ["cupid", "love", "like", "affection", "valentines"]],
  ["gift_heart", "Heart with Ribbon", "💝", [], ["gift", "love", "valentines"]],
  ["sparkling_heart", "Sparkling Heart", "💖", [], ["love", "like", "affection", "valentines"]],
  ["heartpulse", "Growing Heart", "💗", [], ["heartpulse", "like", "love", "affection", "valentines", "pink"]],
  ["heartbeat", "Beating Heart", "💓", [], ["heartbeat", "love", "like", "affection", "valentines", "pink"]],
  ["revolving_hearts", "Revolving Hearts", "💞", [], ["love", "like", "affection", "valentines"]],
  ["two_hearts", "Two Hearts", "💕", [], ["love", "like", "affection", "valentines", "heart"]],
  ["heart_decoration", "Heart Decoration", "💟", [], ["purple", "square", "love", "like"]],
  ["heavy_heart_exclamation_mark_ornament", "Heart Exclamation", "❣️", [], ["heavy", "mark", "ornament", "decoration", "love"]],
  ["broken_heart", "Broken Heart", "💔", [], ["sad", "sorry", "break", "heartbreak"]],
  ["heart_on_fire", "Heart on Fire", "❤️‍🔥", [], ["passionate", "enthusiastic"]],
  ["mending_heart", "Mending Heart", "❤️‍🩹", [], ["broken", "bandage", "wounded"]],
  ["heart", "Red Heart", "❤️", [], ["love", "like", "valentines"]],
  ["pink_heart", "Pink Heart", "🩷", [], ["valentines"]],
  ["orange_heart", "Orange Heart", "🧡", [], ["love", "like", "affection", "valentines"]],
  ["yellow_heart", "Yellow Heart", "💛", [], ["love", "like", "affection", "valentines"]],
  ["green_heart", "Green Heart", "💚", [], ["love", "like", "affection", "valentines"]],
  ["blue_heart", "Blue Heart", "💙", [], ["love", "like", "affection", "valentines"]],
  ["light_blue_heart", "Light Blue Heart", "🩵", [], ["ice", "baby"]],
  ["purple_heart", "Purple Heart", "💜", [], ["love", "like", "affection", "valentines"]],
  ["brown_heart", "Brown Heart", "🤎", [], ["coffee"]],
  ["black_heart", "Black Heart", "🖤", [], ["evil"]],
  ["grey_heart", "Grey Heart", "🩶", [], ["silver", "monochrome"]],
  ["white_heart", "White Heart", "🤍", [], ["pure"]],
  ["kiss", "Kiss Mark", "💋", [], ["face", "lips", "love", "like", "affection", "valentines"]],
  ["anger", "Anger Symbol", "💢", [], ["angry", "mad"]],
  ["boom", "Collision", "💥", ["collision"], ["boom", "bomb", "explode", "explosion", "blown"]],
  ["dizzy", "Dizzy", "💫", [], ["star", "sparkle", "shoot", "magic"]],
  ["sweat_drops", "Sweat Droplets", "💦", [], ["drops", "water", "drip", "oops"]],
  ["dash", "Dash Symbol", "💨", [], ["dashing", "away", "wind", "air", "fast", "shoo", "fart", "smoke", "puff"]],
  ["hole", "Hole", "🕳️", [], ["embarrassing"]],
  ["speech_balloon", "Speech Balloon", "💬", [], ["bubble", "words", "message", "talk", "chatting"]],
  ["eye-in-speech-bubble", "Eye in Speech Bubble", "👁️‍🗨️", [], ["in-speech-bubble", "info"]],
  ["left_speech_bubble", "Left Speech Bubble", "🗨️", [], ["words", "message", "talk", "chatting"]],
  ["right_anger_bubble", "Right Anger Bubble", "🗯️", [], ["caption", "speech", "thinking", "mad"]],
  ["thought_balloon", "Thought Balloon", "💭", [], ["bubble", "cloud", "speech", "thinking", "dream"]],
  ["zzz", "Zzz", "💤", [], ["sleepy", "tired", "dream"]],
  ["wave", "Waving Hand", "👋", [], ["wave", "hands", "gesture", "goodbye", "solong", "farewell", "hello", "hi", "palm"]],
  ["raised_back_of_hand", "Raised Back of Hand", "🤚", [], ["fingers", "backhand"]],
  ["raised_hand_with_fingers_splayed", "Hand with Fingers Splayed", "🖐️", [], ["raised", "palm"]],
  ["hand", "Raised Hand", "✋", ["raised_hand"], ["fingers", "stop", "highfive", "high", "five", "palm", "ban"]],
  ["spock-hand", "Vulcan Salute", "🖖", [], ["spock", "hand", "fingers", "star", "trek"]],
  ["rightwards_hand", "Rightwards Hand", "🫱", [], ["palm", "offer"]],
  ["leftwards_hand", "Leftwards Hand", "🫲", [], ["palm", "offer"]],
  ["palm_down_hand", "Palm Down Hand", "🫳", [], ["drop"]],
  ["palm_up_hand", "Palm Up Hand", "🫴", [], ["lift", "offer", "demand"]],
  ["leftwards_pushing_hand", "Leftwards Pushing Hand", "🫷", [], ["highfive", "high", "five", "pressing", "stop"]],
  ["rightwards_pushing_hand", "Rightwards Pushing Hand", "🫸", [], ["highfive", "high", "five", "pressing", "stop"]],
  ["ok_hand", "Ok Hand", "👌", [], ["fingers", "limbs", "perfect", "okay"]],
  ["pinched_fingers", "Pinched Fingers", "🤌", [], ["size", "tiny", "small"]],
  ["pinching_hand", "Pinching Hand", "🤏", [], ["tiny", "small", "size"]],
  ["v", "Victory Hand", "✌️", [], ["v", "fingers", "ohyeah", "peace", "two"]],
  ["crossed_fingers", "Crossed Fingers", "🤞", ["hand_with_index_and_middle_fingers_crossed"], ["hand", "with", "index", "and", "middle", "good", "lucky"]],
  ["hand_with_index_finger_and_thumb_crossed", "Hand with Index Finger and Thumb Crossed", "🫰", [], ["heart", "love", "money", "expensive"]],
  ["i_love_you_hand_sign", "Love-You Gesture", "🤟", [], ["i", "love", "you", "hand", "sign", "fingers"]],
  ["the_horns", "Sign of the Horns", "🤘", ["sign_of_the_horns"], ["hand", "fingers", "evil", "eye", "rock", "on"]],
  ["call_me_hand", "Call Me Hand", "🤙", [], ["hands", "gesture", "shaka"]],
  ["point_left", "Backhand Index Pointing Left", "👈", [], ["point", "direction", "fingers", "hand"]],
  ["point_right", "Backhand Index Pointing Right", "👉", [], ["point", "fingers", "hand", "direction"]],
  ["point_up_2", "Backhand Index Pointing Up", "👆", [], ["point", "2", "fingers", "hand", "direction"]],
  ["middle_finger", "Middle Finger", "🖕", ["reversed_hand_with_middle_finger_extended"], ["reversed", "hand", "with", "extended", "fingers", "rude", "flipping"]],
  ["point_down", "Backhand Index Pointing Down", "👇", [], ["point", "fingers", "hand", "direction"]],
  ["point_up", "Index Pointing Up", "☝️", [], ["point", "hand", "fingers", "direction"]],
  ["index_pointing_at_the_viewer", "Index Pointing at the Viewer", "🫵", [], ["you", "recruit"]],
  ["+1", "Thumbs Up", "👍", ["thumbsup", "thumbs_up"], ["+1", "thumbsup", "yes", "awesome", "good", "agree", "accept", "cool", "hand", "like"]],
  ["-1", "Thumbs Down", "👎", ["thumbsdown", "thumbs_down"], ["-1", "thumbsdown", "no", "dislike", "hand"]],
  ["fist", "Raised Fist", "✊", [], ["fingers", "hand", "grasp"]],
  ["facepunch", "Oncoming Fist", "👊", ["punch"], ["facepunch", "punch", "angry", "violence", "hit", "attack", "hand"]],
  ["left-facing_fist", "Left-Facing Fist", "🤛", [], ["left", "facing", "hand", "fistbump"]],
  ["right-facing_fist", "Right-Facing Fist", "🤜", [], ["right", "facing", "hand", "fistbump"]],
  ["clap", "Clapping Hands", "👏", [], ["clap", "praise", "applause", "congrats", "yay"]],
  ["raised_hands", "Raising Hands", "🙌", [], ["raised", "gesture", "hooray", "yea", "celebration"]],
  ["heart_hands", "Heart Hands", "🫶", [], ["love", "appreciation", "support"]],
  ["open_hands", "Open Hands", "👐", [], ["fingers", "butterfly"]],
  ["palms_up_together", "Palms Up Together", "🤲", [], ["hands", "gesture", "cupped", "prayer"]],
  ["handshake", "Handshake", "🤝", [], ["agreement", "shake"]],
  ["pray", "Folded Hands", "🙏", [], ["pray", "please", "hope", "wish", "namaste", "highfive", "high", "five", "thank", "you", "thanks", "appreciate"]],
  ["writing_hand", "Writing Hand", "✍️", [], ["lower", "left", "ballpoint", "pen", "stationery", "write", "compose"]],
  ["nail_care", "Nail Polish", "💅", [], ["care", "beauty", "manicure", "finger", "fashion"]],
  ["selfie", "Selfie", "🤳", [], ["camera", "phone"]],
  ["muscle", "Flexed Biceps", "💪", [], ["muscle", "arm", "flex", "hand", "summer", "strong"]],
  ["mechanical_arm", "Mechanical Arm", "🦾", [], ["accessibility"]],
  ["mechanical_leg", "Mechanical Leg", "🦿", [], ["accessibility"]],
  ["leg", "Leg", "🦵", [], ["kick", "limb"]],
  ["foot", "Foot", "🦶", [], ["kick", "stomp"]],
  ["ear", "Ear", "👂", [], ["face", "hear", "sound", "listen"]],
  ["ear_with_hearing_aid", "Ear with Hearing Aid", "🦻", [], ["accessibility"]],
  ["nose", "Nose", "👃", [], ["smell", "sniff"]],
  ["brain", "Brain", "🧠", [], ["smart", "intelligent"]],
  ["anatomical_heart", "Anatomical Heart", "🫀", [], ["health", "heartbeat"]],
  ["lungs", "Lungs", "🫁", [], ["breathe"]],
  ["tooth", "Tooth", "🦷", [], ["teeth", "dentist"]],
  ["bone", "Bone", "🦴", [], ["skeleton"]],
  ["eyes", "Eyes", "👀", [], ["look", "watch", "stalk", "peek", "see"]],
  ["eye", "Eye", "👁️", [], ["face", "look", "see", "watch", "stare"]],
  ["tongue", "Tongue", "👅", [], ["mouth", "playful"]],
  ["lips", "Mouth", "👄", [], ["lips", "kiss"]],
  ["biting_lip", "Biting Lip", "🫦", [], ["flirt", "sexy", "pain", "worry"]],
  ["baby", "Baby", "👶", [], ["child", "boy", "girl", "toddler"]],
  ["child", "Child", "🧒", [], ["gender", "neutral", "young"]],
  ["boy", "Boy", "👦", [], ["man", "male", "guy", "teenager"]],
  ["girl", "Girl", "👧", [], ["female", "woman", "teenager"]],
  ["adult", "Adult", "🧑", [], ["person", "gender", "neutral"]],
  ["person_with_blond_hair", "Person Blond Hair", "👱", [], ["with", "hairstyle"]],
  ["man", "Man", "👨", [], ["mustache", "father", "dad", "guy", "classy", "sir", "moustache"]],
  ["bearded_person", "Person Beard", "🧔", [], ["bearded", "man", "bewhiskered"]],
  ["man_with_beard", "Man: Beard", "🧔‍♂️", [], ["man", "with", "facial", "hair"]],
  ["woman_with_beard", "Woman: Beard", "🧔‍♀️", [], ["woman", "with", "facial", "hair"]],
  ["red_haired_man", "Man: Red Hair", "👨‍🦰", [], ["haired", "man", "hairstyle"]],
  ["curly_haired_man", "Man: Curly Hair", "👨‍🦱", [], ["haired", "man", "hairstyle"]],
  ["white_haired_man", "Man: White Hair", "👨‍🦳", [], ["haired", "man", "old", "elder"]],
  ["bald_man", "Man: Bald", "👨‍🦲", [], ["man", "hairless"]],
  ["woman", "Woman", "👩", [], ["female", "girls", "lady"]],
  ["red_haired_woman", "Woman: Red Hair", "👩‍🦰", [], ["haired", "woman", "hairstyle"]],
  ["red_haired_person", "Person: Red Hair", "🧑‍🦰", [], ["haired", "person", "hairstyle"]],
  ["curly_haired_woman", "Woman: Curly Hair", "👩‍🦱", [], ["haired", "woman", "hairstyle"]],
  ["curly_haired_person", "Person: Curly Hair", "🧑‍🦱", [], ["haired", "person", "hairstyle"]],
  ["white_haired_woman", "Woman: White Hair", "👩‍🦳", [], ["haired", "woman", "old", "elder"]],
  ["white_haired_person", "Person: White Hair", "🧑‍🦳", [], ["haired", "person", "elder", "old"]],
  ["bald_woman", "Woman: Bald", "👩‍🦲", [], ["woman", "hairless"]],
  ["bald_person", "Person: Bald", "🧑‍🦲", [], ["person", "hairless"]],
  ["blond-haired-woman", "Woman: Blond Hair", "👱‍♀️", [], ["haired-woman", "woman", "female", "girl", "blonde", "person"]],
  ["blond-haired-man", "Man: Blond Hair", "👱‍♂️", [], ["haired-man", "man", "male", "boy", "blonde", "guy", "person"]],
  ["older_adult", "Older Adult", "🧓", [], ["person", "human", "elder", "senior", "gender", "neutral"]],
  ["older_man", "Old Man", "👴", [], ["older", "human", "male", "men", "elder", "senior"]],
  ["older_woman", "Old Woman", "👵", [], ["older", "human", "female", "women", "lady", "elder", "senior"]],
  ["person_frowning", "Person Frowning", "🙍", [], ["worried"]],
  ["man-frowning", "Man Frowning", "🙍‍♂️", [], ["male", "boy", "sad", "depressed", "discouraged", "unhappy"]],
  ["woman-frowning", "Woman Frowning", "🙍‍♀️", [], ["female", "girl", "sad", "depressed", "discouraged", "unhappy"]],
  ["person_with_pouting_face", "Person Pouting", "🙎", [], ["with", "face", "upset"]],
  ["man-pouting", "Man Pouting", "🙎‍♂️", [], ["male", "boy"]],
  ["woman-pouting", "Woman Pouting", "🙎‍♀️", [], ["female", "girl"]],
  ["no_good", "Person Gesturing No", "🙅", [], ["good", "decline"]],
  ["man-gesturing-no", "Man Gesturing No", "🙅‍♂️", [], ["gesturing-no", "male", "boy", "nope"]],
  ["woman-gesturing-no", "Woman Gesturing No", "🙅‍♀️", [], ["gesturing-no", "female", "girl", "nope"]],
  ["ok_woman", "Person Gesturing Ok", "🙆", [], ["woman", "agree"]],
  ["man-gesturing-ok", "Man Gesturing Ok", "🙆‍♂️", [], ["gesturing-ok", "men", "boy", "male", "blue", "human"]],
  ["woman-gesturing-ok", "Woman Gesturing Ok", "🙆‍♀️", [], ["gesturing-ok", "women", "girl", "female", "pink", "human"]],
  ["information_desk_person", "Person Tipping Hand", "💁", [], ["information", "desk"]],
  ["man-tipping-hand", "Man Tipping Hand", "💁‍♂️", [], ["tipping-hand", "male", "boy", "human", "information"]],
  ["woman-tipping-hand", "Woman Tipping Hand", "💁‍♀️", [], ["tipping-hand", "female", "girl", "human", "information"]],
  ["raising_hand", "Person Raising Hand", "🙋", [], ["question"]],
  ["man-raising-hand", "Man Raising Hand", "🙋‍♂️", [], ["raising-hand", "male", "boy"]],
  ["woman-raising-hand", "Woman Raising Hand", "🙋‍♀️", [], ["raising-hand", "female", "girl"]],
  ["deaf_person", "Deaf Person", "🧏", [], ["accessibility"]],
  ["deaf_man", "Deaf Man", "🧏‍♂️", [], ["accessibility"]],
  ["deaf_woman", "Deaf Woman", "🧏‍♀️", [], ["accessibility"]],
  ["bow", "Person Bowing", "🙇", [], ["bow", "respectiful"]],
  ["man-bowing", "Man Bowing", "🙇‍♂️", [], ["male", "boy"]],
  ["woman-bowing", "Woman Bowing", "🙇‍♀️", [], ["female", "girl"]],
  ["face_palm", "Face Palm", "🤦", [], ["person", "facepalming", "disappointed"]],
  ["man-facepalming", "Man Facepalming", "🤦‍♂️", [], ["male", "boy", "disbelief"]],
  ["woman-facepalming", "Woman Facepalming", "🤦‍♀️", [], ["female", "girl", "disbelief"]],
  ["shrug", "Shrug", "🤷", [], ["person", "shrugging", "regardless"]],
  ["man-shrugging", "Man Shrugging", "🤷‍♂️", [], ["male", "boy", "confused", "indifferent", "doubt"]],
  ["woman-shrugging", "Woman Shrugging", "🤷‍♀️", [], ["female", "girl", "confused", "indifferent", "doubt"]],
  ["health_worker", "Health Worker", "🧑‍⚕️", [], ["hospital"]],
  ["male-doctor", "Man Health Worker", "👨‍⚕️", [], ["male", "doctor", "nurse", "therapist", "healthcare", "human"]],
  ["female-doctor", "Woman Health Worker", "👩‍⚕️", [], ["female", "doctor", "nurse", "therapist", "healthcare", "human"]],
  ["student", "Student", "🧑‍🎓", [], ["learn"]],
  ["male-student", "Man Student", "👨‍🎓", [], ["male", "graduate", "human"]],
  ["female-student", "Woman Student", "👩‍🎓", [], ["female", "graduate", "human"]],
  ["teacher", "Teacher", "🧑‍🏫", [], ["professor"]],
  ["male-teacher", "Man Teacher", "👨‍🏫", [], ["male", "instructor", "professor", "human"]],
  ["female-teacher", "Woman Teacher", "👩‍🏫", [], ["female", "instructor", "professor", "human"]],
  ["judge", "Judge", "🧑‍⚖️", [], ["law"]],
  ["male-judge", "Man Judge", "👨‍⚖️", [], ["male", "justice", "court", "human"]],
  ["female-judge", "Woman Judge", "👩‍⚖️", [], ["female", "justice", "court", "human"]],
  ["farmer", "Farmer", "🧑‍🌾", [], ["crops"]],
  ["male-farmer", "Man Farmer", "👨‍🌾", [], ["male", "rancher", "gardener", "human"]],
  ["female-farmer", "Woman Farmer", "👩‍🌾", [], ["female", "rancher", "gardener", "human"]],
  ["cook", "Cook", "🧑‍🍳", [], ["food", "kitchen", "culinary"]],
  ["male-cook", "Man Cook", "👨‍🍳", [], ["male", "chef", "human"]],
  ["female-cook", "Woman Cook", "👩‍🍳", [], ["female", "chef", "human"]],
  ["mechanic", "Mechanic", "🧑‍🔧", [], ["worker", "technician"]],
  ["male-mechanic", "Man Mechanic", "👨‍🔧", [], ["male", "plumber", "human", "wrench"]],
  ["female-mechanic", "Woman Mechanic", "👩‍🔧", [], ["female", "plumber", "human", "wrench"]],
  ["factory_worker", "Factory Worker", "🧑‍🏭", [], ["labor"]],
  ["male-factory-worker", "Man Factory Worker", "👨‍🏭", [], ["male", "factory-worker", "assembly", "industrial", "human"]],
  ["female-factory-worker", "Woman Factory Worker", "👩‍🏭", [], ["female", "factory-worker", "assembly", "industrial", "human"]],
  ["office_worker", "Office Worker", "🧑‍💼", [], ["business"]],
  ["male-office-worker", "Man Office Worker", "👨‍💼", [], ["male", "office-worker", "business", "manager", "human"]],
  ["female-office-worker", "Woman Office Worker", "👩‍💼", [], ["female", "office-worker", "business", "manager", "human"]],
  ["scientist", "Scientist", "🧑‍🔬", [], ["chemistry"]],
  ["male-scientist", "Man Scientist", "👨‍🔬", [], ["male", "biologist", "chemist", "engineer", "physicist", "human"]],
  ["female-scientist", "Woman Scientist", "👩‍🔬", [], ["female", "biologist", "chemist", "engineer", "physicist", "human"]],
  ["technologist", "Technologist", "🧑‍💻", [], ["computer"]],
  ["male-technologist", "Man Technologist", "👨‍💻", ["man_technologist", "man-technologist"], ["male", "coder", "developer", "engineer", "programmer", "software", "human", "laptop", "computer"]],
  ["female-technologist", "Woman Technologist", "👩‍💻", ["woman_technologist", "woman-technologist"], ["female", "coder", "developer", "engineer", "programmer", "software", "human", "laptop", "computer"]],
  ["singer", "Singer", "🧑‍🎤", [], ["song", "artist", "performer"]],
  ["male-singer", "Man Singer", "👨‍🎤", [], ["male", "rockstar", "entertainer", "human"]],
  ["female-singer", "Woman Singer", "👩‍🎤", [], ["female", "rockstar", "entertainer", "human"]],
  ["artist", "Artist", "🧑‍🎨", [], ["painting", "draw", "creativity"]],
  ["male-artist", "Man Artist", "👨‍🎨", [], ["male", "painter", "human"]],
  ["female-artist", "Woman Artist", "👩‍🎨", [], ["female", "painter", "human"]],
  ["pilot", "Pilot", "🧑‍✈️", [], ["fly", "plane", "airplane"]],
  ["male-pilot", "Man Pilot", "👨‍✈️", [], ["male", "aviator", "plane", "human"]],
  ["female-pilot", "Woman Pilot", "👩‍✈️", [], ["female", "aviator", "plane", "human"]],
  ["astronaut", "Astronaut", "🧑‍🚀", [], ["outerspace"]],
  ["male-astronaut", "Man Astronaut", "👨‍🚀", [], ["male", "space", "rocket", "human"]],
  ["female-astronaut", "Woman Astronaut", "👩‍🚀", [], ["female", "space", "rocket", "human"]],
  ["firefighter", "Firefighter", "🧑‍🚒", [], ["fire"]],
  ["male-firefighter", "Man Firefighter", "👨‍🚒", [], ["male", "fireman", "human"]],
  ["female-firefighter", "Woman Firefighter", "👩‍🚒", [], ["female", "fireman", "human"]],
  ["cop", "Police Officer", "👮", [], ["cop"]],
  ["male-police-officer", "Man Police Officer", "👮‍♂️", [], ["male", "police-officer", "law", "legal", "enforcement", "arrest", "911"]],
  ["female-police-officer", "Woman Police Officer", "👮‍♀️", [], ["female", "police-officer", "law", "legal", "enforcement", "arrest", "911"]],
  ["sleuth_or_spy", "Detective", "🕵️", [], ["sleuth", "or", "spy", "human"]],
  ["male-detective", "Man Detective", "🕵️‍♂️", [], ["male", "crime"]],
  ["female-detective", "Woman Detective", "🕵️‍♀️", [], ["female", "human", "spy"]],
  ["guardsman", "Guard", "💂", [], ["guardsman", "protect"]],
  ["male-guard", "Man Guard", "💂‍♂️", [], ["male", "uk", "gb", "british", "guy", "royal"]],
  ["female-guard", "Woman Guard", "💂‍♀️", [], ["female", "uk", "gb", "british", "royal"]],
  ["ninja", "Ninja", "🥷", [], ["ninjutsu", "skills", "japanese"]],
  ["construction_worker", "Construction Worker", "👷", [], ["labor", "build"]],
  ["male-construction-worker", "Man Construction Worker", "👷‍♂️", [], ["male", "construction-worker", "human", "wip", "guy", "build", "labor"]],
  ["female-construction-worker", "Woman Construction Worker", "👷‍♀️", [], ["female", "construction-worker", "human", "wip", "build", "labor"]],
  ["person_with_crown", "Person with Crown", "🫅", [], ["royalty", "power"]],
  ["prince", "Prince", "🤴", [], ["boy", "man", "male", "crown", "royal", "king"]],
  ["princess", "Princess", "👸", [], ["girl", "woman", "female", "blond", "crown", "royal", "queen"]],
  ["man_with_turban", "Man with Turban", "👳", [], ["person", "wearing", "headdress"]],
  ["man-wearing-turban", "Man Wearing Turban", "👳‍♂️", [], ["wearing-turban", "male", "indian", "hinduism", "arabs"]],
  ["woman-wearing-turban", "Woman Wearing Turban", "👳‍♀️", [], ["wearing-turban", "female", "indian", "hinduism", "arabs"]],
  ["man_with_gua_pi_mao", "Man with Gua Pi Mao", "👲", [], ["skullcap", "male", "boy", "chinese"]],
  ["person_with_headscarf", "Woman with Headscarf", "🧕", [], ["person", "female", "hijab", "mantilla", "tichel"]],
  ["person_in_tuxedo", "Man in Tuxedo", "🤵", [], ["person", "couple", "marriage", "wedding", "groom"]],
  ["man_in_tuxedo", "Man in Tuxedo", "🤵‍♂️", [], ["formal", "fashion"]],
  ["woman_in_tuxedo", "Woman in Tuxedo", "🤵‍♀️", [], ["formal", "fashion"]],
  ["bride_with_veil", "Bride with Veil", "👰", [], ["couple", "marriage", "wedding", "woman"]],
  ["man_with_veil", "Man with Veil", "👰‍♂️", [], ["wedding", "marriage"]],
  ["woman_with_veil", "Woman with Veil", "👰‍♀️", [], ["wedding", "marriage"]],
  ["pregnant_woman", "Pregnant Woman", "🤰", [], ["baby"]],
  ["pregnant_man", "Pregnant Man", "🫃", [], ["baby", "belly"]],
  ["pregnant_person", "Pregnant Person", "🫄", [], ["baby", "belly"]],
  ["breast-feeding", "Breast-Feeding", "🤱", [], ["breast", "feeding", "nursing", "baby"]],
  ["woman_feeding_baby", "Woman Feeding Baby", "👩‍🍼", [], ["birth", "food"]],
  ["man_feeding_baby", "Man Feeding Baby", "👨‍🍼", [], ["birth", "food"]],
  ["person_feeding_baby", "Person Feeding Baby", "🧑‍🍼", [], ["birth", "food"]],
  ["angel", "Baby Angel", "👼", [], ["heaven", "wings", "halo"]],
  ["santa", "Santa Claus", "🎅", [], ["festival", "man", "male", "xmas", "father", "christmas"]],
  ["mrs_claus", "Mrs. Claus", "🤶", ["mother_christmas"], ["mrs", "mother", "christmas", "woman", "female", "xmas"]],
  ["mx_claus", "Mx Claus", "🧑‍🎄", [], ["christmas"]],
  ["superhero", "Superhero", "🦸", [], ["marvel"]],
  ["male_superhero", "Man Superhero", "🦸‍♂️", [], ["male", "good", "hero", "superpowers"]],
  ["female_superhero", "Woman Superhero", "🦸‍♀️", [], ["female", "good", "heroine", "superpowers"]],
  ["supervillain", "Supervillain", "🦹", [], ["marvel"]],
  ["male_supervillain", "Man Supervillain", "🦹‍♂️", [], ["male", "evil", "bad", "criminal", "hero", "superpowers"]],
  ["female_supervillain", "Woman Supervillain", "🦹‍♀️", [], ["female", "evil", "bad", "criminal", "heroine", "superpowers"]],
  ["mage", "Mage", "🧙", [], ["magic"]],
  ["male_mage", "Man Mage", "🧙‍♂️", [], ["male", "sorcerer"]],
  ["female_mage", "Woman Mage", "🧙‍♀️", [], ["female", "witch"]],
  ["fairy", "Fairy", "🧚", [], ["wings", "magical"]],
  ["male_fairy", "Man Fairy", "🧚‍♂️", [], ["male"]],
  ["female_fairy", "Woman Fairy", "🧚‍♀️", [], ["female"]],
  ["vampire", "Vampire", "🧛", [], ["blood", "twilight"]],
  ["male_vampire", "Man Vampire", "🧛‍♂️", [], ["male", "dracula"]],
  ["female_vampire", "Woman Vampire", "🧛‍♀️", [], ["female"]],
  ["merperson", "Merperson", "🧜", [], ["sea"]],
  ["merman", "Merman", "🧜‍♂️", [], ["man", "male", "triton"]],
  ["mermaid", "Mermaid", "🧜‍♀️", [], ["woman", "female", "merwoman", "ariel"]],
  ["elf", "Elf", "🧝", [], ["magical"]],
  ["male_elf", "Man Elf", "🧝‍♂️", [], ["male"]],
  ["female_elf", "Woman Elf", "🧝‍♀️", [], ["female"]],
  ["genie", "Genie", "🧞", [], ["magical", "wishes"]],
  ["male_genie", "Man Genie", "🧞‍♂️", [], ["male"]],
  ["female_genie", "Woman Genie", "🧞‍♀️", [], ["female"]],
  ["zombie", "Zombie", "🧟", [], ["dead"]],
  ["male_zombie", "Man Zombie", "🧟‍♂️", [], ["male", "dracula", "undead", "walking", "dead"]],
  ["female_zombie", "Woman Zombie", "🧟‍♀️", [], ["female", "undead", "walking", "dead"]],
  ["troll", "Troll", "🧌", [], ["mystical", "monster"]],
  ["massage", "Face Massage", "💆", [], ["person", "getting", "relax"]],
  ["man-getting-massage", "Man Getting Massage", "💆‍♂️", [], ["getting-massage", "male", "boy", "head"]],
  ["woman-getting-massage", "Woman Getting Massage", "💆‍♀️", [], ["getting-massage", "female", "girl", "head"]],
  ["haircut", "Haircut", "💇", [], ["person", "getting", "hairstyle"]],
  ["man-getting-haircut", "Man Getting Haircut", "💇‍♂️", [], ["getting-haircut", "male", "boy"]],
  ["woman-getting-haircut", "Woman Getting Haircut", "💇‍♀️", [], ["getting-haircut", "female", "girl"]],
  ["walking", "Pedestrian", "🚶", [], ["walking", "person", "move"]],
  ["man-walking", "Man Walking", "🚶‍♂️", [], ["human", "feet", "steps"]],
  ["woman-walking", "Woman Walking", "🚶‍♀️", [], ["human", "feet", "steps", "female"]],
  ["standing_person", "Standing Person", "🧍", [], ["still"]],
  ["man_standing", "Man Standing", "🧍‍♂️", [], ["still"]],
  ["woman_standing", "Woman Standing", "🧍‍♀️", [], ["still"]],
  ["kneeling_person", "Kneeling Person", "🧎", [], ["pray", "respectful"]],
  ["man_kneeling", "Man Kneeling", "🧎‍♂️", [], ["pray", "respectful"]],
  ["woman_kneeling", "Woman Kneeling", "🧎‍♀️", [], ["respectful", "pray"]],
  ["person_with_probing_cane", "Person with White Cane", "🧑‍🦯", [], ["probing", "blind"]],
  ["man_with_probing_cane", "Man with White Cane", "👨‍🦯", [], ["probing", "blind"]],
  ["woman_with_probing_cane", "Woman with White Cane", "👩‍🦯", [], ["probing", "blind"]],
  ["person_in_motorized_wheelchair", "Person in Motorized Wheelchair", "🧑‍🦼", [], ["disability", "accessibility"]],
  ["man_in_motorized_wheelchair", "Man in Motorized Wheelchair", "👨‍🦼", [], ["disability", "accessibility"]],
  ["woman_in_motorized_wheelchair", "Woman in Motorized Wheelchair", "👩‍🦼", [], ["disability", "accessibility"]],
  ["person_in_manual_wheelchair", "Person in Manual Wheelchair", "🧑‍🦽", [], ["disability", "accessibility"]],
  ["man_in_manual_wheelchair", "Man in Manual Wheelchair", "👨‍🦽", [], ["disability", "accessibility"]],
  ["woman_in_manual_wheelchair", "Woman in Manual Wheelchair", "👩‍🦽", [], ["disability", "accessibility"]],
  ["runner", "Runner", "🏃", ["running"], ["running", "person", "move"]],
  ["man-running", "Man Running", "🏃‍♂️", [], ["walking", "exercise", "race"]],
  ["woman-running", "Woman Running", "🏃‍♀️", [], ["walking", "exercise", "race", "female"]],
  ["dancer", "Dancer", "💃", [], ["woman", "dancing", "female", "girl", "fun"]],
  ["man_dancing", "Man Dancing", "🕺", [], ["male", "boy", "fun", "dancer"]],
  ["man_in_business_suit_levitating", "Person in Suit Levitating", "🕴️", [], ["man", "business", "levitate", "hover", "jump"]],
  ["dancers", "Woman with Bunny Ears", "👯", [], ["dancers", "people", "perform", "costume"]],
  ["men-with-bunny-ears-partying", "Men with Bunny Ears", "👯‍♂️", ["man-with-bunny-ears-partying"], ["with-bunny-ears-partying", "man", "male", "boys"]],
  ["women-with-bunny-ears-partying", "Women with Bunny Ears", "👯‍♀️", ["woman-with-bunny-ears-partying"], ["with-bunny-ears-partying", "woman", "female", "girls"]],
  ["person_in_steamy_room", "Person in Steamy Room", "🧖", [], ["relax", "spa"]],
  ["man_in_steamy_room", "Man in Steamy Room", "🧖‍♂️", [], ["male", "spa", "steamroom", "sauna"]],
  ["woman_in_steamy_room", "Woman in Steamy Room", "🧖‍♀️", [], ["female", "spa", "steamroom", "sauna"]],
  ["person_climbing", "Person Climbing", "🧗", [], ["sport"]],
  ["man_climbing", "Man Climbing", "🧗‍♂️", [], ["sports", "hobby", "male", "rock"]],
  ["woman_climbing", "Woman Climbing", "🧗‍♀️", [], ["sports", "hobby", "female", "rock"]],
  ["fencer", "Fencer", "🤺", [], ["person", "fencing", "sports", "sword"]],
  ["horse_racing", "Horse Racing", "🏇", [], ["animal", "betting", "competition", "gambling", "luck"]],
  ["skier", "Skier", "⛷️", [], ["sports", "winter", "snow"]],
  ["snowboarder", "Snowboarder", "🏂", [], ["sports", "winter"]],
  ["golfer", "Person Golfing", "🏌️", [], ["golfer", "sports", "business"]],
  ["man-golfing", "Man Golfing", "🏌️‍♂️", [], ["sport"]],
  ["woman-golfing", "Woman Golfing", "🏌️‍♀️", [], ["sports", "business", "female"]],
  ["surfer", "Surfer", "🏄", [], ["person", "surfing", "sport", "sea"]],
  ["man-surfing", "Man Surfing", "🏄‍♂️", [], ["sports", "ocean", "sea", "summer", "beach"]],
  ["woman-surfing", "Woman Surfing", "🏄‍♀️", [], ["sports", "ocean", "sea", "summer", "beach", "female"]],
  ["rowboat", "Rowboat", "🚣", [], ["person", "rowing", "boat", "sport", "move"]],
  ["man-rowing-boat", "Man Rowing Boat", "🚣‍♂️", [], ["rowing-boat", "sports", "hobby", "water", "ship"]],
  ["woman-rowing-boat", "Woman Rowing Boat", "🚣‍♀️", [], ["rowing-boat", "sports", "hobby", "water", "ship", "female"]],
  ["swimmer", "Swimmer", "🏊", [], ["person", "swimming", "sport", "pool"]],
  ["man-swimming", "Man Swimming", "🏊‍♂️", [], ["sports", "exercise", "human", "athlete", "water", "summer"]],
  ["woman-swimming", "Woman Swimming", "🏊‍♀️", [], ["sports", "exercise", "human", "athlete", "water", "summer", "female"]],
  ["person_with_ball", "Person Bouncing Ball", "⛹️", [], ["with", "sports", "human"]],
  ["man-bouncing-ball", "Man Bouncing Ball", "⛹️‍♂️", [], ["bouncing-ball", "sport"]],
  ["woman-bouncing-ball", "Woman Bouncing Ball", "⛹️‍♀️", [], ["bouncing-ball", "sports", "human", "female"]],
  ["weight_lifter", "Person Lifting Weights", "🏋️", [], ["weight", "lifter", "sports", "training", "exercise"]],
  ["man-lifting-weights", "Man Lifting Weights", "🏋️‍♂️", [], ["lifting-weights", "sport"]],
  ["woman-lifting-weights", "Woman Lifting Weights", "🏋️‍♀️", [], ["lifting-weights", "sports", "training", "exercise", "female"]],
  ["bicyclist", "Bicyclist", "🚴", [], ["person", "biking", "sport", "move"]],
  ["man-biking", "Man Biking", "🚴‍♂️", [], ["sports", "bike", "exercise", "hipster"]],
  ["woman-biking", "Woman Biking", "🚴‍♀️", [], ["sports", "bike", "exercise", "hipster", "female"]],
  ["mountain_bicyclist", "Mountain Bicyclist", "🚵", [], ["person", "biking", "sport", "move"]],
  ["man-mountain-biking", "Man Mountain Biking", "🚵‍♂️", [], ["mountain-biking", "transportation", "sports", "human", "race", "bike"]],
  ["woman-mountain-biking", "Woman Mountain Biking", "🚵‍♀️", [], ["mountain-biking", "transportation", "sports", "human", "race", "bike", "female"]],
  ["person_doing_cartwheel", "Person Cartwheeling", "🤸", [], ["doing", "cartwheel", "sport", "gymnastic"]],
  ["man-cartwheeling", "Man Cartwheeling", "🤸‍♂️", [], ["gymnastics"]],
  ["woman-cartwheeling", "Woman Cartwheeling", "🤸‍♀️", [], ["gymnastics"]],
  ["wrestlers", "Wrestlers", "🤼", [], ["people", "wrestling", "sport"]],
  ["man-wrestling", "Men Wrestling", "🤼‍♂️", [], ["man", "sports", "wrestlers"]],
  ["woman-wrestling", "Women Wrestling", "🤼‍♀️", [], ["woman", "sports", "wrestlers"]],
  ["water_polo", "Water Polo", "🤽", [], ["person", "playing", "sport"]],
  ["man-playing-water-polo", "Man Playing Water Polo", "🤽‍♂️", [], ["playing-water-polo", "sports", "pool"]],
  ["woman-playing-water-polo", "Woman Playing Water Polo", "🤽‍♀️", [], ["playing-water-polo", "sports", "pool"]],
  ["handball", "Handball", "🤾", [], ["person", "playing", "sport"]],
  ["man-playing-handball", "Man Playing Handball", "🤾‍♂️", [], ["playing-handball", "sports"]],
  ["woman-playing-handball", "Woman Playing Handball", "🤾‍♀️", [], ["playing-handball", "sports"]],
  ["juggling", "Juggling", "🤹", [], ["person", "performance", "balance"]],
  ["man-juggling", "Man Juggling", "🤹‍♂️", [], ["juggle", "balance", "skill", "multitask"]],
  ["woman-juggling", "Woman Juggling", "🤹‍♀️", [], ["juggle", "balance", "skill", "multitask"]],
  ["person_in_lotus_position", "Person in Lotus Position", "🧘", [], ["meditate"]],
  ["man_in_lotus_position", "Man in Lotus Position", "🧘‍♂️", [], ["male", "meditation", "yoga", "serenity", "zen", "mindfulness"]],
  ["woman_in_lotus_position", "Woman in Lotus Position", "🧘‍♀️", [], ["female", "meditation", "yoga", "serenity", "zen", "mindfulness"]],
  ["bath", "Bath", "🛀", [], ["person", "taking", "clean", "shower", "bathroom"]],
  ["sleeping_accommodation", "Person in Bed", "🛌", [], ["sleeping", "accommodation", "rest"]],
  ["people_holding_hands", "People Holding Hands", "🧑‍🤝‍🧑", [], ["friendship"]],
  ["two_women_holding_hands", "Women Holding Hands", "👭", ["women_holding_hands"], ["two", "pair", "friendship", "couple", "love", "like", "female", "people", "human"]],
  ["man_and_woman_holding_hands", "Man and Woman Holding Hands", "👫", ["woman_and_man_holding_hands", "couple"], ["couple", "pair", "people", "human", "love", "date", "dating", "like", "affection", "valentines", "marriage"]],
  ["two_men_holding_hands", "Men Holding Hands", "👬", ["men_holding_hands"], ["two", "pair", "couple", "love", "like", "bromance", "friendship", "people", "human"]],
  ["couplekiss", "Kiss", "💏", [], ["couplekiss", "pair", "valentines", "love", "like", "dating", "marriage"]],
  ["woman-kiss-man", "Kiss: Woman, Man", "👩‍❤️‍💋‍👨", [], ["woman", "kiss-man", "kiss", "love"]],
  ["man-kiss-man", "Kiss: Man, Man", "👨‍❤️‍💋‍👨", [], ["kiss-man", "kiss", "pair", "valentines", "love", "like", "dating", "marriage"]],
  ["woman-kiss-woman", "Kiss: Woman, Woman", "👩‍❤️‍💋‍👩", [], ["kiss-woman", "kiss", "pair", "valentines", "love", "like", "dating", "marriage"]],
  ["couple_with_heart", "Couple with Heart", "💑", [], ["pair", "love", "like", "affection", "human", "dating", "valentines", "marriage"]],
  ["woman-heart-man", "Couple with Heart: Woman, Man", "👩‍❤️‍👨", [], ["woman", "heart-man", "heart", "love"]],
  ["man-heart-man", "Couple with Heart: Man, Man", "👨‍❤️‍👨", [], ["heart-man", "heart", "pair", "love", "like", "affection", "human", "dating", "valentines", "marriage"]],
  ["woman-heart-woman", "Couple with Heart: Woman, Woman", "👩‍❤️‍👩", [], ["heart-woman", "heart", "pair", "love", "like", "affection", "human", "dating", "valentines", "marriage"]],
  ["family", "Family", "👪", [], ["home", "parents", "child", "mom", "dad", "father", "mother", "people", "human"]],
  ["man-woman-boy", "Family: Man, Woman, Boy", "👨‍👩‍👦", [], ["man", "woman-boy", "family", "woman", "love"]],
  ["man-woman-girl", "Family: Man, Woman, Girl", "👨‍👩‍👧", [], ["man", "woman-girl", "family", "woman", "home", "parents", "people", "human", "child"]],
  ["man-woman-girl-boy", "Family: Man, Woman, Girl, Boy", "👨‍👩‍👧‍👦", [], ["man", "woman-girl-boy", "family", "woman", "girl", "home", "parents", "people", "human", "children"]],
  ["man-woman-boy-boy", "Family: Man, Woman, Boy, Boy", "👨‍👩‍👦‍👦", [], ["man", "woman-boy-boy", "family", "woman", "home", "parents", "people", "human", "children"]],
  ["man-woman-girl-girl", "Family: Man, Woman, Girl, Girl", "👨‍👩‍👧‍👧", [], ["man", "woman-girl-girl", "family", "woman", "home", "parents", "people", "human", "children"]],
  ["man-man-boy", "Family: Man, Man, Boy", "👨‍👨‍👦", [], ["man", "man-boy", "family", "home", "parents", "people", "human", "children"]],
  ["man-man-girl", "Family: Man, Man, Girl", "👨‍👨‍👧", [], ["man", "man-girl", "family", "home", "parents", "people", "human", "children"]],
  ["man-man-girl-boy", "Family: Man, Man, Girl, Boy", "👨‍👨‍👧‍👦", [], ["man", "man-girl-boy", "family", "girl", "home", "parents", "people", "human", "children"]],
  ["man-man-boy-boy", "Family: Man, Man, Boy, Boy", "👨‍👨‍👦‍👦", [], ["man", "man-boy-boy", "family", "home", "parents", "people", "human", "children"]],
  ["man-man-girl-girl", "Family: Man, Man, Girl, Girl", "👨‍👨‍👧‍👧", [], ["man", "man-girl-girl", "family", "home", "parents", "people", "human", "children"]],
  ["woman-woman-boy", "Family: Woman, Woman, Boy", "👩‍👩‍👦", [], ["woman", "woman-boy", "family", "home", "parents", "people", "human", "children"]],
  ["woman-woman-girl", "Family: Woman, Woman, Girl", "👩‍👩‍👧", [], ["woman", "woman-girl", "family", "home", "parents", "people", "human", "children"]],
  ["woman-woman-girl-boy", "Family: Woman, Woman, Girl, Boy", "👩‍👩‍👧‍👦", [], ["woman", "woman-girl-boy", "family", "girl", "home", "parents", "people", "human", "children"]],
  ["woman-woman-boy-boy", "Family: Woman, Woman, Boy, Boy", "👩‍👩‍👦‍👦", [], ["woman", "woman-boy-boy", "family", "home", "parents", "people", "human", "children"]],
  ["woman-woman-girl-girl", "Family: Woman, Woman, Girl, Girl", "👩‍👩‍👧‍👧", [], ["woman", "woman-girl-girl", "family", "home", "parents", "people", "human", "children"]],
  ["man-boy", "Family: Man, Boy", "👨‍👦", [], ["man", "family", "home", "parent", "people", "human", "child"]],
  ["man-boy-boy", "Family: Man, Boy, Boy", "👨‍👦‍👦", [], ["man", "boy-boy", "family", "home", "parent", "people", "human", "children"]],
  ["man-girl", "Family: Man, Girl", "👨‍👧", [], ["man", "family", "home", "parent", "people", "human", "child"]],
  ["man-girl-boy", "Family: Man, Girl, Boy", "👨‍👧‍👦", [], ["man", "girl-boy", "family", "girl", "home", "parent", "people", "human", "children"]],
  ["man-girl-girl", "Family: Man, Girl, Girl", "👨‍👧‍👧", [], ["man", "girl-girl", "family", "home", "parent", "people", "human", "children"]],
  ["woman-boy", "Family: Woman, Boy", "👩‍👦", [], ["woman", "family", "home", "parent", "people", "human", "child"]],
  ["woman-boy-boy", "Family: Woman, Boy, Boy", "👩‍👦‍👦", [], ["woman", "boy-boy", "family", "home", "parent", "people", "human", "children"]],
  ["woman-girl", "Family: Woman, Girl", "👩‍👧", [], ["woman", "family", "home", "parent", "people", "human", "child"]],
  ["woman-girl-boy", "Family: Woman, Girl, Boy", "👩‍👧‍👦", [], ["woman", "girl-boy", "family", "girl", "home", "parent", "people", "human", "children"]],
  ["woman-girl-girl", "Family: Woman, Girl, Girl", "👩‍👧‍👧", [], ["woman", "girl-girl", "family", "home", "parent", "people", "human", "children"]],
  ["speaking_head_in_silhouette", "Speaking Head", "🗣️", [], ["in", "silhouette", "user", "person", "human", "sing", "say", "talk"]],
  ["bust_in_silhouette", "Bust in Silhouette", "👤", [], ["user", "person", "human"]],
  ["busts_in_silhouette", "Busts in Silhouette", "👥", [], ["user", "person", "human", "group", "team"]],
  ["people_hugging", "People Hugging", "🫂", [], ["care"]],
  ["footprints", "Footprints", "👣", [], ["feet", "tracking", "walking", "beach"]],
  ["monkey_face", "Monkey Face", "🐵", [], ["animal", "nature", "circus"]],
  ["monkey", "Monkey", "🐒", [], ["animal", "nature", "banana", "circus"]],
  ["gorilla", "Gorilla", "🦍", [], ["animal", "nature", "circus"]],
  ["orangutan", "Orangutan", "🦧", [], ["animal"]],
  ["dog", "Dog Face", "🐶", [], ["animal", "friend", "nature", "woof", "puppy", "pet", "faithful"]],
  ["dog2", "Dog", "🐕", [], ["dog2", "animal", "nature", "friend", "doge", "pet", "faithful"]],
  ["guide_dog", "Guide Dog", "🦮", [], ["animal", "blind"]],
  ["service_dog", "Service Dog", "🐕‍🦺", [], ["blind", "animal"]],
  ["poodle", "Poodle", "🐩", [], ["dog", "animal", "101", "nature", "pet"]],
  ["wolf", "Wolf", "🐺", [], ["animal", "nature", "wild"]],
  ["fox_face", "Fox", "🦊", [], ["face", "animal", "nature"]],
  ["raccoon", "Raccoon", "🦝", [], ["animal", "nature"]],
  ["cat", "Cat Face", "🐱", [], ["animal", "meow", "nature", "pet", "kitten"]],
  ["cat2", "Cat", "🐈", [], ["cat2", "animal", "meow", "pet", "cats"]],
  ["black_cat", "Black Cat", "🐈‍⬛", [], ["superstition", "luck"]],
  ["lion_face", "Lion", "🦁", [], ["face", "animal", "nature"]],
  ["tiger", "Tiger Face", "🐯", [], ["animal", "cat", "danger", "wild", "nature", "roar"]],
  ["tiger2", "Tiger", "🐅", [], ["tiger2", "animal", "nature", "roar"]],
  ["leopard", "Leopard", "🐆", [], ["animal", "nature"]],
  ["horse", "Horse Face", "🐴", [], ["animal", "brown", "nature"]],
  ["moose", "Moose", "🫎", [], ["shrek", "canada", "sweden", "sven", "cool"]],
  ["donkey", "Donkey", "🫏", [], ["eeyore", "mule"]],
  ["racehorse", "Horse", "🐎", [], ["racehorse", "animal", "gamble", "luck"]],
  ["unicorn_face", "Unicorn", "🦄", [], ["face", "animal", "nature", "mystical"]],
  ["zebra_face", "Zebra", "🦓", [], ["face", "animal", "nature", "stripes", "safari"]],
  ["deer", "Deer", "🦌", [], ["animal", "nature", "horns", "venison"]],
  ["bison", "Bison", "🦬", [], ["ox"]],
  ["cow", "Cow Face", "🐮", [], ["beef", "ox", "animal", "nature", "moo", "milk"]],
  ["ox", "Ox", "🐂", [], ["animal", "cow", "beef"]],
  ["water_buffalo", "Water Buffalo", "🐃", [], ["animal", "nature", "ox", "cow"]],
  ["cow2", "Cow", "🐄", [], ["cow2", "beef", "ox", "animal", "nature", "moo", "milk"]],
  ["pig", "Pig Face", "🐷", [], ["animal", "oink", "nature"]],
  ["pig2", "Pig", "🐖", [], ["pig2", "animal", "nature"]],
  ["boar", "Boar", "🐗", [], ["animal", "nature"]],
  ["pig_nose", "Pig Nose", "🐽", [], ["animal", "oink"]],
  ["ram", "Ram", "🐏", [], ["animal", "sheep", "nature"]],
  ["sheep", "Ewe", "🐑", [], ["sheep", "animal", "nature", "wool", "shipit"]],
  ["goat", "Goat", "🐐", [], ["animal", "nature"]],
  ["dromedary_camel", "Camel", "🐪", [], ["dromedary", "animal", "hot", "desert", "hump"]],
  ["camel", "Bactrian Camel", "🐫", [], ["two", "hump", "animal", "nature", "hot", "desert"]],
  ["llama", "Llama", "🦙", [], ["animal", "nature", "alpaca"]],
  ["giraffe_face", "Giraffe", "🦒", [], ["face", "animal", "nature", "spots", "safari"]],
  ["elephant", "Elephant", "🐘", [], ["animal", "nature", "nose", "th", "circus"]],
  ["mammoth", "Mammoth", "🦣", [], ["elephant", "tusks"]],
  ["rhinoceros", "Rhinoceros", "🦏", [], ["animal", "nature", "horn"]],
  ["hippopotamus", "Hippopotamus", "🦛", [], ["animal", "nature"]],
  ["mouse", "Mouse Face", "🐭", [], ["animal", "nature", "cheese", "wedge", "rodent"]],
  ["mouse2", "Mouse", "🐁", [], ["mouse2", "animal", "nature", "rodent"]],
  ["rat", "Rat", "🐀", [], ["animal", "mouse", "rodent"]],
  ["hamster", "Hamster", "🐹", [], ["animal", "nature"]],
  ["rabbit", "Rabbit Face", "🐰", [], ["animal", "nature", "pet", "spring", "magic", "bunny"]],
  ["rabbit2", "Rabbit", "🐇", [], ["rabbit2", "animal", "nature", "pet", "magic", "spring"]],
  ["chipmunk", "Chipmunk", "🐿️", [], ["animal", "nature", "rodent", "squirrel"]],
  ["beaver", "Beaver", "🦫", [], ["animal", "rodent"]],
  ["hedgehog", "Hedgehog", "🦔", [], ["animal", "nature", "spiny"]],
  ["bat", "Bat", "🦇", [], ["animal", "nature", "blind", "vampire"]],
  ["bear", "Bear", "🐻", [], ["animal", "nature", "wild"]],
  ["polar_bear", "Polar Bear", "🐻‍❄️", [], ["animal", "arctic"]],
  ["koala", "Koala", "🐨", [], ["animal", "nature"]],
  ["panda_face", "Panda", "🐼", [], ["face", "animal", "nature"]],
  ["sloth", "Sloth", "🦥", [], ["animal"]],
  ["otter", "Otter", "🦦", [], ["animal"]],
  ["skunk", "Skunk", "🦨", [], ["animal"]],
  ["kangaroo", "Kangaroo", "🦘", [], ["animal", "nature", "australia", "joey", "hop", "marsupial"]],
  ["badger", "Badger", "🦡", [], ["animal", "nature", "honey"]],
  ["feet", "Paw Prints", "🐾", ["paw_prints"], ["feet", "animal", "tracking", "footprints", "dog", "cat", "pet"]],
  ["turkey", "Turkey", "🦃", [], ["animal", "bird"]],
  ["chicken", "Chicken", "🐔", [], ["animal", "cluck", "nature", "bird"]],
  ["rooster", "Rooster", "🐓", [], ["animal", "nature", "chicken"]],
  ["hatching_chick", "Hatching Chick", "🐣", [], ["animal", "chicken", "egg", "born", "baby", "bird"]],
  ["baby_chick", "Baby Chick", "🐤", [], ["animal", "chicken", "bird"]],
  ["hatched_chick", "Front-Facing Baby Chick", "🐥", [], ["hatched", "front", "facing", "animal", "chicken", "bird"]],
  ["bird", "Bird", "🐦", [], ["animal", "nature", "fly", "tweet", "spring"]],
  ["penguin", "Penguin", "🐧", [], ["animal", "nature"]],
  ["dove_of_peace", "Dove", "🕊️", [], ["of", "peace", "animal", "bird"]],
  ["eagle", "Eagle", "🦅", [], ["animal", "nature", "bird"]],
  ["duck", "Duck", "🦆", [], ["animal", "nature", "bird", "mallard"]],
  ["swan", "Swan", "🦢", [], ["animal", "nature", "bird"]],
  ["owl", "Owl", "🦉", [], ["animal", "nature", "bird", "hoot"]],
  ["dodo", "Dodo", "🦤", [], ["animal", "bird"]],
  ["feather", "Feather", "🪶", [], ["bird", "fly"]],
  ["flamingo", "Flamingo", "🦩", [], ["animal"]],
  ["peacock", "Peacock", "🦚", [], ["animal", "nature", "peahen", "bird"]],
  ["parrot", "Parrot", "🦜", [], ["animal", "nature", "bird", "pirate", "talk"]],
  ["wing", "Wing", "🪽", [], ["angel", "birds", "flying"]],
  ["black_bird", "Black Bird", "🐦‍⬛", [], ["crow"]],
  ["goose", "Goose", "🪿", [], ["silly", "jemima", "goosebumps"]],
  ["frog", "Frog", "🐸", [], ["animal", "nature", "croak", "toad"]],
  ["crocodile", "Crocodile", "🐊", [], ["animal", "nature", "reptile", "lizard", "alligator"]],
  ["turtle", "Turtle", "🐢", [], ["animal", "slow", "nature", "tortoise"]],
  ["lizard", "Lizard", "🦎", [], ["animal", "nature", "reptile"]],
  ["snake", "Snake", "🐍", [], ["animal", "evil", "nature", "hiss", "python"]],
  ["dragon_face", "Dragon Face", "🐲", [], ["animal", "myth", "nature", "chinese", "green"]],
  ["dragon", "Dragon", "🐉", [], ["animal", "myth", "nature", "chinese", "green"]],
  ["sauropod", "Sauropod", "🦕", [], ["animal", "nature", "dinosaur", "brachiosaurus", "brontosaurus", "diplodocus", "extinct"]],
  ["t-rex", "T-Rex", "🦖", [], ["t", "rex", "animal", "nature", "dinosaur", "tyrannosaurus", "extinct"]],
  ["whale", "Spouting Whale", "🐳", [], ["animal", "nature", "sea", "ocean"]],
  ["whale2", "Whale", "🐋", [], ["whale2", "animal", "nature", "sea", "ocean"]],
  ["dolphin", "Dolphin", "🐬", ["flipper"], ["flipper", "animal", "nature", "fish", "sea", "ocean", "fins", "beach"]],
  ["seal", "Seal", "🦭", [], ["animal", "creature", "sea"]],
  ["fish", "Fish", "🐟", [], ["animal", "food", "nature"]],
  ["tropical_fish", "Tropical Fish", "🐠", [], ["animal", "swim", "ocean", "beach", "nemo"]],
  ["blowfish", "Blowfish", "🐡", [], ["animal", "nature", "food", "sea", "ocean"]],
  ["shark", "Shark", "🦈", [], ["animal", "nature", "fish", "sea", "ocean", "jaws", "fins", "beach"]],
  ["octopus", "Octopus", "🐙", [], ["animal", "creature", "ocean", "sea", "nature", "beach"]],
  ["shell", "Spiral Shell", "🐚", [], ["nature", "sea", "beach"]],
  ["coral", "Coral", "🪸", [], ["ocean", "sea", "reef"]],
  ["jellyfish", "Jellyfish", "🪼", [], ["sting", "tentacles"]],
  ["snail", "Snail", "🐌", [], ["slow", "animal", "shell"]],
  ["butterfly", "Butterfly", "🦋", [], ["animal", "insect", "nature", "caterpillar"]],
  ["bug", "Bug", "🐛", [], ["animal", "insect", "nature", "worm"]],
  ["ant", "Ant", "🐜", [], ["animal", "insect", "nature", "bug"]],
  ["bee", "Honeybee", "🐝", ["honeybee"], ["bee", "animal", "insect", "nature", "bug", "spring", "honey"]],
  ["beetle", "Beetle", "🪲", [], ["insect"]],
  ["ladybug", "Lady Beetle", "🐞", ["lady_beetle"], ["ladybug", "animal", "insect", "nature"]],
  ["cricket", "Cricket", "🦗", [], ["animal", "chirp"]],
  ["cockroach", "Cockroach", "🪳", [], ["insect", "pests"]],
  ["spider", "Spider", "🕷️", [], ["animal", "arachnid"]],
  ["spider_web", "Spider Web", "🕸️", [], ["animal", "insect", "arachnid", "silk"]],
  ["scorpion", "Scorpion", "🦂", [], ["animal", "arachnid"]],
  ["mosquito", "Mosquito", "🦟", [], ["animal", "nature", "insect", "malaria"]],
  ["fly", "Fly", "🪰", [], ["insect"]],
  ["worm", "Worm", "🪱", [], ["animal"]],
  ["microbe", "Microbe", "🦠", [], ["amoeba", "bacteria", "germs", "virus", "covid"]],
  ["bouquet", "Bouquet", "💐", [], ["flowers", "nature", "spring"]],
  ["cherry_blossom", "Cherry Blossom", "🌸", [], ["nature", "plant", "spring", "flower"]],
  ["white_flower", "White Flower", "💮", [], ["japanese", "spring"]],
  ["lotus", "Lotus", "🪷", [], ["flower", "calm", "meditation"]],
  ["rosette", "Rosette", "🏵️", [], ["flower", "decoration", "military"]],
  ["rose", "Rose", "🌹", [], ["flowers", "valentines", "love", "spring"]],
  ["wilted_flower", "Wilted Flower", "🥀", [], ["plant", "nature", "rose"]],
  ["hibiscus", "Hibiscus", "🌺", [], ["plant", "vegetable", "flowers", "beach"]],
  ["sunflower", "Sunflower", "🌻", [], ["nature", "plant", "fall"]],
  ["blossom", "Blossom", "🌼", [], ["nature", "flowers", "yellow"]],
  ["tulip", "Tulip", "🌷", [], ["flowers", "plant", "nature", "summer", "spring"]],
  ["hyacinth", "Hyacinth", "🪻", [], ["flower", "lavender"]],
  ["seedling", "Seedling", "🌱", [], ["plant", "nature", "grass", "lawn", "spring"]],
  ["potted_plant", "Potted Plant", "🪴", [], ["greenery", "house"]],
  ["evergreen_tree", "Evergreen Tree", "🌲", [], ["plant", "nature"]],
  ["deciduous_tree", "Deciduous Tree", "🌳", [], ["plant", "nature"]],
  ["palm_tree", "Palm Tree", "🌴", [], ["plant", "vegetable", "nature", "summer", "beach", "mojito", "tropical"]],
  ["cactus", "Cactus", "🌵", [], ["vegetable", "plant", "nature"]],
  ["ear_of_rice", "Ear of Rice", "🌾", [], ["sheaf", "nature", "plant"]],
  ["herb", "Herb", "🌿", [], ["vegetable", "plant", "medicine", "weed", "grass", "lawn"]],
  ["shamrock", "Shamrock", "☘️", [], ["vegetable", "plant", "nature", "irish", "clover"]],
  ["four_leaf_clover", "Four Leaf Clover", "🍀", [], ["vegetable", "plant", "nature", "lucky", "irish"]],
  ["maple_leaf", "Maple Leaf", "🍁", [], ["nature", "plant", "vegetable", "ca", "fall"]],
  ["fallen_leaf", "Fallen Leaf", "🍂", [], ["nature", "plant", "vegetable", "leaves"]],
  ["leaves", "Leaf Fluttering in Wind", "🍃", [], ["leaves", "nature", "plant", "tree", "vegetable", "grass", "lawn", "spring"]],
  ["empty_nest", "Empty Nest", "🪹", [], ["bird"]],
  ["nest_with_eggs", "Nest with Eggs", "🪺", [], ["bird"]],
  ["mushroom", "Mushroom", "🍄", [], ["plant", "vegetable"]],
  ["grapes", "Grapes", "🍇", [], ["fruit", "food", "wine"]],
  ["melon", "Melon", "🍈", [], ["fruit", "nature", "food"]],
  ["watermelon", "Watermelon", "🍉", [], ["fruit", "food", "picnic", "summer"]],
  ["tangerine", "Tangerine", "🍊", [], ["food", "fruit", "nature", "orange"]],
  ["lemon", "Lemon", "🍋", [], ["fruit", "nature"]],
  ["banana", "Banana", "🍌", [], ["fruit", "food", "monkey"]],
  ["pineapple", "Pineapple", "🍍", [], ["fruit", "nature", "food"]],
  ["mango", "Mango", "🥭", [], ["fruit", "food", "tropical"]],
  ["apple", "Red Apple", "🍎", [], ["fruit", "mac", "school"]],
  ["green_apple", "Green Apple", "🍏", [], ["fruit", "nature"]],
  ["pear", "Pear", "🍐", [], ["fruit", "nature", "food"]],
  ["peach", "Peach", "🍑", [], ["fruit", "nature", "food"]],
  ["cherries", "Cherries", "🍒", [], ["food", "fruit"]],
  ["strawberry", "Strawberry", "🍓", [], ["fruit", "food", "nature"]],
  ["blueberries", "Blueberries", "🫐", [], ["fruit"]],
  ["kiwifruit", "Kiwifruit", "🥝", [], ["kiwi", "fruit", "food"]],
  ["tomato", "Tomato", "🍅", [], ["fruit", "vegetable", "nature", "food"]],
  ["olive", "Olive", "🫒", [], ["fruit"]],
  ["coconut", "Coconut", "🥥", [], ["fruit", "nature", "food", "palm"]],
  ["avocado", "Avocado", "🥑", [], ["fruit", "food"]],
  ["eggplant", "Eggplant", "🍆", [], ["vegetable", "nature", "food", "aubergine"]],
  ["potato", "Potato", "🥔", [], ["food", "tuber", "vegatable", "starch"]],
  ["carrot", "Carrot", "🥕", [], ["vegetable", "food", "orange"]],
  ["corn", "Ear of Corn", "🌽", [], ["food", "vegetable", "plant"]],
  ["hot_pepper", "Hot Pepper", "🌶️", [], ["food", "spicy", "chilli", "chili"]],
  ["bell_pepper", "Bell Pepper", "🫑", [], ["fruit", "plant"]],
  ["cucumber", "Cucumber", "🥒", [], ["fruit", "food", "pickle"]],
  ["leafy_green", "Leafy Green", "🥬", [], ["food", "vegetable", "plant", "bok", "choy", "cabbage", "kale", "lettuce"]],
  ["broccoli", "Broccoli", "🥦", [], ["fruit", "food", "vegetable"]],
  ["garlic", "Garlic", "🧄", [], ["food", "spice", "cook"]],
  ["onion", "Onion", "🧅", [], ["cook", "food", "spice"]],
  ["peanuts", "Peanuts", "🥜", [], ["food", "nut"]],
  ["beans", "Beans", "🫘", [], ["food"]],
  ["chestnut", "Chestnut", "🌰", [], ["food", "squirrel"]],
  ["ginger_root", "Ginger Root", "🫚", [], ["spice", "yellow", "cooking", "gingerbread"]],
  ["pea_pod", "Pea Pod", "🫛", [], ["cozy", "green"]],
  ["bread", "Bread", "🍞", [], ["food", "wheat", "breakfast", "toast"]],
  ["croissant", "Croissant", "🥐", [], ["food", "bread", "french"]],
  ["baguette_bread", "Baguette Bread", "🥖", [], ["food", "french", "france", "bakery"]],
  ["flatbread", "Flatbread", "🫓", [], ["flour", "food", "bakery"]],
  ["pretzel", "Pretzel", "🥨", [], ["food", "bread", "twisted", "germany", "bakery"]],
  ["bagel", "Bagel", "🥯", [], ["food", "bread", "bakery", "schmear", "jewish"]],
  ["pancakes", "Pancakes", "🥞", [], ["food", "breakfast", "flapjacks", "hotcakes", "brunch"]],
  ["waffle", "Waffle", "🧇", [], ["food", "breakfast", "brunch"]],
  ["cheese_wedge", "Cheese Wedge", "🧀", [], ["food", "chadder", "swiss"]],
  ["meat_on_bone", "Meat on Bone", "🍖", [], ["good", "food", "drumstick"]],
  ["poultry_leg", "Poultry Leg", "🍗", [], ["food", "meat", "drumstick", "bird", "chicken", "turkey"]],
  ["cut_of_meat", "Cut of Meat", "🥩", [], ["food", "cow", "chop", "lambchop", "porkchop"]],
  ["bacon", "Bacon", "🥓", [], ["food", "breakfast", "pork", "pig", "meat", "brunch"]],
  ["hamburger", "Hamburger", "🍔", [], ["meat", "fast", "food", "beef", "cheeseburger", "mcdonalds", "burger", "king"]],
  ["fries", "French Fries", "🍟", [], ["chips", "snack", "fast", "food", "potato"]],
  ["pizza", "Pizza", "🍕", [], ["food", "party", "italy"]],
  ["hotdog", "Hot Dog", "🌭", [], ["hotdog", "food", "frankfurter", "america"]],
  ["sandwich", "Sandwich", "🥪", [], ["food", "lunch", "bread", "toast", "bakery"]],
  ["taco", "Taco", "🌮", [], ["food", "mexican"]],
  ["burrito", "Burrito", "🌯", [], ["food", "mexican"]],
  ["tamale", "Tamale", "🫔", [], ["food", "masa"]],
  ["stuffed_flatbread", "Stuffed Flatbread", "🥙", [], ["food", "gyro", "mediterranean"]],
  ["falafel", "Falafel", "🧆", [], ["food", "mediterranean"]],
  ["egg", "Egg", "🥚", [], ["food", "chicken", "breakfast"]],
  ["fried_egg", "Cooking", "🍳", ["cooking"], ["fried", "egg", "food", "breakfast", "kitchen", "skillet"]],
  ["shallow_pan_of_food", "Shallow Pan of Food", "🥘", [], ["cooking", "casserole", "paella", "skillet"]],
  ["stew", "Pot of Food", "🍲", [], ["stew", "meat", "soup", "hot"]],
  ["fondue", "Fondue", "🫕", [], ["cheese", "pot", "food"]],
  ["bowl_with_spoon", "Bowl with Spoon", "🥣", [], ["food", "breakfast", "cereal", "oatmeal", "porridge"]],
  ["green_salad", "Green Salad", "🥗", [], ["food", "healthy", "lettuce", "vegetable"]],
  ["popcorn", "Popcorn", "🍿", [], ["food", "movie", "theater", "films", "snack", "drama"]],
  ["butter", "Butter", "🧈", [], ["food", "cook"]],
  ["salt", "Salt", "🧂", [], ["condiment", "shaker"]],
  ["canned_food", "Canned Food", "🥫", [], ["soup", "tomatoes"]],
  ["bento", "Bento Box", "🍱", [], ["food", "japanese", "lunch"]],
  ["rice_cracker", "Rice Cracker", "🍘", [], ["food", "japanese", "snack"]],
  ["rice_ball", "Rice Ball", "🍙", [], ["food", "japanese"]],
  ["rice", "Cooked Rice", "🍚", [], ["food", "asian"]],
  ["curry", "Curry Rice", "🍛", [], ["food", "spicy", "hot", "indian"]],
  ["ramen", "Steaming Bowl", "🍜", [], ["ramen", "food", "japanese", "noodle", "chopsticks"]],
  ["spaghetti", "Spaghetti", "🍝", [], ["food", "italian", "pasta", "noodle"]],
  ["sweet_potato", "Roasted Sweet Potato", "🍠", [], ["food", "nature", "plant"]],
  ["oden", "Oden", "🍢", [], ["food", "japanese"]],
  ["sushi", "Sushi", "🍣", [], ["food", "fish", "japanese", "rice"]],
  ["fried_shrimp", "Fried Shrimp", "🍤", [], ["food", "animal", "appetizer", "summer"]],
  ["fish_cake", "Fish Cake with Swirl", "🍥", [], ["food", "japan", "sea", "beach", "narutomaki", "pink", "kamaboko", "surimi", "ramen"]],
  ["moon_cake", "Moon Cake", "🥮", [], ["food", "autumn", "dessert"]],
  ["dango", "Dango", "🍡", [], ["food", "dessert", "sweet", "japanese", "barbecue", "meat"]],
  ["dumpling", "Dumpling", "🥟", [], ["food", "empanada", "pierogi", "potsticker", "gyoza"]],
  ["fortune_cookie", "Fortune Cookie", "🥠", [], ["food", "prophecy", "dessert"]],
  ["takeout_box", "Takeout Box", "🥡", [], ["food", "leftovers"]],
  ["crab", "Crab", "🦀", [], ["animal", "crustacean"]],
  ["lobster", "Lobster", "🦞", [], ["animal", "nature", "bisque", "claws", "seafood"]],
  ["shrimp", "Shrimp", "🦐", [], ["animal", "ocean", "nature", "seafood"]],
  ["squid", "Squid", "🦑", [], ["animal", "nature", "ocean", "sea"]],
  ["oyster", "Oyster", "🦪", [], ["food"]],
  ["icecream", "Soft Ice Cream", "🍦", [], ["icecream", "food", "hot", "dessert", "summer"]],
  ["shaved_ice", "Shaved Ice", "🍧", [], ["hot", "dessert", "summer"]],
  ["ice_cream", "Ice Cream", "🍨", [], ["food", "hot", "dessert"]],
  ["doughnut", "Doughnut", "🍩", [], ["food", "dessert", "snack", "sweet", "donut"]],
  ["cookie", "Cookie", "🍪", [], ["food", "snack", "oreo", "chocolate", "sweet", "dessert"]],
  ["birthday", "Birthday Cake", "🎂", [], ["food", "dessert"]],
  ["cake", "Shortcake", "🍰", [], ["cake", "food", "dessert"]],
  ["cupcake", "Cupcake", "🧁", [], ["food", "dessert", "bakery", "sweet"]],
  ["pie", "Pie", "🥧", [], ["food", "dessert", "pastry"]],
  ["chocolate_bar", "Chocolate Bar", "🍫", [], ["food", "snack", "dessert", "sweet"]],
  ["candy", "Candy", "🍬", [], ["snack", "dessert", "sweet", "lolly"]],
  ["lollipop", "Lollipop", "🍭", [], ["food", "snack", "candy", "sweet"]],
  ["custard", "Custard", "🍮", [], ["dessert", "food"]],
  ["honey_pot", "Honey Pot", "🍯", [], ["bees", "sweet", "kitchen"]],
  ["baby_bottle", "Baby Bottle", "🍼", [], ["food", "container", "milk"]],
  ["glass_of_milk", "Glass of Milk", "🥛", [], ["beverage", "drink", "cow"]],
  ["coffee", "Hot Beverage", "☕", [], ["coffee", "caffeine", "latte", "espresso", "mug"]],
  ["teapot", "Teapot", "🫖", [], ["drink", "hot"]],
  ["tea", "Teacup Without Handle", "🍵", [], ["tea", "drink", "bowl", "breakfast", "green", "british"]],
  ["sake", "Sake", "🍶", [], ["wine", "drink", "drunk", "beverage", "japanese", "alcohol", "booze"]],
  ["champagne", "Bottle with Popping Cork", "🍾", [], ["champagne", "drink", "wine", "celebration"]],
  ["wine_glass", "Wine Glass", "🍷", [], ["drink", "beverage", "drunk", "alcohol", "booze"]],
  ["cocktail", "Cocktail Glass", "🍸", [], ["drink", "drunk", "alcohol", "beverage", "booze", "mojito"]],
  ["tropical_drink", "Tropical Drink", "🍹", [], ["beverage", "cocktail", "summer", "beach", "alcohol", "booze", "mojito"]],
  ["beer", "Beer Mug", "🍺", [], ["relax", "beverage", "drink", "drunk", "party", "pub", "summer", "alcohol", "booze"]],
  ["beers", "Clinking Beer Mugs", "🍻", [], ["beers", "relax", "beverage", "drink", "drunk", "party", "pub", "summer", "alcohol", "booze"]],
  ["clinking_glasses", "Clinking Glasses", "🥂", [], ["beverage", "drink", "party", "alcohol", "celebrate", "cheers", "wine", "champagne", "toast"]],
  ["tumbler_glass", "Tumbler Glass", "🥃", [], ["drink", "beverage", "drunk", "alcohol", "liquor", "booze", "bourbon", "scotch", "whisky", "shot"]],
  ["pouring_liquid", "Pouring Liquid", "🫗", [], ["cup", "water"]],
  ["cup_with_straw", "Cup with Straw", "🥤", [], ["drink", "soda"]],
  ["bubble_tea", "Bubble Tea", "🧋", [], ["taiwan", "boba", "milk", "straw"]],
  ["beverage_box", "Beverage Box", "🧃", [], ["drink"]],
  ["mate_drink", "Mate", "🧉", [], ["drink", "tea", "beverage"]],
  ["ice_cube", "Ice", "🧊", [], ["cube", "water", "cold"]],
  ["chopsticks", "Chopsticks", "🥢", [], ["food"]],
  ["knife_fork_plate", "Fork and Knife with Plate", "🍽️", [], ["food", "eat", "meal", "lunch", "dinner", "restaurant"]],
  ["fork_and_knife", "Fork and Knife", "🍴", [], ["cutlery", "kitchen"]],
  ["spoon", "Spoon", "🥄", [], ["cutlery", "kitchen", "tableware"]],
  ["hocho", "Hocho", "🔪", ["knife"], ["knife", "kitchen", "blade", "cutlery", "weapon"]],
  ["jar", "Jar", "🫙", [], ["container", "sauce"]],
  ["amphora", "Amphora", "🏺", [], ["vase", "jar"]],
  ["earth_africa", "Earth Globe Europe-Africa", "🌍", [], ["africa", "showing", "europe", "world", "international"]],
  ["earth_americas", "Earth Globe Americas", "🌎", [], ["showing", "world", "USA", "international"]],
  ["earth_asia", "Earth Globe Asia-Australia", "🌏", [], ["asia", "showing", "australia", "world", "east", "international"]],
  ["globe_with_meridians", "Globe with Meridians", "🌐", [], ["earth", "international", "world", "internet", "interweb", "i18n"]],
  ["world_map", "World Map", "🗺️", [], ["location", "direction"]],
  ["japan", "Map of Japan", "🗾", [], ["nation", "country", "japanese", "asia"]],
  ["compass", "Compass", "🧭", [], ["magnetic", "navigation", "orienteering"]],
  ["snow_capped_mountain", "Snow-Capped Mountain", "🏔️", [], ["snow", "capped", "photo", "nature", "environment", "winter", "cold"]],
  ["mountain", "Mountain", "⛰️", [], ["photo", "nature", "environment"]],
  ["volcano", "Volcano", "🌋", [], ["photo", "nature", "disaster"]],
  ["mount_fuji", "Mount Fuji", "🗻", [], ["photo", "mountain", "nature", "japanese"]],
  ["camping", "Camping", "🏕️", [], ["photo", "outdoors", "tent"]],
  ["beach_with_umbrella", "Beach with Umbrella", "🏖️", [], ["weather", "summer", "sunny", "sand", "mojito"]],
  ["desert", "Desert", "🏜️", [], ["photo", "warm", "saharah"]],
  ["desert_island", "Desert Island", "🏝️", [], ["photo", "tropical", "mojito"]],
  ["national_park", "National Park", "🏞️", [], ["photo", "environment", "nature"]],
  ["stadium", "Stadium", "🏟️", [], ["photo", "place", "sports", "concert", "venue"]],
  ["classical_building", "Classical Building", "🏛️", [], ["art", "culture", "history"]],
  ["building_construction", "Building Construction", "🏗️", [], ["wip", "working", "progress"]],
  ["bricks", "Brick", "🧱", [], ["bricks"]],
  ["rock", "Rock", "🪨", [], ["stone"]],
  ["wood", "Wood", "🪵", [], ["nature", "timber", "trunk"]],
  ["hut", "Hut", "🛖", [], ["house", "structure"]],
  ["house_buildings", "Houses", "🏘️", [], ["house", "buildings", "photo"]],
  ["derelict_house_building", "Derelict House", "🏚️", [], ["building", "abandon", "evict", "broken"]],
  ["house", "House", "🏠", [], ["building", "home"]],
  ["house_with_garden", "House with Garden", "🏡", [], ["home", "plant", "nature"]],
  ["office", "Office Building", "🏢", [], ["bureau", "work"]],
  ["post_office", "Japanese Post Office", "🏣", [], ["building", "envelope", "communication"]],
  ["european_post_office", "Post Office", "🏤", [], ["european", "building", "email"]],
  ["hospital", "Hospital", "🏥", [], ["building", "health", "surgery", "doctor"]],
  ["bank", "Bank", "🏦", [], ["building", "money", "sales", "cash", "business", "enterprise"]],
  ["hotel", "Hotel", "🏨", [], ["building", "accomodation", "checkin"]],
  ["love_hotel", "Love Hotel", "🏩", [], ["like", "affection", "dating"]],
  ["convenience_store", "Convenience Store", "🏪", [], ["building", "shopping", "groceries"]],
  ["school", "School", "🏫", [], ["building", "student", "education", "learn", "teach"]],
  ["department_store", "Department Store", "🏬", [], ["building", "shopping", "mall"]],
  ["factory", "Factory", "🏭", [], ["building", "industry", "pollution", "smoke"]],
  ["japanese_castle", "Japanese Castle", "🏯", [], ["photo", "building"]],
  ["european_castle", "Castle", "🏰", [], ["european", "building", "royalty", "history"]],
  ["wedding", "Wedding", "💒", [], ["love", "like", "affection", "couple", "marriage", "bride", "groom"]],
  ["tokyo_tower", "Tokyo Tower", "🗼", [], ["photo", "japanese"]],
  ["statue_of_liberty", "Statue of Liberty", "🗽", [], ["american", "newyork"]],
  ["church", "Church", "⛪", [], ["building", "religion", "christ"]],
  ["mosque", "Mosque", "🕌", [], ["islam", "worship", "minaret"]],
  ["hindu_temple", "Hindu Temple", "🛕", [], ["religion"]],
  ["synagogue", "Synagogue", "🕍", [], ["judaism", "worship", "temple", "jewish"]],
  ["shinto_shrine", "Shinto Shrine", "⛩️", [], ["temple", "japan", "kyoto"]],
  ["kaaba", "Kaaba", "🕋", [], ["mecca", "mosque", "islam"]],
  ["fountain", "Fountain", "⛲", [], ["photo", "summer", "water", "fresh"]],
  ["tent", "Tent", "⛺", [], ["photo", "camping", "outdoors"]],
  ["foggy", "Foggy", "🌁", [], ["photo", "mountain"]],
  ["night_with_stars", "Night with Stars", "🌃", [], ["evening", "city", "downtown"]],
  ["cityscape", "Cityscape", "🏙️", [], ["photo", "night", "life", "urban"]],
  ["sunrise_over_mountains", "Sunrise over Mountains", "🌄", [], ["view", "vacation", "photo"]],
  ["sunrise", "Sunrise", "🌅", [], ["morning", "view", "vacation", "photo"]],
  ["city_sunset", "Cityscape at Dusk", "🌆", [], ["city", "sunset", "photo", "evening", "sky", "buildings"]],
  ["city_sunrise", "Sunset", "🌇", [], ["city", "sunrise", "photo", "good", "morning", "dawn"]],
  ["bridge_at_night", "Bridge at Night", "🌉", [], ["photo", "sanfrancisco"]],
  ["hotsprings", "Hot Springs", "♨️", [], ["hotsprings", "bath", "warm", "relax"]],
  ["carousel_horse", "Carousel Horse", "🎠", [], ["photo", "carnival"]],
  ["playground_slide", "Playground Slide", "🛝", [], ["fun", "park"]],
  ["ferris_wheel", "Ferris Wheel", "🎡", [], ["photo", "carnival", "londoneye"]],
  ["roller_coaster", "Roller Coaster", "🎢", [], ["carnival", "playground", "photo", "fun"]],
  ["barber", "Barber Pole", "💈", [], ["hair", "salon", "style"]],
  ["circus_tent", "Circus Tent", "🎪", [], ["festival", "carnival", "party"]],
  ["steam_locomotive", "Locomotive", "🚂", [], ["steam", "transportation", "vehicle", "train"]],
  ["railway_car", "Railway Car", "🚃", [], ["transportation", "vehicle"]],
  ["bullettrain_side", "High-Speed Train", "🚄", [], ["bullettrain", "side", "high", "speed", "transportation", "vehicle"]],
  ["bullettrain_front", "Bullet Train", "🚅", [], ["bullettrain", "front", "transportation", "vehicle", "speed", "fast", "public", "travel"]],
  ["train2", "Train", "🚆", [], ["train2", "transportation", "vehicle"]],
  ["metro", "Metro", "🚇", [], ["transportation", "blue", "square", "mrt", "underground", "tube"]],
  ["light_rail", "Light Rail", "🚈", [], ["transportation", "vehicle"]],
  ["station", "Station", "🚉", [], ["transportation", "vehicle", "public"]],
  ["tram", "Tram", "🚊", [], ["transportation", "vehicle"]],
  ["monorail", "Monorail", "🚝", [], ["transportation", "vehicle"]],
  ["mountain_railway", "Mountain Railway", "🚞", [], ["transportation", "vehicle"]],
  ["train", "Tram Car", "🚋", [], ["train", "transportation", "vehicle", "carriage", "public", "travel"]],
  ["bus", "Bus", "🚌", [], ["car", "vehicle", "transportation"]],
  ["oncoming_bus", "Oncoming Bus", "🚍", [], ["vehicle", "transportation"]],
  ["trolleybus", "Trolleybus", "🚎", [], ["bart", "transportation", "vehicle"]],
  ["minibus", "Minibus", "🚐", [], ["vehicle", "car", "transportation"]],
  ["ambulance", "Ambulance", "🚑", [], ["health", "911", "hospital"]],
  ["fire_engine", "Fire Engine", "🚒", [], ["transportation", "cars", "vehicle"]],
  ["police_car", "Police Car", "🚓", [], ["vehicle", "cars", "transportation", "law", "legal", "enforcement"]],
  ["oncoming_police_car", "Oncoming Police Car", "🚔", [], ["vehicle", "law", "legal", "enforcement", "911"]],
  ["taxi", "Taxi", "🚕", [], ["uber", "vehicle", "cars", "transportation"]],
  ["oncoming_taxi", "Oncoming Taxi", "🚖", [], ["vehicle", "cars", "uber"]],
  ["car", "Automobile", "🚗", ["red_car"], ["car", "red", "transportation", "vehicle"]],
  ["oncoming_automobile", "Oncoming Automobile", "🚘", [], ["car", "vehicle", "transportation"]],
  ["blue_car", "Recreational Vehicle", "🚙", [], ["blue", "car", "sport", "utility", "transportation"]],
  ["pickup_truck", "Pickup Truck", "🛻", [], ["car", "transportation"]],
  ["truck", "Delivery Truck", "🚚", [], ["cars", "transportation"]],
  ["articulated_lorry", "Articulated Lorry", "🚛", [], ["vehicle", "cars", "transportation", "express"]],
  ["tractor", "Tractor", "🚜", [], ["vehicle", "car", "farming", "agriculture"]],
  ["racing_car", "Racing Car", "🏎️", [], ["sports", "race", "fast", "formula", "f1"]],
  ["racing_motorcycle", "Motorcycle", "🏍️", [], ["racing", "race", "sports", "fast"]],
  ["motor_scooter", "Motor Scooter", "🛵", [], ["vehicle", "vespa", "sasha"]],
  ["manual_wheelchair", "Manual Wheelchair", "🦽", [], ["accessibility"]],
  ["motorized_wheelchair", "Motorized Wheelchair", "🦼", [], ["accessibility"]],
  ["auto_rickshaw", "Auto Rickshaw", "🛺", [], ["move", "transportation"]],
  ["bike", "Bicycle", "🚲", [], ["bike", "sports", "exercise", "hipster"]],
  ["scooter", "Scooter", "🛴", [], ["kick", "vehicle", "razor"]],
  ["skateboard", "Skateboard", "🛹", [], ["board"]],
  ["roller_skate", "Roller Skate", "🛼", [], ["footwear", "sports"]],
  ["busstop", "Bus Stop", "🚏", [], ["busstop", "transportation", "wait"]],
  ["motorway", "Motorway", "🛣️", [], ["road", "cupertino", "interstate", "highway"]],
  ["railway_track", "Railway Track", "🛤️", [], ["train", "transportation"]],
  ["oil_drum", "Oil Drum", "🛢️", [], ["barrell"]],
  ["fuelpump", "Fuel Pump", "⛽", [], ["fuelpump", "gas", "station", "petroleum"]],
  ["wheel", "Wheel", "🛞", [], ["car", "transport"]],
  ["rotating_light", "Police Car Light", "🚨", [], ["rotating", "ambulance", "911", "emergency", "alert", "error", "pinged", "law", "legal"]],
  ["traffic_light", "Horizontal Traffic Light", "🚥", [], ["transportation", "signal"]],
  ["vertical_traffic_light", "Vertical Traffic Light", "🚦", [], ["transportation", "driving"]],
  ["octagonal_sign", "Stop Sign", "🛑", [], ["octagonal"]],
  ["construction", "Construction", "🚧", [], ["wip", "progress", "caution", "warning"]],
  ["anchor", "Anchor", "⚓", [], ["ship", "ferry", "sea", "boat"]],
  ["ring_buoy", "Ring Buoy", "🛟", [], ["life", "saver", "preserver"]],
  ["boat", "Sailboat", "⛵", ["sailboat"], ["boat", "ship", "summer", "transportation", "water", "sailing"]],
  ["canoe", "Canoe", "🛶", [], ["boat", "paddle", "water", "ship"]],
  ["speedboat", "Speedboat", "🚤", [], ["ship", "transportation", "vehicle", "summer"]],
  ["passenger_ship", "Passenger Ship", "🛳️", [], ["yacht", "cruise", "ferry"]],
  ["ferry", "Ferry", "⛴️", [], ["boat", "ship", "yacht"]],
  ["motor_boat", "Motor Boat", "🛥️", [], ["ship"]],
  ["ship", "Ship", "🚢", [], ["transportation", "titanic", "deploy"]],
  ["airplane", "Airplane", "✈️", [], ["vehicle", "transportation", "flight", "fly"]],
  ["small_airplane", "Small Airplane", "🛩️", [], ["flight", "transportation", "fly", "vehicle"]],
  ["airplane_departure", "Airplane Departure", "🛫", [], ["airport", "flight", "landing"]],
  ["airplane_arriving", "Airplane Arrival", "🛬", [], ["arriving", "airport", "flight", "boarding"]],
  ["parachute", "Parachute", "🪂", [], ["fly", "glide"]],
  ["seat", "Seat", "💺", [], ["sit", "airplane", "transport", "bus", "flight", "fly"]],
  ["helicopter", "Helicopter", "🚁", [], ["transportation", "vehicle", "fly"]],
  ["suspension_railway", "Suspension Railway", "🚟", [], ["vehicle", "transportation"]],
  ["mountain_cableway", "Mountain Cableway", "🚠", [], ["transportation", "vehicle", "ski"]],
  ["aerial_tramway", "Aerial Tramway", "🚡", [], ["transportation", "vehicle", "ski"]],
  ["satellite", "Satellite", "🛰️", [], ["communication", "gps", "orbit", "spaceflight", "NASA", "ISS"]],
  ["rocket", "Rocket", "🚀", [], ["launch", "ship", "staffmode", "NASA", "outer", "space", "fly"]],
  ["flying_saucer", "Flying Saucer", "🛸", [], ["transportation", "vehicle", "ufo"]],
  ["bellhop_bell", "Bellhop Bell", "🛎️", [], ["service"]],
  ["luggage", "Luggage", "🧳", [], ["packing", "travel"]],
  ["hourglass", "Hourglass", "⌛", [], ["done", "time", "clock", "oldschool", "limit", "exam", "quiz", "test"]],
  ["hourglass_flowing_sand", "Hourglass Not Done", "⏳", [], ["flowing", "sand", "oldschool", "time", "countdown"]],
  ["watch", "Watch", "⌚", [], ["time", "accessories"]],
  ["alarm_clock", "Alarm Clock", "⏰", [], ["time", "wake"]],
  ["stopwatch", "Stopwatch", "⏱️", [], ["time", "deadline"]],
  ["timer_clock", "Timer Clock", "⏲️", [], ["alarm"]],
  ["mantelpiece_clock", "Mantelpiece Clock", "🕰️", [], ["time"]],
  ["clock12", "Twelve O’clock", "🕛", [], ["clock12", "o", "clock", "12", "00:00", "0000", "12:00", "1200", "time", "noon", "midnight", "midday", "late", "early", "schedule"]],
  ["clock1230", "Twelve-Thirty", "🕧", [], ["clock1230", "twelve", "thirty", "00:30", "0030", "12:30", "1230", "time", "late", "early", "schedule"]],
  ["clock1", "One O’clock", "🕐", [], ["clock1", "o", "clock", "1", "1:00", "100", "13:00", "1300", "time", "late", "early", "schedule"]],
  ["clock130", "One-Thirty", "🕜", [], ["clock130", "one", "thirty", "1:30", "130", "13:30", "1330", "time", "late", "early", "schedule"]],
  ["clock2", "Two O’clock", "🕑", [], ["clock2", "o", "clock", "2", "2:00", "200", "14:00", "1400", "time", "late", "early", "schedule"]],
  ["clock230", "Two-Thirty", "🕝", [], ["clock230", "two", "thirty", "2:30", "230", "14:30", "1430", "time", "late", "early", "schedule"]],
  ["clock3", "Three O’clock", "🕒", [], ["clock3", "o", "clock", "3", "3:00", "300", "15:00", "1500", "time", "late", "early", "schedule"]],
  ["clock330", "Three-Thirty", "🕞", [], ["clock330", "three", "thirty", "3:30", "330", "15:30", "1530", "time", "late", "early", "schedule"]],
  ["clock4", "Four O’clock", "🕓", [], ["clock4", "o", "clock", "4", "4:00", "400", "16:00", "1600", "time", "late", "early", "schedule"]],
  ["clock430", "Four-Thirty", "🕟", [], ["clock430", "four", "thirty", "4:30", "430", "16:30", "1630", "time", "late", "early", "schedule"]],
  ["clock5", "Five O’clock", "🕔", [], ["clock5", "o", "clock", "5", "5:00", "500", "17:00", "1700", "time", "late", "early", "schedule"]],
  ["clock530", "Five-Thirty", "🕠", [], ["clock530", "five", "thirty", "5:30", "530", "17:30", "1730", "time", "late", "early", "schedule"]],
  ["clock6", "Six O’clock", "🕕", [], ["clock6", "o", "clock", "6", "6:00", "600", "18:00", "1800", "time", "late", "early", "schedule", "dawn", "dusk"]],
  ["clock630", "Six-Thirty", "🕡", [], ["clock630", "six", "thirty", "6:30", "630", "18:30", "1830", "time", "late", "early", "schedule"]],
  ["clock7", "Seven O’clock", "🕖", [], ["clock7", "o", "clock", "7", "7:00", "700", "19:00", "1900", "time", "late", "early", "schedule"]],
  ["clock730", "Seven-Thirty", "🕢", [], ["clock730", "seven", "thirty", "7:30", "730", "19:30", "1930", "time", "late", "early", "schedule"]],
  ["clock8", "Eight O’clock", "🕗", [], ["clock8", "o", "clock", "8", "8:00", "800", "20:00", "2000", "time", "late", "early", "schedule"]],
  ["clock830", "Eight-Thirty", "🕣", [], ["clock830", "eight", "thirty", "8:30", "830", "20:30", "2030", "time", "late", "early", "schedule"]],
  ["clock9", "Nine O’clock", "🕘", [], ["clock9", "o", "clock", "9", "9:00", "900", "21:00", "2100", "time", "late", "early", "schedule"]],
  ["clock930", "Nine-Thirty", "🕤", [], ["clock930", "nine", "thirty", "9:30", "930", "21:30", "2130", "time", "late", "early", "schedule"]],
  ["clock10", "Ten O’clock", "🕙", [], ["clock10", "o", "clock", "10", "10:00", "1000", "22:00", "2200", "time", "late", "early", "schedule"]],
  ["clock1030", "Ten-Thirty", "🕥", [], ["clock1030", "ten", "thirty", "10:30", "1030", "22:30", "2230", "time", "late", "early", "schedule"]],
  ["clock11", "Eleven O’clock", "🕚", [], ["clock11", "o", "clock", "11", "11:00", "1100", "23:00", "2300", "time", "late", "early", "schedule"]],
  ["clock1130", "Eleven-Thirty", "🕦", [], ["clock1130", "eleven", "thirty", "11:30", "1130", "23:30", "2330", "time", "late", "early", "schedule"]],
  ["new_moon", "New Moon", "🌑", [], ["nature", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["waxing_crescent_moon", "Waxing Crescent Moon", "🌒", [], ["nature", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["first_quarter_moon", "First Quarter Moon", "🌓", [], ["nature", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["moon", "Waxing Gibbous Moon", "🌔", ["waxing_gibbous_moon"], ["nature", "night", "sky", "gray", "twilight", "planet", "space", "evening", "sleep"]],
  ["full_moon", "Full Moon", "🌕", [], ["nature", "yellow", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["waning_gibbous_moon", "Waning Gibbous Moon", "🌖", [], ["nature", "twilight", "planet", "space", "night", "evening", "sleep", "waxing"]],
  ["last_quarter_moon", "Last Quarter Moon", "🌗", [], ["nature", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["waning_crescent_moon", "Waning Crescent Moon", "🌘", [], ["nature", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["crescent_moon", "Crescent Moon", "🌙", [], ["night", "sleep", "sky", "evening", "magic"]],
  ["new_moon_with_face", "New Moon Face", "🌚", [], ["with", "nature", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["first_quarter_moon_with_face", "First Quarter Moon Face", "🌛", [], ["with", "nature", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["last_quarter_moon_with_face", "Last Quarter Moon Face", "🌜", [], ["with", "nature", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["thermometer", "Thermometer", "🌡️", [], ["weather", "temperature", "hot", "cold"]],
  ["sunny", "Sun", "☀️", [], ["sunny", "weather", "nature", "brightness", "summer", "beach", "spring"]],
  ["full_moon_with_face", "Full Moon Face", "🌝", [], ["with", "nature", "twilight", "planet", "space", "night", "evening", "sleep"]],
  ["sun_with_face", "Sun with Face", "🌞", [], ["nature", "morning", "sky"]],
  ["ringed_planet", "Ringed Planet", "🪐", [], ["outerspace"]],
  ["star", "Star", "⭐", [], ["night", "yellow"]],
  ["star2", "Glowing Star", "🌟", [], ["star2", "night", "sparkle", "awesome", "good", "magic"]],
  ["stars", "Shooting Star", "🌠", [], ["stars", "night", "photo"]],
  ["milky_way", "Milky Way", "🌌", [], ["photo", "space", "stars"]],
  ["cloud", "Cloud", "☁️", [], ["weather", "sky"]],
  ["partly_sunny", "Sun Behind Cloud", "⛅", [], ["partly", "sunny", "weather", "nature", "cloudy", "morning", "fall", "spring"]],
  ["thunder_cloud_and_rain", "Cloud with Lightning and Rain", "⛈️", [], ["thunder", "weather"]],
  ["mostly_sunny", "Sun Behind Small Cloud", "🌤️", ["sun_small_cloud"], ["mostly", "sunny", "weather"]],
  ["barely_sunny", "Sun Behind Large Cloud", "🌥️", ["sun_behind_cloud"], ["barely", "sunny", "weather"]],
  ["partly_sunny_rain", "Sun Behind Rain Cloud", "🌦️", ["sun_behind_rain_cloud"], ["partly", "sunny", "weather"]],
  ["rain_cloud", "Cloud with Rain", "🌧️", [], ["weather"]],
  ["snow_cloud", "Cloud with Snow", "🌨️", [], ["weather"]],
  ["lightning", "Cloud with Lightning", "🌩️", ["lightning_cloud"], ["weather", "thunder"]],
  ["tornado", "Tornado", "🌪️", ["tornado_cloud"], ["cloud", "weather", "cyclone", "twister"]],
  ["fog", "Fog", "🌫️", [], ["weather"]],
  ["wind_blowing_face", "Wind Face", "🌬️", [], ["blowing", "gust", "air"]],
  ["cyclone", "Cyclone", "🌀", [], ["weather", "swirl", "blue", "cloud", "vortex", "spiral", "whirlpool", "spin", "tornado", "hurricane", "typhoon"]],
  ["rainbow", "Rainbow", "🌈", [], ["nature", "happy", "unicorn", "face", "photo", "sky", "spring"]],
  ["closed_umbrella", "Closed Umbrella", "🌂", [], ["weather", "rain", "drizzle"]],
  ["umbrella", "Umbrella", "☂️", [], ["weather", "spring"]],
  ["umbrella_with_rain_drops", "Umbrella with Rain Drops", "☔", [], ["rainy", "weather", "spring"]],
  ["umbrella_on_ground", "Umbrella on Ground", "⛱️", [], ["weather", "summer"]],
  ["zap", "High Voltage", "⚡", [], ["zap", "thunder", "weather", "lightning", "bolt", "fast"]],
  ["snowflake", "Snowflake", "❄️", [], ["winter", "season", "cold", "weather", "christmas", "xmas"]],
  ["snowman", "Snowman", "☃️", [], ["winter", "season", "cold", "weather", "christmas", "xmas", "frozen"]],
  ["snowman_without_snow", "Snowman Without Snow", "⛄", [], ["winter", "season", "cold", "weather", "christmas", "xmas", "frozen"]],
  ["comet", "Comet", "☄️", [], ["space"]],
  ["fire", "Fire", "🔥", [], ["hot", "cook", "flame"]],
  ["droplet", "Droplet", "💧", [], ["water", "drip", "faucet", "spring"]],
  ["ocean", "Water Wave", "🌊", [], ["ocean", "sea", "nature", "tsunami", "disaster"]],
  ["jack_o_lantern", "Jack-O-Lantern", "🎃", [], ["jack", "o", "lantern", "halloween", "light", "pumpkin", "creepy", "fall"]],
  ["christmas_tree", "Christmas Tree", "🎄", [], ["festival", "vacation", "december", "xmas", "celebration"]],
  ["fireworks", "Fireworks", "🎆", [], ["photo", "festival", "carnival", "congratulations"]],
  ["sparkler", "Sparkler", "🎇", [], ["stars", "night", "shine"]],
  ["firecracker", "Firecracker", "🧨", [], ["dynamite", "boom", "explode", "explosion", "explosive"]],
  ["sparkles", "Sparkles", "✨", [], ["stars", "shine", "shiny", "cool", "awesome", "good", "magic"]],
  ["balloon", "Balloon", "🎈", [], ["party", "celebration", "birthday", "circus"]],
  ["tada", "Party Popper", "🎉", ["party_popper"], ["tada", "congratulations", "birthday", "magic", "circus", "celebration"]],
  ["confetti_ball", "Confetti Ball", "🎊", [], ["festival", "party", "birthday", "circus"]],
  ["tanabata_tree", "Tanabata Tree", "🎋", [], ["plant", "nature", "branch", "summer", "bamboo", "wish", "star", "festival", "tanzaku"]],
  ["bamboo", "Pine Decoration", "🎍", [], ["bamboo", "japanese", "plant", "nature", "vegetable", "panda", "new", "years"]],
  ["dolls", "Japanese Dolls", "🎎", [], ["toy", "kimono"]],
  ["flags", "Carp Streamer", "🎏", [], ["flags", "fish", "japanese", "koinobori", "banner"]],
  ["wind_chime", "Wind Chime", "🎐", [], ["nature", "ding", "spring", "bell"]],
  ["rice_scene", "Moon Viewing Ceremony", "🎑", [], ["rice", "scene", "photo", "japan", "asia", "tsukimi"]],
  ["red_envelope", "Red Envelope", "🧧", [], ["gift"]],
  ["ribbon", "Ribbon", "🎀", [], ["decoration", "pink", "girl", "bowtie"]],
  ["gift", "Wrapped Gift", "🎁", [], ["present", "birthday", "christmas", "xmas"]],
  ["reminder_ribbon", "Reminder Ribbon", "🎗️", [], ["sports", "cause", "support", "awareness"]],
  ["admission_tickets", "Admission Tickets", "🎟️", [], ["sports", "concert", "entrance"]],
  ["ticket", "Ticket", "🎫", [], ["event", "concert", "pass"]],
  ["medal", "Military Medal", "🎖️", [], ["award", "winning", "army"]],
  ["trophy", "Trophy", "🏆", [], ["win", "award", "contest", "place", "ftw", "ceremony"]],
  ["sports_medal", "Sports Medal", "🏅", [], ["award", "winning"]],
  ["first_place_medal", "1st Place Medal", "🥇", [], ["first", "award", "winning"]],
  ["second_place_medal", "2nd Place Medal", "🥈", [], ["second", "award"]],
  ["third_place_medal", "3rd Place Medal", "🥉", [], ["third", "award"]],
  ["soccer", "Soccer Ball", "⚽", [], ["sports", "football"]],
  ["baseball", "Baseball", "⚾", [], ["sports", "balls"]],
  ["softball", "Softball", "🥎", [], ["sports", "balls"]],
  ["basketball", "Basketball", "🏀", [], ["sports", "balls", "NBA"]],
  ["volleyball", "Volleyball", "🏐", [], ["sports", "balls"]],
  ["football", "American Football", "🏈", [], ["sports", "balls", "NFL"]],
  ["rugby_football", "Rugby Football", "🏉", [], ["sports", "team"]],
  ["tennis", "Tennis", "🎾", [], ["sports", "balls", "green"]],
  ["flying_disc", "Flying Disc", "🥏", [], ["sports", "frisbee", "ultimate"]],
  ["bowling", "Bowling", "🎳", [], ["sports", "fun", "play"]],
  ["cricket_bat_and_ball", "Cricket Game", "🏏", [], ["bat", "and", "ball", "sports"]],
  ["field_hockey_stick_and_ball", "Field Hockey", "🏑", [], ["stick", "and", "ball", "sports"]],
  ["ice_hockey_stick_and_puck", "Ice Hockey", "🏒", [], ["stick", "and", "puck", "sports"]],
  ["lacrosse", "Lacrosse", "🥍", [], ["sports", "ball", "stick"]],
  ["table_tennis_paddle_and_ball", "Ping Pong", "🏓", [], ["table", "tennis", "paddle", "and", "ball", "sports", "pingpong"]],
  ["badminton_racquet_and_shuttlecock", "Badminton", "🏸", [], ["racquet", "and", "shuttlecock", "sports"]],
  ["boxing_glove", "Boxing Glove", "🥊", [], ["sports", "fighting"]],
  ["martial_arts_uniform", "Martial Arts Uniform", "🥋", [], ["judo", "karate", "taekwondo"]],
  ["goal_net", "Goal Net", "🥅", [], ["sports"]],
  ["golf", "Flag in Hole", "⛳", [], ["golf", "sports", "business", "summer"]],
  ["ice_skate", "Ice Skate", "⛸️", [], ["sports"]],
  ["fishing_pole_and_fish", "Fishing Pole", "🎣", [], ["and", "fish", "food", "hobby", "summer"]],
  ["diving_mask", "Diving Mask", "🤿", [], ["sport", "ocean"]],
  ["running_shirt_with_sash", "Running Shirt", "🎽", [], ["with", "sash", "play", "pageant"]],
  ["ski", "Skis", "🎿", [], ["ski", "sports", "winter", "cold", "snow"]],
  ["sled", "Sled", "🛷", [], ["sleigh", "luge", "toboggan"]],
  ["curling_stone", "Curling Stone", "🥌", [], ["sports"]],
  ["dart", "Bullseye", "🎯", [], ["dart", "direct", "hit", "game", "play", "bar", "target"]],
  ["yo-yo", "Yo-Yo", "🪀", [], ["yo", "toy"]],
  ["kite", "Kite", "🪁", [], ["wind", "fly"]],
  ["gun", "Pistol", "🔫", [], ["gun", "violence", "weapon", "revolver"]],
  ["8ball", "Billiards", "🎱", [], ["8ball", "pool", "8", "ball", "hobby", "game", "luck", "magic"]],
  ["crystal_ball", "Crystal Ball", "🔮", [], ["disco", "party", "magic", "circus", "fortune", "teller"]],
  ["magic_wand", "Magic Wand", "🪄", [], ["supernature", "power"]],
  ["video_game", "Video Game", "🎮", [], ["play", "console", "PS4", "controller"]],
  ["joystick", "Joystick", "🕹️", [], ["game", "play"]],
  ["slot_machine", "Slot Machine", "🎰", [], ["bet", "gamble", "vegas", "fruit", "luck", "casino"]],
  ["game_die", "Game Die", "🎲", [], ["dice", "random", "tabletop", "play", "luck"]],
  ["jigsaw", "Puzzle Piece", "🧩", [], ["jigsaw", "interlocking"]],
  ["teddy_bear", "Teddy Bear", "🧸", [], ["plush", "stuffed"]],
  ["pinata", "Pinata", "🪅", [], ["mexico", "candy", "celebration"]],
  ["mirror_ball", "Mirror Ball", "🪩", [], ["disco", "dance", "party"]],
  ["nesting_dolls", "Nesting Dolls", "🪆", [], ["matryoshka", "toy"]],
  ["spades", "Spade Suit", "♠️", [], ["spades", "poker", "cards", "suits", "magic"]],
  ["hearts", "Heart Suit", "♥️", [], ["hearts", "poker", "cards", "magic", "suits"]],
  ["diamonds", "Diamond Suit", "♦️", [], ["diamonds", "poker", "cards", "magic", "suits"]],
  ["clubs", "Club Suit", "♣️", [], ["clubs", "poker", "cards", "magic", "suits"]],
  ["chess_pawn", "Chess Pawn", "♟️", [], ["expendable"]],
  ["black_joker", "Joker", "🃏", [], ["black", "poker", "cards", "game", "play", "magic"]],
  ["mahjong", "Mahjong Red Dragon", "🀄", [], ["game", "play", "chinese", "kanji"]],
  ["flower_playing_cards", "Flower Playing Cards", "🎴", [], ["game", "sunset", "red"]],
  ["performing_arts", "Performing Arts", "🎭", [], ["acting", "theater", "drama"]],
  ["frame_with_picture", "Framed Picture", "🖼️", [], ["frame", "with", "photography"]],
  ["art", "Artist Palette", "🎨", [], ["art", "design", "paint", "draw", "colors"]],
  ["thread", "Thread", "🧵", [], ["needle", "sewing", "spool", "string"]],
  ["sewing_needle", "Sewing Needle", "🪡", [], ["stitches"]],
  ["yarn", "Yarn", "🧶", [], ["ball", "crochet", "knit"]],
  ["knot", "Knot", "🪢", [], ["rope", "scout"]],
  ["eyeglasses", "Glasses", "👓", [], ["eyeglasses", "fashion", "accessories", "eyesight", "nerdy", "dork", "geek"]],
  ["dark_sunglasses", "Sunglasses", "🕶️", [], ["dark", "face", "cool", "accessories"]],
  ["goggles", "Goggles", "🥽", [], ["eyes", "protection", "safety"]],
  ["lab_coat", "Lab Coat", "🥼", [], ["doctor", "experiment", "scientist", "chemist"]],
  ["safety_vest", "Safety Vest", "🦺", [], ["protection"]],
  ["necktie", "Necktie", "👔", [], ["shirt", "suitup", "formal", "fashion", "cloth", "business"]],
  ["shirt", "T-Shirt", "👕", ["tshirt"], ["shirt", "tshirt", "t", "fashion", "cloth", "casual", "tee"]],
  ["jeans", "Jeans", "👖", [], ["fashion", "shopping"]],
  ["scarf", "Scarf", "🧣", [], ["neck", "winter", "clothes"]],
  ["gloves", "Gloves", "🧤", [], ["hands", "winter", "clothes"]],
  ["coat", "Coat", "🧥", [], ["jacket"]],
  ["socks", "Socks", "🧦", [], ["stockings", "clothes"]],
  ["dress", "Dress", "👗", [], ["clothes", "fashion", "shopping"]],
  ["kimono", "Kimono", "👘", [], ["dress", "fashion", "women", "female", "japanese"]],
  ["sari", "Sari", "🥻", [], ["dress"]],
  ["one-piece_swimsuit", "One-Piece Swimsuit", "🩱", [], ["one", "piece", "fashion"]],
  ["briefs", "Briefs", "🩲", [], ["clothing"]],
  ["shorts", "Shorts", "🩳", [], ["clothing"]],
  ["bikini", "Bikini", "👙", [], ["swimming", "female", "woman", "girl", "fashion", "beach", "summer"]],
  ["womans_clothes", "Womans Clothes", "👚", [], ["woman", "s", "fashion", "shopping", "bags", "female"]],
  ["folding_hand_fan", "Folding Hand Fan", "🪭", [], ["flamenco", "hot"]],
  ["purse", "Purse", "👛", [], ["fashion", "accessories", "money", "sales", "shopping"]],
  ["handbag", "Handbag", "👜", [], ["fashion", "accessory", "accessories", "shopping"]],
  ["pouch", "Pouch", "👝", [], ["clutch", "bag", "accessories", "shopping"]],
  ["shopping_bags", "Shopping Bags", "🛍️", [], ["mall", "buy", "purchase"]],
  ["school_satchel", "Backpack", "🎒", [], ["school", "satchel", "student", "education", "bag"]],
  ["thong_sandal", "Thong Sandal", "🩴", [], ["footwear", "summer"]],
  ["mans_shoe", "Mans Shoe", "👞", ["shoe"], ["man", "s", "fashion", "male"]],
  ["athletic_shoe", "Running Shoe", "👟", [], ["athletic", "shoes", "sports", "sneakers"]],
  ["hiking_boot", "Hiking Boot", "🥾", [], ["backpacking", "camping"]],
  ["womans_flat_shoe", "Flat Shoe", "🥿", [], ["womans", "ballet", "slip", "on", "slipper"]],
  ["high_heel", "High-Heeled Shoe", "👠", [], ["high", "heel", "heeled", "fashion", "shoes", "female", "pumps", "stiletto"]],
  ["sandal", "Womans Sandal", "👡", [], ["woman", "s", "shoes", "fashion", "flip", "flops"]],
  ["ballet_shoes", "Ballet Shoes", "🩰", [], ["dance"]],
  ["boot", "Womans Boots", "👢", [], ["boot", "woman", "s", "shoes", "fashion"]],
  ["hair_pick", "Hair Pick", "🪮", [], ["afro", "comb"]],
  ["crown", "Crown", "👑", [], ["king", "kod", "leader", "royalty", "lord"]],
  ["womans_hat", "Womans Hat", "👒", [], ["woman", "s", "fashion", "accessories", "female", "lady", "spring"]],
  ["tophat", "Top Hat", "🎩", [], ["tophat", "magic", "gentleman", "classy", "circus"]],
  ["mortar_board", "Graduation Cap", "🎓", [], ["mortar", "board", "school", "college", "degree", "university", "hat", "legal", "learn", "education"]],
  ["billed_cap", "Billed Cap", "🧢", [], ["baseball"]],
  ["military_helmet", "Military Helmet", "🪖", [], ["army", "protection"]],
  ["helmet_with_white_cross", "Rescue Worker’s Helmet", "⛑️", [], ["with", "white", "cross", "worker", "s", "construction", "build"]],
  ["prayer_beads", "Prayer Beads", "📿", [], ["dhikr", "religious"]],
  ["lipstick", "Lipstick", "💄", [], ["female", "girl", "fashion", "woman"]],
  ["ring", "Ring", "💍", [], ["wedding", "propose", "marriage", "valentines", "diamond", "fashion", "jewelry", "gem", "engagement"]],
  ["gem", "Gem Stone", "💎", [], ["blue", "ruby", "diamond", "jewelry"]],
  ["mute", "Muted Speaker", "🔇", [], ["mute", "sound", "volume", "silence", "quiet"]],
  ["speaker", "Speaker", "🔈", [], ["low", "volume", "sound", "silence", "broadcast"]],
  ["sound", "Speaker Medium Volume", "🔉", [], ["sound", "broadcast"]],
  ["loud_sound", "Speaker High Volume", "🔊", [], ["loud", "sound", "noise", "noisy", "broadcast"]],
  ["loudspeaker", "Loudspeaker", "📢", [], ["volume", "sound"]],
  ["mega", "Megaphone", "📣", [], ["mega", "sound", "speaker", "volume"]],
  ["postal_horn", "Postal Horn", "📯", [], ["instrument", "music"]],
  ["bell", "Bell", "🔔", [], ["sound", "notification", "christmas", "xmas", "chime"]],
  ["no_bell", "Bell with Slash", "🔕", [], ["no", "sound", "volume", "mute", "quiet", "silent"]],
  ["musical_score", "Musical Score", "🎼", [], ["treble", "clef", "compose"]],
  ["musical_note", "Musical Note", "🎵", [], ["score", "tone", "sound"]],
  ["notes", "Musical Notes", "🎶", [], ["music", "score"]],
  ["studio_microphone", "Studio Microphone", "🎙️", [], ["sing", "recording", "artist", "talkshow"]],
  ["level_slider", "Level Slider", "🎚️", [], ["scale"]],
  ["control_knobs", "Control Knobs", "🎛️", [], ["dial"]],
  ["microphone", "Microphone", "🎤", [], ["sound", "music", "PA", "sing", "talkshow"]],
  ["headphones", "Headphone", "🎧", [], ["headphones", "music", "score", "gadgets"]],
  ["radio", "Radio", "📻", [], ["communication", "music", "podcast", "program"]],
  ["saxophone", "Saxophone", "🎷", [], ["music", "instrument", "jazz", "blues"]],
  ["accordion", "Accordion", "🪗", [], ["music"]],
  ["guitar", "Guitar", "🎸", [], ["music", "instrument"]],
  ["musical_keyboard", "Musical Keyboard", "🎹", [], ["piano", "instrument", "compose"]],
  ["trumpet", "Trumpet", "🎺", [], ["music", "brass"]],
  ["violin", "Violin", "🎻", [], ["music", "instrument", "orchestra", "symphony"]],
  ["banjo", "Banjo", "🪕", [], ["music", "instructment"]],
  ["drum_with_drumsticks", "Drum", "🥁", [], ["with", "drumsticks", "music", "instrument", "snare"]],
  ["long_drum", "Long Drum", "🪘", [], ["music"]],
  ["maracas", "Maracas", "🪇", [], ["music", "instrument", "percussion"]],
  ["flute", "Flute", "🪈", [], ["bamboo", "music", "instrument", "pied", "piper"]],
  ["iphone", "Mobile Phone", "📱", [], ["iphone", "technology", "apple", "gadgets", "dial"]],
  ["calling", "Mobile Phone with Arrow", "📲", [], ["calling", "iphone", "incoming"]],
  ["phone", "Telephone", "☎️", ["telephone"], ["phone", "technology", "communication", "dial"]],
  ["telephone_receiver", "Telephone Receiver", "📞", [], ["technology", "communication", "dial"]],
  ["pager", "Pager", "📟", [], ["bbcall", "oldschool", "90s"]],
  ["fax", "Fax Machine", "📠", [], ["communication", "technology"]],
  ["battery", "Battery", "🔋", [], ["power", "energy", "sustain"]],
  ["low_battery", "Low Battery", "🪫", [], ["drained", "dead"]],
  ["electric_plug", "Electric Plug", "🔌", [], ["charger", "power"]],
  ["computer", "Laptop", "💻", [], ["computer", "technology", "screen", "display", "monitor"]],
  ["desktop_computer", "Desktop Computer", "🖥️", [], ["technology", "computing", "screen"]],
  ["printer", "Printer", "🖨️", [], ["paper", "ink"]],
  ["keyboard", "Keyboard", "⌨️", [], ["technology", "computer", "type", "input", "text"]],
  ["three_button_mouse", "Computer Mouse", "🖱️", [], ["three", "button", "click"]],
  ["trackball", "Trackball", "🖲️", [], ["technology", "trackpad"]],
  ["minidisc", "Minidisc", "💽", [], ["computer", "disk", "technology", "record", "data", "90s"]],
  ["floppy_disk", "Floppy Disk", "💾", [], ["oldschool", "technology", "save", "90s", "80s"]],
  ["cd", "Optical Disc", "💿", [], ["cd", "disk", "technology", "dvd", "90s"]],
  ["dvd", "Dvd", "📀", [], ["cd", "disk", "disc"]],
  ["abacus", "Abacus", "🧮", [], ["calculation"]],
  ["movie_camera", "Movie Camera", "🎥", [], ["film", "record"]],
  ["film_frames", "Film Frames", "🎞️", [], ["movie"]],
  ["film_projector", "Film Projector", "📽️", [], ["video", "tape", "record", "movie"]],
  ["clapper", "Clapper Board", "🎬", [], ["movie", "film", "record"]],
  ["tv", "Television", "📺", [], ["tv", "technology", "program", "oldschool", "show"]],
  ["camera", "Camera", "📷", [], ["gadgets", "photography"]],
  ["camera_with_flash", "Camera with Flash", "📸", [], ["photography", "gadgets"]],
  ["video_camera", "Video Camera", "📹", [], ["film", "record"]],
  ["vhs", "Videocassette", "📼", [], ["vhs", "record", "video", "oldschool", "90s", "80s"]],
  ["mag", "Magnifying Glass Tilted Left", "🔍", [], ["mag", "search", "zoom", "find", "detective"]],
  ["mag_right", "Magnifying Glass Tilted Right", "🔎", [], ["mag", "search", "zoom", "find", "detective"]],
  ["candle", "Candle", "🕯️", [], ["fire", "wax"]],
  ["bulb", "Light Bulb", "💡", [], ["electricity", "idea"]],
  ["flashlight", "Flashlight", "🔦", [], ["dark", "camping", "sight", "night"]],
  ["izakaya_lantern", "Izakaya Lantern", "🏮", ["lantern"], ["red", "paper", "light", "halloween", "spooky"]],
  ["diya_lamp", "Diya Lamp", "🪔", [], ["lighting"]],
  ["notebook_with_decorative_cover", "Notebook with Decorative Cover", "📔", [], ["classroom", "notes", "record", "paper", "study"]],
  ["closed_book", "Closed Book", "📕", [], ["read", "library", "knowledge", "textbook", "learn"]],
  ["book", "Open Book", "📖", ["open_book"], ["read", "library", "knowledge", "literature", "learn", "study"]],
  ["green_book", "Green Book", "📗", [], ["read", "library", "knowledge", "study"]],
  ["blue_book", "Blue Book", "📘", [], ["read", "library", "knowledge", "learn", "study"]],
  ["orange_book", "Orange Book", "📙", [], ["read", "library", "knowledge", "textbook", "study"]],
  ["books", "Books", "📚", [], ["literature", "library", "study"]],
  ["notebook", "Notebook", "📓", [], ["stationery", "record", "notes", "paper", "study"]],
  ["ledger", "Ledger", "📒", [], ["notes", "paper"]],
  ["page_with_curl", "Page with Curl", "📃", [], ["documents", "office", "paper"]],
  ["scroll", "Scroll", "📜", [], ["documents", "ancient", "history", "paper"]],
  ["page_facing_up", "Page Facing Up", "📄", [], ["documents", "office", "paper", "information"]],
  ["newspaper", "Newspaper", "📰", [], ["press", "headline"]],
  ["rolled_up_newspaper", "Rolled-Up Newspaper", "🗞️", [], ["rolled", "up", "press", "headline"]],
  ["bookmark_tabs", "Bookmark Tabs", "📑", [], ["favorite", "save", "order", "tidy"]],
  ["bookmark", "Bookmark", "🔖", [], ["favorite", "label", "save"]],
  ["label", "Label", "🏷️", [], ["sale", "tag"]],
  ["moneybag", "Money Bag", "💰", [], ["moneybag", "dollar", "payment", "coins", "sale"]],
  ["coin", "Coin", "🪙", [], ["money", "currency"]],
  ["yen", "Yen Banknote", "💴", [], ["money", "sales", "japanese", "dollar", "currency"]],
  ["dollar", "Dollar Banknote", "💵", [], ["money", "sales", "bill", "currency"]],
  ["euro", "Euro Banknote", "💶", [], ["money", "sales", "dollar", "currency"]],
  ["pound", "Pound Banknote", "💷", [], ["british", "sterling", "money", "sales", "bills", "uk", "england", "currency"]],
  ["money_with_wings", "Money with Wings", "💸", [], ["dollar", "bills", "payment", "sale"]],
  ["credit_card", "Credit Card", "💳", [], ["money", "sales", "dollar", "bill", "payment", "shopping"]],
  ["receipt", "Receipt", "🧾", [], ["accounting", "expenses"]],
  ["chart", "Chart Increasing with Yen", "💹", [], ["green", "square", "graph", "presentation", "stats"]],
  ["email", "Envelope", "✉️", ["envelope"], ["email", "letter", "postal", "inbox", "communication"]],
  ["e-mail", "E-Mail", "📧", [], ["e", "mail", "communication", "inbox"]],
  ["incoming_envelope", "Incoming Envelope", "📨", [], ["email", "inbox"]],
  ["envelope_with_arrow", "Envelope with Arrow", "📩", [], ["email", "communication"]],
  ["outbox_tray", "Outbox Tray", "📤", [], ["inbox", "email"]],
  ["inbox_tray", "Inbox Tray", "📥", [], ["email", "documents"]],
  ["package", "Package", "📦", [], ["mail", "gift", "cardboard", "box", "moving"]],
  ["mailbox", "Closed Mailbox with Raised Flag", "📫", [], ["email", "inbox", "communication"]],
  ["mailbox_closed", "Closed Mailbox with Lowered Flag", "📪", [], ["email", "communication", "inbox"]],
  ["mailbox_with_mail", "Open Mailbox with Raised Flag", "📬", [], ["mail", "email", "inbox", "communication"]],
  ["mailbox_with_no_mail", "Open Mailbox with Lowered Flag", "📭", [], ["no", "mail", "email", "inbox"]],
  ["postbox", "Postbox", "📮", [], ["email", "letter", "envelope"]],
  ["ballot_box_with_ballot", "Ballot Box with Ballot", "🗳️", [], ["election", "vote"]],
  ["pencil2", "Pencil", "✏️", [], ["pencil2", "stationery", "write", "paper", "writing", "school", "study"]],
  ["black_nib", "Black Nib", "✒️", [], ["pen", "stationery", "writing", "write"]],
  ["lower_left_fountain_pen", "Fountain Pen", "🖋️", [], ["lower", "left", "stationery", "writing", "write"]],
  ["lower_left_ballpoint_pen", "Pen", "🖊️", [], ["lower", "left", "ballpoint", "stationery", "writing", "write"]],
  ["lower_left_paintbrush", "Paintbrush", "🖌️", [], ["lower", "left", "drawing", "creativity", "art"]],
  ["lower_left_crayon", "Crayon", "🖍️", [], ["lower", "left", "drawing", "creativity"]],
  ["memo", "Memo", "📝", ["pencil"], ["pencil", "write", "documents", "stationery", "paper", "writing", "legal", "exam", "quiz", "test", "study", "compose"]],
  ["briefcase", "Briefcase", "💼", [], ["business", "documents", "work", "law", "legal", "job", "career"]],
  ["file_folder", "File Folder", "📁", [], ["documents", "business", "office"]],
  ["open_file_folder", "Open File Folder", "📂", [], ["documents", "load"]],
  ["card_index_dividers", "Card Index Dividers", "🗂️", [], ["organizing", "business", "stationery"]],
  ["date", "Calendar", "📅", [], ["date", "schedule"]],
  ["calendar", "Tear-off Calendar", "📆", [], ["tear", "off", "schedule", "date", "planning"]],
  ["spiral_note_pad", "Spiral Notepad", "🗒️", [], ["note", "pad", "memo", "stationery"]],
  ["spiral_calendar_pad", "Spiral Calendar", "🗓️", [], ["pad", "date", "schedule", "planning"]],
  ["card_index", "Card Index", "📇", [], ["business", "stationery"]],
  ["chart_with_upwards_trend", "Chart Increasing", "📈", [], ["with", "upwards", "trend", "graph", "presentation", "stats", "recovery", "business", "economics", "money", "sales", "good", "success"]],
  ["chart_with_downwards_trend", "Chart Decreasing", "📉", [], ["with", "downwards", "trend", "graph", "presentation", "stats", "recession", "business", "economics", "money", "sales", "bad", "failure"]],
  ["bar_chart", "Bar Chart", "📊", [], ["graph", "presentation", "stats"]],
  ["clipboard", "Clipboard", "📋", [], ["stationery", "documents"]],
  ["pushpin", "Pushpin", "📌", [], ["stationery", "mark", "here"]],
  ["round_pushpin", "Round Pushpin", "📍", [], ["stationery", "location", "map", "here"]],
  ["paperclip", "Paperclip", "📎", [], ["documents", "stationery"]],
  ["linked_paperclips", "Linked Paperclips", "🖇️", [], ["documents", "stationery"]],
  ["straight_ruler", "Straight Ruler", "📏", [], ["stationery", "calculate", "length", "math", "school", "drawing", "architect", "sketch"]],
  ["triangular_ruler", "Triangular Ruler", "📐", [], ["stationery", "math", "architect", "sketch"]],
  ["scissors", "Scissors", "✂️", [], ["stationery", "cut"]],
  ["card_file_box", "Card File Box", "🗃️", [], ["business", "stationery"]],
  ["file_cabinet", "File Cabinet", "🗄️", [], ["filing", "organizing"]],
  ["wastebasket", "Wastebasket", "🗑️", [], ["bin", "trash", "rubbish", "garbage", "toss"]],
  ["lock", "Lock", "🔒", [], ["locked", "security", "password", "padlock"]],
  ["unlock", "Unlocked", "🔓", [], ["unlock", "privacy", "security"]],
  ["lock_with_ink_pen", "Locked with Pen", "🔏", [], ["lock", "ink", "security", "secret"]],
  ["closed_lock_with_key", "Locked with Key", "🔐", [], ["closed", "lock", "security", "privacy"]],
  ["key", "Key", "🔑", [], ["lock", "door", "password"]],
  ["old_key", "Old Key", "🗝️", [], ["lock", "door", "password"]],
  ["hammer", "Hammer", "🔨", [], ["tools", "build", "create"]],
  ["axe", "Axe", "🪓", [], ["tool", "chop", "cut"]],
  ["pick", "Pick", "⛏️", [], ["tools", "dig"]],
  ["hammer_and_pick", "Hammer and Pick", "⚒️", [], ["tools", "build", "create"]],
  ["hammer_and_wrench", "Hammer and Wrench", "🛠️", [], ["tools", "build", "create"]],
  ["dagger_knife", "Dagger", "🗡️", [], ["knife", "weapon"]],
  ["crossed_swords", "Crossed Swords", "⚔️", [], ["weapon"]],
  ["bomb", "Bomb", "💣", [], ["boom", "explode", "explosion", "terrorism"]],
  ["boomerang", "Boomerang", "🪃", [], ["weapon"]],
  ["bow_and_arrow", "Bow and Arrow", "🏹", [], ["sports"]],
  ["shield", "Shield", "🛡️", [], ["protection", "security"]],
  ["carpentry_saw", "Carpentry Saw", "🪚", [], ["cut", "chop"]],
  ["wrench", "Wrench", "🔧", [], ["tools", "diy", "ikea", "fix", "maintainer"]],
  ["screwdriver", "Screwdriver", "🪛", [], ["tools"]],
  ["nut_and_bolt", "Nut and Bolt", "🔩", [], ["handy", "tools", "fix"]],
  ["gear", "Gear", "⚙️", [], ["cog"]],
  ["compression", "Clamp", "🗜️", [], ["compression", "tool"]],
  ["scales", "Balance Scale", "⚖️", [], ["scales", "law", "fairness", "weight"]],
  ["probing_cane", "White Cane", "🦯", [], ["probing", "accessibility"]],
  ["link", "Link", "🔗", [], ["rings", "url"]],
  ["chains", "Chains", "⛓️", [], ["lock", "arrest"]],
  ["hook", "Hook", "🪝", [], ["tools"]],
  ["toolbox", "Toolbox", "🧰", [], ["tools", "diy", "fix", "maintainer", "mechanic"]],
  ["magnet", "Magnet", "🧲", [], ["attraction", "magnetic"]],
  ["ladder", "Ladder", "🪜", [], ["tools"]],
  ["alembic", "Alembic", "⚗️", [], ["distilling", "science", "experiment", "chemistry"]],
  ["test_tube", "Test Tube", "🧪", [], ["chemistry", "experiment", "lab", "science"]],
  ["petri_dish", "Petri Dish", "🧫", [], ["bacteria", "biology", "culture", "lab"]],
  ["dna", "Dna", "🧬", [], ["biologist", "genetics", "life"]],
  ["microscope", "Microscope", "🔬", [], ["laboratory", "experiment", "zoomin", "science", "study"]],
  ["telescope", "Telescope", "🔭", [], ["stars", "space", "zoom", "science", "astronomy"]],
  ["satellite_antenna", "Satellite Antenna", "📡", [], ["communication", "future", "radio", "space"]],
  ["syringe", "Syringe", "💉", [], ["health", "hospital", "drugs", "blood", "medicine", "needle", "doctor", "nurse"]],
  ["drop_of_blood", "Drop of Blood", "🩸", [], ["period", "hurt", "harm", "wound"]],
  ["pill", "Pill", "💊", [], ["health", "medicine", "doctor", "pharmacy", "drug"]],
  ["adhesive_bandage", "Adhesive Bandage", "🩹", [], ["heal"]],
  ["crutch", "Crutch", "🩼", [], ["accessibility", "assist"]],
  ["stethoscope", "Stethoscope", "🩺", [], ["health"]],
  ["x-ray", "X-Ray", "🩻", [], ["x", "ray", "skeleton", "medicine"]],
  ["door", "Door", "🚪", [], ["house", "entry", "exit"]],
  ["elevator", "Elevator", "🛗", [], ["lift"]],
  ["mirror", "Mirror", "🪞", [], ["reflection"]],
  ["window", "Window", "🪟", [], ["scenery"]],
  ["bed", "Bed", "🛏️", [], ["sleep", "rest"]],
  ["couch_and_lamp", "Couch and Lamp", "🛋️", [], ["read", "chill"]],
  ["chair", "Chair", "🪑", [], ["sit", "furniture"]],
  ["toilet", "Toilet", "🚽", [], ["restroom", "wc", "washroom", "bathroom", "potty"]],
  ["plunger", "Plunger", "🪠", [], ["toilet"]],
  ["shower", "Shower", "🚿", [], ["clean", "water", "bathroom"]],
  ["bathtub", "Bathtub", "🛁", [], ["clean", "shower", "bathroom"]],
  ["mouse_trap", "Mouse Trap", "🪤", [], ["cheese"]],
  ["razor", "Razor", "🪒", [], ["cut"]],
  ["lotion_bottle", "Lotion Bottle", "🧴", [], ["moisturizer", "sunscreen"]],
  ["safety_pin", "Safety Pin", "🧷", [], ["diaper"]],
  ["broom", "Broom", "🧹", [], ["cleaning", "sweeping", "witch"]],
  ["basket", "Basket", "🧺", [], ["laundry"]],
  ["roll_of_paper", "Roll of Paper", "🧻", [], []],
  ["bucket", "Bucket", "🪣", [], ["water", "container"]],
  ["soap", "Soap", "🧼", [], ["bar", "bathing", "cleaning", "lather"]],
  ["bubbles", "Bubbles", "🫧", [], ["soap", "fun", "carbonation", "sparkling"]],
  ["toothbrush", "Toothbrush", "🪥", [], ["hygiene", "dental"]],
  ["sponge", "Sponge", "🧽", [], ["absorbing", "cleaning", "porous"]],
  ["fire_extinguisher", "Fire Extinguisher", "🧯", [], ["quench"]],
  ["shopping_trolley", "Shopping Cart", "🛒", [], ["trolley"]],
  ["smoking", "Cigarette", "🚬", [], ["smoking", "kills", "tobacco", "joint", "smoke"]],
  ["coffin", "Coffin", "⚰️", [], ["vampire", "dead", "die", "death", "rip", "graveyard", "cemetery", "casket", "funeral", "box"]],
  ["headstone", "Headstone", "🪦", [], ["death", "rip", "grave"]],
  ["funeral_urn", "Funeral Urn", "⚱️", [], ["dead", "die", "death", "rip", "ashes"]],
  ["nazar_amulet", "Nazar Amulet", "🧿", [], ["bead", "charm"]],
  ["hamsa", "Hamsa", "🪬", [], ["religion", "protection"]],
  ["moyai", "Moai", "🗿", [], ["moyai", "rock", "easter", "island"]],
  ["placard", "Placard", "🪧", [], ["announcement"]],
  ["identification_card", "Identification Card", "🪪", [], ["document"]],
  ["atm", "Atm Sign", "🏧", [], ["money", "sales", "cash", "blue", "square", "payment", "bank"]],
  ["put_litter_in_its_place", "Litter in Bin Sign", "🚮", [], ["put", "its", "place", "blue", "square", "human", "info"]],
  ["potable_water", "Potable Water", "🚰", [], ["blue", "square", "liquid", "restroom", "cleaning", "faucet"]],
  ["wheelchair", "Wheelchair Symbol", "♿", [], ["blue", "square", "disabled", "accessibility"]],
  ["mens", "Men’s Room", "🚹", [], ["mens", "men", "s", "toilet", "restroom", "wc", "blue", "square", "gender", "male"]],
  ["womens", "Women’s Room", "🚺", [], ["womens", "women", "s", "purple", "square", "woman", "female", "toilet", "loo", "restroom", "gender"]],
  ["restroom", "Restroom", "🚻", [], ["blue", "square", "toilet", "refresh", "wc", "gender"]],
  ["baby_symbol", "Baby Symbol", "🚼", [], ["orange", "square", "child"]],
  ["wc", "Water Closet", "🚾", [], ["wc", "toilet", "restroom", "blue", "square"]],
  ["passport_control", "Passport Control", "🛂", [], ["custom", "blue", "square"]],
  ["customs", "Customs", "🛃", [], ["passport", "border", "blue", "square"]],
  ["baggage_claim", "Baggage Claim", "🛄", [], ["blue", "square", "airport", "transport"]],
  ["left_luggage", "Left Luggage", "🛅", [], ["blue", "square", "travel"]],
  ["warning", "Warning", "⚠️", [], ["exclamation", "wip", "alert", "error", "problem", "issue"]],
  ["children_crossing", "Children Crossing", "🚸", [], ["school", "warning", "danger", "sign", "driving", "yellow", "diamond"]],
  ["no_entry", "No Entry", "⛔", [], ["limit", "security", "privacy", "bad", "denied", "stop", "circle"]],
  ["no_entry_sign", "Prohibited", "🚫", [], ["no", "entry", "sign", "forbid", "stop", "limit", "denied", "disallow", "circle"]],
  ["no_bicycles", "No Bicycles", "🚳", [], ["cyclist", "prohibited", "circle"]],
  ["no_smoking", "No Smoking", "🚭", [], ["cigarette", "blue", "square", "smell", "smoke"]],
  ["do_not_litter", "No Littering", "🚯", [], ["do", "not", "litter", "trash", "bin", "garbage", "circle"]],
  ["non-potable_water", "Non-Potable Water", "🚱", [], ["non", "potable", "drink", "faucet", "tap", "circle"]],
  ["no_pedestrians", "No Pedestrians", "🚷", [], ["rules", "crossing", "walking", "circle"]],
  ["no_mobile_phones", "No Mobile Phones", "📵", [], ["iphone", "mute", "circle"]],
  ["underage", "No One Under Eighteen", "🔞", [], ["underage", "18", "drink", "pub", "night", "minor", "circle"]],
  ["radioactive_sign", "Radioactive", "☢️", [], ["sign", "nuclear", "danger"]],
  ["biohazard_sign", "Biohazard", "☣️", [], ["sign", "danger"]],
  ["arrow_up", "Up Arrow", "⬆️", [], ["blue", "square", "continue", "top", "direction"]],
  ["arrow_upper_right", "Up-Right Arrow", "↗️", [], ["upper", "right", "up", "blue", "square", "point", "direction", "diagonal", "northeast"]],
  ["arrow_right", "Right Arrow", "➡️", [], ["blue", "square", "next"]],
  ["arrow_lower_right", "South East Arrow", "↘️", [], ["lower", "right", "down", "blue", "square", "direction", "diagonal", "southeast"]],
  ["arrow_down", "Down Arrow", "⬇️", [], ["blue", "square", "direction", "bottom"]],
  ["arrow_lower_left", "Down-Left Arrow", "↙️", [], ["lower", "left", "down", "blue", "square", "direction", "diagonal", "southwest"]],
  ["arrow_left", "Left Arrow", "⬅️", [], ["blue", "square", "previous", "back"]],
  ["arrow_upper_left", "Up-Left Arrow", "↖️", [], ["upper", "left", "up", "blue", "square", "point", "direction", "diagonal", "northwest"]],
  ["arrow_up_down", "Up Down Arrow", "↕️", [], ["blue", "square", "direction", "way", "vertical"]],
  ["left_right_arrow", "Left Right Arrow", "↔️", [], ["shape", "direction", "horizontal", "sideways"]],
  ["leftwards_arrow_with_hook", "Right Arrow Curving Left", "↩️", [], ["leftwards", "with", "hook", "back", "return", "blue", "square", "undo", "enter"]],
  ["arrow_right_hook", "Left Arrow Curving Right", "↪️", [], ["hook", "blue", "square", "return", "rotate", "direction"]],
  ["arrow_heading_up", "Right Arrow Curving Up", "⤴️", [], ["heading", "blue", "square", "direction", "top"]],
  ["arrow_heading_down", "Right Arrow Curving Down", "⤵️", [], ["heading", "blue", "square", "direction", "bottom"]],
  ["arrows_clockwise", "Clockwise Vertical Arrows", "🔃", [], ["sync", "cycle", "round", "repeat"]],
  ["arrows_counterclockwise", "Counterclockwise Arrows Button", "🔄", [], ["blue", "square", "sync", "cycle"]],
  ["back", "Back Arrow", "🔙", [], ["words", "return"]],
  ["end", "End Arrow", "🔚", [], ["words"]],
  ["on", "On! Arrow", "🔛", [], ["on", "words"]],
  ["soon", "Soon Arrow", "🔜", [], ["words"]],
  ["top", "Top Arrow", "🔝", [], ["words", "blue", "square"]],
  ["place_of_worship", "Place of Worship", "🛐", [], ["religion", "church", "temple", "prayer"]],
  ["atom_symbol", "Atom Symbol", "⚛️", [], ["science", "physics", "chemistry"]],
  ["om_symbol", "Om", "🕉️", [], ["symbol", "hinduism", "buddhism", "sikhism", "jainism"]],
  ["star_of_david", "Star of David", "✡️", [], ["judaism"]],
  ["wheel_of_dharma", "Wheel of Dharma", "☸️", [], ["hinduism", "buddhism", "sikhism", "jainism"]],
  ["yin_yang", "Yin Yang", "☯️", [], ["balance"]],
  ["latin_cross", "Latin Cross", "✝️", [], ["christianity"]],
  ["orthodox_cross", "Orthodox Cross", "☦️", [], ["suppedaneum", "religion"]],
  ["star_and_crescent", "Star and Crescent", "☪️", [], ["islam"]],
  ["peace_symbol", "Peace Symbol", "☮️", [], ["hippie"]],
  ["menorah_with_nine_branches", "Menorah", "🕎", [], ["with", "nine", "branches", "hanukkah", "candles", "jewish"]],
  ["six_pointed_star", "Dotted Six-Pointed Star", "🔯", [], ["six", "pointed", "purple", "square", "religion", "jewish", "hexagram"]],
  ["khanda", "Khanda", "🪯", [], ["Sikhism", "religion"]],
  ["aries", "Aries", "♈", [], ["sign", "purple", "square", "zodiac", "astrology"]],
  ["taurus", "Taurus", "♉", [], ["purple", "square", "sign", "zodiac", "astrology"]],
  ["gemini", "Gemini", "♊", [], ["sign", "zodiac", "purple", "square", "astrology"]],
  ["cancer", "Cancer", "♋", [], ["sign", "zodiac", "purple", "square", "astrology"]],
  ["leo", "Leo", "♌", [], ["sign", "purple", "square", "zodiac", "astrology"]],
  ["virgo", "Virgo", "♍", [], ["sign", "zodiac", "purple", "square", "astrology"]],
  ["libra", "Libra", "♎", [], ["sign", "purple", "square", "zodiac", "astrology"]],
  ["scorpius", "Scorpio", "♏", [], ["scorpius", "sign", "zodiac", "purple", "square", "astrology"]],
  ["sagittarius", "Sagittarius", "♐", [], ["sign", "zodiac", "purple", "square", "astrology"]],
  ["capricorn", "Capricorn", "♑", [], ["sign", "zodiac", "purple", "square", "astrology"]],
  ["aquarius", "Aquarius", "♒", [], ["sign", "purple", "square", "zodiac", "astrology"]],
  ["pisces", "Pisces", "♓", [], ["purple", "square", "sign", "zodiac", "astrology"]],
  ["ophiuchus", "Ophiuchus", "⛎", [], ["sign", "purple", "square", "constellation", "astrology"]],
  ["twisted_rightwards_arrows", "Shuffle Tracks Button", "🔀", [], ["twisted", "rightwards", "arrows", "blue", "square", "music", "random"]],
  ["repeat", "Repeat Button", "🔁", [], ["loop", "record"]],
  ["repeat_one", "Repeat Single Button", "🔂", [], ["one", "blue", "square", "loop"]],
  ["arrow_forward", "Play Button", "▶️", [], ["arrow", "forward", "blue", "square", "right", "direction"]],
  ["fast_forward", "Fast-Forward Button", "⏩", [], ["fast", "forward", "blue", "square", "play", "speed", "continue"]],
  ["black_right_pointing_double_triangle_with_vertical_bar", "Next Track Button", "⏭️", [], ["black", "right", "pointing", "double", "triangle", "with", "vertical", "bar", "forward", "blue", "square"]],
  ["black_right_pointing_triangle_with_double_vertical_bar", "Play or Pause Button", "⏯️", [], ["black", "right", "pointing", "triangle", "with", "double", "vertical", "bar", "blue", "square"]],
  ["arrow_backward", "Reverse Button", "◀️", [], ["arrow", "backward", "blue", "square", "left", "direction"]],
  ["rewind", "Fast Reverse Button", "⏪", [], ["rewind", "play", "blue", "square"]],
  ["black_left_pointing_double_triangle_with_vertical_bar", "Last Track Button", "⏮️", [], ["black", "left", "pointing", "double", "triangle", "with", "vertical", "bar", "backward"]],
  ["arrow_up_small", "Upwards Button", "🔼", [], ["arrow", "up", "small", "blue", "square", "triangle", "direction", "point", "forward", "top"]],
  ["arrow_double_up", "Fast Up Button", "⏫", [], ["arrow", "double", "blue", "square", "direction", "top"]],
  ["arrow_down_small", "Downwards Button", "🔽", [], ["arrow", "down", "small", "blue", "square", "direction", "bottom"]],
  ["arrow_double_down", "Fast Down Button", "⏬", [], ["arrow", "double", "blue", "square", "direction", "bottom"]],
  ["double_vertical_bar", "Pause Button", "⏸️", [], ["double", "vertical", "bar", "blue", "square"]],
  ["black_square_for_stop", "Stop Button", "⏹️", [], ["black", "square", "for", "blue"]],
  ["black_circle_for_record", "Record Button", "⏺️", [], ["black", "circle", "for", "blue", "square"]],
  ["eject", "Eject Button", "⏏️", [], ["blue", "square"]],
  ["cinema", "Cinema", "🎦", [], ["blue", "square", "record", "film", "movie", "curtain", "stage", "theater"]],
  ["low_brightness", "Dim Button", "🔅", [], ["low", "brightness", "sun", "afternoon", "warm", "summer"]],
  ["high_brightness", "Bright Button", "🔆", [], ["high", "brightness", "sun", "light"]],
  ["signal_strength", "Antenna Bars", "📶", [], ["signal", "strength", "blue", "square", "reception", "phone", "internet", "connection", "wifi", "bluetooth"]],
  ["wireless", "Wireless", "🛜", [], ["wifi", "internet", "contactless", "signal"]],
  ["vibration_mode", "Vibration Mode", "📳", [], ["orange", "square", "phone"]],
  ["mobile_phone_off", "Mobile Phone off", "📴", [], ["mute", "orange", "square", "silence", "quiet"]],
  ["female_sign", "Female Sign", "♀️", [], ["woman", "women", "lady", "girl"]],
  ["male_sign", "Male Sign", "♂️", [], ["man", "boy", "men"]],
  ["transgender_symbol", "Transgender Symbol", "⚧️", [], ["lgbtq"]],
  ["heavy_multiplication_x", "Multiply", "✖️", [], ["heavy", "multiplication", "x", "sign", "math", "calculation"]],
  ["heavy_plus_sign", "Plus", "➕", [], ["heavy", "sign", "math", "calculation", "addition", "more", "increase"]],
  ["heavy_minus_sign", "Minus", "➖", [], ["heavy", "sign", "math", "calculation", "subtract", "less"]],
  ["heavy_division_sign", "Divide", "➗", [], ["heavy", "division", "sign", "math", "calculation"]],
  ["heavy_equals_sign", "Heavy Equals Sign", "🟰", [], ["math"]],
  ["infinity", "Infinity", "♾️", [], ["forever"]],
  ["bangbang", "Double Exclamation Mark", "‼️", [], ["bangbang", "surprise"]],
  ["interrobang", "Exclamation Question Mark", "⁉️", [], ["interrobang", "wat", "punctuation", "surprise"]],
  ["question", "Red Question Mark", "❓", [], ["doubt", "confused"]],
  ["grey_question", "White Question Mark", "❔", [], ["grey", "doubts", "gray", "huh", "confused"]],
  ["grey_exclamation", "White Exclamation Mark", "❕", [], ["grey", "surprise", "punctuation", "gray", "wow", "warning"]],
  ["exclamation", "Red Exclamation Mark", "❗", ["heavy_exclamation_mark"], ["heavy", "danger", "surprise", "punctuation", "wow", "warning"]],
  ["wavy_dash", "Wavy Dash", "〰️", [], ["draw", "line", "moustache", "mustache", "squiggle", "scribble"]],
  ["currency_exchange", "Currency Exchange", "💱", [], ["money", "sales", "dollar", "travel"]],
  ["heavy_dollar_sign", "Heavy Dollar Sign", "💲", [], ["money", "sales", "payment", "currency", "buck"]],
  ["medical_symbol", "Medical Symbol", "⚕️", ["staff_of_aesculapius"], ["staff", "of", "aesculapius", "health", "hospital"]],
  ["recycle", "Recycling Symbol", "♻️", [], ["recycle", "arrow", "environment", "garbage", "trash"]],
  ["fleur_de_lis", "Fleur-De-Lis", "⚜️", [], ["fleur", "de", "lis", "decorative", "scout"]],
  ["trident", "Trident Emblem", "🔱", [], ["weapon", "spear"]],
  ["name_badge", "Name Badge", "📛", [], ["fire", "forbid"]],
  ["beginner", "Japanese Symbol for Beginner", "🔰", [], ["badge", "shield"]],
  ["o", "Hollow Red Circle", "⭕", [], ["o", "round"]],
  ["white_check_mark", "Check Mark Button", "✅", [], ["white", "green", "square", "ok", "agree", "vote", "election", "answer", "tick"]],
  ["ballot_box_with_check", "Check Box with Check", "☑️", [], ["ballot", "ok", "agree", "confirm", "black", "square", "vote", "election", "yes", "tick"]],
  ["heavy_check_mark", "Check Mark", "✔️", [], ["heavy", "ok", "nike", "answer", "yes", "tick"]],
  ["x", "Cross Mark", "❌", [], ["x", "no", "delete", "remove", "cancel", "red"]],
  ["negative_squared_cross_mark", "Cross Mark Button", "❎", [], ["negative", "squared", "x", "green", "square", "no", "deny"]],
  ["curly_loop", "Curly Loop", "➰", [], ["scribble", "draw", "shape", "squiggle"]],
  ["loop", "Double Curly Loop", "➿", [], ["tape", "cassette"]],
  ["part_alternation_mark", "Part Alternation Mark", "〽️", [], ["graph", "presentation", "stats", "business", "economics", "bad"]],
  ["eight_spoked_asterisk", "Eight Spoked Asterisk", "✳️", [], ["star", "sparkle", "green", "square"]],
  ["eight_pointed_black_star", "Eight-Pointed Star", "✴️", [], ["eight", "pointed", "black", "orange", "square", "shape", "polygon"]],
  ["sparkle", "Sparkle", "❇️", [], ["stars", "green", "square", "awesome", "good", "fireworks"]],
  ["copyright", "Copyright", "©️", [], ["ip", "license", "circle", "law", "legal"]],
  ["registered", "Registered", "®️", [], ["alphabet", "circle"]],
  ["tm", "Trade Mark", "™️", [], ["tm", "trademark", "brand", "law", "legal"]],
  ["hash", "Hash Key", "#️⃣", [], ["keycap", "", "symbol", "blue", "square", "twitter"]],
  ["keycap_star", "Keycap: *", "*️⃣", [], ["keycap", "star", ""]],
  ["zero", "Keycap 0", "0️⃣", [], ["zero", "numbers", "blue", "square", "null"]],
  ["one", "Keycap 1", "1️⃣", [], ["one", "blue", "square", "numbers"]],
  ["two", "Keycap 2", "2️⃣", [], ["two", "numbers", "prime", "blue", "square"]],
  ["three", "Keycap 3", "3️⃣", [], ["three", "numbers", "prime", "blue", "square"]],
  ["four", "Keycap 4", "4️⃣", [], ["four", "numbers", "blue", "square"]],
  ["five", "Keycap 5", "5️⃣", [], ["five", "numbers", "blue", "square", "prime"]],
  ["six", "Keycap 6", "6️⃣", [], ["six", "numbers", "blue", "square"]],
  ["seven", "Keycap 7", "7️⃣", [], ["seven", "numbers", "blue", "square", "prime"]],
  ["eight", "Keycap 8", "8️⃣", [], ["eight", "blue", "square", "numbers"]],
  ["nine", "Keycap 9", "9️⃣", [], ["nine", "blue", "square", "numbers"]],
  ["keycap_ten", "Keycap 10", "🔟", [], ["ten", "numbers", "blue", "square"]],
  ["capital_abcd", "Input Latin Uppercase", "🔠", [], ["capital", "abcd", "alphabet", "words", "blue", "square"]],
  ["abcd", "Input Latin Lowercase", "🔡", [], ["abcd", "blue", "square", "alphabet"]],
  ["symbols", "Input Symbols", "🔣", [], ["blue", "square", "music", "note", "ampersand", "percent", "glyphs", "characters"]],
  ["abc", "Input Latin Letters", "🔤", [], ["abc", "blue", "square", "alphabet"]],
  ["a", "A Button (blood Type)", "🅰️", [], ["red", "square", "alphabet", "letter"]],
  ["ab", "Negative Squared Ab", "🆎", [], ["button", "red", "square", "alphabet"]],
  ["b", "B Button (blood Type)", "🅱️", [], ["red", "square", "alphabet", "letter"]],
  ["cl", "Cl Button", "🆑", [], ["alphabet", "words", "red", "square"]],
  ["cool", "Cool Button", "🆒", [], ["words", "blue", "square"]],
  ["free", "Free Button", "🆓", [], ["blue", "square", "words"]],
  ["information_source", "Information", "ℹ️", [], ["source", "blue", "square", "alphabet", "letter"]],
  ["id", "Id Button", "🆔", [], ["purple", "square", "words"]],
  ["m", "Circled M", "Ⓜ️", [], ["alphabet", "blue", "circle", "letter"]],
  ["new", "New Button", "🆕", [], ["blue", "square", "words", "start"]],
  ["ng", "Ng Button", "🆖", [], ["blue", "square", "words", "shape", "icon"]],
  ["o2", "O Button (blood Type)", "🅾️", [], ["o2", "alphabet", "red", "square", "letter"]],
  ["ok", "Ok Button", "🆗", [], ["good", "agree", "yes", "blue", "square"]],
  ["parking", "P Button", "🅿️", [], ["parking", "cars", "blue", "square", "alphabet", "letter"]],
  ["sos", "Sos Button", "🆘", [], ["help", "red", "square", "words", "emergency", "911"]],
  ["up", "Up! Button", "🆙", [], ["up", "blue", "square", "above", "high"]],
  ["vs", "Vs Button", "🆚", [], ["words", "orange", "square"]],
  ["koko", "Squared Katakana Koko", "🈁", [], ["japanese", "here", "button", "blue", "square", "destination"]],
  ["sa", "Squared Katakana Sa", "🈂️", [], ["japanese", "service", "charge", "button", "blue", "square"]],
  ["u6708", "Japanese “monthly Amount” Button", "🈷️", [], ["u6708", "monthly", "amount", "chinese", "month", "moon", "orange", "square", "kanji"]],
  ["u6709", "Squared Cjk Unified Ideograph-6709", "🈶", [], ["u6709", "japanese", "not", "free", "of", "charge", "button", "orange", "square", "chinese", "have", "kanji"]],
  ["u6307", "Japanese “reserved” Button", "🈯", [], ["u6307", "reserved", "chinese", "point", "green", "square", "kanji"]],
  ["ideograph_advantage", "Japanese “bargain” Button", "🉐", [], ["ideograph", "advantage", "bargain", "chinese", "kanji", "obtain", "get", "circle"]],
  ["u5272", "Japanese “discount” Button", "🈹", [], ["u5272", "discount", "cut", "divide", "chinese", "kanji", "pink", "square"]],
  ["u7121", "Japanese “free of Charge” Button", "🈚", [], ["u7121", "free", "charge", "nothing", "chinese", "kanji", "orange", "square"]],
  ["u7981", "Japanese “prohibited” Button", "🈲", [], ["u7981", "prohibited", "kanji", "chinese", "forbidden", "limit", "restricted", "red", "square"]],
  ["accept", "Circled Ideograph Accept", "🉑", [], ["japanese", "acceptable", "button", "ok", "good", "chinese", "kanji", "agree", "yes", "orange", "circle"]],
  ["u7533", "Japanese “application” Button", "🈸", [], ["u7533", "application", "chinese", "kanji", "orange", "square"]],
  ["u5408", "Japanese “passing Grade” Button", "🈴", [], ["u5408", "passing", "grade", "chinese", "join", "kanji", "red", "square"]],
  ["u7a7a", "Japanese “vacancy” Button", "🈳", [], ["u7a7a", "vacancy", "kanji", "chinese", "empty", "sky", "blue", "square"]],
  ["congratulations", "Circled Ideograph Congratulation", "㊗️", [], ["congratulations", "japanese", "button", "chinese", "kanji", "red", "circle"]],
  ["secret", "Circled Ideograph Secret", "㊙️", [], ["japanese", "button", "privacy", "chinese", "sshh", "kanji", "red", "circle"]],
  ["u55b6", "Squared Cjk Unified Ideograph-55b6", "🈺", [], ["u55b6", "japanese", "open", "for", "business", "button", "opening", "hours", "orange", "square"]],
  ["u6e80", "Japanese “no Vacancy” Button", "🈵", [], ["u6e80", "no", "vacancy", "full", "chinese", "red", "square", "kanji"]],
  ["red_circle", "Red Circle", "🔴", [], ["shape", "error", "danger"]],
  ["large_orange_circle", "Orange Circle", "🟠", [], ["large", "round"]],
  ["large_yellow_circle", "Yellow Circle", "🟡", [], ["large", "round"]],
  ["large_green_circle", "Green Circle", "🟢", [], ["large", "round"]],
  ["large_blue_circle", "Blue Circle", "🔵", [], ["large", "shape", "icon", "button"]],
  ["large_purple_circle", "Purple Circle", "🟣", [], ["large", "round"]],
  ["large_brown_circle", "Brown Circle", "🟤", [], ["large", "round"]],
  ["black_circle", "Black Circle", "⚫", [], ["shape", "button", "round"]],
  ["white_circle", "White Circle", "⚪", [], ["shape", "round"]],
  ["large_red_square", "Red Square", "🟥", [], ["large"]],
  ["large_orange_square", "Orange Square", "🟧", [], ["large"]],
  ["large_yellow_square", "Yellow Square", "🟨", [], ["large"]],
  ["large_green_square", "Green Square", "🟩", [], ["large"]],
  ["large_blue_square", "Blue Square", "🟦", [], ["large"]],
  ["large_purple_square", "Purple Square", "🟪", [], ["large"]],
  ["large_brown_square", "Brown Square", "🟫", [], ["large"]],
  ["black_large_square", "Black Large Square", "⬛", [], ["shape", "icon", "button"]],
  ["white_large_square", "White Large Square", "⬜", [], ["shape", "icon", "stone", "button"]],
  ["black_medium_square", "Black Medium Square", "◼️", [], ["shape", "button", "icon"]],
  ["white_medium_square", "White Medium Square", "◻️", [], ["shape", "stone", "icon"]],
  ["black_medium_small_square", "Black Medium Small Square", "◾", [], ["icon", "shape", "button"]],
  ["white_medium_small_square", "White Medium Small Square", "◽", [], ["shape", "stone", "icon", "button"]],
  ["black_small_square", "Black Small Square", "▪️", [], ["shape", "icon"]],
  ["white_small_square", "White Small Square", "▫️", [], ["shape", "icon"]],
  ["large_orange_diamond", "Large Orange Diamond", "🔶", [], ["shape", "jewel", "gem"]],
  ["large_blue_diamond", "Large Blue Diamond", "🔷", [], ["shape", "jewel", "gem"]],
  ["small_orange_diamond", "Small Orange Diamond", "🔸", [], ["shape", "jewel", "gem"]],
  ["small_blue_diamond", "Small Blue Diamond", "🔹", [], ["shape", "jewel", "gem"]],
  ["small_red_triangle", "Red Triangle Pointed Up", "🔺", [], ["small", "shape", "direction", "top"]],
  ["small_red_triangle_down", "Red Triangle Pointed Down", "🔻", [], ["small", "shape", "direction", "bottom"]],
  ["diamond_shape_with_a_dot_inside", "Diamond with a Dot", "💠", [], ["shape", "inside", "jewel", "blue", "gem", "crystal", "fancy"]],
  ["radio_button", "Radio Button", "🔘", [], ["input", "old", "music", "circle"]],
  ["white_square_button", "White Square Button", "🔳", [], ["shape", "input"]],
  ["black_square_button", "Black Square Button", "🔲", [], ["shape", "input", "frame"]],
  ["checkered_flag", "Chequered Flag", "🏁", [], ["checkered", "contest", "finishline", "race", "gokart"]],
  ["triangular_flag_on_post", "Triangular Flag", "🚩", [], ["on", "post", "mark", "milestone", "place"]],
  ["crossed_flags", "Crossed Flags", "🎌", [], ["japanese", "nation", "country", "border"]],
  ["waving_black_flag", "Black Flag", "🏴", [], ["waving", "pirate"]],
  ["waving_white_flag", "White Flag", "🏳️", [], ["waving", "losing", "loser", "lost", "surrender", "give", "up", "fail"]],
  ["rainbow-flag", "Rainbow Flag", "🏳️‍🌈", [], ["pride", "gay", "lgbt", "glbt", "queer", "homosexual", "lesbian", "bisexual", "transgender"]],
  ["transgender_flag", "Transgender Flag", "🏳️‍⚧️", [], ["lgbtq"]],
  ["pirate_flag", "Pirate Flag", "🏴‍☠️", [], ["skull", "crossbones", "banner"]],
  ["flag-ac", "Ascension Island Flag", "🇦🇨", [], ["ac"]],
  ["flag-ad", "Andorra Flag", "🇦🇩", [], ["ad", "nation", "country", "banner"]],
  ["flag-ae", "United Arab Emirates Flag", "🇦🇪", [], ["ae", "nation", "country", "banner"]],
  ["flag-af", "Afghanistan Flag", "🇦🇫", [], ["af", "nation", "country", "banner"]],
  ["flag-ag", "Antigua & Barbuda Flag", "🇦🇬", [], ["ag", "nation", "country", "banner"]],
  ["flag-ai", "Anguilla Flag", "🇦🇮", [], ["ai", "nation", "country", "banner"]],
  ["flag-al", "Albania Flag", "🇦🇱", [], ["al", "nation", "country", "banner"]],
  ["flag-am", "Armenia Flag", "🇦🇲", [], ["am", "nation", "country", "banner"]],
  ["flag-ao", "Angola Flag", "🇦🇴", [], ["ao", "nation", "country", "banner"]],
  ["flag-aq", "Antarctica Flag", "🇦🇶", [], ["aq", "nation", "country", "banner"]],
  ["flag-ar", "Argentina Flag", "🇦🇷", [], ["ar", "nation", "country", "banner"]],
  ["flag-as", "American Samoa Flag", "🇦🇸", [], ["as", "ws", "nation", "country", "banner"]],
  ["flag-at", "Austria Flag", "🇦🇹", [], ["at", "nation", "country", "banner"]],
  ["flag-au", "Australia Flag", "🇦🇺", [], ["au", "nation", "country", "banner"]],
  ["flag-aw", "Aruba Flag", "🇦🇼", [], ["aw", "nation", "country", "banner"]],
  ["flag-ax", "Åland Islands Flag", "🇦🇽", [], ["ax", "aland", "Aland", "nation", "country", "banner"]],
  ["flag-az", "Azerbaijan Flag", "🇦🇿", [], ["az", "nation", "country", "banner"]],
  ["flag-ba", "Bosnia & Herzegovina Flag", "🇧🇦", [], ["ba", "nation", "country", "banner"]],
  ["flag-bb", "Barbados Flag", "🇧🇧", [], ["bb", "nation", "country", "banner"]],
  ["flag-bd", "Bangladesh Flag", "🇧🇩", [], ["bd", "nation", "country", "banner"]],
  ["flag-be", "Belgium Flag", "🇧🇪", [], ["be", "nation", "country", "banner"]],
  ["flag-bf", "Burkina Faso Flag", "🇧🇫", [], ["bf", "nation", "country", "banner"]],
  ["flag-bg", "Bulgaria Flag", "🇧🇬", [], ["bg", "nation", "country", "banner"]],
  ["flag-bh", "Bahrain Flag", "🇧🇭", [], ["bh", "nation", "country", "banner"]],
  ["flag-bi", "Burundi Flag", "🇧🇮", [], ["bi", "nation", "country", "banner"]],
  ["flag-bj", "Benin Flag", "🇧🇯", [], ["bj", "nation", "country", "banner"]],
  ["flag-bl", "St. Barthélemy Flag", "🇧🇱", [], ["bl", "st", "barthelemy", "saint", "nation", "country", "banner"]],
  ["flag-bm", "Bermuda Flag", "🇧🇲", [], ["bm", "nation", "country", "banner"]],
  ["flag-bn", "Brunei Flag", "🇧🇳", [], ["bn", "darussalam", "nation", "country", "banner"]],
  ["flag-bo", "Bolivia Flag", "🇧🇴", [], ["bo", "nation", "country", "banner"]],
  ["flag-bq", "Caribbean Netherlands Flag", "🇧🇶", [], ["bq", "bonaire", "nation", "country", "banner"]],
  ["flag-br", "Brazil Flag", "🇧🇷", [], ["br", "nation", "country", "banner"]],
  ["flag-bs", "Bahamas Flag", "🇧🇸", [], ["bs", "nation", "country", "banner"]],
  ["flag-bt", "Bhutan Flag", "🇧🇹", [], ["bt", "nation", "country", "banner"]],
  ["flag-bv", "Bouvet Island Flag", "🇧🇻", [], ["bv", "norway"]],
  ["flag-bw", "Botswana Flag", "🇧🇼", [], ["bw", "nation", "country", "banner"]],
  ["flag-by", "Belarus Flag", "🇧🇾", [], ["by", "nation", "country", "banner"]],
  ["flag-bz", "Belize Flag", "🇧🇿", [], ["bz", "nation", "country", "banner"]],
  ["flag-ca", "Canada Flag", "🇨🇦", [], ["ca", "nation", "country", "banner"]],
  ["flag-cc", "Cocos (keeling) Islands Flag", "🇨🇨", [], ["cc", "keeling", "nation", "country", "banner"]],
  ["flag-cd", "Congo - Kinshasa Flag", "🇨🇩", [], ["cd", "democratic", "republic", "nation", "country", "banner"]],
  ["flag-cf", "Central African Republic Flag", "🇨🇫", [], ["cf", "nation", "country", "banner"]],
  ["flag-cg", "Congo - Brazzaville Flag", "🇨🇬", [], ["cg", "nation", "country", "banner"]],
  ["flag-ch", "Switzerland Flag", "🇨🇭", [], ["ch", "nation", "country", "banner"]],
  ["flag-ci", "Côte D’ivoire Flag", "🇨🇮", [], ["ci", "cote", "d", "ivoire", "ivory", "coast", "nation", "country", "banner"]],
  ["flag-ck", "Cook Islands Flag", "🇨🇰", [], ["ck", "nation", "country", "banner"]],
  ["flag-cl", "Chile Flag", "🇨🇱", [], ["cl", "nation", "country", "banner"]],
  ["flag-cm", "Cameroon Flag", "🇨🇲", [], ["cm", "nation", "country", "banner"]],
  ["cn", "China Flag", "🇨🇳", ["flag-cn"], ["cn", "chinese", "prc", "country", "nation", "banner"]],
  ["flag-co", "Colombia Flag", "🇨🇴", [], ["co", "nation", "country", "banner"]],
  ["flag-cp", "Clipperton Island Flag", "🇨🇵", [], ["cp"]],
  ["flag-cr", "Costa Rica Flag", "🇨🇷", [], ["cr", "nation", "country", "banner"]],
  ["flag-cu", "Cuba Flag", "🇨🇺", [], ["cu", "nation", "country", "banner"]],
  ["flag-cv", "Cape Verde Flag", "🇨🇻", [], ["cv", "cabo", "nation", "country", "banner"]],
  ["flag-cw", "Curaçao Flag", "🇨🇼", [], ["cw", "curacao", "nation", "country", "banner"]],
  ["flag-cx", "Christmas Island Flag", "🇨🇽", [], ["cx", "nation", "country", "banner"]],
  ["flag-cy", "Cyprus Flag", "🇨🇾", [], ["cy", "nation", "country", "banner"]],
  ["flag-cz", "Czechia Flag", "🇨🇿", [], ["cz", "nation", "country", "banner"]],
  ["de", "Germany Flag", "🇩🇪", ["flag-de"], ["de", "german", "nation", "country", "banner"]],
  ["flag-dg", "Diego Garcia Flag", "🇩🇬", [], ["dg"]],
  ["flag-dj", "Djibouti Flag", "🇩🇯", [], ["dj", "nation", "country", "banner"]],
  ["flag-dk", "Denmark Flag", "🇩🇰", [], ["dk", "nation", "country", "banner"]],
  ["flag-dm", "Dominica Flag", "🇩🇲", [], ["dm", "nation", "country", "banner"]],
  ["flag-do", "Dominican Republic Flag", "🇩🇴", [], ["do", "nation", "country", "banner"]],
  ["flag-dz", "Algeria Flag", "🇩🇿", [], ["dz", "nation", "country", "banner"]],
  ["flag-ea", "Ceuta & Melilla Flag", "🇪🇦", [], ["ea"]],
  ["flag-ec", "Ecuador Flag", "🇪🇨", [], ["ec", "nation", "country", "banner"]],
  ["flag-ee", "Estonia Flag", "🇪🇪", [], ["ee", "nation", "country", "banner"]],
  ["flag-eg", "Egypt Flag", "🇪🇬", [], ["eg", "nation", "country", "banner"]],
  ["flag-eh", "Western Sahara Flag", "🇪🇭", [], ["eh", "nation", "country", "banner"]],
  ["flag-er", "Eritrea Flag", "🇪🇷", [], ["er", "nation", "country", "banner"]],
  ["es", "Spain Flag", "🇪🇸", ["flag-es"], ["es", "nation", "country", "banner"]],
  ["flag-et", "Ethiopia Flag", "🇪🇹", [], ["et", "nation", "country", "banner"]],
  ["flag-eu", "European Union Flag", "🇪🇺", [], ["eu", "banner"]],
  ["flag-fi", "Finland Flag", "🇫🇮", [], ["fi", "nation", "country", "banner"]],
  ["flag-fj", "Fiji Flag", "🇫🇯", [], ["fj", "nation", "country", "banner"]],
  ["flag-fk", "Falkland Islands Flag", "🇫🇰", [], ["fk", "malvinas", "nation", "country", "banner"]],
  ["flag-fm", "Micronesia Flag", "🇫🇲", [], ["fm", "federated", "states", "nation", "country", "banner"]],
  ["flag-fo", "Faroe Islands Flag", "🇫🇴", [], ["fo", "nation", "country", "banner"]],
  ["fr", "France Flag", "🇫🇷", ["flag-fr"], ["fr", "banner", "nation", "french", "country"]],
  ["flag-ga", "Gabon Flag", "🇬🇦", [], ["ga", "nation", "country", "banner"]],
  ["gb", "United Kingdom Flag", "🇬🇧", ["uk", "flag-gb"], ["gb", "uk", "great", "britain", "northern", "ireland", "nation", "country", "banner", "british", "UK", "english", "england", "union", "jack"]],
  ["flag-gd", "Grenada Flag", "🇬🇩", [], ["gd", "nation", "country", "banner"]],
  ["flag-ge", "Georgia Flag", "🇬🇪", [], ["ge", "nation", "country", "banner"]],
  ["flag-gf", "French Guiana Flag", "🇬🇫", [], ["gf", "nation", "country", "banner"]],
  ["flag-gg", "Guernsey Flag", "🇬🇬", [], ["gg", "nation", "country", "banner"]],
  ["flag-gh", "Ghana Flag", "🇬🇭", [], ["gh", "nation", "country", "banner"]],
  ["flag-gi", "Gibraltar Flag", "🇬🇮", [], ["gi", "nation", "country", "banner"]],
  ["flag-gl", "Greenland Flag", "🇬🇱", [], ["gl", "nation", "country", "banner"]],
  ["flag-gm", "Gambia Flag", "🇬🇲", [], ["gm", "nation", "country", "banner"]],
  ["flag-gn", "Guinea Flag", "🇬🇳", [], ["gn", "nation", "country", "banner"]],
  ["flag-gp", "Guadeloupe Flag", "🇬🇵", [], ["gp", "nation", "country", "banner"]],
  ["flag-gq", "Equatorial Guinea Flag", "🇬🇶", [], ["gq", "gn", "nation", "country", "banner"]],
  ["flag-gr", "Greece Flag", "🇬🇷", [], ["gr", "nation", "country", "banner"]],
  ["flag-gs", "South Georgia & South Sandwich Islands Flag", "🇬🇸", [], ["gs", "nation", "country", "banner"]],
  ["flag-gt", "Guatemala Flag", "🇬🇹", [], ["gt", "nation", "country", "banner"]],
  ["flag-gu", "Guam Flag", "🇬🇺", [], ["gu", "nation", "country", "banner"]],
  ["flag-gw", "Guinea-Bissau Flag", "🇬🇼", [], ["gw", "guinea", "bissau", "nation", "country", "banner"]],
  ["flag-gy", "Guyana Flag", "🇬🇾", [], ["gy", "nation", "country", "banner"]],
  ["flag-hk", "Hong Kong Sar China Flag", "🇭🇰", [], ["hk", "nation", "country", "banner"]],
  ["flag-hm", "Heard & Mcdonald Islands Flag", "🇭🇲", [], ["hm"]],
  ["flag-hn", "Honduras Flag", "🇭🇳", [], ["hn", "nation", "country", "banner"]],
  ["flag-hr", "Croatia Flag", "🇭🇷", [], ["hr", "nation", "country", "banner"]],
  ["flag-ht", "Haiti Flag", "🇭🇹", [], ["ht", "nation", "country", "banner"]],
  ["flag-hu", "Hungary Flag", "🇭🇺", [], ["hu", "nation", "country", "banner"]],
  ["flag-ic", "Canary Islands Flag", "🇮🇨", [], ["ic", "nation", "country", "banner"]],
  ["flag-id", "Indonesia Flag", "🇮🇩", [], ["id", "nation", "country", "banner"]],
  ["flag-ie", "Ireland Flag", "🇮🇪", [], ["ie", "nation", "country", "banner"]],
  ["flag-il", "Israel Flag", "🇮🇱", [], ["il", "nation", "country", "banner"]],
  ["flag-im", "Isle of Man Flag", "🇮🇲", [], ["im", "nation", "country", "banner"]],
  ["flag-in", "India Flag", "🇮🇳", [], ["in", "nation", "country", "banner"]],
  ["flag-io", "British Indian Ocean Territory Flag", "🇮🇴", [], ["io", "nation", "country", "banner"]],
  ["flag-iq", "Iraq Flag", "🇮🇶", [], ["iq", "nation", "country", "banner"]],
  ["flag-ir", "Iran Flag", "🇮🇷", [], ["ir", "islamic", "republic", "nation", "country", "banner"]],
  ["flag-is", "Iceland Flag", "🇮🇸", [], ["is", "nation", "country", "banner"]],
  ["it", "Italy Flag", "🇮🇹", ["flag-it"], ["it", "nation", "country", "banner"]],
  ["flag-je", "Jersey Flag", "🇯🇪", [], ["je", "nation", "country", "banner"]],
  ["flag-jm", "Jamaica Flag", "🇯🇲", [], ["jm", "nation", "country", "banner"]],
  ["flag-jo", "Jordan Flag", "🇯🇴", [], ["jo", "nation", "country", "banner"]],
  ["jp", "Japan Flag", "🇯🇵", ["flag-jp"], ["jp", "japanese", "nation", "country", "banner", "ja"]],
  ["flag-ke", "Kenya Flag", "🇰🇪", [], ["ke", "nation", "country", "banner"]],
  ["flag-kg", "Kyrgyzstan Flag", "🇰🇬", [], ["kg", "nation", "country", "banner"]],
  ["flag-kh", "Cambodia Flag", "🇰🇭", [], ["kh", "nation", "country", "banner"]],
  ["flag-ki", "Kiribati Flag", "🇰🇮", [], ["ki", "nation", "country", "banner"]],
  ["flag-km", "Comoros Flag", "🇰🇲", [], ["km", "nation", "country", "banner"]],
  ["flag-kn", "St. Kitts & Nevis Flag", "🇰🇳", [], ["kn", "st", "saint", "nation", "country", "banner"]],
  ["flag-kp", "North Korea Flag", "🇰🇵", [], ["kp", "nation", "country", "banner"]],
  ["kr", "South Korea Flag", "🇰🇷", ["flag-kr"], ["kr", "nation", "country", "banner"]],
  ["flag-kw", "Kuwait Flag", "🇰🇼", [], ["kw", "nation", "country", "banner"]],
  ["flag-ky", "Cayman Islands Flag", "🇰🇾", [], ["ky", "nation", "country", "banner"]],
  ["flag-kz", "Kazakhstan Flag", "🇰🇿", [], ["kz", "nation", "country", "banner"]],
  ["flag-la", "Laos Flag", "🇱🇦", [], ["la", "lao", "democratic", "republic", "nation", "country", "banner"]],
  ["flag-lb", "Lebanon Flag", "🇱🇧", [], ["lb", "nation", "country", "banner"]],
  ["flag-lc", "St. Lucia Flag", "🇱🇨", [], ["lc", "st", "saint", "nation", "country", "banner"]],
  ["flag-li", "Liechtenstein Flag", "🇱🇮", [], ["li", "nation", "country", "banner"]],
  ["flag-lk", "Sri Lanka Flag", "🇱🇰", [], ["lk", "nation", "country", "banner"]],
  ["flag-lr", "Liberia Flag", "🇱🇷", [], ["lr", "nation", "country", "banner"]],
  ["flag-ls", "Lesotho Flag", "🇱🇸", [], ["ls", "nation", "country", "banner"]],
  ["flag-lt", "Lithuania Flag", "🇱🇹", [], ["lt", "nation", "country", "banner"]],
  ["flag-lu", "Luxembourg Flag", "🇱🇺", [], ["lu", "nation", "country", "banner"]],
  ["flag-lv", "Latvia Flag", "🇱🇻", [], ["lv", "nation", "country", "banner"]],
  ["flag-ly", "Libya Flag", "🇱🇾", [], ["ly", "nation", "country", "banner"]],
  ["flag-ma", "Morocco Flag", "🇲🇦", [], ["ma", "nation", "country", "banner"]],
  ["flag-mc", "Monaco Flag", "🇲🇨", [], ["mc", "nation", "country", "banner"]],
  ["flag-md", "Moldova Flag", "🇲🇩", [], ["md", "republic", "nation", "country", "banner"]],
  ["flag-me", "Montenegro Flag", "🇲🇪", [], ["me", "nation", "country", "banner"]],
  ["flag-mf", "St. Martin Flag", "🇲🇫", [], ["mf", "st"]],
  ["flag-mg", "Madagascar Flag", "🇲🇬", [], ["mg", "nation", "country", "banner"]],
  ["flag-mh", "Marshall Islands Flag", "🇲🇭", [], ["mh", "nation", "country", "banner"]],
  ["flag-mk", "North Macedonia Flag", "🇲🇰", [], ["mk", "nation", "country", "banner"]],
  ["flag-ml", "Mali Flag", "🇲🇱", [], ["ml", "nation", "country", "banner"]],
  ["flag-mm", "Myanmar (burma) Flag", "🇲🇲", [], ["mm", "nation", "country", "banner"]],
  ["flag-mn", "Mongolia Flag", "🇲🇳", [], ["mn", "nation", "country", "banner"]],
  ["flag-mo", "Macao Sar China Flag", "🇲🇴", [], ["mo", "nation", "country", "banner"]],
  ["flag-mp", "Northern Mariana Islands Flag", "🇲🇵", [], ["mp", "nation", "country", "banner"]],
  ["flag-mq", "Martinique Flag", "🇲🇶", [], ["mq", "nation", "country", "banner"]],
  ["flag-mr", "Mauritania Flag", "🇲🇷", [], ["mr", "nation", "country", "banner"]],
  ["flag-ms", "Montserrat Flag", "🇲🇸", [], ["ms", "nation", "country", "banner"]],
  ["flag-mt", "Malta Flag", "🇲🇹", [], ["mt", "nation", "country", "banner"]],
  ["flag-mu", "Mauritius Flag", "🇲🇺", [], ["mu", "nation", "country", "banner"]],
  ["flag-mv", "Maldives Flag", "🇲🇻", [], ["mv", "nation", "country", "banner"]],
  ["flag-mw", "Malawi Flag", "🇲🇼", [], ["mw", "nation", "country", "banner"]],
  ["flag-mx", "Mexico Flag", "🇲🇽", [], ["mx", "nation", "country", "banner"]],
  ["flag-my", "Malaysia Flag", "🇲🇾", [], ["my", "nation", "country", "banner"]],
  ["flag-mz", "Mozambique Flag", "🇲🇿", [], ["mz", "nation", "country", "banner"]],
  ["flag-na", "Namibia Flag", "🇳🇦", [], ["na", "nation", "country", "banner"]],
  ["flag-nc", "New Caledonia Flag", "🇳🇨", [], ["nc", "nation", "country", "banner"]],
  ["flag-ne", "Niger Flag", "🇳🇪", [], ["ne", "nation", "country", "banner"]],
  ["flag-nf", "Norfolk Island Flag", "🇳🇫", [], ["nf", "nation", "country", "banner"]],
  ["flag-ng", "Nigeria Flag", "🇳🇬", [], ["ng", "nation", "country", "banner"]],
  ["flag-ni", "Nicaragua Flag", "🇳🇮", [], ["ni", "nation", "country", "banner"]],
  ["flag-nl", "Netherlands Flag", "🇳🇱", [], ["nl", "nation", "country", "banner"]],
  ["flag-no", "Norway Flag", "🇳🇴", [], ["no", "nation", "country", "banner"]],
  ["flag-np", "Nepal Flag", "🇳🇵", [], ["np", "nation", "country", "banner"]],
  ["flag-nr", "Nauru Flag", "🇳🇷", [], ["nr", "nation", "country", "banner"]],
  ["flag-nu", "Niue Flag", "🇳🇺", [], ["nu", "nation", "country", "banner"]],
  ["flag-nz", "New Zealand Flag", "🇳🇿", [], ["nz", "nation", "country", "banner"]],
  ["flag-om", "Oman Flag", "🇴🇲", [], ["om", "symbol", "nation", "country", "banner"]],
  ["flag-pa", "Panama Flag", "🇵🇦", [], ["pa", "nation", "country", "banner"]],
  ["flag-pe", "Peru Flag", "🇵🇪", [], ["pe", "nation", "country", "banner"]],
  ["flag-pf", "French Polynesia Flag", "🇵🇫", [], ["pf", "nation", "country", "banner"]],
  ["flag-pg", "Papua New Guinea Flag", "🇵🇬", [], ["pg", "nation", "country", "banner"]],
  ["flag-ph", "Philippines Flag", "🇵🇭", [], ["ph", "nation", "country", "banner"]],
  ["flag-pk", "Pakistan Flag", "🇵🇰", [], ["pk", "nation", "country", "banner"]],
  ["flag-pl", "Poland Flag", "🇵🇱", [], ["pl", "nation", "country", "banner"]],
  ["flag-pm", "St. Pierre & Miquelon Flag", "🇵🇲", [], ["pm", "st", "saint", "nation", "country", "banner"]],
  ["flag-pn", "Pitcairn Islands Flag", "🇵🇳", [], ["pn", "nation", "country", "banner"]],
  ["flag-pr", "Puerto Rico Flag", "🇵🇷", [], ["pr", "nation", "country", "banner"]],
  ["flag-ps", "Palestinian Territories Flag", "🇵🇸", [], ["ps", "palestine", "nation", "country", "banner"]],
  ["flag-pt", "Portugal Flag", "🇵🇹", [], ["pt", "nation", "country", "banner"]],
  ["flag-pw", "Palau Flag", "🇵🇼", [], ["pw", "nation", "country", "banner"]],
  ["flag-py", "Paraguay Flag", "🇵🇾", [], ["py", "nation", "country", "banner"]],
  ["flag-qa", "Qatar Flag", "🇶🇦", [], ["qa", "nation", "country", "banner"]],
  ["flag-re", "Réunion Flag", "🇷🇪", [], ["re", "reunion", "nation", "country", "banner"]],
  ["flag-ro", "Romania Flag", "🇷🇴", [], ["ro", "nation", "country", "banner"]],
  ["flag-rs", "Serbia Flag", "🇷🇸", [], ["rs", "nation", "country", "banner"]],
  ["ru", "Russia Flag", "🇷🇺", ["flag-ru"], ["ru", "russian", "federation", "nation", "country", "banner"]],
  ["flag-rw", "Rwanda Flag", "🇷🇼", [], ["rw", "nation", "country", "banner"]],
  ["flag-sa", "Saudi Arabia Flag", "🇸🇦", [], ["sa", "nation", "country", "banner"]],
  ["flag-sb", "Solomon Islands Flag", "🇸🇧", [], ["sb", "nation", "country", "banner"]],
  ["flag-sc", "Seychelles Flag", "🇸🇨", [], ["sc", "nation", "country", "banner"]],
  ["flag-sd", "Sudan Flag", "🇸🇩", [], ["sd", "nation", "country", "banner"]],
  ["flag-se", "Sweden Flag", "🇸🇪", [], ["se", "nation", "country", "banner"]],
  ["flag-sg", "Singapore Flag", "🇸🇬", [], ["sg", "nation", "country", "banner"]],
  ["flag-sh", "St. Helena Flag", "🇸🇭", [], ["sh", "st", "saint", "ascension", "tristan", "cunha", "nation", "country", "banner"]],
  ["flag-si", "Slovenia Flag", "🇸🇮", [], ["si", "nation", "country", "banner"]],
  ["flag-sj", "Svalbard & Jan Mayen Flag", "🇸🇯", [], ["sj"]],
  ["flag-sk", "Slovakia Flag", "🇸🇰", [], ["sk", "nation", "country", "banner"]],
  ["flag-sl", "Sierra Leone Flag", "🇸🇱", [], ["sl", "nation", "country", "banner"]],
  ["flag-sm", "San Marino Flag", "🇸🇲", [], ["sm", "nation", "country", "banner"]],
  ["flag-sn", "Senegal Flag", "🇸🇳", [], ["sn", "nation", "country", "banner"]],
  ["flag-so", "Somalia Flag", "🇸🇴", [], ["so", "nation", "country", "banner"]],
  ["flag-sr", "Suriname Flag", "🇸🇷", [], ["sr", "nation", "country", "banner"]],
  ["flag-ss", "South Sudan Flag", "🇸🇸", [], ["ss", "sd", "nation", "country", "banner"]],
  ["flag-st", "São Tomé & Príncipe Flag", "🇸🇹", [], ["st", "sao", "tome", "principe", "nation", "country", "banner"]],
  ["flag-sv", "El Salvador Flag", "🇸🇻", [], ["sv", "nation", "country", "banner"]],
  ["flag-sx", "Sint Maarten Flag", "🇸🇽", [], ["sx", "dutch", "nation", "country", "banner"]],
  ["flag-sy", "Syria Flag", "🇸🇾", [], ["sy", "syrian", "arab", "republic", "nation", "country", "banner"]],
  ["flag-sz", "Eswatini Flag", "🇸🇿", [], ["sz", "nation", "country", "banner"]],
  ["flag-ta", "Tristan Da Cunha Flag", "🇹🇦", [], ["ta"]],
  ["flag-tc", "Turks & Caicos Islands Flag", "🇹🇨", [], ["tc", "nation", "country", "banner"]],
  ["flag-td", "Chad Flag", "🇹🇩", [], ["td", "nation", "country", "banner"]],
  ["flag-tf", "French Southern Territories Flag", "🇹🇫", [], ["tf", "nation", "country", "banner"]],
  ["flag-tg", "Togo Flag", "🇹🇬", [], ["tg", "nation", "country", "banner"]],
  ["flag-th", "Thailand Flag", "🇹🇭", [], ["th", "nation", "country", "banner"]],
  ["flag-tj", "Tajikistan Flag", "🇹🇯", [], ["tj", "nation", "country", "banner"]],
  ["flag-tk", "Tokelau Flag", "🇹🇰", [], ["tk", "nation", "country", "banner"]],
  ["flag-tl", "Timor-Leste Flag", "🇹🇱", [], ["tl", "timor", "leste", "nation", "country", "banner"]],
  ["flag-tm", "Turkmenistan Flag", "🇹🇲", [], ["tm", "nation", "country", "banner"]],
  ["flag-tn", "Tunisia Flag", "🇹🇳", [], ["tn", "nation", "country", "banner"]],
  ["flag-to", "Tonga Flag", "🇹🇴", [], ["to", "nation", "country", "banner"]],
  ["flag-tr", "Turkey Flag", "🇹🇷", [], ["tr", "nation", "country", "banner"]],
  ["flag-tt", "Trinidad & Tobago Flag", "🇹🇹", [], ["tt", "nation", "country", "banner"]],
  ["flag-tv", "Tuvalu Flag", "🇹🇻", [], ["tv", "nation", "country", "banner"]],
  ["flag-tw", "Taiwan Flag", "🇹🇼", [], ["tw", "nation", "country", "banner"]],
  ["flag-tz", "Tanzania Flag", "🇹🇿", [], ["tz", "united", "republic", "nation", "country", "banner"]],
  ["flag-ua", "Ukraine Flag", "🇺🇦", [], ["ua", "nation", "country", "banner"]],
  ["flag-ug", "Uganda Flag", "🇺🇬", [], ["ug", "nation", "country", "banner"]],
  ["flag-um", "U.s. Outlying Islands Flag", "🇺🇲", [], ["um", "u", "s"]],
  ["flag-un", "United Nations Flag", "🇺🇳", [], ["un", "banner"]],
  ["us", "United States Flag", "🇺🇸", ["flag-us"], ["us", "america", "nation", "country", "banner"]],
  ["flag-uy", "Uruguay Flag", "🇺🇾", [], ["uy", "nation", "country", "banner"]],
  ["flag-uz", "Uzbekistan Flag", "🇺🇿", [], ["uz", "nation", "country", "banner"]],
  ["flag-va", "Vatican City Flag", "🇻🇦", [], ["va", "nation", "country", "banner"]],
  ["flag-vc", "St. Vincent & Grenadines Flag", "🇻🇨", [], ["vc", "st", "saint", "nation", "country", "banner"]],
  ["flag-ve", "Venezuela Flag", "🇻🇪", [], ["ve", "bolivarian", "republic", "nation", "country", "banner"]],
  ["flag-vg", "British Virgin Islands Flag", "🇻🇬", [], ["vg", "bvi", "nation", "country", "banner"]],
  ["flag-vi", "U.s. Virgin Islands Flag", "🇻🇮", [], ["vi", "u", "s", "us", "nation", "country", "banner"]],
  ["flag-vn", "Vietnam Flag", "🇻🇳", [], ["vn", "viet", "nam", "nation", "country", "banner"]],
  ["flag-vu", "Vanuatu Flag", "🇻🇺", [], ["vu", "nation", "country", "banner"]],
  ["flag-wf", "Wallis & Futuna Flag", "🇼🇫", [], ["wf", "nation", "country", "banner"]],
  ["flag-ws", "Samoa Flag", "🇼🇸", [], ["ws", "nation", "country", "banner"]],
  ["flag-xk", "Kosovo Flag", "🇽🇰", [], ["xk", "nation", "country", "banner"]],
  ["flag-ye", "Yemen Flag", "🇾🇪", [], ["ye", "nation", "country", "banner"]],
  ["flag-yt", "Mayotte Flag", "🇾🇹", [], ["yt", "nation", "country", "banner"]],
  ["flag-za", "South Africa Flag", "🇿🇦", [], ["za", "nation", "country", "banner"]],
  ["flag-zm", "Zambia Flag", "🇿🇲", [], ["zm", "nation", "country", "banner"]],
  ["flag-zw", "Zimbabwe Flag", "🇿🇼", [], ["zw", "nation", "country", "banner"]],
  ["flag-england", "England Flag", "🏴󠁧󠁢󠁥󠁮󠁧󠁿", [], ["english"]],
  ["flag-scotland", "Scotland Flag", "🏴󠁧󠁢󠁳󠁣󠁴󠁿", [], ["scottish"]],
  ["flag-wales", "Wales Flag", "🏴󠁧󠁢󠁷󠁬󠁳󠁿", [], ["welsh"]]
];
function $n(t) {
  return typeof t == "string" ? t.toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim() : "";
}
const bs = Object.freeze(_p.map(([t, e, n, a, o]) => Object.freeze({
  id: t,
  name: e,
  emoji: n,
  aliases: Object.freeze(a),
  keywords: Object.freeze(o)
}))), Ia = /* @__PURE__ */ new Map();
for (const t of bs)
  for (const e of [t.id, ...t.aliases])
    Ia.set(e.toLowerCase(), t), Ia.set(e.toLowerCase().replaceAll("-", "_"), t);
const Cp = ["smile", "joy", "heart", "+1", "tada", "rocket", "sparkles", "wave", "fire", "thinking_face", "eyes", "white_check_mark"], xp = Cp.map((t) => Ia.get(t)).filter(Boolean), Sp = bs.map((t, e) => ({
  entry: t,
  index: e,
  codes: [t.id, ...t.aliases].map($n),
  name: $n(t.name),
  keywords: t.keywords.map($n)
}));
function ys(t) {
  return typeof t != "string" ? null : Ia.get(t.toLowerCase()) || null;
}
function qr(t = "", e = 8) {
  const n = Number.isInteger(e) ? Math.max(0, Math.min(50, e)) : 8;
  if (!n || typeof t != "string" || t.length > 100) return [];
  const a = $n(t);
  if (!a) return xp.slice(0, n);
  const o = a.split(" "), r = [];
  for (const i of Sp) {
    let s;
    if (i.codes.includes(a)) s = 0;
    else if (i.codes.some((l) => l.startsWith(a))) s = 1;
    else if (i.name.startsWith(a)) s = 2;
    else if (o.every((l) => [...i.codes, i.name, ...i.keywords].some((u) => u.startsWith(l)))) s = 3;
    else if (o.every((l) => [...i.codes, i.name, ...i.keywords].some((u) => u.includes(l)))) s = 4;
    else continue;
    r.push({ ...i, rank: s });
  }
  return r.sort((i, s) => i.rank - s.rank || i.index - s.index), r.slice(0, n).map((i) => i.entry);
}
function Na(t) {
  var u;
  const e = t.selection;
  if (!(e instanceof we) || !e.empty) return null;
  const { $from: n } = e;
  if (!n.parent.isTextblock || n.parent.type.spec.code || (u = t.storedMarks) != null && u.some((d) => d.type.name === "code" || d.type.name === "link")) return null;
  const a = (d) => d.type.name === "hardBreak" ? `
` : "￼", o = n.parent.textBetween(0, n.parentOffset, `
`, a), r = /(?:^|[\s([{“‘"'])(:([A-Za-z0-9_+\-]{0,100})(:?)$)/.exec(o);
  if (!r || r[3] && !r[2]) return null;
  const i = n.parent.textBetween(n.parentOffset, n.parent.content.size, `
`, a);
  if (/^[A-Za-z0-9_+\-:]/.test(i)) return null;
  const s = e.from - r[1].length;
  let l = !1;
  return t.doc.nodesBetween(s, e.to, (d) => {
    d.isText && d.marks.some((h) => h.type.name === "code" || h.type.name === "link") && (l = !0);
  }), l ? null : { from: s, to: e.to, query: r[2], complete: r[3] === ":" };
}
function ws(t, e) {
  return ({ editor: n, state: a, tr: o, dispatch: r }) => {
    if (!n.isEditable || !t) return !1;
    const i = ys(e), s = Na(a);
    if (!i || !s || ["from", "to", "query", "complete"].some((l) => s[l] !== t[l])) return !1;
    if (r) {
      const l = a.storedMarks || a.selection.$from.marks();
      o.replaceWith(s.from, s.to, a.schema.text(i.emoji, l));
      const u = s.from + i.emoji.length;
      o.setSelection(we.create(o.doc, u)).ensureMarks(l), r(Oe(o).scrollIntoView());
    }
    return !0;
  };
}
function Mp(t, e, n, a) {
  if (a !== ":" || !t.isEditable || t.view.composing) return !1;
  const o = t.state;
  if (!(o.selection instanceof we) || !o.selection.empty || o.selection.from !== e || o.selection.to !== n) return !1;
  const r = o.tr.insertText(a, e, n), i = Na({ doc: r.doc, selection: r.selection, storedMarks: r.storedMarks }), s = i != null && i.complete ? ys(i.query) : null;
  return s ? (t.view.dispatch(r), t.commands.command(ws(i, s.id)), !0) : !1;
}
var Ap = J('<p role="status">More than 5,000 matches. Use a longer search before replacing.</p>'), Tp = J('<section class="search-panel" aria-label="Find and replace"><div class="search-panel-heading"><strong>Find in page content</strong><button type="button" aria-label="Close find and replace">×</button></div> <div class="search-fields"><label>Find<input type="search" maxlength="200" placeholder="Search this page"/></label> <div class="search-navigation"><span role="status"> </span><button type="button" aria-label="Previous match">↑</button><button type="button" aria-label="Next match">↓</button></div> <label>Replace with<input maxlength="1000" placeholder="Replacement text"/></label> <div class="search-replace-actions"><button type="button">Replace</button><button type="button">Replace all</button></div></div> <div class="search-options"><label><input type="checkbox"/> Match case</label><label><input type="checkbox"/> Whole words</label><small>Enter: next · Shift+Enter: previous · Esc: close</small></div> <!></section>');
function Lp(t, e) {
  gt(e, !0);
  let n = Q(""), a = Q(""), o = Q(!1), r = Q(!1), i = Q({ matches: [], index: 0, limited: !1 }), s;
  function l() {
    e.editor.commands.command(eo(
      {
        query: c(n),
        caseSensitive: c(o),
        wholeWord: c(r),
        index: 0
      },
      !0
    ));
  }
  function u(I) {
    e.editor.commands.command(eo({ index: c(i).index + I }, !0));
  }
  function d(I) {
    e.locked || e.editor.commands.command(Fh(c(a), I));
  }
  en(() => {
    const I = e.editor.state.selection, ge = e.editor.state.doc.textBetween(I.from, I.to, " ");
    ge.length <= 200 && k(n, ge, !0);
    const We = () => {
      k(i, Wt.getState(e.editor.state));
    };
    return e.editor.on("transaction", We), l(), s.focus(), () => {
      e.editor.off("transaction", We), e.editor.isDestroyed || e.editor.commands.command(eo({ query: "" }));
    };
  });
  var h = Tp(), p = H(h), m = v(H(p)), f = v(p, 2), g = H(f), b = v(H(g));
  rt(b, (I) => s = I, () => s);
  var w = v(g, 2), y = H(w), B = ee(y, !0), _ = v(y), L = v(_), te = v(w, 2), X = v(H(te)), j = v(te, 2), A = H(j), O = v(A), C = v(f, 2), ie = H(C), T = H(ie), R = v(ie), z = H(R), W = v(C, 2);
  {
    var oe = (I) => {
      var ge = Ap();
      D(I, ge);
    };
    ye(W, (I) => {
      c(i).limited && I(oe);
    });
  }
  ae(() => {
    $(B, c(i).matches.length ? c(i).index + 1 + " of " + c(i).matches.length : c(n) ? "No matches" : "Start typing"), _.disabled = !c(i).matches.length, L.disabled = !c(i).matches.length, X.disabled = e.locked, A.disabled = e.locked || !c(i).matches.length || c(i).limited, O.disabled = e.locked || !c(i).matches.length || c(i).limited;
  }), M("click", m, function(...I) {
    var ge;
    (ge = e.onclose) == null || ge.apply(this, I);
  }), M("input", b, (I) => {
    k(n, I.currentTarget.value, !0), l();
  }), M("keydown", b, (I) => {
    I.key === "Enter" && (I.preventDefault(), u(I.shiftKey ? -1 : 1)), I.key === "Escape" && e.onclose();
  }), ln(b, () => c(n), (I) => k(n, I)), M("click", _, () => u(-1)), M("click", L, () => u(1)), ln(X, () => c(a), (I) => k(a, I)), M("click", A, () => d(!1)), M("click", O, () => d(!0)), M("change", T, (I) => {
    k(o, I.currentTarget.checked, !0), l();
  }), ao(T, () => c(o), (I) => k(o, I)), M("change", z, (I) => {
    k(r, I.currentTarget.checked, !0), l();
  }), ao(z, () => c(r), (I) => k(r, I)), D(t, h), bt();
}
_t(["click", "input", "keydown", "change"]);
var Ep = J('<div class="selection-tools" role="toolbar" aria-label="Selected text formatting"><!></div>'), Fp = J('<p class="error" role="alert"> </p>'), Bp = J('<div class="link-popover" role="dialog" aria-label="Edit link" tabindex="-1"><form><label>Link address</label><input type="text" inputmode="url" autocapitalize="off" spellcheck="false" placeholder="https://example.com"/><!><div><button class="button button-small" type="submit">Apply link</button><button type="button" class="button button-secondary button-small">Remove</button><button class="text-link" type="button">Cancel</button></div></form></div>'), Rp = J('<div class="rich-text-editor"><section class="writing-sheet" aria-label="Document editor"><div class="editor-toolbars"><!> <!></div> <div class="writing-surface"><!> <div class="tiptap-host"><div></div><!></div></div> <!></section> <!> <!> <!> <!></div>');
function fm(t, e) {
  const n = Bn();
  gt(e, !0);
  let a = fe(e, "editable", 7, !0), o = fe(e, "ariaLabel", 3, "Rich text content"), r = fe(e, "resolveGallery", 3, null), i = fe(e, "customBlocks", 19, () => []), s = fe(e, "onChange", 3, () => {
  }), l = fe(e, "onReady", 3, () => {
  }), u = fe(e, "onRequestImage", 3, null), d = fe(e, "onRequestMedia", 3, null), h = fe(e, "onRequestPatterns", 3, null), p = fe(e, "onSavePattern", 3, null);
  const m = vt(() => e.initialDocument), f = vt(() => i()), g = n + "-emoji", b = n + "-link", w = ue(() => !a());
  let y = Q(null), B = Q(0), _ = Q(null), L = Q(0), te = !1, X = Q(null), j = Q(0), A = null;
  const O = ue(() => c(X) ? qr(c(X).query) : []);
  let C = Q(null), ie = Q(!1), T = null, R = Q(null), z = Q(""), W = Q(""), oe = Q(!1), I, ge;
  bn(() => {
    const E = c(y), se = a();
    E && vt(() => {
      E.setEditable(se, !1), tr(B), se || (k(_, null), k(X, null), k(C, null), k(ie, !1));
    });
  }), bn(() => {
    c(ie) && c(R) && c(R).focus();
  }), bn(() => {
    var se;
    const E = (se = c(y)) == null ? void 0 : se.view.dom;
    E && (E.setAttribute("aria-autocomplete", "list"), c(X) && !c(w) ? (E.setAttribute("aria-controls", g + "-list"), c(O)[c(j)] ? E.setAttribute("aria-activedescendant", g + "-option-" + c(j)) : E.removeAttribute("aria-activedescendant")) : (E.removeAttribute("aria-controls"), E.removeAttribute("aria-activedescendant")));
  });
  function We(E) {
    a(!!E);
  }
  function nt() {
    s()(Nh(c(y)), Dh(c(y)));
  }
  function it(E, se = "") {
    return cs(E, se, c(y)).filter((ne) => (u() || d() || !["image", "imageDetails"].includes(ne.external)) && (d() || ![
      "file",
      "fileDetails",
      "video",
      "videoDetails",
      "gallery",
      "galleryDetails"
    ].includes(ne.external)) && (h() || ne.external !== "patterns"));
  }
  function Ye() {
    var me, Ie, Ue;
    if (!c(y)) return;
    const { from: E, to: se, empty: ne, $from: ce } = c(y).state.selection;
    if (!ne && c(y).state.selection instanceof we && c(y).isFocused) {
      const Fe = c(y).view.coordsAtPos(E), st = c(y).view.coordsAtPos(se);
      k(C, {
        x: Math.max(16, Math.min(window.innerWidth - 340, (Fe.left + st.left) / 2 - 165)),
        y: Math.max(10, Fe.top - 52)
      });
    } else k(C, null);
    if ((me = c(_)) != null && me.manual) {
      k(X, null);
      return;
    }
    const F = c(y).isFocused && c(y).isEditable && !c(w) && !c(y).view.composing ? Na(c(y).state) : null;
    if (!F)
      k(X, null), A = null;
    else if (A !== F.from) {
      const Fe = c(y).view.coordsAtPos(E), st = ((Ie = c(X)) == null ? void 0 : Ie.from) === F.from && ((Ue = c(X)) == null ? void 0 : Ue.query) === F.query;
      k(
        j,
        st ? Math.min(c(j), Math.max(0, qr(F.query).length - 1)) : 0,
        !0
      ), k(X, {
        ...F,
        x: Math.max(8, Math.min(window.innerWidth - 348, Fe.left)),
        y: Math.max(8, Math.min(window.innerHeight - 380, Fe.bottom + 8))
      }), k(C, null), k(_, null);
      return;
    } else k(X, null);
    const U = ce.parent.isTextblock ? ce.parent.textBetween(0, ce.parentOffset, `
`) : "", re = /(?:^|\s)\/([^/\n]*)$/u.exec(U);
    if (re && !te && ne && !c(y).isActive("codeBlock")) {
      const Fe = c(y).view.coordsAtPos(E), st = { from: E - re[1].length - 1, to: E };
      k(_, {
        query: re[1],
        ...st,
        context: zt(c(y).state, st),
        surface: "slash",
        manual: !1,
        x: Math.max(8, Math.min(window.innerWidth - 368, Fe.left)),
        y: Math.max(8, Math.min(window.innerHeight - 430, Fe.bottom + 8))
      }), k(L, Math.min(c(L), Math.max(0, it("slash", re[1]).length - 1)), !0);
    } else
      k(_, null), re || (te = !1);
  }
  function Te(E = !0) {
    E && c(X) && (A = c(X).from), k(X, null), k(j, 0);
  }
  function Qe(E) {
    if (!c(y) || c(w) || !c(X)) return;
    const se = c(X);
    Te(!1), c(y).commands.command(ws(se, E)) && c(y).commands.focus();
  }
  function ht(E = !0) {
    var se;
    k(_, null), te = !0, E && ((se = c(y)) == null || se.commands.focus());
  }
  function pt(E = null, se = "slash") {
    var F, U;
    if (!c(y) || c(w)) return;
    Te();
    const ne = ((F = E == null ? void 0 : E.currentTarget) == null ? void 0 : F.getBoundingClientRect()) || c(y).view.coordsAtPos(c(y).state.selection.from), ce = ((U = c(_)) == null ? void 0 : U.context) || zt(c(y).state);
    k(_, {
      query: "",
      manual: !0,
      surface: se,
      context: ce,
      x: Math.max(8, Math.min(window.innerWidth - 368, ne.left)),
      y: Math.max(8, Math.min(window.innerHeight - 430, ne.bottom + 8))
    }), k(L, 0), k(C, null);
  }
  function Ct(E, se = null) {
    var F, U;
    if (!c(y) || c(w)) return;
    Te();
    const ne = Ke(E, c(y)), ce = se || ((F = c(_)) == null ? void 0 : F.context) || zt(c(y).state);
    if (!(!Ze(c(y), E, ce) || ["image", "imageDetails"].includes(ne.external) && !u() && !d() || [
      "file",
      "fileDetails",
      "video",
      "videoDetails",
      "gallery",
      "galleryDetails"
    ].includes(ne.external) && !d()))
      if (k(_, null), k(L, 0), te = !0, k(C, null), ne.external === "link") {
        T = ce;
        const me = ce.bookmark.resolve(c(y).state.doc).$from.marks().find((Ie) => Ie.type.name === "link");
        k(z, (me == null ? void 0 : me.attrs.href) || "", !0), k(W, ""), k(ie, !0);
      } else if ([
        "image",
        "imageDetails",
        "file",
        "fileDetails",
        "video",
        "videoDetails",
        "gallery",
        "galleryDetails"
      ].includes(ne.external)) {
        const re = ne.external.replace("Details", ""), me = ce.bookmark.resolve(c(y).state.doc);
        q(re, {
          editor: c(y),
          index: ne.external.endsWith("Details") ? me.$from.index(0) : null,
          ...ne.external.endsWith("Details") ? {
            position: el({ ...c(y).state, selection: me }, re)
          } : {},
          range: ne.external.endsWith("Details") ? null : ce.range || { from: me.to, to: me.to }
        });
      } else ne.external === "patterns" ? (U = h()) == null || U({ editor: c(y), context: ce }) : ne.external === "find" ? k(oe, !c(oe)) : Pt(c(y), E, ce);
  }
  function q(E, se) {
    const ne = E === "image" && u() ? u() : d();
    ne == null || ne({ ...se, kind: E });
  }
  function Y(E) {
    pt(E);
  }
  function be(E) {
    if (E.preventDefault(), !Co(c(z))) {
      k(W, "Use https://, http://, mailto:, /path, or #section.");
      return;
    }
    Pt(c(y), "link", T, { href: c(z) }) && (k(ie, !1), T = null);
  }
  en(() => {
    k(y, Ih({
      mediaDetailsKinds: [
        ...u() || d() ? ["image"] : [],
        ...d() ? ["file", "video", "gallery"] : []
      ],
      element: I,
      document: m,
      editable: a(),
      isImageSource: e.isImageSource,
      isFileSource: e.isFileSource,
      resolveGallery: r(),
      customBlocks: f,
      editorProps: {
        attributes: {
          class: "tiptap writing-document",
          role: "textbox",
          "aria-label": o(),
          "aria-multiline": "true",
          spellcheck: "true"
        },
        handleScrollToSelection: (F) => {
          if (!c(oe)) return !1;
          const U = F.coordsAtPos(F.state.selection.from), re = ge.querySelector(".editor-toolbars").getBoundingClientRect(), me = Math.max(16, re.bottom + 16);
          return U.top < me ? window.scrollBy(0, U.top - me) : U.bottom > window.innerHeight - 30 && window.scrollBy(0, U.bottom - window.innerHeight + 30), !0;
        },
        handlePaste: (F, U) => {
          var Ie, Ue;
          const re = F.state.selection;
          if (!d() || c(w) || !re.empty || !["doc", "section", "column"].includes((Ie = re.$from.node(re.$from.depth - 1)) == null ? void 0 : Ie.type.name) || re.$from.parent.type.name !== "paragraph" || re.$from.parent.content.size !== 0) return !1;
          const me = $s(((Ue = U.clipboardData) == null ? void 0 : Ue.getData("text/plain")) || "");
          return me ? (q("video", {
            editor: c(y),
            index: null,
            range: { from: re.from, to: re.to },
            sourceUrl: me.sourceUrl
          }), !0) : !1;
        },
        handleDoubleClickOn: (F, U, re, me, Ie, Ue) => {
          if (!Ue || c(w) || !["image", "file", "video", "gallery"].includes(re.type.name)) return !1;
          const Fe = re.type.name;
          return (Fe === "image" ? !u() && !d() : !d()) ? !1 : (q(Fe, {
            editor: c(y),
            index: F.state.doc.resolve(me).index(0),
            position: me,
            range: null
          }), !0);
        },
        handleTextInput: (F, U, re, me) => {
          var Ue;
          if (!c(y) || c(w) || F.composing || (Ue = c(_)) != null && Ue.manual) return !1;
          const Ie = Na(c(y).state);
          return Ie && A === Ie.from ? !1 : Mp(c(y), U, re, me);
        },
        handleKeyDown: (F, U) => {
          if (U.isComposing || U.keyCode === 229) return !1;
          if (c(X) && !c(w)) {
            if (U.key === "Escape")
              return Te(), !0;
            if (!U.shiftKey && !U.ctrlKey && !U.metaKey && !U.altKey && (U.key === "ArrowDown" || U.key === "ArrowUp"))
              return c(O).length ? (k(j, (c(j) + (U.key === "ArrowDown" ? 1 : -1) + c(O).length) % c(O).length), !0) : !1;
            if (!U.shiftKey && !U.ctrlKey && !U.metaKey && !U.altKey && (U.key === "Enter" || U.key === "Tab") && c(O)[c(j)])
              return Qe(c(O)[c(j)].id), !0;
          }
          if (!c(_)) return !1;
          const re = it(c(_).surface || "slash", c(_).query);
          if (U.key === "Escape")
            return ht(!1), !0;
          if (U.key === "ArrowDown" || U.key === "ArrowUp") {
            const me = U.key === "ArrowDown" ? 1 : -1;
            for (let Ie = 0; Ie < re.length && (k(L, (c(L) + me + re.length) % re.length), !Ze(c(y), re[c(L)].id, c(_).context)); Ie++)
              ;
            return !0;
          }
          return U.key === "Enter" && re.length ? (Ct(re[c(L)].id), !0) : !1;
        }
      },
      onUpdate: () => {
        nt(), Ye();
      },
      onSelectionUpdate: Ye,
      onFocus: Ye,
      onTransaction: ({ transaction: F }) => {
        var U;
        tr(B), (U = c(_)) != null && U.context && k(_, {
          ...c(_),
          context: Or(c(_).context, F)
        }), T && (T = Or(T, F));
      },
      onBlur: ({ event: F }) => {
        F.relatedTarget instanceof Element && F.relatedTarget.closest(".selection-tools") || k(C, null), Te(!1);
      }
    }));
    const E = ({ kind: F, position: U }) => {
      c(w) || !Number.isInteger(U) || q(F, {
        editor: c(y),
        index: c(y).state.doc.resolve(U).index(0),
        position: U,
        range: null
      });
    };
    c(y).on("mediaDetailsRequested", E), nt(), l()(c(y));
    const se = (F) => {
      var U;
      F.target instanceof Element && F.target.closest(".action-picker, .emoji-picker") || (c(y).isFocused ? Ye() : (k(C, null), k(X, null), (U = c(_)) != null && U.manual || k(_, null)));
    };
    window.addEventListener("scroll", se, !0), window.addEventListener("resize", se);
    const ne = (F) => {
      var U;
      c(X) && F.target instanceof Element && !F.target.closest(".emoji-picker") && !c(y).view.dom.contains(F.target) && Te(), (U = c(_)) != null && U.manual && F.target instanceof Element && !F.target.closest(".action-picker, .selection-tools, .writing-toolbar, .block-gutter") && ht(!1);
    };
    window.addEventListener("pointerdown", ne);
    const ce = (F) => {
      if (!(F.isComposing || F.keyCode === 229) && ((F.ctrlKey || F.metaKey) && F.key === "/" && F.target instanceof Element && ge.contains(F.target) && (F.preventDefault(), pt()), (F.ctrlKey || F.metaKey) && F.key.toLowerCase() === "f" && F.target instanceof Element && ge.contains(F.target) && (F.preventDefault(), k(oe, !0)), F.key === "Escape")) {
        const U = c(oe) || c(ie);
        k(oe, !1), Te(), k(ie, !1), T = null, k(_, null), U && (F.preventDefault(), c(y).commands.focus());
      }
    };
    return ge.addEventListener("keydown", ce), () => {
      window.removeEventListener("scroll", se, !0), window.removeEventListener("resize", se), ge.removeEventListener("keydown", ce), window.removeEventListener("pointerdown", ne), c(y).off("mediaDetailsRequested", E), c(y).destroy();
    };
  });
  var Ce = { setEditable: We }, ze = Rp(), qe = H(ze), Pe = H(qe), Se = H(Pe);
  {
    let E = ue(() => !!(u() || d())), se = ue(() => !!d()), ne = ue(() => !!h());
    up(Se, {
      get editor() {
        return c(y);
      },
      get transaction() {
        return c(B);
      },
      get locked() {
        return c(w);
      },
      get findOpen() {
        return c(oe);
      },
      get imageEnabled() {
        return c(E);
      },
      get mediaEnabled() {
        return c(se);
      },
      get patternsEnabled() {
        return c(ne);
      },
      onaction: (ce) => Ct(ce, zt(c(y).state)),
      oninsert: Y,
      ontools: (ce) => pt(ce, "toolbar"),
      onsymbols: (ce) => pt(ce, "symbols"),
      children: (ce, F) => {
        var U = To(), re = ot(U);
        Vn(re, () => e.toolbarActions ?? sn), D(ce, U);
      },
      $$slots: { default: !0 }
    });
  }
  var P = v(Se, 2);
  {
    var K = (E) => {
      Lp(E, {
        get editor() {
          return c(y);
        },
        get locked() {
          return c(w);
        },
        onclose: () => {
          k(oe, !1), c(y).commands.focus();
        }
      });
    };
    ye(P, (E) => {
      c(oe) && c(y) && E(K);
    });
  }
  var N = v(Pe, 2), pe = H(N);
  Vn(pe, () => e.header ?? sn);
  var he = v(pe, 2), ke = H(he);
  rt(ke, (E) => I = E, () => I);
  var He = v(ke);
  {
    var mt = (E) => {
      {
        let se = ue(() => p() ? (F) => p()({
          editor: c(y),
          document: {
            version: 1,
            type: "doc",
            content: [c(y).state.doc.child(F).toJSON()]
          }
        }) : null), ne = ue(() => u() || d() ? (F) => q("image", { editor: c(y), index: F, range: null }) : null), ce = ue(() => d() ? (F, U) => q(F, { editor: c(y), index: U, range: null }) : null);
        Qh(E, {
          get editor() {
            return c(y);
          },
          get locked() {
            return c(w);
          },
          onblocks: Y,
          get onpattern() {
            return c(se);
          },
          get onimage() {
            return c(ne);
          },
          get onmedia() {
            return c(ce);
          }
        });
      }
    };
    ye(He, (E) => {
      c(y) && E(mt);
    });
  }
  var le = v(N, 2);
  Vn(le, () => e.footer ?? sn);
  var S = v(qe, 2);
  {
    var G = (E) => {
      {
        let se = ue(() => !!(u() || d())), ne = ue(() => !!d()), ce = ue(() => !!h());
        bp(E, {
          get editor() {
            return c(y);
          },
          get transaction() {
            return c(B);
          },
          get locked() {
            return c(w);
          },
          get picker() {
            return c(_);
          },
          get index() {
            return c(L);
          },
          get imageEnabled() {
            return c(se);
          },
          get mediaEnabled() {
            return c(ne);
          },
          get patternsEnabled() {
            return c(ce);
          },
          onquery: (F) => {
            k(_, { ...c(_), query: F }), k(L, 0);
          },
          onindex: (F) => {
            k(L, F, !0);
          },
          onchoose: (F) => Ct(F),
          onclose: ht
        });
      }
    };
    ye(S, (E) => {
      c(_) && c(y) && E(G);
    });
  }
  var V = v(S, 2);
  {
    var Le = (E) => {
      vp(E, {
        get id() {
          return g;
        },
        get picker() {
          return c(X);
        },
        get options() {
          return c(O);
        },
        get index() {
          return c(j);
        },
        onindex: (se) => {
          k(j, se, !0);
        },
        onchoose: Qe,
        onclose: () => Te()
      });
    };
    ye(V, (E) => {
      c(X) && c(y) && !c(w) && E(Le);
    });
  }
  var _e = v(V, 2);
  {
    var Ve = (E) => {
      var se = Ep();
      let ne;
      var ce = H(se);
      gs(ce, {
        get editor() {
          return c(y);
        },
        get transaction() {
          return c(B);
        },
        get locked() {
          return c(w);
        },
        onaction: (F) => Ct(F, zt(c(y).state))
      }), ae(() => ne = kt(se, "", ne, {
        left: `${c(C).x ?? ""}px`,
        top: `${c(C).y ?? ""}px`
      })), D(E, se);
    };
    ye(_e, (E) => {
      c(C) && c(y) && !c(w) && !c(_) && !c(X) && E(Ve);
    });
  }
  var Me = v(_e, 2);
  {
    var Re = (E) => {
      var se = Bp(), ne = H(se), ce = H(ne), F = v(ce);
      rt(F, (Fe) => k(R, Fe), () => c(R));
      var U = v(F);
      {
        var re = (Fe) => {
          var st = Fp(), at = ee(st, !0);
          ae(() => $(at, c(W))), D(Fe, st);
        };
        ye(U, (Fe) => {
          c(W) && Fe(re);
        });
      }
      var me = v(U), Ie = v(H(me)), Ue = v(Ie);
      ae(() => {
        Z(ce, "for", b), Z(F, "id", b);
      }), $e("submit", ne, be), ln(F, () => c(z), (Fe) => k(z, Fe)), M("click", Ie, () => {
        Pt(c(y), "unlink", T), k(ie, !1), T = null;
      }), M("click", Ue, () => {
        k(ie, !1), T = null, c(y).commands.focus();
      }), D(E, se);
    };
    ye(Me, (E) => {
      c(ie) && E(Re);
    });
  }
  return rt(ze, (E) => ge = E, () => ge), D(t, ze), bt(Ce);
}
_t(["click"]);
function Pp(t) {
  const { from: e, to: n, $from: a } = t.selection, o = [];
  return t.doc.forEach((r, i, s) => {
    (e === n ? s === a.index(0) : i < n && i + r.nodeSize > e) && o.push(r.toJSON());
  }), { version: 1, type: "doc", content: o };
}
function Hp(t, e, n = null, a = () => !0) {
  var o, r;
  if (!(t != null && t.isEditable) || (e == null ? void 0 : e.version) !== 1 || e.type !== "doc" || !Array.isArray(e.content) || !e.content.length) return !1;
  try {
    const i = e.content.map((h) => t.schema.nodeFromJSON(h)), s = t.state.tr;
    n && (s.setSelection(n.bookmark.resolve(s.doc)), ((o = n.range) == null ? void 0 : o.to) > ((r = n.range) == null ? void 0 : r.from) && s.delete(n.range.from, n.range.to));
    const l = i.some((h) => h.type.name === "section") ? ["doc"] : i.some((h) => h.type.name === "columns") ? ["doc", "section"] : ["doc", "section", "column"];
    if (!Sn(s, i, { containers: l, selectInside: !0 }) || !a({ ...s.doc.toJSON(), version: 1 })) return !1;
    Oe(s);
    const u = t.state.doc;
    t.view.dispatch(s.scrollIntoView());
    const d = !t.state.doc.eq(u);
    return d && t.commands.focus(), d;
  } catch {
    return !1;
  }
}
function Ua(t, e = 25e4) {
  try {
    let r = function(i, s) {
      return s > 12 || ++a > 3e3 || i.type === "dynamicBlock" && ++o > 10 ? !1 : (i.content || []).every((l) => r(l, s + 1));
    };
    const n = JSON.stringify(t).replace(/[\/\u0080-\uffff]/g, (i) => i === "/" ? "\\/" : "\\u" + i.charCodeAt(0).toString(16).padStart(4, "0"));
    if (new TextEncoder().encode(n).length > e) return !1;
    let a = 0, o = 0;
    return r(t, 0);
  } catch {
    return !1;
  }
}
function gm(t) {
  function e(n) {
    return n.type === "dynamicBlock" || (n.content || []).some(e);
  }
  return Ua(t, 25e3) && !e(t);
}
var Ip = J('<li class="svelte-7w0q8n"> </li>'), Np = J('<p class="microcopy svelte-7w0q8n"> </p>'), Dp = J('<section class="pattern-preview svelte-7w0q8n"><h3 class="svelte-7w0q8n"> </h3> <ul class="svelte-7w0q8n"></ul> <!></section>'), Op = J('<p class="form-alert" role="alert"> </p>'), zp = J('<form class="pattern-save-form"><p> </p> <label for="pattern-name">Pattern name</label><input id="pattern-name" maxlength="120" required="" placeholder="For example, Newsletter invitation"/> <div class="dialog-actions"><button class="button" type="submit"> </button> <button class="button button-secondary" type="button">Replace a saved pattern</button> <button class="button button-secondary" type="button">Cancel</button></div></form>'), Wp = J('<p role="status"><strong> </strong> is ready to insert using the updated blocks.</p> <button class="button" type="button">Done</button>', 1), qp = J('<button class="button" type="button">Review latest version</button>'), jp = J('<button class="button" type="submit"> </button>'), Up = J('<button class="button button-secondary" type="button">Save as a new pattern</button>'), Gp = J('<form class="pattern-save-form"><p>Replace <strong> </strong> with the selected blocks. Future insertions use the updated pattern. Copies already inserted into pages or posts keep their content.</p> <div class="pattern-comparison svelte-7w0q8n"><!> <!></div> <div class="dialog-actions"><!> <button class="button button-secondary" type="button">Choose another pattern</button> <!></div></form>'), Kp = J('<p role="status">Loading patterns…</p>'), Vp = J('<button class="pattern-choice" type="button"><span class="pattern-glyph" aria-hidden="true">▣</span><span><strong> </strong><small> </small></span><span aria-hidden="true"> </span></button>'), Jp = J('<p class="empty-state"> </p>'), Xp = J('<div class="pattern-library-tools"><label class="sr-only" for="pattern-search">Search patterns</label><input id="pattern-search" type="search" maxlength="100" placeholder="Find a pattern…"/> <button class="button button-secondary button-small" type="button"> </button></div> <p class="microcopy"> </p> <div class="pattern-results"><!></div> <div class="pattern-library-footer"><a target="_blank" rel="noopener noreferrer">Manage patterns ↗</a><div><button type="button">Previous</button><span> </span><button type="button">Next</button></div></div>', 1), Yp = J('<dialog class="pattern-dialog"><div class="dialog-heading"><div><p class="eyebrow">Reusable blocks</p><h2 tabindex="-1"> </h2></div><button class="icon-button" type="button" aria-label="Close patterns">×</button></div> <!> <!></dialog>');
function bm(t, e) {
  gt(e, !0);
  const n = (P, K = sn, N = sn) => {
    var pe = Dp(), he = H(pe), ke = ee(he, !0), He = v(he, 2);
    Ge(He, 21, () => N().slice(0, it), et, (S, G) => {
      var V = Ip(), Le = ee(V, !0);
      ae((_e) => $(Le, _e), [() => Ye(c(G))]), D(S, V);
    });
    var mt = v(He, 2);
    {
      var le = (S) => {
        var G = Np(), V = ee(G);
        ae(() => $(V, `And ${N().length - it} more ${N().length - it === 1 ? "block" : "blocks"}`)), D(S, G);
      };
      ye(mt, (S) => {
        N().length > it && S(le);
      });
    }
    ae(() => $(ke, K())), D(P, pe);
  };
  let a = fe(e, "validateDocument", 3, Ua), o, r;
  const i = vt(() => e.request);
  let s = Q(on(i.mode || "insert")), l = Q(""), u = Q(""), d = Q(0), h = Q(0), p = Q([]), m = Q(!1), f = Q(!1), g = Q(!1), b = Q(""), w = Q(null), y = Q(null), B = ue(() => ({
    insert: "Your pattern library",
    save: "Save a pattern",
    replace: c(w) ? "Review replacement" : "Choose a pattern to replace",
    done: "Pattern replaced"
  })[c(s)]);
  const _ = vt(() => i.document || Pp(e.editor.state)), L = 20;
  let te = 0, X, j = !1;
  const A = /* @__PURE__ */ new Set();
  function O() {
    j = !1, ++te, clearTimeout(X);
    for (const P of A) P.abort();
    A.clear();
  }
  function C() {
    c(g) || (O(), o.close());
  }
  function ie() {
    O(), e.onclose();
  }
  async function T(P, K = {}) {
    const N = new AbortController();
    A.add(N);
    const pe = K.method === "PUT" ? setTimeout(() => N.abort(), 15e3) : void 0;
    try {
      const he = await fetch(P, {
        credentials: "same-origin",
        ...K,
        signal: N.signal,
        headers: { Accept: "application/json", ...K.headers }
      }), ke = await he.json().catch(() => ({}));
      if (!he.ok || he.redirected)
        throw Object.assign(new Error(ke.message || ke.detail || "Could not load patterns. Check your session and try again."), { status: he.status });
      return ke;
    } finally {
      clearTimeout(pe), A.delete(N);
    }
  }
  async function R(P = 0) {
    if (!j) return;
    const K = ++te;
    k(d, P, !0), k(m, !0), k(b, "");
    try {
      const N = new URL(e.config.patternsUrl, window.location.origin);
      N.searchParams.set("search", c(u)), N.searchParams.set("offset", String(P)), N.searchParams.set("limit", String(L));
      const pe = await T(N);
      if (!j || K !== te) return;
      k(p, pe.items), k(h, pe.total, !0);
    } catch (N) {
      j && K === te && k(b, N.message, !0);
    } finally {
      j && K === te && k(m, !1);
    }
  }
  function z(P) {
    k(u, P, !0), clearTimeout(X), ++te, X = setTimeout(() => R(), 250);
  }
  async function W() {
    await ea(), j && (r == null || r.focus());
  }
  function oe(P) {
    ++te, clearTimeout(X);
    const K = c(s) === P;
    k(s, P, !0), k(b, ""), k(m, !1), k(w, null), k(y, null), P === "replace" && (K || k(u, ""), R(K ? c(d) : 0)), W();
  }
  async function I(P) {
    var K;
    if (!(!j || c(f))) {
      k(f, !0), k(b, "");
      try {
        const N = await T(e.config.patternsUrl + "/" + P);
        if (!j) return;
        if (N.id !== P || typeof N.name != "string" || !Number.isInteger(N.version) || N.version < 1 || !Array.isArray((K = N.document) == null ? void 0 : K.content))
          throw new Error("Could not read this pattern. Check the library and try again.");
        k(w, N), k(y, null), await W();
      } catch (N) {
        j && (N.status === 404 ? (k(y, "removed"), c(w) || await R(c(p).length > 1 ? c(d) : Math.max(0, c(d) - L)), j && k(b, "This pattern was removed. Choose another pattern or create a new one.")) : k(b, N.message, !0));
      } finally {
        j && k(f, !1);
      }
    }
  }
  async function ge(P) {
    if (!(!j || c(f))) {
      k(f, !0), k(b, "");
      try {
        const K = await T(e.config.patternsUrl + "/" + P);
        if (!j) return;
        let N = !1;
        if (!Hp(e.editor, K.document, i.context, (he) => (N = !a()(he), !N))) throw new Error(N ? "This pattern would make the document too large or complex to save. Try a smaller pattern or remove some existing blocks." : "This pattern cannot be inserted here. Check the document block limits and try another position.");
        C();
      } catch (K) {
        j && k(b, K.message, !0);
      } finally {
        j && k(f, !1);
      }
    }
  }
  async function We(P) {
    P.preventDefault();
    const K = c(s) === "replace";
    if (!(!j || c(f) || K && (!c(w) || c(y)))) {
      k(f, !0), k(b, ""), k(g, K);
      try {
        if (await T(
          K ? e.config.patternsUrl + "/" + c(w).id : e.config.patternsUrl,
          {
            method: K ? "PUT" : "POST",
            headers: {
              "Content-Type": "application/json",
              "X-CSRF-Token": e.config.csrf
            },
            body: JSON.stringify({
              name: K ? c(w).name : c(l),
              version: K ? c(w).version : 0,
              document: _
            })
          }
        ), !j) return;
        K ? (k(s, "done"), await W()) : C();
      } catch (N) {
        j && K && (N.status === 409 || N.status === void 0 || N.status >= 500) ? (k(y, "recheck"), k(
          b,
          N.status === 409 ? "This pattern changed since you opened it. Review the latest version before replacing it." : "The replacement could not be confirmed. Review the latest version before trying again.",
          !0
        )) : j && K && N.status === 404 ? (k(y, "removed"), k(b, "This pattern was removed. Choose another pattern or create a new one.")) : j && k(b, N.message, !0);
      } finally {
        j && (k(f, !1), k(g, !1));
      }
    }
  }
  function nt(P) {
    if (P.type === "text") return P.text ?? "";
    if (P.type === "hardBreak") return " ";
    if (Array.isArray(P.content) && P.content.length) return P.content.map(nt).join(P.type === "paragraph" || P.type === "heading" ? "" : " ");
    const { alt: K, caption: N, title: pe } = P.attrs ?? {};
    return [K, N, pe].find((he) => typeof he == "string" && he.trim()) ?? "";
  }
  const it = 4;
  function Ye(P) {
    const K = nt(P).replace(/\s+/g, " ").trim();
    if (K.length > 160) return K.slice(0, 157) + "…";
    const N = P.type.replace(/([a-z])([A-Z])/g, "$1 $2");
    return K || N.charAt(0).toUpperCase() + N.slice(1);
  }
  en(() => (j = !0, o.showModal(), c(s) === "insert" && R(), O));
  var Te = Yp(), Qe = H(Te), ht = H(Qe), pt = v(H(ht)), Ct = ee(pt, !0);
  rt(pt, (P) => r = P, () => r);
  var q = v(ht), Y = v(Qe, 2);
  {
    var be = (P) => {
      var K = Op(), N = ee(K, !0);
      ae(() => $(N, c(b))), D(P, K);
    };
    ye(Y, (P) => {
      c(b) && P(be);
    });
  }
  var Ce = v(Y, 2);
  {
    var ze = (P) => {
      var K = zp(), N = H(K), pe = ee(N), he = v(N, 3), ke = v(he, 2), He = H(ke), mt = ee(He, !0), le = v(He, 2), S = v(le, 2);
      ae(
        (G) => {
          $(pe, `Save ${_.content.length ?? ""} ${_.content.length === 1 ? "block" : "blocks"} for everyone editing this site. Inserting a pattern makes an independent copy.`), he.disabled = c(f), He.disabled = G, $(mt, c(f) ? "Saving…" : "Save pattern"), le.disabled = c(f);
        },
        [() => c(f) || !c(l).trim()]
      ), $e("submit", K, We), ln(he, () => c(l), (G) => k(l, G)), M("click", le, () => oe("replace")), M("click", S, C), D(P, K);
    }, qe = (P) => {
      var K = Wp(), N = ot(K), pe = H(N), he = ee(pe, !0), ke = v(N, 2);
      ae(() => $(he, c(w).name)), M("click", ke, C), D(P, K);
    }, Pe = (P) => {
      var K = Gp(), N = H(K), pe = v(H(N)), he = ee(pe, !0), ke = v(N, 2), He = H(ke);
      n(He, () => "Current pattern", () => c(w).document.content);
      var mt = v(He, 2);
      n(mt, () => "Selected blocks", () => _.content);
      var le = v(ke, 2), S = H(le);
      {
        var G = (Me) => {
          var Re = qp();
          ae(() => Re.disabled = c(f)), M("click", Re, () => I(c(w).id)), D(Me, Re);
        }, V = (Me) => {
          var Re = jp(), E = ee(Re, !0);
          ae(() => {
            Re.disabled = c(f), $(E, c(f) ? "Replacing…" : "Replace pattern");
          }), D(Me, Re);
        };
        ye(S, (Me) => {
          c(y) === "recheck" ? Me(G) : c(y) || Me(V, 1);
        });
      }
      var Le = v(S, 2), _e = v(Le, 2);
      {
        var Ve = (Me) => {
          var Re = Up();
          ae(() => Re.disabled = c(f)), M("click", Re, () => oe("save")), D(Me, Re);
        };
        ye(_e, (Me) => {
          c(y) === "removed" && Me(Ve);
        });
      }
      ae(() => {
        $(he, c(w).name), Le.disabled = c(f);
      }), $e("submit", K, We), M("click", Le, () => oe("replace")), D(P, K);
    }, Se = (P) => {
      var K = Xp(), N = ot(K), pe = v(H(N)), he = v(pe, 2), ke = ee(he, !0), He = v(N, 2), mt = ee(He, !0), le = v(He, 2), S = H(le);
      {
        var G = (ne) => {
          var ce = Kp();
          D(ne, ce);
        }, V = (ne) => {
          var ce = To(), F = ot(ce);
          Ge(
            F,
            17,
            () => c(p),
            et,
            (U, re) => {
              var me = Vp(), Ie = v(H(me)), Ue = H(Ie), Fe = ee(Ue, !0), st = v(Ue), at = ee(st), Rn = v(Ie), ks = ee(Rn, !0);
              ae(() => {
                me.disabled = c(f), $(Fe, c(re).name), $(at, `${c(re).blocks ?? ""} ${c(re).blocks === 1 ? "block" : "blocks"}`), $(ks, c(s) === "replace" ? "›" : "＋");
              }), M("click", me, () => c(s) === "replace" ? I(c(re).id) : ge(c(re).id)), D(U, me);
            },
            (U) => {
              var re = Jp(), me = ee(re, !0);
              ae(() => $(me, c(u) ? "No patterns match your search." : c(s) === "replace" ? "There are no saved patterns to replace." : "Save your first pattern from a block’s ⋮ menu, or select blocks and save them here.")), D(U, re);
            }
          ), D(ne, ce);
        };
        ye(S, (ne) => {
          c(m) ? ne(G) : ne(V, -1);
        });
      }
      var Le = v(le, 2), _e = H(Le), Ve = v(_e), Me = H(Ve), Re = v(Me), E = ee(Re), se = v(Re);
      ae(
        (ne) => {
          jr(pe, c(u)), pe.disabled = c(f), he.disabled = c(f), $(ke, c(s) === "replace" ? "Save as a new pattern" : "Save selected blocks"), $(mt, c(s) === "replace" ? "Choose the pattern you want to replace with the selected blocks." : "Patterns insert a copy of saved blocks. Later edits stay local to this document."), Z(le, "aria-busy", c(m) || c(f)), Z(_e, "href", e.config.patternsAdminUrl), Me.disabled = c(m) || c(f) || c(d) === 0, $(E, `${c(h) ? c(d) + 1 : 0}–${ne ?? ""} of ${c(h) ?? ""}`), se.disabled = c(m) || c(f) || c(d) + L >= c(h);
        },
        [() => Math.min(c(d) + L, c(h))]
      ), M("input", pe, (ne) => z(ne.currentTarget.value)), M("click", he, () => oe("save")), M("click", Me, () => R(Math.max(0, c(d) - L))), M("click", se, () => R(c(d) + L)), D(P, K);
    };
    ye(Ce, (P) => {
      c(s) === "save" ? P(ze) : c(s) === "done" ? P(qe, 1) : c(w) ? P(Pe, 2) : P(Se, -1);
    });
  }
  rt(Te, (P) => o = P, () => o), ae(() => {
    Z(Te, "aria-label", c(B)), $(Ct, c(B)), q.disabled = c(g);
  }), $e("close", Te, ie), $e("cancel", Te, (P) => {
    P.preventDefault(), C();
  }), M("click", q, C), D(t, Te), bt();
}
_t(["click", "input"]);
var Qp = J('<label class="svelte-1b2gbjc">Columns<select class="svelte-1b2gbjc"><option>2 columns</option><option>3 columns</option><option>4 columns</option></select></label>'), Zp = J('<li><div class="gallery-editor-image-tools svelte-1b2gbjc"><button type="button" class="gallery-drag svelte-1b2gbjc" draggable="true">⠿</button><img alt="" loading="lazy" class="svelte-1b2gbjc"/><div class="svelte-1b2gbjc"><button type="button" class="svelte-1b2gbjc">↑</button><button type="button" class="svelte-1b2gbjc">↓</button><button type="button" class="danger-text svelte-1b2gbjc">Remove</button></div></div> <div class="gallery-image-text svelte-1b2gbjc"><label class="svelte-1b2gbjc">Alternative text <span class="svelte-1b2gbjc"> </span></label><input maxlength="500" placeholder="Describe the image; leave empty for decoration" class="svelte-1b2gbjc"/><label class="svelte-1b2gbjc">Caption</label><input maxlength="1000" placeholder="Optional context below this image" class="svelte-1b2gbjc"/></div></li>'), $p = J('<p class="gallery-editor-empty svelte-1b2gbjc">Choose images from your library or upload new ones.</p>'), em = J('<p class="form-alert" role="alert"> </p>'), tm = J('<button class="button button-secondary" type="button">Save as reusable gallery</button>'), nm = J('<dialog class="gallery-editor-dialog svelte-1b2gbjc" aria-label="Gallery settings"><form class="svelte-1b2gbjc"><header class="svelte-1b2gbjc"><div><p class="eyebrow svelte-1b2gbjc">Independent gallery</p><h2 class="svelte-1b2gbjc"> </h2><p class="svelte-1b2gbjc">Arrange these images here, or save a named gallery to reuse.</p></div><button class="icon-button" type="button" aria-label="Close gallery settings">×</button></header> <div class="gallery-editor-options svelte-1b2gbjc"><label class="svelte-1b2gbjc">Layout<select class="svelte-1b2gbjc"><option>Image grid</option><option>Slideshow</option></select></label> <!> <label class="gallery-lightbox-option svelte-1b2gbjc"><input type="checkbox"/> Open images in a lightbox</label></div> <div class="gallery-image-heading svelte-1b2gbjc"><h3 class="svelte-1b2gbjc">Images <span class="svelte-1b2gbjc"> </span></h3><button class="button button-secondary button-small" type="button">Add images</button></div> <p class="microcopy">Drag an image handle or use its arrow buttons to change the order. Slideshows advance manually.</p> <ol class="gallery-editor-images svelte-1b2gbjc"></ol> <!> <!> <footer class="svelte-1b2gbjc"><!><button class="button button-secondary" type="button">Cancel</button><button class="button" type="submit"> </button></footer></form></dialog> <!>', 1);
function am(t, e) {
  const n = Bn();
  gt(e, !0);
  let a = fe(e, "index", 3, null), o = fe(e, "position", 3, null), r = fe(e, "range", 3, null), i = fe(e, "validateDocument", 3, Ua), s = fe(e, "initialDraft", 3, null), l = fe(e, "onSaveToLibrary", 3, null), u = 0;
  const d = vt(() => o() !== null ? e.editor.state.doc.nodeAt(o()) : a() !== null ? e.editor.state.doc.maybeChild(a()) : null), h = vt(() => o() !== null || a() !== null), p = (d == null ? void 0 : d.type.name) === "gallery" ? d.attrs : {}, m = vt(() => s() || p);
  let f = Q(on((m.images || []).map((S) => ({ ...S, key: String(u++) })))), g = Q(on(m.layout || "grid")), b = Q(on(m.columns || 3)), w = Q(on(m.lightbox ?? !0)), y = Q(!1), B, _ = Q(""), L = Q(null);
  const te = ue(() => c(f).map((S) => S.src.split("/").at(-1)));
  function X(S) {
    const G = new Set(c(f).map((V) => V.src));
    k(
      f,
      [
        ...c(f),
        ...S.filter((V) => !G.has(V.src)).slice(0, gn - c(f).length).map((V) => ({ ...nl(V), key: String(u++) }))
      ],
      !0
    ), k(y, !1), k(_, "");
  }
  function j(S, G) {
    if (S === G || G < 0 || G >= c(f).length) return;
    const V = [...c(f)], [Le] = V.splice(S, 1);
    V.splice(G, 0, Le), k(f, V, !0);
  }
  async function A(S) {
    S.preventDefault();
    const G = {
      images: c(f).map(({ src: Le, alt: _e, caption: Ve }) => ({ src: Le, alt: _e, caption: Ve })),
      layout: c(g),
      columns: c(b),
      lightbox: c(w)
    };
    if (h && (o() !== null ? e.editor.state.doc.nodeAt(o()) : e.editor.state.doc.maybeChild(a())) !== d) {
      k(_, "This gallery changed. Close these settings and reopen them.");
      return;
    }
    if (h && JSON.stringify(Ut(p)) === JSON.stringify(G)) {
      e.onclose();
      return;
    }
    const V = h ? o() !== null ? ps(o(), G, i()) : hs(a(), G, i()) : ds(G, r(), i());
    if (!e.editor.chain().focus().command(V).run()) {
      k(_, "The gallery could not be saved. Check the image count and keep the document within its size limit.");
      return;
    }
    e.onclose();
  }
  en(() => {
    B.showModal(), c(f).length || k(y, !0);
  });
  var O = nm(), C = ot(O), ie = H(C), T = H(ie), R = H(T), z = v(H(R)), W = ee(z, !0), oe = v(R), I = v(T, 2), ge = H(I), We = v(H(ge)), nt = H(We);
  nt.value = nt.__value = "grid";
  var it = v(nt);
  it.value = it.__value = "slideshow";
  var Ye;
  to(We);
  var Te = v(ge, 2);
  {
    var Qe = (S) => {
      var G = Qp(), V = v(H(G)), Le = H(V);
      Le.value = Le.__value = 2;
      var _e = v(Le);
      _e.value = _e.__value = 3;
      var Ve = v(_e);
      Ve.value = Ve.__value = 4;
      var Me;
      to(V), ae(() => {
        Me !== (Me = c(b)) && (V.value = (V.__value = Me) ?? "", no(V, Me));
      }), M("change", V, (Re) => {
        k(b, Number(Re.currentTarget.value), !0);
      }), D(S, G);
    };
    ye(Te, (S) => {
      c(g) === "grid" && S(Qe);
    });
  }
  var ht = v(Te, 2), pt = H(ht), Ct = v(I, 2), q = H(Ct), Y = v(H(q)), be = ee(Y), Ce = v(q), ze = v(Ct, 4);
  Ge(ze, 23, () => c(f), (S) => S.key, (S, G, V, Le) => {
    var _e = Zp();
    let Ve;
    var Me = H(_e), Re = H(Me), E = v(Re), se = v(E), ne = H(se), ce = v(ne), F = v(ce), U = v(Me, 2), re = H(U), me = v(H(re)), Ie = ee(me), Ue = v(re), Fe = v(Ue), st = v(Fe);
    ae(() => {
      Ve = qt(_e, 1, "svelte-1b2gbjc", null, Ve, { "is-dragging": c(L) === c(V) }), Z(Re, "aria-label", "Drag image " + (c(V) + 1) + " to reorder"), Z(E, "src", c(G).src), Z(ne, "aria-label", "Move image " + (c(V) + 1) + " earlier"), ne.disabled = c(V) === 0, Z(ce, "aria-label", "Move image " + (c(V) + 1) + " later"), ce.disabled = c(V) === c(f).length - 1, Z(F, "aria-label", "Remove image " + (c(V) + 1)), Z(re, "for", n + "-alt-" + c(G).key), $(Ie, `Image ${c(V) + 1}`), Z(Ue, "id", n + "-alt-" + c(G).key), Z(Fe, "for", n + "-caption-" + c(G).key), Z(st, "id", n + "-caption-" + c(G).key);
    }), $e("dragover", _e, (at) => at.preventDefault()), $e("drop", _e, (at) => {
      at.preventDefault(), c(L) !== null && j(c(L), c(V)), k(L, null);
    }), $e("dragstart", Re, (at) => {
      var Rn;
      k(L, c(V), !0), (Rn = at.dataTransfer) == null || Rn.setData("text/plain", String(c(V)));
    }), $e("dragend", Re, () => {
      k(L, null);
    }), M("click", ne, () => j(c(V), c(V) - 1)), M("click", ce, () => j(c(V), c(V) + 1)), M("click", F, () => {
      k(f, c(f).filter((at) => at.key !== c(G).key), !0);
    }), ln(Ue, () => c(G).alt, (at) => c(G).alt = at), ln(st, () => c(G).caption, (at) => c(G).caption = at), D(S, _e);
  });
  var qe = v(ze, 2);
  {
    var Pe = (S) => {
      var G = $p();
      D(S, G);
    };
    ye(qe, (S) => {
      c(f).length || S(Pe);
    });
  }
  var Se = v(qe, 2);
  {
    var P = (S) => {
      var G = em(), V = ee(G, !0);
      ae(() => $(V, c(_))), D(S, G);
    };
    ye(Se, (S) => {
      c(_) && S(P);
    });
  }
  var K = v(Se, 2), N = H(K);
  {
    var pe = (S) => {
      var G = tm();
      ae(() => G.disabled = !c(f).length), M("click", G, () => l()({
        images: c(f).map(({ src: V, alt: Le, caption: _e }) => ({ src: V, alt: Le, caption: _e })),
        layout: c(g),
        columns: c(b),
        lightbox: c(w)
      })), D(S, G);
    };
    ye(N, (S) => {
      l() && S(pe);
    });
  }
  var he = v(N), ke = v(he), He = ee(ke, !0);
  rt(C, (S) => B = S, () => B);
  var mt = v(C, 2);
  {
    var le = (S) => {
      {
        let G = ue(() => gn - c(f).length);
        tl(S, {
          get media() {
            return e.media;
          },
          get config() {
            return e.config;
          },
          kind: "image",
          onSelectImages: X,
          get maxSelection() {
            return c(G);
          },
          get excludedIds() {
            return c(te);
          },
          selectionLabel: "Add to gallery",
          onclose: () => {
            k(y, !1), c(f).length || e.onclose();
          }
        });
      }
    };
    ye(mt, (S) => {
      c(y) && S(le);
    });
  }
  ae(() => {
    $(W, h ? "Gallery settings" : "Create a gallery"), Ye !== (Ye = c(g)) && (We.value = (We.__value = Ye) ?? "", no(We, Ye)), $(be, `${c(f).length ?? ""} / ${gn}`), Ce.disabled = c(f).length >= gn, ke.disabled = !c(f).length, $(He, h ? "Save gallery" : "Insert gallery");
  }), $e("cancel", C, (S) => {
    S.preventDefault(), e.onclose();
  }), $e("submit", ie, A), M("click", oe, function(...S) {
    var G;
    (G = e.onclose) == null || G.apply(this, S);
  }), M("change", We, (S) => {
    k(g, S.currentTarget.value, !0);
  }), ao(pt, () => c(w), (S) => k(w, S)), M("click", Ce, () => {
    k(y, !0);
  }), M("click", he, function(...S) {
    var G;
    (G = e.onclose) == null || G.apply(this, S);
  }), D(t, O), bt();
}
_t(["click", "change"]);
var om = J('<div class="gallery-picker-local"><button type="button" class="gallery-text-button">Create a page-only gallery</button><span class="gallery-note">For images you only want to arrange here.</span></div>'), rm = J('<dialog class="gallery-picker-dialog" aria-label="Choose a saved gallery"><div class="gallery-picker-close"><button type="button" class="icon-button" aria-label="Close gallery library">×</button></div> <!> <!></dialog>');
function im(t, e) {
  gt(e, !0);
  let n = fe(e, "initialGalleryId", 3, null), a = fe(e, "initialGalleryDraft", 3, null), o = fe(e, "onlocal", 3, null), r = fe(e, "onchanged", 3, () => {
  }), i = Q(void 0), s = Q(void 0);
  function l() {
    var g;
    (g = c(s)) == null || g.requestClose(e.onclose);
  }
  en(() => {
    c(i).showModal();
  });
  var u = rm(), d = H(u), h = ee(d), p = v(d, 2);
  rt(
    al(p, {
      get media() {
        return e.media;
      },
      get config() {
        return e.config;
      },
      get initialGalleryId() {
        return n();
      },
      get initialGalleryDraft() {
        return a();
      },
      selecting: !0,
      get onselect() {
        return e.onselect;
      },
      get onclose() {
        return e.onclose;
      },
      get onchanged() {
        return r();
      }
    }),
    (g) => k(s, g, !0),
    () => c(s)
  );
  var m = v(p, 2);
  {
    var f = (g) => {
      var b = om(), w = H(b);
      M("click", w, () => {
        var y;
        return (y = c(s)) == null ? void 0 : y.requestClose(o());
      }), D(g, b);
    };
    ye(m, (g) => {
      o() && !n() && g(f);
    });
  }
  rt(u, (g) => k(i, g), () => c(i)), $e("cancel", u, (g) => {
    g.preventDefault(), l();
  }), M("click", h, l), D(t, u), bt();
}
_t(["click"]);
function ym(t, e) {
  gt(e, !0);
  let n = fe(e, "index", 3, null), a = fe(e, "position", 3, null), o = fe(e, "range", 3, null), r = fe(e, "validateDocument", 3, Ua);
  const i = vt(() => a() !== null ? e.editor.state.doc.nodeAt(a()) : n() !== null ? e.editor.state.doc.maybeChild(n()) : null), s = vt(() => a() !== null || n() !== null), l = vt(() => (i == null ? void 0 : i.type.name) === "gallery" ? i.attrs.galleryId : null), u = vt(() => !!e.config.galleryLibraryUrl);
  let d = Q(on(s && !l || !u ? "local" : "library")), h = Q(null), p = Q(null);
  function m(B, { linked: _ = !0 } = {}) {
    if (s && (a() !== null ? e.editor.state.doc.nodeAt(a()) : e.editor.state.doc.maybeChild(n())) !== i)
      throw new Error("This gallery placement changed. Close the gallery library and reopen it.");
    const L = {
      images: B.images.map(({ src: X, alt: j = "", caption: A = "" }) => ({ src: X, alt: j, caption: A })),
      layout: B.layout,
      columns: B.columns,
      lightbox: B.lightbox,
      galleryId: _ ? B.id : null
    };
    if (s && JSON.stringify(Ut(i.attrs)) === JSON.stringify(Ut(L))) {
      e.onclose();
      return;
    }
    const te = s ? a() !== null ? ps(a(), L, r()) : hs(n(), L, r()) : ds(L, o(), r());
    if (!e.editor.chain().focus().command(te).run())
      throw new Error("The gallery could not be placed here. Keep the document within its size limit, or choose fewer images.");
    e.onclose();
  }
  function f(B) {
    k(h, B), k(p, { ...B, name: "" }), k(d, "library");
  }
  var g = To(), b = ot(g);
  {
    var w = (B) => {
      {
        let _ = ue(() => l || null), L = ue(() => l ? null : () => {
          k(d, "local");
        });
        im(B, {
          get media() {
            return e.media;
          },
          get config() {
            return e.config;
          },
          onselect: m,
          get onclose() {
            return e.onclose;
          },
          get initialGalleryId() {
            return c(_);
          },
          get initialGalleryDraft() {
            return c(p);
          },
          onchanged: (te) => Lh(e.editor, te.id),
          get onlocal() {
            return c(L);
          }
        });
      }
    }, y = (B) => {
      {
        let _ = ue(() => u ? f : null);
        am(B, {
          get editor() {
            return e.editor;
          },
          get media() {
            return e.media;
          },
          get config() {
            return e.config;
          },
          get index() {
            return n();
          },
          get position() {
            return a();
          },
          get range() {
            return o();
          },
          get onclose() {
            return e.onclose;
          },
          get validateDocument() {
            return r();
          },
          get initialDraft() {
            return c(h);
          },
          get onSaveToLibrary() {
            return c(_);
          }
        });
      }
    };
    ye(b, (B) => {
      c(d) === "library" ? B(w) : B(y, -1);
    });
  }
  D(t, g), bt();
}
export {
  ym as G,
  bm as P,
  fm as R,
  Hh as e,
  Nh as s,
  gm as w
};
