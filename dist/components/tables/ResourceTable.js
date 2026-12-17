import { cn as e } from "../../lib/cn.js";
import { devCheck as t } from "../../lib/dev.js";
import { toneColor as n } from "../../lib/tones.js";
import { useSurface as r } from "../../providers/SurfaceContext.js";
import { InternalTable as i, InternalTableCell as a, InternalTableHeaderCell as o, InternalTableRow as s, TableBody as c, TableEmptyRow as l, TableHead as u } from "./Table.js";
import { ActionLinkContext as d, dangerLink as f } from "../ui/ActionGroup.js";
import { useLocalRenderLink as p } from "../../providers/useLocalRenderLink.js";
import { checkTone as m } from "../../lib/actions.js";
import { useDangerAction as h } from "../../lib/useDangerAction.js";
import { ButtonBase as g } from "../ui/Button.js";
import { Checkbox as _ } from "../ui/Checkbox.js";
import { ActionLink as v } from "../ui/ActionLink.js";
import { ActionButton as y, ActionButtons as b } from "../ui/ActionButton.js";
import { Badge as x } from "../ui/Badge.js";
import { BulkBar as ee } from "../ui/BulkBar.js";
import { Num as S } from "../ui/Num.js";
import { DateTime as C } from "../ui/DateTime.js";
import { DropdownMenu as w } from "../ui/DropdownMenu.js";
import { EmptyState as T } from "../ui/EmptyState.js";
import { PaginationBar as E } from "../ui/PaginationBar.js";
import { Skeleton as D } from "../ui/Skeleton.js";
import { sortRows as O } from "./sortRows.js";
import { useState as k } from "react";
import { Fragment as A, jsx as j, jsxs as M } from "react/jsx-runtime";
import { CircleAlert as N, Ellipsis as P } from "lucide-react";
//#region src/components/tables/ResourceTable.tsx
var F = "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]";
function I(e) {
	return !e.defaultPrevented && !e.repeat && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ");
}
function L(e) {
	return /* @__PURE__ */ j(d, {
		value: p(e.renderLink),
		children: /* @__PURE__ */ j(G, { ...e })
	});
}
function R({ actions: e, name: t }) {
	let [n, ...r] = e, i = h("ResourceTable");
	return n ? /* @__PURE__ */ M("div", {
		className: "flex items-center justify-end gap-1",
		children: [/* @__PURE__ */ j(y, {
			action: n,
			size: "xs",
			accessibleName: `${n.label} for ${t}`
		}), r.length > 0 && /* @__PURE__ */ M(A, { children: [/* @__PURE__ */ j(w, {
			triggerIcon: P,
			triggerLabel: `More actions for ${t}`,
			items: r.map((e) => {
				let n = {
					label: `${e.label} for ${t}`,
					disabled: e.disabled || e.loading,
					icon: e.icon && /* @__PURE__ */ j(e.icon, {
						"aria-hidden": "true",
						className: "h-3.5 w-3.5"
					})
				};
				if ("onClick" in e) return {
					...e,
					...n
				};
				if (e.tone === "danger") {
					let t = { href: e.href };
					return {
						...n,
						[f]: !0,
						disabled: n.disabled || !m("ResourceTable", e, "link"),
						onClick: () => i.activate(e, () => {}, t)
					};
				}
				return {
					...e,
					...n
				};
			})
		}), i.dialog] })]
	}) : null;
}
function z(t, { onRowClick: n, getRowHref: r }) {
	if (!r && !n) return {};
	function i(e) {
		if (!r) return n?.(t);
		let i = e.currentTarget.querySelector("[data-row-primary] a[href]");
		i && (e.metaKey || e.ctrlKey || e.shiftKey || "button" in e && e.button === 1 ? window.open(i.href, "_blank", "noopener") : i.click());
	}
	function a(e) {
		let t = e.target;
		if (e.defaultPrevented || !(t instanceof Element) || !e.currentTarget.contains(t)) return;
		let n = t.closest("a,button,input,select,textarea,label,summary,audio[controls],video[controls],[contenteditable],[tabindex],[role=button],[role=link],[role=checkbox],[role=switch],[role=radio],[data-row-interactive]");
		(!n || n === e.currentTarget) && i(e);
	}
	return {
		tabIndex: 0,
		interactive: !0,
		className: e(F, r && "relative z-0"),
		onClick: a,
		onAuxClick: r ? (e) => {
			e.button === 1 && a(e);
		} : void 0,
		onKeyDown(e) {
			!I(e) || r && e.key === " " || (e.preventDefault(), i(e));
		}
	};
}
var B = {
	position: "relative",
	zIndex: 1
};
function V(e, t) {
	return t.truncate ? /* @__PURE__ */ j("span", {
		className: "inline-block truncate",
		style: {
			...t.kind !== "text" && B,
			...t.width && {
				contain: "inline-size",
				width: "100%",
				minWidth: `min(10ch, ${t.width})`
			},
			maxWidth: t.width ?? "clamp(12rem, 30cqi, 32rem)",
			textDecorationLine: "inherit",
			verticalAlign: "middle"
		},
		title: e,
		children: e
	}) : e;
}
function H(e, r, i, a) {
	if (e.kind === "custom") return e.render?.(r);
	if (e.kind === "primary") {
		let n = a.getRowHref?.(r), o = V(String(i), e);
		return n == null ? a.onRowClick ? (t(!!String(i).trim(), "table:primaryButton", "[ui/ResourceTable] Supply a nonempty primary label for onRowClick (D10). See RULEBOOK.md#d10."), /* @__PURE__ */ j(g, {
			variant: "link",
			size: "sm",
			className: e.truncate && e.width ? "w-full text-left" : void 0,
			onClick: () => a.onRowClick?.(r),
			children: o
		})) : o : /* @__PURE__ */ M(v, {
			href: n,
			appearance: "row",
			children: [o, !e.interactive && /* @__PURE__ */ j("span", {
				"aria-hidden": "true",
				className: "absolute inset-0"
			})]
		});
	}
	let o = e.value?.(r);
	if (o === void 0) return null;
	if (o === null) return "—";
	switch (e.kind) {
		case "date": return /* @__PURE__ */ j(C, { value: o });
		case "currency":
		case "number":
		case "percent": return /* @__PURE__ */ j(S, {
			value: Number(o),
			kind: e.kind,
			currency: e.currency
		});
		case "badge": return /* @__PURE__ */ j(x, {
			tone: "default",
			children: String(o)
		});
		case "status": return /* @__PURE__ */ j(x, {
			dot: !0,
			tone: e.tone ? n(e.tone(r)) : "default",
			children: String(o)
		});
		case "link": return typeof o != "object" || !("href" in o) ? null : /* @__PURE__ */ j(v, {
			href: o.href,
			children: V(o.label, e)
		});
		case "actions": return Array.isArray(o) ? /* @__PURE__ */ j(R, {
			actions: o,
			name: i
		}) : null;
		default: return V(String(o), e);
	}
}
function U({ state: e, error: t, onRetry: n, filtered: r, emptyFiltered: i, empty: a }) {
	if (e === "error") return /* @__PURE__ */ j(T, {
		...n ? {
			variant: "error",
			onRetry: n
		} : { role: "alert" },
		icon: N,
		title: "Could not load data",
		description: t instanceof Error ? t.message : t
	});
	let o = r && i ? i : a;
	return o ? /* @__PURE__ */ j(T, {
		variant: "default",
		...o
	}) : null;
}
function W(e) {
	if (!e) return;
	let t = () => e.parentElement?.style.setProperty("--ui-group-top", `${e.getBoundingClientRect().height}px`);
	t();
	let n = new ResizeObserver(t);
	return n.observe(e), () => n.disconnect();
}
function G(n) {
	let { state: d, groups: f, data: p, columns: m = [], selection: h, bulkActions: g, pagination: v, rowActions: y, variant: S = "default" } = n;
	t(!!(p || f), "table:rows", "[ui/ResourceTable] Supply data or groups (T7). See RULEBOOK.md#t7.");
	let C = p ?? (f ?? []).flatMap((e) => e.rows), w = m.find((e) => e.kind === "primary"), T = (e) => w?.value?.(e) ?? n.getRowId?.(e) ?? "";
	t(!!n.columns, "table:columns", "[ui/ResourceTable] Supply columns (T2). See RULEBOOK.md#t2."), t(!n.columns || m.filter((e) => e.kind === "primary").length === 1, "table:primary", "[ui/ResourceTable] Declare exactly one primary column (T2). See RULEBOOK.md#t2."), t(m.every((e) => typeof e.header == "string" && (e.kind === "custom" ? e.reason?.trim() && e.render : /^(primary|text|number|currency|percent|date|status|badge|link|actions)$/.test(e.kind) && typeof e.value == "function" && !e.render)), "table:kind", "[ui/ResourceTable] Give columns a header, kind and value or a custom renderer with a reason (T2). See RULEBOOK.md#t2."), t([
		"loading",
		"ready",
		"error"
	].includes(d), "table:state", "[ui/ResourceTable] Supply state (T5). See RULEBOOK.md#t5."), t(!!n.empty?.title && !!n.empty.icon, "table:empty", "[ui/ResourceTable] Provide an empty title and icon (T6). See RULEBOOK.md#t6."), t(C.length <= 100 || !!v, "table:pagination", "[ui/ResourceTable] Paginate more than 100 rows (T9). See RULEBOOK.md#t9."), t(!!(n.caption || n["aria-label"]), "table:name", "[ui/ResourceTable] Supply caption or aria-label (T11). See RULEBOOK.md#t11."), t(!h || !!n.getRowId, "table:getRowId", "[ui/ResourceTable] Supply getRowId with selection (T10). See RULEBOOK.md#t10."), t(n.sort === void 0 || !!n.onSortChange, "table:onSortChange", "[ui/ResourceTable] Supply onSortChange with sort (T8). See RULEBOOK.md#t8."), t(!n.onSortChange || n.sort !== void 0, "table:sort", "[ui/ResourceTable] Supply sort with onSortChange (T8). See RULEBOOK.md#t8.");
	let N = r() === "table-page", [P, F] = k(null), I = n.onSortChange ? n.sort : v ? null : P, L = n.onSortChange ?? (v ? void 0 : F), R = f ?? [{
		id: "rows",
		title: "",
		rows: C
	}], V = !!L && (v?.mode === "cursor" || (f ? f.some((e) => (e.count ?? e.rows.length) > 3) : (v?.total ?? C.length) > 3)), G = d === "loading", K = y ? [...m, {
		key: "__actions",
		kind: "actions",
		header: "Actions",
		value: y
	}] : m, q = K.length + Number(!!h), J = h?.selected, Y = h && n.getRowId ? C.map(n.getRowId) : [], X = Y.filter((e) => J?.has(e)).length;
	function Z(e, t) {
		let n = new Set(J);
		for (let r of e) t ? n.add(r) : n.delete(r);
		h?.onChange(n);
	}
	function Q(e) {
		let t = e.kind === "actions";
		return {
			numeric: [
				"number",
				"currency",
				"percent"
			].includes(e.kind),
			lowPriority: e.lowPriority,
			pin: t ? "end" : e.pin,
			align: t ? "right" : void 0
		};
	}
	let $ = v && /* @__PURE__ */ j(E, {
		...v,
		loading: G
	});
	return /* @__PURE__ */ M(A, { children: [
		J && !!g?.length && /* @__PURE__ */ j(ee, {
			count: J.size,
			actions: g
		}),
		/* @__PURE__ */ M(i, {
			variant: S,
			stickyHeader: !!f,
			maxHeight: n.maxHeight,
			striped: n.striped,
			className: "text-xs",
			caption: n.caption,
			"aria-label": n["aria-label"],
			"aria-busy": G,
			children: [/* @__PURE__ */ j(u, {
				ref: f ? W : void 0,
				children: /* @__PURE__ */ M(s, { children: [h && /* @__PURE__ */ j(o, { children: /* @__PURE__ */ j(_, {
					"aria-label": "Select all on this page",
					checked: X > 0 && X === Y.length,
					indeterminate: X > 0 && X < Y.length,
					disabled: !Y.length || d !== "ready",
					onCheckedChange: (e) => Z(Y, e)
				}) }), K.map((e) => {
					let t = V && e.sortable && (n.onSortChange || e.kind !== "custom" && e.kind !== "actions");
					return /* @__PURE__ */ j(o, {
						...Q(e),
						style: { width: e.width },
						sort: t && I?.key === e.key ? I.dir === "asc" ? "ascending" : "descending" : void 0,
						onSort: t ? (t) => L?.({
							key: e.key,
							dir: t === "ascending" ? "asc" : "desc"
						}) : void 0,
						children: e.header
					}, e.key);
				})] })
			}), G ? /* @__PURE__ */ j(c, { children: [
				0,
				1,
				2
			].map((e) => /* @__PURE__ */ M(s, {
				"aria-hidden": "true",
				children: [h && /* @__PURE__ */ j(a, {}), K.map((e) => /* @__PURE__ */ j(a, {
					...Q(e),
					children: /* @__PURE__ */ j(D, { height: "1rem" })
				}, e.key))]
			}, e)) }) : d === "error" || !C.length ? /* @__PURE__ */ j(c, { children: /* @__PURE__ */ j(l, {
				colSpan: q,
				children: U(n)
			}) }) : R.map((t) => /* @__PURE__ */ M(c, { children: [f && /* @__PURE__ */ j(s, { children: /* @__PURE__ */ j(o, {
				scope: "rowgroup",
				colSpan: q,
				className: "bg-bg-secondary sticky z-10",
				style: { top: "var(--ui-group-top)" },
				children: /* @__PURE__ */ M("div", {
					className: "flex items-center gap-2",
					children: [
						t.title,
						t.count != null && /* @__PURE__ */ j(x, {
							tone: "default",
							children: t.count
						}),
						t.actions && /* @__PURE__ */ j(b, { actions: t.actions })
					]
				})
			}) }), (I && !n.onSortChange ? O(t.rows, m, I.key, I.dir) : t.rows).map((t) => {
				let r = T(t), i = n.getRowId?.(t) ?? r, o = J?.has(i);
				return /* @__PURE__ */ M(s, {
					selected: o,
					...z(t, n),
					children: [h && /* @__PURE__ */ j(a, {
						"data-row-interactive": "",
						style: n.getRowHref && B,
						children: /* @__PURE__ */ j(_, {
							"aria-label": `Select ${r}`,
							checked: o,
							onCheckedChange: (e) => Z([i], e)
						})
					}), K.map((i) => /* @__PURE__ */ j(a, {
						...Q(i),
						nowrap: !i.wrap,
						style: n.getRowHref && !i.pin && i.kind !== "actions" && (i.interactive || i.kind === "custom" || i.kind === "link") ? B : void 0,
						"data-row-primary": i.kind === "primary" ? "" : void 0,
						"data-row-interactive": i.interactive || i.kind === "actions" ? "" : void 0,
						className: e(i.kind === "primary" && "font-medium", i.kind === "text" && "text-text-secondary"),
						children: H(i, t, r, n)
					}, i.key))]
				}, i);
			})] }, t.id))]
		}),
		N && $ ? /* @__PURE__ */ j("div", {
			className: "ui-table-page-pagination",
			children: $
		}) : $
	] });
}
//#endregion
export { L as ResourceTable };
