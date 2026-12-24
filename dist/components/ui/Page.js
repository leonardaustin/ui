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
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
import { ArrowRight as y, Ellipsis as b } from "lucide-react";
//#region src/components/ui/Page.tsx
var x = {
	narrow: "max-w-xl",
	default: "max-w-2xl",
	medium: "mx-auto w-full max-w-medium",
	wide: "mx-auto w-full max-w-wide",
	"extra-wide": "mx-auto w-full max-w-extra-wide",
	"ultra-wide": "mx-auto w-full max-w-ultra-wide",
	full: ""
};
function S({ title: S, titleRef: C, width: w, centered: T, description: E, crumbs: D, showTitle: O, hero: k, primaryAction: A, secondaryActions: j, collapseActionLabels: M, menu: N, status: P, meta: F, tabs: I, alert: L, state: R, renderLink: z, children: B, className: V, ...H }) {
	n("Page", V);
	let U = r({
		title: S,
		crumbs: D,
		status: P
	});
	t(!!O || !!k || !!U?.breadcrumbs, "Page:unnamed", "[ui/Page] Enable AppShell breadcrumbs or set showTitle so the page name is visible (P3). See RULEBOOK.md#p3."), t(!k || !E, "Page:description", "[ui/Page] Use hero.lede instead of description with hero (P5). See RULEBOOK.md#p5.");
	let W = o(z);
	t(typeof S == "string" && !!S.trim(), "Page:title", "[ui/Page] Provide a page title (P3). See RULEBOOK.md#p3."), t(Object.hasOwn(x, w), "Page:width", "[ui/Page] Choose narrow, default, medium, wide, extra-wide, ultra-wide or full width (P2). See RULEBOOK.md#p2.");
	let G = A || j?.length || N?.length, K = /* @__PURE__ */ _("h1", {
		ref: C,
		tabIndex: -1,
		className: k ? "text-text-primary font-heading font-semibold" : O ? "text-text-primary font-heading text-sm font-semibold" : "sr-only",
		children: S
	}), q = O && !U?.breadcrumbs && P ? /* @__PURE__ */ v("div", {
		className: "flex items-center gap-2",
		children: [K, /* @__PURE__ */ _(l, {
			tone: P.tone,
			children: P.label
		})]
	}) : K, J = !!O && !k && !I?.length && !F?.length, Y = E && /* @__PURE__ */ _("p", {
		className: e("text-text-secondary text-xs", O && "mt-1"),
		children: E
	}), X = !!G && /* @__PURE__ */ _("div", {
		"data-page-bar": J ? "" : void 0,
		className: e("ui-page-actions flex flex-wrap items-center gap-2", !J && "ml-auto"),
		children: /* @__PURE__ */ _(i, {
			value: "secondary",
			children: /* @__PURE__ */ v(a, {
				value: W,
				children: [
					j && /* @__PURE__ */ _(d, {
						actions: j,
						collapseLabels: M
					}),
					A && /* @__PURE__ */ _(u, {
						action: A,
						collapseLabel: M,
						variant: A.tone === "danger" ? "danger" : "primary"
					}),
					!!N?.length && /* @__PURE__ */ _(c, {
						triggerIcon: b,
						triggerLabel: "More actions",
						items: N
					})
				]
			})
		})
	});
	return /* @__PURE__ */ _(p, {
		value: 1,
		children: /* @__PURE__ */ v("div", {
			...H,
			className: e("ui-page min-w-0 space-y-6", x[w], T && "mx-auto w-full", V),
			children: [
				!U && /* @__PURE__ */ _("title", { children: S }),
				k ? /* @__PURE__ */ _(a, {
					value: W,
					children: /* @__PURE__ */ v("header", {
						className: "ui-page-hero",
						children: [
							k.announcement && /* @__PURE__ */ v(s, {
								className: "bg-bg-tertiary hover:bg-bg-hover text-text-primary inline-flex items-center gap-1 rounded-full px-2 py-1 text-2xs font-medium",
								href: k.announcement.href,
								children: [k.announcement.label, /* @__PURE__ */ _(y, {
									"aria-hidden": "true",
									className: "h-3 w-3 shrink-0"
								})]
							}),
							K,
							!U?.breadcrumbs && P && /* @__PURE__ */ _(l, {
								tone: P.tone,
								children: P.label
							}),
							/* @__PURE__ */ _("p", {
								className: "text-text-secondary",
								children: k.lede
							}),
							!!k.actions?.length && /* @__PURE__ */ _("div", {
								className: "mt-2 flex flex-wrap justify-center gap-2",
								children: /* @__PURE__ */ _(d, {
									actions: k.actions,
									firstVariant: "primary",
									size: "lg"
								})
							}),
							k.footer
						]
					})
				}) : O ? /* @__PURE__ */ v("div", {
					className: "ui-page-title",
					children: [/* @__PURE__ */ v("div", { children: [q, Y] }), J && X]
				}) : /* @__PURE__ */ v(g, { children: [q, Y] }),
				!!(I?.length || F?.length || G && !J) && /* @__PURE__ */ v("header", {
					"data-page-bar": "",
					className: "ui-page-header flex flex-wrap items-center gap-3",
					children: [
						!!I?.length && /* @__PURE__ */ _("div", {
							className: "min-w-0 flex-1",
							children: /* @__PURE__ */ _(m, {
								"aria-label": S,
								items: I,
								renderLink: W
							})
						}),
						!!F?.length && /* @__PURE__ */ _("dl", {
							className: "flex flex-wrap gap-3 text-xs",
							children: F.map(({ label: e, value: t }) => /* @__PURE__ */ v("div", {
								className: "flex gap-1",
								children: [/* @__PURE__ */ _("dt", {
									className: "text-text-tertiary",
									children: e
								}), /* @__PURE__ */ _("dd", { children: t })]
							}, e))
						}),
						X
					]
				}),
				L && /* @__PURE__ */ _(a, {
					value: W,
					children: /* @__PURE__ */ _(f, { ...L })
				}),
				R ? /* @__PURE__ */ _(h, { ...R }) : B
			]
		})
	});
}
//#endregion
export { S as Page };
