import { cn as e } from "../../lib/cn.js";
import { FilterButton as t } from "./FilterButton.js";
import { DropdownMenu as n } from "./DropdownMenu.js";
import { Children as r, isValidElement as i } from "react";
import { jsx as a } from "react/jsx-runtime";
//#region src/components/ui/FilterDropdown.tsx
function o(e) {
	return r.toArray(e).map((e) => i(e) ? o(e.props.children) : typeof e == "string" || typeof e == "number" ? String(e) : "").join("");
}
function s({ icon: r, children: i, items: s, align: c, className: l, ...u }) {
	let d = o(i), f = d.indexOf(": "), p = f < 0 ? "" : d.slice(f + 2), m = u["aria-label"];
	return /* @__PURE__ */ a(n, {
		align: c,
		trigger: /* @__PURE__ */ a(t, {
			...u,
			icon: r,
			className: e(p && "ui-active-filter", l),
			"aria-label": m && p && m !== p && !m.endsWith(`: ${p}`) ? `${m}: ${p}` : m,
			children: i
		}),
		items: s
	});
}
//#endregion
export { s as FilterDropdown };
