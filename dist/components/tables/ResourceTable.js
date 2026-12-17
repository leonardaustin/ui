import { cn as e } from "../../lib/cn.js";
import { devCheck as t } from "../../lib/dev.js";
import { toneColor as n } from "../../lib/tones.js";
import { useSurface as r } from "../../providers/SurfaceContext.js";
import { InternalTable as i, InternalTableCell as a, InternalTableHeaderCell as o, InternalTableRow as s, TableBody as c, TableEmptyRow as l, TableHead as ee } from "./Table.js";
import { ActionLinkContext as u, dangerLink as d } from "../ui/ActionGroup.js";
import { useLocalRenderLink as f } from "../../providers/useLocalRenderLink.js";
import { checkTone as p } from "../../lib/actions.js";
import { useDangerAction as m } from "../../lib/useDangerAction.js";
import { ButtonBase as h } from "../ui/Button.js";
import { Checkbox as g } from "../ui/Checkbox.js";
import { ActionLink as _ } from "../ui/ActionLink.js";
import { ActionButton as v, ActionButtons as te } from "../ui/ActionButton.js";
import { Badge as y } from "../ui/Badge.js";
import { BulkBar as ne } from "../ui/BulkBar.js";
import { Num as b } from "../ui/Num.js";
import { DateTime as x } from "../ui/DateTime.js";
import { DropdownMenu as S } from "../ui/DropdownMenu.js";
import { EmptyState as C } from "../ui/EmptyState.js";
import { PaginationBar as w } from "../ui/PaginationBar.js";
import { Skeleton as T } from "../ui/Skeleton.js";
import { sortRows as E } from "./sortRows.js";
import { useEffect as D, useRef as re, useState as ie } from "react";
import { Fragment as O, jsx as k, jsxs as A } from "react/jsx-runtime";
import { CircleAlert as j, Ellipsis as M } from "lucide-react";
//#region src/components/tables/ResourceTable.tsx
var N = "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]";
function P(e) {
	return !e.defaultPrevented && !e.repeat && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ");
}
function F(e) {
	return /* @__PURE__ */ k(u, {
		value: f(e.renderLink),
		children: /* @__PURE__ */ k(U, { ...e })
	});
}
function I({ actions: e, name: t }) {
	let [n, ...r] = e, i = m("ResourceTable");
	return n ? /* @__PURE__ */ A("div", {
		className: "flex items-center justify-end gap-1",
		children: [/* @__PURE__ */ k(v, {
			action: n,
			size: "xs",
			accessibleName: `${n.label} for ${t}`
		}), r.length > 0 && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k(S, {
			triggerIcon: M,
			triggerLabel: `More actions for ${t}`,
			items: r.map((e) => {
				let n = {
					label: `${e.label} for ${t}`,
					disabled: e.disabled || e.loading,
					icon: e.icon && /* @__PURE__ */ k(e.icon, {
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
						[d]: !0,
						disabled: n.disabled || !p("ResourceTable", e, "link"),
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
function L(t, { onRowClick: n, getRowHref: r }) {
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
		className: e(N, r && "relative z-0"),
		onClick: a,
		onAuxClick: r ? (e) => {
			e.button === 1 && a(e);
		} : void 0,
		onKeyDown(e) {
			!P(e) || r && e.key === " " || (e.preventDefault(), i(e));
		}
	};
}
var R = {
	position: "relative",
	zIndex: 1
};
function z(e, t) {
	return t.truncate ? /* @__PURE__ */ k("span", {
		className: "inline-block truncate",
		style: {
			...t.kind !== "text" && R,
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
function B(e, r, i, a) {
	if (e.kind === "custom") return e.render?.(r);
	if (e.kind === "primary") {
		let n = a.getRowHref?.(r), o = z(String(i), e);
		return n == null ? a.onRowClick ? (t(!!String(i).trim(), "table:primaryButton", "[ui/ResourceTable] Supply a nonempty primary label for onRowClick (D10). See RULEBOOK.md#d10."), /* @__PURE__ */ k(h, {
			variant: "link",
			size: "sm",
			className: e.truncate && e.width ? "w-full text-left" : void 0,
			onClick: () => a.onRowClick?.(r),
			children: o
		})) : o : /* @__PURE__ */ A(_, {
			href: n,
			appearance: "row",
			children: [o, !e.interactive && /* @__PURE__ */ k("span", {
				"aria-hidden": "true",
				className: "absolute inset-0"
			})]
		});
	}
	let o = e.value?.(r);
	if (o === void 0) return null;
	if (o === null) return "—";
	switch (e.kind) {
		case "date": return /* @__PURE__ */ k(x, { value: o });
		case "currency":
		case "number":
		case "percent": return /* @__PURE__ */ k(b, {
			value: Number(o),
			kind: e.kind,
			currency: e.currency
		});
		case "badge": return /* @__PURE__ */ k(y, {
			tone: "default",
			children: String(o)
		});
		case "status": return /* @__PURE__ */ k(y, {
			dot: !0,
			tone: e.tone ? n(e.tone(r)) : "default",
			children: String(o)
		});
		case "link": return typeof o != "object" || !("href" in o) ? null : /* @__PURE__ */ k(_, {
			href: o.href,
			children: z(o.label, e)
		});
		case "actions": return Array.isArray(o) ? /* @__PURE__ */ k(I, {
			actions: o,
			name: i
		}) : null;
		default: return z(String(o), e);
	}
}
function V({ state: e, error: t, onRetry: n, filtered: r, emptyFiltered: i, empty: a }) {
	if (e === "error") return /* @__PURE__ */ k(C, {
		...n ? {
			variant: "error",
			onRetry: n
		} : { role: "alert" },
		icon: j,
		title: "Could not load data",
		description: t instanceof Error ? t.message : t
	});
	let o = r && i ? i : a;
	return o ? /* @__PURE__ */ k(C, {
		variant: "default",
		...o
	}) : null;
}
function H(e) {
	if (!e) return;
	let t = () => e.parentElement?.style.setProperty("--ui-group-top", `${e.getBoundingClientRect().height}px`);
	t();
	let n = new ResizeObserver(t);
	return n.observe(e), () => n.disconnect();
}
function U(n) {
	let { state: u, groups: d, data: f, columns: p = [], selection: m, bulkActions: h, pagination: _, rowActions: v, variant: b = "default" } = n;
	t(!!(f || d), "table:rows", "[ui/ResourceTable] Supply data or groups (T7). See RULEBOOK.md#t7.");
	let x = f ?? (d ?? []).flatMap((e) => e.rows), S = p.find((e) => e.kind === "primary"), C = (e) => S?.value?.(e) ?? n.getRowId?.(e) ?? "";
	t(!!n.columns, "table:columns", "[ui/ResourceTable] Supply columns (T2). See RULEBOOK.md#t2."), t(!n.columns || p.filter((e) => e.kind === "primary").length === 1, "table:primary", "[ui/ResourceTable] Declare exactly one primary column (T2). See RULEBOOK.md#t2."), t(p.every((e) => typeof e.header == "string" && (e.kind === "custom" ? e.reason?.trim() && e.render : /^(primary|text|number|currency|percent|date|status|badge|link|actions)$/.test(e.kind) && typeof e.value == "function" && !e.render)), "table:kind", "[ui/ResourceTable] Give columns a header, kind and value or a custom renderer with a reason (T2). See RULEBOOK.md#t2."), t([
		"loading",
		"ready",
		"error"
	].includes(u), "table:state", "[ui/ResourceTable] Supply state (T5). See RULEBOOK.md#t5."), t(!!n.empty?.title && !!n.empty.icon, "table:empty", "[ui/ResourceTable] Provide an empty title and icon (T6). See RULEBOOK.md#t6."), t(x.length <= 100 || !!_, "table:pagination", "[ui/ResourceTable] Paginate more than 100 rows (T9). See RULEBOOK.md#t9."), t(!!(n.caption || n["aria-label"]), "table:name", "[ui/ResourceTable] Supply caption or aria-label (T11). See RULEBOOK.md#t11."), t(!m || !!n.getRowId, "table:getRowId", "[ui/ResourceTable] Supply getRowId with selection (T10). See RULEBOOK.md#t10."), t(n.sort === void 0 || !!n.onSortChange, "table:onSortChange", "[ui/ResourceTable] Supply onSortChange with sort (T8). See RULEBOOK.md#t8."), t(!n.onSortChange || n.sort !== void 0, "table:sort", "[ui/ResourceTable] Supply sort with onSortChange (T8). See RULEBOOK.md#t8.");
	let j = r() === "table-page", [M, N] = ie(null), P = n.onSortChange ? n.sort : _ ? null : M, F = n.onSortChange ?? (_ ? void 0 : N), I = d ?? [{
		id: "rows",
		title: "",
		rows: x
	}], z = !!F && (_?.mode === "cursor" || (d ? d.some((e) => (e.count ?? e.rows.length) > 3) : (_?.total ?? x.length) > 3)), U = u === "loading", W = n["aria-label"]?.trim() || n.caption?.trim(), G = re(null);
	D(() => {
		let e = G.current;
		if (!U || !e) return;
		let t = requestAnimationFrame(() => {
			t = requestAnimationFrame(() => {
				e.textContent = W ? `Loading ${W}…` : "Loading…";
			});
		});
		return () => {
			cancelAnimationFrame(t), e.textContent = "";
		};
	}, [U, W]);
	let K = v ? [...p, {
		key: "__actions",
		kind: "actions",
		header: "Actions",
		value: v
	}] : p, q = K.length + Number(!!m), J = m?.selected, Y = m && n.getRowId ? x.map(n.getRowId) : [], X = Y.filter((e) => J?.has(e)).length;
	function Z(e, t) {
		let n = new Set(J);
		for (let r of e) t ? n.add(r) : n.delete(r);
		m?.onChange(n);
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
	let $ = _ && /* @__PURE__ */ k(w, {
		..._,
		loading: U,
		announceLoading: !1
	});
	return /* @__PURE__ */ A(O, { children: [
		J && !!h?.length && /* @__PURE__ */ k(ne, {
			count: J.size,
			actions: h
		}),
		/* @__PURE__ */ A(i, {
			variant: b,
			stickyHeader: !!d,
			maxHeight: n.maxHeight,
			striped: n.striped,
			className: "text-xs",
			caption: n.caption,
			"aria-label": n["aria-label"],
			"aria-busy": U,
			beforeTable: /* @__PURE__ */ k("span", {
				ref: G,
				className: "sr-only",
				role: "status"
			}),
			children: [/* @__PURE__ */ k(ee, {
				ref: d ? H : void 0,
				children: /* @__PURE__ */ A(s, { children: [m && /* @__PURE__ */ k(o, { children: /* @__PURE__ */ k(g, {
					"aria-label": "Select all on this page",
					checked: X > 0 && X === Y.length,
					indeterminate: X > 0 && X < Y.length,
					disabled: !Y.length || u !== "ready",
					onCheckedChange: (e) => Z(Y, e)
				}) }), K.map((e) => {
					let t = z && e.sortable && (n.onSortChange || e.kind !== "custom" && e.kind !== "actions");
					return /* @__PURE__ */ k(o, {
						...Q(e),
						style: { width: e.width },
						sort: t && P?.key === e.key ? P.dir === "asc" ? "ascending" : "descending" : void 0,
						onSort: t ? (t) => F?.({
							key: e.key,
							dir: t === "ascending" ? "asc" : "desc"
						}) : void 0,
						children: e.header
					}, e.key);
				})] })
			}), U ? /* @__PURE__ */ k(c, { children: [
				0,
				1,
				2
			].map((e) => /* @__PURE__ */ A(s, {
				"aria-hidden": "true",
				children: [m && /* @__PURE__ */ k(a, {}), K.map((e) => /* @__PURE__ */ k(a, {
					...Q(e),
					children: /* @__PURE__ */ k(T, { height: "1rem" })
				}, e.key))]
			}, e)) }) : u === "error" || !x.length ? /* @__PURE__ */ k(c, { children: /* @__PURE__ */ k(l, {
				colSpan: q,
				children: V(n)
			}) }) : I.map((t) => /* @__PURE__ */ A(c, { children: [d && /* @__PURE__ */ k(s, { children: /* @__PURE__ */ k(o, {
				scope: "rowgroup",
				colSpan: q,
				className: "bg-bg-secondary sticky z-10",
				style: { top: "var(--ui-group-top)" },
				children: /* @__PURE__ */ A("div", {
					className: "flex items-center gap-2",
					children: [
						t.title,
						t.count != null && /* @__PURE__ */ k(y, {
							tone: "default",
							children: t.count
						}),
						t.actions && /* @__PURE__ */ k(te, { actions: t.actions })
					]
				})
			}) }), (P && !n.onSortChange ? E(t.rows, p, P.key, P.dir) : t.rows).map((t) => {
				let r = C(t), i = n.getRowId?.(t) ?? r, o = J?.has(i);
				return /* @__PURE__ */ A(s, {
					selected: o,
					...L(t, n),
					children: [m && /* @__PURE__ */ k(a, {
						"data-row-interactive": "",
						style: n.getRowHref && R,
						children: /* @__PURE__ */ k(g, {
							"aria-label": `Select ${r}`,
							checked: o,
							onCheckedChange: (e) => Z([i], e)
						})
					}), K.map((i) => /* @__PURE__ */ k(a, {
						...Q(i),
						nowrap: !i.wrap,
						style: n.getRowHref && !i.pin && i.kind !== "actions" && (i.interactive || i.kind === "custom" || i.kind === "link") ? R : void 0,
						"data-row-primary": i.kind === "primary" ? "" : void 0,
						"data-row-interactive": i.interactive || i.kind === "actions" ? "" : void 0,
						className: e(i.kind === "primary" && "font-medium", i.kind === "text" && "text-text-secondary"),
						children: B(i, t, r, n)
					}, i.key))]
				}, i);
			})] }, t.id))]
		}),
		j && $ ? /* @__PURE__ */ k("div", {
			className: "ui-table-page-pagination",
			children: $
		}) : $
	] });
}
//#endregion
export { F as ResourceTable };
