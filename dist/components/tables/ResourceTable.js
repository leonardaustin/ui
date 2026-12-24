import { cn as e } from "../../lib/cn.js";
import { devCheck as t } from "../../lib/dev.js";
import { toneClasses as n, toneColor as r } from "../../lib/tones.js";
import { InternalTable as i, InternalTableCell as a, InternalTableHeaderCell as o, InternalTableRow as s, TableBody as c, TableEmptyRow as l, TableHead as u } from "./Table.js";
import { ActionLinkContext as d } from "../ui/ActionGroup.js";
import { useLocalRenderLink as f } from "../../providers/useLocalRenderLink.js";
import { actionLabel as p } from "../../lib/actions.js";
import { ButtonBase as m } from "../ui/Button.js";
import { Badge as h } from "../ui/Badge.js";
import { Checkbox as g } from "../ui/Checkbox.js";
import { ActionLink as _ } from "../ui/ActionLink.js";
import { ActionButton as v, ActionButtons as ee } from "../ui/ActionButton.js";
import { ActionMenu as y } from "../ui/ActionMenu.js";
import { BulkBar as b } from "../ui/BulkBar.js";
import { Num as x } from "../ui/Num.js";
import { DateTime as S } from "../ui/DateTime.js";
import { EmptyState as C } from "../ui/EmptyState.js";
import { PaginationBar as w } from "../ui/PaginationBar.js";
import { Skeleton as T } from "../ui/Skeleton.js";
import { sortRows as E } from "./sortRows.js";
import { useEffect as D, useRef as O, useState as k } from "react";
import { Fragment as A, jsx as j, jsxs as M } from "react/jsx-runtime";
import { CircleAlert as N } from "lucide-react";
//#region src/components/tables/ResourceTable.tsx
var P = "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]";
function F(e) {
	return !e.defaultPrevented && !e.repeat && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ");
}
function I(e) {
	return /* @__PURE__ */ j(d, {
		value: f(e.renderLink),
		children: /* @__PURE__ */ j(G, { ...e })
	});
}
function L({ actions: e, name: t }) {
	let [n] = e;
	return n ? e.length > 1 ? /* @__PURE__ */ j(y, {
		actions: e,
		name: t
	}) : /* @__PURE__ */ j(v, {
		action: n,
		variant: n.tone === "danger" ? "danger" : "primary",
		size: "xs",
		accessibleName: `${p(n)} for ${t}`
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
	let n = [], r = t.global ? t.flags : t.flags + "g", i = 0;
	for (let a of e.matchAll(new RegExp(t.source, r))) a[0] && (n.push(e.slice(i, a.index), /* @__PURE__ */ j("mark", {
		className: "bg-accent-muted text-accent-fg rounded-sm",
		children: a[0]
	}, a.index)), i = a.index + a[0].length);
	return i ? /* @__PURE__ */ M("span", { children: [n, e.slice(i)] }) : e;
}
function V(t, n) {
	let r = n.highlight ? B(t, n.highlight) : t;
	return n.truncate ? /* @__PURE__ */ j("span", {
		className: e("inline-block truncate", n.mono && "font-mono"),
		style: {
			...n.kind !== "text" && z,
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
	}) : n.mono ? /* @__PURE__ */ j("span", {
		className: "font-mono",
		children: r
	}) : r;
}
function te(e, t, n, r) {
	let i = H(e, t, n, r), a = (e.kind === "primary" || e.kind === "text") && e.description?.(t);
	return !a || i == null ? i : /* @__PURE__ */ M(A, { children: [i, /* @__PURE__ */ j("span", {
		className: "text-text-tertiary block truncate font-normal",
		style: { contain: "inline-size" },
		title: a,
		children: a
	})] });
}
function H(n, i, a, o) {
	if (n.kind === "custom") return n.render?.(i);
	if (n.kind === "primary") {
		let r = o.getRowHref?.(i), s = V(String(a), n);
		return o.variant === "log" && n.wrap && typeof s == "string" && (s = /* @__PURE__ */ j("span", { children: s.split(/(\s+)/).map((e, t) => t % 2 ? e : /* @__PURE__ */ j("span", {
			className: "inline-block max-w-full",
			children: e
		}, t)) })), r == null ? o.onRowClick ? (t(!!String(a).trim(), "table:primaryButton", "[ui/ResourceTable] Supply a nonempty primary label for onRowClick (D10). See RULEBOOK.md#d10."), /* @__PURE__ */ j(m, {
			variant: "link",
			size: o.variant === "log" || n.description ? "xs" : "sm",
			className: e(n.truncate && n.width && "w-full text-left", n.description && "ui-table-described-label"),
			onClick: () => o.onRowClick?.(i),
			children: s
		})) : s : /* @__PURE__ */ M(_, {
			href: r,
			appearance: "row",
			children: [s, !n.interactive && /* @__PURE__ */ j("span", {
				"aria-hidden": "true",
				className: "absolute inset-0"
			})]
		});
	}
	let s = n.value?.(i);
	if (s === void 0) return null;
	if (s === null) return n.kind === "date" && n.emptyText || "—";
	switch (n.kind) {
		case "date": return /* @__PURE__ */ j(S, {
			value: s,
			showTime: n.showTime,
			timeZone: n.timeZone
		});
		case "currency":
		case "number":
		case "percent": return typeof s == "string" && n.kind !== "percent" ? s : /* @__PURE__ */ j(x, {
			value: Number(s),
			kind: n.kind,
			currency: n.currency
		});
		case "badge": return /* @__PURE__ */ j(h, {
			tone: n.tone?.(i) ?? "default",
			children: String(s)
		});
		case "status": return /* @__PURE__ */ j(h, {
			dot: !0,
			tone: n.tone ? r(n.tone(i)) : "default",
			children: String(s)
		});
		case "link": return typeof s != "object" || !("href" in s) ? null : /* @__PURE__ */ j(_, {
			href: s.href,
			children: V(s.label, n)
		});
		case "actions": return Array.isArray(s) ? (o.variant === "log" || o.rowActionsMenu) && s.length ? /* @__PURE__ */ j(y, {
			actions: s,
			name: a
		}) : /* @__PURE__ */ j(L, {
			actions: s,
			name: a
		}) : null;
		default: return V(String(s), n);
	}
}
function U({ state: e, error: t, onRetry: n, filtered: r, emptyFiltered: i, empty: a }) {
	if (e === "error") return /* @__PURE__ */ j(C, {
		...n ? {
			variant: "error",
			onRetry: n
		} : { role: "alert" },
		icon: N,
		title: "Could not load data",
		description: t instanceof Error ? t.message : t
	});
	let o = r && i ? i : a;
	return o ? /* @__PURE__ */ j(C, {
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
function G(r) {
	let { state: d, groups: f, data: p, columns: m = [], selection: _, bulkActions: v, pagination: y, rowActions: x, variant: S = "default" } = r;
	t(!!(p || f), "table:rows", "[ui/ResourceTable] Supply data or groups (T7). See RULEBOOK.md#t7.");
	let C = p ?? (f ?? []).flatMap((e) => e.rows), N = m.find((e) => e.kind === "primary"), P = (e) => N?.value?.(e) ?? r.getRowId?.(e) ?? "";
	t(!!r.columns, "table:columns", "[ui/ResourceTable] Supply columns (T2). See RULEBOOK.md#t2."), t(!r.columns || m.filter((e) => e.kind === "primary").length === 1, "table:primary", "[ui/ResourceTable] Declare exactly one primary column (T2). See RULEBOOK.md#t2."), t(m.every((e) => typeof e.header == "string" && (e.kind === "custom" ? e.reason?.trim() && e.render : /^(primary|text|number|currency|percent|date|status|badge|link|actions)$/.test(e.kind) && typeof e.value == "function" && !e.render)), "table:kind", "[ui/ResourceTable] Give columns a header, kind and value or a custom renderer with a reason (T2). See RULEBOOK.md#t2."), t([
		"loading",
		"ready",
		"error"
	].includes(d), "table:state", "[ui/ResourceTable] Supply state (T5). See RULEBOOK.md#t5."), t(!!r.empty?.title && !!r.empty.icon, "table:empty", "[ui/ResourceTable] Provide an empty title and icon (T6). See RULEBOOK.md#t6."), t(C.length <= 100 || !!y, "table:pagination", "[ui/ResourceTable] Paginate more than 100 rows (T9). See RULEBOOK.md#t9."), t(!!(r.caption || r["aria-label"]), "table:name", "[ui/ResourceTable] Supply caption or aria-label (T11). See RULEBOOK.md#t11."), t(!_ || !!r.getRowId, "table:getRowId", "[ui/ResourceTable] Supply getRowId with selection (T10). See RULEBOOK.md#t10."), t(r.sort === void 0 || !!r.onSortChange, "table:onSortChange", "[ui/ResourceTable] Supply onSortChange with sort (T8). See RULEBOOK.md#t8."), t(!r.onSortChange || r.sort !== void 0, "table:sort", "[ui/ResourceTable] Supply sort with onSortChange (T8). See RULEBOOK.md#t8.");
	let [F, I] = k(null), L = r.onSortChange ? r.sort : y ? null : F, B = r.onSortChange ?? (y ? void 0 : I), V = f ?? [{
		id: "rows",
		title: "",
		rows: C
	}], H = d === "loading", G = r["aria-label"]?.trim() || r.caption?.trim(), K = O(null);
	D(() => {
		let e = K.current;
		if (!H || !e) return;
		let t = requestAnimationFrame(() => {
			t = requestAnimationFrame(() => {
				e.textContent = G ? `Loading ${G}…` : "Loading…";
			});
		});
		return () => {
			cancelAnimationFrame(t), e.textContent = "";
		};
	}, [H, G]);
	let q = x ? [...m, {
		key: "__actions",
		kind: "actions",
		header: "Actions",
		value: x
	}] : m, J = q.length + Number(!!_), Y = _?.selected, X = _ && r.getRowId ? C.map(r.getRowId) : [], Z = X.filter((e) => Y?.has(e)).length;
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
	return /* @__PURE__ */ M(A, { children: [
		Y && !!v?.length && /* @__PURE__ */ j(b, {
			count: Y.size,
			actions: v,
			onClear: () => _?.onChange(/* @__PURE__ */ new Set())
		}),
		/* @__PURE__ */ M(i, {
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
			"aria-busy": H,
			beforeTable: /* @__PURE__ */ j("span", {
				ref: K,
				className: "sr-only fixed",
				role: "status"
			}),
			children: [/* @__PURE__ */ j(u, {
				ref: f ? W : void 0,
				children: /* @__PURE__ */ M(s, { children: [_ && /* @__PURE__ */ j(o, {
					className: "ui-table-selection",
					children: /* @__PURE__ */ j(g, {
						"aria-label": "Select all on this page",
						checked: Z > 0 && Z === X.length,
						indeterminate: Z > 0 && Z < X.length,
						disabled: !X.length || d !== "ready",
						onCheckedChange: (e) => Q(X, e)
					})
				}), q.map((e) => {
					let t = B && e.sortable && (r.onSortChange || e.kind !== "custom" && e.kind !== "actions"), n = e.kind === "actions" && !t;
					return /* @__PURE__ */ j(o, {
						...$(e),
						"aria-label": n ? e.header : void 0,
						style: { width: e.kind === "actions" ? "1%" : e.width ?? (S === "log" && e.kind !== "primary" ? "1%" : void 0) },
						sort: t && L?.key === e.key ? L.dir === "asc" ? "ascending" : "descending" : void 0,
						onSort: t ? (t) => B?.({
							key: e.key,
							dir: t === "ascending" ? "asc" : "desc"
						}) : void 0,
						children: !n && e.header
					}, e.key);
				})] })
			}), H ? /* @__PURE__ */ j(c, { children: [
				0,
				1,
				2
			].map((e) => /* @__PURE__ */ M(s, {
				"aria-hidden": "true",
				children: [_ && /* @__PURE__ */ j(a, {}), q.map((e) => /* @__PURE__ */ j(a, {
					...$(e),
					children: /* @__PURE__ */ j(T, { height: "1rem" })
				}, e.key))]
			}, e)) }) : d === "error" || !C.length ? /* @__PURE__ */ j(c, { children: /* @__PURE__ */ j(l, {
				colSpan: J,
				children: U(r)
			}) }) : V.map((t) => /* @__PURE__ */ M(c, { children: [f && /* @__PURE__ */ j(s, { children: /* @__PURE__ */ j(o, {
				scope: "rowgroup",
				colSpan: J,
				className: "bg-bg-secondary sticky z-10",
				style: { top: "var(--ui-group-top)" },
				children: /* @__PURE__ */ M("div", {
					className: "flex items-center gap-2",
					children: [
						t.title,
						t.count != null && /* @__PURE__ */ j(h, {
							tone: "default",
							children: t.count
						}),
						t.actions && /* @__PURE__ */ j(ee, {
							actions: t.actions,
							size: "xs"
						})
					]
				})
			}) }), (L && !r.onSortChange ? E(t.rows, m, L.key, L.dir) : t.rows).map((t) => {
				let i = P(t), o = r.getRowId?.(t) ?? i, c = Y?.has(o), l = R(t, r), u = r.rowTone?.(t);
				return /* @__PURE__ */ M(s, {
					"data-row-key": o,
					selected: c,
					...l,
					className: e(l.className, !c && u && n(u).fill),
					children: [_ && /* @__PURE__ */ j(a, {
						className: "ui-table-selection",
						"data-row-interactive": "",
						style: r.getRowHref && z,
						children: /* @__PURE__ */ j(g, {
							"aria-label": `Select ${i}`,
							checked: c,
							onCheckedChange: (e) => Q([o], e)
						})
					}), q.map((o) => /* @__PURE__ */ j(a, {
						...$(o),
						nowrap: !o.wrap,
						style: r.getRowHref && !o.pin && (o.kind === "actions" || o.interactive || o.kind === "custom" || o.kind === "link") ? z : void 0,
						"data-row-primary": o.kind === "primary" ? "" : void 0,
						"data-row-interactive": o.interactive || o.kind === "actions" ? "" : void 0,
						className: e(o.kind === "primary" && S !== "log" && "font-medium", o.kind === "primary" && o.tone && n(o.tone(t)).text, S === "log" && o.kind === "number" && "text-text-tertiary", o.kind === "text" && !o.mono && (o.description ? "text-text-primary" : "text-text-secondary")),
						children: te(o, t, i, r)
					}, o.key))]
				}, o);
			})] }, t.id))]
		}),
		y && /* @__PURE__ */ j("div", {
			className: "ui-table-pagination",
			children: /* @__PURE__ */ j(w, {
				...y,
				loading: H,
				announceLoading: !1
			})
		})
	] });
}
//#endregion
export { I as ResourceTable };
