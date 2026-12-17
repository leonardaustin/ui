import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { OverlayBodyContext as r, SurfaceContext as i } from "../../providers/SurfaceContext.js";
import { DialogBodyContext as a } from "./ActionGroup.js";
import { useFocusTrap as o } from "../../hooks/useFocusTrap.js";
import { OverlayContext as s, useBodyScrollLock as c, useOverlayEscape as l } from "../../hooks/useOverlayStack.js";
import { mergeRefs as u } from "../../lib/mergeRefs.js";
import { PortalContainerContext as d, usePortalContainer as f, usePortalContainerRef as p } from "../../hooks/usePortalContainer.js";
import { ResizeHandle as m } from "./ResizeHandle.js";
import { useControlSize as h } from "../../providers/ControlSizeContext.js";
import { ButtonBase as g } from "./Button.js";
import { ToolbarContext as _ } from "../../providers/ToolbarContext.js";
import { FormActionsBase as v } from "./FormActions.js";
import { useCallback as y, useEffect as b, useId as x, useMemo as S, useRef as C, useState as w } from "react";
import { jsx as T, jsxs as E } from "react/jsx-runtime";
import { X as D } from "lucide-react";
import { createPortal as O } from "react-dom";
//#region src/components/ui/SideSheet.tsx
var k = {
	sm: 360,
	md: 576,
	lg: 768,
	xl: 1024
};
function A({ open: m, onOpenChange: y, actions: b, title: w, children: A, side: j = "right", size: M = "sm", resizable: N = !1, showResizeHandle: F, fullWidthOnNarrow: I = !1, "aria-label": L, className: R, ref: z, id: B, ...V }) {
	n("SideSheet", R), t(typeof y == "function", "SideSheet:onOpenChange", "[ui/SideSheet] Supply onOpenChange (D1). See RULEBOOK.md#d1."), t(!!(L?.trim() || typeof w == "string" && w.trim()), "SideSheet:name", "[ui/SideSheet] Supply a title or aria-label (D7). See RULEBOOK.md#d7.");
	let H = () => y(!1), U = b?.confirm || b?.cancel || b?.secondary?.length ? /* @__PURE__ */ T(v, {
		actions: b,
		confirmation: !1,
		onCancel: H
	}) : null, W = x(), G = h(), K = C(null), q = f(), [J, Y] = p(K), X = S(() => u(z, Y), [z, Y]);
	o(K, m);
	let Z = l(m, H, K);
	return c(m, K), m ? /* @__PURE__ */ T(a, {
		value: !1,
		children: O(/* @__PURE__ */ T(s.Provider, {
			value: Z,
			children: /* @__PURE__ */ T(d.Provider, {
				value: J,
				children: /* @__PURE__ */ E("div", {
					className: "fixed inset-0 z-50",
					children: [/* @__PURE__ */ T("div", {
						className: "bg-bg-overlay animate-fade-in absolute inset-0",
						onClick: H
					}), /* @__PURE__ */ E("div", {
						...V,
						ref: X,
						"data-initial-width": k[M] + "px",
						id: B ?? (N ? W : void 0),
						className: e("ui-glass bg-bg-secondary border-border absolute inset-y-0 flex flex-col shadow-lg", I && "ui-sheet-full-narrow", j === "right" ? "animate-slide-in-right right-0 border-l" : "animate-slide-in-left left-0 border-r", R),
						style: {
							width: k[M],
							maxWidth: "calc(100vw - 2rem)"
						},
						role: "dialog",
						"aria-modal": "true",
						"aria-label": L ?? (typeof w == "string" ? w : void 0),
						children: [
							/* @__PURE__ */ E("div", {
								"data-control-size": G,
								className: "ui-bar border-border flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2.5",
								children: [w && /* @__PURE__ */ T("h3", {
									className: "text-text-primary truncate text-sm font-medium",
									children: w
								}), /* @__PURE__ */ T(g, {
									type: "button",
									variant: "icon",
									size: "sm",
									onClick: H,
									className: "ml-auto shrink-0",
									"aria-label": "Close",
									children: /* @__PURE__ */ T(D, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ T("div", {
								className: "ui-surface-body flex-1 overflow-y-auto p-3",
								children: /* @__PURE__ */ T(i, {
									value: "side-sheet",
									children: /* @__PURE__ */ T(r, {
										value: !0,
										children: /* @__PURE__ */ T(_, {
											value: !1,
											children: A
										})
									})
								})
							}),
							U && /* @__PURE__ */ T("div", {
								"data-control-size": G,
								className: "ui-bar border-border bg-bg-primary/50 flex shrink-0 items-center gap-2 border-t px-3 py-2.5",
								children: U
							}),
							N && J && /* @__PURE__ */ T(P, {
								sheet: J,
								showResizeHandle: F,
								side: j,
								fullWidthOnNarrow: I
							})
						]
					})]
				})
			})
		}), (q ?? document.body).ownerDocument.body)
	}) : null;
}
function j(e, t) {
	e.style.width = t === null ? e.dataset.initialWidth ?? "" : `${t}px`;
}
function M(e) {
	let t = e.style.width;
	j(e, null);
	let n = e.getBoundingClientRect().width;
	return e.style.width = t, n;
}
function N(e) {
	let t = e.ownerDocument.defaultView, n = parseFloat(t.getComputedStyle(e.ownerDocument.documentElement).fontSize);
	return Math.max(0, t.innerWidth - 2 * n);
}
function P({ sheet: e, showResizeHandle: t, side: n, fullWidthOnNarrow: r }) {
	let i = e.ownerDocument.defaultView, [a, o] = w(() => ({
		width: e.getBoundingClientRect().width,
		min: e.getBoundingClientRect().width,
		max: N(e),
		desktop: i.innerWidth >= 640
	})), s = C(null), c = y((t) => {
		if (r && i.innerWidth < 640) {
			o((e) => e.desktop ? {
				...e,
				desktop: !1
			} : e);
			return;
		}
		let n = N(e), a = Math.min(M(e), n), c = i.innerWidth >= 640;
		s.current = c && t !== null ? Math.min(n, Math.max(a, t)) : null, s.current !== null && s.current <= a && (s.current = null), j(e, s.current), o({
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
	return b(() => {
		let t = () => c(s.current), n = new ResizeObserver(() => c(s.current));
		return n.observe(e), i.addEventListener("resize", t), () => {
			n.disconnect(), i.removeEventListener("resize", t), j(e, null);
		};
	}, [
		c,
		e,
		i
	]), a.desktop ? /* @__PURE__ */ T(m, {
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
export { A as SideSheet };
