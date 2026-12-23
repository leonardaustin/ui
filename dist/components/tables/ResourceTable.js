import { cn as e } from "../../lib/cn.js";
import { devCheck as t } from "../../lib/dev.js";
import { toneClasses as n, toneColor as r } from "../../lib/tones.js";
import { InternalTable as i, InternalTableCell as a, InternalTableHeaderCell as o, InternalTableRow as s, TableBody as c, TableEmptyRow as l, TableHead as u } from "./Table.js";
import { ActionLinkContext as d } from "../ui/ActionGroup.js";
import { useLocalRenderLink as f } from "../../providers/useLocalRenderLink.js";
import { ButtonBase as p } from "../ui/Button.js";
import { Badge as m } from "../ui/Badge.js";
import { Checkbox as h } from "../ui/Checkbox.js";
import { ActionLink as g } from "../ui/ActionLink.js";
import { ActionButton as _, ActionButtons as v } from "../ui/ActionButton.js";
import { ActionMenu as y } from "../ui/ActionMenu.js";
import { BulkBar as ee } from "../ui/BulkBar.js";
import { Num as b } from "../ui/Num.js";
import { DateTime as x } from "../ui/DateTime.js";
import { EmptyState as S } from "../ui/EmptyState.js";
import { PaginationBar as C } from "../ui/PaginationBar.js";
import { Skeleton as w } from "../ui/Skeleton.js";
import { sortRows as T } from "./sortRows.js";
import { useEffect as E, useRef as D, useState as O } from "react";
import { Fragment as k, jsx as A, jsxs as j } from "react/jsx-runtime";
import { CircleAlert as M } from "lucide-react";
//#region src/components/tables/ResourceTable.tsx
var N = "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]";
function P(e) {
	return !e.defaultPrevented && !e.repeat && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ");
}
function F(e) {
	return /* @__PURE__ */ A(d, {
		value: f(e.renderLink),
		children: /* @__PURE__ */ A(W, { ...e })
	});
}
function I({ actions: e, name: t }) {
	let [n] = e;
	return n ? e.length > 1 ? /* @__PURE__ */ A(y, {
		actions: e,
		name: t
	}) : /* @__PURE__ */ A(_, {
		action: n,
		variant: n.tone === "danger" ? "danger" : "primary",
		size: "xs",
		accessibleName: `${n.label} for ${t}`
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
	let n = [], r = t.global ? t.flags : t.flags + "g", i = 0;
	for (let a of e.matchAll(new RegExp(t.source, r))) a[0] && (n.push(e.slice(i, a.index), /* @__PURE__ */ A("mark", {
		className: "bg-accent-muted text-accent-fg rounded-sm",
		children: a[0]
	}, a.index)), i = a.index + a[0].length);
	return i ? /* @__PURE__ */ j("span", { children: [n, e.slice(i)] }) : e;
}
function B(t, n) {
	let r = n.highlight ? z(t, n.highlight) : t;
	return n.truncate ? /* @__PURE__ */ A("span", {
		className: e("inline-block truncate", n.mono && "font-mono"),
		style: {
			...n.kind !== "text" && R,
			...n.width && {
				contain: "inline-size",
				width: "100%",
				minWidth: `min(10ch, ${n.width})`
			},
			maxWidth: n.width ?? "clamp(12rem, 30cqi, 32rem)",
			textDecorationLine: "inherit",
			verticalAlign: "middle"
		},
		title: t,
		children: r
	}) : n.mono ? /* @__PURE__ */ A("span", {
		className: "font-mono",
		children: r
	}) : r;
}
function V(e, t, n, r) {
	let i = H(e, t, n, r), a = (e.kind === "primary" || e.kind === "text") && e.description?.(t);
	return !a || i == null ? i : /* @__PURE__ */ j(k, { children: [i, /* @__PURE__ */ A("span", {
		className: "text-text-tertiary block truncate font-normal",
		style: { contain: "inline-size" },
		title: a,
		children: a
	})] });
}
function H(n, i, a, o) {
	if (n.kind === "custom") return n.render?.(i);
	if (n.kind === "primary") {
		let r = o.getRowHref?.(i), s = B(String(a), n);
		return o.variant === "log" && n.wrap && typeof s == "string" && (s = /* @__PURE__ */ A("span", { children: s.split(/(\s+)/).map((e, t) => t % 2 ? e : /* @__PURE__ */ A("span", {
			className: "inline-block max-w-full",
			children: e
		}, t)) })), r == null ? o.onRowClick ? (t(!!String(a).trim(), "table:primaryButton", "[ui/ResourceTable] Supply a nonempty primary label for onRowClick (D10). See RULEBOOK.md#d10."), /* @__PURE__ */ A(p, {
			variant: "link",
			size: o.variant === "log" || n.description ? "xs" : "sm",
			className: e(n.truncate && n.width && "w-full text-left", n.description && "ui-table-described-label"),
			onClick: () => o.onRowClick?.(i),
			children: s
		})) : s : /* @__PURE__ */ j(g, {
			href: r,
			appearance: "row",
			children: [s, !n.interactive && /* @__PURE__ */ A("span", {
				"aria-hidden": "true",
				className: "absolute inset-0"
			})]
		});
	}
	let s = n.value?.(i);
	if (s === void 0) return null;
	if (s === null) return "—";
	switch (n.kind) {
		case "date": return /* @__PURE__ */ A(x, { value: s });
		case "currency":
		case "number":
		case "percent": return typeof s == "string" && n.kind !== "percent" ? s : /* @__PURE__ */ A(b, {
			value: Number(s),
			kind: n.kind,
			currency: n.currency
		});
		case "badge": return /* @__PURE__ */ A(m, {
			tone: n.tone?.(i) ?? "default",
			children: String(s)
		});
		case "status": return /* @__PURE__ */ A(m, {
			dot: !0,
			tone: n.tone ? r(n.tone(i)) : "default",
			children: String(s)
		});
		case "link": return typeof s != "object" || !("href" in s) ? null : /* @__PURE__ */ A(g, {
			href: s.href,
			children: B(s.label, n)
		});
		case "actions": return Array.isArray(s) ? (o.variant === "log" || o.rowActionsMenu) && s.length ? /* @__PURE__ */ A(y, {
			actions: s,
			name: a
		}) : /* @__PURE__ */ A(I, {
			actions: s,
			name: a
		}) : null;
		default: return B(String(s), n);
	}
}
function U({ state: e, error: t, onRetry: n, filtered: r, emptyFiltered: i, empty: a }) {
	if (e === "error") return /* @__PURE__ */ A(S, {
		...n ? {
			variant: "error",
			onRetry: n
		} : { role: "alert" },
		icon: M,
		title: "Could not load data",
		description: t instanceof Error ? t.message : t
	});
	let o = r && i ? i : a;
	return o ? /* @__PURE__ */ A(S, {
		variant: "default",
		...o
	}) : null;
}
function te(e) {
	if (!e) return;
	let t = () => e.parentElement?.style.setProperty("--ui-group-top", `${e.getBoundingClientRect().height}px`);
	t();
	let n = new ResizeObserver(t);
	return n.observe(e), () => n.disconnect();
}
function W(r) {
	let { state: d, groups: f, data: p, columns: g = [], selection: _, bulkActions: y, pagination: b, rowActions: x, variant: S = "default" } = r;
	t(!!(p || f), "table:rows", "[ui/ResourceTable] Supply data or groups (T7). See RULEBOOK.md#t7.");
	let M = p ?? (f ?? []).flatMap((e) => e.rows), N = g.find((e) => e.kind === "primary"), P = (e) => N?.value?.(e) ?? r.getRowId?.(e) ?? "";
	t(!!r.columns, "table:columns", "[ui/ResourceTable] Supply columns (T2). See RULEBOOK.md#t2."), t(!r.columns || g.filter((e) => e.kind === "primary").length === 1, "table:primary", "[ui/ResourceTable] Declare exactly one primary column (T2). See RULEBOOK.md#t2."), t(g.every((e) => typeof e.header == "string" && (e.kind === "custom" ? e.reason?.trim() && e.render : /^(primary|text|number|currency|percent|date|status|badge|link|actions)$/.test(e.kind) && typeof e.value == "function" && !e.render)), "table:kind", "[ui/ResourceTable] Give columns a header, kind and value or a custom renderer with a reason (T2). See RULEBOOK.md#t2."), t([
		"loading",
		"ready",
		"error"
	].includes(d), "table:state", "[ui/ResourceTable] Supply state (T5). See RULEBOOK.md#t5."), t(!!r.empty?.title && !!r.empty.icon, "table:empty", "[ui/ResourceTable] Provide an empty title and icon (T6). See RULEBOOK.md#t6."), t(M.length <= 100 || !!b, "table:pagination", "[ui/ResourceTable] Paginate more than 100 rows (T9). See RULEBOOK.md#t9."), t(!!(r.caption || r["aria-label"]), "table:name", "[ui/ResourceTable] Supply caption or aria-label (T11). See RULEBOOK.md#t11."), t(!_ || !!r.getRowId, "table:getRowId", "[ui/ResourceTable] Supply getRowId with selection (T10). See RULEBOOK.md#t10."), t(r.sort === void 0 || !!r.onSortChange, "table:onSortChange", "[ui/ResourceTable] Supply onSortChange with sort (T8). See RULEBOOK.md#t8."), t(!r.onSortChange || r.sort !== void 0, "table:sort", "[ui/ResourceTable] Supply sort with onSortChange (T8). See RULEBOOK.md#t8.");
	let [F, I] = O(null), z = r.onSortChange ? r.sort : b ? null : F, B = r.onSortChange ?? (b ? void 0 : I), H = f ?? [{
		id: "rows",
		title: "",
		rows: M
	}], W = d === "loading", G = r["aria-label"]?.trim() || r.caption?.trim(), K = D(null);
	E(() => {
		let e = K.current;
		if (!W || !e) return;
		let t = requestAnimationFrame(() => {
			t = requestAnimationFrame(() => {
				e.textContent = G ? `Loading ${G}…` : "Loading…";
			});
		});
		return () => {
			cancelAnimationFrame(t), e.textContent = "";
		};
	}, [W, G]);
	let q = x ? [...g, {
		key: "__actions",
		kind: "actions",
		header: "Actions",
		value: x
	}] : g, J = q.length + Number(!!_), Y = _?.selected, X = _ && r.getRowId ? M.map(r.getRowId) : [], Z = X.filter((e) => Y?.has(e)).length;
	function Q(e, t) {
		let n = new Set(Y);
		for (let r of e) t ? n.add(r) : n.delete(r);
		_?.onChange(n);
	}
	function $(e) {
		let t = e.kind === "actions";
		return {
			numeric: [
				"number",
				"currency",
				"percent",
				"date"
			].includes(e.kind),
			lowPriority: e.lowPriority,
			pin: e.pin,
			"data-ui-actions": t ? "" : void 0,
			align: t ? "right" : e.kind === "primary" || e.kind === "text" || e.wrap ? "left" : void 0
		};
	}
	return /* @__PURE__ */ j(k, { children: [
		Y && !!y?.length && /* @__PURE__ */ A(ee, {
			count: Y.size,
			actions: y,
			onClear: () => _?.onChange(/* @__PURE__ */ new Set())
		}),
		/* @__PURE__ */ j(i, {
			variant: S,
			density: r.density,
			headerAppearance: r.headerAppearance,
			rowDividers: r.rowDividers,
			stickyHeader: !!f,
			maxHeight: r.maxHeight,
			striped: r.striped,
			className: e("text-xs", S === "log" && "ui-table-log"),
			caption: r.caption,
			"aria-label": r["aria-label"],
			"aria-busy": W,
			beforeTable: /* @__PURE__ */ A("span", {
				ref: K,
				className: "sr-only",
				role: "status"
			}),
			children: [/* @__PURE__ */ A(u, {
				ref: f ? te : void 0,
				children: /* @__PURE__ */ j(s, { children: [_ && /* @__PURE__ */ A(o, {
					className: "ui-table-selection",
					children: /* @__PURE__ */ A(h, {
						"aria-label": "Select all on this page",
						checked: Z > 0 && Z === X.length,
						indeterminate: Z > 0 && Z < X.length,
						disabled: !X.length || d !== "ready",
						onCheckedChange: (e) => Q(X, e)
					})
				}), q.map((e) => {
					let t = B && e.sortable && (r.onSortChange || e.kind !== "custom" && e.kind !== "actions"), n = e.kind === "actions" && !t;
					return /* @__PURE__ */ A(o, {
						...$(e),
						"aria-label": n ? e.header : void 0,
						style: { width: e.kind === "actions" ? "1%" : e.width ?? (S === "log" && e.kind !== "primary" ? "1%" : void 0) },
						sort: t && z?.key === e.key ? z.dir === "asc" ? "ascending" : "descending" : void 0,
						onSort: t ? (t) => B?.({
							key: e.key,
							dir: t === "ascending" ? "asc" : "desc"
						}) : void 0,
						children: !n && e.header
					}, e.key);
				})] })
			}), W ? /* @__PURE__ */ A(c, { children: [
				0,
				1,
				2
			].map((e) => /* @__PURE__ */ j(s, {
				"aria-hidden": "true",
				children: [_ && /* @__PURE__ */ A(a, {}), q.map((e) => /* @__PURE__ */ A(a, {
					...$(e),
					children: /* @__PURE__ */ A(w, { height: "1rem" })
				}, e.key))]
			}, e)) }) : d === "error" || !M.length ? /* @__PURE__ */ A(c, { children: /* @__PURE__ */ A(l, {
				colSpan: J,
				children: U(r)
			}) }) : H.map((t) => /* @__PURE__ */ j(c, { children: [f && /* @__PURE__ */ A(s, { children: /* @__PURE__ */ A(o, {
				scope: "rowgroup",
				colSpan: J,
				className: "bg-bg-secondary sticky z-10",
				style: { top: "var(--ui-group-top)" },
				children: /* @__PURE__ */ j("div", {
					className: "flex items-center gap-2",
					children: [
						t.title,
						t.count != null && /* @__PURE__ */ A(m, {
							tone: "default",
							children: t.count
						}),
						t.actions && /* @__PURE__ */ A(v, {
							actions: t.actions,
							size: "xs"
						})
					]
				})
			}) }), (z && !r.onSortChange ? T(t.rows, g, z.key, z.dir) : t.rows).map((t) => {
				let i = P(t), o = r.getRowId?.(t) ?? i, c = Y?.has(o), l = L(t, r), u = r.rowTone?.(t);
				return /* @__PURE__ */ j(s, {
					"data-row-key": o,
					selected: c,
					...l,
					className: e(l.className, !c && u && n(u).fill),
					children: [_ && /* @__PURE__ */ A(a, {
						className: "ui-table-selection",
						"data-row-interactive": "",
						style: r.getRowHref && R,
						children: /* @__PURE__ */ A(h, {
							"aria-label": `Select ${i}`,
							checked: c,
							onCheckedChange: (e) => Q([o], e)
						})
					}), q.map((o) => /* @__PURE__ */ A(a, {
						...$(o),
						nowrap: !o.wrap,
						style: r.getRowHref && !o.pin && (o.kind === "actions" || o.interactive || o.kind === "custom" || o.kind === "link") ? R : void 0,
						"data-row-primary": o.kind === "primary" ? "" : void 0,
						"data-row-interactive": o.interactive || o.kind === "actions" ? "" : void 0,
						className: e(o.kind === "primary" && S !== "log" && "font-medium", o.kind === "primary" && o.tone && n(o.tone(t)).text, S === "log" && o.kind === "number" && "text-text-tertiary", o.kind === "text" && !o.mono && (o.description ? "text-text-primary" : "text-text-secondary")),
						children: V(o, t, i, r)
					}, o.key))]
				}, o);
			})] }, t.id))]
		}),
		b && /* @__PURE__ */ A("div", {
			className: "ui-table-pagination",
			children: /* @__PURE__ */ A(C, {
				...b,
				loading: W,
				announceLoading: !1
			})
		})
	] });
}
//#endregion
export { F as ResourceTable };
