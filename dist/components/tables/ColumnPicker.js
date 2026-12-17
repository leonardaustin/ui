import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { mergeRefs as n } from "../../lib/mergeRefs.js";
import { useDismiss as r } from "../../hooks/useDismiss.js";
import { checkRequired as i } from "../ui/checkRequired.js";
import { FilterButton as a } from "../ui/FilterButton.js";
import { Checkbox as o } from "../ui/Checkbox.js";
import { Fragment as s, useCallback as c, useMemo as l, useRef as u, useState as d } from "react";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
import { Columns3 as m } from "lucide-react";
//#region src/components/tables/ColumnPicker.tsx
function h(e) {
	return typeof e.header == "string" ? e.header : e.sortLabel ?? e.key;
}
function g({ columns: g, hidden: _, onToggle: v, label: y = "Columns", heading: b = "Toggle columns", icon: x = m, onOnly: S, onlyLabel: C = "Only", footer: w, className: T, ref: E, ...D }) {
	t("ColumnPicker", T), i("ColumnPicker", "T2", {
		columns: g,
		hidden: _,
		onToggle: v
	});
	let [O, k] = d(!1), A = u(null), j = l(() => n(A, E), [E]);
	return r(O, c(() => k(!1), []), [A]), /* @__PURE__ */ p("div", {
		...D,
		ref: j,
		className: e("relative", T),
		children: [/* @__PURE__ */ f(a, {
			icon: x,
			onClick: () => k(!O),
			children: y
		}), O && /* @__PURE__ */ p("div", {
			className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in absolute top-full right-0 z-[100] mt-1 rounded-md border py-1 shadow-lg", S ? "w-56" : "w-48"),
			children: [g.map((e, t) => /* @__PURE__ */ p(s, { children: [(t === 0 || e.group !== g[t - 1].group) && /* @__PURE__ */ f("p", {
				className: "text-2xs-f text-text-tertiary px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: e.group ?? b
			}), /* @__PURE__ */ p("div", {
				onClick: () => v(e.key),
				className: "group text-text-secondary hover:text-text-primary hover:bg-bg-hover flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ f(o, {
						checked: !_.has(e.key),
						onChange: () => {},
						"aria-label": h(e)
					}),
					/* @__PURE__ */ f("span", {
						className: "min-w-0 flex-1 truncate",
						children: e.header
					}),
					S && /* @__PURE__ */ f("button", {
						type: "button",
						"aria-label": `${C}: ${h(e)}`,
						onClick: (t) => {
							t.stopPropagation(), S(e.key);
						},
						className: "text-text-tertiary hover:text-text-primary text-2xs opacity-0 transition-opacity duration-[100ms] group-hover:opacity-100 focus-visible:opacity-100",
						children: C
					})
				]
			})] }, e.key)), w && /* @__PURE__ */ f("div", {
				className: "border-border mt-1 border-t px-3 pt-1",
				children: w
			})]
		})]
	});
}
//#endregion
export { g as ColumnPicker };
