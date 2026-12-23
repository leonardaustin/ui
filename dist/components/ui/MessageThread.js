import { Text as e } from "./Text.js";
import { useSurface as t } from "../../providers/SurfaceContext.js";
import { Avatar as n } from "./Avatar.js";
import { Button as r } from "./Button.js";
import { Inline as i } from "./Inline.js";
import { DropdownMenu as a } from "./DropdownMenu.js";
import { ActionButton as o, ActionButtons as s } from "./ActionButton.js";
import { DateTime as c } from "./DateTime.js";
import { Disclosure as l } from "./Disclosure.js";
import { useState as u } from "react";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
import { MoreVertical as m, Star as h } from "lucide-react";
//#region src/components/ui/MessageThread.tsx
function g({ messages: e, header: n, headerActions: r, headerMenu: c, actions: l, composer: u }) {
	return /* @__PURE__ */ p("div", {
		className: t() === "detail-panel" ? "ui-thread flex min-h-full flex-col" : "ui-thread",
		children: [
			r?.length || c?.length ? /* @__PURE__ */ f("div", {
				className: "ui-thread-header pb-2",
				children: /* @__PURE__ */ p(i, {
					align: "center",
					justify: "between",
					gap: 1,
					wrap: !0,
					children: [/* @__PURE__ */ f(i, {
						gap: 1,
						wrap: !0,
						children: n
					}), /* @__PURE__ */ p(i, {
						gap: 1,
						children: [r?.map((e) => /* @__PURE__ */ f(o, {
							action: e,
							variant: "icon",
							collapseLabel: !0
						}, e.label)), !!c?.length && /* @__PURE__ */ f(a, {
							triggerIcon: m,
							triggerLabel: "More actions",
							items: c
						})]
					})]
				})
			}) : n && /* @__PURE__ */ f("div", {
				className: "ui-thread-header pb-2",
				children: n
			}),
			e.map((t, n) => /* @__PURE__ */ f(_, {
				message: t,
				defaultOpen: e.length <= 2 || n === e.length - 1
			}, t.id)),
			u && /* @__PURE__ */ f("div", {
				className: "border-border rounded-md border p-3",
				children: u
			}),
			l && /* @__PURE__ */ f("div", {
				className: "ui-thread-footer border-border flex flex-wrap gap-2 border-t pt-3",
				children: /* @__PURE__ */ f(s, { actions: l })
			})
		]
	});
}
function _({ message: { sender: t, avatarSrc: i, date: s, preview: g, subtitle: _, quickAction: v, meta: y, body: b, attachments: x, menu: S, star: C }, defaultOpen: w }) {
	let [T, E] = u(w);
	return /* @__PURE__ */ p("div", {
		className: "ui-thread-row relative",
		children: [/* @__PURE__ */ f(l, {
			variant: "row",
			leading: /* @__PURE__ */ f(n, {
				as: "span",
				size: "sm",
				name: t,
				src: i,
				"aria-hidden": !0
			}),
			title: T && _ ? /* @__PURE__ */ p(d, { children: [t, /* @__PURE__ */ f("span", {
				className: "ui-thread-subtitle text-text-tertiary block truncate text-xs font-normal",
				title: _,
				children: _
			})] }) : t,
			preview: g ?? b,
			meta: /* @__PURE__ */ f(c, {
				...s,
				compact: !0
			}),
			open: T,
			onOpenChange: E,
			children: /* @__PURE__ */ p("div", {
				className: "ui-thread-body space-y-2",
				children: [
					typeof y == "string" ? /* @__PURE__ */ f(e, {
						tone: "muted",
						children: y
					}) : y,
					/* @__PURE__ */ f(e, {
						as: "p",
						wrap: "preserve",
						children: b
					}),
					x
				]
			})
		}), /* @__PURE__ */ p("div", {
			className: "ui-thread-controls absolute top-0 right-0 flex items-center",
			children: [
				T && v && /* @__PURE__ */ f(o, {
					action: v,
					variant: "icon",
					size: "xs",
					collapseLabel: !0,
					accessibleName: `${v.label} for message from ${t}`
				}),
				C && /* @__PURE__ */ f(r, {
					variant: "icon",
					size: "xs",
					"data-message-star": "",
					icon: h,
					hideLabel: !0,
					pressed: C.pressed,
					onClick: C.onClick,
					children: `Star message from ${t}`
				}),
				!!S?.length && /* @__PURE__ */ f(a, {
					triggerIcon: m,
					triggerLabel: `Actions for message from ${t}`,
					items: S
				})
			]
		})]
	});
}
//#endregion
export { g as MessageThread };
