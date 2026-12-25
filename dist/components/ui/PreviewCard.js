import { SurfaceContext as e } from "../../providers/SurfaceContext.js";
import { PageRegistration as t } from "../../providers/PageRegistration.js";
import { UrlStateProvider as n } from "../../providers/UrlState.js";
import { LinkProvider as r } from "../../providers/LinkProvider.js";
import { Card as i } from "./Card.js";
import { useRef as a, useState as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/PreviewCard.tsx
var l = {
	register: () => void 0,
	hasPage: !0,
	breadcrumbs: !0
};
function u(e) {
	let t = e.target.closest("a[href]");
	t && t.getAttribute("target")?.toLowerCase() !== "_blank" && e.preventDefault();
}
function d({ title: d, href: f, icon: p, children: m }) {
	let h = a(null), [g, _] = o("");
	return /* @__PURE__ */ s(i, {
		title: d,
		titleHref: f,
		icon: p,
		children: /* @__PURE__ */ c("div", {
			className: "ui-preview",
			children: [
				/* @__PURE__ */ c("button", {
					type: "button",
					className: "ui-preview-skip",
					onClick: () => h.current?.focus(),
					children: [
						"Skip ",
						d,
						" example"
					]
				}),
				/* @__PURE__ */ s("div", {
					className: "ui-preview-body",
					onClick: u,
					onAuxClick: u,
					children: /* @__PURE__ */ s(e, {
						value: null,
						children: /* @__PURE__ */ s(t, {
							value: l,
							children: /* @__PURE__ */ s(n, {
								search: g,
								setSearch: _,
								children: /* @__PURE__ */ s(r, {
									navigate: () => {},
									children: m
								})
							})
						})
					})
				}),
				/* @__PURE__ */ s("div", {
					ref: h,
					tabIndex: -1,
					role: "note",
					"aria-label": `End of ${d} example`,
					className: "ui-preview-end"
				})
			]
		})
	});
}
//#endregion
export { d as PreviewCard };
