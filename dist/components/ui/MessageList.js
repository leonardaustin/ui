import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Anchor as n } from "../../providers/LinkProvider.js";
import { Avatar as r } from "./Avatar.js";
import { useBelowBreakpoint as i } from "../../hooks/useBelowBreakpoint.js";
import { actionLabel as a } from "../../lib/actions.js";
import { Button as o } from "./Button.js";
import { DropdownMenu as s } from "./DropdownMenu.js";
import { Checkbox as c } from "./Checkbox.js";
import { ActionButton as l } from "./ActionButton.js";
import { ActionMenu as u } from "./ActionMenu.js";
import { BulkBar as d } from "./BulkBar.js";
import { DateTime as f } from "./DateTime.js";
import { EmptyState as p } from "./EmptyState.js";
import { PaginationBar as m } from "./PaginationBar.js";
import { filteredEmpty as h } from "./filteredEmpty.js";
import { ToolbarBase as g } from "./Toolbar.js";
import { DataState as _ } from "./DataState.js";
import { useLayoutEffect as v, useRef as y } from "react";
import { Fragment as b, jsx as x, jsxs as S } from "react/jsx-runtime";
import { ChevronDown as C, Star as w } from "lucide-react";
//#region src/components/ui/MessageList.tsx
function T({ items: n, toolbar: r, selection: a, pagination: o, empty: l, emptyFiltered: u, state: f = { status: "ready" }, "aria-label": w, className: T, ...D }) {
	t("MessageList", T);
	let O = h(r), k = n.filter((e) => a?.selected.has(e.id)).length, A = k > 0 && !!a?.bulkActions.length, j = i("sm"), M = y(null), N = y(!1);
	v(() => {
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
	return /* @__PURE__ */ S("div", {
		...D,
		className: e("ui-messages flex min-h-0 flex-1 flex-col", T),
		children: [
			(r || a) && /* @__PURE__ */ S("div", {
				ref: M,
				className: "flex shrink-0 items-center gap-1.5 px-2 py-2",
				children: [a && !(j && A) && /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x(c, {
					"aria-label": "Select all messages",
					disabled: !n.length || f.status !== "ready",
					checked: !!k && k === n.length,
					indeterminate: k > 0 && k < n.length,
					onCheckedChange: (e) => {
						N.current = j && e, P(n.map((e) => e.id), e);
					}
				}), /* @__PURE__ */ x("div", {
					hidden: A || !n.length || f.status !== "ready",
					children: /* @__PURE__ */ x(s, {
						triggerIcon: C,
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
				})] }), /* @__PURE__ */ S("div", {
					className: "min-w-0 flex-1",
					children: [r && /* @__PURE__ */ x(g, {
						...r,
						hidden: A
					}), a && /* @__PURE__ */ x(d, {
						count: k,
						actions: a.bulkActions,
						onClear: () => a.onChange(/* @__PURE__ */ new Set())
					})]
				})]
			}),
			/* @__PURE__ */ x("div", {
				className: "border-border min-h-0 flex-1 overflow-y-auto border-t",
				children: /* @__PURE__ */ x(_, {
					...f,
					data: n,
					children: (e) => e.length ? /* @__PURE__ */ x("ul", {
						className: "ui-message-list",
						"aria-label": w,
						children: e.map((e) => /* @__PURE__ */ x(E, {
							item: e,
							selected: a?.selected.has(e.id),
							onSelect: (t) => P([e.id], t)
						}, e.id))
					}) : /* @__PURE__ */ x(p, { ...O ? u ?? O : l })
				})
			}),
			o && /* @__PURE__ */ x("div", {
				className: "border-border shrink-0 border-t px-4 py-1.5",
				children: /* @__PURE__ */ x(m, {
					...o,
					loading: f.status === "loading"
				})
			})
		]
	});
}
function E({ item: t, selected: i, onSelect: s }) {
	let { sender: d, subject: p, snippet: m, date: h, star: g, actions: _, menu: v, unread: y } = t, b = {
		className: "ui-message-open absolute inset-0 cursor-pointer focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]",
		"aria-label": `${y ? "Unread, " : ""}${d}, ${p}`,
		"aria-current": t.current
	};
	return /* @__PURE__ */ S("li", {
		className: e("ui-message-row border-border relative flex items-center gap-1.5 border-b px-2 py-2 text-xs", i || t.current ? "bg-accent-muted" : "hover:bg-bg-hover"),
		children: [
			/* @__PURE__ */ S("div", {
				className: "relative z-10 flex items-center gap-1.5",
				children: [i !== void 0 && /* @__PURE__ */ x(c, {
					"aria-label": `Select ${p}`,
					checked: i,
					onCheckedChange: s
				}), g && /* @__PURE__ */ x(o, {
					size: "xs",
					variant: "icon",
					"data-message-star": "",
					icon: w,
					hideLabel: !0,
					pressed: g.pressed,
					onClick: g.onClick,
					children: `Star ${p}`
				})]
			}),
			/* @__PURE__ */ x("span", {
				className: "ui-message-avatar",
				children: /* @__PURE__ */ x(r, {
					size: "xs",
					name: d,
					"aria-hidden": !0
				})
			}),
			t.href === void 0 ? /* @__PURE__ */ x("button", {
				...b,
				type: "button",
				onClick: t.onOpen
			}) : /* @__PURE__ */ x(n, {
				...b,
				href: t.href
			}),
			/* @__PURE__ */ S("div", {
				className: "ui-message-body min-w-0 flex-1",
				children: [
					/* @__PURE__ */ x("span", {
						className: e("ui-message-sender truncate", y ? "text-text-primary font-bold" : "text-text-secondary"),
						title: d,
						children: d
					}),
					/* @__PURE__ */ S("div", {
						className: "ui-message-copy flex min-w-0 items-center gap-1",
						children: [
							/* @__PURE__ */ x("span", {
								className: e("ui-message-subject truncate", y && "font-semibold"),
								title: p,
								children: p
							}),
							t.count && t.count > 1 ? /* @__PURE__ */ S("span", {
								className: "text-text-secondary",
								children: [
									"(",
									t.count,
									")"
								]
							}) : null,
							/* @__PURE__ */ S("span", {
								className: "ui-message-snippet text-text-tertiary truncate",
								title: m,
								children: ["— ", m]
							})
						]
					}),
					t.labels && /* @__PURE__ */ x("div", {
						className: "ui-message-labels items-center gap-1",
						children: t.labels
					}),
					/* @__PURE__ */ S("div", {
						className: e("ui-message-end flex items-center justify-end whitespace-nowrap", y ? "font-semibold" : "text-text-secondary"),
						children: [
							/* @__PURE__ */ x(f, {
								...h,
								compact: !0
							}),
							_?.length ? /* @__PURE__ */ x("div", {
								className: "ui-message-actions relative items-center",
								children: _?.map((e) => /* @__PURE__ */ x(l, {
									action: e,
									variant: "icon",
									size: "xs",
									hideLabel: !0,
									accessibleName: `${a(e)} for ${p}`
								}, e.label))
							}) : null,
							(!!v?.length || !!_?.length) && /* @__PURE__ */ x("div", {
								className: "relative",
								children: /* @__PURE__ */ x(u, {
									actions: _ ?? [],
									triggerLabel: `More actions for ${p}`,
									items: v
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
export { T as MessageList };
