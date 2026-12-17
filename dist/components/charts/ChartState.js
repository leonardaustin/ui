import { cloneElement as e } from "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/components/charts/ChartState.tsx
function r({ loading: e, emptyMessage: t = "No data" }, r, i, a = !0) {
	return /* @__PURE__ */ n("span", {
		role: e || a ? "status" : void 0,
		"aria-busy": e,
		className: "flex items-center justify-center text-xs text-text-secondary",
		style: { height: i },
		children: [r && /* @__PURE__ */ n("span", {
			className: "sr-only",
			children: [r, " "]
		}), e ? "Loading…" : t]
	});
}
function i(n, i, a, o, s = !0) {
	return e(o, {
		height: a,
		width: o.props.width ?? "100%"
	}, /* @__PURE__ */ t("foreignObject", {
		width: "100%",
		height: "100%",
		children: r(n, i, a, s)
	}));
}
//#endregion
export { r as chartState, i as svgState };
