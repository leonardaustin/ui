import { Stack as e } from "../ui/Stack.js";
import { Text as t } from "../ui/Text.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/components/charts/WaterfallChart.tsx
function i({ items: i, duration: a, formatDuration: o, selectedId: s, onSelect: c, label: l }) {
	let u = a > 0 ? 100 / a : 0;
	return /* @__PURE__ */ r("div", {
		className: "ui-waterfall",
		role: "group",
		"aria-label": l,
		children: [/* @__PURE__ */ r("div", {
			className: "ui-waterfall-row",
			children: [
				/* @__PURE__ */ n(t, {
					tone: "secondary",
					children: l
				}),
				/* @__PURE__ */ n(t, {
					tone: "muted",
					children: o(0)
				}),
				/* @__PURE__ */ n(t, {
					tone: "muted",
					children: o(a)
				})
			]
		}), i.map((i) => {
			let a = i.id === s;
			return /* @__PURE__ */ r("button", {
				type: "button",
				className: "ui-waterfall-row",
				"aria-pressed": a,
				onClick: () => c(a ? void 0 : i.id),
				children: [
					/* @__PURE__ */ r(e, {
						as: "span",
						children: [/* @__PURE__ */ n(t, {
							wrap: "truncate",
							title: i.label,
							children: i.label
						}), i.description && /* @__PURE__ */ n(t, {
							tone: "muted",
							size: "2xs",
							wrap: "truncate",
							children: i.description
						})]
					}),
					/* @__PURE__ */ n("span", {
						className: "ui-waterfall-track",
						children: /* @__PURE__ */ n("span", {
							"data-error": i.error || void 0,
							style: {
								marginInlineStart: i.offset * u + "%",
								width: i.duration * u + "%"
							}
						})
					}),
					/* @__PURE__ */ r(t, {
						tone: i.error ? "danger" : "secondary",
						children: [i.error && "Error · ", o(i.duration)]
					})
				]
			}, i.id);
		})]
	});
}
//#endregion
export { i as WaterfallChart };
