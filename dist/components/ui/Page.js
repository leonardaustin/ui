import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { usePageRegistration as r } from "../../providers/PageRegistration.js";
import { ActionGroupContext as i, ActionLinkContext as a } from "./ActionGroup.js";
import { useLocalRenderLink as o } from "../../providers/useLocalRenderLink.js";
import { Anchor as s } from "../../providers/LinkProvider.js";
import { DropdownMenu as c } from "./DropdownMenu.js";
import { Badge as l } from "./Badge.js";
import { ActionButton as u, ActionButtons as d } from "./ActionButton.js";
import { Alert as f } from "./Alert.js";
import { HeadingLevelContext as p } from "../../providers/HeadingLevelContext.js";
import { NavTabs as m } from "./NavTabs.js";
import { DataState as h } from "./DataState.js";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
import { ArrowRight as v, Ellipsis as y } from "lucide-react";
//#region src/components/ui/Page.tsx
var b = {
	narrow: "max-w-xl",
	default: "max-w-2xl",
	wide: "mx-auto max-w-wide",
	"extra-wide": "mx-auto max-w-extra-wide",
	"ultra-wide": "mx-auto max-w-ultra-wide",
	full: ""
};
function x({ title: x, titleRef: S, width: C, centered: w, crumbs: T, showTitle: E, hero: D, primaryAction: O, secondaryActions: k, collapseActionLabels: A, menu: j, status: M, meta: N, tabs: P, alert: F, state: I, renderLink: L, children: R, className: z, ...B }) {
	n("Page", z);
	let V = r({
		title: x,
		crumbs: T,
		status: M
	});
	t(!!E || !!D || !!V?.breadcrumbs, "Page:unnamed", "[ui/Page] Enable AppShell breadcrumbs or set showTitle so the page name is visible (P3). See RULEBOOK.md#p3.");
	let H = o(L);
	t(typeof x == "string" && !!x.trim(), "Page:title", "[ui/Page] Provide a page title (P3). See RULEBOOK.md#p3."), t(Object.hasOwn(b, C), "Page:width", "[ui/Page] Choose narrow, default, wide, extra-wide, ultra-wide or full width (P2). See RULEBOOK.md#p2.");
	let U = O || k?.length || j?.length, W = /* @__PURE__ */ g("h1", {
		ref: S,
		tabIndex: -1,
		className: D ? "text-text-primary font-heading font-semibold" : E ? "text-text-primary font-heading text-sm font-semibold" : "sr-only",
		children: x
	});
	return /* @__PURE__ */ g(p, {
		value: 1,
		children: /* @__PURE__ */ _("div", {
			...B,
			className: e("ui-page space-y-6", b[C], w && "mx-auto", z),
			children: [
				!V && /* @__PURE__ */ g("title", { children: x }),
				D ? /* @__PURE__ */ g(a, {
					value: H,
					children: /* @__PURE__ */ _("header", {
						className: "ui-page-hero",
						children: [
							D.announcement && /* @__PURE__ */ _(s, {
								className: "bg-bg-tertiary hover:bg-bg-hover text-text-primary inline-flex items-center gap-1 rounded-full px-2 py-1 text-2xs font-medium",
								href: D.announcement.href,
								children: [D.announcement.label, /* @__PURE__ */ g(v, {
									"aria-hidden": "true",
									className: "h-3 w-3 shrink-0"
								})]
							}),
							W,
							!V?.breadcrumbs && M && /* @__PURE__ */ g(l, {
								tone: M.tone,
								children: M.label
							}),
							/* @__PURE__ */ g("p", {
								className: "text-text-secondary",
								children: D.lede
							}),
							!!D.actions?.length && /* @__PURE__ */ g("div", {
								className: "mt-2 flex flex-wrap justify-center gap-2",
								children: /* @__PURE__ */ g(d, {
									actions: D.actions,
									firstVariant: "primary",
									size: "lg"
								})
							})
						]
					})
				}) : E && !V?.breadcrumbs && M ? /* @__PURE__ */ _("div", {
					className: "flex items-center gap-2",
					children: [W, /* @__PURE__ */ g(l, {
						tone: M.tone,
						children: M.label
					})]
				}) : W,
				!!(P?.length || N?.length || U) && /* @__PURE__ */ _("header", {
					"data-page-bar": "",
					className: "ui-page-header flex flex-wrap items-center gap-3",
					children: [
						!!P?.length && /* @__PURE__ */ g("div", {
							className: "min-w-0 flex-1",
							children: /* @__PURE__ */ g(m, {
								"aria-label": x,
								items: P,
								renderLink: H
							})
						}),
						!!N?.length && /* @__PURE__ */ g("dl", {
							className: "flex flex-wrap gap-3 text-xs",
							children: N.map(({ label: e, value: t }) => /* @__PURE__ */ _("div", {
								className: "flex gap-1",
								children: [/* @__PURE__ */ g("dt", {
									className: "text-text-tertiary",
									children: e
								}), /* @__PURE__ */ g("dd", { children: t })]
							}, e))
						}),
						!!U && /* @__PURE__ */ g("div", {
							className: "ui-page-actions ml-auto flex flex-wrap items-center gap-2",
							children: /* @__PURE__ */ g(i, {
								value: "secondary",
								children: /* @__PURE__ */ _(a, {
									value: H,
									children: [
										k && /* @__PURE__ */ g(d, {
											actions: k,
											collapseLabels: A
										}),
										O && /* @__PURE__ */ g(u, {
											action: O,
											collapseLabel: A,
											variant: O.tone === "danger" ? "danger" : "primary"
										}),
										!!j?.length && /* @__PURE__ */ g(c, {
											triggerIcon: y,
											triggerLabel: "More actions",
											items: j
										})
									]
								})
							})
						})
					]
				}),
				F && /* @__PURE__ */ g(a, {
					value: H,
					children: /* @__PURE__ */ g(f, { ...F })
				}),
				I ? /* @__PURE__ */ g(h, { ...I }) : R
			]
		})
	});
}
//#endregion
export { x as Page };
