import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Anchor as n } from "../../providers/LinkProvider.js";
import { Avatar as r } from "./Avatar.js";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/ProfileHeader.tsx
function s({ name: s, description: c, badge: l, meta: u, action: d, className: f, ref: p, ...m }) {
	return t("ProfileHeader", f), /* @__PURE__ */ o("div", {
		ref: p,
		...m,
		className: e("flex items-start gap-4", f),
		children: [
			/* @__PURE__ */ a(r, {
				name: s,
				size: "lg"
			}),
			/* @__PURE__ */ o("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ o("div", {
						className: "mb-1 flex items-center gap-2",
						children: [/* @__PURE__ */ a("h1", {
							className: "text-text-primary text-base font-semibold",
							children: s
						}), l]
					}),
					c && /* @__PURE__ */ a("p", {
						className: "text-text-tertiary text-xs",
						children: c
					}),
					u && u.length > 0 && /* @__PURE__ */ a("div", {
						className: "mt-2 flex flex-wrap gap-3",
						children: u.map((e) => {
							let t = e.icon, r = /* @__PURE__ */ o(i, { children: [
								/* @__PURE__ */ a(t, { className: "h-3 w-3" }),
								" ",
								e.text
							] });
							return e.href ? /* @__PURE__ */ a(n, {
								href: e.href,
								className: "text-2xs-f text-accent-fg hover:underline flex cursor-pointer items-center gap-1",
								children: r
							}, e.text) : /* @__PURE__ */ a("span", {
								className: "text-2xs-f text-text-tertiary flex items-center gap-1",
								children: r
							}, e.text);
						})
					})
				]
			}),
			d
		]
	});
}
//#endregion
export { s as ProfileHeader };
