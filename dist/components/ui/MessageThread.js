import { Text as e } from "./Text.js";
import { useSurface as t } from "../../providers/SurfaceContext.js";
import { Avatar as n } from "./Avatar.js";
import { actionLabel as r } from "../../lib/actions.js";
import { Button as i } from "./Button.js";
import { Inline as a } from "./Inline.js";
import { DropdownMenu as o } from "./DropdownMenu.js";
import { ActionButton as s, ActionButtons as c } from "./ActionButton.js";
import { DateTime as l } from "./DateTime.js";
import { Disclosure as u } from "./Disclosure.js";
import { useState as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
import { MoreVertical as h, Star as g } from "lucide-react";
//#region src/components/ui/MessageThread.tsx
function _({ messages: e, header: n, headerActions: r, headerMenu: i, actions: l, composer: u }) {
	return /* @__PURE__ */ m("div", {
		className: t() === "detail-panel" ? "ui-thread flex min-h-full flex-col" : "ui-thread",
		children: [
			r?.length || i?.length ? /* @__PURE__ */ p("div", {
				className: "ui-thread-header pb-2",
				children: /* @__PURE__ */ m(a, {
					align: "center",
					justify: "between",
					gap: 1,
					wrap: !0,
					children: [/* @__PURE__ */ p(a, {
						gap: 1,
						wrap: !0,
						children: n
					}), /* @__PURE__ */ m(a, {
						gap: 1,
						children: [r?.map((e) => /* @__PURE__ */ p(s, {
							action: e,
							variant: "icon",
							collapseLabel: !0
						}, e.label)), !!i?.length && /* @__PURE__ */ p(o, {
							triggerIcon: h,
							triggerLabel: "More actions",
							items: i
						})]
					})]
				})
			}) : n && /* @__PURE__ */ p("div", {
				className: "ui-thread-header pb-2",
				children: n
			}),
			e.map((t, n) => /* @__PURE__ */ p(v, {
				message: t,
				defaultOpen: e.length <= 2 || n === e.length - 1
			}, t.id)),
			u && /* @__PURE__ */ p("div", {
				className: "border-border rounded-md border p-3",
				children: u
			}),
			l && /* @__PURE__ */ p("div", {
				className: "ui-thread-footer border-border flex flex-wrap gap-2 border-t pt-3",
				children: /* @__PURE__ */ p(c, { actions: l })
			})
		]
	});
}
function v({ message: { sender: t, avatarSrc: a, date: c, preview: _, subtitle: v, quickAction: y, meta: b, body: x, attachments: S, menu: C, star: w }, defaultOpen: T }) {
	let [E, D] = d(T);
	return /* @__PURE__ */ m("div", {
		className: "ui-thread-row relative",
		children: [/* @__PURE__ */ p(u, {
			variant: "row",
			leading: /* @__PURE__ */ p(n, {
				as: "span",
				size: "sm",
				name: t,
				src: a,
				"aria-hidden": !0
			}),
			title: E && v ? /* @__PURE__ */ m(f, { children: [t, /* @__PURE__ */ p("span", {
				className: "ui-thread-subtitle text-text-tertiary block truncate text-xs font-normal",
				title: v,
				children: v
			})] }) : t,
			preview: _ ?? x,
			meta: /* @__PURE__ */ p(l, {
				...c,
				compact: !0
			}),
			open: E,
			onOpenChange: D,
			children: /* @__PURE__ */ m("div", {
				className: "ui-thread-body space-y-2",
				children: [
					typeof b == "string" ? /* @__PURE__ */ p(e, {
						tone: "muted",
						children: b
					}) : b,
					/* @__PURE__ */ p(e, {
						as: "p",
						wrap: "preserve",
						children: x
					}),
					S
				]
			})
		}), /* @__PURE__ */ m("div", {
			className: "ui-thread-controls absolute top-0 right-0 flex items-center",
			children: [
				E && y && /* @__PURE__ */ p(s, {
					action: y,
					variant: "icon",
					size: "xs",
					collapseLabel: !0,
					accessibleName: `${r(y)} for message from ${t}`
				}),
				w && /* @__PURE__ */ p(i, {
					variant: "icon",
					size: "xs",
					"data-message-star": "",
					icon: g,
					hideLabel: !0,
					pressed: w.pressed,
					onClick: w.onClick,
					children: `Star message from ${t}`
				}),
				!!C?.length && /* @__PURE__ */ p(o, {
					triggerIcon: h,
					triggerLabel: `Actions for message from ${t}`,
					items: C
				})
			]
		})]
	});
}
//#endregion
export { _ as MessageThread };
