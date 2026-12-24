import { PortalContainerContext as e } from "../../hooks/usePortalContainer.js";
import { applyThemeClasses as t } from "../../providers/themeClasses.js";
import { useEffect as n, useRef as r, useState as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { createPortal as c } from "react-dom";
//#region src/components/ui/PreviewFrame.tsx
function l({ title: l, width: u = 390, height: d = 380, fitToWidth: f, padded: p, theme: m, rootStyle: h, children: g }) {
	let _ = f && typeof u == "number", v = r(null), y = r(null), [b, x] = i(null), [S, C] = i(1), [w, T] = i(380), E = d === "content" ? w : d;
	n(() => {
		if (!b || d !== "content") return;
		let e = v.current;
		b.setAttribute("data-ui-content-preview", "");
		let t = new ResizeObserver(([t]) => {
			let n = e.offsetHeight - e.clientHeight;
			T(Math.ceil(t.borderBoxSize[0].blockSize) + n);
		});
		return t.observe(b, { box: "border-box" }), () => {
			t.disconnect(), b.removeAttribute("data-ui-content-preview");
		};
	}, [d, b]), n(() => {
		if (!_) return;
		let e = new ResizeObserver(([e]) => {
			C(Math.min(1, e.contentRect.width / u));
		});
		return e.observe(v.current.parentElement), () => e.disconnect();
	}, [_, u]), n(() => {
		let e = v.current, n = e.ownerDocument, r = n.documentElement;
		function i() {
			let e = y.current;
			if (!e) return;
			let n = e.documentElement;
			n.className = m ? "" : r.className, m && t(n.classList, m);
			let i = n.style.getPropertyValue("--titlebar-height");
			n.style.cssText = m || h ? "" : r.style.cssText, n.style.setProperty("--titlebar-height", i);
			for (let [e, t] of Object.entries(h ?? {})) n.style.setProperty(e, t);
		}
		function a() {
			let t = e.contentDocument;
			if (t?.doctype) {
				if (t === y.current) return i();
				y.current = t, n.querySelectorAll("style, link[rel=\"stylesheet\"]").forEach((e) => {
					t.head.append(e.cloneNode(!0));
				}), i(), x(t.body);
			}
		}
		a(), e.addEventListener("load", a);
		let o = new MutationObserver(i);
		return m || o.observe(r, { attributeFilter: ["class", "style"] }), () => {
			e.removeEventListener("load", a), o.disconnect();
		};
	}, [
		_,
		m,
		h
	]);
	let D = /* @__PURE__ */ o("iframe", {
		ref: v,
		srcDoc: "<!doctype html>",
		title: l,
		width: u,
		height: E,
		className: _ ? "block" : "bg-bg-primary border-border-strong block max-w-full rounded-xl border shadow-lg",
		style: _ ? {
			transform: `scale(${S})`,
			transformOrigin: "top left"
		} : void 0
	});
	return /* @__PURE__ */ s(a, { children: [_ ? /* @__PURE__ */ o("div", {
		className: "bg-bg-primary border-border-strong overflow-hidden rounded-xl border shadow-lg",
		style: {
			width: u,
			maxWidth: "calc(100% - 2 * var(--ui-border-width, 1px))",
			boxSizing: "content-box",
			height: E * S
		},
		children: D
	}) : D, b && c(/* @__PURE__ */ o(e, {
		value: b,
		children: p ? /* @__PURE__ */ o("div", {
			className: "p-4",
			children: g
		}) : g
	}), b)] });
}
//#endregion
export { l as PreviewFrame };
