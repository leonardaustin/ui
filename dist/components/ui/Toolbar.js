import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { OverlayContext as r, useOverlayEscape as i } from "../../hooks/useOverlayStack.js";
import { ActionGroupContext as a } from "./ActionGroup.js";
import { useControllableState as o } from "../../hooks/useControllableState.js";
import { RadioPill as s } from "./RadioPill.js";
import { useBelowBreakpoint as c } from "../../hooks/useBelowBreakpoint.js";
import { Button as l } from "./Button.js";
import { DropdownMenu as u } from "./DropdownMenu.js";
import { InternalBadge as d } from "./Badge.js";
import { InternalButton as f } from "./InternalButton.js";
import { ToolbarContext as p } from "../../providers/ToolbarContext.js";
import { InternalSelect as m } from "./SelectListbox.js";
import { Toggle as h } from "./Toggle.js";
import { ColumnPicker as g } from "../tables/ColumnPicker.js";
import { ActionButton as ee, ActionButtons as te } from "./ActionButton.js";
import { SearchInput as _ } from "./SearchInput.js";
import { FilterChip as v } from "./FilterChip.js";
import { activeValues as y } from "./filteredEmpty.js";
import { StatusDot as ne } from "./StatusDot.js";
import { useId as b, useLayoutEffect as x, useRef as S, useState as C } from "react";
import { Fragment as w, jsx as T, jsxs as E } from "react/jsx-runtime";
import { Search as D, SlidersHorizontal as re } from "lucide-react";
//#region src/components/ui/Toolbar.tsx
function ie(e) {
	let t = y(e);
	if (!t.length) return [];
	let n = (e.options ?? []).flatMap((e) => "options" in e ? e.options : [e]);
	return t.map((t) => /* @__PURE__ */ T(v, {
		label: `${e.label}: ${n.find((e) => e.value === t)?.label ?? t}`,
		disabled: e.disabled,
		onClear: () => {
			e.multiple ? e.onValueChange(e.value.filter((e) => e !== t)) : e.onValueChange(e.defaultValue ?? "");
		}
	}, t));
}
var O = k;
function k({ primaryAction: n, pickers: o, collapseActionLabels: _ = !0, search: v, toggle: y, filters: x, view: w, actionStatus: D, actions: O, menu: k, summary: j, className: M, moreFilters: N, moreFiltersActiveCount: P = 0, onClearMoreFilters: ae, moreFiltersOpen: F, defaultMoreFiltersOpen: I, onMoreFiltersOpenChange: oe, ref: se, ...L }) {
	t("Toolbar", M);
	let R = c("sm") && _, z = x?.map(ie), B = !!(N || v || x || j), V = b(), H = S(null), U = S(null), [W, G] = C(!1), K = P > 0, [q, J] = C(I ?? K), [ce, le] = C(K);
	ce !== K && (le(K), F === void 0 && K && J(!0));
	let Y = F ?? q, X = (e) => {
		F === void 0 && J(e), oe?.(e);
	}, ue = i(!!N && Y && W, (e) => {
		e.defaultPrevented || !U.current?.contains(U.current.ownerDocument.activeElement) || (X(!1), H.current?.focus());
	}, U), Z = {
		...L,
		ref: se,
		role: L.role ?? (L["aria-label"] || L["aria-labelledby"] ? "group" : void 0)
	}, Q = y && w && "columns" in w ? w : void 0, $ = /* @__PURE__ */ E("div", {
		...!B && Z,
		className: e("flex min-w-0 flex-wrap items-center justify-between gap-3", !!o?.length && "ui-toolbar-pickers", v && "relative", !B && M),
		children: [/* @__PURE__ */ E("div", {
			className: "ui-toolbar-start min-w-0 flex-wrap items-center gap-3",
			children: [
				v && /* @__PURE__ */ T(A, { ...v }),
				y && (R ? /* @__PURE__ */ T(f, {
					variant: y.checked ? "primary" : "secondary",
					icon: y.icon,
					"aria-label": y.label,
					pressed: y.checked,
					onClick: () => y.onCheckedChange(!y.checked)
				}) : /* @__PURE__ */ T(h, {
					label: y.label,
					checked: y.checked,
					onCheckedChange: y.onCheckedChange
				})),
				w && !Q && ("columns" in w ? /* @__PURE__ */ T(g, { ...w }) : /* @__PURE__ */ T(s, {
					"aria-label": "View",
					...w
				}))
			]
		}), N || x?.length || o?.length || Q || D || O?.length || n || k ? /* @__PURE__ */ E("div", {
			className: "ui-toolbar-end flex min-w-0 flex-wrap items-center justify-end gap-1.5",
			children: [
				x?.map((e) => /* @__PURE__ */ T(m, {
					...e,
					kind: "filter",
					iconOnly: R
				}, e.label)),
				Q && /* @__PURE__ */ T(g, { ...Q }),
				o?.map((e) => /* @__PURE__ */ T(g, { ...e }, e.heading)),
				N && /* @__PURE__ */ E("span", {
					className: "relative inline-flex",
					children: [/* @__PURE__ */ T(f, {
						ref: H,
						variant: "secondary",
						size: "sm",
						icon: re,
						hideLabel: _,
						"aria-label": P > 0 ? `More filters (${P} active)` : "More filters",
						"aria-expanded": Y,
						"aria-controls": V,
						onClick: () => X(!Y),
						children: "More filters"
					}), P > 0 && /* @__PURE__ */ T(d, {
						size: "xs",
						tone: "accent",
						"aria-hidden": "true",
						className: "pointer-events-none absolute top-0 right-0 -translate-y-1/2",
						children: P
					})]
				}),
				D && /* @__PURE__ */ T(ne, { ...D }),
				O && /* @__PURE__ */ T(a, {
					value: "secondary",
					children: /* @__PURE__ */ T(te, {
						actions: O,
						collapseLabels: _
					})
				}),
				n && /* @__PURE__ */ T(ee, {
					action: n,
					collapseLabel: _,
					variant: n.tone === "danger" ? "danger" : "primary"
				}),
				k && /* @__PURE__ */ T(u, {
					trigger: /* @__PURE__ */ T(l, {
						variant: "secondary",
						icon: k.icon,
						hideLabel: _ && !!k.icon,
						children: k.label
					}),
					items: k.items
				})
			]
		}) : null]
	}), de = N && /* @__PURE__ */ T(r.Provider, {
		value: ue,
		children: /* @__PURE__ */ T("div", {
			ref: U,
			id: V,
			hidden: !Y,
			className: e("flex-wrap items-center gap-3", Y ? "flex" : "hidden"),
			onFocus: (e) => G(e.currentTarget.contains(e.target)),
			onBlur: (e) => {
				e.currentTarget.contains(e.relatedTarget) || G(!1);
			},
			children: N
		})
	});
	return /* @__PURE__ */ T(p, {
		value: !0,
		children: B ? /* @__PURE__ */ E("div", {
			...Z,
			className: e("min-w-0 space-y-3", M),
			children: [
				$,
				de,
				(j || z?.some((e) => e.length)) && /* @__PURE__ */ E("div", {
					className: "text-text-secondary flex flex-wrap items-center gap-2 text-xs",
					children: [j, z]
				})
			]
		}) : $
	});
}
function A(e) {
	let t = n(), r = c("sm"), i = S(null), a = S(null), [s, l] = C(!1), [u, d] = o({
		value: e.value,
		defaultValue: e.defaultValue ?? "",
		onChange: e.onValueChange
	}), p = r && !s && !u, m = r && e.label ? {
		...e,
		label: void 0,
		"aria-label": e.label
	} : e;
	x(() => {
		s && i.current?.focus();
	}, [s]);
	function h() {
		u && d(""), l(!1), requestAnimationFrame(() => a.current?.focus());
	}
	return /* @__PURE__ */ E(w, { children: [r && /* @__PURE__ */ T(f, {
		ref: a,
		variant: "icon",
		icon: e.icon ?? D,
		"aria-label": e.label ?? e["aria-label"],
		disabled: e.disabled,
		onClick: () => l(!0)
	}), /* @__PURE__ */ T("div", {
		hidden: p,
		"data-control-size": t,
		className: r ? "ui-toolbar-search" : "max-w-xs flex-1",
		onKeyDown: (e) => {
			r && e.key === "Escape" && (e.preventDefault(), h());
		},
		children: /* @__PURE__ */ E("div", {
			className: "relative min-w-0 flex-1",
			children: [/* @__PURE__ */ T(_, {
				...m,
				value: u,
				ref: i,
				onValueChange: d
			}), r && /* @__PURE__ */ T("button", {
				type: "button",
				"aria-label": "Clear search",
				className: "absolute top-1/2 right-0 h-7 w-8 -translate-y-1/2 cursor-pointer",
				onClick: h,
				children: "×"
			})]
		})
	})] });
}
//#endregion
export { O as Toolbar, k as ToolbarBase };
