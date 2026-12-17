import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { handleAppShellNavigate as r } from "./navigation.js";
import { Anchor as i } from "../../providers/LinkProvider.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import { ChevronRight as s } from "lucide-react";
//#region src/components/app-shell/Breadcrumbs.tsx
function c(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
function l({ homeLabel: l, labels: u = {}, parents: d = {}, currentPath: f = "/", onNavigate: p, className: m, ref: h, ...g }) {
	n("Breadcrumbs", m), t("Breadcrumbs", "homeLabel", l, "A1");
	let _ = f.split("?")[0].split("/").filter(Boolean), v = [{
		label: l,
		path: "/"
	}, ..._.map((e, t) => {
		let n = _[t - 1];
		return {
			label: u[e] || d[n] || c(e),
			path: "/" + _.slice(0, t + 1).join("/")
		};
	})];
	return /* @__PURE__ */ a("nav", {
		ref: h,
		...g,
		"aria-label": "Breadcrumb",
		className: e("font-navigation flex items-center gap-1 text-xs", m),
		children: /* @__PURE__ */ a("ol", {
			className: "flex items-center gap-1",
			children: v.map((t, n) => {
				let c = n === v.length - 1;
				return /* @__PURE__ */ o("li", {
					className: "flex items-center gap-1",
					children: [n > 0 && /* @__PURE__ */ a(s, { className: "text-text-tertiary h-3 w-3" }), c ? /* @__PURE__ */ a("span", {
						className: "text-text-primary font-medium",
						children: t.label
					}) : /* @__PURE__ */ a(i, {
						href: t.path,
						onClick: (e) => r(e, t.path, p),
						className: e("text-text-tertiary hover:text-text-primary cursor-pointer transition-colors duration-[100ms]"),
						children: t.label
					})]
				}, t.path);
			})
		})
	});
}
//#endregion
export { l as Breadcrumbs };
