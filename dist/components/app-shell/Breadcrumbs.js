import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { CurrentPage as r } from "../../providers/PageRegistration.js";
import { handleAppShellNavigate as i } from "./navigation.js";
import { Anchor as a } from "../../providers/LinkProvider.js";
import { Badge as o } from "../ui/Badge.js";
import { useContext as s, useLayoutEffect as c, useRef as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import { ChevronRight as f } from "lucide-react";
//#region src/components/app-shell/Breadcrumbs.tsx
function p(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
function m(e) {
	let t = e.querySelector("[aria-current=\"page\"]");
	e.removeAttribute("data-collapsed"), t.scrollWidth > t.clientWidth && e.setAttribute("data-collapsed", "");
}
function h({ homeLabel: h, labels: g = {}, parents: _ = {}, currentPath: v = "/", onNavigate: y, className: b, ref: x, ...S }) {
	n("Breadcrumbs", b), t("Breadcrumbs", "homeLabel", h, "A1");
	let C = v.split("?")[0].split("/").filter(Boolean), w = s(r), T = {
		label: h,
		href: "/"
	}, E = C.map((e, t) => ({
		label: g[e] || _[C[t - 1]] || p(e),
		href: "/" + C.slice(0, t + 1).join("/")
	})), D = w?.crumbs ? [T, ...w.crumbs] : [T, ...E].slice(0, -1), O = w?.title ?? E.at(-1)?.label ?? h, k = l(null);
	c(() => m(k.current), [
		O,
		JSON.stringify(D),
		w?.status?.label
	]), c(() => {
		let e = k.current, t = () => {
			e.isConnected && m(e);
		};
		if (e.ownerDocument.fonts?.ready.then(t), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e.parentElement), n.observe(e.closest("header") ?? e.parentElement.parentElement), () => n.disconnect();
	}, []);
	let A = /* @__PURE__ */ u(f, {
		"aria-hidden": "true",
		className: "text-text-tertiary h-3 w-3 shrink-0"
	});
	return /* @__PURE__ */ u("nav", {
		ref: x,
		...S,
		"aria-label": "Breadcrumb",
		className: e("font-navigation flex min-w-0 items-center overflow-hidden whitespace-nowrap text-xs", b),
		children: /* @__PURE__ */ d("ol", {
			ref: k,
			"data-parent": w?.crumbs?.length === 1 || void 0,
			className: "ui-breadcrumb-list flex min-w-0 items-center gap-1",
			children: [
				D.map(({ label: t, href: n }, r) => /* @__PURE__ */ d("li", {
					className: e("min-w-0 max-w-48 shrink-0 items-center gap-1 overflow-hidden", r === 0 ? "flex" : "hidden md:flex"),
					children: [r > 0 && A, /* @__PURE__ */ u(a, {
						href: n,
						onClick: (e) => i(e, n, y),
						className: "text-text-tertiary hover:text-text-primary cursor-pointer truncate transition-colors duration-[100ms]",
						children: t
					})]
				}, r)),
				D.length > 1 && /* @__PURE__ */ d("li", {
					className: "ui-breadcrumb-more flex shrink-0 items-center gap-1 md:hidden",
					"aria-hidden": "true",
					children: [A, "…"]
				}),
				/* @__PURE__ */ d("li", {
					className: "ui-breadcrumb-current flex min-w-0 items-center gap-1",
					children: [
						D.length > 0 && A,
						/* @__PURE__ */ u("span", {
							title: O,
							"aria-current": "page",
							className: "text-text-primary truncate font-medium",
							children: O
						}),
						w?.status && /* @__PURE__ */ u(o, {
							tone: w.status.tone,
							children: w.status.label
						})
					]
				})
			]
		})
	});
}
//#endregion
export { h as Breadcrumbs };
