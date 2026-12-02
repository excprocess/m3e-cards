/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const gi = globalThis, rs = gi.ShadowRoot && (gi.ShadyCSS === void 0 || gi.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, as = Symbol(), $s = /* @__PURE__ */ new WeakMap();
let cr = class {
  constructor(e, i, s) {
    if (this._$cssResult$ = !0, s !== as) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (rs && e === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (e = $s.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && $s.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ta = (t) => new cr(typeof t == "string" ? t : t + "", void 0, as), B = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((s, r, a) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + t[a + 1], t[0]);
  return new cr(i, t, as);
}, ea = (t, e) => {
  if (rs) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const s = document.createElement("style"), r = gi.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = i.cssText, t.appendChild(s);
  }
}, Cs = rs ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const s of e.cssRules) i += s.cssText;
  return ta(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ia, defineProperty: sa, getOwnPropertyDescriptor: ra, getOwnPropertyNames: aa, getOwnPropertySymbols: oa, getPrototypeOf: na } = Object, Si = globalThis, Ss = Si.trustedTypes, la = Ss ? Ss.emptyScript : "", ca = Si.reactiveElementPolyfillSupport, Fe = (t, e) => t, vi = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? la : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let i = t;
  switch (e) {
    case Boolean:
      i = t !== null;
      break;
    case Number:
      i = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(t);
      } catch {
        i = null;
      }
  }
  return i;
} }, os = (t, e) => !ia(t, e), ks = { attribute: !0, type: String, converter: vi, reflect: !1, useDefault: !1, hasChanged: os };
Symbol.metadata ??= Symbol("metadata"), Si.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let ne = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = ks) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(e, s, i);
      r !== void 0 && sa(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, i, s) {
    const { get: r, set: a } = ra(this.prototype, e) ?? { get() {
      return this[i];
    }, set(o) {
      this[i] = o;
    } };
    return { get: r, set(o) {
      const n = r?.call(this);
      a?.call(this, o), this.requestUpdate(e, n, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ks;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Fe("elementProperties"))) return;
    const e = na(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Fe("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Fe("properties"))) {
      const i = this.properties, s = [...aa(i), ...oa(i)];
      for (const r of s) this.createProperty(r, i[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [s, r] of i) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, s] of this.elementProperties) {
      const r = this._$Eu(i, s);
      r !== void 0 && this._$Eh.set(r, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const r of s) i.unshift(Cs(r));
    } else e !== void 0 && i.push(Cs(e));
    return i;
  }
  static _$Eu(e, i) {
    const s = i.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const s of i.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ea(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, i, s) {
    this._$AK(e, s);
  }
  _$ET(e, i) {
    const s = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, s);
    if (r !== void 0 && s.reflect === !0) {
      const a = (s.converter?.toAttribute !== void 0 ? s.converter : vi).toAttribute(i, s.type);
      this._$Em = e, a == null ? this.removeAttribute(r) : this.setAttribute(r, a), this._$Em = null;
    }
  }
  _$AK(e, i) {
    const s = this.constructor, r = s._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const a = s.getPropertyOptions(r), o = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : vi;
      this._$Em = r;
      const n = o.fromAttribute(i, a.type);
      this[r] = n ?? this._$Ej?.get(r) ?? n, this._$Em = null;
    }
  }
  requestUpdate(e, i, s, r = !1, a) {
    if (e !== void 0) {
      const o = this.constructor;
      if (r === !1 && (a = this[e]), s ??= o.getPropertyOptions(e), !((s.hasChanged ?? os)(a, i) || s.useDefault && s.reflect && a === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, s)))) return;
      this.C(e, i, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, i, { useDefault: s, reflect: r, wrapped: a }, o) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? i ?? this[e]), a !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (i = void 0), this._$AL.set(e, i)), r === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, a] of this._$Ep) this[r] = a;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, a] of s) {
        const { wrapped: o } = a, n = this[r];
        o !== !0 || this._$AL.has(r) || n === void 0 || this.C(r, void 0, a, n);
      }
    }
    let e = !1;
    const i = this._$AL;
    try {
      e = this.shouldUpdate(i), e ? (this.willUpdate(i), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(i);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((i) => this._$ET(i, this[i])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
ne.elementStyles = [], ne.shadowRootOptions = { mode: "open" }, ne[Fe("elementProperties")] = /* @__PURE__ */ new Map(), ne[Fe("finalized")] = /* @__PURE__ */ new Map(), ca?.({ ReactiveElement: ne }), (Si.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ns = globalThis, Es = (t) => t, bi = ns.trustedTypes, Ms = bi ? bi.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, dr = "$lit$", Ot = `lit$${Math.random().toFixed(9).slice(2)}$`, pr = "?" + Ot, da = `<${pr}>`, ie = document, je = () => ie.createComment(""), Ye = (t) => t === null || typeof t != "object" && typeof t != "function", ls = Array.isArray, pa = (t) => ls(t) || typeof t?.[Symbol.iterator] == "function", Ui = `[ 	
\f\r]`, Ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ps = /-->/g, Ts = />/g, jt = RegExp(`>|${Ui}(?:([^\\s"'>=/]+)(${Ui}*=${Ui}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), As = /'/g, Os = /"/g, hr = /^(?:script|style|textarea|title)$/i, ur = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), p = ur(1), q = ur(2), pe = Symbol.for("lit-noChange"), g = Symbol.for("lit-nothing"), Is = /* @__PURE__ */ new WeakMap(), Qt = ie.createTreeWalker(ie, 129);
function mr(t, e) {
  if (!ls(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ms !== void 0 ? Ms.createHTML(e) : e;
}
const ha = (t, e) => {
  const i = t.length - 1, s = [];
  let r, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = Ie;
  for (let n = 0; n < i; n++) {
    const l = t[n];
    let d, c, h = -1, u = 0;
    for (; u < l.length && (o.lastIndex = u, c = o.exec(l), c !== null); ) u = o.lastIndex, o === Ie ? c[1] === "!--" ? o = Ps : c[1] !== void 0 ? o = Ts : c[2] !== void 0 ? (hr.test(c[2]) && (r = RegExp("</" + c[2], "g")), o = jt) : c[3] !== void 0 && (o = jt) : o === jt ? c[0] === ">" ? (o = r ?? Ie, h = -1) : c[1] === void 0 ? h = -2 : (h = o.lastIndex - c[2].length, d = c[1], o = c[3] === void 0 ? jt : c[3] === '"' ? Os : As) : o === Os || o === As ? o = jt : o === Ps || o === Ts ? o = Ie : (o = jt, r = void 0);
    const m = o === jt && t[n + 1].startsWith("/>") ? " " : "";
    a += o === Ie ? l + da : h >= 0 ? (s.push(d), l.slice(0, h) + dr + l.slice(h) + Ot + m) : l + Ot + (h === -2 ? n : m);
  }
  return [mr(t, a + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class Ke {
  constructor({ strings: e, _$litType$: i }, s) {
    let r;
    this.parts = [];
    let a = 0, o = 0;
    const n = e.length - 1, l = this.parts, [d, c] = ha(e, i);
    if (this.el = Ke.createElement(d, s), Qt.currentNode = this.el.content, i === 2 || i === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (r = Qt.nextNode()) !== null && l.length < n; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const h of r.getAttributeNames()) if (h.endsWith(dr)) {
          const u = c[o++], m = r.getAttribute(h).split(Ot), f = /([.?@])?(.*)/.exec(u);
          l.push({ type: 1, index: a, name: f[2], strings: m, ctor: f[1] === "." ? ma : f[1] === "?" ? fa : f[1] === "@" ? ga : ki }), r.removeAttribute(h);
        } else h.startsWith(Ot) && (l.push({ type: 6, index: a }), r.removeAttribute(h));
        if (hr.test(r.tagName)) {
          const h = r.textContent.split(Ot), u = h.length - 1;
          if (u > 0) {
            r.textContent = bi ? bi.emptyScript : "";
            for (let m = 0; m < u; m++) r.append(h[m], je()), Qt.nextNode(), l.push({ type: 2, index: ++a });
            r.append(h[u], je());
          }
        }
      } else if (r.nodeType === 8) if (r.data === pr) l.push({ type: 2, index: a });
      else {
        let h = -1;
        for (; (h = r.data.indexOf(Ot, h + 1)) !== -1; ) l.push({ type: 7, index: a }), h += Ot.length - 1;
      }
      a++;
    }
  }
  static createElement(e, i) {
    const s = ie.createElement("template");
    return s.innerHTML = e, s;
  }
}
function he(t, e, i = t, s) {
  if (e === pe) return e;
  let r = s !== void 0 ? i._$Co?.[s] : i._$Cl;
  const a = Ye(e) ? void 0 : e._$litDirective$;
  return r?.constructor !== a && (r?._$AO?.(!1), a === void 0 ? r = void 0 : (r = new a(t), r._$AT(t, i, s)), s !== void 0 ? (i._$Co ??= [])[s] = r : i._$Cl = r), r !== void 0 && (e = he(t, r._$AS(t, e.values), r, s)), e;
}
class ua {
  constructor(e, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: i }, parts: s } = this._$AD, r = (e?.creationScope ?? ie).importNode(i, !0);
    Qt.currentNode = r;
    let a = Qt.nextNode(), o = 0, n = 0, l = s[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let d;
        l.type === 2 ? d = new ei(a, a.nextSibling, this, e) : l.type === 1 ? d = new l.ctor(a, l.name, l.strings, this, e) : l.type === 6 && (d = new _a(a, this, e)), this._$AV.push(d), l = s[++n];
      }
      o !== l?.index && (a = Qt.nextNode(), o++);
    }
    return Qt.currentNode = ie, r;
  }
  p(e) {
    let i = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, i), i += s.strings.length - 2) : s._$AI(e[i])), i++;
  }
}
class ei {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, i, s, r) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = s, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && e?.nodeType === 11 && (e = i.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, i = this) {
    e = he(this, e, i), Ye(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== pe && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : pa(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && Ye(this._$AH) ? this._$AA.nextSibling.data = e : this.T(ie.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: i, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = Ke.createElement(mr(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === r) this._$AH.p(i);
    else {
      const a = new ua(r, this), o = a.u(this.options);
      a.p(i), this.T(o), this._$AH = a;
    }
  }
  _$AC(e) {
    let i = Is.get(e.strings);
    return i === void 0 && Is.set(e.strings, i = new Ke(e)), i;
  }
  k(e) {
    ls(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, r = 0;
    for (const a of e) r === i.length ? i.push(s = new ei(this.O(je()), this.O(je()), this, this.options)) : s = i[r], s._$AI(a), r++;
    r < i.length && (this._$AR(s && s._$AB.nextSibling, r), i.length = r);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); e !== this._$AB; ) {
      const s = Es(e).nextSibling;
      Es(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class ki {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, s, r, a) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = i, this._$AM = r, this.options = a, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = g;
  }
  _$AI(e, i = this, s, r) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = he(this, e, i, 0), o = !Ye(e) || e !== this._$AH && e !== pe, o && (this._$AH = e);
    else {
      const n = e;
      let l, d;
      for (e = a[0], l = 0; l < a.length - 1; l++) d = he(this, n[s + l], i, l), d === pe && (d = this._$AH[l]), o ||= !Ye(d) || d !== this._$AH[l], d === g ? e = g : e !== g && (e += (d ?? "") + a[l + 1]), this._$AH[l] = d;
    }
    o && !r && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class ma extends ki {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class fa extends ki {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class ga extends ki {
  constructor(e, i, s, r, a) {
    super(e, i, s, r, a), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = he(this, e, i, 0) ?? g) === pe) return;
    const s = this._$AH, r = e === g && s !== g || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, a = e !== g && (s === g || r);
    r && this.element.removeEventListener(this.name, this, s), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class _a {
  constructor(e, i, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    he(this, e);
  }
}
const va = ns.litHtmlPolyfillSupport;
va?.(Ke, ei), (ns.litHtmlVersions ??= []).push("3.3.3");
const ba = (t, e, i) => {
  const s = i?.renderBefore ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const a = i?.renderBefore ?? null;
    s._$litPart$ = r = new ei(e.insertBefore(je(), a), a, void 0, i ?? {});
  }
  return r._$AI(t), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const cs = globalThis;
let H = class extends ne {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ba(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return pe;
  }
};
H._$litElement$ = !0, H.finalized = !0, cs.litElementHydrateSupport?.({ LitElement: H });
const ya = cs.litElementPolyfillSupport;
ya?.({ LitElement: H });
(cs.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const U = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xa = { attribute: !0, type: String, converter: vi, reflect: !1, hasChanged: os }, wa = (t = xa, e, i) => {
  const { kind: s, metadata: r } = i;
  let a = globalThis.litPropertyMetadata.get(r);
  if (a === void 0 && globalThis.litPropertyMetadata.set(r, a = /* @__PURE__ */ new Map()), s === "setter" && ((t = Object.create(t)).wrapped = !0), a.set(i.name, t), s === "accessor") {
    const { name: o } = i;
    return { set(n) {
      const l = e.get.call(this);
      e.set.call(this, n), this.requestUpdate(o, l, t, !0, n);
    }, init(n) {
      return n !== void 0 && this.C(o, void 0, t, n), n;
    } };
  }
  if (s === "setter") {
    const { name: o } = i;
    return function(n) {
      const l = this[o];
      e.call(this, n), this.requestUpdate(o, l, t, !0, n);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function A(t) {
  return (e, i) => typeof i == "object" ? wa(t, e, i) : ((s, r, a) => {
    const o = r.hasOwnProperty(a);
    return r.constructor.createProperty(a, s), o ? Object.getOwnPropertyDescriptor(r, a) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function b(t) {
  return A({ ...t, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $a = (t, e, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && typeof e != "object" && Object.defineProperty(t, e, i), i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function z(t, e) {
  return (i, s, r) => {
    const a = (o) => o.renderRoot?.querySelector(t) ?? null;
    return $a(i, s, { get() {
      return a(this);
    } });
  };
}
const K = B`
  :host {
    display: block;
    height: auto;
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    font-family: var(
      --font-family,
      var(--ha-font-family-body, 'Roboto Flex', 'Google Sans', Roboto, system-ui, sans-serif)
    );

    /* M3 Expressive Motion Physics (falls back to CSS linear() spring approximations) */
    --m3e-spring-spatial-fast: var(
      --md-sys-motion-expressive-spatial-fast,
      350ms linear(
        0, 0.232 6.8%, 0.789 20.6%, 1.045 33.7%, 1.09 42.3%,
        1.023 58.6%, 0.992 73.1%, 1.002 88.2%, 1
      )
    );
    --m3e-spring-spatial-default: var(
      --md-sys-motion-expressive-spatial-default,
      500ms linear(
        0, 0.14 6.5%, 0.52 17.5%, 0.85 30.8%, 1.01 46.8%,
        1.03 56.5%, 1.005 74.2%, 1
      )
    );
    --m3e-spring-effects-fast: var(
      --md-sys-motion-expressive-effects-fast,
      150ms cubic-bezier(0.2, 0, 0, 1)
    );
    --m3e-spring-effects-default: var(
      --md-sys-motion-expressive-effects-default,
      250ms cubic-bezier(0.2, 0, 0, 1)
    );
    --m3e-spring-bouncy: 520ms linear(
      0, 0.168 7%, 0.618 18%, 0.962 31%, 1.072 43%,
      1.038 56%, 0.992 71%, 1.005 86%, 1
    );

    /* M3 Expressive Shape Scale */
    --m3e-corner-xs: var(--md-sys-shape-corner-extra-small, 4px);
    --m3e-corner-sm: var(--md-sys-shape-corner-small, 8px);
    --m3e-corner-md: var(--md-sys-shape-corner-medium, 12px);
    --m3e-corner-lg: var(--md-sys-shape-corner-large, 16px);
    --m3e-corner-xl: var(--md-sys-shape-corner-extra-large, 28px);
    --m3e-corner-full: var(--md-sys-shape-corner-full, 9999px);

    /* Uniform Tactile Press-Rebound Scale (tiles vs wide cards) */
    --m3e-press-scale-tile: 0.965;
    --m3e-press-scale-card: 0.978;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  ha-state-icon {
    --mdc-icon-size: 24px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 0;
  }

  ha-card {
    display: block;
    position: relative;
    height: auto;
    min-height: 100%;
    overflow: hidden;
    background: var(--ha-card-background, var(--md-sys-color-surface-container-low, #f3f3fa));
    box-shadow: var(--ha-card-box-shadow, var(--md-sys-elevation-level1, none));
    border-style: solid;
    border-width: var(--ha-card-border-width, 0px);
    border-color: var(--ha-card-border-color, transparent);
    border-radius: var(--m3e-card-border-radius, var(--ha-card-border-radius, 28px));
    color: var(--md-sys-color-on-surface, #1b1b1f);
    transition:
      transform var(--m3e-spring-spatial-fast),
      background-color var(--m3e-spring-effects-default),
      border-color var(--m3e-spring-effects-default),
      box-shadow var(--m3e-spring-effects-default);
  }

  /* Uniform Tactile Spring Press-Rebound across all interactive cards */
  ha-card.is-pressed:not(.is-dragging):not(.is-unavailable) {
    transform: scale(var(--m3e-press-scale-tile, 0.965));
  }

  ha-card.is-wide-card.is-pressed:not(.is-dragging):not(.is-unavailable) {
    transform: scale(var(--m3e-press-scale-card, 0.978));
  }

  /* =========================================================================
     SHARED MATERIAL 3 EXPRESSIVE TILE / PILL DESIGN VARIANTS
     All variants strictly inherit --ha-card-* & --md-sys-color-* from M3Y
     and keep --ha-card-border-radius in sync with border-radius.
     ========================================================================= */

  /* 1. Full Stadium Pill (Android QS / M3 Expressive Pill) */
  ha-card.style-pill {
    --ha-card-border-radius: var(--m3e-corner-full);
    border-radius: var(--m3e-corner-full);
  }

  /* 2. Google Home Morph (28px/HA standard inactive <-> full round pill active) */
  ha-card.style-morph {
    --ha-card-border-radius: var(--m3e-card-border-radius, 28px);
    border-radius: var(--m3e-card-border-radius, 28px);
    transition:
      border-radius 520ms linear(
        0, 0.168 7%, 0.618 18%, 0.962 31%, 1.072 43%,
        1.038 56%, 0.992 71%, 1.005 86%, 1
      ),
      transform var(--m3e-spring-spatial-fast),
      background-color var(--m3e-spring-effects-default),
      border-color var(--m3e-spring-effects-default),
      box-shadow var(--m3e-spring-effects-default);
  }

  ha-card.style-morph.is-on,
  ha-card.style-morph.is-active {
    --ha-card-border-radius: var(--m3e-corner-full);
    border-radius: var(--m3e-corner-full);
  }

  /* 3. M3 Expressive Dynamic Shape Morph (20px inactive <-> full pill active) */
  ha-card.style-expressive {
    --ha-card-border-radius: 20px;
    border-radius: 20px;
    transition:
      border-radius 520ms linear(
        0, 0.168 7%, 0.618 18%, 0.962 31%, 1.072 43%,
        1.038 56%, 0.992 71%, 1.005 86%, 1
      ),
      transform var(--m3e-spring-spatial-fast),
      background-color var(--m3e-spring-effects-default),
      border-color var(--m3e-spring-effects-default),
      box-shadow var(--m3e-spring-effects-default);
  }

  ha-card.style-expressive.is-on,
  ha-card.style-expressive.is-active {
    --ha-card-border-radius: var(--m3e-corner-full);
    border-radius: var(--m3e-corner-full);
  }

  ha-card.style-expressive.is-pressed {
    --ha-card-border-radius: 14px;
    border-radius: 14px;
  }

  /* 4. Compact M3 Tile (56px height / 18px corners for dense 1-row Sections) */
  ha-card.style-compact {
    min-height: 56px;
    --ha-card-border-radius: 18px;
    border-radius: 18px;
  }

  ha-card.style-compact .tile-content,
  ha-card.style-compact .tile-inner {
    min-height: 56px;
    padding: 8px 10px 8px 12px;
    gap: 8px;
  }

  /* =========================================================================
     SHARED GOOGLE HOME M3 OFFLINE STATE (unavailable / unknown)
     Opaque muted disabled surface + muted text/icons + trailing warning badge
     ========================================================================= */
  ha-card.is-unavailable {
    opacity: 1 !important;
    cursor: not-allowed;
    background: color-mix(
      in srgb,
      var(--md-sys-color-on-surface, #1b1b1f) 11%,
      var(--md-sys-color-surface, #faf8ff)
    ) !important;
    box-shadow: none !important;
  }

  ha-card.is-unavailable .title,
  ha-card.is-unavailable .subtitle,
  ha-card.is-unavailable .tile-title,
  ha-card.is-unavailable .tile-subtitle,
  ha-card.is-unavailable .bulb-icon,
  ha-card.is-unavailable .tile-icon,
  ha-card.is-unavailable .scene-icon,
  ha-card.is-unavailable .offline-badge {
    color: color-mix(
      in srgb,
      var(--md-sys-color-on-surface, #1b1b1f) 46%,
      transparent
    ) !important;
  }

  .offline-badge {
    flex: 0 0 auto;
    margin-inline-start: auto;
    width: 24px;
    height: 24px;
    display: grid;
    place-items: center;
  }

  .offline-badge svg {
    width: 22px;
    height: 22px;
  }

  /* =========================================================================
     SHARED MATERIAL 3 EXPRESSIVE POPUP & SHEET MOTION KEYFRAMES
     ========================================================================= */
  @keyframes m3e-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes m3e-sheet-up {
    from {
      transform: translateY(48px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  dialog[open]::backdrop {
    animation: m3e-fade-in 220ms cubic-bezier(0.2, 0, 0, 1);
    transition:
      opacity 220ms cubic-bezier(0.3, 0, 0.8, 0.15),
      background-color 220ms cubic-bezier(0.3, 0, 0.8, 0.15);
  }

  dialog.is-closing::backdrop {
    opacity: 0 !important;
    background-color: transparent !important;
  }
`, fr = B`
  dialog.m3e-dialog {
    margin: auto;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    overflow: visible;
    width: min(var(--m3e-dialog-max-width, 440px), calc(100vw - 24px));
    max-width: min(var(--m3e-dialog-max-width, 440px), calc(100vw - 24px));
    max-height: calc(100dvh - 24px);
    overscroll-behavior: contain;
    touch-action: none;
    pointer-events: auto;
    color: var(--md-sys-color-on-surface, #e3e2e6);
  }

  dialog.m3e-dialog::backdrop {
    background: color-mix(in srgb, var(--md-sys-color-scrim, #000000) 56%, transparent);
  }

  .m3e-dialog-surface {
    position: relative;
    isolation: isolate;
    background: var(--md-sys-color-surface, #131316);
    color: var(--md-sys-color-on-surface, #e3e2e6);
    border-radius: 32px;
    clip-path: inset(0 round 32px);
    padding: 20px 20px 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-height: calc(100dvh - 24px);
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    touch-action: pan-y;
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.36);
  }

  @media (max-width: 600px) {
    dialog.m3e-dialog {
      position: fixed;
      inset: auto 0 0 0;
      margin: auto 0 0 0;
      width: 100vw;
      max-width: 100vw;
      max-height: var(--m3e-dialog-mobile-max-height, 100dvh);
      border-radius: 0;
      overflow: visible;
    }

    .m3e-dialog-surface {
      border-radius: 28px 28px 0 0;
      clip-path: inset(0 round 28px 28px 0 0);
      max-height: var(--m3e-dialog-mobile-max-height, 100dvh);
      box-shadow: none;
      padding: 18px 16px calc(24px + env(safe-area-inset-bottom, 0px));
    }

    dialog.m3e-dialog.is-fullscreen-sheet .m3e-dialog-surface {
      border-radius: 0;
      clip-path: none;
      padding-top: calc(18px + env(safe-area-inset-top, 0px));
    }
  }
`;
function Bt(t, e) {
  if (!e || !e.open) return;
  const i = t.composedPath();
  for (const s of i) {
    if (s === e) break;
    if (!(s instanceof HTMLElement)) continue;
    const r = window.getComputedStyle(s), a = (r.overflowY === "auto" || r.overflowY === "scroll") && s.scrollHeight > s.clientHeight + 1, o = (r.overflowX === "auto" || r.overflowX === "scroll") && s.scrollWidth > s.clientWidth + 1;
    if (a || o)
      return;
  }
  t.cancelable && t.preventDefault();
}
const Ds = "cubic-bezier(0.05, 0.7, 0.1, 1.0)", Ca = "cubic-bezier(0.3, 0.0, 0.8, 0.15)", Ei = "__m3eDialogId", Et = [], It = [];
let gr = 0, de = 0, te = null, Ls = !1, oi = !1, Zi = null, ni = null, li = null;
function Sa(t) {
  const e = t.trim();
  if (/^#[0-9a-f]{6}$/i.test(e)) return e.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(e)) {
    const [, r, a, o] = e;
    return `#${r}${r}${a}${a}${o}${o}`.toLowerCase();
  }
  const i = e.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (!i) return null;
  const s = (r) => Math.max(0, Math.min(255, Number(r))).toString(16).padStart(2, "0");
  return `#${s(i[1])}${s(i[2])}${s(i[3])}`;
}
function Ns() {
  try {
    const t = window;
    typeof t.externalApp?.externalBus == "function" ? t.externalApp.externalBus(JSON.stringify({ type: "theme-update" })) : typeof t.webkit?.messageHandlers?.externalBus?.postMessage == "function" && t.webkit.messageHandlers.externalBus.postMessage({ type: "theme-update" });
  } catch {
  }
}
function _r() {
  if (typeof document > "u" || typeof window > "u") return;
  let t = null;
  for (let i = Et.length - 1; i >= 0; i--) {
    const s = Et[i];
    if (s.isFullscreenSheet && s.surface && s.dialog.open) {
      try {
        t = Sa(getComputedStyle(s.surface).backgroundColor);
      } catch {
        t = null;
      }
      if (t) break;
    }
  }
  const e = document.querySelector('meta[name="theme-color"]');
  if (t) {
    if (oi || (ni = e?.getAttribute("content") ?? null, li = document.documentElement.style.getPropertyValue(
      "--app-header-background-color"
    ), oi = !0), Zi === t) return;
    Zi = t, e && e.setAttribute("content", t), document.documentElement.style.setProperty("--app-header-background-color", t), Ns();
  } else oi && (oi = !1, Zi = null, e && ni !== null && e.setAttribute("content", ni), li ? document.documentElement.style.setProperty("--app-header-background-color", li) : document.documentElement.style.removeProperty("--app-header-background-color"), ni = null, li = null, Ns());
}
function zs(t) {
  if (typeof window > "u" || !t.surface) return;
  const e = window.matchMedia("(max-width: 600px)").matches;
  let i = !1;
  if (e && t.dialog.open && t.dialog.isConnected) {
    const s = t.surface.getBoundingClientRect(), r = Math.min(
      window.innerHeight,
      document.documentElement.clientHeight || window.innerHeight
    );
    i = s.height >= r - 2 && r > 0;
  }
  t.isFullscreenSheet !== i && (t.isFullscreenSheet = i, t.dialog.classList.toggle("is-fullscreen-sheet", i), _r());
}
function vr() {
  te !== null && window.clearTimeout(te), te = window.setTimeout(() => {
    de = 0, te = null;
  }, 500);
}
function Mi() {
  try {
    const e = window.history.state?.[Ei];
    return typeof e == "number" ? e : void 0;
  } catch {
    return;
  }
}
function Pi(t) {
  try {
    if (Mi() !== t) return;
    const e = window.history.state;
    if (e && typeof e == "object") {
      const i = { ...e };
      delete i[Ei], window.history.replaceState(
        Object.keys(i).length > 0 ? i : null,
        "",
        window.location.href
      );
    } else
      window.history.replaceState(null, "", window.location.href);
  } catch {
  }
}
function ds(t) {
  const e = Et.findIndex((s) => s.dialog === t);
  if (e === -1) return;
  const [i] = Et.splice(e, 1);
  return t.removeEventListener("close", i.closeListener), i.resizeObserver?.disconnect(), i.resizeObserver = void 0, t.classList.remove("is-fullscreen-sheet"), _r(), i;
}
function ka(t) {
  if (!t.open) return !1;
  try {
    return t.matches(":modal");
  } catch {
    return t.open;
  }
}
function br() {
  Ls || typeof window > "u" || (Ls = !0, window.addEventListener(
    "popstate",
    (t) => {
      if (de > 0) {
        de--, de <= 0 && te !== null && (window.clearTimeout(te), te = null), t.stopImmediatePropagation(), t.stopPropagation();
        return;
      }
      const e = Mi(), i = It[It.length - 1];
      if (i && i.pushedHistory && e !== i.id) {
        i.historyPopped = !0, It.pop(), t.stopImmediatePropagation(), t.stopPropagation(), i.onRequestClose();
        return;
      }
      const s = Et[Et.length - 1];
      if (!s) return;
      if (s.pushedHistory && e !== s.id) {
        s.historyPopped = !0, t.stopImmediatePropagation(), t.stopPropagation(), s.dialog.isConnected ? s.onRequestClose() : tt(s.dialog, s.surface, s.onForceReset);
        return;
      }
      const r = window.location.pathname + window.location.search, a = Et.filter((o) => o.originPath !== r);
      for (const o of a)
        tt(o.dialog, o.surface, o.onForceReset);
    },
    !0
  ), window.addEventListener(
    "location-changed",
    () => {
      const t = window.location.pathname + window.location.search, e = Et.filter((i) => i.originPath !== t);
      for (const i of e)
        tt(i.dialog, i.surface, i.onForceReset);
    },
    !0
  ));
}
function Ea(t, e) {
  if (!t) return;
  t.closest("dialog")?.classList.remove("is-closing"), t.style.pointerEvents = "";
  for (const r of t.getAnimations())
    r.cancel();
  const s = window.matchMedia("(max-width: 600px)").matches;
  if (e && !s) {
    const r = t.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      const a = e.left + e.width / 2 - (r.left + r.width / 2), o = e.top + e.height / 2 - (r.top + r.height / 2), n = Math.max(0.35, Math.min(1, e.width / r.width)), l = Math.max(0.22, Math.min(1, e.height / r.height));
      t.animate(
        [
          {
            transform: `translate3d(${a}px, ${o}px, 0) scale(${n}, ${l})`,
            borderRadius: "28px",
            opacity: 0.65
          },
          {
            transform: "translate3d(0, 0, 0) scale(1, 1)",
            borderRadius: "32px",
            opacity: 1
          }
        ],
        {
          duration: 320,
          easing: Ds
        }
      );
      return;
    }
  }
  t.animate(
    s ? [
      { transform: "translate3d(0, 100%, 0)" },
      { transform: "translate3d(0, 0, 0)" }
    ] : [
      { transform: "translate3d(0, 12px, 0) scale(0.94)", opacity: 0 },
      { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 }
    ],
    {
      duration: s ? 300 : 260,
      easing: Ds
    }
  );
}
function Ma(t, e, i) {
  if (!t || !t.open) {
    t?.removeAttribute("open"), i();
    return;
  }
  if (t.classList.contains("is-closing"))
    return;
  if (!e) {
    try {
      t.close();
    } catch {
    }
    t.removeAttribute("open"), i();
    return;
  }
  t.classList.add("is-closing"), e.style.pointerEvents = "none";
  for (const n of e.getAnimations())
    n.cancel();
  const s = window.matchMedia("(max-width: 600px)").matches, r = e.animate(
    s ? [
      { transform: "translate3d(0, 0, 0)", opacity: 1 },
      { transform: "translate3d(0, 100%, 0)", opacity: 0.92 }
    ] : [
      { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
      { transform: "translate3d(0, 10px, 0) scale(0.94)", opacity: 0 }
    ],
    {
      duration: s ? 220 : 190,
      easing: Ca,
      fill: "forwards"
    }
  );
  let a = !1;
  const o = () => {
    if (!a) {
      if (a = !0, t.open)
        try {
          t.close();
        } catch {
        }
      t.removeAttribute("open"), t.classList.remove("is-closing"), e.style.pointerEvents = "", r.cancel(), i();
    }
  };
  r.onfinish = o, r.oncancel = o;
}
function Ft(t, e, i) {
  if (!t) return;
  if (br(), ds(t), t.hasAttribute("open") && !ka(t)) {
    try {
      t.close();
    } catch {
    }
    t.removeAttribute("open");
  }
  t.open || t.showModal();
  const s = ++gr, r = i.pushHistory !== !1;
  let a = !1;
  if (r)
    try {
      const l = window.history.state && typeof window.history.state == "object" ? window.history.state : {};
      window.history.pushState({ ...l, [Ei]: s }, "", window.location.href), a = !0;
    } catch {
      a = !1;
    }
  const o = () => {
    tt(t, e, i.onForceReset);
  }, n = {
    id: s,
    dialog: t,
    surface: e ?? null,
    originPath: window.location.pathname + window.location.search,
    pushedHistory: a,
    historyPopped: !1,
    isFullscreenSheet: !1,
    onRequestClose: i.onRequestClose,
    onForceReset: i.onForceReset,
    closeListener: o
  };
  if (Et.push(n), t.addEventListener("close", o), Ea(e, i.originRect), e && typeof ResizeObserver < "u") {
    const l = new ResizeObserver(() => {
      zs(n);
    });
    l.observe(e), n.resizeObserver = l;
  }
  window.requestAnimationFrame(() => zs(n));
}
function Vt(t, e, i) {
  const s = t ? ds(t) : void 0;
  if (s?.pushedHistory && !s.historyPopped && Mi() === s.id) {
    de++, vr();
    try {
      window.history.back();
    } catch {
      Pi(s.id);
    }
  }
  Ma(t, e, i);
}
function tt(t, e, i) {
  const s = t ? ds(t) : void 0;
  if (s?.pushedHistory && !s.historyPopped && Pi(s.id), e) {
    for (const r of e.getAnimations())
      r.cancel();
    e.style.pointerEvents = "";
  }
  if (t) {
    if (t.classList.remove("is-closing"), t.open)
      try {
        t.close();
      } catch {
      }
    t.removeAttribute("open");
  }
  i?.();
}
function Ge(t) {
  br();
  const e = ++gr;
  let i = !1;
  try {
    const s = window.history.state && typeof window.history.state == "object" ? window.history.state : {};
    window.history.pushState({ ...s, [Ei]: e }, "", window.location.href), i = !0;
  } catch {
    i = !1;
  }
  return It.push({
    id: e,
    pushedHistory: i,
    historyPopped: !1,
    onRequestClose: t
  }), e;
}
function yi(t) {
  if (t == null) return;
  const e = It.findIndex((s) => s.id === t);
  if (e === -1) return;
  const [i] = It.splice(e, 1);
  if (i.pushedHistory && !i.historyPopped && Mi() === i.id) {
    de++, vr();
    try {
      window.history.back();
    } catch {
      Pi(i.id);
    }
  }
}
function ct(t) {
  if (t == null) return;
  const e = It.findIndex((s) => s.id === t);
  if (e === -1) return;
  const [i] = It.splice(e, 1);
  i.pushedHistory && !i.historyPopped && Pi(i.id);
}
var Pa = Object.defineProperty, Ta = Object.getOwnPropertyDescriptor, Ut = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ta(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Pa(e, i, r), r;
};
const Aa = p`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M7.41 8.59a1 1 0 0 1 1.41 0L12 11.77l3.18-3.18a1 1 0 1 1 1.41 1.41l-3.88 3.88a1 1 0 0 1-1.42 0L7.41 10a1 1 0 0 1 0-1.41Z"
    />
  </svg>
`, Oa = p`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17Z"
    />
  </svg>
`;
function Ia(t) {
  const e = t.trim().toLowerCase();
  return e === "heat" ? p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7 19c1.4-2 1.4-4 0-6s-1.4-4 0-6M12 19c1.4-2 1.4-4 0-6s-1.4-4 0-6M17 19c1.4-2 1.4-4 0-6s-1.4-4 0-6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          fill="none"
        />
      </svg>
    ` : e === "cool" ? p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M11 2h2v4.17l2.59-2.58L17 5l-4 4v2h2l4-4 1.41 1.41L17.83 11H22v2h-4.17l2.58 2.59L19 17l-4-4h-2v2l4 4-1.41 1.41L13 17.83V22h-2v-4.17l-2.59 2.58L7 19l4-4v-2H9l-4 4-1.41-1.41L6.17 13H2v-2h4.17L3.59 8.41 5 7l4 4h2V9L7 5l1.41-1.41L11 6.17V2Z"
        />
      </svg>
    ` : e === "off" ? p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M13 3h-2v10h2V3Zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.21 1.03-4.18 2.63-5.46L6.21 5.12A8.95 8.95 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83Z"
        />
      </svg>
    ` : e === "fan_only" || e === "fan" ? p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 11a1 1 0 1 0 1 1 1 1 0 0 0-1-1Zm.5-9C17 2 17.1 5.57 14.73 6.75a3.36 3.36 0 0 0-1.62 2.47 3.17 3.17 0 0 1 1.23.91C18 8.13 22 8.92 22 12.5c0 4.5-3.58 4.6-4.75 2.23a3.44 3.44 0 0 0-2.5-1.62 3.24 3.24 0 0 1-.91 1.23c2 3.69 1.2 7.66-2.38 7.66C7 22 6.89 18.42 9.26 17.24a3.46 3.46 0 0 0 1.62-2.45 3.17 3.17 0 0 1-1.25-.92C5.94 15.85 2 15.07 2 11.5 2 7 5.54 6.89 6.72 9.26a3.39 3.39 0 0 0 2.48 1.61 3.24 3.24 0 0 1 .92-1.22C8.16 5.95 8.92 2 12.5 2Z"
        />
      </svg>
    ` : e === "dry" ? p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2.69 6.34 8.35a8 8 0 1 0 11.32 0L12 2.69Zm0 16.81a6 6 0 0 1-4.24-10.24L12 5.02l4.24 4.24A6 6 0 0 1 12 19.5Zm-3-5.2c.8-.55 1.7-.55 2.5 0 .6.42 1.2.42 1.8 0 .55-.38 1.15-.48 1.7-.28v1.45c-.45-.1-.9.02-1.35.33-.85.58-1.85.58-2.7 0-.55-.38-1.15-.38-1.7 0l-.25.17V14.3Z"
        />
      </svg>
    ` : p`
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9" />
      <path
        fill="currentColor"
        d="M11.15 7.5h1.7l3.05 8.5h-1.75l-.62-1.9h-3.06L9.85 16H8.1l3.05-8.5Zm-.18 5.15h2.06L12 9.45l-1.03 3.2Z"
      />
    </svg>
  `;
}
function Da(t) {
  const e = t.trim().toLowerCase();
  return e === "heat" ? "tone-heat" : e === "cool" ? "tone-cool" : e === "auto" || e === "heat_cool" ? "tone-auto" : e === "dry" ? "tone-dry" : e === "fan_only" || e === "fan" ? "tone-fan" : "tone-off";
}
let St = class extends H {
  constructor() {
    super(...arguments), this.options = [], this.selectedValue = "", this.variant = "standard", this.sheetTitle = "", this.showHandle = !0, this.caseInsensitive = !0, this.ariaLabel = "Select option";
  }
  _isSelected(t) {
    return this.caseInsensitive ? t.trim().toLowerCase() === this.selectedValue.trim().toLowerCase() : t === this.selectedValue;
  }
  _onSelect(t) {
    navigator.vibrate?.(8), this.dispatchEvent(
      new CustomEvent("m3e-select", {
        detail: { value: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _onClose() {
    navigator.vibrate?.(6), this.dispatchEvent(
      new CustomEvent("m3e-close", {
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    const t = this.variant === "climate";
    return p`
      ${this.sheetTitle ? p`
            ${this.showHandle ? p`<div class="sheet-handle" aria-hidden="true"></div>` : g}
            <div class="sheet-header">
              <button
                type="button"
                class="sheet-close-btn"
                aria-label="Close"
                @click=${() => this._onClose()}
              >
                ${Aa}
              </button>
              <span class="sheet-title">${this.sheetTitle}</span>
            </div>
          ` : g}

      <div class="opt-list" role="radiogroup" aria-label=${this.sheetTitle || this.ariaLabel}>
        ${this.options.map((e) => {
      const i = this._isSelected(e.value), s = e.hvacMode ?? e.value, r = t && i ? Da(s) : "", a = t ? Ia(s) : e.icon ?? g;
      return p`
            <button
              type="button"
              class="opt-row ${t ? "is-climate" : "is-standard"} ${i ? "is-selected" : ""} ${r}"
              role="radio"
              aria-checked=${String(i)}
              @click=${() => this._onSelect(e.value)}
            >
              <span class="opt-leading">
                ${a !== g ? p`<span class="opt-icon" aria-hidden="true">${a}</span>` : g}
                <span class="opt-label">${e.label}</span>
              </span>

              ${t ? p`
                    <span class="opt-check ${i ? "is-visible" : ""}" aria-hidden="true">
                      ${Oa}
                    </span>
                  ` : p`
                    <span class="opt-radio ${i ? "is-checked" : ""}" aria-hidden="true">
                      <span class="opt-radio-dot"></span>
                    </span>
                  `}
            </button>
          `;
    })}
      </div>
    `;
  }
};
St.styles = B`
    :host {
      display: flex;
      flex-direction: column;
      width: 100%;
      min-width: 0;
      min-height: 0;
      max-height: 100%;
      overflow: hidden;
      touch-action: pan-y;
      box-sizing: border-box;
      --m3e-opt-height: 66px;
      --m3e-opt-morph: 320ms cubic-bezier(0.2, 0, 0, 1);
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    /* Sheet Handle & Header */
    .sheet-handle {
      width: 36px;
      height: 4px;
      border-radius: 9999px;
      background: color-mix(in srgb, var(--md-sys-color-on-surface-variant, #c4c6d0) 42%, transparent);
      align-self: center;
      margin: 0 0 12px;
      flex-shrink: 0;
    }

    .sheet-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 14px;
      min-height: 40px;
      flex-shrink: 0;
    }

    .sheet-close-btn {
      flex: 0 0 40px;
      width: 40px;
      height: 40px;
      border: 0;
      padding: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--md-sys-color-on-surface, #e3e2e6);
      display: grid;
      place-items: center;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition:
        background-color 150ms cubic-bezier(0.2, 0, 0, 1),
        transform 180ms cubic-bezier(0.2, 0, 0, 1);
    }

    .sheet-close-btn:hover {
      background: color-mix(in srgb, currentColor 8%, transparent);
    }

    .sheet-close-btn:active {
      transform: scale(0.92);
    }

    .sheet-close-btn svg {
      width: 24px;
      height: 24px;
    }

    .sheet-title {
      font-size: 20px;
      line-height: 26px;
      font-weight: 500;
      color: var(--md-sys-color-on-surface, #e3e2e6);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Vertical Option Stack */
    .opt-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
      min-height: 0;
      flex: 1 1 auto;
      overflow-y: auto;
      overflow-x: hidden;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      touch-action: pan-y;
      padding-bottom: 4px;
    }

    .opt-row {
      flex: 0 0 auto;
      width: 100%;
      min-height: var(--m3e-opt-height);
      padding: 12px 22px;
      border: 0;
      border-radius: 16px;
      background: var(--md-sys-color-surface-container-high, #282930);
      color: var(--md-sys-color-on-surface, #e3e2e6);
      font: inherit;
      font-size: 15.5px;
      font-weight: 500;
      line-height: 21px;
      text-align: left;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      touch-action: pan-y;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
      -webkit-user-select: none;
      transition:
        border-radius var(--m3e-opt-morph),
        background-color var(--m3e-opt-morph),
        color var(--m3e-opt-morph),
        transform 180ms cubic-bezier(0.2, 0, 0, 1);
    }

    .opt-row::before {
      content: '';
      position: absolute;
      inset: 0;
      background: currentColor;
      opacity: 0;
      pointer-events: none;
      transition: opacity 150ms cubic-bezier(0.2, 0, 0, 1);
    }

    .opt-row:hover::before {
      opacity: 0.06;
    }

    .opt-row:active {
      transform: scale(0.985);
    }

    .opt-row:active::before {
      opacity: 0.1;
    }

    .opt-row:focus-visible {
      outline: 2px solid var(--md-sys-color-primary, #b1c5ff);
      outline-offset: 2px;
    }

    /* Active Pill Morph: exact half of row height for smooth 320ms interpolation */
    .opt-row.is-selected {
      border-radius: calc(var(--m3e-opt-height) / 2);
      font-weight: 600;
    }

    /* Variant A (Standard): Dynamic Home Assistant tonal container */
    .opt-row.is-standard.is-selected {
      background: var(
        --md-sys-color-secondary-container,
        var(--md-sys-color-primary-container, #384359)
      );
      color: var(
        --md-sys-color-on-secondary-container,
        var(--md-sys-color-on-primary-container, #dce2f9)
      );
    }

    /* Variant B (Climate hvac_modes): Semantic HA HVAC colors with adaptive contrast */
    .opt-row.is-climate.is-selected.tone-heat {
      background: color-mix(
        in srgb,
        var(--state-climate-heat-color, #ff8100) 28%,
        var(--md-sys-color-surface-container-high, #282930)
      );
      color: color-mix(
        in srgb,
        var(--state-climate-heat-color, #ff8100) 18%,
        var(--md-sys-color-on-surface, #e3e2e6)
      );
    }

    .opt-row.is-climate.is-selected.tone-cool {
      background: color-mix(
        in srgb,
        var(--state-climate-cool-color, #2b9af9) 28%,
        var(--md-sys-color-surface-container-high, #282930)
      );
      color: color-mix(
        in srgb,
        var(--state-climate-cool-color, #2b9af9) 18%,
        var(--md-sys-color-on-surface, #e3e2e6)
      );
    }

    .opt-row.is-climate.is-selected.tone-auto {
      background: var(--md-sys-color-primary-container, #2e4379);
      color: var(--md-sys-color-on-primary-container, #dae2ff);
    }

    .opt-row.is-climate.is-selected.tone-dry {
      background: color-mix(
        in srgb,
        var(--state-climate-dry-color, #efbd07) 26%,
        var(--md-sys-color-surface-container-high, #282930)
      );
      color: color-mix(
        in srgb,
        var(--state-climate-dry-color, #efbd07) 16%,
        var(--md-sys-color-on-surface, #e3e2e6)
      );
    }

    .opt-row.is-climate.is-selected.tone-fan {
      background: var(--md-sys-color-secondary-container, #384359);
      color: var(--md-sys-color-on-secondary-container, #dce2f9);
    }

    .opt-row.is-climate.is-selected.tone-off {
      background: var(--md-sys-color-surface-container-highest, #353740);
      color: var(--md-sys-color-on-surface, #e3e2e6);
    }

    .opt-leading {
      display: flex;
      align-items: center;
      gap: 14px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .opt-icon {
      flex: 0 0 24px;
      width: 24px;
      height: 24px;
      display: grid;
      place-items: center;
      color: currentColor;
      --mdc-icon-size: 22px;
    }

    .opt-icon svg,
    .opt-icon ha-icon,
    .opt-icon ha-state-icon {
      width: 22px;
      height: 22px;
    }

    .opt-label {
      flex: 1 1 auto;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      word-break: break-word;
    }

    /* Variant A Trailing Radio Button */
    .opt-radio {
      flex: 0 0 22px;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid var(--md-sys-color-on-surface-variant, #c4c6d0);
      display: grid;
      place-items: center;
      transition: border-color var(--m3e-opt-morph);
    }

    .opt-radio.is-checked {
      border-color: currentColor;
    }

    .opt-radio-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: currentColor;
      transform: scale(0);
      opacity: 0;
      transition:
        transform var(--m3e-opt-morph),
        opacity var(--m3e-opt-morph);
    }

    .opt-radio.is-checked .opt-radio-dot {
      transform: scale(1);
      opacity: 1;
    }

    /* Variant B Trailing Checkmark (visible only when active) */
    .opt-check {
      flex: 0 0 22px;
      width: 22px;
      height: 22px;
      display: grid;
      place-items: center;
      color: currentColor;
      opacity: 0;
      transform: scale(0.6);
      transition:
        opacity var(--m3e-opt-morph),
        transform var(--m3e-opt-morph);
    }

    .opt-check.is-visible {
      opacity: 1;
      transform: scale(1);
    }

    .opt-check svg {
      width: 20px;
      height: 20px;
    }

    @media (max-width: 600px) {
      :host {
        --m3e-opt-height: 64px;
      }

      .opt-row {
        padding: 10px 20px;
      }
    }
  `;
Ut([
  A({ attribute: !1 })
], St.prototype, "options", 2);
Ut([
  A({ type: String })
], St.prototype, "selectedValue", 2);
Ut([
  A({ type: String })
], St.prototype, "variant", 2);
Ut([
  A({ type: String })
], St.prototype, "sheetTitle", 2);
Ut([
  A({ type: Boolean })
], St.prototype, "showHandle", 2);
Ut([
  A({ type: Boolean })
], St.prototype, "caseInsensitive", 2);
Ut([
  A({ type: String })
], St.prototype, "ariaLabel", 2);
St = Ut([
  U("m3e-option-selector")
], St);
var La = Object.defineProperty, Na = Object.getOwnPropertyDescriptor, re = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Na(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && La(e, i, r), r;
};
let Mt = class extends H {
  constructor() {
    super(...arguments), this._pressed = !1, this._selectorOpen = !1;
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-assist-card",
      entity: t ? Object.keys(t.states).find(
        (i) => i.startsWith("input_select.") || i.startsWith("select.")
      ) : void 0,
      placeholder: "Chiedi a Home Assistant",
      pipeline_id: "preferred",
      start_listening: !1
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:text-short",
          title: "Content",
          schema: [
            { name: "placeholder", selector: { text: {} } },
            {
              name: "entity",
              selector: { entity: { domain: ["input_select", "select"] } }
            }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:gesture-tap",
          title: "Interactions",
          schema: [
            { name: "start_listening", selector: { boolean: {} } },
            { name: "pipeline_id", selector: { text: {} } }
          ]
        }
      ],
      computeLabel: (t) => ({
        placeholder: `Testo barra Assist (es. "Ask Corazza's" o "Chiedi a Casa")`,
        entity: "Selettore modalità casa (input_select / select per sostituire Home/Away di Google Home)",
        start_listening: "Avvia ascolto vocale subito (spento = apre chat testuale Assist)",
        pipeline_id: "Pipeline Assist (opzionale, default: preferred)"
      })[t.name] ?? t.name,
      computeHelper: (t) => {
        if (t.name === "entity")
          return "Collega un input_select (es. Casa / Fuori / Notte) al pulsante circolare a sinistra: al tap apre il selettore Material 3 Expressive come su Google Home.";
      }
    };
  }
  setConfig(t) {
    this._config = {
      placeholder: "Chiedi a Home Assistant",
      pipeline_id: "preferred",
      start_listening: !1,
      ...t
    };
  }
  getCardSize() {
    return 2;
  }
  getGridOptions() {
    return { rows: "auto", min_rows: 1, columns: 12, min_columns: 6 };
  }
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_pressed") || t.has("_selectorOpen"))
      return !0;
    if (t.has("hass") && this._config?.entity && this.hass) {
      const e = this.hass.states[this._config.entity];
      return e !== this._prevEntityState ? (this._prevEntityState = e, !0) : !1;
    }
    return !1;
  }
  get _modeEntity() {
    if (!(!this.hass || !this._config?.entity))
      return this.hass.states[this._config.entity];
  }
  get _options() {
    const t = this._modeEntity?.attributes.options;
    return Array.isArray(t) ? t.map(String) : [];
  }
  _openAssist() {
    const t = {
      tap_action: {
        action: "assist",
        pipeline_id: this._config?.pipeline_id || "preferred",
        start_listening: !!this._config?.start_listening
      }
    };
    this.dispatchEvent(
      new CustomEvent("hass-action", {
        bubbles: !0,
        composed: !0,
        detail: {
          config: t,
          action: "tap"
        }
      })
    );
  }
  disconnectedCallback() {
    super.disconnectedCallback(), tt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._selectorOpen = !1;
    });
  }
  async openModeSelector(t) {
    if (t?.stopPropagation(), !this._modeEntity || this._options.length === 0) return;
    if (this._selectorOpen && this._dialogEl?.open) {
      let s = !0;
      try {
        s = this._dialogEl.matches(":modal");
      } catch {
      }
      if (s) return;
      this._selectorOpen = !1;
    }
    window.getSelection()?.removeAllRanges(), this._selectorOpen = !0, await this.updateComplete;
    const e = this._dialogEl, i = this._dialogSurfaceEl;
    if (!e) {
      this._selectorOpen = !1;
      return;
    }
    Ft(e, i, {
      onRequestClose: () => this.closeModeSelector(),
      onForceReset: () => {
        this._selectorOpen = !1;
      }
    });
  }
  closeModeSelector() {
    Vt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._selectorOpen = !1;
    });
  }
  _selectOption(t) {
    if (!this.hass || !this._config?.entity) return;
    const e = this._config.entity.split(".")[0];
    this.hass.callService(e, "select_option", {
      entity_id: this._config.entity,
      option: t
    }), window.setTimeout(() => this.closeModeSelector(), 160);
  }
  _renderOptionIcon(t, e) {
    const i = t.toLowerCase();
    return i.includes("away") || i.includes("fuori") || i.includes("assent") || i.includes("out") || i.includes("vacanz") ? p`
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M10 3 2 9v12h7v-2H4v-9l6-4.5L15 9.25V11h2V8.25L10 3Zm7 10a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm0 6c-2.67 0-5 1.34-5 3v1h10v-1c0-1.66-2.33-3-5-3Z"
          />
        </svg>
      ` : i.includes("night") || i.includes("nott") || i.includes("sleep") ? p`
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12.3 4.9a7 7 0 0 0 6.8 9.2A8 8 0 1 1 12.3 4.9Z"
          />
        </svg>
      ` : e ? p`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 3 3 10v11h18V10l-9-7Zm0 5.5a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Zm4.5 9.5h-9v-.75c0-1.5 3-2.25 4.5-2.25s4.5.75 4.5 2.25V18Z"
            />
          </svg>
        ` : p`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 3 3 10v11h18V10l-9-7Zm7 16H5v-8l7-5.44L19 11v8Zm-7-9.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-4 7.5h8v-.5c0-1.33-2.67-2-4-2s-4 .67-4 2v.5Z"
            />
          </svg>
        `;
  }
  render() {
    if (!this._config) return g;
    const t = this._modeEntity, e = t?.state ?? "", i = !!(t && this._options.length > 0), s = this._config.placeholder?.trim() || "Chiedi a Home Assistant";
    return p`
      <ha-card
        class="assist-bar ${this._pressed ? "is-pressed" : ""}"
        role="button"
        tabindex="0"
        aria-label=${s}
        @pointerdown=${(r) => {
      r.button === 0 && (this._pressed = !0);
    }}
        @pointerup=${() => this._pressed = !1}
        @pointerleave=${() => this._pressed = !1}
        @pointercancel=${() => this._pressed = !1}
        @click=${() => this._openAssist()}
        @keydown=${(r) => {
      (r.key === "Enter" || r.key === " ") && (r.preventDefault(), this._openAssist());
    }}
      >
        <div class="state-layer" aria-hidden="true"></div>

        <div class="bar-inner">
          ${i ? p`
                <button
                  type="button"
                  class="mode-dot-btn"
                  title=${`${t.attributes.friendly_name ?? "Modalità"}: ${e}`}
                  aria-label=${`Cambia modalità (${e})`}
                  @pointerdown=${(r) => r.stopPropagation()}
                  @click=${(r) => this.openModeSelector(r)}
                >
                  ${this._renderOptionIcon(e, !0)}
                </button>
              ` : p`
                <span class="mode-dot-static" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="m19 9 1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9Zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5Z"
                    />
                  </svg>
                </span>
              `}

          <span class="bar-placeholder">${s}</span>
        </div>
      </ha-card>

      <dialog
        class="mode-dialog"
        @click=${(r) => {
      r.target === this._dialogEl && this.closeModeSelector();
    }}
        @cancel=${(r) => {
      r.preventDefault(), this.closeModeSelector();
    }}
        @touchmove=${(r) => Bt(r, this._dialogEl)}
      >
        ${this._selectorOpen && i ? p`
              <div class="dialog-surface">
                <m3e-option-selector
                  variant="standard"
                  .caseInsensitive=${!1}
                  .sheetTitle=${t.attributes.friendly_name || "Modalità casa"}
                  .options=${this._options.map((r) => ({ value: r, label: r }))}
                  .selectedValue=${e}
                  @m3e-select=${(r) => this._selectOption(r.detail.value)}
                  @m3e-close=${() => this.closeModeSelector()}
                ></m3e-option-selector>
              </div>
            ` : g}
      </dialog>
    `;
  }
};
Mt.styles = [
  K,
  B`
      :host {
        display: block;
        width: 100%;
        min-width: min(260px, 100%);
        flex: 1 1 100%;
      }

      /* =====================================================================
         1. GOOGLE HOME ASK / ASSIST BAR
         ===================================================================== */
      .assist-bar {
        height: 100%;
        min-height: 56px;
        border-radius: var(--m3e-corner-full);
        cursor: pointer;
        outline: none;
        background: var(--ha-card-background, var(--md-sys-color-surface-container-high, #ececef));
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default);
      }

      .assist-bar.is-pressed {
        transform: scale(var(--m3e-press-scale-card, 0.978));
      }

      .assist-bar:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 2px;
      }

      .state-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: currentColor;
        opacity: 0;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .assist-bar:hover .state-layer {
        opacity: 0.05;
      }

      .bar-inner {
        position: relative;
        z-index: 1;
        min-height: 56px;
        padding: 8px 20px 8px 8px;
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .mode-dot-btn,
      .mode-dot-static {
        flex: 0 0 40px;
        width: 40px;
        height: 40px;
        border: 0;
        border-radius: var(--m3e-corner-full);
        display: grid;
        place-items: center;
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #1b1b1f) 7%,
          transparent
        );
        color: var(--md-sys-color-on-surface, #1b1b1f);
      }

      .mode-dot-btn {
        cursor: pointer;
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-fast);
      }

      .mode-dot-btn:hover {
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #1b1b1f) 13%,
          transparent
        );
      }

      .mode-dot-btn:active {
        transform: scale(0.9);
      }

      .mode-dot-btn svg,
      .mode-dot-static svg {
        width: 22px;
        height: 22px;
      }

      .bar-placeholder {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 16px;
        font-weight: 400;
        color: var(--md-sys-color-on-surface, #1b1b1f);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        pointer-events: none;
      }

      /* =====================================================================
         2. MATERIAL 3 EXPRESSIVE MODE SELECTOR (Bottom Sheet Mobile / Popup PC)
         ===================================================================== */
      dialog.mode-dialog {
        margin: auto;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        overflow: visible;
        max-width: min(410px, calc(100vw - 24px));
        max-height: calc(100dvh - 24px);
        width: 100%;
        overscroll-behavior: contain;
        touch-action: none;
        color: var(--md-sys-color-on-surface, #1b1b1f);
      }

      dialog.mode-dialog::backdrop {
        background: color-mix(in srgb, var(--md-sys-color-scrim, #000000) 52%, transparent);
      }

      .dialog-surface {
        position: relative;
        isolation: isolate;
        background: var(--md-sys-color-surface, #faf8ff);
        color: var(--md-sys-color-on-surface, #1b1b1f);
        border-radius: 32px;
        clip-path: inset(0 round 32px);
        padding: 18px 20px 24px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        max-height: calc(100dvh - 24px);
        overflow: hidden;
        overscroll-behavior: contain;
        touch-action: pan-y;
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.28);
        user-select: none;
        -webkit-user-select: none;
      }

      .dialog-surface m3e-option-selector {
        flex: 1 1 auto;
        min-height: 0;
      }

      .sheet-handle {
        display: none;
        width: 36px;
        height: 4px;
        border-radius: 9999px;
        background: var(--md-sys-color-outline-variant, #c4c6d0);
        align-self: center;
        margin-bottom: 4px;
      }

      .dialog-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .dialog-title {
        font-size: 18px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .close-btn {
        flex: 0 0 40px;
        width: 40px;
        height: 40px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--md-sys-color-on-surface-variant, #44464f);
        display: grid;
        place-items: center;
        cursor: pointer;
      }

      .close-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .close-btn svg {
        width: 20px;
        height: 20px;
      }

      @media (max-width: 600px) {
        dialog.mode-dialog {
          position: fixed;
          inset: auto 0 0 0;
          margin: auto 0 0 0;
          max-width: 100vw;
          max-height: 100dvh;
          border-radius: 0;
          overflow: visible;
        }

        .dialog-surface {
          border-radius: 28px 28px 0 0;
          clip-path: inset(0 round 28px 28px 0 0);
          max-height: 100dvh;
          box-shadow: none;
          padding: 12px 16px calc(24px + env(safe-area-inset-bottom, 0px));
        }

        dialog.mode-dialog.is-fullscreen-sheet .dialog-surface {
          border-radius: 0;
          clip-path: none;
          padding-top: calc(12px + env(safe-area-inset-top, 0px));
        }

        .sheet-handle {
          display: block;
        }

        .dialog-header {
          display: none;
        }
      }

      .mode-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      /* M3 Expressive Shape Coding: Selected = Full Pill (9999px) + Primary Container; Unselected = 22px Neutral */
      .mode-row {
        width: 100%;
        min-height: 74px;
        padding: 16px 22px;
        border: 0;
        border-radius: 22px;
        background: var(--md-sys-color-surface-container-high, #ededf0);
        color: var(--md-sys-color-on-surface, #1b1b1f);
        font: inherit;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 18px;
        text-align: left;
        transition:
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .mode-row.is-selected {
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-primary-container, #dfe2ed);
        color: var(--md-sys-color-on-primary-container, #2b3248);
      }

      .mode-row:active {
        transform: scale(0.98);
      }

      .mode-row-icon {
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
      }

      .mode-row-icon svg {
        width: 24px;
        height: 24px;
      }

      .mode-row-label {
        flex: 1 1 auto;
        font-size: 16px;
        font-weight: 500;
      }

      .mode-row.is-selected .mode-row-label {
        font-weight: 600;
      }

      /* Material 3 Radio Indicator */
      .m3-radio {
        flex: 0 0 22px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        border: 2px solid var(--md-sys-color-on-surface-variant, #44464f);
        display: grid;
        place-items: center;
        transition: border-color var(--m3e-spring-effects-fast);
      }

      .m3-radio.checked {
        border-color: var(--md-sys-color-on-primary-container, #2b3248);
      }

      .m3-radio-dot {
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: var(--md-sys-color-on-primary-container, #2b3248);
        transform: scale(0);
        transition: transform var(--m3e-spring-spatial-fast);
      }

      .m3-radio.checked .m3-radio-dot {
        transform: scale(1);
      }
    `
];
re([
  A({ attribute: !1 })
], Mt.prototype, "hass", 2);
re([
  b()
], Mt.prototype, "_config", 2);
re([
  b()
], Mt.prototype, "_pressed", 2);
re([
  b()
], Mt.prototype, "_selectorOpen", 2);
re([
  z("dialog.mode-dialog")
], Mt.prototype, "_dialogEl", 2);
re([
  z(".dialog-surface")
], Mt.prototype, "_dialogSurfaceEl", 2);
Mt = re([
  U("m3e-assist-card")
], Mt);
function ue(t, e, i) {
  const s = t?.entity_id ?? "", r = s.split(".")[0], a = String(t?.attributes.device_class ?? "").toLowerCase(), o = String(t?.state ?? "").toLowerCase();
  return a === "outlet" ? e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm-3 9H7.5V7.5H9V11Zm7.5 0H15V7.5h1.5V11ZM12 16.5a1.5 1.5 0 0 1-1.5-1.5h3a1.5 1.5 0 0 1-1.5 1.5Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Zm-3-9H7.5V7.5H9V11Zm7.5 0H15V7.5h1.5V11ZM12 16.5a1.5 1.5 0 0 1-1.5-1.5h3a1.5 1.5 0 0 1-1.5 1.5Z"/></svg>` : r === "light" ? e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2Zm-3 18a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2Zm2 11.7-.5.35V16h-3v-1.95l-.5-.35a5 5 0 1 1 4 0ZM9 20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1Z"/></svg>` : r === "switch" || r === "input_boolean" ? e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-4 14H9V7h6v10Zm-4-8v3h2V9h-2Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm0 16H5V5h14v14ZM9 7h6v10H9V7Zm2 5v3h2v-3h-2Z"/></svg>` : a === "door" || a === "opening" || a === "garage_door" ? e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 19V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v14H3v2h18v-2h-2Zm-6-6h-2v-2h2v2Zm4 6h-2V5h2v14Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 19V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v14H3v2h18v-2h-2ZM7 19V5h10v14H7Zm8-8h-2v2h2v-2Z"/></svg>` : a === "window" ? e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 2v6h6V5H5Zm8 0v6h6V5h-6Zm-8 8v6h14v-6H5Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 2v6h6V5H5Zm8 0v6h6V5h-6Zm-8 8v6h6v-6H5Zm8 0v6h6v-6h-6Z"/></svg>` : r === "lock" || a === "lock" ? e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18 8h-1V6a5 5 0 0 0-9.58-2l1.84.78A3 3 0 0 1 15 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2Zm-6 9a2 2 0 1 1 2-2 2 2 0 0 1-2 2Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2ZM9 6a3 3 0 0 1 6 0v2H9V6Zm9 14H6V10h12v10Zm-6-3a2 2 0 1 0-2-2 2 2 0 0 0 2 2Z"/></svg>` : r === "fan" ? e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 11a1 1 0 1 0 1 1 1 1 0 0 0-1-1Zm.5-9C17 2 17.1 5.57 14.73 6.75a3.36 3.36 0 0 0-1.62 2.47 3.17 3.17 0 0 1 1.23.91C18 8.13 22 8.92 22 12.5c0 4.5-3.58 4.6-4.75 2.23a3.44 3.44 0 0 0-2.5-1.62 3.24 3.24 0 0 1-.91 1.23c2 3.69 1.2 7.66-2.38 7.66C7 22 6.89 18.42 9.26 17.24a3.46 3.46 0 0 0 1.62-2.45 3.17 3.17 0 0 1-1.25-.92C5.94 15.85 2 15.07 2 11.5 2 7 5.54 6.89 6.72 9.26a3.39 3.39 0 0 0 2.48 1.61 3.24 3.24 0 0 1 .92-1.22C8.16 5.95 8.92 2 12.5 2Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 9.8C12 6.5 14.5 4 15.8 5.4c1 1.1-.5 3.4-2.1 4.8M14.2 12c3.3 0 5.8 2.5 4.4 3.8-1.1 1-3.4-.5-4.8-2.1M12 14.2c0 3.3-2.5 5.8-3.8 4.4-1-1.1.5-3.4 2.1-4.8M9.8 12c-3.3 0-5.8-2.5-4.4-3.8 1.1-1 3.4.5 4.8 2.1"/></svg>` : r === "climate" || i === "climate" ? o === "heat" || o === "heating" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 19c1.5-2 1.5-4 0-6s-1.5-4 0-6M12 19c1.5-2 1.5-4 0-6s-1.5-4 0-6M17 19c1.5-2 1.5-4 0-6s-1.5-4 0-6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" fill="none"/></svg>` : o === "cool" || o === "cooling" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 2h2v4.17l2.59-2.58L17 5l-4 4v2h2l4-4 1.41 1.41L17.83 11H22v2h-4.17l2.58 2.59L19 17l-4-4h-2v2l4 4-1.41 1.41L13 17.83V22h-2v-4.17l-2.59 2.58L7 19l4-4v-2H9l-4 4-1.41-1.41L6.17 13H2v-2h4.17L3.59 8.41 5 7l4 4h2V9L7 5l1.41-1.41L11 6.17V2Z"/></svg>` : e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 14a4 4 0 1 1 4-4 4 4 0 0 1-4 4Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Zm0-12a4 4 0 1 0 4 4 4 4 0 0 0-4-4Z"/></svg>` : a === "tv" || r === "remote" || i === "remote" ? e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5v2h8v-2h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5v2h8v-2h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm0 14H3V5h18v12Z"/></svg>` : r === "media_player" || i === "media" ? e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02ZM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77Z"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M1 18v3h3a3 3 0 0 0-3-3Zm0-4v2a5 5 0 0 1 5 5h2a7 7 0 0 0-7-7Zm0-4v2a9 9 0 0 1 9 9h2A11 11 0 0 0 1 10Zm20-7H3a2 2 0 0 0-2 2v3h2V5h18v14h-7v2h7a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z"/></svg>` : r === "weather" ? o === "sunny" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.9"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>` : o === "clear-night" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M20.2 14.4A8.2 8.2 0 0 1 9.6 3.8a8.5 8.5 0 1 0 10.6 10.6Z"/></svg>` : o === "rainy" || o === "pouring" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M6.8 15.5h10.4a3.6 3.6 0 0 0 .5-7.16A5.4 5.4 0 0 0 7.2 7.2a4.1 4.1 0 0 0-.4 8.3ZM8.5 18.2l-.9 2.3M12.5 18.2l-.9 2.3M16.5 18.2l-.9 2.3"/></svg>` : o === "lightning" || o === "lightning-rainy" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M6.8 15.5h2.4M15.4 15.5h1.8a3.6 3.6 0 0 0 .5-7.16A5.4 5.4 0 0 0 7.2 7.2a4.1 4.1 0 0 0-.4 8.3ZM13 12.5l-2 4.2h2.6l-1.6 3.8"/></svg>` : o === "snowy" || o === "snowy-rainy" || o === "hail" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M6.8 15.5h10.4a3.6 3.6 0 0 0 .5-7.16A5.4 5.4 0 0 0 7.2 7.2a4.1 4.1 0 0 0-.4 8.3Z"/><circle cx="8.5" cy="19.2" r="1.1" fill="currentColor"/><circle cx="12.5" cy="19.2" r="1.1" fill="currentColor"/><circle cx="16.5" cy="19.2" r="1.1" fill="currentColor"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M6.8 18h10.4a3.8 3.8 0 0 0 .6-7.55A5.6 5.6 0 0 0 7.1 9.1 4.4 4.4 0 0 0 6.8 18Z"/></svg>` : a === "aqi" || a === "pm25" || a === "pm10" || a === "carbon_dioxide" || a === "volatile_organic_compounds" || s.includes("aqi") || s.includes("air_quality") ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 8.2c2.2-1.8 4.4-1.8 6.6 0s4.4 1.8 6.6 0 2.2-1.3 2.8-.8M4 12.2c2.2-1.8 4.4-1.8 6.6 0s4.4 1.8 6.6 0 2.2-1.3 2.8-.8M4 16.2c2.2-1.8 4.4-1.8 6.6 0s4.4 1.8 6.6 0 2.2-1.3 2.8-.8"/></svg>` : a === "temperature" || s.includes("temp") ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0Zm-3-9a1 1 0 0 1 1 1v4h-2V5a1 1 0 0 1 1-1Z"/></svg>` : a === "humidity" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69Z"/></svg>` : a === "power" || a === "energy" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66l.19-.35L13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15L11 21Z"/></svg>` : a === "illuminance" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-1-5h2v3h-2V2Zm0 17h2v3h-2v-3ZM2 11h3v2H2v-2Zm17 0h3v2h-3v-2ZM4.93 6.34l1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12Zm10.61 10.61 1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12ZM17.66 4.93l1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12ZM6.34 19.07l-1.41-1.41 2.12-2.12 1.41 1.41-2.12 2.12Z"/></svg>` : a === "battery" ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.67 4H14V2h-4v2H8.33A1.33 1.33 0 0 0 7 5.33v15.33A1.34 1.34 0 0 0 8.33 22h7.33A1.34 1.34 0 0 0 17 20.67V5.33A1.33 1.33 0 0 0 15.67 4Z"/></svg>` : e ? p`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.8" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M5.5 7.5a7 7 0 0 0 0 9M18.5 7.5a7 7 0 0 1 0 9"/></svg>` : p`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M5.8 7.8a6.8 6.8 0 0 0 0 8.4M18.2 7.8a6.8 6.8 0 0 1 0 8.4"/></svg>`;
}
function mt(t) {
  const e = (t || "").trim();
  return e ? e.startsWith("#") || e.startsWith("/") ? e.toLowerCase() : `#${e.toLowerCase()}` : "";
}
function za(t) {
  const e = mt(t);
  return e ? (window.__m3ePopupRegistry = window.__m3ePopupRegistry || /* @__PURE__ */ new Set(), window.__m3ePopupRegistry.add(e), e) : "";
}
function Rs(t) {
  !t || !window.__m3ePopupRegistry || window.__m3ePopupRegistry.delete(t);
}
function me(t, e, i) {
  const s = (i || "").trim();
  if (!s) return;
  const r = mt(s);
  if (r && window.__m3ePopupRegistry?.has(r)) {
    if (s.startsWith("#")) {
      const n = window.location.href;
      window.history.pushState(null, "", s), window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL: n, newURL: window.location.href }));
    }
    window.dispatchEvent(new CustomEvent("m3e-popup-open", { detail: { target: r } }));
    return;
  }
  if (s.startsWith("#")) {
    const n = window.location.href;
    window.history.pushState(null, "", s), window.dispatchEvent(new CustomEvent("location-changed", { bubbles: !0, composed: !0 })), window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL: n, newURL: window.location.href })), window.dispatchEvent(new CustomEvent("m3e-popup-open", { detail: { target: r } }));
    return;
  }
  if (s.startsWith("script.") && e) {
    e.callService("script", "turn_on", { entity_id: s });
    return;
  }
  const a = s.startsWith("service:") ? s.slice(8).trim() : s;
  if (/^[a-z0-9_]+\.[a-z0-9_]+$/i.test(a) && !a.startsWith("/") && e) {
    const [n, l] = a.split(".");
    e.callService(n, l, {});
    return;
  }
  const o = window.location.href;
  window.history.pushState(null, "", s), t.dispatchEvent(
    new CustomEvent("location-changed", {
      bubbles: !0,
      composed: !0,
      detail: { replace: !1 }
    })
  ), window.dispatchEvent(new CustomEvent("location-changed", { bubbles: !0, composed: !0 })), s.includes("#") && window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL: o, newURL: window.location.href }));
}
const Ra = {
  en: {
    close: "Close",
    done: "Done",
    offline: "Offline",
    unavailable: "Unavailable",
    on: "On",
    off: "Off",
    turn_on: "Turn on",
    turn_off: "Turn off",
    started: "Started",
    history: "Activity history",
    history_tooltip: "Home Assistant activity history",
    more_options: "More options",
    ha_details: "Home Assistant details",
    now_playing: "Now playing",
    playing: "Playing",
    nothing_playing: "Nothing playing",
    sources: "Sources",
    stop_casting: "Stop casting",
    cast: "Cast",
    close_cast: "Close Cast",
    mute: "Mute",
    unmute: "Unmute",
    muted: "Muted",
    shuffle: "Shuffle",
    repeat: "Repeat",
    previous: "Previous",
    next: "Next",
    play: "Play",
    pause: "Pause",
    indoor: "Indoor",
    outdoor_temperature: "Outdoor temperature",
    humidity: "Humidity",
    media_controls: "Media & Controls",
    loading_features: "Loading Features editor…",
    features_unavailable: "Features editor requires Home Assistant 2025.2+.",
    home: "Home",
    away: "Away"
  },
  it: {
    close: "Chiudi",
    done: "Fatto",
    offline: "Offline",
    unavailable: "Non disponibile",
    on: "On",
    off: "Off",
    turn_on: "Accendi",
    turn_off: "Spegni",
    started: "Avviata",
    history: "Cronologia attività",
    history_tooltip: "Cronologia attività Home Assistant",
    more_options: "Altre opzioni",
    ha_details: "Dettagli Home Assistant",
    now_playing: "In riproduzione",
    playing: "In riproduzione",
    nothing_playing: "Nessuna riproduzione",
    sources: "Sorgenti",
    stop_casting: "Interrompi cast",
    cast: "Cast",
    close_cast: "Chiudi Cast",
    mute: "Muto",
    unmute: "Riattiva audio",
    muted: "Muto",
    shuffle: "Casuale",
    repeat: "Ripeti",
    previous: "Precedente",
    next: "Successivo",
    play: "Riproduci",
    pause: "Pausa",
    indoor: "Interno",
    outdoor_temperature: "Temperatura esterna",
    humidity: "Umidità",
    media_controls: "Media & Controlli",
    loading_features: "Caricamento editor Features…",
    features_unavailable: "L’editor Features richiede Home Assistant 2025.2+.",
    home: "Casa",
    away: "Fuori casa"
  }
};
function ps(t) {
  return (t?.language ?? "en").toLowerCase().startsWith("it") ? "it" : "en";
}
function P(t, e) {
  return Ra[ps(t)][e];
}
var Ha = Object.defineProperty, Ba = Object.getOwnPropertyDescriptor, Ti = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ba(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Ha(e, i, r), r;
};
let fe = class extends H {
  constructor() {
    super(...arguments), this._expandedIndex = 0, this._onItemMoved = (t) => {
      if (t.stopPropagation(), !this._config) return;
      const { oldIndex: e, newIndex: i } = t.detail, s = [...this._config.items ?? []];
      if (e < 0 || i < 0 || e >= s.length || i >= s.length || e === i)
        return;
      const [r] = s.splice(e, 1);
      s.splice(i, 0, r), this._expandedIndex === e ? this._expandedIndex = i : this._expandedIndex > e && this._expandedIndex <= i ? this._expandedIndex -= 1 : this._expandedIndex < e && this._expandedIndex >= i && (this._expandedIndex += 1), this._emitConfig({ ...this._config, items: s });
    }, this._computeItemLabel = (t) => (this._isIt ? {
      entity: "Entità",
      attribute: "Attributo valore (vuoto = stato)",
      secondary_attribute: "Attributo extra etichetta (es. AQI • Valore)",
      name: "Nome personalizzato",
      unit: "Unità / Suffisso (es. °)",
      icon: "Icona personalizzata (vuoto = M3 auto)",
      tap_action: "Azione al tap",
      navigation_path: "Percorso (/lovelace/..., #popup, script.*)"
    } : {
      entity: "Entity",
      attribute: "Value attribute (empty = state)",
      secondary_attribute: "Secondary label attribute (e.g. AQI • Value)",
      name: "Custom name",
      unit: "Unit / Suffix (e.g. °)",
      icon: "Custom icon (empty = M3 auto)",
      tap_action: "Tap action",
      navigation_path: "Navigation path (/lovelace/..., #popup, script.*)"
    })[t.name] ?? t.name, this._computeAppearanceLabel = (t) => t.name === "transparent" ? this._isIt ? "Sfondo trasparente (integrato nella dashboard)" : "Transparent background (blend into dashboard)" : t.name;
  }
  setConfig(t) {
    const e = Array.isArray(t.items) ? t.items.map((i) => ({ ...i })) : [];
    this._config = {
      ...t,
      items: e
    }, this._expandedIndex >= e.length && (this._expandedIndex = e.length > 0 ? e.length - 1 : -1);
  }
  get _isIt() {
    return ps(this.hass) === "it";
  }
  _emitConfig(t) {
    this._config = t, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _onAppearanceChanged(t) {
    if (!this._config) return;
    const e = t.detail.value;
    this._emitConfig({
      ...this._config,
      transparent: e.transparent
    });
  }
  _onItemChanged(t, e) {
    if (!this._config) return;
    const i = [...this._config.items ?? []], s = {
      ...i[t],
      ...e.detail.value
    };
    s.name || delete s.name, s.attribute || delete s.attribute, s.secondary_attribute || delete s.secondary_attribute, s.icon || delete s.icon, s.unit || delete s.unit, s.navigation_path || delete s.navigation_path, i[t] = s, this._emitConfig({ ...this._config, items: i });
  }
  _addItem() {
    if (!this._config) return;
    const t = [...this._config.items ?? [], { entity: "", tap_action: "more-info" }];
    this._expandedIndex = t.length - 1, this._emitConfig({ ...this._config, items: t });
  }
  _removeItem(t, e) {
    if (e.stopPropagation(), !this._config) return;
    const i = [...this._config.items ?? []];
    i.splice(t, 1), this._expandedIndex === t ? this._expandedIndex = i.length > 0 ? Math.min(t, i.length - 1) : -1 : this._expandedIndex > t && (this._expandedIndex -= 1), this._emitConfig({ ...this._config, items: i });
  }
  _toggleRow(t) {
    this._expandedIndex = this._expandedIndex === t ? -1 : t;
  }
  _onHeaderKeyDown(t, e) {
    (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this._toggleRow(t));
  }
  _buildItemSchema(t) {
    const e = this._isIt, i = [];
    t.entity && i.push({
      type: "grid",
      name: "",
      schema: [
        {
          name: "attribute",
          selector: { attribute: { entity_id: t.entity } }
        },
        {
          name: "secondary_attribute",
          selector: { attribute: { entity_id: t.entity } }
        }
      ]
    }), i.push({ name: "unit", selector: { text: {} } });
    const s = [
      {
        name: "tap_action",
        selector: {
          select: {
            mode: "dropdown",
            options: e ? [
              { value: "more-info", label: "Dettagli entità (More-info)" },
              { value: "toggle", label: "Toggle stato" },
              { value: "navigate", label: "Naviga / Apri Pop-up (#hash)" },
              { value: "none", label: "Nessuna azione" }
            ] : [
              { value: "more-info", label: "More info" },
              { value: "toggle", label: "Toggle" },
              { value: "navigate", label: "Navigate / Open Popup (#hash)" },
              { value: "none", label: "None" }
            ]
          }
        }
      }
    ];
    return t.tap_action === "navigate" && s.push({ name: "navigation_path", selector: { navigation: {} } }), [
      { name: "entity", required: !0, selector: { entity: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ]
      },
      {
        type: "expandable",
        name: "",
        flatten: !0,
        title: e ? "Dati e formattazione" : "Data & formatting",
        schema: i
      },
      {
        type: "expandable",
        name: "",
        flatten: !0,
        title: e ? "Interazioni" : "Interactions",
        schema: s
      }
    ];
  }
  _itemTitle(t, e) {
    return t.name ? t.name : t.entity ? this.hass?.states[t.entity]?.attributes.friendly_name || t.entity : this._isIt ? `Entità #${e + 1}` : `Entity #${e + 1}`;
  }
  render() {
    if (!this.hass || !this._config) return g;
    const t = this._config.items ?? [], e = this._isIt;
    return p`
      <div class="editor-root">
        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:format-list-bulleted"></ha-icon>
          <span slot="header">${e ? `Entità (${t.length})` : `Entities (${t.length})`}</span>
          <div class="panel-body">
            ${t.length === 0 ? p`
                  <div class="empty-hint">
                    ${e ? "Nessuna entità aggiunta." : "No entities added yet."}
                  </div>
                ` : p`
                  <ha-sortable handle-selector=".drag-handle" @item-moved=${this._onItemMoved}>
                    <div class="items-list">
                      ${t.map((i, s) => {
      const r = this._expandedIndex === s, a = i.entity ? this.hass?.states[i.entity] : void 0, o = {
        entity: i.entity ?? "",
        attribute: i.attribute ?? "",
        secondary_attribute: i.secondary_attribute ?? "",
        name: i.name ?? "",
        unit: i.unit ?? "",
        icon: i.icon ?? "",
        tap_action: i.tap_action ?? "more-info",
        navigation_path: i.navigation_path ?? ""
      };
      return p`
                          <div class="item-row ${r ? "is-expanded" : ""}">
                            <div
                              class="item-header"
                              role="button"
                              tabindex="0"
                              aria-expanded=${r ? "true" : "false"}
                              @click=${() => this._toggleRow(s)}
                              @keydown=${(n) => this._onHeaderKeyDown(s, n)}
                            >
                              <div class="drag-handle" @click=${(n) => n.stopPropagation()}>
                                <ha-icon icon="mdi:drag"></ha-icon>
                              </div>

                              <div class="item-icon" aria-hidden="true">
                                ${i.icon ? p`<ha-icon .icon=${i.icon}></ha-icon>` : a ? p`<ha-state-icon
                                        .hass=${this.hass}
                                        .stateObj=${a}
                                      ></ha-state-icon>` : p`<ha-icon icon="mdi:circle-outline"></ha-icon>`}
                              </div>

                              <div class="item-summary">
                                <span class="item-title">${this._itemTitle(i, s)}</span>
                                <span class="item-sub">
                                  ${i.entity ? i.attribute ? `${i.entity} · ${i.attribute}` : i.entity : e ? "Seleziona un’entità" : "Select an entity"}
                                </span>
                              </div>

                              <div class="item-actions">
                                <ha-icon-button
                                  class="row-action"
                                  .label=${r ? e ? "Comprimi" : "Collapse" : e ? "Modifica" : "Edit"}
                                  @click=${(n) => {
        n.stopPropagation(), this._toggleRow(s);
      }}
                                >
                                  <ha-icon
                                    icon=${r ? "mdi:chevron-up" : "mdi:chevron-down"}
                                  ></ha-icon>
                                </ha-icon-button>
                                <ha-icon-button
                                  class="row-action danger"
                                  .label=${e ? "Rimuovi" : "Remove"}
                                  @click=${(n) => this._removeItem(s, n)}
                                >
                                  <ha-icon icon="mdi:delete-outline"></ha-icon>
                                </ha-icon-button>
                              </div>
                            </div>

                            ${r ? p`
                                  <div class="item-body">
                                    <ha-form
                                      .hass=${this.hass}
                                      .data=${o}
                                      .schema=${this._buildItemSchema(i)}
                                      .computeLabel=${this._computeItemLabel}
                                      @value-changed=${(n) => this._onItemChanged(s, n)}
                                    ></ha-form>
                                  </div>
                                ` : g}
                          </div>
                        `;
    })}
                    </div>
                  </ha-sortable>
                `}

            <div class="add-row">
              <ha-button appearance="filled" size="small" @click=${this._addItem}>
                <ha-icon slot="start" icon="mdi:plus"></ha-icon>
                ${e ? "Aggiungi entità" : "Add entity"}
              </ha-button>
            </div>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:palette-outline"></ha-icon>
          <span slot="header">${e ? "Aspetto" : "Appearance"}</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${{ transparent: this._config.transparent !== !1 }}
              .schema=${[{ name: "transparent", selector: { boolean: {} } }]}
              .computeLabel=${this._computeAppearanceLabel}
              @value-changed=${this._onAppearanceChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>
      </div>
    `;
  }
};
fe.styles = B`
    :host {
      display: block;
    }

    .editor-root {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    ha-expansion-panel {
      display: block;
      --expansion-panel-summary-padding: 0 16px;
      --expansion-panel-content-padding: 0;
    }

    .panel-body {
      padding: 12px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .empty-hint {
      font-size: 13px;
      color: var(--secondary-text-color);
      padding: 4px 2px;
    }

    .items-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .item-row {
      border-radius: var(--ha-border-radius-lg, 12px);
      border: 1px solid var(--outline-color, var(--divider-color));
      background: var(--card-background-color, transparent);
      overflow: hidden;
      transition: border-color 150ms ease;
    }

    .item-row.is-expanded {
      border-color: var(--primary-color);
    }

    .item-header {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 52px;
      padding: 4px 6px 4px 8px;
      cursor: pointer;
      user-select: none;
    }

    .item-header:hover {
      background: var(--secondary-background-color, rgba(128, 128, 128, 0.06));
    }

    .drag-handle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 36px;
      color: var(--secondary-text-color);
      cursor: grab;
      flex-shrink: 0;
      --mdc-icon-size: 20px;
    }

    .drag-handle:active {
      cursor: grabbing;
    }

    .item-icon {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--secondary-background-color, rgba(128, 128, 128, 0.12));
      color: var(--secondary-text-color);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      --mdc-icon-size: 19px;
    }

    .item-summary {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }

    .item-title {
      font-size: 14px;
      font-weight: 500;
      line-height: 1.3;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .item-sub {
      font-size: 12px;
      line-height: 1.3;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .item-actions {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .row-action {
      color: var(--secondary-text-color);
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 20px;
    }

    .row-action.danger:hover {
      color: var(--error-color);
    }

    .item-body {
      padding: 12px 14px 14px;
      border-top: 1px solid var(--divider-color);
    }

    .add-row {
      display: flex;
      justify-content: flex-start;
      padding-top: 2px;
    }
  `;
Ti([
  A({ attribute: !1 })
], fe.prototype, "hass", 2);
Ti([
  b()
], fe.prototype, "_config", 2);
Ti([
  b()
], fe.prototype, "_expandedIndex", 2);
fe = Ti([
  U("m3e-glance-card-editor")
], fe);
var Fa = Object.defineProperty, Va = Object.getOwnPropertyDescriptor, Ai = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Va(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Fa(e, i, r), r;
};
const Ua = /* @__PURE__ */ new Set([
  "on",
  "open",
  "opening",
  "unlocked",
  "detected",
  "home",
  "playing",
  "heat",
  "cool",
  "heat_cool",
  "auto",
  "dry",
  "fan_only",
  "active",
  "true"
]);
let ge = class extends H {
  constructor() {
    super(...arguments), this._isMouseDragging = !1, this._dragMoved = !1, this._dragStartX = 0, this._dragScrollLeft = 0;
  }
  setConfig(t) {
    if (!t)
      throw new Error("m3e-glance-card: configurazione mancante");
    this._config = {
      ...t,
      transparent: t.transparent !== !1,
      items: Array.isArray(t.items) ? t.items : []
    };
  }
  getCardSize() {
    return 2;
  }
  getGridOptions() {
    return {
      rows: "auto",
      min_rows: 2,
      columns: 12,
      min_columns: 6
    };
  }
  static getConfigElement() {
    return document.createElement("m3e-glance-card-editor");
  }
  static getStubConfig(t) {
    const e = t?.states ?? {}, i = Object.keys(e), s = [], r = i.find((n) => n.startsWith("weather."));
    r && s.push({ entity: r, unit: "°", tap_action: "more-info" });
    const a = i.find(
      (n) => n.startsWith("sensor.") && (e[n]?.attributes.device_class === "aqi" || e[n]?.attributes.device_class === "temperature" || n.includes("aqi"))
    );
    a && s.push({ entity: a, tap_action: "more-info" });
    const o = i.find(
      (n) => n.startsWith("sensor.") && e[n]?.attributes.device_class === "humidity" && n !== a
    );
    if (o && s.push({ entity: o, tap_action: "more-info" }), s.length === 0) {
      const n = i.find((l) => l.startsWith("sensor.") || l.startsWith("sun."));
      s.push({ entity: n ?? "sun.sun", tap_action: "more-info" });
    }
    return {
      type: "custom:m3e-glance-card",
      transparent: !0,
      items: s
    };
  }
  shouldUpdate(t) {
    if (!this._config) return !1;
    if (t.has("_config")) return !0;
    if (t.has("hass")) {
      const e = t.get("hass");
      if (!e || !this.hass) return !0;
      for (const i of this._config.items)
        if (i.entity && e.states[i.entity] !== this.hass.states[i.entity])
          return !0;
      return e.themes?.darkMode !== this.hass.themes?.darkMode;
    }
    return !0;
  }
  _formatRawValue(t) {
    if (t == null || t === "") return "—";
    const e = String(t).trim(), i = e.toLowerCase();
    if (i === "unavailable") return "Offline";
    if (i === "unknown" || i === "none") return "—";
    if (i === "on") return "On";
    if (i === "off") return "Off";
    if (i === "home") return "In casa";
    if (i === "not_home") return "Fuori";
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(e)) {
      const s = new Date(e);
      if (!Number.isNaN(s.getTime()))
        return s.toLocaleTimeString(this.hass?.language ?? "it-IT", {
          hour: "2-digit",
          minute: "2-digit"
        });
    }
    if (/^-?\d+\.\d+$/.test(e)) {
      const s = Number(e);
      if (!Number.isNaN(s))
        return Number.isInteger(s) ? String(s) : s.toFixed(1);
    }
    return e;
  }
  _getPrimaryValue(t, e) {
    if (!e) return "—";
    const i = e.entity_id.split(".")[0];
    let s, r = "";
    if (t.attribute)
      s = e.attributes[t.attribute], t.attribute === "temperature" || t.attribute === "current_temperature" ? r = "°" : (t.attribute === "humidity" || t.attribute === "battery_level") && (r = "%");
    else if (i === "weather" && e.attributes.temperature !== void 0)
      s = e.attributes.temperature, r = "°";
    else {
      s = e.state;
      const n = e.attributes.unit_of_measurement;
      typeof n == "string" && n.trim() && (r = n.trim());
    }
    const a = this._formatRawValue(s);
    if (a === "—" || a === "Offline") return a;
    const o = t.unit !== void 0 ? t.unit : r;
    return o ? o === "°" || o === "%" || o === "°C" || o === "°F" ? `${a}${o}` : `${a} ${o}` : a;
  }
  _getSecondaryLabel(t, e) {
    const i = t.name || e?.attributes.friendly_name || t.entity || "Entità";
    if (t.secondary_attribute && e) {
      const s = e.attributes[t.secondary_attribute];
      if (s != null && String(s).trim() !== "") {
        const r = this._formatRawValue(s), a = r.charAt(0).toUpperCase() + r.slice(1);
        return `${i} • ${a}`;
      }
    }
    return i;
  }
  _onMouseDown(t) {
    !this._stripEl || t.button !== 0 || (this._isMouseDragging = !0, this._dragMoved = !1, this._dragStartX = t.pageX - this._stripEl.offsetLeft, this._dragScrollLeft = this._stripEl.scrollLeft);
  }
  _onMouseMove(t) {
    if (!this._isMouseDragging || !this._stripEl) return;
    const i = t.pageX - this._stripEl.offsetLeft - this._dragStartX;
    Math.abs(i) > 6 && (this._dragMoved = !0, t.preventDefault(), this._stripEl.scrollLeft = this._dragScrollLeft - i);
  }
  _onMouseUpOrLeave() {
    this._isMouseDragging = !1;
  }
  _onItemTap(t) {
    if (this._dragMoved) {
      this._dragMoved = !1;
      return;
    }
    if (!this.hass || !t.entity) return;
    const e = t.tap_action ?? "more-info";
    if (e !== "none") {
      if (e === "navigate" && t.navigation_path) {
        me(this, this.hass, t.navigation_path);
        return;
      }
      if (e === "toggle") {
        const i = t.entity.split(".")[0];
        if (["light", "switch", "fan", "input_boolean", "cover", "lock", "media_player"].includes(
          i
        )) {
          this.hass.callService("homeassistant", "toggle", { entity_id: t.entity });
          return;
        }
      }
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId: t.entity },
          bubbles: !0,
          composed: !0
        })
      );
    }
  }
  render() {
    if (!this._config) return g;
    const t = this._config.items ?? [], e = this._config.transparent !== !1, i = p`
      <div
        class="glance-strip ${e ? "is-transparent" : "is-card"}"
        @mousedown=${this._onMouseDown}
        @mousemove=${this._onMouseMove}
        @mouseup=${this._onMouseUpOrLeave}
        @mouseleave=${this._onMouseUpOrLeave}
      >
        ${t.length === 0 ? p`<div class="empty-hint">Aggiungi entità dalla configurazione della card</div>` : t.map((s) => {
      const r = s.entity ? this.hass?.states[s.entity] : void 0, a = !r || r.state === "unavailable" || r.state === "unknown", o = !a && Ua.has(String(r.state ?? "").toLowerCase()), n = this._getPrimaryValue(s, r), l = this._getSecondaryLabel(s, r), d = (s.tap_action ?? "more-info") !== "none" && !!s.entity;
      return p`
                <button
                  type="button"
                  class="glance-item ${a ? "is-dimmed" : ""} ${d ? "is-clickable" : ""}"
                  @click=${() => this._onItemTap(s)}
                >
                  <span class="icon-circle" aria-hidden="true">
                    ${s.icon ? p`<ha-icon .icon=${s.icon}></ha-icon>` : ue(r, o)}
                  </span>
                  <span class="text-col">
                    <span class="primary-value">${n}</span>
                    <span class="secondary-label">${l}</span>
                  </span>
                </button>
              `;
    })}
      </div>
    `;
    return e ? i : p`<ha-card>${i}</ha-card>`;
  }
};
ge.styles = [
  K,
  B`
      :host {
        display: block;
        width: 100%;
      }

      ha-card {
        border-radius: var(--m3e-shape-card, 28px);
        overflow: hidden;
      }

      .glance-strip {
        display: flex;
        align-items: center;
        gap: 26px;
        overflow-x: auto;
        overflow-y: hidden;
        scrollbar-width: none;
        -ms-overflow-style: none;
        scroll-snap-type: x proximity;
        touch-action: pan-x;
        -webkit-overflow-scrolling: touch;
      }

      .glance-strip::-webkit-scrollbar {
        display: none;
      }

      .glance-strip.is-transparent {
        padding: 4px 2px;
      }

      .glance-strip.is-card {
        padding: 14px 18px;
      }

      .glance-item {
        display: inline-flex;
        align-items: center;
        gap: 14px;
        flex: 0 0 auto;
        scroll-snap-align: start;
        border: none;
        background: transparent;
        padding: 4px 6px 4px 2px;
        margin: 0;
        border-radius: 9999px;
        text-align: left;
        font-family: inherit;
        color: inherit;
        transition: transform 200ms var(--m3e-spring-fast, cubic-bezier(0.2, 0, 0, 1));
        -webkit-tap-highlight-color: transparent;
      }

      .glance-item.is-clickable {
        cursor: pointer;
      }

      .glance-item.is-clickable:active {
        transform: scale(0.96);
      }

      .glance-item.is-dimmed {
        opacity: 0.6;
      }

      .icon-circle {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(
          --md-sys-color-surface-container-highest,
          var(--secondary-background-color, rgba(128, 128, 128, 0.16))
        );
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color, #444746));
        transition: background-color 180ms ease;
      }

      .glance-item.is-clickable:hover .icon-circle {
        background: var(
          --md-sys-color-surface-container-high,
          var(--md-sys-color-surface-container-highest, rgba(128, 128, 128, 0.22))
        );
      }

      .icon-circle svg {
        width: 23px;
        height: 23px;
        display: block;
      }

      .icon-circle ha-icon {
        --mdc-icon-size: 23px;
        line-height: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .text-col {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 2px;
        min-width: 0;
      }

      .primary-value {
        font-size: 19px;
        font-weight: 400;
        line-height: 1.18;
        letter-spacing: -0.01em;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface, var(--primary-text-color));
        white-space: nowrap;
      }

      .secondary-label {
        font-size: 13.5px;
        font-weight: 400;
        line-height: 1.24;
        letter-spacing: 0.01em;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        white-space: nowrap;
      }

      .empty-hint {
        font-size: 13px;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        padding: 10px 6px;
      }
    `
];
Ai([
  A({ attribute: !1 })
], ge.prototype, "hass", 2);
Ai([
  b()
], ge.prototype, "_config", 2);
Ai([
  z(".glance-strip")
], ge.prototype, "_stripEl", 2);
ge = Ai([
  U("m3e-glance-card")
], ge);
const Hs = {
  red: [244, 67, 54],
  pink: [233, 30, 99],
  purple: [156, 39, 176],
  "deep-purple": [103, 58, 183],
  indigo: [63, 81, 181],
  blue: [33, 150, 243],
  "light-blue": [3, 169, 244],
  cyan: [0, 188, 212],
  teal: [0, 150, 136],
  green: [76, 175, 80],
  "light-green": [139, 195, 74],
  lime: [205, 220, 57],
  yellow: [255, 235, 59],
  amber: [255, 193, 7],
  orange: [255, 152, 0],
  "deep-orange": [255, 87, 34],
  brown: [121, 85, 72],
  "light-grey": [189, 189, 189],
  grey: [158, 158, 158],
  "dark-grey": [97, 97, 97],
  "blue-grey": [96, 125, 139],
  black: [33, 33, 33],
  white: [245, 245, 245]
};
function bt(t, e, i) {
  return Math.max(e, Math.min(i, t));
}
function Za(t) {
  if (!t) return null;
  if (Array.isArray(t) && t.length >= 3) {
    const e = Number(t[0]), i = Number(t[1]), s = Number(t[2]);
    return [e, i, s].every((r) => Number.isFinite(r)) ? [
      bt(Math.round(e), 0, 255),
      bt(Math.round(i), 0, 255),
      bt(Math.round(s), 0, 255)
    ] : null;
  }
  if (typeof t == "string") {
    const e = t.trim().toLowerCase();
    if (e in Hs)
      return Hs[e];
    const i = e.replace(/^#/, "");
    if (/^[0-9a-f]{6}$/.test(i))
      return [
        parseInt(i.slice(0, 2), 16),
        parseInt(i.slice(2, 4), 16),
        parseInt(i.slice(4, 6), 16)
      ];
    if (/^[0-9a-f]{3}$/.test(i))
      return [
        parseInt(i[0] + i[0], 16),
        parseInt(i[1] + i[1], 16),
        parseInt(i[2] + i[2], 16)
      ];
    const s = e.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
    if (s)
      return [
        bt(Number(s[1]), 0, 255),
        bt(Number(s[2]), 0, 255),
        bt(Number(s[3]), 0, 255)
      ];
  }
  return null;
}
function Wa(t, e, i) {
  const s = t / 255, r = e / 255, a = i / 255, o = Math.max(s, r, a), n = Math.min(s, r, a), l = o - n, d = (o + n) / 2;
  if (l === 0) return [0, 0, d * 100];
  const c = l / (1 - Math.abs(2 * d - 1));
  let h = 0;
  return o === s ? h = (r - a) / l % 6 : o === r ? h = (a - s) / l + 2 : h = (s - r) / l + 4, h = Math.round(h * 60), h < 0 && (h += 360), [h, c * 100, d * 100];
}
function xi(t, e) {
  if (typeof t == "string") {
    const h = t.trim().toLowerCase();
    if (!h || h === "state" || h === "none")
      return null;
    if (h === "primary")
      return {
        container: "color-mix(in srgb, var(--md-sys-color-scrim, #000000) 28%, var(--md-sys-color-primary-container, #2e4379))",
        well: "color-mix(in srgb, var(--md-sys-color-scrim, #000000) 44%, var(--md-sys-color-primary-container, #2e4379))",
        progressFill: "color-mix(in srgb, var(--md-sys-color-primary, #b1c5ff) 35%, var(--md-sys-color-primary-container, #2e4379))",
        onContainer: "var(--md-sys-color-on-primary-container, #dae2ff)",
        accent: "var(--md-sys-color-primary, #b1c5ff)",
        onAccent: "var(--md-sys-color-on-primary, #142c60)"
      };
    if (h === "accent")
      return {
        container: "color-mix(in srgb, var(--md-sys-color-scrim, #000000) 28%, var(--md-sys-color-tertiary-container, #5a3d5a))",
        well: "color-mix(in srgb, var(--md-sys-color-scrim, #000000) 44%, var(--md-sys-color-tertiary-container, #5a3d5a))",
        progressFill: "color-mix(in srgb, var(--md-sys-color-tertiary, #ebb5ea) 35%, var(--md-sys-color-tertiary-container, #5a3d5a))",
        onContainer: "var(--md-sys-color-on-tertiary-container, #ffd7fc)",
        accent: "var(--md-sys-color-tertiary, #ebb5ea)",
        onAccent: "var(--md-sys-color-on-tertiary, #482948)"
      };
  }
  const i = Za(t);
  if (!i) return null;
  const [s, r] = Wa(i[0], i[1], i[2]);
  if (r < 10)
    return e ? {
      container: "hsl(220, 6%, 20%)",
      well: "hsl(220, 7%, 13%)",
      progressFill: "hsl(220, 6%, 42%)",
      onContainer: "hsl(220, 10%, 90%)",
      accent: "hsl(220, 10%, 74%)",
      onAccent: "hsl(220, 10%, 14%)"
    } : {
      container: "hsl(220, 10%, 91%)",
      well: "hsl(220, 10%, 82%)",
      progressFill: "hsl(220, 10%, 75%)",
      onContainer: "hsl(220, 12%, 18%)",
      accent: "hsl(220, 12%, 42%)",
      onAccent: "#ffffff"
    };
  const o = bt(r * 0.56, 18, 46), n = bt(r * 0.62, 20, 52), l = bt(r * 0.68, 32, 58), d = bt(r * 0.72, 24, 68), c = bt(r * 0.7, 30, 66);
  return e ? {
    container: `hsl(${s}, ${o.toFixed(0)}%, 20%)`,
    well: `hsl(${s}, ${n.toFixed(0)}%, 13%)`,
    progressFill: `hsl(${s}, ${l.toFixed(0)}%, 52%)`,
    onContainer: `hsl(${s}, ${d.toFixed(0)}%, 90%)`,
    accent: `hsl(${s}, ${c.toFixed(0)}%, 74%)`,
    onAccent: `hsl(${s}, ${n.toFixed(0)}%, 14%)`
  } : {
    container: `hsl(${s}, ${o.toFixed(0)}%, 91%)`,
    well: `hsl(${s}, ${n.toFixed(0)}%, 82%)`,
    progressFill: `hsl(${s}, ${l.toFixed(0)}%, 75%)`,
    onContainer: `hsl(${s}, ${d.toFixed(0)}%, 18%)`,
    accent: `hsl(${s}, ${c.toFixed(0)}%, 42%)`,
    onAccent: "#ffffff"
  };
}
function qe(t) {
  if (!t) return null;
  const e = Date.parse(t);
  if (Number.isNaN(e)) return null;
  const i = Math.max(0, Math.floor((Date.now() - e) / 1e3));
  if (i < 5) return "Adesso";
  if (i < 60)
    return i === 1 ? "1 secondo fa" : `${i} secondi fa`;
  const s = Math.floor(i / 60);
  if (s < 60)
    return s === 1 ? "1 minuto fa" : `${s} minuti fa`;
  const r = Math.floor(s / 60);
  if (r < 24)
    return r === 1 ? "1 ora fa" : `${r} ore fa`;
  const a = Math.floor(r / 24);
  return a === 1 ? "1 giorno fa" : `${a} giorni fa`;
}
const ja = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/;
function Xe(t, e) {
  const i = t.trim();
  if (!ja.test(i)) return null;
  const s = new Date(i);
  if (Number.isNaN(s.getTime())) return null;
  const r = ps(e) === "it", a = Math.round((s.getTime() - Date.now()) / 1e3), o = Math.round(Math.abs(a) / 60);
  if (a >= 0) {
    if (o < 1) return r ? "Tra <1m" : "In <1m";
    if (o < 60) return r ? `Tra ${o}m` : `In ${o}m`;
    const c = Math.floor(o / 60), h = o % 60;
    if (c < 24) {
      const _ = h > 0 ? `${c}h ${h}m` : `${c}h`;
      return r ? `Tra ${_}` : `In ${_}`;
    }
    const u = Math.floor(c / 24), m = c % 24, f = r ? "g" : "d", v = m > 0 ? `${u}${f} ${m}h` : `${u}${f}`;
    return r ? `Tra ${v}` : `In ${v}`;
  }
  if (o < 1) return r ? "Ora" : "Now";
  if (o < 60) return r ? `${o}m fa` : `${o}m ago`;
  const n = Math.floor(o / 60), l = o % 60;
  if (n < 24) {
    const c = l > 0 ? `${n}h ${l}m` : `${n}h`;
    return r ? `${c} fa` : `${c} ago`;
  }
  const d = Math.floor(n / 24);
  return r ? `${d}g fa` : `${d}d ago`;
}
function gt(t, e, i, s) {
  if (typeof i == "string") {
    const r = i.trim();
    if (r) return r;
  }
  if (e && i !== void 0 && i !== null && typeof i != "string") {
    if (typeof t?.formatEntityName == "function")
      try {
        const l = t.formatEntityName(e, i);
        if (l && l.trim()) return l.trim();
      } catch {
      }
    const r = Array.isArray(i) ? i : [i], a = [], o = t?.entities?.[e.entity_id], n = o?.device_id ? t?.devices?.[o.device_id] : void 0;
    for (const l of r)
      if (!(!l || typeof l != "object")) {
        if (l.type === "text" && "text" in l && l.text)
          a.push(l.text);
        else if (l.type === "device") {
          const d = n?.name_by_user || n?.name;
          d && a.push(d);
        } else if (l.type === "entity") {
          const d = e.attributes.friendly_name;
          d && a.push(d);
        } else if (l.type === "area") {
          const d = o?.area_id || n?.area_id, c = d ? t?.areas?.[d]?.name : void 0;
          c && a.push(c);
        } else if (l.type === "floor") {
          const d = o?.area_id || n?.area_id, c = d ? t?.areas?.[d]?.floor_id : void 0, h = c ? t?.floors?.[c]?.name : void 0;
          h && a.push(h);
        }
      }
    if (a.length > 0) return a.join(" ");
  }
  return e?.attributes.friendly_name ? e.attributes.friendly_name : s || e?.entity_id || "";
}
function Ce(t, e, i, s) {
  if (!e || !i) return null;
  const r = (Array.isArray(i) ? i : [i]).map((o) => String(o ?? "").trim()).filter(Boolean);
  if (r.length === 0) return null;
  const a = [];
  for (const o of r)
    if (o === "state") {
      const l = Xe(String(e.state ?? ""), t) ?? (typeof t?.formatEntityState == "function" ? t.formatEntityState(e) : s ?? e.state);
      l && String(l).trim() && a.push(String(l).trim());
    } else if (o === "last_changed" || o === "last-changed") {
      const n = qe(e.last_changed);
      n && a.push(n);
    } else if (o === "last_updated" || o === "last-updated") {
      const n = qe(e.last_updated);
      n && a.push(n);
    } else {
      const n = e.attributes[o];
      if (n == null || n === "") continue;
      let l;
      if (typeof t?.formatEntityAttributeValue == "function")
        try {
          l = t.formatEntityAttributeValue(e, o);
        } catch {
          l = void 0;
        }
      const d = (l ?? String(n)).trim();
      d && a.push(d);
    }
  return a.length > 0 ? a.join(" · ") : null;
}
var Ya = Object.defineProperty, Ka = Object.getOwnPropertyDescriptor, G = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ka(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Ya(e, i, r), r;
};
const Ga = ["D", "W", "M", "3M", "Y"], qa = {
  illuminance: {
    accentDark: "#FFD54F",
    onAccentDark: "#3E2700",
    accentLight: "#FFE082",
    onAccentLight: "#3E2700",
    lineDark: "#FFA726",
    lineLight: "#EF6C00",
    cumulative: ["#F57C00", "#FB8C00", "#FFB300", "#FFD54F", "#FF9800", "#FFE082"]
  },
  humidity: {
    accentDark: "#90CAF9",
    onAccentDark: "#002F54",
    accentLight: "#90CAF9",
    onAccentLight: "#002F54",
    lineDark: "#42A5F5",
    lineLight: "#1E88E5",
    cumulative: ["#1565C0", "#1E88E5", "#42A5F5", "#64B5F6", "#81D4FA", "#B3E5FC"]
  },
  moisture: {
    accentDark: "#A5D6A7",
    onAccentDark: "#0A3818",
    accentLight: "#A5D6A7",
    onAccentLight: "#0A3818",
    lineDark: "#4CAF50",
    lineLight: "#2E7D32",
    cumulative: ["#1B5E20", "#2E7D32", "#43A047", "#66BB6A", "#81C784", "#A5D6A7"]
  },
  temperature: {
    accentDark: "#FFAB91",
    onAccentDark: "#4A1108",
    accentLight: "#FFAB91",
    onAccentLight: "#4A1108",
    lineDark: "#E64A19",
    lineLight: "#C62828",
    cumulative: ["#9B1B30", "#C62828", "#E53935", "#E64A19", "#F57C00", "#FF9800"]
  }
};
function Ve(t) {
  return String(t?.language ?? "").toLowerCase().startsWith("it");
}
function Bs(t, e) {
  return String(t?.attributes.friendly_name ?? "").trim() || e;
}
function yr(t, e, i) {
  const s = e === "illuminance" ? 0 : e === "temperature" ? 1 : Number.isInteger(t) ? 0 : 1, r = Ve(i) ? "it-IT" : void 0;
  return new Intl.NumberFormat(r, {
    minimumFractionDigits: s,
    maximumFractionDigits: s
  }).format(t);
}
function Yt(t, e, i, s) {
  const r = yr(t, e, s), a = i.trim();
  return a ? a === "%" ? `${r} %` : `${r} ${a}` : r;
}
function Fs(t, e, i) {
  const s = Ve(i), r = s ? "it-IT" : "en-US", a = /* @__PURE__ */ new Date();
  if (t === "D") {
    const f = new Date(a.getFullYear(), a.getMonth(), a.getDate() + e), v = f.getTime(), _ = [], y = [];
    for (let M = 0; M < 24; M++) {
      const S = new Date(f.getFullYear(), f.getMonth(), f.getDate(), M).getTime(), T = new Date(f.getFullYear(), f.getMonth(), f.getDate(), M + 1).getTime();
      _.push(S), y.push(T);
    }
    const x = y[23], w = e === 0 ? s ? "Oggi" : "Today" : e === -1 ? s ? "Ieri" : "Yesterday" : new Intl.DateTimeFormat(r, { day: "numeric", month: "short" }).format(f), $ = [0, 6, 12, 18, 23].map((M) => ({
      index: M,
      text: `${String(M).padStart(2, "0")}:00`
    }));
    return { start: v, end: x, bucketStarts: _, bucketEnds: y, periodLabel: w, xLabels: $ };
  }
  if (t === "W") {
    const f = new Date(a.getFullYear(), a.getMonth(), a.getDate() + e * 7), v = new Date(f.getFullYear(), f.getMonth(), f.getDate() - 6), _ = [], y = [], x = [];
    for (let S = 0; S < 7; S++) {
      const T = new Date(v.getFullYear(), v.getMonth(), v.getDate() + S), E = new Date(v.getFullYear(), v.getMonth(), v.getDate() + S + 1);
      _.push(T.getTime()), y.push(E.getTime());
      const I = new Intl.DateTimeFormat(r, { weekday: "short" }).format(T).replace(/\.$/, "");
      x.push({
        index: S,
        text: I.charAt(0).toUpperCase() + I.slice(1, 3)
      });
    }
    const w = _[0], $ = y[6];
    let M;
    if (e === 0)
      M = s ? "Ultimi 7 giorni" : "Last 7 days";
    else {
      const S = new Intl.DateTimeFormat(r, { day: "numeric", month: "short" });
      M = `${S.format(v)} – ${S.format(f)}`;
    }
    return { start: w, end: $, bucketStarts: _, bucketEnds: y, periodLabel: M, xLabels: x };
  }
  if (t === "M") {
    const f = new Date(a.getFullYear(), a.getMonth(), a.getDate() + e * 30), v = new Date(f.getFullYear(), f.getMonth(), f.getDate() - 29), _ = [], y = [];
    for (let T = 0; T < 30; T++)
      _.push(
        new Date(v.getFullYear(), v.getMonth(), v.getDate() + T).getTime()
      ), y.push(
        new Date(v.getFullYear(), v.getMonth(), v.getDate() + T + 1).getTime()
      );
    const x = _[0], w = y[29];
    let $;
    if (e === 0)
      $ = s ? "Ultimi 30 giorni" : "Last 30 days";
    else {
      const T = new Intl.DateTimeFormat(r, { day: "numeric", month: "short" });
      $ = `${T.format(v)} – ${T.format(f)}`;
    }
    const S = [0, 5, 10, 15, 20, 25, 29].map((T) => ({
      index: T,
      text: String(new Date(_[T]).getDate())
    }));
    return { start: x, end: w, bucketStarts: _, bucketEnds: y, periodLabel: $, xLabels: S };
  }
  if (t === "3M") {
    const f = new Date(a.getFullYear(), a.getMonth() + e * 3, 1), v = new Date(f.getFullYear(), f.getMonth() - 2, 1), _ = new Date(
      f.getFullYear(),
      f.getMonth() + 1,
      1
    ), y = v.getTime(), x = _.getTime(), w = 13, $ = (x - y) / w, M = [], S = [];
    for (let C = 0; C < w; C++)
      M.push(Math.round(y + C * $)), S.push(Math.round(y + (C + 1) * $));
    const T = new Intl.DateTimeFormat(r, { month: "short" }), E = new Intl.DateTimeFormat(r, { month: "long" }), I = T.format(v).replace(/\.$/, ""), k = T.format(f).replace(/\.$/, ""), D = (C) => C.charAt(0).toUpperCase() + C.slice(1), F = `${D(I)}–${D(k)}`, N = [0, 1, 2].map((C) => {
      const O = new Date(v.getFullYear(), v.getMonth() + C, 1), R = O.getTime(), j = Math.max(0, Math.min(w - 1, Math.round((R - y) / (x - y) * (w - 1)))), st = E.format(O);
      return { index: j, text: D(st) };
    });
    return { start: y, end: x, bucketStarts: M, bucketEnds: S, periodLabel: F, xLabels: N };
  }
  const o = a.getFullYear() + e, n = [], l = [];
  for (let f = 0; f < 12; f++)
    n.push(new Date(o, f, 1).getTime()), l.push(new Date(o, f + 1, 1).getTime());
  const d = n[0], c = l[11], h = String(o), u = new Intl.DateTimeFormat(r, { month: "short" }), m = [0, 3, 6, 9, 11].map((f) => {
    const v = u.format(new Date(o, f, 1)).replace(/\.$/, "");
    return { index: f, text: v.charAt(0).toUpperCase() + v.slice(1) };
  });
  return { start: d, end: c, bucketStarts: n, bucketEnds: l, periodLabel: h, xLabels: m };
}
let W = class extends H {
  constructor() {
    super(...arguments), this.entityIds = [], this.metricKind = "temperature", this.unit = "", this.headerTitle = "", this.compact = !1, this.genericLabels = !1, this.metricLabel = "", this._range = "D", this._offset = 0, this._loading = !1, this._series = [], this._isolatedEntityId = null, this._plotWidth = 340, this._scrubIdx = null, this._fetchSeq = 0, this._lastQueryKey = "", this._scrubPointerId = null, this._scrubStartX = 0, this._scrubStartY = 0, this._scrubActive = !1;
  }
  connectedCallback() {
    super.connectedCallback(), typeof ResizeObserver < "u" && (this._ro = new ResizeObserver((t) => {
      for (const e of t) {
        const i = Math.round(e.contentRect.width);
        i > 120 && Math.abs(i - this._plotWidth) > 2 && (this._plotWidth = i);
      }
    }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._ro?.disconnect();
  }
  firstUpdated() {
    this._chartAreaEl && this._ro && this._ro.observe(this._chartAreaEl);
  }
  updated(t) {
    if (t.has("entityIds") || t.has("_range") || t.has("_offset") || t.has("metricKind") || t.has("hass") && !this._lastQueryKey && this.hass) {
      t.has("entityIds") && (this._isolatedEntityId = null, this._scrubIdx = null);
      const e = `${this.entityIds.join(",")}|${this._range}|${this._offset}`;
      e !== this._lastQueryKey && this.hass && this.entityIds.length > 0 && (this._lastQueryKey = e, this._fetchData());
    }
  }
  _setRange(t) {
    this._range !== t && (navigator.vibrate?.(6), this._scrubIdx = null, this._range = t, this._offset = 0);
  }
  _stepOffset(t) {
    const e = Math.min(0, this._offset + t);
    e !== this._offset && (navigator.vibrate?.(6), this._scrubIdx = null, this._offset = e);
  }
  _resetToPresent() {
    this._offset !== 0 && (navigator.vibrate?.(6), this._scrubIdx = null, this._offset = 0);
  }
  _getVisibleSeries() {
    if (this._series.length > 1 && this._isolatedEntityId !== null) {
      const e = this._series.filter((i) => i.entityId === this._isolatedEntityId);
      if (e.length > 0) return e;
    }
    return this._series;
  }
  _snapIndexFromClientX(t) {
    if (!this._chartAreaEl || !this._spec) return null;
    const e = this._chartAreaEl.getBoundingClientRect();
    if (e.width <= 0) return null;
    const i = Math.max(240, this._plotWidth), s = 8, a = i - s - 46, o = Math.max(1, this._spec.bucketStarts.length), n = (t - e.left) / e.width * i, l = this._getVisibleSeries();
    let d = null, c = 1 / 0;
    for (let h = 0; h < o; h++) {
      if (!l.some(
        (v) => v.buckets[h]?.v !== null && v.buckets[h]?.v !== void 0
      )) continue;
      const m = o <= 1 ? s + a / 2 : s + h / (o - 1) * a, f = Math.abs(n - m);
      f < c && (c = f, d = h);
    }
    return d;
  }
  _onAreaPointerDown(t) {
    if (t.button !== 0 && t.pointerType === "mouse") return;
    this._scrubPointerId = t.pointerId, this._scrubStartX = t.clientX, this._scrubStartY = t.clientY, this._scrubActive = !1;
    const e = this._snapIndexFromClientX(t.clientX);
    e !== null && (e !== this._scrubIdx && navigator.vibrate?.(4), this._scrubIdx = e);
  }
  _onAreaPointerMove(t) {
    if (this._scrubPointerId !== t.pointerId) return;
    const e = t.clientX - this._scrubStartX, i = t.clientY - this._scrubStartY;
    if (!this._scrubActive) {
      if (Math.abs(i) > 10 && Math.abs(i) > Math.abs(e) * 1.4) {
        this._scrubPointerId = null;
        return;
      }
      Math.abs(e) > 6 && Math.abs(e) >= Math.abs(i) && (this._scrubActive = !0, this._chartAreaEl?.setPointerCapture?.(t.pointerId));
    }
    if (this._scrubActive || t.pointerType === "mouse") {
      const s = this._snapIndexFromClientX(t.clientX);
      s !== null && s !== this._scrubIdx && (navigator.vibrate?.(4), this._scrubIdx = s);
    }
  }
  _onAreaPointerEnd(t) {
    this._scrubPointerId === t.pointerId && (this._chartAreaEl?.hasPointerCapture?.(t.pointerId) && this._chartAreaEl.releasePointerCapture(t.pointerId), this._scrubPointerId = null, this._scrubActive = !1);
  }
  _formatScrubTimestamp(t, e) {
    const i = Ve(this.hass), s = i ? "it-IT" : "en-US", r = t.bucketStarts[e] ?? t.start, a = new Date(r), o = /* @__PURE__ */ new Date(), n = (c) => new Date(c.getFullYear(), c.getMonth(), c.getDate()).getTime(), l = Math.round((n(o) - n(a)) / 864e5), d = (c) => c && c.charAt(0).toUpperCase() + c.slice(1);
    if (this._range === "D") {
      const c = `${String(a.getHours()).padStart(2, "0")}:00`;
      return `${l === 0 ? i ? "Oggi" : "Today" : l === 1 ? i ? "Ieri" : "Yesterday" : new Intl.DateTimeFormat(s, { day: "numeric", month: "short" }).format(a)}, ${c}`;
    }
    if (this._range === "W" || this._range === "M")
      return l === 0 ? i ? "Oggi" : "Today" : l === 1 ? i ? "Ieri" : "Yesterday" : d(
        new Intl.DateTimeFormat(s, {
          weekday: "short",
          month: "short",
          day: "numeric"
        }).format(a)
      );
    if (this._range === "3M") {
      const c = Math.max(r, (t.bucketEnds[e] ?? r) - 864e5), h = new Date(c), u = new Intl.DateTimeFormat(s, { day: "numeric", month: "short" });
      if (a.getMonth() === h.getMonth()) {
        const m = new Intl.DateTimeFormat(s, { month: "short" }).format(a).replace(/\.$/, "");
        return `${a.getDate()}–${h.getDate()} ${m}`;
      }
      return `${u.format(a)}–${u.format(h)}`;
    }
    return d(
      new Intl.DateTimeFormat(s, { month: "long", year: "numeric" }).format(a)
    );
  }
  async _fetchHistoryRaw(t, e, i) {
    if (!this.hass) return {};
    if (typeof this.hass.callWS == "function")
      try {
        const s = await this.hass.callWS({
          type: "history/history_during_period",
          start_time: t,
          end_time: e,
          entity_ids: i,
          minimal_response: !0,
          no_attributes: !0,
          significant_changes_only: !1
        });
        if (s && typeof s == "object") return s;
      } catch {
      }
    if (typeof this.hass.callApi == "function")
      try {
        const s = await this.hass.callApi(
          "GET",
          `history/period/${t}?end_time=${encodeURIComponent(e)}&filter_entity_id=${encodeURIComponent(i.join(","))}&minimal_response&no_attributes`
        ), r = {};
        if (Array.isArray(s))
          for (let a = 0; a < s.length; a++) {
            const o = s[a];
            if (!Array.isArray(o) || o.length === 0) continue;
            const n = o[0]?.entity_id || i[a];
            n && (r[n] = o);
          }
        return r;
      } catch {
        return {};
      }
    return {};
  }
  async _fetchStatistics(t, e, i, s) {
    if (!this.hass || typeof this.hass.callWS != "function") return {};
    try {
      const r = await this.hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: t,
        end_time: e,
        statistic_ids: i,
        period: s,
        types: ["mean", "min", "max", "state"]
      });
      return r && typeof r == "object" ? r : {};
    } catch {
      return {};
    }
  }
  _bucketRawPoints(t, e, i) {
    const s = e.bucketStarts.length, r = Array.from({ length: s }, () => []);
    for (const a of t) {
      const o = Number(a.s ?? a.state);
      if (!Number.isFinite(o)) continue;
      const n = typeof a.lu == "number" ? a.lu * 1e3 : a.last_updated ? Date.parse(a.last_updated) : NaN;
      if (!(!Number.isFinite(n) || n < e.start || n >= e.end || n > i)) {
        for (let l = 0; l < s; l++)
          if (n >= e.bucketStarts[l] && n < e.bucketEnds[l]) {
            r[l].push(o);
            break;
          }
      }
    }
    return e.bucketStarts.map((a, o) => {
      const n = r[o];
      if (n.length === 0 || a > i)
        return { t: a, v: null, min: null, max: null };
      const l = n.reduce((d, c) => d + c, 0);
      return {
        t: a,
        v: l / n.length,
        min: Math.min(...n),
        max: Math.max(...n)
      };
    });
  }
  _bucketStatPoints(t, e, i) {
    const s = e.bucketStarts.length, r = Array.from(
      { length: s },
      () => []
    );
    for (const a of t) {
      const o = a.mean ?? a.state;
      if (o == null || !Number.isFinite(Number(o))) continue;
      const n = Number(o), l = a.min !== void 0 && a.min !== null ? Number(a.min) : n, d = a.max !== void 0 && a.max !== null ? Number(a.max) : n, c = typeof a.start == "number" ? a.start : Date.parse(String(a.start));
      if (!(!Number.isFinite(c) || c < e.start || c >= e.end || c > i)) {
        for (let h = 0; h < s; h++)
          if (c >= e.bucketStarts[h] && c < e.bucketEnds[h]) {
            r[h].push({ v: n, min: l, max: d });
            break;
          }
      }
    }
    return e.bucketStarts.map((a, o) => {
      const n = r[o];
      if (n.length === 0 || a > i)
        return { t: a, v: null, min: null, max: null };
      const l = n.reduce((d, c) => d + c.v, 0);
      return {
        t: a,
        v: l / n.length,
        min: Math.min(...n.map((d) => d.min)),
        max: Math.max(...n.map((d) => d.max))
      };
    });
  }
  _resolveColors() {
    const t = this.hass?.themes?.darkMode !== !1, e = this.customColor ? xi(this.customColor, t) : null, i = qa[this.metricKind], s = e?.accent ?? (t ? i.accentDark : i.accentLight), r = e?.onAccent ?? (t ? i.onAccentDark : i.onAccentLight), a = e?.accent ?? (t ? i.lineDark : i.lineLight), o = e ? [e.accent, ...i.cumulative.filter((n) => n !== e.accent)] : i.cumulative;
    return { accent: s, onAccent: r, singleLine: a, cumulative: o };
  }
  async _fetchData() {
    if (!this.hass || this.entityIds.length === 0) return;
    const t = ++this._fetchSeq, e = [...this.entityIds], i = Fs(this._range, this._offset, this.hass);
    this._spec = i, this._loading = !0;
    const s = Date.now(), r = new Date(i.start).toISOString(), a = new Date(Math.min(i.end, s)).toISOString(), o = e.length > 1, n = this._resolveColors();
    try {
      const l = i.start > s, d = /* @__PURE__ */ new Map();
      if (!l)
        if (this._range === "D" && this._offset >= -9) {
          const c = await this._fetchHistoryRaw(r, a, e);
          if (t !== this._fetchSeq) return;
          let h = !1;
          for (const u of e) {
            const m = c[u] ?? [];
            m.length > 0 && (h = !0), d.set(u, this._bucketRawPoints(m, i, s));
          }
          if (!h) {
            const u = await this._fetchStatistics(r, a, e, "hour");
            if (t !== this._fetchSeq) return;
            for (const m of e)
              d.set(m, this._bucketStatPoints(u[m] ?? [], i, s));
          }
        } else {
          const c = this._range === "D" ? "hour" : this._range === "Y" ? "month" : "day", h = await this._fetchStatistics(r, a, e, c);
          if (t !== this._fetchSeq) return;
          let u = !1;
          for (const m of e) {
            const f = h[m] ?? [];
            f.length > 0 && (u = !0), d.set(m, this._bucketStatPoints(f, i, s));
          }
          if (!u && (this._range === "W" || this._range === "M" && this._offset === 0)) {
            const m = await this._fetchHistoryRaw(r, a, e);
            if (t !== this._fetchSeq) return;
            for (const f of e)
              d.set(f, this._bucketRawPoints(m[f] ?? [], i, s));
          }
        }
      if (t !== this._fetchSeq) return;
      this._series = e.map((c, h) => {
        const u = this.hass?.states[c], m = o ? n.cumulative[h % n.cumulative.length] : n.singleLine, f = d.get(c) ?? i.bucketStarts.map((v) => ({ t: v, v: null, min: null, max: null }));
        return {
          entityId: c,
          label: Bs(u, c),
          color: m,
          buckets: f
        };
      });
    } catch {
      if (t !== this._fetchSeq) return;
      this._series = e.map((l, d) => ({
        entityId: l,
        label: Bs(this.hass?.states[l], l),
        color: o ? n.cumulative[d % n.cumulative.length] : n.singleLine,
        buckets: i.bucketStarts.map((c) => ({ t: c, v: null, min: null, max: null }))
      }));
    } finally {
      t === this._fetchSeq && (this._loading = !1);
    }
  }
  _computeStats() {
    const t = [], e = [];
    let i = 1 / 0, s = -1 / 0;
    for (const a of this._series) {
      const o = [];
      for (const n of a.buckets) {
        if (n.v === null) continue;
        t.push(n.v), o.push(n.v);
        const l = n.min ?? n.v, d = n.max ?? n.v;
        l < i && (i = l), d > s && (s = d);
      }
      o.length > 0 && e.push(o.reduce((n, l) => n + l, 0) / o.length);
    }
    return t.length === 0 ? {
      hasData: !1,
      avg: 0,
      min: 0,
      max: 0,
      activeSensors: 0,
      sensorMinAvg: 0,
      sensorMaxAvg: 0
    } : {
      hasData: !0,
      avg: t.reduce((a, o) => a + o, 0) / t.length,
      min: i,
      max: s,
      activeSensors: e.length,
      sensorMinAvg: Math.min(...e),
      sensorMaxAvg: Math.max(...e)
    };
  }
  _metricDescriptor() {
    const t = Ve(this.hass);
    if (this.genericLabels)
      return {
        avgLabel: this.metricLabel.trim() || (t ? "media" : "avg"),
        noun: t ? "La media è stata di" : "Average was"
      };
    switch (this.metricKind) {
      case "humidity":
        return {
          avgLabel: t ? "umidità media" : "humidity (avg)",
          noun: t ? "L'umidità media è stata di" : "Average humidity was"
        };
      case "illuminance":
        return {
          avgLabel: t ? "illuminazione media" : "illuminance (avg)",
          noun: t ? "L'illuminazione media è stata di" : "Average illuminance was"
        };
      case "moisture":
        return {
          avgLabel: t ? "moisture medio" : "moisture (avg)",
          noun: t ? "Il moisture medio è stato di" : "Average moisture was"
        };
      default:
        return {
          avgLabel: t ? "temperatura media" : "temperature (avg)",
          noun: t ? "La temperatura media è stata di" : "Average temperature was"
        };
    }
  }
  _formatTickY(t) {
    const e = this.metricKind === "illuminance" ? Math.round(t) : Math.abs(t) < 10 && !Number.isInteger(t) ? Number(t.toFixed(1)) : Math.round(t), i = this.unit.trim();
    return i ? i === "%" || i === "°C" || i === "°F" ? `${e}${i}` : `${e} ${i}` : String(e);
  }
  render() {
    if (!this.hass || this.entityIds.length === 0) return g;
    const t = this._spec ?? Fs(this._range, this._offset, this.hass), e = Ve(this.hass), i = this._resolveColors(), s = this._computeStats(), { avgLabel: r, noun: a } = this._metricDescriptor(), o = this._series.length > 1;
    let n;
    if (!s.hasData)
      n = e ? "Nessun dato raccolto" : "No data collected";
    else if (o) {
      const C = Yt(s.avg, this.metricKind, this.unit, this.hass), O = Yt(s.min, this.metricKind, this.unit, this.hass), R = Yt(s.max, this.metricKind, this.unit, this.hass);
      n = e ? `Media complessiva di ${C} tra ${this._series.length} sensori (da ${O} a ${R}) nella finestra selezionata.` : `Overall average of ${C} across ${this._series.length} sensors (from ${O} to ${R}) in the selected window.`;
    } else {
      const C = Yt(s.avg, this.metricKind, this.unit, this.hass), O = Yt(s.min, this.metricKind, this.unit, this.hass), R = Yt(s.max, this.metricKind, this.unit, this.hass);
      n = e ? `${a} ${C} (min ${O} – max ${R}) nella finestra selezionata.` : `${a} ${C} (min ${O} – max ${R}) in the selected window.`;
    }
    const l = Math.max(240, this._plotWidth), d = this.compact ? 152 : 224, c = 8, h = 46, u = 12, m = 34, f = l - c - h, v = d - u - m, _ = Math.max(1, t.bucketStarts.length);
    let y = 0, x = this.metricKind === "temperature" ? 30 : 100;
    if (s.hasData) {
      let C = 1 / 0, O = -1 / 0;
      for (const st of this._series)
        for (const ut of st.buckets)
          ut.v !== null && (ut.v < C && (C = ut.v), ut.v > O && (O = ut.v));
      const R = O - C, j = R > 0 ? R * 0.18 : Math.max(2, Math.abs(O) * 0.15);
      y = this.metricKind === "temperature" ? Math.floor(C - j) : Math.max(0, Math.floor(C - j)), x = Math.ceil(O + j), x <= y && (x = y + 4);
    }
    const w = x - y || 1, $ = (C) => _ <= 1 ? c + f / 2 : c + C / (_ - 1) * f, M = (C) => u + v - (C - y) / w * v, S = [0, 1, 2, 3].map((C) => {
      const O = C / 3, R = y + O * w;
      return { y: u + v - O * v, label: this._formatTickY(R) };
    }), T = d - 22, E = d - 5, I = this._getVisibleSeries(), k = [];
    if (this._scrubIdx !== null && this._scrubIdx >= 0 && this._scrubIdx < _) {
      const C = $(this._scrubIdx);
      I.forEach((O) => {
        const R = this._series.indexOf(O), j = o ? i.cumulative[(R >= 0 ? R : 0) % i.cumulative.length] : i.singleLine, st = O.buckets[this._scrubIdx]?.v;
        st != null && k.push({ cx: C, cy: M(st), val: st, color: j });
      });
    }
    const D = k.length > 0 && this._scrubIdx !== null, F = D ? k.reduce((C, O) => C + O.val, 0) / k.length : 0, N = D ? yr(F, this.metricKind, this.hass) : "";
    return p`
      <div
        class="m3e-chart-root ${this.compact ? "is-compact" : ""}"
        style="--chart-accent: ${i.accent}; --chart-on-accent: ${i.onAccent};"
      >
        <!-- 1. Top Segmented Time Selector -->
        <div class="range-bar" role="tablist" aria-label=${e ? "Intervallo temporale" : "Time range"}>
          ${Ga.map((C) => {
      const O = C === this._range;
      return p`
              <button
                type="button"
                role="tab"
                class="range-btn ${O ? "is-selected" : ""}"
                aria-selected=${String(O)}
                @click=${() => this._setRange(C)}
              >
                ${C}
              </button>
            `;
    })}
        </div>

        <!-- 2. Contextual Header OR Active Scrubber Sample Inspection -->
        <div class="chart-header">
          ${D ? p`
                <div class="scrub-value-row">
                  <div class="scrub-val-group">
                    <span class="hero-val">${N}</span>
                    ${this.unit.trim() ? p`<span class="hero-lbl">${this.unit.trim()}</span>` : g}
                  </div>
                  <button
                    type="button"
                    class="scrub-close-btn"
                    aria-label=${e ? "Chiudi selezione" : "Clear selection"}
                    @click=${() => {
      navigator.vibrate?.(4), this._scrubIdx = null;
    }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"
                      />
                    </svg>
                  </button>
                </div>
                <div class="scrub-date">
                  ${this._formatScrubTimestamp(t, this._scrubIdx)}
                </div>
              ` : p`
                <div class="period-row">
                  <span class="period-label">
                    ${this.headerTitle ? this._offset === 0 ? this.headerTitle : p`${this.headerTitle}<span class="period-suffix"> · ${t.periodLabel}</span>` : t.periodLabel}
                  </span>
                  <div class="nav-group">
                    <button
                      type="button"
                      class="nav-btn"
                      aria-label=${e ? "Periodo precedente" : "Previous period"}
                      @click=${() => this._stepOffset(-1)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59Z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="nav-btn"
                      ?disabled=${this._offset === 0}
                      aria-label=${e ? "Periodo successivo" : "Next period"}
                      @click=${() => this._stepOffset(1)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6Z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="nav-btn ${this._offset < 0 ? "is-highlighted" : "is-present"}"
                      ?disabled=${this._offset === 0}
                      aria-label=${e ? "Torna al presente" : "Jump to present"}
                      @click=${() => this._resetToPresent()}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18Zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12Z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <div class="hero-row">
                  ${s.hasData ? p`
                        <span class="hero-val">
                          ${Yt(s.avg, this.metricKind, this.unit, this.hass)}
                        </span>
                        <span class="hero-lbl">${r}</span>
                      ` : p`<span class="hero-val">${e ? "Nessun dato" : "No data"}</span>`}
                </div>

                <div class="summary-sub">${n}</div>
              `}
        </div>

        <!-- 3. Clean Line + Dot SVG Chart -->
        <div
          class="chart-area ${this._loading ? "is-loading" : ""}"
          @pointerdown=${this._onAreaPointerDown}
          @pointermove=${this._onAreaPointerMove}
          @pointerup=${this._onAreaPointerEnd}
          @pointercancel=${this._onAreaPointerEnd}
        >
          <svg
            class="chart-svg"
            viewBox="0 0 ${l} ${d}"
            role="img"
            aria-label=${t.periodLabel}
          >
            ${q`
              <!-- Top max horizontal reference line while scrubbing -->
              ${D ? q`
                    <line
                      x1=${c}
                      y1=${u}
                      x2=${Math.max(c + 40, l - h - 4)}
                      y2=${u}
                      class="scrubber-top-line"
                    />
                  ` : g}

              <!-- Right-aligned minimal Y-axis labels (no gridlines) -->
              ${S.map(
      (C) => q`
                  <text
                    x=${l - 2}
                    y=${C.y + 4}
                    text-anchor="end"
                    class="y-tick-label"
                  >${C.label}</text>
                `
    )}

              <!-- Bottom X-axis scan dots & key labels -->
              ${t.bucketStarts.map((C, O) => {
      const R = $(O);
      return q`<circle cx=${R} cy=${T} r="1.25" class="x-scan-dot" />`;
    })}
              ${t.xLabels.map((C) => {
      const O = $(C.index), R = C.index === 0 ? "start" : C.index === _ - 1 ? "end" : "middle";
      return q`
                  <text
                    x=${O}
                    y=${E}
                    text-anchor=${R}
                    class="x-tick-label"
                  >${C.text}</text>
                `;
    })}

              <!-- Single or Cumulative Sensor Series -->
              ${this._series.map((C, O) => {
      const R = o ? i.cumulative[O % i.cumulative.length] : i.singleLine, st = o && this._isolatedEntityId !== null && this._isolatedEntityId !== C.entityId ? 0.16 : 1;
      let ut = "", Ae = !1;
      const ae = [];
      return C.buckets.forEach((Tt, $t) => {
        if (Tt.v === null) {
          Ae = !1;
          return;
        }
        const Bi = $($t), Zt = M(Tt.v);
        ae.push({ cx: Bi, cy: Zt }), ut += `${Ae ? "L" : "M"} ${Bi.toFixed(1)} ${Zt.toFixed(1)} `, Ae = !0;
      }), q`
                  <g style="opacity: ${st}; transition: opacity 200ms ease;">
                    ${ut ? q`<path d=${ut.trim()} stroke=${R} class="series-line" />` : g}
                    ${ae.map(
        (Tt) => q`
                        <circle
                          cx=${Tt.cx.toFixed(1)}
                          cy=${Tt.cy.toFixed(1)}
                          r="3.5"
                          fill=${R}
                          class="series-dot"
                        />
                      `
      )}
                  </g>
                `;
    })}

              <!-- Native Vertical Snap Scrubber + Hollow Anchor Circle(s) -->
              ${D ? (() => {
      const C = k[0].cx, O = Math.max(u + 2, ...k.map((R) => R.cy));
      return q`
                      <g class="scrubber-group" pointer-events="none">
                        <line
                          x1=${C.toFixed(2)}
                          y1=${u}
                          x2=${C.toFixed(2)}
                          y2=${O.toFixed(2)}
                          class="scrubber-line"
                        />
                        ${k.map(
        (R) => q`
                            <circle
                              cx=${R.cx.toFixed(2)}
                              cy=${R.cy.toFixed(2)}
                              r="4.5"
                              class="scrubber-anchor"
                            />
                          `
      )}
                      </g>
                    `;
    })() : g}
            `}
          </svg>
        </div>

        <!-- 4. Interactive Legend Footer -->
        <div class="legend-row">
          ${this._series.map((C, O) => {
      const R = o ? i.cumulative[O % i.cumulative.length] : i.singleLine, j = o && this._isolatedEntityId !== null && this._isolatedEntityId !== C.entityId;
      return p`
              <button
                type="button"
                class="legend-item ${o ? "is-interactive" : ""} ${j ? "is-dimmed" : ""}"
                @click=${() => {
        o && (navigator.vibrate?.(5), this._isolatedEntityId = this._isolatedEntityId === C.entityId ? null : C.entityId);
      }}
              >
                <span class="legend-dot" style="background: ${R};"></span>
                <span class="legend-lbl">${C.label}</span>
              </button>
            `;
    })}
        </div>
      </div>
    `;
  }
};
W.styles = B`
    :host {
      display: block;
      width: 100%;
    }

    .m3e-chart-root {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding-top: 4px;
    }

    /* 1. Segmented Control */
    .range-bar {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 6px;
      width: 100%;
    }

    .range-btn {
      height: 38px;
      border: 0;
      padding: 0;
      border-radius: 12px;
      background: var(--md-sys-color-surface-container-high, #23262a);
      color: var(--md-sys-color-on-surface, #e3e2e6);
      font: inherit;
      font-size: 13.5px;
      font-weight: 500;
      display: grid;
      place-items: center;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition:
        border-radius 320ms cubic-bezier(0.2, 0, 0, 1),
        background-color 240ms cubic-bezier(0.2, 0, 0, 1),
        color 200ms cubic-bezier(0.2, 0, 0, 1),
        transform var(--m3e-spring-spatial-fast, 200ms cubic-bezier(0.2, 0, 0, 1));
    }

    .range-btn:hover:not(.is-selected) {
      filter: brightness(1.08);
    }

    .range-btn.is-selected {
      border-radius: 19px;
      background: var(--chart-accent);
      color: var(--chart-on-accent);
      font-weight: 600;
    }

    .range-btn:active {
      transform: scale(0.95);
    }

    /* 2. Contextual Header */
    .chart-header {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-height: 92px;
    }

    .scrub-value-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 2px;
    }

    .scrub-val-group {
      display: flex;
      align-items: baseline;
      gap: 4px;
    }

    .scrub-close-btn {
      width: 28px;
      height: 28px;
      border: 0;
      padding: 0;
      border-radius: 50%;
      background: var(--md-sys-color-surface-container-high, #23262a);
      color: var(--md-sys-color-on-surface, #e3e2e6);
      display: grid;
      place-items: center;
      cursor: pointer;
      flex-shrink: 0;
      -webkit-tap-highlight-color: transparent;
      transition:
        background-color 160ms ease,
        transform var(--m3e-spring-spatial-fast, 200ms ease);
    }

    .scrub-close-btn:hover {
      filter: brightness(1.1);
    }

    .scrub-close-btn:active {
      transform: scale(0.9);
    }

    .scrub-close-btn svg {
      width: 16px;
      height: 16px;
    }

    .scrub-date {
      font-size: 0.9375rem;
      font-weight: 500;
      color: var(--md-sys-color-on-surface, #e3e2e6);
      line-height: 1.3;
    }

    .period-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .period-label {
      font-size: 1.15rem;
      font-weight: 500;
      line-height: 1.25;
      color: var(--md-sys-color-on-surface, #e3e2e6);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .period-suffix {
      font-weight: 400;
      color: var(--md-sys-color-on-surface-variant, #c4c7c5);
    }

    .nav-group {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .nav-btn {
      width: 36px;
      height: 36px;
      border: 0;
      padding: 0;
      border-radius: 50%;
      background: var(--md-sys-color-surface-container-high, #23262a);
      color: var(--md-sys-color-on-surface, #e3e2e6);
      display: grid;
      place-items: center;
      cursor: pointer;
      transition:
        opacity 180ms ease,
        background-color 180ms ease,
        color 180ms ease,
        transform var(--m3e-spring-spatial-fast, 200ms ease);
      -webkit-tap-highlight-color: transparent;
    }

    .nav-btn:disabled {
      opacity: 0.35;
      cursor: default;
    }

    .nav-btn.is-highlighted {
      background: color-mix(in srgb, var(--chart-accent) 22%, var(--md-sys-color-surface-container-high, #23262a));
      color: var(--chart-accent);
    }

    .nav-btn:not(:disabled):active {
      transform: scale(0.9);
    }

    .nav-btn svg {
      width: 20px;
      height: 20px;
    }

    .hero-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 2px;
    }

    .hero-val {
      font-size: 2.25rem;
      font-weight: 600;
      line-height: 1.08;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      color: var(--md-sys-color-on-surface, #e3e2e6);
    }

    .hero-lbl {
      font-size: 1rem;
      font-weight: 500;
      color: var(--md-sys-color-on-surface-variant, #c4c7c5);
    }

    .summary-sub {
      font-size: 0.875rem;
      line-height: 1.35;
      color: var(--md-sys-color-on-surface-variant, #c4c7c5);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    /* 3. Clean Chart Canvas */
    .chart-area {
      width: 100%;
      height: 224px;
      touch-action: pan-y;
      cursor: pointer;
      transition: opacity 180ms ease;
    }

    .chart-area.is-loading {
      opacity: 0.45;
    }

    .chart-svg {
      width: 100%;
      height: 100%;
      display: block;
      overflow: visible;
    }

    .y-tick-label {
      font-size: 0.75rem;
      font-weight: 500;
      fill: var(--md-sys-color-outline, #8e918f);
      font-variant-numeric: tabular-nums;
    }

    .x-scan-dot {
      fill: var(--md-sys-color-outline-variant, #5c5f5e);
    }

    .x-tick-label {
      font-size: 0.72rem;
      font-weight: 500;
      fill: var(--md-sys-color-outline, #8e918f);
      font-variant-numeric: tabular-nums;
    }

    .series-line {
      fill: none;
      stroke-width: 2.5px;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .series-dot {
      stroke: var(--md-sys-color-surface, #111315);
      stroke-width: 1.5px;
    }

    /* Vertical Snap Scrubber */
    .scrubber-top-line {
      stroke: var(--chart-accent);
      stroke-width: 1.5;
      stroke-linecap: round;
    }

    .scrubber-line {
      stroke: var(--md-sys-color-on-surface, #ffffff);
      stroke-width: 1.75;
      stroke-linecap: round;
    }

    .scrubber-anchor {
      fill: var(--scrubber-anchor-fill, var(--md-sys-color-surface-container-low, var(--card-background-color, #111315)));
      stroke: var(--md-sys-color-on-surface, #ffffff);
      stroke-width: 2;
    }

    /* 4. Interactive Legend Footer */
    .legend-row {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px 16px;
      padding: 2px 4px 0;
    }

    .legend-item {
      border: 0;
      padding: 4px 6px;
      border-radius: 9999px;
      background: transparent;
      color: var(--md-sys-color-on-surface, #e3e2e6);
      font: inherit;
      font-size: 0.85rem;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: default;
      transition: opacity 180ms ease, background-color 150ms ease;
      -webkit-tap-highlight-color: transparent;
    }

    .legend-item.is-interactive {
      cursor: pointer;
    }

    .legend-item.is-interactive:hover {
      background: color-mix(in srgb, currentColor 7%, transparent);
    }

    .legend-item.is-dimmed {
      opacity: 0.42;
    }

    .legend-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .legend-lbl {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 180px;
    }

    .m3e-chart-root.is-compact {
      gap: 10px;
    }

    .m3e-chart-root.is-compact .chart-header {
      min-height: 82px;
    }

    .m3e-chart-root.is-compact .range-btn {
      height: 34px;
    }

    .m3e-chart-root.is-compact .range-btn.is-selected {
      border-radius: 17px;
    }

    .m3e-chart-root.is-compact .hero-val {
      font-size: 1.95rem;
    }

    .m3e-chart-root.is-compact .chart-area {
      height: 152px;
    }
  `;
G([
  A({ attribute: !1 })
], W.prototype, "hass", 2);
G([
  A({ attribute: !1 })
], W.prototype, "entityIds", 2);
G([
  A({ type: String })
], W.prototype, "metricKind", 2);
G([
  A({ type: String })
], W.prototype, "unit", 2);
G([
  A({ attribute: !1 })
], W.prototype, "customColor", 2);
G([
  A({ type: String })
], W.prototype, "headerTitle", 2);
G([
  A({ type: Boolean })
], W.prototype, "compact", 2);
G([
  A({ type: Boolean })
], W.prototype, "genericLabels", 2);
G([
  A({ type: String })
], W.prototype, "metricLabel", 2);
G([
  b()
], W.prototype, "_range", 2);
G([
  b()
], W.prototype, "_offset", 2);
G([
  b()
], W.prototype, "_loading", 2);
G([
  b()
], W.prototype, "_series", 2);
G([
  b()
], W.prototype, "_isolatedEntityId", 2);
G([
  b()
], W.prototype, "_spec", 2);
G([
  b()
], W.prototype, "_plotWidth", 2);
G([
  b()
], W.prototype, "_scrubIdx", 2);
G([
  z(".chart-area")
], W.prototype, "_chartAreaEl", 2);
W = G([
  U("m3e-history-chart")
], W);
var Xa = Object.defineProperty, Ja = Object.getOwnPropertyDescriptor, lt = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ja(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Xa(e, i, r), r;
};
const Qa = /* @__PURE__ */ new Set(["ms", "s", "sec", "secs", "m", "min", "mins", "h", "hr", "hrs"]);
function le(t) {
  return String(t?.language ?? "").toLowerCase().startsWith("it");
}
function to(t, e) {
  return String(t?.attributes.device_class ?? "").toLowerCase() === "duration" ? !0 : Qa.has(e.trim().toLowerCase());
}
function De(t, e) {
  const i = e.trim().toLowerCase();
  return i === "ms" ? t / 6e4 : i === "s" || i === "sec" || i === "secs" ? t / 60 : i === "h" || i === "hr" || i === "hrs" ? t * 60 : t;
}
function Vs(t) {
  const e = Math.max(0, Math.round(t));
  if (e < 60) return `${e}min`;
  const i = Math.floor(e / 60), s = e % 60;
  return s === 0 ? `${i}h` : `${i}h ${s}m`;
}
function eo(t, e) {
  const i = Math.max(0, Math.round(t)), s = Math.floor(i / 60), r = i % 60;
  if (s === 0)
    return e ? `${r} ${r === 1 ? "minuto" : "minuti"}` : `${r} ${r === 1 ? "minute" : "minutes"}`;
  const a = e ? `${s} ${s === 1 ? "ora" : "ore"}` : `${s} ${s === 1 ? "hour" : "hours"}`;
  if (r === 0) return a;
  const o = e ? `${r} ${r === 1 ? "minuto" : "minuti"}` : `${r} ${r === 1 ? "minute" : "minutes"}`;
  return e ? `${a} e ${o}` : `${a} ${o}`;
}
function hs(t, e) {
  const i = Math.abs(t), s = Number.isInteger(t) || i >= 100 ? 0 : i >= 10 ? 1 : 2, r = le(e) ? "it-IT" : void 0;
  return new Intl.NumberFormat(r, {
    minimumFractionDigits: 0,
    maximumFractionDigits: s
  }).format(Number(t.toFixed(s)));
}
function Le(t, e, i) {
  const s = hs(t, i), r = e.trim();
  return r ? r === "%" ? `${s}%` : `${s} ${r}` : s;
}
function io(t, e, i, s) {
  if (e) {
    if (t >= 180) {
      const o = t / 60;
      return `${Number.isInteger(o) ? o : o.toFixed(1).replace(/\.0$/, "")}h`;
    }
    return `${Math.round(t)}m`;
  }
  const r = hs(t, s), a = i.trim();
  return a && a.length <= 3 ? a === "%" || a === "°C" || a === "°F" ? `${r}${a}` : `${r}${a}` : r;
}
function Us(t, e, i, s) {
  const r = (o) => o && o.charAt(0).toUpperCase() + o.slice(1);
  if (t.getFullYear() === e.getFullYear() && t.getMonth() === e.getMonth()) {
    const o = r(
      new Intl.DateTimeFormat(i, { month: "short" }).format(t).replace(/\.$/, "")
    );
    return s ? `${t.getDate()}–${e.getDate()} ${o}` : `${o} ${t.getDate()}–${e.getDate()}`;
  }
  const a = new Intl.DateTimeFormat(i, { month: "short", day: "numeric" });
  return `${a.format(t)}–${a.format(e)}`;
}
function ci(t, e, i) {
  const s = le(i), r = s ? "it-IT" : "en-US", a = /* @__PURE__ */ new Date(), o = (_) => _ && _.charAt(0).toUpperCase() + _.slice(1);
  if (t === "W") {
    const _ = new Date(a.getFullYear(), a.getMonth(), a.getDate() + e * 7), y = new Date(_.getFullYear(), _.getMonth(), _.getDate() - 6), x = [], w = [], $ = [], M = new Intl.DateTimeFormat(r, { weekday: "short" });
    for (let I = 0; I < 7; I++) {
      const k = new Date(y.getFullYear(), y.getMonth(), y.getDate() + I), D = new Date(y.getFullYear(), y.getMonth(), y.getDate() + I + 1);
      x.push(k.getTime()), w.push(D.getTime());
      const F = M.format(k).replace(/\.$/, "");
      $.push({ index: I, text: o(F.slice(0, 3)) });
    }
    const S = x[0], T = w[6], E = e === 0 ? s ? "Ultimi 7 giorni" : "Last 7 days" : Us(y, _, r, s);
    return { range: t, offset: e, start: S, end: T, bucketStarts: x, bucketEnds: w, periodLabel: E, xLabels: $ };
  }
  const n = new Date(a.getFullYear(), a.getMonth(), a.getDate() + e * 30), l = new Date(n.getFullYear(), n.getMonth(), n.getDate() - 29), d = [], c = [];
  for (let _ = 0; _ < 30; _++)
    d.push(
      new Date(l.getFullYear(), l.getMonth(), l.getDate() + _).getTime()
    ), c.push(
      new Date(l.getFullYear(), l.getMonth(), l.getDate() + _ + 1).getTime()
    );
  const h = d[0], u = c[29], m = e === 0 ? s ? "Ultimi 30 giorni" : "Last 30 days" : Us(l, n, r, s), v = [0, 5, 10, 15, 20, 25, 29].map((_) => ({
    index: _,
    text: String(new Date(d[_]).getDate())
  }));
  return { range: t, offset: e, start: h, end: u, bucketStarts: d, bucketEnds: c, periodLabel: m, xLabels: v };
}
function so(t) {
  const e = String(t?.attributes.device_class ?? "").toLowerCase(), i = String(t?.attributes.unit_of_measurement ?? "").toLowerCase();
  return e === "temperature" || i === "°c" || i === "°f" ? "temperature" : e === "moisture" ? "moisture" : e === "illuminance" || e === "energy" || e === "power" || i === "lx" || i === "lux" ? "illuminance" : "humidity";
}
let et = class extends H {
  constructor() {
    super(...arguments), this._range = "M", this._offset = 0, this._loading = !1, this._values = [], this._plotWidth = 320, this._scrubIdx = null, this._prevExtraSig = "", this._cache = /* @__PURE__ */ new Map(), this._fetchSeq = 0, this._lastQueryKey = "", this._pendingAnimDir = 0, this._animTimer = null, this._scrubPointerId = null, this._scrubStartX = 0, this._scrubStartY = 0, this._scrubActive = !1;
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-history-card: entity is required");
    const e = this._config, i = t.default_range === "W" ? "W" : "M";
    (!e || e.entity !== t.entity || e.aggregation !== t.aggregation) && (this._cache.clear(), this._lastQueryKey = "", this._values = [], this._prevSlide = void 0, this._scrubIdx = null), (!e || e.default_range !== t.default_range) && (this._range = i, this._offset = 0), this._config = {
      chart_style: "bar",
      default_range: "M",
      aggregation: "auto",
      ...t
    };
  }
  getCardSize() {
    return this._config?.compact ? 5 : 6;
  }
  getGridOptions() {
    return {
      rows: "auto",
      min_rows: this._config?.compact ? 4 : 5,
      columns: 12,
      min_columns: 6
    };
  }
  static getStubConfig(t) {
    const e = t?.states ?? {}, i = Object.keys(e).filter((r) => {
      if (!r.startsWith("sensor.") && !r.startsWith("counter.")) return !1;
      const a = e[r];
      if (!a) return !1;
      if (typeof a.attributes?.unit_of_measurement == "string" && a.attributes.unit_of_measurement)
        return !0;
      const o = Number(a.state);
      return a.state !== "" && Number.isFinite(o);
    });
    return {
      type: "custom:m3e-history-card",
      entity: i.find((r) => {
        const a = String(e[r]?.attributes.device_class ?? "").toLowerCase();
        return a === "duration" || a === "energy" || a === "power" || a === "temperature" || a === "humidity";
      }) ?? i[0] ?? "sensor.example",
      chart_style: "bar",
      default_range: "M"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: ["sensor", "counter"] } }
        },
        {
          name: "chart_style",
          selector: {
            select: {
              mode: "box",
              options: [
                { value: "bar", label: "Capsule Bars (Week / Month)" },
                { value: "line", label: "Line & Dots (D / W / M / 3M / Y)" }
              ]
            }
          }
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:chart-bar",
          title: "Content & Data",
          schema: [
            {
              name: "name",
              selector: { entity_name: {} },
              context: { entity: "entity" }
            },
            {
              type: "grid",
              name: "",
              schema: [
                {
                  name: "default_range",
                  selector: {
                    select: {
                      mode: "dropdown",
                      options: [
                        { value: "M", label: "Month / Mese" },
                        { value: "W", label: "Week / Settimana" }
                      ]
                    }
                  }
                },
                {
                  name: "aggregation",
                  selector: {
                    select: {
                      mode: "dropdown",
                      options: [
                        { value: "auto", label: "Auto (sensor type)" },
                        { value: "sum", label: "Daily Total / Delta (sum)" },
                        { value: "avg", label: "Daily Average (mean)" },
                        { value: "max", label: "Daily Peak (max)" }
                      ]
                    }
                  }
                }
              ]
            },
            { name: "metric_label", selector: { text: {} } },
            {
              name: "entities",
              selector: { entity: { multiple: !0, domain: ["sensor", "counter"] } }
            }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:palette",
          title: "Appearance",
          schema: [
            {
              name: "accent_color",
              selector: { ui_color: { default_color: "state", include_state: !0 } }
            },
            { name: "transparent", selector: { boolean: {} } },
            { name: "compact", selector: { boolean: {} } }
          ]
        }
      ],
      computeLabel: (t, e) => (le(e) ? {
        entity: "Entità sensore o contatore",
        chart_style: "Stile grafico",
        name: "Nome entità",
        default_range: "Vista predefinita (Settimana / Mese)",
        aggregation: "Aggregazione giornaliera",
        metric_label: "Etichetta unità (es. al giorno (media))",
        entities: "Sensori extra (per modalità Line & Dots multi-sensore)",
        accent_color: "Colore tema (controlli e grafico)",
        transparent: "Sfondo trasparente (ignora stile Material You)",
        compact: "Modalità compatta (barre più basse)"
      } : {
        entity: "Sensor or Counter Entity",
        chart_style: "Chart Style",
        name: "Entity Name",
        default_range: "Default View (Week / Month)",
        aggregation: "Daily Aggregation",
        metric_label: "Metric Label (e.g. per day (avg))",
        entities: "Extra Sensors (for multi-sensor Line & Dots mode)",
        accent_color: "Theme Color (Controls & Chart)",
        transparent: "Transparent background (bypass Material You card style)",
        compact: "Compact mode (shorter bars)"
      })[t.name] ?? t.name
    };
  }
  connectedCallback() {
    super.connectedCallback(), typeof ResizeObserver < "u" && (this._ro = new ResizeObserver((t) => {
      for (const e of t) {
        const i = Math.round(e.contentRect.width);
        i > 120 && Math.abs(i - this._plotWidth) > 2 && (this._plotWidth = i);
      }
    }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._ro?.disconnect(), this._cancelSlideAnims();
  }
  firstUpdated() {
    this._stageEl && this._ro && this._ro.observe(this._stageEl);
  }
  shouldUpdate(t) {
    if (!this._config) return !1;
    if (t.has("_config") || t.has("_range") || t.has("_offset") || t.has("_loading") || t.has("_values") || t.has("_spec") || t.has("_plotWidth") || t.has("_scrubIdx") || t.has("_prevSlide"))
      return !0;
    if (t.has("hass") && this.hass) {
      const e = t.get("hass");
      if (!e) return !0;
      const i = this.hass.states[this._config.entity], s = (this._config.entities ?? []).map((r) => `${r}:${this.hass?.states[r]?.state ?? ""}`).join("|");
      return i !== this._prevEntity || s !== this._prevExtraSig || e.language !== this.hass.language || e.themes?.darkMode !== this.hass.themes?.darkMode;
    }
    return !0;
  }
  updated(t) {
    if (this._config && this.hass && (this._prevEntity = this.hass.states[this._config.entity], this._prevExtraSig = (this._config.entities ?? []).map((e) => `${e}:${this.hass?.states[e]?.state ?? ""}`).join("|")), this._stageEl && this._ro && this._ro.observe(this._stageEl), this._config?.chart_style !== "line" && this.hass && this._config?.entity) {
      const e = `${this._config.entity}|${this._config.aggregation ?? "auto"}|${this._range}|${this._offset}`;
      e !== this._lastQueryKey && (this._lastQueryKey = e, this._loadBarWindow(this._range, this._offset));
    }
    if (this._pendingAnimDir !== 0 && this._incomingEl && (t.has("_values") || t.has("_prevSlide") || t.has("_spec"))) {
      const e = this._pendingAnimDir;
      this._pendingAnimDir = 0, this._runCarouselSlide(e);
    }
  }
  get _entity() {
    return this._config?.entity ? this.hass?.states[this._config.entity] : void 0;
  }
  _getEffectiveMode(t) {
    const e = String(t?.attributes.unit_of_measurement ?? "").trim(), i = to(t, e), s = this._config?.aggregation ?? "auto", r = (this._config?.entity ?? "").split(".")[0], a = String(t?.attributes.state_class ?? "").toLowerCase(), o = String(t?.attributes.device_class ?? "").toLowerCase();
    return s === "sum" ? { agg: "sum", isAdditive: !0, isDuration: i, unit: e } : s === "max" ? { agg: "max", isAdditive: i, isDuration: i, unit: e } : s === "avg" ? { agg: "avg", isAdditive: !1, isDuration: i, unit: e } : r === "counter" || a === "total_increasing" || a === "total" ? { agg: "sum", isAdditive: !0, isDuration: i, unit: e } : o === "duration" || i ? { agg: "max", isAdditive: !0, isDuration: !0, unit: e } : { agg: "avg", isAdditive: !1, isDuration: !1, unit: e };
  }
  _cacheKey(t, e) {
    return `${this._config?.entity ?? ""}|${this._config?.aggregation ?? "auto"}|${t}|${e}`;
  }
  _captureCurrentSlide() {
    if (!this._spec) return;
    const { isAdditive: t, isDuration: e, unit: i } = this._getEffectiveMode(this._entity);
    return {
      spec: this._spec,
      values: [...this._values],
      isDuration: e,
      isAdditive: t,
      unit: i
    };
  }
  _navigate(t, e, i) {
    const s = Math.min(0, e);
    if (t === this._range && s === this._offset) return;
    navigator.vibrate?.(6), this._scrubIdx = null, this._cancelSlideAnims(), this._prevSlide = this._captureCurrentSlide();
    const r = this._cacheKey(t, s), a = this._cache.get(r);
    this._range = t, this._offset = s, a ? (this._spec = ci(t, s, this.hass), this._values = [...a], this._loading = !1, this._lastQueryKey = r, this._pendingAnimDir = i) : this._pendingAnimDir = i;
  }
  _setRange(t) {
    if (this._range === t) return;
    const e = t === "M" ? 1 : -1;
    this._navigate(t, 0, e);
  }
  _stepOffset(t) {
    const e = Math.min(0, this._offset + t);
    e !== this._offset && this._navigate(this._range, e, t);
  }
  _resetToPresent() {
    this._offset !== 0 && this._navigate(this._range, 0, 1);
  }
  _cancelSlideAnims() {
    this._animTimer !== null && (window.clearTimeout(this._animTimer), this._animTimer = null), this._outgoingAnim?.cancel(), this._incomingAnim?.cancel(), this._outgoingAnim = void 0, this._incomingAnim = void 0;
  }
  _runCarouselSlide(t) {
    this._cancelSlideAnims();
    const e = this._outgoingEl, i = this._incomingEl;
    if (!i || typeof i.animate != "function") {
      this._prevSlide = void 0;
      return;
    }
    const s = "cubic-bezier(0.2, 0, 0, 1)", r = 280, a = 36;
    e && typeof e.animate == "function" && (this._outgoingAnim = e.animate(
      [
        { transform: "translate3d(0, 0, 0)", opacity: 1 },
        { transform: `translate3d(${-t * a}%, 0, 0)`, opacity: 0 }
      ],
      { duration: r, easing: s, fill: "forwards" }
    )), this._incomingAnim = i.animate(
      [
        { transform: `translate3d(${t * a}%, 0, 0)`, opacity: 0 },
        { transform: "translate3d(0, 0, 0)", opacity: 1 }
      ],
      { duration: r, easing: s, fill: "both" }
    );
    const o = () => {
      this._prevSlide = void 0, this._outgoingAnim = void 0, this._incomingAnim = void 0, this._animTimer !== null && (window.clearTimeout(this._animTimer), this._animTimer = null);
    };
    this._incomingAnim.onfinish = o, this._animTimer = window.setTimeout(o, r + 40);
  }
  async _fetchDailyBuckets(t, e, i, s, r, a) {
    const o = Date.now(), n = e.bucketStarts.length;
    if (!this.hass || e.start > o)
      return Array.from({ length: n }, () => null);
    const l = new Date(e.start).toISOString(), d = new Date(Math.min(e.end, o)).toISOString();
    let c = null;
    if (typeof this.hass.callWS == "function")
      try {
        const h = i === "max", m = (await this.hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: l,
          end_time: d,
          statistic_ids: [t],
          period: h ? "hour" : "day",
          types: ["mean", "max", "sum", "state", "change"]
        }))?.[t];
        Array.isArray(m) && m.length > 0 && (c = h ? this._bucketHourlyMaxRows(m, e, s, r, a, o, t) : this._bucketStatRows(m, e, i, s, r, a, o));
      } catch {
      }
    if (!c && (e.offset === 0 || e.range === "W")) {
      const h = await this._fetchRawHistory(t, l, d);
      h.length > 0 && (c = this._bucketRawRows(h, e, i, s, r, a, o));
    }
    return c || (c = e.bucketStarts.map((h) => h > o ? null : r ? 0 : null)), c;
  }
  async _fetchRawHistory(t, e, i) {
    if (!this.hass) return [];
    if (typeof this.hass.callWS == "function")
      try {
        const r = (await this.hass.callWS({
          type: "history/history_during_period",
          start_time: e,
          end_time: i,
          entity_ids: [t],
          minimal_response: !0,
          no_attributes: !0,
          significant_changes_only: !1
        }))?.[t];
        if (Array.isArray(r)) return r;
      } catch {
      }
    if (typeof this.hass.callApi == "function")
      try {
        const s = await this.hass.callApi(
          "GET",
          `history/period/${e}?end_time=${encodeURIComponent(i)}&filter_entity_id=${encodeURIComponent(t)}&minimal_response&no_attributes`
        );
        if (Array.isArray(s) && Array.isArray(s[0])) return s[0];
      } catch {
      }
    return [];
  }
  /**
   * Aggregates hourly recorder statistics into daily maxima while filtering out
   * Home Assistant's midnight-reset carryover spike (`00:00–01:00` holding
   * yesterday's final value for a few ms before a `history_stats` sensor resets
   * to 0), and merges the live entity state into today's bucket.
   */
  _bucketHourlyMaxRows(t, e, i, s, r, a, o) {
    const n = e.bucketStarts.length, l = Array.from({ length: n }, () => null);
    for (const c of t) {
      const h = typeof c.start == "number" ? c.start : Date.parse(String(c.start));
      if (!Number.isFinite(h) || h < e.start || h >= e.end || h > a) continue;
      const u = c.max ?? c.state ?? c.mean;
      if (u == null || !Number.isFinite(Number(u))) continue;
      const m = i ? De(Number(u), r) : Number(u), f = c.mean, v = f != null && Number.isFinite(Number(f)) ? i ? De(Number(f), r) : Number(f) : null;
      if (!(new Date(h).getHours() === 0 && (i && (m > 62 || v !== null && m > v * 3 && v < 60) || !i && v !== null && m > 0 && m > v * 3))) {
        for (let y = 0; y < n; y++)
          if (h >= e.bucketStarts[y] && h < e.bucketEnds[y]) {
            l[y] = l[y] === null ? m : Math.max(l[y], m);
            break;
          }
      }
    }
    const d = Number(this.hass?.states[o]?.state);
    if (Number.isFinite(d) && d >= 0) {
      const c = i ? De(d, r) : d;
      for (let h = 0; h < n; h++)
        if (e.bucketStarts[h] <= a && a < e.bucketEnds[h]) {
          l[h] = l[h] === null ? c : Math.max(l[h], c);
          break;
        }
    }
    return e.bucketStarts.map((c, h) => c > a ? null : l[h] !== null ? l[h] : s ? 0 : null);
  }
  _bucketStatRows(t, e, i, s, r, a, o) {
    const n = e.bucketStarts.length, l = Array.from({ length: n }, () => null);
    let d = null;
    for (const c of t) {
      const h = typeof c.start == "number" ? c.start : Date.parse(String(c.start));
      if (!Number.isFinite(h)) continue;
      let u = null;
      if (i === "sum")
        if (c.change !== null && c.change !== void 0 && Number.isFinite(Number(c.change)))
          u = Math.max(0, Number(c.change));
        else if (c.sum !== null && c.sum !== void 0 && Number.isFinite(Number(c.sum))) {
          const f = Number(c.sum);
          d !== null && (u = Math.max(0, f - d)), d = f;
        } else {
          const f = c.state ?? c.max ?? c.mean;
          f != null && Number.isFinite(Number(f)) && (u = Math.max(0, Number(f)));
        }
      else if (i === "max") {
        const f = c.max ?? c.state ?? c.mean;
        f != null && Number.isFinite(Number(f)) && (u = Number(f));
      } else {
        const f = c.mean ?? c.state ?? c.max;
        f != null && Number.isFinite(Number(f)) && (u = Number(f));
      }
      if (c.sum !== null && c.sum !== void 0 && Number.isFinite(Number(c.sum)) && (d = Number(c.sum)), u === null || h < e.start || h >= e.end || h > o) continue;
      const m = s ? De(u, a) : u;
      for (let f = 0; f < n; f++)
        if (h >= e.bucketStarts[f] && h < e.bucketEnds[f]) {
          l[f] = r ? (l[f] ?? 0) + Math.max(0, m) : m;
          break;
        }
    }
    return e.bucketStarts.map((c, h) => c > o ? null : l[h] !== null ? l[h] : r ? 0 : null);
  }
  _bucketRawRows(t, e, i, s, r, a, o) {
    const n = e.bucketStarts.length, l = Array.from({ length: n }, () => []);
    for (const d of t) {
      const c = Number(d.s ?? d.state);
      if (!Number.isFinite(c)) continue;
      const h = typeof d.lu == "number" ? d.lu * 1e3 : d.last_updated ? Date.parse(d.last_updated) : NaN;
      if (!Number.isFinite(h) || h < e.start || h >= e.end || h > o) continue;
      const u = s ? De(c, a) : c;
      for (let m = 0; m < n; m++)
        if (h >= e.bucketStarts[m] && h < e.bucketEnds[m]) {
          l[m].push(u);
          break;
        }
    }
    return e.bucketStarts.map((d, c) => {
      if (d > o) return null;
      const h = l[c];
      if (h.length === 0) return r ? 0 : null;
      if (i === "sum") {
        let u = 0;
        for (let m = 1; m < h.length; m++) {
          const f = h[m] - h[m - 1];
          u += f >= 0 ? f : h[m];
        }
        return Math.max(0, u || h[h.length - 1]);
      }
      return i === "max" ? Math.max(...h) : h.reduce((u, m) => u + m, 0) / h.length;
    });
  }
  async _loadBarWindow(t, e) {
    if (!this.hass || !this._config?.entity) return;
    const i = this._cacheKey(t, e), s = ++this._fetchSeq, r = ci(t, e, this.hass), { agg: a, isAdditive: o, isDuration: n, unit: l } = this._getEffectiveMode(this._entity);
    this._spec = r, this._loading = !0;
    try {
      const d = await this._fetchDailyBuckets(
        this._config.entity,
        r,
        a,
        n,
        o,
        l
      );
      if (s !== this._fetchSeq) return;
      this._cache.set(i, d), this._values = d, this._loading = !1;
      const c = this._cacheKey(t, e - 1);
      if (!this._cache.has(c)) {
        const h = ci(t, e - 1, this.hass);
        this._fetchDailyBuckets(
          this._config.entity,
          h,
          a,
          n,
          o,
          l
        ).then((u) => {
          this._cache.set(c, u);
        });
      }
    } catch {
      if (s !== this._fetchSeq) return;
      this._values = r.bucketStarts.map(() => null), this._loading = !1;
    }
  }
  /* =========================================================================
     VERTICAL SNAPPING SCRUBBER ON CHART STAGE (touch-action: pan-y)
     ========================================================================= */
  _snapIndexFromClientX(t) {
    if (!this._stageEl || !this._spec) return null;
    const e = this._stageEl.getBoundingClientRect();
    if (e.width <= 0) return null;
    const i = Math.max(240, this._plotWidth), s = 6, a = Math.max(120, i - s - 46), o = Math.max(1, this._spec.bucketStarts.length), n = a / o, l = (t - e.left) / e.width * i;
    let d = null, c = 1 / 0;
    for (let h = 0; h < this._values.length; h++) {
      const u = this._values[h];
      if (u === null || u <= 0) continue;
      const m = s + (h + 0.5) * n, f = Math.abs(l - m);
      f < c && (c = f, d = h);
    }
    return d;
  }
  _onStagePointerDown(t) {
    if (t.button !== 0 && t.pointerType === "mouse") return;
    this._scrubPointerId = t.pointerId, this._scrubStartX = t.clientX, this._scrubStartY = t.clientY, this._scrubActive = !1;
    const e = this._snapIndexFromClientX(t.clientX);
    e !== null && (e !== this._scrubIdx && navigator.vibrate?.(4), this._scrubIdx = e);
  }
  _onStagePointerMove(t) {
    if (this._scrubPointerId !== t.pointerId) return;
    const e = t.clientX - this._scrubStartX, i = t.clientY - this._scrubStartY;
    if (!this._scrubActive) {
      if (Math.abs(i) > 10 && Math.abs(i) > Math.abs(e) * 1.4) {
        this._scrubPointerId = null;
        return;
      }
      Math.abs(e) > 6 && Math.abs(e) >= Math.abs(i) && (this._scrubActive = !0, this._stageEl?.setPointerCapture?.(t.pointerId));
    }
    if (this._scrubActive || t.pointerType === "mouse") {
      const s = this._snapIndexFromClientX(t.clientX);
      s !== null && s !== this._scrubIdx && (navigator.vibrate?.(4), this._scrubIdx = s);
    }
  }
  _onStagePointerEnd(t) {
    this._scrubPointerId === t.pointerId && (this._stageEl?.hasPointerCapture?.(t.pointerId) && this._stageEl.releasePointerCapture(t.pointerId), this._scrubPointerId = null, this._scrubActive = !1);
  }
  _formatScrubDate(t) {
    const e = le(this.hass), i = e ? "it-IT" : "en-US", s = new Date(t), r = /* @__PURE__ */ new Date(), a = (l) => new Date(l.getFullYear(), l.getMonth(), l.getDate()).getTime(), o = Math.round((a(r) - a(s)) / 864e5);
    if (o === 0) return e ? "Oggi" : "Today";
    if (o === 1) return e ? "Ieri" : "Yesterday";
    const n = new Intl.DateTimeFormat(i, {
      weekday: "short",
      month: "short",
      day: "numeric"
    }).format(s);
    return n && n.charAt(0).toUpperCase() + n.slice(1);
  }
  /* =========================================================================
     SUMMARY STATS & SVG LAYER RENDERING
     ========================================================================= */
  _computeWindowSummary(t, e, i, s, r) {
    const a = le(this.hass), o = Date.now(), n = this._config?.metric_label?.trim();
    if (s) {
      let x = 0, w = 0, $ = 0;
      for (let D = 0; D < t.bucketStarts.length; D++) {
        t.bucketStarts[D] <= o && $++;
        const F = e[D];
        F !== null && F > 0 && (x += F, F > w && (w = F));
      }
      const M = Math.max(1, $), S = x / M, T = w > 0, E = i ? Vs(S) : Le(S, r, this.hass), I = n || (a ? "al giorno (media)" : "per day (avg)");
      let k;
      if (!T)
        k = a ? "Nessun dato registrato in questo periodo" : "No data tracked in this period";
      else {
        const D = i ? eo(x, a) : Le(x, r, this.hass);
        t.offset === 0 ? k = a ? `Totale di ${D} negli ultimi ${t.range === "M" ? "30 giorni" : "7 giorni"}` : `Total of ${D} in the last ${t.range === "M" ? "30 days" : "7 days"}` : k = a ? `Totale di ${D} in questo periodo` : `Total of ${D} in this period`;
      }
      return { heroText: E, heroLabel: I, subtitleText: k, hasPositiveBars: T, maxBarVal: w };
    }
    const l = e.filter((x) => x !== null && Number.isFinite(x));
    if (l.length === 0)
      return {
        heroText: a ? "Nessun dato" : "No data",
        heroLabel: n || "",
        subtitleText: a ? "Nessun dato registrato in questo periodo" : "No data tracked in this period",
        hasPositiveBars: !1,
        maxBarVal: 0
      };
    const d = l.reduce((x, w) => x + w, 0) / l.length, c = Math.min(...l), h = Math.max(...l), u = h > 0, m = Le(d, r, this.hass), f = n || (a ? "al giorno (media)" : "per day (avg)"), v = Le(c, r, this.hass), _ = Le(h, r, this.hass), y = a ? `Escursione da ${v} a ${_} nel periodo` : `Range from ${v} to ${_} in this period`;
    return { heroText: m, heroLabel: f, subtitleText: y, hasPositiveBars: u, maxBarVal: h };
  }
  _renderCapsuleSvg(t, e) {
    const { spec: i, values: s, isDuration: r, unit: a } = t, o = !!this._config?.compact, n = Math.max(1, i.bucketStarts.length), l = Math.max(240, this._plotWidth), d = o ? 152 : 228, c = 6, h = 46, u = o ? 14 : 18, m = d - (o ? 20 : 22), f = d - 4, v = m - (o ? 6 : 7), _ = Math.max(120, l - c - h), y = Math.max(48, v - u), x = _ / n, w = i.range === "W" ? Math.max(18, Math.min(28, x * 0.54)) : Math.max(5, Math.min(8, x * 0.62)), $ = w / 2, M = s.filter((N) => N !== null && N > 0), S = M.length > 0, T = S ? Math.max(...M) : 0, E = T > 0 ? Math.max(T * 1.08, r ? Math.ceil(T) : T) : 1, I = S ? [0, 1, 2, 3].map((N) => {
      const C = N / 3, O = C * E;
      return {
        y: v - C * y,
        label: io(O, r, a, this.hass)
      };
    }) : [], k = (N) => c + (N + 0.5) * x, D = e ? this._scrubIdx : null, F = D !== null && D >= 0 && D < s.length && s[D] !== null && s[D] > 0;
    return q`
      <svg class="chart-svg" viewBox="0 0 ${l} ${d}" role="img" aria-label=${i.periodLabel}>
        <!-- Top max horizontal reference line while scrubbing -->
        ${F && S ? q`
              <line
                x1=${c}
                y1=${u}
                x2=${Math.max(c + 40, l - h - 4)}
                y2=${u}
                class="scrubber-top-line"
              />
            ` : g}

        <!-- Minimal right-aligned Y-axis labels (completely hidden when no data) -->
        ${I.map(
      (N) => q`
            <text
              x=${l - 2}
              y=${(N.y + 4).toFixed(1)}
              text-anchor="end"
              class="y-tick-label"
            >${N.label}</text>
          `
    )}

        <!-- X-axis scan dots & day labels -->
        ${i.bucketStarts.map((N, C) => {
      const O = k(C);
      return q`<circle cx=${O.toFixed(1)} cy=${m} r="1.35" class="x-scan-dot" />`;
    })}

        ${i.xLabels.map((N) => {
      const C = k(N.index);
      return q`
            <text
              x=${C.toFixed(1)}
              y=${f}
              text-anchor="middle"
              class="x-tick-label"
            >${N.text}</text>
          `;
    })}

        <!-- Floating Vertical Capsule Bars (Stadium ends) -->
        ${s.map((N, C) => {
      if (N === null || N <= 0) return g;
      const O = k(C), R = N / E * y, j = Math.max(w, Math.min(y, R)), st = v - j;
      return q`
            <g class="bar-group ${F && D === C ? "is-hovered" : ""}">
              <rect
                class="capsule-bar"
                x=${(O - w / 2).toFixed(2)}
                y=${st.toFixed(2)}
                width=${w.toFixed(2)}
                height=${j.toFixed(2)}
                rx=${$.toFixed(2)}
                ry=${$.toFixed(2)}
                style="transform-origin: ${O.toFixed(1)}px ${v}px;"
              />
            </g>
          `;
    })}

        <!-- Native Vertical Snap Scrubber + Hollow Anchor Circle -->
        ${F && D !== null ? (() => {
      const N = s[D], C = k(D), O = N / E * y, R = Math.max(w, Math.min(y, O)), j = Math.max(u + 2, v - R);
      return q`
                <g class="scrubber-group" pointer-events="none">
                  <line
                    x1=${C.toFixed(2)}
                    y1=${u}
                    x2=${C.toFixed(2)}
                    y2=${j.toFixed(2)}
                    class="scrubber-line"
                  />
                  <circle
                    cx=${C.toFixed(2)}
                    cy=${j.toFixed(2)}
                    r="4.5"
                    class="scrubber-anchor"
                  />
                </g>
              `;
    })() : g}
      </svg>
    `;
  }
  _renderBarMode() {
    const t = le(this.hass), e = this._entity, { isAdditive: i, isDuration: s, unit: r } = this._getEffectiveMode(e), a = this._spec ?? ci(this._range, this._offset, this.hass), o = this._computeWindowSummary(a, this._values, s, i, r), n = this.hass?.themes?.darkMode !== !1, l = this._config?.accent_color ?? this._config?.bar_color, d = l ? xi(l, n) : null, c = d?.accent ?? (n ? "#97D0F9" : "#BFE4FF"), h = d?.onAccent ?? "#003351", u = d?.accent ?? (n ? "#2CE0D0" : "#00BFA5"), m = {
      spec: a,
      values: this._values,
      isDuration: s,
      isAdditive: i,
      unit: r
    }, f = t ? "Settimana" : "Week", v = t ? "Mese" : "Month", _ = gt(
      this.hass,
      e,
      this._config?.name,
      this._config?.entity
    ), y = this._scrubIdx !== null && this._scrubIdx >= 0 && this._scrubIdx < this._values.length ? this._values[this._scrubIdx] : null, x = y !== null && y > 0 && this._scrubIdx !== null;
    return p`
      <div
        class="history-root"
        style="--history-tab-accent: ${c}; --history-tab-on-accent: ${h}; --history-bar-color: ${u};"
      >
        <!-- 1. Top Dual Segmented Control (Week | Month) -->
        <div
          class="dual-tabs"
          role="tablist"
          aria-label=${t ? "Intervallo temporale" : "Time range"}
        >
          <button
            type="button"
            role="tab"
            class="dual-tab ${this._range === "W" ? "is-selected" : ""}"
            aria-selected=${String(this._range === "W")}
            @click=${() => this._setRange("W")}
          >
            ${f}
          </button>
          <button
            type="button"
            role="tab"
            class="dual-tab ${this._range === "M" ? "is-selected" : ""}"
            aria-selected=${String(this._range === "M")}
            @click=${() => this._setRange("M")}
          >
            ${v}
          </button>
        </div>

        <!-- 2. Contextual Header OR Active Scrubber Sample Inspection -->
        <div class="header-block">
          ${x ? p`
                <div class="scrub-value-row">
                  <div class="scrub-val-group">
                    ${s ? p`<span class="hero-val">${Vs(y)}</span>` : p`
                          <span class="hero-val">${hs(y, this.hass)}</span>
                          ${r ? p`<span class="hero-lbl">${r}</span>` : g}
                        `}
                  </div>
                  <button
                    type="button"
                    class="scrub-close-btn"
                    aria-label=${t ? "Chiudi selezione" : "Clear selection"}
                    @click=${() => {
      navigator.vibrate?.(4), this._scrubIdx = null;
    }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"
                      />
                    </svg>
                  </button>
                </div>
                <div class="scrub-date">
                  ${this._formatScrubDate(a.bucketStarts[this._scrubIdx])}
                </div>
              ` : p`
                <div class="period-row">
                  <span class="period-title">
                    ${this._offset === 0 ? _ : p`${_}<span class="period-suffix"> · ${a.periodLabel}</span>`}
                  </span>
                  <div class="nav-controls">
                    <button
                      type="button"
                      class="nav-circle"
                      aria-label=${t ? "Periodo precedente" : "Previous period"}
                      @click=${() => this._stepOffset(-1)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59Z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="nav-circle"
                      ?disabled=${this._offset === 0}
                      aria-label=${t ? "Periodo successivo" : "Next period"}
                      @click=${() => this._stepOffset(1)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6Z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="nav-circle ${this._offset < 0 ? "is-highlighted" : ""}"
                      ?disabled=${this._offset === 0}
                      aria-label=${t ? "Torna al presente" : "Jump to present"}
                      @click=${() => this._resetToPresent()}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18Zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12Z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <div class="hero-row">
                  <span class="hero-val">${o.heroText}</span>
                  ${o.heroLabel ? p`<span class="hero-lbl">${o.heroLabel}</span>` : g}
                </div>

                <div class="hero-subtitle">${o.subtitleText}</div>
              `}
        </div>

        <!-- 3. Dual-Layer Carousel Capsule Bar Chart -->
        <div
          class="chart-stage ${this._loading && !this._prevSlide ? "is-loading" : ""}"
          @pointerdown=${this._onStagePointerDown}
          @pointermove=${this._onStagePointerMove}
          @pointerup=${this._onStagePointerEnd}
          @pointercancel=${this._onStagePointerEnd}
        >
          ${this._prevSlide ? p`<div class="chart-layer outgoing">${this._renderCapsuleSvg(this._prevSlide, !1)}</div>` : g}
          <div class="chart-layer incoming">${this._renderCapsuleSvg(m, !0)}</div>
        </div>
      </div>
    `;
  }
  _renderLineMode() {
    const t = this._config?.entity;
    if (!t || !this.hass) return g;
    const e = this.hass.states[t], i = [], s = e?.attributes.entity_id;
    if (Array.isArray(s) && s.length > 0)
      for (const d of s)
        typeof d == "string" && this.hass.states[d] && !i.includes(d) && i.push(d);
    i.length === 0 && i.push(t);
    for (const d of this._config?.entities ?? [])
      d && !i.includes(d) && i.push(d);
    const r = this.hass.states[i[0]] ?? e, a = so(r), o = String(r?.attributes.unit_of_measurement ?? "").trim(), n = this._config?.accent_color ?? this._config?.bar_color, l = gt(this.hass, e, this._config?.name, t);
    return p`
      <m3e-history-chart
        .hass=${this.hass}
        .entityIds=${i}
        .metricKind=${a}
        .unit=${o}
        .customColor=${n}
        .headerTitle=${l}
        .compact=${!!this._config?.compact}
        .genericLabels=${!0}
        .metricLabel=${this._config?.metric_label ?? ""}
      ></m3e-history-chart>
    `;
  }
  render() {
    return this._config ? p`
      <ha-card
        class="history-card ${this._config.transparent ? "is-transparent" : ""} ${this._config.compact ? "is-compact" : ""}"
      >
        ${this._config.chart_style === "line" ? this._renderLineMode() : this._renderBarMode()}
      </ha-card>
    ` : g;
  }
};
et.styles = [
  K,
  B`
      :host {
        display: block;
        width: 100%;
      }

      /* Strictly preserve M3Y --ha-card-* tokens unless user explicitly opts into transparent */
      .history-card {
        padding: 18px 18px 16px;
        display: flex;
        flex-direction: column;
      }

      ha-card.history-card.is-transparent {
        --ha-card-background: transparent;
        --ha-card-box-shadow: none;
        --ha-card-border-width: 0px;
        --ha-card-border-color: transparent;
        --scrubber-anchor-fill: var(--md-sys-color-background, var(--primary-background-color, #111315));
        background: transparent;
        box-shadow: none;
        border-width: 0;
        border-color: transparent;
        padding: 6px 4px 4px;
      }

      .history-root {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      /* 1. Dual Segmented Control (Week | Month) */
      .dual-tabs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        width: 100%;
      }

      .dual-tab {
        height: 40px;
        border: 0;
        padding: 0 12px;
        border-radius: 12px;
        background: var(--md-sys-color-surface-container-high, #23262a);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        font-size: 0.9375rem;
        font-weight: 500;
        display: grid;
        place-items: center;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          border-radius 320ms cubic-bezier(0.2, 0, 0, 1),
          background-color 240ms cubic-bezier(0.2, 0, 0, 1),
          color 200ms cubic-bezier(0.2, 0, 0, 1),
          transform var(--m3e-spring-spatial-fast, 200ms cubic-bezier(0.2, 0, 0, 1));
      }

      .dual-tab:hover:not(.is-selected) {
        filter: brightness(1.08);
      }

      .dual-tab.is-selected {
        border-radius: 20px;
        background: var(--history-tab-accent);
        color: var(--history-tab-on-accent);
        font-weight: 600;
      }

      .dual-tab:active {
        transform: scale(0.96);
      }

      /* 2. Contextual Header */
      .header-block {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-height: 92px;
      }

      .scrub-value-row {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 2px;
      }

      .scrub-val-group {
        display: flex;
        align-items: baseline;
        gap: 4px;
      }

      .scrub-close-btn {
        width: 28px;
        height: 28px;
        border: 0;
        padding: 0;
        border-radius: 50%;
        background: var(--md-sys-color-surface-container-high, #23262a);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        flex-shrink: 0;
        -webkit-tap-highlight-color: transparent;
        transition:
          background-color 160ms ease,
          transform var(--m3e-spring-spatial-fast, 200ms ease);
      }

      .scrub-close-btn:hover {
        filter: brightness(1.1);
      }

      .scrub-close-btn:active {
        transform: scale(0.9);
      }

      .scrub-close-btn svg {
        width: 16px;
        height: 16px;
      }

      .scrub-date {
        font-size: 0.9375rem;
        font-weight: 500;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        line-height: 1.3;
      }

      .period-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .period-title {
        font-size: 1.15rem;
        font-weight: 500;
        line-height: 1.25;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .period-suffix {
        font-weight: 400;
        color: var(--md-sys-color-on-surface-variant, #c4c7c5);
      }

      .nav-controls {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      .nav-circle {
        width: 36px;
        height: 36px;
        border: 0;
        padding: 0;
        border-radius: 50%;
        background: var(--md-sys-color-surface-container-high, #23262a);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          opacity 180ms ease,
          background-color 180ms ease,
          color 180ms ease,
          transform var(--m3e-spring-spatial-fast, 200ms ease);
      }

      .nav-circle:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .nav-circle.is-highlighted {
        background: color-mix(
          in srgb,
          var(--history-tab-accent) 22%,
          var(--md-sys-color-surface-container-high, #23262a)
        );
        color: var(--history-tab-accent);
      }

      .nav-circle:not(:disabled):active {
        transform: scale(0.9);
      }

      .nav-circle svg {
        width: 20px;
        height: 20px;
      }

      .hero-row {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 2px;
      }

      .hero-val {
        font-size: 2.4rem;
        font-weight: 600;
        line-height: 1.08;
        letter-spacing: -0.025em;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      .hero-lbl {
        font-size: 1rem;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c7c5);
      }

      .hero-subtitle {
        font-size: 0.875rem;
        line-height: 1.38;
        color: var(--md-sys-color-on-surface-variant, #c4c7c5);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      /* 3. Carousel Capsule Chart Stage */
      .chart-stage {
        position: relative;
        width: 100%;
        height: 228px;
        overflow: hidden;
        touch-action: pan-y;
        cursor: pointer;
        transition: opacity 180ms ease;
      }

      .chart-stage.is-loading {
        opacity: 0.45;
      }

      .chart-layer {
        width: 100%;
        height: 100%;
        will-change: transform, opacity;
      }

      .chart-layer.outgoing {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      .chart-layer.outgoing .capsule-bar {
        animation: none;
      }

      .chart-layer.incoming {
        position: relative;
      }

      .chart-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }

      .y-tick-label {
        font-size: 0.75rem;
        font-weight: 500;
        fill: var(--md-sys-color-outline, #8e918f);
        font-variant-numeric: tabular-nums;
      }

      .x-scan-dot {
        fill: var(--md-sys-color-outline-variant, #5c5f5e);
      }

      .x-tick-label {
        font-size: 0.75rem;
        font-weight: 500;
        fill: var(--md-sys-color-outline, #8e918f);
        font-variant-numeric: tabular-nums;
      }

      @keyframes m3e-capsule-rise {
        from {
          transform: scaleY(0.18);
          opacity: 0.5;
        }
        to {
          transform: scaleY(1);
          opacity: 1;
        }
      }

      .bar-group {
        transition: opacity 160ms ease;
      }

      .capsule-bar {
        fill: var(--history-bar-color);
        animation: m3e-capsule-rise 360ms var(--m3e-spring-spatial-default, cubic-bezier(0.2, 0, 0, 1)) both;
        transition: filter 160ms ease;
      }

      .bar-group.is-hovered .capsule-bar {
        filter: brightness(1.08);
      }

      /* Vertical Snap Scrubber */
      .scrubber-top-line {
        stroke: var(--history-bar-color);
        stroke-width: 1.5;
        stroke-linecap: round;
      }

      .scrubber-line {
        stroke: var(--md-sys-color-on-surface, #ffffff);
        stroke-width: 1.75;
        stroke-linecap: round;
      }

      .scrubber-anchor {
        fill: var(--scrubber-anchor-fill, var(--md-sys-color-surface-container-low, var(--card-background-color, #111315)));
        stroke: var(--md-sys-color-on-surface, #ffffff);
        stroke-width: 2;
      }

      /* Compact Mode (shorter bars & tighter vertical rhythm) */
      .history-card.is-compact:not(.is-transparent) {
        padding: 14px 16px 12px;
      }

      .history-card.is-compact .history-root {
        gap: 10px;
      }

      .history-card.is-compact .header-block {
        min-height: 82px;
      }

      .history-card.is-compact .dual-tab {
        height: 36px;
      }

      .history-card.is-compact .dual-tab.is-selected {
        border-radius: 18px;
      }

      .history-card.is-compact .hero-val {
        font-size: 2rem;
      }

      .history-card.is-compact .chart-stage {
        height: 152px;
      }
    `
];
lt([
  A({ attribute: !1 })
], et.prototype, "hass", 2);
lt([
  b()
], et.prototype, "_config", 2);
lt([
  b()
], et.prototype, "_range", 2);
lt([
  b()
], et.prototype, "_offset", 2);
lt([
  b()
], et.prototype, "_loading", 2);
lt([
  b()
], et.prototype, "_values", 2);
lt([
  b()
], et.prototype, "_spec", 2);
lt([
  b()
], et.prototype, "_plotWidth", 2);
lt([
  b()
], et.prototype, "_scrubIdx", 2);
lt([
  b()
], et.prototype, "_prevSlide", 2);
lt([
  z(".chart-stage")
], et.prototype, "_stageEl", 2);
lt([
  z(".chart-layer.outgoing")
], et.prototype, "_outgoingEl", 2);
lt([
  z(".chart-layer.incoming")
], et.prototype, "_incomingEl", 2);
et = lt([
  U("m3e-history-card")
], et);
var ro = Object.defineProperty, ao = Object.getOwnPropertyDescriptor, it = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? ao(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && ro(e, i, r), r;
};
const Zs = 8, oo = 420, no = [
  { id: "warm-gold", label: "Candle", hex: "#FFE066", rgb: [255, 224, 102], kelvin: 2200 },
  { id: "warm-amber", label: "Warm", hex: "#FFE68A", rgb: [255, 230, 138], kelvin: 2700 },
  { id: "soft-white", label: "Soft White", hex: "#FFF0B8", rgb: [255, 240, 184], kelvin: 3200 },
  { id: "neutral", label: "Neutral", hex: "#FFF7E0", rgb: [255, 247, 224], kelvin: 4e3 },
  { id: "daylight", label: "Daylight", hex: "#FFFFFF", rgb: [255, 255, 255], kelvin: 5e3 },
  { id: "cool", label: "Cool", hex: "#E3F2FD", rgb: [227, 242, 253], kelvin: 6500 },
  { id: "coral", label: "Coral", hex: "#FFAB91", rgb: [255, 171, 145] },
  { id: "lavender", label: "Lavender", hex: "#CE93D8", rgb: [206, 147, 216] }
], xr = "m3e-light-recent-colors:", lo = 6;
function wr(t) {
  try {
    const e = window.localStorage.getItem(`${xr}${t}`);
    if (!e) return [];
    const i = JSON.parse(e);
    return Array.isArray(i) ? i.filter(
      (s) => s && typeof s.id == "string" && typeof s.hex == "string" && Array.isArray(s.rgb)
    ) : [];
  } catch {
    return [];
  }
}
function co(t, e) {
  try {
    const i = wr(t).filter((r) => r.hex !== e.hex), s = [e, ...i].slice(0, lo);
    window.localStorage.setItem(`${xr}${t}`, JSON.stringify(s));
  } catch {
  }
}
function Wi([t, e, i]) {
  return "#" + [t, e, i].map((s) => Math.max(0, Math.min(255, Math.round(s))).toString(16).padStart(2, "0")).join("");
}
function ji(t) {
  const e = Math.max(2e3, Math.min(6500, t));
  return e <= 2400 ? [255, 224, 102] : e <= 2900 ? [255, 230, 138] : e <= 3600 ? [255, 240, 184] : e <= 4500 ? [255, 247, 224] : e <= 5600 ? [255, 255, 255] : [227, 242, 253];
}
function po([t, e, i]) {
  const [s, r, a] = [t, e, i].map((o) => {
    const n = o / 255;
    return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s + 0.7152 * r + 0.0722 * a;
}
let X = class extends H {
  constructor() {
    super(...arguments), this._dragging = !1, this._pressed = !1, this._dragPct = null, this._popupOpen = !1, this._popupDragging = !1, this._popupDragPct = null, this._selectedPresetId = null, this._scenesSheetOpen = !1, this._scenesSheetClosing = !1, this._activeSceneId = null, this._scenesSheetCloseTimer = null, this._pointerId = null, this._pointerStartX = 0, this._pointerStartY = 0, this._hasMoved = !1, this._longPressTriggered = !1, this._longPressTimer = null, this._scenesSheetToken = null, this._onDialogBackdropClick = (t) => {
      t.target === this._dialogEl && this.closePopup();
    }, this._onDialogCancel = (t) => {
      t.preventDefault(), this._scenesSheetOpen ? this._closeScenesSheet() : this.closePopup();
    }, this._onTilePointerDown = (t) => {
      if (this._isUnavailable || t.button !== 0) return;
      const e = t.currentTarget;
      this._pointerId = t.pointerId, this._pointerStartX = t.clientX, this._pointerStartY = t.clientY, this._hasMoved = !1, this._longPressTriggered = !1, this._pressed = !0, e.setPointerCapture(t.pointerId), this._clearLongPress(), this._longPressTimer = window.setTimeout(() => {
        !this._hasMoved && this._pointerId !== null && (this._longPressTriggered = !0, this._resetTilePointer(e), this.openPopup());
      }, oo);
    }, this._onTilePointerMove = (t) => {
      if (this._pointerId !== t.pointerId || !this._supportsBrightness) return;
      const e = Math.abs(t.clientX - this._pointerStartX), i = Math.abs(t.clientY - this._pointerStartY);
      if (!this._hasMoved) {
        if (e < Zs && i < Zs) return;
        if (this._clearLongPress(), i > e) {
          this._resetTilePointer(t.currentTarget);
          return;
        }
        this._hasMoved = !0, this._dragging = !0;
      }
      const s = this._computeHorizontalPct(t.clientX, t.currentTarget);
      s !== this._dragPct && (this._dragPct = s);
    }, this._onTilePointerUp = (t) => {
      if (this._pointerId !== t.pointerId) return;
      const e = t.currentTarget;
      this._clearLongPress(), this._longPressTriggered || (this._hasMoved && this._dragPct !== null ? this._emitBrightness(this._dragPct) : this._toggleLight()), this._resetTilePointer(e);
    }, this._onTilePointerCancel = (t) => {
      this._pointerId === t.pointerId && (this._clearLongPress(), this._resetTilePointer(t.currentTarget));
    }, this._onTileContextMenu = (t) => {
      t.preventDefault(), this.openPopup();
    }, this._onKeyDown = (t) => {
      if (!this._isUnavailable) {
        if (t.key === " " || t.key === "Enter")
          t.preventDefault(), this._toggleLight();
        else if (t.key === "o" || t.key === "O")
          t.preventDefault(), this.openPopup();
        else if (this._supportsBrightness) {
          const e = t.shiftKey ? 10 : 5;
          t.key === "ArrowRight" || t.key === "ArrowUp" ? (t.preventDefault(), this._emitBrightness(Math.min(100, this._brightnessPct + e))) : (t.key === "ArrowLeft" || t.key === "ArrowDown") && (t.preventDefault(), this._emitBrightness(Math.max(0, this._brightnessPct - e)));
        }
      }
    }, this._onCapsulePointerDown = (t) => {
      if (this._isUnavailable || t.pointerType === "mouse" && t.button !== 0 || !this._supportsBrightness)
        return;
      t.preventDefault();
      const e = t.currentTarget;
      e.setPointerCapture(t.pointerId), this._popupDragging = !0;
      const i = this._computeVerticalPct(t.clientY, e);
      this._popupDragPct = i;
    }, this._onCapsulePointerMove = (t) => {
      if (!this._popupDragging) return;
      t.preventDefault();
      const e = this._computeVerticalPct(t.clientY, t.currentTarget);
      e !== this._popupDragPct && (this._popupDragPct = e);
    }, this._onCapsulePointerUp = (t) => {
      if (!this._popupDragging) return;
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId), this._popupDragPct !== null && this._emitBrightness(this._popupDragPct), this._popupDragging = !1, this._popupDragPct = null;
    };
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-light-card",
      entity: (t ? Object.keys(t.states).find((i) => i.startsWith("light.")) : void 0) ?? "light.living_room",
      use_light_color: !0,
      allow_drag_off: !0
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: !0, selector: { entity: { domain: "light" } } },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:text-short",
          title: "Content",
          schema: [
            {
              name: "name",
              selector: { entity_name: {} },
              context: { entity: "entity" }
            },
            { name: "icon", selector: { icon: {} } },
            {
              name: "card_style",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "default", label: "Google Home (Default 28px)" },
                    { value: "morph", label: "Google Home Morph (28px ↔ Pillola)" },
                    { value: "pill", label: "Pillola piena (M3 Stadium)" },
                    { value: "expressive", label: "M3 Expressive Morph (20px ↔ Pillola)" },
                    { value: "compact", label: "Compatta (56px / 18px)" }
                  ]
                }
              }
            },
            {
              type: "grid",
              name: "",
              schema: [
                { name: "use_entity_icon", selector: { boolean: {} } },
                { name: "hide_state", selector: { boolean: {} } }
              ]
            },
            {
              name: "state_content",
              selector: { ui_state_content: { allow_name: !1 } },
              context: { filter_entity: "entity" }
            },
            { name: "use_light_color", selector: { boolean: {} } }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:gesture-tap",
          title: "Interactions",
          schema: [
            { name: "allow_drag_off", selector: { boolean: {} } },
            { name: "scenes", selector: { entity: { domain: "scene", multiple: !0 } } }
          ]
        }
      ],
      computeLabel: (t) => ({
        entity: "Entità luce",
        name: "Nome",
        icon: "Icona personalizzata (vuoto = standard Google Home)",
        card_style: "Design della pillola (Material 3)",
        use_entity_icon: "Usa icona entità HA (al posto di Google Home)",
        hide_state: "Nascondi stato",
        state_content: "Contenuto stato (stato / attributi)",
        use_light_color: "Usa colore reale della luce",
        allow_drag_off: "Spegni trascinando a 0%",
        scenes: "Scene collegate (opzionale, oltre a quelle rilevate dal dispositivo/stanza)"
      })[t.name] ?? t.name
    };
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-light-card: you must define an entity");
    this._config = {
      use_light_color: !0,
      allow_drag_off: !0,
      ...t
    };
  }
  getCardSize() {
    return 2;
  }
  getGridOptions() {
    return { rows: "auto", min_rows: 1, columns: 6, min_columns: 3 };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._scenesSheetCloseTimer !== null && (window.clearTimeout(this._scenesSheetCloseTimer), this._scenesSheetCloseTimer = null), ct(this._scenesSheetToken), this._scenesSheetToken = null, tt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._popupOpen = !1, this._scenesSheetOpen = !1, this._scenesSheetClosing = !1;
    }), this._clearLongPress();
  }
  _openScenesSheet() {
    this._scenesSheetCloseTimer !== null && (window.clearTimeout(this._scenesSheetCloseTimer), this._scenesSheetCloseTimer = null), this._scenesSheetClosing = !1, this._scenesSheetOpen || (ct(this._scenesSheetToken), this._scenesSheetToken = Ge(() => this._closeScenesSheet(!0))), this._scenesSheetOpen = !0;
  }
  _closeScenesSheet(t = !1) {
    !this._scenesSheetOpen || this._scenesSheetClosing || (t || yi(this._scenesSheetToken), this._scenesSheetToken = null, this._scenesSheetClosing = !0, this._scenesSheetCloseTimer !== null && window.clearTimeout(this._scenesSheetCloseTimer), this._scenesSheetCloseTimer = window.setTimeout(() => {
      this._scenesSheetCloseTimer = null, this._scenesSheetClosing = !1, this._scenesSheetOpen = !1;
    }, 320));
  }
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_dragging") || t.has("_pressed") || t.has("_dragPct") || t.has("_popupOpen") || t.has("_popupDragging") || t.has("_popupDragPct") || t.has("_selectedPresetId") || t.has("_scenesSheetOpen") || t.has("_scenesSheetClosing") || t.has("_activeSceneId"))
      return !0;
    if (t.has("hass") && this._config && this.hass) {
      const e = this.hass.states[this._config.entity];
      return e !== this._prevEntityState ? (this._prevEntityState = e, !0) : !1;
    }
    return !1;
  }
  get _entity() {
    if (!(!this.hass || !this._config))
      return this.hass.states[this._config.entity];
  }
  get _isOn() {
    return this._popupDragging && this._popupDragPct !== null ? this._popupDragPct > 0 : this._dragging && this._dragPct !== null ? this._dragPct > 0 : this._entity?.state === "on";
  }
  get _isUnavailable() {
    const t = this._entity?.state;
    return !t || t === "unavailable" || t === "unknown";
  }
  get _supportsBrightness() {
    const t = this._entity;
    if (!t) return !1;
    if (typeof t.attributes.brightness == "number") return !0;
    const e = t.attributes.supported_color_modes;
    return Array.isArray(e) ? e.some((i) => i !== "onoff") : !0;
  }
  get _brightnessPct() {
    if (this._popupDragging && this._popupDragPct !== null)
      return this._popupDragPct;
    if (this._dragging && this._dragPct !== null)
      return this._dragPct;
    if (!this._isOn) return 0;
    const t = this._entity?.attributes.brightness;
    return typeof t != "number" ? 100 : Math.max(1, Math.min(100, Math.round(t / 255 * 100)));
  }
  get _activeRgb() {
    if (this._config?.use_light_color === !1) return null;
    const t = this._entity?.attributes;
    return t ? Array.isArray(t.rgb_color) && t.rgb_color.length === 3 ? t.rgb_color : typeof t.color_temp_kelvin == "number" ? ji(t.color_temp_kelvin) : null : null;
  }
  get _supportsColorTemp() {
    const t = this._entity?.attributes.supported_color_modes;
    return Array.isArray(t) ? t.includes("color_temp") : !1;
  }
  get _supportsRgb() {
    const t = this._entity?.attributes.supported_color_modes;
    return Array.isArray(t) ? t.some((e) => ["rgb", "rgbw", "rgbww", "hs", "xy"].includes(e)) : !1;
  }
  get _presets() {
    if (!this._supportsRgb && !this._supportsColorTemp) return [];
    const t = this._config?.entity ?? "", e = [], i = /* @__PURE__ */ new Set(), s = Number(this._entity?.attributes.min_color_temp_kelvin ?? 2e3), r = Number(this._entity?.attributes.max_color_temp_kelvin ?? 6500), a = (n) => {
      if (!this._supportsRgb && !n.kelvin) return;
      const l = n.kelvin && !this._supportsRgb ? `k:${n.kelvin}` : n.hex.toLowerCase();
      i.has(l) || (i.add(l), e.push(n));
    };
    Array.isArray(this._config?.favorite_colors) && this._config.favorite_colors.forEach((n, l) => {
      const d = n.rgb_color ?? (n.color_temp_kelvin ? ji(n.color_temp_kelvin) : null);
      if (!d) return;
      const c = Wi(d);
      a({
        id: `cfg-${l}-${c}`,
        label: n.label || (n.color_temp_kelvin ? `${n.color_temp_kelvin}K` : c),
        hex: c,
        rgb: d,
        kelvin: n.color_temp_kelvin
      });
    });
    const o = this.hass?.entities?.[t]?.options?.light?.favorite_colors;
    if (Array.isArray(o) && o.forEach((n, l) => {
      const d = n.rgb_color ?? (n.color_temp_kelvin ? ji(n.color_temp_kelvin) : null);
      if (!d) return;
      const c = Wi(d);
      a({
        id: `ha-${l}-${c}`,
        label: n.color_temp_kelvin ? `${n.color_temp_kelvin}K` : c,
        hex: c,
        rgb: d,
        kelvin: n.color_temp_kelvin
      });
    }), t)
      for (const n of wr(t))
        a(n);
    for (const n of no)
      if (n.kelvin) {
        if (n.kelvin >= s - 200 && n.kelvin <= r + 200) {
          const l = Math.max(s, Math.min(r, n.kelvin));
          a({ ...n, kelvin: l });
        }
      } else this._supportsRgb && a(n);
    return e;
  }
  get _matchedPresetId() {
    if (this._selectedPresetId) return this._selectedPresetId;
    const t = this._activeRgb;
    if (!t) return null;
    let e = null, i = 1 / 0;
    for (const s of this._presets) {
      const r = Math.abs(s.rgb[0] - t[0]) + Math.abs(s.rgb[1] - t[1]) + Math.abs(s.rgb[2] - t[2]);
      r < i && (i = r, e = s.id);
    }
    return i <= 45 ? e : null;
  }
  _computeColorVars() {
    const t = this._activeRgb;
    if (!t)
      return `
        --m3e-light-accent: var(--md-sys-color-primary, #4c5c92);
        --m3e-light-on-accent: var(--md-sys-color-on-primary, #ffffff);
      `;
    const e = Wi(t), s = po(t) > 0.42 ? "#3d2f00" : "#ffffff";
    return `
      --m3e-light-accent: ${e};
      --m3e-light-on-accent: ${s};
    `;
  }
  _emitBrightness(t) {
    !this.hass || !this._config || (t <= 0 ? this.hass.callService("light", "turn_off", {
      entity_id: this._config.entity
    }) : this.hass.callService("light", "turn_on", {
      entity_id: this._config.entity,
      brightness_pct: t
    }));
  }
  /**
   * Collects scenes/effects strictly belonging to this light device:
   * 1. Manually configured scenes in card settings
   * 2. scene.* entities sharing the exact same device_id (e.g. Philips Hue Room/Zone Controls)
   * 3. Built-in light effects from entity.attributes.effect_list (e.g. Scene, Music, Off)
   */
  _getAvailableScenes() {
    if (!this.hass || !this._config) return [];
    const t = [], e = /* @__PURE__ */ new Set(), i = (o) => {
      if (e.has(o)) return;
      const n = this.hass?.states[o];
      !n || !o.startsWith("scene.") || (e.add(o), t.push({
        kind: "scene",
        id: o,
        label: this._cleanSceneName(n),
        entity: n
      }));
    };
    if (Array.isArray(this._config.scenes))
      for (const o of this._config.scenes)
        i(o);
    const s = this._config.entity, r = this.hass.entities?.[s]?.device_id ?? null;
    if (r && this.hass.entities)
      for (const [o, n] of Object.entries(this.hass.entities))
        o.startsWith("scene.") && n.device_id === r && i(o);
    const a = this._entity?.attributes.effect_list;
    if (Array.isArray(a))
      for (const o of a) {
        const n = String(o ?? "").trim();
        if (!n) continue;
        const l = `effect:${n}`;
        e.has(l) || (e.add(l), t.push({
          kind: "effect",
          id: l,
          label: n.replace(/_/g, " ").replace(/^./, (d) => d.toUpperCase()),
          effect: n
        }));
      }
    return t;
  }
  _cleanSceneName(t) {
    const e = (t.attributes.friendly_name || t.entity_id.replace("scene.", "")).trim(), i = this.hass?.entities?.[this._config?.entity ?? ""]?.device_id, s = i ? this.hass?.devices?.[i] : void 0, r = [
      String(t.attributes.group_name ?? ""),
      s?.name_by_user ?? "",
      s?.name ?? "",
      typeof this._config?.name == "string" ? this._config.name : "",
      this._entity?.attributes.friendly_name ?? ""
    ];
    for (const a of r) {
      const o = a.trim();
      if (o && e.length > o.length && e.toLowerCase().startsWith(o.toLowerCase())) {
        const n = e.slice(o.length).replace(/^[\s\-–—:]+/, "").trim();
        if (n) return n.charAt(0).toUpperCase() + n.slice(1);
      }
    }
    return e;
  }
  _activateSceneItem(t) {
    !this.hass || !this._config || (this._activeSceneId = t.id, t.kind === "scene" ? this.hass.callService("scene", "turn_on", {
      entity_id: t.entity.entity_id
    }) : this.hass.callService("light", "turn_on", {
      entity_id: this._config.entity,
      effect: t.effect
    }), this._closeScenesSheet());
  }
  _toggleLight() {
    !this.hass || !this._config || this._isUnavailable || this.hass.callService("light", "toggle", {
      entity_id: this._config.entity
    });
  }
  _selectPreset(t) {
    if (!this.hass || !this._config || this._isUnavailable) return;
    this._selectedPresetId = t.id, co(this._config.entity, t);
    const e = {
      entity_id: this._config.entity
    };
    t.kelvin && this._supportsColorTemp ? e.color_temp_kelvin = t.kelvin : this._supportsRgb && (e.rgb_color = t.rgb), this.hass.callService("light", "turn_on", e);
  }
  _clearLongPress() {
    this._longPressTimer !== null && (window.clearTimeout(this._longPressTimer), this._longPressTimer = null);
  }
  /* =========================================================================
     POPUP OPEN / CLOSE (Container Transform from Tile)
     ========================================================================= */
  async openPopup() {
    if (this._isUnavailable) return;
    if (this._popupOpen && this._dialogEl?.open) {
      let s = !0;
      try {
        s = this._dialogEl.matches(":modal");
      } catch {
      }
      if (s) return;
      this._popupOpen = !1;
    }
    window.getSelection()?.removeAllRanges();
    const t = this._tileEl?.getBoundingClientRect();
    this._scenesSheetOpen = !1, this._popupOpen = !0, await this.updateComplete;
    const e = this._dialogEl, i = this._dialogSurfaceEl;
    if (!e) {
      this._popupOpen = !1;
      return;
    }
    Ft(e, i, {
      originRect: t,
      onRequestClose: () => this.closePopup(),
      onForceReset: () => {
        ct(this._scenesSheetToken), this._scenesSheetToken = null, this._popupOpen = !1, this._scenesSheetOpen = !1, this._scenesSheetClosing = !1;
      }
    });
  }
  closePopup() {
    ct(this._scenesSheetToken), this._scenesSheetToken = null, Vt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._popupOpen = !1, this._scenesSheetOpen = !1, this._scenesSheetClosing = !1;
    });
  }
  /* =========================================================================
     HORIZONTAL TILE POINTER HANDLERS (Tap = Toggle, Drag = Dim, Hold = Popup)
     ========================================================================= */
  _computeHorizontalPct(t, e) {
    const i = e.getBoundingClientRect();
    if (i.width <= 0) return 0;
    const s = Math.round(Math.max(0, Math.min(1, (t - i.left) / i.width)) * 100);
    return s === 0 && !this._config?.allow_drag_off ? 1 : s;
  }
  _resetTilePointer(t) {
    t && this._pointerId !== null && t.hasPointerCapture(this._pointerId) && t.releasePointerCapture(this._pointerId), this._pointerId = null, this._dragging = !1, this._pressed = !1, this._hasMoved = !1, this._dragPct = null;
  }
  /* =========================================================================
     VERTICAL CAPSULE SLIDER POINTER HANDLERS (Popup Dialog)
     ========================================================================= */
  _computeVerticalPct(t, e) {
    const i = e.getBoundingClientRect();
    if (i.height <= 0) return 0;
    const s = (i.bottom - t) / i.height, r = Math.round(Math.max(0, Math.min(1, s)) * 100);
    return Math.max(1, r);
  }
  /* =========================================================================
     ICONS
     ========================================================================= */
  _renderBulbIcon(t, e) {
    if (t && typeof customElements < "u" && customElements.get("ha-icon"))
      return p`<ha-icon .icon=${t}></ha-icon>`;
    if (this._config?.use_entity_icon && this._entity && typeof customElements < "u") {
      if (customElements.get("ha-state-icon"))
        return p`<ha-state-icon .hass=${this.hass} .stateObj=${this._entity}></ha-state-icon>`;
      const i = this._entity.attributes.icon;
      if (i && customElements.get("ha-icon"))
        return p`<ha-icon .icon=${i}></ha-icon>`;
    }
    return e ? p`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2Zm-3 18a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1Z"
            />
          </svg>
        ` : p`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2Zm2 11.7-.5.35V16h-3v-1.95l-.5-.35a5 5 0 1 1 4 0ZM9 20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1Z"
            />
          </svg>
        `;
  }
  _renderSunIcon() {
    return p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-1-5h2v3h-2V2Zm0 17h2v3h-2v-3ZM2 11h3v2H2v-2Zm17 0h3v2h-3v-2ZM4.93 6.34l1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12Zm10.61 10.61 1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12ZM17.66 4.93l1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12ZM6.34 19.07l-1.41-1.41 2.12-2.12 1.41 1.41-2.12 2.12Z"
        />
      </svg>
    `;
  }
  /* =========================================================================
     RENDER
     ========================================================================= */
  render() {
    if (!this._config) return g;
    const t = this._entity, e = gt(this.hass, t, this._config.name, this._config.entity), i = this._config.icon?.trim() || void 0, s = this._isOn, r = this._brightnessPct, a = this._isUnavailable ? "Offline" : this._dragging && this._supportsBrightness ? `${r}%` : s ? this._supportsBrightness ? `On · ${r}%` : "On" : "Off", o = !!this._config.hide_state, n = !o && !this._dragging ? Ce(this.hass, t, this._config.state_content, a) : null, l = o && !this._dragging ? "" : n ?? a, d = this._computeColorVars(), c = this._matchedPresetId, h = this._popupOpen ? this._getAvailableScenes() : [], u = this._popupOpen ? qe(t?.last_changed) : null, m = `style-${this._config.card_style ?? "default"}`;
    return p`
      <ha-card
        class="tile-card ${m} ${s ? "is-on" : "is-off"} ${this._dragging ? "is-dragging" : ""} ${this._pressed ? "is-pressed" : ""} ${this._isUnavailable ? "is-unavailable" : ""}"
        style="${d} --fill-pct: ${s ? r : 0}%;"
        role="slider"
        tabindex="0"
        aria-label=${e}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${r}
        aria-valuetext=${l}
        @pointerdown=${this._onTilePointerDown}
        @pointermove=${this._onTilePointerMove}
        @pointerup=${this._onTilePointerUp}
        @pointercancel=${this._onTilePointerCancel}
        @contextmenu=${this._onTileContextMenu}
        @keydown=${this._onKeyDown}
      >
        <div class="tile-track" aria-hidden="true">
          <div class="tile-fill"></div>
        </div>
        <div class="state-layer" aria-hidden="true"></div>

        <div class="tile-content">
          <span class="bulb-icon">${this._renderBulbIcon(i, s)}</span>
          <div class="meta">
            <span class="title">${e}</span>
            ${l ? p`<span class="subtitle">${l}</span>` : g}
          </div>
          ${this._isUnavailable ? p`
                <span class="offline-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M4.47 21h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18c-.77 1.33.19 3 1.73 3ZM12 14a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1Zm1 4h-2v-2h2v2Z"
                    />
                  </svg>
                </span>
              ` : g}
        </div>
      </ha-card>

      <dialog
        class="light-dialog"
        style="${d}"
        @click=${this._onDialogBackdropClick}
        @cancel=${this._onDialogCancel}
        @touchmove=${(f) => Bt(f, this._dialogEl)}
      >
        ${this._popupOpen ? p`
              <div class="dialog-surface ${s ? "is-on" : "is-off"}">
                <header class="dialog-header">
                  <button
                    type="button"
                    class="icon-btn"
                    @click=${() => this.closePopup()}
                    aria-label="Close"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"
                      />
                    </svg>
                  </button>
                  <div class="dialog-title-wrap">
                    <span class="dialog-title">${e}</span>
                    ${u ? p`<span class="dialog-last-changed">${u}</span>` : g}
                  </div>
                  <div class="header-actions">
                    <button
                      type="button"
                      class="icon-btn"
                      aria-label=${P(this.hass, "history")}
                      title=${P(this.hass, "history_tooltip")}
                      @click=${() => {
      const f = this._config?.entity;
      f && (tt(this._dialogEl, this._dialogSurfaceEl, () => {
        this._popupOpen = !1, this._scenesSheetOpen = !1;
      }), this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          bubbles: !0,
          composed: !0,
          detail: { entityId: f, view: "history" }
        })
      ));
    }}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18Zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12Z"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="power-btn ${s ? "is-on" : ""}"
                      @click=${this._toggleLight}
                      aria-label="${s ? P(this.hass, "turn_off") : P(this.hass, "turn_on")} ${e}"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M13 3h-2v10h2V3Zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12a7 7 0 1 1-11.41-5.41L6.17 5.17A8.93 8.93 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83Z"
                        />
                      </svg>
                    </button>
                  </div>
                </header>

                <div class="capsule-stage">
                  <div
                    class="capsule-wrapper ${s ? "is-on" : "is-off"} ${this._popupDragging ? "is-dragging" : ""}"
                    style="--fill-pct: ${s ? r : 0}%;"
                  >
                    <!-- Floating percentage tooltip on the left during drag -->
                    <div
                      class="drag-tooltip ${this._popupDragging ? "visible" : ""}"
                      aria-hidden="true"
                    >
                      ${r}%
                    </div>

                    <!-- Vertical clipped-fill capsule slider -->
                    <div
                      class="capsule-slider"
                      role="slider"
                      tabindex="0"
                      aria-label="${e} brightness"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow=${r}
                      aria-valuetext=${s ? `${r}%` : "Off"}
                      @pointerdown=${this._onCapsulePointerDown}
                      @pointermove=${this._onCapsulePointerMove}
                      @pointerup=${this._onCapsulePointerUp}
                      @pointercancel=${this._onCapsulePointerUp}
                      @keydown=${this._onKeyDown}
                    >
                      <div class="capsule-fill"></div>

                      <!-- Base sun icon (light/muted on empty track) -->
                      <div class="sun-layer sun-base" aria-hidden="true">
                        ${this._renderSunIcon()}
                      </div>

                      <!-- Clipped sun icon (dark contrast on active fill, exact horizontal split) -->
                      ${s ? p`
                            <div class="sun-layer sun-filled" aria-hidden="true">
                              ${this._renderSunIcon()}
                            </div>
                          ` : g}
                    </div>
                  </div>

                  <div class="readout">
                    <span class="readout-value">${s ? `${r}%` : "Off"}</span>
                    <span class="readout-label ${s ? "" : "hidden"}">Brightness</span>
                  </div>
                </div>

                ${this._presets.length > 0 || h.length > 0 ? p`
                      <div class="swatch-bar" role="radiogroup" aria-label="Light color presets">
                        <button
                          type="button"
                          class="palette-btn ${this._scenesSheetOpen ? "is-open" : ""}"
                          title=${h.length > 0 ? "Scene" : "More info"}
                          @click=${() => {
      h.length > 0 ? this._scenesSheetOpen && !this._scenesSheetClosing ? this._closeScenesSheet() : this._openScenesSheet() : this._config && (tt(this._dialogEl, this._dialogSurfaceEl, () => {
        this._popupOpen = !1, this._scenesSheetOpen = !1;
      }), this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          bubbles: !0,
          composed: !0,
          detail: { entityId: this._config.entity }
        })
      ));
    }}
                          aria-label=${h.length > 0 ? "Scenes" : "Color picker"}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="currentColor"
                              d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8Zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"
                            />
                          </svg>
                        </button>

                        ${this._presets.map(
      (f) => p`
                            <button
                              type="button"
                              class="color-swatch ${s && c === f.id ? "selected" : ""}"
                              style="background: ${f.hex};"
                              role="radio"
                              aria-checked=${String(s && c === f.id)}
                              aria-label=${f.label}
                              title=${f.label}
                              @click=${() => this._selectPreset(f)}
                            ></button>
                          `
    )}
                      </div>
                    ` : g}
              </div>

              ${this._scenesSheetOpen && h.length > 0 ? (() => {
      const f = String(this._entity?.attributes.effect ?? "").toLowerCase(), v = h.find(
        (_) => _.kind === "effect" ? f === _.effect.toLowerCase() : this._activeSceneId === _.id
      )?.id ?? "";
      return p`
                      <div
                        class="scenes-sheet-backdrop ${this._scenesSheetClosing ? "is-closing" : ""}"
                        @click=${() => this._closeScenesSheet()}
                      >
                        <div
                          class="scenes-sheet ${this._scenesSheetClosing ? "is-closing" : ""}"
                          @click=${(_) => _.stopPropagation()}
                        >
                          <m3e-option-selector
                            variant="standard"
                            sheetTitle="Scene"
                            .caseInsensitive=${!1}
                            .options=${h.map((_) => ({
        value: _.id,
        label: _.label
      }))}
                            .selectedValue=${v}
                            @m3e-select=${(_) => {
        const y = h.find((x) => x.id === _.detail.value);
        y && this._activateSceneItem(y);
      }}
                            @m3e-close=${() => this._closeScenesSheet()}
                          ></m3e-option-selector>
                        </div>
                      </div>
                    `;
    })() : g}
            ` : g}
      </dialog>
    `;
  }
};
X.styles = [
  K,
  B`
      :host {
        /* MediumBouncy, Low stiffness spring for M3 Expressive On <-> Off morphing */
        --m3e-spring-bouncy: 560ms linear(
          0, 0.168 7%, 0.618 18%, 0.962 31%, 1.072 43%,
          1.038 56%, 0.992 71%, 1.005 86%, 1
        );
      }

      /* =====================================================================
         1. COMPACT GOOGLE HOME HORIZONTAL TILE (Clipped Flat-Edge Slider)
         ===================================================================== */
      .tile-card {
        height: 100%;
        min-height: 84px;
        cursor: pointer;
        user-select: none;
        touch-action: pan-y;
        outline: none;
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          border-color var(--m3e-spring-effects-default),
          box-shadow var(--m3e-spring-effects-default);
      }

      .tile-card.is-on {
        background: color-mix(
          in srgb,
          var(--m3e-light-accent) 14%,
          var(--ha-card-background, var(--md-sys-color-surface-container-low, #1f1f24))
        );
      }

      .tile-card.is-pressed:not(.is-dragging) {
        transform: scale(var(--m3e-press-scale-tile, 0.965));
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }

      .tile-card:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 2px;
      }

      .tile-card.is-unavailable {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .tile-track {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      /* Clean flat vertical dividing edge clipped by ha-card border-radius (no handle, no dot) */
      .tile-fill {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        width: var(--fill-pct, 0%);
        background: color-mix(
          in srgb,
          var(--m3e-light-accent) 30%,
          var(--ha-card-background, var(--md-sys-color-surface-container-low, #1f1f24))
        );
        transition:
          width var(--m3e-spring-spatial-default),
          background-color var(--m3e-spring-effects-default);
      }

      .tile-card.is-dragging .tile-fill {
        transition: background-color var(--m3e-spring-effects-default);
      }

      .state-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: currentColor;
        opacity: 0;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .tile-card:hover .state-layer {
        opacity: 0.05;
      }

      .tile-card.is-pressed .state-layer {
        opacity: 0.09;
      }

      .tile-content {
        position: relative;
        z-index: 1;
        height: 100%;
        min-height: 84px;
        padding: 12px 12px 12px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        pointer-events: none;
      }

      /* Bare lightbulb icon — no container box */
      .bulb-icon {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        transition:
          color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .tile-card.is-on .bulb-icon {
        color: color-mix(
          in srgb,
          var(--m3e-light-accent) 65%,
          var(--md-sys-color-on-surface, #ffffff)
        );
      }

      .bulb-icon ha-icon,
      .bulb-icon svg {
        width: 24px;
        height: 24px;
        --mdc-icon-size: 24px;
      }

      .meta {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .title {
        font-size: var(--md-sys-typescale-title-medium-size, 14.5px);
        font-weight: var(--md-sys-typescale-title-medium-weight, 600);
        line-height: 18px;
        letter-spacing: 0.05px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        word-break: break-word;
        transition: color var(--m3e-spring-effects-default);
      }

      .subtitle {
        font-size: var(--md-sys-typescale-body-medium-size, 13px);
        font-weight: 500;
        line-height: 17px;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: color var(--m3e-spring-effects-default);
      }

      .tile-card.is-on .title,
      .tile-card.is-on .subtitle {
        color: color-mix(
          in srgb,
          var(--m3e-light-accent) 55%,
          var(--md-sys-color-on-surface, #ffffff)
        );
      }

      /* =====================================================================
         2. FULL LIGHT CONTROL POPUP DIALOG (Google Home Vertical Capsule)
         ===================================================================== */
      dialog.light-dialog {
        margin: auto;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        max-width: min(440px, calc(100vw - 24px));
        max-height: calc(100dvh - 24px);
        width: 100%;
        overflow: visible;
        overscroll-behavior: contain;
        touch-action: none;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      dialog.light-dialog::backdrop {
        background: color-mix(in srgb, var(--md-sys-color-scrim, #000000) 56%, transparent);
      }

      .dialog-surface {
        position: relative;
        isolation: isolate;
        background: var(--md-sys-color-surface, #131316);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        border-radius: 32px;
        clip-path: inset(0 round 32px);
        max-height: calc(100dvh - 24px);
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior: contain;
        touch-action: pan-y;
        padding: 20px 20px 24px;
        display: flex;
        flex-direction: column;
        gap: 20px;
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.36);
      }

      @media (max-width: 600px) {
        dialog.light-dialog {
          position: fixed;
          inset: auto 0 0 0;
          margin: auto 0 0 0;
          max-width: 100vw;
          max-height: 100dvh;
          border-radius: 0;
          overflow: visible;
        }

        .dialog-surface {
          border-radius: 28px 28px 0 0;
          clip-path: inset(0 round 28px 28px 0 0);
          max-height: 100dvh;
          box-shadow: none;
          padding: 18px 16px calc(24px + env(safe-area-inset-bottom, 0px));
        }

        dialog.light-dialog.is-fullscreen-sheet .dialog-surface {
          border-radius: 0;
          clip-path: none;
          padding-top: calc(18px + env(safe-area-inset-top, 0px));
        }
      }

      .dialog-header {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .dialog-title-wrap {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 1px;
      }

      .dialog-title {
        font-size: 20px;
        font-weight: 500;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .dialog-last-changed {
        font-size: 12px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        opacity: 0.85;
      }

      .icon-btn,
      .scene-btn,
      .power-btn {
        flex: 0 0 auto;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: var(--m3e-corner-full);
        display: grid;
        place-items: center;
        cursor: pointer;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font-size: 20px;
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .icon-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .scene-btn,
      .power-btn {
        background: var(--md-sys-color-surface-container-highest, #35343a);
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .scene-btn.is-open,
      .power-btn.is-on {
        background: var(--md-sys-color-primary-container, #344479);
        color: var(--md-sys-color-on-primary-container, #dbe1ff);
      }

      .icon-btn:active,
      .scene-btn:active,
      .power-btn:active {
        transform: scale(0.92);
      }

      .icon-btn svg,
      .scene-btn svg,
      .power-btn svg {
        width: 22px;
        height: 22px;
      }

      /* Scenes Bottom Sheet (direct sibling of .dialog-surface — independent viewport height) */
      .scenes-sheet-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.48);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        z-index: 20;
        animation: m3e-fade-in 180ms cubic-bezier(0.2, 0, 0, 1);
      }

      .scenes-sheet-backdrop.is-closing {
        pointer-events: none;
        animation: m3e-fade-out 280ms cubic-bezier(0.2, 0, 0, 1) forwards;
      }

      .scenes-sheet {
        width: 100%;
        max-width: 460px;
        max-height: 85dvh;
        background: var(--md-sys-color-surface-container, #1e1f26);
        border-radius: 28px 28px 0 0;
        padding: 14px 18px calc(22px + env(safe-area-inset-bottom, 0px));
        display: flex;
        flex-direction: column;
        isolation: isolate;
        clip-path: inset(0 round 28px 28px 0 0);
        overflow: hidden;
        touch-action: pan-y;
        animation: m3e-sheet-up 260ms cubic-bezier(0.05, 0.7, 0.1, 1);
      }

      @media (max-width: 600px) {
        .scenes-sheet {
          max-width: 100%;
        }
      }

      .scenes-sheet.is-closing {
        animation: m3e-sheet-down 320ms cubic-bezier(0.2, 0, 0, 1) forwards;
      }

      .scenes-sheet m3e-option-selector {
        min-height: 0;
        max-height: 100%;
        flex: 1 1 auto;
      }

      @keyframes m3e-fade-out {
        from {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }

      @keyframes m3e-sheet-down {
        from {
          transform: translate3d(0, 0, 0);
          opacity: 1;
        }
        to {
          transform: translate3d(0, 100%, 0);
          opacity: 0;
        }
      }

      .scenes-sheet-header {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 18px;
        font-weight: 500;
      }

      .scenes-sheet-list {
        flex: 1 1 auto;
        overflow-y: auto;
        overscroll-behavior: contain;
        max-height: 52vh;
        padding-bottom: 6px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .scene-option {
        width: 100%;
        border: 0;
        padding: 15px 18px;
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        transition: border-radius var(--m3e-spring-spatial-fast);
      }

      .scene-option.selected {
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-primary-container, #344479);
        color: var(--md-sys-color-on-primary-container, #dbe1ff);
      }

      .scene-option-left {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }

      .scene-svg,
      .scene-ha-icon {
        width: 20px;
        height: 20px;
        --mdc-icon-size: 20px;
        line-height: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
      }

      /* Vertical Capsule Stage */
      .capsule-stage {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        padding-block: 4px;
      }

      .capsule-wrapper {
        position: relative;
        width: clamp(148px, 42vw, 176px);
        height: clamp(250px, 42dvh, 348px);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /* Floating white/inverse pill tooltip tracking the fill edge on the left */
      .drag-tooltip {
        position: absolute;
        right: calc(100% + 14px);
        bottom: clamp(8px, calc(var(--fill-pct, 0%) - 19px), calc(100% - 44px));
        padding: 9px 16px;
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-inverse-surface, #f2f0f4);
        color: var(--md-sys-color-inverse-on-surface, #1b1b1f);
        font-size: 14px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        line-height: 1;
        pointer-events: none;
        opacity: 0;
        transform: scale(0.75) translateX(6px);
        transition:
          opacity var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .drag-tooltip.visible {
        opacity: 1;
        transform: scale(1) translateX(0);
      }

      /* Vertical Clipped-Fill Capsule with M3 Expressive On <-> Off Shape Morph */
      .capsule-slider {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        cursor: ns-resize;
        user-select: none;
        touch-action: none;
        outline: none;

        /* ON state: full capsule pill (raggio = 50% della larghezza) */
        border-radius: 88px;
        transform: scale(1);
        background: color-mix(
          in srgb,
          var(--m3e-light-accent) 22%,
          var(--md-sys-color-surface-container-highest, #303036)
        );

        transition:
          border-radius var(--m3e-spring-bouncy),
          transform var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default);
      }

      /* OFF state: morphs to RoundedCornerShape(28dp) + slight scale reduction + neutral gray */
      .capsule-wrapper.is-off .capsule-slider {
        border-radius: 28px;
        transform: scale(0.94, 0.96);
        background: var(--md-sys-color-surface-container-highest, #303036);
        cursor: pointer;
      }

      .capsule-slider:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 4px;
      }

      .capsule-fill {
        position: absolute;
        inset-inline: 0;
        bottom: 0;
        height: var(--fill-pct, 0%);
        background: var(--m3e-light-accent);
        opacity: 1;
        transition:
          height var(--m3e-spring-spatial-default),
          opacity var(--m3e-spring-effects-fast),
          background-color var(--m3e-spring-effects-default);
      }

      .capsule-wrapper.is-off .capsule-fill {
        opacity: 0;
      }

      .capsule-wrapper.is-dragging .capsule-fill,
      .capsule-wrapper.is-dragging .sun-filled {
        transition: background-color var(--m3e-spring-effects-default);
      }

      /* Anchored sun icon at bottom center with pixel-accurate dual contrast clipping */
      .sun-layer {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 24px;
        pointer-events: none;
      }

      .sun-layer svg {
        width: 28px;
        height: 28px;
      }

      .sun-base {
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        opacity: 0.85;
      }

      .sun-filled {
        color: var(--m3e-light-on-accent, #3d2f00);
        clip-path: inset(calc(100% - var(--fill-pct, 0%)) 0 0 0);
        transition: clip-path var(--m3e-spring-spatial-default);
      }

      /* Readout below capsule */
      .readout {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        min-height: 48px;
      }

      .readout-value {
        font-size: 24px;
        font-weight: 500;
        line-height: 30px;
        font-variant-numeric: tabular-nums;
      }

      .readout-label {
        font-size: 13px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .readout-label.hidden {
        opacity: 0;
      }

      /* =====================================================================
         3. MORPHING COLOR SWATCH STRIP (Circle -> Squircle on Selection)
         ===================================================================== */
      .swatch-bar {
        display: flex;
        align-items: center;
        gap: 12px;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        touch-action: pan-x;
        -webkit-overflow-scrolling: touch;
        padding: 4px 2px;
        scrollbar-width: none;
      }

      .swatch-bar::-webkit-scrollbar {
        display: none;
      }

      .palette-btn,
      .color-swatch {
        flex: 0 0 52px;
        width: 52px;
        height: 52px;
        border: 0;
        padding: 0;
        cursor: pointer;
        border-radius: 50%;
        transition:
          border-radius var(--m3e-spring-bouncy),
          transform var(--m3e-spring-spatial-fast);
      }

      .palette-btn {
        display: grid;
        place-items: center;
        background: var(--md-sys-color-surface-container-highest, #303036);
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      .palette-btn.is-open {
        border-radius: 16px;
        background: var(--md-sys-color-primary-container, #344479);
        color: var(--md-sys-color-on-primary-container, #dbe1ff);
      }

      .palette-btn svg {
        width: 24px;
        height: 24px;
      }

      /* Selected swatch morphs from CircleShape -> RoundedCornerShape(16dp) squircle, no border */
      .color-swatch.selected {
        border-radius: 16px;
        transform: scale(1.04);
      }

      .color-swatch:active,
      .palette-btn:active {
        transform: scale(0.92);
      }
    `
];
it([
  A({ attribute: !1 })
], X.prototype, "hass", 2);
it([
  b()
], X.prototype, "_config", 2);
it([
  b()
], X.prototype, "_dragging", 2);
it([
  b()
], X.prototype, "_pressed", 2);
it([
  b()
], X.prototype, "_dragPct", 2);
it([
  b()
], X.prototype, "_popupOpen", 2);
it([
  b()
], X.prototype, "_popupDragging", 2);
it([
  b()
], X.prototype, "_popupDragPct", 2);
it([
  b()
], X.prototype, "_selectedPresetId", 2);
it([
  b()
], X.prototype, "_scenesSheetOpen", 2);
it([
  b()
], X.prototype, "_scenesSheetClosing", 2);
it([
  b()
], X.prototype, "_activeSceneId", 2);
it([
  z("dialog.light-dialog")
], X.prototype, "_dialogEl", 2);
it([
  z(".tile-card")
], X.prototype, "_tileEl", 2);
it([
  z(".dialog-surface")
], X.prototype, "_dialogSurfaceEl", 2);
X = it([
  U("m3e-light-card")
], X);
var ho = Object.defineProperty, uo = Object.getOwnPropertyDescriptor, Oi = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? uo(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && ho(e, i, r), r;
};
let _e = class extends H {
  constructor() {
    super(...arguments), this._optimisticOn = null, this._optimisticTimer = null;
  }
  static getStubConfig() {
    return {
      type: "custom:m3e-light-control-card",
      label_on: "All on",
      label_off: "All off"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entities",
          selector: { entity: { domain: "light", multiple: !0 } }
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "label_on", selector: { text: {} } },
            { name: "label_off", selector: { text: {} } }
          ]
        },
        { name: "use_theme_color", selector: { boolean: {} } }
      ],
      computeLabel: (t) => ({
        entities: "Luci o gruppi da controllare (vuoto = tutte le luci di casa)",
        label_on: "Testo sinistra (default: All on)",
        label_off: "Testo destra (default: All off)",
        use_theme_color: "Usa colore tema M3Y invece dell’ambra caldo"
      })[t.name] ?? t.name
    };
  }
  setConfig(t) {
    this._config = {
      label_on: "All on",
      label_off: "All off",
      use_theme_color: !1,
      ...t
    };
  }
  getCardSize() {
    return 2;
  }
  getGridOptions() {
    return { rows: "auto", min_rows: 1, columns: 12, min_columns: 6 };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._optimisticTimer !== null && (window.clearTimeout(this._optimisticTimer), this._optimisticTimer = null);
  }
  get _isDark() {
    return typeof this.hass?.themes?.darkMode == "boolean" ? this.hass.themes.darkMode : typeof window < "u" && window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  }
  _targetLightEntities() {
    if (!this.hass) return [];
    const t = this._config?.entities;
    return Array.isArray(t) && t.length > 0 ? t.map((e) => this.hass.states[e]).filter((e) => !!e) : Object.values(this.hass.states).filter((e) => e.entity_id.startsWith("light."));
  }
  _computeAnyOn() {
    return this._targetLightEntities().some((t) => t.state === "on");
  }
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_optimisticOn"))
      return !0;
    if (t.has("hass")) {
      const e = this._computeAnyOn(), i = this._isDark;
      return e !== this._lastAnyOn || i !== this._lastDarkMode ? (this._lastAnyOn = e, this._lastDarkMode = i, !0) : !1;
    }
    return !1;
  }
  _spawnRipple(t) {
    const e = t.currentTarget, i = e.getBoundingClientRect(), s = Math.max(i.width, i.height) * 2.1, r = t.clientX - i.left - s / 2, a = t.clientY - i.top - s / 2, o = document.createElement("span");
    o.className = "m3-ripple", o.style.width = `${s}px`, o.style.height = `${s}px`, o.style.left = `${r}px`, o.style.top = `${a}px`, e.appendChild(o);
    const n = o.animate(
      [
        { transform: "scale(0.15)", opacity: 0.28 },
        { transform: "scale(1)", opacity: 0.16, offset: 0.65 },
        { transform: "scale(1.05)", opacity: 0 }
      ],
      {
        duration: 460,
        easing: "cubic-bezier(0.2, 0, 0, 1)"
      }
    );
    n.onfinish = () => o.remove();
  }
  _trigger(t) {
    if (!this.hass) return;
    const e = this._config?.entities, i = Array.isArray(e) && e.length > 0 ? e : "all";
    this._optimisticOn = t, this._optimisticTimer !== null && window.clearTimeout(this._optimisticTimer), this._optimisticTimer = window.setTimeout(() => {
      this._optimisticOn = null, this._optimisticTimer = null;
    }, 1200), this.hass.callService("light", t ? "turn_on" : "turn_off", {
      entity_id: i
    });
  }
  render() {
    if (!this._config) return g;
    const t = this._optimisticOn !== null ? this._optimisticOn : this._computeAnyOn(), e = this._config.label_on?.trim() || "All on", i = this._config.label_off?.trim() || "All off", s = !!this._config.use_theme_color, r = this._isDark;
    return p`
      <ha-card
        class="control-pill ${t ? "state-on" : "state-off"} ${s ? "use-theme" : ""} ${r ? "is-dark" : "is-light"}"
        role="group"
        aria-label="Light control"
      >
        <!-- Sliding shared-element active indicator with razor-sharp curved border & straight center edge -->
        <div class="pill-indicator" aria-hidden="true"></div>

        <button
          type="button"
          class="seg-btn seg-left ${t ? "is-selected" : ""}"
          aria-pressed=${String(t)}
          @pointerdown=${(a) => this._spawnRipple(a)}
          @click=${() => this._trigger(!0)}
        >
          <span class="seg-label">${e}</span>
        </button>

        <button
          type="button"
          class="seg-btn seg-right ${t ? "" : "is-selected"}"
          aria-pressed=${String(!t)}
          @pointerdown=${(a) => this._spawnRipple(a)}
          @click=${() => this._trigger(!1)}
        >
          <span class="seg-label">${i}</span>
        </button>
      </ha-card>
    `;
  }
};
_e.styles = [
  K,
  B`
      .control-pill {
        position: relative;
        height: 100%;
        min-height: 64px;
        border-radius: var(--m3e-corner-full);
        display: grid;
        grid-template-columns: 1fr 1fr;
        overflow: hidden;
        background: var(--ha-card-background, var(--md-sys-color-surface-container, #efefef));
        /* Google Home Light Mode warm amber palette */
        --pill-active-bg: #fae08d;
        --pill-active-fg: #5c4900;
        --pill-active-border: #6f5900;
        --pill-ripple: #6f5900;
      }

      /* Google Home Dark Mode warm amber container */
      .control-pill.is-dark:not(.use-theme) {
        --pill-active-bg: #4d411c;
        --pill-active-fg: #ffe082;
        --pill-active-border: #d9be6c;
        --pill-ripple: #ffe082;
      }

      /* Optional M3Y theme override */
      .control-pill.use-theme {
        --pill-active-bg: var(--md-sys-color-primary-container, #dbe1ff);
        --pill-active-fg: var(--md-sys-color-on-primary-container, #1c1b18);
        --pill-active-border: var(--md-sys-color-on-primary-container, #1c1b18);
        --pill-ripple: var(--md-sys-color-on-primary-container, #1c1b18);
      }

      /* Sliding active indicator: full pill outer edge + straight vertical center edge */
      .pill-indicator {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        width: 50%;
        pointer-events: none;
        box-sizing: border-box;
        background: var(--pill-active-bg);
        box-shadow: inset 0 0 0 1.5px var(--pill-active-border);
        border-radius: 9999px 0 0 9999px;
        transform: translateX(0%);
        transition:
          transform 280ms cubic-bezier(0.2, 0, 0, 1),
          border-radius 280ms cubic-bezier(0.2, 0, 0, 1),
          background-color 200ms cubic-bezier(0.2, 0, 0, 1);
      }

      .control-pill.state-off .pill-indicator {
        transform: translateX(100%);
        border-radius: 0 9999px 9999px 0;
      }

      .seg-btn {
        position: relative;
        z-index: 1;
        overflow: hidden;
        border: 0;
        margin: 0;
        padding: 0 16px;
        min-height: 64px;
        background: transparent;
        cursor: pointer;
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        letter-spacing: 0.1px;
        color: var(--md-sys-color-on-surface, #1c1b18);
        display: flex;
        align-items: center;
        justify-content: center;
        outline: none;
        transition: color 200ms cubic-bezier(0.2, 0, 0, 1);
      }

      .seg-left {
        border-radius: 9999px 0 0 9999px;
      }

      .seg-right {
        border-radius: 0 9999px 9999px 0;
      }

      .seg-btn.is-selected {
        color: var(--pill-active-fg);
      }

      .seg-label {
        position: relative;
        z-index: 1;
        pointer-events: none;
      }

      .m3-ripple {
        position: absolute;
        border-radius: 50%;
        background: var(--pill-ripple);
        pointer-events: none;
        transform-origin: center;
      }

      .seg-btn:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: -3px;
      }
    `
];
Oi([
  A({ attribute: !1 })
], _e.prototype, "hass", 2);
Oi([
  b()
], _e.prototype, "_config", 2);
Oi([
  b()
], _e.prototype, "_optimisticOn", 2);
_e = Oi([
  U("m3e-light-control-card")
], _e);
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const mo = (t) => t.strings === void 0;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const fo = { CHILD: 2 }, go = (t) => (...e) => ({ _$litDirective$: t, values: e });
class _o {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, i, s) {
    this._$Ct = e, this._$AM = i, this._$Ci = s;
  }
  _$AS(e, i) {
    return this.update(e, i);
  }
  update(e, i) {
    return this.render(...i);
  }
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ue = (t, e) => {
  const i = t._$AN;
  if (i === void 0) return !1;
  for (const s of i) s._$AO?.(e, !1), Ue(s, e);
  return !0;
}, wi = (t) => {
  let e, i;
  do {
    if ((e = t._$AM) === void 0) break;
    i = e._$AN, i.delete(t), t = e;
  } while (i?.size === 0);
}, $r = (t) => {
  for (let e; e = t._$AM; t = e) {
    let i = e._$AN;
    if (i === void 0) e._$AN = i = /* @__PURE__ */ new Set();
    else if (i.has(t)) break;
    i.add(t), yo(e);
  }
};
function vo(t) {
  this._$AN !== void 0 ? (wi(this), this._$AM = t, $r(this)) : this._$AM = t;
}
function bo(t, e = !1, i = 0) {
  const s = this._$AH, r = this._$AN;
  if (r !== void 0 && r.size !== 0) if (e) if (Array.isArray(s)) for (let a = i; a < s.length; a++) Ue(s[a], !1), wi(s[a]);
  else s != null && (Ue(s, !1), wi(s));
  else Ue(this, t);
}
const yo = (t) => {
  t.type == fo.CHILD && (t._$AP ??= bo, t._$AQ ??= vo);
};
class xo extends _o {
  constructor() {
    super(...arguments), this._$AN = void 0;
  }
  _$AT(e, i, s) {
    super._$AT(e, i, s), $r(this), this.isConnected = e._$AU;
  }
  _$AO(e, i = !0) {
    e !== this.isConnected && (this.isConnected = e, e ? this.reconnected?.() : this.disconnected?.()), i && (Ue(this, e), wi(this));
  }
  setValue(e) {
    if (mo(this._$Ct)) this._$Ct._$AI(e, this);
    else {
      const i = [...this._$Ct._$AH];
      i[this._$Ci] = e, this._$Ct._$AI(i, this, 0);
    }
  }
  disconnected() {
  }
  reconnected() {
  }
}
const Yi = /* @__PURE__ */ new WeakMap(), ts = go(class extends xo {
  render(t) {
    return g;
  }
  update(t, [e]) {
    const i = e !== this.G;
    return i && this.rt(void 0), (i || this.lt !== this.ct) && (this.G = e, this.ht = t.options?.host, this.rt(this.ct = t.element)), g;
  }
  rt(t) {
    if (this.G !== void 0) if (this.isConnected || (t = void 0), typeof this.G == "function") {
      const e = this.ht ?? globalThis;
      let i = Yi.get(e);
      i === void 0 && (i = /* @__PURE__ */ new WeakMap(), Yi.set(e, i)), i.get(this.G) !== void 0 && this.G.call(this.ht, void 0), i.set(this.G, t), t !== void 0 && this.G.call(this.ht, t);
    } else this.G.value = t;
  }
  get lt() {
    return typeof this.G == "function" ? Yi.get(this.ht ?? globalThis)?.get(this.G) : this.G?.value;
  }
  disconnected() {
    this.lt === this.ct && this.rt(void 0);
  }
  reconnected() {
    this.rt(this.ct);
  }
});
var wo = Object.defineProperty, $o = Object.getOwnPropertyDescriptor, ht = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? $o(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && wo(e, i, r), r;
};
const Ws = 8;
let rt = class extends H {
  constructor() {
    super(...arguments), this._expanded = !1, this._popupOpen = !1, this._dragging = !1, this._pressed = !1, this._dragPct = null, this._popupDragging = !1, this._popupDragPct = null, this._pointerId = null, this._pointerStartX = 0, this._pointerStartY = 0, this._hasMoved = !1, this._prevStates = {}, this._onHeaderPointerDown = (t) => {
      if (t.button !== 0 || this._aggregateStats.isUnavailable) return;
      const e = t.currentTarget;
      this._pointerId = t.pointerId, this._pointerStartX = t.clientX, this._pointerStartY = t.clientY, this._hasMoved = !1, this._pressed = !0, e.setPointerCapture(t.pointerId);
    }, this._onHeaderPointerMove = (t) => {
      if (this._pointerId !== t.pointerId) return;
      const e = Math.abs(t.clientX - this._pointerStartX), i = Math.abs(t.clientY - this._pointerStartY);
      if (!this._hasMoved) {
        if (e < Ws && i < Ws) return;
        if (i > e) {
          this._resetPointer(t.currentTarget);
          return;
        }
        this._hasMoved = !0, this._dragging = !0;
      }
      const s = this._computeHorizontalPct(t.clientX, t.currentTarget);
      s !== this._dragPct && (this._dragPct = s);
    }, this._onHeaderPointerUp = (t) => {
      if (this._pointerId !== t.pointerId) return;
      const e = t.currentTarget;
      this._hasMoved && this._dragPct !== null ? this._emitGroupBrightness(this._dragPct) : this.hass && this._config && this.hass.callService("light", "toggle", { entity_id: this._config.entity }), this._resetPointer(e);
    }, this._toggleExpand = (t) => {
      if (t.stopPropagation(), this._config?.compact) {
        this._openPopup();
        return;
      }
      this._expanded = !this._expanded;
    }, this._onCapsulePointerDown = (t) => {
      if (this._aggregateStats.isUnavailable || t.pointerType === "mouse" && t.button !== 0)
        return;
      t.preventDefault();
      const e = t.currentTarget;
      e.setPointerCapture(t.pointerId), this._popupDragging = !0, this._popupDragPct = this._computeVerticalPct(t.clientY, e);
    }, this._onCapsulePointerMove = (t) => {
      if (!this._popupDragging) return;
      t.preventDefault();
      const e = this._computeVerticalPct(t.clientY, t.currentTarget);
      e !== this._popupDragPct && (this._popupDragPct = e);
    }, this._onCapsulePointerUp = (t) => {
      if (!this._popupDragging) return;
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId), this._popupDragPct !== null && this._emitGroupBrightness(this._popupDragPct), this._popupDragging = !1, this._popupDragPct = null;
    }, this._onCapsuleKeyDown = (t) => {
      const { isUnavailable: e, isOn: i, avgPct: s } = this._aggregateStats;
      if (!e)
        if (t.key === " " || t.key === "Enter")
          t.preventDefault(), this._toggleGroupMaster(!i);
        else {
          const r = t.shiftKey ? 10 : 5;
          t.key === "ArrowRight" || t.key === "ArrowUp" ? (t.preventDefault(), this._emitGroupBrightness(Math.min(100, s + r))) : (t.key === "ArrowLeft" || t.key === "ArrowDown") && (t.preventDefault(), this._emitGroupBrightness(Math.max(0, s - r)));
        }
    };
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-light-group-card",
      entity: (t ? Object.values(t.states).find(
        (i) => i.entity_id.startsWith("light.") && Array.isArray(i.attributes.entity_id) && i.attributes.entity_id.length > 0
      )?.entity_id : void 0) ?? "light.living_room_group",
      expanded: !1,
      use_light_color: !0
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: !0, selector: { entity: { domain: "light" } } },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:text-short",
          title: "Content",
          schema: [
            {
              name: "name",
              selector: { entity_name: {} },
              context: { entity: "entity" }
            },
            { name: "icon", selector: { icon: {} } },
            {
              name: "card_style",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "default", label: "Google Home (Default 28px)" },
                    { value: "morph", label: "Google Home Morph (28px ↔ Pillola)" },
                    { value: "pill", label: "Pillola piena (M3 Stadium)" },
                    { value: "expressive", label: "M3 Expressive Morph (20px ↔ Pillola)" },
                    { value: "compact", label: "Compatta (56px / 18px)" }
                  ]
                }
              }
            },
            {
              type: "grid",
              name: "",
              schema: [
                { name: "use_entity_icon", selector: { boolean: {} } },
                { name: "hide_state", selector: { boolean: {} } }
              ]
            },
            {
              name: "state_content",
              selector: { ui_state_content: { allow_name: !1 } },
              context: { filter_entity: "entity" }
            },
            { name: "use_light_color", selector: { boolean: {} } }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:gesture-tap",
          title: "Interactions",
          schema: [
            { name: "compact", selector: { boolean: {} } },
            { name: "expanded", selector: { boolean: {} } }
          ]
        }
      ],
      computeLabel: (t) => ({
        entity: "Gruppo luci (entità light con luci figlie)",
        name: "Nome",
        icon: "Icona personalizzata (vuoto = lampade Google Home)",
        use_entity_icon: "Usa icona entità HA (al posto di Google Home)",
        hide_state: "Nascondi stato",
        state_content: "Contenuto stato (stato / attributi)",
        compact: "Modalità compatta (mezza larghezza con popup)",
        expanded: "Espanso di default (solo modalità estesa)",
        use_light_color: "Usa colore reale delle luci",
        card_style: "Design della pillola (Material 3)"
      })[t.name] ?? t.name
    };
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-light-group-card: you must define a light group entity");
    this._config = {
      compact: !1,
      expanded: !1,
      use_light_color: !0,
      card_style: "default",
      ...t
    }, this._expanded = !this._config.compact && !!this._config.expanded;
  }
  getCardSize() {
    return this._config?.compact ? 2 : this._expanded ? 4 : 2;
  }
  getGridOptions() {
    return { rows: "auto", min_rows: 1, columns: !!this._config?.compact ? 6 : 12, min_columns: 6 };
  }
  get _groupEntity() {
    if (!(!this.hass || !this._config))
      return this.hass.states[this._config.entity];
  }
  get _childEntityIds() {
    const t = this._groupEntity?.attributes.entity_id;
    return Array.isArray(t) ? t.filter((e) => typeof e == "string" && e.startsWith("light.")) : [];
  }
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_expanded") || t.has("_popupOpen") || t.has("_dragging") || t.has("_pressed") || t.has("_dragPct") || t.has("_popupDragging") || t.has("_popupDragPct"))
      return !0;
    if (t.has("hass") && this._config && this.hass) {
      const e = [this._config.entity, ...this._childEntityIds];
      let i = !1;
      for (const s of e) {
        const r = this.hass.states[s];
        r !== this._prevStates[s] && (this._prevStates[s] = r, i = !0);
      }
      return i;
    }
    return !1;
  }
  get _aggregateStats() {
    const t = this._groupEntity, i = this._childEntityIds.map((l) => this.hass?.states[l]).filter((l) => !!l), s = i.filter((l) => l.state === "on"), r = i.length > 0 ? s.length : t?.state === "on" ? 1 : 0;
    let a = 0;
    if (this._popupDragging && this._popupDragPct !== null)
      a = this._popupDragPct;
    else if (this._dragging && this._dragPct !== null)
      a = this._dragPct;
    else if (s.length > 0) {
      const l = s.map(
        (d) => typeof d.attributes.brightness == "number" ? Math.max(1, Math.round(d.attributes.brightness / 255 * 100)) : 100
      );
      a = Math.round(l.reduce((d, c) => d + c, 0) / l.length);
    } else if (t?.state === "on") {
      const l = t.attributes.brightness;
      a = typeof l == "number" ? Math.max(1, Math.round(l / 255 * 100)) : 100;
    }
    const o = this._popupDragging && this._popupDragPct !== null ? this._popupDragPct > 0 : this._dragging && this._dragPct !== null ? this._dragPct > 0 : r > 0, n = !t || t.state === "unavailable" || t.state === "unknown";
    return { onCount: r, totalCount: i.length, avgPct: a, isOn: o, isUnavailable: n };
  }
  _computeAccentCss() {
    if (this._config?.use_light_color === !1)
      return "--m3e-group-accent: var(--md-sys-color-primary, #4c5c92);";
    const t = this._groupEntity?.attributes.rgb_color;
    return Array.isArray(t) && t.length === 3 ? `--m3e-group-accent: ${"#" + t.map((i) => Math.max(0, Math.min(255, Math.round(Number(i)))).toString(16).padStart(2, "0")).join("")};` : "--m3e-group-accent: #ffe066;";
  }
  _computeHorizontalPct(t, e) {
    const i = e.getBoundingClientRect();
    return i.width <= 0 ? 0 : Math.round(Math.max(0, Math.min(1, (t - i.left) / i.width)) * 100);
  }
  _emitGroupBrightness(t) {
    !this.hass || !this._config || (t <= 0 ? this.hass.callService("light", "turn_off", { entity_id: this._config.entity }) : this.hass.callService("light", "turn_on", {
      entity_id: this._config.entity,
      brightness_pct: t
    }));
  }
  _resetPointer(t) {
    t && this._pointerId !== null && t.hasPointerCapture(this._pointerId) && t.releasePointerCapture(this._pointerId), this._pointerId = null, this._dragging = !1, this._pressed = !1, this._hasMoved = !1, this._dragPct = null;
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    const t = this._dialogSurfaceEl ?? this.shadowRoot?.querySelector(".dialog-surface");
    tt(this._dialogEl, t, () => {
      this._popupOpen = !1;
    });
  }
  async _openPopup() {
    if (this._popupOpen && this._dialogEl?.open) {
      let s = !0;
      try {
        s = this._dialogEl.matches(":modal");
      } catch {
      }
      if (s) return;
      this._popupOpen = !1;
    }
    const t = this._headerEl?.getBoundingClientRect() ?? null;
    this._popupOpen = !0, await this.updateComplete;
    const e = this._dialogEl;
    if (!e) {
      this._popupOpen = !1;
      return;
    }
    const i = this._dialogSurfaceEl ?? this.shadowRoot?.querySelector(".dialog-surface");
    Ft(e, i, {
      originRect: t,
      onRequestClose: () => this._closePopup(),
      onForceReset: () => {
        this._popupOpen = !1;
      }
    });
  }
  _closePopup() {
    const t = this._dialogSurfaceEl ?? this.shadowRoot?.querySelector(".dialog-surface");
    Vt(this._dialogEl, t, () => {
      this._popupOpen = !1;
    });
  }
  _toggleGroupMaster(t) {
    !this.hass || !this._config || this.hass.callService("light", t ? "turn_on" : "turn_off", {
      entity_id: this._config.entity
    });
  }
  _computeVerticalPct(t, e) {
    const i = e.getBoundingClientRect();
    if (i.height <= 0) return 0;
    const s = (i.bottom - t) / i.height, r = Math.round(Math.max(0, Math.min(1, s)) * 100);
    return Math.max(1, r);
  }
  _renderSunIcon() {
    return p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-1-5h2v3h-2V2Zm0 17h2v3h-2v-3ZM2 11h3v2H2v-2Zm17 0h3v2h-3v-2ZM4.93 6.34l1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12Zm10.61 10.61 1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12ZM17.66 4.93l1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12ZM6.34 19.07l-1.41-1.41 2.12-2.12 1.41 1.41-2.12 2.12Z"
        />
      </svg>
    `;
  }
  _renderGroupIcon(t) {
    if (t && typeof customElements < "u" && customElements.get("ha-icon"))
      return p`<ha-icon .icon=${t}></ha-icon>`;
    if (this._config?.use_entity_icon && this._groupEntity && typeof customElements < "u") {
      if (customElements.get("ha-state-icon"))
        return p`<ha-state-icon .hass=${this.hass} .stateObj=${this._groupEntity}></ha-state-icon>`;
      const e = this._groupEntity.attributes.icon;
      if (e && customElements.get("ha-icon"))
        return p`<ha-icon .icon=${e}></ha-icon>`;
    }
    return p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5 11h4.5l-1.2-5H6.2L5 11Zm2.25 1v6H5v2h6.5v-2H9.25v-6h-2ZM15 4v3.2a3.5 3.5 0 0 0-2.5 3.3h7A3.5 3.5 0 0 0 17 7.2V4h-2Zm-1.2 8a2.2 2.2 0 0 0 4.4 0h-4.4Z"
        />
      </svg>
    `;
  }
  render() {
    if (!this._config) return g;
    const t = this._groupEntity, e = gt(this.hass, t, this._config.name, this._config.entity), i = this._config.icon?.trim() || void 0, s = this._childEntityIds, { onCount: r, totalCount: a, avgPct: o, isOn: n, isUnavailable: l } = this._aggregateStats, d = l ? "Offline" : this._dragging ? `${o}%` : n ? a > 1 ? `${r} on · ${o}%` : `On · ${o}%` : "Off", c = !!this._config.hide_state, h = !c && !this._dragging ? Ce(this.hass, t, this._config.state_content, d) : null, u = c && !this._dragging ? "" : h ?? d, m = `style-${this._config.card_style ?? "default"}`, f = this._computeAccentCss(), v = !!this._config.compact;
    return p`
      <div class="group-wrapper ${v ? "is-compact" : ""}">
        <ha-card
          class="group-header ${m} ${v ? "is-compact" : ""} ${n ? "is-on" : "is-off"} ${this._dragging ? "is-dragging" : ""} ${this._pressed ? "is-pressed" : ""} ${l ? "is-unavailable" : ""}"
          style="${f} --fill-pct: ${n ? o : 0}%;"
          role="slider"
          tabindex="0"
          aria-label=${e}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${o}
          aria-valuetext=${u}
          @pointerdown=${this._onHeaderPointerDown}
          @pointermove=${this._onHeaderPointerMove}
          @pointerup=${this._onHeaderPointerUp}
          @pointercancel=${(_) => this._resetPointer(_.currentTarget)}
        >
          <div class="header-track" aria-hidden="true">
            <div class="header-fill"></div>
          </div>
          <div class="state-layer" aria-hidden="true"></div>

          <div class="header-content">
            <span class="group-icon">${this._renderGroupIcon(i)}</span>
            <div class="meta">
              <span class="title">${e}</span>
              ${u ? p`<span class="subtitle">${u}</span>` : g}
            </div>

            ${l ? p`
                  <span class="offline-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M4.47 21h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18c-.77 1.33.19 3 1.73 3ZM12 14a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1Zm1 4h-2v-2h2v2Z"
                      />
                    </svg>
                  </span>
                ` : s.length > 0 ? p`
                    <button
                      type="button"
                      class="expand-btn ${v ? "is-compact-chevron" : ""} ${!v && this._expanded ? "is-expanded" : ""}"
                      aria-expanded=${String(v ? this._popupOpen : this._expanded)}
                      aria-label=${v ? "Apri luci del gruppo" : this._expanded ? "Collapse lights" : "Expand lights"}
                      @pointerdown=${(_) => _.stopPropagation()}
                      @pointermove=${(_) => _.stopPropagation()}
                      @pointerup=${(_) => _.stopPropagation()}
                      @click=${this._toggleExpand}
                    >
                      ${v ? p`
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path
                                fill="currentColor"
                                d="M9.29 6.71a1 1 0 0 0 0 1.41L13.17 12l-3.88 3.88a1 1 0 1 0 1.41 1.41l4.59-4.59a1 1 0 0 0 0-1.41L10.7 6.7a1 1 0 0 0-1.41.01Z"
                              />
                            </svg>
                          ` : p`
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path
                                fill="currentColor"
                                d="M7.41 8.59a1 1 0 0 1 1.41 0L12 11.77l3.18-3.18a1 1 0 1 1 1.41 1.41l-3.88 3.88a1 1 0 0 1-1.42 0L7.41 10a1 1 0 0 1 0-1.41Z"
                              />
                            </svg>
                          `}
                    </button>
                  ` : g}
          </div>
        </ha-card>

        ${!v && s.length > 0 ? p`
              <div class="group-grid-collapse ${this._expanded ? "is-open" : ""}">
                <div class="group-grid-inner">
                  <div class="child-grid">
                    ${s.map(
      (_) => p`
                        <m3e-light-card
                          .hass=${this.hass}
                          ${ts(this._attachChildConfig(_))}
                        ></m3e-light-card>
                      `
    )}
                  </div>
                </div>
              </div>
            ` : g}
      </div>

      ${v ? p`
            <dialog
              class="group-dialog"
              style=${f}
              @click=${(_) => {
      _.target === this._dialogEl && this._closePopup();
    }}
              @cancel=${(_) => {
      _.preventDefault(), this._closePopup();
    }}
              @touchmove=${(_) => Bt(_, this._dialogEl)}
            >
              ${this._popupOpen ? p`
                    <div class="dialog-surface">
                      <header class="dialog-header">
                        <button
                          type="button"
                          class="icon-btn"
                          @click=${() => this._closePopup()}
                          aria-label="Chiudi"
                        >
                          <svg viewBox="0 0 24 24">
                            <path
                              fill="currentColor"
                              d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"
                            />
                          </svg>
                        </button>

                        <div class="dialog-title-wrap">
                          <span class="dialog-title">${e}</span>
                          <span class="dialog-sub">${u}</span>
                        </div>

                        <button
                          type="button"
                          class="m3-header-switch ${n ? "is-on" : ""}"
                          role="switch"
                          aria-checked=${String(n)}
                          aria-label=${n ? "Spegni tutte le luci" : "Accendi tutte le luci"}
                          @click=${() => this._toggleGroupMaster(!n)}
                        >
                          <span class="m3-header-switch-thumb" aria-hidden="true"></span>
                        </button>
                      </header>

                      <div class="capsule-stage">
                        <div
                          class="capsule-wrapper ${n ? "is-on" : "is-off"} ${this._popupDragging ? "is-dragging" : ""}"
                          style="--fill-pct: ${n ? o : 0}%;"
                        >
                          <div
                            class="drag-tooltip ${this._popupDragging ? "visible" : ""}"
                            aria-hidden="true"
                          >
                            ${o}%
                          </div>

                          <div
                            class="capsule-slider"
                            role="slider"
                            tabindex="0"
                            aria-label="${e} brightness"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            aria-valuenow=${o}
                            aria-valuetext=${n ? `${o}%` : "Off"}
                            @pointerdown=${this._onCapsulePointerDown}
                            @pointermove=${this._onCapsulePointerMove}
                            @pointerup=${this._onCapsulePointerUp}
                            @pointercancel=${this._onCapsulePointerUp}
                            @keydown=${this._onCapsuleKeyDown}
                          >
                            <div class="capsule-fill"></div>

                            <div class="sun-layer sun-base" aria-hidden="true">
                              ${this._renderSunIcon()}
                            </div>

                            ${n ? p`
                                  <div class="sun-layer sun-filled" aria-hidden="true">
                                    ${this._renderSunIcon()}
                                  </div>
                                ` : g}
                          </div>
                        </div>

                        <div class="readout">
                          <span class="readout-value">${n ? `${o}%` : "Off"}</span>
                          <span class="readout-label ${n ? "" : "hidden"}">Brightness</span>
                        </div>
                      </div>

                      <div class="popup-child-grid">
                        ${s.map(
      (_) => p`
                            <m3e-light-card
                              .hass=${this.hass}
                              ${ts(this._attachChildConfig(_))}
                            ></m3e-light-card>
                          `
    )}
                      </div>
                    </div>
                  ` : g}
            </dialog>
          ` : g}
    `;
  }
  _attachChildConfig(t) {
    return (e) => {
      if (!e || !(e instanceof HTMLElement)) return;
      const i = e, s = this._config?.card_style ?? "default", r = this._config?.use_light_color ?? !0;
      (i._m3eBoundId !== t || i._m3eBoundStyle !== s || i._m3eBoundColor !== r) && (i._m3eBoundId = t, i._m3eBoundStyle = s, i._m3eBoundColor = r, i.setConfig({
        type: "custom:m3e-light-card",
        entity: t,
        use_light_color: r,
        card_style: s
      }));
    };
  }
};
rt.styles = [
  K,
  B`
      .group-wrapper {
        display: flex;
        flex-direction: column;
      }

      .group-header {
        min-height: 76px;
        cursor: pointer;
        touch-action: pan-y;
        outline: none;
        border-radius: var(--m3e-card-border-radius, 28px);
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          border-color var(--m3e-spring-effects-default);
      }

      .group-header.is-on {
        background: color-mix(
          in srgb,
          var(--m3e-group-accent) 16%,
          var(--ha-card-background, var(--md-sys-color-surface-container-low, #1f1f24))
        );
      }

      .group-header.is-pressed:not(.is-dragging) {
        transform: scale(var(--m3e-press-scale-card, 0.978));
      }

      .group-header.is-compact.is-pressed:not(.is-dragging) {
        transform: scale(var(--m3e-press-scale-tile, 0.965));
      }

      .header-track {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      .header-fill {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        width: var(--fill-pct, 0%);
        background: color-mix(
          in srgb,
          var(--m3e-group-accent) 34%,
          var(--ha-card-background, var(--md-sys-color-surface-container-low, #1f1f24))
        );
        transition:
          width var(--m3e-spring-spatial-default),
          background-color var(--m3e-spring-effects-default);
      }

      .group-header.is-dragging .header-fill {
        transition: background-color var(--m3e-spring-effects-default);
      }

      .state-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: currentColor;
        opacity: 0;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .group-header:hover .state-layer {
        opacity: 0.05;
      }

      .header-content {
        position: relative;
        z-index: 1;
        min-height: 76px;
        padding: 12px 12px 12px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .group-icon {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        pointer-events: none;
      }

      .group-header.is-on .group-icon {
        color: color-mix(
          in srgb,
          var(--m3e-group-accent) 65%,
          var(--md-sys-color-on-surface, #ffffff)
        );
      }

      .group-icon ha-icon,
      .group-icon svg {
        width: 24px;
        height: 24px;
        --mdc-icon-size: 24px;
      }

      .meta {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
        pointer-events: none;
      }

      .title {
        font-size: 15px;
        font-weight: 600;
        line-height: 20px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .subtitle {
        font-size: 13px;
        font-weight: 500;
        line-height: 18px;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .group-header.is-on .title,
      .group-header.is-on .subtitle {
        color: color-mix(
          in srgb,
          var(--m3e-group-accent) 55%,
          var(--md-sys-color-on-surface, #ffffff)
        );
      }

      .expand-btn {
        position: relative;
        flex: 0 0 36px;
        width: 36px;
        height: 36px;
        border: 0;
        border-radius: var(--m3e-corner-full);
        display: grid;
        place-items: center;
        cursor: pointer;
        background: color-mix(
          in srgb,
          var(--md-sys-color-surface-container-lowest, #ffffff) 78%,
          transparent
        );
        color: var(--md-sys-color-on-surface, #1c1b18);
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-fast);
      }

      /* Generous invisible touch hit-zone so tapping near the arrow never toggles the light */
      .expand-btn::before {
        content: '';
        position: absolute;
        inset: -16px -12px -16px -10px;
      }

      .expand-btn svg {
        width: 22px;
        height: 22px;
        transition: transform 320ms cubic-bezier(0.2, 0, 0, 1);
      }

      .expand-btn.is-expanded svg {
        transform: rotate(180deg);
      }

      .expand-btn:active {
        transform: scale(0.9);
      }

      /* Compact half-width tile variant (matches Google Home tile spacing) */
      .group-wrapper.is-compact {
        height: 100%;
      }

      .group-header.is-compact {
        height: 100%;
        min-height: 84px;
      }

      .group-header.is-compact .header-content {
        height: 100%;
        min-height: 84px;
        padding: 12px 10px 12px 14px;
        gap: 8px;
      }

      .group-header.is-compact .title {
        white-space: normal;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        line-height: 18px;
      }

      .expand-btn.is-compact-chevron {
        flex: 0 0 36px;
        width: 36px;
        height: 36px;
      }

      .expand-btn.is-compact-chevron::before {
        inset: -24px -10px -24px -10px;
      }

      .expand-btn.is-compact-chevron svg {
        width: 22px;
        height: 22px;
      }

      /* Smooth Expandable 2-Column Grid (with shadow breathing room at bottom & sides) */
      .group-grid-collapse {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        transition:
          grid-template-rows 340ms cubic-bezier(0.2, 0, 0, 1),
          opacity 220ms cubic-bezier(0.2, 0, 0, 1);
      }

      .group-grid-collapse.is-open {
        grid-template-rows: 1fr;
        opacity: 1;
      }

      .group-grid-inner {
        overflow: hidden;
        margin-inline: -4px;
      }

      .child-grid {
        padding: 10px 4px 10px;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      /* =====================================================================
         COMPACT MODE POPUP DIALOG (Matches M3E Power Strip Popup)
         ===================================================================== */
      dialog.group-dialog {
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        max-width: 100vw;
        max-height: calc(100dvh - 24px);
        width: min(440px, calc(100vw - 24px));
        margin: auto;
        overflow: visible;
        overscroll-behavior: contain;
        touch-action: none;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      dialog.group-dialog::backdrop {
        background: rgba(0, 0, 0, 0.48);
      }

      .dialog-surface {
        position: relative;
        isolation: isolate;
        background: var(--md-sys-color-surface, #131316);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        border-radius: 32px;
        clip-path: inset(0 round 32px);
        padding: 20px 20px 24px;
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.36);
        max-height: calc(100dvh - 24px);
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior: contain;
        touch-action: pan-y;
        -webkit-overflow-scrolling: touch;
      }

      .dialog-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 18px;
      }

      .icon-btn {
        flex: 0 0 40px;
        width: 40px;
        height: 40px;
        border: 0;
        border-radius: 9999px;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        padding: 0;
        transition:
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .icon-btn:hover {
        background: color-mix(in srgb, currentColor 10%, transparent);
      }

      .icon-btn:active {
        transform: scale(0.92);
      }

      .icon-btn svg {
        width: 24px;
        height: 24px;
      }

      .dialog-title-wrap {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .dialog-title {
        font-size: 20px;
        font-weight: 500;
        line-height: 26px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .dialog-sub {
        font-size: 13px;
        font-weight: 400;
        line-height: 18px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        font-variant-numeric: tabular-nums;
      }

      .m3-header-switch {
        position: relative;
        flex: 0 0 52px;
        width: 52px;
        height: 32px;
        padding: 0;
        border-radius: 9999px;
        border: 2px solid var(--md-sys-color-outline, #8e9099);
        background: var(--md-sys-color-surface-container-highest, #33353b);
        cursor: pointer;
        transition:
          background-color 220ms cubic-bezier(0.2, 0, 0, 1),
          border-color 220ms cubic-bezier(0.2, 0, 0, 1);
      }

      .m3-header-switch.is-on {
        border-color: var(--md-sys-color-primary, #bac3ff);
        background: var(--md-sys-color-primary, #bac3ff);
      }

      .m3-header-switch-thumb {
        position: absolute;
        top: 50%;
        left: 6px;
        width: 16px;
        height: 16px;
        border-radius: 9999px;
        background: var(--md-sys-color-outline, #8e9099);
        transform: translateY(-50%);
        transition:
          left 260ms var(--m3e-spring-spatial-fast),
          width 220ms cubic-bezier(0.2, 0, 0, 1),
          height 220ms cubic-bezier(0.2, 0, 0, 1),
          background-color 220ms cubic-bezier(0.2, 0, 0, 1);
      }

      .m3-header-switch.is-on .m3-header-switch-thumb {
        left: 22px;
        width: 24px;
        height: 24px;
        background: var(--md-sys-color-on-primary, #1f2b5a);
      }

      /* Vertical Capsule Brightness Slider (identical to m3e-light-card) */
      .capsule-stage {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        padding-block: 4px;
      }

      .capsule-wrapper {
        position: relative;
        width: clamp(148px, 42vw, 176px);
        height: clamp(230px, 38dvh, 320px);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .drag-tooltip {
        position: absolute;
        right: calc(100% + 14px);
        bottom: clamp(8px, calc(var(--fill-pct, 0%) - 19px), calc(100% - 44px));
        padding: 9px 16px;
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-inverse-surface, #f2f0f4);
        color: var(--md-sys-color-inverse-on-surface, #1b1b1f);
        font-size: 14px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        line-height: 1;
        pointer-events: none;
        opacity: 0;
        transform: scale(0.75) translateX(6px);
        transition:
          opacity var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .drag-tooltip.visible {
        opacity: 1;
        transform: scale(1) translateX(0);
      }

      .capsule-slider {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        cursor: ns-resize;
        user-select: none;
        touch-action: none;
        outline: none;
        border-radius: 88px;
        transform: scale(1);
        background: color-mix(
          in srgb,
          var(--m3e-group-accent, #ffe066) 22%,
          var(--md-sys-color-surface-container-highest, #303036)
        );
        transition:
          border-radius var(--m3e-spring-bouncy),
          transform var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default);
      }

      .capsule-wrapper.is-off .capsule-slider {
        border-radius: 28px;
        transform: scale(0.94, 0.96);
        background: var(--md-sys-color-surface-container-highest, #303036);
        cursor: pointer;
      }

      .capsule-slider:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 4px;
      }

      .capsule-fill {
        position: absolute;
        inset-inline: 0;
        bottom: 0;
        height: var(--fill-pct, 0%);
        background: var(--m3e-group-accent, #ffe066);
        opacity: 1;
        transition:
          height var(--m3e-spring-spatial-default),
          opacity var(--m3e-spring-effects-fast),
          background-color var(--m3e-spring-effects-default);
      }

      .capsule-wrapper.is-off .capsule-fill {
        opacity: 0;
      }

      .capsule-wrapper.is-dragging .capsule-fill,
      .capsule-wrapper.is-dragging .sun-filled {
        transition: background-color var(--m3e-spring-effects-default);
      }

      .sun-layer {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 24px;
        pointer-events: none;
      }

      .sun-layer svg {
        width: 28px;
        height: 28px;
      }

      .sun-base {
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        opacity: 0.85;
      }

      .sun-filled {
        color: #3d2f00;
        clip-path: inset(calc(100% - var(--fill-pct, 0%)) 0 0 0);
        transition: clip-path var(--m3e-spring-spatial-default);
      }

      .readout {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        min-height: 48px;
      }

      .readout-value {
        font-size: 24px;
        font-weight: 500;
        line-height: 30px;
        font-variant-numeric: tabular-nums;
      }

      .readout-label {
        font-size: 13px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .readout-label.hidden {
        opacity: 0;
      }

      .popup-child-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        --ha-card-background: var(--md-sys-color-surface-container-high, #24252d);
        --ha-card-box-shadow: none;
        --ha-card-border-width: 0px;
        --m3e-card-border-radius: 24px;
      }

      @media (max-width: 600px) {
        dialog.group-dialog {
          position: fixed;
          inset: auto 0 0 0;
          width: 100vw;
          max-width: 100vw;
          max-height: 100dvh;
          margin: auto 0 0 0;
          border-radius: 0;
          overflow: visible;
        }

        .dialog-surface {
          border-radius: 28px 28px 0 0;
          clip-path: inset(0 round 28px 28px 0 0);
          max-height: 100dvh;
          box-shadow: none;
          padding: 18px 16px calc(24px + env(safe-area-inset-bottom, 0px));
        }

        dialog.group-dialog.is-fullscreen-sheet .dialog-surface {
          border-radius: 0;
          clip-path: none;
          padding-top: calc(18px + env(safe-area-inset-top, 0px));
        }
      }
    `
];
ht([
  A({ attribute: !1 })
], rt.prototype, "hass", 2);
ht([
  b()
], rt.prototype, "_config", 2);
ht([
  b()
], rt.prototype, "_expanded", 2);
ht([
  b()
], rt.prototype, "_popupOpen", 2);
ht([
  b()
], rt.prototype, "_dragging", 2);
ht([
  b()
], rt.prototype, "_pressed", 2);
ht([
  b()
], rt.prototype, "_dragPct", 2);
ht([
  b()
], rt.prototype, "_popupDragging", 2);
ht([
  b()
], rt.prototype, "_popupDragPct", 2);
ht([
  z("dialog.group-dialog")
], rt.prototype, "_dialogEl", 2);
ht([
  z(".dialog-surface")
], rt.prototype, "_dialogSurfaceEl", 2);
ht([
  z(".group-header")
], rt.prototype, "_headerEl", 2);
rt = ht([
  U("m3e-light-group-card")
], rt);
const js = [
  [/spotify/i, "spotify"],
  [/music\s*assistant|mass/i, "music_assistant"],
  [/alexa/i, "alexa_media"],
  [/youtube/i, "youtube"],
  [/plex/i, "plex"],
  [/jellyfin/i, "jellyfin"],
  [/emby/i, "emby"],
  [/kodi/i, "kodi"],
  [/sonos/i, "sonos"],
  [/tidal/i, "tidal"],
  [/deezer/i, "deezer"],
  [/soundcloud/i, "soundcloud"],
  [/tunein/i, "tunein"],
  [/apple\s*(music|tv)|airplay/i, "apple_tv"],
  [/chromecast|google\s*cast|cast/i, "cast"],
  [/heos/i, "heos"],
  [/denon/i, "denonavr"],
  [/yamaha|musiccast/i, "yamaha_musiccast"],
  [/squeezebox|lms/i, "squeezebox"],
  [/vlc/i, "vlc_telnet"],
  [/mpd/i, "mpd"],
  [/webos|lg/i, "webostv"],
  [/samsung/i, "samsungtv"],
  [/bravia|sony/i, "braviatv"],
  [/android\s*tv/i, "androidtv_remote"],
  [/dlna/i, "dlna_dmr"]
], Co = {
  spotifyplus: "spotify",
  spotcast: "spotify",
  alexa_media: "alexa"
};
function So(t, e) {
  if (!e) return null;
  const i = t?.entities?.[e.entity_id]?.platform?.trim().toLowerCase() || "", s = Co[i] || i, r = String(e.attributes.app_name ?? "").trim(), a = String(e.attributes.source ?? "").trim(), o = String(e.attributes.icon ?? "").trim();
  if (r) {
    for (const [n, l] of js)
      if (n.test(r)) return l;
  }
  if (s)
    return s;
  for (const n of [a, o, e.entity_id])
    if (n) {
      for (const [l, d] of js)
        if (l.test(n)) return d;
    }
  return null;
}
function Cr(t, e) {
  const i = So(t, e);
  if (i) {
    const s = `https://brands.home-assistant.io/_/${encodeURIComponent(i)}/icon.png`;
    return p`
      <span class="app-badge is-brand" title=${i} aria-label=${i}>
        <img
          class="brand-icon-img"
          src=${s}
          alt=${i}
          loading="lazy"
          @error=${(r) => {
      const a = r.currentTarget;
      a.style.display = "none";
      const o = a.nextElementSibling;
      o && (o.style.display = "block");
    }}
        />
        <svg viewBox="0 0 24 24" class="brand-fallback-svg" style="display:none" aria-hidden="true">
          <path fill="currentColor" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z" />
        </svg>
      </span>
    `;
  }
  return p`
    <span class="app-badge is-tonal" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z" />
      </svg>
    </span>
  `;
}
const Kt = /* @__PURE__ */ new Map();
function ko(t, e, i) {
  t /= 255, e /= 255, i /= 255;
  const s = Math.max(t, e, i), r = Math.min(t, e, i), a = (s + r) / 2;
  if (s === r) return [0, 0, a];
  const o = s - r, n = a > 0.5 ? o / (2 - s - r) : o / (s + r);
  let l = 0;
  return s === t ? l = ((e - i) / o + (e < i ? 6 : 0)) / 6 : s === e ? l = ((i - t) / o + 2) / 6 : l = ((t - e) / o + 4) / 6, [l * 360, n * 100, a * 100];
}
async function us(t) {
  return t ? Kt.has(t) ? Kt.get(t) ?? null : new Promise((e) => {
    const i = new Image();
    i.crossOrigin = "anonymous", i.decoding = "async", i.onload = () => {
      try {
        const r = document.createElement("canvas");
        r.width = 24, r.height = 24;
        const a = r.getContext("2d", { willReadFrequently: !0 });
        if (!a) {
          Kt.set(t, null), e(null);
          return;
        }
        a.drawImage(i, 0, 0, 24, 24);
        const o = a.getImageData(0, 0, 24, 24).data, n = new Array(24);
        for (let S = 0; S < 24; S++) n[S] = { w: 0, hSin: 0, hCos: 0, s: 0 };
        let l = 0, d = 0;
        for (let S = 0; S < o.length; S += 4) {
          if (o[S + 3] < 128) continue;
          const [T, E, I] = ko(o[S], o[S + 1], o[S + 2]);
          if (d++, l += E, E < 12 || I < 10 || I > 92) continue;
          const k = Math.floor(T % 360 / 15) % 24, D = 1 - Math.abs(I - 50) / 52, F = E / 100 * (0.4 + 0.6 * D), N = T * Math.PI / 180;
          n[k].w += F, n[k].hSin += Math.sin(N) * F, n[k].hCos += Math.cos(N) * F, n[k].s += E * F;
        }
        let c = n[0];
        for (let S = 1; S < 24; S++)
          n[S].w > c.w && (c = n[S]);
        if (c.w < 0.7 || d > 0 && l / d < 5) {
          const S = {
            scrim: "hsl(240, 6%, 11%)",
            accent: "hsl(28, 16%, 90%)",
            onAccent: "hsl(240, 8%, 13%)",
            containerDark: "hsl(30, 8%, 22%)",
            onContainerDark: "hsl(30, 12%, 92%)",
            containerLight: "hsl(30, 14%, 89%)",
            onContainerLight: "hsl(30, 10%, 16%)"
          };
          Kt.set(t, S), e(S);
          return;
        }
        let h = Math.atan2(c.hSin, c.hCos) * 180 / Math.PI;
        h < 0 && (h += 360);
        const u = Math.round(h), m = c.s / c.w, f = Math.round(Math.max(18, Math.min(46, m * 0.55))), v = Math.round(Math.max(42, Math.min(82, m * 0.95))), _ = Math.round(Math.max(28, Math.min(60, m * 0.65))), y = Math.round(Math.max(22, Math.min(48, m * 0.62))), x = Math.round(Math.max(24, Math.min(72, m * 0.78))), w = Math.round(Math.max(30, Math.min(74, m * 0.82))), $ = Math.round(Math.max(28, Math.min(62, m * 0.68))), M = {
          scrim: `hsl(${u}, ${f}%, 12%)`,
          accent: `hsl(${u}, ${v}%, 86%)`,
          onAccent: `hsl(${u}, ${_}%, 14%)`,
          containerDark: `hsl(${u}, ${y}%, 22%)`,
          onContainerDark: `hsl(${u}, ${x}%, 91%)`,
          containerLight: `hsl(${u}, ${w}%, 88%)`,
          onContainerLight: `hsl(${u}, ${$}%, 16%)`
        };
        Kt.set(t, M), e(M);
      } catch {
        Kt.set(t, null), e(null);
      }
    }, i.onerror = () => {
      Kt.set(t, null), e(null);
    }, i.src = t;
  }) : null;
}
var Eo = Object.defineProperty, Mo = Object.getOwnPropertyDescriptor, Q = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Mo(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Eo(e, i, r), r;
};
const Po = 4;
function Ys(t) {
  if (!Number.isFinite(t) || t < 0) return "0:00";
  const e = Math.floor(t), i = Math.floor(e / 3600), s = Math.floor(e % 3600 / 60), r = e % 60, a = r < 10 ? `0${r}` : String(r);
  if (i > 0) {
    const o = s < 10 ? `0${s}` : String(s);
    return `${i}:${o}:${a}`;
  }
  return `${s}:${a}`;
}
let Y = class extends H {
  constructor() {
    super(...arguments), this.entityId = "", this.playerIds = [], this._open = !1, this._castSheetOpen = !1, this._castSheetClosing = !1, this._nowTick = Date.now(), this._scrubbing = !1, this._scrubPct = null, this._volDragging = !1, this._volPct = null, this._palette = null, this._tickTimer = null, this._volPendingTimer = null, this._castSheetCloseTimer = null, this._lastVolSentAt = 0, this._lastArtworkUrl = "", this._lastTrackKey = "", this._pendingTrackDir = "next", this._castSheetToken = null, this._onSeekDown = (t) => {
      if (this._duration <= 0 || t.pointerType === "mouse" && t.button !== 0) return;
      t.preventDefault();
      const e = t.currentTarget;
      e.setPointerCapture(t.pointerId), this._scrubbing = !0, this._scrubPct = this._pctFromX(t.clientX, e);
    }, this._onSeekMove = (t) => {
      this._scrubbing && (t.preventDefault(), this._scrubPct = this._pctFromX(t.clientX, t.currentTarget));
    }, this._onSeekUp = (t) => {
      if (!this._scrubbing) return;
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId);
      const i = this._scrubPct;
      this._scrubbing = !1, this._scrubPct = null, i !== null && this._duration > 0 && this._call("media_seek", { seek_position: Math.round(i / 100 * this._duration) });
    }, this._onVolDown = (t) => {
      if (t.pointerType === "mouse" && t.button !== 0) return;
      t.preventDefault();
      const e = t.currentTarget;
      e.setPointerCapture(t.pointerId), this._volPendingTimer !== null && (window.clearTimeout(this._volPendingTimer), this._volPendingTimer = null), this._volDragging = !0, this._volPct = Math.round(this._pctFromX(t.clientX, e));
    }, this._onVolMove = (t) => {
      if (!this._volDragging) return;
      t.preventDefault();
      const e = Math.round(this._pctFromX(t.clientX, t.currentTarget));
      this._volPct = e;
      const i = Date.now();
      i - this._lastVolSentAt >= 120 && (this._lastVolSentAt = i, this._call("volume_set", { volume_level: Number((e / 100).toFixed(2)) }));
    }, this._onVolUp = (t) => {
      if (!this._volDragging) return;
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId);
      const i = this._volPct ?? this._volumePct;
      this._volDragging = !1, this._call("volume_set", { volume_level: Number((i / 100).toFixed(2)) }), this._volPendingTimer = window.setTimeout(() => {
        this._volPct = null, this._volPendingTimer = null;
      }, 800);
    };
  }
  _clearCastCloseTimer() {
    this._castSheetCloseTimer !== null && (window.clearTimeout(this._castSheetCloseTimer), this._castSheetCloseTimer = null);
  }
  _openCastSheet() {
    this._clearCastCloseTimer(), this._castSheetClosing = !1, this._castSheetOpen || (ct(this._castSheetToken), this._castSheetToken = Ge(() => this._closeCastSheet(!0))), this._castSheetOpen = !0;
  }
  _closeCastSheet(t = !1) {
    !this._castSheetOpen || this._castSheetClosing || (t || yi(this._castSheetToken), this._castSheetToken = null, this._castSheetClosing = !0, this._clearCastCloseTimer(), this._castSheetCloseTimer = window.setTimeout(() => {
      this._castSheetCloseTimer = null, this._castSheetClosing = !1, this._castSheetOpen = !1;
    }, 320));
  }
  async open(t, e = !1) {
    if (this._open && this._dialogEl?.open) {
      let s = !0;
      try {
        s = this._dialogEl.matches(":modal");
      } catch {
      }
      if (s) {
        e && this._openCastSheet();
        return;
      }
      this._open = !1;
    }
    window.getSelection()?.removeAllRanges(), this._clearCastCloseTimer(), ct(this._castSheetToken), this._castSheetToken = null, this._castSheetClosing = !1, this._castSheetOpen = e, this._open = !0, this._nowTick = Date.now(), await this.updateComplete;
    const i = this._dialogEl;
    if (!i) {
      this._open = !1, this._castSheetOpen = !1;
      return;
    }
    Ft(i, this._dialogSurfaceEl, {
      originRect: t,
      onRequestClose: () => this.close(),
      onForceReset: () => {
        this._stopTicker(), this._clearCastCloseTimer(), ct(this._castSheetToken), this._castSheetToken = null, this._castSheetClosing = !1, this._open = !1, this._castSheetOpen = !1;
      }
    }), e && (this._castSheetToken = Ge(() => this._closeCastSheet(!0)));
  }
  close() {
    this._stopTicker(), this._clearCastCloseTimer(), ct(this._castSheetToken), this._castSheetToken = null, this._castSheetClosing = !1, Vt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._open = !1, this._castSheetOpen = !1;
    });
  }
  forceClose() {
    this._stopTicker(), this._clearCastCloseTimer(), ct(this._castSheetToken), this._castSheetToken = null, this._castSheetClosing = !1, tt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._open = !1, this._castSheetOpen = !1;
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.forceClose(), this._volPendingTimer !== null && (window.clearTimeout(this._volPendingTimer), this._volPendingTimer = null);
  }
  updated(t) {
    const e = this._entity;
    if (this._open && e?.state === "playing" && this._duration > 0 && !this._scrubbing ? this._startTicker() : this._stopTicker(), this._open && e) {
      const s = `${e.entity_id}|${String(e.attributes.media_title ?? "")}|${String(e.attributes.entity_picture ?? "")}`;
      this._lastTrackKey && s !== this._lastTrackKey && this._animateTrackTransition(this._pendingTrackDir), this._lastTrackKey = s;
      const r = String(
        e.attributes.entity_picture_local || e.attributes.entity_picture || ""
      ).trim();
      r !== this._lastArtworkUrl && (this._lastArtworkUrl = r, r ? us(r).then((a) => {
        this._lastArtworkUrl === r && (this._palette = a);
      }) : this._palette = null);
    } else
      this._lastTrackKey = "";
  }
  _animateTrackTransition(t) {
    const e = t === "next" ? 28 : -28, i = "cubic-bezier(0.05, 0.7, 0.1, 1.0)";
    this._artworkFrameEl?.animate(
      [
        { transform: `translateX(${e}px) scale(0.92)`, opacity: 0.35 },
        { transform: "translateX(0px) scale(1)", opacity: 1 }
      ],
      { duration: 340, easing: i }
    ), this._metaBlockEl?.animate(
      [
        { transform: `translateX(${e * 0.65}px)`, opacity: 0.25 },
        { transform: "translateX(0px)", opacity: 1 }
      ],
      { duration: 300, easing: i }
    );
  }
  _skipTrack(t) {
    this._pendingTrackDir = t, this._call(t === "next" ? "media_next_track" : "media_previous_track");
  }
  _startTicker() {
    this._tickTimer === null && (this._tickTimer = window.setInterval(() => {
      this._nowTick = Date.now();
    }, 1e3));
  }
  _stopTicker() {
    this._tickTimer !== null && (window.clearInterval(this._tickTimer), this._tickTimer = null);
  }
  get _entity() {
    if (!(!this.hass || !this.entityId))
      return this.hass.states[this.entityId];
  }
  get _duration() {
    const t = this._entity?.attributes.media_duration;
    return typeof t == "number" && t > 0 ? t : 0;
  }
  get _currentPosition() {
    const t = this._entity, e = this._duration;
    if (!t || e <= 0) return 0;
    const i = typeof t.attributes.media_position == "number" ? t.attributes.media_position : 0;
    if (t.state !== "playing") return Math.max(0, Math.min(e, i));
    const s = t.attributes.media_position_updated_at;
    if (typeof s == "string") {
      const r = Date.parse(s);
      if (!Number.isNaN(r))
        return Math.max(0, Math.min(e, i + Math.max(0, (this._nowTick - r) / 1e3)));
    }
    return Math.max(0, Math.min(e, i));
  }
  get _progressPct() {
    return this._scrubPct !== null ? this._scrubPct : this._duration <= 0 ? 0 : Math.max(0, Math.min(100, this._currentPosition / this._duration * 100));
  }
  get _volumePct() {
    if (this._volPct !== null) return this._volPct;
    const t = this._entity?.attributes.volume_level;
    return typeof t == "number" ? Math.round(t * 100) : 0;
  }
  _call(t, e = {}, i) {
    const s = i || this.entityId;
    !this.hass || !s || this.hass.callService("media_player", t, { entity_id: s, ...e });
  }
  _openMoreInfo(t) {
    const e = this.entityId;
    e && (this.forceClose(), this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: t ? { entityId: e, view: t } : { entityId: e },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  _cycleRepeat() {
    const t = String(this._entity?.attributes.repeat ?? "off").toLowerCase(), e = t === "off" ? "all" : t === "all" ? "one" : "off";
    this._call("repeat_set", { repeat: e });
  }
  _toggleShuffle() {
    const t = !!this._entity?.attributes.shuffle;
    this._call("shuffle_set", { shuffle: !t });
  }
  /* Seek slider pointer handlers */
  _pctFromX(t, e) {
    const i = e.getBoundingClientRect();
    return i.width <= 0 ? 0 : Math.max(0, Math.min(100, (t - i.left) / i.width * 100));
  }
  _selectPlayer(t) {
    this.entityId = t, this.dispatchEvent(
      new CustomEvent("m3e-player-selected", {
        detail: { entityId: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _selectSource(t) {
    this._call("select_source", { source: t });
  }
  _renderAppBadge(t) {
    return Cr(this.hass, t);
  }
  render() {
    const t = this._entity, e = String(t?.state ?? "off").toLowerCase(), i = e === "playing", s = !!t?.attributes.is_volume_muted, r = t?.attributes.friendly_name || this.entityId || "Media", a = String(t?.attributes.media_title ?? "").trim() || r, o = String(t?.attributes.media_artist ?? "").trim() || String(t?.attributes.media_album_name ?? "").trim() || (i ? "In riproduzione" : e.charAt(0).toUpperCase() + e.slice(1)), n = String(
      t?.attributes.entity_picture_local || t?.attributes.entity_picture || ""
    ).trim(), l = this._duration, d = this._progressPct, c = this._scrubPct !== null ? this._scrubPct / 100 * l : this._currentPosition, h = i && !this._scrubbing && l > 0, u = this._volumePct, m = !!t?.attributes.shuffle, f = String(t?.attributes.repeat ?? "off").toLowerCase(), v = Array.from(
      new Set([this.entityId, ...this.playerIds ?? []].filter(Boolean))
    ), _ = Array.isArray(t?.attributes.source_list) ? Array.from(
      new Set(
        t.attributes.source_list.map((E) => String(E ?? "").trim()).filter(Boolean)
      )
    ) : [], y = String(t?.attributes.source ?? ""), x = !t || e === "unavailable" || e === "unknown", w = Number(t?.attributes.supported_features ?? 0), $ = !x && (w === 0 || (w & Po) !== 0 || typeof t?.attributes.volume_level == "number"), M = _.length > 0 || v.length > 1, S = s ? 0 : u, T = this._palette ? `--mp-accent: ${this._palette.accent}; --mp-on-accent: ${this._palette.onAccent};` : "";
    return p`
      <dialog
        class="media-dialog"
        style=${T}
        @click=${(E) => {
      E.target === this._dialogEl && this.close();
    }}
        @cancel=${(E) => {
      E.preventDefault(), this._castSheetOpen ? this._closeCastSheet() : this.close();
    }}
        @touchmove=${(E) => Bt(E, this._dialogEl)}
      >
        ${this._open ? p`
              <div class="dialog-surface">
                <!-- Header: X Left, Now playing Center, App Badge + More Right -->
                <header class="dialog-header">
                  <button
                    type="button"
                    class="icon-btn"
                    @click=${() => this.close()}
                    aria-label="Chiudi"
                  >
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"
                      />
                    </svg>
                  </button>

                  <span class="dialog-title">${P(this.hass, "now_playing")}</span>

                  <div class="header-right">
                    ${this._renderAppBadge(t)}
                    <button
                      type="button"
                      class="icon-btn"
                      @click=${() => this._openMoreInfo("history")}
                      aria-label=${P(this.hass, "history")}
                      title=${P(this.hass, "history_tooltip")}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18Zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12Z"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="icon-btn"
                      @click=${() => this._openMoreInfo()}
                      aria-label=${P(this.hass, "more_options")}
                      title=${P(this.hass, "ha_details")}
                    >
                      <svg viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"
                        />
                      </svg>
                    </button>
                  </div>
                </header>

                <!-- Centered Squircle Artwork -->
                <div class="artwork-stage">
                  <div class="artwork-frame">
                    ${n ? p`<img class="artwork-img" src=${n} alt="" />` : p`
                          <svg viewBox="0 0 24 24" class="artwork-fallback" aria-hidden="true">
                            <path fill="currentColor" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z" />
                          </svg>
                        `}
                  </div>
                </div>

                <!-- Centered Track Title & Artist -->
                <div class="meta-block">
                  <div class="meta-title">${a}</div>
                  <div class="meta-artist">${o}</div>
                </div>

                <!-- M3 Expressive Wavy Progress Slider + Clocks -->
                <div class="progress-block">
                  <div
                    class="wavy-slider ${h ? "is-wavy" : "is-flat"} ${this._scrubbing ? "is-scrubbing" : ""} ${l > 0 ? "is-seekable" : ""}"
                    role="slider"
                    aria-label="Avanzamento"
                    aria-valuemin="0"
                    aria-valuemax=${l}
                    aria-valuenow=${Math.round(c)}
                    @pointerdown=${this._onSeekDown}
                    @pointermove=${this._onSeekMove}
                    @pointerup=${this._onSeekUp}
                    @pointercancel=${this._onSeekUp}
                  >
                    <div class="wavy-active-wrap" style="width: max(0px, calc(${d}% - 7px));">
                      <div class="wavy-svg-scroller">
                        <svg class="wavy-svg" aria-hidden="true">
                          <defs>
                            <pattern
                              id="m3e-popup-wave"
                              width="28"
                              height="14"
                              patternUnits="userSpaceOnUse"
                            >
                              <path
                                class="wavy-path"
                                d="M 0 7 Q 7 2, 14 7 T 28 7"
                              />
                            </pattern>
                          </defs>
                          <rect width="100%" height="14" fill="url(#m3e-popup-wave)" />
                        </svg>
                      </div>
                      <div class="flat-active-line"></div>
                    </div>
                    <div class="wavy-thumb" style="left: ${d}%;"></div>
                    <div class="wavy-inactive-line" style="left: calc(${d}% + 7px);"></div>
                  </div>

                  <div class="time-row">
                    <span>${Ys(c)}</span>
                    <span>${Ys(l)}</span>
                  </div>
                </div>

                <!-- M3 Expressive 5-Button Transport Cluster (Toggle Squircle Morph + Tonal Skip + Filled Hero Play) -->
                <div class="transport-row">
                  <button
                    type="button"
                    class="ctrl-btn toggle-ctrl ${m ? "is-active" : ""}"
                    aria-label=${P(this.hass, "shuffle")}
                    aria-pressed=${String(m)}
                    title=${m ? "Casuale attivo" : "Attiva casuale"}
                    @click=${() => this._toggleShuffle()}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41ZM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5Zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13Z"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    class="ctrl-btn skip-ctrl is-prev"
                    aria-label=${P(this.hass, "previous")}
                    @click=${() => this._skipTrack("prev")}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="currentColor" d="M6 6h2v12H6V6Zm3.5 6 8.5 6V6l-8.5 6Z" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    class="play-hero ${i ? "is-playing" : "is-paused"}"
                    aria-label=${i ? P(this.hass, "pause") : P(this.hass, "play")}
                    @click=${() => this._call("media_play_pause")}
                  >
                    ${i ? p`
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
                            <rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
                          </svg>
                        ` : p`
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="currentColor"
                              d="M8 5.8v12.4c0 .86.94 1.38 1.66.92l9.7-6.2a1.09 1.09 0 0 0 0-1.84l-9.7-6.2C8.94 4.42 8 4.94 8 5.8Z"
                            />
                          </svg>
                        `}
                  </button>

                  <button
                    type="button"
                    class="ctrl-btn skip-ctrl is-next"
                    aria-label=${P(this.hass, "next")}
                    @click=${() => this._skipTrack("next")}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="currentColor" d="M16 6h2v12h-2V6ZM6 18l8.5-6L6 6v12Z" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    class="ctrl-btn toggle-ctrl ${f !== "off" ? "is-active" : ""}"
                    aria-label=${P(this.hass, "repeat")}
                    aria-pressed=${String(f !== "off")}
                    title=${f === "one" ? "Ripeti brano" : f === "all" ? "Ripeti tutto" : "Ripetizione spenta"}
                    @click=${() => this._cycleRepeat()}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d=${f === "one" ? "M7 7h10v3l4-4-4-4v3H5v6h2V7Zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4Zm-4-2V9h-1l-2 1v1h1.5v4H13Z" : "M7 7h10v3l4-4-4-4v3H5v6h2V7Zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4Z"}
                      />
                    </svg>
                  </button>
                </div>

                <!-- Google Home Native Full-Pill Volume Slider (with Mute button preserved on the left) -->
                ${$ ? p`
                      <div
                        class="gh-vol-pill ${this._volDragging ? "is-dragging" : ""} ${s ? "is-muted" : ""}"
                        role="slider"
                        aria-label="Volume"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-valuenow=${S}
                        @pointerdown=${this._onVolDown}
                        @pointermove=${this._onVolMove}
                        @pointerup=${this._onVolUp}
                        @pointercancel=${this._onVolUp}
                      >
                        <div class="gh-vol-fill" style="width: ${S}%;"></div>
                        <div class="gh-vol-content">
                          <button
                            type="button"
                            class="gh-vol-mute-btn ${s ? "is-muted" : ""}"
                            aria-label=${s ? P(this.hass, "unmute") : P(this.hass, "mute")}
                            @pointerdown=${(E) => E.stopPropagation()}
                            @click=${(E) => {
      E.stopPropagation(), this._call("volume_mute", { is_volume_muted: !s });
    }}
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path
                                fill="currentColor"
                                d=${s || u === 0 ? "M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63Zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z" : u < 50 ? "M5 9v6h4l5 5V4L9 9H5Zm11.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02Z" : "M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02ZM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77Z"}
                              />
                            </svg>
                          </button>
                          <span class="gh-vol-readout">
                            ${s ? P(this.hass, "muted") : `${S}%`}
                          </span>
                        </div>
                      </div>
                    ` : g}

                <!-- Google Home Native Centered Dynamic-Width Source / Output Pill -->
                <div class="cast-pill-wrap">
                  <button
                    type="button"
                    class="cast-pill-btn ${x ? "is-disabled" : ""}"
                    ?disabled=${x}
                    @click=${() => {
      M ? this._openCastSheet() : this._openMoreInfo();
    }}
                  >
                    <svg viewBox="0 0 24 24" class="cast-pill-icon" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M1 18v3h3a3 3 0 0 0-3-3Zm0-4v2a5 5 0 0 1 5 5h2a7 7 0 0 0-7-7Zm0-4v2a9 9 0 0 1 9 9h2A11 11 0 0 0 1 10Zm20-7H3a2 2 0 0 0-2 2v3h2V5h18v14h-7v2h7a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z"
                      />
                    </svg>
                    <span class="cast-pill-label">
                      ${y || r}
                    </span>
                  </button>
                </div>
              </div>

              <!-- Cast / Source Bottom Sheet (direct sibling of .dialog-surface so height is independent of parent popup) -->
              ${this._castSheetOpen ? p`
                      <div
                        class="cast-sheet-backdrop ${this._castSheetClosing ? "is-closing" : ""}"
                        @click=${() => this._closeCastSheet()}
                      >
                        <div
                          class="cast-sheet ${this._castSheetClosing ? "is-closing" : ""}"
                          @click=${(E) => E.stopPropagation()}
                        >
                          <div class="sheet-handle" aria-hidden="true"></div>

                          <div class="cast-sheet-header">
                            <button
                              type="button"
                              class="icon-btn"
                              @click=${() => this._closeCastSheet()}
                              aria-label="Chiudi Cast"
                            >
                              <svg viewBox="0 0 24 24">
                                <path
                                  fill="currentColor"
                                  d="M7.41 8.59a1 1 0 0 1 1.41 0L12 11.77l3.18-3.18a1 1 0 1 1 1.41 1.41l-3.88 3.88a1 1 0 0 1-1.42 0L7.41 10a1 1 0 0 1 0-1.41Z"
                                />
                              </svg>
                            </button>
                            <span class="cast-sheet-title">Cast</span>
                          </div>

                          <div class="cast-sheet-body">
                            <!-- Mini Now Playing Preview -->
                            <div class="cast-now-preview">
                              <div class="cast-mini-art">
                                ${n ? p`<img src=${n} alt="" />` : p`
                                      <svg viewBox="0 0 24 24">
                                        <path
                                          fill="currentColor"
                                          d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z"
                                        />
                                      </svg>
                                    `}
                              </div>
                              <div class="cast-mini-meta">
                                <div class="cast-mini-top">${this._renderAppBadge(t)}</div>
                                <div class="cast-mini-title">${a}</div>
                                <div class="cast-mini-artist">${o}</div>
                              </div>
                            </div>

                            <!-- Output Devices (M3 Expressive Pill = Selected, 20px = Unselected) -->
                            <div class="cast-list" role="radiogroup" aria-label="Dispositivi Cast">
                            ${v.map((E) => {
      const I = this.hass?.states[E], k = E === this.entityId, D = I?.attributes.friendly_name || E, F = String(I?.attributes.source ?? "").trim(), N = F || D, C = typeof I?.attributes.volume_level == "number" ? Math.round(I.attributes.volume_level * 100) : null, O = I?.attributes.device_class === "tv" || E.toLowerCase().includes("tv") || E.toLowerCase().includes("chromecast") || F.toLowerCase().includes("tv") || F.toLowerCase().includes("chromecast");
      return p`
                                <button
                                  type="button"
                                  class="cast-row ${k ? "is-selected" : ""}"
                                  role="radio"
                                  aria-checked=${String(k)}
                                  @click=${() => this._selectPlayer(E)}
                                >
                                  ${k && C !== null ? p`<span class="cast-row-fill" style="width: ${C}%;"></span>` : g}
                                  <span class="cast-row-inner">
                                    <span class="cast-row-left">
                                      <svg viewBox="0 0 24 24" class="cast-dev-icon" aria-hidden="true">
                                        <path
                                          fill="currentColor"
                                          d=${O ? "M21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5v2h8v-2h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm0 14H3V5h18v12Z" : "M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02Z"}
                                        />
                                      </svg>
                                      <span class="cast-row-text">
                                        <span class="cast-row-name">${N}</span>
                                        ${k && C !== null ? p`<span class="cast-row-sub">${C}%</span>` : g}
                                      </span>
                                    </span>
                                    <span class="cast-check ${k ? "checked" : ""}" aria-hidden="true">
                                      ${k ? p`
                                            <svg viewBox="0 0 24 24">
                                              <path
                                                fill="currentColor"
                                                d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2Z"
                                              />
                                            </svg>
                                          ` : g}
                                    </span>
                                  </span>
                                </button>
                              `;
    })}
                          </div>

                          <!-- Sources (Unified M3 Option Selector - Variant A Standard) -->
                          ${_.length > 0 ? p`
                                <div class="cast-section-label">${P(this.hass, "sources")}</div>
                                <m3e-option-selector
                                  variant="standard"
                                  .ariaLabel=${P(this.hass, "sources")}
                                  .caseInsensitive=${!1}
                                  .options=${_.map((E) => ({ value: E, label: E }))}
                                  .selectedValue=${y}
                                  @m3e-select=${(E) => this._selectSource(E.detail.value)}
                                ></m3e-option-selector>
                              ` : g}
                          </div>

                          <!-- Bottom Actions: Stop casting + Done -->
                          <div class="cast-sheet-footer">
                            <button
                              type="button"
                              class="stop-cast-btn"
                              @click=${() => {
      this._call("media_stop"), this._closeCastSheet();
    }}
                            >
                              ${P(this.hass, "stop_casting")}
                            </button>
                            <button
                              type="button"
                              class="done-cast-btn"
                              @click=${() => this._closeCastSheet()}
                            >
                              ${P(this.hass, "done")}
                            </button>
                          </div>
                        </div>
                      </div>
                    ` : g}
            ` : g}
      </dialog>
    `;
  }
};
Y.styles = [
  K,
  B`
      :host {
        display: contents;
        --m3e-spring-bouncy: 520ms linear(
          0, 0.168 7%, 0.618 18%, 0.962 31%, 1.072 43%,
          1.038 56%, 0.992 71%, 1.005 86%, 1
        );
      }

      dialog.media-dialog {
        margin: auto;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        overflow: visible;
        max-width: min(440px, calc(100vw - 24px));
        max-height: calc(100dvh - 24px);
        width: 100%;
        overscroll-behavior: contain;
        touch-action: none;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      dialog.media-dialog::backdrop {
        background: color-mix(in srgb, var(--md-sys-color-scrim, #000000) 58%, transparent);
      }

      .dialog-surface {
        position: relative;
        isolation: isolate;
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior: contain;
        touch-action: pan-y;
        max-height: calc(100dvh - 24px);
        background: var(--md-sys-color-surface, #131316);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        border-radius: 32px;
        clip-path: inset(0 round 32px);
        padding: 18px 20px 24px;
        display: flex;
        flex-direction: column;
        gap: 18px;
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.36);
      }

      @media (max-width: 600px) {
        dialog.media-dialog {
          position: fixed;
          inset: auto 0 0 0;
          margin: auto 0 0 0;
          max-width: 100vw;
          max-height: 100dvh;
          border-radius: 0;
          overflow: visible;
        }

        .dialog-surface {
          border-radius: 28px 28px 0 0;
          clip-path: inset(0 round 28px 28px 0 0);
          max-height: 100dvh;
          box-shadow: none;
          padding: 16px 18px calc(24px + env(safe-area-inset-bottom, 0px));
        }

        dialog.media-dialog.is-fullscreen-sheet .dialog-surface {
          border-radius: 0;
          clip-path: none;
          padding-top: calc(16px + env(safe-area-inset-top, 0px));
        }
      }

      /* Header */
      .dialog-header {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .dialog-title {
        flex: 1 1 auto;
        font-size: 19px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .header-right {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      .icon-btn {
        flex: 0 0 42px;
        width: 42px;
        height: 42px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        padding: 0;
      }

      .icon-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .icon-btn svg {
        width: 22px;
        height: 22px;
      }

      .app-badge {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        overflow: hidden;
      }

      .app-badge .brand-icon-img {
        width: 24px;
        height: 24px;
        object-fit: contain;
        display: block;
        border-radius: 6px;
      }

      .app-badge .brand-fallback-svg {
        width: 16px;
        height: 16px;
      }

      .app-badge svg {
        width: 24px;
        height: 24px;
      }

      .app-badge.is-tonal {
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .app-badge.is-tonal svg {
        width: 16px;
        height: 16px;
      }

      /* Centered Squircle Artwork */
      .artwork-stage {
        display: flex;
        justify-content: center;
        padding: 4px 0;
      }

      .artwork-frame {
        width: clamp(168px, 48vw, 204px);
        height: clamp(168px, 48vw, 204px);
        border-radius: 36px;
        overflow: hidden;
        background: var(--md-sys-color-surface-container-highest, #2a2b34);
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        display: grid;
        place-items: center;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
      }

      .artwork-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .artwork-fallback {
        width: 64px;
        height: 64px;
      }

      /* Meta */
      .meta-block {
        text-align: center;
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 0 8px;
      }

      .meta-title {
        font-size: 24px;
        font-weight: 600;
        line-height: 1.2;
        letter-spacing: -0.02em;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      .meta-artist {
        font-size: 15px;
        font-weight: 400;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      /* Wavy Progress Slider */
      .progress-block {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .wavy-slider {
        position: relative;
        height: 28px;
        display: flex;
        align-items: center;
        touch-action: none;
        user-select: none;
      }

      .wavy-slider.is-seekable {
        cursor: pointer;
      }

      .wavy-active-wrap {
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        height: 14px;
        overflow: hidden;
        pointer-events: none;
      }

      .wavy-svg-scroller {
        position: absolute;
        inset: 0;
        opacity: 0;
        transform: scaleY(0.15);
        transition:
          opacity 220ms ease,
          transform 360ms var(--m3e-spring-spatial-default);
      }

      .wavy-slider.is-wavy .wavy-svg-scroller {
        opacity: 1;
        transform: scaleY(1);
      }

      .wavy-svg {
        width: calc(100% + 28px);
        height: 14px;
        display: block;
        will-change: transform;
        animation: m3e-wave-flow 1.4s linear infinite;
      }

      .wavy-slider.is-flat .wavy-svg {
        animation-play-state: paused;
      }

      .wavy-path {
        fill: none;
        stroke: var(--md-sys-color-primary, #4285f4);
        stroke-width: 3.2;
        stroke-linecap: round;
      }

      @keyframes m3e-wave-flow {
        from {
          transform: translateX(0px);
        }
        to {
          transform: translateX(-28px);
        }
      }

      .flat-active-line {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 4px;
        border-radius: 9999px;
        transform: translateY(-50%);
        background: var(--md-sys-color-primary, #4285f4);
        opacity: 1;
        transition: opacity 200ms ease;
      }

      .wavy-slider.is-wavy .flat-active-line {
        opacity: 0;
      }

      .wavy-thumb {
        position: absolute;
        top: 50%;
        width: 4px;
        height: 18px;
        border-radius: 9999px;
        transform: translate(-50%, -50%);
        background: var(--md-sys-color-primary, #4285f4);
        pointer-events: none;
        transition: height var(--m3e-spring-spatial-fast);
      }

      .wavy-slider.is-scrubbing .wavy-thumb {
        height: 24px;
      }

      .wavy-inactive-line {
        position: absolute;
        right: 0;
        top: 50%;
        height: 4px;
        border-radius: 9999px;
        transform: translateY(-50%);
        background: var(--md-sys-color-surface-container-highest, rgba(128, 128, 128, 0.28));
        pointer-events: none;
      }

      .time-row {
        display: flex;
        justify-content: space-between;
        font-size: 12.5px;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      /* 5-Button Transport Row */
      .transport-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 6px;
      }

      /* =====================================================================
         M3 EXPRESSIVE TRANSPORT ROW (Toggle Squircle + Tonal Skip + Filled Hero)
         ===================================================================== */
      .ctrl-btn {
        position: relative;
        overflow: hidden;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 22px;
        background: var(--md-sys-color-surface-container-high, #24252d);
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        display: grid;
        place-items: center;
        cursor: pointer;
        padding: 0;
        transition:
          border-radius var(--m3e-spring-bouncy),
          transform var(--m3e-spring-spatial-fast),
          color var(--m3e-spring-effects-fast),
          background-color var(--m3e-spring-effects-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .ctrl-btn::before {
        content: '';
        position: absolute;
        inset: 0;
        background: currentColor;
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .ctrl-btn:hover::before {
        opacity: 0.08;
      }

      .ctrl-btn:active::before {
        opacity: 0.12;
      }

      .ctrl-btn svg {
        position: relative;
        z-index: 1;
        width: 22px;
        height: 22px;
      }

      /* Toggle Icon Buttons (Shuffle & Repeat): Round (off) -> Squircle 12px + Tonal Fill (on) */
      .ctrl-btn.toggle-ctrl.is-active {
        border-radius: 12px;
        background: var(--md-sys-color-tertiary-container, #573e5c);
        color: var(--md-sys-color-on-tertiary-container, #fad8fd);
      }

      .ctrl-btn.toggle-ctrl:active {
        border-radius: 10px;
        transform: scale(0.9);
      }

      /* Tonal Medium-Emphasis Skip Buttons (Previous / Next) */
      .ctrl-btn.skip-ctrl {
        width: 52px;
        height: 52px;
        border-radius: 26px;
        background: var(--md-sys-color-secondary-container, #3b4858);
        color: var(--md-sys-color-on-secondary-container, #d7e3f7);
      }

      .ctrl-btn.skip-ctrl svg {
        width: 24px;
        height: 24px;
      }

      .ctrl-btn.is-prev:active {
        border-radius: 14px;
        transform: translateX(-4px) scale(0.92);
      }

      .ctrl-btn.is-next:active {
        border-radius: 14px;
        transform: translateX(4px) scale(0.92);
      }

      /* High-Emphasis Filled Hero Play/Pause (Circle when paused -> Squircle when playing) */
      .play-hero {
        position: relative;
        overflow: hidden;
        width: 72px;
        height: 72px;
        border: 0;
        border-radius: 36px;
        background: var(--mp-accent, var(--md-sys-color-primary, #a8c7fa));
        color: var(--mp-on-accent, var(--md-sys-color-on-primary, #062e6f));
        display: grid;
        place-items: center;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          border-radius var(--m3e-spring-bouncy),
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default);
      }

      .play-hero.is-playing {
        border-radius: 22px;
      }

      .play-hero:active {
        border-radius: 16px;
        transform: scale(0.93);
      }

      .play-hero svg {
        width: 30px;
        height: 30px;
      }

      /* =====================================================================
         GOOGLE HOME NATIVE FULL-PILL VOLUME SLIDER (Mute preserved on left)
         ===================================================================== */
      .gh-vol-pill {
        position: relative;
        width: 100%;
        height: 60px;
        border-radius: 9999px;
        overflow: hidden;
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary-container, #284777) 42%,
          var(--md-sys-color-surface-container-high, #24252d)
        );
        color: var(--md-sys-color-on-primary-container, #d6e3ff);
        cursor: ew-resize;
        touch-action: pan-y;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
      }

      .gh-vol-pill.is-muted {
        background: var(--md-sys-color-surface-container-high, #24252d);
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .gh-vol-fill {
        position: absolute;
        inset-block: 0;
        left: 0;
        border-radius: 0;
        background: var(--md-sys-color-primary-container, #284777);
        pointer-events: none;
        transition: width 140ms cubic-bezier(0.2, 0, 0, 1);
      }

      .gh-vol-pill.is-dragging .gh-vol-fill {
        transition: none;
      }

      .gh-vol-content {
        position: relative;
        z-index: 1;
        height: 100%;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 18px 0 8px;
        pointer-events: none;
      }

      .gh-vol-mute-btn {
        pointer-events: auto;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: inherit;
        display: grid;
        place-items: center;
        cursor: pointer;
        padding: 0;
        flex-shrink: 0;
        transition:
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .gh-vol-mute-btn:hover {
        background: color-mix(in srgb, currentColor 12%, transparent);
      }

      .gh-vol-mute-btn:active {
        transform: scale(0.9);
      }

      .gh-vol-mute-btn.is-muted {
        color: var(--md-sys-color-error, #ffb4ab);
      }

      .gh-vol-mute-btn svg {
        width: 22px;
        height: 22px;
      }

      .gh-vol-readout {
        font-size: 15px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        color: inherit;
      }

      /* =====================================================================
         GOOGLE HOME NATIVE CENTERED DYNAMIC-WIDTH SOURCE / OUTPUT PILL
         ===================================================================== */
      .cast-pill-wrap {
        display: flex;
        justify-content: center;
        width: 100%;
      }

      .cast-pill-btn {
        width: fit-content;
        max-width: 100%;
        height: 52px;
        padding: 0 22px;
        border: 0;
        border-radius: 9999px;
        background: var(--md-sys-color-surface-container-high, #24252d);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          background-color var(--m3e-spring-effects-fast),
          border-radius var(--m3e-spring-spatial-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .cast-pill-btn:hover:not(:disabled) {
        background: color-mix(in srgb, currentColor 8%, var(--md-sys-color-surface-container-high, #24252d));
      }

      .cast-pill-btn:active:not(:disabled) {
        border-radius: 16px;
        transform: scale(0.97);
      }

      .cast-pill-btn.is-disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .cast-pill-icon {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .cast-pill-label {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* =====================================================================
         INLINE CAST / OUTPUT BOTTOM SHEET (Screen 2)
         ===================================================================== */
      .cast-sheet-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.48);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        z-index: 20;
        animation: m3e-fade-in 180ms cubic-bezier(0.2, 0, 0, 1);
      }

      .cast-sheet-backdrop.is-closing {
        pointer-events: none;
        animation: m3e-fade-out 280ms cubic-bezier(0.2, 0, 0, 1) forwards;
      }

      .cast-sheet {
        width: 100%;
        max-width: 460px;
        max-height: 85dvh;
        overflow: hidden;
        isolation: isolate;
        background: var(--md-sys-color-surface-container-low, #1b1c22);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        border-radius: 28px 28px 0 0;
        clip-path: inset(0 round 28px 28px 0 0);
        padding: 12px 18px calc(22px + env(safe-area-inset-bottom, 0px));
        display: flex;
        flex-direction: column;
        gap: 12px;
        touch-action: pan-y;
        animation: m3e-sheet-up 260ms cubic-bezier(0.05, 0.7, 0.1, 1);
      }

      @media (max-width: 600px) {
        .cast-sheet {
          max-width: 100%;
        }
      }

      .cast-sheet.is-closing {
        animation: m3e-sheet-down 320ms cubic-bezier(0.2, 0, 0, 1) forwards;
      }

      .sheet-handle {
        flex: 0 0 auto;
        width: 36px;
        height: 4px;
        border-radius: 9999px;
        background: var(--md-sys-color-outline-variant, #44464f);
        align-self: center;
      }

      .cast-sheet-header {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .cast-sheet-body {
        flex: 1 1 auto;
        min-height: 0;
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-y;
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding-bottom: 4px;
      }

      .cast-sheet-body m3e-option-selector {
        max-height: none;
        overflow: visible;
      }

      @keyframes m3e-fade-out {
        from {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }

      @keyframes m3e-sheet-down {
        from {
          transform: translate3d(0, 0, 0);
          opacity: 1;
        }
        to {
          transform: translate3d(0, 100%, 0);
          opacity: 0;
        }
      }

      .cast-sheet-title {
        font-size: 20px;
        font-weight: 500;
      }

      .cast-now-preview {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .cast-mini-art {
        width: 56px;
        height: 56px;
        border-radius: 16px;
        overflow: hidden;
        flex-shrink: 0;
        background: var(--md-sys-color-surface-container-highest, #2d2e38);
        display: grid;
        place-items: center;
      }

      .cast-mini-art img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .cast-mini-art svg {
        width: 24px;
        height: 24px;
      }

      .cast-mini-meta {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .cast-mini-top .app-badge {
        width: 18px;
        height: 18px;
      }

      .cast-mini-top .app-badge .brand-icon-img,
      .cast-mini-top .app-badge svg {
        width: 18px;
        height: 18px;
      }

      .cast-mini-title {
        font-size: 15.5px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .cast-mini-artist {
        font-size: 13.5px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .cast-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .cast-row {
        position: relative;
        width: 100%;
        min-height: 66px;
        padding: 0;
        border: 0;
        border-radius: 20px;
        overflow: hidden;
        background: var(--md-sys-color-surface-container-high, #25262e);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        cursor: pointer;
        text-align: left;
        transition:
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .cast-row.is-selected {
        border-radius: 9999px;
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .cast-row:active {
        transform: scale(0.98);
      }

      .cast-row-fill {
        position: absolute;
        inset-block: 0;
        left: 0;
        background: color-mix(in srgb, currentColor 12%, transparent);
        pointer-events: none;
      }

      .cast-row-inner {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 14px 18px;
      }

      .cast-row-left {
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 0;
      }

      .cast-dev-icon {
        width: 22px;
        height: 22px;
        flex-shrink: 0;
      }

      .cast-row-text {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }

      .cast-row-name {
        font-size: 15px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .cast-row.is-selected .cast-row-name {
        font-weight: 600;
      }

      .cast-row-sub {
        font-size: 13px;
        opacity: 0.8;
        font-variant-numeric: tabular-nums;
      }

      .cast-check {
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 2px solid var(--md-sys-color-on-surface-variant, #8e9099);
        display: grid;
        place-items: center;
      }

      .cast-check.checked {
        border-color: transparent;
        background: var(--md-sys-color-on-primary-container, #1b1b1f);
        color: var(--md-sys-color-primary-container, #dce2ff);
      }

      .cast-check svg {
        width: 15px;
        height: 15px;
      }

      .cast-section-label {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .source-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .source-chip {
        height: 38px;
        padding: 0 14px;
        border-radius: 12px;
        border: 1px solid var(--md-sys-color-outline-variant, #44464f);
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        font-size: 13.5px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        transition:
          border-radius var(--m3e-spring-bouncy),
          background-color 180ms cubic-bezier(0.2, 0, 0, 1),
          border-color 180ms cubic-bezier(0.2, 0, 0, 1),
          transform var(--m3e-spring-spatial-fast);
      }

      .source-chip.is-selected {
        border-radius: 9999px;
        border-color: transparent;
        background: var(--md-sys-color-secondary-container, #364067);
        color: var(--md-sys-color-on-secondary-container, #dce2ff);
      }

      .source-chip:active {
        transform: scale(0.95);
      }

      .chip-check {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }

      .cast-sheet-footer {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 6px;
      }

      .stop-cast-btn {
        border: 0;
        background: transparent;
        color: var(--md-sys-color-primary, #8ab4f8);
        font: inherit;
        font-size: 14.5px;
        font-weight: 600;
        padding: 10px 14px;
        border-radius: 9999px;
        cursor: pointer;
      }

      .stop-cast-btn:hover {
        background: color-mix(in srgb, currentColor 10%, transparent);
      }

      .done-cast-btn {
        border: 0;
        background: var(--md-sys-color-primary, #4285f4);
        color: var(--md-sys-color-on-primary, #ffffff);
        font: inherit;
        font-size: 14.5px;
        font-weight: 600;
        padding: 11px 26px;
        border-radius: 9999px;
        cursor: pointer;
        transition: transform var(--m3e-spring-spatial-fast);
      }

      .done-cast-btn:active {
        transform: scale(0.95);
      }
    `
];
Q([
  A({ attribute: !1 })
], Y.prototype, "hass", 2);
Q([
  A({ type: String })
], Y.prototype, "entityId", 2);
Q([
  A({ attribute: !1 })
], Y.prototype, "playerIds", 2);
Q([
  b()
], Y.prototype, "_open", 2);
Q([
  b()
], Y.prototype, "_castSheetOpen", 2);
Q([
  b()
], Y.prototype, "_castSheetClosing", 2);
Q([
  b()
], Y.prototype, "_nowTick", 2);
Q([
  b()
], Y.prototype, "_scrubbing", 2);
Q([
  b()
], Y.prototype, "_scrubPct", 2);
Q([
  b()
], Y.prototype, "_volDragging", 2);
Q([
  b()
], Y.prototype, "_volPct", 2);
Q([
  b()
], Y.prototype, "_palette", 2);
Q([
  z("dialog.media-dialog")
], Y.prototype, "_dialogEl", 2);
Q([
  z(".dialog-surface")
], Y.prototype, "_dialogSurfaceEl", 2);
Q([
  z(".artwork-frame")
], Y.prototype, "_artworkFrameEl", 2);
Q([
  z(".meta-block")
], Y.prototype, "_metaBlockEl", 2);
Y = Q([
  U("m3e-media-popup")
], Y);
var To = Object.defineProperty, Ao = Object.getOwnPropertyDescriptor, xt = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ao(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && To(e, i, r), r;
};
const Oo = 2048;
let dt = class extends H {
  constructor() {
    super(...arguments), this._marqueeActive = !1, this._marqueeDuration = 12, this._pressed = !1, this._prevStates = {};
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-media-bar-card: devi specificare un’entità media_player.*");
    this._config = {
      ...t,
      show_cast: t.show_cast !== !1,
      hide_when_inactive: !!t.hide_when_inactive,
      tap_action: t.tap_action ?? "popup"
    };
  }
  getCardSize() {
    return 2;
  }
  getGridOptions() {
    return {
      rows: "auto",
      min_rows: 1,
      columns: 12,
      min_columns: 6
    };
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-media-bar-card",
      entity: Object.keys(t?.states ?? {}).find((i) => i.startsWith("media_player.")) ?? "media_player.salotto_speaker",
      show_cast: !0,
      hide_when_inactive: !1,
      tap_action: "popup"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "media_player" } }
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:text-short",
          title: "Content",
          schema: [
            { name: "name", selector: { text: {} } },
            {
              name: "entities",
              selector: { entity: { domain: "media_player", multiple: !0 } }
            },
            {
              type: "grid",
              name: "",
              schema: [
                { name: "show_cast", selector: { boolean: {} } },
                { name: "hide_when_inactive", selector: { boolean: {} } }
              ]
            }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:gesture-tap",
          title: "Interactions",
          schema: [
            {
              name: "tap_action",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "popup", label: "Apri popup Now Playing M3E" },
                    { value: "more-info", label: "Apri dettagli nativi HA (More-info)" },
                    { value: "none", label: "Nessuna azione" }
                  ]
                }
              }
            }
          ]
        }
      ],
      computeLabel: (t) => ({
        entity: "Media player principale",
        entities: "Media player aggiuntivi (switch automatico su quello in riproduzione)",
        name: "Nome personalizzato (opzionale)",
        show_cast: "Mostra pulsante Cast / Sorgenti",
        hide_when_inactive: "Nascondi barra quando spento / inattivo",
        tap_action: "Azione al tap sulla barra"
      })[t.name] ?? t.name
    };
  }
  get _allEntityIds() {
    if (!this._config) return [];
    const t = [this._config.entity, ...this._config.entities ?? []].filter(Boolean);
    return Array.from(new Set(t));
  }
  shouldUpdate(t) {
    if (!this._config) return !1;
    if (t.has("_config") || t.has("_selectedEntityId") || t.has("_marqueeActive") || t.has("_marqueeDuration") || t.has("_pressed"))
      return !0;
    if (t.has("hass") && this.hass) {
      let e = !1;
      for (const s of this._allEntityIds) {
        const r = this.hass.states[s];
        r !== this._prevStates[s] && (this._prevStates[s] = r, e = !0);
      }
      return t.get("hass")?.themes?.darkMode !== this.hass.themes?.darkMode && (e = !0), e;
    }
    return !1;
  }
  connectedCallback() {
    super.connectedCallback(), typeof ResizeObserver < "u" && (this._resizeObserver = new ResizeObserver(() => this._measureMarquee()));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resizeObserver?.disconnect(), this._popupEl?.forceClose();
  }
  updated() {
    this._marqueeViewport && this._resizeObserver && (this._resizeObserver.disconnect(), this._resizeObserver.observe(this._marqueeViewport)), this._measureMarquee();
  }
  get _activeEntity() {
    if (!this.hass || !this._config) return;
    const t = this._allEntityIds;
    if (this._selectedEntityId && t.includes(this._selectedEntityId)) {
      const e = this.hass.states[this._selectedEntityId];
      if (e) return e;
    }
    for (const e of t)
      if (this.hass.states[e]?.state === "playing") return this.hass.states[e];
    for (const e of t)
      if (this.hass.states[e]?.state === "paused") return this.hass.states[e];
    return this.hass.states[this._config.entity];
  }
  _getMetadataText(t) {
    if (!t) return "Offline";
    const e = String(t.state ?? "").toLowerCase();
    if (e === "unavailable" || e === "unknown") return "Offline";
    if (e === "off") return "Off";
    if (e === "idle" || e === "standby") return "Idle";
    const i = String(t.attributes.media_title ?? "").trim(), s = String(t.attributes.media_artist ?? "").trim(), r = String(t.attributes.media_album_name ?? "").trim(), a = String(t.attributes.app_name ?? "").trim();
    return i && s ? `${i} · ${s}` : i && r ? `${i} · ${r}` : i || s || a || (e === "paused" ? "Paused" : e === "playing" ? "Playing" : e);
  }
  _measureMarquee() {
    const t = this._marqueeViewport, e = this._marqueeMeasure;
    if (!t || !e) {
      this._marqueeActive && (this._marqueeActive = !1);
      return;
    }
    const i = this._activeEntity, s = String(i?.state ?? "").toLowerCase();
    if (!(s === "playing" || s === "paused" || s === "buffering")) {
      this._marqueeActive && (this._marqueeActive = !1);
      return;
    }
    const a = e.scrollWidth, o = t.clientWidth, n = o > 0 && a > o + 4;
    if (n !== this._marqueeActive && (this._marqueeActive = n), n) {
      const l = Math.max(9, Math.round((a + 48) / 36));
      l !== this._marqueeDuration && (this._marqueeDuration = l);
    }
  }
  _togglePlayPause(t) {
    t.stopPropagation();
    const e = this._activeEntity;
    if (!this.hass || !e) return;
    const i = e.state;
    i === "unavailable" || i === "unknown" || this.hass.callService("media_player", "media_play_pause", {
      entity_id: e.entity_id
    });
  }
  _onBarClick() {
    const t = this._activeEntity;
    if (!(!t || this._config?.tap_action === "none")) {
      if (this._config?.tap_action === "more-info") {
        this.dispatchEvent(
          new CustomEvent("hass-more-info", {
            detail: { entityId: t.entity_id },
            bubbles: !0,
            composed: !0
          })
        );
        return;
      }
      this._popupEl?.open(this._barEl?.getBoundingClientRect(), !1);
    }
  }
  _openCastDialog(t) {
    t.stopPropagation(), this._popupEl?.open(this._barEl?.getBoundingClientRect(), !0);
  }
  render() {
    if (!this._config) return g;
    const t = this._activeEntity, e = String(t?.state ?? "unavailable").toLowerCase(), i = !t || e === "unavailable" || e === "unknown", s = e === "playing", r = i || e === "off" || e === "idle" || e === "standby";
    if (this._config.hide_when_inactive && r)
      return g;
    const a = this._config.name?.trim() || t?.attributes.friendly_name || this._config.entity, o = this._getMetadataText(t), n = r ? "" : String(t?.attributes.entity_picture_local || t?.attributes.entity_picture || "").trim(), l = Array.isArray(t?.attributes.source_list) ? Array.from(
      new Set(
        t.attributes.source_list.map((m) => String(m ?? "").trim()).filter(Boolean)
      )
    ) : [], c = (Number(t?.attributes.supported_features ?? 0) & Oo) !== 0 || l.length > 0, h = this._allEntityIds.length > 1, u = this._config.show_cast !== !1 && !i && (c || h);
    return p`
      <ha-card
        class="media-bar is-wide-card ${s ? "is-playing" : ""} ${this._pressed ? "is-pressed" : ""} ${i ? "is-unavailable" : ""}"
        role="button"
        tabindex="0"
        aria-label="${a}, ${o}"
        @pointerdown=${(m) => {
      i || m.pointerType === "mouse" && m.button !== 0 || m.target?.closest("button") || (this._pressed = !0);
    }}
        @pointerup=${() => this._pressed = !1}
        @pointerleave=${() => this._pressed = !1}
        @pointercancel=${() => this._pressed = !1}
        @click=${() => this._onBarClick()}
        @keydown=${(m) => {
      (m.key === "Enter" || m.key === " ") && (m.preventDefault(), this._onBarClick());
    }}
      >
        <div class="state-layer" aria-hidden="true"></div>

        <div class="bar-inner">
          <!-- Left Slot: Squircle Artwork or Tonal Media Icon -->
          <div class="artwork-box" aria-hidden="true">
            ${n ? p`<img class="artwork-img" src=${n} alt="" loading="lazy" />` : p`
                  <svg viewBox="0 0 24 24" class="artwork-fallback">
                    <path
                      fill="currentColor"
                      d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z"
                    />
                  </svg>
                `}
          </div>

          <!-- Center Slot: Player Name + Auto-Marquee Metadata -->
          <div class="text-col">
            <span class="player-title">${a}</span>
            <div class="marquee-viewport ${this._marqueeActive ? "is-scrolling" : ""}">
              <span class="marquee-measure" aria-hidden="true">${o}</span>
              ${this._marqueeActive ? p`
                    <div
                      class="marquee-track"
                      style="--marquee-dur: ${this._marqueeDuration}s;"
                    >
                      <span class="marquee-copy">${o}</span>
                      <span class="marquee-copy" aria-hidden="true">${o}</span>
                    </div>
                  ` : p`<span class="meta-static">${o}</span>`}
            </div>
          </div>

          <!-- Right Slot: Cast / Output + Squircle Play/Pause (or Offline Badge) -->
          <div class="actions-col">
            ${i ? p`
                  <span class="offline-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M4.47 21h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18c-.77 1.33.19 3 1.73 3ZM12 14a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1Zm1 4h-2v-2h2v2Z"
                      />
                    </svg>
                  </span>
                ` : p`
                  ${u ? p`
                        <button
                          type="button"
                          class="cast-btn"
                          aria-label="Sorgente o dispositivo"
                          title="Sorgente / Output"
                          @click=${(m) => this._openCastDialog(m)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="currentColor"
                              d="M1 18v3h3a3 3 0 0 0-3-3Zm0-4v2a5 5 0 0 1 5 5h2a7 7 0 0 0-7-7Zm0-4v2a9 9 0 0 1 9 9h2A11 11 0 0 0 1 10Zm20-7H3a2 2 0 0 0-2 2v3h2V5h18v14h-7v2h7a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z"
                            />
                          </svg>
                        </button>
                      ` : g}

                  <button
                    type="button"
                    class="play-btn ${s ? "is-playing" : ""}"
                    aria-label=${s ? "Pausa" : "Riproduci"}
                    @click=${(m) => this._togglePlayPause(m)}
                  >
                    ${s ? p`
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
                            <rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
                          </svg>
                        ` : p`
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="currentColor"
                              d="M8 5.8v12.4c0 .86.94 1.38 1.66.92l9.7-6.2a1.09 1.09 0 0 0 0-1.84l-9.7-6.2C8.94 4.42 8 4.94 8 5.8Z"
                            />
                          </svg>
                        `}
                  </button>
                `}
          </div>
        </div>
      </ha-card>

      <!-- Shared Material 3 Expressive Now Playing & Cast Popup -->
      <m3e-media-popup
        .hass=${this.hass}
        .entityId=${t?.entity_id ?? this._config.entity}
        .playerIds=${this._allEntityIds}
        @m3e-player-selected=${(m) => {
      this._selectedEntityId = m.detail.entityId;
    }}
      ></m3e-media-popup>
    `;
  }
};
dt.styles = [
  K,
  B`
      :host {
        display: block;
        width: 100%;
        --m3e-spring-bouncy: 480ms linear(
          0, 0.168 7%, 0.618 18%, 0.962 31%, 1.072 43%,
          1.038 56%, 0.992 71%, 1.005 86%, 1
        );
      }

      /* =====================================================================
         1. FOOTER MEDIA BAR (Google Home Pill Bar)
         ===================================================================== */
      .media-bar {
        border-radius: 28px;
        --ha-card-border-radius: 28px;
        background: var(
          --ha-card-background,
          var(--md-sys-color-surface-container, #ececef)
        );
        box-shadow: var(--ha-card-box-shadow, var(--md-sys-elevation-level1, 0 1px 3px rgba(0, 0, 0, 0.08)));
        cursor: pointer;
        outline: none;
        transition:
          background-color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .media-bar:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 2px;
      }

      .state-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: currentColor;
        opacity: 0;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .media-bar:hover .state-layer {
        opacity: 0.04;
      }

      .media-bar.is-pressed .state-layer {
        opacity: 0.08;
      }

      .bar-inner {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 10px 12px;
      }

      /* Left Slot: Squircle Artwork */
      .artwork-box {
        flex: 0 0 52px;
        width: 52px;
        height: 52px;
        border-radius: 15px;
        overflow: hidden;
        background: var(--md-sys-color-surface-container-highest, rgba(128, 128, 128, 0.18));
        color: var(--md-sys-color-on-surface-variant, #444746);
        display: grid;
        place-items: center;
      }

      .artwork-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        animation: m3e-fade-in 240ms cubic-bezier(0.2, 0, 0, 1);
      }

      .artwork-fallback {
        width: 24px;
        height: 24px;
      }

      /* Center Slot: Title + Auto-Marquee Metadata */
      .text-col {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 2px;
      }

      .player-title {
        font-size: 15.5px;
        font-weight: 600;
        line-height: 20px;
        color: var(--md-sys-color-on-surface, var(--primary-text-color));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .marquee-viewport {
        position: relative;
        overflow: hidden;
        height: 20px;
        line-height: 20px;
        font-size: 14px;
        font-weight: 400;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      }

      .marquee-viewport.is-scrolling {
        -webkit-mask-image: linear-gradient(
          90deg,
          transparent 0%,
          #000 8%,
          #000 92%,
          transparent 100%
        );
        mask-image: linear-gradient(
          90deg,
          transparent 0%,
          #000 8%,
          #000 92%,
          transparent 100%
        );
      }

      .marquee-measure {
        position: absolute;
        visibility: hidden;
        white-space: nowrap;
        pointer-events: none;
      }

      .meta-static {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .marquee-track {
        display: inline-flex;
        align-items: center;
        white-space: nowrap;
        will-change: transform;
        animation: m3e-marquee var(--marquee-dur, 12s) linear infinite;
      }

      .marquee-copy {
        padding-right: 48px;
      }

      @keyframes m3e-marquee {
        0%,
        12% {
          transform: translateX(0%);
        }
        100% {
          transform: translateX(-50%);
        }
      }

      /* Right Slot: Cast + Squircle Play/Pause */
      .actions-col {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .cast-btn {
        width: 42px;
        height: 42px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--md-sys-color-on-surface-variant, #444746);
        display: grid;
        place-items: center;
        cursor: pointer;
        padding: 0;
        transition:
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .cast-btn:hover {
        background: color-mix(in srgb, currentColor 10%, transparent);
      }

      .cast-btn:active {
        transform: scale(0.92);
      }

      .cast-btn svg {
        width: 23px;
        height: 23px;
      }

      .play-btn {
        width: 52px;
        height: 52px;
        border: 0;
        border-radius: 17px;
        background: var(--md-sys-color-secondary-container, var(--md-sys-color-surface-container-highest, #ffffff));
        color: var(--md-sys-color-on-secondary-container, var(--md-sys-color-on-surface, #1b1b1f));
        display: grid;
        place-items: center;
        cursor: pointer;
        padding: 0;
        transition:
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .play-btn:not(.is-playing) {
        border-radius: 50%;
      }

      .play-btn:hover:not(:disabled) {
        background: var(--md-sys-color-secondary-container, var(--md-sys-color-surface-container-lowest, #ffffff));
        color: var(--md-sys-color-on-secondary-container, var(--md-sys-color-on-surface, #1b1b1f));
      }

      .play-btn:active:not(:disabled) {
        transform: scale(0.93);
      }

      .play-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .play-btn svg {
        width: 24px;
        height: 24px;
        transition: transform 160ms cubic-bezier(0.2, 0, 0, 1);
      }

      /* =====================================================================
         2. CAST / SOURCE SELECTOR DIALOG (Consistent M3 Expressive Radio List)
         ===================================================================== */
      dialog.cast-dialog {
        margin: auto;
        padding: 0;
        border: 0;
        background: transparent;
        max-width: min(410px, calc(100vw - 24px));
        max-height: calc(100dvh - 24px);
        width: 100%;
        overscroll-behavior: contain;
        touch-action: none;
        color: var(--md-sys-color-on-surface, #1b1b1f);
      }

      dialog.cast-dialog::backdrop {
        background: color-mix(in srgb, var(--md-sys-color-scrim, #000000) 54%, transparent);
      }

      .dialog-surface {
        background: var(--md-sys-color-surface, #131316);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        border-radius: 32px;
        padding: 18px 20px 24px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        max-height: calc(100dvh - 24px);
        overflow-y: auto;
        overscroll-behavior: contain;
        touch-action: pan-y;
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.32);
      }

      @media (max-width: 600px) {
        dialog.cast-dialog {
          margin: auto 0 0 0;
          max-width: 100vw;
          max-height: 88dvh;
        }

        .dialog-surface {
          border-radius: 28px 28px 0 0;
          padding: 16px 16px calc(24px + env(safe-area-inset-bottom, 0px));
        }
      }

      .dialog-header {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .dialog-title {
        font-size: 18px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .icon-btn {
        flex: 0 0 40px;
        width: 40px;
        height: 40px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
      }

      .icon-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .icon-btn svg {
        width: 22px;
        height: 22px;
      }

      .picker-section-label {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        padding: 4px 4px 0;
      }

      .picker-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .picker-row {
        width: 100%;
        min-height: 60px;
        padding: 12px 18px;
        border: 0;
        border-radius: 20px;
        background: var(--md-sys-color-surface-container-high, #24252d);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        text-align: left;
        transition:
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .picker-row.is-selected {
        border-radius: 9999px;
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .picker-row:active {
        transform: scale(0.98);
      }

      .picker-row-text {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }

      .picker-row-title {
        font-size: 15px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .picker-row.is-selected .picker-row-title {
        font-weight: 600;
      }

      .picker-row-sub {
        font-size: 12.5px;
        opacity: 0.78;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .m3-radio {
        flex: 0 0 22px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        border: 2px solid var(--md-sys-color-on-surface-variant, #8e9099);
        display: grid;
        place-items: center;
      }

      .m3-radio.checked {
        border-color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .m3-radio-dot {
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: var(--md-sys-color-on-primary-container, #dce2ff);
        transform: scale(0);
        transition: transform var(--m3e-spring-spatial-fast);
      }

      .m3-radio.checked .m3-radio-dot {
        transform: scale(1);
      }
    `
];
xt([
  A({ attribute: !1 })
], dt.prototype, "hass", 2);
xt([
  b()
], dt.prototype, "_config", 2);
xt([
  b()
], dt.prototype, "_selectedEntityId", 2);
xt([
  b()
], dt.prototype, "_marqueeActive", 2);
xt([
  b()
], dt.prototype, "_marqueeDuration", 2);
xt([
  b()
], dt.prototype, "_pressed", 2);
xt([
  z(".media-bar")
], dt.prototype, "_barEl", 2);
xt([
  z(".marquee-viewport")
], dt.prototype, "_marqueeViewport", 2);
xt([
  z(".marquee-measure")
], dt.prototype, "_marqueeMeasure", 2);
xt([
  z("m3e-media-popup")
], dt.prototype, "_popupEl", 2);
dt = xt([
  U("m3e-media-bar-card")
], dt);
var Io = Object.defineProperty, Do = Object.getOwnPropertyDescriptor, _t = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Do(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Io(e, i, r), r;
};
const Lo = 2, No = 16, zo = 32;
function Ks(t) {
  if (!Number.isFinite(t) || t < 0) return "0:00";
  const e = Math.floor(t), i = Math.floor(e / 3600), s = Math.floor(e % 3600 / 60), r = e % 60, a = r < 10 ? `0${r}` : String(r);
  if (i > 0) {
    const o = s < 10 ? `0${s}` : String(s);
    return `${i}:${o}:${a}`;
  }
  return `${s}:${a}`;
}
let ot = class extends H {
  constructor() {
    super(...arguments), this._palette = null, this._nowTick = Date.now(), this._scrubbing = !1, this._scrubPct = null, this._pressed = !1, this._lastArtworkUrl = "", this._tickTimer = null, this._onSliderPointerDown = (t) => {
      if (t.stopPropagation(), this._duration <= 0 || t.pointerType === "mouse" && t.button !== 0) return;
      t.preventDefault();
      const e = t.currentTarget;
      e.setPointerCapture(t.pointerId), this._scrubbing = !0, this._scrubPct = this._pointerToPct(t.clientX, e);
    }, this._onSliderPointerMove = (t) => {
      this._scrubbing && (t.stopPropagation(), t.preventDefault(), this._scrubPct = this._pointerToPct(t.clientX, t.currentTarget));
    }, this._onSliderPointerUp = (t) => {
      if (!this._scrubbing) return;
      t.stopPropagation();
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId);
      const i = this._scrubPct;
      if (this._scrubbing = !1, this._scrubPct = null, i !== null && this._duration > 0) {
        const s = Math.round(i / 100 * this._duration);
        this._callService("media_seek", { seek_position: s });
      }
    };
  }
  set config(t) {
    !t || !t.entity || this._config && this._config.entity === t.entity && this._config.name === t.name && this._config.dynamic_color === (t.dynamic_color !== !1) && this._config.show_device_chip === (t.show_device_chip !== !1) && this._config.tap_action === (t.tap_action ?? "popup") || this.setConfig(t);
  }
  get config() {
    return this._config;
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-media-player-card: devi specificare un’entità media_player.*");
    this._config = {
      ...t,
      dynamic_color: t.dynamic_color !== !1,
      show_device_chip: t.show_device_chip !== !1,
      tap_action: t.tap_action ?? "popup"
    };
  }
  getCardSize() {
    return 4;
  }
  getGridOptions() {
    return {
      rows: "auto",
      min_rows: 3,
      columns: 12,
      min_columns: 6
    };
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-media-player-card",
      entity: Object.keys(t?.states ?? {}).find((i) => i.startsWith("media_player.")) ?? "media_player.salotto_speaker",
      dynamic_color: !0,
      show_device_chip: !0,
      tap_action: "popup"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "media_player" } }
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:text-short",
          title: "Content",
          schema: [
            { name: "name", selector: { text: {} } },
            {
              name: "entities",
              selector: { entity: { domain: "media_player", multiple: !0 } }
            },
            {
              type: "grid",
              name: "",
              schema: [
                { name: "dynamic_color", selector: { boolean: {} } },
                { name: "show_device_chip", selector: { boolean: {} } }
              ]
            }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:gesture-tap",
          title: "Interactions",
          schema: [
            {
              name: "tap_action",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "popup", label: "Apri popup Now Playing M3E" },
                    { value: "more-info", label: "Apri dettagli nativi HA (More-info)" },
                    { value: "none", label: "Nessuna azione" }
                  ]
                }
              }
            }
          ]
        }
      ],
      computeLabel: (t) => ({
        entity: "Entità media player",
        entities: "Altri media player (selezionabili dal foglio Cast)",
        name: "Nome dispositivo personalizzato (opzionale)",
        dynamic_color: "Colori dinamici estratti dalla copertina (M3 Expressive)",
        show_device_chip: "Mostra chip dispositivo in alto a destra",
        tap_action: "Azione al tap sulla card"
      })[t.name] ?? t.name
    };
  }
  shouldUpdate(t) {
    if (!this._config) return !1;
    if (t.has("_config") || t.has("_palette") || t.has("_nowTick") || t.has("_scrubbing") || t.has("_scrubPct") || t.has("_activeEntityId") || t.has("_pressed"))
      return !0;
    if (t.has("hass") && this.hass) {
      const e = this.hass.states[this._currentEntityId], i = t.get("hass");
      return e !== this._prevEntity || i?.themes?.darkMode !== this.hass.themes?.darkMode ? (this._prevEntity = e, !0) : !1;
    }
    return !1;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._stopTicker(), this._popupEl?.forceClose();
  }
  updated() {
    const t = this._entity, e = t?.state === "playing", i = typeof t?.attributes.media_duration == "number" && t.attributes.media_duration > 0;
    e && i && !this._scrubbing ? this._startTicker() : this._stopTicker();
    const s = this._artworkUrl;
    s !== this._lastArtworkUrl && (this._lastArtworkUrl = s, s && this._config?.dynamic_color !== !1 ? us(s).then((r) => {
      this._lastArtworkUrl === s && (this._palette = r);
    }) : this._palette = null);
  }
  _startTicker() {
    this._tickTimer === null && (this._tickTimer = window.setInterval(() => {
      this._nowTick = Date.now();
    }, 1e3));
  }
  _stopTicker() {
    this._tickTimer !== null && (window.clearInterval(this._tickTimer), this._tickTimer = null);
  }
  get _currentEntityId() {
    return this._activeEntityId || this._config?.entity || "";
  }
  get _entity() {
    if (!(!this.hass || !this._currentEntityId))
      return this.hass.states[this._currentEntityId];
  }
  get _artworkUrl() {
    const t = this._entity, e = String(t?.state ?? "").toLowerCase();
    return !t || e === "off" || e === "idle" || e === "unavailable" || e === "unknown" ? "" : String(
      t.attributes.entity_picture_local || t.attributes.entity_picture || ""
    ).trim();
  }
  get _duration() {
    const t = this._entity?.attributes.media_duration;
    return typeof t == "number" && t > 0 ? t : 0;
  }
  get _currentPosition() {
    const t = this._entity, e = this._duration;
    if (!t || e <= 0) return 0;
    const i = typeof t.attributes.media_position == "number" ? t.attributes.media_position : 0;
    if (t.state !== "playing")
      return Math.max(0, Math.min(e, i));
    const s = t.attributes.media_position_updated_at;
    if (typeof s == "string") {
      const r = Date.parse(s);
      if (!Number.isNaN(r)) {
        const a = Math.max(0, (this._nowTick - r) / 1e3);
        return Math.max(0, Math.min(e, i + a));
      }
    }
    return Math.max(0, Math.min(e, i));
  }
  get _progressPct() {
    if (this._scrubPct !== null) return this._scrubPct;
    const t = this._duration;
    return t <= 0 ? 0 : Math.max(0, Math.min(100, this._currentPosition / t * 100));
  }
  _callService(t, e = {}, i) {
    i?.stopPropagation(), !(!this.hass || !this._currentEntityId) && this.hass.callService("media_player", t, {
      entity_id: this._currentEntityId,
      ...e
    });
  }
  _onCardClick() {
    if (!(!this._config || this._config.tap_action === "none")) {
      if (this._config.tap_action === "more-info") {
        this.dispatchEvent(
          new CustomEvent("hass-more-info", {
            detail: { entityId: this._currentEntityId },
            bubbles: !0,
            composed: !0
          })
        );
        return;
      }
      this._popupEl?.open(this._cardEl?.getBoundingClientRect(), !1);
    }
  }
  _onDeviceChipClick(t) {
    t.stopPropagation(), this._popupEl?.open(this._cardEl?.getBoundingClientRect(), !0);
  }
  _pointerToPct(t, e) {
    const i = e.getBoundingClientRect();
    return i.width <= 0 ? 0 : Math.max(0, Math.min(100, (t - i.left) / i.width * 100));
  }
  _renderAppBadge(t) {
    return Cr(this.hass, t);
  }
  render() {
    if (!this._config) return g;
    const t = this._entity, e = String(t?.state ?? "unavailable").toLowerCase(), i = !t || e === "unavailable" || e === "unknown", s = e === "playing", r = i || e === "off" || e === "idle", a = this._config.name?.trim() || t?.attributes.friendly_name || this._config.entity, n = String(t?.attributes.source ?? "").trim() || a, l = String(t?.attributes.media_title ?? "").trim() || (i ? "Offline" : r ? a : "In riproduzione"), d = String(t?.attributes.media_artist ?? "").trim() || String(t?.attributes.media_album_name ?? "").trim() || (i ? "Non disponibile" : r ? "Nessuna riproduzione" : a), c = this._artworkUrl, h = this._progressPct, u = this._duration, m = Number(t?.attributes.supported_features ?? 0), f = !i && (m === 0 || (m & No) !== 0), v = !i && (m === 0 || (m & zo) !== 0), _ = !i && u > 0 && (m === 0 || (m & Lo) !== 0), y = s && !this._scrubbing && u > 0, x = this._scrubPct !== null ? this._scrubPct / 100 * u : this._currentPosition, w = this._palette ? `--mp-scrim: ${this._palette.scrim}; --mp-accent: ${this._palette.accent}; --mp-on-accent: ${this._palette.onAccent};` : "";
    return p`
      <ha-card
        class="media-player-card is-wide-card ${s ? "is-playing" : "is-paused"} ${c ? "has-artwork" : "no-artwork"} ${this._pressed ? "is-pressed" : ""} ${i ? "is-unavailable" : ""}"
        style=${w}
        role="button"
        tabindex="0"
        aria-label="${l}, ${d}"
        @pointerdown=${($) => {
      i || $.pointerType === "mouse" && $.button !== 0 || $.target?.closest('button, [role="slider"]') || (this._pressed = !0);
    }}
        @pointerup=${() => this._pressed = !1}
        @pointerleave=${() => this._pressed = !1}
        @pointercancel=${() => this._pressed = !1}
        @click=${() => this._onCardClick()}
        @keydown=${($) => {
      ($.key === "Enter" || $.key === " ") && ($.preventDefault(), this._onCardClick());
    }}
      >
        <!-- Full-bleed Artwork + Tonal Scrim/Vignette -->
        ${c ? p`<img class="bg-artwork" src=${c} alt="" loading="lazy" />` : g}
        <div class="bg-scrim" aria-hidden="true"></div>

        <div class="card-content">
          <!-- Top Row: App Badge + Output Device Chip -->
          <div class="top-row">
            ${this._renderAppBadge(t)}
            ${this._config.show_device_chip !== !1 ? p`
                  <button
                    type="button"
                    class="device-chip"
                    @click=${($) => this._onDeviceChipClick($)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M1 18v3h3a3 3 0 0 0-3-3Zm0-4v2a5 5 0 0 1 5 5h2a7 7 0 0 0-7-7Zm0-4v2a9 9 0 0 1 9 9h2A11 11 0 0 0 1 10Zm20-7H3a2 2 0 0 0-2 2v3h2V5h18v14h-7v2h7a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z"
                      />
                    </svg>
                    <span>${n}</span>
                  </button>
                ` : g}
          </div>

          <!-- Middle Row: Bold Typography + Shape-Morphing Play/Pause -->
          <div class="mid-row">
            <div class="track-meta">
              <div class="track-title">${l}</div>
              <div class="track-artist">${d}</div>
            </div>

            <button
              type="button"
              class="play-fab ${s ? "is-playing" : "is-paused"}"
              aria-label=${s ? "Pausa" : "Riproduci"}
              ?disabled=${i}
              @click=${($) => this._callService("media_play_pause", {}, $)}
            >
              ${s ? p`
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
                      <rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
                    </svg>
                  ` : p`
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M8 5.8v12.4c0 .86.94 1.38 1.66.92l9.7-6.2a1.09 1.09 0 0 0 0-1.84l-9.7-6.2C8.94 4.42 8 4.94 8 5.8Z"
                      />
                    </svg>
                  `}
            </button>
          </div>

          <!-- Bottom Row: Prev + M3 Expressive Wavy/Squiggly Progress + Next -->
          <div class="bottom-row">
            <button
              type="button"
              class="transport-btn is-prev"
              aria-label="Traccia precedente"
              ?disabled=${!f}
              @click=${($) => this._callService("media_previous_track", {}, $)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M6 6h2v12H6V6Zm3.5 6 8.5 6V6l-8.5 6Z" />
              </svg>
            </button>

            <div
              class="wavy-slider ${y ? "is-wavy" : "is-flat"} ${this._scrubbing ? "is-scrubbing" : ""} ${_ ? "is-seekable" : ""}"
              role="slider"
              aria-label="Avanzamento riproduzione"
              aria-valuemin="0"
              aria-valuemax=${u}
              aria-valuenow=${Math.round(x)}
              @click=${($) => $.stopPropagation()}
              @pointerdown=${this._onSliderPointerDown}
              @pointermove=${this._onSliderPointerMove}
              @pointerup=${this._onSliderPointerUp}
              @pointercancel=${this._onSliderPointerUp}
            >
              ${this._scrubbing && u > 0 ? p`
                    <span class="scrub-badge" style="left: ${h}%;">
                      ${Ks(x)} / ${Ks(u)}
                    </span>
                  ` : g}

              <!-- Active Wavy / Flat Segment -->
              <div class="wavy-active-wrap" style="width: max(0px, calc(${h}% - 7px));">
                <div class="wavy-svg-scroller">
                  <svg class="wavy-svg" aria-hidden="true">
                    <defs>
                      <pattern
                        id="m3e-mp-wave"
                        width="28"
                        height="14"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          class="wavy-path"
                          d="M 0 7 Q 7 2, 14 7 T 28 7"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="14" fill="url(#m3e-mp-wave)" />
                  </svg>
                </div>
                <div class="flat-active-line"></div>
              </div>

              <!-- M3 Expressive Vertical Pill Thumb -->
              <div class="wavy-thumb" style="left: ${h}%;"></div>

              <!-- Inactive Remaining Track -->
              <div class="wavy-inactive-line" style="left: calc(${h}% + 7px);"></div>
            </div>

            <button
              type="button"
              class="transport-btn is-next"
              aria-label="Traccia successiva"
              ?disabled=${!v}
              @click=${($) => this._callService("media_next_track", {}, $)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M16 6h2v12h-2V6ZM6 18l8.5-6L6 6v12Z" />
              </svg>
            </button>
          </div>
        </div>
      </ha-card>

      <m3e-media-popup
        .hass=${this.hass}
        .entityId=${this._currentEntityId}
        .playerIds=${[this._config.entity, ...this._config.entities ?? []].filter(Boolean)}
        @m3e-player-selected=${($) => {
      this._activeEntityId = $.detail.entityId;
    }}
      ></m3e-media-popup>
    `;
  }
};
ot.styles = [
  K,
  B`
      :host {
        display: block;
        width: 100%;
        --m3e-spring-bouncy: 520ms linear(
          0, 0.168 7%, 0.618 18%, 0.962 31%, 1.072 43%,
          1.038 56%, 0.992 71%, 1.005 86%, 1
        );
      }

      /* =====================================================================
         1. FULL-BLEED EXPRESSIVE MEDIA CARD
         ===================================================================== */
      .media-player-card {
        --mp-scrim: #181920;
        --mp-accent: var(--md-sys-color-primary-container, #e4e0de);
        --mp-on-accent: var(--md-sys-color-on-primary-container, #1b1b1f);
        --mp-fg: #ffffff;
        --mp-fg-muted: rgba(255, 255, 255, 0.84);
        --mp-track-active: var(--mp-accent, #ffffff);
        --mp-track-inactive: rgba(255, 255, 255, 0.28);

        position: relative;
        min-height: 196px;
        border-radius: 28px;
        --ha-card-border-radius: 28px;
        overflow: hidden;
        cursor: pointer;
        outline: none;
        background: var(--mp-scrim);
        color: var(--mp-fg);
        transition:
          background-color 420ms cubic-bezier(0.2, 0, 0, 1),
          transform var(--m3e-spring-spatial-fast);
      }

      /* No-artwork / Standby / Idle: follow M3 theme surface & on-surface tokens
         so Light Mode and Dark Mode both maintain high WCAG contrast. */
      .media-player-card.no-artwork {
        --mp-fg: var(--md-sys-color-on-surface, #1b1b1f);
        --mp-fg-muted: var(--md-sys-color-on-surface-variant, #444746);
        --mp-track-active: var(--md-sys-color-primary, #4285f4);
        --mp-track-inactive: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #1b1b1f) 18%,
          transparent
        );
        background: var(
          --ha-card-background,
          var(--md-sys-color-surface-container-low, #f3f3fa)
        );
      }

      .media-player-card.no-artwork.is-unavailable {
        --mp-fg: color-mix(in srgb, var(--md-sys-color-on-surface, #1b1b1f) 62%, transparent);
        --mp-fg-muted: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #1b1b1f) 48%,
          transparent
        );
        --mp-track-active: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #1b1b1f) 28%,
          transparent
        );
        --mp-track-inactive: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #1b1b1f) 14%,
          transparent
        );
      }

      .media-player-card:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #bac3ff);
        outline-offset: 2px;
      }

      .bg-artwork {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        pointer-events: none;
        animation: m3e-fade-in 380ms cubic-bezier(0.2, 0, 0, 1);
      }

      /* Deep tonal vignette + bottom gradient derived from artwork palette */
      .bg-scrim {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(
            ellipse 78% 72% at 50% 42%,
            color-mix(in srgb, var(--mp-scrim) 22%, transparent) 0%,
            color-mix(in srgb, var(--mp-scrim) 78%, transparent) 100%
          ),
          linear-gradient(
            180deg,
            color-mix(in srgb, var(--mp-scrim) 46%, transparent) 0%,
            color-mix(in srgb, var(--mp-scrim) 28%, transparent) 44%,
            color-mix(in srgb, var(--mp-scrim) 88%, transparent) 100%
          );
        transition: background 450ms cubic-bezier(0.2, 0, 0, 1);
      }

      .media-player-card.no-artwork .bg-scrim {
        background: linear-gradient(
          135deg,
          color-mix(in srgb, var(--md-sys-color-primary-container, transparent) 26%, transparent) 0%,
          transparent 100%
        );
      }

      .media-player-card.no-artwork.is-unavailable .bg-scrim {
        display: none;
      }

      .card-content {
        position: relative;
        z-index: 1;
        min-height: 196px;
        padding: 16px 20px 18px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 16px;
      }

      /* =====================================================================
         2. TOP ROW (App Badge + Output Device Chip)
         ===================================================================== */
      .top-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .app-badge {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        overflow: hidden;
      }

      .app-badge .brand-icon-img {
        width: 26px;
        height: 26px;
        object-fit: contain;
        display: block;
        border-radius: 6px;
      }

      .app-badge .brand-fallback-svg {
        width: 17px;
        height: 17px;
      }

      .app-badge svg {
        width: 26px;
        height: 26px;
        display: block;
      }

      .app-badge.is-tonal {
        background: color-mix(in srgb, var(--mp-accent) 92%, transparent);
        color: var(--mp-on-accent);
      }

      .app-badge.is-tonal svg {
        width: 17px;
        height: 17px;
      }

      .device-chip {
        border: 0;
        font: inherit;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 68%;
        padding: 5px 12px;
        border-radius: 9999px;
        background: color-mix(in srgb, var(--mp-scrim) 72%, rgba(0, 0, 0, 0.38));
        color: rgba(255, 255, 255, 0.94);
        font-size: 12.5px;
        font-weight: 500;
        line-height: 16px;
        transition: transform var(--m3e-spring-spatial-fast);
      }

      .media-player-card.no-artwork .device-chip {
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #1b1b1f) 10%,
          transparent
        );
        color: var(--mp-fg);
      }

      .device-chip:active {
        transform: scale(0.95);
      }

      .device-chip svg {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
      }

      .device-chip span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* =====================================================================
         3. MIDDLE ROW (Expressive Typography + Morphing Play/Pause FAB)
         ===================================================================== */
      .mid-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        margin-top: 6px;
      }

      .track-meta {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .track-title {
        font-size: 21px;
        font-weight: 600;
        line-height: 1.2;
        letter-spacing: -0.02em;
        color: var(--mp-fg);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .track-artist {
        font-size: 14.5px;
        font-weight: 400;
        line-height: 1.28;
        color: var(--mp-fg-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* M3 Expressive Shape Morphing: Playing = Squircle (18px), Paused = Full Circle (50%) */
      .play-fab {
        flex: 0 0 58px;
        width: 58px;
        height: 58px;
        border: 0;
        border-radius: 50%;
        background: var(--mp-accent);
        color: var(--mp-on-accent);
        display: grid;
        place-items: center;
        cursor: pointer;
        padding: 0;
        transition:
          border-radius var(--m3e-spring-bouncy),
          background-color 360ms cubic-bezier(0.2, 0, 0, 1),
          color 360ms cubic-bezier(0.2, 0, 0, 1),
          transform var(--m3e-spring-spatial-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .play-fab.is-playing {
        border-radius: 18px;
      }

      .play-fab:active:not(:disabled) {
        transform: scale(0.9);
      }

      .play-fab:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .media-player-card.no-artwork.is-unavailable .play-fab:disabled {
        opacity: 1;
        background: color-mix(in srgb, var(--md-sys-color-on-surface, #1b1b1f) 12%, transparent);
        color: color-mix(in srgb, var(--md-sys-color-on-surface, #1b1b1f) 38%, transparent);
      }

      .play-fab svg {
        width: 26px;
        height: 26px;
      }

      /* =====================================================================
         4. BOTTOM ROW (Prev + M3 Expressive Wavy Slider + Next)
         ===================================================================== */
      .bottom-row {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .transport-btn {
        flex: 0 0 38px;
        width: 38px;
        height: 38px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--mp-fg);
        display: grid;
        place-items: center;
        cursor: pointer;
        padding: 0;
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .transport-btn:hover:not(:disabled) {
        background: color-mix(in srgb, var(--mp-fg) 12%, transparent);
      }

      .transport-btn.is-prev:active:not(:disabled) {
        transform: translateX(-3px) scale(0.92);
      }

      .transport-btn.is-next:active:not(:disabled) {
        transform: translateX(3px) scale(0.92);
      }

      .transport-btn:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }

      .transport-btn svg {
        width: 24px;
        height: 24px;
      }

      /* Squiggly / Wavy Slider */
      .wavy-slider {
        position: relative;
        flex: 1 1 auto;
        height: 32px;
        display: flex;
        align-items: center;
        touch-action: none;
        user-select: none;
      }

      .wavy-slider.is-seekable {
        cursor: pointer;
      }

      .wavy-active-wrap {
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        height: 14px;
        min-width: 0;
        overflow: hidden;
        pointer-events: none;
      }

      .wavy-svg-scroller {
        position: absolute;
        inset: 0;
        opacity: 0;
        transform: scaleY(0.15);
        transition:
          opacity 240ms cubic-bezier(0.2, 0, 0, 1),
          transform 380ms var(--m3e-spring-spatial-default);
      }

      .wavy-slider.is-wavy .wavy-svg-scroller {
        opacity: 1;
        transform: scaleY(1);
      }

      .wavy-svg {
        width: calc(100% + 28px);
        height: 14px;
        display: block;
        will-change: transform;
        animation: m3e-wave-flow 1.4s linear infinite;
      }

      .wavy-slider.is-flat .wavy-svg {
        animation-play-state: paused;
      }

      .wavy-path {
        fill: none;
        stroke: var(--mp-track-active);
        stroke-width: 3.2;
        stroke-linecap: round;
        transition: stroke 360ms cubic-bezier(0.2, 0, 0, 1);
      }

      @keyframes m3e-wave-flow {
        from {
          transform: translateX(0px);
        }
        to {
          transform: translateX(-28px);
        }
      }

      .flat-active-line {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 4px;
        border-radius: 9999px;
        transform: translateY(-50%);
        background: var(--mp-track-active);
        opacity: 1;
        transition:
          opacity 200ms cubic-bezier(0.2, 0, 0, 1),
          background-color 360ms cubic-bezier(0.2, 0, 0, 1);
      }

      .wavy-slider.is-wavy .flat-active-line {
        opacity: 0;
      }

      /* Vertical Pill Thumb (M3 Expressive Media Handle) */
      .wavy-thumb {
        position: absolute;
        top: 50%;
        width: 4px;
        height: 18px;
        border-radius: 9999px;
        transform: translate(-50%, -50%);
        background: var(--mp-track-active);
        pointer-events: none;
        transition:
          height var(--m3e-spring-spatial-fast),
          width var(--m3e-spring-spatial-fast),
          background-color 360ms cubic-bezier(0.2, 0, 0, 1);
      }

      .wavy-slider.is-scrubbing .wavy-thumb {
        width: 5px;
        height: 24px;
      }

      .wavy-inactive-line {
        position: absolute;
        right: 0;
        top: 50%;
        height: 4px;
        border-radius: 9999px;
        transform: translateY(-50%);
        background: var(--mp-track-inactive);
        pointer-events: none;
      }

      .scrub-badge {
        position: absolute;
        bottom: 100%;
        margin-bottom: 6px;
        transform: translateX(-50%);
        padding: 4px 10px;
        border-radius: 9999px;
        background: var(--mp-accent, #ffffff);
        color: var(--mp-on-accent, #1b1b1f);
        font-size: 11.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        pointer-events: none;
      }
    `
];
_t([
  A({ attribute: !1 })
], ot.prototype, "hass", 2);
_t([
  b()
], ot.prototype, "_config", 2);
_t([
  b()
], ot.prototype, "_palette", 2);
_t([
  b()
], ot.prototype, "_nowTick", 2);
_t([
  b()
], ot.prototype, "_scrubbing", 2);
_t([
  b()
], ot.prototype, "_scrubPct", 2);
_t([
  b()
], ot.prototype, "_activeEntityId", 2);
_t([
  b()
], ot.prototype, "_pressed", 2);
_t([
  z(".media-player-card")
], ot.prototype, "_cardEl", 2);
_t([
  z("m3e-media-popup")
], ot.prototype, "_popupEl", 2);
_t([
  A({ attribute: !1 })
], ot.prototype, "config", 1);
ot = _t([
  U("m3e-media-player-card")
], ot);
var Ro = Object.defineProperty, Ho = Object.getOwnPropertyDescriptor, Ii = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ho(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Ro(e, i, r), r;
};
let ve = class extends H {
  constructor() {
    super(...arguments), this._expandedIndex = 0, this._computeTopLabel = (t) => ({
      layout: "Layout visualizzazione",
      size: "Dimensione",
      transparent: "Sfondo trasparente (stile At a Glance)",
      show_presence_indicator: "Indicatore presenza (pallino quando in casa)"
    })[t.name] ?? t.name, this._computeItemLabel = (t) => ({
      entity: "Persona (person.* o device_tracker.*)",
      name: "Nome personalizzato",
      icon: "Icona personalizzata (sostituisce la foto)",
      image: "URL immagine personalizzata (opzionale)",
      tap_action: "Azione al tap",
      navigation_path: "Percorso (/lovelace/..., #popup, script.*)"
    })[t.name] ?? t.name;
  }
  setConfig(t) {
    this._config = {
      ...t,
      items: Array.isArray(t.items) ? t.items.map((e) => ({ ...e })) : []
    };
  }
  _emitConfig(t) {
    this._config = t, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _onTopChanged(t) {
    if (!this._config) return;
    const e = t.detail.value;
    this._emitConfig({
      ...this._config,
      layout: e.layout ?? "scroll",
      size: e.size ?? "default",
      transparent: e.transparent,
      show_presence_indicator: e.show_presence_indicator
    });
  }
  _onItemChanged(t, e) {
    if (!this._config) return;
    const i = [...this._config.items ?? []], s = {
      ...i[t],
      ...e.detail.value
    };
    s.name || delete s.name, s.icon || delete s.icon, s.image || delete s.image, s.navigation_path || delete s.navigation_path, i[t] = s, this._emitConfig({ ...this._config, items: i });
  }
  _addItem() {
    if (!this._config) return;
    const t = [...this._config.items ?? [], { entity: "", tap_action: "more-info" }];
    this._expandedIndex = t.length - 1, this._emitConfig({ ...this._config, items: t });
  }
  _removeItem(t, e) {
    if (e.stopPropagation(), !this._config) return;
    const i = [...this._config.items ?? []];
    i.splice(t, 1), this._expandedIndex >= i.length && (this._expandedIndex = Math.max(0, i.length - 1)), this._emitConfig({ ...this._config, items: i });
  }
  _moveItem(t, e, i) {
    if (i.stopPropagation(), !this._config) return;
    const s = [...this._config.items ?? []], r = t + e;
    r < 0 || r >= s.length || ([s[t], s[r]] = [s[r], s[t]], this._expandedIndex === t ? this._expandedIndex = r : this._expandedIndex === r && (this._expandedIndex = t), this._emitConfig({ ...this._config, items: s }));
  }
  _buildTopSchema() {
    return [
      {
        type: "grid",
        name: "",
        schema: [
          {
            name: "layout",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  { value: "scroll", label: "Orizzontale scorrevole (At a Glance)" },
                  { value: "row", label: "Riga intera (senza scorrimento)" },
                  { value: "list", label: "Elenco verticale a tutta riga" }
                ]
              }
            }
          },
          {
            name: "size",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  { value: "default", label: "Standard (46px)" },
                  { value: "compact", label: "Compatta (36px)" }
                ]
              }
            }
          }
        ]
      },
      { name: "transparent", selector: { boolean: {} } },
      { name: "show_presence_indicator", selector: { boolean: {} } }
    ];
  }
  _buildItemSchema(t) {
    const e = [
      {
        name: "entity",
        required: !0,
        selector: { entity: { domain: ["person", "device_tracker"] } }
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ]
      },
      { name: "image", selector: { text: {} } },
      {
        name: "tap_action",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "more-info", label: "Dettagli persona (More-info)" },
              { value: "navigate", label: "Naviga / Apri Pop-up (#hash)" },
              { value: "none", label: "Nessuna azione" }
            ]
          }
        }
      }
    ];
    return t.tap_action === "navigate" && e.push({ name: "navigation_path", selector: { navigation: {} } }), e;
  }
  _itemTitle(t, e) {
    return t.name ? t.name : t.entity ? this.hass?.states[t.entity]?.attributes.friendly_name || t.entity : `Persona #${e + 1}`;
  }
  render() {
    if (!this.hass || !this._config) return g;
    const t = this._config.items ?? [];
    return p`
      <div class="editor-root">
        <ha-form
          .hass=${this.hass}
          .data=${{
      layout: this._config.layout ?? "scroll",
      size: this._config.size ?? "default",
      transparent: this._config.transparent !== !1,
      show_presence_indicator: this._config.show_presence_indicator !== !1
    }}
          .schema=${this._buildTopSchema()}
          .computeLabel=${this._computeTopLabel}
          @value-changed=${this._onTopChanged}
        ></ha-form>

        <div class="section-header">
          <span class="section-title">Persone (${t.length})</span>
        </div>

        <div class="items-list">
          ${t.map((e, i) => {
      const s = this._expandedIndex === i, r = {
        entity: e.entity ?? "",
        name: e.name ?? "",
        icon: e.icon ?? "",
        image: e.image ?? "",
        tap_action: e.tap_action ?? "more-info",
        navigation_path: e.navigation_path ?? ""
      };
      return p`
              <div class="item-card ${s ? "is-expanded" : ""}">
                <div
                  class="item-header"
                  role="button"
                  tabindex="0"
                  @click=${() => {
        this._expandedIndex = s ? -1 : i;
      }}
                >
                  <div class="item-header-left">
                    <span class="item-index">${i + 1}</span>
                    <div class="item-summary">
                      <span class="item-title">${this._itemTitle(e, i)}</span>
                      <span class="item-sub">${e.entity || "Seleziona una persona"}</span>
                    </div>
                  </div>
                  <div class="item-actions">
                    <button
                      type="button"
                      class="icon-btn"
                      title="Sposta su"
                      ?disabled=${i === 0}
                      @click=${(a) => this._moveItem(i, -1, a)}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      class="icon-btn"
                      title="Sposta giù"
                      ?disabled=${i === t.length - 1}
                      @click=${(a) => this._moveItem(i, 1, a)}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      class="icon-btn danger"
                      title="Rimuovi"
                      @click=${(a) => this._removeItem(i, a)}
                    >
                      ×
                    </button>
                  </div>
                </div>

                ${s ? p`
                      <div class="item-body">
                        <ha-form
                          .hass=${this.hass}
                          .data=${r}
                          .schema=${this._buildItemSchema(e)}
                          .computeLabel=${this._computeItemLabel}
                          @value-changed=${(a) => this._onItemChanged(i, a)}
                        ></ha-form>
                      </div>
                    ` : g}
              </div>
            `;
    })}
        </div>

        <button type="button" class="add-btn" @click=${this._addItem}>
          + Aggiungi persona
        </button>
      </div>
    `;
  }
};
ve.styles = B`
    :host {
      display: block;
    }

    .editor-root {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 4px;
    }

    .section-title {
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.02em;
      color: var(--secondary-text-color);
      text-transform: uppercase;
    }

    .items-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .item-card {
      border-radius: 16px;
      border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.25));
      background: var(--secondary-background-color, rgba(128, 128, 128, 0.06));
      overflow: hidden;
    }

    .item-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px;
      cursor: pointer;
      user-select: none;
    }

    .item-header-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex: 1;
    }

    .item-index {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--primary-color, #4285f4);
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .item-summary {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .item-title {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .item-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .item-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }

    .icon-btn {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 150ms ease;
    }

    .icon-btn:hover:not(:disabled) {
      background: rgba(128, 128, 128, 0.16);
      color: var(--primary-text-color);
    }

    .icon-btn:disabled {
      opacity: 0.3;
      cursor: default;
    }

    .icon-btn.danger:hover {
      color: var(--error-color, #d93025);
      background: rgba(217, 48, 37, 0.12);
    }

    .item-body {
      padding: 4px 12px 14px;
      border-top: 1px solid var(--divider-color, rgba(128, 128, 128, 0.18));
    }

    .add-btn {
      align-self: flex-start;
      padding: 10px 18px;
      border-radius: 9999px;
      border: none;
      background: var(--primary-color, #4285f4);
      color: #ffffff;
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 500;
      cursor: pointer;
      transition: opacity 150ms ease, transform 150ms ease;
    }

    .add-btn:hover {
      opacity: 0.92;
    }

    .add-btn:active {
      transform: scale(0.97);
    }
  `;
Ii([
  A({ attribute: !1 })
], ve.prototype, "hass", 2);
Ii([
  b()
], ve.prototype, "_config", 2);
Ii([
  b()
], ve.prototype, "_expandedIndex", 2);
ve = Ii([
  U("m3e-people-card-editor")
], ve);
var Bo = Object.defineProperty, Fo = Object.getOwnPropertyDescriptor, Di = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Fo(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Bo(e, i, r), r;
};
let be = class extends H {
  constructor() {
    super(...arguments), this._isMouseDragging = !1, this._dragMoved = !1, this._dragStartX = 0, this._dragScrollLeft = 0;
  }
  setConfig(t) {
    if (!t)
      throw new Error("m3e-people-card: configurazione mancante");
    this._config = {
      ...t,
      layout: t.layout ?? "scroll",
      size: t.size ?? "default",
      transparent: t.transparent !== !1,
      show_presence_indicator: t.show_presence_indicator !== !1,
      items: Array.isArray(t.items) ? t.items : []
    };
  }
  getCardSize() {
    if (this._config?.layout === "list") {
      const t = this._config.items?.length ?? 1;
      return Math.max(2, Math.ceil((t * 64 + 16) / 50));
    }
    return 2;
  }
  getGridOptions() {
    return {
      rows: "auto",
      min_rows: 2,
      columns: 12,
      min_columns: 6
    };
  }
  static getConfigElement() {
    return document.createElement("m3e-people-card-editor");
  }
  static getStubConfig(t) {
    const e = t?.states ?? {}, i = Object.keys(e).filter((r) => r.startsWith("person.")).slice(0, 6);
    return {
      type: "custom:m3e-people-card",
      layout: "scroll",
      size: "default",
      transparent: !0,
      show_presence_indicator: !0,
      items: i.length > 0 ? i.map((r) => ({ entity: r, tap_action: "more-info" })) : [{ entity: "person.home", tap_action: "more-info" }]
    };
  }
  shouldUpdate(t) {
    if (!this._config) return !1;
    if (t.has("_config")) return !0;
    if (t.has("hass")) {
      const e = t.get("hass");
      if (!e || !this.hass) return !0;
      for (const i of this._config.items)
        if (i.entity && e.states[i.entity] !== this.hass.states[i.entity])
          return !0;
      return e.themes?.darkMode !== this.hass.themes?.darkMode;
    }
    return !0;
  }
  _formatLocation(t) {
    if (!t) return "Offline";
    const e = String(t.state ?? "").trim(), i = e.toLowerCase();
    return !e || i === "unavailable" || i === "unknown" ? "Offline" : i === "home" ? "Home" : i === "not_home" ? (this.hass?.language ?? "it").toLowerCase().startsWith("it") ? "Fuori casa" : "Away" : e;
  }
  _onMouseDown(t) {
    this._config?.layout !== "scroll" || !this._containerEl || t.button !== 0 || (this._isMouseDragging = !0, this._dragMoved = !1, this._dragStartX = t.pageX - this._containerEl.offsetLeft, this._dragScrollLeft = this._containerEl.scrollLeft);
  }
  _onMouseMove(t) {
    if (!this._isMouseDragging || !this._containerEl) return;
    const i = t.pageX - this._containerEl.offsetLeft - this._dragStartX;
    Math.abs(i) > 6 && (this._dragMoved = !0, t.preventDefault(), this._containerEl.scrollLeft = this._dragScrollLeft - i);
  }
  _onMouseUpOrLeave() {
    this._isMouseDragging = !1;
  }
  _onItemTap(t) {
    if (this._dragMoved) {
      this._dragMoved = !1;
      return;
    }
    if (!this.hass || !t.entity) return;
    const e = t.tap_action ?? "more-info";
    if (e !== "none") {
      if (e === "navigate" && t.navigation_path) {
        me(this, this.hass, t.navigation_path);
        return;
      }
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId: t.entity },
          bubbles: !0,
          composed: !0
        })
      );
    }
  }
  _renderAvatar(t, e, i = !1) {
    if (t.icon)
      return p`<ha-icon .icon=${t.icon}></ha-icon>`;
    const s = t.image?.trim() || e?.attributes.entity_picture || "";
    return s ? p`<img class="avatar-img" src=${s} alt="" loading="lazy" />` : i ? p`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-3.33 0-8 1.67-8 5v1h16v-1c0-3.33-4.67-5-8-5Z"
            />
          </svg>
        ` : p`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm0 10c2.7 0 5.8 1.29 6 2H6c.23-.72 3.31-2 6-2Zm0-12a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 10c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4Z"
            />
          </svg>
        `;
  }
  render() {
    if (!this._config) return g;
    const t = this._config.items ?? [], e = this._config.layout ?? "scroll", i = this._config.size ?? "default", s = this._config.transparent !== !1, r = this._config.show_presence_indicator !== !1, a = p`
      <div
        class="people-container layout-${e} size-${i} ${s ? "is-transparent" : "is-card"}"
        @mousedown=${this._onMouseDown}
        @mousemove=${this._onMouseMove}
        @mouseup=${this._onMouseUpOrLeave}
        @mouseleave=${this._onMouseUpOrLeave}
      >
        ${t.length === 0 ? p`<div class="empty-hint">Aggiungi persone dalla configurazione della card</div>` : t.map((o) => {
      const n = o.entity ? this.hass?.states[o.entity] : void 0, l = !n || n.state === "unavailable" || n.state === "unknown", d = !l && String(n.state ?? "").toLowerCase() === "home", c = o.name || n?.attributes.friendly_name || o.entity || "Persona", h = this._formatLocation(n), u = (o.tap_action ?? "more-info") !== "none" && !!o.entity, m = !o.icon && !!(o.image?.trim() || n?.attributes.entity_picture?.trim()), f = this.hass?.themes?.darkMode === !1;
      return p`
                <button
                  type="button"
                  class="person-item ${l ? "is-dimmed" : ""} ${u ? "is-clickable" : ""}"
                  @click=${() => this._onItemTap(o)}
                >
                  <span class="avatar-wrap" aria-hidden="true">
                    <span
                      class="avatar-circle ${d ? "is-home" : ""} ${m ? "has-picture" : ""} ${f ? "is-light" : "is-dark"}"
                    >
                      ${this._renderAvatar(o, n, d)}
                    </span>
                    ${r && d ? p`<span class="presence-dot"></span>` : g}
                  </span>

                  <span class="text-col">
                    <span class="primary-name">${c}</span>
                    <span class="secondary-location">${h}</span>
                  </span>
                </button>
              `;
    })}
      </div>
    `;
    return s ? a : p`<ha-card>${a}</ha-card>`;
  }
};
be.styles = [
  K,
  B`
      :host {
        display: block;
        width: 100%;
      }

      ha-card {
        border-radius: var(--m3e-shape-card, 28px);
        overflow: hidden;
      }

      /* =====================================================================
         LAYOUT MODES: scroll | row | list
         ===================================================================== */
      .people-container.is-transparent {
        padding: 4px 2px;
      }

      .people-container.is-card {
        padding: 14px 18px;
      }

      /* 1. Horizontal Scrollable (At a Glance mirror) */
      .people-container.layout-scroll {
        display: flex;
        align-items: center;
        gap: 26px;
        overflow-x: auto;
        overflow-y: hidden;
        scrollbar-width: none;
        -ms-overflow-style: none;
        scroll-snap-type: x proximity;
        touch-action: pan-x;
        -webkit-overflow-scrolling: touch;
      }

      .people-container.layout-scroll::-webkit-scrollbar {
        display: none;
      }

      .people-container.layout-scroll.size-compact {
        gap: 18px;
      }

      .people-container.layout-scroll .person-item {
        flex: 0 0 auto;
        scroll-snap-align: start;
      }

      /* 2. Full-Row Adaptive Grid (no horizontal scroll, occupies full width) */
      .people-container.layout-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
        gap: 14px 16px;
        align-items: center;
      }

      .people-container.layout-row.size-compact {
        grid-template-columns: repeat(auto-fit, minmax(108px, 1fr));
        gap: 10px 12px;
      }

      .people-container.layout-row .person-item {
        width: 100%;
        min-width: 0;
      }

      /* 3. Vertical Full-Width List */
      .people-container.layout-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .people-container.layout-list.size-compact {
        gap: 6px;
      }

      .people-container.layout-list .person-item {
        width: 100%;
        padding: 8px 12px;
        border-radius: 20px;
        background: var(--md-sys-color-surface-container-low, transparent);
      }

      .people-container.layout-list .person-item.is-clickable:hover {
        background: var(--md-sys-color-surface-container, rgba(128, 128, 128, 0.1));
      }

      /* =====================================================================
         PERSON ITEM (Image -> Name -> Location)
         ===================================================================== */
      .person-item {
        display: inline-flex;
        align-items: center;
        gap: 14px;
        border: none;
        background: transparent;
        padding: 4px 6px 4px 2px;
        margin: 0;
        border-radius: 9999px;
        text-align: left;
        font-family: inherit;
        color: inherit;
        transition:
          transform 200ms var(--m3e-spring-fast, cubic-bezier(0.2, 0, 0, 1)),
          background-color 180ms ease;
        -webkit-tap-highlight-color: transparent;
      }

      .size-compact .person-item {
        gap: 10px;
        padding: 2px 4px 2px 2px;
      }

      .person-item.is-clickable {
        cursor: pointer;
      }

      .person-item.is-clickable:active {
        transform: scale(0.96);
      }

      .person-item.is-dimmed {
        opacity: 0.6;
      }

      .avatar-wrap {
        position: relative;
        flex-shrink: 0;
        display: inline-flex;
      }

      .avatar-circle {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(
          --md-sys-color-surface-container-highest,
          var(--secondary-background-color, rgba(128, 128, 128, 0.16))
        );
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color, #444746));
        transition: background-color 180ms ease;
      }

      .size-compact .avatar-circle {
        width: 36px;
        height: 36px;
      }

      .avatar-circle.is-home {
        background: var(
          --md-sys-color-primary-container,
          var(--md-sys-color-surface-container-highest, rgba(128, 128, 128, 0.2))
        );
        color: var(--md-sys-color-on-primary-container, var(--primary-text-color));
      }

      /* Light mode: ensure transparent light-colored silhouette PNGs keep crisp contrast
         without affecting opaque user photos (which fully cover the circle background). */
      .avatar-circle.has-picture.is-light {
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-surface-variant, #444746) 72%,
          var(--md-sys-color-surface, #ffffff)
        );
      }

      .avatar-circle.has-picture.is-light.is-home {
        background: var(--md-sys-color-primary, #4285f4);
      }

      .avatar-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .avatar-circle svg {
        width: 24px;
        height: 24px;
        display: block;
      }

      .size-compact .avatar-circle svg {
        width: 20px;
        height: 20px;
      }

      .avatar-circle ha-icon {
        --mdc-icon-size: 23px;
        line-height: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .size-compact .avatar-circle ha-icon {
        --mdc-icon-size: 19px;
      }

      .presence-dot {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: var(--md-sys-color-primary, #4285f4);
        border: 2px solid var(--md-sys-color-surface, var(--lovelace-background, #141416));
        box-sizing: border-box;
      }

      .size-compact .presence-dot {
        width: 10px;
        height: 10px;
      }

      .text-col {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 2px;
        min-width: 0;
        flex: 1 1 auto;
      }

      .size-compact .text-col {
        gap: 1px;
      }

      .primary-name {
        font-size: 16px;
        font-weight: 500;
        line-height: 1.2;
        letter-spacing: -0.005em;
        color: var(--md-sys-color-on-surface, var(--primary-text-color));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .size-compact .primary-name {
        font-size: 14px;
      }

      .secondary-location {
        font-size: 13.5px;
        font-weight: 400;
        line-height: 1.22;
        letter-spacing: 0.01em;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .size-compact .secondary-location {
        font-size: 12px;
      }

      .empty-hint {
        font-size: 13px;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        padding: 10px 6px;
      }
    `
];
Di([
  A({ attribute: !1 })
], be.prototype, "hass", 2);
Di([
  b()
], be.prototype, "_config", 2);
Di([
  z(".people-container")
], be.prototype, "_containerEl", 2);
be = Di([
  U("m3e-people-card")
], be);
const ce = /* @__PURE__ */ new Set(), Ze = /* @__PURE__ */ new Set();
function Vo(t) {
  Ze.add(t);
}
function Uo(t) {
  Ze.delete(t);
}
function Ne() {
  return Ze.size === 0 ? null : Array.from(Ze)[Ze.size - 1] ?? null;
}
function Zo(t) {
  ce.add(t);
}
function Wo(t) {
  ce.delete(t);
}
function Ki(t) {
  if (ce.size === 0) return null;
  const e = mt(t?.hash);
  for (const i of ce) {
    const s = i.getConfig();
    if (s && mt(s.hash) === e)
      return i;
  }
  return Array.from(ce)[ce.size - 1] ?? null;
}
const Sr = "dashboardCardClipboard";
function $i(t) {
  try {
    sessionStorage.setItem(Sr, JSON.stringify(t));
  } catch {
  }
}
function kr() {
  try {
    const t = sessionStorage.getItem(Sr);
    if (!t) return null;
    const e = JSON.parse(t);
    return e && typeof e == "object" && !Array.isArray(e) ? e : null;
  } catch {
    return null;
  }
}
function ee(t) {
  return JSON.parse(JSON.stringify(t));
}
function Li() {
  return document.querySelector("body > home-assistant");
}
function Je() {
  return Li()?.shadowRoot?.querySelector("hui-dialog-edit-card") ?? null;
}
function jo(t, e) {
  try {
    const i = t?._dirtySlices?.get("__default__")?.initial;
    if (i && typeof i == "object")
      return ee(i);
    if (t?._params?.cardConfig)
      return ee(t._params.cardConfig);
  } catch {
  }
  return ee(e);
}
function Yo(t, e) {
  if (!t || !e) return;
  const i = (s = 0) => {
    try {
      const r = t._dirtySlices?.get("__default__");
      if (!r) {
        s < 8 && requestAnimationFrame(() => i(s + 1));
        return;
      }
      r.initial = ee(e);
      const a = t._effectiveNormalize;
      r.normalizedInitial = typeof a == "function" ? a(ee(e)) : ee(e), t._publishContext?.();
    } catch {
    }
  };
  requestAnimationFrame(() => i(0));
}
function Ko(t) {
  const e = t?.views, i = e?.[0]?.sections?.[0]?.cards;
  return Array.isArray(i) ? i : Array.isArray(e?.[0]?.cards) ? e[0].cards : [];
}
function Er(t, e, i) {
  const s = Li();
  if (!s) return;
  const r = {
    ...t,
    cardConfig: e
  };
  setTimeout(() => {
    s.dispatchEvent(
      new CustomEvent("show-dialog", {
        bubbles: !0,
        composed: !0,
        detail: {
          dialogTag: "hui-dialog-edit-card",
          dialogImport: () => Promise.resolve(),
          dialogParams: r
        }
      })
    ), requestAnimationFrame(() => {
      const a = Je();
      a && a._params !== r && typeof a.showDialog == "function" && a.showDialog(r), Yo(Je(), i);
    });
  }, 30);
}
function Gs(t, e, i, s, r) {
  const a = Je();
  if (!a || typeof a.showDialog != "function")
    return r(), !1;
  let o = !1, n;
  const l = Object.prototype.hasOwnProperty.call(a, "closeDialog"), d = a.closeDialog, c = () => {
    a.closeDialog === u && (l ? a.closeDialog = d : delete a.closeDialog);
  }, h = () => {
    o || (o = !0, n !== void 0 && (window.clearTimeout(n), n = void 0), c(), a.removeEventListener("dialog-closed", m), window.removeEventListener("dialog-closed", m, !0), r(), Er(e, s(), i));
  };
  function u(...f) {
    return c(), (typeof d == "function" ? d.apply(this, f) : !0) === !1 ? (a.closeDialog = u, !1) : (n === void 0 && (n = window.setTimeout(() => {
      !o && !a?._params && h();
    }, 450)), !0);
  }
  const m = (f) => {
    (f.detail?.dialog === "hui-dialog-edit-card" || f.target === a || typeof f.composedPath == "function" && f.composedPath().includes(a)) && h();
  };
  return a.showDialog(t), a.closeDialog = u, a.addEventListener("dialog-closed", m), window.addEventListener("dialog-closed", m, !0), !0;
}
async function qs(t, e, i, s, r) {
  const a = Li();
  if (!a) return null;
  const o = {
    type: "grid",
    cards: ee(e)
  }, n = {
    config: {
      views: [
        {
          path: "m3e-popup-editor",
          title: "M3E Pop-up",
          sections: [o]
        }
      ]
    },
    editMode: !0,
    saveConfig: r
  }, l = customElements.get("hui-section") ? document.createElement("hui-section") : null;
  if ((!!(l && "path" in l) || !!(customElements.get("hui-view") && !l)) && customElements.get("hui-view")) {
    const h = document.createElement("hui-view");
    h.style.display = "none", h.hass = t, h.index = 0, h.lovelace = n;
    const u = ["views", 0, "sections", 0, "cards"], m = i === "ll-edit-card" && typeof s == "number" ? [...u, s] : u;
    a.appendChild(h);
    try {
      return h.dispatchEvent(
        new CustomEvent(i, {
          bubbles: !0,
          composed: !0,
          detail: { path: m }
        })
      ), () => {
        h.isConnected && h.remove();
      };
    } catch {
      return h.remove(), null;
    } finally {
      h.remove();
    }
  }
  if (!l) return null;
  l.style.display = "none", l.hass = t, l.index = 0, l.viewIndex = 0, l.config = o, l.lovelace = n, a.appendChild(l);
  const c = () => {
    l.isConnected && l.remove();
  };
  try {
    typeof l._initializeConfig == "function" && await l._initializeConfig(), l.updateComplete && await l.updateComplete;
    const h = l._layoutElement;
    if (!h)
      return c(), null;
    const u = i === "ll-edit-card" && typeof s == "number" ? { path: [0, 0, s] } : void 0;
    return h.dispatchEvent(
      new CustomEvent(i, {
        bubbles: !0,
        composed: !0,
        detail: u
      })
    ), c;
  } catch {
    return c(), null;
  }
}
async function es(t) {
  const e = Li(), i = Je(), s = i?._params ? { ...i._params } : null;
  if (!e || !s) return !1;
  const r = jo(i, t.parentConfig);
  let a = !1, o = t.applyCards(t.parentConfig, [...t.cards]);
  const n = async (c) => {
    const h = Ko(c);
    a = !0, o = t.applyCards(o, h), t.onCardsUpdated(h);
  };
  if (t.mode === "add") {
    let c = null, h = null;
    const u = (f) => {
      const v = f.detail;
      v?.dialogTag === "hui-dialog-edit-card" && (c = v.dialogParams ?? null, f.stopImmediatePropagation?.(), f.stopPropagation());
    }, m = (f) => {
      if (f.detail?.dialog === "hui-dialog-create-card")
        if (e.removeEventListener("show-dialog", u, !0), window.removeEventListener("dialog-closed", m, !0), c) {
          const _ = c;
          setTimeout(() => {
            Gs(
              _,
              s,
              r,
              () => o,
              () => h?.()
            );
          }, 0);
        } else
          h?.(), a && Er(s, o, r);
    };
    return e.addEventListener("show-dialog", u, !0), window.addEventListener("dialog-closed", m, !0), h = await qs(
      t.hass,
      t.cards,
      "ll-create-card",
      void 0,
      n
    ), h ? !0 : (e.removeEventListener("show-dialog", u, !0), window.removeEventListener("dialog-closed", m, !0), !1);
  }
  if (typeof t.index != "number") return !1;
  let l = null;
  const d = (c) => {
    const h = c.detail;
    h?.dialogTag === "hui-dialog-edit-card" && (e.removeEventListener("show-dialog", d, !0), c.stopImmediatePropagation?.(), c.stopPropagation(), h.dialogParams ? Gs(
      h.dialogParams,
      s,
      r,
      () => o,
      () => l?.()
    ) : l?.());
  };
  return e.addEventListener("show-dialog", d, !0), l = await qs(
    t.hass,
    t.cards,
    "ll-edit-card",
    t.index,
    n
  ), l ? !0 : (e.removeEventListener("show-dialog", d, !0), !1);
}
async function Xs(t) {
  return es({
    hass: t.hass,
    parentConfig: t.popupConfig,
    cards: t.popupConfig.cards ?? [],
    applyCards: (e, i) => ({ ...e, cards: i }),
    mode: t.mode,
    index: t.index,
    onCardsUpdated: t.onCardsUpdated
  });
}
function Mr() {
  try {
    const t = Je()?.shadowRoot?.querySelector(
      "ha-dialog > div.content > div.element-preview"
    );
    t && t.style.overflowY !== "auto" && (t.style.position = "sticky", t.style.top = "0", t.style.maxHeight = "calc(100vh - 210px)", t.style.overflowY = "auto");
  } catch {
  }
}
var Go = Object.defineProperty, qo = Object.getOwnPropertyDescriptor, Ni = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? qo(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Go(e, i, r), r;
};
let ye = class extends H {
  constructor() {
    super(...arguments), this._bridgeHandle = {
      getConfig: () => this._config,
      updateCards: (t) => {
        this._config && this._emitConfig({ ...this._config, cards: t });
      },
      openAddCard: () => {
        !this.hass || !this._config || Xs({
          hass: this.hass,
          popupConfig: this._config,
          mode: "add",
          onCardsUpdated: (t) => {
            this._config && this._emitConfig({ ...this._config, cards: t });
          }
        });
      },
      openEditCard: (t) => {
        !this.hass || !this._config || Xs({
          hass: this.hass,
          popupConfig: this._config,
          mode: "edit",
          index: t,
          onCardsUpdated: (e) => {
            this._config && this._emitConfig({ ...this._config, cards: e });
          }
        });
      }
    }, this._onValueChanged = (t) => {
      this._config && this._emitConfig({ ...this._config, ...t.detail.value });
    }, this._computeLabel = (t) => ({
      hash: "Percorso / #hash del Pop-up",
      entity: "Entità header (pulsante a destra e titolo automatico)",
      name: "Titolo personalizzato (vuoto = nome entità)",
      icon: "Icona personalizzata pulsante header",
      use_entity_icon: "Usa icona nativa entità",
      show_header_button: "Mostra pulsante azione a destra",
      show_state: "Mostra stato sotto il titolo"
    })[t.name] ?? t.name;
  }
  setConfig(t) {
    this._config = {
      show_header_button: !0,
      show_state: !0,
      ...t,
      hash: t.hash || "#popup"
    };
  }
  connectedCallback() {
    super.connectedCallback(), Zo(this._bridgeHandle), requestAnimationFrame(() => Mr());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), Wo(this._bridgeHandle);
  }
  _emitConfig(t) {
    this._config = t, this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: !0,
        composed: !0,
        detail: { config: t }
      })
    );
  }
  render() {
    if (!this.hass || !this._config) return g;
    const t = [
      {
        name: "hash",
        required: !0,
        selector: { navigation: {} }
      },
      {
        name: "entity",
        selector: { entity: {} }
      },
      {
        type: "expandable",
        name: "",
        flatten: !0,
        title: "Header (Titolo e Pulsante)",
        schema: [
          {
            name: "name",
            selector: { entity_name: {} },
            context: { entity: "entity" }
          },
          {
            type: "grid",
            name: "",
            schema: [
              { name: "icon", selector: { icon: {} } },
              { name: "use_entity_icon", selector: { boolean: {} } }
            ]
          },
          {
            type: "grid",
            name: "",
            schema: [
              { name: "show_header_button", selector: { boolean: {} } },
              { name: "show_state", selector: { boolean: {} } }
            ]
          }
        ]
      }
    ];
    return p`
      <div class="editor-stack">
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${t}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._onValueChanged}
        ></ha-form>
      </div>
    `;
  }
};
ye.styles = B`
    .editor-stack {
      display: flex;
      flex-direction: column;
      gap: 14px;
      min-height: min(480px, 58dvh);
    }
  `;
Ni([
  A({ attribute: !1 })
], ye.prototype, "hass", 2);
Ni([
  A({ attribute: !1 })
], ye.prototype, "lovelace", 2);
Ni([
  b()
], ye.prototype, "_config", 2);
ye = Ni([
  U("m3e-popup-card-editor")
], ye);
const is = "m3e_popups", Pr = "M3E Pop-ups", Ct = [];
function ms() {
  try {
    return window.location.pathname || "/";
  } catch {
    return "/";
  }
}
function Tr() {
  for (let t = Ct.length - 1; t >= 0; t--)
    Ct[t].ref.deref()?.isConnected || Ct.splice(t, 1);
}
function Xo(t, e, i = {}) {
  Tr();
  const s = mt(e), r = Ct.findIndex((o) => o.ref.deref() === t);
  if (!s || !t.isConnected) {
    r !== -1 && Ct.splice(r, 1);
    return;
  }
  const a = {
    ref: new WeakRef(t),
    hash: s,
    path: ms(),
    name: i.name?.trim() || void 0,
    icon: i.icon?.trim() || void 0
  };
  r !== -1 ? Ct[r] = a : Ct.push(a);
}
function Jo(t) {
  const e = Ct.findIndex((i) => i.ref.deref() === t);
  e !== -1 && Ct.splice(e, 1);
}
function _i(t, e) {
  if (!t || typeof t != "object") return;
  if (Array.isArray(t)) {
    for (const s of t) _i(s, e);
    return;
  }
  const i = t;
  if (i.type === "custom:m3e-popup-card" && typeof i.hash == "string") {
    const s = mt(i.hash);
    s && e.push({
      hash: s,
      name: typeof i.name == "string" ? i.name.trim() : void 0,
      icon: typeof i.icon == "string" ? i.icon.trim() : void 0
    });
  }
  Array.isArray(i.cards) && _i(i.cards, e), Array.isArray(i.sections) && _i(i.sections, e);
}
function Qo() {
  const t = [];
  try {
    const o = document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("ha-drawer")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.lovelace?.config?.views;
    if (!Array.isArray(o) || o.length === 0) return t;
    const n = ms().split("/").filter(Boolean), l = n[n.length - 1] ?? "", d = o.find((c, h) => String(c.path ?? h) === l) ?? o[Number(l)] ?? o[0];
    d && _i(d, t);
  } catch {
  }
  return t;
}
function tn(t, e) {
  const i = typeof e == "string" ? e.trim().toLowerCase() : "";
  return i ? t.filter(
    (s) => [s.id, s.primary, s.secondary].some((r) => (r || "").toLowerCase().includes(i))
  ) : t;
}
function en() {
  Tr();
  const t = ms(), e = /* @__PURE__ */ new Map();
  for (const a of Ct)
    a.path === t && a.ref.deref()?.isConnected && !e.has(a.hash) && e.set(a.hash, a);
  const i = [], s = /* @__PURE__ */ new Set(), r = (a, o) => {
    if (!a || s.has(a)) return;
    s.add(a);
    const n = o?.name?.trim();
    i.push({
      id: a,
      primary: n || a,
      secondary: n ? a : "M3E Pop-up",
      icon: o?.icon || "mdi:pound",
      sorting_label: `zzz_m3e_popup_${a}`
    });
  };
  for (const a of Qo())
    r(a.hash, e.get(a.hash) ?? a);
  for (const [a, o] of e.entries())
    r(a, o);
  return i;
}
function ss(t) {
  if (!t?._navigationItems) return;
  const e = en();
  typeof t._sortBySortingLabel == "function" && e.sort((o, n) => t._sortBySortingLabel(o, n));
  const i = new Set((t.__m3ePopUpItems ?? []).map((o) => o.id)), s = t._navigationItems.filter((o) => !i.has(o?.id)), r = new Set(s.map((o) => o?.id)), a = e.filter((o) => !r.has(o.id));
  t.__m3ePopUpItems = a, t._navigationItems = [...s, ...a];
}
function sn(t) {
  const e = t.renderRoot?.querySelector("ha-generic-picker");
  if (!e) return;
  const i = (t.__m3ePopUpItems?.length ?? 0) > 0, s = Array.isArray(e.sections) ? e.sections : [], r = s.filter((a) => a?.id !== is);
  i ? e.sections = [
    ...r,
    { id: is, label: Pr }
  ] : r.length !== s.length && (e.sections = r);
}
function Js(t) {
  if (t.__m3eGetItemsPatched) return;
  const e = t._getItems;
  typeof e == "function" && (t._getItems = function(i, s) {
    ss(t);
    const r = tn(t.__m3ePopUpItems ?? [], i);
    if (s === is) return r;
    const a = e.call(t, i, s);
    return s || r.length === 0 ? a : [...a, Pr, ...r];
  }, t.__m3eGetItemsPatched = !0);
}
function Qs() {
  const e = customElements.get("ha-navigation-picker")?.prototype;
  if (!e || typeof e._loadNavigationItems != "function") return !1;
  if (e.__m3ePatched) return !0;
  const i = e._loadNavigationItems, s = e.updated;
  return e._loadNavigationItems = async function(...r) {
    await i.apply(this, r), Js(this), ss(this);
  }, e.updated = function(r) {
    s?.call(this, r);
    try {
      Js(this), ss(this), sn(this);
    } catch {
    }
  }, e.__m3ePatched = !0, !0;
}
function rn() {
  typeof window > "u" || window.__m3eNavPickerBridgeInit || (window.__m3eNavPickerBridgeInit = !0, Qs() || customElements.whenDefined("ha-navigation-picker").then(() => {
    Qs();
  }).catch(() => {
  }));
}
var an = Object.defineProperty, on = Object.getOwnPropertyDescriptor, vt = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? on(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && an(e, i, r), r;
};
const nn = /* @__PURE__ */ new Set([
  "on",
  "open",
  "opening",
  "unlocked",
  "playing",
  "heat",
  "heating",
  "cool",
  "cooling",
  "home",
  "active",
  "true"
]);
let Gi = null;
function ln() {
  if (!Gi) {
    const t = window.loadCardHelpers;
    Gi = t ? t() : Promise.resolve(void 0);
  }
  return Gi;
}
function qi(t, e) {
  const i = t.grid_options ?? {}, s = e?.getGridOptions?.(), r = i.columns ?? s?.columns ?? 12, a = r === "full" ? 12 : typeof r == "number" && Number.isFinite(r) ? Math.max(1, Math.min(12, Math.round(r))) : 12, o = i.rows, n = typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.round(o) : void 0;
  return { cols: a, rows: n };
}
let nt = class extends H {
  constructor() {
    super(...arguments), this._isOpen = !1, this._isEditMode = !1, this._isDialogPreview = !1, this._isSectionGrid = !1, this._registeredTarget = "", this._cardElements = [], this._cardWrappers = [], this._editModeElements = [], this._lastCardsJson = "", this._lastBuildWasPreview = !1, this._prewarmHandle = null, this._adoptedSiblings = [], this._hiddenSiblings = [], this._onLocationChange = () => {
      this._checkEditMode(), this._checkTriggerMatch();
    }, this._onPopupOpenEvent = (t) => {
      if (this._isDialogPreview) return;
      const e = mt(t.detail?.target), i = mt(this._config?.hash);
      e && i && e === i && this.openPopup();
    }, this._isClosing = !1;
  }
  static getStubConfig() {
    return {
      type: "custom:m3e-popup-card",
      hash: "#popup",
      name: "Pop-up",
      show_header_button: !0,
      show_state: !0,
      cards: []
    };
  }
  static getConfigElement() {
    return document.createElement("m3e-popup-card-editor");
  }
  setConfig(t) {
    if (!t)
      throw new Error("m3e-popup-card: invalid configuration");
    this._config = {
      show_header_button: !0,
      show_state: !0,
      ...t,
      hash: t.hash || "#popup"
    }, this._syncRegistration(), this._schedulePrewarm();
  }
  getCardSize() {
    return this._isEditMode ? 1 : 0;
  }
  getGridOptions() {
    return this._isEditMode ? { columns: 12, min_columns: 6, rows: 1 } : { columns: 12, rows: 0 };
  }
  connectedCallback() {
    super.connectedCallback(), this._syncRegistration(), this._checkEditMode(), window.addEventListener("hashchange", this._onLocationChange), window.addEventListener("popstate", this._onLocationChange), window.addEventListener("location-changed", this._onLocationChange), window.addEventListener("m3e-popup-open", this._onPopupOpenEvent), requestAnimationFrame(() => {
      this._checkEditMode(), this._syncContainerLayout(), this._checkTriggerMatch(), this._isDialogPreview ? this._syncEmbeddedCards() : this._schedulePrewarm();
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), tt(this._dialogEl, this._surfaceEl, () => {
      this._isClosing = !1, this._isOpen = !1;
    }), this._prewarmHandle !== null && ("cancelIdleCallback" in window ? window.cancelIdleCallback(this._prewarmHandle) : clearTimeout(this._prewarmHandle), this._prewarmHandle = null), Rs(this._registeredTarget), Jo(this), this._registeredTarget = "", this._restoreAdoptedSiblings(), this._restoreContainerStyles(), window.removeEventListener("hashchange", this._onLocationChange), window.removeEventListener("popstate", this._onLocationChange), window.removeEventListener("location-changed", this._onLocationChange), window.removeEventListener("m3e-popup-open", this._onPopupOpenEvent);
  }
  /**
   * Hass Gate:
   * - While closed on the dashboard, skip ALL Lit re-renders unless the header entity's own
   *   object reference changed (so navigation picker metadata stays fresh at near-zero cost).
   * - While open or in preview, propagate `hass` directly to child cards without re-rendering
   *   the outer popup shell unless the header entity or theme changed.
   */
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_isOpen") || t.has("_isEditMode") || t.has("_isDialogPreview") || t.has("_isSectionGrid"))
      return !0;
    if (t.has("hass") && this.hass) {
      if (this._isClosing) return !1;
      if (this._isOpen || this._isDialogPreview) {
        for (const s of this._cardElements) s.hass = this.hass;
        for (const s of this._editModeElements) s.hass = this.hass;
      }
      const e = this._config?.entity ? this.hass.states[this._config.entity] : void 0, i = t.get("hass");
      return e !== this._prevHeaderEntity ? (this._prevHeaderEntity = e, this._syncRegistration(), this._isOpen || this._isEditMode) : i?.themes?.darkMode !== this.hass.themes?.darkMode ? this._isOpen || this._isEditMode : !1;
    }
    return !1;
  }
  _schedulePrewarm() {
    if (this._isEditMode || this._isOpen || (this._config?.cards?.length ?? 0) === 0 || this._prewarmHandle !== null) return;
    const t = () => {
      this._prewarmHandle = null, !this._isEditMode && !this._isOpen && this._ensureCardInstances(this._config?.cards ?? []);
    };
    "requestIdleCallback" in window ? this._prewarmHandle = window.requestIdleCallback(t, { timeout: 1500 }) : this._prewarmHandle = setTimeout(t, 250);
  }
  _syncRegistration() {
    const t = mt(this._config?.hash);
    t !== this._registeredTarget && (Rs(this._registeredTarget), this._registeredTarget = za(t));
    const e = gt(this.hass, this._entity, this._config?.name);
    Xo(this, this._config?.hash, {
      name: e || void 0,
      icon: this._config?.icon
    });
  }
  _checkEditMode() {
    const t = window.location.search.includes("edit=1");
    let e = !1, i = !1, s = this;
    for (; s; ) {
      if (s instanceof HTMLElement) {
        const a = s.tagName.toLowerCase();
        a === "hui-card-preview" || a === "hui-dialog-edit-card" ? (i = !0, e = !0) : (a === "hui-card-edit-mode" || s.classList.contains("edit-mode")) && (e = !0);
      }
      s = s.parentNode ?? (s instanceof ShadowRoot ? s.host : null);
    }
    const r = t || e;
    (r !== this._isEditMode || i !== this._isDialogPreview) && (this._isEditMode = r, this._isDialogPreview = i, r ? (this._isOpen && this.closePopup(!1), this._restoreAdoptedSiblings(), this._restoreContainerStyles()) : this._syncContainerLayout());
  }
  _findEnclosingContainer() {
    if (this._isDialogPreview) return null;
    let t = this.parentElement;
    for (; t && t.parentElement; ) {
      const e = t.parentElement, i = e.getRootNode();
      if (i instanceof ShadowRoot && i.host) {
        const s = i.host.tagName.toLowerCase();
        if (s === "hui-grid-section") {
          if (e.firstElementChild === t) {
            let r;
            const a = i.host, o = a.getRootNode();
            return o instanceof ShadowRoot && o.host?.tagName.toLowerCase() === "hui-section" ? r = o.host : r = a, { kind: "section", container: e, cardWrapper: t, outerSection: r };
          }
          return null;
        }
        if (s === "hui-vertical-stack-card")
          return e.firstElementChild === t ? { kind: "stack", container: e, cardWrapper: t } : null;
      }
      t = e;
    }
    return null;
  }
  _syncContainerLayout() {
    const t = this._findEnclosingContainer();
    if (this._isSectionGrid = t?.kind === "section", this._isEditMode || this._isOpen || !t) {
      this._restoreContainerStyles();
      return;
    }
    const e = Array.from(t.container.children).filter(
      (i) => i !== t.cardWrapper
    );
    this._hiddenSiblings = e;
    for (const i of e)
      i.style.display = "none";
    t.outerSection && (this._collapsedSection = t.outerSection, t.outerSection.style.position = "fixed", t.outerSection.style.width = "0", t.outerSection.style.height = "0", t.outerSection.style.overflow = "visible", t.outerSection.style.margin = "0", t.outerSection.style.padding = "0", t.outerSection.style.pointerEvents = "none");
  }
  _restoreContainerStyles() {
    for (const t of this._hiddenSiblings)
      t.style.display = "";
    this._hiddenSiblings = [], this._collapsedSection && (this._collapsedSection.style.position = "", this._collapsedSection.style.width = "", this._collapsedSection.style.height = "", this._collapsedSection.style.overflow = "", this._collapsedSection.style.margin = "", this._collapsedSection.style.padding = "", this._collapsedSection.style.pointerEvents = "", this._collapsedSection = void 0);
  }
  _adoptContainerSiblings() {
    if (this._adoptedSiblings.length > 0 || !this._stackPortalEl) return;
    const t = this._findEnclosingContainer();
    if (!t) return;
    this._isSectionGrid = t.kind === "section";
    const e = Array.from(t.container.children).filter(
      (i) => i !== t.cardWrapper
    );
    for (const i of e) {
      const s = i.style.gridColumn;
      if (this._adoptedSiblings.push({
        el: i,
        parent: t.container,
        nextSibling: i.nextSibling,
        prevGridColumn: s
      }), i.style.display = "", t.kind === "section") {
        const r = getComputedStyle(i).getPropertyValue("--column-size").trim();
        r && !i.style.gridColumn && (i.style.gridColumn = `span ${r}`);
      }
      this._stackPortalEl.appendChild(i);
    }
  }
  _restoreAdoptedSiblings() {
    if (this._adoptedSiblings.length !== 0) {
      for (const t of this._adoptedSiblings)
        t.el.style.gridColumn = t.prevGridColumn, t.nextSibling && t.nextSibling.parentNode === t.parent ? t.parent.insertBefore(t.el, t.nextSibling) : t.parent.appendChild(t.el);
      this._adoptedSiblings = [];
    }
  }
  _checkTriggerMatch() {
    if (this._isEditMode) return;
    const t = mt(this._config?.hash);
    if (!t) return;
    const e = window.location.hash.trim().toLowerCase(), i = window.location.pathname.trim().toLowerCase(), s = `${i}${e}`, r = t.startsWith("#") && e === t || t.startsWith("/") && (i === t || s === t);
    r && !this._isOpen ? this.openPopup() : !r && this._isOpen && t.startsWith("#") && this.closePopup(!1);
  }
  async openPopup() {
    if (this._isDialogPreview) return;
    if (this._isOpen && this._dialogEl?.open) {
      let e = !0;
      try {
        e = this._dialogEl.matches(":modal");
      } catch {
      }
      if (e) return;
      this._isOpen = !1, this._isClosing = !1;
    }
    this._isOpen = !0, await this.updateComplete;
    const t = this._dialogEl;
    if (t) {
      const e = mt(this._config?.hash), i = e.startsWith("#") && window.location.hash.trim().toLowerCase() === e;
      Ft(t, this._surfaceEl, {
        pushHistory: !i,
        onRequestClose: () => this.closePopup(!0),
        onForceReset: () => {
          this._isClosing = !1, this._restoreAdoptedSiblings(), this._isOpen = !1, this._syncContainerLayout();
        }
      });
    }
    this._adoptContainerSiblings(), this._syncEmbeddedCards();
  }
  closePopup(t = !0) {
    if (!this._isOpen || this._isClosing) return;
    this._isClosing = !0;
    const e = () => {
      if (this._isClosing = !1, this._restoreAdoptedSiblings(), this._isOpen = !1, this._syncContainerLayout(), t) {
        const i = mt(this._config?.hash);
        i.startsWith("#") && window.location.hash.trim().toLowerCase() === i && window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };
    this._dialogEl ? Vt(this._dialogEl, this._surfaceEl, e) : e();
  }
  _persistPreviewCards(t, e = !0) {
    if (!this._config) return;
    this._config = { ...this._config, cards: t }, this._lastCardsRef = t, this._lastCardsJson = JSON.stringify(t);
    const i = Ki(this._config);
    i ? i.updateCards(t) : this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: !0,
        composed: !0,
        detail: { config: this._config }
      })
    ), e && this._syncEmbeddedCards(!0);
  }
  _buildSortablePreviewContainer(t, e) {
    const i = document.createElement("ha-sortable");
    i.disabled = !1, i.draggableSelector = ".card", i.rollback = !1, i.invertSwap = !0, i.options = {
      delay: 100,
      delayOnTouchOnly: !0,
      invertedSwapThreshold: 0.7
    };
    const s = document.createElement("div");
    s.className = "popup-cards-grid edit-mode", this._editModeElements = [], this._cardWrappers = [];
    for (let l = 0; l < e.length; l++) {
      const d = t[l], c = e[l], { cols: h, rows: u } = qi(d, c), m = document.createElement("div");
      m.className = "card", m.style.gridColumn = `span ${h}`, m.style.gridRow = u ? `span ${u}` : "";
      const f = document.createElement("hui-card-edit-mode");
      f.hass = this.hass, f.lovelace = {
        editMode: !0,
        saveConfig: async () => {
        }
      }, f.path = [0, 0, l], f.hiddenOverlay = !1, f.appendChild(c), this._editModeElements.push(f), this._cardWrappers.push(m), m.appendChild(f), s.appendChild(m);
    }
    const r = document.createElement("button");
    r.type = "button", r.className = "add-card-pill";
    const a = this.hass?.localize?.(
      "ui.panel.lovelace.editor.section.add_card"
    ) || "Add card";
    r.setAttribute("aria-label", a), r.title = a;
    const o = document.createElement("ha-svg-icon");
    o.path = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";
    const n = document.createElement("span");
    return n.textContent = a, r.appendChild(o), r.appendChild(n), r.addEventListener("click", (l) => {
      l.stopPropagation(), Ki(this._config)?.openAddCard();
    }), s.appendChild(r), i.addEventListener("item-moved", (l) => {
      l.stopPropagation();
      const { oldIndex: d, newIndex: c } = l.detail;
      if (typeof d != "number" || typeof c != "number" || d === c || !this._config)
        return;
      const h = [...this._config.cards ?? []], [u] = h.splice(d, 1);
      if (!u) return;
      h.splice(c, 0, u);
      const [m] = this._cardElements.splice(d, 1);
      m && this._cardElements.splice(c, 0, m);
      const [f] = this._cardWrappers.splice(d, 1);
      f && this._cardWrappers.splice(c, 0, f);
      const [v] = this._editModeElements.splice(d, 1);
      v && this._editModeElements.splice(c, 0, v);
      for (let _ = 0; _ < this._editModeElements.length; _++)
        this._editModeElements[_].path = [0, 0, _];
      this._persistPreviewCards(h, !1);
    }), i.addEventListener("drag-start", () => {
      for (const l of this._editModeElements) l.hiddenOverlay = !0;
    }), i.addEventListener("drag-end", () => {
      for (const l of this._editModeElements) l.hiddenOverlay = !1;
    }), i.addEventListener("ll-edit-card", (l) => {
      l.stopPropagation();
      const d = l.detail?.path?.[2];
      typeof d == "number" && Ki(this._config)?.openEditCard(d);
    }), i.addEventListener("ll-duplicate-card", (l) => {
      l.stopPropagation();
      const d = l.detail?.path?.[2];
      if (typeof d != "number" || !this._config?.cards?.[d]) return;
      const c = [...this._config.cards];
      c.splice(d + 1, 0, JSON.parse(JSON.stringify(c[d]))), this._persistPreviewCards(c, !0);
    }), i.addEventListener("ll-delete-card", (l) => {
      l.stopPropagation();
      const d = l.detail?.path?.[2];
      if (typeof d != "number" || !this._config?.cards) return;
      const c = [...this._config.cards];
      c.splice(d, 1), this._persistPreviewCards(c, !0);
    }), i.addEventListener("ll-copy-card", (l) => {
      l.stopPropagation();
      const d = l.detail?.path?.[2], c = typeof d == "number" ? this._config?.cards?.[d] : void 0;
      c && $i(c);
    }), i.addEventListener("ll-cut-card", (l) => {
      l.stopPropagation();
      const d = l.detail?.path?.[2], c = typeof d == "number" ? this._config?.cards?.[d] : void 0;
      if (!c || typeof d != "number" || !this._config?.cards) return;
      $i(c);
      const h = [...this._config.cards];
      h.splice(d, 1), this._persistPreviewCards(h, !0);
    }), i.addEventListener("ll-paste-card", (l) => {
      l.stopPropagation();
      const d = l.detail?.path?.[2], c = kr();
      if (!c) return;
      const h = [...this._config?.cards ?? []], u = typeof d == "number" ? Math.min(d + 1, h.length) : h.length;
      h.splice(u, 0, c), this._persistPreviewCards(h, !0);
    }), i.addEventListener("ll-change-grid-options", (l) => {
      l.stopPropagation();
      const d = l.detail, c = d?.path?.[2], h = d?.gridOptions;
      if (typeof c != "number" || !h || !this._config?.cards?.[c]) return;
      const u = [...this._config.cards], m = {
        ...u[c],
        grid_options: {
          ...u[c].grid_options ?? {},
          ...h
        }
      };
      u[c] = m;
      const f = this._cardWrappers[c];
      if (f) {
        const { cols: v, rows: _ } = qi(m, this._cardElements[c]);
        f.style.gridColumn = `span ${v}`, f.style.gridRow = _ ? `span ${_}` : "";
      }
      this._persistPreviewCards(u, !1);
    }), i.addEventListener("ll-move-to-section", (l) => {
      l.stopPropagation();
    }), i.appendChild(s), i;
  }
  async _ensureCardInstances(t) {
    const e = JSON.stringify(t);
    if (e === this._lastCardsJson && this._cardElements.length === t.length)
      return this._cardElements;
    this._lastCardsRef = t, this._lastCardsJson = e;
    const i = await ln(), s = [];
    for (const r of t)
      try {
        let a = null;
        i?.createCardElement ? a = await i.createCardElement(r) : r.type?.startsWith("custom:") && (a = document.createElement(r.type.slice(7)), a.setConfig?.(r)), a && (this.hass && (a.hass = this.hass), s.push(a));
      } catch {
      }
    return this._cardElements = s, s;
  }
  async _syncEmbeddedCards(t = !1) {
    const e = this._config?.cards ?? [], i = this._isDialogPreview ? this._previewHostEl : this._cardsHostEl;
    if (!i) return;
    const r = e !== this._lastCardsRef && JSON.stringify(e) !== this._lastCardsJson, a = this._lastBuildWasPreview !== this._isDialogPreview;
    if (t || r || a || i.childElementCount === 0) {
      this._lastBuildWasPreview = this._isDialogPreview;
      const n = await this._ensureCardInstances(e);
      if (this._isDialogPreview) {
        const l = this._buildSortablePreviewContainer(e, n);
        i.replaceChildren(l);
      } else {
        this._editModeElements = [], this._cardWrappers = [];
        const l = document.createElement("div");
        l.className = "popup-cards-grid";
        for (let d = 0; d < n.length; d++) {
          const { cols: c, rows: h } = qi(e[d], n[d]), u = document.createElement("div");
          u.className = "card", u.style.gridColumn = `span ${c}`, h && (u.style.gridRow = `span ${h}`), u.appendChild(n[d]), l.appendChild(u);
        }
        i.replaceChildren(l);
      }
    }
    if (this.hass) {
      for (const n of this._cardElements) n.hass = this.hass;
      for (const n of this._editModeElements) n.hass = this.hass;
    }
  }
  updated(t) {
    t.has("_config") && this._syncRegistration(), (this._isOpen || this._isDialogPreview) && (t.has("_config") || t.has("_isOpen") || t.has("_isDialogPreview")) && this._syncEmbeddedCards();
  }
  get _entity() {
    if (!(!this.hass || !this._config?.entity))
      return this.hass.states[this._config.entity];
  }
  get _isEntityActive() {
    const t = String(this._entity?.state ?? "").toLowerCase();
    return nn.has(t);
  }
  _onHeaderActionClick() {
    if (!this.hass || !this._config?.entity) return;
    const t = this._config.entity, e = t.split(".")[0];
    if (navigator.vibrate?.(10), e === "button" || e === "input_button") {
      this.hass.callService(e, "press", { entity_id: t });
      return;
    }
    if (e === "script" || e === "scene") {
      this.hass.callService(e, "turn_on", { entity_id: t });
      return;
    }
    if (e === "lock") {
      const i = this._entity?.state === "locked";
      this.hass.callService("lock", i ? "unlock" : "lock", { entity_id: t });
      return;
    }
    if ([
      "light",
      "switch",
      "fan",
      "input_boolean",
      "cover",
      "media_player",
      "climate",
      "remote",
      "humidifier"
    ].includes(e)) {
      this.hass.callService(e, "toggle", { entity_id: t });
      return;
    }
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: !0,
        composed: !0,
        detail: { entityId: t }
      })
    );
  }
  _renderHeaderIcon() {
    const t = this._entity, e = this._config?.icon?.trim();
    if (e && typeof customElements < "u" && customElements.get("ha-icon"))
      return p`<ha-icon .icon=${e}></ha-icon>`;
    if (this._config?.use_entity_icon && t && typeof customElements < "u") {
      if (customElements.get("ha-state-icon"))
        return p`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`;
      if (t.attributes.icon && customElements.get("ha-icon"))
        return p`<ha-icon .icon=${t.attributes.icon}></ha-icon>`;
    }
    return ue(t, this._isEntityActive);
  }
  _renderHeaderBar(t) {
    const e = this._entity, i = this._isEntityActive, s = gt(this.hass, e, this._config?.name) || this._config?.hash || "Pop-up", r = !!this._config?.entity && this._config?.show_header_button !== !1, o = !!e && this._config?.show_state !== !1 && e ? this.hass && typeof this.hass.formatEntityState == "function" ? this.hass.formatEntityState(e) : String(e.state ?? "") : "";
    return p`
      <header class="dialog-header ${t ? "is-preview" : ""}">
        <!-- Close (X) ALWAYS on the left per M3E guidelines -->
        <button
          type="button"
          class="close-btn"
          aria-label="Chiudi"
          @click=${() => t ? void 0 : this.closePopup(!0)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"
            />
          </svg>
        </button>

        <div class="dialog-title-wrap">
          <span class="dialog-title">${s}</span>
          ${o || t && !this._isDialogPreview ? p`
                <span class="dialog-sub">
                  ${o}${o && t && !this._isDialogPreview ? " · " : ""}${t && !this._isDialogPreview ? this._config?.hash || "#popup" : ""}
                </span>
              ` : g}
        </div>

        <!-- Optional Entity Action Button ALWAYS on the right -->
        ${r ? p`
              <button
                type="button"
                class="header-action-btn ${i ? "is-active" : ""}"
                aria-label=${s}
                aria-pressed=${String(i)}
                @click=${() => this._onHeaderActionClick()}
              >
                ${this._renderHeaderIcon()}
              </button>
            ` : g}
      </header>
    `;
  }
  render() {
    return this._config ? this._isDialogPreview ? p`
        <div class="editor-preview-surface">
          ${this._renderHeaderBar(!0)}
          <div class="popup-body">
            <div class="preview-cards-host"></div>
          </div>
        </div>
      ` : p`
      ${this._isEditMode ? p`<div class="edit-header-host">${this._renderHeaderBar(!0)}</div>` : g}

      <dialog
        class="m3e-dialog m3e-popup-dialog"
        @click=${(t) => {
      t.target === this._dialogEl && this.closePopup(!0);
    }}
        @cancel=${(t) => {
      t.preventDefault(), this.closePopup(!0);
    }}
        @touchmove=${Bt}
      >
        <div class="m3e-dialog-surface dialog-surface">
          ${this._renderHeaderBar(!1)}

          <div class="popup-body">
            <div class="cards-host"></div>
            <div class="stack-portal ${this._isSectionGrid ? "is-section-grid" : ""}"></div>
          </div>
        </div>
      </dialog>
    ` : g;
  }
};
nt.styles = [
  K,
  fr,
  B`
      :host {
        display: block;
        height: auto;
      }

      .editor-preview-surface {
        background: var(--md-sys-color-surface, #131316);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        border-radius: 28px;
        padding: 18px 18px 20px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .edit-header-host {
        display: flex;
        align-items: center;
        min-height: 56px;
        height: 100%;
        padding: 4px 6px;
        box-sizing: border-box;
      }

      .edit-header-host .dialog-header {
        width: 100%;
      }

      dialog.m3e-popup-dialog {
        --m3e-dialog-max-width: 460px;
        --m3e-dialog-mobile-max-height: 100dvh;
      }

      .dialog-header {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .close-btn {
        flex: 0 0 40px;
        width: 40px;
        height: 40px;
        border: 0;
        padding: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        transition:
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .close-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .close-btn:active {
        transform: scale(0.92);
      }

      .close-btn svg {
        width: 22px;
        height: 22px;
      }

      .dialog-title-wrap {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 1px;
      }

      .dialog-title {
        font-size: 20px;
        font-weight: 500;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .dialog-sub {
        font-size: 12.5px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .header-action-btn {
        flex: 0 0 42px;
        width: 42px;
        height: 42px;
        border: 0;
        padding: 0;
        border-radius: 50%;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        display: grid;
        place-items: center;
        cursor: pointer;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .header-action-btn.is-active {
        border-radius: 14px;
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .header-action-btn:active {
        transform: scale(0.92);
      }

      .header-action-btn svg,
      .header-action-btn ha-icon,
      .header-action-btn ha-state-icon {
        width: 21px;
        height: 21px;
        --mdc-icon-size: 21px;
      }

      .popup-body {
        display: flex;
        flex-direction: column;
        gap: 12px;
        --ha-card-background: var(--md-sys-color-surface-container-high, #24252d);
        --ha-card-box-shadow: none;
        --ha-card-border-width: 0px;
        --m3e-card-border-radius: 24px;
      }

      .popup-cards-grid {
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        grid-auto-rows: minmax(56px, auto);
        gap: 10px;
        align-items: stretch;
      }

      .popup-cards-grid > .card {
        position: relative;
        min-width: 0;
        display: flex;
        flex-direction: column;
      }

      .popup-cards-grid > .card > *,
      .popup-cards-grid hui-card-edit-mode {
        position: relative;
        display: block;
        width: 100%;
        height: 100%;
      }

      /* Material 3 Expressive Tonal Pill "+ Add card" button */
      .add-card-pill {
        grid-column: 1 / -1;
        width: 100%;
        height: 52px;
        margin-top: 6px;
        border: 0;
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
        font: inherit;
        font-size: 14.5px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          filter var(--m3e-spring-effects-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .add-card-pill:hover {
        filter: brightness(1.07);
      }

      .add-card-pill:active {
        transform: scale(0.97);
        border-radius: 18px;
      }

      .add-card-pill ha-svg-icon {
        --mdc-icon-size: 20px;
        display: inline-flex;
      }

      .stack-portal {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .stack-portal.is-section-grid {
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 10px;
        align-items: stretch;
      }

      .stack-portal.is-section-grid > * {
        grid-column: span var(--column-size, 12);
      }

      .cards-host:empty,
      .stack-portal:empty {
        display: none;
      }
    `
];
vt([
  A({ attribute: !1 })
], nt.prototype, "hass", 2);
vt([
  b()
], nt.prototype, "_config", 2);
vt([
  b()
], nt.prototype, "_isOpen", 2);
vt([
  b()
], nt.prototype, "_isEditMode", 2);
vt([
  b()
], nt.prototype, "_isDialogPreview", 2);
vt([
  b()
], nt.prototype, "_isSectionGrid", 2);
vt([
  z("dialog.m3e-popup-dialog")
], nt.prototype, "_dialogEl", 2);
vt([
  z(".dialog-surface")
], nt.prototype, "_surfaceEl", 2);
vt([
  z(".cards-host")
], nt.prototype, "_cardsHostEl", 2);
vt([
  z(".preview-cards-host")
], nt.prototype, "_previewHostEl", 2);
vt([
  z(".stack-portal")
], nt.prototype, "_stackPortalEl", 2);
nt = vt([
  U("m3e-popup-card")
], nt);
const cn = {
  androidtv_remote: {
    commands: {
      dpad_up: "DPAD_UP",
      dpad_down: "DPAD_DOWN",
      dpad_left: "DPAD_LEFT",
      dpad_right: "DPAD_RIGHT",
      dpad_center: "DPAD_CENTER",
      back: "BACK",
      home: "HOME",
      assist: "ASSIST",
      volume_up: "VOLUME_UP",
      volume_down: "VOLUME_DOWN",
      mute: "MUTE",
      unmute: "MUTE",
      power_on: "POWER",
      power_off: "POWER",
      play: "MEDIA_PLAY",
      pause: "MEDIA_PAUSE",
      prev: "MEDIA_PREVIOUS",
      next: "MEDIA_NEXT",
      ch_up: "CHANNEL_UP",
      ch_down: "CHANNEL_DOWN"
    }
  },
  androidtv: {
    commands: {
      dpad_up: "UP",
      dpad_down: "DOWN",
      dpad_left: "LEFT",
      dpad_right: "RIGHT",
      dpad_center: "CENTER",
      back: "BACK",
      home: "HOME",
      assist: "SEARCH",
      volume_up: "VOLUME_UP",
      volume_down: "VOLUME_DOWN",
      mute: "MUTE",
      unmute: "MUTE",
      power_on: "POWER",
      power_off: "POWER",
      play: "MEDIA_PLAY",
      pause: "MEDIA_PAUSE",
      prev: "MEDIA_PREVIOUS",
      next: "MEDIA_NEXT",
      ch_up: "CHANNEL_UP",
      ch_down: "CHANNEL_DOWN"
    }
  },
  firetv: {
    commands: {
      dpad_up: "UP",
      dpad_down: "DOWN",
      dpad_left: "LEFT",
      dpad_right: "RIGHT",
      dpad_center: "CENTER",
      back: "BACK",
      home: "HOME",
      assist: "SEARCH",
      volume_up: "VOLUME_UP",
      volume_down: "VOLUME_DOWN",
      mute: "MUTE",
      unmute: "MUTE",
      power_on: "POWER",
      power_off: "POWER",
      play: "MEDIA_PLAY",
      pause: "MEDIA_PAUSE",
      prev: "MEDIA_PREVIOUS",
      next: "MEDIA_NEXT"
    }
  },
  apple_tv: {
    commands: {
      dpad_up: "up",
      dpad_down: "down",
      dpad_left: "left",
      dpad_right: "right",
      dpad_center: "select",
      back: "menu",
      home: "home",
      assist: "top_menu",
      volume_up: "volume_up",
      volume_down: "volume_down",
      power_on: "wakeup",
      power_off: "suspend",
      play: "play",
      pause: "pause",
      prev: "previous",
      next: "next"
    }
  },
  webostv: {
    service: "webostv.button",
    paramKey: "button",
    commands: {
      dpad_up: "UP",
      dpad_down: "DOWN",
      dpad_left: "LEFT",
      dpad_right: "RIGHT",
      dpad_center: "ENTER",
      back: "BACK",
      home: "HOME",
      assist: "MENU",
      volume_up: "VOLUMEUP",
      volume_down: "VOLUMEDOWN",
      mute: "MUTE",
      unmute: "MUTE",
      play: "PLAY",
      pause: "PAUSE",
      prev: "REWIND",
      next: "FASTFORWARD",
      ch_up: "CHANNELUP",
      ch_down: "CHANNELDOWN"
    }
  },
  samsungtv: {
    commands: {
      dpad_up: "KEY_UP",
      dpad_down: "KEY_DOWN",
      dpad_left: "KEY_LEFT",
      dpad_right: "KEY_RIGHT",
      dpad_center: "KEY_ENTER",
      back: "KEY_RETURN",
      home: "KEY_HOME",
      assist: "KEY_MENU",
      volume_up: "KEY_VOLUP",
      volume_down: "KEY_VOLDOWN",
      mute: "KEY_MUTE",
      unmute: "KEY_MUTE",
      power_on: "KEY_POWER",
      power_off: "KEY_POWER",
      play: "KEY_PLAY",
      pause: "KEY_PAUSE",
      prev: "KEY_REWIND",
      next: "KEY_FF",
      ch_up: "KEY_CHUP",
      ch_down: "KEY_CHDOWN"
    }
  },
  samsungtv_smart: {
    commands: {
      dpad_up: "KEY_UP",
      dpad_down: "KEY_DOWN",
      dpad_left: "KEY_LEFT",
      dpad_right: "KEY_RIGHT",
      dpad_center: "KEY_ENTER",
      back: "KEY_RETURN",
      home: "KEY_HOME",
      assist: "KEY_MENU",
      volume_up: "KEY_VOLUP",
      volume_down: "KEY_VOLDOWN",
      mute: "KEY_MUTE",
      unmute: "KEY_MUTE",
      power_on: "KEY_POWER",
      power_off: "KEY_POWER",
      play: "KEY_PLAY",
      pause: "KEY_PAUSE",
      prev: "KEY_REWIND",
      next: "KEY_FF",
      ch_up: "KEY_CHUP",
      ch_down: "KEY_CHDOWN"
    }
  },
  samsungtv_tizen: {
    commands: {
      dpad_up: "KEY_UP",
      dpad_down: "KEY_DOWN",
      dpad_left: "KEY_LEFT",
      dpad_right: "KEY_RIGHT",
      dpad_center: "KEY_ENTER",
      back: "KEY_RETURN",
      home: "KEY_HOME",
      assist: "KEY_MENU",
      volume_up: "KEY_VOLUP",
      volume_down: "KEY_VOLDOWN",
      mute: "KEY_MUTE",
      unmute: "KEY_MUTE",
      power_on: "KEY_POWER",
      power_off: "KEY_POWER",
      play: "KEY_PLAY",
      pause: "KEY_PAUSE",
      prev: "KEY_REWIND",
      next: "KEY_FF",
      ch_up: "KEY_CHUP",
      ch_down: "KEY_CHDOWN"
    }
  },
  braviatv: {
    commands: {
      dpad_up: "Up",
      dpad_down: "Down",
      dpad_left: "Left",
      dpad_right: "Right",
      dpad_center: "Confirm",
      back: "Return",
      home: "Home",
      assist: "GoogleAssistant",
      volume_up: "VolumeUp",
      volume_down: "VolumeDown",
      mute: "Mute",
      unmute: "Mute",
      power_on: "WakeUp",
      power_off: "Sleep",
      play: "Play",
      pause: "Pause",
      prev: "Prev",
      next: "Next",
      ch_up: "ChannelUp",
      ch_down: "ChannelDown"
    }
  },
  roku: {
    commands: {
      dpad_up: "up",
      dpad_down: "down",
      dpad_left: "left",
      dpad_right: "right",
      dpad_center: "select",
      back: "back",
      home: "home",
      assist: "search",
      volume_up: "volume_up",
      volume_down: "volume_down",
      mute: "volume_mute",
      unmute: "volume_mute",
      power_on: "power",
      power_off: "power",
      play: "play",
      pause: "play",
      prev: "rev",
      next: "fwd",
      ch_up: "channel_up",
      ch_down: "channel_down"
    }
  },
  philips_js: {
    commands: {
      dpad_up: "CursorUp",
      dpad_down: "CursorDown",
      dpad_left: "CursorLeft",
      dpad_right: "CursorRight",
      dpad_center: "Confirm",
      back: "Back",
      home: "Home",
      assist: "Search",
      volume_up: "VolumeUp",
      volume_down: "VolumeDown",
      mute: "Mute",
      unmute: "Mute",
      power_on: "Standby",
      power_off: "Standby",
      play: "Play",
      pause: "Pause",
      prev: "Previous",
      next: "Next",
      ch_up: "ChannelStepUp",
      ch_down: "ChannelStepDown"
    }
  },
  panasonic_viera: {
    commands: {
      dpad_up: "NRC_UP-ONOFF",
      dpad_down: "NRC_DOWN-ONOFF",
      dpad_left: "NRC_LEFT-ONOFF",
      dpad_right: "NRC_RIGHT-ONOFF",
      dpad_center: "NRC_ENTER-ONOFF",
      back: "NRC_RETURN-ONOFF",
      home: "NRC_HOME-ONOFF",
      assist: "NRC_MENU-ONOFF",
      volume_up: "NRC_VOLUP-ONOFF",
      volume_down: "NRC_VOLDOWN-ONOFF",
      mute: "NRC_MUTE-ONOFF",
      unmute: "NRC_MUTE-ONOFF",
      power_on: "NRC_POWER-ONOFF",
      power_off: "NRC_POWER-ONOFF",
      play: "NRC_PLAY-ONOFF",
      pause: "NRC_PAUSE-ONOFF",
      prev: "NRC_SKIP_PREV-ONOFF",
      next: "NRC_SKIP_NEXT-ONOFF",
      ch_up: "NRC_CH_UP-ONOFF",
      ch_down: "NRC_CH_DOWN-ONOFF"
    }
  }
}, dn = {
  pause: 1,
  volume_up: 1024,
  volume_down: 1024,
  mute: 8,
  unmute: 8,
  prev: 16,
  next: 32,
  power_on: 128,
  power_off: 256,
  play: 16384
}, pn = {
  volume_up: { service: "volume_up" },
  volume_down: { service: "volume_down" },
  mute: { service: "volume_mute", data: { is_volume_muted: !0 } },
  unmute: { service: "volume_mute", data: { is_volume_muted: !1 } },
  power_on: { service: "turn_on" },
  power_off: { service: "turn_off" },
  play: { service: "media_play" },
  pause: { service: "media_pause" },
  prev: { service: "media_previous_track" },
  next: { service: "media_next_track" }
}, hn = {
  dpad_up: "DPAD_UP",
  dpad_down: "DPAD_DOWN",
  dpad_left: "DPAD_LEFT",
  dpad_right: "DPAD_RIGHT",
  dpad_center: "DPAD_CENTER",
  back: "BACK",
  home: "HOME",
  assist: "ASSIST",
  volume_up: "VolumeUp",
  volume_down: "VolumeDown",
  mute: "Mute",
  unmute: "Mute",
  power_on: "PowerOn",
  power_off: "PowerOff",
  play: "Play",
  pause: "Pause",
  prev: "Previous",
  next: "Next",
  ch_up: "ChannelUp",
  ch_down: "ChannelDown"
};
function ft(t, e, i) {
  if (e.startsWith(`${i}.`)) return e;
  const s = t.entities?.[e]?.device_id;
  if (!(!s || !t.entities)) {
    for (const [r, a] of Object.entries(t.entities))
      if (a.device_id === s && r.startsWith(`${i}.`) && t.states[r])
        return r;
  }
}
function un(t, e, i) {
  const s = t.entities?.[e]?.device_id;
  if (!s || !t.entities) return;
  const a = {
    dpad_up: ["dpad_up", "nav_up", "_up"],
    dpad_down: ["dpad_down", "nav_down", "_down"],
    dpad_left: ["dpad_left", "nav_left", "_left"],
    dpad_right: ["dpad_right", "nav_right", "_right"],
    dpad_center: ["dpad_center", "select", "enter", "_ok"],
    back: ["back", "return"],
    home: ["home"],
    assist: ["assist", "voice", "search", "menu"],
    volume_up: ["volume_up", "vol_up", "vol+"],
    volume_down: ["volume_down", "vol_down", "vol-"],
    mute: ["mute"],
    unmute: ["unmute", "mute"],
    power_on: ["power_on", "turn_on", "power"],
    power_off: ["power_off", "turn_off", "standby", "power"],
    play: ["play"],
    pause: ["pause"],
    prev: ["previous", "prev", "rewind"],
    next: ["next", "forward"],
    ch_up: ["channel_up", "ch_up", "prog_up"],
    ch_down: ["channel_down", "ch_down", "prog_down"]
  }[i] ?? [];
  for (const [o, n] of Object.entries(t.entities)) {
    if (n.device_id !== s || !o.startsWith("button.")) continue;
    const l = o.toLowerCase();
    if (a.some((d) => l.includes(d))) return o;
  }
}
function fs(t, e, i, s, r, a) {
  const o = a?.trim() || void 0, n = (o?.startsWith("remote.") ? o : void 0) || ft(t, e, "remote"), l = (o?.startsWith("media_player.") ? o : void 0) || ft(t, e, "media_player"), d = l ? t.states[l] : void 0, c = s?.[i]?.trim();
  if (c) {
    if (c.startsWith("button.") || c.startsWith("input_button.")) {
      t.callService(c.split(".")[0], "press", { entity_id: c });
      return;
    }
    if (c.startsWith("script.")) {
      t.callService("script", "turn_on", { entity_id: c });
      return;
    }
    if (c.startsWith("switch.")) {
      t.callService("switch", i === "power_off" ? "turn_off" : "turn_on", {
        entity_id: c
      });
      return;
    }
    const v = n || e;
    if (v.startsWith("remote.")) {
      const _ = { entity_id: v, command: c };
      r?.trim() && (_.device = r.trim()), t.callService("remote", "send_command", _);
      return;
    }
  }
  const h = pn[i];
  if (d && h) {
    const v = Number(d.attributes.supported_features ?? 0), _ = dn[i] ?? 0;
    if (v === 0 || _ === 0 || (v & _) !== 0) {
      t.callService("media_player", h.service, {
        entity_id: d.entity_id,
        ...h.data ?? {}
      });
      return;
    }
  }
  const u = ((n ? t.entities?.[n]?.platform : void 0) || (l ? t.entities?.[l]?.platform : void 0) || t.entities?.[e]?.platform || "").toLowerCase(), m = cn[u];
  if (m) {
    if (m.service === "webostv.button" && l && m.commands[i]) {
      t.callService("webostv", "button", {
        entity_id: l,
        [m.paramKey ?? "button"]: m.commands[i]
      });
      return;
    }
    if (n && (i === "power_on" || i === "power_off") && u === "apple_tv") {
      t.callService("remote", i === "power_on" ? "turn_on" : "turn_off", {
        entity_id: n
      });
      return;
    }
    const v = m.commands[i];
    if (n && v) {
      const _ = { entity_id: n, command: v };
      r?.trim() && (_.device = r.trim()), t.callService("remote", "send_command", _);
      return;
    }
  }
  const f = un(t, e, i);
  if (f) {
    t.callService("button", "press", { entity_id: f });
    return;
  }
  if (d && (i === "ch_up" || i === "ch_down")) {
    t.callService(
      "media_player",
      i === "ch_up" ? "media_next_track" : "media_previous_track",
      { entity_id: d.entity_id }
    );
    return;
  }
  if (n) {
    if ((i === "power_on" || i === "power_off") && !r?.trim()) {
      t.callService("remote", i === "power_on" ? "turn_on" : "turn_off", {
        entity_id: n
      });
      return;
    }
    const v = {
      entity_id: n,
      command: hn[i]
    };
    r?.trim() && (v.device = r.trim()), t.callService("remote", "send_command", v);
  }
}
function tr(t, e, i, s, r, a) {
  const o = i.action_type || (i.command?.trim() ? "remote_command" : i.entity?.trim() ? "entity" : i.value?.trim() && !i.player_action ? "source" : "player");
  if (o === "player" && i.player_action) {
    fs(
      t,
      e,
      i.player_action,
      s,
      i.device || r,
      a
    );
    return;
  }
  if (o === "source" && i.value?.trim()) {
    const n = i.entity?.trim() || ft(t, e, "media_player");
    n && t.callService("media_player", "select_source", {
      entity_id: n,
      source: i.value.trim()
    });
    return;
  }
  if ((o === "remote_command" || o === "ir_command") && i.command?.trim()) {
    const n = i.remote_entity?.trim() || void 0, l = a?.trim() || void 0, d = n || (i.entity?.trim().startsWith("remote.") ? i.entity.trim() : void 0) || (l?.startsWith("remote.") ? l : void 0) || ft(t, e, "remote"), c = (l?.startsWith("media_player.") ? l : void 0) || ft(t, e, "media_player");
    if (o === "remote_command" && !n && ((d ? t.entities?.[d]?.platform : void 0) || (c ? t.entities?.[c]?.platform : void 0) || t.entities?.[e]?.platform || "").toLowerCase() === "webostv" && c) {
      t.callService("webostv", "button", {
        entity_id: c,
        button: i.command.trim()
      });
      return;
    }
    if (d) {
      const h = {
        entity_id: d,
        command: i.command.trim()
      }, u = (i.device || r)?.trim();
      u && (h.device = u), t.callService("remote", "send_command", h);
    }
    return;
  }
  if (o === "entity" && i.entity?.trim()) {
    const n = i.entity.trim(), l = n.split(".")[0], d = i.entity_action || "auto";
    if (l === "button" || l === "input_button") {
      t.callService(l, "press", { entity_id: n });
      return;
    }
    if (l === "script" || l === "scene") {
      t.callService(l, "turn_on", { entity_id: n });
      return;
    }
    if ((l === "input_select" || l === "select") && (d === "select_option" || i.value?.trim())) {
      i.value?.trim() && t.callService(l, "select_option", {
        entity_id: n,
        option: i.value.trim()
      });
      return;
    }
    if (l === "media_player" && i.value?.trim() && d === "auto") {
      t.callService("media_player", "select_source", {
        entity_id: n,
        source: i.value.trim()
      });
      return;
    }
    if (d === "turn_on" || d === "turn_off" || d === "toggle") {
      t.callService(l, d, { entity_id: n });
      return;
    }
    t.callService(l, "toggle", { entity_id: n });
  }
}
function er(t, e, i, s) {
  const r = i.action_type || (i.command?.trim() ? "remote_command" : i.entity?.trim() ? "entity" : i.value?.trim() && !i.player_action ? "source" : "player");
  if (r === "source" && i.value?.trim()) {
    const l = s?.trim() || i.entity?.trim() || ft(t, e, "media_player"), d = l ? t.states[l] : void 0, c = String(d?.attributes.source ?? "").trim().toLowerCase();
    return c !== "" && c === i.value.trim().toLowerCase();
  }
  if (r === "player" && i.player_action && !s) {
    const l = ft(t, e, "media_player"), d = (l ? t.states[l] : void 0) ?? t.states[e];
    if (!d) return !1;
    const c = String(d.state ?? "").toLowerCase();
    return i.player_action === "mute" ? d.attributes.is_volume_muted === !0 : i.player_action === "unmute" ? d.attributes.is_volume_muted === !1 : i.player_action === "play" ? c === "playing" : i.player_action === "pause" ? c === "paused" : i.player_action === "power_on" ? c !== "" && c !== "off" && c !== "standby" && c !== "unavailable" && c !== "unknown" : i.player_action === "power_off" ? c === "off" || c === "standby" : !1;
  }
  const a = s?.trim() || i.entity?.trim();
  if (!a) return !1;
  const o = t.states[a];
  if (!o) return !1;
  const n = String(o.state ?? "").toLowerCase();
  return n === "unavailable" || n === "unknown" ? !1 : i.active_state?.trim() ? n === i.active_state.trim().toLowerCase() : i.value?.trim() && (a.startsWith("input_select.") || a.startsWith("select.")) ? n === i.value.trim().toLowerCase() : i.entity_action === "turn_off" ? n === "off" || n === "standby" : ["on", "playing", "home", "open", "active", "true"].includes(n);
}
var mn = Object.defineProperty, fn = Object.getOwnPropertyDescriptor, zi = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? fn(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && mn(e, i, r), r;
};
const gn = [
  { value: "player", label: "Azione Player / Remote" },
  { value: "entity", label: "Entità / Script / Switch" },
  { value: "ir_command", label: "IR Command (Trasmettitore Remote)" },
  { value: "remote_command", label: "Comando Remote custom" },
  { value: "source", label: "Sorgente / App (Source)" }
], _n = [
  { value: "mute", label: "Mute" },
  { value: "unmute", label: "Unmute" },
  { value: "power_on", label: "Accendi (Power On)" },
  { value: "power_off", label: "Spegni (Power Off)" },
  { value: "play", label: "Play" },
  { value: "pause", label: "Pause" },
  { value: "prev", label: "Precedente" },
  { value: "next", label: "Successivo" },
  { value: "volume_up", label: "Volume +" },
  { value: "volume_down", label: "Volume −" },
  { value: "ch_up", label: "Canale +" },
  { value: "ch_down", label: "Canale −" },
  { value: "back", label: "Indietro (Back)" },
  { value: "home", label: "Home" },
  { value: "assist", label: "Assist / Ricerca" },
  { value: "dpad_center", label: "OK / Seleziona" }
], vn = [
  { value: "auto", label: "Automatico (toggle / press / script)" },
  { value: "toggle", label: "Toggle" },
  { value: "turn_on", label: "Turn On" },
  { value: "turn_off", label: "Turn Off" },
  { value: "select_option", label: "Select Option (input_select)" }
];
function ir(t) {
  const e = t.action_type || "entity", i = [
    {
      type: "grid",
      name: "",
      schema: [
        { name: "label", selector: { text: {} } },
        { name: "icon", selector: { icon: {} } }
      ]
    },
    {
      name: "action_type",
      selector: {
        select: { mode: "dropdown", options: gn }
      }
    }
  ];
  return e === "player" ? i.push({
    name: "player_action",
    selector: {
      select: { mode: "dropdown", options: _n }
    }
  }) : e === "entity" ? i.push(
    { name: "entity", selector: { entity: {} } },
    {
      type: "grid",
      name: "",
      schema: [
        {
          name: "entity_action",
          selector: {
            select: { mode: "dropdown", options: vn }
          }
        },
        { name: "value", selector: { text: {} } }
      ]
    }
  ) : e === "remote_command" || e === "ir_command" ? i.push(
    {
      name: "remote_entity",
      selector: { entity: { domain: "remote" } }
    },
    {
      type: "grid",
      name: "",
      schema: [
        { name: "command", selector: { text: {} } },
        { name: "device", selector: { text: {} } }
      ]
    }
  ) : e === "source" && i.push({ name: "value", selector: { text: {} } }), i;
}
let xe = class extends H {
  constructor() {
    super(...arguments), this.controls = [], this._expandedIdx = null, this._computeLabel = (t) => ({
      label: "Etichetta",
      icon: "Icona (opzionale)",
      action_type: "Tipo azione",
      player_action: "Azione Player / Remote",
      entity: "Entità / Script",
      remote_entity: "Entità Remote / Trasmettitore (opzionale)",
      entity_action: "Servizio entità",
      value: "Valore (Sorgente / Opzione)",
      command: "Comando IR / Remote (es. NETFLIX, KEY_HDMI, VolUp)",
      device: "Device ID (opzionale)",
      state_entity: "Entità stato attivo (opzionale)",
      active_state: "Stato attivo (es. on, off, Cinema)",
      selector_attribute: "Lista opzioni"
    })[t.name] ?? t.name;
  }
  _emit(t) {
    this.dispatchEvent(
      new CustomEvent("controls-changed", {
        bubbles: !0,
        composed: !0,
        detail: { controls: t }
      })
    );
  }
  _addButton() {
    const t = [
      ...this.controls,
      {
        type: "button",
        label: "Nuovo pulsante",
        action_type: "entity",
        entity_action: "auto"
      }
    ];
    this._expandedIdx = t.length - 1, this._emit(t);
  }
  _addSegmented() {
    const t = [
      ...this.controls,
      {
        type: "segmented",
        segments: [
          { label: "Opzione 1", action_type: "entity", entity_action: "turn_on", active_state: "on" },
          { label: "Opzione 2", action_type: "entity", entity_action: "turn_off", active_state: "off" }
        ]
      }
    ];
    this._expandedIdx = t.length - 1, this._emit(t);
  }
  _addSelector() {
    const t = [
      ...this.controls,
      {
        type: "selector",
        label: "Selettore",
        selector_attribute: "auto"
      }
    ];
    this._expandedIdx = t.length - 1, this._emit(t);
  }
  _removeControl(t) {
    const e = this.controls.filter((i, s) => s !== t);
    this._expandedIdx === t ? this._expandedIdx = null : this._expandedIdx !== null && this._expandedIdx > t && this._expandedIdx--, this._emit(e);
  }
  _moveControl(t, e) {
    const i = t + e;
    if (i < 0 || i >= this.controls.length) return;
    const s = [...this.controls], [r] = s.splice(t, 1);
    s.splice(i, 0, r), this._expandedIdx === t && (this._expandedIdx = i), this._emit(s);
  }
  _updateControl(t, e) {
    const i = this.controls.map((s, r) => r === t ? { ...s, ...e } : s);
    this._emit(i);
  }
  _updateSegment(t, e, i) {
    const r = [...this.controls[t].segments ?? []];
    r[e] = { ...r[e], ...i }, this._updateControl(t, { segments: r });
  }
  _addSegment(t) {
    const i = [...this.controls[t].segments ?? []];
    i.length >= 4 || (i.push({
      label: `Opzione ${i.length + 1}`,
      action_type: "entity",
      entity_action: "auto"
    }), this._updateControl(t, { segments: i }));
  }
  _removeSegment(t, e) {
    const s = (this.controls[t].segments ?? []).filter((r, a) => a !== e);
    s.length < 2 || this._updateControl(t, { segments: s });
  }
  render() {
    return this.hass ? p`
      <div class="custom-editor-root">
        <div class="toolbar">
          <button type="button" class="add-btn" @click=${() => this._addButton()}>
            + Pulsante
          </button>
          <button type="button" class="add-btn" @click=${() => this._addSegmented()}>
            + Pillola segmentata
          </button>
          <button type="button" class="add-btn" @click=${() => this._addSelector()}>
            + Selettore
          </button>
        </div>

        ${this.controls.length === 0 ? p`
              <div class="empty-hint">
                Nessun controllo personalizzato. Aggiungi pulsanti nativi o pillole segmentate per
                azioni del player, script, entità o comandi remote.
              </div>
            ` : this.controls.map((t, e) => {
      const i = this._expandedIdx === e, s = t.type === "segmented" ? `Pillola: ${(t.segments ?? []).map((r) => r.label || "…").join(" | ")}` : t.type === "selector" ? `Selettore: ${t.label || t.entity || "Senza nome"}` : `Pulsante: ${t.label || t.command || t.player_action || "Senza nome"}`;
      return p`
                <div class="ctrl-card">
                  <div class="ctrl-head" @click=${() => this._expandedIdx = i ? null : e}>
                    <span class="ctrl-title">${s}</span>
                    <div class="ctrl-actions" @click=${(r) => r.stopPropagation()}>
                      <button
                        type="button"
                        class="mini-btn"
                        title="Sposta su"
                        ?disabled=${e === 0}
                        @click=${() => this._moveControl(e, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        class="mini-btn"
                        title="Sposta giù"
                        ?disabled=${e === this.controls.length - 1}
                        @click=${() => this._moveControl(e, 1)}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        class="mini-btn danger"
                        title="Elimina"
                        @click=${() => this._removeControl(e)}
                      >
                        ×
                      </button>
                    </div>
                  </div>

                  ${i ? t.type === "button" ? p`
                          <div class="ctrl-body">
                            <ha-form
                              .hass=${this.hass}
                              .data=${t}
                              .schema=${[
        ...ir(t),
        {
          type: "grid",
          name: "",
          schema: [
            { name: "state_entity", selector: { entity: {} } },
            { name: "active_state", selector: { text: {} } }
          ]
        }
      ]}
                              .computeLabel=${this._computeLabel}
                              @value-changed=${(r) => {
        r.stopPropagation(), this._updateControl(e, r.detail.value);
      }}
                            ></ha-form>
                          </div>
                        ` : t.type === "selector" ? p`
                            <div class="ctrl-body">
                              <ha-form
                                .hass=${this.hass}
                                .data=${t}
                                .schema=${[
        {
          type: "grid",
          name: "",
          schema: [
            { name: "label", selector: { text: {} } },
            { name: "icon", selector: { icon: {} } }
          ]
        },
        {
          name: "entity",
          selector: {
            entity: { domain: ["input_select", "select", "media_player"] }
          }
        },
        {
          name: "selector_attribute",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "auto", label: "Automatico (opzioni / sorgenti)" },
                { value: "options", label: "Opzioni (select / input_select)" },
                { value: "source_list", label: "Sorgenti (source_list)" },
                { value: "sound_mode_list", label: "Modalità audio (sound_mode_list)" }
              ]
            }
          }
        }
      ]}
                                .computeLabel=${this._computeLabel}
                                @value-changed=${(r) => {
        r.stopPropagation(), this._updateControl(e, r.detail.value);
      }}
                              ></ha-form>
                            </div>
                          ` : p`
                          <div class="ctrl-body">
                            <ha-form
                              .hass=${this.hass}
                              .data=${{ state_entity: t.state_entity ?? "" }}
                              .schema=${[{ name: "state_entity", selector: { entity: {} } }]}
                              .computeLabel=${this._computeLabel}
                              @value-changed=${(r) => {
        r.stopPropagation(), this._updateControl(e, {
          state_entity: r.detail.value.state_entity || void 0
        });
      }}
                            ></ha-form>

                            <div class="seg-list">
                              ${(t.segments ?? []).map(
        (r, a) => p`
                                  <div class="seg-card">
                                    <div class="seg-head">
                                      <span>Segmento ${a + 1}</span>
                                      ${(t.segments?.length ?? 0) > 2 ? p`
                                            <button
                                              type="button"
                                              class="mini-btn danger"
                                              @click=${() => this._removeSegment(e, a)}
                                            >
                                              ×
                                            </button>
                                          ` : g}
                                    </div>
                                    <ha-form
                                      .hass=${this.hass}
                                      .data=${r}
                                      .schema=${[
          ...ir(r),
          { name: "active_state", selector: { text: {} } }
        ]}
                                      .computeLabel=${this._computeLabel}
                                      @value-changed=${(o) => {
          o.stopPropagation(), this._updateSegment(e, a, o.detail.value);
        }}
                                    ></ha-form>
                                  </div>
                                `
      )}
                            </div>

                            ${(t.segments?.length ?? 0) < 4 ? p`
                                  <button
                                    type="button"
                                    class="add-btn seg-add"
                                    @click=${() => this._addSegment(e)}
                                  >
                                    + Aggiungi segmento
                                  </button>
                                ` : g}
                          </div>
                        ` : g}
                </div>
              `;
    })}
      </div>
    ` : g;
  }
};
xe.styles = B`
    :host {
      display: block;
    }

    .custom-editor-root {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .toolbar {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .add-btn {
      height: 36px;
      padding: 0 14px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.16));
      background: var(--secondary-background-color, rgba(255, 255, 255, 0.06));
      color: var(--primary-text-color, #e3e2e6);
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
    }

    .add-btn:hover {
      border-color: var(--primary-color, #a8c7fa);
    }

    .empty-hint {
      font-size: 12.5px;
      color: var(--secondary-text-color, #9aa0a6);
      line-height: 1.4;
    }

    .ctrl-card {
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
      border-radius: 14px;
      overflow: hidden;
      background: var(--card-background-color, transparent);
    }

    .ctrl-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 12px;
      cursor: pointer;
      user-select: none;
    }

    .ctrl-title {
      font-size: 13.5px;
      font-weight: 500;
      color: var(--primary-text-color, #e3e2e6);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .ctrl-actions {
      display: flex;
      gap: 4px;
      flex-shrink: 0;
    }

    .mini-btn {
      width: 28px;
      height: 28px;
      border: 0;
      border-radius: 8px;
      background: var(--secondary-background-color, rgba(255, 255, 255, 0.08));
      color: var(--primary-text-color, #e3e2e6);
      font: inherit;
      font-size: 14px;
      cursor: pointer;
      display: grid;
      place-items: center;
    }

    .mini-btn:disabled {
      opacity: 0.35;
      cursor: default;
    }

    .mini-btn.danger {
      color: var(--error-color, #f2b8b5);
    }

    .ctrl-body {
      padding: 10px 12px 14px;
      border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .seg-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .seg-card {
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
      border-radius: 12px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .seg-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--secondary-text-color, #9aa0a6);
    }

    .seg-add {
      align-self: flex-start;
    }
  `;
zi([
  A({ attribute: !1 })
], xe.prototype, "hass", 2);
zi([
  A({ attribute: !1 })
], xe.prototype, "controls", 2);
zi([
  b()
], xe.prototype, "_expandedIdx", 2);
xe = zi([
  U("m3e-remote-custom-controls-editor")
], xe);
var bn = Object.defineProperty, yn = Object.getOwnPropertyDescriptor, gs = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? yn(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && bn(e, i, r), r;
};
let Qe = class extends H {
  constructor() {
    super(...arguments), this._onValueChanged = (t) => {
      if (!this._config) return;
      const e = { ...this._config, ...t.detail.value };
      this._emitConfig(e);
    }, this._onCustomControlsChanged = (t) => {
      if (!this._config) return;
      const e = {
        ...this._config,
        remote_custom_controls: t.detail.controls
      };
      this._emitConfig(e);
    }, this._computeLabel = (t) => ({
      entity: "Entità TV / Media Player / Remote",
      status_entity: "Entità stato dispositivo (opzionale)",
      name: "Nome",
      icon: "Icona personalizzata",
      use_entity_icon: "Usa icona nativa entità",
      pad_mode: "Modalità Pad direzionale",
      show_touchpad: "Mostra Touchpad / D-Pad",
      show_volume: "Mostra bilanciere Volume + Mute",
      show_essentials: "Mostra 3 tasti essenziali (Back · Home · Assist)",
      show_transport: "Mostra controlli riproduzione (Play / Pause)",
      show_channels: "Mostra selettore Canali (CH −/+)",
      show_source: "Mostra pulsante Sorgenti (Source)",
      show_power: "Mostra pulsante Accensione (Power)",
      remote_entity: "Entità Remote / Trasmettitore (opzionale)",
      remote_device: "Device ID trasmettitore (multi-dispositivo)",
      dpad_up: "Pad Su",
      dpad_down: "Pad Giù",
      dpad_left: "Pad Sinistra",
      dpad_right: "Pad Destra",
      dpad_center: "Pad Selezione / OK",
      back: "Indietro (Back)",
      home: "Home",
      assist: "Assistente / Ricerca",
      volume_up: "Volume +",
      volume_down: "Volume −",
      mute: "Mute",
      unmute: "Unmute",
      power_on: "Accensione (On)",
      power_off: "Spegnimento (Off)",
      play: "Play",
      pause: "Pause",
      prev: "Precedente",
      next: "Successivo",
      ch_up: "Canale +",
      ch_down: "Canale −"
    })[t.name] ?? t.name;
  }
  setConfig(t) {
    this._config = {
      pad_mode: "touchpad",
      show_volume: !0,
      show_transport: !0,
      show_channels: !1,
      show_source: !0,
      show_power: !0,
      ...t
    };
  }
  _emitConfig(t) {
    this._config = t, this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: !0,
        composed: !0,
        detail: { config: t }
      })
    );
  }
  render() {
    if (!this.hass || !this._config) return g;
    const t = [
      {
        name: "entity",
        required: !0,
        selector: { entity: { domain: ["media_player", "remote"] } }
      },
      {
        name: "pad_mode",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "touchpad", label: "Touchpad gestuale (stile Google Home)" },
              { value: "dpad", label: "D-Pad a 4 frecce + OK (ideale per mouse)" }
            ]
          }
        }
      },
      {
        type: "expandable",
        name: "",
        flatten: !0,
        title: "Contenuto e Aspetto",
        schema: [
          { name: "name", selector: { text: {} } },
          {
            type: "grid",
            name: "",
            schema: [
              { name: "icon", selector: { icon: {} } },
              { name: "use_entity_icon", selector: { boolean: {} } }
            ]
          },
          { name: "status_entity", selector: { entity: {} } }
        ]
      },
      {
        type: "expandable",
        name: "",
        flatten: !0,
        title: "Sezioni Telecomando",
        schema: [
          {
            type: "grid",
            name: "",
            schema: [
              { name: "show_touchpad", selector: { boolean: {} } },
              { name: "show_volume", selector: { boolean: {} } },
              { name: "show_essentials", selector: { boolean: {} } },
              { name: "show_transport", selector: { boolean: {} } },
              { name: "show_channels", selector: { boolean: {} } },
              { name: "show_source", selector: { boolean: {} } },
              { name: "show_power", selector: { boolean: {} } }
            ]
          }
        ]
      },
      {
        type: "expandable",
        name: "",
        flatten: !0,
        title: "Override Comandi Remote (opzionale)",
        schema: [
          {
            name: "remote_entity",
            selector: { entity: { domain: ["remote", "media_player"] } }
          },
          { name: "remote_device", selector: { text: {} } },
          {
            type: "expandable",
            title: "Mappatura manuale tasti",
            name: "remote_buttons",
            schema: [
              { name: "dpad_up", selector: { text: {} } },
              { name: "dpad_down", selector: { text: {} } },
              { name: "dpad_left", selector: { text: {} } },
              { name: "dpad_right", selector: { text: {} } },
              { name: "dpad_center", selector: { text: {} } },
              { name: "back", selector: { text: {} } },
              { name: "home", selector: { text: {} } },
              { name: "assist", selector: { text: {} } },
              { name: "volume_up", selector: { text: {} } },
              { name: "volume_down", selector: { text: {} } },
              { name: "mute", selector: { text: {} } },
              { name: "unmute", selector: { text: {} } },
              { name: "power_on", selector: { text: {} } },
              { name: "power_off", selector: { text: {} } },
              { name: "play", selector: { text: {} } },
              { name: "pause", selector: { text: {} } },
              { name: "prev", selector: { text: {} } },
              { name: "next", selector: { text: {} } },
              { name: "ch_up", selector: { text: {} } },
              { name: "ch_down", selector: { text: {} } }
            ]
          }
        ]
      }
    ], e = !!(this._config.entity && ft(this.hass, this._config.entity, "media_player")), i = {
      ...this._config,
      show_touchpad: this._config.show_touchpad ?? e,
      show_essentials: this._config.show_essentials ?? e
    };
    return p`
      <div class="editor-stack">
        <ha-form
          .hass=${this.hass}
          .data=${i}
          .schema=${t}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._onValueChanged}
        ></ha-form>

        <ha-expansion-panel outlined>
          <span slot="header" class="panel-header">
            Pulsanti e Pillole Personalizzate (${this._config.remote_custom_controls?.length ?? 0})
          </span>
          <div class="panel-content">
            <m3e-remote-custom-controls-editor
              .hass=${this.hass}
              .controls=${this._config.remote_custom_controls ?? []}
              @controls-changed=${this._onCustomControlsChanged}
            ></m3e-remote-custom-controls-editor>
          </div>
        </ha-expansion-panel>
      </div>
    `;
  }
};
Qe.styles = B`
    .editor-stack {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .panel-header {
      font-weight: 500;
      font-size: 14px;
    }

    .panel-content {
      padding: 8px 0 4px;
    }
  `;
gs([
  A({ attribute: !1 })
], Qe.prototype, "hass", 2);
gs([
  b()
], Qe.prototype, "_config", 2);
Qe = gs([
  U("m3e-remote-card-editor")
], Qe);
const xn = p`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41Z" />
  </svg>
`;
function di(t) {
  return Array.isArray(t) ? Array.from(new Set(t.map((e) => String(e ?? "").trim()).filter(Boolean))) : [];
}
function wn(t, e, i) {
  const s = i.entity?.trim() || ft(t, e, "media_player") || e, r = s ? t.states[s] : void 0, a = s.split(".")[0], o = i.label?.trim() || String(r?.attributes.friendly_name ?? "").trim() || s;
  if (!r)
    return { title: o, current: "", request: null, entityId: s };
  const n = i.selector_attribute || "auto";
  if (n === "options" || n === "auto" && (a === "input_select" || a === "select")) {
    const c = di(r.attributes.options), h = String(r.state ?? "").trim();
    return {
      title: o,
      current: h,
      entityId: s,
      request: c.length > 0 ? {
        title: o,
        options: c,
        current: h,
        onSelect: (u) => {
          t.callService(a === "select" ? "select" : "input_select", "select_option", {
            entity_id: s,
            option: u
          });
        }
      } : null
    };
  }
  if (n === "sound_mode_list") {
    const c = di(r.attributes.sound_mode_list), h = String(r.attributes.sound_mode ?? "").trim();
    return {
      title: o,
      current: h,
      entityId: s,
      request: c.length > 0 ? {
        title: o,
        options: c,
        current: h,
        onSelect: (u) => {
          t.callService("media_player", "select_sound_mode", {
            entity_id: s,
            sound_mode: u
          });
        }
      } : null
    };
  }
  const l = di(r.attributes.source_list);
  if (l.length > 0) {
    const c = String(r.attributes.source ?? "").trim();
    return {
      title: o,
      current: c,
      entityId: s,
      request: {
        title: o,
        options: l,
        current: c,
        onSelect: (h) => {
          t.callService("media_player", "select_source", {
            entity_id: s,
            source: h
          });
        }
      }
    };
  }
  const d = di(r.attributes.sound_mode_list);
  if (d.length > 0) {
    const c = String(r.attributes.sound_mode ?? "").trim();
    return {
      title: o,
      current: c,
      entityId: s,
      request: {
        title: o,
        options: d,
        current: c,
        onSelect: (h) => {
          t.callService("media_player", "select_sound_mode", {
            entity_id: s,
            sound_mode: h
          });
        }
      }
    };
  }
  return { title: o, current: String(r.state ?? ""), request: null, entityId: s };
}
const Ar = B`
  .custom-controls-stack {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .custom-btn-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .custom-btn-grid.is-single {
    grid-template-columns: 1fr;
  }

  .custom-remote-btn {
    height: 52px;
    padding: 0 16px;
    border: 0;
    border-radius: 20px;
    background: var(--md-sys-color-surface-container-high, #282930);
    color: var(--md-sys-color-on-surface, #e3e2e6);
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    overflow: hidden;
    transition:
      transform var(--m3e-spring-spatial-fast, 200ms cubic-bezier(0.2, 0, 0, 1)),
      border-radius var(--m3e-spring-bouncy, 420ms cubic-bezier(0.34, 1.4, 0.64, 1)),
      background-color var(--m3e-spring-effects-fast, 160ms ease),
      color var(--m3e-spring-effects-fast, 160ms ease);
    -webkit-tap-highlight-color: transparent;
  }

  .custom-remote-btn.is-active {
    border-radius: var(--m3e-corner-full, 9999px);
    background: var(--md-sys-color-primary-container, #364067);
    color: var(--md-sys-color-on-primary-container, #dce2ff);
    font-weight: 600;
  }

  .custom-remote-btn:hover:not(.is-active) {
    background: color-mix(
      in srgb,
      var(--md-sys-color-on-surface, #e3e2e6) 7%,
      var(--md-sys-color-surface-container-high, #282930)
    );
  }

  .custom-remote-btn:active {
    transform: scale(0.96);
  }

  .custom-remote-btn ha-icon {
    --mdc-icon-size: 20px;
    flex: 0 0 auto;
    display: inline-flex;
  }

  .custom-remote-btn-label {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Custom Native Selector Pill */
  .custom-selector-card {
    height: 54px;
    width: 100%;
    padding: 0 18px;
    border: 0;
    border-radius: 20px;
    background: var(--md-sys-color-surface-container-high, #282930);
    color: var(--md-sys-color-on-surface, #e3e2e6);
    font: inherit;
    font-size: 14.5px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    cursor: pointer;
    transition:
      transform var(--m3e-spring-spatial-fast, 200ms cubic-bezier(0.2, 0, 0, 1)),
      border-radius var(--m3e-spring-bouncy, 420ms cubic-bezier(0.34, 1.4, 0.64, 1)),
      background-color var(--m3e-spring-effects-fast, 160ms ease);
    -webkit-tap-highlight-color: transparent;
  }

  .custom-selector-card:hover {
    background: color-mix(
      in srgb,
      var(--md-sys-color-on-surface, #e3e2e6) 7%,
      var(--md-sys-color-surface-container-high, #282930)
    );
  }

  .custom-selector-card:active {
    transform: scale(0.97);
    border-radius: 16px;
  }

  .custom-selector-left {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .custom-selector-left ha-icon {
    --mdc-icon-size: 20px;
    flex: 0 0 auto;
    color: var(--md-sys-color-on-surface-variant, #c4c6d0);
  }

  .custom-selector-text {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    line-height: 1.2;
  }

  .custom-selector-title {
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .custom-selector-val {
    font-size: 12px;
    color: var(--md-sys-color-on-surface-variant, #c4c6d0);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .custom-selector-chevron {
    flex: 0 0 20px;
    width: 20px;
    height: 20px;
    display: grid;
    place-items: center;
    color: var(--md-sys-color-on-surface-variant, #c4c6d0);
  }

  .custom-selector-chevron svg {
    width: 20px;
    height: 20px;
  }

  /* Custom Segmented M3 Pill (2 to 4 segments with sliding tonal indicator) */
  .custom-seg-pill {
    position: relative;
    height: 52px;
    border-radius: var(--m3e-corner-full, 9999px);
    background: var(--md-sys-color-surface-container-high, #282930);
    display: grid;
    grid-template-columns: repeat(var(--seg-count, 2), minmax(0, 1fr));
    overflow: hidden;
  }

  .custom-seg-pill.has-active {
    padding: 4px;
  }

  .custom-seg-indicator {
    position: absolute;
    top: 4px;
    bottom: 4px;
    left: 4px;
    width: calc((100% - 8px) / var(--seg-count, 2));
    border-radius: var(--m3e-corner-full, 9999px);
    background: var(--md-sys-color-primary-container, #364067);
    transform: translateX(calc(var(--seg-idx, 0) * 100%));
    transition: transform var(--m3e-spring-spatial-fast, 240ms cubic-bezier(0.2, 0, 0, 1));
    pointer-events: none;
    z-index: 0;
  }

  .custom-seg-btn {
    position: relative;
    z-index: 1;
    border: 0;
    padding: 0 10px;
    border-radius: var(--m3e-corner-full, 9999px);
    background: transparent;
    color: var(--md-sys-color-on-surface, #e3e2e6);
    font: inherit;
    font-size: 13.5px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    cursor: pointer;
    overflow: hidden;
    transition:
      color var(--m3e-spring-effects-fast, 160ms ease),
      background-color var(--m3e-spring-effects-fast, 160ms ease),
      transform var(--m3e-spring-spatial-fast, 180ms ease);
    -webkit-tap-highlight-color: transparent;
  }

  .custom-seg-pill:not(.has-active) .custom-seg-btn + .custom-seg-btn::before {
    content: '';
    position: absolute;
    left: 0;
    top: 12px;
    bottom: 12px;
    width: 1px;
    background: var(--md-sys-color-outline-variant, #44464f);
    pointer-events: none;
  }

  .custom-seg-btn.is-selected {
    color: var(--md-sys-color-on-primary-container, #dce2ff);
    font-weight: 600;
  }

  .custom-seg-btn:hover:not(.is-selected) {
    background: color-mix(in srgb, currentColor 7%, transparent);
  }

  .custom-seg-btn:active {
    transform: scale(0.96);
  }

  .custom-seg-btn ha-icon {
    --mdc-icon-size: 18px;
    flex: 0 0 auto;
    display: inline-flex;
  }

  .custom-seg-label {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;
function Or(t, e, i, s, r, a, o, n) {
  if (!t || !i || i.length === 0) return g;
  const l = [];
  for (const d of i)
    if (d.type === "segmented")
      l.push({ kind: "segmented", item: d });
    else if (d.type === "selector")
      l.push({ kind: "selector", item: d });
    else {
      const c = l[l.length - 1];
      c && c.kind === "buttons" ? c.items.push(d) : l.push({ kind: "buttons", items: [d] });
    }
  return p`
    <div class="custom-controls-stack">
      ${l.map((d) => {
    if (d.kind === "buttons")
      return p`
            <div class="custom-btn-grid ${d.items.length === 1 ? "is-single" : ""}">
              ${d.items.map((m) => {
        const f = er(t, e, m, m.state_entity), v = m.label?.trim() || m.command || m.player_action || m.value || "Button";
        return p`
                  <button
                    type="button"
                    class="custom-remote-btn ${f ? "is-active" : ""}"
                    aria-pressed=${String(f)}
                    @click=${() => {
          navigator.vibrate?.(10), tr(
            t,
            e,
            m,
            s,
            r,
            n
          );
        }}
                  >
                    ${m.icon ? p`<ha-icon .icon=${m.icon}></ha-icon>` : g}
                    <span class="custom-remote-btn-label">${v}</span>
                  </button>
                `;
      })}
            </div>
          `;
    if (d.kind === "selector") {
      const m = wn(t, e, d.item);
      return p`
            <button
              type="button"
              class="custom-selector-card"
              @click=${() => {
        navigator.vibrate?.(10), m.request && a ? a(m.request) : m.entityId && o && o(m.entityId);
      }}
            >
              <span class="custom-selector-left">
                ${d.item.icon ? p`<ha-icon .icon=${d.item.icon}></ha-icon>` : g}
                <span class="custom-selector-text">
                  <span class="custom-selector-title">${m.title}</span>
                  ${m.current ? p`<span class="custom-selector-val">${m.current}</span>` : g}
                </span>
              </span>
              <span class="custom-selector-chevron">${xn}</span>
            </button>
          `;
    }
    const c = (d.item.segments ?? []).slice(0, 4);
    if (c.length === 0) return g;
    const h = c.findIndex(
      (m) => er(t, e, m, d.item.state_entity)
    ), u = h >= 0;
    return p`
          <div
            class="custom-seg-pill ${u ? "has-active" : ""}"
            role="group"
            style="--seg-count: ${c.length}; --seg-idx: ${Math.max(0, h)};"
          >
            ${u ? p`<span class="custom-seg-indicator" aria-hidden="true"></span>` : g}
            ${c.map((m, f) => {
      const v = f === h, _ = m.label?.trim() || m.value || m.command || m.player_action || `Option ${f + 1}`;
      return p`
                <button
                  type="button"
                  class="custom-seg-btn ${v ? "is-selected" : ""}"
                  aria-pressed=${String(v)}
                  @click=${() => {
        navigator.vibrate?.(10), tr(
          t,
          e,
          m,
          s,
          r,
          n
        );
      }}
                >
                  ${m.icon ? p`<ha-icon .icon=${m.icon}></ha-icon>` : g}
                  <span class="custom-seg-label">${_}</span>
                </button>
              `;
    })}
          </div>
        `;
  })}
    </div>
  `;
}
var $n = Object.defineProperty, Cn = Object.getOwnPropertyDescriptor, wt = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Cn(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && $n(e, i, r), r;
};
const sr = p`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41Z" />
  </svg>
`, pi = p`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41Z" />
  </svg>
`, Sn = p`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59Z" />
  </svg>
`, kn = p`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6Z" />
  </svg>
`;
let pt = class extends H {
  constructor() {
    super(...arguments), this._padOffsetX = 0, this._padOffsetY = 0, this._padActive = !1, this._padTapPulse = !1, this._pressed = !1, this._selectorSheet = null, this._padPointerId = null, this._padStartX = 0, this._padStartY = 0, this._padSwiped = !1, this._padDir = null, this._padHoldTimer = null, this._padRepeatTimer = null, this._padPulseTimer = null, this._prevStates = {}, this._onPadPointerDown = (t) => {
      if (t.button !== 0) return;
      t.currentTarget.setPointerCapture(t.pointerId), this._padPointerId = t.pointerId, this._padStartX = t.clientX, this._padStartY = t.clientY, this._padSwiped = !1, this._padDir = null, this._padActive = !0, this._padOffsetX = 0, this._padOffsetY = 0;
    }, this._onPadPointerMove = (t) => {
      if (this._padPointerId !== t.pointerId) return;
      const i = t.currentTarget.getBoundingClientRect(), s = t.clientX - this._padStartX, r = t.clientY - this._padStartY, a = Math.max(24, i.width / 2 - 28), o = Math.max(20, i.height / 2 - 28);
      if (this._padOffsetX = Math.max(-a, Math.min(a, s * 0.85)), this._padOffsetY = Math.max(-o, Math.min(o, r * 0.85)), Math.hypot(s, r) >= 24) {
        const l = Math.abs(s) >= Math.abs(r) ? s > 0 ? "dpad_right" : "dpad_left" : r > 0 ? "dpad_down" : "dpad_up";
        (!this._padSwiped || this._padDir !== l) && (this._padSwiped = !0, this._padDir = l, this._triggerKey(l), this._startPadRepeat(l));
      }
    }, this._onPadPointerUp = (t) => {
      if (this._padPointerId !== t.pointerId) return;
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId);
      const i = this._padSwiped;
      this._padPointerId = null, this._padActive = !1, this._padDir = null, this._padOffsetX = 0, this._padOffsetY = 0, this._padHoldTimer !== null && (window.clearTimeout(this._padHoldTimer), this._padHoldTimer = null), this._padRepeatTimer !== null && (window.clearInterval(this._padRepeatTimer), this._padRepeatTimer = null), !i && t.type === "pointerup" && (this._triggerKey("dpad_center"), this._padTapPulse = !0, this._padPulseTimer !== null && window.clearTimeout(this._padPulseTimer), this._padPulseTimer = window.setTimeout(() => {
        this._padTapPulse = !1, this._padPulseTimer = null;
      }, 180));
    };
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-remote-card",
      entity: (t ? Object.keys(t.states).find(
        (i) => i.startsWith("media_player.") || i.startsWith("remote.")
      ) : void 0) ?? "media_player.living_room_tv",
      pad_mode: "touchpad",
      show_touchpad: !0,
      show_volume: !0,
      show_essentials: !0,
      show_transport: !0,
      show_channels: !1,
      show_source: !0,
      show_power: !0
    };
  }
  static getConfigElement() {
    return document.createElement("m3e-remote-card-editor");
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-remote-card: you must define an entity");
    this._config = {
      pad_mode: "touchpad",
      show_volume: !0,
      show_transport: !0,
      show_channels: !1,
      show_source: !0,
      show_power: !0,
      ...t
    };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), tt(this._sourceDialogEl, this._sourceSurfaceEl ?? null, () => {
      this._selectorSheet = null;
    }), this._clearPadTimers();
  }
  getCardSize() {
    return 6;
  }
  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto",
      min_rows: 5
    };
  }
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_padOffsetX") || t.has("_padOffsetY") || t.has("_padActive") || t.has("_padTapPulse") || t.has("_pressed") || t.has("_selectorSheet"))
      return !0;
    if (t.has("hass") && this.hass && this._config) {
      const e = /* @__PURE__ */ new Set([this._config.entity]);
      this._config.status_entity && e.add(this._config.status_entity), this._config.remote_entity && e.add(this._config.remote_entity);
      const i = ft(this.hass, this._config.entity, "media_player");
      i && e.add(i);
      for (const a of this._config.remote_custom_controls ?? []) {
        a.entity && e.add(a.entity), a.state_entity && e.add(a.state_entity);
        for (const o of a.segments ?? [])
          o.entity && e.add(o.entity);
      }
      let s = !1;
      for (const a of e) {
        const o = this.hass.states[a];
        this._prevStates[a] !== o && (this._prevStates[a] = o, s = !0);
      }
      return t.get("hass")?.themes?.darkMode !== this.hass.themes?.darkMode && (s = !0), s;
    }
    return !1;
  }
  get _entity() {
    if (!(!this.hass || !this._config))
      return this.hass.states[this._config.entity];
  }
  get _mediaEntity() {
    if (!this.hass || !this._config) return;
    const t = ft(this.hass, this._config.entity, "media_player");
    return t ? this.hass.states[t] : void 0;
  }
  get _statusEntity() {
    if (!(!this.hass || !this._config))
      return this._config.status_entity && this.hass.states[this._config.status_entity] ? this.hass.states[this._config.status_entity] : this._mediaEntity ?? this._entity;
  }
  _triggerKey(t) {
    !this.hass || !this._config || (navigator.vibrate?.(10), fs(
      this.hass,
      this._config.entity,
      t,
      this._config.remote_buttons,
      this._config.remote_device,
      this._config.remote_entity
    ));
  }
  _openMoreInfo(t) {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: !0,
        composed: !0,
        detail: { entityId: t }
      })
    );
  }
  async _openSelectorDialog(t) {
    if (this._sourceDialogEl?.open) {
      let i = !0;
      try {
        i = this._sourceDialogEl.matches(":modal");
      } catch {
      }
      if (i) return;
    }
    this._selectorSheet = t, await this.updateComplete;
    const e = this._sourceDialogEl;
    if (!e) {
      this._selectorSheet = null;
      return;
    }
    Ft(e, this._sourceSurfaceEl ?? null, {
      onRequestClose: () => this._closeSourceDialog(),
      onForceReset: () => {
        this._selectorSheet = null;
      }
    });
  }
  _closeSourceDialog() {
    const t = this._sourceDialogEl;
    Vt(t, this._sourceSurfaceEl ?? null, () => {
      this._selectorSheet = null;
    });
  }
  _clearPadTimers() {
    this._padHoldTimer !== null && (window.clearTimeout(this._padHoldTimer), this._padHoldTimer = null), this._padRepeatTimer !== null && (window.clearInterval(this._padRepeatTimer), this._padRepeatTimer = null), this._padPulseTimer !== null && (window.clearTimeout(this._padPulseTimer), this._padPulseTimer = null);
  }
  _startPadRepeat(t) {
    this._padHoldTimer !== null && window.clearTimeout(this._padHoldTimer), this._padRepeatTimer !== null && window.clearInterval(this._padRepeatTimer), this._padHoldTimer = window.setTimeout(() => {
      this._padHoldTimer = null, this._padRepeatTimer = window.setInterval(() => {
        this._padDir === t && this._triggerKey(t);
      }, 220);
    }, 420);
  }
  _renderHeaderIcon() {
    const t = this._mediaEntity ?? this._statusEntity ?? this._entity, e = String(
      t?.attributes.entity_picture_local || t?.attributes.entity_picture || ""
    ).trim();
    if (e)
      return p`<img class="header-avatar" src=${e} alt="" />`;
    const i = this._config?.icon;
    if (i && typeof customElements < "u" && customElements.get("ha-icon"))
      return p`<ha-icon .icon=${i}></ha-icon>`;
    if (this._config?.use_entity_icon && t && typeof customElements < "u") {
      if (customElements.get("ha-state-icon"))
        return p`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`;
      if (t.attributes.icon && customElements.get("ha-icon"))
        return p`<ha-icon .icon=${t.attributes.icon}></ha-icon>`;
    }
    return p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2Zm0 14H3V5h18v12Z"
        />
      </svg>
    `;
  }
  render() {
    if (!this._config) return g;
    const t = this._entity, e = this._mediaEntity, i = e ?? t, s = this._statusEntity, r = String(s?.state ?? "").toLowerCase(), a = !!r && r !== "off" && r !== "standby" && r !== "unavailable" && r !== "unknown", o = i?.attributes.is_volume_muted === !0, n = String(e?.state ?? "").toLowerCase(), l = n === "playing", d = n === "paused", c = String(i?.attributes.source ?? "").trim(), h = String(e?.attributes.app_name ?? "").trim(), u = Array.isArray(i?.attributes.source_list) ? Array.from(
      new Set(
        i.attributes.source_list.map((k) => String(k ?? "").trim()).filter(Boolean)
      )
    ) : [], m = String(i?.attributes.sound_mode ?? "").trim(), f = Array.isArray(i?.attributes.sound_mode_list) ? Array.from(
      new Set(
        i.attributes.sound_mode_list.map((k) => String(k ?? "").trim()).filter(Boolean)
      )
    ) : [], v = gt(this.hass, t, this._config.name) || this._config.entity, _ = this.hass && s?.state && typeof this.hass.formatEntityState == "function" ? this.hass.formatEntityState(s) : r ? r.charAt(0).toUpperCase() + r.slice(1) : P(this.hass, "off"), y = a && (h || c) ? `${_} · ${h || c}` : _, x = !!e, w = this._config.show_touchpad ?? x, $ = this._config.show_volume !== !1, M = this._config.show_essentials ?? x, S = this._config.show_transport !== !1, T = this._config.show_channels === !0, E = this._config.show_source !== !1, I = this._config.show_power !== !1;
    return p`
      <ha-card
        class="remote-card is-wide-card ${this._pressed ? "is-pressed" : ""}"
        @pointerdown=${(k) => {
      k.button !== 0 || k.target?.closest('button, .remote-touchpad, [role="slider"]') || (this._pressed = !0);
    }}
        @pointerup=${() => {
      this._pressed = !1;
    }}
        @pointerleave=${() => {
      this._pressed = !1;
    }}
        @pointercancel=${() => {
      this._pressed = !1;
    }}
      >
        <!-- Header -->
        <div class="remote-header">
          <button
            type="button"
            class="header-id"
            @click=${() => i && this._openMoreInfo(i.entity_id)}
          >
            <span class="header-icon ${a ? "is-on" : ""}">${this._renderHeaderIcon()}</span>
            <span class="header-meta">
              <span class="header-title">${v}</span>
              <span class="header-sub">${y}</span>
            </span>
          </button>

          <div class="header-actions">
            ${I ? p`
                  <button
                    type="button"
                    class="power-btn ${a ? "is-on" : ""}"
                    aria-label=${a ? P(this.hass, "off") : P(this.hass, "on")}
                    aria-pressed=${String(a)}
                    @click=${() => this._triggerKey(a ? "power_off" : "power_on")}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M13 3h-2v10h2V3Zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.16.98-4.09 2.58-5.41L6.17 5.17A8.932 8.932 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83Z"
                      />
                    </svg>
                  </button>
                ` : g}
          </div>
        </div>

        <!-- Unified Selector Chips Row right below entity header (Sources + Sound mode) -->
        ${E || f.length > 0 && e ? p`
              <div class="selector-strip">
                ${E ? p`
                      <button
                        type="button"
                        class="source-chip"
                        @click=${() => {
      u.length > 0 && e ? this._openSelectorDialog({
        title: P(this.hass, "sources"),
        options: u,
        current: c,
        onSelect: (k) => {
          this.hass?.callService("media_player", "select_source", {
            entity_id: e.entity_id,
            source: k
          });
        }
      }) : i && this._openMoreInfo(i.entity_id);
    }}
                      >
                        <svg viewBox="0 0 24 24" class="source-chip-icon" aria-hidden="true">
                          <path
                            fill="currentColor"
                            d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2Zm0 14H3V5h18v12Z"
                          />
                        </svg>
                        <span class="source-chip-label">${c || P(this.hass, "sources")}</span>
                        <span class="source-chip-chevron">${pi}</span>
                      </button>
                    ` : g}

                ${f.length > 0 && e ? p`
                      <button
                        type="button"
                        class="source-chip"
                        @click=${() => {
      this._openSelectorDialog({
        title: "Sound mode",
        options: f,
        current: m,
        onSelect: (k) => {
          this.hass?.callService("media_player", "select_sound_mode", {
            entity_id: e.entity_id,
            sound_mode: k
          });
        }
      });
    }}
                      >
                        <svg viewBox="0 0 24 24" class="source-chip-icon" aria-hidden="true">
                          <path
                            fill="currentColor"
                            d="M10 20h4V4h-4v16Zm-6 0h4v-8H4v8ZM16 9v11h4V9h-4Z"
                          />
                        </svg>
                        <span class="source-chip-label">${m || "Sound mode"}</span>
                        <span class="source-chip-chevron">${pi}</span>
                      </button>
                    ` : g}
              </div>
            ` : g}

        <!-- Hero Zone: Touchpad / D-Pad + Vertical Volume Rocker -->
        ${w || $ ? p`
              <div class="hero-grid ${w && $ ? "" : "is-single"}">
                ${w ? this._config.pad_mode === "dpad" ? p`
                        <div class="dpad-surface" role="group" aria-label="Directional pad">
                          <button
                            type="button"
                            class="dpad-btn is-up"
                            aria-label="Up"
                            @click=${() => this._triggerKey("dpad_up")}
                          >
                            ${sr}
                          </button>
                          <button
                            type="button"
                            class="dpad-btn is-left"
                            aria-label="Left"
                            @click=${() => this._triggerKey("dpad_left")}
                          >
                            ${Sn}
                          </button>
                          <button
                            type="button"
                            class="dpad-center"
                            aria-label="Select"
                            @click=${() => this._triggerKey("dpad_center")}
                          >
                            OK
                          </button>
                          <button
                            type="button"
                            class="dpad-btn is-right"
                            aria-label="Right"
                            @click=${() => this._triggerKey("dpad_right")}
                          >
                            ${kn}
                          </button>
                          <button
                            type="button"
                            class="dpad-btn is-down"
                            aria-label="Down"
                            @click=${() => this._triggerKey("dpad_down")}
                          >
                            ${pi}
                          </button>
                        </div>
                      ` : p`
                        <div
                          class="remote-touchpad ${this._padActive ? "is-dragging" : ""}"
                          role="application"
                          aria-label="Navigation touchpad"
                          @pointerdown=${this._onPadPointerDown}
                          @pointermove=${this._onPadPointerMove}
                          @pointerup=${this._onPadPointerUp}
                          @pointercancel=${this._onPadPointerUp}
                        >
                          <span
                            class="touchpad-dot ${this._padActive ? "is-dragging" : ""} ${this._padTapPulse ? "is-pulsing" : ""}"
                            style="transform: translate3d(${this._padOffsetX}px, ${this._padOffsetY}px, 0)"
                            aria-hidden="true"
                          ></span>
                        </div>
                      ` : g}

                ${$ ? p`
                      <div class="volume-rocker" role="group" aria-label="Volume">
                        <button
                          type="button"
                          class="vol-btn"
                          aria-label="Volume up"
                          @click=${() => this._triggerKey("volume_up")}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          class="vol-btn is-mute ${o ? "is-muted" : ""}"
                          aria-label=${o ? P(this.hass, "unmute") : P(this.hass, "mute")}
                          aria-pressed=${String(o)}
                          @click=${() => this._triggerKey(o ? "unmute" : "mute")}
                        >
                          ${o ? p`
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path
                                    fill="currentColor"
                                    d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63Zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"
                                  />
                                </svg>
                              ` : p`
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path
                                    fill="currentColor"
                                    d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02Z"
                                  />
                                </svg>
                              `}
                        </button>
                        <button
                          type="button"
                          class="vol-btn"
                          aria-label="Volume down"
                          @click=${() => this._triggerKey("volume_down")}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="currentColor" d="M19 13H5v-2h14v2Z" />
                          </svg>
                        </button>
                      </div>
                    ` : g}
              </div>
            ` : g}

        <!-- 3 Essential Navigation Buttons: Back | Home | Assist -->
        ${M ? p`
              <div class="essential-row">
                <button
                  type="button"
                  class="essential-btn"
                  aria-label="Back"
                  @click=${() => this._triggerKey("back")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2Z"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  class="essential-btn is-home"
                  aria-label="Home"
                  @click=${() => this._triggerKey("home")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M12 5.69 17 10.19V18h-2v-6H9v6H7v-7.81l5-4.5M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3Z"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  class="essential-btn is-assist"
                  aria-label="Assistant"
                  @click=${() => this._triggerKey("assist")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="9.2" cy="10.2" r="3.4" fill="currentColor" />
                    <circle cx="16.4" cy="8.4" r="1.7" fill="currentColor" />
                    <circle cx="15.4" cy="13.4" r="2.1" fill="currentColor" />
                    <circle cx="19.5" cy="11.2" r="1" fill="currentColor" />
                  </svg>
                </button>
              </div>
            ` : g}

        <!-- M3 Expressive Transport Row -->
        ${S ? p`
              <div class="transport-row">
                <button
                  type="button"
                  class="transport-icon is-prev"
                  aria-label=${P(this.hass, "previous")}
                  @click=${() => this._triggerKey("prev")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M6 6h2v12H6V6Zm3.5 6 8.5 6V6l-8.5 6Z" />
                  </svg>
                </button>

                <button
                  type="button"
                  class="transport-circle ${l ? "is-active" : ""}"
                  aria-label=${P(this.hass, "play")}
                  aria-pressed=${String(l)}
                  @click=${() => this._triggerKey("play")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M8 5.8v12.4c0 .86.94 1.38 1.66.92l9.7-6.2a1.09 1.09 0 0 0 0-1.84l-9.7-6.2C8.94 4.42 8 4.94 8 5.8Z"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  class="transport-circle ${d ? "is-active" : ""}"
                  aria-label=${P(this.hass, "pause")}
                  aria-pressed=${String(d)}
                  @click=${() => this._triggerKey("pause")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
                    <rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
                  </svg>
                </button>

                <button
                  type="button"
                  class="transport-icon is-next"
                  aria-label=${P(this.hass, "next")}
                  @click=${() => this._triggerKey("next")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M16 6h2v12h-2V6ZM6 18l8.5-6L6 6v12Z" />
                  </svg>
                </button>
              </div>
            ` : g}

        <!-- Optional Channel Rocker -->
        ${T ? p`
              <div class="channel-pill">
                <button
                  type="button"
                  class="channel-btn"
                  aria-label="Channel down"
                  @click=${() => this._triggerKey("ch_down")}
                >
                  ${pi}
                </button>
                <span class="channel-label">CH</span>
                <button
                  type="button"
                  class="channel-btn"
                  aria-label="Channel up"
                  @click=${() => this._triggerKey("ch_up")}
                >
                  ${sr}
                </button>
              </div>
            ` : g}

        <!-- Custom Native Buttons, Segmented Pills & Selectors -->
        ${Or(
      this.hass,
      this._config.entity,
      this._config.remote_custom_controls,
      this._config.remote_buttons,
      this._config.remote_device,
      (k) => this._openSelectorDialog(k),
      (k) => this._openMoreInfo(k),
      this._config.remote_entity
    )}
      </ha-card>

      <!-- Unified Selector Sheet Dialog (Sources, Sound Mode & Custom Selectors) -->
      <dialog
        class="m3e-dialog source-dialog"
        @click=${(k) => {
      k.target === this._sourceDialogEl && this._closeSourceDialog();
    }}
        @cancel=${(k) => {
      k.preventDefault(), this._closeSourceDialog();
    }}
        @touchmove=${Bt}
      >
        <div class="m3e-dialog-surface source-dialog-surface">
          <m3e-option-selector
            variant="standard"
            .sheetTitle=${this._selectorSheet?.title ?? P(this.hass, "sources")}
            .options=${(this._selectorSheet?.options ?? []).map((k) => ({
      value: k,
      label: k
    }))}
            .selectedValue=${this._selectorSheet?.current ?? ""}
            @m3e-select=${(k) => {
      this._selectorSheet?.onSelect(k.detail.value), this._closeSourceDialog();
    }}
            @m3e-close=${() => this._closeSourceDialog()}
          ></m3e-option-selector>
        </div>
      </dialog>
    `;
  }
};
pt.styles = [
  K,
  fr,
  Ar,
  B`
      :host {
        display: block;
      }

      ha-card.remote-card {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 16px;
        overflow: hidden;
      }

      /* Header */
      .remote-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .header-id {
        flex: 1 1 auto;
        min-width: 0;
        border: 0;
        padding: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
      }

      .header-icon {
        flex: 0 0 46px;
        width: 46px;
        height: 46px;
        border-radius: 50%;
        overflow: hidden;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        display: grid;
        place-items: center;
        transition:
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .header-avatar {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .header-icon.is-on {
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .header-icon svg,
      .header-icon ha-icon,
      .header-icon ha-state-icon {
        width: 24px;
        height: 24px;
        --mdc-icon-size: 24px;
      }

      .header-meta {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .header-title {
        font-size: 16px;
        font-weight: 600;
        line-height: 1.25;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .header-sub {
        font-size: 13px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .header-actions {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .power-btn {
        width: 48px;
        height: 48px;
        border: 0;
        padding: 0;
        border-radius: 24px;
        background: var(--md-sys-color-surface-container-highest, #33353b);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .power-btn.is-on {
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
        border-radius: 16px;
      }

      .power-btn:hover:not(.is-on) {
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #e3e2e6) 8%,
          var(--md-sys-color-surface-container-highest, #33353b)
        );
      }

      .power-btn:active {
        transform: scale(0.92);
        border-radius: 14px;
      }

      .power-btn svg {
        width: 24px;
        height: 24px;
      }

      /* Unified Selector Chips Row right below entity header */
      .selector-strip {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
      }

      .source-chip {
        flex: 1 1 0;
        min-width: 0;
        height: 40px;
        padding: 0 12px 0 14px;
        border: 0;
        border-radius: 20px;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        font-size: 13.5px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-fast);
      }

      .source-chip:only-child {
        flex: 0 1 auto;
        max-width: 100%;
      }

      .source-chip:hover {
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #e3e2e6) 8%,
          var(--md-sys-color-surface-container-high, #282930)
        );
      }

      .source-chip:active {
        transform: scale(0.96);
        border-radius: 12px;
      }

      .source-chip-icon {
        width: 18px;
        height: 18px;
        flex: 0 0 18px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .source-chip-label {
        flex: 1 1 auto;
        min-width: 0;
        text-align: left;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .source-chip-chevron {
        display: inline-flex;
        width: 18px;
        height: 18px;
        flex: 0 0 18px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .source-chip-chevron svg {
        width: 18px;
        height: 18px;
      }

      /* Hero 2-Column Zone */
      .hero-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 68px;
        gap: 12px;
        align-items: stretch;
      }

      .hero-grid.is-single {
        grid-template-columns: 1fr;
      }

      /* Gesture Touchpad */
      .remote-touchpad {
        position: relative;
        width: 100%;
        height: 204px;
        min-height: 204px;
        border-radius: 26px;
        background: var(--md-sys-color-surface-container-high, #282930);
        display: grid;
        place-items: center;
        touch-action: none;
        user-select: none;
        cursor: grab;
        overflow: hidden;
        transition: background-color var(--m3e-spring-effects-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .remote-touchpad.is-dragging {
        cursor: grabbing;
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #e3e2e6) 5%,
          var(--md-sys-color-surface-container-high, #282930)
        );
      }

      .touchpad-dot {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--md-sys-color-on-surface, #e3e2e6);
        pointer-events: none;
        will-change: transform;
        transition:
          transform var(--m3e-spring-bouncy),
          width var(--m3e-spring-spatial-fast),
          height var(--m3e-spring-spatial-fast);
      }

      .touchpad-dot.is-dragging {
        transition:
          width var(--m3e-spring-spatial-fast),
          height var(--m3e-spring-spatial-fast);
      }

      .touchpad-dot.is-pulsing {
        width: 32px;
        height: 32px;
      }

      /* Alternative 4-Way D-Pad */
      .dpad-surface {
        height: 204px;
        border-radius: 26px;
        background: var(--md-sys-color-surface-container-high, #282930);
        display: grid;
        grid-template-columns: 1fr 56px 1fr;
        grid-template-rows: 1fr 56px 1fr;
        place-items: center;
        padding: 8px;
      }

      .dpad-btn {
        width: 100%;
        height: 100%;
        border: 0;
        border-radius: 18px;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        transition:
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .dpad-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .dpad-btn:active {
        transform: scale(0.92);
      }

      .dpad-btn svg {
        width: 26px;
        height: 26px;
      }

      .dpad-btn.is-up {
        grid-column: 2;
        grid-row: 1;
      }
      .dpad-btn.is-left {
        grid-column: 1;
        grid-row: 2;
      }
      .dpad-btn.is-right {
        grid-column: 3;
        grid-row: 2;
      }
      .dpad-btn.is-down {
        grid-column: 2;
        grid-row: 3;
      }

      .dpad-center {
        grid-column: 2;
        grid-row: 2;
        width: 54px;
        height: 54px;
        border: 0;
        border-radius: 50%;
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
        font: inherit;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy);
      }

      .dpad-center:active {
        transform: scale(0.9);
        border-radius: 16px;
      }

      /* Vertical Connected M3 Expressive Volume Rocker */
      .volume-rocker {
        height: 204px;
        background: transparent;
        display: flex;
        flex-direction: column;
        padding: 0;
        gap: 3px;
      }

      .vol-btn {
        position: relative;
        overflow: hidden;
        flex: 1 1 0;
        border: 0;
        border-radius: 10px;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          background-color var(--m3e-spring-effects-fast),
          color var(--m3e-spring-effects-fast),
          border-radius var(--m3e-spring-bouncy),
          transform var(--m3e-spring-spatial-fast);
      }

      .vol-btn::before {
        content: '';
        position: absolute;
        inset: 0;
        background: currentColor;
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .vol-btn:hover::before {
        opacity: 0.08;
      }

      .vol-btn:active::before {
        opacity: 0.14;
      }

      .vol-btn:first-child {
        border-radius: 34px 34px 10px 10px;
      }

      .vol-btn:last-child {
        border-radius: 10px 10px 34px 34px;
      }

      .vol-btn:first-child:active {
        transform: translateY(-2px) scale(0.95);
        border-radius: 16px;
      }

      .vol-btn.is-mute:active {
        transform: scale(0.94);
        border-radius: 16px;
      }

      .vol-btn:last-child:active {
        transform: translateY(2px) scale(0.95);
        border-radius: 16px;
      }

      .vol-btn.is-muted {
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
        border-radius: 18px;
      }

      .vol-btn svg {
        position: relative;
        z-index: 1;
        width: 22px;
        height: 22px;
      }

      /* Connected M3 Expressive Navigation Group (Back | Home | Assist) */
      .essential-row {
        display: flex;
        align-items: stretch;
        gap: 3px;
        width: 100%;
      }

      .essential-btn {
        position: relative;
        overflow: hidden;
        flex: 1 1 0;
        height: 54px;
        border: 0;
        padding: 0;
        border-radius: 10px;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .essential-btn::before {
        content: '';
        position: absolute;
        inset: 0;
        background: currentColor;
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .essential-btn:hover::before {
        opacity: 0.08;
      }

      .essential-btn:active::before {
        opacity: 0.12;
      }

      .essential-btn:first-child {
        border-radius: 27px 10px 10px 27px;
      }

      .essential-btn:last-child {
        border-radius: 10px 27px 27px 10px;
      }

      .essential-btn.is-home {
        flex: 1.25 1 0;
        background: var(--md-sys-color-secondary-container, #3b4858);
        color: var(--md-sys-color-on-secondary-container, #d7e3f7);
      }

      .essential-btn.is-assist {
        background: var(--md-sys-color-tertiary-container, #573e5c);
        color: var(--md-sys-color-on-tertiary-container, #fad8fd);
      }

      .essential-btn:active {
        transform: scale(0.96);
        border-radius: 14px;
      }

      .essential-btn svg {
        position: relative;
        z-index: 1;
        width: 22px;
        height: 22px;
      }

      .essential-btn.is-home svg {
        width: 24px;
        height: 24px;
      }

      /* Connected M3 Expressive Transport Group (Prev | Play | Pause | Next) */
      .transport-row {
        display: flex;
        align-items: stretch;
        gap: 3px;
        width: 100%;
      }

      .transport-icon,
      .transport-circle {
        position: relative;
        overflow: hidden;
        flex: 1 1 0;
        height: 48px;
        border: 0;
        padding: 0;
        border-radius: 8px;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        cursor: pointer;
        display: grid;
        place-items: center;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
        -webkit-tap-highlight-color: transparent;
      }

      .transport-icon::before,
      .transport-circle::before {
        content: '';
        position: absolute;
        inset: 0;
        background: currentColor;
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .transport-icon:hover::before,
      .transport-circle:hover::before {
        opacity: 0.08;
      }

      .transport-icon:active::before,
      .transport-circle:active::before {
        opacity: 0.12;
      }

      .transport-row > :first-child {
        border-radius: 24px 8px 8px 24px;
      }

      .transport-row > :last-child {
        border-radius: 8px 24px 24px 8px;
      }

      .transport-icon {
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .transport-icon.is-prev:active {
        transform: translateX(-3px) scale(0.96);
        border-radius: 12px;
      }

      .transport-icon.is-next:active {
        transform: translateX(3px) scale(0.96);
        border-radius: 12px;
      }

      .transport-circle.is-active {
        border-radius: 14px;
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .transport-circle:active {
        transform: scale(0.96);
        border-radius: 12px;
      }

      .transport-icon svg,
      .transport-circle svg {
        position: relative;
        z-index: 1;
        width: 22px;
        height: 22px;
      }

      /* Channel Pill */
      .channel-pill {
        height: 50px;
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-surface-container-high, #282930);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 8px;
      }

      .channel-btn {
        width: 42px;
        height: 42px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        transition:
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .channel-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .channel-btn:active {
        transform: scale(0.9);
      }

      .channel-btn svg {
        width: 22px;
        height: 22px;
      }

      .channel-label {
        font-size: 14px;
        font-weight: 600;
        letter-spacing: 0.04em;
      }

      /* Source Sheet Dialog (inherits universal desktop modal + mobile bottom sheet) */
      dialog.source-dialog {
        --m3e-dialog-max-width: 400px;
        --m3e-dialog-mobile-max-height: 100dvh;
      }

      .source-dialog-surface {
        padding: 16px;
        gap: 12px;
        overflow: hidden;
      }

      .source-dialog-surface m3e-option-selector {
        flex: 1 1 auto;
        min-height: 0;
      }

      @media (max-width: 600px) {
        .source-dialog-surface {
          padding: 18px 16px calc(22px + env(safe-area-inset-bottom, 0px));
        }

        dialog.source-dialog.is-fullscreen-sheet .source-dialog-surface {
          padding-top: calc(18px + env(safe-area-inset-top, 0px));
        }
      }

      .source-dialog-header {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16px;
        font-weight: 600;
      }

      .dialog-close-btn {
        width: 36px;
        height: 36px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: inherit;
        display: grid;
        place-items: center;
        cursor: pointer;
        transition:
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .dialog-close-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .dialog-close-btn:active {
        transform: scale(0.92);
      }

      .dialog-close-btn svg {
        width: 22px;
        height: 22px;
      }

      .source-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        overflow-y: auto;
      }

      .source-option {
        min-height: 48px;
        padding: 0 18px;
        border: 0;
        border-radius: 16px;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: inherit;
        font: inherit;
        font-size: 14.5px;
        font-weight: 500;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-fast);
      }

      .source-option:active {
        transform: scale(0.98);
      }

      .source-option.is-selected {
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
        font-weight: 600;
      }

      .check-mark {
        font-weight: 700;
      }
    `
];
wt([
  A({ attribute: !1 })
], pt.prototype, "hass", 2);
wt([
  b()
], pt.prototype, "_config", 2);
wt([
  b()
], pt.prototype, "_padOffsetX", 2);
wt([
  b()
], pt.prototype, "_padOffsetY", 2);
wt([
  b()
], pt.prototype, "_padActive", 2);
wt([
  b()
], pt.prototype, "_padTapPulse", 2);
wt([
  b()
], pt.prototype, "_pressed", 2);
wt([
  b()
], pt.prototype, "_selectorSheet", 2);
wt([
  z("dialog.source-dialog")
], pt.prototype, "_sourceDialogEl", 2);
wt([
  z(".source-dialog-surface")
], pt.prototype, "_sourceSurfaceEl", 2);
pt = wt([
  U("m3e-remote-card")
], pt);
var En = Object.defineProperty, Mn = Object.getOwnPropertyDescriptor, ii = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Mn(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && En(e, i, r), r;
};
const Pn = 2200;
let se = class extends H {
  constructor() {
    super(...arguments), this._pressed = !1, this._activated = !1, this._resetTimer = null;
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-scene-card",
      entity: (t ? Object.keys(t.states).find(
        (i) => i.startsWith("scene.") || i.startsWith("script.") || i.startsWith("button.") || i.startsWith("input_button.")
      ) : void 0) ?? "scene.home"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: {
            entity: {
              domain: ["scene", "script", "button", "input_button", "automation"]
            }
          }
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:text-short",
          title: "Content",
          schema: [
            {
              name: "name",
              selector: { entity_name: {} },
              context: { entity: "entity" }
            },
            { name: "icon", selector: { icon: {} } },
            {
              name: "card_style",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "default", label: "Google Home (Default 28px)" },
                    { value: "morph", label: "Google Home Morph (28px ↔ Pillola)" },
                    { value: "pill", label: "Pillola piena (M3 Stadium)" },
                    { value: "expressive", label: "M3 Expressive Morph (20px ↔ Pillola)" },
                    { value: "compact", label: "Compatta (56px / 18px)" }
                  ]
                }
              }
            },
            {
              name: "accent",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "primary", label: "Primary (Tema M3Y)" },
                    { value: "secondary", label: "Secondary (Tema M3Y)" },
                    { value: "tertiary", label: "Tertiary (Tema M3Y)" }
                  ]
                }
              }
            },
            {
              type: "grid",
              name: "",
              schema: [
                { name: "use_entity_icon", selector: { boolean: {} } },
                { name: "hide_state", selector: { boolean: {} } }
              ]
            },
            {
              name: "state_content",
              selector: { ui_state_content: { allow_name: !1 } },
              context: { filter_entity: "entity" }
            },
            { name: "subtitle", selector: { text: {} } }
          ]
        }
      ],
      computeLabel: (t) => ({
        entity: "Scena, Script o Pulsante",
        name: "Nome",
        use_entity_icon: "Usa icona entità HA (al posto di Google Home)",
        hide_state: "Nascondi stato",
        state_content: "Contenuto stato (stato / attributi)",
        subtitle: "Sottotitolo opzionale",
        icon: "Icona personalizzata (vuoto = scintille Google Home)",
        accent: "Colore di attivazione (M3Y)",
        card_style: "Design della pillola (Material 3)"
      })[t.name] ?? t.name
    };
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-scene-card: you must define an entity");
    this._config = {
      accent: "primary",
      card_style: "default",
      ...t
    };
  }
  getCardSize() {
    return 2;
  }
  getGridOptions() {
    return { rows: "auto", min_rows: 1, columns: 6, min_columns: 3 };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resetTimer !== null && (window.clearTimeout(this._resetTimer), this._resetTimer = null);
  }
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_pressed") || t.has("_activated"))
      return !0;
    if (t.has("hass") && this._config && this.hass) {
      const e = this.hass.states[this._config.entity];
      return e !== this._prevEntityState ? (this._prevEntityState = e, !0) : !1;
    }
    return !1;
  }
  get _entity() {
    if (!(!this.hass || !this._config))
      return this.hass.states[this._config.entity];
  }
  get _isUnavailable() {
    return this._entity?.state === "unavailable";
  }
  _trigger() {
    if (!this.hass || !this._config || this._isUnavailable) return;
    const t = this._config.entity, e = t.split(".")[0];
    e === "button" || e === "input_button" ? this.hass.callService(e, "press", { entity_id: t }) : e === "automation" ? this.hass.callService("automation", "trigger", { entity_id: t }) : e === "scene" || e === "script" ? this.hass.callService(e, "turn_on", { entity_id: t }) : this.hass.callService("homeassistant", "turn_on", { entity_id: t }), this._activated = !0, this._resetTimer !== null && window.clearTimeout(this._resetTimer), this._resetTimer = window.setTimeout(() => {
      this._activated = !1, this._resetTimer = null;
    }, Pn);
  }
  _renderIcon(t, e) {
    if (t && typeof customElements < "u" && customElements.get("ha-icon"))
      return p`<ha-icon .icon=${t}></ha-icon>`;
    if (this._config?.use_entity_icon && this._entity && typeof customElements < "u") {
      if (customElements.get("ha-state-icon"))
        return p`<ha-state-icon .hass=${this.hass} .stateObj=${this._entity}></ha-state-icon>`;
      const i = this._entity.attributes.icon;
      if (i && customElements.get("ha-icon"))
        return p`<ha-icon .icon=${i}></ha-icon>`;
    }
    return e ? p`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M9.5 3.5 11.4 9l5.6 1.9-5.6 1.9-1.9 5.7-1.9-5.7L2 10.9 7.6 9 9.5 3.5Zm9 1.5.9 2.6L22 8.5l-2.6.9-.9 2.6-.9-2.6L15 8.5l2.6-.9.9-2.6Zm0 10 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"
            />
          </svg>
        ` : p`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              d="M9.5 4.2 11.2 9.2 16.2 10.9 11.2 12.6 9.5 17.6 7.8 12.6 2.8 10.9 7.8 9.2 9.5 4.2Z"
            />
            <path
              fill="currentColor"
              d="M18.5 5l.8 2.2L21.5 8l-2.2.8-.8 2.2-.8-2.2L15.5 8l2.2-.8.8-2.2Zm0 10 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z"
            />
          </svg>
        `;
  }
  render() {
    if (!this._config) return g;
    const t = this._entity, e = gt(this.hass, t, this._config.name, this._config.entity), i = this._config.icon?.trim() || void 0, s = this._config.accent ?? "primary", r = `style-${this._config.card_style ?? "default"}`, a = this._config.subtitle?.trim() || "", o = this._isUnavailable ? P(this.hass, "offline") : this._activated ? P(this.hass, "started") : a, n = !!this._config.hide_state, l = !n && !this._activated ? Ce(this.hass, t, this._config.state_content, o) : null, d = n ? "" : l ?? o;
    return p`
      <ha-card
        class="scene-tile ${r} accent-${s} ${this._activated ? "is-on is-activated" : ""} ${this._pressed ? "is-pressed" : ""} ${this._isUnavailable ? "is-unavailable" : ""}"
        role="button"
        tabindex="0"
        aria-label=${e}
        @pointerdown=${(c) => {
      c.button === 0 && !this._isUnavailable && (this._pressed = !0);
    }}
        @pointerup=${() => {
      this._pressed && (this._pressed = !1, this._trigger());
    }}
        @pointerleave=${() => this._pressed = !1}
        @pointercancel=${() => this._pressed = !1}
        @keydown=${(c) => {
      (c.key === " " || c.key === "Enter") && (c.preventDefault(), this._trigger());
    }}
      >
        <div class="state-layer" aria-hidden="true"></div>
        <div class="tile-inner">
          <span class="scene-icon">${this._renderIcon(i, this._activated)}</span>
          <div class="tile-meta">
            <span class="tile-title">${e}</span>
            ${d ? p`<span class="tile-subtitle">${d}</span>` : g}
          </div>
          ${this._isUnavailable ? p`
                <span class="offline-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M4.47 21h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18c-.77 1.33.19 3 1.73 3ZM12 14a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1Zm1 4h-2v-2h2v2Z"
                    />
                  </svg>
                </span>
              ` : p`
                <span class="scene-check ${this._activated ? "visible" : ""}" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      class="check-path"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M5 13l4.5 4.5L19 7.5"
                    />
                  </svg>
                </span>
              `}
        </div>
      </ha-card>
    `;
  }
};
se.styles = [
  K,
  B`
      .scene-tile {
        height: 100%;
        min-height: 84px;
        cursor: pointer;
        outline: none;
        --m3e-scene-bg: var(--md-sys-color-primary-container, #dbe1ff);
        --m3e-scene-fg: var(--md-sys-color-on-primary-container, #16306b);
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          border-color var(--m3e-spring-effects-default);
      }

      .scene-tile.accent-secondary {
        --m3e-scene-bg: var(--md-sys-color-secondary-container, #dde1f9);
        --m3e-scene-fg: var(--md-sys-color-on-secondary-container, #161b2c);
      }

      .scene-tile.accent-tertiary {
        --m3e-scene-bg: var(--md-sys-color-tertiary-container, #fdd7f4);
        --m3e-scene-fg: var(--md-sys-color-on-tertiary-container, #2b122a);
      }

      .scene-tile.is-activated {
        background: var(--m3e-scene-bg);
        color: var(--m3e-scene-fg);
      }

      .scene-tile.is-pressed {
        transform: scale(0.965);
      }

      .scene-tile:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 2px;
      }

      .state-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: currentColor;
        opacity: 0;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .scene-tile:hover .state-layer {
        opacity: 0.06;
      }

      .scene-tile.is-pressed .state-layer {
        opacity: 0.11;
      }

      .tile-inner {
        position: relative;
        z-index: 1;
        height: 100%;
        min-height: 84px;
        padding: 12px 12px 12px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        pointer-events: none;
      }

      .scene-icon {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        transform: scale(1);
        transition:
          color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .scene-tile.is-activated .scene-icon {
        color: var(--m3e-scene-fg);
        animation: m3e-sparkle-pop 420ms cubic-bezier(0.2, 0.9, 0.2, 1);
      }

      @keyframes m3e-sparkle-pop {
        0% {
          transform: scale(0.82) rotate(-8deg);
        }
        55% {
          transform: scale(1.14) rotate(4deg);
        }
        100% {
          transform: scale(1) rotate(0deg);
        }
      }

      .scene-icon ha-icon,
      .scene-icon svg {
        width: 24px;
        height: 24px;
        --mdc-icon-size: 24px;
      }

      .tile-meta {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .tile-title {
        font-size: 14.5px;
        font-weight: 600;
        line-height: 18px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        word-break: break-word;
        transition: color var(--m3e-spring-effects-default);
      }

      .tile-subtitle {
        font-size: 13px;
        font-weight: 500;
        line-height: 17px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: color var(--m3e-spring-effects-default);
      }

      .scene-tile.is-activated .tile-title,
      .scene-tile.is-activated .tile-subtitle {
        color: var(--m3e-scene-fg);
      }

      /* Animated Checkmark on Activation */
      .scene-check {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
        color: var(--m3e-scene-fg);
        opacity: 0;
        transform: scale(0.6);
        transition:
          opacity var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .scene-check.visible {
        opacity: 1;
        transform: scale(1);
      }

      .scene-check svg {
        width: 22px;
        height: 22px;
      }

      .check-path {
        stroke-dasharray: 28;
        stroke-dashoffset: 28;
        transition: stroke-dashoffset 320ms cubic-bezier(0.2, 0.8, 0.2, 1) 60ms;
      }

      .scene-check.visible .check-path {
        stroke-dashoffset: 0;
      }
    `
];
ii([
  A({ attribute: !1 })
], se.prototype, "hass", 2);
ii([
  b()
], se.prototype, "_config", 2);
ii([
  b()
], se.prototype, "_pressed", 2);
ii([
  b()
], se.prototype, "_activated", 2);
se = ii([
  U("m3e-scene-card")
], se);
var Tn = Object.defineProperty, An = Object.getOwnPropertyDescriptor, Ri = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? An(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Tn(e, i, r), r;
};
let we = class extends H {
  constructor() {
    super(...arguments), this._expandedIndex = 0, this._onItemMoved = (t) => {
      if (t.stopPropagation(), !this._config) return;
      const { oldIndex: e, newIndex: i } = t.detail, s = [...this._config.items ?? []];
      if (e < 0 || i < 0 || e >= s.length || i >= s.length || e === i)
        return;
      const [r] = s.splice(e, 1);
      s.splice(i, 0, r), this._expandedIndex === e ? this._expandedIndex = i : this._expandedIndex > e && this._expandedIndex <= i ? this._expandedIndex -= 1 : this._expandedIndex < e && this._expandedIndex >= i && (this._expandedIndex += 1), this._emitConfig({ ...this._config, items: s });
    }, this._computeTopLabel = (t) => ({
      title: "Titolo in alto a sinistra",
      icon: "Icona in alto a sinistra (vuoto = Casa M3)",
      show_unit: "Mostra unità di misura accanto ai valori"
    })[t.name] ?? t.name, this._computeItemLabel = (t) => ({
      entity: "Sensore / Entità",
      name: "Nome personalizzato (opzionale)",
      attribute: "Attributo (vuoto = stato / temp. attuale)"
    })[t.name] ?? t.name;
  }
  setConfig(t) {
    this._config = {
      ...t,
      items: Array.isArray(t.items) ? t.items.map((e) => ({ ...e })) : []
    };
  }
  _emitConfig(t) {
    this._config = t, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _onTopChanged(t) {
    if (!this._config) return;
    const e = t.detail.value, i = {
      ...this._config,
      title: e.title || "",
      icon: e.icon || "",
      show_unit: !!e.show_unit
    };
    i.title || delete i.title, i.icon || delete i.icon, this._emitConfig(i);
  }
  _onItemChanged(t, e) {
    if (!this._config) return;
    const i = [...this._config.items ?? []], s = {
      ...i[t],
      ...e.detail.value
    };
    s.name || delete s.name, s.attribute || delete s.attribute, i[t] = s, this._emitConfig({ ...this._config, items: i });
  }
  _addItem() {
    if (!this._config) return;
    const t = [...this._config.items ?? [], { entity: "" }];
    this._expandedIndex = t.length - 1, this._emitConfig({ ...this._config, items: t });
  }
  _removeItem(t, e) {
    if (e.stopPropagation(), !this._config) return;
    const i = [...this._config.items ?? []];
    i.splice(t, 1), this._expandedIndex >= i.length && (this._expandedIndex = Math.max(0, i.length - 1)), this._emitConfig({ ...this._config, items: i });
  }
  _buildTopSchema() {
    return [
      {
        type: "grid",
        name: "",
        schema: [
          { name: "title", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ]
      },
      { name: "show_unit", selector: { boolean: {} } }
    ];
  }
  _buildItemSchema(t) {
    const e = [{ name: "entity", required: !0, selector: { entity: {} } }];
    return t.entity ? e.push({
      type: "grid",
      name: "",
      schema: [
        { name: "name", selector: { text: {} } },
        { name: "attribute", selector: { attribute: { entity_id: t.entity } } }
      ]
    }) : e.push({ name: "name", selector: { text: {} } }), e;
  }
  _itemTitle(t, e) {
    return t.name ? t.name : t.entity ? this.hass?.states[t.entity]?.attributes.friendly_name || t.entity : `Sensore #${e + 1}`;
  }
  render() {
    if (!this.hass || !this._config) return g;
    const t = this._config.items ?? [];
    return p`
      <div class="editor-root">
        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:text-short"></ha-icon>
          <span slot="header">Content</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${{
      title: this._config.title ?? "",
      icon: this._config.icon ?? "",
      show_unit: !!this._config.show_unit
    }}
              .schema=${this._buildTopSchema()}
              .computeLabel=${this._computeTopLabel}
              @value-changed=${this._onTopChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:format-list-bulleted"></ha-icon>
          <span slot="header">Sensori (${t.length})</span>
          <div class="panel-body">
            ${t.length === 0 ? p`<div class="empty-hint">Nessun sensore aggiunto.</div>` : p`
                  <ha-sortable
                    handle-selector=".drag-handle"
                    @item-moved=${this._onItemMoved}
                  >
                    <div class="items-list">
                      ${t.map((e, i) => {
      const s = this._expandedIndex === i, r = e.entity ? this.hass?.states[e.entity] : void 0, a = {
        entity: e.entity ?? "",
        name: e.name ?? "",
        attribute: e.attribute ?? ""
      };
      return p`
                          <div class="item-row ${s ? "is-expanded" : ""}">
                            <div
                              class="item-header"
                              role="button"
                              tabindex="0"
                              @click=${() => {
        this._expandedIndex = s ? -1 : i;
      }}
                            >
                              <div class="drag-handle" @click=${(o) => o.stopPropagation()}>
                                <ha-icon icon="mdi:drag"></ha-icon>
                              </div>

                              <div class="item-icon" aria-hidden="true">
                                ${r ? p`<ha-state-icon
                                      .hass=${this.hass}
                                      .stateObj=${r}
                                    ></ha-state-icon>` : p`<ha-icon icon="mdi:gauge"></ha-icon>`}
                              </div>

                              <div class="item-summary">
                                <span class="item-title">${this._itemTitle(e, i)}</span>
                                <span class="item-sub">
                                  ${e.entity ? e.attribute ? `${e.entity} · ${e.attribute}` : e.entity : "Seleziona un sensore"}
                                </span>
                              </div>

                              <div class="item-actions">
                                <ha-icon-button
                                  class="row-action"
                                  .label=${s ? "Comprimi" : "Modifica"}
                                  @click=${(o) => {
        o.stopPropagation(), this._expandedIndex = s ? -1 : i;
      }}
                                >
                                  <ha-icon
                                    icon=${s ? "mdi:chevron-up" : "mdi:chevron-down"}
                                  ></ha-icon>
                                </ha-icon-button>
                                <ha-icon-button
                                  class="row-action danger"
                                  .label=${"Rimuovi"}
                                  @click=${(o) => this._removeItem(i, o)}
                                >
                                  <ha-icon icon="mdi:delete-outline"></ha-icon>
                                </ha-icon-button>
                              </div>
                            </div>

                            ${s ? p`
                                  <div class="item-body">
                                    <ha-form
                                      .hass=${this.hass}
                                      .data=${a}
                                      .schema=${this._buildItemSchema(e)}
                                      .computeLabel=${this._computeItemLabel}
                                      @value-changed=${(o) => this._onItemChanged(i, o)}
                                    ></ha-form>
                                  </div>
                                ` : g}
                          </div>
                        `;
    })}
                    </div>
                  </ha-sortable>
                `}

            <div class="add-row">
              <ha-button appearance="filled" size="small" @click=${this._addItem}>
                <ha-icon slot="start" icon="mdi:plus"></ha-icon>
                Aggiungi sensore
              </ha-button>
            </div>
          </div>
        </ha-expansion-panel>
      </div>
    `;
  }
};
we.styles = B`
    :host {
      display: block;
    }

    .editor-root {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    ha-expansion-panel {
      display: block;
      --expansion-panel-summary-padding: 0 16px;
      --expansion-panel-content-padding: 0;
    }

    .panel-body {
      padding: 12px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .empty-hint {
      font-size: 13px;
      color: var(--secondary-text-color);
      padding: 4px 2px;
    }

    .items-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .item-row {
      border-radius: var(--ha-border-radius-lg, 12px);
      border: 1px solid var(--outline-color, var(--divider-color));
      background: var(--card-background-color, transparent);
      overflow: hidden;
      transition: border-color 150ms ease;
    }

    .item-row.is-expanded {
      border-color: var(--primary-color);
    }

    .item-header {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 52px;
      padding: 4px 6px 4px 8px;
      cursor: pointer;
      user-select: none;
    }

    .item-header:hover {
      background: var(--secondary-background-color, rgba(128, 128, 128, 0.06));
    }

    .drag-handle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 36px;
      color: var(--secondary-text-color);
      cursor: grab;
      flex-shrink: 0;
      --mdc-icon-size: 20px;
    }

    .drag-handle:active {
      cursor: grabbing;
    }

    .item-icon {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--secondary-background-color, rgba(128, 128, 128, 0.12));
      color: var(--secondary-text-color);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      --mdc-icon-size: 19px;
    }

    .item-summary {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }

    .item-title {
      font-size: 14px;
      font-weight: 500;
      line-height: 1.3;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .item-sub {
      font-size: 12px;
      line-height: 1.3;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .item-actions {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .row-action {
      color: var(--secondary-text-color);
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 20px;
    }

    .row-action.danger:hover {
      color: var(--error-color);
    }

    .item-body {
      padding: 12px 14px 14px;
      border-top: 1px solid var(--divider-color);
    }

    .add-row {
      display: flex;
      justify-content: flex-start;
      padding-top: 2px;
    }
  `;
Ri([
  A({ attribute: !1 })
], we.prototype, "hass", 2);
Ri([
  b()
], we.prototype, "_config", 2);
Ri([
  b()
], we.prototype, "_expandedIndex", 2);
we = Ri([
  U("m3e-stack-card-editor")
], we);
var On = Object.defineProperty, In = Object.getOwnPropertyDescriptor, _s = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? In(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && On(e, i, r), r;
};
let ti = class extends H {
  setConfig(t) {
    if (!t)
      throw new Error("m3e-stack-card: configurazione mancante");
    this._config = {
      ...t,
      show_unit: !!t.show_unit,
      items: Array.isArray(t.items) ? t.items : []
    };
  }
  getCardSize() {
    const t = this._config?.items?.length ?? 2;
    return Math.max(3, 1 + Math.ceil(t / 2) * 2);
  }
  getGridOptions() {
    return {
      rows: "auto",
      min_rows: 2,
      columns: 12,
      min_columns: 6
    };
  }
  static getConfigElement() {
    return document.createElement("m3e-stack-card-editor");
  }
  static getStubConfig(t) {
    const e = t?.states ?? {}, i = Object.keys(e).filter(
      (r) => r.startsWith("sensor.") && e[r]?.attributes.device_class === "temperature" || r.startsWith("climate.")
    ).slice(0, 3);
    return {
      type: "custom:m3e-stack-card",
      title: "Indoor temperatures",
      show_unit: !1,
      items: i.length > 0 ? i.map((r) => ({ entity: r })) : [{ entity: "sensor.temperature" }]
    };
  }
  shouldUpdate(t) {
    if (!this._config) return !1;
    if (t.has("_config")) return !0;
    if (t.has("hass")) {
      const e = t.get("hass");
      if (!e || !this.hass) return !0;
      for (const i of this._config.items)
        if (i.entity && e.states[i.entity] !== this.hass.states[i.entity])
          return !0;
      return e.themes?.darkMode !== this.hass.themes?.darkMode;
    }
    return !0;
  }
  _formatValue(t, e) {
    if (!e) return "—";
    const i = e.entity_id.split(".")[0];
    let s;
    if (t.attribute ? s = e.attributes[t.attribute] : i === "climate" && e.attributes.current_temperature !== void 0 ? s = e.attributes.current_temperature : s = e.state, s == null || s === "") return "—";
    const r = String(s).trim(), a = r.toLowerCase();
    if (a === "unavailable" || a === "unknown") return "Offline";
    let o = r;
    if (/^-?\d+\.\d+$/.test(r)) {
      const n = Number(r);
      Number.isNaN(n) || (o = Number.isInteger(n) ? String(n) : String(Number(n.toFixed(1))));
    }
    if (this._config?.show_unit && !t.attribute) {
      const n = e.attributes.unit_of_measurement;
      if (typeof n == "string" && n.trim()) {
        const l = n.trim();
        return l === "°" || l === "%" || l === "°C" || l === "°F" ? `${o}${l}` : `${o} ${l}`;
      }
    }
    return o;
  }
  _renderHeaderIcon() {
    const t = this._config?.icon?.trim();
    return t ? p`<ha-icon .icon=${t}></ha-icon>` : p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 5.69 17 10.19V18h-2v-6H9v6H7v-7.81l5-4.5M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3Z"
        />
      </svg>
    `;
  }
  render() {
    if (!this._config) return g;
    const t = this._config.title?.trim() || "Indoor temperatures", e = this._config.items ?? [];
    return p`
      <ha-card class="stack-card">
        <header class="stack-header">
          <span class="stack-icon" aria-hidden="true">${this._renderHeaderIcon()}</span>
          <span class="stack-title">${t}</span>
        </header>

        ${e.length === 0 ? p`<div class="empty-hint">Aggiungi due o più sensori dalla configurazione</div>` : p`
              <div class="stack-list">
                ${e.map((i) => {
      const s = i.entity ? this.hass?.states[i.entity] : void 0, r = i.name || s?.attributes.friendly_name || i.entity || "Sensore", a = this._formatValue(i, s);
      return p`
                    <div class="stack-row">
                      <span class="row-name">${r}</span>
                      <span class="row-value">${a}</span>
                    </div>
                  `;
    })}
              </div>
            `}
      </ha-card>
    `;
  }
};
ti.styles = [
  K,
  B`
      :host {
        display: block;
        width: 100%;
      }

      .stack-card {
        padding: 20px 22px 22px;
        display: flex;
        flex-direction: column;
        gap: 18px;
      }

      .stack-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0;
        margin: 0;
      }

      .stack-icon {
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      }

      .stack-icon svg {
        width: 24px;
        height: 24px;
        display: block;
      }

      .stack-icon ha-icon {
        --mdc-icon-size: 22px;
        line-height: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .stack-title {
        font-size: 17px;
        font-weight: 500;
        line-height: 22px;
        letter-spacing: -0.005em;
        color: var(--md-sys-color-on-surface, var(--primary-text-color));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .stack-list {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .stack-row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 16px;
      }

      .row-name {
        font-size: 16px;
        font-weight: 400;
        line-height: 22px;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }

      .row-value {
        font-size: 16.5px;
        font-weight: 600;
        line-height: 22px;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface, var(--primary-text-color));
        flex-shrink: 0;
      }

      .empty-hint {
        font-size: 13.5px;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      }
    `
];
_s([
  A({ attribute: !1 })
], ti.prototype, "hass", 2);
_s([
  b()
], ti.prototype, "_config", 2);
ti = _s([
  U("m3e-stack-card")
], ti);
const Ir = /^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/, Dn = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/, Dr = /* @__PURE__ */ new Set(["s", "sec", "secs", "second", "seconds", "min", "mins", "minute", "minutes", "m", "h", "hr", "hrs", "hour", "hours", "d", "day", "days"]);
function rr(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function Gt(t) {
  if (t == null) return null;
  const e = String(t).trim();
  if (!e) return null;
  const i = e.match(/^(\d+):(\d{2}):(\d{2})$/);
  if (i)
    return (Number(i[1]) * 3600 + Number(i[2]) * 60 + Number(i[3])) * 1e3;
  let s = 0, r = !1;
  const a = /(\d+(?:\.\d+)?)\s*(d|days?|giorn[io]|h|hrs?|hours?|or[ae]|m|mins?|minutes?|minut[io]|s|secs?|seconds?|second[io])\b/gi;
  let o;
  for (; (o = a.exec(e)) !== null; ) {
    r = !0;
    const n = parseFloat(o[1]), l = o[2].toLowerCase();
    l.startsWith("d") || l.startsWith("giorn") ? s += n * 864e5 : l.startsWith("h") || l.startsWith("or") ? s += n * 36e5 : l.startsWith("m") ? s += n * 6e4 : l.startsWith("s") && (s += n * 1e3);
  }
  return r ? s : null;
}
function Xi(t, e) {
  if (!e) return null;
  const i = e.trim().toLowerCase();
  return Dr.has(i) ? i === "s" || i.startsWith("sec") ? t * 1e3 : i === "m" || i.startsWith("min") ? t * 6e4 : i === "h" || i.startsWith("hr") || i.startsWith("hour") ? t * 36e5 : i === "d" || i.startsWith("day") ? t * 864e5 : null : null;
}
function ze(t, e) {
  if (e) {
    if (typeof e.attributes.timestamp == "number" && Number.isFinite(e.attributes.timestamp)) {
      const r = e.attributes.timestamp;
      if (r >= 0 && r <= 86400 && e.attributes.has_date === !1) {
        const a = /* @__PURE__ */ new Date();
        return a.setHours(0, 0, 0, 0), a.getTime() + r * 1e3;
      }
      return r > 1e12 ? r : r * 1e3;
    }
    if (typeof e.attributes.finishes_at == "string") {
      const r = Date.parse(e.attributes.finishes_at);
      if (Number.isFinite(r)) return r;
    }
  }
  if (t == null) return null;
  const i = String(t).trim();
  if (!i || i === "unavailable" || i === "unknown" || i === "none") return null;
  if (i.toLowerCase() === "now") return Date.now();
  const s = i.match(Dn);
  if (s) {
    const r = /* @__PURE__ */ new Date();
    return r.setHours(Number(s[1]), Number(s[2]), Number(s[3] ?? 0), 0), r.getTime();
  }
  if (Ir.test(i) || e?.attributes.device_class === "timestamp") {
    const r = Date.parse(i);
    if (Number.isFinite(r)) return r;
  }
  return null;
}
function qt(t, e) {
  if (t != null && t !== "") {
    const i = Number(String(t).trim().replace(",", "."));
    if (Number.isFinite(i)) return i;
  }
  if (e) {
    const i = Number(String(e.state ?? "").trim().replace(",", "."));
    if (Number.isFinite(i)) return i;
    if (typeof e.attributes.percentage == "number") return e.attributes.percentage;
    if (typeof e.attributes.battery_level == "number") return e.attributes.battery_level;
  }
  return null;
}
function ar(t) {
  const e = Math.max(0, Math.round(t / 1e3)), i = Math.floor(e / 3600), s = Math.floor(e % 3600 / 60), r = e % 60;
  return i > 0 ? s > 0 ? `${i}h ${s}m` : `${i}h` : s > 0 ? r > 0 && s < 10 ? `${s}m ${r}s` : `${s}m` : `${r}s`;
}
function or(t, e, i, s) {
  const r = `m3e_badge_prog_${t}`;
  try {
    const o = window.localStorage.getItem(r);
    if (o) {
      const n = JSON.parse(o);
      if (n && n.sig === e && Number.isFinite(n.startMs)) {
        if (s !== void 0 && (n.peakVal === void 0 || s > n.peakVal)) {
          const l = { sig: e, startMs: n.startMs, peakVal: s };
          return window.localStorage.setItem(r, JSON.stringify(l)), l;
        }
        return n;
      }
    }
  } catch {
  }
  const a = { sig: e, startMs: i, peakVal: s };
  try {
    window.localStorage.setItem(r, JSON.stringify(a));
  } catch {
  }
  return a;
}
const Ln = /(remain|left|rimanent|restant|time_to_full|time_left|charging_time|eta|countdown)/i;
function Nn(t) {
  if (!t) return !1;
  const e = `${t.entity_id} ${String(t.attributes.friendly_name ?? "")}`;
  return Ln.test(e);
}
function nr(t, e, i = Date.now()) {
  if (!t || !e.progress_enabled)
    return { percent: null, isTimeBased: !1 };
  const s = e.progress_entity?.trim() || e.entity, r = t.states[s], a = e.progress_start_entity ? t.states[e.progress_start_entity] : void 0, o = e.progress_end_entity ? t.states[e.progress_end_entity] : void 0, n = (w, $, M) => {
    if (w === null) return { percent: null, isTimeBased: $, liveRemainingText: M };
    const S = rr(w);
    return {
      percent: e.progress_invert ? rr(100 - S) : S,
      isTimeBased: $,
      liveRemainingText: M
    };
  }, l = r?.entity_id.startsWith("timer.") ? r : o?.entity_id.startsWith("timer.") ? o : void 0;
  if (l) {
    const w = Gt(l.attributes.duration);
    if (l.state === "idle" || !w || w <= 0)
      return n(0, !1);
    if (l.state === "active" && typeof l.attributes.finishes_at == "string") {
      const $ = Date.parse(l.attributes.finishes_at);
      if (Number.isFinite($)) {
        const M = Math.max(0, $ - i), S = (w - M) / w * 100;
        return n(S, !0, ar(M));
      }
    }
    if (l.state === "paused") {
      const $ = Gt(l.attributes.remaining);
      if ($ !== null) {
        const M = (w - $) / w * 100;
        return n(M, !1, ar($));
      }
    }
    return n(0, !1);
  }
  const d = ze(r?.state, r), c = !!e.progress_start_now || String(e.progress_start_value ?? "").trim().toLowerCase() === "now", h = a ? ze(a.state, a) : c ? null : ze(e.progress_start_value), u = o ? ze(o.state, o) : ze(e.progress_end_value);
  let m = u ?? d;
  if (m !== null) {
    c && m < i - 6e4 && !Ir.test(String(o?.state ?? r?.state ?? "")) && (m += 864e5);
    let w = h;
    if (w === null) {
      const T = !c && e.progress_start_value !== void 0 && e.progress_start_value !== "" ? Number(e.progress_start_value) : NaN;
      Number.isFinite(T) && T > 0 ? w = m - T * 6e4 : w = or(e.entity, `ts:${m}`, i).startMs;
    }
    m <= w && (i < m ? w -= 864e5 : m += 864e5);
    const $ = m - w;
    if ($ <= 0) return n(100, !0);
    const S = ((h !== null && u !== null && d !== null && d !== m ? d : i) - w) / $ * 100;
    return n(S, !0);
  }
  const f = String(r?.state ?? "").trim(), v = String(r?.attributes.unit_of_measurement ?? "").trim(), _ = qt(r?.state, r), y = Gt(f) ?? (_ !== null ? Xi(_, v) : null);
  if ((Nn(r) || !!e.progress_start_now || Gt(f) !== null && _ === null) && y !== null && (Dr.has(v.toLowerCase()) || r?.attributes.device_class === "duration" || Gt(f) !== null)) {
    if (y <= 0) return n(100, !1);
    const w = o ? Gt(o.state) ?? (qt(o.state, o) !== null ? Xi(
      qt(o.state, o),
      String(o.attributes.unit_of_measurement ?? v)
    ) : null) : null, $ = Gt(e.progress_end_value) ?? (e.progress_end_value !== void 0 && e.progress_end_value !== "" ? Xi(Number(e.progress_end_value), v || "min") : null);
    let M = w ?? $;
    if (!M || M <= 0) {
      const T = or(s, "rem_session", i, y);
      M = Math.max(y, T.peakVal ?? y);
    }
    const S = M > 0 ? (M - y) / M * 100 : 0;
    return n(S, !1);
  }
  if (_ !== null) {
    const w = (a ? qt(a.state, a) : null) ?? qt(e.progress_start_value) ?? (typeof r?.attributes.min == "number" ? r.attributes.min : null) ?? (typeof r?.attributes.minimum == "number" ? r.attributes.minimum : null) ?? 0, M = ((o ? qt(o.state, o) : null) ?? qt(e.progress_end_value) ?? (typeof r?.attributes.max == "number" ? r.attributes.max : null) ?? (typeof r?.attributes.maximum == "number" ? r.attributes.maximum : null) ?? 100) - w;
    if (M === 0) return n(0, !1);
    const S = (_ - w) / M * 100;
    return n(S, !1);
  }
  return n(null, !1);
}
var zn = Object.defineProperty, Rn = Object.getOwnPropertyDescriptor, Se = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Rn(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && zn(e, i, r), r;
};
const Hn = /* @__PURE__ */ new Set([
  "on",
  "open",
  "opening",
  "unlocked",
  "detected",
  "home",
  "playing",
  "heat",
  "heating",
  "cool",
  "cooling",
  "active",
  "problem",
  "alarm",
  "triggered",
  "true"
]);
let Dt = class extends H {
  constructor() {
    super(...arguments), this._pressed = !1, this._tick = 0, this._alertPulse = !1, this._tickTimer = null, this._tickIntervalMs = 0, this._alertPulseTimer = null;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._tickTimer !== null && (window.clearInterval(this._tickTimer), this._tickTimer = null, this._tickIntervalMs = 0), this._alertPulseTimer !== null && (window.clearTimeout(this._alertPulseTimer), this._alertPulseTimer = null);
  }
  updated() {
    const t = this._entity?.entity_id.startsWith("timer.") && this._entity.state === "active", e = this._config ? nr(this.hass, this._config) : null, i = !!(this._entity && (this._entity.attributes.device_class === "timestamp" || Xe(String(this._entity.state ?? ""), this.hass) !== null)), s = t ? 1e3 : e?.isTimeBased ? 5e3 : i ? 3e4 : 0;
    s !== this._tickIntervalMs && (this._tickTimer !== null && (window.clearInterval(this._tickTimer), this._tickTimer = null), this._tickIntervalMs = s, s > 0 && (this._tickTimer = window.setInterval(() => {
      this._tick++;
    }, s)));
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-status-badge: entity is required");
    const e = this._config;
    e && (e.entity !== t.entity || e.alert_attribute !== t.alert_attribute || e.alert_operator !== t.alert_operator || e.alert_value !== t.alert_value) && (this._prevAlertRaw = void 0, this._alertPulse = !1, this._alertPulseTimer !== null && (window.clearTimeout(this._alertPulseTimer), this._alertPulseTimer = null)), this._config = {
      badge_style: "glance",
      tap_action: "more-info",
      alert_color: !1,
      ...t
    };
  }
  getCardSize() {
    return 1;
  }
  getGridOptions() {
    return {
      rows: "auto",
      columns: 4,
      min_columns: 2
    };
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-status-badge",
      entity: Object.keys(t?.states ?? {}).find(
        (i) => i.startsWith("sensor.") || i.startsWith("binary_sensor.") || i.startsWith("person.") || i.startsWith("light.")
      ) ?? "sun.sun",
      badge_style: "glance",
      tap_action: "more-info"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: !0, selector: { entity: {} } },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:text-short",
          title: "Content",
          schema: [
            {
              name: "badge_style",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "glance", label: "Glance Mini (Cerchio · At a Glance)" },
                    { value: "glance_icon", label: "Glance Mini Solo Icona (Cerchio compatto)" },
                    { value: "split", label: "Split Tonal Pill (Fitbit Squircle · Telemetria)" },
                    { value: "dot", label: "Minimal Dot Badge (Ultra-compatto con pallino)" }
                  ]
                }
              }
            },
            {
              name: "name",
              selector: { entity_name: {} },
              context: { entity: "entity" }
            },
            { name: "icon", selector: { icon: {} } },
            {
              type: "grid",
              name: "",
              schema: [
                { name: "use_entity_icon", selector: { boolean: {} } },
                { name: "hide_state", selector: { boolean: {} } }
              ]
            },
            {
              name: "state_content",
              selector: { ui_state_content: { allow_name: !1 } },
              context: { filter_entity: "entity" }
            },
            { name: "active_state", selector: { text: {} } }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:palette",
          title: "Colori & Modalità Alert",
          schema: [
            {
              name: "base_color",
              selector: { ui_color: { default_color: "state", include_state: !0 } }
            },
            { name: "alert_color", selector: { boolean: {} } },
            {
              name: "alert_custom_color",
              selector: { ui_color: { default_color: "red", include_none: !0 } }
            },
            {
              name: "alert_attribute",
              selector: { attribute: {} },
              context: { filter_entity: "entity" }
            },
            {
              type: "grid",
              name: "",
              schema: [
                {
                  name: "alert_operator",
                  selector: {
                    select: {
                      mode: "dropdown",
                      options: [
                        { value: "equals", label: "Uguale a (stato/valore)" },
                        { value: "not_equals", label: "Diverso da" },
                        { value: "above", label: "Maggiore di (>)" },
                        { value: "below", label: "Minore di (<)" },
                        { value: "changed", label: "Quando cambia (o diverso da)" }
                      ]
                    }
                  }
                },
                { name: "alert_value", selector: { text: {} } }
              ]
            }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:progress-clock",
          title: "Progress (Entity Progress Badge)",
          schema: [
            {
              type: "grid",
              name: "",
              schema: [
                { name: "progress_enabled", selector: { boolean: {} } },
                { name: "progress_start_now", selector: { boolean: {} } }
              ]
            },
            { name: "progress_entity", selector: { entity: {} } },
            { name: "progress_start_entity", selector: { entity: {} } },
            { name: "progress_start_value", selector: { text: {} } },
            { name: "progress_end_entity", selector: { entity: {} } },
            { name: "progress_end_value", selector: { text: {} } },
            {
              type: "grid",
              name: "",
              schema: [
                { name: "progress_invert", selector: { boolean: {} } },
                { name: "progress_show_percent", selector: { boolean: {} } }
              ]
            },
            { name: "progress_show_entity_state", selector: { boolean: {} } }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:gesture-tap",
          title: "Interactions",
          schema: [
            {
              name: "tap_action",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "more-info", label: "Dettagli Home Assistant (More-info)" },
                    { value: "toggle", label: "Toggle stato" },
                    { value: "navigate", label: "Naviga / Apri Pop-up (#hash)" },
                    { value: "none", label: "Nessuna azione" }
                  ]
                }
              }
            },
            { name: "navigation_path", selector: { navigation: {} } }
          ]
        }
      ],
      computeLabel: (t) => ({
        entity: "Entità",
        badge_style: "Stile Badge (Material 3 Expressive)",
        name: "Nome",
        icon: "Icona personalizzata (vuoto = automatica)",
        use_entity_icon: "Usa icona entità HA (al posto di Google Home)",
        hide_state: "Nascondi stato",
        alert_color: "Attiva modalità Alert quando l’entità è attiva",
        base_color: "Colore base badge (armonizzato Material 3)",
        alert_custom_color: "Colore modalità Alert (vuoto = Errore M3)",
        alert_attribute: "Attributo da monitorare per Alert (vuoto = stato principale)",
        alert_operator: "Condizione Alert",
        alert_value: 'Valore / soglia Alert (opzionale per "Quando cambia")',
        state_content: "Contenuto stato (stato / attributi)",
        active_state: "Stati attivi personalizzati (es. on,open,problem)",
        tap_action: "Azione al tocco",
        navigation_path: "Percorso dashboard o #hash Pop-up",
        progress_enabled: "Abilita Entity Progress Badge",
        progress_start_now: "Partenza da ora (sveglie / remaining time)",
        progress_entity: "Entità progresso (vuoto = entità principale, es. history_stats)",
        progress_start_entity: "Entità valore iniziale (numero, counter, data/ora)",
        progress_start_value: "Valore iniziale fisso (es. 0, 07:30, now)",
        progress_end_entity: "Entità valore finale (numero, counter, data/ora, timer)",
        progress_end_value: "Valore finale fisso (es. 100, 22:00, minuti max)",
        progress_invert: "Inverti barra (100% → 0%)",
        progress_show_percent: "Mostra percentuale (%)",
        progress_show_entity_state: "Mostra stato entità progresso nella barra"
      })[t.name] ?? t.name
    };
  }
  shouldUpdate(t) {
    if (!this._config) return !1;
    if (t.has("_config") || t.has("_pressed") || t.has("_tick") || t.has("_alertPulse"))
      return !0;
    if (t.has("hass") && this.hass) {
      const e = this.hass.states[this._config.entity], i = this._config.progress_entity ? this.hass.states[this._config.progress_entity] : void 0, s = this._config.progress_start_entity ? this.hass.states[this._config.progress_start_entity] : void 0, r = this._config.progress_end_entity ? this.hass.states[this._config.progress_end_entity] : void 0, a = t.get("hass");
      return e !== this._prevEntity || i !== this._prevProgressEntity || s !== this._prevStartEntity || r !== this._prevEndEntity || a?.themes?.darkMode !== this.hass.themes?.darkMode ? (this._prevEntity = e, this._prevProgressEntity = i, this._prevStartEntity = s, this._prevEndEntity = r, !0) : !1;
    }
    return !1;
  }
  get _entity() {
    if (!(!this.hass || !this._config))
      return this.hass.states[this._config.entity];
  }
  get _isUnavailable() {
    const t = this._entity?.state;
    return !t || t === "unavailable" || t === "unknown";
  }
  get _isActive() {
    if (this._isUnavailable || !this._entity) return !1;
    const t = String(this._entity.state ?? "").toLowerCase();
    return this._config?.active_state?.trim() ? this._config.active_state.split(",").map((i) => i.trim().toLowerCase()).filter(Boolean).includes(t) : Hn.has(t);
  }
  _getAlertSourceValue(t) {
    if (!t) return "";
    const e = this._config?.alert_attribute?.trim(), i = e ? t.attributes?.[e] : t.state;
    return i == null ? "" : typeof i == "object" ? JSON.stringify(i) : String(i).trim();
  }
  _isAlertTriggered(t, e) {
    const i = this._config;
    if (!i) return !1;
    if (!!!(i.alert_attribute?.trim() || i.alert_operator || i.alert_value?.trim()))
      return t && (!!i.alert_color || e === "alert");
    const r = this._entity;
    if (!r || this._isUnavailable) return !1;
    const a = this._getAlertSourceValue(r), o = i.alert_value?.trim() ?? "", n = i.alert_operator ?? (o ? "equals" : "changed");
    if (n === "changed")
      return o ? a.toLowerCase() !== o.toLowerCase() : this._alertPulse;
    if (!o) return !1;
    if (n === "above" || n === "below") {
      const c = Number(a), h = Number(o);
      return !Number.isFinite(c) || !Number.isFinite(h) ? !1 : n === "above" ? c > h : c < h;
    }
    const l = o.split(",").map((c) => c.trim().toLowerCase()).filter(Boolean), d = a.toLowerCase();
    return n === "equals" ? l.includes(d) : n === "not_equals" ? a !== "" && !l.includes(d) : !1;
  }
  willUpdate(t) {
    if (!this._config || !t.has("hass") && !t.has("_config"))
      return;
    const e = !!(this._config.alert_attribute?.trim() || this._config.alert_operator || this._config.alert_value?.trim()), i = this._config.alert_operator ?? (this._config.alert_value?.trim() ? "equals" : "changed");
    if (!e || i !== "changed" || this._config.alert_value?.trim())
      return;
    const s = this._getAlertSourceValue(this._entity);
    this._prevAlertRaw === void 0 ? this._prevAlertRaw = s : s !== this._prevAlertRaw && (this._prevAlertRaw = s, this._alertPulse = !0, this._alertPulseTimer !== null && window.clearTimeout(this._alertPulseTimer), this._alertPulseTimer = window.setTimeout(() => {
      this._alertPulse = !1, this._alertPulseTimer = null;
    }, 12e3));
  }
  _formatEntityValue(t) {
    if (!t || !t.state || t.state === "unavailable" || t.state === "unknown")
      return P(this.hass, "offline");
    const e = String(t.state ?? "").trim(), i = Xe(e, this.hass);
    if (i) return i;
    const s = e.toLowerCase();
    if (s === "home") return P(this.hass, "home");
    if (s === "not_home") return P(this.hass, "away");
    if (s === "on") return P(this.hass, "on");
    if (s === "off") return P(this.hass, "off");
    const r = String(t.attributes.unit_of_measurement ?? "");
    if (/^-?\d+\.\d+$/.test(e)) {
      const a = parseFloat(e), o = Number.isInteger(a) ? String(a) : a.toFixed(1).replace(/\.0$/, "");
      return r ? `${o} ${r}` : o;
    }
    if (typeof this.hass?.formatEntityState == "function")
      try {
        return this.hass.formatEntityState(t);
      } catch {
      }
    return r ? `${e} ${r}` : e;
  }
  _onTap() {
    if (!this.hass || !this._config) return;
    const t = this._config.tap_action ?? "more-info";
    if (t !== "none") {
      if (t === "toggle") {
        const e = this._config.entity.split(".")[0];
        this.hass.callService(e, "toggle", { entity_id: this._config.entity });
        return;
      }
      if (t === "navigate" && this._config.navigation_path) {
        me(this, this.hass, this._config.navigation_path);
        return;
      }
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId: this._config.entity },
          bubbles: !0,
          composed: !0
        })
      );
    }
  }
  _renderIcon(t, e = !1) {
    const i = this._config?.icon?.trim();
    if (i && typeof customElements < "u" && customElements.get("ha-icon"))
      return p`<ha-icon .icon=${i}></ha-icon>`;
    if (this._config?.use_entity_icon && t && typeof customElements < "u") {
      if (customElements.get("ha-state-icon"))
        return p`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`;
      const s = t.attributes.icon;
      if (s && customElements.get("ha-icon"))
        return p`<ha-icon .icon=${s}></ha-icon>`;
    }
    return ue(t, e);
  }
  render() {
    if (!this._config) return g;
    const t = this._entity, e = this._config.badge_style ?? "glance", i = e === "alert" ? "split" : e, s = this._isUnavailable, r = this._isActive, a = !s && this._isAlertTriggered(r, e), o = gt(this.hass, t, this._config.name, this._config.entity), n = this.hass?.themes?.darkMode !== !1, l = s ? null : a && this._config.alert_custom_color ? xi(this._config.alert_custom_color, n) : !a && this._config.base_color ? xi(this._config.base_color, n) : null, d = nr(this.hass, this._config), c = d.percent !== null, h = d.percent ?? 0, u = this._config.progress_enabled && this._config.progress_show_entity_state && this._config.progress_entity ? this.hass?.states[this._config.progress_entity] : void 0, m = u ?? t, f = d.liveRemainingText || this._formatEntityValue(m), v = !!this._config.hide_state, _ = !v && !u ? Ce(this.hass, t, this._config.state_content, f) : null;
    let y = v ? "" : _ ?? f;
    if (!v && this._config.progress_show_percent && c) {
      const E = `${Math.round(h)}%`;
      y = y && !y.includes("%") ? `${y} · ${E}` : E;
    }
    const x = s ? "is-unavailable" : a ? "is-alert" : r ? "is-active" : "is-inactive", w = (this._config.tap_action ?? "more-info") !== "none", $ = 119.38, M = $ * (1 - h / 100), S = [];
    return c && S.push(`--badge-pct: ${h.toFixed(1)}%`), l && S.push(
      `--m3e-badge-container: ${l.container}`,
      `--m3e-badge-well: ${l.well}`,
      `--m3e-badge-progress: ${l.progressFill}`,
      `--m3e-badge-on-container: ${l.onContainer}`,
      `--m3e-badge-accent: ${l.accent}`,
      `--m3e-badge-on-accent: ${l.onAccent}`
    ), p`
      <button
        type="button"
        class="m3e-badge style-${i} ${x} ${l ? "has-custom-color" : ""} ${c ? "has-progress" : ""} ${this._pressed ? "is-pressed" : ""} ${w ? "is-clickable" : ""}"
        style=${S.length > 0 ? S.join("; ") : ""}
        title="${o}${y ? ` · ${y}` : ""}"
        aria-label="${o}${y ? `, ${y}` : ""}"
        @pointerdown=${(E) => {
      !w || E.pointerType === "mouse" && E.button !== 0 || (this._pressed = !0);
    }}
        @pointerup=${() => this._pressed = !1}
        @pointerleave=${() => this._pressed = !1}
        @pointercancel=${() => this._pressed = !1}
        @click=${() => this._onTap()}
      >
        ${c && (i === "dot" || i === "split") ? p`<span class="badge-progress-fill" aria-hidden="true"></span>` : g}

        ${i === "glance" || i === "glance_icon" ? p`
              <span class="g-circle ${c ? "has-ring" : ""}" aria-hidden="true">
                ${c ? p`
                      <svg class="g-ring" viewBox="0 0 44 44" aria-hidden="true">
                        <circle class="g-ring-track" cx="22" cy="22" r="19" />
                        <circle
                          class="g-ring-fill"
                          cx="22"
                          cy="22"
                          r="19"
                          stroke-dasharray=${$}
                          stroke-dashoffset=${M}
                        />
                      </svg>
                    ` : g}
                <span class="g-circle-inner">${this._renderIcon(t, r)}</span>
              </span>
              ${i === "glance" ? p`
                    <span class="g-text">
                      ${y ? p`<span class="g-val">${y}</span>` : g}
                      <span class="g-lbl">${o}</span>
                    </span>
                  ` : g}
            ` : i === "dot" ? p`
                <span class="d-wrap" aria-hidden="true">
                  ${this._renderIcon(t, r)}
                  <span class="d-dot"></span>
                </span>
                <span class="d-txt">${y || o}</span>
              ` : p`
                <span class="s-content">
                  <span class="s-left" aria-hidden="true">${this._renderIcon(t, r)}</span>
                  <span class="s-right">
                    <span class="s-lbl">${o}</span>
                    ${y ? p`<span class="s-val">${y}</span>` : g}
                  </span>
                </span>
              `}
      </button>
    `;
  }
};
Dt.styles = [
  K,
  B`
      :host {
        display: inline-flex;
        width: auto;
        height: auto;
      }

      .m3e-badge {
        position: relative;
        overflow: hidden;
        border: 0;
        margin: 0;
        font-family: inherit;
        text-align: left;
        display: inline-flex;
        align-items: center;
        max-width: 100%;
        color: var(--md-sys-color-on-surface, var(--primary-text-color));
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default),
          border-radius var(--m3e-spring-bouncy);
        -webkit-tap-highlight-color: transparent;
      }

      .badge-progress-fill {
        position: absolute;
        inset: 0 auto 0 0;
        height: 100%;
        border-radius: 0;
        width: var(--badge-pct, 0%);
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary-container, #2e4379) 82%,
          transparent
        );
        transition: width 0.4s cubic-bezier(0.2, 0, 0, 1);
        pointer-events: none;
        z-index: 0;
      }

      .m3e-badge.is-alert .badge-progress-fill {
        background: color-mix(
          in srgb,
          var(--md-sys-color-error, #ffb4ab) 32%,
          var(--md-sys-color-error-container, #93000a)
        );
      }

      .style-dot.is-alert .badge-progress-fill {
        background: color-mix(
          in srgb,
          var(--md-sys-color-error-container, #93000a) 76%,
          transparent
        );
      }

      .m3e-badge.is-active:not(.is-alert) .badge-progress-fill {
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary, #b1c5ff) 35%,
          var(--md-sys-color-primary-container, #2e4379)
        );
      }

      .m3e-badge.style-dot.is-active:not(.is-alert) .badge-progress-fill {
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary-container, #2e4379) 76%,
          transparent
        );
      }

      .m3e-badge.has-custom-color .badge-progress-fill {
        background: var(--m3e-badge-progress);
      }

      .m3e-badge.is-clickable {
        cursor: pointer;
      }

      .m3e-badge.is-pressed {
        transform: scale(0.93);
      }

      .m3e-badge.is-unavailable {
        opacity: 1;
        color: color-mix(in srgb, var(--md-sys-color-on-surface, #e3e2e6) 46%, transparent);
      }

      .m3e-badge svg,
      .m3e-badge ha-icon {
        display: block;
        flex-shrink: 0;
      }

      /* =====================================================================
         1. GLANCE MINI (Compact At a Glance — 40px/44px circle + thick progress ring)
         ===================================================================== */
      .m3e-badge.style-glance {
        background: transparent;
        padding: 2px 6px 2px 2px;
        gap: 9px;
        border-radius: 9999px;
      }

      .m3e-badge.style-glance_icon {
        background: transparent;
        padding: 0;
        border-radius: 9999px;
      }

      .g-circle {
        position: relative;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }

      .style-glance_icon .g-circle {
        width: 44px;
        height: 44px;
      }

      .g-circle-inner {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(
          --md-sys-color-surface-container-highest,
          var(--secondary-background-color, rgba(128, 128, 128, 0.18))
        );
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        transition:
          width var(--m3e-spring-spatial-fast),
          height var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .g-circle.has-ring .g-circle-inner {
        width: calc(100% - 11px);
        height: calc(100% - 11px);
      }

      .g-ring {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
        pointer-events: none;
      }

      .g-ring-track {
        fill: none;
        stroke: color-mix(in srgb, var(--md-sys-color-outline-variant, #74777f) 34%, transparent);
        stroke-width: 4.2;
      }

      .g-ring-fill {
        fill: none;
        stroke: var(--md-sys-color-primary, #b1c5ff);
        stroke-width: 4.4;
        stroke-linecap: round;
        transition: stroke-dashoffset var(--m3e-spring-spatial-default);
      }

      .style-glance.is-active .g-circle-inner,
      .style-glance_icon.is-active .g-circle-inner {
        background: var(--md-sys-color-primary-container, #2e4379);
        color: var(--md-sys-color-on-primary-container, #dae2ff);
      }

      .style-glance.is-alert .g-circle-inner,
      .style-glance_icon.is-alert .g-circle-inner {
        background: var(--md-sys-color-error-container, #93000a);
        color: var(--md-sys-color-on-error-container, #ffdad6);
      }

      .style-glance.is-alert .g-ring-fill,
      .style-glance_icon.is-alert .g-ring-fill {
        stroke: var(--md-sys-color-error, #ffb4ab);
      }

      .style-glance.has-custom-color .g-circle-inner,
      .style-glance_icon.has-custom-color .g-circle-inner {
        background: var(--m3e-badge-container);
        color: var(--m3e-badge-on-container);
      }

      .style-glance.has-custom-color .g-ring-fill,
      .style-glance_icon.has-custom-color .g-ring-fill {
        stroke: var(--m3e-badge-accent);
      }

      .g-circle-inner svg,
      .g-circle-inner ha-icon {
        width: 19px;
        height: 19px;
        --mdc-icon-size: 19px;
      }

      .style-glance_icon .g-circle-inner svg,
      .style-glance_icon .g-circle-inner ha-icon {
        width: 21px;
        height: 21px;
        --mdc-icon-size: 21px;
      }

      .g-circle.has-ring .g-circle-inner svg,
      .g-circle.has-ring .g-circle-inner ha-icon {
        width: 16px;
        height: 16px;
        --mdc-icon-size: 16px;
      }

      .g-text {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }

      .g-val {
        font-size: 15px;
        font-weight: 600;
        line-height: 1.15;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .g-lbl {
        font-size: 11.5px;
        font-weight: 400;
        line-height: 1.15;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* =====================================================================
         2. SPLIT TONAL PILL (4-Layer Fitbit Stadium-Well Pill — 44px height)
         ===================================================================== */
      .m3e-badge.style-split {
        position: relative;
        height: 44px;
        padding: 5px 14px 5px 5px;
        border-radius: 14px;
        overflow: hidden;
        background: var(--md-sys-color-surface-container-low, #1f2027);
      }

      .m3e-badge.style-split.is-active {
        background: color-mix(
          in srgb,
          var(--md-sys-color-scrim, #000000) 28%,
          var(--md-sys-color-primary-container, #2e4379)
        );
        color: var(--md-sys-color-on-primary-container, #dae2ff);
      }

      .m3e-badge.style-split.is-alert {
        background: color-mix(
          in srgb,
          var(--md-sys-color-scrim, #000000) 28%,
          var(--md-sys-color-error-container, #93000a)
        );
        color: var(--md-sys-color-on-error-container, #ffdad6);
      }

      .m3e-badge.style-split.has-custom-color {
        background: var(--m3e-badge-container);
        color: var(--m3e-badge-on-container);
      }

      .s-content {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 9px;
        height: 100%;
        min-width: 0;
        flex: 1;
      }

      .s-left {
        width: 24px;
        height: 34px;
        border-radius: 9999px;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        background: color-mix(
          in srgb,
          var(--md-sys-color-scrim, #000000) 28%,
          var(--md-sys-color-surface-container-low, #1f2027)
        );
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        transition:
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .style-split.is-active .s-left {
        background: color-mix(
          in srgb,
          var(--md-sys-color-scrim, #000000) 44%,
          var(--md-sys-color-primary-container, #2e4379)
        );
        color: var(--md-sys-color-on-primary-container, #dae2ff);
      }

      .style-split.is-alert .s-left {
        background: color-mix(
          in srgb,
          var(--md-sys-color-scrim, #000000) 44%,
          var(--md-sys-color-error-container, #93000a)
        );
        color: var(--md-sys-color-on-error-container, #ffdad6);
      }

      .style-split.has-custom-color .s-left {
        background: var(--m3e-badge-well);
        color: var(--m3e-badge-on-container);
      }

      .s-left svg,
      .s-left ha-icon {
        width: 15px;
        height: 15px;
        --mdc-icon-size: 15px;
      }

      .s-right {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1px;
        min-width: 0;
      }

      .s-lbl {
        font-size: 10.5px;
        font-weight: 500;
        line-height: 1.1;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .style-split.is-active .s-lbl,
      .style-split.is-alert .s-lbl,
      .style-split.has-custom-color .s-lbl {
        color: inherit;
        opacity: 0.9;
      }

      .s-val {
        font-size: 14px;
        font-weight: 700;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* =====================================================================
         3. MINIMAL DOT BADGE (Compact with semantic status dot — 40px)
         ===================================================================== */
      .m3e-badge.style-dot {
        height: 40px;
        padding: 4px 14px 4px 4px;
        gap: 9px;
        border-radius: 9999px;
        background: var(--md-sys-color-surface-container, #1f2027);
      }

      .m3e-badge.style-dot.has-custom-color {
        background: var(--m3e-badge-container);
        color: var(--m3e-badge-on-container);
      }

      .d-wrap {
        position: relative;
        z-index: 1;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        background: var(--md-sys-color-surface-container-highest, #34353e);
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      }

      .style-dot.is-active .d-wrap {
        background: var(--md-sys-color-secondary-container, #3e4659);
        color: var(--md-sys-color-on-secondary-container, #dce2f9);
      }

      .style-dot.is-alert .d-wrap {
        background: var(--md-sys-color-error-container, #93000a);
        color: var(--md-sys-color-on-error-container, #ffdad6);
      }

      .style-dot.has-custom-color .d-wrap {
        background: var(--m3e-badge-well);
        color: var(--m3e-badge-on-container);
      }

      .d-wrap svg,
      .d-wrap ha-icon {
        width: 16px;
        height: 16px;
        --mdc-icon-size: 16px;
      }

      .d-dot {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--md-sys-color-outline-variant, #74777f);
        border: 2px solid var(--md-sys-color-surface-container, #1f2027);
        box-sizing: border-box;
      }

      .style-dot.is-active .d-dot {
        background: var(--md-sys-color-primary, #b1c5ff);
      }

      .style-dot.is-alert .d-dot {
        background: var(--md-sys-color-error, #ffb4ab);
      }

      .style-dot.has-custom-color .d-dot {
        background: var(--m3e-badge-accent);
        border-color: var(--m3e-badge-container);
      }

      .d-txt {
        position: relative;
        z-index: 1;
        font-size: 13.5px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `
];
Se([
  A({ attribute: !1 })
], Dt.prototype, "hass", 2);
Se([
  b()
], Dt.prototype, "_config", 2);
Se([
  b()
], Dt.prototype, "_pressed", 2);
Se([
  b()
], Dt.prototype, "_tick", 2);
Se([
  b()
], Dt.prototype, "_alertPulse", 2);
Dt = Se([
  U("m3e-status-badge")
], Dt);
let hi = null, ui = null;
function Ci(t, e = 4e3) {
  return typeof customElements > "u" ? Promise.resolve(!1) : customElements.get(t) ? Promise.resolve(!0) : Promise.race([
    customElements.whenDefined(t).then(() => !0),
    new Promise((i) => window.setTimeout(() => i(!!customElements.get(t)), e))
  ]);
}
async function Lr() {
  if (typeof customElements > "u") return !1;
  if (customElements.get("hui-card-features")) return !0;
  hi || (hi = (async () => {
    try {
      return window.loadCardHelpers && await (await window.loadCardHelpers()).createCardElement({ type: "tile", entity: "" }), await Ci("hui-tile-card", 3e3), await Ci("hui-card-features", 3e3);
    } catch {
      return !!customElements.get("hui-card-features");
    }
  })());
  const t = await hi;
  return t || (hi = null), t;
}
async function Nr() {
  if (typeof customElements > "u") return !1;
  if (customElements.get("hui-card-features-editor") && customElements.get("hui-sub-element-editor"))
    return !0;
  ui || (ui = (async () => {
    try {
      window.loadCardHelpers && await (await window.loadCardHelpers()).createCardElement({ type: "tile", entity: "" }), await Ci("hui-tile-card", 3500);
      const e = customElements.get("hui-tile-card");
      return e?.getConfigElement && await e.getConfigElement(), await Ci("hui-card-features-editor", 4e3);
    } catch {
      return !!customElements.get("hui-card-features-editor");
    }
  })());
  const t = await ui;
  return t || (ui = null), t;
}
function kt(t) {
  t.stopPropagation();
}
var Bn = Object.defineProperty, Fn = Object.getOwnPropertyDescriptor, ke = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Fn(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Bn(e, i, r), r;
};
let Lt = class extends H {
  constructor() {
    super(...arguments), this._mountedType = "", this._goBack = () => {
      this.dispatchEvent(new CustomEvent("go-back", { bubbles: !0, composed: !0 }));
    };
  }
  updated() {
    const t = this.config?.elementConfig, e = t?.type ?? "", i = typeof customElements < "u" && !!customElements.get("hui-sub-element-editor"), s = typeof customElements < "u" && !!customElements.get("hui-card-feature-editor");
    if (!i && !s && e && e !== this._mountedType && (this._mountedType = e, this._lastFeatureCfg = void 0, this._mountDirectCustomEditor(e, t)), this._customEditorEl) {
      const r = this._customEditorEl;
      r.hass = this.hass, r.lovelace = this.lovelace, r.context = this.context, this.context?.entity_id && this.hass?.states && (r.stateObj = this.hass.states[this.context.entity_id]), t && t !== this._lastFeatureCfg && (this._lastFeatureCfg = t, r.setConfig?.(t));
    }
  }
  async _mountDirectCustomEditor(t, e) {
    if (!t.startsWith("custom:") || typeof customElements > "u") return;
    const i = t.slice(7), s = customElements.get(i);
    if (s?.getConfigElement)
      try {
        const a = await s.getConfigElement();
        a.hass = this.hass, a.lovelace = this.lovelace, a.context = this.context, this.context?.entity_id && this.hass?.states && (a.stateObj = this.hass.states[this.context.entity_id]), this._lastFeatureCfg = e, a.setConfig?.(e), a.addEventListener("config-changed", (o) => {
          o.stopPropagation();
          const n = o.detail;
          this._emitConfigChanged(n?.config);
        }), this._customEditorEl = a;
      } catch {
        this._customEditorEl = void 0;
      }
  }
  _emitConfigChanged(t) {
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: !0,
        composed: !0,
        detail: { config: t }
      })
    );
  }
  render() {
    if (!this.hass || !this.config) return g;
    if (typeof customElements < "u" && !!customElements.get("hui-sub-element-editor"))
      return p`
        <hui-sub-element-editor
          .hass=${this.hass}
          .lovelace=${this.lovelace}
          .config=${this.config}
          .context=${this.context}
          @go-back=${this._goBack}
          @config-changed=${(r) => {
        r.stopPropagation(), this._emitConfigChanged(r.detail?.config);
      }}
        ></hui-sub-element-editor>
      `;
    const e = this.config.elementConfig, i = typeof customElements < "u" && !!customElements.get("hui-card-feature-editor"), s = this.context?.entity_id && this.hass.states ? this.hass.states[this.context.entity_id] : void 0;
    return p`
      <div class="sub-editor-shell">
        <div class="sub-header">
          <button type="button" class="back-btn" @click=${this._goBack} aria-label="Back">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2Z"
              />
            </svg>
          </button>
          <span class="sub-title">Feature</span>
        </div>

        <div class="sub-body">
          ${i && e ? p`
                <hui-card-feature-editor
                  .hass=${this.hass}
                  .lovelace=${this.lovelace}
                  .context=${this.context}
                  .stateObj=${s}
                  .config=${e}
                  @config-changed=${(r) => {
      r.stopPropagation(), this._emitConfigChanged(r.detail?.config);
    }}
                ></hui-card-feature-editor>
              ` : this._customEditorEl ? p`${this._customEditorEl}` : p`
                  <div class="fallback-msg">
                    Editor visuale non disponibile per questa feature. Usa <strong>Show code editor</strong> per modificarla in YAML.
                  </div>
                `}
        </div>
      </div>
    `;
  }
};
Lt.styles = B`
    :host {
      display: block;
    }

    .sub-editor-shell {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .sub-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--divider-color, rgba(128, 128, 128, 0.2));
    }

    .back-btn {
      width: 36px;
      height: 36px;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--primary-text-color);
      display: grid;
      place-items: center;
      cursor: pointer;
      padding: 0;
    }

    .back-btn:hover {
      background: rgba(128, 128, 128, 0.14);
    }

    .back-btn svg {
      width: 22px;
      height: 22px;
    }

    .sub-title {
      font-size: 16px;
      font-weight: 500;
      color: var(--primary-text-color);
    }

    .fallback-msg {
      font-size: 13px;
      color: var(--secondary-text-color);
      padding: 12px 4px;
    }
  `;
ke([
  A({ attribute: !1 })
], Lt.prototype, "hass", 2);
ke([
  A({ attribute: !1 })
], Lt.prototype, "lovelace", 2);
ke([
  A({ attribute: !1 })
], Lt.prototype, "config", 2);
ke([
  A({ attribute: !1 })
], Lt.prototype, "context", 2);
ke([
  b()
], Lt.prototype, "_customEditorEl", 2);
Lt = ke([
  U("m3e-feature-sub-editor")
], Lt);
var Vn = Object.defineProperty, Un = Object.getOwnPropertyDescriptor, Ee = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Un(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Vn(e, i, r), r;
};
let Nt = class extends H {
  constructor() {
    super(...arguments), this._featuresEditorReady = !1, this._computeLabel = (t) => ({
      entity: "Entità principale",
      status_entity: "Entità stato dispositivo (opzionale)",
      name: "Nome",
      card_style: "Design della pillola (Material 3)",
      use_entity_icon: "Usa icona entità HA (al posto di Google Home)",
      show_entity_picture: "Mostra entity picture (1:1 sfumata)",
      hide_state: "Nascondi stato",
      state_content: "Contenuto stato (stato / attributi)",
      icon_active: "Icona attivo (vuoto = standard Google Home)",
      icon_inactive: "Icona inattivo (vuoto = standard Google Home)",
      active_state: "Stati attivi personalizzati (es. on,home,detected)",
      label_active: "Testo stato attivo",
      label_inactive: "Testo stato inattivo",
      subtitle_entity: "Entità per testo stato (opzionale)",
      subtitle_attribute: "Attributo del dispositivo da mostrare come stato",
      subtitle_visibility: "Quando mostrare lo stato/attributo scelto",
      subtitle_format: "Formato testo / orario",
      subtitle_prefix: "Prefisso testo stato (es. Sveglia: )",
      subtitle_suffix: "Suffisso testo stato",
      popup_type: "Tipo card / Schermata popup",
      tap_action: "Azione al tocco (Tap)",
      hold_action: "Azione pressione prolungata (Hold)",
      navigation_path: "Percorso dashboard o #hash Pop-up",
      secondary_entity: "Entità secondaria (auto-rilevata dal device se vuota)",
      extra_entities: this._resolvedType() === "power_strip" ? "Prese della multipresa (vuoto = auto-rileva dallo stesso dispositivo)" : "Pillole entità aggiuntive nel popup (max 10)",
      outdoor_entity: "Temperatura esterna",
      media_controls_action: 'Azione pulsante "Media & Controls"',
      features_position: "Posizione Features",
      remote_entity: "Entità Remote / Trasmettitore (opzionale)",
      remote_device: "Device ID trasmettitore (multi-dispositivo)",
      remote_show_nav: "Mostra Touchpad e tasti navigazione (Indietro · Home · Assist)",
      dpad_up: "Pad Su (es. DPAD_UP)",
      dpad_down: "Pad Giù (es. DPAD_DOWN)",
      dpad_left: "Pad Sinistra (es. DPAD_LEFT)",
      dpad_right: "Pad Destra (es. DPAD_RIGHT)",
      dpad_center: "Pad Selezione / OK (es. DPAD_CENTER)",
      back: "Indietro (Back)",
      home: "Home",
      assist: "Assistente / Ricerca (Assist)",
      volume_up: "Volume + (es. button.tv_vol_up o VolumeUp)",
      volume_down: "Volume − (es. button.tv_vol_down o VolumeDown)",
      mute: "Mute",
      unmute: "Unmute",
      power_on: "Accensione (On)",
      power_off: "Spegnimento (Off)",
      play: "Play",
      pause: "Pause",
      prev: "Precedente",
      next: "Successivo",
      ch_up: "Canale +",
      ch_down: "Canale −"
    })[t.name] ?? t.name, this._onValueChanged = (t) => {
      if (!this._config) return;
      const e = { ...this._config, ...t.detail.value };
      Array.isArray(e.extra_entities) && (e.extra_entities = e.extra_entities.slice(0, 10), e.extra_entities.length === 0 && delete e.extra_entities), this._emitConfig(e);
    }, this._onFeaturesChanged = (t) => {
      if (t.stopPropagation(), !this._config) return;
      const e = t.detail.features ?? [], i = { ...this._config };
      e.length > 0 ? (i.features = e, i.features_position || (i.features_position = "bottom")) : (delete i.features, delete i.features_position), this._emitConfig(i);
    }, this._onFeaturesPositionChanged = (t) => {
      t.stopPropagation(), this._config && this._emitConfig({
        ...this._config,
        features_position: t.detail.value.features_position ?? "bottom"
      });
    }, this._onEditDetailElement = (t) => {
      t.stopPropagation(), this._subElementEditorConfig = t.detail.subElementConfig;
    }, this._onSubElementConfigChanged = (t) => {
      if (t.stopPropagation(), !this._config || !this._subElementEditorConfig) return;
      const e = this._subElementEditorConfig.index;
      if (typeof e != "number") return;
      const i = [...this._config.features ?? []], s = t.detail.config;
      s ? (i[e] = s, this._subElementEditorConfig = {
        ...this._subElementEditorConfig,
        elementConfig: s
      }) : (i.splice(e, 1), this._subElementEditorConfig = void 0);
      const r = { ...this._config };
      i.length > 0 ? r.features = i : (delete r.features, delete r.features_position), this._emitConfig(r);
    }, this._onGoBack = () => {
      this._subElementEditorConfig = void 0;
    };
  }
  connectedCallback() {
    super.connectedCallback(), Nr().then((t) => {
      t && (this._featuresEditorReady = !0);
    });
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _resolvedType() {
    const t = this._config?.popup_type ?? "auto";
    if (t !== "auto") return t;
    const e = this._config?.entity ?? "";
    if (e.startsWith("input_select.") || e.startsWith("select.")) return "selector";
    if (e.startsWith("counter.")) return "counter";
    if (e.startsWith("input_number.") || e.startsWith("number.")) return "input_number";
    if (e.startsWith("climate.")) return "climate";
    if (e.startsWith("media_player.")) return "media";
    if (e.startsWith("remote.")) {
      const i = this.hass?.entities?.[e]?.device_id;
      if (i && this.hass?.entities) {
        for (const [s, r] of Object.entries(this.hass.entities))
          if (r.device_id === i && s.startsWith("media_player."))
            return "media";
      }
      return "remote";
    }
    if (e && this.hass?.entities) {
      const i = this.hass.entities[e]?.device_id;
      if (i) {
        const s = /* @__PURE__ */ new Set([i]);
        if (this.hass.devices && this.hass.devices[i]?.model?.toLowerCase() !== "endpoint")
          for (const n of Object.values(this.hass.devices))
            n.via_device_id === i && s.add(n.id);
        let r = !1, a = !1, o = !1;
        for (const [n, l] of Object.entries(this.hass.entities)) {
          if (!l.device_id || !s.has(l.device_id)) continue;
          const d = n.toLowerCase();
          d.startsWith("button.") && (d.includes("recreate") || d.includes("kill") || d.includes("ricrea") || d.includes("update_stack")) && (r = !0), (d.includes("image_version") || d.includes("docker_event") || d.includes("out_of_memory")) && (a = !0), d.startsWith("sensor.") && d.endsWith("_containers") && (o = !0);
        }
        if (r || a || o && e.toLowerCase().endsWith("_stack"))
          return "container";
      }
    }
    return "sensor";
  }
  _buildEntitySchema() {
    return [
      { name: "entity", required: !0, selector: { entity: {} } },
      {
        name: "popup_type",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "auto", label: "Automatico (in base al dispositivo)" },
              { value: "container", label: "Container / Docker (Portainer)" },
              { value: "counter", label: "Counter (3 pulsanti M3)" },
              { value: "input_number", label: "Input Number (Slider M3 nativo)" },
              { value: "power_strip", label: "Power Strip (Multipresa a 2 colonne)" },
              { value: "selector", label: "Selettore (Scelta opzioni M3 Expressive)" },
              { value: "custom", label: "Personalizzata (stato/attributi liberi)" },
              { value: "sensor", label: "Sensore (Anello di stato + Storico)" },
              { value: "climate", label: "Clima / Termostato (Dial + Mode)" },
              { value: "remote", label: "Telecomando / TV (Rocker + Pulsanti)" },
              { value: "media", label: "Media / Speaker (Player + Volume)" },
              { value: "none", label: "Nessun popup" }
            ]
          }
        }
      }
    ];
  }
  _buildContentSchema() {
    const t = this._resolvedType(), e = this._config?.subtitle_entity?.trim() || this._config?.entity || "", i = [
      {
        name: "name",
        selector: { entity_name: {} },
        context: { entity: "entity" }
      },
      {
        name: "card_style",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "default", label: "Google Home (Default 28px)" },
              { value: "morph", label: "Google Home Morph (28px ↔ Pillola)" },
              { value: "pill", label: "Pillola piena (M3 Stadium)" },
              { value: "expressive", label: "M3 Expressive Morph (20px ↔ Pillola)" },
              { value: "compact", label: "Compatta (56px / 18px)" }
            ]
          }
        }
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "icon_active", selector: { icon: {} } },
          { name: "icon_inactive", selector: { icon: {} } }
        ]
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "use_entity_icon", selector: { boolean: {} } },
          { name: "show_entity_picture", selector: { boolean: {} } }
        ]
      },
      { name: "hide_state", selector: { boolean: {} } }
    ];
    this._config?.hide_state || i.push({
      name: "state_content",
      selector: { ui_state_content: { allow_name: !1 } },
      context: { filter_entity: "entity" }
    });
    const s = {
      name: "subtitle_attribute",
      selector: {
        attribute: {
          entity_id: e
        }
      }
    }, r = {
      name: "subtitle_visibility",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "both", label: "Sempre (sia On che Off)" },
            { value: "on", label: "Solo quando acceso / attivo (On)" },
            { value: "off", label: "Solo quando spento / inattivo (Off)" }
          ]
        }
      }
    }, a = {
      name: "subtitle_format",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "auto", label: "Automatico (HH:MM per orari ISO)" },
            { value: "relative", label: "Relativo (es. Tra 5h 40m / 10m fa)" },
            { value: "time", label: "Orario (HH:MM)" },
            { value: "datetime", label: "Giorno + Orario (es. Oggi 19:35)" },
            { value: "raw", label: "Testo originale (non formattato)" }
          ]
        }
      }
    };
    return t === "custom" ? i.push(
      {
        type: "expandable",
        name: "",
        flatten: !0,
        title: "Sottotitolo avanzato (altra entità / orari relativi)",
        icon: "mdi:clock-outline",
        schema: [
          { name: "subtitle_entity", selector: { entity: {} } },
          s,
          r,
          a,
          {
            type: "grid",
            name: "",
            schema: [
              { name: "subtitle_prefix", selector: { text: {} } },
              { name: "subtitle_suffix", selector: { text: {} } }
            ]
          }
        ]
      },
      { name: "active_state", selector: { text: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "label_active", selector: { text: {} } },
          { name: "label_inactive", selector: { text: {} } }
        ]
      },
      { name: "status_entity", selector: { entity: {} } },
      { name: "extra_entities", selector: { entity: { multiple: !0 } } }
    ) : t === "sensor" ? i.push(
      {
        type: "expandable",
        name: "",
        flatten: !0,
        title: "Sottotitolo avanzato (attributi / orari relativi)",
        icon: "mdi:clock-outline",
        schema: [s, r, a]
      },
      { name: "active_state", selector: { text: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "label_active", selector: { text: {} } },
          { name: "label_inactive", selector: { text: {} } }
        ]
      },
      { name: "secondary_entity", selector: { entity: {} } },
      { name: "extra_entities", selector: { entity: { multiple: !0 } } }
    ) : t === "power_strip" || t === "container" ? (i.push({ name: "extra_entities", selector: { entity: { multiple: !0 } } }), t === "container" && i.push({ name: "status_entity", selector: { entity: {} } })) : t === "climate" ? i.push({
      name: "outdoor_entity",
      selector: { entity: { domain: "sensor" } }
    }) : (t === "media" || t === "remote") && i.push({ name: "status_entity", selector: { entity: {} } }), i;
  }
  _buildInteractionsSchema() {
    const t = this._resolvedType(), e = this._config?.tap_action === "navigate" || this._config?.hold_action === "navigate", i = [
      {
        type: "grid",
        name: "",
        schema: [
          {
            name: "tap_action",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  { value: "popup", label: "Apri popup M3E" },
                  { value: "toggle", label: "Toggle stato" },
                  { value: "navigate", label: "Naviga / Apri Pop-up (#hash)" },
                  { value: "more-info", label: "Schermata nativa HA" },
                  { value: "none", label: "Nessuna" }
                ]
              }
            }
          },
          {
            name: "hold_action",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  { value: "popup", label: "Apri popup M3E" },
                  { value: "more-info", label: "Schermata nativa HA" },
                  { value: "navigate", label: "Naviga / Apri Pop-up (#hash)" },
                  { value: "none", label: "Nessuna" }
                ]
              }
            }
          }
        ]
      }
    ];
    return e && i.push({ name: "navigation_path", selector: { navigation: {} } }), t === "media" ? i.push({
      name: "media_controls_action",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "popup", label: "Popup Now Playing M3E (predefinito)" },
            { value: "more-info", label: "Dettagli nativi Home Assistant (More-info)" }
          ]
        }
      }
    }) : t === "remote" && i.push(
      {
        name: "remote_entity",
        selector: { entity: { domain: ["remote", "media_player"] } }
      },
      { name: "remote_device", selector: { text: {} } },
      { name: "remote_show_nav", selector: { boolean: {} } },
      {
        type: "expandable",
        title: "Pulsanti Telecomando (Entità button/script o comandi remote)",
        name: "remote_buttons",
        schema: [
          { name: "dpad_up", selector: { text: {} } },
          { name: "dpad_down", selector: { text: {} } },
          { name: "dpad_left", selector: { text: {} } },
          { name: "dpad_right", selector: { text: {} } },
          { name: "dpad_center", selector: { text: {} } },
          { name: "back", selector: { text: {} } },
          { name: "home", selector: { text: {} } },
          { name: "assist", selector: { text: {} } },
          { name: "volume_up", selector: { text: {} } },
          { name: "volume_down", selector: { text: {} } },
          { name: "mute", selector: { text: {} } },
          { name: "unmute", selector: { text: {} } },
          { name: "power_on", selector: { text: {} } },
          { name: "power_off", selector: { text: {} } },
          { name: "play", selector: { text: {} } },
          { name: "pause", selector: { text: {} } },
          { name: "prev", selector: { text: {} } },
          { name: "next", selector: { text: {} } },
          { name: "ch_up", selector: { text: {} } },
          { name: "ch_down", selector: { text: {} } }
        ]
      }
    ), i;
  }
  _buildFeaturesPositionSchema() {
    return [
      {
        name: "features_position",
        selector: {
          select: {
            mode: "box",
            options: [
              {
                value: "bottom",
                label: "Bottom",
                description: "Mostra tutte le feature impilate sotto la tile"
              },
              {
                value: "inline",
                label: "Inline",
                description: "Mostra le feature affiancate a destra del titolo"
              }
            ]
          }
        }
      }
    ];
  }
  _emitConfig(t) {
    this._config = t, this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: !0,
        composed: !0,
        detail: { config: t }
      })
    );
  }
  render() {
    if (!this.hass || !this._config) return g;
    const t = this._config.entity, e = t ? this.hass.states[t] : void 0, i = { entity_id: t };
    if (this._subElementEditorConfig)
      return p`
        <m3e-feature-sub-editor
          .hass=${this.hass}
          .lovelace=${this.lovelace}
          .config=${this._subElementEditorConfig}
          .context=${i}
          @go-back=${this._onGoBack}
          @config-changed=${this._onSubElementConfigChanged}
        ></m3e-feature-sub-editor>
      `;
    const s = this._config.features ?? [], r = !!(t && ft(this.hass, t, "media_player")), a = this._resolvedType() === "remote" ? {
      ...this._config,
      remote_show_nav: this._config.remote_show_nav ?? r
    } : this._config;
    return p`
      <div class="editor-root">
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${this._buildEntitySchema()}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._onValueChanged}
        ></ha-form>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:text-short"></ha-icon>
          <span slot="header">Content</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${this._config}
              .schema=${this._buildContentSchema()}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onValueChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:gesture-tap"></ha-icon>
          <span slot="header">Interactions</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${a}
              .schema=${this._buildInteractionsSchema()}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onValueChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        ${this._resolvedType() === "remote" ? p`
              <ha-expansion-panel outlined>
                <ha-icon slot="leading-icon" icon="mdi:remote"></ha-icon>
                <span slot="header">
                  Pulsanti e Pillole Personalizzate (${this._config.remote_custom_controls?.length ?? 0})
                </span>
                <div class="panel-body">
                  <m3e-remote-custom-controls-editor
                    .hass=${this.hass}
                    .controls=${this._config.remote_custom_controls ?? []}
                    @controls-changed=${(o) => {
      this._config && this._emitConfig({
        ...this._config,
        remote_custom_controls: o.detail.controls
      });
    }}
                  ></m3e-remote-custom-controls-editor>
                </div>
              </ha-expansion-panel>
            ` : g}

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:list-box"></ha-icon>
          <span slot="header">Features</span>
          <div class="panel-body features-panel">
            ${this._featuresEditorReady ? p`
                  <hui-card-features-editor
                    .hass=${this.hass}
                    .lovelace=${this.lovelace}
                    .context=${i}
                    .stateObj=${e}
                    .features=${s}
                    @features-changed=${this._onFeaturesChanged}
                    @edit-detail-element=${this._onEditDetailElement}
                  ></hui-card-features-editor>
                  ${s.length > 0 ? p`
                        <div class="features-pos-wrap">
                          <ha-form
                            .hass=${this.hass}
                            .data=${{
      features_position: this._config.features_position ?? "bottom"
    }}
                            .schema=${this._buildFeaturesPositionSchema()}
                            .computeLabel=${this._computeLabel}
                            @value-changed=${this._onFeaturesPositionChanged}
                          ></ha-form>
                        </div>
                      ` : g}
                ` : p`<div class="loading-hint">Caricamento editor Features…</div>`}
          </div>
        </ha-expansion-panel>
      </div>
    `;
  }
};
Nt.styles = B`
    :host {
      display: block;
    }

    .editor-root {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    ha-expansion-panel {
      display: block;
      --expansion-panel-content-padding: 0;
    }

    .panel-body {
      padding: 12px 16px 16px;
    }

    .features-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .features-pos-wrap {
      padding-top: 4px;
    }

    .loading-hint {
      font-size: 13px;
      color: var(--secondary-text-color);
      padding: 8px 0;
    }
  `;
Ee([
  A({ attribute: !1 })
], Nt.prototype, "hass", 2);
Ee([
  A({ attribute: !1 })
], Nt.prototype, "lovelace", 2);
Ee([
  b()
], Nt.prototype, "_config", 2);
Ee([
  b()
], Nt.prototype, "_featuresEditorReady", 2);
Ee([
  b()
], Nt.prototype, "_subElementEditorConfig", 2);
Nt = Ee([
  U("m3e-status-card-editor")
], Nt);
var Zn = Object.defineProperty, Wn = Object.getOwnPropertyDescriptor, Z = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Wn(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Zn(e, i, r), r;
};
const Be = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/, zr = /^(\d{2}):(\d{2})(?::(\d{2}))?$/;
function Re(t, e) {
  if (e === "raw") return t;
  const i = t.trim();
  let s = null;
  const r = zr.exec(i);
  if (r) {
    const m = Number(r[1]), f = Number(r[2]), v = Number(r[3] ?? "0");
    if (m >= 0 && m <= 23 && f >= 0 && f <= 59) {
      const _ = /* @__PURE__ */ new Date();
      s = new Date(_.getFullYear(), _.getMonth(), _.getDate(), m, f, v), s.getTime() <= _.getTime() && s.setDate(s.getDate() + 1);
    }
  } else if (Be.test(i)) {
    const m = new Date(i);
    Number.isNaN(m.getTime()) || (s = m);
  }
  if (!s) return t;
  const a = s.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  if (e === "time" || e === "auto")
    return a;
  if (e === "datetime") {
    const m = /* @__PURE__ */ new Date(), f = (x, w) => x.getFullYear() === w.getFullYear() && x.getMonth() === w.getMonth() && x.getDate() === w.getDate(), v = new Date(m.getFullYear(), m.getMonth(), m.getDate() + 1), _ = new Date(m.getFullYear(), m.getMonth(), m.getDate() - 1);
    return f(s, m) ? `Oggi ${a}` : f(s, v) ? `Domani ${a}` : f(s, _) ? `Ieri ${a}` : `${s.toLocaleDateString([], { day: "numeric", month: "short" })} ${a}`;
  }
  const o = s.getTime() - Date.now(), n = o >= 0, l = Math.round(Math.abs(o) / 6e4);
  if (l < 1) return "Ora";
  const d = Math.floor(l / 1440), c = Math.floor(l % 1440 / 60), h = l % 60;
  let u;
  return d > 0 ? u = c > 0 ? `${d}g ${c}h` : `${d}g` : c > 0 ? u = h > 0 ? `${c}h ${h}m` : `${c}h` : u = `${h}m`, n ? `Tra ${u}` : `${u} fa`;
}
const jn = /* @__PURE__ */ new Set(["moisture", "temperature", "humidity", "illuminance"]), Yn = /* @__PURE__ */ new Set([
  "on",
  "home",
  "detected",
  "open",
  "unlocked",
  "playing",
  "heat",
  "cool",
  "heat_cool",
  "auto",
  "dry",
  "fan_only",
  "heating",
  "cooling",
  "running",
  "true"
]), oe = p`<svg viewBox="0 0 24 24" class="m3-chevron" aria-hidden="true"><path fill="currentColor" d="M7.41 8.59a1 1 0 0 1 1.41 0L12 11.77l3.18-3.18a1 1 0 1 1 1.41 1.41l-3.88 3.88a1 1 0 0 1-1.42 0L7.41 10a1 1 0 0 1 0-1.41Z"/></svg>`, Kn = p`<svg viewBox="0 0 24 24" class="m3-chevron" aria-hidden="true"><path fill="currentColor" d="M7.41 15.41a1 1 0 0 1 0-1.41l3.88-3.88a1 1 0 0 1 1.42 0L16.59 14a1 1 0 1 1-1.41 1.41L12 12.23l-3.18 3.18a1 1 0 0 1-1.41 0Z"/></svg>`, mi = 135, Xt = 270;
function Gn(t) {
  return t * Math.PI / 180;
}
function We(t, e, i, s) {
  const r = Gn(s);
  return { x: t + i * Math.cos(r), y: e + i * Math.sin(r) };
}
function qn(t, e, i, s, r) {
  const a = We(t, e, i, s), o = We(t, e, i, r);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${i} ${i} 0 1 1 ${o.x.toFixed(2)} ${o.y.toFixed(2)}`;
}
function Rr(t, e, i, s, r = 12, a = 144) {
  let o = "";
  for (let n = 0; n < a; n++) {
    const l = n / a * Math.PI * 2, d = i + s * Math.cos(r * l), c = t + d * Math.cos(l), h = e + d * Math.sin(l);
    o += `${n === 0 ? "M" : "L"} ${c.toFixed(2)} ${h.toFixed(2)} `;
  }
  return `${o}Z`;
}
const lr = Rr(68, 68, 60, 4.5, 12, 144), Xn = Rr(34, 34, 30.5, 2.8, 12, 144);
let V = class extends H {
  constructor() {
    super(...arguments), this.popupOnly = !1, this._pressed = !1, this._popupOpen = !1, this._dialDragging = !1, this._dialTemp = null, this._activeSheet = null, this._activeSheetClosing = !1, this._remoteSelectorSheet = null, this._remoteSheetClosing = !1, this._activeSheetCloseTimer = null, this._remoteSheetCloseTimer = null, this._activeSheetToken = null, this._remoteSheetToken = null, this._volDragging = !1, this._volPct = null, this._volPendingTimer = null, this._numDragging = !1, this._numVal = null, this._numThrottleTimer = null, this._lastAnimatedNumVal = null, this._pendingNumAnimDir = null, this._armedContainerAction = null, this._busyContainerAction = null, this._copiedImage = !1, this._armedContainerTimer = null, this._busyContainerTimer = null, this._copiedImageTimer = null, this._featuresLoaded = !1, this._artPalette = null, this._lastArtUrl = "", this._prevStates = {}, this._longPressTimer = null, this._longPressTriggered = !1, this._relativeTimer = null, this._relativeTick = 0, this._padOffsetX = 0, this._padOffsetY = 0, this._padActive = !1, this._padTapPulse = !1, this._padPointerId = null, this._padStartX = 0, this._padStartY = 0, this._padSwiped = !1, this._padDir = null, this._padRepeatTimer = null, this._padHoldTimer = null, this._padPulseTimer = null, this._onTilePointerDown = (t) => {
      t.button === 0 && (this._pressed = !0, this._longPressTriggered = !1, this._clearLongPress(), this._longPressTimer = window.setTimeout(() => {
        this._longPressTriggered = !0, this._pressed = !1, this._handleHoldAction();
      }, 420));
    }, this._onTilePointerUp = () => {
      this._clearLongPress(), this._pressed = !1;
    }, this._onTilePointerCancel = () => {
      this._clearLongPress(), this._pressed = !1;
    }, this._onTileClick = () => {
      if (this._longPressTriggered) {
        this._longPressTriggered = !1;
        return;
      }
      const t = this._config?.tap_action ?? "popup";
      if (t !== "none") {
        if (t === "navigate") {
          me(this, this.hass, this._config?.navigation_path);
          return;
        }
        if (t === "more-info" && this._config) {
          this._openMoreInfo(this._config.entity);
          return;
        }
        if (t === "toggle" && this.hass && this._config) {
          const e = this._config.entity.split(".")[0];
          this.hass.callService(e, "toggle", { entity_id: this._config.entity });
          return;
        }
        this.openPopup();
      }
    }, this._onDialPointerDown = (t) => {
      if (t.button !== 0) return;
      const e = t.currentTarget;
      e.setPointerCapture(t.pointerId), this._dialDragging = !0;
      const i = this._pointerToTemp(t, e);
      this._dialTemp = i;
    }, this._onDialPointerMove = (t) => {
      if (!this._dialDragging) return;
      const e = this._pointerToTemp(t, t.currentTarget);
      e !== this._dialTemp && (this._dialTemp = e);
    }, this._onDialPointerUp = (t) => {
      if (!this._dialDragging) return;
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId), this._dialTemp !== null && this._setClimateTemp(this._dialTemp), this._dialDragging = !1, this._dialTemp = null;
    }, this._onVolPointerDown = (t) => {
      if (t.button !== 0) return;
      const e = t.currentTarget;
      e.setPointerCapture(t.pointerId), this._volPendingTimer !== null && (window.clearTimeout(this._volPendingTimer), this._volPendingTimer = null), this._volDragging = !0, this._updateVolFromPointer(t.clientX, e, !1);
    }, this._onVolPointerMove = (t) => {
      this._volDragging && this._updateVolFromPointer(t.clientX, t.currentTarget, !1);
    }, this._onVolPointerUp = (t) => {
      if (!this._volDragging) return;
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId), this._updateVolFromPointer(t.clientX, e, !0), this._volDragging = !1, this._volPendingTimer = window.setTimeout(() => {
        this._volPct = null, this._volPendingTimer = null;
      }, 900);
    }, this._onPadPointerDown = (t) => {
      if (t.button !== 0) return;
      t.currentTarget.setPointerCapture(t.pointerId), this._padPointerId = t.pointerId, this._padStartX = t.clientX, this._padStartY = t.clientY, this._padSwiped = !1, this._padDir = null, this._padActive = !0, this._padOffsetX = 0, this._padOffsetY = 0;
    }, this._onPadPointerMove = (t) => {
      if (this._padPointerId !== t.pointerId) return;
      const i = t.currentTarget.getBoundingClientRect(), s = t.clientX - this._padStartX, r = t.clientY - this._padStartY, a = Math.max(24, i.width / 2 - 28), o = Math.max(20, i.height / 2 - 28);
      if (this._padOffsetX = Math.max(-a, Math.min(a, s * 0.85)), this._padOffsetY = Math.max(-o, Math.min(o, r * 0.85)), Math.hypot(s, r) >= 24) {
        const l = Math.abs(s) >= Math.abs(r) ? s > 0 ? "dpad_right" : "dpad_left" : r > 0 ? "dpad_down" : "dpad_up";
        (!this._padSwiped || this._padDir !== l) && (this._padSwiped = !0, this._padDir = l, this._triggerRemoteKey(l), navigator.vibrate?.(12), this._startPadRepeat(l));
      }
    }, this._onPadPointerUp = (t) => {
      if (this._padPointerId !== t.pointerId) return;
      const e = t.currentTarget;
      e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId);
      const i = this._padSwiped;
      this._padPointerId = null, this._padActive = !1, this._padDir = null, this._padOffsetX = 0, this._padOffsetY = 0, this._padHoldTimer !== null && (window.clearTimeout(this._padHoldTimer), this._padHoldTimer = null), this._padRepeatTimer !== null && (window.clearInterval(this._padRepeatTimer), this._padRepeatTimer = null), !i && t.type === "pointerup" && (this._triggerRemoteKey("dpad_center"), navigator.vibrate?.(10), this._padTapPulse = !0, this._padPulseTimer !== null && window.clearTimeout(this._padPulseTimer), this._padPulseTimer = window.setTimeout(() => {
        this._padTapPulse = !1, this._padPulseTimer = null;
      }, 180));
    };
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-status-card",
      entity: (t ? Object.keys(t.states).find(
        (i) => i.startsWith("binary_sensor.") || i.startsWith("climate.") || i.startsWith("media_player.") || i.startsWith("sensor.")
      ) : void 0) ?? "binary_sensor.motion",
      popup_type: "auto",
      tap_action: "popup"
    };
  }
  static getConfigElement() {
    return document.createElement("m3e-status-card-editor");
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-status-card: you must define an entity");
    this._config = {
      popup_type: "auto",
      tap_action: "popup",
      hold_action: "popup",
      subtitle_format: "auto",
      ...t
    }, this._syncRelativeTimer(), this._ensureFeatures();
  }
  connectedCallback() {
    super.connectedCallback(), this._syncRelativeTimer(), this._ensureFeatures();
  }
  _ensureFeatures() {
    (this._config?.features?.length ?? 0) > 0 && !this._featuresLoaded && Lr().then((t) => {
      t && (this._featuresLoaded = !0);
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._clearSheetCloseTimers(), this._activeSheetClosing = !1, this._remoteSheetClosing = !1, tt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._popupOpen = !1, this._activeSheet = null, this._remoteSelectorSheet = null;
    }), this._mediaPopupEl?.forceClose(), this._clearLongPress(), this._clearPadTimers(), this._clearContainerTimers(), this._relativeTimer !== null && (window.clearInterval(this._relativeTimer), this._relativeTimer = null);
  }
  _clearContainerTimers() {
    this._armedContainerTimer !== null && (window.clearTimeout(this._armedContainerTimer), this._armedContainerTimer = null), this._busyContainerTimer !== null && (window.clearTimeout(this._busyContainerTimer), this._busyContainerTimer = null), this._copiedImageTimer !== null && (window.clearTimeout(this._copiedImageTimer), this._copiedImageTimer = null), this._armedContainerAction = null, this._busyContainerAction = null, this._copiedImage = !1;
  }
  _syncRelativeTimer() {
    const t = this._config?.subtitle_format === "relative";
    t && this._relativeTimer === null ? this._relativeTimer = window.setInterval(() => {
      this._relativeTick++;
    }, 3e4) : !t && this._relativeTimer !== null && (window.clearInterval(this._relativeTimer), this._relativeTimer = null);
  }
  _clearLongPress() {
    this._longPressTimer !== null && (window.clearTimeout(this._longPressTimer), this._longPressTimer = null);
  }
  getCardSize() {
    const t = this._config?.features?.length ?? 0, e = this._config?.features_position === "inline";
    return t > 0 && !e ? 2 + t : 2;
  }
  getGridOptions() {
    const t = this._config?.features?.length ?? 0, e = this._config?.features_position === "inline";
    return t > 0 ? e ? { rows: "auto", min_rows: 1, columns: 12, min_columns: 6 } : { rows: "auto", min_rows: 1 + t, columns: 6, min_columns: 3 } : { rows: "auto", min_rows: 1, columns: 6, min_columns: 3 };
  }
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_pressed") || t.has("_popupOpen") || t.has("_dialDragging") || t.has("_dialTemp") || t.has("_activeSheet") || t.has("_activeSheetClosing") || t.has("_remoteSelectorSheet") || t.has("_remoteSheetClosing") || t.has("_volDragging") || t.has("_volPct") || t.has("_numDragging") || t.has("_numVal") || t.has("_armedContainerAction") || t.has("_busyContainerAction") || t.has("_copiedImage") || t.has("_relativeTick") || t.has("_featuresLoaded") || t.has("_artPalette") || t.has("_padOffsetX") || t.has("_padOffsetY") || t.has("_padActive") || t.has("_padTapPulse"))
      return !0;
    if (t.has("hass") && this._config && this.hass) {
      if ((this._config.features?.length ?? 0) > 0)
        return !0;
      const e = [
        this._config.entity,
        this._config.status_entity,
        this._config.subtitle_entity,
        this._config.secondary_entity,
        this._config.outdoor_entity,
        ...(this._config.extra_entities ?? []).slice(0, 10),
        ...this._getSiblingEntityIds(),
        ...this._resolvedPopupType === "power_strip" ? this._getPowerStripEntities().map((s) => s.entity_id) : [],
        ...this._resolvedPopupType === "container" ? this._discoverContainerDevice().allIds : []
      ].filter(Boolean);
      let i = !1;
      for (const s of e) {
        const r = this.hass.states[s];
        r !== this._prevStates[s] && (this._prevStates[s] = r, i = !0);
      }
      return i;
    }
    return !1;
  }
  get _entity() {
    if (!(!this.hass || !this._config))
      return this.hass.states[this._config.entity];
  }
  /** Entity used to compute active/inactive state & subtitle (defaults to primary entity). */
  get _statusEntity() {
    if (!(!this.hass || !this._config))
      return this._config.status_entity ? this.hass.states[this._config.status_entity] ?? this._entity : this._entity;
  }
  /**
   * Resolves the media_player entity for Media popups (auto-discovers sibling media_player.*
   * on the same device_id when the card is configured with an Android TV remote.* entity).
   */
  get _mediaEntity() {
    if (!this.hass || !this._config) return;
    if (this._config.entity.startsWith("media_player.")) return this._entity;
    const t = this.hass.entities?.[this._config.entity]?.device_id;
    if (t && this.hass.entities) {
      for (const [e, i] of Object.entries(this.hass.entities))
        if (i.device_id === t && e.startsWith("media_player.")) {
          const s = this.hass.states[e];
          if (s) return s;
        }
    }
    return this._entity;
  }
  /**
   * Auto-discovers sibling sensor entities belonging to the exact same Home Assistant device_id
   * (e.g. humidity on a thermometer device, or temperature/illuminance/battery on a motion sensor).
   */
  _getSiblingEntityIds() {
    if (!this.hass?.entities || !this._config) return [];
    const t = this._config.entity, e = this.hass.entities[t]?.device_id;
    if (!e) return [];
    const i = [];
    for (const [s, r] of Object.entries(this.hass.entities))
      s !== t && r.device_id === e && (s.startsWith("sensor.") || s.startsWith("media_player.")) && i.push(s);
    return i;
  }
  _getSiblingSensors() {
    if (!this.hass) return [];
    const t = [], e = /* @__PURE__ */ new Set();
    if (this._config?.secondary_entity) {
      const r = this.hass.states[this._config.secondary_entity];
      r && (t.push(r), e.add(r.entity_id));
    }
    const i = [
      "power",
      "energy",
      "current",
      "voltage",
      "temperature",
      "humidity",
      "illuminance",
      "pressure",
      "atmospheric_pressure",
      "co2",
      "pm25",
      "battery"
    ], s = this._getSiblingEntityIds().map((r) => this.hass.states[r]).filter((r) => !!r && !e.has(r.entity_id));
    s.sort((r, a) => {
      const o = i.indexOf(String(r.attributes.device_class ?? "")), n = i.indexOf(String(a.attributes.device_class ?? ""));
      return (o === -1 ? 99 : o) - (n === -1 ? 99 : n);
    });
    for (const r of s) {
      const a = String(r.attributes.device_class ?? "");
      i.includes(a) && (t.push(r), e.add(r.entity_id));
    }
    if (Array.isArray(this._config?.extra_entities))
      for (const r of this._config.extra_entities.slice(0, 10)) {
        if (!r || e.has(r)) continue;
        const a = this.hass.states[r];
        a && (t.push(a), e.add(a.entity_id));
      }
    return t;
  }
  get _secondaryEntity() {
    return this._getSiblingSensors()[0];
  }
  get _outdoorEntity() {
    if (!(!this.hass || !this._config?.outdoor_entity))
      return this.hass.states[this._config.outdoor_entity];
  }
  _discoverContainerDevice() {
    const t = { allIds: [] };
    if (!this.hass || !this._config) return t;
    const e = /* @__PURE__ */ new Set(), i = [], s = (l) => {
      if (!l || e.has(l)) return;
      e.add(l);
      const d = this.hass?.states[l];
      d && (i.push(d), t.allIds.push(l));
    };
    s(this._config.entity), s(this._config.status_entity);
    for (const l of (this._config.extra_entities ?? []).slice(0, 20))
      s(l);
    const r = this.hass.entities?.[this._config.entity]?.device_id;
    if (r && this.hass.entities) {
      for (const [l, d] of Object.entries(this.hass.entities))
        d.device_id === r && s(l);
      if (this.hass.devices && this.hass.devices[r]?.model?.toLowerCase() !== "endpoint") {
        const l = this.hass.devices[r], d = String(l?.name_by_user ?? l?.name ?? "").trim().toLowerCase(), c = Object.values(this.hass.devices).filter(
          (h) => h.via_device_id === r
        );
        c.sort((h, u) => {
          const m = String(h.name_by_user ?? h.name ?? "").toLowerCase(), f = String(u.name_by_user ?? u.name ?? "").toLowerCase(), v = d && m === d ? 0 : d && m.startsWith(d) ? 1 : 2, _ = d && f === d ? 0 : d && f.startsWith(d) ? 1 : 2;
          return v !== _ ? v - _ : m.localeCompare(f);
        });
        for (const h of c)
          for (const [u, m] of Object.entries(this.hass.entities))
            m.device_id === h.id && s(u);
      }
    }
    const a = i.some((l) => {
      const d = `${l.entity_id} ${l.attributes.friendly_name ?? ""}`.toLowerCase();
      return d.includes("cpu") || d.includes("memory_usage") || d.includes("utilizzo_della_memoria") || d.includes("recreate") || d.includes("kill") || d.includes("restart") || d.includes("riavvia") || d.includes("image_version");
    }), o = /_stack$/i.test(this._config.entity) || i.some((l) => {
      const d = l.entity_id.toLowerCase();
      return d.endsWith("_containers") || d.endsWith("_update_stack");
    });
    if (!a && o) {
      const l = this._config.entity.replace(/^[^.]+\./, "").replace(/_stack$/i, "").toLowerCase(), d = /* @__PURE__ */ new Set([
        "sensor",
        "binary_sensor",
        "button",
        "update",
        "event",
        "switch"
      ]);
      for (const c of Object.keys(this.hass.states)) {
        const h = c.indexOf(".");
        if (h <= 0) continue;
        const u = c.slice(0, h), m = c.slice(h + 1).toLowerCase();
        d.has(u) && m.startsWith(`${l}_`) && s(c);
      }
    }
    const n = (l, d) => {
      if (!l) return d;
      const c = String(l.state ?? "").toLowerCase(), h = String(d.state ?? "").toLowerCase();
      return (c === "unknown" || c === "unavailable") && h !== "unknown" && h !== "unavailable" ? d : l;
    };
    for (const l of i) {
      const d = l.entity_id.toLowerCase(), c = d.split(".")[0], h = String(l.attributes.friendly_name ?? "").toLowerCase(), u = `${d} ${h}`;
      if (c === "switch")
        (l.entity_id === this._config.entity || !t.powerSwitch || t.powerSwitch.entity_id !== this._config.entity && (u.includes("container") || u.includes("contenitore"))) && (t.powerSwitch = l);
      else if (c === "update")
        t.update ??= l, (t.allUpdate ??= []).push(l);
      else if (c === "event")
        u.includes("docker") && (t.dockerEvent ??= l);
      else if (c === "binary_sensor")
        (u.includes("out_of_memory") || u.includes("out of memory") || u.includes("oom")) && (t.oom ??= l, (t.allOom ??= []).push(l));
      else if (c === "button")
        u.includes("recreate") || u.includes("ricrea") ? t.btnRecreate ??= l : u.includes("kill") || u.includes("termina") ? t.btnKill ??= l : u.includes("resume") || u.includes("riprendi") ? t.btnResume ??= l : u.includes("pause") || u.includes("pausa") ? t.btnPause ??= l : (u.includes("restart") || u.includes("riavvia")) && (t.btnRestart ??= l);
      else if (c === "sensor") {
        const m = String(l.attributes.unit_of_measurement ?? "").trim().toLowerCase();
        u.includes("image_version") || u.includes("image version") || u.includes("versione") ? t.imageVersion ??= l : u.includes("image_created") || u.includes("image created") ? t.imageCreated ??= l : (u.includes("image") || u.includes("immagine")) && !u.includes("version") && !u.includes("created") && !u.includes("update") ? t.image ??= l : u.includes("restart_count") || u.includes("restart count") || u.includes("riavvii") ? (t.restartCount ??= l, (t.allRestartCount ??= []).push(l)) : u.includes("started") || u.includes("avviato") ? t.started ??= l : u.includes("cpu") ? (t.cpuPct ??= l, (t.allCpuPct ??= []).push(l)) : u.includes("memory_limit") || u.includes("memory limit") || u.includes("limite_di_memoria") || u.includes("limite di memoria") ? (t.memLimit ??= l, (t.allMemLimit ??= []).push(l)) : u.includes("memory_percentage") || u.includes("percentuale di utilizzo della memoria") || u.includes("percentuale_di_utilizzo_della_memoria") || m === "%" && (u.includes("mem") || u.includes("ram")) ? t.memPct ??= l : (u.includes("memory_usage") || u.includes("memory usage") || u.includes("utilizzo_della_memoria") || u.includes("utilizzo della memoria")) && m !== "%" ? (t.memUsed ??= l, (t.allMemUsed ??= []).push(l)) : (u.includes("status") || u.includes("stato")) && (t.status = n(t.status, l));
      }
    }
    return t;
  }
  get _resolvedPopupType() {
    const t = this._config?.popup_type ?? "auto";
    if (t !== "auto") return t;
    const e = this._config?.entity ?? "";
    if (e.startsWith("input_select.") || e.startsWith("select.")) return "selector";
    if (e.startsWith("counter.")) return "counter";
    if (e.startsWith("input_number.") || e.startsWith("number.")) return "input_number";
    if (e.startsWith("climate.")) return "climate";
    if (e.startsWith("media_player.")) return "media";
    if (e.startsWith("remote.")) {
      const s = this._mediaEntity;
      return s && s.entity_id.startsWith("media_player.") ? "media" : "remote";
    }
    const i = this._discoverContainerDevice();
    return i.btnRecreate || i.btnKill || i.imageVersion || i.dockerEvent || i.cpuPct && i.memUsed && i.btnRestart ? "container" : "sensor";
  }
  /**
   * Resolves all toggleable outlets for the Power Strip popup:
   * - If `extra_entities` are explicitly configured, uses those (up to 10).
   * - Otherwise auto-discovers all switch.* / light.* / input_boolean.* entities on the same device_id.
   */
  _getPowerStripEntities() {
    if (!this.hass || !this._config) return [];
    const t = [], e = /* @__PURE__ */ new Set();
    if (Array.isArray(this._config.extra_entities) && this._config.extra_entities.length > 0) {
      for (const o of this._config.extra_entities.slice(0, 10)) {
        if (!o || e.has(o)) continue;
        const n = this.hass.states[o];
        n && (t.push(n), e.add(o));
      }
      return t;
    }
    const i = this._config.entity, s = this.hass.states[i], r = (o) => o.startsWith("switch.") || o.startsWith("light.") || o.startsWith("input_boolean.");
    s && r(i) && (t.push(s), e.add(i));
    const a = this.hass.entities?.[i]?.device_id;
    if (a && this.hass.entities) {
      const o = [];
      for (const [n, l] of Object.entries(this.hass.entities))
        if (l.device_id === a && !e.has(n) && r(n)) {
          const d = this.hass.states[n];
          d && (o.push(d), e.add(n));
        }
      o.sort(
        (n, l) => this._cleanSiblingLabel(n).localeCompare(this._cleanSiblingLabel(l), void 0, {
          numeric: !0
        })
      ), t.push(...o);
    }
    return t;
  }
  get _isActive() {
    if (this._resolvedPopupType === "power_strip") {
      const i = this._getPowerStripEntities();
      if (i.length > 0)
        return i.some((s) => s.state === "on");
    }
    if (this._resolvedPopupType === "container" && !this._config?.active_state?.trim()) {
      const i = this._discoverContainerDevice(), s = String(i.status?.state ?? "").toLowerCase();
      if (s && s !== "unavailable" && s !== "unknown")
        return s === "running";
      if (i.powerSwitch)
        return i.powerSwitch.state === "on";
    }
    const t = this._statusEntity, e = String(t?.state ?? "").toLowerCase();
    return !e || e === "unavailable" || e === "unknown" ? !1 : this._config?.active_state?.trim() ? this._config.active_state.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean).includes(e) : t?.entity_id.startsWith("sensor.") && !Number.isNaN(Number(e)) ? !1 : Yn.has(e);
  }
  get _isUnavailable() {
    const t = this._statusEntity?.state;
    return !t || t === "unavailable" || t === "unknown";
  }
  get _stateLabel() {
    if (this._resolvedPopupType === "power_strip") {
      const n = this._getPowerStripEntities();
      if (n.length > 0) {
        if (n.every(
          (c) => c.state === "unavailable" || c.state === "unknown"
        )) return "Offline";
        const d = n.filter((c) => c.state === "on").length;
        return d > 0 ? this._config?.label_active || `${d} on` : this._config?.label_inactive || "Off";
      }
    }
    const t = this._statusEntity;
    if (!t) return "Offline";
    const e = t.state;
    if (e === "unavailable" || e === "unknown") return "Offline";
    const i = this._config?.subtitle_format ?? "auto", s = !!(this._config?.subtitle_entity?.trim() || this._config?.subtitle_attribute?.trim()), r = this._config?.subtitle_visibility ?? (this._config?.subtitle_only_when_active ? "on" : "both"), a = r === "both" || r === "on" && this._isActive || r === "off" && !this._isActive;
    if (s && a) {
      const n = this._config?.subtitle_entity?.trim() ? this.hass?.states[this._config.subtitle_entity.trim()] : t;
      if (n) {
        const l = this._config?.subtitle_attribute?.trim();
        let d;
        if (l)
          d = n.attributes[l];
        else {
          const c = n.state;
          if (c !== "unavailable" && c !== "unknown") {
            const h = n.attributes.unit_of_measurement;
            d = h ? `${c}${h}` : c;
          }
        }
        if (d != null && String(d).trim() !== "") {
          const c = Re(String(d), i), h = this._config?.subtitle_prefix ?? "", u = this._config?.subtitle_suffix ?? "";
          return `${h}${c}${u}`;
        }
      }
    }
    if (this._isActive && this._config?.label_active) return this._config.label_active;
    if (!this._isActive && this._config?.label_inactive) return this._config.label_inactive;
    const o = t.entity_id.split(".")[0];
    if (o === "climate") {
      const n = e.charAt(0).toUpperCase() + e.slice(1), l = t.attributes.temperature;
      return e !== "off" && typeof l == "number" ? `${n} ${l}` : n;
    }
    if (o === "sensor") {
      if (Be.test(e.trim()))
        return Re(e, i);
      const n = t.attributes.unit_of_measurement, l = n ? `${e}${n}` : e;
      if (t.attributes.device_class === "temperature" || n === "°C" || n === "°F") {
        const c = this._getSiblingSensors().find(
          (h) => h.attributes.device_class === "humidity" || h.attributes.unit_of_measurement === "%"
        );
        if (c && c.state !== "unavailable" && c.state !== "unknown")
          return `${l} • ${c.state}${c.attributes.unit_of_measurement ?? "%"}`;
      }
      return l;
    }
    return o === "media_player" ? e.charAt(0).toUpperCase() + e.slice(1) : Be.test(e.trim()) ? Re(e, i) : e.charAt(0).toUpperCase() + e.slice(1);
  }
  _inferMetricKind(t) {
    if (!t || !t.entity_id.startsWith("sensor.")) return null;
    const e = String(t.attributes.device_class ?? "").toLowerCase(), i = String(t.attributes.unit_of_measurement ?? "").trim().toLowerCase(), s = t.entity_id.toLowerCase(), r = String(t.attributes.friendly_name ?? "").toLowerCase();
    return e === "moisture" || (s.includes("moisture") || r.includes("moisture") || r.includes("umidità terreno")) && i === "%" ? "moisture" : e === "temperature" || i === "°c" || i === "°f" ? "temperature" : e === "humidity" ? "humidity" : e === "illuminance" || i === "lx" || i === "lux" ? "illuminance" : jn.has(e) ? e : null;
  }
  _isNumericHistoryEntity(t) {
    return this._inferMetricKind(t) !== null;
  }
  _resolveHistoryEntity() {
    if (this._isNumericHistoryEntity(this._entity)) return this._entity;
    const t = this._getSiblingSensors();
    for (const e of ["moisture", "temperature", "humidity", "illuminance"]) {
      const i = t.find((s) => this._inferMetricKind(s) === e);
      if (i) return i;
    }
  }
  _resolveHistoryTarget() {
    if (!this.hass) return null;
    const t = this._resolveHistoryEntity();
    if (!t) return null;
    const e = this._inferMetricKind(t);
    if (!e) return null;
    const i = String(t.attributes.unit_of_measurement ?? "").trim(), s = t.attributes.entity_id;
    if (Array.isArray(s)) {
      const a = s.filter(
        (o) => typeof o == "string" && o.startsWith("sensor.") && !!this.hass?.states[o]
      );
      if (a.length >= 2) {
        const o = String(
          this.hass.states[a[0]]?.attributes.unit_of_measurement ?? ""
        ).trim();
        return {
          entityIds: a,
          metricKind: e,
          unit: i || o
        };
      }
    }
    const r = [t.entity_id];
    for (const a of this._config?.extra_entities ?? []) {
      if (!a || r.includes(a)) continue;
      const o = this.hass.states[a];
      this._inferMetricKind(o) === e && r.push(a);
    }
    return { entityIds: r, metricKind: e, unit: i };
  }
  /* =========================================================================
     POPUP OPEN / CLOSE (Material You Container Transform / Bottom Sheet)
     ========================================================================= */
  async openPopup(t) {
    if (this._resolvedPopupType === "none") return;
    if (this._popupOpen && this._dialogEl?.open) {
      let r = !0;
      try {
        r = this._dialogEl.matches(":modal");
      } catch {
      }
      if (r) return;
      this._popupOpen = !1;
    }
    window.getSelection()?.removeAllRanges();
    const e = t ?? this._tileEl?.getBoundingClientRect();
    this._clearSheetCloseTimers(), this._activeSheetClosing = !1, this._remoteSheetClosing = !1, this._activeSheet = null, this._remoteSelectorSheet = null, this._clearContainerTimers(), this._popupOpen = !0, await this.updateComplete;
    const i = this._dialogEl, s = this._dialogSurfaceEl;
    if (!i) {
      this._popupOpen = !1;
      return;
    }
    Ft(i, s, {
      originRect: e,
      onRequestClose: () => this.closePopup(),
      onForceReset: () => {
        this._clearSheetCloseTimers(), this._activeSheetClosing = !1, this._remoteSheetClosing = !1, this._popupOpen = !1, this._activeSheet = null, this._remoteSelectorSheet = null, this._clearContainerTimers();
      }
    });
  }
  closePopup() {
    this._clearSheetCloseTimers(), this._activeSheetClosing = !1, this._remoteSheetClosing = !1, Vt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._popupOpen = !1, this._activeSheet = null, this._remoteSelectorSheet = null, this._clearContainerTimers();
    });
  }
  _handleHoldAction() {
    if (!this._config) return;
    const t = this._config.hold_action ?? "popup";
    if (t !== "none") {
      if (window.getSelection()?.removeAllRanges(), t === "navigate") {
        me(this, this.hass, this._config.navigation_path);
        return;
      }
      if (t === "more-info") {
        this._openMoreInfo(this._config.entity);
        return;
      }
      this.openPopup();
    }
  }
  /* =========================================================================
     CLIMATE DIAL INTERACTION (Arc Drag with Morphing Radial Thumb)
     ========================================================================= */
  get _climateMin() {
    return Number(this._entity?.attributes.min_temp ?? 7);
  }
  get _climateMax() {
    return Number(this._entity?.attributes.max_temp ?? 30);
  }
  get _climateTarget() {
    return this._dialDragging && this._dialTemp !== null ? this._dialTemp : Number(this._entity?.attributes.temperature ?? 20);
  }
  get _climateCurrent() {
    const t = this._entity?.attributes.current_temperature;
    if (typeof t == "number") return t;
    const e = this._secondaryEntity?.state;
    return e && !Number.isNaN(Number(e)) ? Number(e) : null;
  }
  _tempToDeg(t) {
    const e = Math.max(
      0,
      Math.min(1, (t - this._climateMin) / (this._climateMax - this._climateMin))
    );
    return mi + e * Xt;
  }
  _pointerToTemp(t, e) {
    const i = e.getBoundingClientRect(), s = i.left + i.width / 2, r = i.top + i.height / 2;
    let a = Math.atan2(t.clientY - r, t.clientX - s) * 180 / Math.PI;
    a < 0 && (a += 360);
    let o = (a - mi + 360) % 360;
    o > Xt && (o = o > Xt + (360 - Xt) / 2 ? 0 : Xt);
    const n = o / Xt, l = this._climateMin + n * (this._climateMax - this._climateMin);
    return Math.round(l * 2) / 2;
  }
  _setClimateTemp(t) {
    if (!this.hass || !this._config) return;
    const e = Math.max(this._climateMin, Math.min(this._climateMax, Math.round(t * 2) / 2));
    this.hass.callService("climate", "set_temperature", {
      entity_id: this._config.entity,
      temperature: e
    });
  }
  _clearSheetCloseTimers() {
    this._activeSheetCloseTimer !== null && (window.clearTimeout(this._activeSheetCloseTimer), this._activeSheetCloseTimer = null), this._remoteSheetCloseTimer !== null && (window.clearTimeout(this._remoteSheetCloseTimer), this._remoteSheetCloseTimer = null), ct(this._activeSheetToken), this._activeSheetToken = null, ct(this._remoteSheetToken), this._remoteSheetToken = null;
  }
  _openActiveSheet(t) {
    this._activeSheetCloseTimer !== null && (window.clearTimeout(this._activeSheetCloseTimer), this._activeSheetCloseTimer = null), this._activeSheetClosing = !1, this._activeSheet || (ct(this._activeSheetToken), this._activeSheetToken = Ge(() => this._closeActiveSheet(!0))), this._activeSheet = t;
  }
  _closeActiveSheet(t = !1) {
    !this._activeSheet || this._activeSheetClosing || (t || yi(this._activeSheetToken), this._activeSheetToken = null, this._activeSheetClosing = !0, this._activeSheetCloseTimer !== null && window.clearTimeout(this._activeSheetCloseTimer), this._activeSheetCloseTimer = window.setTimeout(() => {
      this._activeSheetCloseTimer = null, this._activeSheetClosing = !1, this._activeSheet = null;
    }, 320));
  }
  _openRemoteSelectorSheet(t) {
    this._remoteSheetCloseTimer !== null && (window.clearTimeout(this._remoteSheetCloseTimer), this._remoteSheetCloseTimer = null), this._remoteSheetClosing = !1, this._remoteSelectorSheet || (ct(this._remoteSheetToken), this._remoteSheetToken = Ge(() => this._closeRemoteSelectorSheet(!0))), this._remoteSelectorSheet = t;
  }
  _closeRemoteSelectorSheet(t = !1) {
    !this._remoteSelectorSheet || this._remoteSheetClosing || (t || yi(this._remoteSheetToken), this._remoteSheetToken = null, this._remoteSheetClosing = !0, this._remoteSheetCloseTimer !== null && window.clearTimeout(this._remoteSheetCloseTimer), this._remoteSheetCloseTimer = window.setTimeout(() => {
      this._remoteSheetCloseTimer = null, this._remoteSheetClosing = !1, this._remoteSelectorSheet = null;
    }, 320));
  }
  _setClimateMode(t) {
    !this.hass || !this._config || (this.hass.callService("climate", "set_hvac_mode", {
      entity_id: this._config.entity,
      hvac_mode: t
    }), this._closeActiveSheet());
  }
  _setClimatePreset(t) {
    !this.hass || !this._config || (this.hass.callService("climate", "set_preset_mode", {
      entity_id: this._config.entity,
      preset_mode: t
    }), this._closeActiveSheet());
  }
  _setClimateFan(t) {
    !this.hass || !this._config || (this.hass.callService("climate", "set_fan_mode", {
      entity_id: this._config.entity,
      fan_mode: t
    }), this._closeActiveSheet());
  }
  _setClimateSwing(t) {
    !this.hass || !this._config || (this.hass.callService("climate", "set_swing_mode", {
      entity_id: this._config.entity,
      swing_mode: t
    }), this._closeActiveSheet());
  }
  /* =========================================================================
     MEDIA VOLUME PILL INTERACTION
     ========================================================================= */
  get _mediaVolumePct() {
    if (this._volPct !== null) return this._volPct;
    const t = this._mediaEntity?.attributes.volume_level;
    return typeof t == "number" ? Math.round(t * 100) : 0;
  }
  _updateVolFromPointer(t, e, i) {
    const s = e.getBoundingClientRect();
    if (s.width <= 0) return;
    const r = Math.round(Math.max(0, Math.min(1, (t - s.left) / s.width)) * 100);
    this._volPct = r;
    const a = this._mediaEntity;
    i && this.hass && a && this.hass.callService("media_player", "volume_set", {
      entity_id: a.entity_id,
      volume_level: Number((r / 100).toFixed(2))
    });
  }
  _callMediaService(t, e = {}) {
    const i = this._mediaEntity;
    !this.hass || !i || this.hass.callService("media_player", t, {
      entity_id: i.entity_id,
      ...e
    });
  }
  _openMoreInfo(t, e) {
    this.closePopup(), this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: !0,
        composed: !0,
        detail: e ? { entityId: t, view: e } : { entityId: t }
      })
    );
  }
  /* =========================================================================
     ICONS (Native <ha-icon> in HA + clean SVG fallbacks in standalone preview)
     ========================================================================= */
  _renderEntityIcon(t) {
    if (t && typeof customElements < "u" && customElements.get("ha-icon"))
      return p`<ha-icon .icon=${t}></ha-icon>`;
    const e = this._statusEntity ?? this._entity;
    if (this._config?.use_entity_icon && e && typeof customElements < "u") {
      if (customElements.get("ha-state-icon"))
        return p`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>`;
      const i = e.attributes.icon;
      if (i && customElements.get("ha-icon"))
        return p`<ha-icon .icon=${i}></ha-icon>`;
    }
    return ue(e, this._isActive, this._resolvedPopupType);
  }
  /* =========================================================================
     POPUP VARIANT RENDERERS (Hero Top + Modular Trait Stack Bottom)
     ========================================================================= */
  _cleanSiblingLabel(t) {
    const e = String(t.attributes.device_class ?? ""), i = (t.attributes.friendly_name || "").trim();
    if (!i)
      return e ? e.replace(/_/g, " ").replace(/^./, (n) => n.toUpperCase()) : "Sensor";
    const s = (n, l) => {
      const d = l.trim();
      if (!d || n.length <= d.length) return null;
      if (n.toLowerCase().startsWith(d.toLowerCase())) {
        const c = n.slice(d.length).replace(/^[\s\-–—:]+/, "").trim();
        if (c) return c.charAt(0).toUpperCase() + c.slice(1);
      }
      return null;
    }, r = this.hass?.entities?.[t.entity_id]?.device_id, a = r ? this.hass?.devices?.[r] : void 0;
    for (const n of [
      a?.name_by_user,
      a?.name,
      typeof this._config?.name == "string" ? this._config.name : void 0,
      this._entity?.attributes.friendly_name
    ])
      if (n) {
        const l = s(i, n);
        if (l) return l;
      }
    const o = (this._entity?.attributes.friendly_name || "").trim();
    if (o) {
      const n = o.split(/\s+/), l = i.split(/\s+/);
      let d = 0;
      for (; d < n.length && d < l.length - 1 && n[d].toLowerCase() === l[d].toLowerCase(); )
        d++;
      if (d > 0) {
        const c = l.slice(d).join(" ").replace(/^[\s\-–—:]+/, "").trim();
        if (c) return c.charAt(0).toUpperCase() + c.slice(1);
      }
    }
    return i;
  }
  _renderSiblingIcon(t) {
    if (typeof customElements < "u" && customElements.get("ha-state-icon"))
      return p`<ha-state-icon class="mini-ha-icon" .hass=${this.hass} .stateObj=${t}></ha-state-icon>`;
    const e = String(t.attributes.device_class ?? "");
    return e === "humidity" ? p`<svg viewBox="0 0 24 24" class="mini-svg"><path fill="currentColor" d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69Z"/></svg>` : e === "illuminance" ? p`<svg viewBox="0 0 24 24" class="mini-svg"><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-1-5h2v3h-2V2Zm0 17h2v3h-2v-3ZM2 11h3v2H2v-2Zm17 0h3v2h-3v-2ZM4.93 6.34l1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12Zm10.61 10.61 1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12ZM17.66 4.93l1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12ZM6.34 19.07l-1.41-1.41 2.12-2.12 1.41 1.41-2.12 2.12Z"/></svg>` : e === "battery" ? p`<svg viewBox="0 0 24 24" class="mini-svg"><path fill="currentColor" d="M15.67 4H14V2h-4v2H8.33A1.33 1.33 0 0 0 7 5.33v15.33A1.34 1.34 0 0 0 8.33 22h7.33A1.34 1.34 0 0 0 17 20.67V5.33A1.33 1.33 0 0 0 15.67 4Z"/></svg>` : p`<svg viewBox="0 0 24 24" class="mini-svg"><path fill="currentColor" d="M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0Zm-3-9a1 1 0 0 1 1 1v4h-2V5a1 1 0 0 1 1-1Z"/></svg>`;
  }
  _renderHistoryChart() {
    if (!this._popupOpen) return g;
    const t = this._resolveHistoryTarget();
    return t ? p`
      <m3e-history-chart
        .hass=${this.hass}
        .entityIds=${t.entityIds}
        .metricKind=${t.metricKind}
        .unit=${t.unit}
      ></m3e-history-chart>
    ` : g;
  }
  get _toggleablePowerEntity() {
    const t = [this._entity, this._statusEntity].filter(Boolean);
    for (const e of t) {
      const i = e.entity_id.split(".")[0];
      if (i === "light" || i === "switch" || i === "input_boolean")
        return e;
    }
  }
  get _defaultRingStateLabel() {
    const t = this._entity ?? this._statusEntity;
    if (!t) return "Offline";
    const e = String(t.state ?? "").trim(), i = e.toLowerCase();
    if (!e || i === "unavailable" || i === "unknown") return "Offline";
    const s = t.entity_id.split(".")[0], r = String(t.attributes.device_class ?? "").toLowerCase();
    if (s === "sensor") {
      if (Be.test(e))
        return Re(e, "auto");
      const a = t.attributes.unit_of_measurement;
      return a ? `${e}${a}` : e;
    }
    if (s === "binary_sensor") {
      const a = i === "on";
      return r === "door" || r === "window" || r === "opening" || r === "garage_door" ? a ? "Open" : "Closed" : r === "motion" || r === "occupancy" || r === "presence" ? a ? "Detected" : "Clear" : r === "lock" ? a ? "Unlocked" : "Locked" : r === "connectivity" || r === "plug" ? a ? "Connected" : "Disconnected" : r === "moisture" || r === "smoke" || r === "gas" ? a ? "Detected" : "Clear" : a ? "On" : "Off";
    }
    return i === "home" ? "Home" : i === "not_home" ? "Away" : i === "on" ? "On" : i === "off" ? "Off" : e.replace(/_/g, " ").replace(/^./, (a) => a.toUpperCase());
  }
  _togglePowerEntity(t) {
    if (!this.hass) return;
    const e = t.entity_id.split(".")[0], i = t.state === "on";
    this.hass.callService(e, i ? "turn_off" : "turn_on", {
      entity_id: t.entity_id
    });
  }
  _openEntityMoreInfo(t) {
    tt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._popupOpen = !1, this._activeSheet = null, this._remoteSelectorSheet = null;
    }), this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _callCounterService(t) {
    !this.hass || !this._config || (this._pendingNumAnimDir = t === "increment" ? "up" : t === "decrement" ? "down" : "reset", this.hass.callService("counter", t, {
      entity_id: this._config.entity
    }));
  }
  _renderCounterPopup() {
    const t = this._entity, e = String(this.hass?.language ?? "").toLowerCase().startsWith("it"), i = Number(t?.state ?? 0), s = Number.isFinite(i) ? String(i) : String(t?.state ?? "0"), r = Number(t?.attributes.step ?? 1), a = t?.attributes.minimum, o = t?.attributes.maximum, n = !t || t.state === "unavailable" || t.state === "unknown", l = typeof a == "number" && Number.isFinite(i) && i <= a, d = typeof o == "number" && Number.isFinite(i) && i >= o, c = [];
    return typeof a == "number" && c.push(`Min ${a}`), typeof o == "number" && c.push(`Max ${o}`), Number.isFinite(r) && r !== 1 && c.push(`${e ? "Passo" : "Step"} ${r}`), p`
      <div class="counter-popup-body">
        <div class="counter-hero">
          <div class="counter-hero-value">
            ${n ? "—" : s}
          </div>
          ${c.length > 0 ? p`<div class="counter-hero-meta">${c.join(" · ")}</div>` : g}
        </div>

        <div class="counter-btn-group" role="group" aria-label=${e ? "Controlli contatore" : "Counter controls"}>
          <button
            type="button"
            class="counter-seg-btn is-secondary"
            ?disabled=${n || l}
            @click=${() => this._callCounterService("decrement")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M19 13H5v-2h14v2Z" />
            </svg>
            <span>${e ? "Decrementa" : "Decrement"}</span>
          </button>

          <button
            type="button"
            class="counter-seg-btn is-neutral"
            ?disabled=${n}
            @click=${() => this._callCounterService("reset")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35Z"
              />
            </svg>
            <span>${e ? "Azzera" : "Reset"}</span>
          </button>

          <button
            type="button"
            class="counter-seg-btn is-primary"
            ?disabled=${n || d}
            @click=${() => this._callCounterService("increment")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z" />
            </svg>
            <span>${e ? "Incrementa" : "Increment"}</span>
          </button>
        </div>
      </div>
    `;
  }
  _snapInputNumber(t, e, i, s) {
    const r = Math.max(e, Math.min(i, t));
    if (!Number.isFinite(s) || s <= 0) return r;
    const a = Math.round((r - e) / s), o = e + a * s, n = (String(s).split(".")[1] ?? "").length;
    return Number(Math.max(e, Math.min(i, o)).toFixed(n));
  }
  _commitInputNumber(t, e = !1) {
    if (!this.hass || !this._config) return;
    const i = this._config.entity.startsWith("number.") ? "number" : "input_number", s = () => {
      !this.hass || !this._config || this.hass.callService(i, "set_value", {
        entity_id: this._config.entity,
        value: t
      });
    };
    if (e) {
      this._numThrottleTimer !== null && (window.clearTimeout(this._numThrottleTimer), this._numThrottleTimer = null), s();
      return;
    }
    this._numThrottleTimer === null && (this._numThrottleTimer = window.setTimeout(() => {
      this._numThrottleTimer = null, this._numVal !== null && this._commitInputNumber(this._numVal, !0);
    }, 100));
  }
  _updateInputNumberFromPointer(t, e, i, s, r) {
    const a = e.getBoundingClientRect(), o = a.width > 0 ? Math.max(0, Math.min(1, (t.clientX - a.left) / a.width)) : 0, n = this._snapInputNumber(i + o * (s - i), i, s, r);
    return this._numVal = n, n;
  }
  _renderInputNumberPopup() {
    const t = this._entity, e = Number(t?.attributes.min ?? 0), i = Number(t?.attributes.max ?? 100), s = Number(t?.attributes.step ?? 1), r = String(t?.attributes.unit_of_measurement ?? "").trim(), a = !t || t.state === "unavailable" || t.state === "unknown", o = Number(t?.state ?? e), n = this._numDragging && this._numVal !== null ? this._numVal : Number.isFinite(o) ? o : e, l = i > e ? i - e : 1, d = Math.max(0, Math.min(100, (n - e) / l * 100));
    return p`
      <div class="num-popup-body">
        <div class="num-hero">
          <div class="num-hero-value">
            ${a ? "—" : n}${r && !a ? p`<span class="num-hero-unit">${r}</span>` : g}
          </div>
          <div class="num-hero-range">
            ${e}${r} – ${i}${r} · step ${s}
          </div>
        </div>

        <div
          class="m3e-num-slider ${this._numDragging ? "is-dragging" : ""} ${a ? "is-disabled" : ""}"
          role="slider"
          tabindex=${a ? -1 : 0}
          aria-valuemin=${e}
          aria-valuemax=${i}
          aria-valuenow=${n}
          @pointerdown=${(c) => {
      if (a || c.button !== 0) return;
      const h = c.currentTarget;
      h.setPointerCapture(c.pointerId), this._numDragging = !0;
      const u = this._updateInputNumberFromPointer(c, h, e, i, s);
      this._commitInputNumber(u, !1);
    }}
          @pointermove=${(c) => {
      if (!this._numDragging) return;
      const h = c.currentTarget, u = this._updateInputNumberFromPointer(c, h, e, i, s);
      this._commitInputNumber(u, !1);
    }}
          @pointerup=${(c) => {
      if (!this._numDragging) return;
      const h = c.currentTarget;
      try {
        h.releasePointerCapture(c.pointerId);
      } catch {
      }
      const u = this._updateInputNumberFromPointer(c, h, e, i, s);
      this._numDragging = !1, this._numVal = null, this._commitInputNumber(u, !0);
    }}
          @pointercancel=${() => {
      this._numDragging = !1, this._numVal = null;
    }}
          @keydown=${(c) => {
      if (a) return;
      let h = null;
      c.key === "ArrowRight" || c.key === "ArrowUp" ? h = n + s : c.key === "ArrowLeft" || c.key === "ArrowDown" ? h = n - s : c.key === "Home" ? h = e : c.key === "End" && (h = i), h !== null && (c.preventDefault(), this._commitInputNumber(this._snapInputNumber(h, e, i, s), !0));
    }}
        >
          <div class="m3e-num-track-active" style="width: ${d.toFixed(2)}%;"></div>
          <div class="m3e-num-handle" aria-hidden="true"></div>
          <div class="m3e-num-track-inactive">
            <span class="m3e-num-stop" aria-hidden="true"></span>
          </div>
        </div>

        <div class="num-bounds">
          <span>${e}${r}</span>
          <span>${i}${r}</span>
        </div>
      </div>
    `;
  }
  _renderSensorPopup(t) {
    const e = this._getSiblingSensors(), i = !!this._toggleablePowerEntity;
    return p`
      ${i ? g : p`
            <div class="sensor-hero">
              <div class="sensor-ring ${this._isActive ? "is-active" : ""}">
                <span class="sensor-ring-icon">${this._renderEntityIcon(t)}</span>
                <span class="sensor-ring-state">${this._defaultRingStateLabel}</span>
                <span class="sensor-ring-sub">
                  ${this._entity?.attributes.device_class ? String(this._entity.attributes.device_class).replace(
      /^./,
      (s) => s.toUpperCase()
    ) : "Status"}
                </span>
              </div>
            </div>
          `}

      ${e.length > 0 ? p`
            <div class="modular-stack">
              ${e.map((s) => {
      const r = this._cleanSiblingLabel(s), a = String(s.state ?? ""), o = a === "unavailable" || a === "unknown" ? "Offline" : Be.test(a.trim()) || zr.test(a.trim()) ? Re(a, "auto") : `${a}${s.attributes.unit_of_measurement ?? ""}`;
      return p`
                  <button
                    type="button"
                    class="info-pill is-clickable"
                    @click=${() => this._openEntityMoreInfo(s.entity_id)}
                  >
                    <span class="info-pill-left">
                      ${this._renderSiblingIcon(s)}
                      <span class="info-pill-label">${r}</span>
                    </span>
                    <span class="info-pill-right">
                      <span class="info-pill-val">${o}</span>
                      <svg viewBox="0 0 24 24" class="info-pill-chevron" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M9.29 6.71a1 1 0 0 0 0 1.41L13.17 12l-3.88 3.88a1 1 0 1 0 1.41 1.41l4.59-4.59a1 1 0 0 0 0-1.41L10.7 6.7a1 1 0 0 0-1.41.01Z"
                        />
                      </svg>
                    </span>
                  </button>
                `;
    })}
            </div>
          ` : g}

      ${this._renderHistoryChart()}
    `;
  }
  _renderClimatePopup() {
    const t = this._entity, e = String(t?.state ?? "off").toLowerCase(), i = e === "off", s = this._climateTarget, r = this._climateCurrent, a = this._outdoorEntity, o = Math.floor(s), n = Math.abs(s - o - 0.5) < 0.05, l = this._tempToDeg(s), d = r !== null ? this._tempToDeg(r) : null, c = 140, h = 140, u = 114, m = qn(c, h, u, mi, mi + Xt), f = We(c, h, u, l), v = d !== null ? We(c, h, u, d) : null, _ = d !== null ? We(c, h, u - 22, d) : null, y = Array.isArray(t?.attributes.preset_modes) ? t.attributes.preset_modes : [], x = Array.isArray(t?.attributes.fan_modes) ? t.attributes.fan_modes : [], w = Array.isArray(t?.attributes.swing_modes) ? t.attributes.swing_modes : [], $ = String(t?.attributes.preset_mode ?? "none"), M = String(t?.attributes.fan_mode ?? "auto"), S = String(t?.attributes.swing_mode ?? "off"), T = typeof t?.attributes.current_humidity == "number" ? `${t.attributes.current_humidity}%` : this._getSiblingSensors().find((N) => N.attributes.device_class === "humidity") ? `${this._getSiblingSensors().find((N) => N.attributes.device_class === "humidity").state}%` : null, E = y.length > 0, I = x.length > 0, k = w.length > 0, D = e === "heat" || e === "heating" ? "mode-heat" : e === "cool" || e === "cooling" ? "mode-cool" : "mode-off", F = (N) => N.replace(/_/g, " ").replace(/^./, (C) => C.toUpperCase());
    return p`
      <div class="climate-hero ${D} ${this._dialDragging ? "is-dragging" : ""}">
        <div
          class="dial-container"
          @pointerdown=${this._onDialPointerDown}
          @pointermove=${this._onDialPointerMove}
          @pointerup=${this._onDialPointerUp}
          @pointercancel=${this._onDialPointerUp}
        >
          <svg class="dial-svg" viewBox="0 0 280 280" aria-hidden="true">
            <circle cx=${c} cy=${h} r="132" class="dial-bg-circle" />
            <path d=${m} class="dial-arc-track" />

            ${v && _ ? q`
                  <circle cx=${v.x} cy=${v.y} r="3.5" class="dial-ambient-dot" />
                  <text
                    x=${_.x}
                    y=${_.y + 4}
                    text-anchor="middle"
                    class="dial-ambient-label"
                  >
                    ${Math.round(r)}
                  </text>
                ` : g}

            <!-- Interactive Target Thumb: morphs from dot -> elongated radial pill on drag -->
            <g transform="translate(${f.x.toFixed(2)}, ${f.y.toFixed(2)}) rotate(${l.toFixed(1)})">
              <rect
                class="dial-thumb-pill"
                x=${this._dialDragging ? -14 : -5}
                y=${this._dialDragging ? -3.5 : -5}
                width=${this._dialDragging ? 28 : 10}
                height=${this._dialDragging ? 7 : 10}
                rx="5"
              />
            </g>
          </svg>

          <div class="dial-center">
            ${i && !this._dialDragging ? p`<span class="dial-readout-off">Off</span>` : p`
                  <span class="dial-readout-num">
                    ${o}${n ? p`<sup>5</sup>` : g}
                  </span>
                `}

            <div class="dial-steppers" @pointerdown=${(N) => N.stopPropagation()}>
              <button
                type="button"
                class="dial-step-btn"
                aria-label="Decrease temperature"
                @click=${() => this._setClimateTemp(s - 0.5)}
              >
                −
              </button>
              <button
                type="button"
                class="dial-step-btn"
                aria-label="Increase temperature"
                @click=${() => this._setClimateTemp(s + 0.5)}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="modular-stack">
        <!-- Adaptive Row 1: Mode (full pill if alone, or 2-col with Preset like Daikin) -->
        <div class="${E ? "climate-grid-2" : ""}">
          <button
            type="button"
            class="mode-pill ${E ? "compact-trait" : ""} ${D}"
            @click=${() => this._openActiveSheet("mode")}
          >
            <span class="mode-pill-icon">
              ${e === "heat" ? p`<svg viewBox="0 0 24 24"><path d="M7 19c1.5-2 1.5-4 0-6s-1.5-4 0-6M12 19c1.5-2 1.5-4 0-6s-1.5-4 0-6M17 19c1.5-2 1.5-4 0-6s-1.5-4 0-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>` : e === "cool" ? p`<svg viewBox="0 0 24 24"><path fill="currentColor" d="M11 2h2v4.17l2.59-2.58L17 5l-4 4v2h2l4-4 1.41 1.41L17.83 11H22v2h-4.17l2.58 2.59L19 17l-4-4h-2v2l4 4-1.41 1.41L13 17.83V22h-2v-4.17l-2.59 2.58L7 19l4-4v-2H9l-4 4-1.41-1.41L6.17 13H2v-2h4.17L3.59 8.41 5 7l4 4h2V9L7 5l1.41-1.41L11 6.17V2Z"/></svg>` : p`<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13 3h-2v10h2V3Zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12a7 7 0 1 1-11.41-5.41L6.17 5.17A8.93 8.93 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83Z"/></svg>`}
            </span>
            <span class="mode-pill-text">
              <span class="mode-pill-title">Mode</span>
              <span class="mode-pill-val">${F(e)}</span>
            </span>
          </button>

          ${E ? p`
                <button
                  type="button"
                  class="trait-card"
                  @click=${() => this._openActiveSheet("preset")}
                >
                  <span class="mode-pill-text">
                    <span class="mode-pill-title">Preset</span>
                    <span class="mode-pill-val">${F($)}</span>
                  </span>
                  <span class="trait-chevron">${oe}</span>
                </button>
              ` : g}
        </div>

        <!-- Adaptive Row 2: Fan speed & Swing (only rendered if entity exposes them) -->
        ${I || k ? p`
              <div class="${I && k ? "climate-grid-2" : ""}">
                ${I ? p`
                      <button
                        type="button"
                        class="trait-card"
                        @click=${() => this._openActiveSheet("fan")}
                      >
                        <span class="trait-left">
                          <svg viewBox="0 0 24 24" class="mini-svg">
                            <path
                              fill="currentColor"
                              d="M12 11a1 1 0 1 0 1 1 1 1 0 0 0-1-1Zm.5-9C17 2 17.1 5.57 14.73 6.75a3.36 3.36 0 0 0-1.62 2.47 3.17 3.17 0 0 1 1.23.91C18 8.13 22 8.92 22 12.5c0 4.5-3.58 4.6-4.75 2.23a3.44 3.44 0 0 0-2.5-1.62 3.24 3.24 0 0 1-.91 1.23c2 3.69 1.2 7.66-2.38 7.66C7 22 6.89 18.42 9.26 17.24a3.46 3.46 0 0 0 1.62-2.45 3.17 3.17 0 0 1-1.25-.92C5.94 15.85 2 15.07 2 11.5 2 7 5.54 6.89 6.72 9.26a3.39 3.39 0 0 0 2.48 1.61 3.24 3.24 0 0 1 .92-1.22C8.16 5.95 8.92 2 12.5 2Z"
                            />
                          </svg>
                          <span class="mode-pill-text">
                            <span class="mode-pill-title">Fan speed</span>
                            <span class="mode-pill-val">${F(M)}</span>
                          </span>
                        </span>
                        <span class="trait-chevron">${oe}</span>
                      </button>
                    ` : g}

                ${k ? p`
                      <button
                        type="button"
                        class="trait-card"
                        @click=${() => this._openActiveSheet("swing")}
                      >
                        <span class="mode-pill-text">
                          <span class="mode-pill-title">Swing</span>
                          <span class="mode-pill-val">${F(S)}</span>
                        </span>
                        <span class="trait-chevron">${oe}</span>
                      </button>
                    ` : g}
              </div>
            ` : g}

        ${r !== null || a || T ? p`
              <div class="telemetry-card">
                ${r !== null ? p`
                      <div class="telemetry-row">
                        <span>Indoor temperature</span>
                        <strong>${r}°</strong>
                      </div>
                    ` : g}
                ${T ? p`
                      <div class="telemetry-row">
                        <span>Humidity</span>
                        <strong>${T}</strong>
                      </div>
                    ` : g}
                ${a ? p`
                      <div class="telemetry-row">
                        <span>${P(this.hass, "outdoor_temperature")}</span>
                        <strong>${a.state}${a.attributes.unit_of_measurement ?? "°"}</strong>
                      </div>
                    ` : g}
              </div>
            ` : g}
      </div>
    `;
  }
  _renderClimateSheetOverlay() {
    if (!this._activeSheet) return g;
    const t = this._entity;
    if (!t) return g;
    const e = t.state || "off", i = Array.isArray(t.attributes.hvac_modes) ? t.attributes.hvac_modes : ["heat", "cool", "off"], s = Array.isArray(t.attributes.preset_modes) ? t.attributes.preset_modes : [], r = String(t.attributes.preset_mode ?? ""), a = Array.isArray(t.attributes.fan_modes) ? t.attributes.fan_modes : [], o = String(t.attributes.fan_mode ?? ""), n = Array.isArray(t.attributes.swing_modes) ? t.attributes.swing_modes : [], l = String(t.attributes.swing_mode ?? ""), d = (h) => h.replace(/_/g, " ").replace(/^./, (u) => u.toUpperCase()), c = this._activeSheet === "mode" ? { title: "Select a mode", options: i, current: e, onSelect: (h) => this._setClimateMode(h) } : this._activeSheet === "preset" ? { title: "Select preset", options: s, current: r, onSelect: (h) => this._setClimatePreset(h) } : this._activeSheet === "fan" ? { title: "Fan speed", options: a, current: o, onSelect: (h) => this._setClimateFan(h) } : this._activeSheet === "swing" ? { title: "Swing mode", options: n, current: l, onSelect: (h) => this._setClimateSwing(h) } : null;
    return c ? p`
      <div
        class="mode-sheet-backdrop ${this._activeSheetClosing ? "is-closing" : ""}"
        @click=${() => this._closeActiveSheet()}
      >
        <div
          class="mode-sheet ${this._activeSheetClosing ? "is-closing" : ""}"
          @click=${(h) => h.stopPropagation()}
        >
          <m3e-option-selector
            variant=${this._activeSheet === "mode" ? "climate" : "standard"}
            .sheetTitle=${c.title}
            .options=${c.options.map((h) => ({
      value: h,
      label: d(h),
      hvacMode: h
    }))}
            .selectedValue=${c.current}
            @m3e-select=${(h) => c.onSelect(h.detail.value)}
            @m3e-close=${() => this._closeActiveSheet()}
          ></m3e-option-selector>
        </div>
      </div>
    ` : g;
  }
  _clearPadTimers() {
    this._padHoldTimer !== null && (window.clearTimeout(this._padHoldTimer), this._padHoldTimer = null), this._padRepeatTimer !== null && (window.clearInterval(this._padRepeatTimer), this._padRepeatTimer = null), this._padPulseTimer !== null && (window.clearTimeout(this._padPulseTimer), this._padPulseTimer = null);
  }
  _startPadRepeat(t) {
    this._padHoldTimer !== null && window.clearTimeout(this._padHoldTimer), this._padRepeatTimer !== null && window.clearInterval(this._padRepeatTimer), this._padHoldTimer = window.setTimeout(() => {
      this._padHoldTimer = null, this._padRepeatTimer = window.setInterval(() => {
        this._padDir === t && (this._triggerRemoteKey(t), navigator.vibrate?.(8));
      }, 220);
    }, 420);
  }
  _triggerRemoteKey(t) {
    !this.hass || !this._config || fs(
      this.hass,
      this._config.entity,
      t,
      this._config.remote_buttons,
      this._config.remote_device,
      this._config.remote_entity
    );
  }
  _renderRemotePopup() {
    const t = this._mediaEntity, e = t ?? this._entity, i = this._statusEntity ?? e, s = String(i?.state ?? "").toLowerCase(), r = !!s && s !== "unavailable" && s !== "unknown", a = r && s !== "off" && s !== "standby", o = e?.attributes.is_volume_muted, n = typeof o == "boolean", l = o === !0, d = String(t?.state ?? "").toLowerCase(), c = d === "playing", h = d === "paused", u = String(e?.attributes.source ?? "").trim(), m = Array.isArray(e?.attributes.source_list) ? Array.from(
      new Set(
        e.attributes.source_list.map((x) => String(x ?? "").trim()).filter(Boolean)
      )
    ) : [], f = u || P(this.hass, "sources"), v = String(e?.attributes.sound_mode ?? "").trim(), _ = Array.isArray(e?.attributes.sound_mode_list) ? Array.from(
      new Set(
        e.attributes.sound_mode_list.map((x) => String(x ?? "").trim()).filter(Boolean)
      )
    ) : [], y = this._config?.remote_show_nav ?? !!t;
    return p`
      ${y ? p`
            <!-- Compact Google Home Gesture Touchpad -->
            <div
              class="remote-touchpad ${this._padActive ? "is-dragging" : ""}"
              role="application"
              aria-label="Navigation touchpad"
              @pointerdown=${this._onPadPointerDown}
              @pointermove=${this._onPadPointerMove}
              @pointerup=${this._onPadPointerUp}
              @pointercancel=${this._onPadPointerUp}
            >
              <span
                class="touchpad-dot ${this._padActive ? "is-dragging" : ""} ${this._padTapPulse ? "is-pulsing" : ""}"
                style="transform: translate3d(${this._padOffsetX}px, ${this._padOffsetY}px, 0)"
                aria-hidden="true"
              ></span>
            </div>

            <!-- 3 Essential Navigation Buttons: Back | Home | Assist -->
            <div class="remote-essential-row">
              <button
                type="button"
                class="essential-btn"
                aria-label="Back"
                @click=${() => this._triggerRemoteKey("back")}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2Z" />
                </svg>
              </button>

              <button
                type="button"
                class="essential-btn is-home"
                aria-label="Home"
                @click=${() => this._triggerRemoteKey("home")}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M12 5.69 17 10.19V18h-2v-6H9v6H7v-7.81l5-4.5M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3Z"
                  />
                </svg>
              </button>

              <button
                type="button"
                class="essential-btn is-assist"
                aria-label="Assistant"
                @click=${() => this._triggerRemoteKey("assist")}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="9.2" cy="10.2" r="3.4" fill="currentColor" />
                  <circle cx="16.4" cy="8.4" r="1.7" fill="currentColor" />
                  <circle cx="15.4" cy="13.4" r="2.1" fill="currentColor" />
                  <circle cx="19.5" cy="11.2" r="1" fill="currentColor" />
                </svg>
              </button>
            </div>
          ` : g}

      <div class="remote-hero">
        <div class="rocker-pill">
          <button
            type="button"
            class="rocker-half"
            aria-label="Volume up"
            @click=${() => this._triggerRemoteKey("volume_up")}
          >
            <svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02ZM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77Z"/></svg>
          </button>
          <span class="rocker-divider"></span>
          <button
            type="button"
            class="rocker-half"
            aria-label="Volume down"
            @click=${() => this._triggerRemoteKey("volume_down")}
          >
            <svg viewBox="0 0 24 24"><path fill="currentColor" d="M18.5 12A4.5 4.5 0 0 0 16 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02ZM5 9v6h4l5 5V4L9 9H5Z"/></svg>
          </button>
        </div>
      </div>

      <div class="modular-stack">
        <!-- Segmented M3 Pill: Unmute | Mute (highlights active state when reported) -->
        <div class="split-pill ${n ? "has-state" : ""}" role="group" aria-label="Audio">
          ${n ? p`<span class="split-indicator ${l ? "is-right" : "is-left"}" aria-hidden="true"></span>` : g}
          <button
            type="button"
            class="split-half ${n && !l ? "is-selected" : ""}"
            aria-pressed=${n ? String(!l) : "false"}
            @click=${() => this._triggerRemoteKey("unmute")}
          >
            ${P(this.hass, "unmute")}
          </button>
          ${n ? g : p`<span class="split-vdivider"></span>`}
          <button
            type="button"
            class="split-half ${n && l ? "is-selected" : ""}"
            aria-pressed=${n ? String(l) : "false"}
            @click=${() => this._triggerRemoteKey("mute")}
          >
            ${P(this.hass, "mute")}
          </button>
        </div>

        <!-- Segmented M3 Pill: On | Off (highlights active entity state like Light Control) -->
        <div class="split-pill ${r ? "has-state" : ""}" role="group" aria-label="Power">
          ${r ? p`<span class="split-indicator ${a ? "is-left" : "is-right"}" aria-hidden="true"></span>` : g}
          <button
            type="button"
            class="split-half ${r && a ? "is-selected" : ""}"
            aria-pressed=${r ? String(a) : "false"}
            @click=${() => this._triggerRemoteKey("power_on")}
          >
            ${P(this.hass, "on")}
          </button>
          ${r ? g : p`<span class="split-vdivider"></span>`}
          <button
            type="button"
            class="split-half ${r && !a ? "is-selected" : ""}"
            aria-pressed=${r ? String(!a) : "false"}
            @click=${() => this._triggerRemoteKey("power_off")}
          >
            ${P(this.hass, "off")}
          </button>
        </div>

        <!-- M3 Expressive Transport Row (Crisp SVGs + Shape Morphing Play/Pause) -->
        <div class="transport-row">
          <button
            type="button"
            class="transport-icon is-prev"
            aria-label=${P(this.hass, "previous")}
            @click=${() => this._triggerRemoteKey("prev")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M6 6h2v12H6V6Zm3.5 6 8.5 6V6l-8.5 6Z" />
            </svg>
          </button>
          <button
            type="button"
            class="transport-circle ${c ? "is-active" : ""}"
            aria-label=${P(this.hass, "play")}
            aria-pressed=${String(c)}
            @click=${() => this._triggerRemoteKey("play")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M8 5.8v12.4c0 .86.94 1.38 1.66.92l9.7-6.2a1.09 1.09 0 0 0 0-1.84l-9.7-6.2C8.94 4.42 8 4.94 8 5.8Z"
              />
            </svg>
          </button>
          <button
            type="button"
            class="transport-circle ${h ? "is-active" : ""}"
            aria-label=${P(this.hass, "pause")}
            aria-pressed=${String(h)}
            @click=${() => this._triggerRemoteKey("pause")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
              <rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            class="transport-icon is-next"
            aria-label=${P(this.hass, "next")}
            @click=${() => this._triggerRemoteKey("next")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M16 6h2v12h-2V6ZM6 18l8.5-6L6 6v12Z" />
            </svg>
          </button>
        </div>

        <div class="channel-pill">
          <button
            type="button"
            class="channel-btn"
            aria-label="Channel down"
            @click=${() => this._triggerRemoteKey("ch_down")}
          >
            ${oe}
          </button>
          <span class="channel-label">CH</span>
          <button
            type="button"
            class="channel-btn"
            aria-label="Channel up"
            @click=${() => this._triggerRemoteKey("ch_up")}
          >
            ${Kn}
          </button>
        </div>

        <button
          type="button"
          class="secondary-action-card"
          @click=${() => {
      m.length > 0 && t ? this._openRemoteSelectorSheet({
        title: P(this.hass, "sources"),
        options: m,
        current: u,
        onSelect: (x) => {
          this.hass?.callService("media_player", "select_source", {
            entity_id: t.entity_id,
            source: x
          });
        }
      }) : e && this._openMoreInfo(e.entity_id);
    }}
        >
          <span>${f}</span>
          <span class="trait-chevron">${oe}</span>
        </button>

        ${_.length > 0 && t ? p`
              <button
                type="button"
                class="secondary-action-card"
                @click=${() => {
      this._openRemoteSelectorSheet({
        title: "Sound mode",
        options: _,
        current: v,
        onSelect: (x) => {
          this.hass?.callService("media_player", "select_sound_mode", {
            entity_id: t.entity_id,
            sound_mode: x
          });
        }
      });
    }}
              >
                <span>${v || "Sound mode"}</span>
                <span class="trait-chevron">${oe}</span>
              </button>
            ` : g}

        ${Or(
      this.hass,
      this._config.entity,
      this._config?.remote_custom_controls,
      this._config?.remote_buttons,
      this._config?.remote_device,
      (x) => {
        this._openRemoteSelectorSheet(x);
      },
      (x) => this._openMoreInfo(x),
      this._config?.remote_entity
    )}
      </div>
    `;
  }
  _renderRemoteSheetOverlay() {
    return this._remoteSelectorSheet ? p`
      <div
        class="mode-sheet-backdrop ${this._remoteSheetClosing ? "is-closing" : ""}"
        @click=${() => this._closeRemoteSelectorSheet()}
      >
        <div
          class="mode-sheet ${this._remoteSheetClosing ? "is-closing" : ""}"
          @click=${(t) => t.stopPropagation()}
        >
          <m3e-option-selector
            variant="standard"
            .sheetTitle=${this._remoteSelectorSheet.title}
            .options=${this._remoteSelectorSheet.options.map((t) => ({
      value: t,
      label: t
    }))}
            .selectedValue=${this._remoteSelectorSheet.current}
            @m3e-select=${(t) => {
      this._remoteSelectorSheet?.onSelect(t.detail.value), this._closeRemoteSelectorSheet();
    }}
            @m3e-close=${() => this._closeRemoteSelectorSheet()}
          ></m3e-option-selector>
        </div>
      </div>
    ` : g;
  }
  _openMediaControls(t) {
    if (this._config?.media_controls_action === "more-info") {
      this._openMoreInfo(t);
      return;
    }
    this.closePopup(), window.setTimeout(() => {
      this._mediaPopupEl?.open(void 0, !1);
    }, 220);
  }
  _renderMediaPopup() {
    const t = this._mediaEntity, e = !t || t.state === "idle" || t.state === "off", i = this._mediaVolumePct;
    return p`
      ${t ? p`
            <m3e-media-player-card
              class="embedded-media-player"
              .hass=${this.hass}
              .config=${{
      type: "custom:m3e-media-player-card",
      entity: t.entity_id,
      dynamic_color: !0,
      show_device_chip: !1,
      tap_action: "none"
    }}
              @click=${() => this._openMediaControls(t.entity_id)}
            ></m3e-media-player-card>
          ` : g}

      <div class="modular-stack">
        <!-- Shape Coding: Full Pill (9999px) for Active Primary Volume Slider -->
        <div
          class="volume-pill ${this._volDragging ? "is-dragging" : ""}"
          style="--vol-pct: ${i}%;"
          role="slider"
          tabindex="0"
          aria-label="Volume"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${i}
          @pointerdown=${this._onVolPointerDown}
          @pointermove=${this._onVolPointerMove}
          @pointerup=${this._onVolPointerUp}
          @pointercancel=${this._onVolPointerUp}
        >
          <div class="volume-pill-fill"></div>
          <div class="volume-pill-content">
            <svg viewBox="0 0 24 24" class="mini-svg">
              <path
                fill="currentColor"
                d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02Z"
              />
            </svg>
            <span>${i}%</span>
          </div>
        </div>

        <!-- Primary action pill (Stop when active, Turn on when off) -->
        ${e ? t?.state === "off" ? p`
                <button
                  type="button"
                  class="primary-action-pill"
                  @click=${() => this._callMediaService("turn_on")}
                >
                  ${P(this.hass, "turn_on")}
                </button>
              ` : g : p`
              <button
                type="button"
                class="primary-action-pill"
                @click=${() => this._callMediaService("media_stop")}
              >
                ${P(this.hass, "stop_casting")}
              </button>
            `}

        <!-- Secondary action: opens M3E Now Playing popup by default (or native HA More Info if configured) -->
        ${t ? p`
              <button
                type="button"
                class="secondary-action-card"
                @click=${() => this._openMediaControls(t.entity_id)}
              >
                <span>${P(this.hass, "media_controls")}</span>
                <span>↗</span>
              </button>
            ` : g}
      </div>
    `;
  }
  _selectOption(t) {
    if (!this.hass || !this._config?.entity) return;
    const e = this._config.entity.split(".")[0];
    this.hass.callService(e, "select_option", {
      entity_id: this._config.entity,
      option: t
    }), window.setTimeout(() => this.closePopup(), 160);
  }
  _togglePowerStripAll(t) {
    if (!this.hass) return;
    const e = this._getPowerStripEntities();
    for (const i of e) {
      if (i.state === "unavailable" || i.state === "unknown" || i.state === "on" === t) continue;
      const s = i.entity_id.split(".")[0];
      this.hass.callService(s, t ? "turn_on" : "turn_off", {
        entity_id: i.entity_id
      });
    }
  }
  _renderPowerStripPopup() {
    const t = this._getPowerStripEntities(), e = new Set(t.map((s) => s.entity_id)), i = this._getSiblingSensors().filter((s) => !e.has(s.entity_id));
    return p`
      ${t.length === 0 ? p`
            <div class="selector-empty">
              Nessuna presa rilevata. Seleziona le entità della multipresa nelle impostazioni della
              card.
            </div>
          ` : p`
            <div class="power-strip-grid">
              ${t.map((s) => {
      const r = s.state === "unavailable" || s.state === "unknown", a = s.state === "on", o = this._cleanSiblingLabel(s), n = r ? "Offline" : a ? "On" : "Off";
      return p`
                  <button
                    type="button"
                    class="ps-tile ${a ? "is-on" : "is-off"} ${r ? "is-unavailable" : ""}"
                    role="switch"
                    aria-checked=${String(a)}
                    ?disabled=${r}
                    @click=${() => this._togglePowerEntity(s)}
                    @contextmenu=${(l) => {
        l.preventDefault(), this._openEntityMoreInfo(s.entity_id);
      }}
                  >
                    <span class="ps-tile-icon" aria-hidden="true">
                      ${ue(s, a)}
                    </span>
                    <span class="ps-tile-meta">
                      <span class="ps-tile-title">${o}</span>
                      <span class="ps-tile-sub">${n}</span>
                    </span>
                  </button>
                `;
    })}
            </div>
          `}
      ${i.length > 0 ? p`
            <div class="modular-stack">
              ${i.map((s) => {
      const r = this._cleanSiblingLabel(s), a = `${s.state}${s.attributes.unit_of_measurement ?? ""}`;
      return p`
                  <button
                    type="button"
                    class="info-pill is-clickable"
                    @click=${() => this._openEntityMoreInfo(s.entity_id)}
                  >
                    <span class="info-pill-left">
                      ${this._renderSiblingIcon(s)}
                      <span class="info-pill-label">${r}</span>
                    </span>
                    <span class="info-pill-right">
                      <span class="info-pill-val">${a}</span>
                      <svg viewBox="0 0 24 24" class="info-pill-chevron" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M9.29 6.71a1 1 0 0 0 0 1.41L13.17 12l-3.88 3.88a1 1 0 1 0 1.41 1.41l4.59-4.59a1 1 0 0 0 0-1.41L10.7 6.7a1 1 0 0 0-1.41.01Z"
                        />
                      </svg>
                    </span>
                  </button>
                `;
    })}
            </div>
          ` : g}
    `;
  }
  _pressContainerButton(t, e, i) {
    if (!this.hass || !t) return;
    const s = String(t.state ?? "").toLowerCase(), r = t.entity_id.startsWith("button.");
    if (s === "unavailable" || !r && s === "unknown") return;
    if (i) {
      if (this._armedContainerAction !== i) {
        navigator.vibrate?.(10), this._armedContainerAction = i, this._armedContainerTimer !== null && window.clearTimeout(this._armedContainerTimer), this._armedContainerTimer = window.setTimeout(() => {
          this._armedContainerAction = null, this._armedContainerTimer = null;
        }, 3500);
        return;
      }
      this._armedContainerTimer !== null && (window.clearTimeout(this._armedContainerTimer), this._armedContainerTimer = null), this._armedContainerAction = null;
    }
    navigator.vibrate?.(8), this._busyContainerAction = e, this._busyContainerTimer !== null && window.clearTimeout(this._busyContainerTimer), this._busyContainerTimer = window.setTimeout(() => {
      this._busyContainerAction = null, this._busyContainerTimer = null;
    }, 900);
    const a = t.entity_id.split(".")[0] || "button";
    a === "switch" ? this.hass.callService("switch", "turn_off", { entity_id: t.entity_id }) : this.hass.callService(a, "press", { entity_id: t.entity_id });
  }
  _copyContainerImage(t) {
    if (!t) return;
    const e = () => {
      navigator.vibrate?.(6), this._copiedImage = !0, this._copiedImageTimer !== null && window.clearTimeout(this._copiedImageTimer), this._copiedImageTimer = window.setTimeout(() => {
        this._copiedImage = !1, this._copiedImageTimer = null;
      }, 2e3);
    };
    if (navigator.clipboard?.writeText)
      navigator.clipboard.writeText(t).then(e).catch(() => {
        try {
          const i = document.createElement("textarea");
          i.value = t, i.style.position = "fixed", i.style.opacity = "0", document.body.appendChild(i), i.select(), document.execCommand("copy"), document.body.removeChild(i);
        } catch {
        }
        e();
      });
    else {
      try {
        const i = document.createElement("textarea");
        i.value = t, i.style.position = "fixed", i.style.opacity = "0", document.body.appendChild(i), i.select(), document.execCommand("copy"), document.body.removeChild(i);
      } catch {
      }
      e();
    }
  }
  _renderContainerHeroIcon(t) {
    const e = t || this._config?.icon_active || this._config?.icon || String(this._entity?.attributes.icon ?? "");
    if (e && typeof customElements < "u" && customElements.get("ha-icon"))
      return p`<ha-icon .icon=${e}></ha-icon>`;
    if (this._config?.use_entity_icon && this._entity && typeof customElements < "u" && customElements.get("ha-state-icon"))
      return p`<ha-state-icon .hass=${this.hass} .stateObj=${this._entity}></ha-state-icon>`;
    const i = `${e} ${this._entity?.entity_id ?? ""}`.toLowerCase();
    return i.includes("home-assistant") || i.includes("home_assistant") || i.includes("hass") ? p`
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2.4 2.6 11.4a.8.8 0 0 0 .55 1.38H5v7.42c0 .66.54 1.2 1.2 1.2h4.2v-5.3l-2.3-2.3a1.55 1.55 0 1 1 1.06-1.06L11.2 14.8v-4.95a1.55 1.55 0 1 1 1.6 0v3.5l2.15-2.15a1.55 1.55 0 1 1 1.06 1.06L12.8 15.5v5.9h5a1.2 1.2 0 0 0 1.2-1.2v-7.42h1.85a.8.8 0 0 0 .55-1.38L12 2.4Z"
          />
        </svg>
      ` : p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M21.81 10.25c-.06-.04-.56-.43-1.64-.43-.28 0-.56.03-.84.08-.21-1.4-1.38-2.11-1.43-2.14l-.28-.17-.18.27c-.24.36-.41.77-.51 1.2-.22.92-.09 1.79.35 2.53-.51.29-1.33.36-1.5.37H2.27l-.07.38c-.17.99-.12 2 .27 2.95.67 1.63 1.7 2.86 3.07 3.66 1.37.8 3.04 1.15 4.86 1.04 2.18-.13 4.2-.88 5.83-2.17 1.22-.97 2.2-2.25 2.84-3.71h.25c1.56 0 2.52-.62 3.06-1.15.35-.35.62-.76.8-1.22l.11-.29-.38-.2Zm-16.25.57h1.95V8.93H5.56v1.89Zm2.52 0h1.95V8.93H8.08v1.89Zm2.53 0h1.95V8.93h-1.95v1.89Zm2.53 0h1.95V8.93h-1.95v1.89Zm-2.53-2.46h1.95V6.47h-1.95v1.89ZM8.08 8.36h1.95V6.47H8.08v1.89Zm5.06 0h1.95V6.47h-1.95v1.89ZM10.61 5.9h1.95V4h-1.95v1.9Zm-5.05 9.1c-.45 0-.81.36-.81.81 0 .44.36.8.81.8s.8-.36.8-.8c0-.45-.36-.81-.8-.81Z"
        />
      </svg>
    `;
  }
  _formatContainerTimestamp(t) {
    if (!t) return "—";
    const e = String(t.state ?? "").trim(), i = e.toLowerCase();
    return !e || i === "unavailable" || i === "unknown" ? "Offline" : Xe(e, this.hass) ?? e;
  }
  _formatContainerNumber(t, e = 1) {
    if (!t) return null;
    const i = t.replace(/,/g, "").trim(), s = Number(i);
    return Number.isFinite(s) ? Number(s.toFixed(e)) : null;
  }
  _renderContainerPopup(t) {
    const e = this._discoverContainerDevice(), i = String(this.hass?.language ?? "").toLowerCase().startsWith("it"), s = gt(
      this.hass,
      this._entity,
      this._config?.name,
      this._config?.entity
    ), r = String(
      e.status?.state ?? (e.powerSwitch?.state === "on" ? "running" : "stopped")
    ).trim(), a = r.toLowerCase(), o = a === "running", n = a === "paused", l = a === "dead" || a === "error" || a === "restarting", d = a === "unavailable" || a === "unknown" || !r, c = d ? "stopped" : l ? "error" : n ? "paused" : o ? "running" : "stopped", h = d ? "Offline" : o ? i ? "In esecuzione" : "Running" : n ? i ? "In pausa" : "Paused" : a === "exited" || a === "stopped" || a === "off" ? i ? "Fermo" : "Stopped" : r.charAt(0).toUpperCase() + r.slice(1), u = e.started ? this._formatContainerTimestamp(e.started) : "", m = !!(u && u !== "—" && u !== "Offline"), f = !o && !n && !d && e.status?.last_changed ? Xe(e.status.last_changed, this.hass) : null, v = o ? m ? `${h} · ${i ? "Avviato" : "Started"} ${u}` : h : !n && !d && f ? i ? `${h} · Arrestato ${f}` : `${h} · ${f}` : h, _ = !!(e.allUpdate?.some((L) => L.state === "on") || e.update?.state === "on"), y = String(
      e.update?.attributes.installed_version ?? e.imageVersion?.state ?? ""
    ).trim(), x = String(e.update?.attributes.latest_version ?? "").trim(), w = !!y && y.toLowerCase() !== "unknown" && y.toLowerCase() !== "unavailable", $ = !!(e.allOom?.some((L) => L.state === "on") || e.oom?.state === "on"), M = (L, Wt, At = 1) => {
      if ((L?.length ?? 0) > 1) {
        let ys = 0, xs = 0;
        for (const Qr of L) {
          const ws = this._formatContainerNumber(Qr.state, 3);
          ws !== null && (ys += ws, xs++);
        }
        return xs > 0 ? Number(ys.toFixed(At)) : null;
      }
      return this._formatContainerNumber(Wt?.state, At);
    }, S = M(e.allCpuPct, e.cpuPct, 1), T = S !== null ? Number(Math.max(0, Math.min(100, S)).toFixed(1)) : null, E = T !== null ? T : 0, I = M(e.allMemUsed, e.memUsed, 1);
    let k = this._formatContainerNumber(e.memLimit?.state, 1);
    if ((e.allMemLimit?.length ?? 0) > 1) {
      let L = -1 / 0;
      for (const Wt of e.allMemLimit) {
        const At = this._formatContainerNumber(Wt.state, 1);
        At !== null && At > L && (L = At);
      }
      Number.isFinite(L) && L > -1 / 0 && (k = L);
    }
    let D = (e.allMemUsed?.length ?? 0) > 1 && I !== null && k !== null && k > 0 ? Number((I / k * 100).toFixed(1)) : this._formatContainerNumber(e.memPct?.state, 1);
    D === null && I !== null && k !== null && k > 0 && (D = Number((I / k * 100).toFixed(1)));
    const F = D !== null ? Math.max(0, Math.min(100, D)) : 0, N = String(
      e.memUsed?.attributes.unit_of_measurement ?? e.memLimit?.attributes.unit_of_measurement ?? "MB"
    ).trim(), C = (N.toUpperCase() === "MB" || N.toUpperCase() === "MIB") && ((k ?? 0) >= 1024 || (I ?? 0) >= 1024), O = (L) => C ? (L / 1024).toFixed(1) : L.toFixed(L >= 100 ? 0 : 1), R = C ? "GB" : N, j = I !== null && k !== null ? `${O(I)} / ${O(k)} ${R}` : I !== null ? `${O(I)} ${R}` : "", st = (L, Wt, At = !1) => d || !Wt || !o && !n && L === 0 ? "muted" : At || L >= 85 ? "error" : L >= 60 ? "warn" : "normal", ut = st(E, T !== null), Ae = st(F, D !== null || I !== null, $), ae = Math.PI * 40, Tt = (L) => (ae * (1 - L / 100)).toFixed(2), $t = (L) => !!(L && L.state !== "unavailable" && (L.entity_id.startsWith("button.") || L.state !== "unknown")), Zt = !o && !n && $t(e.powerSwitch), Zr = d || (Zt ? !1 : !$t(e.btnRestart)), Fi = n || !$t(e.btnPause) && $t(e.btnResume), vs = Fi ? e.btnResume ?? e.btnPause : e.btnPause ?? e.btnResume, Wr = d || !$t(vs), jr = d || !$t(e.btnRecreate), Oe = $t(e.btnKill) ? e.btnKill : e.powerSwitch, Yr = d || !Oe || (Oe.entity_id.startsWith("switch.") ? Oe.state !== "on" : !$t(Oe)), si = String(e.image?.state ?? "").trim(), bs = M(e.allRestartCount, e.restartCount, 0), ri = bs !== null ? bs : Number(e.restartCount?.state ?? NaN), Kr = Number.isFinite(ri) && ri > 0, Gr = Number.isFinite(ri) ? String(ri) : String(e.restartCount?.state ?? "0"), ai = String(e.dockerEvent?.state ?? "").trim(), qr = !!e.dockerEvent && ai !== "" && ai.toLowerCase() !== "unknown" && ai.toLowerCase() !== "unavailable", Xr = new Set(
      [
        e.powerSwitch?.entity_id,
        e.status?.entity_id,
        e.image?.entity_id,
        e.imageVersion?.entity_id,
        e.imageCreated?.entity_id,
        e.started?.entity_id,
        e.restartCount?.entity_id,
        e.cpuPct?.entity_id,
        e.memPct?.entity_id,
        e.memUsed?.entity_id,
        e.memLimit?.entity_id,
        e.oom?.entity_id,
        e.update?.entity_id,
        e.dockerEvent?.entity_id,
        e.btnRestart?.entity_id,
        e.btnPause?.entity_id,
        e.btnResume?.entity_id,
        e.btnRecreate?.entity_id,
        e.btnKill?.entity_id
      ].filter(Boolean)
    ), Jr = (this._config?.extra_entities ?? []).map((L) => this.hass?.states[L]).filter((L) => !!(L && !Xr.has(L.entity_id))), Vi = [
      e.imageCreated ? p`<span class="c-footer-seg"
            >${i ? "Immagine creata" : "Image created"}
            ${this._formatContainerTimestamp(e.imageCreated)}</span
          >` : null,
      e.restartCount ? p`<span class="c-footer-seg ${Kr ? "is-error-txt" : ""}"
            >${i ? "Riavvii" : "Restarts"}: ${Gr}</span
          >` : null,
      e.oom ? p`<span class="c-footer-seg ${$ ? "is-error-txt" : ""}"
            >${$ ? i ? "OOM rilevato" : "OOM detected" : i ? "Memoria OK" : "Memory OK"}</span
          >` : null,
      qr ? p`<span class="c-footer-seg">${ai}</span>` : null,
      ...Jr.map(
        (L) => p`
          <button
            type="button"
            class="c-footer-extra-btn"
            @click=${() => this._openEntityMoreInfo(L.entity_id)}
          >
            ${this._cleanSiblingLabel(L)}: ${L.state}${L.attributes.unit_of_measurement ?? ""}
          </button>
        `
      )
    ].filter((L) => !!L);
    return p`
      <div class="container-popup">
        <!-- 1. Find My Device Style Radar Hero (Cookie-12 Scalloped Rings) -->
        <div class="c-hero">
          <button
            type="button"
            class="c-radar-stage is-${c}"
            aria-label=${`${s}: ${v}`}
            @click=${() => (e.status ?? e.powerSwitch) && this._openEntityMoreInfo((e.status ?? e.powerSwitch).entity_id)}
          >
            <svg class="c-radar-outer-svg" viewBox="0 0 136 136" aria-hidden="true">
              <path
                class="c-radar-outer-path"
                d=${lr}
                fill="none"
                stroke-width="2.5"
              />
            </svg>

            <svg class="c-radar-wave-svg" viewBox="0 0 136 136" aria-hidden="true">
              <path
                class="c-radar-wave-path"
                d=${lr}
                fill="none"
                stroke-width="2.5"
              />
            </svg>

            <div class="c-radar-core-wrap">
              <svg class="c-radar-core-svg" viewBox="0 0 68 68" aria-hidden="true">
                <path class="c-radar-core-path" d=${Xn} />
              </svg>
              <div class="c-radar-icon" aria-hidden="true">
                ${this._renderContainerHeroIcon(t)}
              </div>
            </div>
          </button>

          <div class="c-hero-text">
            <h2 class="c-hero-title">${s}</h2>
            <p class="c-hero-subtitle">${v}</p>
          </div>
        </div>

        <!-- 2. Continuous 360° Load-Colored Telemetry Rings (CPU & RAM) -->
        ${e.cpuPct || e.memPct || e.memUsed ? p`
              <div class="c-rings-row">
                ${e.cpuPct ? p`
                      <button
                        type="button"
                        class="c-ring-widget is-${ut}"
                        @click=${() => e.cpuPct && this._openEntityMoreInfo(e.cpuPct.entity_id)}
                      >
                        <div class="c-semi-wrap">
                          <svg class="c-semi-svg" viewBox="0 0 100 60" aria-hidden="true">
                            <path
                              class="c-ring-track"
                              d="M 10 52 A 40 40 0 0 1 90 52"
                              fill="none"
                              stroke-width="6"
                              stroke-linecap="round"
                            />
                            <path
                              class="c-ring-arc ${E <= 0 ? "is-empty" : ""}"
                              d="M 10 52 A 40 40 0 0 1 90 52"
                              fill="none"
                              stroke-width="6"
                              stroke-linecap="round"
                              stroke-dasharray=${ae.toFixed(2)}
                              stroke-dashoffset=${Tt(E)}
                            />
                          </svg>
                          <svg class="c-semi-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="currentColor"
                              d="M15 9H9v6h6V9Zm-2 4h-2v-2h2v2Zm8-2V9h-2V7c0-1.1-.9-2-2-2h-2V3h-2v2h-2V3H9v2H7c-1.1 0-2 .9-2 2v2H3v2h2v2H3v2h2v2c0 1.1.9 2 2 2h2v2h2v-2h2v2h2v-2h2c1.1 0 2-.9 2-2v-2h2v-2h-2v-2h2Zm-4 6H7V7h10v10Z"
                            />
                          </svg>
                        </div>
                        <span class="c-ring-label">
                          CPU: ${T !== null ? `${T}%` : "—"}
                        </span>
                      </button>
                    ` : g}

                ${e.memPct || e.memUsed ? p`
                      <button
                        type="button"
                        class="c-ring-widget is-${Ae}"
                        @click=${() => {
      const L = e.memUsed ?? e.memPct;
      L && this._openEntityMoreInfo(L.entity_id);
    }}
                      >
                        <div class="c-semi-wrap">
                          <svg class="c-semi-svg" viewBox="0 0 100 60" aria-hidden="true">
                            <path
                              class="c-ring-track"
                              d="M 10 52 A 40 40 0 0 1 90 52"
                              fill="none"
                              stroke-width="6"
                              stroke-linecap="round"
                            />
                            <path
                              class="c-ring-arc ${F <= 0 ? "is-empty" : ""}"
                              d="M 10 52 A 40 40 0 0 1 90 52"
                              fill="none"
                              stroke-width="6"
                              stroke-linecap="round"
                              stroke-dasharray=${ae.toFixed(2)}
                              stroke-dashoffset=${Tt(F)}
                            />
                          </svg>
                          <svg class="c-semi-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="currentColor"
                              d="M2 7c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2h-1v2h-2v-2h-3v2h-2v-2H8v2H6v-2H4c-1.1 0-2-.9-2-2V7Zm2 0v8h16V7H4Zm2 2h3v4H6V9Zm4.5 0h3v4h-3V9ZM15 9h3v4h-3V9Z"
                            />
                          </svg>
                        </div>
                        <span class="c-ring-label">
                          RAM:
                          ${D !== null ? `${D}%` : I !== null ? `${O(I)} ${R}` : "—"}
                        </span>
                        ${j ? p`<span class="c-ring-sublabel">${j}</span>` : g}
                      </button>
                    ` : g}
              </div>
            ` : g}

        <!-- 3. Pixel Buds Compact Oval Action Buttons (4-slot Horizontal Dock) -->
        ${e.powerSwitch || e.btnRestart || e.btnPause || e.btnResume || e.btnRecreate || e.btnKill ? p`
              <div class="c-action-dock">
                ${e.powerSwitch || e.btnRestart ? p`
                      <button
                        type="button"
                        class="c-act-item ${this._busyContainerAction === "restart" ? "is-busy" : ""}"
                        ?disabled=${Zr}
                        @click=${() => Zt ? e.powerSwitch && this._togglePowerEntity(e.powerSwitch) : this._pressContainerButton(e.btnRestart, "restart")}
                      >
                        <span class="c-act-pill is-primary">
                          ${Zt ? p`
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path fill="currentColor" d="M8 5v14l11-7-11-7Z" />
                                </svg>
                              ` : p`
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path
                                    fill="currentColor"
                                    d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35Z"
                                  />
                                </svg>
                              `}
                        </span>
                        <span class="c-act-label">
                          ${Zt ? i ? "Avvia" : "Start" : i ? "Riavvia" : "Restart"}
                        </span>
                      </button>
                    ` : g}

                ${e.btnPause || e.btnResume ? p`
                      <button
                        type="button"
                        class="c-act-item ${this._busyContainerAction === "pause_resume" ? "is-busy" : ""}"
                        ?disabled=${Wr}
                        @click=${() => this._pressContainerButton(vs, "pause_resume")}
                      >
                        <span class="c-act-pill is-secondary">
                          ${Fi ? p`
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path
                                    fill="currentColor"
                                    d="M6 19h4V5H6v14Zm6-14v14l9-7-9-7Z"
                                  />
                                </svg>
                              ` : p`
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path fill="currentColor" d="M6 19h4V5H6v14Zm8-14v14h4V5h-4Z" />
                                </svg>
                              `}
                        </span>
                        <span class="c-act-label">
                          ${Fi ? i ? "Riprendi" : "Resume" : i ? "Pausa" : "Pause"}
                        </span>
                      </button>
                    ` : g}

                ${e.btnRecreate ? p`
                      <button
                        type="button"
                        class="c-act-item ${this._armedContainerAction === "recreate" ? "is-armed" : ""} ${this._busyContainerAction === "recreate" ? "is-busy" : ""}"
                        ?disabled=${jr}
                        @click=${() => this._pressContainerButton(e.btnRecreate, "recreate", "recreate")}
                      >
                        <span class="c-act-pill is-tertiary">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="currentColor"
                              d="m19 9 1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9Zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5Z"
                            />
                          </svg>
                        </span>
                        <span class="c-act-label">
                          ${this._armedContainerAction === "recreate" ? i ? "Conferma?" : "Confirm?" : i ? "Ricrea" : "Recreate"}
                        </span>
                      </button>
                    ` : g}

                ${e.btnKill || e.powerSwitch ? p`
                      <button
                        type="button"
                        class="c-act-item ${this._armedContainerAction === "kill" ? "is-armed" : ""} ${this._busyContainerAction === "kill" ? "is-busy" : ""}"
                        ?disabled=${Yr}
                        @click=${() => this._pressContainerButton(Oe, "kill", "kill")}
                      >
                        <span class="c-act-pill is-danger">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="currentColor" d="M7 7h10v10H7V7Z" />
                          </svg>
                        </span>
                        <span class="c-act-label">
                          ${this._armedContainerAction === "kill" ? i ? "Conferma?" : "Confirm?" : i ? "Arresta" : "Stop"}
                        </span>
                      </button>
                    ` : g}
              </div>
            ` : g}

        <!-- 4. Lightweight Assist Chip (Version / Update) & Minimal Typographic Footer -->
        ${e.update || w ? p`
              <div class="c-assist-wrap">
                <button
                  type="button"
                  class="c-assist-chip ${_ ? "is-update-available" : ""}"
                  @click=${() => {
      const L = e.update ?? e.imageVersion;
      L && this._openEntityMoreInfo(L.entity_id);
    }}
                >
                  ${_ ? p`
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            fill="currentColor"
                            d="M11 19V7.83l-4.59 4.58L5 11l7-7 7 7-1.41 1.41L13 7.83V19h-2Z"
                          />
                        </svg>
                      ` : p`
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            fill="currentColor"
                            d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17Z"
                          />
                        </svg>
                      `}
                  <span>
                    ${_ ? x ? `${i ? "Aggiornamento disponibile" : "Update available"} · ${x}` : i ? "Aggiornamento disponibile" : "Update available" : w ? `${y} · ${i ? "Aggiornata" : "Up-to-date"}` : i ? "Aggiornata" : "Up-to-date"}
                  </span>
                </button>
              </div>
            ` : g}

        ${si || Vi.length > 0 ? p`
              <footer class="c-footer">
                ${si ? p`
                      <button
                        type="button"
                        class="c-footer-img-btn ${this._copiedImage ? "is-copied" : ""}"
                        title=${i ? "Tocca per copiare immagine" : "Tap to copy image"}
                        @click=${() => this._copyContainerImage(si)}
                      >
                        ${this._copiedImage ? p`
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                  fill="currentColor"
                                  d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17Z"
                                />
                              </svg>
                              <span>${i ? "Copiato negli appunti" : "Copied to clipboard"}</span>
                            ` : p`
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                  fill="currentColor"
                                  d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1Zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 16H8V7h11v14Z"
                                />
                              </svg>
                              <span class="c-footer-img-text">${si}</span>
                            `}
                      </button>
                    ` : g}
                ${Vi.length > 0 ? p`
                      <div class="c-footer-meta">
                        ${Vi.map(
      (L, Wt) => p`${Wt > 0 ? p`<span class="c-footer-dot" aria-hidden="true">·</span>` : g}${L}`
    )}
                      </div>
                    ` : g}
              </footer>
            ` : g}
      </div>
    `;
  }
  _renderSelectorPopup() {
    const t = this._entity, e = t?.attributes.options, i = Array.isArray(e) ? e.map(String) : [], s = t?.state ?? "";
    return i.length === 0 ? p`
        <div class="selector-empty">
          Nessuna opzione disponibile per questa entità. Collega un <code>input_select</code> o
          <code>select</code>.
        </div>
      ` : p`
      <m3e-option-selector
        variant="standard"
        ariaLabel="Seleziona opzione"
        .caseInsensitive=${!1}
        .options=${i.map((r) => ({ value: r, label: r }))}
        .selectedValue=${s}
        @m3e-select=${(r) => this._selectOption(r.detail.value)}
      ></m3e-option-selector>
    `;
  }
  get _entityPictureUrl() {
    if (!this._config?.show_entity_picture) return "";
    const t = this._entity;
    if (!t) return "";
    const e = String(t.state ?? "").toLowerCase();
    return e === "unavailable" || e === "unknown" || t.entity_id.startsWith("media_player.") && (e === "off" || e === "idle") ? "" : String(
      t.attributes.entity_picture_local || t.attributes.entity_picture || ""
    ).trim();
  }
  updated() {
    const t = this._entityPictureUrl;
    t !== this._lastArtUrl && (this._lastArtUrl = t, t ? us(t).then((i) => {
      this._lastArtUrl === t && (this._artPalette = i);
    }) : this._artPalette = null);
    const e = this._resolvedPopupType;
    if (this._popupOpen && (e === "counter" || e === "input_number")) {
      const i = e === "input_number" && this._numDragging && this._numVal !== null ? String(this._numVal) : String(this._entity?.state ?? "");
      if (this._lastAnimatedNumVal !== null && i !== this._lastAnimatedNumVal) {
        const s = Number(this._lastAnimatedNumVal), r = Number(i);
        let a = this._pendingNumAnimDir ?? "up";
        !this._pendingNumAnimDir && Number.isFinite(s) && Number.isFinite(r) && (a = r >= s ? "up" : "down"), this._pendingNumAnimDir = null, this._animateHeroNumber(e, a, this._numDragging);
      }
      this._lastAnimatedNumVal = i;
    } else
      this._lastAnimatedNumVal = null, this._pendingNumAnimDir = null;
  }
  _animateHeroNumber(t, e, i) {
    if (typeof window < "u" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
      return;
    const s = t === "counter" ? ".counter-hero-value" : ".num-hero-value", r = this.renderRoot.querySelector(s);
    if (!r || typeof r.animate != "function") return;
    const a = e === "reset" ? [
      { transform: "scale(0.84)", opacity: 0.45 },
      { transform: "scale(1.05)", opacity: 1, offset: 0.65 },
      { transform: "scale(1)", opacity: 1 }
    ] : i ? [
      { transform: `translateY(${e === "up" ? 5 : -5}px) scale(0.97)`, opacity: 0.78 },
      { transform: "translateY(0) scale(1)", opacity: 1 }
    ] : [
      { transform: `translateY(${e === "up" ? 14 : -14}px) scale(0.92)`, opacity: 0.35 },
      { transform: "translateY(0) scale(1)", opacity: 1 }
    ];
    r.animate(a, {
      duration: i ? 160 : e === "reset" ? 320 : 280,
      easing: "cubic-bezier(0.05, 0.7, 0.1, 1.0)"
    });
  }
  /* =========================================================================
     MAIN RENDER
     ========================================================================= */
  render() {
    if (!this._config) return g;
    const t = this._entity, e = gt(this.hass, t, this._config.name, this._config.entity), i = this._isActive, s = i ? this._config.icon_active?.trim() || void 0 : this._config.icon_inactive?.trim() || this._config.icon_active?.trim() || void 0, r = this._resolvedPopupType, a = this._config.tap_action === "navigate" || this._config.tap_action === "more-info" || this._config.tap_action !== "toggle" && this._config.tap_action !== "none" && r !== "none", o = `style-${this._config.card_style ?? "default"}`, n = this._popupOpen ? qe(this._statusEntity?.last_changed) : null, l = this._config.features ?? [], d = l.length > 0, c = this._config.features_position ?? "bottom", h = !!this._config.hide_state, u = h ? null : Ce(this.hass, t, this._config.state_content, this._stateLabel), m = h ? "" : u ?? this._stateLabel, f = this._entityPictureUrl, v = !!f, _ = this.hass?.themes?.darkMode !== !1, y = v && this._artPalette ? `--art-bg: ${_ ? this._artPalette.containerDark : this._artPalette.containerLight}; --art-fg: ${_ ? this._artPalette.onContainerDark : this._artPalette.onContainerLight};` : "";
    return p`
      ${this.popupOnly ? g : p`
            <ha-card
              class="status-tile ${o} ${i ? "is-active" : "is-inactive"} ${this._pressed ? "is-pressed" : ""} ${this._isUnavailable ? "is-unavailable" : ""} ${d ? `has-features features-${c}` : ""} ${v ? "has-entity-picture" : ""}"
              style=${y}
              role="button"
              tabindex="0"
              aria-label="${e}${m ? `, ${m}` : ""}"
              @pointerdown=${this._onTilePointerDown}
              @pointerup=${this._onTilePointerUp}
              @pointerleave=${this._onTilePointerCancel}
              @pointercancel=${this._onTilePointerCancel}
              @click=${this._onTileClick}
              @contextmenu=${(x) => {
      x.preventDefault(), this._handleHoldAction();
    }}
              @keydown=${(x) => {
      (x.key === "Enter" || x.key === " ") && (x.preventDefault(), this._onTileClick());
    }}
            >
              ${v ? p`
                    <div class="entity-picture-backdrop" aria-hidden="true">
                      <img class="entity-picture-img" src=${f} alt="" loading="lazy" />
                    </div>
                  ` : g}
              <div class="state-layer" aria-hidden="true"></div>
              <div class="tile-inner">
                ${v ? g : p`<span class="tile-icon">${this._renderEntityIcon(s)}</span>`}
                <div class="tile-meta">
                  <span class="tile-title">${e}</span>
                  ${m ? p`<span class="tile-subtitle">${m}</span>` : g}
                </div>
                ${this._isUnavailable ? p`
                      <span class="offline-badge" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path
                            fill="currentColor"
                            d="M4.47 21h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18c-.77 1.33.19 3 1.73 3ZM12 14a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1Zm1 4h-2v-2h2v2Z"
                          />
                        </svg>
                      </span>
                    ` : a ? p`
                        <span class="tile-chevron" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path
                              fill="currentColor"
                              d="M9.29 6.71a1 1 0 0 0 0 1.41L13.17 12l-3.88 3.88a1 1 0 1 0 1.41 1.41l4.59-4.59a1 1 0 0 0 0-1.41L10.7 6.7a1 1 0 0 0-1.41.01Z"
                            />
                          </svg>
                        </span>
                      ` : g}
              </div>
              ${d ? p`
                    <div
                      class="features-wrap"
                      @click=${kt}
                      @pointerdown=${kt}
                      @pointerup=${kt}
                      @contextmenu=${kt}
                    >
                      <hui-card-features
                        .hass=${this.hass}
                        .context=${{ entity_id: this._config.entity }}
                        .stateObj=${this._entity}
                        .features=${l}
                        .position=${c}
                      ></hui-card-features>
                    </div>
                  ` : g}
            </ha-card>
          `}

      <dialog
        class="status-dialog"
        @click=${(x) => {
      x.target === this._dialogEl && this.closePopup();
    }}
        @cancel=${(x) => {
      x.preventDefault(), this._activeSheet ? this._closeActiveSheet() : this._remoteSelectorSheet ? this._closeRemoteSelectorSheet() : this.closePopup();
    }}
        @touchmove=${(x) => Bt(x, this._dialogEl)}
      >
        ${this._popupOpen ? (() => {
      const x = r === "power_strip", w = r === "container", $ = r === "sensor" || r === "custom" ? this._toggleablePowerEntity : void 0, M = x ? this._getPowerStripEntities() : [], S = !w && !!$ || x && M.length > 0, T = x ? M.some((I) => I.state === "on") : $?.state === "on", E = p`
                <button
                  type="button"
                  class="icon-btn"
                  @click=${() => this.closePopup()}
                  aria-label="Close"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"
                    />
                  </svg>
                </button>
              `;
      return p`
                <div class="dialog-surface">
                  <header class="dialog-header ${w ? "is-container-header" : ""}">
                    ${E}
                    ${w ? g : p`
                          <div class="dialog-title-wrap">
                            <span class="dialog-title">${e}</span>
                            ${n ? p`<span class="dialog-last-changed">${n}</span>` : g}
                          </div>
                          ${S ? p`
                                <button
                                  type="button"
                                  class="m3-header-switch ${T ? "is-on" : ""}"
                                  role="switch"
                                  aria-checked=${String(T)}
                                  aria-label=${T ? "Spegni" : "Accendi"}
                                  @click=${() => x ? this._togglePowerStripAll(!T) : $ && this._togglePowerEntity($)}
                                >
                                  <span class="m3-header-switch-thumb" aria-hidden="true"></span>
                                </button>
                              ` : r === "climate" || r === "media" ? p`
                                  <button
                                    type="button"
                                    class="icon-btn"
                                    aria-label=${P(this.hass, "history")}
                                    title=${P(this.hass, "history_tooltip")}
                                    @click=${() => this._openMoreInfo(
        r === "media" && this._mediaEntity ? this._mediaEntity.entity_id : this._config.entity,
        "history"
      )}
                                  >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                      <path
                                        fill="currentColor"
                                        d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18Zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12Z"
                                      />
                                    </svg>
                                  </button>
                                ` : g}
                        `}
                  </header>

                  ${r === "power_strip" ? this._renderPowerStripPopup() : r === "container" ? this._renderContainerPopup(s) : r === "counter" ? this._renderCounterPopup() : r === "input_number" ? this._renderInputNumberPopup() : r === "selector" ? this._renderSelectorPopup() : r === "sensor" || r === "custom" ? this._renderSensorPopup(s) : r === "climate" ? this._renderClimatePopup() : r === "remote" ? this._renderRemotePopup() : this._renderMediaPopup()}
                </div>

                <!-- Sub-popup overlays as direct siblings of .dialog-surface (independent viewport height) -->
                ${this._renderClimateSheetOverlay()}
                ${this._renderRemoteSheetOverlay()}
              `;
    })() : g}
      </dialog>

      ${r === "media" && this._mediaEntity ? p`
            <m3e-media-popup
              .hass=${this.hass}
              .entityId=${this._mediaEntity.entity_id}
            ></m3e-media-popup>
          ` : g}
    `;
  }
};
V.styles = [
  K,
  Ar,
  B`

      .embedded-media-player {
        display: block;
        width: 100%;
        height: auto;
        margin-bottom: 14px;
      }

      /* Native HA Card Features Sub-Row */
      .status-tile.has-features.features-bottom {
        display: flex;
        flex-direction: column;
      }

      .status-tile.has-features.features-bottom .tile-inner {
        height: auto;
        min-height: 68px;
      }

      .status-tile.has-features.features-inline {
        display: flex;
        align-items: center;
      }

      .status-tile.has-features.features-inline .tile-inner {
        flex: 1 1 50%;
        min-width: 0;
      }

      .features-wrap {
        position: relative;
        z-index: 2;
        --feature-border-radius: 18px;
        --feature-color: var(--md-sys-color-primary, #4c5c92);
      }

      .status-tile.features-bottom .features-wrap {
        padding: 0 12px 12px;
      }

      .status-tile.features-inline .features-wrap {
        flex: 1 1 50%;
        min-width: 0;
        padding: 8px 12px 8px 0;
      }

      /* Left-side 1:1 radially dissolving Entity Picture with M3E artwork-derived tonal surface */
      ha-card.status-tile.has-entity-picture,
      ha-card.status-tile.has-entity-picture.is-active,
      ha-card.status-tile.has-entity-picture.is-inactive {
        background: var(
          --art-bg,
          var(--md-sys-color-primary-container, var(--ha-card-background, #24252d))
        );
        color: var(--art-fg, var(--md-sys-color-on-primary-container, #e3e2e6));
      }

      ha-card.status-tile.has-entity-picture .tile-title {
        color: var(--art-fg, var(--md-sys-color-on-primary-container, #e3e2e6));
        text-shadow: 0 1px 10px
          color-mix(
            in srgb,
            var(--art-bg, var(--md-sys-color-primary-container, #24252d)) 72%,
            transparent
          );
      }

      ha-card.status-tile.has-entity-picture .tile-subtitle,
      ha-card.status-tile.has-entity-picture .tile-chevron {
        color: color-mix(
          in srgb,
          var(--art-fg, var(--md-sys-color-on-primary-container, #e3e2e6)) 88%,
          transparent
        );
        text-shadow: 0 1px 8px
          color-mix(
            in srgb,
            var(--art-bg, var(--md-sys-color-primary-container, #24252d)) 68%,
            transparent
          );
      }

      ha-card.status-tile.has-entity-picture .tile-inner {
        padding-inline-start: 16px;
      }

      .entity-picture-backdrop {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        height: 100%;
        width: 164px;
        max-width: 72%;
        pointer-events: none;
        overflow: hidden;
        z-index: 0;
        -webkit-mask-image: linear-gradient(
          to right,
          rgba(0, 0, 0, 1) 0%,
          rgba(0, 0, 0, 0.94) 28%,
          rgba(0, 0, 0, 0.74) 48%,
          rgba(0, 0, 0, 0.44) 66%,
          rgba(0, 0, 0, 0.18) 82%,
          rgba(0, 0, 0, 0.05) 92%,
          rgba(0, 0, 0, 0) 100%
        );
        mask-image: linear-gradient(
          to right,
          rgba(0, 0, 0, 1) 0%,
          rgba(0, 0, 0, 0.94) 28%,
          rgba(0, 0, 0, 0.74) 48%,
          rgba(0, 0, 0, 0.44) 66%,
          rgba(0, 0, 0, 0.18) 82%,
          rgba(0, 0, 0, 0.05) 92%,
          rgba(0, 0, 0, 0) 100%
        );
      }

      .entity-picture-backdrop::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to right,
          color-mix(
            in srgb,
            var(--art-bg, var(--md-sys-color-primary-container, #24252d)) 46%,
            transparent
          ) 0%,
          color-mix(
            in srgb,
            var(--art-bg, var(--md-sys-color-primary-container, #24252d)) 30%,
            transparent
          ) 58%,
          transparent 100%
        );
        pointer-events: none;
      }

      .status-tile.has-features.features-bottom .entity-picture-backdrop {
        height: 106px;
        bottom: auto;
        -webkit-mask-image:
          linear-gradient(
            to right,
            rgba(0, 0, 0, 1) 0%,
            rgba(0, 0, 0, 0.94) 28%,
            rgba(0, 0, 0, 0.74) 48%,
            rgba(0, 0, 0, 0.44) 66%,
            rgba(0, 0, 0, 0.18) 82%,
            rgba(0, 0, 0, 0.05) 92%,
            rgba(0, 0, 0, 0) 100%
          ),
          linear-gradient(
            to bottom,
            rgba(0, 0, 0, 1) 0%,
            rgba(0, 0, 0, 0.94) 36%,
            rgba(0, 0, 0, 0.7) 56%,
            rgba(0, 0, 0, 0.36) 74%,
            rgba(0, 0, 0, 0.12) 88%,
            rgba(0, 0, 0, 0) 100%
          ),
          radial-gradient(
            ellipse 108% 108% at 0% 0%,
            rgba(0, 0, 0, 1) 0%,
            rgba(0, 0, 0, 0.96) 44%,
            rgba(0, 0, 0, 0.62) 68%,
            rgba(0, 0, 0, 0.22) 86%,
            rgba(0, 0, 0, 0) 100%
          );
        -webkit-mask-composite: source-in, source-in;
        mask-image:
          linear-gradient(
            to right,
            rgba(0, 0, 0, 1) 0%,
            rgba(0, 0, 0, 0.94) 28%,
            rgba(0, 0, 0, 0.74) 48%,
            rgba(0, 0, 0, 0.44) 66%,
            rgba(0, 0, 0, 0.18) 82%,
            rgba(0, 0, 0, 0.05) 92%,
            rgba(0, 0, 0, 0) 100%
          ),
          linear-gradient(
            to bottom,
            rgba(0, 0, 0, 1) 0%,
            rgba(0, 0, 0, 0.94) 36%,
            rgba(0, 0, 0, 0.7) 56%,
            rgba(0, 0, 0, 0.36) 74%,
            rgba(0, 0, 0, 0.12) 88%,
            rgba(0, 0, 0, 0) 100%
          ),
          radial-gradient(
            ellipse 108% 108% at 0% 0%,
            rgba(0, 0, 0, 1) 0%,
            rgba(0, 0, 0, 0.96) 44%,
            rgba(0, 0, 0, 0.62) 68%,
            rgba(0, 0, 0, 0.22) 86%,
            rgba(0, 0, 0, 0) 100%
          );
        mask-composite: intersect;
      }

      .entity-picture-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        display: block;
      }

      /* =====================================================================
         1. COMPACT DASHBOARD TILE (Shape Coding: Pill = Active, 28px = Off)
         ===================================================================== */
      .status-tile {
        height: 100%;
        min-height: 84px;
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        outline: none;
        transition:
          border-radius var(--m3e-spring-bouncy),
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          border-color var(--m3e-spring-effects-default);
      }

      /* Uniform 28px form factor matching m3e-light-card (tonal primary fill indicates active) */
      .status-tile.is-active {
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .status-tile.is-pressed {
        transform: scale(0.965);
      }

      .status-tile:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 2px;
      }

      .state-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: currentColor;
        opacity: 0;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .status-tile:hover .state-layer {
        opacity: 0.06;
      }

      .status-tile.is-pressed .state-layer {
        opacity: 0.11;
      }

      .tile-inner {
        position: relative;
        z-index: 1;
        height: 100%;
        min-height: 84px;
        padding: 12px 12px 12px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .tile-icon {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        transition: color var(--m3e-spring-effects-default);
      }

      .status-tile.is-active .tile-icon {
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .tile-icon ha-icon,
      .tile-icon svg {
        width: 24px;
        height: 24px;
        --mdc-icon-size: 24px;
      }

      .tile-meta {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .tile-title {
        font-size: 14.5px;
        font-weight: 600;
        line-height: 18px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        word-break: break-word;
      }

      .tile-subtitle {
        font-size: 13px;
        font-weight: 500;
        line-height: 17px;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .status-tile.is-active .tile-title,
      .status-tile.is-active .tile-subtitle,
      .status-tile.is-active .tile-chevron {
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .tile-chevron {
        flex: 0 0 auto;
        width: 18px;
        height: 18px;
        margin-inline-start: -8px;
        display: grid;
        place-items: center;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        opacity: 0.78;
      }

      .tile-chevron svg {
        width: 18px;
        height: 18px;
      }

      /* =====================================================================
         2. MODULAR EXPANDED POPUP SHELL
         ===================================================================== */
      dialog.status-dialog {
        margin: auto;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        overflow: visible;
        max-width: min(440px, calc(100vw - 24px));
        max-height: calc(100dvh - 24px);
        width: 100%;
        overscroll-behavior: contain;
        touch-action: none;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      dialog.status-dialog::backdrop {
        background: color-mix(in srgb, var(--md-sys-color-scrim, #000000) 58%, transparent);
      }

      .dialog-surface {
        position: relative;
        isolation: isolate;
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior: contain;
        touch-action: pan-y;
        max-height: calc(100dvh - 24px);
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        background: var(--md-sys-color-surface, #131316);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        border-radius: 32px;
        clip-path: inset(0 round 32px);
        padding: 20px 20px 24px;
        display: flex;
        flex-direction: column;
        gap: 18px;
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.36);
      }

      @media (max-width: 600px) {
        dialog.status-dialog {
          position: fixed;
          inset: auto 0 0 0;
          margin: auto 0 0 0;
          max-width: 100vw;
          max-height: 100dvh;
          border-radius: 0;
          overflow: visible;
        }

        .dialog-surface {
          border-radius: 28px 28px 0 0;
          clip-path: inset(0 round 28px 28px 0 0);
          max-height: 100dvh;
          box-shadow: none;
          padding: 18px 16px calc(24px + env(safe-area-inset-bottom, 0px));
        }

        dialog.status-dialog.is-fullscreen-sheet .dialog-surface {
          border-radius: 0;
          clip-path: none;
          padding-top: calc(18px + env(safe-area-inset-top, 0px));
        }
      }

      .dialog-header {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .dialog-title-wrap {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 1px;
      }

      .dialog-title {
        font-size: 20px;
        font-weight: 500;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .dialog-last-changed {
        font-size: 12px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        opacity: 0.85;
      }

      .icon-btn {
        flex: 0 0 auto;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: var(--m3e-corner-full);
        display: grid;
        place-items: center;
        cursor: pointer;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font-size: 20px;
      }

      .icon-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .icon-btn svg {
        width: 22px;
        height: 22px;
      }

      /* Material 3 Expressive Header Toggle Switch (for outlet / light in sensor popup) */
      .m3-header-switch {
        position: relative;
        flex: 0 0 52px;
        width: 52px;
        height: 32px;
        padding: 0;
        border-radius: 9999px;
        border: 2px solid var(--md-sys-color-outline, #8e9099);
        background: var(--md-sys-color-surface-container-highest, #2f313a);
        cursor: pointer;
        display: flex;
        align-items: center;
        transition:
          background-color var(--m3e-spring-effects-fast),
          border-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .m3-header-switch.is-on {
        background: var(--md-sys-color-primary, #bac3ff);
        border-color: var(--md-sys-color-primary, #bac3ff);
      }

      .m3-header-switch:active {
        transform: scale(0.95);
      }

      .m3-header-switch-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--md-sys-color-outline, #8e9099);
        transform: translateX(6px);
        transition:
          transform var(--m3e-spring-bouncy),
          width var(--m3e-spring-spatial-fast),
          height var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-fast);
      }

      .m3-header-switch.is-on .m3-header-switch-thumb {
        width: 24px;
        height: 24px;
        background: var(--md-sys-color-on-primary, #1f2a56);
        transform: translateX(22px);
      }

      .modular-stack {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .mini-svg {
        width: 20px;
        height: 20px;
        flex: 0 0 auto;
      }

      .mini-ha-icon {
        --mdc-icon-size: 20px;
        width: 20px;
        height: 20px;
        line-height: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
      }

      /* =====================================================================
         VARIANT 1: SENSOR HERO + TELEMETRY PILL
         ===================================================================== */
      .sensor-hero {
        display: flex;
        justify-content: center;
        padding: 12px 0;
      }

      .sensor-ring {
        width: clamp(190px, 52vw, 236px);
        height: clamp(190px, 52vw, 236px);
        border-radius: 50%;
        border: 22px solid var(--md-sys-color-surface-container-high, #24252d);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        transition: border-color var(--m3e-spring-effects-default);
      }

      .sensor-ring.is-active {
        border-color: var(--md-sys-color-primary-container, #364067);
      }

      .sensor-ring-icon {
        width: 28px;
        height: 28px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      .sensor-ring-icon svg,
      .sensor-ring-icon ha-icon {
        width: 28px;
        height: 28px;
      }

      .sensor-ring-state {
        font-size: 22px;
        font-weight: 500;
      }

      .sensor-ring-sub {
        font-size: 13px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .info-pill {
        width: 100%;
        border: 0;
        font: inherit;
        text-align: left;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 18px 20px;
        border-radius: 24px;
        background: var(--md-sys-color-surface-container-high, #24252d);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font-size: 15px;
        transition:
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .info-pill.is-clickable {
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }

      .info-pill.is-clickable:hover {
        background: var(--md-sys-color-surface-container-highest, #2f313a);
      }

      .info-pill.is-clickable:active {
        transform: scale(0.98);
      }

      .info-pill-left {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        line-height: 20px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      .info-pill-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .info-pill-right {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      .info-pill-val {
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      .info-pill-chevron {
        width: 18px;
        height: 18px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        opacity: 0.7;
        flex-shrink: 0;
      }

      /* =====================================================================
         VARIANT 2: CLIMATE DIAL + RADIAL THUMB MORPH + MODE SHEET
         ===================================================================== */
      .climate-hero {
        display: flex;
        justify-content: center;
        --climate-accent: var(--md-sys-color-primary, #bac3ff);
      }

      .climate-hero.mode-heat {
        --climate-accent: #f3b59b;
      }

      .climate-hero.mode-cool {
        --climate-accent: #9ecaff;
      }

      .dial-container {
        position: relative;
        width: clamp(216px, 60vw, 264px);
        height: clamp(216px, 60vw, 264px);
        touch-action: none;
        user-select: none;
        cursor: grab;
      }

      .dial-container:active {
        cursor: grabbing;
      }

      .dial-svg {
        width: 100%;
        height: 100%;
      }

      .dial-bg-circle {
        fill: var(--md-sys-color-surface-container-high, #2b2b30);
      }

      .dial-arc-track {
        fill: none;
        stroke: var(--md-sys-color-outline-variant, #4a4a52);
        stroke-width: 8;
        stroke-linecap: round;
        transition: stroke-width var(--m3e-spring-spatial-fast);
      }

      .climate-hero.is-dragging .dial-arc-track {
        stroke-width: 18;
      }

      .dial-ambient-dot {
        fill: var(--md-sys-color-on-surface, #e3e2e6);
        opacity: 0.75;
      }

      .dial-ambient-label {
        fill: var(--md-sys-color-on-surface, #e3e2e6);
        font-size: 13px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }

      .dial-thumb-pill {
        fill: var(--climate-accent);
        transition:
          x var(--m3e-spring-spatial-fast),
          y var(--m3e-spring-spatial-fast),
          width var(--m3e-spring-spatial-fast),
          height var(--m3e-spring-spatial-fast);
      }

      .dial-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }

      .dial-readout-off {
        font-size: 46px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .dial-readout-num {
        font-size: 58px;
        font-weight: 500;
        line-height: 1;
        font-variant-numeric: tabular-nums;
      }

      .dial-readout-num sup {
        font-size: 28px;
        vertical-align: super;
        margin-left: 2px;
      }

      .dial-steppers {
        position: absolute;
        bottom: 24px;
        display: flex;
        gap: 36px;
        pointer-events: auto;
      }

      .dial-step-btn {
        width: 36px;
        height: 36px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font-size: 24px;
        line-height: 1;
        cursor: pointer;
        display: grid;
        place-items: center;
      }

      .dial-step-btn:hover {
        background: color-mix(in srgb, currentColor 10%, transparent);
      }

      .mode-pill {
        width: 100%;
        border: 0;
        padding: 16px 20px;
        border-radius: var(--m3e-corner-full);
        display: flex;
        align-items: center;
        gap: 14px;
        text-align: left;
        cursor: pointer;
        font: inherit;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        transition:
          background-color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .mode-pill:active {
        transform: scale(0.98);
      }

      .mode-pill.mode-heat {
        background: #5e3d2e;
        color: #ffdbcc;
      }

      .mode-pill.mode-cool {
        background: #2f455c;
        color: #d2e4ff;
      }

      .mode-pill-icon svg {
        width: 22px;
        height: 22px;
        display: block;
      }

      .mode-pill-text {
        display: flex;
        flex-direction: column;
      }

      .mode-pill-title {
        font-size: 14px;
        font-weight: 600;
      }

      .mode-pill-val {
        font-size: 13px;
        opacity: 0.85;
      }

      .climate-grid-2 {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .mode-pill.compact-trait {
        border-radius: 20px;
      }

      .trait-card {
        width: 100%;
        border: 0;
        padding: 16px 18px;
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        text-align: left;
        cursor: pointer;
        font: inherit;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        transition:
          background-color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .trait-card:active {
        transform: scale(0.98);
      }

      .trait-left {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .trait-chevron {
        display: grid;
        place-items: center;
        opacity: 0.78;
      }

      .m3-chevron {
        width: 22px;
        height: 22px;
        display: block;
      }

      .telemetry-card {
        background: var(--md-sys-color-surface-container-high, #22232a);
        border-radius: 24px;
        padding: 14px 20px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .telemetry-row {
        display: flex;
        justify-content: space-between;
        font-size: 14px;
        font-variant-numeric: tabular-nums;
      }

      /* Inline Mode Selector Bottom Sheet */
      .mode-sheet-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.48);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        z-index: 40;
        animation: m3e-fade-in 180ms cubic-bezier(0.2, 0, 0, 1);
      }

      .mode-sheet-backdrop.is-closing {
        pointer-events: none;
        animation: m3e-fade-out 280ms cubic-bezier(0.2, 0, 0, 1) forwards;
      }

      .mode-sheet {
        width: 100%;
        max-width: 440px;
        max-height: 85dvh;
        isolation: isolate;
        background: var(--md-sys-color-surface-container, #1e1f26);
        border-radius: 28px 28px 0 0;
        clip-path: inset(0 round 28px 28px 0 0);
        padding: 14px 18px calc(22px + env(safe-area-inset-bottom, 0px));
        display: flex;
        flex-direction: column;
        overflow: hidden;
        touch-action: pan-y;
        animation: m3e-sheet-up 260ms cubic-bezier(0.05, 0.7, 0.1, 1);
      }

      .mode-sheet.is-closing {
        animation: m3e-sheet-down 320ms cubic-bezier(0.2, 0, 0, 1) forwards;
      }

      @media (max-width: 600px) {
        .mode-sheet {
          max-width: 100%;
        }
      }

      .mode-sheet m3e-option-selector {
        min-height: 0;
        max-height: 100%;
        flex: 1 1 auto;
      }

      @keyframes m3e-fade-out {
        from {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }

      @keyframes m3e-sheet-down {
        from {
          transform: translate3d(0, 0, 0);
          opacity: 1;
        }
        to {
          transform: translate3d(0, 100%, 0);
          opacity: 0;
        }
      }

      .mode-sheet-header {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 18px;
        font-weight: 500;
      }

      .mode-sheet-list {
        flex: 1 1 auto;
        overflow-y: auto;
        overscroll-behavior: contain;
        max-height: 52vh;
        padding-bottom: 6px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .mode-option {
        width: 100%;
        border: 0;
        padding: 16px 20px;
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        transition: border-radius var(--m3e-spring-spatial-fast);
      }

      .mode-option.selected {
        border-radius: var(--m3e-corner-full);
      }

      .mode-option.selected.mode-heat {
        background: #5e3d2e;
        color: #ffdbcc;
      }

      .mode-option.selected.mode-cool {
        background: #2f455c;
        color: #d2e4ff;
      }

      .mode-option.selected.mode-off {
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      /* =====================================================================
         VARIANT 3: REMOTE / TV (Touchpad + Essentials + Vertical Rocker + Split Pills)
         ===================================================================== */
      .remote-touchpad {
        position: relative;
        flex: 0 0 auto;
        width: 100%;
        height: 216px;
        min-height: 216px;
        border-radius: 28px;
        background: var(--md-sys-color-surface-container-high, #282930);
        display: grid;
        place-items: center;
        touch-action: none;
        user-select: none;
        cursor: grab;
        overflow: hidden;
        transition: background-color var(--m3e-spring-effects-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .remote-touchpad.is-dragging {
        cursor: grabbing;
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #e3e2e6) 5%,
          var(--md-sys-color-surface-container-high, #282930)
        );
      }

      .touchpad-dot {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--md-sys-color-on-surface, #e3e2e6);
        pointer-events: none;
        will-change: transform;
        transition:
          transform var(--m3e-spring-bouncy),
          width var(--m3e-spring-spatial-fast),
          height var(--m3e-spring-spatial-fast);
      }

      .touchpad-dot.is-dragging {
        transition:
          width var(--m3e-spring-spatial-fast),
          height var(--m3e-spring-spatial-fast);
      }

      .touchpad-dot.is-pulsing {
        width: 32px;
        height: 32px;
      }

      .remote-essential-row {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 2px 12px;
      }

      .essential-btn {
        width: 56px;
        height: 56px;
        border: 0;
        padding: 0;
        border-radius: 50%;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .essential-btn.is-home {
        width: 68px;
        height: 68px;
      }

      .essential-btn.is-assist {
        background: var(--md-sys-color-on-surface, #e3e2e6);
        color: var(--md-sys-color-surface, #141418);
      }

      .essential-btn:hover {
        filter: brightness(1.06);
      }

      .essential-btn:active {
        transform: scale(0.92);
        border-radius: 18px;
      }

      .essential-btn svg {
        width: 24px;
        height: 24px;
      }

      .essential-btn.is-home svg {
        width: 26px;
        height: 26px;
      }

      .remote-hero {
        display: flex;
        justify-content: center;
        padding: 4px 0;
      }

      .rocker-pill {
        width: 124px;
        height: 176px;
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-surface-container-high, #282930);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .rocker-half {
        flex: 1;
        border: 0;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        cursor: pointer;
      }

      .rocker-half:hover {
        background: color-mix(in srgb, currentColor 7%, transparent);
      }

      .rocker-half svg {
        width: 24px;
        height: 24px;
      }

      .rocker-divider {
        height: 1px;
        background: var(--md-sys-color-outline-variant, #44464f);
      }

      .split-pill {
        position: relative;
        height: 56px;
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-surface-container-high, #282930);
        display: flex;
        overflow: hidden;
      }

      .split-pill.has-state {
        padding: 4px;
      }

      .split-indicator {
        position: absolute;
        top: 4px;
        bottom: 4px;
        left: 4px;
        width: calc(50% - 4px);
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-primary-container, #364067);
        transition: transform var(--m3e-spring-spatial-fast);
        pointer-events: none;
        z-index: 0;
      }

      .split-indicator.is-right {
        transform: translateX(100%);
      }

      .split-half {
        position: relative;
        z-index: 1;
        flex: 1;
        border: 0;
        border-radius: var(--m3e-corner-full);
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        font-size: 14.5px;
        font-weight: 500;
        cursor: pointer;
        transition:
          color var(--m3e-spring-effects-fast),
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .split-half.is-selected {
        color: var(--md-sys-color-on-primary-container, #dce2ff);
        font-weight: 600;
      }

      .split-half:hover:not(.is-selected) {
        background: color-mix(in srgb, currentColor 7%, transparent);
      }

      .split-half:active {
        transform: scale(0.96);
      }

      .split-vdivider {
        width: 1px;
        margin: 12px 0;
        background: var(--md-sys-color-outline-variant, #44464f);
      }

      .transport-row {
        display: flex;
        align-items: center;
        justify-content: space-evenly;
        gap: 10px;
        padding: 6px 0;
      }

      .transport-icon,
      .transport-circle {
        border: 0;
        padding: 0;
        cursor: pointer;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: grid;
        place-items: center;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
        -webkit-tap-highlight-color: transparent;
      }

      .transport-icon {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: transparent;
      }

      .transport-icon:hover {
        background: color-mix(in srgb, currentColor 10%, transparent);
      }

      .transport-icon.is-prev:active {
        transform: translateX(-3px) scale(0.92);
      }

      .transport-icon.is-next:active {
        transform: translateX(3px) scale(0.92);
      }

      .transport-icon svg {
        width: 24px;
        height: 24px;
      }

      .transport-circle {
        width: 58px;
        height: 58px;
        border-radius: 50%;
        background: var(--md-sys-color-surface-container-high, #282930);
      }

      .transport-circle.is-active {
        border-radius: 18px;
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .transport-circle:active {
        transform: scale(0.91);
      }

      .transport-circle svg {
        width: 26px;
        height: 26px;
      }

      .channel-pill {
        height: 56px;
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-surface-container-high, #282930);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 12px;
      }

      .channel-btn {
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font-size: 20px;
        cursor: pointer;
      }

      .channel-label {
        font-size: 14px;
        font-weight: 600;
        letter-spacing: 0.04em;
      }

      /* =====================================================================
         VARIANT 4: MEDIA / SPEAKER (Media Card + Shape-Coded Volume & Actions)
         ===================================================================== */
      /* Full Pill Volume Slider */
      .volume-pill {
        position: relative;
        height: 64px;
        border-radius: var(--m3e-corner-full);
        overflow: hidden;
        cursor: ew-resize;
        user-select: none;
        touch-action: pan-y;
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary-container, #364067) 48%,
          var(--md-sys-color-surface-container-high, #24252d)
        );
      }

      .volume-pill-fill {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        width: var(--vol-pct, 40%);
        background: var(--md-sys-color-primary-container, #364067);
        transition: width var(--m3e-spring-spatial-default);
      }

      .volume-pill.is-dragging .volume-pill-fill {
        transition: none;
      }

      .volume-pill-content {
        position: relative;
        z-index: 1;
        height: 100%;
        padding: 0 22px;
        display: flex;
        align-items: center;
        gap: 14px;
        font-size: 15px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-primary-container, #dce2ff);
        pointer-events: none;
      }

      /* Full Pill Active Primary Action */
      .primary-action-pill {
        height: 60px;
        border: 0;
        border-radius: var(--m3e-corner-full);
        padding: 0 22px;
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
      }

      /* 20px Rounded Rectangle Neutral Secondary Action */
      .secondary-action-card {
        height: 60px;
        border: 0;
        border-radius: 20px;
        padding: 0 20px;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      }

      /* =====================================================================
         SELECTOR POPUP (M3 Expressive Radio Option List)
         ===================================================================== */
      .selector-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        max-height: 58dvh;
        overflow-y: auto;
        padding: 2px 0;
      }

      .selector-row {
        width: 100%;
        min-height: 70px;
        padding: 15px 22px;
        border: 0;
        border-radius: 22px;
        background: var(--md-sys-color-surface-container-high, #ededf0);
        color: var(--md-sys-color-on-surface, #1b1b1f);
        font: inherit;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 18px;
        text-align: left;
        transition:
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .selector-row.is-selected {
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-primary-container, #dfe2ed);
        color: var(--md-sys-color-on-primary-container, #2b3248);
      }

      .selector-row:active {
        transform: scale(0.98);
      }

      .selector-row-icon {
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
      }

      .selector-row-icon svg {
        width: 24px;
        height: 24px;
      }

      .selector-row-label {
        flex: 1 1 auto;
        font-size: 16px;
        font-weight: 500;
      }

      .selector-row.is-selected .selector-row-label {
        font-weight: 600;
      }

      .m3-radio {
        flex: 0 0 22px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        border: 2px solid var(--md-sys-color-on-surface-variant, #44464f);
        display: grid;
        place-items: center;
        transition: border-color var(--m3e-spring-effects-fast);
      }

      .m3-radio.checked {
        border-color: var(--md-sys-color-on-primary-container, #2b3248);
      }

      .m3-radio-dot {
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: var(--md-sys-color-on-primary-container, #2b3248);
        transform: scale(0);
        transition: transform var(--m3e-spring-spatial-fast);
      }

      .m3-radio.checked .m3-radio-dot {
        transform: scale(1);
      }

      .selector-empty {
        padding: 20px 16px;
        border-radius: 20px;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        font-size: 14px;
        line-height: 1.45;
        text-align: center;
      }

      /* =====================================================================
         POWER STRIP POPUP (2-Column M3 Expressive Toggle Grid)
         ===================================================================== */
      .power-strip-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .ps-tile {
        min-height: 76px;
        padding: 14px 16px;
        border: 0;
        border-radius: 22px;
        background: var(--md-sys-color-surface-container-high, #24252d);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        text-align: left;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        -webkit-tap-highlight-color: transparent;
        transition:
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .ps-tile.is-on {
        border-radius: 28px;
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .ps-tile:active:not(:disabled) {
        transform: scale(0.96);
      }

      .ps-tile.is-unavailable {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .ps-tile-icon {
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
      }

      .ps-tile-icon svg {
        width: 24px;
        height: 24px;
      }

      .ps-tile-meta {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .ps-tile-title {
        font-size: 14.5px;
        font-weight: 600;
        line-height: 19px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .ps-tile-sub {
        font-size: 12.5px;
        font-weight: 500;
        line-height: 16px;
        opacity: 0.78;
      }

      /* =====================================================================
         PORTAINER / DOCKER CONTAINER POPUP (Material 3 Expressive)
         ===================================================================== */
      .dialog-header.is-container-header {
        padding-bottom: 0;
        margin-bottom: -4px;
        min-height: 40px;
      }

      .container-popup {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 22px;
        padding-bottom: 4px;
      }

      /* --- 1. Find My Device Radar Hero (Cookie-12 Scalloped Rings) --- */
      .c-hero {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 14px;
      }

      .c-radar-stage {
        position: relative;
        width: 136px;
        height: 136px;
        border: 0;
        padding: 0;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition: transform var(--m3e-spring-spatial-fast);
      }

      .c-radar-stage:active {
        transform: scale(0.96);
      }

      .c-radar-outer-svg,
      .c-radar-wave-svg {
        position: absolute;
        inset: 0;
        width: 136px;
        height: 136px;
        pointer-events: none;
        transform-origin: center center;
      }

      .c-radar-outer-path {
        stroke: var(--md-sys-color-outline-variant, #44474f);
        transition: stroke 0.4s cubic-bezier(0.2, 0, 0, 1);
      }

      .c-radar-stage.is-running .c-radar-outer-path {
        stroke: color-mix(in srgb, var(--md-sys-color-primary, #b1c5ff) 28%, transparent);
      }

      .c-radar-stage.is-error .c-radar-outer-path {
        stroke: color-mix(in srgb, var(--md-sys-color-error, #ffb4ab) 38%, transparent);
      }

      .c-radar-wave-svg {
        opacity: 0;
      }

      .c-radar-wave-path {
        stroke: color-mix(in srgb, var(--md-sys-color-primary, #b1c5ff) 42%, transparent);
      }

      .c-radar-stage.is-running .c-radar-wave-svg {
        animation: m3e-cookie-pulse 3.2s cubic-bezier(0.2, 0, 0, 1) infinite;
      }

      .c-radar-core-wrap {
        position: relative;
        width: 68px;
        height: 68px;
        display: flex;
        align-items: center;
        justify-content: center;
        transform-origin: center center;
        transition: transform 0.4s cubic-bezier(0.2, 0, 0, 1);
      }

      .c-radar-stage.is-running .c-radar-core-wrap {
        transform: scale(1);
      }

      .c-radar-stage.is-stopped .c-radar-core-wrap,
      .c-radar-stage.is-paused .c-radar-core-wrap {
        transform: scale(0.65);
      }

      .c-radar-stage.is-error .c-radar-core-wrap {
        transform: scale(0.88);
      }

      .c-radar-core-svg {
        position: absolute;
        inset: 0;
        width: 68px;
        height: 68px;
        transform-origin: center center;
        animation: m3e-cookie-spin 18s linear infinite;
        animation-play-state: paused;
      }

      .c-radar-stage.is-running .c-radar-core-svg {
        animation-play-state: running;
      }

      .c-radar-core-path {
        fill: var(--md-sys-color-surface-container-highest, #34353e);
        transition: fill 0.4s cubic-bezier(0.2, 0, 0, 1);
      }

      .c-radar-stage.is-running .c-radar-core-path {
        fill: var(--md-sys-color-primary, #b1c5ff);
      }

      .c-radar-stage.is-error .c-radar-core-path {
        fill: var(--md-sys-color-error-container, #93000a);
      }

      .c-radar-icon {
        position: relative;
        z-index: 1;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        --mdc-icon-size: 30px;
        color: var(--md-sys-color-outline, #8e9099);
        transition: color 0.4s cubic-bezier(0.2, 0, 0, 1);
      }

      .c-radar-icon svg,
      .c-radar-icon ha-icon,
      .c-radar-icon ha-state-icon {
        width: 30px;
        height: 30px;
      }

      .c-radar-stage.is-running .c-radar-icon {
        color: var(--md-sys-color-on-primary, #00285d);
      }

      .c-radar-stage.is-error .c-radar-icon {
        color: var(--md-sys-color-on-error-container, #ffdad6);
      }

      .c-hero-text {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }

      .c-hero-title {
        margin: 0;
        font-size: 22px;
        line-height: 28px;
        font-weight: 500;
        letter-spacing: -0.01em;
        color: var(--md-sys-color-on-surface, #e3e2e9);
      }

      .c-hero-subtitle {
        margin: 0;
        font-size: 14px;
        line-height: 20px;
        font-weight: 400;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      @keyframes m3e-cookie-spin {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }

      @keyframes m3e-cookie-pulse {
        0% {
          transform: scale(0.5);
          opacity: 0;
        }
        25% {
          opacity: 0.55;
        }
        100% {
          transform: scale(1.04);
          opacity: 0;
        }
      }

      /* --- 2. Continuous 360° Load-Colored Telemetry Rings --- */
      .c-rings-row {
        display: flex;
        align-items: flex-start;
        justify-content: center;
        gap: 32px;
        flex-wrap: nowrap;
        padding: 4px 0 2px;
      }

      .c-ring-widget {
        border: 0;
        padding: 0;
        background: transparent;
        font: inherit;
        color: var(--md-sys-color-on-surface, #e3e2e9);
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        min-width: 96px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        --c-ring-color: var(--success-color, #4CAF50);
        transition: transform var(--m3e-spring-spatial-fast);
      }

      .c-ring-widget:active {
        transform: scale(0.95);
      }

      .c-ring-widget.is-normal {
        --c-ring-color: var(--success-color, #4CAF50);
      }

      .c-ring-widget.is-warn {
        --c-ring-color: var(--warning-color, #FF9800);
      }

      .c-ring-widget.is-error {
        --c-ring-color: var(--error-color, var(--md-sys-color-error, #F44336));
      }

      .c-ring-widget.is-muted {
        --c-ring-color: var(--md-sys-color-surface-container-highest, #34353e);
      }

      .c-semi-wrap {
        position: relative;
        width: 100px;
        height: 60px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
      }

      .c-semi-svg {
        position: absolute;
        inset: 0;
        width: 100px;
        height: 60px;
        overflow: visible;
      }

      .c-ring-track {
        stroke: var(--md-sys-color-surface-container-highest, #34353e);
      }

      .c-ring-arc {
        stroke: var(--c-ring-color);
        transition:
          stroke 0.35s ease,
          stroke-dashoffset 0.4s cubic-bezier(0.2, 0, 0, 1),
          opacity 0.2s ease;
      }

      .c-ring-arc.is-empty {
        opacity: 0;
      }

      .c-semi-icon {
        position: relative;
        width: 26px;
        height: 26px;
        margin-bottom: 6px;
        color: var(--md-sys-color-on-surface, #e3e2e9);
      }

      .c-ring-widget.is-error .c-duo-plate {
        fill: var(--md-sys-color-error-container, #93000a);
        stroke: var(--md-sys-color-error, #ffb4ab);
      }

      .c-ring-widget.is-error .c-duo-core {
        fill: var(--md-sys-color-error, #ffb4ab);
      }

      .c-ring-widget.is-muted .c-duo-plate {
        fill: var(--md-sys-color-surface-container-highest, #34353e);
        stroke: var(--md-sys-color-outline, #8e9099);
      }

      .c-ring-widget.is-muted .c-duo-core {
        fill: var(--md-sys-color-outline, #8e9099);
      }

      .c-ring-label {
        margin-top: 10px;
        font-size: 14px;
        font-weight: 600;
        line-height: 18px;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface, #e3e2e9);
      }

      .c-ring-sublabel {
        margin-top: 2px;
        font-size: 12px;
        font-weight: 400;
        line-height: 16px;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        white-space: nowrap;
      }

      /* --- 3. Pixel Buds 4 Compact Oval Action Buttons --- */
      .c-action-dock {
        display: flex;
        align-items: flex-start;
        justify-content: center;
        gap: 16px;
        flex-wrap: nowrap;
        padding: 2px 0;
      }

      .c-act-item {
        border: 0;
        padding: 0;
        background: transparent;
        font: inherit;
        color: var(--md-sys-color-on-surface, #e3e2e9);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        flex: 0 0 auto;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }

      .c-act-pill {
        width: 64px;
        height: 52px;
        border-radius: 26px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition:
          border-radius var(--m3e-spring-bouncy),
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .c-act-pill svg {
        width: 22px;
        height: 22px;
      }

      .c-act-pill.is-primary {
        background: var(--md-sys-color-primary-container, #2e4379);
        color: var(--md-sys-color-on-primary-container, #dae2ff);
      }

      .c-act-pill.is-secondary {
        background: var(--md-sys-color-secondary-container, #3e4659);
        color: var(--md-sys-color-on-secondary-container, #dce2f9);
      }

      .c-act-pill.is-tertiary {
        background: var(--md-sys-color-tertiary-container, #5a3d58);
        color: var(--md-sys-color-on-tertiary-container, #ffd7f7);
      }

      .c-act-pill.is-danger {
        background: var(--md-sys-color-error-container, #93000a);
        color: var(--md-sys-color-on-error-container, #ffdad6);
      }

      .c-act-item.is-armed .c-act-pill.is-tertiary {
        border-radius: 18px;
        background: var(--md-sys-color-tertiary, #e2bbdb);
        color: var(--md-sys-color-on-tertiary, #422741);
      }

      .c-act-item.is-armed .c-act-pill.is-danger {
        border-radius: 18px;
        background: var(--md-sys-color-error, #ffb4ab);
        color: var(--md-sys-color-on-error, #690005);
      }

      .c-act-item:active:not(:disabled) .c-act-pill,
      .c-act-item.is-busy .c-act-pill {
        border-radius: 16px;
        transform: scale(0.95);
      }

      .c-act-item:disabled {
        opacity: 0.38;
        cursor: not-allowed;
      }

      .c-act-label {
        font-size: 12px;
        font-weight: 500;
        line-height: 16px;
        color: var(--md-sys-color-on-surface, #e3e2e9);
        text-align: center;
        white-space: nowrap;
      }

      .c-act-item.is-armed .c-act-label {
        font-weight: 600;
        color: var(--md-sys-color-error, #ffb4ab);
      }

      .c-act-item.is-armed:has(.c-act-pill.is-tertiary) .c-act-label {
        color: var(--md-sys-color-tertiary, #e2bbdb);
      }

      @media (max-width: 360px) {
        .c-action-dock {
          gap: 10px;
        }
        .c-act-pill {
          width: 58px;
          height: 48px;
        }
      }

      /* --- 4. Assist Chip & Minimal Typographic Footer --- */
      .c-assist-wrap {
        display: flex;
        justify-content: center;
      }

      .c-assist-chip {
        height: 32px;
        padding: 0 12px;
        border-radius: 8px;
        background: transparent;
        border: 1px solid var(--md-sys-color-outline-variant, #44474f);
        color: var(--md-sys-color-on-surface, #e3e2e9);
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 100%;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color 140ms ease;
      }

      .c-assist-chip svg {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
        color: var(--md-sys-color-primary, #b1c5ff);
      }

      .c-assist-chip span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .c-assist-chip:hover {
        background: color-mix(in srgb, currentColor 6%, transparent);
      }

      .c-assist-chip:active {
        transform: scale(0.96);
      }

      .c-assist-chip.is-update-available {
        background: var(--md-sys-color-tertiary-container, #5a3d58);
        border-color: transparent;
        color: var(--md-sys-color-on-tertiary-container, #ffd7f7);
        font-weight: 600;
      }

      .c-assist-chip.is-update-available svg {
        color: inherit;
      }

      .c-assist-chip.is-update-available:hover {
        background: var(--md-sys-color-tertiary-container, #5a3d58);
        filter: brightness(1.06);
      }

      .c-footer {
        margin-top: -2px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 4px;
        font-size: 12px;
        line-height: 17px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .c-footer-img-btn {
        border: 0;
        padding: 2px 8px;
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        max-width: 100%;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          color 160ms ease,
          background-color 140ms ease;
      }

      .c-footer-img-btn:hover {
        background: color-mix(in srgb, currentColor 6%, transparent);
      }

      .c-footer-img-btn svg {
        width: 13px;
        height: 13px;
        flex-shrink: 0;
        opacity: 0.78;
      }

      .c-footer-img-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .c-footer-img-btn.is-copied {
        color: var(--md-sys-color-primary, #b1c5ff);
        font-weight: 500;
      }

      .c-footer-meta {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 2px 6px;
        font-variant-numeric: tabular-nums;
      }

      .c-footer-dot {
        opacity: 0.55;
      }

      .c-footer-seg.is-error-txt {
        color: var(--md-sys-color-error, #ffb4ab);
        font-weight: 600;
      }

      .c-footer-extra-btn {
        border: 0;
        padding: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 12px;
        cursor: pointer;
        text-decoration: underline dotted color-mix(in srgb, currentColor 45%, transparent);
        text-underline-offset: 2px;
      }

      @media (prefers-reduced-motion: reduce) {
        .c-radar-stage.is-running .c-radar-core-svg,
        .c-radar-stage.is-running .c-radar-wave-svg {
          animation: none;
        }
      }

      /* --- Counter Popup (Connected M3 Button Group, No Ring) --- */
      .counter-popup-body {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        padding: 16px 4px 10px;
      }

      .counter-hero {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }

      .counter-hero-value {
        font-size: 56px;
        line-height: 62px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface, #e3e2e9);
      }

      .counter-hero-meta {
        font-size: 13px;
        line-height: 18px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        font-variant-numeric: tabular-nums;
      }

      .counter-btn-group {
        display: flex;
        flex-direction: row;
        align-items: stretch;
        width: 100%;
        gap: 2px;
      }

      .counter-seg-btn {
        position: relative;
        overflow: hidden;
        flex: 1 1 0;
        min-width: 0;
        height: 52px;
        padding: 0 12px;
        border: 0;
        border-radius: 8px;
        font: inherit;
        font-size: 14px;
        font-weight: 500;
        letter-spacing: 0.1px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          transform var(--m3e-spring-spatial-fast, 200ms ease),
          border-radius var(--m3e-spring-spatial-fast, 200ms ease),
          background-color var(--m3e-spring-effects-fast, 150ms cubic-bezier(0.2, 0, 0, 1)),
          opacity var(--m3e-spring-effects-fast, 150ms cubic-bezier(0.2, 0, 0, 1));
      }

      .counter-seg-btn::before {
        content: '';
        position: absolute;
        inset: 0;
        background: currentColor;
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--m3e-spring-effects-fast, 150ms cubic-bezier(0.2, 0, 0, 1));
      }

      .counter-seg-btn:hover:not(:disabled)::before {
        opacity: 0.08;
      }

      .counter-seg-btn:active:not(:disabled)::before {
        opacity: 0.12;
      }

      /* Exact half-height (26px) prevents CSS proportional radius clamping of the 8px inner corners */
      .counter-seg-btn:first-child {
        border-radius: 26px 8px 8px 26px;
      }

      .counter-seg-btn:last-child {
        border-radius: 8px 26px 26px 8px;
      }

      .counter-seg-btn svg {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
      }

      .counter-seg-btn span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .counter-seg-btn.is-primary {
        background: var(--md-sys-color-primary-container, #2e4379);
        color: var(--md-sys-color-on-primary-container, #dae2ff);
      }

      .counter-seg-btn.is-secondary {
        background: var(--md-sys-color-secondary-container, #3e4659);
        color: var(--md-sys-color-on-secondary-container, #dce2f9);
      }

      .counter-seg-btn.is-neutral {
        background: var(--md-sys-color-surface-container-highest, #33353b);
        color: var(--md-sys-color-on-surface, #e2e2e9);
      }

      .counter-seg-btn:active:not(:disabled) {
        transform: scale(0.97);
        border-radius: 12px;
      }

      .counter-seg-btn:disabled {
        opacity: 0.38;
        cursor: default;
      }

      /* --- Input Number Popup (Native M3 Expressive Segmented Slider) --- */
      .num-popup-body {
        display: flex;
        flex-direction: column;
        gap: 18px;
        padding: 16px 4px 10px;
      }

      .num-hero {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }

      .num-hero-value {
        font-size: 46px;
        line-height: 52px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface, #e3e2e9);
      }

      .num-hero-unit {
        font-size: 22px;
        font-weight: 500;
        margin-left: 3px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .num-hero-range {
        font-size: 13px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        font-variant-numeric: tabular-nums;
      }

      .m3e-num-slider {
        position: relative;
        height: 48px;
        display: flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        touch-action: pan-y;
        user-select: none;
        outline: none;
      }

      .m3e-num-slider.is-disabled {
        opacity: 0.45;
        pointer-events: none;
      }

      .m3e-num-track-active {
        height: 16px;
        min-width: 6px;
        border-radius: 12px 2px 2px 12px;
        background: var(--md-sys-color-primary, #a8c7fa);
        transition: width 160ms cubic-bezier(0.2, 0, 0, 1);
      }

      .m3e-num-slider.is-dragging .m3e-num-track-active {
        transition: none;
      }

      .m3e-num-handle {
        width: 4px;
        height: 44px;
        border-radius: 9999px;
        background: var(--md-sys-color-primary, #a8c7fa);
        flex-shrink: 0;
        transition: width var(--m3e-spring-spatial-fast, 200ms ease);
      }

      .m3e-num-slider.is-dragging .m3e-num-handle {
        width: 2px;
      }

      .m3e-num-track-inactive {
        position: relative;
        flex: 1 1 auto;
        height: 16px;
        min-width: 6px;
        border-radius: 2px 12px 12px 2px;
        background: var(--md-sys-color-secondary-container, #334a6b);
      }

      .m3e-num-stop {
        position: absolute;
        right: 6px;
        top: 50%;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        transform: translateY(-50%);
        background: var(--md-sys-color-on-secondary-container, #d3e3fd);
      }

      .num-bounds {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        margin-top: -8px;
      }
    `
];
Z([
  A({ attribute: !1 })
], V.prototype, "hass", 2);
Z([
  A({ type: Boolean })
], V.prototype, "popupOnly", 2);
Z([
  b()
], V.prototype, "_config", 2);
Z([
  b()
], V.prototype, "_pressed", 2);
Z([
  b()
], V.prototype, "_popupOpen", 2);
Z([
  b()
], V.prototype, "_dialDragging", 2);
Z([
  b()
], V.prototype, "_dialTemp", 2);
Z([
  b()
], V.prototype, "_activeSheet", 2);
Z([
  b()
], V.prototype, "_activeSheetClosing", 2);
Z([
  b()
], V.prototype, "_remoteSelectorSheet", 2);
Z([
  b()
], V.prototype, "_remoteSheetClosing", 2);
Z([
  b()
], V.prototype, "_volDragging", 2);
Z([
  b()
], V.prototype, "_volPct", 2);
Z([
  b()
], V.prototype, "_numDragging", 2);
Z([
  b()
], V.prototype, "_numVal", 2);
Z([
  b()
], V.prototype, "_armedContainerAction", 2);
Z([
  b()
], V.prototype, "_busyContainerAction", 2);
Z([
  b()
], V.prototype, "_copiedImage", 2);
Z([
  b()
], V.prototype, "_featuresLoaded", 2);
Z([
  b()
], V.prototype, "_artPalette", 2);
Z([
  z("dialog.status-dialog")
], V.prototype, "_dialogEl", 2);
Z([
  z(".status-tile")
], V.prototype, "_tileEl", 2);
Z([
  z("m3e-media-popup")
], V.prototype, "_mediaPopupEl", 2);
Z([
  z(".dialog-surface")
], V.prototype, "_dialogSurfaceEl", 2);
Z([
  b()
], V.prototype, "_relativeTick", 2);
Z([
  b()
], V.prototype, "_padOffsetX", 2);
Z([
  b()
], V.prototype, "_padOffsetY", 2);
Z([
  b()
], V.prototype, "_padActive", 2);
Z([
  b()
], V.prototype, "_padTapPulse", 2);
V = Z([
  U("m3e-status-card")
], V);
var Jn = Object.defineProperty, Qn = Object.getOwnPropertyDescriptor, Hi = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Qn(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Jn(e, i, r), r;
};
const fi = 4, Jt = [
  "mdi:heart-outline",
  "mdi:view-grid-outline",
  "mdi:lightbulb-outline",
  "mdi:thermometer"
];
let $e = class extends H {
  constructor() {
    super(...arguments), this._activeTab = 0, this._bridgeHandle = {
      getConfig: () => this._config,
      getActiveTab: () => this._activeTab,
      setActiveTab: (t) => {
        const e = Math.max(0, (this._config?.tabs?.length ?? 1) - 1);
        this._activeTab = Math.max(0, Math.min(e, t));
      },
      updateTabCards: (t, e) => this._updateTabCards(t, e),
      openAddCard: (t) => {
        this._openAddCard(t);
      },
      openEditCard: (t, e) => {
        this._openEditCard(t, e);
      }
    }, this._onTabMoved = (t) => {
      if (t.stopPropagation(), !this._config) return;
      const { oldIndex: e, newIndex: i } = t.detail, s = [...this._config.tabs];
      if (e === i || e < 0 || i < 0 || e >= s.length || i >= s.length)
        return;
      const [r] = s.splice(e, 1);
      s.splice(i, 0, r), this._activeTab === e ? this._activeTab = i : this._activeTab > e && this._activeTab <= i ? this._activeTab -= 1 : this._activeTab < e && this._activeTab >= i && (this._activeTab += 1), this._emit({ ...this._config, tabs: s });
    }, this._onOptionsChanged = (t) => {
      if (t.stopPropagation(), !this._config) return;
      const e = t.detail.value, i = e.default_tab !== void 0 ? Number(e.default_tab) : this._config.default_tab;
      this._emit({
        ...this._config,
        ...e,
        default_tab: Number.isFinite(i) ? i : 0
      });
    }, this._computeTabLabel = (t) => ({
      title: "Titolo tab",
      icon: "Icona"
    })[t.name] ?? t.name, this._computeOptionLabel = (t) => ({
      tabs_alignment: "Allineamento tab",
      default_tab: "Tab predefinita all’apertura",
      remember_tab: "Ricorda l’ultima tab selezionata"
    })[t.name] ?? t.name;
  }
  connectedCallback() {
    super.connectedCallback(), Vo(this._bridgeHandle), requestAnimationFrame(() => Mr());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), Uo(this._bridgeHandle);
  }
  setConfig(t) {
    const e = Array.isArray(t.tabs) ? t.tabs.slice(0, fi) : [], i = e.length > 0 ? e.map((s, r) => ({
      title: s.title ?? `Tab ${r + 1}`,
      icon: s.icon || Jt[r % Jt.length],
      cards: Array.isArray(s.cards) ? s.cards : []
    })) : [{ title: "Tab 1", icon: Jt[0], cards: [] }];
    this._config = {
      tabs_alignment: "center",
      default_tab: 0,
      remember_tab: !1,
      ...t,
      tabs: i
    }, this._activeTab >= i.length && (this._activeTab = Math.max(0, i.length - 1));
  }
  _emit(t) {
    this._config = t, this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: !0,
        composed: !0,
        detail: { config: t }
      })
    );
  }
  _updateTabCards(t, e) {
    if (!this._config) return;
    const i = this._config.tabs.map((s, r) => r === t ? { ...s, cards: e } : s);
    this._emit({ ...this._config, tabs: i });
  }
  async _openAddCard(t) {
    !this.hass || !this._config || (this._activeTab = t, await es({
      hass: this.hass,
      parentConfig: this._config,
      cards: this._config.tabs[t]?.cards ?? [],
      applyCards: (e, i) => ({
        ...e,
        tabs: e.tabs.map((s, r) => r === t ? { ...s, cards: i } : s)
      }),
      mode: "add",
      onCardsUpdated: (e) => this._updateTabCards(t, e)
    }));
  }
  async _openEditCard(t, e) {
    !this.hass || !this._config || (this._activeTab = t, await es({
      hass: this.hass,
      parentConfig: this._config,
      cards: this._config.tabs[t]?.cards ?? [],
      applyCards: (i, s) => ({
        ...i,
        tabs: i.tabs.map((r, a) => a === t ? { ...r, cards: s } : r)
      }),
      mode: "edit",
      index: e,
      onCardsUpdated: (i) => this._updateTabCards(t, i)
    }));
  }
  _addTab() {
    if (!this._config || this._config.tabs.length >= fi) return;
    const t = this._config.tabs.length, e = [
      ...this._config.tabs,
      {
        title: `Tab ${t + 1}`,
        icon: Jt[t % Jt.length],
        cards: []
      }
    ];
    this._activeTab = t, this._emit({ ...this._config, tabs: e });
  }
  _removeTab(t, e) {
    if (e.stopPropagation(), !this._config || this._config.tabs.length <= 1) return;
    const i = this._config.tabs.filter((r, a) => a !== t);
    this._activeTab >= i.length && (this._activeTab = i.length - 1);
    const s = Math.min(this._config.default_tab ?? 0, i.length - 1);
    this._emit({ ...this._config, tabs: i, default_tab: s });
  }
  _onTabFieldChanged(t, e) {
    if (e.stopPropagation(), !this._config) return;
    const i = e.detail.value, s = this._config.tabs.map(
      (r, a) => a === t ? {
        ...r,
        title: i.title ?? r.title,
        icon: i.icon ?? r.icon
      } : r
    );
    this._emit({ ...this._config, tabs: s });
  }
  render() {
    if (!this.hass || !this._config) return g;
    const t = this._config.tabs, e = [
      {
        name: "tabs_alignment",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "center", label: "Centrato (stile Google Home)" },
              { value: "start", label: "Sinistra" },
              { value: "end", label: "Destra" }
            ]
          }
        }
      },
      {
        name: "default_tab",
        selector: {
          select: {
            mode: "dropdown",
            options: t.map((i, s) => ({
              value: String(s),
              label: `${s + 1}. ${i.title || `Tab ${s + 1}`}`
            }))
          }
        }
      },
      { name: "remember_tab", selector: { boolean: {} } }
    ];
    return p`
      <div class="editor-root">
        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:tab"></ha-icon>
          <span slot="header">Tab (${t.length} / ${fi})</span>
          <div class="panel-body">
            <ha-sortable handle-selector=".drag-handle" @item-moved=${this._onTabMoved}>
              <div class="tabs-list">
                ${t.map((i, s) => {
      const r = s === this._activeTab, a = i.cards?.length ?? 0, o = i.icon || Jt[s % Jt.length];
      return p`
                    <div class="tab-row ${r ? "is-active" : ""}">
                      <div
                        class="tab-row-header"
                        role="button"
                        tabindex="0"
                        @click=${() => {
        this._activeTab = s, this._emit({ ...this._config });
      }}
                      >
                        <div class="drag-handle" @click=${(n) => n.stopPropagation()}>
                          <ha-icon icon="mdi:drag"></ha-icon>
                        </div>

                        <div class="tab-row-icon" aria-hidden="true">
                          <ha-icon .icon=${o}></ha-icon>
                        </div>

                        <div class="tab-row-summary">
                          <span class="tab-row-title">${i.title || `Tab ${s + 1}`}</span>
                          <span class="tab-row-sub">
                            ${a === 1 ? "1 card" : `${a} card`}
                            ${r ? " · In anteprima" : ""}
                          </span>
                        </div>

                        <div class="tab-row-actions">
                          ${t.length > 1 ? p`
                                <ha-icon-button
                                  class="row-action danger"
                                  .label=${"Elimina tab"}
                                  @click=${(n) => this._removeTab(s, n)}
                                >
                                  <ha-icon icon="mdi:delete-outline"></ha-icon>
                                </ha-icon-button>
                              ` : g}
                        </div>
                      </div>

                      ${r ? p`
                            <div class="tab-row-body">
                              <ha-form
                                .hass=${this.hass}
                                .data=${{
        title: i.title ?? "",
        icon: i.icon ?? ""
      }}
                                .schema=${[
        {
          type: "grid",
          name: "",
          schema: [
            { name: "title", selector: { text: {} } },
            { name: "icon", selector: { icon: {} } }
          ]
        }
      ]}
                                .computeLabel=${this._computeTabLabel}
                                @value-changed=${(n) => this._onTabFieldChanged(s, n)}
                              ></ha-form>
                            </div>
                          ` : g}
                    </div>
                  `;
    })}
              </div>
            </ha-sortable>

            ${t.length < fi ? p`
                  <div class="add-row">
                    <ha-button appearance="filled" size="small" @click=${this._addTab}>
                      <ha-icon slot="start" icon="mdi:plus"></ha-icon>
                      Aggiungi tab
                    </ha-button>
                  </div>
                ` : g}

            <div class="preview-hint">
              Seleziona una tab qui o nell’anteprima a destra per aggiungere, trascinare,
              ridimensionare o modificare le card al suo interno.
            </div>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:tune"></ha-icon>
          <span slot="header">Aspetto e Comportamento</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${{
      tabs_alignment: this._config.tabs_alignment ?? "center",
      default_tab: String(this._config.default_tab ?? 0),
      remember_tab: !!this._config.remember_tab
    }}
              .schema=${e}
              .computeLabel=${this._computeOptionLabel}
              @value-changed=${this._onOptionsChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>
      </div>
    `;
  }
};
$e.styles = B`
    :host {
      display: block;
    }

    .editor-root {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    ha-expansion-panel {
      display: block;
      --expansion-panel-summary-padding: 0 16px;
      --expansion-panel-content-padding: 0;
    }

    .panel-body {
      padding: 12px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .tabs-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .tab-row {
      border-radius: var(--ha-border-radius-lg, 12px);
      border: 1px solid var(--outline-color, var(--divider-color));
      background: var(--card-background-color, transparent);
      overflow: hidden;
      transition: border-color 150ms ease;
    }

    .tab-row.is-active {
      border-color: var(--primary-color);
    }

    .tab-row-header {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 52px;
      padding: 4px 6px 4px 8px;
      cursor: pointer;
      user-select: none;
    }

    .tab-row-header:hover {
      background: var(--secondary-background-color, rgba(128, 128, 128, 0.06));
    }

    .drag-handle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 36px;
      color: var(--secondary-text-color);
      cursor: grab;
      flex-shrink: 0;
      --mdc-icon-size: 20px;
    }

    .drag-handle:active {
      cursor: grabbing;
    }

    .tab-row-icon {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--secondary-background-color, rgba(128, 128, 128, 0.12));
      color: var(--secondary-text-color);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      --mdc-icon-size: 19px;
      transition:
        background-color 150ms ease,
        color 150ms ease,
        border-radius 220ms ease;
    }

    .tab-row.is-active .tab-row-icon {
      border-radius: 10px;
      background: var(--md-sys-color-secondary-container, var(--primary-color));
      color: var(--md-sys-color-on-secondary-container, #ffffff);
    }

    .tab-row-summary {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }

    .tab-row-title {
      font-size: 14px;
      font-weight: 500;
      line-height: 1.3;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .tab-row-sub {
      font-size: 12px;
      line-height: 1.3;
      color: var(--secondary-text-color);
    }

    .tab-row-actions {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .row-action {
      color: var(--secondary-text-color);
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 20px;
    }

    .row-action.danger:hover {
      color: var(--error-color);
    }

    .tab-row-body {
      padding: 12px 14px 14px;
      border-top: 1px solid var(--divider-color);
    }

    .add-row {
      display: flex;
      justify-content: flex-start;
      padding-top: 2px;
    }

    .preview-hint {
      font-size: 12.5px;
      line-height: 1.4;
      color: var(--secondary-text-color);
    }
  `;
Hi([
  A({ attribute: !1 })
], $e.prototype, "hass", 2);
Hi([
  b()
], $e.prototype, "_config", 2);
Hi([
  b()
], $e.prototype, "_activeTab", 2);
$e = Hi([
  U("m3e-tabs-card-editor")
], $e);
var tl = Object.defineProperty, el = Object.getOwnPropertyDescriptor, Me = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? el(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && tl(e, i, r), r;
};
let Ji = null;
function il() {
  if (!Ji) {
    const t = window.loadCardHelpers;
    Ji = t ? t().catch(() => null) : Promise.resolve(null);
  }
  return Ji;
}
const He = [
  "mdi:heart-outline",
  "mdi:view-grid-outline",
  "mdi:lightbulb-outline",
  "mdi:thermometer"
];
function Qi(t, e) {
  const i = t.grid_options;
  let s;
  if (i?.columns === "full" ? s = 12 : typeof i?.columns == "number" && Number.isFinite(i.columns) && (s = i.columns), s === void 0 && e && typeof e.getGridOptions == "function")
    try {
      const o = e.getGridOptions();
      o?.columns === "full" ? s = 12 : typeof o?.columns == "number" && Number.isFinite(o.columns) && (s = o.columns);
    } catch {
    }
  if (s === void 0) {
    const o = String(t.type ?? "");
    o === "tile" || o === "custom:m3e-light-card" || o === "custom:m3e-status-card" || o === "custom:m3e-toggle-card" || o === "custom:m3e-scene-card" || o === "custom:m3e-status-badge" || o === "button" || o === "entity" ? s = 6 : s = 12;
  }
  const r = Math.max(3, Math.min(12, Math.round(s))), a = typeof i?.rows == "number" && Number.isFinite(i.rows) && i.rows > 0 ? Math.round(i.rows) : void 0;
  return { cols: r, rows: a };
}
let zt = class extends H {
  constructor() {
    super(...arguments), this._activeTab = 0, this._isDialogPreview = !1, this._tabCaches = /* @__PURE__ */ new Map(), this._activeCardEls = [], this._editModeEls = [], this._cardWrappers = [], this._lastRenderedKey = "", this._prewarmHandle = null;
  }
  static getStubConfig() {
    return {
      type: "custom:m3e-tabs-card",
      tabs_alignment: "center",
      default_tab: 0,
      remember_tab: !1,
      tabs: [
        { title: "Preferiti", icon: "mdi:heart-outline", cards: [] },
        { title: "Dispositivi", icon: "mdi:view-grid-outline", cards: [] },
        { title: "Luci", icon: "mdi:lightbulb-outline", cards: [] },
        { title: "Clima", icon: "mdi:thermometer", cards: [] }
      ]
    };
  }
  static getConfigElement() {
    return document.createElement("m3e-tabs-card-editor");
  }
  setConfig(t) {
    if (!t || !Array.isArray(t.tabs))
      throw new Error("m3e-tabs-card: devi definire almeno una tab");
    const e = t.tabs.slice(0, 4).map((s, r) => ({
      title: s.title?.trim() || `Tab ${r + 1}`,
      icon: s.icon?.trim() || He[r % He.length],
      cards: Array.isArray(s.cards) ? s.cards : []
    }));
    e.length === 0 && e.push({ title: "Tab 1", icon: He[0], cards: [] });
    const i = this._config;
    if (this._config = {
      tabs_alignment: "center",
      default_tab: 0,
      remember_tab: !1,
      ...t,
      tabs: e
    }, i)
      this._activeTab >= e.length && (this._activeTab = Math.max(0, e.length - 1));
    else {
      let s = Math.max(0, Math.min(e.length - 1, this._config.default_tab ?? 0));
      if (this._config.remember_tab) {
        const r = this._readSavedTab();
        r !== null && r >= 0 && r < e.length && (s = r);
      }
      this._activeTab = s;
    }
    this._schedulePrewarm();
  }
  getCardSize() {
    return 4;
  }
  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto",
      min_rows: 2
    };
  }
  connectedCallback() {
    super.connectedCallback(), this._detectPreviewContext(), this._syncTabFromEditor(), this._schedulePrewarm();
  }
  disconnectedCallback() {
    if (super.disconnectedCallback(), this._prewarmHandle !== null) {
      const t = window.cancelIdleCallback;
      typeof t == "function" ? t(this._prewarmHandle) : window.clearTimeout(this._prewarmHandle), this._prewarmHandle = null;
    }
  }
  _detectPreviewContext() {
    let t = this;
    for (; t; ) {
      if (t instanceof HTMLElement) {
        const e = t.tagName.toLowerCase();
        if (e === "hui-card-preview" || e === "hui-dialog-edit-card") {
          this._isDialogPreview = !0;
          return;
        }
      }
      t.parentNode ? t = t.parentNode : t instanceof ShadowRoot ? t = t.host : t = null;
    }
    this._isDialogPreview = !1;
  }
  _syncTabFromEditor() {
    if (!this._isDialogPreview) return;
    const t = Ne();
    if (!t) return;
    const e = t.getActiveTab(), i = Math.max(0, (this._config?.tabs.length ?? 1) - 1), s = Math.max(0, Math.min(i, e));
    s !== this._activeTab && (this._activeTab = s);
  }
  _storageKey() {
    return `m3e_tabs_active::${(this._config?.tabs ?? []).map((e) => e.title).join("|")}`;
  }
  _readSavedTab() {
    try {
      const t = localStorage.getItem(this._storageKey());
      if (t === null) return null;
      const e = Number(t);
      return Number.isInteger(e) ? e : null;
    } catch {
      return null;
    }
  }
  _writeSavedTab(t) {
    if (!(!this._config?.remember_tab || this._isDialogPreview))
      try {
        localStorage.setItem(this._storageKey(), String(t));
      } catch {
      }
  }
  /**
   * Hass Gate: never re-render the outer tab bar on unrelated `hass` ticks.
   * Only forwards `hass` directly to the currently active tab's card instances!
   */
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_activeTab") || t.has("_isDialogPreview"))
      return !0;
    if (t.has("hass") && this.hass) {
      for (const i of this._activeCardEls) i.hass = this.hass;
      for (const i of this._editModeEls) i.hass = this.hass;
      const e = this.hass.themes?.darkMode;
      return e !== this._prevDarkMode ? (this._prevDarkMode = e, !0) : !1;
    }
    return !1;
  }
  _schedulePrewarm() {
    if (this._isDialogPreview || !this._config || this._config.tabs.length <= 1 || this._prewarmHandle !== null) return;
    const t = () => {
      this._prewarmHandle = null, !(!this._config || this._isDialogPreview) && this._config.tabs.forEach((i, s) => {
        s !== this._activeTab && (i.cards?.length ?? 0) > 0 && this._ensureTabInstances(s, i.cards ?? []);
      });
    }, e = window.requestIdleCallback;
    this._prewarmHandle = typeof e == "function" ? e(t, { timeout: 1500 }) : window.setTimeout(t, 400);
  }
  async _ensureTabInstances(t, e) {
    const i = await il();
    if (!i) return [];
    const s = this._tabCaches.get(t) ?? [], r = /* @__PURE__ */ new Map();
    for (const o of s) {
      const n = r.get(o.key) ?? [];
      n.push(o.el), r.set(o.key, n);
    }
    const a = [];
    for (const o of e) {
      const n = JSON.stringify(o);
      let d = r.get(n)?.shift();
      if (!d)
        try {
          d = i.createCardElement(o);
        } catch {
          const c = document.createElement("div");
          c.textContent = `Card error: ${o.type}`, c.style.padding = "12px", d = c;
        }
      this.hass && (d.hass = this.hass), a.push({ key: n, el: d });
    }
    return this._tabCaches.set(t, a), a.map((o) => o.el);
  }
  _selectTab(t) {
    const e = this._config?.tabs ?? [];
    if (t < 0 || t >= e.length || t === this._activeTab) return;
    const i = t > this._activeTab ? 1 : -1;
    navigator.vibrate?.(8), this._activeTab = t, this._writeSavedTab(t), this._isDialogPreview && Ne()?.setActiveTab(t), requestAnimationFrame(() => {
      const s = this._stageEl;
      if (s) {
        for (const r of s.getAnimations()) r.cancel();
        s.animate(
          [
            { transform: `translate3d(${i * 16}px, 0, 0)`, opacity: 0.3 },
            { transform: "translate3d(0, 0, 0)", opacity: 1 }
          ],
          {
            duration: 240,
            easing: "cubic-bezier(0.05, 0.7, 0.1, 1.0)"
          }
        );
      }
    });
  }
  _persistTabCards(t, e, i = !0) {
    if (!this._config) return;
    const s = this._config.tabs.map(
      (a, o) => o === t ? { ...a, cards: e } : a
    );
    this._config = { ...this._config, tabs: s };
    const r = Ne();
    r ? r.updateTabCards(t, e) : this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: !0,
        composed: !0,
        detail: { config: this._config }
      })
    ), i && this._syncActiveTabCards(!0);
  }
  _buildSortablePreviewContainer(t, e, i) {
    const s = document.createElement("ha-sortable");
    s.disabled = !1, s.draggableSelector = ".card", s.rollback = !1, s.invertSwap = !0, s.options = {
      delay: 100,
      delayOnTouchOnly: !0,
      invertedSwapThreshold: 0.7
    };
    const r = document.createElement("div");
    r.className = "tabs-cards-grid edit-mode", this._editModeEls = [], this._cardWrappers = [];
    for (let c = 0; c < i.length; c++) {
      const h = e[c], u = i[c], { cols: m, rows: f } = Qi(h, u), v = document.createElement("div");
      v.className = "card", v.style.gridColumn = `span ${m}`, v.style.gridRow = f ? `span ${f}` : "";
      const _ = document.createElement("hui-card-edit-mode");
      _.hass = this.hass, _.lovelace = {
        editMode: !0,
        saveConfig: async () => {
        }
      }, _.path = [0, 0, c], _.hiddenOverlay = !1, _.appendChild(u), this._editModeEls.push(_), this._cardWrappers.push(v), v.appendChild(_), r.appendChild(v);
    }
    const a = document.createElement("button");
    a.type = "button", a.className = "add-card-pill";
    const o = this.hass?.localize?.(
      "ui.panel.lovelace.editor.section.add_card"
    ) || "Add card";
    a.setAttribute("aria-label", o), a.title = o;
    const n = document.createElement("ha-svg-icon");
    n.path = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";
    const l = document.createElement("span");
    l.textContent = o, a.appendChild(n), a.appendChild(l), a.addEventListener("click", (c) => {
      c.stopPropagation(), Ne()?.openAddCard(t);
    }), r.appendChild(a), s.addEventListener("item-moved", (c) => {
      c.stopPropagation();
      const { oldIndex: h, newIndex: u } = c.detail, m = [...this._config?.tabs[t]?.cards ?? []];
      if (h === u || h < 0 || u < 0 || h >= m.length || u >= m.length)
        return;
      const [f] = m.splice(h, 1);
      m.splice(u, 0, f);
      const v = this._tabCaches.get(t);
      if (v) {
        const [x] = v.splice(h, 1);
        x && v.splice(u, 0, x), this._activeCardEls = v.map((w) => w.el);
      }
      const [_] = this._editModeEls.splice(h, 1);
      _ && this._editModeEls.splice(u, 0, _);
      const [y] = this._cardWrappers.splice(h, 1);
      if (y) {
        this._cardWrappers.splice(u, 0, y);
        const x = this._cardWrappers[u + 1] ?? a;
        r.insertBefore(y, x);
      }
      for (let x = 0; x < this._editModeEls.length; x++)
        this._editModeEls[x].path = [0, 0, x];
      this._lastRenderedKey = `${t}|preview|${JSON.stringify(m)}`, this._persistTabCards(t, m, !1);
    });
    const d = (c) => {
      const h = c.detail?.path;
      return Array.isArray(h) && h.length > 0 ? h[h.length - 1] : -1;
    };
    return r.addEventListener("ll-edit-card", (c) => {
      c.stopPropagation();
      const h = d(c);
      h >= 0 && Ne()?.openEditCard(t, h);
    }), r.addEventListener("ll-delete-card", (c) => {
      c.stopPropagation();
      const h = d(c), u = [...this._config?.tabs[t]?.cards ?? []];
      h < 0 || h >= u.length || (u.splice(h, 1), this._persistTabCards(t, u));
    }), r.addEventListener("ll-duplicate-card", (c) => {
      c.stopPropagation();
      const h = d(c), u = [...this._config?.tabs[t]?.cards ?? []];
      if (h < 0 || h >= u.length) return;
      const m = JSON.parse(JSON.stringify(u[h]));
      u.splice(h + 1, 0, m), this._persistTabCards(t, u);
    }), r.addEventListener("ll-copy-card", (c) => {
      c.stopPropagation();
      const h = d(c), u = this._config?.tabs[t]?.cards ?? [];
      h < 0 || h >= u.length || $i(u[h]);
    }), r.addEventListener("ll-cut-card", (c) => {
      c.stopPropagation();
      const h = d(c), u = [...this._config?.tabs[t]?.cards ?? []];
      h < 0 || h >= u.length || ($i(u[h]), u.splice(h, 1), this._persistTabCards(t, u));
    }), r.addEventListener("ll-paste-card", (c) => {
      c.stopPropagation();
      const h = kr();
      if (!h) return;
      const u = [...this._config?.tabs[t]?.cards ?? [], h];
      this._persistTabCards(t, u);
    }), r.addEventListener("ll-change-grid-options", (c) => {
      c.stopPropagation();
      const h = c.detail, u = d(c), m = [...this._config?.tabs[t]?.cards ?? []];
      if (u < 0 || u >= m.length || !h?.grid_options) return;
      const f = {
        ...m[u],
        grid_options: {
          ...m[u].grid_options ?? {},
          ...h.grid_options
        }
      };
      m[u] = f;
      const v = this._cardWrappers[u], _ = this._activeCardEls[u];
      if (v) {
        const { cols: y, rows: x } = Qi(f, _);
        v.style.gridColumn = `span ${y}`, v.style.gridRow = x ? `span ${x}` : "";
      }
      this._lastRenderedKey = `${t}|preview|${JSON.stringify(m)}`, this._persistTabCards(t, m, !1);
    }), s.appendChild(r), s;
  }
  async _syncActiveTabCards(t = !1) {
    const e = this._stageEl;
    if (!e || !this._config) return;
    const i = Math.max(0, Math.min(this._config.tabs.length - 1, this._activeTab)), s = this._config.tabs[i]?.cards ?? [], r = `${i}|${this._isDialogPreview ? "preview" : "view"}|${JSON.stringify(s)}`;
    if (t || r !== this._lastRenderedKey || e.childElementCount === 0) {
      this._lastRenderedKey = r;
      const a = await this._ensureTabInstances(i, s);
      if (this._activeCardEls = a, this._isDialogPreview) {
        const o = this._buildSortablePreviewContainer(i, s, a);
        e.replaceChildren(o);
      } else {
        this._editModeEls = [], this._cardWrappers = [];
        const o = document.createElement("div");
        o.className = "tabs-cards-grid";
        for (let n = 0; n < a.length; n++) {
          const { cols: l, rows: d } = Qi(s[n], a[n]), c = document.createElement("div");
          c.className = "card", c.style.gridColumn = `span ${l}`, d && (c.style.gridRow = `span ${d}`), c.appendChild(a[n]), o.appendChild(c);
        }
        e.replaceChildren(o);
      }
    }
    if (this.hass) {
      for (const a of this._activeCardEls) a.hass = this.hass;
      for (const a of this._editModeEls) a.hass = this.hass;
    }
  }
  updated(t) {
    t.has("_config") && this._isDialogPreview && this._syncTabFromEditor(), (t.has("_config") || t.has("_activeTab") || t.has("_isDialogPreview")) && this._syncActiveTabCards();
  }
  render() {
    if (!this._config) return g;
    const t = this._config.tabs, e = this._config.tabs_alignment || "center";
    return p`
      <div class="m3e-tabs-root">
        <div
          class="tabs-bar align-${e}"
          role="tablist"
          aria-label="Tabs"
        >
          ${t.map((i, s) => {
      const r = s === this._activeTab, a = i.icon || He[s % He.length];
      return p`
              <button
                type="button"
                role="tab"
                class="tab-btn ${r ? "is-active" : ""}"
                aria-selected=${String(r)}
                aria-label=${i.title}
                @click=${() => this._selectTab(s)}
              >
                <span class="tab-icon" aria-hidden="true">
                  <ha-icon .icon=${a}></ha-icon>
                </span>
                <span class="tab-label-wrap">
                  <span class="tab-label">${i.title}</span>
                </span>
              </button>
            `;
    })}
        </div>

        <div class="tab-content-stage" role="tabpanel"></div>
      </div>
    `;
  }
};
zt.styles = [
  K,
  B`
      :host {
        display: block;
        height: auto;
      }

      .m3e-tabs-root {
        display: flex;
        flex-direction: column;
        gap: 14px;
        width: 100%;
      }

      /* =====================================================================
         FLAT GOOGLE HOME M3 EXPRESSIVE CONNECTED TAB PILLS
         Inactive: 52x52 circle (icon only)
         Active: 16px squircle pill (icon + smoothly revealed title)
         ===================================================================== */
      .tabs-bar {
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        gap: 8px;
        width: 100%;
        padding: 2px 0;
        overflow-x: auto;
        scrollbar-width: none;
        -ms-overflow-style: none;
      }

      .tabs-bar::-webkit-scrollbar {
        display: none;
      }

      .tabs-bar.align-center {
        justify-content: center;
      }

      .tabs-bar.align-start {
        justify-content: flex-start;
      }

      .tabs-bar.align-end {
        justify-content: flex-end;
      }

      .tab-btn {
        position: relative;
        flex: 0 0 auto;
        height: 52px;
        min-width: 52px;
        padding: 0 15px;
        border: 0;
        border-radius: 26px;
        background: var(--md-sys-color-surface-container-high, #282930);
        color: var(--md-sys-color-on-surface, #e3e2e6);
        font: inherit;
        font-size: 14.5px;
        font-weight: 500;
        letter-spacing: 0.01em;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        outline: none;
        -webkit-tap-highlight-color: transparent;
        transition:
          padding var(--m3e-spring-spatial-default),
          border-radius var(--m3e-spring-bouncy),
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .tab-btn:hover:not(.is-active) {
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-surface, #e3e2e6) 8%,
          var(--md-sys-color-surface-container-high, #282930)
        );
      }

      .tab-btn:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #a8c7fa);
        outline-offset: 2px;
      }

      .tab-btn.is-active {
        padding: 0 20px;
        border-radius: 16px;
        background: var(--md-sys-color-secondary-container, #3d4758);
        color: var(--md-sys-color-on-secondary-container, #dbe2f9);
        font-weight: 600;
      }

      .tab-btn:active {
        transform: scale(0.94);
        border-radius: 14px;
      }

      .tab-icon {
        width: 22px;
        height: 22px;
        flex: 0 0 22px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 22px;
      }

      /* Smooth 0fr -> 1fr spring reveal for active tab label */
      .tab-label-wrap {
        display: grid;
        grid-template-columns: 0fr;
        margin-inline-start: 0;
        transition:
          grid-template-columns var(--m3e-spring-spatial-default),
          margin-inline-start var(--m3e-spring-spatial-default);
      }

      .tab-btn.is-active .tab-label-wrap {
        grid-template-columns: 1fr;
        margin-inline-start: 10px;
      }

      .tab-label {
        overflow: hidden;
        white-space: nowrap;
        min-width: 0;
        opacity: 0;
        transform: translateX(-4px);
        transition:
          opacity var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .tab-btn.is-active .tab-label {
        opacity: 1;
        transform: translateX(0);
      }

      /* =====================================================================
         INNER 12-COLUMN SECTIONS-COMPATIBLE CARD GRID
         ===================================================================== */
      .tab-content-stage {
        width: 100%;
        will-change: transform, opacity;
      }

      .tabs-cards-grid {
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        grid-auto-rows: minmax(56px, auto);
        gap: 10px;
        align-items: stretch;
      }

      .tabs-cards-grid > .card {
        position: relative;
        min-width: 0;
        display: flex;
        flex-direction: column;
      }

      .tabs-cards-grid > .card > *,
      .tabs-cards-grid hui-card-edit-mode {
        position: relative;
        display: block;
        width: 100%;
        height: 100%;
      }

      /* M3 Expressive Tonal Pill "+ Add card" button (in editor live preview) */
      .add-card-pill {
        grid-column: 1 / -1;
        width: 100%;
        height: 52px;
        margin-top: 6px;
        border: 0;
        border-radius: var(--m3e-corner-full);
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
        font: inherit;
        font-size: 14.5px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        transition:
          transform var(--m3e-spring-spatial-fast),
          border-radius var(--m3e-spring-bouncy),
          filter var(--m3e-spring-effects-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .add-card-pill:hover {
        filter: brightness(1.07);
      }

      .add-card-pill:active {
        transform: scale(0.97);
        border-radius: 18px;
      }

      .add-card-pill ha-svg-icon {
        --mdc-icon-size: 20px;
        display: inline-flex;
      }
    `
];
Me([
  A({ attribute: !1 })
], zt.prototype, "hass", 2);
Me([
  b()
], zt.prototype, "_config", 2);
Me([
  b()
], zt.prototype, "_activeTab", 2);
Me([
  b()
], zt.prototype, "_isDialogPreview", 2);
Me([
  z(".tab-content-stage")
], zt.prototype, "_stageEl", 2);
zt = Me([
  U("m3e-tabs-card")
], zt);
var sl = Object.defineProperty, rl = Object.getOwnPropertyDescriptor, Pe = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? rl(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && sl(e, i, r), r;
};
let Rt = class extends H {
  constructor() {
    super(...arguments), this._optimisticTemp = null, this._pressed = !1, this._optimisticTimer = null, this._boundPopupKey = "", this._attachPopupHost = (t) => {
      if (!t || !(t instanceof HTMLElement) || !this._config) return;
      const e = t;
      this._popupHost = e;
      const i = `${this._config.entity}|${this._config.name ?? ""}|${this._config.outdoor_entity ?? ""}`;
      if (this._boundPopupKey !== i) {
        this._boundPopupKey = i;
        const s = {
          type: "custom:m3e-status-card",
          entity: this._config.entity,
          name: this._config.name,
          outdoor_entity: this._config.outdoor_entity,
          popup_type: "climate"
        };
        e.setConfig(s);
      }
    };
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-thermostat-card: devi specificare un’entità climate.*");
    this._config = { ...t };
  }
  getCardSize() {
    return 4;
  }
  getGridOptions() {
    return {
      rows: "auto",
      min_rows: 3,
      columns: 12,
      min_columns: 6
    };
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-thermostat-card",
      entity: Object.keys(t?.states ?? {}).find((i) => i.startsWith("climate.")) ?? "climate.termostato"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "climate" } }
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:text-short",
          title: "Content",
          schema: [
            { name: "name", selector: { text: {} } },
            { name: "outdoor_entity", selector: { entity: { domain: "sensor" } } }
          ]
        },
        {
          type: "expandable",
          name: "",
          flatten: !0,
          icon: "mdi:gesture-tap",
          title: "Interactions",
          schema: [
            {
              name: "step",
              selector: { number: { min: 0.1, max: 2, step: 0.1, mode: "box" } }
            }
          ]
        }
      ],
      computeLabel: (t) => ({
        entity: "Entità termostato / clima",
        name: "Nome personalizzato",
        outdoor_entity: "Sensore temperatura esterna (opzionale, per popup)",
        step: "Passo temperatura (− / +, default automatico)"
      })[t.name] ?? t.name
    };
  }
  shouldUpdate(t) {
    if (!this._config) return !1;
    if (t.has("_config") || t.has("_optimisticTemp")) return !0;
    if (t.has("hass") && this.hass) {
      const e = this.hass.states[this._config.entity], i = this._config.outdoor_entity ? this.hass.states[this._config.outdoor_entity] : void 0, r = t.get("hass")?.themes?.darkMode !== this.hass.themes?.darkMode;
      return e !== this._prevEntity || i !== this._prevOutdoor || r ? (this._prevEntity = e, this._prevOutdoor = i, !0) : !1;
    }
    return !0;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._optimisticTimer !== null && (window.clearTimeout(this._optimisticTimer), this._optimisticTimer = null);
  }
  get _entity() {
    if (!(!this.hass || !this._config))
      return this.hass.states[this._config.entity];
  }
  get _isUnavailable() {
    const t = this._entity?.state;
    return !t || t === "unavailable" || t === "unknown";
  }
  get _step() {
    if (typeof this._config?.step == "number" && this._config.step > 0)
      return this._config.step;
    const t = this._entity?.attributes.target_temp_step;
    return typeof t == "number" && t > 0 ? t : 0.5;
  }
  get _minTemp() {
    const t = this._entity?.attributes.min_temp;
    return typeof t == "number" ? t : 7;
  }
  get _maxTemp() {
    const t = this._entity?.attributes.max_temp;
    return typeof t == "number" ? t : 32;
  }
  get _targetTemp() {
    if (this._optimisticTemp !== null) return this._optimisticTemp;
    const t = this._entity?.attributes.temperature;
    return typeof t == "number" ? t : null;
  }
  get _currentTemp() {
    const t = this._entity?.attributes.current_temperature;
    return typeof t == "number" ? t : null;
  }
  get _climateTone() {
    if (this._isUnavailable) return "neutral";
    const t = String(this._entity?.state ?? "off").toLowerCase(), e = String(this._entity?.attributes.hvac_action ?? "").toLowerCase();
    return e === "heating" || t === "heat" || t === "heating" ? "heat" : e === "cooling" || t === "cool" || t === "cooling" ? "cool" : t === "off" || t === "idle" ? "neutral" : "auto";
  }
  _nudgeTemp(t, e) {
    if (e.stopPropagation(), !this.hass || !this._config || this._isUnavailable) return;
    const i = this._targetTemp ?? this._currentTemp ?? 20, s = this._step, r = i + t * s, a = Math.max(this._minTemp, Math.min(this._maxTemp, r)), o = Math.round(a / s) * s, n = Number(o.toFixed(1));
    this._optimisticTemp = n, this._optimisticTimer !== null && window.clearTimeout(this._optimisticTimer), this._optimisticTimer = window.setTimeout(() => {
      this._optimisticTemp = null, this._optimisticTimer = null;
    }, 1500), this.hass.callService("climate", "set_temperature", {
      entity_id: this._config.entity,
      temperature: n
    });
  }
  _openPopup() {
    this._isUnavailable || this._popupHost?.openPopup(this._cardEl?.getBoundingClientRect());
  }
  _renderHeaderIcon(t, e) {
    const i = String(this._entity?.state ?? "off").toLowerCase();
    return e || t === "neutral" ? p`
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0Zm-3 7a3 3 0 0 1-1.6-5.54l.6-.38V5a1 1 0 0 1 2 0v9.08l.6.38A3 3 0 0 1 12 20Z"
          />
        </svg>
      ` : t === "heat" ? p`
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M7 19c1.4-2 1.4-4 0-6s-1.4-4 0-6M12 19c1.4-2 1.4-4 0-6s-1.4-4 0-6M17 19c1.4-2 1.4-4 0-6s-1.4-4 0-6"
            stroke="currentColor"
            stroke-width="2.1"
            stroke-linecap="round"
            fill="none"
          />
        </svg>
      ` : t === "cool" ? p`
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M11 2h2v4.17l2.59-2.58L17 5l-4 4v2h2l4-4 1.41 1.41L17.83 11H22v2h-4.17l2.58 2.59L19 17l-4-4h-2v2l4 4-1.41 1.41L13 17.83V22h-2v-4.17l-2.59 2.58L7 19l4-4v-2H9l-4 4-1.41-1.41L6.17 13H2v-2h4.17L3.59 8.41 5 7l4 4h2V9L7 5l1.41-1.41L11 6.17V2Z"
          />
        </svg>
      ` : i === "dry" ? p`
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69Z" />
        </svg>
      ` : i === "fan_only" ? p`
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 11a1 1 0 1 0 1 1 1 1 0 0 0-1-1Zm.5-9C17 2 17.1 5.57 14.73 6.75a3.36 3.36 0 0 0-1.62 2.47 3.17 3.17 0 0 1 1.23.91C18 8.13 22 8.92 22 12.5c0 4.5-3.58 4.6-4.75 2.23a3.44 3.44 0 0 0-2.5-1.62 3.24 3.24 0 0 1-.91 1.23c2 3.69 1.2 7.66-2.38 7.66C7 22 6.89 18.42 9.26 17.24a3.46 3.46 0 0 0 1.62-2.45 3.17 3.17 0 0 1-1.25-.92C5.94 15.85 2 15.07 2 11.5 2 7 5.54 6.89 6.72 9.26a3.39 3.39 0 0 0 2.48 1.61 3.24 3.24 0 0 1 .92-1.22C8.16 5.95 8.92 2 12.5 2Z"
          />
        </svg>
      ` : p`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Zm0-12a4 4 0 1 0 4 4 4 4 0 0 0-4-4Z"
        />
      </svg>
    `;
  }
  _formatTempNumber(t) {
    return Number.isInteger(t) ? String(t) : t.toFixed(1);
  }
  render() {
    if (!this._config) return g;
    const t = this._entity, e = this._config.name || t?.attributes.friendly_name || this._config.entity, i = this._isUnavailable, s = this._climateTone, r = !!this.hass?.themes?.darkMode, a = this._targetTemp, o = this._currentTemp, n = String(t?.state ?? "off").toLowerCase(), l = P(this.hass, "indoor"), d = o !== null ? n === "off" ? `${P(this.hass, "off")} · ${l} ${this._formatTempNumber(o)}` : `${l} ${this._formatTempNumber(o)}` : n === "off" ? P(this.hass, "off") : n.charAt(0).toUpperCase() + n.slice(1);
    return p`
      <ha-card
        class="thermostat-card is-wide-card tone-${s} ${r ? "is-dark" : "is-light"} ${this._pressed ? "is-pressed" : ""} ${i ? "is-unavailable" : ""}"
        role="button"
        tabindex="0"
        aria-label="${e}, ${i ? "Offline" : a !== null ? `${a}°` : n}"
        @pointerdown=${(c) => {
      i || c.pointerType === "mouse" && c.button !== 0 || c.target?.closest("button") || (this._pressed = !0);
    }}
        @pointerup=${() => this._pressed = !1}
        @pointerleave=${() => this._pressed = !1}
        @pointercancel=${() => this._pressed = !1}
        @click=${() => this._openPopup()}
        @keydown=${(c) => {
      (c.key === "Enter" || c.key === " ") && (c.preventDefault(), this._openPopup());
    }}
      >
        <header class="thermo-header">
          <span class="header-left">
            <span class="header-icon">${this._renderHeaderIcon(s, i)}</span>
            <span class="header-title">${e}</span>
          </span>

          ${i ? p`
                <span class="offline-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M4.47 21h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18c-.77 1.33.19 3 1.73 3ZM12 14a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1Zm1 4h-2v-2h2v2Z"
                    />
                  </svg>
                </span>
              ` : p`
                <span class="header-chevron" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M9.29 6.71a1 1 0 0 0 0 1.41L13.17 12l-3.88 3.88a1 1 0 1 0 1.41 1.41l4.59-4.59a1 1 0 0 0 0-1.41L10.7 6.7a1 1 0 0 0-1.41.01Z"
                    />
                  </svg>
                </span>
              `}
        </header>

        ${i ? p`<div class="offline-hero">Offline</div>` : p`
              <div class="controls-row">
                <button
                  type="button"
                  class="step-btn"
                  aria-label="Riduci temperatura"
                  @click=${(c) => this._nudgeTemp(-1, c)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      d="M6 12h12"
                    />
                  </svg>
                </button>

                <div class="temp-readout">
                  ${a !== null ? this._formatTempNumber(a) : "—"}
                </div>

                <button
                  type="button"
                  class="step-btn"
                  aria-label="Aumenta temperatura"
                  @click=${(c) => this._nudgeTemp(1, c)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      d="M12 6v12M6 12h12"
                    />
                  </svg>
                </button>
              </div>

              <div class="indoor-label">${d}</div>
            `}
      </ha-card>

      <!-- Reuses the exact Climate popup from m3e-status-card without rendering a tile -->
      <m3e-status-card
        .popupOnly=${!0}
        .hass=${this.hass}
        ${ts(this._attachPopupHost)}
      ></m3e-status-card>
    `;
  }
};
Rt.styles = [
  K,
  B`
      :host {
        display: block;
        width: 100%;
      }

      .thermostat-card {
        min-height: 180px;
        padding: 18px 20px 20px;
        cursor: pointer;
        outline: none;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transition:
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default),
          transform var(--m3e-spring-spatial-fast);
      }

      .thermostat-card:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 2px;
      }

      /* =====================================================================
         CLIMATE SEMANTIC TONES (Heat = Warm Red, Cool = Blue, Off = Neutral)
         ===================================================================== */
      .thermostat-card.tone-neutral {
        background: var(
          --ha-card-background,
          var(--md-sys-color-surface-container-high, #e3e3e6)
        );
        color: var(--md-sys-color-on-surface, #1f1f24);
        --m3e-thermo-btn-bg: color-mix(in srgb, currentColor 11%, transparent);
      }

      .thermostat-card.tone-heat.is-light {
        background: #ffd8cc;
        color: #5c1900;
        --m3e-thermo-btn-bg: rgba(92, 25, 0, 0.11);
      }

      .thermostat-card.tone-heat.is-dark {
        background: #592416;
        color: #ffdad0;
        --m3e-thermo-btn-bg: rgba(255, 218, 208, 0.15);
      }

      .thermostat-card.tone-cool.is-light {
        background: #d3e4ff;
        color: #001c38;
        --m3e-thermo-btn-bg: rgba(0, 28, 56, 0.1);
      }

      .thermostat-card.tone-cool.is-dark {
        background: #19385b;
        color: #d3e4ff;
        --m3e-thermo-btn-bg: rgba(211, 228, 255, 0.15);
      }

      .thermostat-card.tone-auto {
        background: var(--md-sys-color-primary-container, #dbe1ff);
        color: var(--md-sys-color-on-primary-container, #16306b);
        --m3e-thermo-btn-bg: color-mix(in srgb, currentColor 12%, transparent);
      }

      /* =====================================================================
         HEADER ROW (avoid HA reserved .card-header class)
         ===================================================================== */
      .thermo-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 0;
        margin: 0;
      }

      .header-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      .header-icon {
        width: 22px;
        height: 22px;
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }

      .header-icon svg {
        width: 22px;
        height: 22px;
      }

      .header-title {
        font-size: 16px;
        font-weight: 500;
        line-height: 22px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .header-chevron {
        width: 22px;
        height: 22px;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        opacity: 0.85;
      }

      .header-chevron svg {
        width: 20px;
        height: 20px;
      }

      /* =====================================================================
         ONLINE CONTROLS ROW (-   7   +) + INDOOR LABEL
         ===================================================================== */
      .controls-row {
        display: grid;
        grid-template-columns: 78px 1fr 78px;
        align-items: center;
        gap: 12px;
        margin: 22px 0 16px;
      }

      .step-btn {
        width: 78px;
        height: 54px;
        border: 0;
        border-radius: 9999px;
        background: var(--m3e-thermo-btn-bg, color-mix(in srgb, currentColor 11%, transparent));
        color: inherit;
        display: grid;
        place-items: center;
        cursor: pointer;
        padding: 0;
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-fast);
        -webkit-tap-highlight-color: transparent;
      }

      .step-btn:hover {
        background: color-mix(in srgb, currentColor 17%, transparent);
      }

      .step-btn:active {
        transform: scale(0.92);
      }

      .step-btn svg {
        width: 22px;
        height: 22px;
      }

      .temp-readout {
        text-align: center;
        font-size: 62px;
        font-weight: 400;
        line-height: 1;
        letter-spacing: -0.025em;
        font-variant-numeric: tabular-nums;
      }

      .indoor-label {
        text-align: center;
        font-size: 15px;
        font-weight: 500;
        line-height: 20px;
        opacity: 0.88;
      }

      /* =====================================================================
         OFFLINE STATE (matches Google Home screenshot)
         ===================================================================== */
      .offline-hero {
        text-align: center;
        font-size: 56px;
        font-weight: 400;
        line-height: 1.1;
        letter-spacing: -0.015em;
        padding: 28px 0 26px;
        color: color-mix(in srgb, var(--md-sys-color-on-surface, #1b1b1f) 46%, transparent);
      }

      .thermostat-card.is-unavailable .header-icon,
      .thermostat-card.is-unavailable .header-title {
        color: color-mix(in srgb, var(--md-sys-color-on-surface, #1b1b1f) 46%, transparent);
      }
    `
];
Pe([
  A({ attribute: !1 })
], Rt.prototype, "hass", 2);
Pe([
  b()
], Rt.prototype, "_config", 2);
Pe([
  b()
], Rt.prototype, "_optimisticTemp", 2);
Pe([
  b()
], Rt.prototype, "_pressed", 2);
Pe([
  z(".thermostat-card")
], Rt.prototype, "_cardEl", 2);
Rt = Pe([
  U("m3e-thermostat-card")
], Rt);
var al = Object.defineProperty, ol = Object.getOwnPropertyDescriptor, Te = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? ol(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && al(e, i, r), r;
};
let Ht = class extends H {
  constructor() {
    super(...arguments), this._featuresEditorReady = !1, this._computeLabel = (t) => ({
      entity: "Entità (switch, presa, input_boolean…)",
      name: "Nome",
      card_style: "Design della pillola (Material 3)",
      icon_on: "Icona acceso (vuoto = standard Google Home)",
      icon_off: "Icona spento (vuoto = standard Google Home)",
      use_entity_icon: "Usa icona entità HA (al posto di Google Home)",
      hide_state: "Nascondi stato",
      state_content: "Contenuto stato (stato / attributi)",
      label_on: "Testo acceso (default: On)",
      label_off: "Testo spento (default: Off)",
      hold_action: "Azione pressione prolungata (Hold)",
      navigation_path: "Percorso dashboard o #hash Pop-up",
      features_position: "Posizione Features"
    })[t.name] ?? t.name, this._onValueChanged = (t) => {
      this._config && this._emitConfig({ ...this._config, ...t.detail.value });
    }, this._onFeaturesChanged = (t) => {
      if (t.stopPropagation(), !this._config) return;
      const e = t.detail.features ?? [], i = { ...this._config };
      e.length > 0 ? (i.features = e, i.features_position || (i.features_position = "bottom")) : (delete i.features, delete i.features_position), this._emitConfig(i);
    }, this._onFeaturesPositionChanged = (t) => {
      t.stopPropagation(), this._config && this._emitConfig({
        ...this._config,
        features_position: t.detail.value.features_position ?? "bottom"
      });
    }, this._onEditDetailElement = (t) => {
      t.stopPropagation(), this._subElementEditorConfig = t.detail.subElementConfig;
    }, this._onSubElementConfigChanged = (t) => {
      if (t.stopPropagation(), !this._config || !this._subElementEditorConfig) return;
      const e = this._subElementEditorConfig.index;
      if (typeof e != "number") return;
      const i = [...this._config.features ?? []], s = t.detail.config;
      s ? (i[e] = s, this._subElementEditorConfig = {
        ...this._subElementEditorConfig,
        elementConfig: s
      }) : (i.splice(e, 1), this._subElementEditorConfig = void 0);
      const r = { ...this._config };
      i.length > 0 ? r.features = i : (delete r.features, delete r.features_position), this._emitConfig(r);
    }, this._onGoBack = () => {
      this._subElementEditorConfig = void 0;
    };
  }
  connectedCallback() {
    super.connectedCallback(), Nr().then((t) => {
      t && (this._featuresEditorReady = !0);
    });
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _buildEntitySchema() {
    return [
      {
        name: "entity",
        required: !0,
        selector: {
          entity: {
            domain: [
              "switch",
              "input_boolean",
              "fan",
              "light",
              "automation",
              "humidifier",
              "lock",
              "cover"
            ]
          }
        }
      }
    ];
  }
  _buildContentSchema() {
    const t = [
      {
        name: "name",
        selector: { entity_name: {} },
        context: { entity: "entity" }
      },
      {
        name: "card_style",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "default", label: "Google Home (Default 28px)" },
              { value: "morph", label: "Google Home Morph (28px ↔ Pillola)" },
              { value: "pill", label: "Pillola piena (M3 Stadium)" },
              { value: "expressive", label: "M3 Expressive Morph (20px ↔ Pillola)" },
              { value: "compact", label: "Compatta (56px / 18px)" }
            ]
          }
        }
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "icon_on", selector: { icon: {} } },
          { name: "icon_off", selector: { icon: {} } }
        ]
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "use_entity_icon", selector: { boolean: {} } },
          { name: "hide_state", selector: { boolean: {} } }
        ]
      }
    ];
    return this._config?.hide_state || t.push(
      {
        name: "state_content",
        selector: { ui_state_content: { allow_name: !1 } },
        context: { filter_entity: "entity" }
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "label_on", selector: { text: {} } },
          { name: "label_off", selector: { text: {} } }
        ]
      }
    ), t;
  }
  _buildInteractionsSchema() {
    const t = [
      {
        name: "hold_action",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "popup", label: "Apri popup Material 3 Expressive" },
              { value: "more-info", label: "Schermata nativa Home Assistant" },
              { value: "navigate", label: "Naviga / Apri Pop-up (#hash)" },
              { value: "none", label: "Nessuna azione" }
            ]
          }
        }
      }
    ];
    return this._config?.hold_action === "navigate" && t.push({ name: "navigation_path", selector: { navigation: {} } }), t;
  }
  _buildFeaturesPositionSchema() {
    return [
      {
        name: "features_position",
        selector: {
          select: {
            mode: "box",
            options: [
              {
                value: "bottom",
                label: "Bottom",
                description: "Mostra tutte le feature impilate sotto la tile"
              },
              {
                value: "inline",
                label: "Inline",
                description: "Mostra le feature affiancate a destra del titolo"
              }
            ]
          }
        }
      }
    ];
  }
  _emitConfig(t) {
    this._config = t, this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: !0,
        composed: !0,
        detail: { config: t }
      })
    );
  }
  render() {
    if (!this.hass || !this._config) return g;
    const t = this._config.entity, e = t ? this.hass.states[t] : void 0, i = { entity_id: t };
    if (this._subElementEditorConfig)
      return p`
        <m3e-feature-sub-editor
          .hass=${this.hass}
          .lovelace=${this.lovelace}
          .config=${this._subElementEditorConfig}
          .context=${i}
          @go-back=${this._onGoBack}
          @config-changed=${this._onSubElementConfigChanged}
        ></m3e-feature-sub-editor>
      `;
    const s = this._config.features ?? [];
    return p`
      <div class="editor-root">
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${this._buildEntitySchema()}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._onValueChanged}
        ></ha-form>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:text-short"></ha-icon>
          <span slot="header">Content</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${this._config}
              .schema=${this._buildContentSchema()}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onValueChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:gesture-tap"></ha-icon>
          <span slot="header">Interactions</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${this._config}
              .schema=${this._buildInteractionsSchema()}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onValueChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:list-box"></ha-icon>
          <span slot="header">Features</span>
          <div class="panel-body features-panel">
            ${this._featuresEditorReady ? p`
                  <hui-card-features-editor
                    .hass=${this.hass}
                    .lovelace=${this.lovelace}
                    .context=${i}
                    .stateObj=${e}
                    .features=${s}
                    @features-changed=${this._onFeaturesChanged}
                    @edit-detail-element=${this._onEditDetailElement}
                  ></hui-card-features-editor>
                  ${s.length > 0 ? p`
                        <div class="features-pos-wrap">
                          <ha-form
                            .hass=${this.hass}
                            .data=${{
      features_position: this._config.features_position ?? "bottom"
    }}
                            .schema=${this._buildFeaturesPositionSchema()}
                            .computeLabel=${this._computeLabel}
                            @value-changed=${this._onFeaturesPositionChanged}
                          ></ha-form>
                        </div>
                      ` : g}
                ` : p`<div class="loading-hint">Caricamento editor Features…</div>`}
          </div>
        </ha-expansion-panel>
      </div>
    `;
  }
};
Ht.styles = B`
    :host {
      display: block;
    }

    .editor-root {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    ha-expansion-panel {
      display: block;
      --expansion-panel-content-padding: 0;
    }

    .panel-body {
      padding: 12px 16px 16px;
    }

    .features-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .features-pos-wrap {
      padding-top: 4px;
    }

    .loading-hint {
      font-size: 13px;
      color: var(--secondary-text-color);
      padding: 8px 0;
    }
  `;
Te([
  A({ attribute: !1 })
], Ht.prototype, "hass", 2);
Te([
  A({ attribute: !1 })
], Ht.prototype, "lovelace", 2);
Te([
  b()
], Ht.prototype, "_config", 2);
Te([
  b()
], Ht.prototype, "_featuresEditorReady", 2);
Te([
  b()
], Ht.prototype, "_subElementEditorConfig", 2);
Ht = Te([
  U("m3e-toggle-card-editor")
], Ht);
var nl = Object.defineProperty, ll = Object.getOwnPropertyDescriptor, Pt = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? ll(e, i) : e, a = t.length - 1, o; a >= 0; a--)
    (o = t[a]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && nl(e, i, r), r;
};
const cl = 420;
let yt = class extends H {
  constructor() {
    super(...arguments), this._pressed = !1, this._popupOpen = !1, this._featuresLoaded = !1, this._longPressTimer = null, this._longPressTriggered = !1, this._dragStartY = null, this._downX = 0, this._downY = 0, this._onTilePointerDown = (t) => {
      this._isUnavailable || t.pointerType === "mouse" && t.button !== 0 || (this._pressed = !0, this._longPressTriggered = !1, this._downX = t.clientX, this._downY = t.clientY, this._clearLongPress(), this._longPressTimer = window.setTimeout(() => {
        this._longPressTriggered = !0, this._pressed = !1, this._handleHoldAction();
      }, cl));
    }, this._onTilePointerMove = (t) => {
      this._pressed && Math.hypot(t.clientX - this._downX, t.clientY - this._downY) > 10 && (this._clearLongPress(), this._pressed = !1);
    }, this._onTilePointerUp = () => {
      this._clearLongPress(), this._pressed = !1;
    }, this._onTilePointerCancel = () => {
      this._clearLongPress(), this._pressed = !1;
    }, this._onTileClick = () => {
      if (this._clearLongPress(), this._pressed = !1, this._longPressTriggered) {
        this._longPressTriggered = !1;
        return;
      }
      this._toggle();
    }, this._onSwitchPointerDown = (t) => {
      t.button === 0 && (t.currentTarget.setPointerCapture(t.pointerId), this._dragStartY = t.clientY);
    }, this._onSwitchPointerUp = (t) => {
      const e = t.currentTarget;
      if (e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId), this._dragStartY === null) return;
      const i = t.clientY - this._dragStartY;
      this._dragStartY = null, Math.abs(i) >= 24 ? this._setState(i < 0) : this._toggle();
    };
  }
  static getStubConfig(t) {
    return {
      type: "custom:m3e-toggle-card",
      entity: (t ? Object.keys(t.states).find(
        (i) => i.startsWith("switch.") || i.startsWith("input_boolean.")
      ) : void 0) ?? "switch.outlet"
    };
  }
  static getConfigElement() {
    return document.createElement("m3e-toggle-card-editor");
  }
  setConfig(t) {
    if (!t || !t.entity)
      throw new Error("m3e-toggle-card: you must define an entity");
    this._config = {
      hold_action: "popup",
      ...t
    }, this._ensureFeatures();
  }
  connectedCallback() {
    super.connectedCallback(), this._ensureFeatures();
  }
  _ensureFeatures() {
    (this._config?.features?.length ?? 0) > 0 && !this._featuresLoaded && Lr().then((t) => {
      t && (this._featuresLoaded = !0);
    });
  }
  getCardSize() {
    const t = this._config?.features?.length ?? 0, e = this._config?.features_position === "inline";
    return t > 0 && !e ? 2 + t : 2;
  }
  getGridOptions() {
    const t = this._config?.features?.length ?? 0, e = this._config?.features_position === "inline";
    return t > 0 ? e ? { rows: "auto", min_rows: 1, columns: 12, min_columns: 6 } : { rows: "auto", min_rows: 1 + t, columns: 6, min_columns: 3 } : { rows: "auto", min_rows: 1, columns: 6, min_columns: 3 };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), tt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._popupOpen = !1;
    }), this._clearLongPress();
  }
  shouldUpdate(t) {
    if (t.has("_config") || t.has("_pressed") || t.has("_popupOpen") || t.has("_featuresLoaded"))
      return !0;
    if (t.has("hass") && this._config && this.hass) {
      if ((this._config.features?.length ?? 0) > 0)
        return !0;
      const e = this.hass.states[this._config.entity];
      return e !== this._prevEntityState ? (this._prevEntityState = e, !0) : !1;
    }
    return !1;
  }
  get _entity() {
    if (!(!this.hass || !this._config))
      return this.hass.states[this._config.entity];
  }
  get _isOn() {
    const t = this._entity?.state;
    return t === "on" || t === "open" || t === "unlocked";
  }
  get _isUnavailable() {
    const t = this._entity?.state;
    return !t || t === "unavailable" || t === "unknown";
  }
  _clearLongPress() {
    this._longPressTimer !== null && (window.clearTimeout(this._longPressTimer), this._longPressTimer = null);
  }
  _toggle() {
    if (!this.hass || !this._config || this._isUnavailable) return;
    const t = this._config.entity, e = t.split(".")[0];
    if (e === "lock") {
      this.hass.callService("lock", this._isOn ? "lock" : "unlock", { entity_id: t });
      return;
    }
    if (e === "cover") {
      this.hass.callService("cover", this._isOn ? "close_cover" : "open_cover", {
        entity_id: t
      });
      return;
    }
    if (["switch", "light", "input_boolean", "fan", "automation"].includes(e)) {
      this.hass.callService(e, this._isOn ? "turn_off" : "turn_on", {
        entity_id: t
      });
      return;
    }
    this.hass.callService("homeassistant", "toggle", { entity_id: t });
  }
  _setState(t) {
    if (!this.hass || !this._config || this._isUnavailable || t === this._isOn) return;
    const e = this._config.entity, i = e.split(".")[0];
    if (i === "lock") {
      this.hass.callService("lock", t ? "unlock" : "lock", { entity_id: e });
      return;
    }
    if (i === "cover") {
      this.hass.callService("cover", t ? "open_cover" : "close_cover", {
        entity_id: e
      });
      return;
    }
    this.hass.callService(i, t ? "turn_on" : "turn_off", {
      entity_id: e
    });
  }
  async openPopup() {
    if (this._isUnavailable) return;
    if (this._popupOpen && this._dialogEl?.open) {
      let s = !0;
      try {
        s = this._dialogEl.matches(":modal");
      } catch {
      }
      if (s) return;
      this._popupOpen = !1;
    }
    window.getSelection()?.removeAllRanges();
    const t = this._tileEl?.getBoundingClientRect();
    this._popupOpen = !0, await this.updateComplete;
    const e = this._dialogEl, i = this._dialogSurfaceEl;
    if (!e) {
      this._popupOpen = !1;
      return;
    }
    Ft(e, i, {
      originRect: t,
      onRequestClose: () => this.closePopup(),
      onForceReset: () => {
        this._popupOpen = !1;
      }
    });
  }
  closePopup() {
    Vt(this._dialogEl, this._dialogSurfaceEl, () => {
      this._popupOpen = !1;
    });
  }
  _handleHoldAction() {
    if (!this._config) return;
    const t = this._config.hold_action ?? "popup";
    if (t !== "none") {
      if (window.getSelection()?.removeAllRanges(), t === "navigate") {
        me(this, this.hass, this._config.navigation_path);
        return;
      }
      if (t === "more-info") {
        this.dispatchEvent(
          new CustomEvent("hass-more-info", {
            bubbles: !0,
            composed: !0,
            detail: { entityId: this._config.entity }
          })
        );
        return;
      }
      this.openPopup();
    }
  }
  _renderIcon(t) {
    if (t && typeof customElements < "u" && customElements.get("ha-icon"))
      return p`<ha-icon .icon=${t}></ha-icon>`;
    if (this._config?.use_entity_icon && this._entity && typeof customElements < "u") {
      if (customElements.get("ha-state-icon"))
        return p`<ha-state-icon .hass=${this.hass} .stateObj=${this._entity}></ha-state-icon>`;
      const e = this._entity.attributes.icon;
      if (e && customElements.get("ha-icon"))
        return p`<ha-icon .icon=${e}></ha-icon>`;
    }
    return ue(this._entity, this._isOn);
  }
  _getPowerSiblings() {
    if (!this.hass?.entities || !this._config) return [];
    const t = this._config.entity, e = this.hass.entities[t]?.device_id;
    if (!e) return [];
    const i = ["power", "energy", "current", "voltage"], s = [];
    for (const [r, a] of Object.entries(this.hass.entities)) {
      if (r === t || a.device_id !== e || !r.startsWith("sensor.")) continue;
      const o = this.hass.states[r];
      if (!o || o.state === "unavailable" || o.state === "unknown") continue;
      const n = String(o.attributes.device_class ?? "");
      i.includes(n) && s.push(o);
    }
    return s.sort(
      (r, a) => i.indexOf(String(r.attributes.device_class ?? "")) - i.indexOf(String(a.attributes.device_class ?? ""))
    ), s;
  }
  _cleanSiblingLabel(t) {
    const e = (t.attributes.friendly_name || "").trim(), i = this.hass?.entities?.[t.entity_id]?.device_id, s = i ? this.hass?.devices?.[i] : void 0;
    for (const r of [
      s?.name_by_user,
      s?.name,
      typeof this._config?.name == "string" ? this._config.name : void 0,
      this._entity?.attributes.friendly_name
    ]) {
      const a = r?.trim();
      if (a && e.length > a.length && e.toLowerCase().startsWith(a.toLowerCase())) {
        const o = e.slice(a.length).replace(/^[\s\-–—:]+/, "").trim();
        if (o) return o.charAt(0).toUpperCase() + o.slice(1);
      }
    }
    return e || String(t.attributes.device_class ?? "Sensor");
  }
  render() {
    if (!this._config) return g;
    const t = this._entity, e = gt(this.hass, t, this._config.name, this._config.entity), i = this._isOn, s = i ? this._config.icon_on?.trim() || void 0 : this._config.icon_off?.trim() || this._config.icon_on?.trim() || void 0, r = this._isUnavailable ? "Offline" : i ? this._config.label_on || "On" : this._config.label_off || "Off", a = !!this._config.hide_state, o = a ? null : Ce(this.hass, t, this._config.state_content, r), n = a ? "" : o ?? r, l = `style-${this._config.card_style ?? "default"}`, d = this._popupOpen ? qe(t?.last_changed) : null, c = this._popupOpen ? this._getPowerSiblings() : [], h = this._config.features ?? [], u = h.length > 0, m = this._config.features_position ?? "bottom";
    return p`
      <ha-card
        class="toggle-tile ${l} ${i ? "is-on" : "is-off"} ${this._pressed ? "is-pressed" : ""} ${this._isUnavailable ? "is-unavailable" : ""} ${u ? `has-features features-${m}` : ""}"
        role="switch"
        tabindex="0"
        aria-checked=${String(i)}
        aria-label="${e}, ${n}"
        @pointerdown=${this._onTilePointerDown}
        @pointermove=${this._onTilePointerMove}
        @pointerup=${this._onTilePointerUp}
        @pointerleave=${this._onTilePointerCancel}
        @pointercancel=${this._onTilePointerCancel}
        @click=${this._onTileClick}
        @contextmenu=${(f) => {
      f.preventDefault(), this._clearLongPress(), this._longPressTriggered = !0, this._handleHoldAction();
    }}
        @keydown=${(f) => {
      f.key === " " || f.key === "Enter" ? (f.preventDefault(), this._toggle()) : (f.key === "o" || f.key === "O") && (f.preventDefault(), this.openPopup());
    }}
      >
        <div class="state-layer" aria-hidden="true"></div>
        <div class="tile-inner">
          <span class="tile-icon">${this._renderIcon(s)}</span>
          <div class="tile-meta">
            <span class="tile-title">${e}</span>
            ${n ? p`<span class="tile-subtitle">${n}</span>` : g}
          </div>
          ${this._isUnavailable ? p`
                <span class="offline-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M4.47 21h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18c-.77 1.33.19 3 1.73 3ZM12 14a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1Zm1 4h-2v-2h2v2Z"
                    />
                  </svg>
                </span>
              ` : g}
        </div>
        ${u ? p`
              <div
                class="features-wrap"
                @click=${kt}
                @pointerdown=${kt}
                @pointermove=${kt}
                @pointerup=${kt}
                @contextmenu=${kt}
              >
                <hui-card-features
                  .hass=${this.hass}
                  .context=${{ entity_id: this._config.entity }}
                  .stateObj=${t}
                  .features=${h}
                  .position=${m}
                ></hui-card-features>
              </div>
            ` : g}
      </ha-card>

      <dialog
        class="toggle-dialog"
        @click=${(f) => {
      f.target === this._dialogEl && this.closePopup();
    }}
        @cancel=${(f) => {
      f.preventDefault(), this.closePopup();
    }}
        @touchmove=${(f) => Bt(f, this._dialogEl)}
      >
        ${this._popupOpen ? p`
              <div class="dialog-surface">
                <header class="dialog-header">
                  <button
                    type="button"
                    class="icon-btn"
                    @click=${() => this.closePopup()}
                    aria-label="Close"
                  >
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"
                      />
                    </svg>
                  </button>
                  <div class="dialog-title-wrap">
                    <span class="dialog-title">${e}</span>
                    ${d ? p`<span class="dialog-last-changed">${d}</span>` : g}
                  </div>
                  <button
                    type="button"
                    class="icon-btn"
                    aria-label=${P(this.hass, "history")}
                    title=${P(this.hass, "history_tooltip")}
                    @click=${() => {
      const f = this._config?.entity;
      f && (tt(this._dialogEl, this._dialogSurfaceEl, () => {
        this._popupOpen = !1;
      }), this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          bubbles: !0,
          composed: !0,
          detail: { entityId: f, view: "history" }
        })
      ));
    }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18Zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12Z"
                      />
                    </svg>
                  </button>
                </header>

                <div class="switch-stage">
                  <div
                    class="vertical-switch ${i ? "is-on" : "is-off"}"
                    role="switch"
                    tabindex="0"
                    aria-checked=${String(i)}
                    aria-label="${e} switch"
                    @pointerdown=${this._onSwitchPointerDown}
                    @pointerup=${this._onSwitchPointerUp}
                    @pointercancel=${() => this._dragStartY = null}
                    @keydown=${(f) => {
      (f.key === " " || f.key === "Enter") && (f.preventDefault(), this._toggle());
    }}
                  >
                    <div class="switch-thumb">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M13 3h-2v10h2V3Zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12a7 7 0 1 1-11.41-5.41L6.17 5.17A8.93 8.93 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83Z"
                        />
                      </svg>
                    </div>
                  </div>

                  <span class="switch-readout">${n}</span>
                </div>

                ${c.length > 0 ? p`
                      <div class="telemetry-stack">
                        ${c.map(
      (f) => p`
                            <div class="info-pill">
                              <span class="info-pill-left">
                                ${typeof customElements < "u" && customElements.get("ha-state-icon") ? p`<ha-state-icon
                                      class="mini-ha-icon"
                                      .hass=${this.hass}
                                      .stateObj=${f}
                                    ></ha-state-icon>` : g}
                                <span>${this._cleanSiblingLabel(f)}</span>
                              </span>
                              <span class="info-pill-val">
                                ${f.state}${f.attributes.unit_of_measurement ?? ""}
                              </span>
                            </div>
                          `
    )}
                      </div>
                    ` : g}
              </div>
            ` : g}
      </dialog>
    `;
  }
};
yt.styles = [
  K,
  B`
      :host {
        --m3e-spring-bouncy: 540ms linear(
          0, 0.168 7%, 0.618 18%, 0.962 31%, 1.072 43%,
          1.038 56%, 0.992 71%, 1.005 86%, 1
        );
      }

      /* =====================================================================
         1. DASHBOARD TOGGLE TILE (Uniform 28px form factor)
         ===================================================================== */
      .toggle-tile {
        height: 100%;
        min-height: 84px;
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        outline: none;
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          border-color var(--m3e-spring-effects-default);
      }

      .toggle-tile.is-on {
        background: var(--md-sys-color-primary-container, #364067);
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .toggle-tile.is-pressed {
        transform: scale(0.965);
      }

      .toggle-tile:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 2px;
      }

      .state-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: currentColor;
        opacity: 0;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .toggle-tile:hover .state-layer {
        opacity: 0.06;
      }

      .toggle-tile.is-pressed .state-layer {
        opacity: 0.11;
      }

      .tile-inner {
        position: relative;
        z-index: 1;
        height: 100%;
        min-height: 84px;
        padding: 12px 12px 12px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        pointer-events: none;
      }

      /* Native HA Card Features Sub-Row */
      .toggle-tile.has-features.features-bottom {
        display: flex;
        flex-direction: column;
      }

      .toggle-tile.has-features.features-bottom .tile-inner {
        height: auto;
        min-height: 68px;
      }

      .toggle-tile.has-features.features-inline {
        display: flex;
        align-items: center;
      }

      .toggle-tile.has-features.features-inline .tile-inner {
        flex: 1 1 50%;
        min-width: 0;
      }

      .features-wrap {
        position: relative;
        z-index: 2;
        --feature-border-radius: 18px;
        --feature-color: var(--md-sys-color-primary, #4c5c92);
      }

      .toggle-tile.features-bottom .features-wrap {
        padding: 0 12px 12px;
      }

      .toggle-tile.features-inline .features-wrap {
        flex: 1 1 50%;
        min-width: 0;
        padding: 8px 12px 8px 0;
      }

      .tile-icon {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        transition: color var(--m3e-spring-effects-default);
      }

      .toggle-tile.is-on .tile-icon {
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .tile-icon ha-icon,
      .tile-icon svg {
        width: 24px;
        height: 24px;
        --mdc-icon-size: 24px;
      }

      .tile-meta {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .tile-title {
        font-size: 14.5px;
        font-weight: 600;
        line-height: 18px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        word-break: break-word;
      }

      .tile-subtitle {
        font-size: 13px;
        font-weight: 500;
        line-height: 17px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .toggle-tile.is-on .tile-title,
      .toggle-tile.is-on .tile-subtitle {
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      /* =====================================================================
         2. VERTICAL MORPHING TOGGLE SWITCH POPUP (Google Home On <-> Off)
         ===================================================================== */
      dialog.toggle-dialog {
        margin: auto;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        overflow: visible;
        max-width: min(420px, calc(100vw - 24px));
        max-height: calc(100dvh - 24px);
        width: 100%;
        overscroll-behavior: contain;
        touch-action: none;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      dialog.toggle-dialog::backdrop {
        background: color-mix(in srgb, var(--md-sys-color-scrim, #000000) 58%, transparent);
      }

      .dialog-surface {
        position: relative;
        isolation: isolate;
        background: var(--md-sys-color-surface, #131316);
        overscroll-behavior: contain;
        touch-action: pan-y;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        border-radius: 32px;
        clip-path: inset(0 round 32px);
        max-height: calc(100dvh - 24px);
        overflow-y: auto;
        overflow-x: hidden;
        padding: 20px 20px 32px;
        display: flex;
        flex-direction: column;
        gap: 24px;
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.36);
      }

      @media (max-width: 600px) {
        dialog.toggle-dialog {
          position: fixed;
          inset: auto 0 0 0;
          margin: auto 0 0 0;
          max-width: 100vw;
          max-height: 100dvh;
          border-radius: 0;
          overflow: visible;
        }

        .dialog-surface {
          border-radius: 28px 28px 0 0;
          clip-path: inset(0 round 28px 28px 0 0);
          max-height: 100dvh;
          box-shadow: none;
          padding: 18px 16px calc(28px + env(safe-area-inset-bottom, 0px));
        }

        dialog.toggle-dialog.is-fullscreen-sheet .dialog-surface {
          border-radius: 0;
          clip-path: none;
          padding-top: calc(18px + env(safe-area-inset-top, 0px));
        }
      }

      .dialog-header {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .dialog-title-wrap {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 1px;
      }

      .dialog-title {
        font-size: 20px;
        font-weight: 500;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .dialog-last-changed {
        font-size: 12px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        opacity: 0.85;
      }

      .icon-btn {
        flex: 0 0 auto;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: var(--m3e-corner-full);
        display: grid;
        place-items: center;
        cursor: pointer;
        background: transparent;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      .icon-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .icon-btn svg {
        width: 22px;
        height: 22px;
      }

      .switch-stage {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        padding: 8px 0;
      }

      /* Vertical Morphing Track: 28px rounded rect (Off) <-> 88px full pill (On) */
      .vertical-switch {
        position: relative;
        width: 176px;
        height: 316px;
        padding: 12px;
        cursor: pointer;
        user-select: none;
        touch-action: none;
        outline: none;
        border-radius: 28px;
        background: var(--md-sys-color-surface-container-highest, #323236);
        transition:
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default);
      }

      .vertical-switch.is-on {
        border-radius: 88px;
        background: var(--md-sys-color-primary-container, #2c3554);
      }

      .vertical-switch:focus-visible {
        outline: 2px solid var(--md-sys-color-primary, #4c5c92);
        outline-offset: 4px;
      }

      /* Sliding Morphing Thumb: 22px squircle at bottom (Off) <-> 50% circle at top (On) */
      .switch-thumb {
        width: 152px;
        height: 152px;
        display: grid;
        place-items: center;
        border-radius: 22px;
        background: var(--md-sys-color-surface-container, #1d1d20);
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        transform: translateY(140px);
        transition:
          transform var(--m3e-spring-bouncy),
          border-radius var(--m3e-spring-bouncy),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .vertical-switch.is-on .switch-thumb {
        border-radius: 50%;
        transform: translateY(0px);
        background: color-mix(
          in srgb,
          var(--md-sys-color-on-primary-container, #dce2ff) 14%,
          var(--md-sys-color-primary-container, #2c3554)
        );
        color: var(--md-sys-color-on-primary-container, #dce2ff);
      }

      .switch-thumb svg {
        width: 34px;
        height: 34px;
      }

      .switch-readout {
        font-size: 24px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      .telemetry-stack {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .info-pill {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 15px 18px;
        border-radius: 22px;
        background: var(--md-sys-color-surface-container-high, #24252d);
        font-size: 14px;
      }

      .info-pill-left {
        display: flex;
        align-items: center;
        gap: 12px;
        line-height: 20px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      .mini-ha-icon {
        --mdc-icon-size: 20px;
        width: 20px;
        height: 20px;
        line-height: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
      }

      .info-pill-val {
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
    `
];
Pt([
  A({ attribute: !1 })
], yt.prototype, "hass", 2);
Pt([
  b()
], yt.prototype, "_config", 2);
Pt([
  b()
], yt.prototype, "_pressed", 2);
Pt([
  b()
], yt.prototype, "_popupOpen", 2);
Pt([
  b()
], yt.prototype, "_featuresLoaded", 2);
Pt([
  z("dialog.toggle-dialog")
], yt.prototype, "_dialogEl", 2);
Pt([
  z(".toggle-tile")
], yt.prototype, "_tileEl", 2);
Pt([
  z(".dialog-surface")
], yt.prototype, "_dialogSurfaceEl", 2);
yt = Pt([
  U("m3e-toggle-card")
], yt);
rn();
function at(t) {
  return t.split(".")[0] ?? "";
}
function Hr(t, e) {
  if (at(e) !== "light") return !1;
  const i = t?.states?.[e]?.attributes?.entity_id;
  return Array.isArray(i) && i.length > 0;
}
function Br(t, e) {
  if (at(e) !== "sensor") return !1;
  const i = t?.states?.[e];
  if (!i) return !1;
  if (typeof i.attributes?.unit_of_measurement == "string" && i.attributes.unit_of_measurement)
    return !0;
  const s = Number(i.state);
  return i.state !== "" && !Number.isNaN(s) && Number.isFinite(s);
}
const dl = /* @__PURE__ */ new Set([
  "switch",
  "input_boolean",
  "fan",
  "humidifier",
  "lock",
  "valve",
  "siren"
]), pl = /* @__PURE__ */ new Set(["scene", "script", "button", "input_button", "automation"]), hl = /* @__PURE__ */ new Set([
  "sensor",
  "binary_sensor",
  "climate",
  "media_player",
  "remote",
  "select",
  "input_select",
  "switch",
  "cover",
  "lock",
  "fan",
  "vacuum",
  "weather",
  "alarm_control_panel",
  "timer",
  "counter",
  "number",
  "input_number",
  "calendar",
  "water_heater",
  "humidifier",
  "device_tracker",
  "person"
]), ul = /* @__PURE__ */ new Set([
  "sensor",
  "binary_sensor",
  "weather",
  "climate",
  "lock",
  "cover",
  "alarm_control_panel",
  "person"
]), ml = /* @__PURE__ */ new Set([
  "sensor",
  "binary_sensor",
  "person",
  "device_tracker",
  "climate",
  "weather",
  "lock",
  "cover",
  "alarm_control_panel",
  "timer",
  "counter",
  "number",
  "input_number",
  "switch",
  "light",
  "fan",
  "media_player",
  "vacuum"
]);
function J(t) {
  window.customCards = window.customCards || [], window.customCards.some((e) => e.type === t.type) || window.customCards.push(t);
}
function Fr(t) {
  window.customBadges = window.customBadges || [], window.customBadges.some((e) => e.type === t.type) || window.customBadges.push(t);
}
J({
  type: "m3e-light-card",
  name: "Light Card",
  description: "Google Home–style horizontal light slider tile with vertical capsule popup, shape morphing, and Material You integration.",
  preview: !0,
  getEntitySuggestion: (t, e) => at(e) !== "light" ? null : { config: { type: "custom:m3e-light-card", entity: e } }
});
J({
  type: "m3e-status-card",
  name: "Status Card",
  description: "Google Home–style status tile with dual state icons, device sibling auto-discovery, and modular popups (Sensor, Selector, Climate, Remote, Media).",
  preview: !0,
  getEntitySuggestion: (t, e) => {
    const i = at(e);
    return hl.has(i) ? {
      config: { type: "custom:m3e-status-card", entity: e, popup_type: i === "sensor" || i === "binary_sensor" ? "sensor" : i === "counter" ? "counter" : i === "input_number" || i === "number" ? "input_number" : i === "climate" ? "climate" : i === "media_player" ? "media" : i === "remote" ? "remote" : i === "select" || i === "input_select" ? "selector" : "custom" }
    } : null;
  }
});
J({
  type: "m3e-toggle-card",
  name: "Toggle Card",
  description: "Google Home–style switch/outlet toggle tile with morphing vertical switch popup.",
  preview: !0,
  getEntitySuggestion: (t, e) => dl.has(at(e)) ? { config: { type: "custom:m3e-toggle-card", entity: e } } : null
});
J({
  type: "m3e-scene-card",
  name: "Scene / Button Card",
  description: "Google Home–style one-tap scene, script, or button tile with animated activation feedback.",
  preview: !0,
  getEntitySuggestion: (t, e) => pl.has(at(e)) ? { config: { type: "custom:m3e-scene-card", entity: e } } : null
});
J({
  type: "m3e-light-control-card",
  name: "Light Control (All on / All off)",
  description: "Google Home–style dual-choice pill switch with sliding indicator to turn on/off lights or all home lights.",
  preview: !0,
  getEntitySuggestion: (t, e) => Hr(t, e) ? {
    config: { type: "custom:m3e-light-control-card", entities: [e] }
  } : null
});
J({
  type: "m3e-light-group-card",
  name: "Light Group Card",
  description: "Google Home–style expandable light group bar with aggregate brightness slider and 2-column child light grid.",
  preview: !0,
  getEntitySuggestion: (t, e) => Hr(t, e) ? { config: { type: "custom:m3e-light-group-card", entity: e } } : null
});
const Vr = {
  type: "m3e-assist-card",
  name: "Assist & Mode Bar",
  description: 'Google Home–style "Ask Home" Assist bar with a left Home/Away input_select mode selector.',
  preview: !0,
  getEntitySuggestion: (t, e) => {
    const i = at(e);
    return i !== "input_select" && i !== "select" ? null : { config: { type: "custom:m3e-assist-card", entity: e } };
  }
};
J(Vr);
Fr(Vr);
J({
  type: "m3e-glance-card",
  name: "At a Glance Strip",
  description: "Google Home–style horizontally scrollable At a Glance bar with circular tonal icon badges and per-entity state/attribute customization.",
  preview: !0,
  getEntitySuggestion: (t, e) => ul.has(at(e)) ? {
    config: { type: "custom:m3e-glance-card", items: [{ entity: e }] }
  } : null
});
J({
  type: "m3e-people-card",
  name: "People Glance",
  description: "At a Glance card dedicated to people (avatar, name, location) with scrollable, full-row, vertical list, and compact layout modes.",
  preview: !0,
  getEntitySuggestion: (t, e) => {
    const i = at(e);
    return i !== "person" && i !== "device_tracker" ? null : {
      config: { type: "custom:m3e-people-card", items: [{ entity: e }] }
    };
  }
});
J({
  type: "m3e-thermostat-card",
  name: "Thermostat Card",
  description: "Full-width Google Home–style thermostat card with +/- pill steppers, heat/cool semantic colors, offline state, and full climate dial popup.",
  preview: !0,
  getEntitySuggestion: (t, e) => at(e) !== "climate" ? null : { config: { type: "custom:m3e-thermostat-card", entity: e } }
});
J({
  type: "m3e-stack-card",
  name: "Stack",
  description: "Google Home–style comparison card to list and compare multiple sensors side-by-side with customizable header icon and title.",
  preview: !0,
  getEntitySuggestion: (t, e) => {
    if (!Br(t, e)) return null;
    const i = String(t?.states?.[e]?.attributes?.friendly_name ?? "").trim();
    return {
      config: {
        type: "custom:m3e-stack-card",
        ...i ? { title: i } : {},
        items: [{ entity: e }]
      }
    };
  }
});
J({
  type: "m3e-media-bar-card",
  name: "Media Bar",
  description: "Footer-ready Google Home–style media player bar with squircle artwork, auto-scrolling marquee metadata, Cast/Source selector, and Play/Pause button.",
  preview: !0,
  getEntitySuggestion: (t, e) => at(e) !== "media_player" ? null : { config: { type: "custom:m3e-media-bar-card", entity: e } }
});
J({
  type: "m3e-media-player-card",
  name: "Media Player",
  description: "Full-bleed Material 3 Expressive media player card with dynamic artwork color extraction, shape-morphing Play/Pause, and animated wavy progress slider.",
  preview: !0,
  getEntitySuggestion: (t, e) => at(e) !== "media_player" ? null : { config: { type: "custom:m3e-media-player-card", entity: e } }
});
J({
  type: "m3e-popup-card",
  name: "Pop-up Card",
  description: "Customizable Material 3 Expressive pop-up container with entity header button, native HA Add card picker / vertical-stack support, and hash/path navigation trigger.",
  preview: !0
});
J({
  type: "m3e-tabs-card",
  name: "Tabs Card",
  description: "Flat Material 3 Expressive animated tab pills (up to 4 tabs) with morphing active indicator, 12-column card grid per tab, and native HA drag-and-drop / Add card editor.",
  preview: !0
});
J({
  type: "m3e-remote-card",
  name: "Remote Card",
  description: "Google Home–style Material 3 Expressive TV & Media remote card with gesture touchpad / D-Pad, volume rocker, out-of-the-box multi-platform commands, and custom native buttons & segmented pills.",
  preview: !0,
  getEntitySuggestion: (t, e) => {
    const i = at(e);
    return i !== "remote" && i !== "media_player" ? null : { config: { type: "custom:m3e-remote-card", entity: e } };
  }
});
J({
  type: "m3e-history-card",
  name: "History Card",
  description: "Fitbit–style Material 3 Expressive history card with Week/Month capsule bar carousel, cumulative stats, touch swipe, and multi-sensor line/dot analytics.",
  preview: !0,
  getEntitySuggestion: (t, e) => !Br(t, e) && at(e) !== "counter" ? null : {
    config: {
      type: "custom:m3e-history-card",
      entity: e,
      chart_style: "bar",
      default_range: "M"
    }
  }
});
const Ur = {
  type: "m3e-status-badge",
  name: "Status Badge",
  description: "Compact Material 3 Expressive status badge (Glance Mini, Split Tonal Pill, Minimal Dot, Squircle Alert) for dashboard headers or compact grids.",
  preview: !0,
  getEntitySuggestion: (t, e) => ml.has(at(e)) ? { config: { type: "custom:m3e-status-badge", entity: e } } : null
};
Fr(Ur);
J(Ur);
export {
  Mt as M3EAssistCard,
  ge as M3EGlanceCard,
  et as M3EHistoryCard,
  X as M3ELightCard,
  _e as M3ELightControlCard,
  rt as M3ELightGroupCard,
  dt as M3EMediaBarCard,
  ot as M3EMediaPlayerCard,
  be as M3EPeopleCard,
  nt as M3EPopupCard,
  pt as M3ERemoteCard,
  se as M3ESceneCard,
  ti as M3EStackCard,
  Dt as M3EStatusBadge,
  V as M3EStatusCard,
  zt as M3ETabsCard,
  Rt as M3EThermostatCard,
  yt as M3EToggleCard
};
