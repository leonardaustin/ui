import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { ActionGroupContext as n } from "./ActionGroup.js";
import { OverlayContext as r, useOverlayEscape as i } from "../../hooks/useOverlayStack.js";
import { Button as a } from "./Button.js";
import { DropdownMenu as o } from "./DropdownMenu.js";
import { InternalBadge as s } from "./Badge.js";
import { InternalButton as c } from "./InternalButton.js";
import { ToolbarContext as l } from "../../providers/ToolbarContext.js";
import u from "./SelectListbox.js";
import { ColumnPicker as d } from "../tables/ColumnPicker.js";
import { ActionButtons as f } from "./ActionButton.js";
import { RadioPill as p } from "./RadioPill.js";
import { SearchInput as m } from "./SearchInput.js";
import { FilterChip as h } from "./FilterChip.js";
import { useId as g, useRef as _, useState as v } from "react";
import { jsx as y, jsxs as b } from "react/jsx-runtime";
import { SlidersHorizontal as x } from "lucide-react";
//#region src/components/ui/Toolbar.tsx
function S(e) {
	let t = e.multiple ? e.value ?? [] : e.value ? [e.value] : [];
	if (!t.length) return [];
	let n = (e.options ?? []).flatMap((e) => "options" in e ? e.options : [e]);
	return t.map((t) => /* @__PURE__ */ y(h, {
		label: `${e.label}: ${n.find((e) => e.value === t)?.label ?? t}`,
		disabled: e.disabled,
		onClear: () => {
			e.multiple ? e.onValueChange(e.value.filter((e) => e !== t)) : e.onValueChange("");
		}
	}, t));
}
function C({ search: h, filters: C, view: w, actions: T, menu: E, summary: D, className: O, moreFilters: k, moreFiltersActiveCount: A = 0, moreFiltersOpen: j, defaultMoreFiltersOpen: M, onMoreFiltersOpenChange: N, ref: P, ...F }) {
	t("Toolbar", O);
	let I = C?.map(S), L = !!(k || h || C || D), R = g(), z = _(null), B = _(null), [V, H] = v(!1), U = A > 0, [W, G] = v(M ?? U), [K, q] = v(U);
	K !== U && (q(U), j === void 0 && U && G(!0));
	let J = j ?? W, Y = (e) => {
		j === void 0 && G(e), N?.(e);
	}, X = i(!!k && J && V, (e) => {
		e.defaultPrevented || !B.current?.contains(B.current.ownerDocument.activeElement) || (Y(!1), z.current?.focus());
	}, B), Z = {
		...F,
		ref: P,
		role: F.role ?? (F["aria-label"] || F["aria-labelledby"] ? "group" : void 0)
	}, Q = /* @__PURE__ */ b("div", {
		...!L && Z,
		className: e("flex min-w-0 flex-wrap items-center justify-between gap-3", !L && O),
		children: [/* @__PURE__ */ b("div", {
			className: "ui-toolbar-start min-w-0 flex-wrap items-center gap-3",
			children: [h && /* @__PURE__ */ y("div", {
				className: "max-w-xs flex-1",
				children: /* @__PURE__ */ y(m, { ...h })
			}), w && ("columns" in w ? /* @__PURE__ */ y(d, { ...w }) : /* @__PURE__ */ y(p, {
				"aria-label": "View",
				...w
			}))]
		}), k || C?.length || T?.length || E ? /* @__PURE__ */ b("div", {
			className: "ui-toolbar-end flex min-w-0 flex-wrap items-center justify-end gap-1.5",
			children: [
				C?.map((e) => /* @__PURE__ */ y(u, {
					...e,
					kind: "filter"
				}, e.label)),
				k && /* @__PURE__ */ b("span", {
					className: "relative inline-flex",
					children: [/* @__PURE__ */ y(c, {
						ref: z,
						variant: "secondary",
						size: "sm",
						icon: x,
						hideLabel: !0,
						"aria-label": A > 0 ? `More filters (${A} active)` : "More filters",
						"aria-expanded": J,
						"aria-controls": R,
						onClick: () => Y(!J),
						children: "More filters"
					}), A > 0 && /* @__PURE__ */ y(s, {
						size: "xs",
						tone: "accent",
						"aria-hidden": "true",
						className: "pointer-events-none absolute top-0 right-0 -translate-y-1/2",
						children: A
					})]
				}),
				T && /* @__PURE__ */ y(n, {
					value: "secondary",
					children: /* @__PURE__ */ y(f, { actions: T })
				}),
				E && /* @__PURE__ */ y(o, {
					trigger: /* @__PURE__ */ y(a, {
						variant: "secondary",
						size: "sm",
						children: E.label
					}),
					items: E.items
				})
			]
		}) : null]
	}), $ = k && /* @__PURE__ */ y(r.Provider, {
		value: X,
		children: /* @__PURE__ */ y("div", {
			ref: B,
			id: R,
			hidden: !J,
			className: e("flex-wrap items-center gap-3", J ? "flex" : "hidden"),
			onFocus: (e) => H(e.currentTarget.contains(e.target)),
			onBlur: (e) => {
				e.currentTarget.contains(e.relatedTarget) || H(!1);
			},
			children: k
		})
	});
	return /* @__PURE__ */ y(l, {
		value: !0,
		children: L ? /* @__PURE__ */ b("div", {
			...Z,
			className: e("min-w-0 space-y-3", O),
			children: [
				Q,
				$,
				(D || I?.some((e) => e.length)) && /* @__PURE__ */ b("div", {
					className: "text-text-secondary flex flex-wrap items-center gap-2 text-xs",
					children: [D, I]
				})
			]
		}) : Q
	});
}
//#endregion
export { C as Toolbar };
