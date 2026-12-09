import { cn as e } from "../../lib/cn.js";
import { useControllableState as t } from "../../hooks/useControllableState.js";
import { useId as n, useRef as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { LucideProvider as o, useLucideContext as s } from "lucide-react";
//#region src/components/ui/Tabs.tsx
function c({ tabs: c, defaultValue: l, value: u, onValueChange: d, className: f, panelClassName: p, tabListAriaLabel: m, tabListAriaLabelledBy: h, ref: g, ..._ }) {
	let v = s(), [y, b] = t({
		value: u,
		defaultValue: l || c[0]?.key || "",
		onChange: d
	}), x = c.some((e) => e.key === y) ? y : c[0]?.key ?? "", S = c.find((e) => e.key === x), C = n(), w = c.some((e) => e.content !== void 0), T = r(null);
	function E(e) {
		let t = c.map((e) => e.key), n = t.indexOf(x), r = null;
		e.key === "ArrowRight" ? r = (n + 1) % c.length : e.key === "ArrowLeft" ? r = (n - 1 + c.length) % c.length : e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.key === "Home" && (r = 0), e.key === "End" && (r = c.length - 1)), r !== null && (e.preventDefault(), b(t[r]), (T.current?.querySelectorAll("[role=\"tab\"]"))?.[r]?.focus());
	}
	return /* @__PURE__ */ a("div", {
		ref: g,
		..._,
		className: f,
		children: [/* @__PURE__ */ i("div", {
			className: "border-border flex shrink-0 overflow-x-auto border-b",
			role: "tablist",
			"aria-label": m,
			"aria-labelledby": h,
			ref: T,
			children: c.map((t) => /* @__PURE__ */ a("button", {
				type: "button",
				id: `${C}-tab-${t.key}`,
				role: "tab",
				tabIndex: t.key === x ? 0 : -1,
				"aria-selected": t.key === x,
				"aria-controls": w ? `${C}-panel` : void 0,
				onClick: () => b(t.key),
				onKeyDown: E,
				className: e("font-control relative flex shrink-0 cursor-pointer items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent", "hover:text-text-primary", t.key === x ? "text-accent-fg" : "text-text-tertiary"),
				children: [
					t.icon && /* @__PURE__ */ i("span", {
						"aria-hidden": "true",
						className: "ui-tab-icon",
						children: /* @__PURE__ */ i(o, {
							...v,
							size: v?.size ?? 14,
							children: t.icon
						})
					}),
					/* @__PURE__ */ i("span", { children: t.label }),
					t.count != null && /* @__PURE__ */ a("span", {
						className: e("min-w-[18px] rounded-md px-1.5 py-0.5 text-center text-2xs leading-none font-medium", t.key === x ? "bg-accent/15 text-accent-fg" : "bg-bg-hover text-text-tertiary"),
						children: [/* @__PURE__ */ i("span", {
							"aria-hidden": "true",
							children: t.count
						}), /* @__PURE__ */ i("span", {
							className: "sr-only",
							children: t.countLabel ?? `${t.count} ${t.count === 1 ? "item" : "items"}`
						})]
					}),
					t.key === x && /* @__PURE__ */ i("div", { className: "bg-accent absolute right-0 bottom-0 left-0 h-0.5 rounded-md" })
				]
			}, t.key))
		}), w && /* @__PURE__ */ i("div", {
			id: `${C}-panel`,
			role: "tabpanel",
			"aria-labelledby": `${C}-tab-${x}`,
			className: e("pt-4", p),
			children: S?.content
		})]
	});
}
//#endregion
export { c as Tabs };
