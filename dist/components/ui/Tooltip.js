import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Fragment as n, cloneElement as r, isValidElement as i, useCallback as a, useEffect as o, useId as s, useState as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/components/ui/Tooltip.tsx
var d = {
	top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
	bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
	left: "right-full top-1/2 -translate-y-1/2 mr-2",
	right: "left-full top-1/2 -translate-y-1/2 ml-2"
};
function f(e, t) {
	if (typeof e == "function") {
		let n = e(t);
		return typeof n == "function" ? n : () => e(null);
	}
	return e && (e.current = t), () => {
		e && (e.current = null);
	};
}
function p(t, n) {
	let r = { ...t };
	for (let [i, a] of Object.entries(n)) {
		if (a === void 0) continue;
		let n = t[i];
		if (/^on[A-Z]/.test(i) && typeof n == "function" && typeof a == "function") r[i] = (...e) => {
			n(...e), a(...e);
		};
		else if (i === "className") r[i] = e(n, a);
		else if (i === "id" && typeof n == "string" && n) continue;
		else i === "aria-describedby" ? r[i] = [n, a].filter(Boolean).join(" ") : r[i] = a;
	}
	return r;
}
function m({ element: e, merged: t, ...n }) {
	return r(e, {
		...t,
		...n
	});
}
var h = (e, t) => t instanceof Node && e.contains(t);
function g({ content: r, placement: g = "top", children: _, ref: v, ...y }) {
	t("Tooltip", y.className);
	let [b, x] = c(!1), S = !!r && b, C = s();
	o(() => {
		if (!S) return;
		let e = (e) => {
			e.key === "Escape" && (e.preventDefault(), x(!1));
		};
		return document.addEventListener("keydown", e, !0), () => document.removeEventListener("keydown", e, !0);
	}, [S]);
	let w = i(_) && _.type !== n ? _ : null, T = w?.props.ref, E = a((e) => {
		if (!e) return;
		let t = [f(T, e), f(v, e)];
		return () => t.forEach((e) => e());
	}, [T, v]), D = {
		onMouseOver: (e) => {
			let { currentTarget: t, target: n, relatedTarget: r } = e;
			h(t, n) && !h(t, r) && x(!0);
		},
		onMouseOut: (e) => {
			h(e.currentTarget, e.relatedTarget) || x(!1);
		},
		onFocus: (e) => {
			x(h(e.currentTarget, e.target));
		},
		onBlur: () => x(!1)
	}, O = w ? /* @__PURE__ */ l(m, {
		element: w,
		merged: p(w.props, {
			...y,
			"aria-describedby": [y["aria-describedby"], r && C].filter(Boolean).join(" ") || void 0
		}),
		ref: E
	}) : _;
	return /* @__PURE__ */ u("div", {
		...w ? D : p(D, y),
		ref: w ? void 0 : E,
		className: e("relative inline-flex", !w && y.className),
		children: [O, S && /* @__PURE__ */ l("div", {
			id: C,
			className: e("text-2xs absolute z-50 px-2 py-1 font-medium whitespace-nowrap", "ui-glass ui-glass-popover bg-bg-tertiary text-text-primary border-border rounded border shadow-md", "animate-fade-in pointer-events-none", d[g]),
			role: "tooltip",
			children: r
		})]
	});
}
//#endregion
export { g as Tooltip };
