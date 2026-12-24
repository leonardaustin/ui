import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { TextContext as n } from "./TextContext.js";
import { Text as r } from "./Text.js";
import { useSurface as i } from "../../providers/SurfaceContext.js";
import { FOCUSABLE as a, canTakeFocus as o } from "../../hooks/useFocusTrap.js";
import { Anchor as s } from "../../providers/LinkProvider.js";
import { createElement as c, useLayoutEffect as l, useRef as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/ui/List.tsx
function p({ className: n, ...r }) {
	return t("List", n), /* @__PURE__ */ d("ul", {
		...r,
		className: e("space-y-1", n)
	});
}
function m({ title: c, leading: p, meta: m, trailing: h, actions: g, href: _, onRowClick: v, editor: y, selected: b, className: x, ...S }) {
	t("ListItem", x);
	let C = i() === "nav", w = C && b && /* @__PURE__ */ d("span", { className: "ui-nav-row-marker bg-accent" }), T = v && _ == null && !y, E = u(null), D = u(!1), O = u(void 0), k = !!y;
	return l(() => {
		let e = E.current;
		if (k || !D.current || !e) return;
		D.current = !1;
		let t = e.ownerDocument;
		if (t.activeElement && t.activeElement !== t.body) return;
		let n = [...e.parentElement.querySelectorAll(a)].filter(o), r = _ == null ? n.find((t) => e.compareDocumentPosition(t) === Node.DOCUMENT_POSITION_FOLLOWING) : n.find((t) => e.contains(t));
		if (!r) return;
		O.current?.key === "Enter" && O.current.preventDefault();
		function i(e) {
			e.repeat ? e.preventDefault() : t.removeEventListener("keydown", i, !0);
		}
		t.addEventListener("keydown", i, !0), r.focus();
	}, [k, _]), /* @__PURE__ */ f("li", {
		...S,
		"aria-current": !T && b || S["aria-current"],
		className: e("flex items-center gap-2 px-2 py-1.5 text-xs", T && "relative rounded-md", T && !b && "hover:bg-bg-hover", b && "rounded-md bg-accent-muted text-accent-fg", C && "ui-nav-row relative rounded", C && !b && "text-text-secondary hover:bg-bg-hover hover:text-text-primary", x),
		children: [
			p,
			/* @__PURE__ */ f("div", {
				ref: E,
				className: "min-w-0 flex-1",
				onKeyDownCapture: (e) => {
					O.current = e.nativeEvent;
				},
				onFocus: () => void (D.current = k),
				onBlur: () => void (D.current = !1),
				children: [y || (_ == null ? C ? /* @__PURE__ */ f("span", {
					className: "block truncate",
					children: [w, c]
				}) : /* @__PURE__ */ d(r, {
					tone: b ? "accent" : void 0,
					children: c
				}) : /* @__PURE__ */ f(s, {
					href: _,
					"aria-current": b ? C ? "page" : !0 : void 0,
					className: C ? "ui-nav-row-link block truncate" : "text-accent-fg block truncate rounded-md hover:underline focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
					children: [w, c]
				})), m != null && /* @__PURE__ */ d(n.Provider, {
					value: {
						size: "2xs",
						tone: "muted"
					},
					children: /* @__PURE__ */ d("div", {
						className: "text-2xs text-text-tertiary",
						children: m
					})
				})]
			}),
			h,
			T && /* @__PURE__ */ d("button", {
				type: "button",
				"aria-label": c,
				"aria-pressed": b,
				onClick: () => v(),
				className: "absolute inset-0 cursor-pointer rounded-md focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
			}),
			(T || C) && g && !y ? /* @__PURE__ */ d("div", {
				className: "relative flex items-center gap-2",
				children: g
			}) : !y && g
		]
	});
}
function h({ as: n, items: r, className: i, ...a }) {
	t("ProseList", i);
	let o = n ?? "ul";
	function s(e) {
		return e.map((e, t) => /* @__PURE__ */ f("li", { children: [typeof e == "string" ? e : e.label, typeof e != "string" && e.items.length > 0 && /* @__PURE__ */ d(o, {
			className: "ui-prose-sublist text-text-tertiary ml-4 list-inside",
			children: s(e.items)
		})] }, t));
	}
	return c(o, {
		...a,
		className: e("list-inside", o === "ol" ? "list-decimal" : "list-disc", i)
	}, s(r));
}
//#endregion
export { p as List, m as ListItem, h as ProseList };
