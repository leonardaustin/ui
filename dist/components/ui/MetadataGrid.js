import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useSurface as r } from "../../providers/SurfaceContext.js";
import { columnTemplate as i, responsiveStyle as a, spacingStyle as o } from "../../lib/layout.js";
import { Fragment as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/ui/MetadataGrid.tsx
var u = "ui-metadata-stripe rounded-md px-2 py-1.5";
function d(e, t) {
	return a("stripe", t, (t) => Math.floor(e / t) % 2 == 0 ? "var(--ui-metadata-stripe-color, var(--bg-tertiary))" : "transparent", 1);
}
function f({ items: f, variant: p, columns: m = 1, gap: h = 3, striped: g = !1, className: _, ref: v, ...y }) {
	n("MetadataGrid", _), t("MetadataGrid", "variant", p, "Y3");
	let b = v, x = r() === "detail-panel" ? "min(6.25rem, 40%) minmax(0, 1fr)" : "fit-content(40%) minmax(0, 1fr)";
	return p === "grid" ? /* @__PURE__ */ c("dl", {
		...y,
		ref: b,
		className: e("ui-grid text-xs", _),
		style: {
			...a("columns", m, i, 1),
			...g ? o(h, void 0, 0) : o(h)
		},
		children: f.map((t, n) => /* @__PURE__ */ l("div", {
			className: g ? u : void 0,
			style: g ? d(n, m) : void 0,
			children: [/* @__PURE__ */ c("dt", {
				className: "text-text-tertiary font-label",
				children: t.label
			}), /* @__PURE__ */ c("dd", {
				className: e((typeof t.value == "string" || typeof t.value == "number") && "text-text-primary font-data"),
				children: t.value
			})]
		}, t.label))
	}) : g ? /* @__PURE__ */ c("dl", {
		...y,
		ref: b,
		className: e("gap-x-3 text-xs", _),
		style: {
			display: "grid",
			gridTemplateColumns: x,
			overflowWrap: "anywhere"
		},
		children: f.map((e, t) => /* @__PURE__ */ l("div", {
			className: u,
			style: {
				...d(t, 1),
				display: "grid",
				gridColumn: "1 / -1",
				gridTemplateColumns: "subgrid"
			},
			children: [/* @__PURE__ */ c("dt", {
				className: "text-text-tertiary font-label",
				children: e.label
			}), typeof e.value == "string" || typeof e.value == "number" ? /* @__PURE__ */ c("dd", {
				className: "text-text-primary font-data",
				children: e.value
			}) : /* @__PURE__ */ c("dd", { children: e.value })]
		}, e.label))
	}) : /* @__PURE__ */ c("dl", {
		...y,
		ref: b,
		className: e("gap-x-3 gap-y-2 text-xs", _),
		style: {
			display: "grid",
			gridTemplateColumns: x,
			overflowWrap: "anywhere"
		},
		children: f.map((e) => /* @__PURE__ */ l(s, { children: [/* @__PURE__ */ c("dt", {
			className: "text-text-tertiary font-label",
			children: e.label
		}), typeof e.value == "string" || typeof e.value == "number" ? /* @__PURE__ */ c("dd", {
			className: "text-text-primary font-data",
			children: e.value
		}) : /* @__PURE__ */ c("dd", { children: e.value })] }, e.label))
	});
}
//#endregion
export { f as MetadataGrid };
