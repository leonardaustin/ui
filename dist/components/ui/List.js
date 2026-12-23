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
function l({ title: a, meta: c, trailing: l, actions: u, href: d, selected: f, className: p, ...m }) {
	return t("ListItem", p), /* @__PURE__ */ s("li", {
		...m,
		"aria-current": f || m["aria-current"],
		className: e("flex items-center gap-2 px-2 py-1.5 text-xs", f && "rounded-md bg-accent-muted text-accent-fg", p),
		children: [
			/* @__PURE__ */ s("div", {
				className: "min-w-0 flex-1",
				children: [d == null ? /* @__PURE__ */ o(r, {
					tone: f ? "accent" : void 0,
					children: a
				}) : /* @__PURE__ */ o(i, {
					href: d,
					className: "text-accent-fg block truncate rounded-md hover:underline focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
					children: a
				}), c != null && /* @__PURE__ */ o(n.Provider, {
					value: {
						size: "2xs",
						tone: "muted"
					},
					children: /* @__PURE__ */ o("div", {
						className: "text-2xs text-text-tertiary",
						children: c
					})
				})]
			}),
			l,
			u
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
