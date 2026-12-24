import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useOverlayEscape as n } from "../../hooks/useOverlayStack.js";
import { useOverlayFocusTrap as r } from "../../hooks/useFocusTrap.js";
import { navigateToPath as i } from "./navigation.js";
import { mergeRefs as a } from "../../lib/mergeRefs.js";
import { COMMAND_PALETTE_EVENT as o, DEFAULT_COMMAND_PALETTE_SHORTCUT as s, matchesCommandPaletteShortcut as c } from "./commandPaletteEvents.js";
import { useCallback as l, useEffect as u, useId as d, useMemo as f, useRef as p, useState as m } from "react";
import { jsx as h, jsxs as g } from "react/jsx-runtime";
import { Search as _ } from "lucide-react";
//#region src/components/app-shell/CommandPalette.tsx
function v(e, t) {
	let n = t.toLowerCase();
	return [
		e.label,
		e.path,
		...e.keywords ?? []
	].some((e) => e.toLowerCase().includes(n));
}
function y({ items: y, eventName: b = o, shortcut: x = s, placeholder: S = "Search pages...", emptyLabel: C = "No results found", onNavigate: w, onSelect: T, className: E, onKeyDown: D, ref: O, ...k }) {
	t("CommandPalette", E);
	let [A, j] = m(!1), [M, N] = m(""), [P, F] = m(0), I = p(null), L = p(null), R = f(() => a(L, O), [O]), z = d();
	r(n(A, () => j(!1), L), L, A);
	let B = y.filter((e) => v(e, M)), V = l(() => {
		j(!0), N(""), F(0), setTimeout(() => I.current?.focus(), 0);
	}, []);
	u(() => {
		let e = (e) => {
			c(e, x) && (e.preventDefault(), A ? j(!1) : V());
		}, t = () => {
			A || V();
		};
		return document.addEventListener("keydown", e), document.addEventListener(b, t), () => {
			document.removeEventListener("keydown", e), document.removeEventListener(b, t);
		};
	}, [
		b,
		A,
		V,
		x
	]);
	function H(e) {
		N(e), F(0);
	}
	function U(e) {
		T?.(e), i(e.path, w), j(!1);
	}
	function W(e) {
		D?.(e), !e.defaultPrevented && (e.key === "ArrowDown" ? (e.preventDefault(), F((e) => Math.min(e + 1, B.length - 1))) : e.key === "ArrowUp" ? (e.preventDefault(), F((e) => Math.max(e - 1, 0))) : e.key === "Enter" && B[P] && U(B[P]));
	}
	return A ? /* @__PURE__ */ g("div", {
		className: "fixed inset-0 z-50 mt-[var(--titlebar-height,0px)] flex items-start justify-center pt-[20vh]",
		children: [/* @__PURE__ */ h("div", {
			className: "bg-bg-overlay fixed inset-0",
			onClick: () => j(!1)
		}), /* @__PURE__ */ g("div", {
			...k,
			ref: R,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Command palette",
			className: e("ui-glass ui-glass-popover bg-bg-secondary border-border animate-scale-in relative z-50 mx-4 w-full max-w-[520px] overflow-hidden rounded-xl border shadow-lg", E),
			onKeyDown: W,
			children: [/* @__PURE__ */ g("div", {
				className: "border-border flex items-center gap-3 border-b px-4",
				children: [
					/* @__PURE__ */ h(_, { className: "text-text-tertiary h-4 w-4 shrink-0" }),
					/* @__PURE__ */ h("input", {
						ref: I,
						type: "text",
						role: "combobox",
						"aria-expanded": B.length > 0,
						"aria-controls": z,
						"aria-activedescendant": B[P] ? `${z}-${P}` : void 0,
						"aria-autocomplete": "list",
						"aria-label": "Search pages",
						value: M,
						onChange: (e) => H(e.target.value),
						placeholder: S,
						className: "text-text-primary placeholder:text-text-placeholder h-11 flex-1 bg-transparent text-sm focus:outline-none"
					}),
					/* @__PURE__ */ h("kbd", {
						className: "text-2xs bg-bg-tertiary text-text-tertiary border-border hidden items-center rounded border px-1.5 py-0.5 font-mono font-medium sm:inline-flex",
						children: "Esc"
					})
				]
			}), /* @__PURE__ */ h("ul", {
				id: z,
				role: "listbox",
				"aria-label": "Pages",
				className: "max-h-[320px] overflow-y-auto px-2 py-2",
				children: B.length === 0 ? /* @__PURE__ */ h("li", {
					className: "text-text-tertiary px-3 py-6 text-center text-xs",
					children: C
				}) : B.map((t, n) => /* @__PURE__ */ g("li", {
					id: `${z}-${n}`,
					role: "option",
					"aria-selected": n === P,
					onClick: () => U(t),
					className: e("flex h-9 w-full cursor-pointer items-center gap-3 rounded-md px-3 text-left", "transition-colors duration-[100ms]", n === P ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
					children: [
						/* @__PURE__ */ h("span", {
							className: "shrink-0 opacity-60",
							children: /* @__PURE__ */ h(t.icon, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ h("span", {
							className: "min-w-0 flex-1 text-xs font-medium",
							children: t.label
						}),
						t.badge && /* @__PURE__ */ h("span", {
							className: "shrink-0",
							children: t.badge
						})
					]
				}, t.path))
			})]
		})]
	}) : null;
}
//#endregion
export { y as CommandPalette };
