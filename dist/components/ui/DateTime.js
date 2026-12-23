import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import "./Num.js";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/DateTime.tsx
function i(i) {
	n("DateTime", i.className), t("value" in i, "DateTime:value", "[ui/DateTime] Supply value (Y5). See RULEBOOK.md#y5.");
	let { value: a, locale: o = "en-US", timeZone: s, showTime: c, compact: l, now: u = /* @__PURE__ */ new Date(), className: d, ...f } = i;
	if (a == null) return "—";
	let p = new Date(a);
	if (Number.isNaN(p.getTime())) return "—";
	let m = typeof a == "string" && /^\d{4}-\d\d(-\d\d)?$/.test(a);
	if (m && !p.toISOString().startsWith(a)) return "—";
	let h = m ? "UTC" : s, g = l && new Intl.DateTimeFormat("en-CA", { timeZone: h }), _ = g && !m && g.format(p) === g.format(u), v = l && new Intl.DateTimeFormat("en", {
		timeZone: h,
		year: "numeric"
	}), y = new Intl.DateTimeFormat(o, {
		year: v && v.format(p) === v.format(u) ? void 0 : "numeric",
		month: _ ? void 0 : "short",
		day: _ || m && a.length === 7 ? void 0 : "numeric",
		timeZone: h,
		...(l ? _ : c) && !m && {
			hour: l ? "2-digit" : "numeric",
			minute: "2-digit"
		}
	});
	return /* @__PURE__ */ r("time", {
		...f,
		dateTime: m ? a : p.toISOString(),
		className: e("font-mono tabular-nums", d),
		children: y.format(p)
	});
}
//#endregion
export { i as DateTime };
