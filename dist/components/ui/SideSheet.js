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
import { InlineFormContext as y } from "./InlineFormContext.js";
import { FormActionsBase as b } from "./FormActions.js";
import { useCallback as x, useEffect as S, useId as C, useMemo as w, useRef as T, useState as E } from "react";
import { jsx as D, jsxs as O } from "react/jsx-runtime";
import { X as k } from "lucide-react";
import { createPortal as A } from "react-dom";
//#region src/components/ui/SideSheet.tsx
var j = {
	sm: 360,
	md: 576,
	lg: 768,
	xl: 1024
};
function M({ open: g, onOpenChange: x, actions: S, title: E, icon: M, children: N, side: P = "right", size: F = "sm", resizable: L = !1, showResizeHandle: R, fullWidthOnNarrow: z = !1, "aria-label": B, className: V, ref: H, id: U, ...W }) {
	r("SideSheet", V), n(typeof x == "function", "SideSheet:onOpenChange", "[ui/SideSheet] Supply onOpenChange (D1). See RULEBOOK.md#d1."), n(!!(B?.trim() || typeof E == "string" && E.trim()), "SideSheet:name", "[ui/SideSheet] Supply a title or aria-label (D7). See RULEBOOK.md#d7."), E && t("SideSheet", "icon", M, "D13");
	let G = () => x(!1), K = S?.confirm || S?.cancel || S?.secondary?.length ? /* @__PURE__ */ D(b, {
		actions: S,
		confirmation: !1,
		onCancel: G
	}) : null, q = C(), J = i(), Y = T(null), X = m(), [Z, Q] = h(Y), ee = w(() => f(H, Q), [H, Q]), $ = l(g, G, Y);
	return u($, Y, g), c(g, Y), g ? /* @__PURE__ */ D(d, {
		value: !1,
		children: A(/* @__PURE__ */ D(s.Provider, {
			value: $,
			children: /* @__PURE__ */ D(p.Provider, {
				value: Z,
				children: /* @__PURE__ */ O("div", {
					className: "fixed inset-0 z-50",
					children: [/* @__PURE__ */ D("div", {
						className: "bg-bg-overlay animate-fade-in absolute inset-0",
						onClick: G
					}), /* @__PURE__ */ O("div", {
						...W,
						ref: ee,
						"data-initial-width": j[F] + "px",
						id: U ?? (L ? q : void 0),
						className: e("ui-sheet ui-glass bg-bg-secondary border-border absolute inset-y-0 mt-[var(--titlebar-height,0px)] flex flex-col shadow-lg", z && "ui-sheet-full-narrow", P === "right" ? "animate-slide-in-right right-0 border-l" : "animate-slide-in-left left-0 border-r", V),
						style: {
							width: j[F],
							maxWidth: "calc(100vw - 2rem)"
						},
						role: "dialog",
						"data-detail-panel": "",
						"aria-modal": "true",
						"aria-label": B ?? (typeof E == "string" ? E : void 0),
						children: [
							/* @__PURE__ */ O("div", {
								"data-control-size": J,
								className: "ui-bar border-border flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2.5",
								children: [E && /* @__PURE__ */ O("h3", {
									className: "text-text-primary flex min-w-0 items-center gap-2 text-sm font-medium",
									children: [M && /* @__PURE__ */ D(M, {
										"aria-hidden": "true",
										className: "h-4 w-4 shrink-0"
									}), /* @__PURE__ */ D("span", {
										className: "truncate",
										children: E
									})]
								}), /* @__PURE__ */ D(_, {
									type: "button",
									variant: "icon",
									size: "sm",
									onClick: G,
									className: "ml-auto shrink-0",
									"aria-label": "Close",
									children: /* @__PURE__ */ D(k, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ D("div", {
								className: "ui-surface-body flex-1 overflow-y-auto p-3",
								children: /* @__PURE__ */ D(o, {
									value: "side-sheet",
									children: /* @__PURE__ */ D(a, {
										value: !0,
										children: /* @__PURE__ */ D(v, {
											value: !1,
											children: /* @__PURE__ */ D(y, {
												value: !1,
												children: N
											})
										})
									})
								})
							}),
							K && /* @__PURE__ */ D("div", {
								"data-control-size": J,
								className: "ui-bar border-border bg-bg-primary/50 flex shrink-0 items-center gap-2 border-t px-3 py-2.5",
								children: K
							}),
							L && Z && /* @__PURE__ */ D(I, {
								sheet: Z,
								showResizeHandle: R,
								side: P,
								fullWidthOnNarrow: z
							})
						]
					})]
				})
			})
		}), (X ?? document.body).ownerDocument.body)
	}) : null;
}
function N(e, t) {
	e.style.width = t === null ? e.dataset.initialWidth ?? "" : `${t}px`;
}
function P(e) {
	let t = e.style.width;
	N(e, null);
	let n = e.getBoundingClientRect().width;
	return e.style.width = t, n;
}
function F(e) {
	let t = e.ownerDocument.defaultView, n = parseFloat(t.getComputedStyle(e.ownerDocument.documentElement).fontSize);
	return Math.max(0, t.innerWidth - 2 * n);
}
function I({ sheet: e, showResizeHandle: t, side: n, fullWidthOnNarrow: r }) {
	let i = e.ownerDocument.defaultView, [a, o] = E(() => ({
		width: e.getBoundingClientRect().width,
		min: e.getBoundingClientRect().width,
		max: F(e),
		desktop: i.innerWidth >= 640
	})), s = T(null), c = x((t) => {
		if (r && i.innerWidth < 640) {
			o((e) => e.desktop ? {
				...e,
				desktop: !1
			} : e);
			return;
		}
		let n = F(e), a = Math.min(P(e), n), c = i.innerWidth >= 640;
		s.current = c && t !== null ? Math.min(n, Math.max(a, t)) : null, s.current !== null && s.current <= a && (s.current = null), N(e, s.current), o({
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
	return S(() => {
		let t = () => c(s.current), n = new ResizeObserver(() => c(s.current));
		return n.observe(e), i.addEventListener("resize", t), () => {
			n.disconnect(), i.removeEventListener("resize", t), N(e, null);
		};
	}, [
		c,
		e,
		i
	]), a.desktop ? /* @__PURE__ */ D(g, {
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
export { M as SideSheet };
