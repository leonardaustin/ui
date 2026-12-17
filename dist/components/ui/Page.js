import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { ActionGroupContext as r, ActionLinkContext as i } from "./ActionGroup.js";
import { useLocalRenderLink as a } from "../../providers/useLocalRenderLink.js";
import { usePageRegistration as o } from "../../providers/PageRegistration.js";
import { BackLink as s } from "../app-shell/BackLink.js";
import { ActionButton as c, ActionButtons as l } from "./ActionButton.js";
import { Badge as u } from "./Badge.js";
import { DropdownMenu as d } from "./DropdownMenu.js";
import { Alert as f } from "./Alert.js";
import { HeadingLevelContext as p } from "../../providers/HeadingLevelContext.js";
import { NavTabs as m } from "./NavTabs.js";
import { DataState as h } from "./DataState.js";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
import { Ellipsis as v } from "lucide-react";
//#region src/components/ui/Page.tsx
function y({ title: u, titleRef: y, width: x, description: S, primaryAction: C, secondaryActions: w, menu: T, status: E, meta: D, back: O, tabs: k, alert: A, state: j, renderLink: M, children: N, className: P, ...F }) {
	n("Page", P), o();
	let I = a(M);
	t(typeof u == "string" && !!u.trim(), "Page:title", "[ui/Page] Provide a page title (P3). See RULEBOOK.md#p3."), t([
		"narrow",
		"default",
		"full"
	].includes(x), "Page:width", "[ui/Page] Choose narrow, default or full width (P2). See RULEBOOK.md#p2.");
	let L = C || w?.length || T?.length;
	return /* @__PURE__ */ g(p, {
		value: 1,
		children: /* @__PURE__ */ _("div", {
			...F,
			className: e("space-y-6", x === "narrow" && "max-w-xl", x === "default" && "max-w-2xl", P),
			children: [
				/* @__PURE__ */ _("header", {
					className: "space-y-3",
					children: [
						O && /* @__PURE__ */ g(s, {
							to: O.href,
							renderLink: I,
							children: O.label
						}),
						/* @__PURE__ */ g(b, {
							title: u,
							titleRef: y,
							status: E,
							description: S,
							actions: L ? /* @__PURE__ */ g(r, {
								value: "secondary",
								children: /* @__PURE__ */ _(i, {
									value: I,
									children: [
										w && /* @__PURE__ */ g(l, { actions: w }),
										C && /* @__PURE__ */ g(c, {
											action: C,
											variant: C.tone === "danger" ? "danger" : "primary"
										}),
										!!T?.length && /* @__PURE__ */ g(d, {
											triggerIcon: v,
											triggerLabel: "More actions",
											items: T
										})
									]
								})
							}) : void 0
						}),
						!!D?.length && /* @__PURE__ */ g("dl", {
							className: "flex flex-wrap gap-3 text-xs",
							children: D.map(({ label: e, value: t }) => /* @__PURE__ */ _("div", {
								className: "flex gap-1",
								children: [/* @__PURE__ */ g("dt", {
									className: "text-text-tertiary",
									children: e
								}), /* @__PURE__ */ g("dd", { children: t })]
							}, e))
						}),
						!!k?.length && /* @__PURE__ */ g(m, {
							"aria-label": u,
							items: k,
							renderLink: I
						})
					]
				}),
				A && /* @__PURE__ */ g(i, {
					value: I,
					children: /* @__PURE__ */ g(f, { ...A })
				}),
				j ? /* @__PURE__ */ g(h, { ...j }) : N
			]
		})
	});
}
function b({ title: e, titleRef: t, status: n, description: r, actions: i }) {
	let a = /* @__PURE__ */ g("h1", {
		ref: t,
		tabIndex: t ? -1 : void 0,
		className: "text-text-primary font-heading text-sm font-semibold",
		children: e
	});
	return /* @__PURE__ */ _("div", {
		className: "flex flex-wrap items-center justify-between gap-3",
		children: [/* @__PURE__ */ _("div", {
			className: "min-w-0",
			children: [n ? /* @__PURE__ */ _("div", {
				className: "flex items-center gap-2",
				children: [a, /* @__PURE__ */ g(u, {
					tone: n.tone,
					children: n.label
				})]
			}) : a, r && /* @__PURE__ */ g("p", {
				className: "text-text-tertiary text-xs",
				children: r
			})]
		}), i && /* @__PURE__ */ g("div", {
			className: "flex flex-wrap items-center gap-2",
			children: i
		})]
	});
}
//#endregion
export { y as Page };
