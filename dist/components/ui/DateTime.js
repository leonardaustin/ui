import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import "./Num.js";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/DateTime.tsx
function i(i) {
	n("DateTime", i.className), t("value" in i, "DateTime:value", "[ui/DateTime] Supply value (Y5). See RULEBOOK.md#y5.");
	let { value: a, locale: o = "en-US", timeZone: s, showTime: c, className: l, ...u } = i;
	if (a == null) return "—";
	let d = new Date(a);
	if (Number.isNaN(d.getTime())) return "—";
	let f = typeof a == "string" && /^\d{4}-\d\d(-\d\d)?$/.test(a);
	if (f && !d.toISOString().startsWith(a)) return "—";
	let p = new Intl.DateTimeFormat(o, {
		year: "numeric",
		month: "short",
		day: f && a.length === 7 ? void 0 : "numeric",
		timeZone: f ? "UTC" : s,
		...c && !f && {
			hour: "numeric",
			minute: "2-digit"
		}
	});
	return /* @__PURE__ */ r("time", {
		...u,
		dateTime: f ? a : d.toISOString(),
		className: e("font-mono tabular-nums", l),
		children: p.format(d)
	});
}
//#endregion
export { i as DateTime };
