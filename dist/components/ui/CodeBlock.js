import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { CopyButton as r } from "./CopyButton.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/CodeBlock.tsx
function o({ code: o, language: s, copyLabel: c = "Copy code", onCopy: l, wrap: u, lineNumbers: d, maxHeight: f, label: p, className: m, ...h }) {
	n("CodeBlock", m), t("CodeBlock", "label", p, "A1");
	let g = d ? o.split("\n") : void 0;
	return /* @__PURE__ */ a("div", {
		...h,
		className: e("ui-code-block", m),
		children: [/* @__PURE__ */ i("pre", {
			tabIndex: 0,
			role: p ? "region" : void 0,
			"aria-label": p,
			"data-wrap": u || void 0,
			style: { maxHeight: f },
			children: /* @__PURE__ */ i("code", {
				"data-language": s,
				style: g ? {
					display: "block",
					paddingInlineStart: String(g.length).length + 2 + "ch"
				} : void 0,
				children: g ? g.map((e, t) => /* @__PURE__ */ a("span", {
					className: "ui-code-line",
					children: [
						/* @__PURE__ */ i("span", {
							"aria-hidden": "true",
							"data-line": t + 1
						}),
						e,
						t < g.length - 1 && "\n"
					]
				}, t)) : o
			})
		}), /* @__PURE__ */ i(r, {
			value: o,
			label: c,
			iconOnly: !0,
			onCopy: l
		})]
	});
}
//#endregion
export { o as CodeBlock };
