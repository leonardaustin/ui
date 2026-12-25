import { ColorModeSwitch as e } from "./ColorModeSwitch.js";
import { jsx as t } from "react/jsx-runtime";
//#region src/components/app-shell/AccountColorMode.tsx
function n({ mobile: n }) {
	return /* @__PURE__ */ t("div", {
		className: "px-3 py-1",
		children: /* @__PURE__ */ t("div", {
			className: "ui-account-color-mode flex",
			style: { minHeight: n ? "calc(var(--spacing) * 10)" : void 0 },
			children: /* @__PURE__ */ t(e, {})
		})
	});
}
//#endregion
export { n as AccountColorMode };
