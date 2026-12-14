import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { useFocusTrap as n } from "../../hooks/useFocusTrap.js";
import { OverlayContext as r, useBodyScrollLock as i, useOverlayEscape as a } from "../../hooks/useOverlayStack.js";
import { PortalContainerContext as o, usePortalContainerRef as s } from "../../hooks/usePortalContainer.js";
import { useControlSize as c } from "../../providers/ControlSizeContext.js";
import { Button as l } from "./Button.js";
import { panelResizeKey as u } from "../../lib/panelResize.js";
import { useCallback as d, useEffect as f, useId as p, useMemo as m, useRef as h, useState as g } from "react";
import { jsx as _, jsxs as v } from "react/jsx-runtime";
import { X as y } from "lucide-react";
import { createPortal as b } from "react-dom";
//#region src/components/ui/SideSheet.tsx
function x({ open: u, onClose: d, title: f, children: g, footer: x, side: S = "right", widthClassName: C = "w-[360px]", resizable: w = !1, fullWidthOnNarrow: T = !1, "aria-label": D, className: O, contentClassName: k, ref: A, style: j, id: M, ...N }) {
	let P = p(), F = c(), I = h(null), [L, R] = s(I), z = m(() => t(A, R), [A, R]);
	n(I, u);
	let B = a(u, () => d());
	return i(u), u ? b(/* @__PURE__ */ _(r.Provider, {
		value: B,
		children: /* @__PURE__ */ _(o.Provider, {
			value: L,
			children: /* @__PURE__ */ v("div", {
				className: "fixed inset-0 z-50",
				children: [/* @__PURE__ */ _("div", {
					className: "bg-bg-overlay animate-fade-in absolute inset-0",
					onClick: d
				}), /* @__PURE__ */ v("div", {
					...N,
					ref: z,
					id: M ?? (w ? P : void 0),
					className: e("ui-glass bg-bg-secondary border-border absolute inset-y-0 flex flex-col shadow-lg", C, T && "ui-sheet-full-narrow", S === "right" ? "animate-slide-in-right right-0 border-l" : "animate-slide-in-left left-0 border-r", O),
					style: {
						maxWidth: "calc(100vw - 2rem)",
						...j
					},
					role: "dialog",
					"aria-modal": "true",
					"aria-label": D ?? (typeof f == "string" ? f : "Panel"),
					children: [
						/* @__PURE__ */ v("div", {
							"data-control-size": F,
							className: "ui-bar border-border flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2.5",
							children: [f && /* @__PURE__ */ _("h3", {
								className: "text-text-primary truncate text-sm font-medium",
								children: f
							}), /* @__PURE__ */ _(l, {
								type: "button",
								variant: "icon",
								size: "sm",
								onClick: d,
								className: "ml-auto shrink-0",
								"aria-label": "Close",
								children: /* @__PURE__ */ _(y, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ _("div", {
							className: e("ui-surface-body flex-1 overflow-y-auto p-3", k),
							children: g
						}),
						x && /* @__PURE__ */ _("div", {
							"data-control-size": F,
							className: "ui-bar border-border bg-bg-primary/50 flex shrink-0 items-center gap-2 border-t px-3 py-2.5",
							children: x
						}),
						w && L && /* @__PURE__ */ _(E, {
							sheet: L,
							side: S,
							fullWidthOnNarrow: T
						})
					]
				})]
			})
		})
	}), document.body) : null;
}
function S(e, t) {
	e.style.width = t === null ? "" : `${t}px`;
}
function C(e) {
	let t = e.ownerDocument.body, n = t.style.userSelect, r = t.style.cursor;
	return t.style.userSelect = "none", t.style.cursor = "col-resize", () => {
		t.style.userSelect = n, t.style.cursor = r;
	};
}
function w(e) {
	let t = e.style.width;
	S(e, null);
	let n = e.getBoundingClientRect().width;
	return e.style.width = t, n;
}
function T(e) {
	let t = e.ownerDocument.defaultView, n = parseFloat(t.getComputedStyle(e.ownerDocument.documentElement).fontSize);
	return Math.max(0, t.innerWidth - 2 * n);
}
function E({ sheet: t, side: n, fullWidthOnNarrow: r }) {
	let i = t.ownerDocument.defaultView, [a, o] = g(() => ({
		width: t.getBoundingClientRect().width,
		min: t.getBoundingClientRect().width,
		max: T(t),
		desktop: i.innerWidth >= 640
	})), s = h(null), c = h(null), l = h(null);
	function p() {
		c.current = null, l.current?.(), l.current = null;
	}
	let m = d((e) => {
		if (r && i.innerWidth < 640) {
			o((e) => e.desktop ? {
				...e,
				desktop: !1
			} : e);
			return;
		}
		let n = T(t), a = Math.min(w(t), n), c = i.innerWidth >= 640;
		s.current = c && e !== null ? Math.min(n, Math.max(a, e)) : null, s.current !== null && s.current <= a && (s.current = null), S(t, s.current), o({
			width: t.getBoundingClientRect().width,
			min: a,
			max: n,
			desktop: c
		});
	}, [
		r,
		t,
		i
	]);
	return f(() => {
		let e = () => {
			p(), m(s.current);
		}, n = new ResizeObserver(() => m(s.current));
		return n.observe(t), i.addEventListener("resize", e), () => {
			n.disconnect(), i.removeEventListener("resize", e), p(), S(t, null);
		};
	}, [
		m,
		t,
		i
	]), a.desktop ? /* @__PURE__ */ _("div", {
		role: "separator",
		tabIndex: 0,
		"aria-orientation": "vertical",
		"aria-label": "Resize panel",
		"aria-controls": t.id,
		"aria-valuenow": Math.round(a.width),
		"aria-valuemin": Math.round(a.min),
		"aria-valuemax": Math.round(a.max),
		className: e("hover:bg-accent/30 active:bg-accent/50 focus-visible:outline-accent absolute inset-y-0 z-10 w-1 cursor-col-resize select-none focus-visible:outline-2 focus-visible:outline-offset-0", n === "right" ? "left-0" : "right-0"),
		style: { touchAction: "none" },
		onPointerDown: (e) => {
			if (!e.isPrimary || e.button !== 0 || c.current) return;
			e.preventDefault(), e.currentTarget.focus(), e.currentTarget.setPointerCapture(e.pointerId);
			let n = w(t);
			c.current = {
				pointerId: e.pointerId,
				x: e.clientX,
				width: s.current ?? n
			}, l.current = C(t);
		},
		onPointerMove: (e) => {
			let t = c.current;
			!t || t.pointerId !== e.pointerId || m(t.width + (e.clientX - t.x) * (n === "right" ? -1 : 1));
		},
		onPointerUp: (e) => {
			c.current?.pointerId === e.pointerId && (p(), e.currentTarget.releasePointerCapture(e.pointerId));
		},
		onPointerCancel: (e) => {
			c.current?.pointerId === e.pointerId && p();
		},
		onLostPointerCapture: p,
		onDoubleClick: () => m(null),
		onKeyDown: (e) => {
			let r = u(e.key, s.current ?? w(t), 16, n);
			r !== void 0 && (e.preventDefault(), m(r));
		}
	}) : null;
}
//#endregion
export { x as SideSheet };
