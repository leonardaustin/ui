import { Inline as e } from "../ui/Inline.js";
import { Text as t } from "../ui/Text.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/components/charts/ChartLegend.tsx
function i({ segments: i }) {
	return /* @__PURE__ */ n(e, {
		gap: 3,
		wrap: !0,
		children: i.map(({ key: i, label: a, color: o, opacity: s }) => /* @__PURE__ */ r(e, {
			align: "center",
			gap: 1,
			children: [/* @__PURE__ */ n("span", {
				"aria-hidden": "true",
				className: "h-2 w-2 rounded-sm",
				style: {
					backgroundColor: o,
					opacity: s
				}
			}), /* @__PURE__ */ n(t, {
				size: "2xs",
				tone: "secondary",
				children: a
			})]
		}, i))
	});
}
//#endregion
export { i as ChartLegend };
