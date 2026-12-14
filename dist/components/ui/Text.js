import { cn as e } from "../../lib/cn.js";
import { createElement as t } from "react";
//#region src/components/ui/Text.tsx
var n = {
	danger: "text-danger-fg",
	accent: "text-accent-fg",
	primary: "text-text-primary",
	secondary: "text-text-secondary",
	muted: "text-text-tertiary"
}, r = {
	"2xs": "text-2xs",
	xs: "text-xs",
	sm: "text-sm",
	body: "ui-text-body"
};
function i({ as: i, weight: a, mono: o, wrap: s, tone: c = "primary", size: l = "xs", className: u, ...d }) {
	return t(i ?? "span", {
		...d,
		className: e(n[c], r[l], a === "medium" && "font-medium", a === "semibold" && "font-semibold", (o || i === "code") && "font-mono", s === "truncate" && "truncate", s === "anywhere" && "break-all", s === "preserve" && "whitespace-pre-wrap break-all", u)
	});
}
//#endregion
export { i as Text };
