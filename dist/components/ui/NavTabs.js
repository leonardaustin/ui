import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { Anchor as i } from "../../providers/LinkProvider.js";
import { DropdownMenu as a } from "./DropdownMenu.js";
import { Badge as o } from "./Badge.js";
import { menuTab as s, useTabOverflow as c } from "./useOverflowItems.js";
import { useRef as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/ui/NavTabs.tsx
function p({ items: p, variant: m = "underline", activeKey: h, renderLink: g, className: _, "aria-label": v, ...y }) {
	n("NavTabs", _);
	let b = m === "segmented", x = l(null), S = h ?? p.find((e) => e["aria-current"] === "page")?.key, { rowClass: C, hidden: w, overflow: T, trigger: E } = c(x, p, S, b), D = T.map((e) => ({
		...s(e),
		href: e.href
	}));
	return t(p.every((e) => !!e.icon), "NavTabs:icon", "[ui/NavTabs] Provide an icon for every link (N1). See RULEBOOK.md#n1."), t(!!v?.trim(), "NavTabs:label", "[ui/NavTabs] Provide an aria-label (N3). See RULEBOOK.md#n3."), /* @__PURE__ */ f("nav", {
		...y,
		"aria-label": v,
		"data-control-size": r(),
		className: e(C, _),
		children: [/* @__PURE__ */ d("ul", {
			ref: x,
			className: "ui-tabs-list",
			children: p.map((t, n) => {
				let { key: r, label: a, icon: s, count: c, ...l } = t, p = r === S, m = {
					...l,
					"aria-current": p ? "page" : void 0,
					className: e("ui-nav-tab font-medium", b ? "ui-segmented-tab" : e("px-3 py-2 text-xs", p ? "text-accent-fg" : "text-text-secondary")),
					children: /* @__PURE__ */ f(u, { children: [
						s && /* @__PURE__ */ d(s, {
							"aria-hidden": "true",
							size: 14
						}),
						/* @__PURE__ */ d("span", {
							className: "ui-tab-label min-w-0 truncate",
							children: a
						}),
						c !== void 0 && /* @__PURE__ */ d(o, {
							tone: "default",
							size: "xs",
							"data-ui-tab-count": "",
							children: c
						})
					] })
				};
				return /* @__PURE__ */ d("li", {
					inert: w(t, n),
					children: g ? g(m, t) : /* @__PURE__ */ d(i, { ...m })
				}, r);
			})
		}), E && /* @__PURE__ */ d(a, {
			trigger: E,
			items: D,
			renderLink: g && ((e, t) => g({
				...e,
				href: t.href
			}, T[D.indexOf(t)]))
		})]
	});
}
//#endregion
export { p as NavTabs };
