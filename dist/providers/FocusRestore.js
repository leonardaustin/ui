import { warnOnce as e } from "../lib/dev.js";
import { FOCUSABLE as t, autoFocusTarget as n, focusLeftPanel as r } from "../hooks/useFocusTrap.js";
import { PageRegistration as i } from "./PageRegistration.js";
import { useUrlAdapter as a } from "./UrlState.js";
import { useContext as o, useLayoutEffect as s, useReducer as c, useRef as l } from "react";
//#region src/providers/FocusRestore.tsx
var u = "[data-detail-panel]", d = "table, ul, ol, [role=list]", f = "[data-row-key]", p = t + ", [data-focus-key], [contenteditable=true]", m = !1, h = (e) => e?.dataset.rowKey, g = (e, t) => Array.from(e.querySelectorAll(t)), _ = (e) => !e.closest("[hidden],[inert],[aria-hidden=true]") && !e.matches(":disabled") && e.getClientRects().length > 0 && getComputedStyle(e).visibility === "visible", v = (e) => g(document, e).findLast(_), y = () => v(u), b = "[aria-modal=true]", x = (e) => e.split("#")[0], S = (e) => /#!?\//.test(e), C = (e) => g(e, t).find((e) => e.tabIndex >= 0 && !e.closest("[data-page-bar],[role=separator]") && _(e)), w = (e) => e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement;
function T(e) {
	return e instanceof Text ? e.data : !(e instanceof HTMLElement) || w(e) || e.isContentEditable ? "" : Array.from(e.childNodes, T).join("");
}
var E = (e) => e.getAttribute("aria-label") ?? T(e.querySelector("caption")), D = {
	a: "link",
	text: "textbox",
	textarea: "textbox",
	tr: "row",
	search: "searchbox",
	select: "combobox",
	number: "spinbutton"
};
function O(e) {
	let t = e instanceof HTMLInputElement ? e.type : e.localName, n = e.getAttribute("role") ?? D[t] ?? t, r = e.getAttribute("aria-labelledby")?.split(/\s+/).map((e) => T(document.getElementById(e))).join(" "), i = w(e) || e instanceof HTMLSelectElement ? Array.from(e.labels ?? [], T).join(" ") : "";
	return {
		role: n,
		name: (r || e.getAttribute("aria-label") || i || (e instanceof HTMLSelectElement ? "" : T(e)) || e.title).trim().replace(/\s+/g, " ")
	};
}
function k(e, t) {
	let { role: n, name: r } = O(e);
	return n === t.role && r === t.name && _(e);
}
function A(e, t) {
	let n = e.closest(f), r = e.closest(d), i = n && r ? g(r, f) : [], a = n ? i.indexOf(n) : -1, o = O(e), s = 0, c = n ?? r ?? t, l = document.createTreeWalker(c, NodeFilter.SHOW_ELEMENT);
	for (l.currentNode = e; l.previousNode() && l.currentNode !== c;) {
		let e = l.currentNode;
		e.matches(p) && k(e, o) && s++;
	}
	let m = w(e) ? e.selectionStart : null;
	return {
		explicit: e.dataset.focusKey,
		id: e.id,
		panel: t.matches(u),
		collection: r ? g(t, d).indexOf(r) : void 0,
		collectionName: r && E(r),
		row: h(n),
		index: a,
		next: h(i[a + 1]),
		previous: h(i[a - 1]),
		...o,
		position: e === c ? -1 : s,
		positional: r && e !== c ? g(c, p).indexOf(e) : -1,
		caret: m,
		selected: w(e) && m === 0 && !!e.selectionEnd && e.selectionEnd === e.value.length
	};
}
function j(e, t, n) {
	if (t.explicit !== void 0) {
		let n = g(e, "[data-focus-key]").find((e) => e.dataset.focusKey === t.explicit && _(e));
		if (n) return n;
	}
	let r = t.collection === void 0 ? [] : g(e, d), i = r[t.collection ?? -1], a = t.collectionName && (!i || E(i) !== t.collectionName) ? r.find((e) => E(e) === t.collectionName) : i, o = a ? g(a, f) : [], s = (e) => {
		let n = (t) => h(t) === e && _(t), r = o[t.index];
		return r && n(r) ? r : o.find(n);
	}, c = t.row === void 0 ? t.collection === void 0 ? e : a : s(t.row);
	if (c) {
		let e = t.id && document.getElementById(t.id);
		if (e && c.contains(e) && _(e)) return e;
		if (t.position === -1 && _(c)) return c;
		let r = g(c, p), i = r.filter((e) => k(e, t)), a = i[t.position] ?? i[0];
		if (a) return a;
		let o = r[t.positional];
		if (n && o && _(o)) return o;
	}
	if (!n || !a || !_(a)) return;
	let l = s(t.next) ?? s(t.previous);
	if (!l) return a;
	let u = l.querySelector("[data-row-primary] :is(a,button)");
	return u && _(u) ? u : C(l) ?? l;
}
function M(e, t) {
	e.matches("a[href], details > summary:first-of-type, button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex=\"-1\"]), [tabindex]") || (e.tabIndex = -1), e.focus({ preventScroll: !0 }), w(e) && e.selectionStart != null && t?.caret != null && (t.selected ? e.select() : e.setSelectionRange(t.caret, t.caret)), e.scrollIntoView({
		block: "nearest",
		inline: "nearest"
	});
}
function N(e, t) {
	let i = () => typeof t == "string" ? document.querySelector(t) : t ?? document.getElementById("main-content") ?? document.querySelector("main"), a = /* @__PURE__ */ new Map(), o, s, c, l = location.href;
	function d(e) {
		let t = {
			...a.get(o),
			...e
		};
		a.delete(o), a.set(o, t), a.size > 50 && a.delete(a.keys().next().value);
	}
	let m, _, T = 0, E = !1;
	function D() {
		cancelAnimationFrame(T), T = 0, E = !1;
	}
	function O(e) {
		if (!(e instanceof Element)) return;
		let t = e.closest(p), n = t?.closest(u) ?? i();
		t && n?.contains(t) && t !== n && d({ target: A(t, n) });
	}
	function k(t) {
		let r = y();
		if (r && !m) {
			let { target: e, opener: t } = a.get(o) ?? {};
			e && !e.panel && !(E && t) && d({ opener: e });
		}
		if (m = r, E && t.target === n) return;
		D(), e && (s = location.pathname, o = s + c), O(t.target);
		let l = i();
		_ = t.type === "click" && l && t.target instanceof Element && l.contains(t.target) && t.target.closest("button") ? new Set(g(l, f).map(h)) : void 0;
	}
	function N() {
		let t = l;
		if (l = location.href, e && t !== l && x(t) === x(l) && !S(t) && !S(l)) return;
		let n = document.activeElement;
		n instanceof HTMLElement && w(n) && O(n), D(), E = !0, e?.();
	}
	let P = new AbortController(), { signal: F } = P;
	window.addEventListener("popstate", N, {
		capture: !0,
		signal: F
	});
	for (let e of ["focusin", "click"]) document.addEventListener(e, k, {
		capture: !0,
		signal: F
	});
	for (let e of [
		"keydown",
		"pointerdown",
		"wheel"
	]) document.addEventListener(e, D, {
		capture: !0,
		signal: F
	});
	let I = new MutationObserver(() => {
		location.href !== l && e?.();
	});
	e && I.observe(document.body, {
		childList: !0,
		subtree: !0
	});
	let L = !1;
	function R(t, n, p) {
		if (e && E && n !== location.search) return;
		l = location.href, L = p;
		let x = m;
		m = y(), c = n;
		let S = t + n;
		if (o === S && (!e || !E || T)) return;
		let w = E && !T;
		D();
		let k = o === void 0;
		x && d({ open: !0 });
		let A = a.get(o), N = s === t;
		s = t, o = S;
		let P = document.activeElement, F = N && x && !m, { target: I, open: R } = a.get(S) ?? {}, z = F && !I?.panel ? A?.opener ?? I : I, B = _;
		if (_ = void 0, !w && (!F || r(x))) {
			if (m && d({ opener: A?.target?.panel ? A.opener : A?.target }), k) return;
			let e = i();
			if (N && !m && B && e && P?.matches("button")) {
				let t = g(e, f), n = t.filter((e) => !B.has(h(e))), r = t.length === B.size + 1 && n.length === 1 && n[0].querySelector("[data-row-primary] :is(a,button)");
				if (r) return O(r);
			}
			(!m || m.contains(P)) && O(P), !N && !m && (T = requestAnimationFrame(() => {
				e && document.activeElement === document.body && !y() && M(e.querySelector("h1") ?? e);
			}));
			return;
		}
		E = !0;
		let V = performance.now() + 1e3;
		function H() {
			let e = y();
			m = e;
			let t = performance.now() >= V, n = v(b);
			if (n && !n.matches(u)) return D();
			let r = e && (e.matches(b) || !z || z.panel), a = r ? e : !e && R && !t ? null : i(), o = a && z && z.panel === !!r && j(a, z, t);
			if (!t && (!a || !o && (r ? z?.panel : z || !L))) {
				T = requestAnimationFrame(H);
				return;
			}
			if (D(), !a) return;
			let s = a.querySelector(r ? "h1,h2,h3,[role=heading]" : "h1");
			M(o || (r ? s || C(a) : C(a) || s) || a, o && !t ? z : void 0);
		}
		F && !w ? H() : T = requestAnimationFrame(H);
	}
	return {
		commit: R,
		disconnect() {
			D(), P.abort(), I.disconnect();
		}
	};
}
function P({ root: t } = {}) {
	let { search: n } = a(), r = o(i), u = !r, [, d] = c((e) => e + 1, 0), f = l(null);
	return s(() => {
		if (m) return e("FocusRestore", "[ui/FocusRestore] Mount only one instance.");
		m = !0;
		let n = N(u ? d : void 0, t);
		return f.current = n, () => {
			n.disconnect(), m = !1, f.current = null;
		};
	}, [t, u]), s(() => {
		f.current?.commit(r?.currentPath ?? location.pathname, n, r?.hasPage ?? !0);
	}), null;
}
//#endregion
export { P as FocusRestore };
