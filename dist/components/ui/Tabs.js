import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { useControllableState as i } from "../../hooks/useControllableState.js";
import { DropdownMenu as a } from "./DropdownMenu.js";
import { menuTab as o, useTabOverflow as s } from "./useOverflowItems.js";
import { useId as c, useRef as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import { LucideProvider as f, useLucideContext as p } from "lucide-react";
//#region src/components/ui/Tabs.tsx
function m({ tabs: m, variant: h = "underline", defaultValue: g, value: _, onValueChange: v, className: y, "aria-label": b, ref: x, ...S }) {
	n("Tabs", y), t(m.every((e) => !!e.icon), "Tabs:icon", "[ui/Tabs] Provide an icon for every tab (N1). See RULEBOOK.md#n1."), t(!!b?.trim(), "Tabs:label", "[ui/Tabs] Provide an aria-label (N3). See RULEBOOK.md#n3.");
	let C = p(), [w, T] = i({
		value: _,
		defaultValue: g || m[0]?.key || "",
		onChange: v
	}), E = m.some((e) => e.key === w) ? w : m[0]?.key ?? "", D = m.find((e) => e.key === E), O = c(), k = h === "segmented", A = m.some((e) => e.content !== void 0), j = l(null), { rowClass: M, hidden: N, overflow: P, trigger: F, more: I } = s(j, m, E, k, L);
	function L(e) {
		let t = [...j.current.querySelectorAll("[role=\"tab\"]:not([inert])")], n = t.indexOf(e.currentTarget), r = null;
		if (e.key === "ArrowRight") {
			if (n === t.length - 1 && I.current) {
				e.preventDefault(), I.current.focus();
				return;
			}
			r = (n + 1) % t.length;
		} else e.key === "ArrowLeft" ? r = n <= 0 ? t.length - 1 : n - 1 : e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.key === "Home" && (r = 0), e.key === "End" && (r = t.length - 1));
		r !== null && (e.preventDefault(), t[r].focus(), T(t[r].value));
	}
	let R = /* @__PURE__ */ u("div", {
		className: "ui-tabs-list",
		role: "tablist",
		"aria-label": b,
		ref: j,
		children: m.map((t, n) => /* @__PURE__ */ d("button", {
			inert: N(t, n),
			value: t.key,
			type: "button",
			id: `${O}-tab-${t.key}`,
			role: "tab",
			tabIndex: t.key === E ? 0 : -1,
			"aria-selected": t.key === E,
			"aria-controls": A ? `${O}-panel` : void 0,
			onClick: () => T(t.key),
			onKeyDown: L,
			className: e("font-control relative flex shrink-0 cursor-pointer items-center gap-1.5 font-medium transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent", k ? "ui-segmented-tab" : e("px-3 py-2 text-xs hover:text-text-primary", t.key === E ? "text-accent-fg" : "text-text-tertiary")),
			children: [
				t.icon && /* @__PURE__ */ u("span", {
					"aria-hidden": "true",
					className: "ui-tab-icon",
					children: /* @__PURE__ */ u(f, {
						...C,
						size: C?.size ?? 14,
						children: /* @__PURE__ */ u(t.icon, {})
					})
				}),
				/* @__PURE__ */ u("span", {
					className: "ui-tab-label min-w-0 truncate",
					children: t.label
				}),
				t.count != null && /* @__PURE__ */ d("span", {
					"data-ui-tab-count": "",
					className: e("min-w-[18px] rounded-md px-1.5 py-0.5 text-center text-2xs leading-none font-medium", t.key === E ? "bg-accent/15 text-accent-fg" : "bg-bg-hover text-text-tertiary"),
					children: [/* @__PURE__ */ u("span", {
						"aria-hidden": "true",
						children: t.count
					}), /* @__PURE__ */ u("span", {
						className: "sr-only",
						children: t.countLabel ?? `${t.count} ${t.count === 1 ? "item" : "items"}`
					})]
				}),
				!k && t.key === E && /* @__PURE__ */ u("div", { className: "bg-accent absolute right-0 bottom-0 left-0 h-0.5 rounded-md" })
			]
		}, t.key))
	});
	return /* @__PURE__ */ d("div", {
		ref: x,
		...S,
		className: y,
		children: [/* @__PURE__ */ d("div", {
			className: M,
			"data-control-size": r(),
			children: [R, F && /* @__PURE__ */ u(a, {
				trigger: F,
				items: P.map((e) => ({
					...o(e),
					onClick: () => T(e.key)
				}))
			})]
		}), A && /* @__PURE__ */ u("div", {
			id: `${O}-panel`,
			role: "tabpanel",
			"aria-labelledby": `${O}-tab-${E}`,
			className: "pt-4",
			children: D?.content
		})]
	});
}
//#endregion
export { m as Tabs };
