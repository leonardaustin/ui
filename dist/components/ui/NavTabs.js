import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { Anchor as r } from "../../providers/LinkProvider.js";
import { DropdownMenu as i } from "./DropdownMenu.js";
import { Badge as a } from "./Badge.js";
import { menuTab as o, useTabOverflow as s } from "./useOverflowItems.js";
import { useRef as c } from "react";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/ui/NavTabs.tsx
function f({ items: f, variant: p = "underline", activeKey: m, renderLink: h, className: g, "aria-label": _, ...v }) {
	n("NavTabs", g);
	let y = p === "segmented", b = c(null), x = m ?? f.find((e) => e["aria-current"] === "page")?.key, { rowClass: S, hidden: C, overflow: w, trigger: T } = s(b, f, x, y), E = w.map((e) => ({
		...o(e),
		href: e.href
	}));
	return t(f.every((e) => !!e.icon), "NavTabs:icon", "[ui/NavTabs] Provide an icon for every link (N1). See RULEBOOK.md#n1."), t(!!_?.trim(), "NavTabs:label", "[ui/NavTabs] Provide an aria-label (N3). See RULEBOOK.md#n3."), /* @__PURE__ */ d("nav", {
		...v,
		"aria-label": _,
		className: e(S, g),
		children: [/* @__PURE__ */ u("ul", {
			ref: b,
			className: "ui-tabs-list",
			children: f.map((t, n) => {
				let { key: i, label: o, icon: s, count: c, ...f } = t, p = i === x, m = {
					...f,
					"aria-current": p ? "page" : void 0,
					className: e("ui-nav-tab font-medium", y ? "ui-segmented-tab" : e("px-3 py-2 text-xs", p ? "text-accent-fg" : "text-text-secondary")),
					children: /* @__PURE__ */ d(l, { children: [
						s && /* @__PURE__ */ u(s, {
							"aria-hidden": "true",
							size: 14
						}),
						/* @__PURE__ */ u("span", {
							className: "ui-tab-label min-w-0 truncate",
							children: o
						}),
						c !== void 0 && /* @__PURE__ */ u(a, {
							tone: "default",
							size: "xs",
							"data-ui-tab-count": "",
							children: c
						})
					] })
				};
				return /* @__PURE__ */ u("li", {
					inert: C(t, n),
					children: h ? h(m, t) : /* @__PURE__ */ u(r, { ...m })
				}, i);
			})
		}), T && /* @__PURE__ */ u(i, {
			trigger: T,
			items: E,
			renderLink: h && ((e, t) => h({
				...e,
				href: t.href
			}, w[E.indexOf(t)]))
		})]
	});
}
//#endregion
export { f as NavTabs };
