import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { ActionGroupContext as r } from "./ActionGroup.js";
import { ActionButtons as i } from "./ActionButton.js";
import { HeadingLevelContext as a, useHeadingLevel as o } from "../../providers/HeadingLevelContext.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/PageSection.tsx
function l({ title: l, titleRef: u, description: d, divider: f = !0, actions: p, compactActions: m, children: h, className: g, ref: _, ...v }) {
	n("PageSection", g);
	let y = o(), b = Math.min(6, Math.max(1, y) + 1), x = `h${b}`;
	return t(typeof l == "string" && !!l.trim(), "PageSection:title", "[ui/PageSection] Provide a section title (P3). See RULEBOOK.md#p3."), /* @__PURE__ */ c("section", {
		...v,
		ref: _,
		className: e(f ? "space-y-4" : "space-y-3", g),
		children: [(l || d || p) && /* @__PURE__ */ c("div", {
			className: e("flex justify-between gap-3", m ? "flex-wrap items-center" : "ui-section-header items-end", f && "border-border border-b pb-2"),
			children: [/* @__PURE__ */ c("div", {
				className: "min-w-0",
				children: [l && /* @__PURE__ */ s(x, {
					ref: u,
					tabIndex: u ? -1 : void 0,
					className: "text-text-primary font-heading text-xs font-semibold",
					children: l
				}), d && /* @__PURE__ */ s("p", {
					className: "text-text-secondary mt-1 text-xs",
					children: d
				})]
			}), p && /* @__PURE__ */ s("div", {
				className: e("flex items-center gap-2 whitespace-nowrap", m ? "flex-wrap" : "shrink-0"),
				children: /* @__PURE__ */ s(r, {
					value: m ? "ghost" : "secondary",
					children: /* @__PURE__ */ s(i, { actions: p })
				})
			})]
		}), /* @__PURE__ */ s(a, {
			value: b,
			children: /* @__PURE__ */ s("div", { children: h })
		})]
	});
}
//#endregion
export { l as PageSection };
