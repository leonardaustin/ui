import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { useControlSize as i } from "../../providers/ControlSizeContext.js";
import { OverlayBodyContext as a, SurfaceContext as o } from "../../providers/SurfaceContext.js";
import { OverlayContext as s, useBodyScrollLock as c, useOverlayEscape as l } from "../../hooks/useOverlayStack.js";
import { canTakeFocus as u, useOverlayFocusTrap as d } from "../../hooks/useFocusTrap.js";
import { DialogBodyContext as f } from "./ActionGroup.js";
import { mergeRefs as p } from "../../lib/mergeRefs.js";
import { PortalContainerContext as m, usePortalContainer as h, usePortalContainerRef as g } from "../../hooks/usePortalContainer.js";
import { placeAgainstAnchor as _ } from "../../lib/anchorPlacement.js";
import { ButtonBase as v } from "./Button.js";
import { ToolbarContext as y } from "../../providers/ToolbarContext.js";
import { InlineFormContext as b } from "./InlineFormContext.js";
import { HeadingLevelContext as x, useHeadingLevel as S } from "../../providers/HeadingLevelContext.js";
import { FormActionsBase as C } from "./FormActions.js";
import { clampDragOffset as w, dragMarginFromSpacing as T, dragTranslate as E, nudgeDelta as D } from "../../lib/dialogDrag.js";
import { clampDialogSize as O, resizeDelta as k, resizeLimits as A } from "../../lib/dialogResize.js";
import { useId as j, useLayoutEffect as M, useMemo as N, useRef as P } from "react";
import { jsx as F, jsxs as I } from "react/jsx-runtime";
import { GripVertical as L, HandleBottomRight as R, X as z } from "lucide-react";
import { createPortal as ee } from "react-dom";
//#region src/components/ui/Dialog.tsx
var te = {
	sm: "max-w-[400px]",
	md: "max-w-[576px]",
	lg: "max-w-[768px]",
	xl: "max-w-[1024px]"
}, ne = "(min-width: 48rem)", re = "a[href], button, input, select, textarea, label, summary, [contenteditable]:not([contenteditable=\"false\"]), [role=\"button\"], [role=\"link\"], [tabindex]:not([tabindex=\"-1\"])", ie = "input:not([type=\"hidden\"]), textarea, select, [role=\"combobox\"], [aria-haspopup=\"listbox\"], [role=\"switch\"], [role=\"radio\"]", B = {
	x: 0,
	y: 0
};
function V(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top,
		right: t.left + e.clientWidth,
		bottom: t.top + e.clientHeight
	};
}
var ae = {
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
	return e.ownerDocument.defaultView?.matchMedia(ne).matches ?? !1;
}
function oe(e) {
	let t = e.ownerDocument.defaultView;
	return t ? T(t.getComputedStyle(e).getPropertyValue("--spacing"), parseFloat(t.getComputedStyle(e.ownerDocument.documentElement).fontSize)) : 8;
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
function se({ open: e, draggable: t, resizable: n, remember: r, placement: i, anchorRef: a }, o, s, c) {
	let l = P(B), u = P(B), d = P(8), f = P(null), p = P(null), m = P(null), h = P(!1), g = P(null), v = e && t, y = e && n, b = r && (t || n);
	M(() => {
		let t = o.current, r = v ? s.current : null, x = c.current, S = t?.parentElement, C = t?.ownerDocument.defaultView, T = i !== "center";
		if (b || (m.current = null), (!e && !b || !n) && (g.current = null), !e || !t || !S || !C || !r && !T && !y) return;
		let D = T ? W(t.ownerDocument.activeElement, t) : null, k = () => T ? W(a?.current, t) ?? W(D, t) : null, j = () => H(u.current, l.current), M = () => {
			t.style.translate = E(j());
		}, N = () => {
			let e = U(t, S);
			if (h.current && m.current) {
				u.current = {
					x: m.current.left - e.left,
					y: m.current.top - e.top
				}, l.current = B, t.dataset.placement = "remembered", t.style.transformOrigin = "";
				return;
			}
			let n = G(t) ? k() : null, r = T && n ? _(i, n.getBoundingClientRect(), {
				size: {
					width: e.width,
					height: e.height
				},
				bounds: V(S),
				margin: d.current,
				gap: d.current
			}) : null;
			u.current = r ? {
				x: r.left - e.left,
				y: r.top - e.top
			} : B, t.dataset.placement = r?.side ?? "center", t.style.transformOrigin = r ? ae[r.side] : "";
		}, P = () => {
			let e = l.current;
			if (!r && !h.current || !h.current && e.x === 0 && e.y === 0) return;
			let n = j(), i = w(n, n, t.getBoundingClientRect(), (r ?? s.current ?? t).getBoundingClientRect(), V(S), d.current);
			if (l.current = {
				x: i.x - u.current.x,
				y: i.y - u.current.y
			}, M(), h.current) {
				let e = U(t, S);
				m.current = {
					left: e.left + i.x,
					top: e.top + i.y
				};
			}
		}, F = () => {
			d.current = oe(t), G(t) || (f.current = null, p.current = null, l.current = B, h.current = !1, m.current = null, g.current && K(t, x, null), g.current = null);
			let e = g.current;
			if (e && !p.current) {
				let n = V(S), r = d.current, i = h.current && m.current ? m.current : {
					left: n.left + r,
					top: n.top + r
				}, a = O(e, A(i, e, q(t, x), n, r)), o = Math.max(n.left + r, Math.min(i.left, n.right - r - a.width)), s = Math.max(n.top + r, Math.min(i.top, n.bottom - r - a.height));
				(a.width !== e.width || a.height !== e.height) && (g.current = a, K(t, x, a)), h.current && (o !== i.left || s !== i.top) && (m.current = {
					left: o,
					top: s
				});
			}
			f.current || N(), M(), P();
		}, I = 0, L = () => {
			I ||= C.requestAnimationFrame(() => {
				I = 0, F();
			});
		}, R = (e) => {
			e.target === t && P();
		}, z = "ResizeObserver" in C ? new C.ResizeObserver(L) : null;
		return h.current = b && m.current !== null, y && g.current && K(t, x, g.current), F(), C.addEventListener("resize", L), C.addEventListener("scroll", L, {
			capture: !0,
			passive: !0
		}), t.addEventListener("animationend", R), z?.observe(t), () => {
			C.cancelAnimationFrame(I), C.removeEventListener("resize", L), C.removeEventListener("scroll", L, { capture: !0 }), t.removeEventListener("animationend", R), z?.disconnect(), f.current = null, p.current = null, u.current = B, l.current = B, h.current = !1, t.style.translate = "", t.style.transformOrigin = "", y && (t.style.userSelect = "", K(t, x, null)), delete t.dataset.placement;
		};
	}, [
		e,
		v,
		y,
		n,
		b,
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
		}, u.current = n, l.current = B, h.current = !0, e.dataset.placement = "remembered", e.style.transformOrigin = "";
	}, S = (e) => s.current ?? e, C = (e) => {
		let t = o.current, n = e.currentTarget, r = t?.parentElement;
		if (!t || !r || e.button !== 0 || !e.isPrimary || p.current) return;
		let i = e.target.closest(re);
		i && i !== n && n.contains(i) || !G(t) || (e.preventDefault(), n.setPointerCapture(e.pointerId), n.style.cursor = "grabbing", f.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			origin: H(u.current, l.current),
			dialog: t.getBoundingClientRect(),
			handle: S(n).getBoundingClientRect(),
			bounds: V(r),
			margin: d.current,
			moved: !1
		});
	}, T = (e) => {
		let t = f.current, n = o.current;
		if (!t || t.pointerId !== e.pointerId || !n) return;
		let r = w({
			x: t.origin.x + e.clientX - t.startX,
			y: t.origin.y + e.clientY - t.startY
		}, t.origin, t.dialog, t.handle, t.bounds, t.margin);
		t.moved ||= r.x !== t.origin.x || r.y !== t.origin.y, l.current = {
			x: r.x - u.current.x,
			y: r.y - u.current.y
		}, n.style.translate = E(r);
	}, j = (e) => {
		let t = f.current, n = e.currentTarget;
		if ((!t || t.pointerId === e.pointerId) && n.style.cursor === "grabbing" && (n.style.cursor = ""), t?.pointerId !== e.pointerId) return;
		f.current = null;
		let r = o.current, i = r?.parentElement;
		!(b || h.current) || !t.moved || !r || !i || x(r, i);
	}, N = (e) => {
		let t = D(e.key, e.shiftKey), n = o.current, r = n?.parentElement;
		if (!t || e.altKey || e.ctrlKey || e.metaKey || !n || !r || f.current || p.current || !G(n)) return;
		e.preventDefault();
		let i = H(u.current, l.current), a = w({
			x: i.x + t.x,
			y: i.y + t.y
		}, i, n.getBoundingClientRect(), S(e.currentTarget).getBoundingClientRect(), V(r), d.current);
		a.x === i.x && a.y === i.y || (l.current = {
			x: a.x - u.current.x,
			y: a.y - u.current.y
		}, n.style.translate = E(a), (b || h.current) && x(n, r));
	}, F = (e, t, n) => {
		(!h.current || !m.current) && x(e, t);
		let r = m.current;
		if (!r) return;
		g.current = n, K(e, c.current, n);
		let i = U(e, t);
		u.current = {
			x: r.left - i.left,
			y: r.top - i.top
		}, l.current = B, e.style.translate = E(u.current);
	}, I = (e, t) => {
		let n = U(e, t), r = H(u.current, l.current), i = {
			width: n.width,
			height: n.height
		};
		return {
			current: i,
			limits: A({
				left: n.left + r.x,
				top: n.top + r.y
			}, i, q(e, c.current), V(t), d.current)
		};
	}, L = (e) => {
		let t = o.current, n = t?.parentElement;
		if (!t || !n || e.button !== 0 || !e.isPrimary || f.current || !G(t)) return;
		e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), t.style.userSelect = "none";
		let { current: r, limits: i } = I(t, n);
		p.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			start: r,
			limits: i,
			moved: !1
		};
	}, R = (e) => {
		let t = p.current, n = o.current, r = n?.parentElement;
		if (!t || t.pointerId !== e.pointerId || !n || !r) return;
		let i = O({
			width: t.start.width + e.clientX - t.startX,
			height: t.start.height + e.clientY - t.startY
		}, t.limits), a = t.moved ? g.current : t.start;
		i.width === a?.width && i.height === a.height || (t.moved = !0, F(n, r, i));
	}, z = (e) => {
		let t = p.current;
		if (t && t.pointerId !== e.pointerId) return;
		p.current = null;
		let n = o.current;
		n && (n.style.userSelect = "");
	};
	return {
		drag: v ? {
			pointer: {
				onPointerDown: C,
				onPointerMove: T,
				onPointerUp: j,
				onPointerCancel: j,
				onLostPointerCapture: j
			},
			onKeyDown: N
		} : void 0,
		resize: y ? {
			pointer: {
				onPointerDown: L,
				onPointerMove: R,
				onPointerUp: z,
				onPointerCancel: z,
				onLostPointerCapture: z
			},
			onKeyDown: (e) => {
				let t = k(e.key, e.shiftKey), n = o.current, r = n?.parentElement;
				if (!t || e.altKey || e.ctrlKey || e.metaKey || !n || !r || f.current || p.current || !G(n)) return;
				e.preventDefault();
				let { current: i, limits: a } = I(n, r), s = O({
					width: i.width + t.width,
					height: i.height + t.height
				}, a);
				s.width === i.width && s.height === i.height || F(n, r, s);
			}
		} : void 0
	};
}
function ce(e) {
	return r("Dialog", e.className), n(!!e.actions, "Dialog:actions", "[ui/Dialog] Supply actions (D1). See RULEBOOK.md#d1."), /* @__PURE__ */ F(J, {
		...e,
		approval: void 0
	});
}
function J({ open: r, onOpenChange: _, actions: w, title: T, icon: E, children: D, approval: O, size: k = "sm", draggable: A = !1, resizable: ne = !1, rememberPosition: re = !1, placement: B = "center", anchorRef: V, role: ae = "dialog", description: H, "aria-label": U, "aria-describedby": W, initialFocusRef: G, returnFocusRef: oe, loading: K = !1, closeOnEscape: q = !0, closeOnOverlayClick: ce = !0, hideCloseButton: J = !1, ref: le, ...ue }) {
	n(typeof _ == "function", "Dialog:onOpenChange", "[ui/Dialog] Supply onOpenChange (D1). See RULEBOOK.md#d1."), n(!!(U?.trim() || typeof T == "string" && T.trim()), "Dialog:name", "[ui/Dialog] Supply a title or aria-label (D7). See RULEBOOK.md#d7."), T && t("Dialog", "icon", E, "D13");
	let Y = () => _(!1), de = Math.max(2, Math.min(6, S() + 1)), fe = P(null), X = w ? /* @__PURE__ */ F(C, {
		confirmation: !0,
		ref: fe,
		actions: w,
		onCancel: Y,
		loading: K
	}) : O, pe = i(), Z = P(null), me = h(), [he, ge] = g(Z), _e = N(() => p(le, ge), [le, ge]), ve = P(null), ye = P(null), be = j(), xe = j(), Se = P(null), Ce = !!w?.cancel && w.confirm?.tone === "danger";
	M(() => {
		if (!r) return;
		let e = fe.current?.lastElementChild?.previousElementSibling, t = ye.current?.querySelectorAll(ie) ?? [];
		Se.current = Ce && e?.matches("a[href], details > summary:first-of-type, button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex=\"-1\"])") && !Array.from(t).some(u) ? e : null;
	}, [r, Ce]);
	let we = l(r, (e) => {
		!q || K || (e.preventDefault(), Y());
	}, Z);
	d(we, Z, r, {
		initialFocusRef: G ?? Se,
		returnFocusRef: oe
	});
	let { drag: Q, resize: Te } = se({
		open: r,
		draggable: A,
		resizable: ne,
		remember: re,
		placement: B,
		anchorRef: V
	}, Z, ve, ye);
	if (c(r, Z), !r) return null;
	let $ = Q && /* @__PURE__ */ F("button", {
		type: "button",
		"aria-label": "Move dialog",
		title: "Move dialog: drag, or use the arrow keys (Shift for larger steps)",
		"data-dialog-grip": "",
		className: "text-text-tertiary hover:text-text-secondary hover:bg-bg-hover focus-visible:outline-accent order-first hidden h-5 w-5 shrink-0 cursor-grab items-center justify-center rounded-md transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-2 md:flex md:touch-none md:select-none",
		...Q.pointer,
		onKeyDown: Q.onKeyDown,
		children: /* @__PURE__ */ F(L, {
			className: "h-3.5 w-3.5",
			"aria-hidden": "true"
		})
	}), Ee = Te && /* @__PURE__ */ F("button", {
		type: "button",
		"aria-label": "Resize dialog",
		title: "Resize dialog: drag, or use the arrow keys (Shift for larger steps)",
		"data-dialog-resize": "",
		className: "text-text-tertiary hover:text-text-primary focus-visible:outline-accent absolute right-0.5 bottom-0.5 hidden h-4 w-4 cursor-nwse-resize items-center justify-center rounded-md transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-0 md:flex md:touch-none md:select-none",
		...Te.pointer,
		onKeyDown: Te.onKeyDown,
		children: /* @__PURE__ */ F(R, {
			className: "h-4 w-4",
			"aria-hidden": "true"
		})
	});
	return /* @__PURE__ */ F(f, {
		value: !1,
		children: ee(/* @__PURE__ */ F(s.Provider, {
			value: we,
			children: /* @__PURE__ */ F(m.Provider, {
				value: he,
				children: /* @__PURE__ */ I("div", {
					className: "fixed inset-0 z-50 mt-[var(--titlebar-height,0px)] flex items-start justify-center overflow-y-auto pt-4 md:pt-[5vh]",
					children: [/* @__PURE__ */ F("div", {
						className: "bg-bg-overlay fixed inset-0",
						onClick: () => {
							ce && !K && Y();
						},
						"aria-hidden": "true"
					}), /* @__PURE__ */ I("div", {
						...ue,
						ref: _e,
						className: e(`relative z-50 mx-1 mb-8 flex w-full ${te[k]} flex-col`, "ui-glass bg-bg-secondary border-border rounded-lg border", "animate-scale-in shadow-lg"),
						role: ae,
						tabIndex: -1,
						"aria-busy": K || void 0,
						"aria-modal": "true",
						"aria-labelledby": T ? be : ue["aria-labelledby"],
						"aria-label": U,
						"aria-describedby": [H ? xe : void 0, W].filter(Boolean).join(" ") || void 0,
						children: [
							(T || !J || A) && /* @__PURE__ */ I("div", {
								ref: ve,
								"data-control-size": pe,
								className: e("ui-bar border-border flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2.5", A && "md:cursor-move md:touch-none md:select-none"),
								...Q?.pointer,
								children: [T && /* @__PURE__ */ I("h3", {
									id: be,
									"aria-level": de,
									className: "text-text-primary flex min-w-0 items-center gap-2 text-sm font-medium",
									children: [E && /* @__PURE__ */ F(E, {
										"aria-hidden": "true",
										className: "h-4 w-4 shrink-0"
									}), T]
								}), !J && /* @__PURE__ */ F(v, {
									type: "button",
									variant: "icon",
									size: "sm",
									"aria-disabled": K || void 0,
									onClick: () => {
										K || Y();
									},
									className: "ml-auto shrink-0",
									"aria-label": "Close",
									children: /* @__PURE__ */ F(z, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ I("div", {
								ref: ye,
								className: "ui-surface-body p-3",
								children: [H && /* @__PURE__ */ F("div", {
									id: xe,
									className: "text-text-secondary mb-3 text-xs",
									children: H
								}), /* @__PURE__ */ F(o, {
									value: "dialog",
									children: /* @__PURE__ */ F(x, {
										value: de,
										children: /* @__PURE__ */ F(f, {
											value: !0,
											children: /* @__PURE__ */ F(a, {
												value: !0,
												children: /* @__PURE__ */ F(y, {
													value: !1,
													children: /* @__PURE__ */ F(b, {
														value: !1,
														children: D
													})
												})
											})
										})
									})
								})]
							}),
							X && /* @__PURE__ */ I("div", {
								"data-control-size": pe,
								className: e("ui-bar border-border bg-bg-primary/50 flex shrink-0 rounded-b-lg border-t px-3 py-2.5", Ee && "md:pr-6", $ ? "items-center gap-2" : "flex-col justify-center"),
								children: [$ ? /* @__PURE__ */ F("div", {
									className: "flex min-w-0 flex-1 flex-col justify-center",
									children: X
								}) : X, $]
							}),
							$ && !X && /* @__PURE__ */ F("div", {
								className: "hidden px-3 pb-2 md:flex",
								children: $
							}),
							Ee && !X && !$ && /* @__PURE__ */ F("div", {
								"data-dialog-resize-spacer": "",
								className: "hidden h-5 md:block"
							}),
							Ee
						]
					})]
				})
			})
		}), (me ?? document.body).ownerDocument.body)
	});
}
//#endregion
export { ce as Dialog, J as DialogFrame };
