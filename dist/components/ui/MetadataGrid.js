import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { columnTemplate as r, responsiveStyle as i, spacingStyle as a } from "../../lib/layout.js";
import { Fragment as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/MetadataGrid.tsx
var l = "ui-metadata-stripe rounded-md px-2 py-1.5";
function u(e, t) {
	return i("stripe", t, (t) => Math.floor(e / t) % 2 == 0 ? "var(--ui-metadata-stripe-color, var(--bg-tertiary))" : "transparent", 1);
}
function d({ items: d, variant: f, columns: p = 1, gap: m = 3, striped: h = !1, className: g, ref: _, ...v }) {
	n("MetadataGrid", g), t("MetadataGrid", "variant", f, "Y3");
	let y = _, b = "fit-content(40%) minmax(0, 1fr)";
	return f === "grid" ? /* @__PURE__ */ s("dl", {
		...v,
		ref: y,
		className: e("ui-grid text-xs", g),
		style: {
			...i("columns", p, r, 1),
			...h ? a(m, void 0, 0) : a(m)
		},
		children: d.map((t, n) => /* @__PURE__ */ c("div", {
			className: h ? l : void 0,
			style: h ? u(n, p) : void 0,
			children: [/* @__PURE__ */ s("dt", {
				className: "text-text-tertiary font-label",
				children: t.label
			}), /* @__PURE__ */ s("dd", {
				className: e((typeof t.value == "string" || typeof t.value == "number") && "text-text-primary font-data"),
				children: t.value
			})]
		}, t.label))
	}) : h ? /* @__PURE__ */ s("dl", {
		...v,
		ref: y,
		className: e("gap-x-3 text-xs", g),
		style: {
			display: "grid",
			gridTemplateColumns: b,
			overflowWrap: "anywhere"
		},
		children: d.map((e, t) => /* @__PURE__ */ c("div", {
			className: l,
			style: {
				...u(t, 1),
				display: "grid",
				gridColumn: "1 / -1",
				gridTemplateColumns: "subgrid"
			},
			children: [/* @__PURE__ */ s("dt", {
				className: "text-text-tertiary font-label",
				children: e.label
			}), typeof e.value == "string" || typeof e.value == "number" ? /* @__PURE__ */ s("dd", {
				className: "text-text-primary font-data",
				children: e.value
			}) : /* @__PURE__ */ s("dd", { children: e.value })]
		}, e.label))
	}) : /* @__PURE__ */ s("dl", {
		...v,
		ref: y,
		className: e("gap-x-3 gap-y-2 text-xs", g),
		style: {
			display: "grid",
			gridTemplateColumns: b,
			overflowWrap: "anywhere"
		},
		children: d.map((e) => /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("dt", {
			className: "text-text-tertiary font-label",
			children: e.label
		}), typeof e.value == "string" || typeof e.value == "number" ? /* @__PURE__ */ s("dd", {
			className: "text-text-primary font-data",
			children: e.value
		}) : /* @__PURE__ */ s("dd", { children: e.value })] }, e.label))
	});
}
//#endregion
export { d as MetadataGrid };
