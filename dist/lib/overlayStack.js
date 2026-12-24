//#region src/lib/overlayStack.ts
function e(e) {
	return { parent: e };
}
var t = [];
function n(e, t) {
	for (let n = t.parent; n; n = n.parent) if (n === e) return !0;
	return !1;
}
function r(e) {
	if (e.key !== "Escape" || e.defaultPrevented) return;
	let n = e.currentTarget;
	for (let r = t.length - 1; r >= 0; r--) {
		let { doc: i, onEscape: a } = t[r];
		if (i === n && a) {
			a(e);
			return;
		}
	}
}
var i = (e) => t.some((t) => t.doc === e && t.onEscape);
function a(e, a, o = document) {
	let s = {
		node: e,
		doc: o,
		onEscape: a
	};
	a && !i(o) && o.addEventListener("keydown", r);
	let c = t.findIndex((t) => n(e, t.node));
	return c === -1 ? t.push(s) : t.splice(c, 0, s), () => {
		let e = t.indexOf(s);
		e !== -1 && (t.splice(e, 1), i(o) || o.removeEventListener("keydown", r));
	};
}
var o = /* @__PURE__ */ new WeakMap();
function s(e, r, i, a) {
	let s = r.ownerDocument, c = o.get(s) ?? [];
	o.set(s, c);
	let l = t.map((e) => e.node), u = l.indexOf(e), d = c.findIndex((e) => l.indexOf(e.node) > u), f = c[d], p = {
		node: e,
		opener: s.activeElement
	};
	return f && n(e, f.node) && !r.contains(f.opener) && (p.opener = f.opener, f.opener = i()), c.splice(d < 0 ? c.length : d, 0, p), () => {
		let n = c.indexOf(p);
		c.splice(n, 1);
		let i = c[n], o = a ?? p.opener, s = o?.isConnected ? o : p.fallback;
		if (!i) return s;
		r.contains(i.opener) && !t.some((t) => t.node === e) && (i.opener = s ?? null), i.fallback = s;
	};
}
function c(e, t) {
	return o.get(t)?.at(-1)?.node === e;
}
var l = /* @__PURE__ */ new Map();
function u(e = document) {
	let t = l.get(e);
	t || (t = {
		count: 0,
		overflow: e.body.style.overflow
	}, l.set(e, t), e.body.style.overflow = "hidden"), t.count++;
	let n = !1;
	return () => {
		if (n) return;
		n = !0;
		let t = l.get(e);
		t && (t.count--, !(t.count > 0) && (l.delete(e), e.body.style.overflow = t.overflow));
	};
}
//#endregion
export { e as createOverlayNode, c as isTopTrap, u as lockBodyScroll, a as pushOverlay, s as trapOverlay };
