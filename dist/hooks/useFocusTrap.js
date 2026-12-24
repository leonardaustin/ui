import { isTopTrap as e, trapOverlay as t } from "../lib/overlayStack.js";
import { useOverlayEscape as n } from "./useOverlayStack.js";
import { useEffect as r } from "react";
//#region src/hooks/useFocusTrap.ts
var i = "a[href], details > summary:first-of-type, button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", a = (e) => e.tabIndex >= 0 && !e.matches(":disabled") && !e.closest("[hidden], [inert]") && e.getClientRects().length > 0, o = null;
function s(e) {
	let t = e.ownerDocument.activeElement;
	return t?.isConnected && !t.matches("body, main, #main-content") && !e.contains(t);
}
function c(e) {
	o = e;
	try {
		e?.focus();
	} finally {
		o = null;
	}
}
function l(e, t, r) {
	u(n(t, null, e), e, t, r);
}
function u(n, o, l, { initialFocusRef: u, returnFocusRef: d } = {}) {
	r(() => {
		let r = o.current;
		if (!l || !r) return;
		let f = r.ownerDocument, p = () => {
			let e = Array.from(r.querySelectorAll(i)).filter(a);
			return e.filter((t) => {
				if (!t.matches("input[type=\"radio\"]")) return !0;
				let n = t;
				if (!n.name) return !0;
				let r = e.filter((e) => e.matches("input[type=\"radio\"]") && e.name === n.name && e.form === n.form && e.getRootNode() === n.getRootNode());
				return n === (r.find((e) => e.checked) ?? r[0]);
			});
		}, m = () => {
			let e = u?.current;
			return e && r.contains(e) ? e : p()[0] ?? r;
		}, h = t(n, r, m, d?.current);
		e(n, f) && c(m());
		let g = (t) => {
			if (t.key !== "Tab" || !e(n, f)) return;
			let i = p();
			if (!i.length) {
				t.preventDefault(), r.focus();
				return;
			}
			let a = i[0], o = i[i.length - 1];
			t.shiftKey && (f.activeElement === a || !i.includes(f.activeElement)) ? (t.preventDefault(), o.focus()) : !t.shiftKey && (f.activeElement === o || !i.includes(f.activeElement)) && (t.preventDefault(), a.focus());
		};
		return f.addEventListener("keydown", g), () => {
			let e = h();
			f.removeEventListener("keydown", g), !(r.hasAttribute("data-detail-panel") && s(r)) && e?.isConnected && c(e);
		};
	}, [
		n,
		l,
		o,
		u,
		d
	]);
}
//#endregion
export { i as FOCUSABLE, o as autoFocusTarget, a as canTakeFocus, s as focusLeftPanel, c as focusPanel, l as useFocusTrap, u as useOverlayFocusTrap };
