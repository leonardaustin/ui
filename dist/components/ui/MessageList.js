import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Anchor as n } from "../../providers/LinkProvider.js";
import { Avatar as r } from "./Avatar.js";
import { useBelowBreakpoint as i } from "../../hooks/useBelowBreakpoint.js";
import { Button as a } from "./Button.js";
import { DropdownMenu as o } from "./DropdownMenu.js";
import { Checkbox as s } from "./Checkbox.js";
import { ActionButton as c } from "./ActionButton.js";
import { ActionMenu as l } from "./ActionMenu.js";
import { BulkBar as u } from "./BulkBar.js";
import { DateTime as d } from "./DateTime.js";
import { EmptyState as f } from "./EmptyState.js";
import { PaginationBar as p } from "./PaginationBar.js";
import { filteredEmpty as m } from "./filteredEmpty.js";
import { ToolbarBase as h } from "./Toolbar.js";
import { DataState as g } from "./DataState.js";
import { useLayoutEffect as _, useRef as v } from "react";
import { Fragment as y, jsx as b, jsxs as x } from "react/jsx-runtime";
import { ChevronDown as S, Star as C } from "lucide-react";
//#region src/components/ui/MessageList.tsx
function w({ items: n, toolbar: r, selection: a, pagination: c, empty: l, emptyFiltered: d, state: C = { status: "ready" }, "aria-label": w, className: E, ...D }) {
	t("MessageList", E);
	let O = m(r), k = n.filter((e) => a?.selected.has(e.id)).length, A = k > 0 && !!a?.bulkActions.length, j = i("sm"), M = v(null), N = v(!1);
	_(() => {
		A && M.current && (N.current || M.current.contains(document.activeElement)) && M.current.lastElementChild?.lastElementChild?.querySelector("button:enabled, a[href]")?.focus(), N.current = !1;
	}, [A]);
	function P(e, t) {
		if (!a) return;
		let n = new Set(a.selected);
		for (let r of e) t ? n.add(r) : n.delete(r);
		a.onChange(n);
	}
	function F(e) {
		N.current = j && e.length > 0, a?.onChange(new Set(e.map((e) => e.id)));
	}
	return /* @__PURE__ */ x("div", {
		...D,
		className: e("ui-messages flex min-h-0 flex-1 flex-col", E),
		children: [
			(r || a) && /* @__PURE__ */ x("div", {
				ref: M,
				className: "flex shrink-0 items-center gap-1.5 px-2 py-2",
				children: [a && !(j && A) && /* @__PURE__ */ x(y, { children: [/* @__PURE__ */ b(s, {
					"aria-label": "Select all messages",
					disabled: !n.length || C.status !== "ready",
					checked: !!k && k === n.length,
					indeterminate: k > 0 && k < n.length,
					onCheckedChange: (e) => {
						N.current = j && e, P(n.map((e) => e.id), e);
					}
				}), /* @__PURE__ */ b("div", {
					hidden: A || !n.length || C.status !== "ready",
					children: /* @__PURE__ */ b(o, {
						triggerIcon: S,
						triggerLabel: "Select",
						items: [
							{
								label: "All",
								onClick: () => F(n)
							},
							{
								label: "None",
								onClick: () => F([])
							},
							{
								label: "Read",
								onClick: () => F(n.filter((e) => !e.unread))
							},
							{
								label: "Unread",
								onClick: () => F(n.filter((e) => e.unread))
							}
						]
					})
				})] }), /* @__PURE__ */ x("div", {
					className: "min-w-0 flex-1",
					children: [r && /* @__PURE__ */ b(h, {
						...r,
						hidden: A
					}), a && /* @__PURE__ */ b(u, {
						count: k,
						actions: a.bulkActions,
						onClear: () => a.onChange(/* @__PURE__ */ new Set())
					})]
				})]
			}),
			/* @__PURE__ */ b("div", {
				className: "border-border min-h-0 flex-1 overflow-y-auto border-t",
				children: /* @__PURE__ */ b(g, {
					...C,
					data: n,
					children: (e) => e.length ? /* @__PURE__ */ b("ul", {
						className: "ui-message-list",
						"aria-label": w,
						children: e.map((e) => /* @__PURE__ */ b(T, {
							item: e,
							selected: a?.selected.has(e.id),
							onSelect: (t) => P([e.id], t)
						}, e.id))
					}) : /* @__PURE__ */ b(f, { ...O ? d ?? O : l })
				})
			}),
			c && /* @__PURE__ */ b("div", {
				className: "border-border shrink-0 border-t px-4 py-1.5",
				children: /* @__PURE__ */ b(p, {
					...c,
					loading: C.status === "loading"
				})
			})
		]
	});
}
function T({ item: t, selected: i, onSelect: o }) {
	let { sender: u, subject: f, snippet: p, date: m, star: h, actions: g, menu: _, unread: v } = t, y = {
		className: "ui-message-open absolute inset-0 cursor-pointer focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]",
		"aria-label": `${v ? "Unread, " : ""}${u}, ${f}`,
		"aria-current": t.current
	};
	return /* @__PURE__ */ x("li", {
		className: e("ui-message-row border-border relative flex items-center gap-1.5 border-b px-2 py-2 text-xs", i || t.current ? "bg-accent-muted" : "hover:bg-bg-hover"),
		children: [
			/* @__PURE__ */ x("div", {
				className: "relative z-10 flex items-center gap-1.5",
				children: [i !== void 0 && /* @__PURE__ */ b(s, {
					"aria-label": `Select ${f}`,
					checked: i,
					onCheckedChange: o
				}), h && /* @__PURE__ */ b(a, {
					size: "xs",
					variant: "icon",
					"data-message-star": "",
					icon: C,
					hideLabel: !0,
					pressed: h.pressed,
					onClick: h.onClick,
					children: `Star ${f}`
				})]
			}),
			/* @__PURE__ */ b("span", {
				className: "ui-message-avatar",
				children: /* @__PURE__ */ b(r, {
					size: "xs",
					name: u,
					"aria-hidden": !0
				})
			}),
			t.href === void 0 ? /* @__PURE__ */ b("button", {
				...y,
				type: "button",
				onClick: t.onOpen
			}) : /* @__PURE__ */ b(n, {
				...y,
				href: t.href
			}),
			/* @__PURE__ */ x("div", {
				className: "ui-message-body min-w-0 flex-1",
				children: [
					/* @__PURE__ */ b("span", {
						className: e("ui-message-sender truncate", v ? "text-text-primary font-bold" : "text-text-secondary"),
						title: u,
						children: u
					}),
					/* @__PURE__ */ x("div", {
						className: "ui-message-copy flex min-w-0 items-center gap-1",
						children: [
							/* @__PURE__ */ b("span", {
								className: e("ui-message-subject truncate", v && "font-semibold"),
								title: f,
								children: f
							}),
							t.count && t.count > 1 ? /* @__PURE__ */ x("span", {
								className: "text-text-secondary",
								children: [
									"(",
									t.count,
									")"
								]
							}) : null,
							/* @__PURE__ */ x("span", {
								className: "ui-message-snippet text-text-tertiary truncate",
								title: p,
								children: ["— ", p]
							})
						]
					}),
					t.labels && /* @__PURE__ */ b("div", {
						className: "ui-message-labels items-center gap-1",
						children: t.labels
					}),
					/* @__PURE__ */ x("div", {
						className: e("ui-message-end flex items-center justify-end whitespace-nowrap", v ? "font-semibold" : "text-text-secondary"),
						children: [
							/* @__PURE__ */ b(d, {
								...m,
								compact: !0
							}),
							g?.length ? /* @__PURE__ */ b("div", {
								className: "ui-message-actions relative items-center",
								children: g?.map((e) => /* @__PURE__ */ b(c, {
									action: e,
									variant: "icon",
									size: "xs",
									hideLabel: !0,
									accessibleName: `${e.label} for ${f}`
								}, e.label))
							}) : null,
							(!!_?.length || !!g?.length) && /* @__PURE__ */ b("div", {
								className: "relative",
								children: /* @__PURE__ */ b(l, {
									actions: g ?? [],
									triggerLabel: `More actions for ${f}`,
									items: _
								})
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
export { w as MessageList };
