import { PortalContainerContext as e } from "../../hooks/usePortalContainer.js";
import { applyThemeClasses as t } from "../../providers/themeClasses.js";
import { useEffect as n, useRef as r, useState as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { createPortal as c } from "react-dom";
//#region src/components/ui/PreviewFrame.tsx
function l({ title: l, width: u = 390, height: d = 380, fitToWidth: f, theme: p, rootStyle: m, children: h }) {
	let g = f && typeof u == "number", _ = r(null), v = r(null), [y, b] = i(null), [x, S] = i(1), [C, w] = i(380), T = d === "content" ? C : d;
	n(() => {
		if (!y || d !== "content") return;
		let e = _.current;
		y.setAttribute("data-ui-content-preview", "");
		let t = new ResizeObserver(([t]) => {
			let n = e.offsetHeight - e.clientHeight;
			w(Math.ceil(t.borderBoxSize[0].blockSize) + n);
		});
		return t.observe(y, { box: "border-box" }), () => {
			t.disconnect(), y.removeAttribute("data-ui-content-preview");
		};
	}, [d, y]), n(() => {
		if (!g) return;
		let e = new ResizeObserver(([e]) => {
			S(Math.min(1, e.contentRect.width / u));
		});
		return e.observe(_.current.parentElement), () => e.disconnect();
	}, [g, u]), n(() => {
		let e = _.current, n = e.ownerDocument, r = n.documentElement;
		function i() {
			let e = v.current;
			if (!e) return;
			let n = e.documentElement;
			n.className = p ? "" : r.className, p && t(n.classList, p);
			let i = n.style.getPropertyValue("--titlebar-height");
			n.style.cssText = p || m ? "" : r.style.cssText, n.style.setProperty("--titlebar-height", i);
			for (let [e, t] of Object.entries(m ?? {})) n.style.setProperty(e, t);
		}
		function a() {
			let t = e.contentDocument;
			if (t?.doctype) {
				if (t === v.current) return i();
				v.current = t, n.querySelectorAll("style, link[rel=\"stylesheet\"]").forEach((e) => {
					t.head.append(e.cloneNode(!0));
				}), i(), b(t.body);
			}
		}
		a(), e.addEventListener("load", a);
		let o = new MutationObserver(i);
		return p || o.observe(r, { attributeFilter: ["class", "style"] }), () => {
			e.removeEventListener("load", a), o.disconnect();
		};
	}, [
		g,
		p,
		m
	]);
	let E = /* @__PURE__ */ o("iframe", {
		ref: _,
		srcDoc: "<!doctype html>",
		title: l,
		width: u,
		height: T,
		className: g ? "block" : "bg-bg-primary border-border-strong block max-w-full rounded-xl border shadow-lg",
		style: g ? {
			transform: `scale(${x})`,
			transformOrigin: "top left"
		} : void 0
	});
	return /* @__PURE__ */ s(a, { children: [g ? /* @__PURE__ */ o("div", {
		className: "bg-bg-primary border-border-strong overflow-hidden rounded-xl border shadow-lg",
		style: {
			width: u,
			maxWidth: "calc(100% - 2 * var(--ui-border-width, 1px))",
			boxSizing: "content-box",
			height: T * x
		},
		children: E
	}) : E, y && c(/* @__PURE__ */ o(e, {
		value: y,
		children: h
	}), y)] });
}
//#endregion
export { l as PreviewFrame };
