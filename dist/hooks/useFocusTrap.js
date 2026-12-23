import { useEffect as e } from "react";
//#region src/hooks/useFocusTrap.ts
var t = "a[href], details > summary:first-of-type, button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", n = null;
function r(e) {
	let t = e.ownerDocument.activeElement;
	return t?.isConnected && !t.matches("body, main, #main-content") && !e.contains(t);
}
function i(e) {
	n = e;
	try {
		e?.focus();
	} finally {
		n = null;
	}
}
function a(n, a, { initialFocusRef: o, returnFocusRef: s } = {}) {
	e(() => {
		let e = n.current;
		if (!a || !e) return;
		let c = e.ownerDocument, l = c.activeElement, u = s?.current, d = () => {
			let n = Array.from(e.querySelectorAll(t)).filter((e) => e.tabIndex >= 0 && !e.matches(":disabled") && !e.closest("[hidden], [inert]") && e.getClientRects().length > 0);
			return n.filter((e) => {
				if (!e.matches("input[type=\"radio\"]")) return !0;
				let t = e;
				if (!t.name) return !0;
				let r = n.filter((e) => e.matches("input[type=\"radio\"]") && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode());
				return t === (r.find((e) => e.checked) ?? r[0]);
			});
		}, f = o?.current;
		f && e.contains(f) ? i(f) : i(d()[0] ?? e);
		let p = (t) => {
			if (t.key !== "Tab") return;
			let n = d();
			if (!n.length) {
				t.preventDefault(), e.focus();
				return;
			}
			let r = n[0], i = n[n.length - 1];
			t.shiftKey && (c.activeElement === r || !n.includes(c.activeElement)) ? (t.preventDefault(), i.focus()) : !t.shiftKey && (c.activeElement === i || !n.includes(c.activeElement)) && (t.preventDefault(), r.focus());
		};
		return c.addEventListener("keydown", p), () => {
			if (c.removeEventListener("keydown", p), e.hasAttribute("data-detail-panel") && r(e)) return;
			let t = u ?? l;
			t?.isConnected && i(t);
		};
	}, [
		a,
		n,
		o,
		s
	]);
}
//#endregion
export { t as FOCUSABLE, n as autoFocusTarget, r as focusLeftPanel, i as focusPanel, a as useFocusTrap };
