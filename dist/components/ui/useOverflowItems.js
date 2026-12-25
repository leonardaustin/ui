import { cn as e } from "../../lib/cn.js";
import { Badge as t } from "./Badge.js";
import { useLayoutEffect as n, useRef as r, useState as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import { ChevronDown as s } from "lucide-react";
//#region src/components/ui/useOverflowItems.tsx
function c(e, t, a, o, s = !1) {
	let [c, l] = i(Infinity), u = r(null), d = r(!1), f = JSON.stringify(t.map(a)), p = s ? t.findIndex(o) : -1, m = (e, t) => t >= c && t !== p, h = t.filter(m), g = h.length > 0;
	return n(() => {
		let t = e.current, n = t.parentElement, r = Array.from(t.children);
		if (d.current) {
			d.current = !1;
			let e = t.querySelector("[aria-selected=\"true\"], [aria-current=\"page\"]");
			(u.current ?? e ?? t.querySelector("a"))?.focus();
		}
		function i(e) {
			if (e === c) return;
			let t = document.activeElement;
			d.current = r.some((n, r) => r >= e && r !== p && n.contains(t)) || u.current === t, l(e);
		}
		function a() {
			if (!g && t.scrollWidth <= t.clientWidth) {
				i(Infinity);
				return;
			}
			let e = getComputedStyle(n), a = parseFloat(e.columnGap) || 0, o = n.clientWidth - 2 * parseFloat(e.paddingLeft), s = r.map((e) => {
				let t = e.querySelector(".ui-tab-label"), n = t ? t.scrollWidth - t.clientWidth : 0;
				return e.offsetWidth + n + a;
			});
			if (s.reduce((e, t) => e + t, 0) <= o + a) {
				i(Infinity);
				return;
			}
			let c = o - (u.current?.offsetWidth ?? 0) - (s[p] ?? 0), l = 0;
			for (; l < s.length; l++) if (l !== p) {
				if (s[l] > c) break;
				c -= s[l];
			}
			i(l);
		}
		if (a(), typeof ResizeObserver > "u") return;
		let o = new ResizeObserver(a);
		o.observe(n);
		for (let e of r) o.observe(e);
		return u.current && o.observe(u.current), () => o.disconnect();
	}, [
		e,
		f,
		p,
		c,
		g
	]), {
		overflow: h,
		hidden: m,
		moreProps: {
			ref: u,
			className: "ui-nav-tab",
			"aria-current": h.some(o) ? "page" : void 0
		}
	};
}
function l(t, n, r, i, l) {
	let { overflow: u, hidden: d, moreProps: f } = c(t, n, (e) => e.key, (e) => e.key === r, !0), p = u.length > 0;
	return {
		rowClass: e("ui-tabs-row", i ? "ui-segmented-tabs" : "border-border border-b", i && !p && "w-fit"),
		overflow: u,
		hidden: d,
		trigger: p && /* @__PURE__ */ o("button", {
			...f,
			type: "button",
			"aria-label": "More tabs",
			onKeyDown: l,
			className: e(f.className, "font-control cursor-pointer font-medium", i ? "ui-segmented-tab" : "text-text-secondary hover:text-text-primary px-2 py-2 text-xs"),
			children: ["More ", /* @__PURE__ */ a(s, {
				"aria-hidden": "true",
				size: 14
			})]
		}),
		more: f.ref
	};
}
function u({ label: e, icon: n, count: r, countLabel: i }) {
	return {
		label: e,
		icon: n && /* @__PURE__ */ a(n, {
			size: 14,
			"aria-hidden": "true"
		}),
		badge: r == null ? void 0 : /* @__PURE__ */ a(t, {
			tone: "default",
			size: "xs",
			"aria-label": i,
			children: r
		})
	};
}
//#endregion
export { u as menuTab, c as useOverflowItems, l as useTabOverflow };
