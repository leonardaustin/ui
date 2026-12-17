import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControllableState as r } from "../../hooks/useControllableState.js";
import { useId as i, useRef as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { LucideProvider as c, useLucideContext as l } from "lucide-react";
//#region src/components/ui/Tabs.tsx
function u({ tabs: u, defaultValue: d, value: f, onValueChange: p, className: m, "aria-label": h, ref: g, ..._ }) {
	n("Tabs", m), t(u.every((e) => !!e.icon), "Tabs:icon", "[ui/Tabs] Provide an icon for every tab (N1). See RULEBOOK.md#n1."), t(!!h?.trim(), "Tabs:label", "[ui/Tabs] Provide an aria-label (N3). See RULEBOOK.md#n3.");
	let v = l(), [y, b] = r({
		value: f,
		defaultValue: d || u[0]?.key || "",
		onChange: p
	}), x = u.some((e) => e.key === y) ? y : u[0]?.key ?? "", S = u.find((e) => e.key === x), C = i(), w = u.some((e) => e.content !== void 0), T = a(null);
	function E(e) {
		let t = u.map((e) => e.key), n = t.indexOf(x), r = null;
		e.key === "ArrowRight" ? r = (n + 1) % u.length : e.key === "ArrowLeft" ? r = (n - 1 + u.length) % u.length : e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.key === "Home" && (r = 0), e.key === "End" && (r = u.length - 1)), r !== null && (e.preventDefault(), b(t[r]), (T.current?.querySelectorAll("[role=\"tab\"]"))?.[r]?.focus());
	}
	return /* @__PURE__ */ s("div", {
		ref: g,
		..._,
		className: m,
		children: [/* @__PURE__ */ o("div", {
			className: "border-border flex shrink-0 overflow-x-auto border-b",
			role: "tablist",
			"aria-label": h,
			ref: T,
			children: u.map((t) => /* @__PURE__ */ s("button", {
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
					t.icon && /* @__PURE__ */ o("span", {
						"aria-hidden": "true",
						className: "ui-tab-icon",
						children: /* @__PURE__ */ o(c, {
							...v,
							size: v?.size ?? 14,
							children: /* @__PURE__ */ o(t.icon, {})
						})
					}),
					/* @__PURE__ */ o("span", { children: t.label }),
					t.count != null && /* @__PURE__ */ s("span", {
						className: e("min-w-[18px] rounded-md px-1.5 py-0.5 text-center text-2xs leading-none font-medium", t.key === x ? "bg-accent/15 text-accent-fg" : "bg-bg-hover text-text-tertiary"),
						children: [/* @__PURE__ */ o("span", {
							"aria-hidden": "true",
							children: t.count
						}), /* @__PURE__ */ o("span", {
							className: "sr-only",
							children: t.countLabel ?? `${t.count} ${t.count === 1 ? "item" : "items"}`
						})]
					}),
					t.key === x && /* @__PURE__ */ o("div", { className: "bg-accent absolute right-0 bottom-0 left-0 h-0.5 rounded-md" })
				]
			}, t.key))
		}), w && /* @__PURE__ */ o("div", {
			id: `${C}-panel`,
			role: "tabpanel",
			"aria-labelledby": `${C}-tab-${x}`,
			className: "pt-4",
			children: S?.content
		})]
	});
}
//#endregion
export { u as Tabs };
