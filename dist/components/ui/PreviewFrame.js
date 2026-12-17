import { PortalContainerContext as e } from "../../hooks/usePortalContainer.js";
import { useEffect as t, useRef as n, useState as r } from "react";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import { createPortal as s } from "react-dom";
//#region src/components/ui/PreviewFrame.tsx
function c({ title: c, width: l = 390, height: u = 380, fitToWidth: d = !1, children: f }) {
	let p = n(null), m = n(null), [h, g] = r(null), [_, v] = r(1);
	t(() => {
		if (!d) return;
		let e = new ResizeObserver(([e]) => {
			v(Math.min(1, e.contentRect.width / l));
		});
		return e.observe(p.current.parentElement), () => e.disconnect();
	}, [d, l]), t(() => {
		let e = p.current, t = e.ownerDocument, n = t.documentElement;
		function r() {
			let e = m.current;
			e && (e.documentElement.className = n.className, e.documentElement.style.cssText = n.style.cssText);
		}
		function i() {
			let n = e.contentDocument;
			!n?.doctype || n === m.current || (m.current = n, t.querySelectorAll("style, link[rel=\"stylesheet\"]").forEach((e) => {
				n.head.append(e.cloneNode(!0));
			}), r(), g(n.body));
		}
		i(), e.addEventListener("load", i);
		let a = new MutationObserver(r);
		return a.observe(n, { attributeFilter: ["class", "style"] }), () => {
			e.removeEventListener("load", i), a.disconnect();
		};
	}, [d]);
	let y = /* @__PURE__ */ a("iframe", {
		ref: p,
		srcDoc: "<!doctype html>",
		title: c,
		width: l,
		height: u,
		className: d ? "block" : "bg-bg-primary border-border-strong block max-w-full rounded-xl border shadow-lg",
		style: d ? {
			transform: `scale(${_})`,
			transformOrigin: "top left"
		} : void 0
	});
	return /* @__PURE__ */ o(i, { children: [d ? /* @__PURE__ */ a("div", {
		className: "bg-bg-primary border-border-strong overflow-hidden rounded-xl border shadow-lg",
		style: {
			width: l,
			maxWidth: "calc(100% - 2 * var(--ui-border-width, 1px))",
			boxSizing: "content-box",
			height: u * _
		},
		children: y
	}) : y, h && s(/* @__PURE__ */ a(e, {
		value: h,
		children: f
	}), h)] });
}
//#endregion
export { c as PreviewFrame };
