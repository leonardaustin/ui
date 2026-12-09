import { cn as e } from "../../lib/cn.js";
import { jsx as t } from "react/jsx-runtime";
//#region src/components/ui/Text.tsx
var n = {
	primary: "text-text-primary",
	secondary: "text-text-secondary",
	muted: "text-text-tertiary"
}, r = {
	"2xs": "text-2xs",
	xs: "text-xs",
	sm: "text-sm",
	body: "ui-text-body"
};
function i({ tone: i = "primary", size: a = "xs", className: o, ...s }) {
	return /* @__PURE__ */ t("span", {
		...s,
		className: e(n[i], r[a], o)
	});
}
//#endregion
export { i as Text };
