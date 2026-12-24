import { placePopup as e, roomOnSide as t } from "../lib/anchorPlacement.js";
import { titleBarHeight as n } from "../lib/titleBarHeight.js";
import { useLayoutEffect as r, useRef as i } from "react";
//#region src/hooks/useAnchoredPopup.ts
function a(e, t) {
	let n = {
		left: Math.max(e.left, t.left),
		top: Math.max(e.top, t.top),
		right: Math.min(e.right, t.right),
		bottom: Math.min(e.bottom, t.bottom)
	};
	return n.left < n.right && n.top < n.bottom ? n : null;
}
function o(e, t) {
	let n = a(e.getBoundingClientRect(), t), r = e.ownerDocument.defaultView;
	for (let t = e.parentElement; n && t && t !== e.ownerDocument.documentElement; t = t.parentElement) {
		let e = r?.getComputedStyle(t);
		e && (e.overflowX !== "visible" || e.overflowY !== "visible") && (n = a(n, t.getBoundingClientRect()));
	}
	return n !== null;
}
function s(e) {
	let t = e.createElement("div");
	return t.setAttribute("aria-hidden", "true"), t.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", t;
}
function c(e) {
	let t = null;
	return {
		measure() {
			let n = e.parentElement;
			if (!n) return {
				left: 0,
				top: 0
			};
			t?.parentElement !== n && (t?.remove(), t = s(e.ownerDocument), n.appendChild(t));
			let { left: r, top: i } = t.getBoundingClientRect();
			return {
				left: r,
				top: i
			};
		},
		release() {
			t?.remove(), t = null;
		}
	};
}
var l = (e, t) => e.length !== t.length || e.some((e, n) => Math.abs(e - t[n]) > .5);
function u(a, s, u, { side: d, align: f = "center", gap: p = 4, margin: m = 8, onAnchorHidden: h, matchAnchorWidth: g = !1, flip: _ = !0, minSize: v = 120 }) {
	let y = i(h);
	r(() => {
		y.current = h;
	}), r(() => {
		let r = u.current;
		if (!a || !r) return;
		let i = r.ownerDocument, h = i.defaultView ?? window, b = c(r), x = [], S = (e) => {
			let t = e.getBoundingClientRect(), n = b.measure();
			return [
				t.left,
				t.top,
				t.width,
				t.height,
				n.left,
				n.top
			];
		}, C = (a) => {
			let c = s.current;
			if (!c) return;
			let l = i.documentElement, u = {
				left: 0,
				top: n(i),
				right: l.clientWidth || h.innerWidth,
				bottom: l.clientHeight || h.innerHeight
			};
			if (a && y.current && !o(c, u)) {
				y.current();
				return;
			}
			let b = c.getBoundingClientRect();
			if (g) {
				let e = c instanceof HTMLElement ? c.offsetWidth : b.width;
				r.style.width = `${e}px`;
			}
			let C = d === "top" || d === "bottom";
			if (C && _) {
				let e = u.bottom - u.top - 2 * m;
				r.style.setProperty("--ui-popup-available-height", `${Math.max(0, e)}px`);
			}
			if (!_) {
				let e = t(b, u, d) - p - m;
				r.style[C ? "maxHeight" : "maxWidth"] = `${Math.max(Math.floor(e), v)}px`;
			}
			let w = e(d, b, {
				size: {
					width: r.offsetWidth,
					height: r.offsetHeight
				},
				bounds: u,
				margin: m,
				gap: p,
				align: f,
				flip: _
			});
			x = S(c), r.style.left = `${w.left - x[4]}px`, r.style.top = `${w.top - x[5]}px`, r.dataset.side = w.side;
		}, w = () => {
			let e = s.current;
			e && l(S(e), x) && C(!1);
		}, T = 0, E = () => {
			w(), T = h.requestAnimationFrame(E);
		}, D = (e) => {
			e.target instanceof Node && r.contains(e.target) || C(!0);
		}, O = () => C(!0);
		C(!1), h.addEventListener("resize", O), h.addEventListener("scroll", D, !0);
		let k = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => C(!1));
		return k?.observe(r), s.current && k?.observe(s.current), i.addEventListener("animationend", w, !0), i.addEventListener("transitionend", w, !0), T = h.requestAnimationFrame(E), () => {
			h.removeEventListener("resize", O), h.removeEventListener("scroll", D, !0), i.removeEventListener("animationend", w, !0), i.removeEventListener("transitionend", w, !0), h.cancelAnimationFrame(T), k?.disconnect(), b.release(), _ || (r.style.maxHeight = "", r.style.maxWidth = "");
		};
	}, [
		a,
		s,
		u,
		d,
		f,
		p,
		m,
		g,
		_,
		v
	]);
}
function d(e, t, a, o) {
	let s = i(o);
	r(() => {
		s.current = o;
	}), r(() => {
		let r = a.current;
		if (!e || !r) return;
		let i = r.ownerDocument, o = i.defaultView ?? window, u = c(r), d = [], f = () => {
			let e = t.current;
			if (!e) return;
			let a = e.getBoundingClientRect(), c = u.measure(), f = [
				a.left,
				a.top,
				a.width,
				a.height,
				c.left,
				c.top
			];
			if (!l(f, d)) return;
			d = f;
			let p = i.documentElement.clientWidth || o.innerWidth, m = s.current(a, p, n(i));
			r.style.left = `${m.left - c.left}px`, r.style.top = `${m.top - c.top}px`, m.width !== void 0 && (r.style.width = `${m.width}px`);
		};
		f();
		let p = 0, m = () => {
			f(), p = o.requestAnimationFrame(m);
		};
		return p = o.requestAnimationFrame(m), () => {
			o.cancelAnimationFrame(p), u.release();
		};
	}, [
		e,
		t,
		a
	]);
}
//#endregion
export { u as useAnchoredPopup, d as useFixedPopupAt };
