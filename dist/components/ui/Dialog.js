import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { useControlSize as i } from "../../providers/ControlSizeContext.js";
import { OverlayBodyContext as a, SurfaceContext as o } from "../../providers/SurfaceContext.js";
import { useFocusTrap as s } from "../../hooks/useFocusTrap.js";
import { DialogBodyContext as c } from "./ActionGroup.js";
import { OverlayContext as l, useBodyScrollLock as u, useOverlayEscape as d } from "../../hooks/useOverlayStack.js";
import { mergeRefs as f } from "../../lib/mergeRefs.js";
import { PortalContainerContext as p, usePortalContainer as m, usePortalContainerRef as h } from "../../hooks/usePortalContainer.js";
import { placeAgainstAnchor as ee } from "../../lib/anchorPlacement.js";
import { ButtonBase as g } from "./Button.js";
import { ToolbarContext as _ } from "../../providers/ToolbarContext.js";
import { HeadingLevelContext as v, useHeadingLevel as y } from "../../providers/HeadingLevelContext.js";
import { FormActionsBase as b } from "./FormActions.js";
import { clampDragOffset as x, dragMarginFromSpacing as S, dragTranslate as C, nudgeDelta as w } from "../../lib/dialogDrag.js";
import { clampDialogSize as T, resizeDelta as E, resizeLimits as D } from "../../lib/dialogResize.js";
import { useId as O, useLayoutEffect as te, useMemo as k, useRef as A } from "react";
import { jsx as j, jsxs as M } from "react/jsx-runtime";
import { GripVertical as N, HandleBottomRight as P, X as F } from "lucide-react";
import { createPortal as I } from "react-dom";
//#region src/components/ui/Dialog.tsx
var L = {
	sm: "max-w-[400px]",
	md: "max-w-[576px]",
	lg: "max-w-[768px]",
	xl: "max-w-[1024px]"
}, ne = "(min-width: 48rem)", re = "a[href], button, input, select, textarea, label, summary, [contenteditable]:not([contenteditable=\"false\"]), [role=\"button\"], [role=\"link\"], [tabindex]:not([tabindex=\"-1\"])", R = {
	x: 0,
	y: 0
};
function z(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top,
		right: t.left + e.clientWidth,
		bottom: t.top + e.clientHeight
	};
}
var B = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
function V(e, t) {
	return {
		x: e.x + t.x,
		y: e.y + t.y
	};
}
function H(e, t) {
	let n = t.getBoundingClientRect();
	return {
		left: n.left + e.offsetLeft - t.scrollLeft,
		top: n.top + e.offsetTop - t.scrollTop,
		width: e.offsetWidth,
		height: e.offsetHeight
	};
}
function U(e, t) {
	if (!(e instanceof HTMLElement) || !e.isConnected) return null;
	let n = e.ownerDocument;
	return e === n.body || e === n.documentElement || t.contains(e) ? null : e.getClientRects().length > 0 ? e : null;
}
function W(e) {
	return e.ownerDocument.defaultView?.matchMedia(ne).matches ?? !1;
}
function G(e) {
	let t = e.ownerDocument.defaultView;
	return t ? S(t.getComputedStyle(e).getPropertyValue("--spacing"), parseFloat(t.getComputedStyle(e.ownerDocument.documentElement).fontSize)) : 8;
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
function ie({ open: e, draggable: t, resizable: n, remember: r, placement: i, anchorRef: a }, o, s, c) {
	let l = A(R), u = A(R), d = A(8), f = A(null), p = A(null), m = A(null), h = A(!1), g = A(null), _ = e && t, v = e && n, y = r && (t || n);
	te(() => {
		let t = o.current, r = _ ? s.current : null, b = c.current, S = t?.parentElement, w = t?.ownerDocument.defaultView, E = i !== "center";
		if (y || (m.current = null), (!e && !y || !n) && (g.current = null), !e || !t || !S || !w || !r && !E && !v) return;
		let O = E ? U(t.ownerDocument.activeElement, t) : null, te = () => E ? U(a?.current, t) ?? U(O, t) : null, k = () => V(u.current, l.current), A = () => {
			t.style.translate = C(k());
		}, j = () => {
			let e = H(t, S);
			if (h.current && m.current) {
				u.current = {
					x: m.current.left - e.left,
					y: m.current.top - e.top
				}, l.current = R, t.dataset.placement = "remembered", t.style.transformOrigin = "";
				return;
			}
			let n = W(t) ? te() : null, r = E && n ? ee(i, n.getBoundingClientRect(), {
				size: {
					width: e.width,
					height: e.height
				},
				bounds: z(S),
				margin: d.current,
				gap: d.current
			}) : null;
			u.current = r ? {
				x: r.left - e.left,
				y: r.top - e.top
			} : R, t.dataset.placement = r?.side ?? "center", t.style.transformOrigin = r ? B[r.side] : "";
		}, M = () => {
			let e = l.current;
			if (!r && !h.current || !h.current && e.x === 0 && e.y === 0) return;
			let n = k(), i = x(n, n, t.getBoundingClientRect(), (r ?? s.current ?? t).getBoundingClientRect(), z(S), d.current);
			if (l.current = {
				x: i.x - u.current.x,
				y: i.y - u.current.y
			}, A(), h.current) {
				let e = H(t, S);
				m.current = {
					left: e.left + i.x,
					top: e.top + i.y
				};
			}
		}, N = () => {
			d.current = G(t), W(t) || (f.current = null, p.current = null, l.current = R, h.current = !1, m.current = null, g.current && K(t, b, null), g.current = null);
			let e = g.current;
			if (e && !p.current) {
				let n = z(S), r = d.current, i = h.current && m.current ? m.current : {
					left: n.left + r,
					top: n.top + r
				}, a = T(e, D(i, e, q(t, b), n, r)), o = Math.max(n.left + r, Math.min(i.left, n.right - r - a.width)), s = Math.max(n.top + r, Math.min(i.top, n.bottom - r - a.height));
				(a.width !== e.width || a.height !== e.height) && (g.current = a, K(t, b, a)), h.current && (o !== i.left || s !== i.top) && (m.current = {
					left: o,
					top: s
				});
			}
			f.current || j(), A(), M();
		}, P = 0, F = () => {
			P ||= w.requestAnimationFrame(() => {
				P = 0, N();
			});
		}, I = (e) => {
			e.target === t && M();
		}, L = "ResizeObserver" in w ? new w.ResizeObserver(F) : null;
		return h.current = y && m.current !== null, v && g.current && K(t, b, g.current), N(), w.addEventListener("resize", F), w.addEventListener("scroll", F, {
			capture: !0,
			passive: !0
		}), t.addEventListener("animationend", I), L?.observe(t), () => {
			w.cancelAnimationFrame(P), w.removeEventListener("resize", F), w.removeEventListener("scroll", F, { capture: !0 }), t.removeEventListener("animationend", I), L?.disconnect(), f.current = null, p.current = null, u.current = R, l.current = R, h.current = !1, t.style.translate = "", t.style.transformOrigin = "", v && (t.style.userSelect = "", K(t, b, null)), delete t.dataset.placement;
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
	let b = (e, t) => {
		let n = V(u.current, l.current), r = H(e, t);
		m.current = {
			left: r.left + n.x,
			top: r.top + n.y
		}, u.current = n, l.current = R, h.current = !0, e.dataset.placement = "remembered", e.style.transformOrigin = "";
	}, S = (e) => s.current ?? e, O = (e) => {
		let t = o.current, n = e.currentTarget, r = t?.parentElement;
		if (!t || !r || e.button !== 0 || !e.isPrimary || p.current) return;
		let i = e.target.closest(re);
		i && i !== n && n.contains(i) || !W(t) || (e.preventDefault(), n.setPointerCapture(e.pointerId), n.style.cursor = "grabbing", f.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			origin: V(u.current, l.current),
			dialog: t.getBoundingClientRect(),
			handle: S(n).getBoundingClientRect(),
			bounds: z(r),
			margin: d.current,
			moved: !1
		});
	}, k = (e) => {
		let t = f.current, n = o.current;
		if (!t || t.pointerId !== e.pointerId || !n) return;
		let r = x({
			x: t.origin.x + e.clientX - t.startX,
			y: t.origin.y + e.clientY - t.startY
		}, t.origin, t.dialog, t.handle, t.bounds, t.margin);
		t.moved ||= r.x !== t.origin.x || r.y !== t.origin.y, l.current = {
			x: r.x - u.current.x,
			y: r.y - u.current.y
		}, n.style.translate = C(r);
	}, j = (e) => {
		let t = f.current, n = e.currentTarget;
		if ((!t || t.pointerId === e.pointerId) && n.style.cursor === "grabbing" && (n.style.cursor = ""), t?.pointerId !== e.pointerId) return;
		f.current = null;
		let r = o.current, i = r?.parentElement;
		!(y || h.current) || !t.moved || !r || !i || b(r, i);
	}, M = (e) => {
		let t = w(e.key, e.shiftKey), n = o.current, r = n?.parentElement;
		if (!t || e.altKey || e.ctrlKey || e.metaKey || !n || !r || f.current || p.current || !W(n)) return;
		e.preventDefault();
		let i = V(u.current, l.current), a = x({
			x: i.x + t.x,
			y: i.y + t.y
		}, i, n.getBoundingClientRect(), S(e.currentTarget).getBoundingClientRect(), z(r), d.current);
		a.x === i.x && a.y === i.y || (l.current = {
			x: a.x - u.current.x,
			y: a.y - u.current.y
		}, n.style.translate = C(a), (y || h.current) && b(n, r));
	}, N = (e, t, n) => {
		(!h.current || !m.current) && b(e, t);
		let r = m.current;
		if (!r) return;
		g.current = n, K(e, c.current, n);
		let i = H(e, t);
		u.current = {
			x: r.left - i.left,
			y: r.top - i.top
		}, l.current = R, e.style.translate = C(u.current);
	}, P = (e, t) => {
		let n = H(e, t), r = V(u.current, l.current), i = {
			width: n.width,
			height: n.height
		};
		return {
			current: i,
			limits: D({
				left: n.left + r.x,
				top: n.top + r.y
			}, i, q(e, c.current), z(t), d.current)
		};
	}, F = (e) => {
		let t = o.current, n = t?.parentElement;
		if (!t || !n || e.button !== 0 || !e.isPrimary || f.current || !W(t)) return;
		e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), t.style.userSelect = "none";
		let { current: r, limits: i } = P(t, n);
		p.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			start: r,
			limits: i,
			moved: !1
		};
	}, I = (e) => {
		let t = p.current, n = o.current, r = n?.parentElement;
		if (!t || t.pointerId !== e.pointerId || !n || !r) return;
		let i = T({
			width: t.start.width + e.clientX - t.startX,
			height: t.start.height + e.clientY - t.startY
		}, t.limits), a = t.moved ? g.current : t.start;
		i.width === a?.width && i.height === a.height || (t.moved = !0, N(n, r, i));
	}, L = (e) => {
		let t = p.current;
		if (t && t.pointerId !== e.pointerId) return;
		p.current = null;
		let n = o.current;
		n && (n.style.userSelect = "");
	};
	return {
		drag: _ ? {
			pointer: {
				onPointerDown: O,
				onPointerMove: k,
				onPointerUp: j,
				onPointerCancel: j,
				onLostPointerCapture: j
			},
			onKeyDown: M
		} : void 0,
		resize: v ? {
			pointer: {
				onPointerDown: F,
				onPointerMove: I,
				onPointerUp: L,
				onPointerCancel: L,
				onLostPointerCapture: L
			},
			onKeyDown: (e) => {
				let t = E(e.key, e.shiftKey), n = o.current, r = n?.parentElement;
				if (!t || e.altKey || e.ctrlKey || e.metaKey || !n || !r || f.current || p.current || !W(n)) return;
				e.preventDefault();
				let { current: i, limits: a } = P(n, r), s = T({
					width: i.width + t.width,
					height: i.height + t.height
				}, a);
				s.width === i.width && s.height === i.height || N(n, r, s);
			}
		} : void 0
	};
}
function ae(e) {
	return r("Dialog", e.className), n(!!e.actions, "Dialog:actions", "[ui/Dialog] Supply actions (D1). See RULEBOOK.md#d1."), /* @__PURE__ */ j(J, {
		...e,
		approval: void 0
	});
}
function J({ open: r, onOpenChange: ee, actions: x, title: S, icon: C, children: w, approval: T, size: E = "sm", draggable: D = !1, resizable: te = !1, rememberPosition: ne = !1, placement: re = "center", anchorRef: R, role: z = "dialog", description: B, "aria-label": V, "aria-describedby": H, initialFocusRef: U, returnFocusRef: W, loading: G = !1, closeOnEscape: K = !0, closeOnOverlayClick: q = !0, hideCloseButton: ae = !1, ref: J, ...oe }) {
	n(typeof ee == "function", "Dialog:onOpenChange", "[ui/Dialog] Supply onOpenChange (D1). See RULEBOOK.md#d1."), n(!!(V?.trim() || typeof S == "string" && S.trim()), "Dialog:name", "[ui/Dialog] Supply a title or aria-label (D7). See RULEBOOK.md#d7."), S && t("Dialog", "icon", C, "D13");
	let Y = () => ee(!1), se = Math.max(2, Math.min(6, y() + 1)), X = x ? /* @__PURE__ */ j(b, {
		confirmation: !0,
		actions: x,
		onCancel: Y,
		loading: G
	}) : T, ce = i(), Z = A(null), le = m(), [ue, de] = h(Z), fe = k(() => f(J, de), [J, de]), pe = A(null), me = A(null), he = O(), ge = O();
	s(Z, r, {
		initialFocusRef: U,
		returnFocusRef: W
	});
	let { drag: Q, resize: _e } = ie({
		open: r,
		draggable: D,
		resizable: te,
		remember: ne,
		placement: re,
		anchorRef: R
	}, Z, pe, me), ve = d(r, (e) => {
		!K || G || (e.preventDefault(), Y());
	}, Z);
	if (u(r, Z), !r) return null;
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
	}), ye = _e && /* @__PURE__ */ j("button", {
		type: "button",
		"aria-label": "Resize dialog",
		title: "Resize dialog: drag, or use the arrow keys (Shift for larger steps)",
		"data-dialog-resize": "",
		className: "text-text-tertiary hover:text-text-primary focus-visible:outline-accent absolute right-0.5 bottom-0.5 hidden h-4 w-4 cursor-nwse-resize items-center justify-center rounded-md transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-0 md:flex md:touch-none md:select-none",
		..._e.pointer,
		onKeyDown: _e.onKeyDown,
		children: /* @__PURE__ */ j(P, {
			className: "h-4 w-4",
			"aria-hidden": "true"
		})
	});
	return /* @__PURE__ */ j(c, {
		value: !1,
		children: I(/* @__PURE__ */ j(l.Provider, {
			value: ve,
			children: /* @__PURE__ */ j(p.Provider, {
				value: ue,
				children: /* @__PURE__ */ M("div", {
					className: "fixed inset-0 z-50 flex items-start justify-center overflow-y-auto pt-4 md:pt-[5vh]",
					children: [/* @__PURE__ */ j("div", {
						className: "bg-bg-overlay fixed inset-0",
						onClick: () => {
							q && !G && Y();
						},
						"aria-hidden": "true"
					}), /* @__PURE__ */ M("div", {
						...oe,
						ref: fe,
						className: e(`relative z-50 mx-1 mb-8 flex w-full ${L[E]} flex-col`, "ui-glass bg-bg-secondary border-border rounded-lg border", "animate-scale-in shadow-lg"),
						role: z,
						tabIndex: -1,
						"aria-busy": G || void 0,
						"aria-modal": "true",
						"aria-labelledby": S ? he : oe["aria-labelledby"],
						"aria-label": V,
						"aria-describedby": [B ? ge : void 0, H].filter(Boolean).join(" ") || void 0,
						children: [
							(S || !ae || D) && /* @__PURE__ */ M("div", {
								ref: pe,
								"data-control-size": ce,
								className: e("ui-bar border-border flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2.5", D && "md:cursor-move md:touch-none md:select-none"),
								...Q?.pointer,
								children: [S && /* @__PURE__ */ M("h3", {
									id: he,
									"aria-level": se,
									className: "text-text-primary flex min-w-0 items-center gap-2 text-sm font-medium",
									children: [C && /* @__PURE__ */ j(C, {
										"aria-hidden": "true",
										className: "h-4 w-4 shrink-0"
									}), S]
								}), !ae && /* @__PURE__ */ j(g, {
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
								ref: me,
								className: "ui-surface-body p-3",
								children: [B && /* @__PURE__ */ j("div", {
									id: ge,
									className: "text-text-secondary mb-3 text-xs",
									children: B
								}), /* @__PURE__ */ j(o, {
									value: "dialog",
									children: /* @__PURE__ */ j(v, {
										value: se,
										children: /* @__PURE__ */ j(c, {
											value: !0,
											children: /* @__PURE__ */ j(a, {
												value: !0,
												children: /* @__PURE__ */ j(_, {
													value: !1,
													children: w
												})
											})
										})
									})
								})]
							}),
							X && /* @__PURE__ */ M("div", {
								"data-control-size": ce,
								className: e("ui-bar border-border bg-bg-primary/50 flex shrink-0 rounded-b-lg border-t px-3 py-2.5", ye && "md:pr-6", $ ? "items-center gap-2" : "flex-col justify-center"),
								children: [$ ? /* @__PURE__ */ j("div", {
									className: "flex min-w-0 flex-1 flex-col justify-center",
									children: X
								}) : X, $]
							}),
							$ && !X && /* @__PURE__ */ j("div", {
								className: "hidden px-3 pb-2 md:flex",
								children: $
							}),
							ye && !X && !$ && /* @__PURE__ */ j("div", {
								"data-dialog-resize-spacer": "",
								className: "hidden h-5 md:block"
							}),
							ye
						]
					})]
				})
			})
		}), (le ?? document.body).ownerDocument.body)
	});
}
//#endregion
export { ae as Dialog, J as DialogFrame };
