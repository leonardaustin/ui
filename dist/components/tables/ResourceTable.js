import { cn as e } from "../../lib/cn.js";
import { devCheck as t } from "../../lib/dev.js";
import { toneClasses as n, toneColor as r } from "../../lib/tones.js";
import { InternalTable as i, InternalTableCell as a, InternalTableHeaderCell as o, InternalTableRow as s, TableBody as c, TableEmptyRow as l, TableHead as u } from "./Table.js";
import { ActionLinkContext as d } from "../ui/ActionGroup.js";
import { useLocalRenderLink as f } from "../../providers/useLocalRenderLink.js";
import { useBelowBreakpoint as ee } from "../../hooks/useBelowBreakpoint.js";
import { actionLabel as p } from "../../lib/actions.js";
import { ButtonBase as m } from "../ui/Button.js";
import { Badge as h } from "../ui/Badge.js";
import { Checkbox as g } from "../ui/Checkbox.js";
import { ActionLink as _ } from "../ui/ActionLink.js";
import { ActionButton as v, ActionButtons as y } from "../ui/ActionButton.js";
import { ActionMenu as b } from "../ui/ActionMenu.js";
import { BulkBar as x } from "../ui/BulkBar.js";
import { Num as S } from "../ui/Num.js";
import { DateTime as C } from "../ui/DateTime.js";
import { EmptyState as w } from "../ui/EmptyState.js";
import { PaginationBar as te } from "../ui/PaginationBar.js";
import { Skeleton as ne } from "../ui/Skeleton.js";
import { sortRows as re } from "./sortRows.js";
import { useEffect as ie, useRef as T, useState as E } from "react";
import { Fragment as D, jsx as O, jsxs as k } from "react/jsx-runtime";
import { CircleAlert as A } from "lucide-react";
//#region src/components/tables/ResourceTable.tsx
var j = "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]";
function M(e) {
	return !e.defaultPrevented && !e.repeat && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ");
}
function N(e) {
	return /* @__PURE__ */ O(d, {
		value: f(e.renderLink),
		children: /* @__PURE__ */ O(U, { ...e })
	});
}
function P({ actions: e, name: t, quiet: n }) {
	let [r] = e;
	return r ? e.length > 1 ? /* @__PURE__ */ O(b, {
		actions: e,
		name: t
	}) : /* @__PURE__ */ O(v, {
		action: r,
		variant: r.tone === "danger" ? "danger" : n ? "secondary" : "primary",
		size: "xs",
		accessibleName: `${p(r)} for ${t}`
	}) : null;
}
function F(t, { onRowClick: n, getRowHref: r }) {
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
		className: e(j, r && "relative z-0"),
		onClick: a,
		onAuxClick: r ? (e) => {
			e.button === 1 && a(e);
		} : void 0,
		onKeyDown(e) {
			!M(e) || r && e.key === " " || (e.preventDefault(), i(e));
		}
	};
}
var I = {
	position: "relative",
	zIndex: 1
};
function L(e, t) {
	let n = [], r = t.global ? t.flags : t.flags + "g", i = 0;
	for (let a of e.matchAll(new RegExp(t.source, r))) a[0] && (n.push(e.slice(i, a.index), /* @__PURE__ */ O("mark", {
		className: "bg-accent-muted text-accent-fg rounded-sm",
		children: a[0]
	}, a.index)), i = a.index + a[0].length);
	return i ? /* @__PURE__ */ k("span", { children: [n, e.slice(i)] }) : e;
}
function R(t, n) {
	let r = n.highlight ? L(t, n.highlight) : t;
	return n.truncate ? /* @__PURE__ */ O("span", {
		className: e("inline-block truncate", n.mono && "font-mono"),
		style: {
			...n.kind !== "text" && I,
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
	}) : n.mono ? /* @__PURE__ */ O("span", {
		className: "font-mono",
		children: r
	}) : r;
}
function z(e, t, n, r) {
	let i = B(e, t, n, r), a = (e.kind === "primary" || e.kind === "text") && e.description?.(t);
	return !a || i == null ? i : /* @__PURE__ */ k(D, { children: [i, /* @__PURE__ */ O("span", {
		className: "text-text-tertiary block truncate font-normal",
		style: { contain: "inline-size" },
		title: a,
		children: a
	})] });
}
function B(n, i, a, o) {
	if (n.kind === "custom") return n.render?.(i);
	if (n.kind === "primary") {
		let r = o.getRowHref?.(i), s = R(String(a), n);
		return o.variant === "log" && n.wrap && typeof s == "string" && (s = /* @__PURE__ */ O("span", { children: s.split(/(\s+)/).map((e, t) => t % 2 ? e : /* @__PURE__ */ O("span", {
			className: "inline-block max-w-full",
			children: e
		}, t)) })), r == null ? o.onRowClick ? (t(!!String(a).trim(), "table:primaryButton", "[ui/ResourceTable] Supply a nonempty primary label for onRowClick (D10). See RULEBOOK.md#d10."), /* @__PURE__ */ O(m, {
			variant: "link",
			size: o.variant === "log" || n.description ? "xs" : "sm",
			className: e(n.truncate && n.width && "w-full text-left", n.description && "ui-table-described-label"),
			onClick: () => o.onRowClick?.(i),
			children: s
		})) : s : /* @__PURE__ */ k(_, {
			href: r,
			appearance: "row",
			children: [s, !n.interactive && /* @__PURE__ */ O("span", {
				"aria-hidden": "true",
				className: "absolute inset-0"
			})]
		});
	}
	let s = n.value?.(i);
	if (s === void 0) return null;
	if (s === null) return n.kind === "date" && n.emptyText || "—";
	switch (n.kind) {
		case "date": return /* @__PURE__ */ O(C, {
			value: s,
			showTime: n.showTime,
			timeZone: n.timeZone
		});
		case "currency":
		case "number":
		case "percent": return typeof s == "string" && n.kind !== "percent" ? s : /* @__PURE__ */ O(S, {
			value: Number(s),
			kind: n.kind,
			currency: n.currency
		});
		case "badge": return /* @__PURE__ */ O(h, {
			tone: n.tone?.(i) ?? "default",
			children: String(s)
		});
		case "status": return /* @__PURE__ */ O(h, {
			dot: !0,
			tone: n.tone ? r(n.tone(i)) : "default",
			children: String(s)
		});
		case "link": return typeof s != "object" || !("href" in s) ? null : /* @__PURE__ */ O(_, {
			href: s.href,
			children: R(s.label, n)
		});
		case "actions": return Array.isArray(s) ? (o.variant === "log" || o.rowActionsMenu) && s.length ? /* @__PURE__ */ O(b, {
			actions: s,
			name: a
		}) : /* @__PURE__ */ O(P, {
			actions: s,
			name: a,
			quiet: o.rowActionsQuiet
		}) : null;
		default: return R(String(s), n);
	}
}
function V({ state: e, error: t, onRetry: n, filtered: r, emptyFiltered: i, empty: a }) {
	if (e === "error") return /* @__PURE__ */ O(w, {
		...n ? {
			variant: "error",
			onRetry: n
		} : { role: "alert" },
		icon: A,
		title: "Could not load data",
		description: t instanceof Error ? t.message : t
	});
	let o = r && i ? i : a;
	return o ? /* @__PURE__ */ O(w, {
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
function U(d) {
	let { state: f, groups: p, data: m, columns: _ = [], selection: v, bulkActions: b, pagination: S, rowActions: C, variant: w = "default" } = d;
	t(!!(m || p), "table:rows", "[ui/ResourceTable] Supply data or groups (T7). See RULEBOOK.md#t7.");
	let A = m ?? (p ?? []).flatMap((e) => e.rows), j = _.find((e) => e.kind === "primary"), M = (e) => j?.value?.(e) ?? d.getRowId?.(e) ?? "";
	t(!!d.columns, "table:columns", "[ui/ResourceTable] Supply columns (T2). See RULEBOOK.md#t2."), t(!d.columns || _.filter((e) => e.kind === "primary").length === 1, "table:primary", "[ui/ResourceTable] Declare exactly one primary column (T2). See RULEBOOK.md#t2."), t(_.every((e) => typeof e.header == "string" && (e.kind === "custom" ? e.reason?.trim() && e.render : /^(primary|text|number|currency|percent|date|status|badge|link|actions)$/.test(e.kind) && typeof e.value == "function" && !e.render)), "table:kind", "[ui/ResourceTable] Give columns a header, kind and value or a custom renderer with a reason (T2). See RULEBOOK.md#t2."), t([
		"loading",
		"ready",
		"error"
	].includes(f), "table:state", "[ui/ResourceTable] Supply state (T5). See RULEBOOK.md#t5."), t(!!d.empty?.title && !!d.empty.icon, "table:empty", "[ui/ResourceTable] Provide an empty title and icon (T6). See RULEBOOK.md#t6."), t(A.length <= 100 || !!S, "table:pagination", "[ui/ResourceTable] Paginate more than 100 rows (T9). See RULEBOOK.md#t9."), t(!!(d.caption || d["aria-label"]), "table:name", "[ui/ResourceTable] Supply caption or aria-label (T11). See RULEBOOK.md#t11."), t(!v || !!d.getRowId, "table:getRowId", "[ui/ResourceTable] Supply getRowId with selection (T10). See RULEBOOK.md#t10."), t(d.sort === void 0 || !!d.onSortChange, "table:onSortChange", "[ui/ResourceTable] Supply onSortChange with sort (T8). See RULEBOOK.md#t8."), t(!d.onSortChange || d.sort !== void 0, "table:sort", "[ui/ResourceTable] Supply sort with onSortChange (T8). See RULEBOOK.md#t8.");
	let [N, P] = E(null), L = d.onSortChange ? d.sort : S ? null : N, R = d.onSortChange ?? (S ? void 0 : P), B = p ?? [{
		id: "rows",
		title: "",
		rows: A
	}], U = f === "loading", W = d["aria-label"]?.trim() || d.caption?.trim(), G = T(null);
	ie(() => {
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
	let ae = ee(d.rowActionsPinned ? "sm" : void 0), K = d.rowActionsPinned && !ae, q = C ? [..._, {
		key: "__actions",
		kind: "actions",
		header: "Actions",
		value: C,
		pin: K ? "end" : void 0
	}] : _, J = q.length + Number(!!v), Y = v?.selected, X = v && d.getRowId ? A.map(d.getRowId) : [], Z = X.filter((e) => Y?.has(e)).length;
	function Q(e, t) {
		let n = new Set(Y);
		for (let r of e) t ? n.add(r) : n.delete(r);
		v?.onChange(n);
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
	return /* @__PURE__ */ k(D, { children: [
		Y && !!b?.length && /* @__PURE__ */ O(x, {
			count: Y.size,
			actions: b,
			onClear: () => v?.onChange(/* @__PURE__ */ new Set())
		}),
		/* @__PURE__ */ k(i, {
			variant: w,
			density: d.density,
			headerAppearance: d.headerAppearance,
			rowDividers: d.rowDividers,
			stickyHeader: !!p,
			maxHeight: d.maxHeight,
			striped: d.striped,
			"data-ui-pinned-actions": K && C ? "" : void 0,
			className: e("text-xs", w === "log" && "ui-table-log"),
			caption: d.caption,
			"aria-label": d["aria-label"],
			"aria-busy": U,
			beforeTable: /* @__PURE__ */ O("span", {
				ref: G,
				className: "sr-only fixed",
				role: "status"
			}),
			children: [/* @__PURE__ */ O(u, {
				ref: p ? H : void 0,
				children: /* @__PURE__ */ k(s, { children: [v && /* @__PURE__ */ O(o, {
					className: "ui-table-selection",
					children: /* @__PURE__ */ O(g, {
						"aria-label": "Select all on this page",
						checked: Z > 0 && Z === X.length,
						indeterminate: Z > 0 && Z < X.length,
						disabled: !X.length || f !== "ready",
						onCheckedChange: (e) => Q(X, e)
					})
				}), q.map((e) => {
					let t = R && e.sortable && (d.onSortChange || e.kind !== "custom" && e.kind !== "actions"), n = e.kind === "actions" && !t;
					return /* @__PURE__ */ O(o, {
						...$(e),
						"aria-label": n ? e.header : void 0,
						style: { width: e.kind === "actions" ? "1%" : e.width ?? (w === "log" && e.kind !== "primary" ? "1%" : void 0) },
						sort: t && L?.key === e.key ? L.dir === "asc" ? "ascending" : "descending" : void 0,
						onSort: t ? (t) => R?.({
							key: e.key,
							dir: t === "ascending" ? "asc" : "desc"
						}) : void 0,
						children: !n && e.header
					}, e.key);
				})] })
			}), U ? /* @__PURE__ */ O(c, { children: [
				0,
				1,
				2
			].map((e) => /* @__PURE__ */ k(s, {
				"aria-hidden": "true",
				children: [v && /* @__PURE__ */ O(a, {}), q.map((e) => /* @__PURE__ */ O(a, {
					...$(e),
					children: /* @__PURE__ */ O(ne, { height: "1rem" })
				}, e.key))]
			}, e)) }) : f === "error" || !A.length ? /* @__PURE__ */ O(c, { children: /* @__PURE__ */ O(l, {
				colSpan: J,
				children: V(d)
			}) }) : B.map((t) => /* @__PURE__ */ k(c, { children: [p && /* @__PURE__ */ O(s, { children: /* @__PURE__ */ O(o, {
				scope: "rowgroup",
				colSpan: J,
				className: "bg-bg-secondary sticky z-10",
				style: { top: "var(--ui-group-top)" },
				children: /* @__PURE__ */ k("div", {
					className: "flex items-center gap-2",
					children: [
						t.title,
						t.count != null && /* @__PURE__ */ O(h, {
							tone: "default",
							children: t.count
						}),
						t.actions && /* @__PURE__ */ O(y, {
							actions: t.actions,
							size: "xs"
						})
					]
				})
			}) }), (L && !d.onSortChange ? re(t.rows, _, L.key, L.dir) : t.rows).map((t) => {
				let i = M(t), o = d.getRowId?.(t) ?? i, c = Y?.has(o), l = F(t, d), u = d.rowTone?.(t), f = K && u && !c ? { "--ui-row-tint": r(u) === "gray" ? "var(--bg-hover)" : `var(--${u}-muted)` } : void 0;
				return /* @__PURE__ */ k(s, {
					"data-row-key": o,
					selected: c,
					...l,
					className: e(l.className, !c && u && n(u).fill),
					children: [v && /* @__PURE__ */ O(a, {
						className: "ui-table-selection",
						"data-row-interactive": "",
						style: d.getRowHref && I,
						children: /* @__PURE__ */ O(g, {
							"aria-label": `Select ${i}`,
							checked: c,
							onCheckedChange: (e) => Q([o], e)
						})
					}), q.map((r) => /* @__PURE__ */ O(a, {
						...$(r),
						nowrap: !r.wrap,
						style: d.getRowHref && !r.pin && (r.kind === "actions" || r.interactive || r.kind === "custom" || r.kind === "link") ? I : r.key === "__actions" ? f : void 0,
						"data-row-primary": r.kind === "primary" ? "" : void 0,
						"data-row-interactive": r.interactive || r.kind === "actions" ? "" : void 0,
						className: e(r.kind === "primary" && w !== "log" && "font-medium", r.kind === "primary" && r.tone && n(r.tone(t)).text, w === "log" && r.kind === "number" && "text-text-tertiary", r.kind === "text" && !r.mono && (r.description ? "text-text-primary" : "text-text-secondary")),
						children: z(r, t, i, d)
					}, r.key))]
				}, o);
			})] }, t.id))]
		}),
		S && /* @__PURE__ */ O("div", {
			className: "ui-table-pagination",
			children: /* @__PURE__ */ O(te, {
				...S,
				loading: U,
				announceLoading: !1
			})
		})
	] });
}
//#endregion
export { N as ResourceTable };
