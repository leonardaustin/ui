import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { TextContext as n } from "./TextContext.js";
import { Text as r } from "./Text.js";
import { Anchor as i } from "../../providers/LinkProvider.js";
import { createElement as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/List.tsx
function c({ className: n, ...r }) {
	return t("List", n), /* @__PURE__ */ o("ul", {
		...r,
		className: e("space-y-1", n)
	});
}
function l({ title: a, leading: c, meta: l, trailing: u, actions: d, href: f, onRowClick: p, selected: m, className: h, ...g }) {
	t("ListItem", h);
	let _ = p && f == null;
	return /* @__PURE__ */ s("li", {
		...g,
		"aria-current": !_ && m || g["aria-current"],
		className: e("flex items-center gap-2 px-2 py-1.5 text-xs", _ && "relative rounded-md", _ && !m && "hover:bg-bg-hover", m && "rounded-md bg-accent-muted text-accent-fg", h),
		children: [
			c,
			/* @__PURE__ */ s("div", {
				className: "min-w-0 flex-1",
				children: [f == null ? /* @__PURE__ */ o(r, {
					tone: m ? "accent" : void 0,
					children: a
				}) : /* @__PURE__ */ o(i, {
					href: f,
					className: "text-accent-fg block truncate rounded-md hover:underline focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
					children: a
				}), l != null && /* @__PURE__ */ o(n.Provider, {
					value: {
						size: "2xs",
						tone: "muted"
					},
					children: /* @__PURE__ */ o("div", {
						className: "text-2xs text-text-tertiary",
						children: l
					})
				})]
			}),
			u,
			_ && /* @__PURE__ */ o("button", {
				type: "button",
				"aria-label": a,
				"aria-pressed": m,
				onClick: () => p(),
				className: "absolute inset-0 cursor-pointer rounded-md focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
			}),
			_ && d ? /* @__PURE__ */ o("div", {
				className: "relative flex items-center gap-2",
				children: d
			}) : d
		]
	});
}
function u({ as: n, items: r, className: i, ...c }) {
	t("ProseList", i);
	let l = n ?? "ul";
	function u(e) {
		return e.map((e, t) => /* @__PURE__ */ s("li", { children: [typeof e == "string" ? e : e.label, typeof e != "string" && e.items.length > 0 && /* @__PURE__ */ o(l, {
			className: "ui-prose-sublist text-text-tertiary ml-4 list-inside",
			children: u(e.items)
		})] }, t));
	}
	return a(l, {
		...c,
		className: e("list-inside", l === "ol" ? "list-decimal" : "list-disc", i)
	}, u(r));
}
//#endregion
export { c as List, l as ListItem, u as ProseList };
