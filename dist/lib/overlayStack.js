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
var o = /* @__PURE__ */ new Set();
function s(e) {
	return o.add(e), () => void o.delete(e);
}
function c(e, n) {
	return t.filter((e) => e.doc === n && o.has(e.node)).at(-1)?.node === e;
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
