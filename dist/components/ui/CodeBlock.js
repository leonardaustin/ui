import { CopyButton as e } from "./CopyButton.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/components/ui/CodeBlock.tsx
function r({ code: r, language: i, copyLabel: a = "Copy code", onCopy: o, wrap: s }) {
	return /* @__PURE__ */ n("div", {
		className: "ui-code-block",
		children: [/* @__PURE__ */ t("pre", {
			tabIndex: 0,
			"data-wrap": s || void 0,
			children: /* @__PURE__ */ t("code", {
				"data-language": i,
				children: r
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
