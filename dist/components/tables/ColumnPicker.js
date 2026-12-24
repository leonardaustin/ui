import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { mergeRefs as r } from "../../lib/mergeRefs.js";
import { useDismiss as i } from "../../hooks/useDismiss.js";
import { checkRequired as a } from "../ui/checkRequired.js";
import { FilterButton as o } from "../ui/FilterButton.js";
import { Checkbox as s } from "../ui/Checkbox.js";
import { Fragment as c, useCallback as l, useMemo as u, useRef as d, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
import { Columns3 as h } from "lucide-react";
//#region src/components/tables/ColumnPicker.tsx
function g(e) {
	return typeof e.header == "string" ? e.header : e.sortLabel ?? e.key;
}
function _({ columns: _, hidden: v, onToggle: y, label: b = "Columns", heading: x = "Toggle columns", icon: S = h, onOnly: C, onlyLabel: w = "Only", footer: T, className: E, ref: D, ...O }) {
	t("ColumnPicker", E), a("ColumnPicker", "T2", {
		columns: _,
		hidden: v,
		onToggle: y
	});
	let [k, A] = f(!1), j = n() === "comfortable", M = d(null), N = u(() => r(M, D), [D]);
	return i(k, l(() => A(!1), []), [M]), /* @__PURE__ */ m("div", {
		...O,
		ref: N,
		className: e("ui-column-picker relative", E),
		children: [/* @__PURE__ */ p(o, {
			icon: S,
			"aria-label": b,
			"aria-expanded": k,
			className: j ? "ui-touch-target justify-center" : void 0,
			onClick: () => A(!k),
			children: b
		}), k && /* @__PURE__ */ m("div", {
			className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in absolute top-full right-0 z-[100] mt-1 rounded-md border py-1 shadow-lg", T || C ? j ? "w-64" : "w-56" : "w-48"),
			children: [_.map((t, n) => /* @__PURE__ */ m(c, { children: [(n === 0 || t.group !== _[n - 1].group) && /* @__PURE__ */ p("p", {
				className: "text-2xs-f text-text-tertiary px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: t.group ?? x
			}), /* @__PURE__ */ m("div", {
				onClick: () => y(t.key),
				className: e("group text-text-secondary hover:text-text-primary hover:bg-bg-hover flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]", j && "ui-touch-target"),
				children: [
					/* @__PURE__ */ p(s, {
						checked: !v.has(t.key),
						onChange: () => {},
						"aria-label": g(t)
					}),
					/* @__PURE__ */ p("span", {
						className: "min-w-0 flex-1 truncate",
						children: t.header
					}),
					C && /* @__PURE__ */ p("button", {
						type: "button",
						"aria-label": `${w}: ${g(t)}`,
						onClick: (e) => {
							e.stopPropagation(), C(t.key);
						},
						className: e("text-text-secondary hover:text-text-primary cursor-pointer text-2xs", j && "ui-touch-target"),
						children: w
					})
				]
			})] }, t.key)), T && /* @__PURE__ */ p("div", {
				className: "border-border mt-1 border-t px-3 pt-1",
				children: T
			})]
		})]
	});
}
//#endregion
export { _ as ColumnPicker };
