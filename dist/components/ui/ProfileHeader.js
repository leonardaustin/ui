import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useSurface as n } from "../../providers/SurfaceContext.js";
import { Anchor as r } from "../../providers/LinkProvider.js";
import { Avatar as i } from "./Avatar.js";
import { useHeadingLevel as a } from "../../providers/HeadingLevelContext.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/ProfileHeader.tsx
function l({ name: l, compact: u, description: d, badge: f, meta: p, action: m, className: h, ref: g, ..._ }) {
	t("ProfileHeader", h);
	let v = n() === "detail-panel", y = u || v, b = `h${Math.min(6, a() + 1)}`;
	return /* @__PURE__ */ c("div", {
		ref: g,
		..._,
		className: e("flex", y ? "items-center gap-3" : "ui-profile-header items-start gap-4", h),
		children: [
			/* @__PURE__ */ s(i, {
				name: l,
				size: "lg"
			}),
			/* @__PURE__ */ c("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ c("div", {
						className: e("flex items-center gap-2", !y && "mb-1 flex-wrap"),
						children: [y ? /* @__PURE__ */ s("p", {
							className: e("text-text-primary text-sm font-semibold", u && "truncate"),
							children: l
						}) : /* @__PURE__ */ s(b, {
							className: "text-text-primary text-base font-semibold",
							children: l
						}), !u && f]
					}),
					d && /* @__PURE__ */ s("p", {
						className: e("text-text-tertiary text-xs", u && "truncate"),
						children: d
					}),
					p && p.length > 0 && /* @__PURE__ */ s("div", {
						className: "mt-2 flex flex-wrap gap-3",
						children: p.map((e) => {
							let t = e.icon, n = /* @__PURE__ */ c(o, { children: [
								/* @__PURE__ */ s(t, {
									"aria-hidden": "true",
									className: "h-3 w-3 shrink-0"
								}),
								" ",
								e.text
							] });
							return e.href ? /* @__PURE__ */ s(r, {
								href: e.href,
								className: "text-2xs-f text-accent-fg hover:underline flex cursor-pointer items-center gap-1",
								children: n
							}, e.text) : /* @__PURE__ */ s("span", {
								className: "text-2xs-f text-text-tertiary flex items-center gap-1",
								children: n
							}, e.text);
						})
					})
				]
			}),
			u && f,
			m
		]
	});
}
//#endregion
export { l as ProfileHeader };
