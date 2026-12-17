import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { Anchor as r } from "../../providers/LinkProvider.js";
import { Badge as i } from "./Badge.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/NavTabs.tsx
function c({ items: c, activeKey: l, renderLink: u, className: d, "aria-label": f, ...p }) {
	return n("NavTabs", d), t(c.every((e) => !!e.icon), "NavTabs:icon", "[ui/NavTabs] Provide an icon for every link (N1). See RULEBOOK.md#n1."), t(!!f?.trim(), "NavTabs:label", "[ui/NavTabs] Provide an aria-label (N3). See RULEBOOK.md#n3."), /* @__PURE__ */ o("nav", {
		...p,
		"aria-label": f,
		className: e("ui-nav-tabs border-border border-b", d),
		children: /* @__PURE__ */ o("ul", {
			className: "ui-nav-tabs-list",
			children: c.map((t) => {
				let { key: n, label: c, icon: d, count: f, ...p } = t, m = l === void 0 ? !!d && t["aria-current"] === "page" : n === l, h = {
					...p,
					"aria-current": m ? "page" : void 0,
					className: e("ui-nav-tab px-3 py-2 text-xs font-medium", m ? "text-accent-fg" : "text-text-secondary"),
					children: /* @__PURE__ */ s(a, { children: [
						d && /* @__PURE__ */ o(d, {
							"aria-hidden": "true",
							size: 14
						}),
						c,
						f !== void 0 && /* @__PURE__ */ o(i, {
							tone: "default",
							size: "xs",
							children: f
						})
					] })
				};
				return /* @__PURE__ */ o("li", { children: u ? u(h, t) : /* @__PURE__ */ o(r, { ...h }) }, n);
			})
		})
	});
}
//#endregion
export { c as NavTabs };
