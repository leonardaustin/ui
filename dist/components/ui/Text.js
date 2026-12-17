import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { isTone as r, toneClasses as i } from "../../lib/tones.js";
import { TextContext as a } from "./TextContext.js";
import { createElement as o, useContext as s } from "react";
//#region src/components/ui/Text.tsx
var c = {
	default: "text-text-primary",
	primary: "text-text-primary",
	secondary: "text-text-secondary",
	muted: "text-text-tertiary"
}, l = {
	"2xs": "text-2xs",
	xs: "text-xs",
	sm: "text-sm",
	body: "ui-text-body"
};
function u({ as: u, mono: d, wrap: f, tone: p, size: m, className: h, ...g }) {
	n("Text", h);
	let { cell: _, size: v = _ ? "body" : "xs", tone: y = "primary" } = s(a), b = p ?? y;
	return t(!_ || m !== "sm", "Text:cell", "[ui/Text] Inherit the cell size instead of using sm (Y2). See RULEBOOK.md#y2."), o(u ?? "span", {
		...g,
		className: e(r(b) ? i(b).text : c[b], l[m ?? v], (d || u === "code") && "font-mono", f === "truncate" && "truncate", f === "anywhere" && "break-all", f === "preserve" && "whitespace-pre-wrap break-all", h)
	});
}
//#endregion
export { u as Text };
