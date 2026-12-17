import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { TextContext as n } from "./TextContext.js";
import { Text as r } from "./Text.js";
import { Anchor as i } from "../../providers/LinkProvider.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/List.tsx
function s({ className: n, ...r }) {
	return t("List", n), /* @__PURE__ */ a("ul", {
		...r,
		className: e("space-y-1", n)
	});
}
function c({ title: s, meta: c, actions: l, href: u, selected: d, className: f, ...p }) {
	return t("ListItem", f), /* @__PURE__ */ o("li", {
		...p,
		"aria-current": d || p["aria-current"],
		className: e("flex items-center gap-2 px-2 py-1.5 text-xs", d && "rounded-md bg-accent-muted text-accent-fg", f),
		children: [/* @__PURE__ */ o("div", {
			className: "min-w-0 flex-1",
			children: [u == null ? /* @__PURE__ */ a(r, {
				tone: d ? "accent" : void 0,
				children: s
			}) : /* @__PURE__ */ a(i, {
				href: u,
				className: "text-accent-fg block truncate rounded-md hover:underline focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
				children: s
			}), c != null && /* @__PURE__ */ a(n.Provider, {
				value: {
					size: "2xs",
					tone: "muted"
				},
				children: /* @__PURE__ */ a("div", {
					className: "text-2xs text-text-tertiary",
					children: c
				})
			})]
		}), l]
	});
}
function l({ items: n, className: r, ...i }) {
	return t("ProseList", r), /* @__PURE__ */ a("ul", {
		...i,
		className: e("list-inside list-disc", r),
		children: n.map((e, t) => /* @__PURE__ */ a("li", { children: e }, t))
	});
}
//#endregion
export { s as List, c as ListItem, l as ProseList };
