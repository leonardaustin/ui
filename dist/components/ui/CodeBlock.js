import { CopyButton as e } from "./CopyButton.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/components/ui/CodeBlock.tsx
function r({ code: r, language: i, copyLabel: a = "Copy code", onCopy: o, wrap: s, lineNumbers: c, maxHeight: l, label: u }) {
	let d = c ? r.split("\n") : void 0;
	return /* @__PURE__ */ n("div", {
		className: "ui-code-block",
		children: [/* @__PURE__ */ t("pre", {
			tabIndex: 0,
			role: u ? "region" : void 0,
			"aria-label": u,
			"data-wrap": s || void 0,
			style: { maxHeight: l },
			children: /* @__PURE__ */ t("code", {
				"data-language": i,
				style: d ? {
					display: "block",
					paddingInlineStart: String(d.length).length + 2 + "ch"
				} : void 0,
				children: d ? d.map((e, r) => /* @__PURE__ */ n("span", {
					className: "ui-code-line",
					children: [
						/* @__PURE__ */ t("span", {
							"aria-hidden": "true",
							"data-line": r + 1
						}),
						e,
						r < d.length - 1 && "\n"
					]
				}, r)) : r
			})
		}), /* @__PURE__ */ t(e, {
			value: r,
			label: a,
			iconOnly: !0,
			onCopy: o
		})]
	});
}
//#endregion
export { r as CodeBlock };
