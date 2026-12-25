import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { clamp as r } from "../../lib/math.js";
import { Anchor as i } from "../../providers/LinkProvider.js";
import { ResizeHandle as a } from "./ResizeHandle.js";
import { EmptyState as o } from "./EmptyState.js";
import { Toolbar as s } from "./Toolbar.js";
import { useId as c, useLayoutEffect as l, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/ui/SplitPaneLayout.tsx
function p({ children: r, direction: i, sidebar: a, className: o, ref: s, ...c }) {
	return n("SplitPaneLayout", o), t("SplitPaneLayout", "direction", i, "P2"), /* @__PURE__ */ d("div", {
		ref: s,
		...c,
		className: e("ui-split-layout -m-4 md:-m-6", "flex h-[calc(100vh-var(--titlebar-height,0px)-var(--topbar-height)-var(--bottomnav-height))] gap-0 md:h-[calc(100vh-var(--titlebar-height,0px)-var(--topbar-height))]", i === "column" && "flex-col", a && "ui-split-navigation", o),
		children: a ? /* @__PURE__ */ f("div", {
			className: "ui-split-body flex min-w-0 flex-1",
			children: [/* @__PURE__ */ d(v, { ...a }, a.storageKey), r]
		}) : r
	});
}
var m = 260, h = 460, g = 328;
function _(e) {
	let t = e?.parentElement;
	if (!e || !t) return;
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
	t.scrollBy(Math.floor(Math.min(0, n.left - r.left)) || Math.ceil(Math.max(0, n.right - r.right)), Math.floor(Math.min(0, n.top - r.top)) || Math.ceil(Math.max(0, n.bottom - r.bottom)));
}
function v({ label: e, storageKey: t, showResizeHandle: n, search: p, empty: v, items: y }) {
	let b = c(), [x, S] = u(g);
	l(() => {
		if (t) try {
			let e = Number(localStorage.getItem(t));
			if (!e) return;
			S(r(e, m, h));
		} catch {}
	}, [t]);
	function C(e) {
		let n = r(e ?? g, m, h);
		S(n);
		try {
			t && localStorage.setItem(t, String(n));
		} catch {}
	}
	return /* @__PURE__ */ f("nav", {
		id: b,
		"aria-label": e,
		style: { width: x },
		className: "ui-pane-sidebar bg-bg-primary relative flex min-h-0 shrink-0 flex-col",
		children: [
			p && /* @__PURE__ */ d("div", {
				className: "ui-pane-search p-3",
				children: /* @__PURE__ */ d(s, { search: p })
			}),
			/* @__PURE__ */ f("div", {
				className: "ui-pane-links min-w-0 overflow-auto",
				children: [y.map(({ title: e, href: t, current: n, status: r, description: a, badges: o, meta: s }) => /* @__PURE__ */ f(i, {
					ref: n ? _ : void 0,
					href: t,
					"aria-current": n ? "page" : void 0,
					className: "ui-pane-link text-text-primary hover:bg-bg-hover focus-visible:outline-accent block px-3 py-2 text-xs focus-visible:outline-2",
					children: [
						/* @__PURE__ */ f("span", {
							className: "flex items-center gap-2 font-medium",
							children: [/* @__PURE__ */ d("span", {
								className: "truncate",
								children: e
							}), r]
						}),
						a && /* @__PURE__ */ d("span", {
							className: "line-clamp-2 leading-5 text-text-secondary mt-1",
							children: a
						}),
						(o || s) && /* @__PURE__ */ f("span", {
							className: "text-text-tertiary mt-2 flex flex-wrap items-center gap-1.5 text-2xs",
							children: [o, s && /* @__PURE__ */ d("span", {
								className: "ml-auto",
								children: s
							})]
						})
					]
				}, t)), !y.length && v && /* @__PURE__ */ d(o, {
					size: "inline",
					...v
				})]
			}),
			/* @__PURE__ */ d(a, {
				controls: b,
				showGrip: n,
				side: "left",
				label: `Resize ${e}`,
				value: x,
				min: m,
				max: h,
				onResize: C
			})
		]
	});
}
function y({ children: t, padded: r, className: i, ref: a, ...o }) {
	return n("SplitPaneLayout.Main", i), /* @__PURE__ */ d("div", {
		ref: a,
		...o,
		className: e("ui-split-main flex min-h-0 min-w-0 flex-1 flex-col", r ? "overflow-y-auto p-4 md:p-6" : "overflow-hidden", i),
		children: t
	});
}
var b = /*#__PURE__*/ Object.assign(p, { Main: y });
//#endregion
export { b as SplitPaneLayout };
