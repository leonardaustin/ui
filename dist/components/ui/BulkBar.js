import { ActionButtons as e } from "./ActionButton.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/components/ui/BulkBar.tsx
function r({ count: r, actions: i }) {
	return /* @__PURE__ */ n("div", {
		className: r ? "flex flex-wrap items-center gap-2 py-2 text-xs" : "sr-only",
		children: [/* @__PURE__ */ t("span", {
			role: "status",
			children: r ? `${r} selected` : null
		}), !!r && /* @__PURE__ */ t(e, { actions: i })]
	});
}
//#endregion
export { r as BulkBar };
