import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { OverlayBodyContext as r, SurfaceContext as i } from "../../providers/SurfaceContext.js";
import { DialogBodyContext as a } from "./ActionGroup.js";
import { useFocusTrap as o } from "../../hooks/useFocusTrap.js";
import { OverlayContext as s, useBodyScrollLock as c, useOverlayEscape as l } from "../../hooks/useOverlayStack.js";
import { mergeRefs as u } from "../../lib/mergeRefs.js";
import { PortalContainerContext as d, usePortalContainer as f, usePortalContainerRef as p } from "../../hooks/usePortalContainer.js";
import { placeAgainstAnchor as ee } from "../../lib/anchorPlacement.js";
import { useControlSize as m } from "../../providers/ControlSizeContext.js";
import { ButtonBase as h } from "./Button.js";
import { ToolbarContext as g } from "../../providers/ToolbarContext.js";
import { HeadingLevelContext as _, useHeadingLevel as v } from "../../providers/HeadingLevelContext.js";
import { FormActionsBase as y } from "./FormActions.js";
import { clampDragOffset as b, dragMarginFromSpacing as x, dragTranslate as S, nudgeDelta as C } from "../../lib/dialogDrag.js";
import { clampDialogSize as w, resizeDelta as T, resizeLimits as E } from "../../lib/dialogResize.js";
import { useId as D, useLayoutEffect as O, useMemo as k, useRef as A } from "react";
import { jsx as j, jsxs as M } from "react/jsx-runtime";
import { GripVertical as N, HandleBottomRight as P, X as F } from "lucide-react";
import { createPortal as I } from "react-dom";
//#region src/components/ui/Dialog.tsx
var L = {
	sm: "max-w-[400px]",
	md: "max-w-[576px]",
	lg: "max-w-[768px]",
	xl: "max-w-[1024px]"
}, R = "(min-width: 48rem)", te = "a[href], button, input, select, textarea, label, summary, [contenteditable]:not([contenteditable=\"false\"]), [role=\"button\"], [role=\"link\"], [tabindex]:not([tabindex=\"-1\"])", z = {
	x: 0,
	y: 0
};
function B(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top,
		right: t.left + e.clientWidth,
		bottom: t.top + e.clientHeight
	};
}
var V = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
function H(e, t) {
	return {
		x: e.x + t.x,
		y: e.y + t.y
	};
}
function U(e, t) {
	let n = t.getBoundingClientRect();
	return {
		left: n.left + e.offsetLeft - t.scrollLeft,
		top: n.top + e.offsetTop - t.scrollTop,
		width: e.offsetWidth,
		height: e.offsetHeight
	};
}
function W(e, t) {
	if (!(e instanceof HTMLElement) || !e.isConnected) return null;
	let n = e.ownerDocument;
	return e === n.body || e === n.documentElement || t.contains(e) ? null : e.getClientRects().length > 0 ? e : null;
}
function G(e) {
	return e.ownerDocument.defaultView?.matchMedia(R).matches ?? !1;
}
function ne(e) {
	let t = e.ownerDocument.defaultView;
	return t ? x(t.getComputedStyle(e).getPropertyValue("--spacing"), parseFloat(t.getComputedStyle(e.ownerDocument.documentElement).fontSize)) : 8;
}
function K(e, t, n) {
	e.style.width = n ? `${n.width}px` : "", e.style.height = n ? `${n.height}px` : "", e.style.maxWidth = n ? "none" : "", t && (t.style.flex = n ? "1 1 0%" : "", t.style.minHeight = n ? "0" : "", t.style.overflowY = n ? "auto" : "");
}
function q(e, t) {
	return {
		width: 280,
		height: e.offsetHeight - (t?.offsetHeight ?? 0) + 48
	};
}
function re({ open: e, draggable: t, resizable: n, remember: r, placement: i, anchorRef: a }, o, s, c) {
	let l = A(z), u = A(z), d = A(8), f = A(null), p = A(null), m = A(null), h = A(!1), g = A(null), _ = e && t, v = e && n, y = r && (t || n);
	O(() => {
		let t = o.current, r = _ ? s.current : null, x = c.current, C = t?.parentElement, T = t?.ownerDocument.defaultView, D = i !== "center";
		if (y || (m.current = null), (!e && !y || !n) && (g.current = null), !e || !t || !C || !T || !r && !D && !v) return;
		let O = D ? W(t.ownerDocument.activeElement, t) : null, k = () => D ? W(a?.current, t) ?? W(O, t) : null, A = () => H(u.current, l.current), j = () => {
			t.style.translate = S(A());
		}, M = () => {
			let e = U(t, C);
			if (h.current && m.current) {
				u.current = {
					x: m.current.left - e.left,
					y: m.current.top - e.top
				}, l.current = z, t.dataset.placement = "remembered", t.style.transformOrigin = "";
				return;
			}
			let n = G(t) ? k() : null, r = D && n ? ee(i, n.getBoundingClientRect(), {
				size: {
					width: e.width,
					height: e.height
				},
				bounds: B(C),
				margin: d.current,
				gap: d.current
			}) : null;
			u.current = r ? {
				x: r.left - e.left,
				y: r.top - e.top
			} : z, t.dataset.placement = r?.side ?? "center", t.style.transformOrigin = r ? V[r.side] : "";
		}, N = () => {
			let e = l.current;
			if (!r && !h.current || !h.current && e.x === 0 && e.y === 0) return;
			let n = A(), i = b(n, n, t.getBoundingClientRect(), (r ?? s.current ?? t).getBoundingClientRect(), B(C), d.current);
			if (l.current = {
				x: i.x - u.current.x,
				y: i.y - u.current.y
			}, j(), h.current) {
				let e = U(t, C);
				m.current = {
					left: e.left + i.x,
					top: e.top + i.y
				};
			}
		}, P = () => {
			d.current = ne(t), G(t) || (f.current = null, p.current = null, l.current = z, h.current = !1, m.current = null, g.current && K(t, x, null), g.current = null);
			let e = g.current;
			if (e && !p.current) {
				let n = B(C), r = d.current, i = h.current && m.current ? m.current : {
					left: n.left + r,
					top: n.top + r
				}, a = w(e, E(i, e, q(t, x), n, r)), o = Math.max(n.left + r, Math.min(i.left, n.right - r - a.width)), s = Math.max(n.top + r, Math.min(i.top, n.bottom - r - a.height));
				(a.width !== e.width || a.height !== e.height) && (g.current = a, K(t, x, a)), h.current && (o !== i.left || s !== i.top) && (m.current = {
					left: o,
					top: s
				});
			}
			f.current || M(), j(), N();
		}, F = 0, I = () => {
			F ||= T.requestAnimationFrame(() => {
				F = 0, P();
			});
		}, L = (e) => {
			e.target === t && N();
		}, R = "ResizeObserver" in T ? new T.ResizeObserver(I) : null;
		return h.current = y && m.current !== null, v && g.current && K(t, x, g.current), P(), T.addEventListener("resize", I), T.addEventListener("scroll", I, {
			capture: !0,
			passive: !0
		}), t.addEventListener("animationend", L), R?.observe(t), () => {
			T.cancelAnimationFrame(F), T.removeEventListener("resize", I), T.removeEventListener("scroll", I, { capture: !0 }), t.removeEventListener("animationend", L), R?.disconnect(), f.current = null, p.current = null, u.current = z, l.current = z, h.current = !1, t.style.translate = "", t.style.transformOrigin = "", v && (t.style.userSelect = "", K(t, x, null)), delete t.dataset.placement;
		};
	}, [
		e,
		_,
		v,
		n,
		y,
		i,
		a,
		o,
		s,
		c
	]);
	let x = (e, t) => {
		let n = H(u.current, l.current), r = U(e, t);
		m.current = {
			left: r.left + n.x,
			top: r.top + n.y
		}, u.current = n, l.current = z, h.current = !0, e.dataset.placement = "remembered", e.style.transformOrigin = "";
	}, D = (e) => s.current ?? e, k = (e) => {
		let t = o.current, n = e.currentTarget, r = t?.parentElement;
		if (!t || !r || e.button !== 0 || !e.isPrimary || p.current) return;
		let i = e.target.closest(te);
		i && i !== n && n.contains(i) || !G(t) || (e.preventDefault(), n.setPointerCapture(e.pointerId), n.style.cursor = "grabbing", f.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			origin: H(u.current, l.current),
			dialog: t.getBoundingClientRect(),
			handle: D(n).getBoundingClientRect(),
			bounds: B(r),
			margin: d.current,
			moved: !1
		});
	}, j = (e) => {
		let t = f.current, n = o.current;
		if (!t || t.pointerId !== e.pointerId || !n) return;
		let r = b({
			x: t.origin.x + e.clientX - t.startX,
			y: t.origin.y + e.clientY - t.startY
		}, t.origin, t.dialog, t.handle, t.bounds, t.margin);
		t.moved ||= r.x !== t.origin.x || r.y !== t.origin.y, l.current = {
			x: r.x - u.current.x,
			y: r.y - u.current.y
		}, n.style.translate = S(r);
	}, M = (e) => {
		let t = f.current, n = e.currentTarget;
		if ((!t || t.pointerId === e.pointerId) && n.style.cursor === "grabbing" && (n.style.cursor = ""), t?.pointerId !== e.pointerId) return;
		f.current = null;
		let r = o.current, i = r?.parentElement;
		!(y || h.current) || !t.moved || !r || !i || x(r, i);
	}, N = (e) => {
		let t = C(e.key, e.shiftKey), n = o.current, r = n?.parentElement;
		if (!t || e.altKey || e.ctrlKey || e.metaKey || !n || !r || f.current || p.current || !G(n)) return;
		e.preventDefault();
		let i = H(u.current, l.current), a = b({
			x: i.x + t.x,
			y: i.y + t.y
		}, i, n.getBoundingClientRect(), D(e.currentTarget).getBoundingClientRect(), B(r), d.current);
		a.x === i.x && a.y === i.y || (l.current = {
			x: a.x - u.current.x,
			y: a.y - u.current.y
		}, n.style.translate = S(a), (y || h.current) && x(n, r));
	}, P = (e, t, n) => {
		(!h.current || !m.current) && x(e, t);
		let r = m.current;
		if (!r) return;
		g.current = n, K(e, c.current, n);
		let i = U(e, t);
		u.current = {
			x: r.left - i.left,
			y: r.top - i.top
		}, l.current = z, e.style.translate = S(u.current);
	}, F = (e, t) => {
		let n = U(e, t), r = H(u.current, l.current), i = {
			width: n.width,
			height: n.height
		};
		return {
			current: i,
			limits: E({
				left: n.left + r.x,
				top: n.top + r.y
			}, i, q(e, c.current), B(t), d.current)
		};
	}, I = (e) => {
		let t = o.current, n = t?.parentElement;
		if (!t || !n || e.button !== 0 || !e.isPrimary || f.current || !G(t)) return;
		e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), t.style.userSelect = "none";
		let { current: r, limits: i } = F(t, n);
		p.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			start: r,
			limits: i,
			moved: !1
		};
	}, L = (e) => {
		let t = p.current, n = o.current, r = n?.parentElement;
		if (!t || t.pointerId !== e.pointerId || !n || !r) return;
		let i = w({
			width: t.start.width + e.clientX - t.startX,
			height: t.start.height + e.clientY - t.startY
		}, t.limits), a = t.moved ? g.current : t.start;
		i.width === a?.width && i.height === a.height || (t.moved = !0, P(n, r, i));
	}, R = (e) => {
		let t = p.current;
		if (t && t.pointerId !== e.pointerId) return;
		p.current = null;
		let n = o.current;
		n && (n.style.userSelect = "");
	};
	return {
		drag: _ ? {
			pointer: {
				onPointerDown: k,
				onPointerMove: j,
				onPointerUp: M,
				onPointerCancel: M,
				onLostPointerCapture: M
			},
			onKeyDown: N
		} : void 0,
		resize: v ? {
			pointer: {
				onPointerDown: I,
				onPointerMove: L,
				onPointerUp: R,
				onPointerCancel: R,
				onLostPointerCapture: R
			},
			onKeyDown: (e) => {
				let t = T(e.key, e.shiftKey), n = o.current, r = n?.parentElement;
				if (!t || e.altKey || e.ctrlKey || e.metaKey || !n || !r || f.current || p.current || !G(n)) return;
				e.preventDefault();
				let { current: i, limits: a } = F(n, r), s = w({
					width: i.width + t.width,
					height: i.height + t.height
				}, a);
				s.width === i.width && s.height === i.height || P(n, r, s);
			}
		} : void 0
	};
}
function ie(e) {
	return n("Dialog", e.className), t(!!e.actions, "Dialog:actions", "[ui/Dialog] Supply actions (D1). See RULEBOOK.md#d1."), /* @__PURE__ */ j(J, {
		...e,
		approval: void 0
	});
}
function J({ open: n, onOpenChange: ee, actions: b, title: x, children: S, approval: C, size: w = "sm", draggable: T = !1, resizable: E = !1, rememberPosition: O = !1, placement: R = "center", anchorRef: te, role: z = "dialog", description: B, "aria-label": V, "aria-describedby": H, initialFocusRef: U, returnFocusRef: W, loading: G = !1, closeOnEscape: ne = !0, closeOnOverlayClick: K = !0, hideCloseButton: q = !1, ref: ie, ...J }) {
	t(typeof ee == "function", "Dialog:onOpenChange", "[ui/Dialog] Supply onOpenChange (D1). See RULEBOOK.md#d1."), t(!!(V?.trim() || typeof x == "string" && x.trim()), "Dialog:name", "[ui/Dialog] Supply a title or aria-label (D7). See RULEBOOK.md#d7.");
	let Y = () => ee(!1), ae = Math.max(2, Math.min(6, v() + 1)), X = b ? /* @__PURE__ */ j(y, {
		confirmation: !0,
		actions: b,
		onCancel: Y,
		loading: G
	}) : C, oe = m(), Z = A(null), se = f(), [ce, le] = p(Z), ue = k(() => u(ie, le), [ie, le]), de = A(null), fe = A(null), pe = D(), me = D();
	o(Z, n, {
		initialFocusRef: U,
		returnFocusRef: W
	});
	let { drag: Q, resize: he } = re({
		open: n,
		draggable: T,
		resizable: E,
		remember: O,
		placement: R,
		anchorRef: te
	}, Z, de, fe), ge = l(n, (e) => {
		!ne || G || (e.preventDefault(), Y());
	}, Z);
	if (c(n, Z), !n) return null;
	let $ = Q && /* @__PURE__ */ j("button", {
		type: "button",
		"aria-label": "Move dialog",
		title: "Move dialog: drag, or use the arrow keys (Shift for larger steps)",
		"data-dialog-grip": "",
		className: "text-text-tertiary hover:text-text-secondary hover:bg-bg-hover focus-visible:outline-accent order-first hidden h-5 w-5 shrink-0 cursor-grab items-center justify-center rounded-md transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-2 md:flex md:touch-none md:select-none",
		...Q.pointer,
		onKeyDown: Q.onKeyDown,
		children: /* @__PURE__ */ j(N, {
			className: "h-3.5 w-3.5",
			"aria-hidden": "true"
		})
	}), _e = he && /* @__PURE__ */ j("button", {
		type: "button",
		"aria-label": "Resize dialog",
		title: "Resize dialog: drag, or use the arrow keys (Shift for larger steps)",
		"data-dialog-resize": "",
		className: "text-text-tertiary hover:text-text-primary focus-visible:outline-accent absolute right-0.5 bottom-0.5 hidden h-4 w-4 cursor-nwse-resize items-center justify-center rounded-md transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-0 md:flex md:touch-none md:select-none",
		...he.pointer,
		onKeyDown: he.onKeyDown,
		children: /* @__PURE__ */ j(P, {
			className: "h-4 w-4",
			"aria-hidden": "true"
		})
	});
	return /* @__PURE__ */ j(a, {
		value: !1,
		children: I(/* @__PURE__ */ j(s.Provider, {
			value: ge,
			children: /* @__PURE__ */ j(d.Provider, {
				value: ce,
				children: /* @__PURE__ */ M("div", {
					className: "fixed inset-0 z-50 flex items-start justify-center overflow-y-auto pt-4 md:pt-[5vh]",
					children: [/* @__PURE__ */ j("div", {
						className: "bg-bg-overlay fixed inset-0",
						onClick: () => {
							K && !G && Y();
						},
						"aria-hidden": "true"
					}), /* @__PURE__ */ M("div", {
						...J,
						ref: ue,
						className: e(`relative z-50 mx-1 mb-8 flex w-full ${L[w]} flex-col`, "ui-glass bg-bg-secondary border-border rounded-lg border", "animate-scale-in shadow-lg"),
						role: z,
						tabIndex: -1,
						"aria-busy": G || void 0,
						"aria-modal": "true",
						"aria-labelledby": x ? pe : J["aria-labelledby"],
						"aria-label": V,
						"aria-describedby": [B ? me : void 0, H].filter(Boolean).join(" ") || void 0,
						children: [
							(x || !q || T) && /* @__PURE__ */ M("div", {
								ref: de,
								"data-control-size": oe,
								className: e("ui-bar border-border flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2.5", T && "md:cursor-move md:touch-none md:select-none"),
								...Q?.pointer,
								children: [x && /* @__PURE__ */ j("h3", {
									id: pe,
									"aria-level": ae,
									className: "text-text-primary min-w-0 text-sm font-medium",
									children: x
								}), !q && /* @__PURE__ */ j(h, {
									type: "button",
									variant: "icon",
									size: "sm",
									"aria-disabled": G || void 0,
									onClick: () => {
										G || Y();
									},
									className: "ml-auto shrink-0",
									"aria-label": "Close",
									children: /* @__PURE__ */ j(F, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ M("div", {
								ref: fe,
								className: "ui-surface-body p-3",
								children: [B && /* @__PURE__ */ j("div", {
									id: me,
									className: "text-text-secondary mb-3 text-xs",
									children: B
								}), /* @__PURE__ */ j(i, {
									value: "dialog",
									children: /* @__PURE__ */ j(_, {
										value: ae,
										children: /* @__PURE__ */ j(a, {
											value: !0,
											children: /* @__PURE__ */ j(r, {
												value: !0,
												children: /* @__PURE__ */ j(g, {
													value: !1,
													children: S
												})
											})
										})
									})
								})]
							}),
							X && /* @__PURE__ */ M("div", {
								"data-control-size": oe,
								className: e("ui-bar border-border bg-bg-primary/50 flex shrink-0 rounded-b-lg border-t px-3 py-2.5", _e && "md:pr-6", $ ? "items-center gap-2" : "flex-col justify-center"),
								children: [$ ? /* @__PURE__ */ j("div", {
									className: "flex min-w-0 flex-1 flex-col justify-center",
									children: X
								}) : X, $]
							}),
							$ && !X && /* @__PURE__ */ j("div", {
								className: "hidden px-3 pb-2 md:flex",
								children: $
							}),
							_e && !X && !$ && /* @__PURE__ */ j("div", {
								"data-dialog-resize-spacer": "",
								className: "hidden h-5 md:block"
							}),
							_e
						]
					})]
				})
			})
		}), (se ?? document.body).ownerDocument.body)
	});
}
//#endregion
export { ie as Dialog, J as DialogFrame };
