import { cn as e } from "../../lib/cn.js";
import { usePortalContainer as t } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as n } from "../../hooks/useAnchoredPopup.js";
import { useTooltipEscape as r } from "../../lib/useTooltipEscape.js";
import { useEffect as i, useRef as a, useState as o } from "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
import { createPortal as u } from "react-dom";
//#region src/components/ui/DisabledReason.tsx
function d({ id: d, reason: f }) {
	let [p, m] = o(!1), h = a(null), g = a(null), _ = a(null), v = t();
	return i(() => {
		let e = h.current?.parentElement;
		if (!e) return;
		g.current = e;
		let t = () => m(!0), n = () => {
			e.matches(":hover, :focus") || m(!1);
		};
		return e.matches(":hover, :focus") && t(), e.addEventListener("mouseenter", t), e.addEventListener("focus", t), e.addEventListener("mouseleave", n), e.addEventListener("blur", n), () => {
			e.removeEventListener("mouseenter", t), e.removeEventListener("focus", t), e.removeEventListener("mouseleave", n), e.removeEventListener("blur", n);
		};
	}, []), r(p, m), n(p, g, _, {
		side: "top",
		gap: 8
	}), /* @__PURE__ */ l(s, { children: [/* @__PURE__ */ c("span", {
		ref: h,
		id: d,
		hidden: !0,
		children: f
	}), p && u(/* @__PURE__ */ c("div", {
		ref: _,
		role: "tooltip",
		className: e("ui-disabled-reason text-2xs px-2 py-1 font-medium", "ui-glass ui-glass-popover bg-bg-tertiary text-text-primary border-border rounded border shadow-md", "animate-fade-in pointer-events-none"),
		children: f
	}), v ?? document.body)] });
}
//#endregion
export { d as DisabledReason };
