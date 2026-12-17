import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { DropdownMenu as r } from "./DropdownMenu.js";
import { menuTab as i, useTabOverflow as a } from "./useOverflowItems.js";
import { useControllableState as o } from "../../hooks/useControllableState.js";
import { useId as s, useRef as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { LucideProvider as d, useLucideContext as f } from "lucide-react";
//#region src/components/ui/Tabs.tsx
function p({ tabs: p, variant: m = "underline", defaultValue: h, value: g, onValueChange: _, className: v, "aria-label": y, ref: b, ...x }) {
	n("Tabs", v), t(p.every((e) => !!e.icon), "Tabs:icon", "[ui/Tabs] Provide an icon for every tab (N1). See RULEBOOK.md#n1."), t(!!y?.trim(), "Tabs:label", "[ui/Tabs] Provide an aria-label (N3). See RULEBOOK.md#n3.");
	let S = f(), [C, w] = o({
		value: g,
		defaultValue: h || p[0]?.key || "",
		onChange: _
	}), T = p.some((e) => e.key === C) ? C : p[0]?.key ?? "", E = p.find((e) => e.key === T), D = s(), O = m === "segmented", k = p.some((e) => e.content !== void 0), A = c(null), { rowClass: j, hidden: M, overflow: N, trigger: P, more: F } = a(A, p, T, O, I);
	function I(e) {
		let t = [...A.current.querySelectorAll("[role=\"tab\"]:not([inert])")], n = t.indexOf(e.currentTarget), r = null;
		if (e.key === "ArrowRight") {
			if (n === t.length - 1 && F.current) {
				e.preventDefault(), F.current.focus();
				return;
			}
			r = (n + 1) % t.length;
		} else e.key === "ArrowLeft" ? r = n <= 0 ? t.length - 1 : n - 1 : e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.key === "Home" && (r = 0), e.key === "End" && (r = t.length - 1));
		r !== null && (e.preventDefault(), t[r].focus(), w(t[r].value));
	}
	let L = /* @__PURE__ */ l("div", {
		className: "ui-tabs-list",
		role: "tablist",
		"aria-label": y,
		ref: A,
		children: p.map((t, n) => /* @__PURE__ */ u("button", {
			inert: M(t, n),
			value: t.key,
			type: "button",
			id: `${D}-tab-${t.key}`,
			role: "tab",
			tabIndex: t.key === T ? 0 : -1,
			"aria-selected": t.key === T,
			"aria-controls": k ? `${D}-panel` : void 0,
			onClick: () => w(t.key),
			onKeyDown: I,
			className: e("font-control relative flex shrink-0 cursor-pointer items-center gap-1.5 font-medium transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent", O ? "ui-segmented-tab" : e("px-3 py-2 text-xs hover:text-text-primary", t.key === T ? "text-accent-fg" : "text-text-tertiary")),
			children: [
				t.icon && /* @__PURE__ */ l("span", {
					"aria-hidden": "true",
					className: "ui-tab-icon",
					children: /* @__PURE__ */ l(d, {
						...S,
						size: S?.size ?? 14,
						children: /* @__PURE__ */ l(t.icon, {})
					})
				}),
				/* @__PURE__ */ l("span", {
					className: "ui-tab-label min-w-0 truncate",
					children: t.label
				}),
				t.count != null && /* @__PURE__ */ u("span", {
					"data-ui-tab-count": "",
					className: e("min-w-[18px] rounded-md px-1.5 py-0.5 text-center text-2xs leading-none font-medium", t.key === T ? "bg-accent/15 text-accent-fg" : "bg-bg-hover text-text-tertiary"),
					children: [/* @__PURE__ */ l("span", {
						"aria-hidden": "true",
						children: t.count
					}), /* @__PURE__ */ l("span", {
						className: "sr-only",
						children: t.countLabel ?? `${t.count} ${t.count === 1 ? "item" : "items"}`
					})]
				}),
				!O && t.key === T && /* @__PURE__ */ l("div", { className: "bg-accent absolute right-0 bottom-0 left-0 h-0.5 rounded-md" })
			]
		}, t.key))
	});
	return /* @__PURE__ */ u("div", {
		ref: b,
		...x,
		className: v,
		children: [/* @__PURE__ */ u("div", {
			className: j,
			children: [L, P && /* @__PURE__ */ l(r, {
				trigger: P,
				items: N.map((e) => ({
					...i(e),
					onClick: () => w(e.key)
				}))
			})]
		}), k && /* @__PURE__ */ l("div", {
			id: `${D}-panel`,
			role: "tabpanel",
			"aria-labelledby": `${D}-tab-${T}`,
			className: "pt-4",
			children: E?.content
		})]
	});
}
//#endregion
export { p as Tabs };
