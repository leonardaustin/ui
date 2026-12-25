import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Anchor as n } from "../../providers/LinkProvider.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { ChevronRight as a } from "lucide-react";
//#region src/components/ui/LinkTree.tsx
function o({ items: o, revealTrailingOnHover: s, className: c, ...l }) {
	t("LinkTree", c);
	function u(t, o = !1) {
		let s = o || t.some((e) => e.children?.length && e.disclosure);
		return t.map(({ title: t, href: o, leading: c, meta: l, trailing: d, children: f, disclosure: p }) => /* @__PURE__ */ i("li", { children: [/* @__PURE__ */ i("div", {
			className: "ui-link-row hover:bg-bg-hover flex items-center rounded-md px-2",
			children: [
				s && /* @__PURE__ */ r("div", {
					className: "ui-link-toggle flex w-6 shrink-0",
					children: !!f?.length && p && /* @__PURE__ */ r("button", {
						type: "button",
						"aria-label": `${p.open ? "Collapse" : "Expand"} ${t}`,
						"aria-expanded": p.open,
						onClick: () => p.onOpenChange(!p.open),
						className: "text-text-tertiary hover:bg-bg-active focus-visible:outline-accent flex h-6 w-full cursor-pointer items-center justify-center rounded focus-visible:outline-2",
						children: /* @__PURE__ */ r(a, {
							"aria-hidden": "true",
							className: e("h-3.5 w-3.5", p.open && "rotate-90")
						})
					})
				}),
				/* @__PURE__ */ i(n, {
					href: o,
					className: "text-text-primary focus-visible:outline-accent flex min-w-0 flex-1 items-center gap-2 rounded py-1.5 text-xs focus-visible:outline-2",
					children: [c != null && /* @__PURE__ */ r("span", {
						"aria-hidden": "true",
						children: c
					}), /* @__PURE__ */ i("span", {
						className: "flex min-w-0 flex-wrap items-center gap-1.5",
						children: [/* @__PURE__ */ r("span", {
							className: "hover:underline",
							children: t
						}), l != null && /* @__PURE__ */ r("span", {
							className: "text-text-tertiary text-2xs",
							children: l
						})]
					})]
				}),
				d != null && /* @__PURE__ */ r("span", {
					className: "ui-link-trailing text-text-tertiary shrink-0 text-2xs",
					children: d
				})
			]
		}), !!f?.length && (!p || p.open) && /* @__PURE__ */ r("ul", {
			className: "ml-4",
			children: u(f, s)
		})] }, o));
	}
	return /* @__PURE__ */ r("nav", {
		...l,
		className: e("ui-link-tree", c),
		"data-reveal-trailing": s,
		children: /* @__PURE__ */ r("ul", { children: u(o) })
	});
}
//#endregion
export { o as LinkTree };
