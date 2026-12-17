import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { OverlayBodyContext as r, SurfaceContext as i } from "../../providers/SurfaceContext.js";
import { DialogBodyContext as a } from "./ActionGroup.js";
import { useFocusTrap as o } from "../../hooks/useFocusTrap.js";
import { OverlayContext as s, useBodyScrollLock as c, useOverlayEscape as l } from "../../hooks/useOverlayStack.js";
import { mergeRefs as u } from "../../lib/mergeRefs.js";
import { PortalContainerContext as d, usePortalContainerRef as f } from "../../hooks/usePortalContainer.js";
import { ResizeHandle as p } from "./ResizeHandle.js";
import { useControlSize as m } from "../../providers/ControlSizeContext.js";
import { ButtonBase as h } from "./Button.js";
import { ToolbarContext as g } from "../../providers/ToolbarContext.js";
import { FormActions as _ } from "./FormActions.js";
import { useCallback as v, useEffect as y, useId as b, useMemo as x, useRef as S, useState as C } from "react";
import { jsx as w, jsxs as T } from "react/jsx-runtime";
import { X as E } from "lucide-react";
import { createPortal as D } from "react-dom";
//#region src/components/ui/SideSheet.tsx
var O = {
	sm: 360,
	md: 576,
	lg: 768,
	xl: 1024
};
function k({ open: p, onOpenChange: v, actions: y, title: C, children: k, side: A = "right", size: j = "sm", resizable: M = !1, fullWidthOnNarrow: P = !1, "aria-label": F, className: I, ref: L, id: R, ...z }) {
	n("SideSheet", I), t(!!y, "SideSheet:actions", "[ui/SideSheet] Supply actions (D1). See RULEBOOK.md#d1."), t(typeof v == "function", "SideSheet:onOpenChange", "[ui/SideSheet] Supply onOpenChange (D1). See RULEBOOK.md#d1."), t(!!(F?.trim() || typeof C == "string" && C.trim()), "SideSheet:name", "[ui/SideSheet] Supply a title or aria-label (D7). See RULEBOOK.md#d7.");
	let B = () => v(!1), V = y ? /* @__PURE__ */ w(_, {
		actions: y,
		onCancel: B
	}) : null, H = b(), U = m(), W = S(null), [G, K] = f(W), q = x(() => u(L, K), [L, K]);
	o(W, p);
	let J = l(p, () => B());
	return c(p), p ? /* @__PURE__ */ w(a, {
		value: !1,
		children: D(/* @__PURE__ */ w(s.Provider, {
			value: J,
			children: /* @__PURE__ */ w(d.Provider, {
				value: G,
				children: /* @__PURE__ */ T("div", {
					className: "fixed inset-0 z-50",
					children: [/* @__PURE__ */ w("div", {
						className: "bg-bg-overlay animate-fade-in absolute inset-0",
						onClick: B
					}), /* @__PURE__ */ T("div", {
						...z,
						ref: q,
						"data-initial-width": O[j] + "px",
						id: R ?? (M ? H : void 0),
						className: e("ui-glass bg-bg-secondary border-border absolute inset-y-0 flex flex-col shadow-lg", P && "ui-sheet-full-narrow", A === "right" ? "animate-slide-in-right right-0 border-l" : "animate-slide-in-left left-0 border-r", I),
						style: {
							width: O[j],
							maxWidth: "calc(100vw - 2rem)"
						},
						role: "dialog",
						"aria-modal": "true",
						"aria-label": F ?? (typeof C == "string" ? C : void 0),
						children: [
							/* @__PURE__ */ T("div", {
								"data-control-size": U,
								className: "ui-bar border-border flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2.5",
								children: [C && /* @__PURE__ */ w("h3", {
									className: "text-text-primary truncate text-sm font-medium",
									children: C
								}), /* @__PURE__ */ w(h, {
									type: "button",
									variant: "icon",
									size: "sm",
									onClick: B,
									className: "ml-auto shrink-0",
									"aria-label": "Close",
									children: /* @__PURE__ */ w(E, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ w("div", {
								className: "ui-surface-body flex-1 overflow-y-auto p-3",
								children: /* @__PURE__ */ w(i, {
									value: "side-sheet",
									children: /* @__PURE__ */ w(r, {
										value: !0,
										children: /* @__PURE__ */ w(g, {
											value: !1,
											children: k
										})
									})
								})
							}),
							V && /* @__PURE__ */ w("div", {
								"data-control-size": U,
								className: "ui-bar border-border bg-bg-primary/50 flex shrink-0 items-center gap-2 border-t px-3 py-2.5",
								children: V
							}),
							M && G && /* @__PURE__ */ w(N, {
								sheet: G,
								side: A,
								fullWidthOnNarrow: P
							})
						]
					})]
				})
			})
		}), document.body)
	}) : null;
}
function A(e, t) {
	e.style.width = t === null ? e.dataset.initialWidth ?? "" : `${t}px`;
}
function j(e) {
	let t = e.style.width;
	A(e, null);
	let n = e.getBoundingClientRect().width;
	return e.style.width = t, n;
}
function M(e) {
	let t = e.ownerDocument.defaultView, n = parseFloat(t.getComputedStyle(e.ownerDocument.documentElement).fontSize);
	return Math.max(0, t.innerWidth - 2 * n);
}
function N({ sheet: e, side: t, fullWidthOnNarrow: n }) {
	let r = e.ownerDocument.defaultView, [i, a] = C(() => ({
		width: e.getBoundingClientRect().width,
		min: e.getBoundingClientRect().width,
		max: M(e),
		desktop: r.innerWidth >= 640
	})), o = S(null), s = v((t) => {
		if (n && r.innerWidth < 640) {
			a((e) => e.desktop ? {
				...e,
				desktop: !1
			} : e);
			return;
		}
		let i = M(e), s = Math.min(j(e), i), c = r.innerWidth >= 640;
		o.current = c && t !== null ? Math.min(i, Math.max(s, t)) : null, o.current !== null && o.current <= s && (o.current = null), A(e, o.current), a({
			width: e.getBoundingClientRect().width,
			min: s,
			max: i,
			desktop: c
		});
	}, [
		n,
		e,
		r
	]);
	return y(() => {
		let t = () => s(o.current), n = new ResizeObserver(() => s(o.current));
		return n.observe(e), r.addEventListener("resize", t), () => {
			n.disconnect(), r.removeEventListener("resize", t), A(e, null);
		};
	}, [
		s,
		e,
		r
	]), i.desktop ? /* @__PURE__ */ w(p, {
		controls: e.id,
		side: t,
		value: i.width,
		min: i.min,
		max: i.max,
		onResize: s
	}) : null;
}
//#endregion
export { k as SideSheet };
