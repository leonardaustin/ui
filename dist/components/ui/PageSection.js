import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { ActionGroupContext as r } from "./ActionGroup.js";
import { ActionButtons as i } from "./ActionButton.js";
import { HeadingLevelContext as a, useHeadingLevel as o } from "../../providers/HeadingLevelContext.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/PageSection.tsx
function l({ title: l, titleRef: u, description: d, actions: f, children: p, className: m, ref: h, ...g }) {
	n("PageSection", m);
	let _ = o(), v = Math.min(6, Math.max(1, _) + 1), y = `h${v}`;
	return t(typeof l == "string" && !!l.trim(), "PageSection:title", "[ui/PageSection] Provide a section title (P3). See RULEBOOK.md#p3."), /* @__PURE__ */ c("section", {
		...g,
		ref: h,
		className: e("space-y-4", m),
		children: [(l || d || f) && /* @__PURE__ */ c("div", {
			className: "border-border flex items-end justify-between gap-3 border-b pb-2",
			children: [/* @__PURE__ */ c("div", {
				className: "min-w-0",
				children: [l && /* @__PURE__ */ s(y, {
					ref: u,
					tabIndex: u ? -1 : void 0,
					className: "text-text-primary font-heading text-xs font-semibold",
					children: l
				}), d && /* @__PURE__ */ s("p", {
					className: "text-text-secondary mt-1 text-xs",
					children: d
				})]
			}), f && /* @__PURE__ */ s("div", {
				className: "flex items-center gap-2",
				children: /* @__PURE__ */ s(r, {
					value: "secondary",
					children: /* @__PURE__ */ s(i, { actions: f })
				})
			})]
		}), /* @__PURE__ */ s(a, {
			value: v,
			children: /* @__PURE__ */ s("div", { children: p })
		})]
	});
}
//#endregion
export { l as PageSection };
