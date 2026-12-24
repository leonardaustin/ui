import { useEffect as e } from "react";
//#region src/hooks/useFocusTrap.ts
var t = "a[href], details > summary:first-of-type, button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", n = (e) => e.tabIndex >= 0 && !e.matches(":disabled") && !e.closest("[hidden], [inert]") && e.getClientRects().length > 0, r = null;
function i(e) {
	let t = e.ownerDocument.activeElement;
	return t?.isConnected && !t.matches("body, main, #main-content") && !e.contains(t);
}
function a(e) {
	r = e;
	try {
		e?.focus();
	} finally {
		r = null;
	}
}
function o(r, o, { initialFocusRef: s, returnFocusRef: c } = {}) {
	e(() => {
		let e = r.current;
		if (!o || !e) return;
		let l = e.ownerDocument, u = l.activeElement, d = c?.current, f = () => {
			let r = Array.from(e.querySelectorAll(t)).filter(n);
			return r.filter((e) => {
				if (!e.matches("input[type=\"radio\"]")) return !0;
				let t = e;
				if (!t.name) return !0;
				let n = r.filter((e) => e.matches("input[type=\"radio\"]") && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode());
				return t === (n.find((e) => e.checked) ?? n[0]);
			});
		}, p = s?.current;
		p && e.contains(p) ? a(p) : a(f()[0] ?? e);
		let m = (t) => {
			if (t.key !== "Tab") return;
			let n = f();
			if (!n.length) {
				t.preventDefault(), e.focus();
				return;
			}
			let r = n[0], i = n[n.length - 1];
			t.shiftKey && (l.activeElement === r || !n.includes(l.activeElement)) ? (t.preventDefault(), i.focus()) : !t.shiftKey && (l.activeElement === i || !n.includes(l.activeElement)) && (t.preventDefault(), r.focus());
		};
		return l.addEventListener("keydown", m), () => {
			if (l.removeEventListener("keydown", m), e.hasAttribute("data-detail-panel") && i(e)) return;
			let t = d ?? u;
			t?.isConnected && a(t);
		};
	}, [
		o,
		r,
		s,
		c
	]);
}
//#endregion
export { t as FOCUSABLE, r as autoFocusTarget, n as canTakeFocus, i as focusLeftPanel, a as focusPanel, o as useFocusTrap };
