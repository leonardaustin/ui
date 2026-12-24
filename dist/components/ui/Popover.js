import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { OverlayContext as n } from "../../hooks/useOverlayStack.js";
import { DialogBodyContext as r } from "./ActionGroup.js";
import { mergeRefs as i } from "../../lib/mergeRefs.js";
import { PortalContainerContext as a, usePortalContainerRef as o } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as s } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as c } from "../../hooks/useDismiss.js";
import "../../hooks/usePopover.js";
import { useCallback as l, useId as u, useLayoutEffect as d, useRef as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/ui/Popover.tsx
function h({ trigger: h, open: g, onOpenChange: _, placement: v = "bottom", "aria-label": y, children: b, className: x, ref: S, id: C, ...w }) {
	t("Popover", x);
	let T = f(null), E = f(null), [D, O] = o(E), k = u(), A = C ?? k, j = (e) => {
		_(!1), e === "escape" && T.current?.focus();
	}, M = c(g, j, [E], [T]);
	s(g, T, E, {
		side: v,
		onAnchorHidden: () => j()
	});
	let N = l((e) => {
		if (O(e), e) return () => {
			e.contains(e.ownerDocument.activeElement) && T.current?.focus({ preventScroll: !0 }), O(null);
		};
	}, [O]);
	return d(() => {
		if (D) return i(S)(D) ?? void 0;
	}, [D, S]), d(() => {
		g && E.current?.focus();
	}, [g]), /* @__PURE__ */ m(r, {
		value: !1,
		children: [h({
			ref: T,
			type: "button",
			onClick: () => _(!g),
			"aria-haspopup": "dialog",
			"aria-expanded": g,
			"aria-controls": g ? A : void 0
		}), g && /* @__PURE__ */ p("div", {
			...w,
			ref: N,
			id: A,
			role: "dialog",
			"aria-label": y,
			tabIndex: -1,
			className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "text-text-primary max-w-[calc(100vw-16px)] p-3 text-xs focus:outline-none", x),
			children: /* @__PURE__ */ p(n.Provider, {
				value: M,
				children: /* @__PURE__ */ p(a.Provider, {
					value: D,
					children: b
				})
			})
		})]
	});
}
//#endregion
export { h as Popover };
