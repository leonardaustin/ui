import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { OverlayContext as n } from "../../hooks/useOverlayStack.js";
import { DialogBodyContext as r } from "./ActionGroup.js";
import { mergeRefs as i } from "../../lib/mergeRefs.js";
import { PortalContainerContext as a, usePortalContainerRef as o } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as s } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as c } from "../../hooks/useDismiss.js";
import "../../hooks/usePopover.js";
import { InlineFormContext as l } from "./InlineFormContext.js";
import { useCallback as u, useId as d, useLayoutEffect as f, useRef as p } from "react";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
//#region src/components/ui/Popover.tsx
function g({ trigger: g, open: _, onOpenChange: v, placement: y = "bottom", "aria-label": b, children: x, className: S, ref: C, id: w, ...T }) {
	t("Popover", S);
	let E = p(null), D = p(null), [O, k] = o(D), A = d(), j = w ?? A, M = (e) => {
		v(!1), e === "escape" && E.current?.focus();
	}, N = c(_, M, [D], [E]);
	s(_, E, D, {
		side: y,
		onAnchorHidden: () => M()
	});
	let P = u((e) => {
		if (k(e), e) return () => {
			e.contains(e.ownerDocument.activeElement) && E.current?.focus({ preventScroll: !0 }), k(null);
		};
	}, [k]);
	return f(() => {
		if (O) return i(C)(O) ?? void 0;
	}, [O, C]), f(() => {
		_ && D.current?.focus();
	}, [_]), /* @__PURE__ */ h(r, {
		value: !1,
		children: [g({
			ref: E,
			type: "button",
			onClick: () => v(!_),
			"aria-haspopup": "dialog",
			"aria-expanded": _,
			"aria-controls": _ ? j : void 0
		}), _ && /* @__PURE__ */ m("div", {
			...T,
			ref: P,
			id: j,
			role: "dialog",
			"aria-label": b,
			tabIndex: -1,
			className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "text-text-primary max-w-[calc(100vw-16px)] p-3 text-xs focus:outline-none", S),
			children: /* @__PURE__ */ m(n.Provider, {
				value: N,
				children: /* @__PURE__ */ m(a.Provider, {
					value: O,
					children: /* @__PURE__ */ m(l, {
						value: !1,
						children: x
					})
				})
			})
		})]
	});
}
//#endregion
export { g as Popover };
