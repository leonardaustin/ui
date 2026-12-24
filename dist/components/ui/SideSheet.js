import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { useControlSize as i } from "../../providers/ControlSizeContext.js";
import { OverlayBodyContext as a, SurfaceContext as o } from "../../providers/SurfaceContext.js";
import { OverlayContext as s, useBodyScrollLock as c, useOverlayEscape as l } from "../../hooks/useOverlayStack.js";
import { useOverlayFocusTrap as u } from "../../hooks/useFocusTrap.js";
import { DialogBodyContext as d } from "./ActionGroup.js";
import { mergeRefs as f } from "../../lib/mergeRefs.js";
import { PortalContainerContext as p, usePortalContainer as m, usePortalContainerRef as h } from "../../hooks/usePortalContainer.js";
import { ResizeHandle as g } from "./ResizeHandle.js";
import { ButtonBase as _ } from "./Button.js";
import { ToolbarContext as v } from "../../providers/ToolbarContext.js";
import { FormActionsBase as y } from "./FormActions.js";
import { useCallback as b, useEffect as x, useId as S, useMemo as C, useRef as w, useState as T } from "react";
import { jsx as E, jsxs as D } from "react/jsx-runtime";
import { X as O } from "lucide-react";
import { createPortal as k } from "react-dom";
//#region src/components/ui/SideSheet.tsx
var A = {
	sm: 360,
	md: 576,
	lg: 768,
	xl: 1024
};
function j({ open: g, onOpenChange: b, actions: x, title: T, icon: j, children: M, side: N = "right", size: P = "sm", resizable: I = !1, showResizeHandle: L, fullWidthOnNarrow: R = !1, "aria-label": z, className: B, ref: V, id: H, ...U }) {
	r("SideSheet", B), n(typeof b == "function", "SideSheet:onOpenChange", "[ui/SideSheet] Supply onOpenChange (D1). See RULEBOOK.md#d1."), n(!!(z?.trim() || typeof T == "string" && T.trim()), "SideSheet:name", "[ui/SideSheet] Supply a title or aria-label (D7). See RULEBOOK.md#d7."), T && t("SideSheet", "icon", j, "D13");
	let W = () => b(!1), G = x?.confirm || x?.cancel || x?.secondary?.length ? /* @__PURE__ */ E(y, {
		actions: x,
		confirmation: !1,
		onCancel: W
	}) : null, K = S(), q = i(), J = w(null), Y = m(), [X, Z] = h(J), Q = C(() => f(V, Z), [V, Z]), $ = l(g, W, J);
	return u($, J, g), c(g, J), g ? /* @__PURE__ */ E(d, {
		value: !1,
		children: k(/* @__PURE__ */ E(s.Provider, {
			value: $,
			children: /* @__PURE__ */ E(p.Provider, {
				value: X,
				children: /* @__PURE__ */ D("div", {
					className: "fixed inset-0 z-50",
					children: [/* @__PURE__ */ E("div", {
						className: "bg-bg-overlay animate-fade-in absolute inset-0",
						onClick: W
					}), /* @__PURE__ */ D("div", {
						...U,
						ref: Q,
						"data-initial-width": A[P] + "px",
						id: H ?? (I ? K : void 0),
						className: e("ui-sheet ui-glass bg-bg-secondary border-border absolute inset-y-0 mt-[var(--titlebar-height,0px)] flex flex-col shadow-lg", R && "ui-sheet-full-narrow", N === "right" ? "animate-slide-in-right right-0 border-l" : "animate-slide-in-left left-0 border-r", B),
						style: {
							width: A[P],
							maxWidth: "calc(100vw - 2rem)"
						},
						role: "dialog",
						"data-detail-panel": "",
						"aria-modal": "true",
						"aria-label": z ?? (typeof T == "string" ? T : void 0),
						children: [
							/* @__PURE__ */ D("div", {
								"data-control-size": q,
								className: "ui-bar border-border flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2.5",
								children: [T && /* @__PURE__ */ D("h3", {
									className: "text-text-primary flex min-w-0 items-center gap-2 text-sm font-medium",
									children: [j && /* @__PURE__ */ E(j, {
										"aria-hidden": "true",
										className: "h-4 w-4 shrink-0"
									}), /* @__PURE__ */ E("span", {
										className: "truncate",
										children: T
									})]
								}), /* @__PURE__ */ E(_, {
									type: "button",
									variant: "icon",
									size: "sm",
									onClick: W,
									className: "ml-auto shrink-0",
									"aria-label": "Close",
									children: /* @__PURE__ */ E(O, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ E("div", {
								className: "ui-surface-body flex-1 overflow-y-auto p-3",
								children: /* @__PURE__ */ E(o, {
									value: "side-sheet",
									children: /* @__PURE__ */ E(a, {
										value: !0,
										children: /* @__PURE__ */ E(v, {
											value: !1,
											children: M
										})
									})
								})
							}),
							G && /* @__PURE__ */ E("div", {
								"data-control-size": q,
								className: "ui-bar border-border bg-bg-primary/50 flex shrink-0 items-center gap-2 border-t px-3 py-2.5",
								children: G
							}),
							I && X && /* @__PURE__ */ E(F, {
								sheet: X,
								showResizeHandle: L,
								side: N,
								fullWidthOnNarrow: R
							})
						]
					})]
				})
			})
		}), (Y ?? document.body).ownerDocument.body)
	}) : null;
}
function M(e, t) {
	e.style.width = t === null ? e.dataset.initialWidth ?? "" : `${t}px`;
}
function N(e) {
	let t = e.style.width;
	M(e, null);
	let n = e.getBoundingClientRect().width;
	return e.style.width = t, n;
}
function P(e) {
	let t = e.ownerDocument.defaultView, n = parseFloat(t.getComputedStyle(e.ownerDocument.documentElement).fontSize);
	return Math.max(0, t.innerWidth - 2 * n);
}
function F({ sheet: e, showResizeHandle: t, side: n, fullWidthOnNarrow: r }) {
	let i = e.ownerDocument.defaultView, [a, o] = T(() => ({
		width: e.getBoundingClientRect().width,
		min: e.getBoundingClientRect().width,
		max: P(e),
		desktop: i.innerWidth >= 640
	})), s = w(null), c = b((t) => {
		if (r && i.innerWidth < 640) {
			o((e) => e.desktop ? {
				...e,
				desktop: !1
			} : e);
			return;
		}
		let n = P(e), a = Math.min(N(e), n), c = i.innerWidth >= 640;
		s.current = c && t !== null ? Math.min(n, Math.max(a, t)) : null, s.current !== null && s.current <= a && (s.current = null), M(e, s.current), o({
			width: e.getBoundingClientRect().width,
			min: a,
			max: n,
			desktop: c
		});
	}, [
		r,
		e,
		i
	]);
	return x(() => {
		let t = () => c(s.current), n = new ResizeObserver(() => c(s.current));
		return n.observe(e), i.addEventListener("resize", t), () => {
			n.disconnect(), i.removeEventListener("resize", t), M(e, null);
		};
	}, [
		c,
		e,
		i
	]), a.desktop ? /* @__PURE__ */ E(g, {
		controls: e.id,
		showGrip: t,
		side: n,
		value: a.width,
		min: a.min,
		max: a.max,
		onResize: c
	}) : null;
}
//#endregion
export { j as SideSheet };
