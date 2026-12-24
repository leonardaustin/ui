import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { OverlayContext as r, useOverlayEscape as i } from "../../hooks/useOverlayStack.js";
import { ActionGroupContext as a } from "./ActionGroup.js";
import { useBelowBreakpoint as o } from "../../hooks/useBelowBreakpoint.js";
import { Button as s } from "./Button.js";
import { DropdownMenu as c } from "./DropdownMenu.js";
import { InternalBadge as l } from "./Badge.js";
import { InternalButton as u } from "./InternalButton.js";
import { ToolbarContext as d } from "../../providers/ToolbarContext.js";
import { InternalSelect as f } from "./SelectListbox.js";
import { useControllableState as p } from "../../hooks/useControllableState.js";
import { Toggle as m } from "./Toggle.js";
import { ColumnPicker as h } from "../tables/ColumnPicker.js";
import { ActionButton as g, ActionButtons as _ } from "./ActionButton.js";
import { RadioPill as v } from "./RadioPill.js";
import { SearchInput as y } from "./SearchInput.js";
import { FilterChip as b } from "./FilterChip.js";
import { activeValues as x } from "./filteredEmpty.js";
import { StatusDot as S } from "./StatusDot.js";
import { useId as ee, useLayoutEffect as C, useRef as w, useState as T } from "react";
import { Fragment as E, jsx as D, jsxs as O } from "react/jsx-runtime";
import { Search as k, SlidersHorizontal as te } from "lucide-react";
//#region src/components/ui/Toolbar.tsx
function ne(e) {
	let t = x(e);
	if (!t.length) return [];
	let n = (e.options ?? []).flatMap((e) => "options" in e ? e.options : [e]);
	return t.map((t) => /* @__PURE__ */ D(b, {
		label: `${e.label}: ${n.find((e) => e.value === t)?.label ?? t}`,
		disabled: e.disabled,
		onClear: () => {
			e.multiple ? e.onValueChange(e.value.filter((e) => e !== t)) : e.onValueChange(e.defaultValue ?? "");
		}
	}, t));
}
var A = j;
function j({ primaryAction: n, pickers: p, collapseActionLabels: y = !0, search: b, toggle: x, filters: C, view: E, actionStatus: k, actions: A, menu: j, summary: M, className: N, moreFilters: P, moreFiltersActiveCount: F = 0, onClearMoreFilters: ie, moreFiltersOpen: I, defaultMoreFiltersOpen: L, onMoreFiltersOpenChange: R, ref: ae, ...z }) {
	t("Toolbar", N);
	let B = o("sm") && y, V = C?.map(ne), H = !!(P || b || C || M), U = ee(), W = w(null), G = w(null), [oe, K] = T(!1), q = F > 0, [se, J] = T(L ?? q), [ce, le] = T(q);
	ce !== q && (le(q), I === void 0 && q && J(!0));
	let Y = I ?? se, X = (e) => {
		I === void 0 && J(e), R?.(e);
	}, ue = i(!!P && Y && oe, (e) => {
		e.defaultPrevented || !G.current?.contains(G.current.ownerDocument.activeElement) || (X(!1), W.current?.focus());
	}, G), Z = {
		...z,
		ref: ae,
		role: z.role ?? (z["aria-label"] || z["aria-labelledby"] ? "group" : void 0)
	}, Q = x && E && "columns" in E ? E : void 0, $ = /* @__PURE__ */ O("div", {
		...!H && Z,
		className: e("flex min-w-0 flex-wrap items-center justify-between gap-3", !!p?.length && "ui-toolbar-pickers", b && "relative", !H && N),
		children: [/* @__PURE__ */ O("div", {
			className: "ui-toolbar-start min-w-0 flex-wrap items-center gap-3",
			children: [
				b && /* @__PURE__ */ D(re, { ...b }),
				x && (B ? /* @__PURE__ */ D(u, {
					variant: x.checked ? "primary" : "secondary",
					icon: x.icon,
					"aria-label": x.label,
					pressed: x.checked,
					onClick: () => x.onCheckedChange(!x.checked)
				}) : /* @__PURE__ */ D(m, {
					label: x.label,
					checked: x.checked,
					onCheckedChange: x.onCheckedChange
				})),
				E && !Q && ("columns" in E ? /* @__PURE__ */ D(h, { ...E }) : /* @__PURE__ */ D(v, {
					"aria-label": "View",
					...E
				}))
			]
		}), P || C?.length || p?.length || Q || k || A?.length || n || j ? /* @__PURE__ */ O("div", {
			className: "ui-toolbar-end flex min-w-0 flex-wrap items-center justify-end gap-1.5",
			children: [
				C?.map((e) => /* @__PURE__ */ D(f, {
					...e,
					kind: "filter",
					iconOnly: B
				}, e.label)),
				Q && /* @__PURE__ */ D(h, { ...Q }),
				p?.map((e) => /* @__PURE__ */ D(h, { ...e }, e.heading)),
				P && /* @__PURE__ */ O("span", {
					className: "relative inline-flex",
					children: [/* @__PURE__ */ D(u, {
						ref: W,
						variant: "secondary",
						size: "sm",
						icon: te,
						hideLabel: y,
						"aria-label": F > 0 ? `More filters (${F} active)` : "More filters",
						"aria-expanded": Y,
						"aria-controls": U,
						onClick: () => X(!Y),
						children: "More filters"
					}), F > 0 && /* @__PURE__ */ D(l, {
						size: "xs",
						tone: "accent",
						"aria-hidden": "true",
						className: "pointer-events-none absolute top-0 right-0 -translate-y-1/2",
						children: F
					})]
				}),
				k && /* @__PURE__ */ D(S, { ...k }),
				A && /* @__PURE__ */ D(a, {
					value: "secondary",
					children: /* @__PURE__ */ D(_, {
						actions: A,
						collapseLabels: y
					})
				}),
				n && /* @__PURE__ */ D(g, {
					action: n,
					collapseLabel: y,
					variant: n.tone === "danger" ? "danger" : "primary"
				}),
				j && /* @__PURE__ */ D(c, {
					trigger: /* @__PURE__ */ D(s, {
						variant: "secondary",
						icon: j.icon,
						hideLabel: y && !!j.icon,
						children: j.label
					}),
					items: j.items
				})
			]
		}) : null]
	}), de = P && /* @__PURE__ */ D(r.Provider, {
		value: ue,
		children: /* @__PURE__ */ D("div", {
			ref: G,
			id: U,
			hidden: !Y,
			className: e("flex-wrap items-center gap-3", Y ? "flex" : "hidden"),
			onFocus: (e) => K(e.currentTarget.contains(e.target)),
			onBlur: (e) => {
				e.currentTarget.contains(e.relatedTarget) || K(!1);
			},
			children: P
		})
	});
	return /* @__PURE__ */ D(d, {
		value: !0,
		children: H ? /* @__PURE__ */ O("div", {
			...Z,
			className: e("min-w-0 space-y-3", N),
			children: [
				$,
				de,
				(M || V?.some((e) => e.length)) && /* @__PURE__ */ O("div", {
					className: "text-text-secondary flex flex-wrap items-center gap-2 text-xs",
					children: [M, V]
				})
			]
		}) : $
	});
}
function re(e) {
	let t = n(), r = o("sm"), i = w(null), a = w(null), [s, c] = T(!1), [l, d] = p({
		value: e.value,
		defaultValue: e.defaultValue ?? "",
		onChange: e.onValueChange
	}), f = r && !s && !l, m = r && e.label ? {
		...e,
		label: void 0,
		"aria-label": e.label
	} : e;
	C(() => {
		s && i.current?.focus();
	}, [s]);
	function h() {
		l && d(""), c(!1), requestAnimationFrame(() => a.current?.focus());
	}
	return /* @__PURE__ */ O(E, { children: [r && /* @__PURE__ */ D(u, {
		ref: a,
		variant: "icon",
		icon: e.icon ?? k,
		"aria-label": e.label ?? e["aria-label"],
		disabled: e.disabled,
		onClick: () => c(!0)
	}), /* @__PURE__ */ D("div", {
		hidden: f,
		"data-control-size": t,
		className: r ? "ui-toolbar-search" : "max-w-xs flex-1",
		onKeyDown: (e) => {
			r && e.key === "Escape" && (e.preventDefault(), h());
		},
		children: /* @__PURE__ */ O("div", {
			className: "relative min-w-0 flex-1",
			children: [/* @__PURE__ */ D(y, {
				...m,
				value: l,
				ref: i,
				onValueChange: d
			}), r && /* @__PURE__ */ D("button", {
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
export { A as Toolbar, j as ToolbarBase };
