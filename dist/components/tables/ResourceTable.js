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
import { DropdownMenu as _ } from "../ui/DropdownMenu.js";
import { Badge as v } from "../ui/Badge.js";
import { Checkbox as y } from "../ui/Checkbox.js";
import { ActionLink as b } from "../ui/ActionLink.js";
import { ActionButton as x, ActionButtons as S } from "../ui/ActionButton.js";
import { BulkBar as C } from "../ui/BulkBar.js";
import { Num as w } from "../ui/Num.js";
import { DateTime as T } from "../ui/DateTime.js";
import { EmptyState as E } from "../ui/EmptyState.js";
import { PaginationBar as D } from "../ui/PaginationBar.js";
import { Skeleton as O } from "../ui/Skeleton.js";
import { sortRows as ee } from "./sortRows.js";
import { useEffect as te, useRef as ne, useState as re } from "react";
import { Fragment as k, jsx as A, jsxs as j } from "react/jsx-runtime";
import { CircleAlert as M, Ellipsis as N } from "lucide-react";
//#region src/components/tables/ResourceTable.tsx
var P = "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]";
function F(e) {
	return !e.defaultPrevented && !e.repeat && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ");
}
function I(e) {
	return /* @__PURE__ */ A(d, {
		value: p(e.renderLink),
		children: /* @__PURE__ */ A(W, { ...e })
	});
}
function L({ actions: e, name: t }) {
	let [n, ...r] = e, i = h("ResourceTable");
	return n ? /* @__PURE__ */ j("div", {
		className: "flex items-center justify-end gap-1",
		children: [/* @__PURE__ */ A(x, {
			action: n,
			size: "xs",
			accessibleName: `${n.label} for ${t}`
		}), r.length > 0 && /* @__PURE__ */ j(k, { children: [/* @__PURE__ */ A(_, {
			triggerIcon: N,
			triggerLabel: `More actions for ${t}`,
			items: r.map((e) => {
				let n = {
					label: `${e.label} for ${t}`,
					disabled: e.disabled || e.loading,
					icon: e.icon && /* @__PURE__ */ A(e.icon, {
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
function R(t, { onRowClick: n, getRowHref: r }) {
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
		className: e(P, r && "relative z-0"),
		onClick: a,
		onAuxClick: r ? (e) => {
			e.button === 1 && a(e);
		} : void 0,
		onKeyDown(e) {
			!F(e) || r && e.key === " " || (e.preventDefault(), i(e));
		}
	};
}
var z = {
	position: "relative",
	zIndex: 1
};
function B(e, t) {
	return t.truncate ? /* @__PURE__ */ A("span", {
		className: "inline-block truncate",
		style: {
			...t.kind !== "text" && z,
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
function V(e, r, i, a) {
	if (e.kind === "custom") return e.render?.(r);
	if (e.kind === "primary") {
		let n = a.getRowHref?.(r), o = B(String(i), e);
		return n == null ? a.onRowClick ? (t(!!String(i).trim(), "table:primaryButton", "[ui/ResourceTable] Supply a nonempty primary label for onRowClick (D10). See RULEBOOK.md#d10."), /* @__PURE__ */ A(g, {
			variant: "link",
			size: "sm",
			className: e.truncate && e.width ? "w-full text-left" : void 0,
			onClick: () => a.onRowClick?.(r),
			children: o
		})) : o : /* @__PURE__ */ j(b, {
			href: n,
			appearance: "row",
			children: [o, !e.interactive && /* @__PURE__ */ A("span", {
				"aria-hidden": "true",
				className: "absolute inset-0"
			})]
		});
	}
	let o = e.value?.(r);
	if (o === void 0) return null;
	if (o === null) return "—";
	switch (e.kind) {
		case "date": return /* @__PURE__ */ A(T, { value: o });
		case "currency":
		case "number":
		case "percent": return typeof o == "string" && e.kind !== "percent" ? o : /* @__PURE__ */ A(w, {
			value: Number(o),
			kind: e.kind,
			currency: e.currency
		});
		case "badge": return /* @__PURE__ */ A(v, {
			tone: "default",
			children: String(o)
		});
		case "status": return /* @__PURE__ */ A(v, {
			dot: !0,
			tone: e.tone ? n(e.tone(r)) : "default",
			children: String(o)
		});
		case "link": return typeof o != "object" || !("href" in o) ? null : /* @__PURE__ */ A(b, {
			href: o.href,
			children: B(o.label, e)
		});
		case "actions": return Array.isArray(o) ? /* @__PURE__ */ A(L, {
			actions: o,
			name: i
		}) : null;
		default: return B(String(o), e);
	}
}
function H({ state: e, error: t, onRetry: n, filtered: r, emptyFiltered: i, empty: a }) {
	if (e === "error") return /* @__PURE__ */ A(E, {
		...n ? {
			variant: "error",
			onRetry: n
		} : { role: "alert" },
		icon: M,
		title: "Could not load data",
		description: t instanceof Error ? t.message : t
	});
	let o = r && i ? i : a;
	return o ? /* @__PURE__ */ A(E, {
		variant: "default",
		...o
	}) : null;
}
function U(e) {
	if (!e) return;
	let t = () => e.parentElement?.style.setProperty("--ui-group-top", `${e.getBoundingClientRect().height}px`);
	t();
	let n = new ResizeObserver(t);
	return n.observe(e), () => n.disconnect();
}
function W(n) {
	let { state: d, groups: f, data: p, columns: m = [], selection: h, bulkActions: g, pagination: _, rowActions: b, variant: x = "default" } = n;
	t(!!(p || f), "table:rows", "[ui/ResourceTable] Supply data or groups (T7). See RULEBOOK.md#t7.");
	let w = p ?? (f ?? []).flatMap((e) => e.rows), T = m.find((e) => e.kind === "primary"), E = (e) => T?.value?.(e) ?? n.getRowId?.(e) ?? "";
	t(!!n.columns, "table:columns", "[ui/ResourceTable] Supply columns (T2). See RULEBOOK.md#t2."), t(!n.columns || m.filter((e) => e.kind === "primary").length === 1, "table:primary", "[ui/ResourceTable] Declare exactly one primary column (T2). See RULEBOOK.md#t2."), t(m.every((e) => typeof e.header == "string" && (e.kind === "custom" ? e.reason?.trim() && e.render : /^(primary|text|number|currency|percent|date|status|badge|link|actions)$/.test(e.kind) && typeof e.value == "function" && !e.render)), "table:kind", "[ui/ResourceTable] Give columns a header, kind and value or a custom renderer with a reason (T2). See RULEBOOK.md#t2."), t([
		"loading",
		"ready",
		"error"
	].includes(d), "table:state", "[ui/ResourceTable] Supply state (T5). See RULEBOOK.md#t5."), t(!!n.empty?.title && !!n.empty.icon, "table:empty", "[ui/ResourceTable] Provide an empty title and icon (T6). See RULEBOOK.md#t6."), t(w.length <= 100 || !!_, "table:pagination", "[ui/ResourceTable] Paginate more than 100 rows (T9). See RULEBOOK.md#t9."), t(!!(n.caption || n["aria-label"]), "table:name", "[ui/ResourceTable] Supply caption or aria-label (T11). See RULEBOOK.md#t11."), t(!h || !!n.getRowId, "table:getRowId", "[ui/ResourceTable] Supply getRowId with selection (T10). See RULEBOOK.md#t10."), t(n.sort === void 0 || !!n.onSortChange, "table:onSortChange", "[ui/ResourceTable] Supply onSortChange with sort (T8). See RULEBOOK.md#t8."), t(!n.onSortChange || n.sort !== void 0, "table:sort", "[ui/ResourceTable] Supply sort with onSortChange (T8). See RULEBOOK.md#t8.");
	let M = r() === "table-page", [N, P] = re(null), F = n.onSortChange ? n.sort : _ ? null : N, I = n.onSortChange ?? (_ ? void 0 : P), L = f ?? [{
		id: "rows",
		title: "",
		rows: w
	}], B = d === "loading", W = n["aria-label"]?.trim() || n.caption?.trim(), G = ne(null);
	te(() => {
		let e = G.current;
		if (!B || !e) return;
		let t = requestAnimationFrame(() => {
			t = requestAnimationFrame(() => {
				e.textContent = W ? `Loading ${W}…` : "Loading…";
			});
		});
		return () => {
			cancelAnimationFrame(t), e.textContent = "";
		};
	}, [B, W]);
	let K = b ? [...m, {
		key: "__actions",
		kind: "actions",
		header: "Actions",
		value: b
	}] : m, q = K.length + Number(!!h), J = h?.selected, Y = h && n.getRowId ? w.map(n.getRowId) : [], X = Y.filter((e) => J?.has(e)).length;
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
				"percent",
				"date"
			].includes(e.kind),
			lowPriority: e.lowPriority,
			pin: t ? "end" : e.pin,
			align: t ? "right" : e.kind === "primary" || e.kind === "text" || e.wrap ? "left" : void 0
		};
	}
	let $ = _ && /* @__PURE__ */ A(D, {
		..._,
		loading: B,
		announceLoading: !1
	});
	return /* @__PURE__ */ j(k, { children: [
		J && !!g?.length && /* @__PURE__ */ A(C, {
			count: J.size,
			actions: g
		}),
		/* @__PURE__ */ j(i, {
			variant: x,
			density: n.density,
			headerAppearance: n.headerAppearance,
			rowDividers: n.rowDividers,
			stickyHeader: !!f,
			maxHeight: n.maxHeight,
			striped: n.striped,
			className: "text-xs",
			caption: n.caption,
			"aria-label": n["aria-label"],
			"aria-busy": B,
			beforeTable: /* @__PURE__ */ A("span", {
				ref: G,
				className: "sr-only",
				role: "status"
			}),
			children: [/* @__PURE__ */ A(u, {
				ref: f ? U : void 0,
				children: /* @__PURE__ */ j(s, { children: [h && /* @__PURE__ */ A(o, {
					className: "ui-table-selection",
					children: /* @__PURE__ */ A(y, {
						"aria-label": "Select all on this page",
						checked: X > 0 && X === Y.length,
						indeterminate: X > 0 && X < Y.length,
						disabled: !Y.length || d !== "ready",
						onCheckedChange: (e) => Z(Y, e)
					})
				}), K.map((e) => {
					let t = I && e.sortable && (n.onSortChange || e.kind !== "custom" && e.kind !== "actions");
					return /* @__PURE__ */ A(o, {
						...Q(e),
						style: { width: e.width },
						sort: t && F?.key === e.key ? F.dir === "asc" ? "ascending" : "descending" : void 0,
						onSort: t ? (t) => I?.({
							key: e.key,
							dir: t === "ascending" ? "asc" : "desc"
						}) : void 0,
						children: e.header
					}, e.key);
				})] })
			}), B ? /* @__PURE__ */ A(c, { children: [
				0,
				1,
				2
			].map((e) => /* @__PURE__ */ j(s, {
				"aria-hidden": "true",
				children: [h && /* @__PURE__ */ A(a, {}), K.map((e) => /* @__PURE__ */ A(a, {
					...Q(e),
					children: /* @__PURE__ */ A(O, { height: "1rem" })
				}, e.key))]
			}, e)) }) : d === "error" || !w.length ? /* @__PURE__ */ A(c, { children: /* @__PURE__ */ A(l, {
				colSpan: q,
				children: H(n)
			}) }) : L.map((t) => /* @__PURE__ */ j(c, { children: [f && /* @__PURE__ */ A(s, { children: /* @__PURE__ */ A(o, {
				scope: "rowgroup",
				colSpan: q,
				className: "bg-bg-secondary sticky z-10",
				style: { top: "var(--ui-group-top)" },
				children: /* @__PURE__ */ j("div", {
					className: "flex items-center gap-2",
					children: [
						t.title,
						t.count != null && /* @__PURE__ */ A(v, {
							tone: "default",
							children: t.count
						}),
						t.actions && /* @__PURE__ */ A(S, { actions: t.actions })
					]
				})
			}) }), (F && !n.onSortChange ? ee(t.rows, m, F.key, F.dir) : t.rows).map((t) => {
				let r = E(t), i = n.getRowId?.(t) ?? r, o = J?.has(i);
				return /* @__PURE__ */ j(s, {
					selected: o,
					...R(t, n),
					children: [h && /* @__PURE__ */ A(a, {
						className: "ui-table-selection",
						"data-row-interactive": "",
						style: n.getRowHref && z,
						children: /* @__PURE__ */ A(y, {
							"aria-label": `Select ${r}`,
							checked: o,
							onCheckedChange: (e) => Z([i], e)
						})
					}), K.map((i) => /* @__PURE__ */ A(a, {
						...Q(i),
						nowrap: !i.wrap,
						style: n.getRowHref && !i.pin && i.kind !== "actions" && (i.interactive || i.kind === "custom" || i.kind === "link") ? z : void 0,
						"data-row-primary": i.kind === "primary" ? "" : void 0,
						"data-row-interactive": i.interactive || i.kind === "actions" ? "" : void 0,
						className: e(i.kind === "primary" && "font-medium", i.kind === "text" && "text-text-secondary"),
						children: V(i, t, r, n)
					}, i.key))]
				}, i);
			})] }, t.id))]
		}),
		M && $ ? /* @__PURE__ */ A("div", {
			className: "ui-table-page-pagination",
			children: $
		}) : $
	] });
}
//#endregion
export { I as ResourceTable };
