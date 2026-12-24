import { jsx as e, jsxs as t } from "react/jsx-runtime";
//#region src/components/charts/BarGradient.tsx
function n({ id: n, color: r, horizontal: i = !1 }) {
	return /* @__PURE__ */ t("linearGradient", {
		id: n,
		x1: i ? "100%" : "0%",
		y1: "0%",
		x2: "0%",
		y2: i ? "0%" : "100%",
		children: [
			/* @__PURE__ */ e("stop", {
				offset: "0%",
				stopColor: `color-mix(in srgb, ${r} 65%, var(--text-primary))`
			}),
			/* @__PURE__ */ e("stop", {
				offset: "2%",
				stopColor: r
			}),
			/* @__PURE__ */ e("stop", {
				offset: "100%",
				stopColor: r,
				stopOpacity: .18
			})
		]
	});
}
//#endregion
export { n as BarGradient };
