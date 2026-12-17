import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { mergeRefs as n } from "../../lib/mergeRefs.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { usePopover as i } from "../../hooks/usePopover.js";
import { useControlName as a } from "./useNamedControl.js";
import { useControllableState as ee } from "../../hooks/useControllableState.js";
import { useEffect as o, useId as te, useMemo as ne, useReducer as re, useRef as s, useState as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { Check as ie, ChevronDown as ae, Search as oe } from "lucide-react";
//#region src/components/ui/Combobox.tsx
function d({ options: d, value: se, defaultValue: ce = "", onValueChange: le, onOptionChange: ue, placeholder: f = "Select...", label: p, className: m, id: de, name: h, disabled: g, "aria-label": _, "aria-labelledby": fe, "aria-describedby": v, "aria-invalid": y, query: b, onQueryChange: pe, filterOptions: me = !0, selectedOption: x, renderOption: S, loading: C = !1, loadingMessage: he = "Loading results…", error: w, onRetry: T, emptyMessage: ge = "No results", footer: E, onOpenChange: _e, flip: ve = !0, ref: D, onBlur: ye, ...be }) {
	t("Combobox", m);
	let O = r(), { open: k, show: xe, close: A, rootRef: j, anchorRef: Se, triggerRef: Ce, popupRef: M, labelId: N, triggerId: we, popupId: P } = i({
		haspopup: "listbox",
		matchWidth: !0,
		disabled: g,
		flip: ve,
		onOpenChange: _e
	}), [F, Te] = ee({
		value: se,
		defaultValue: ce,
		onChange: le
	}), [Ee, I] = c(""), [De, L] = c(0), [R, Oe] = c(() => d.find((e) => e.value === F)), z = s(null), B = s(!1), [, ke] = re((e) => e + 1, 0);
	function V() {
		B.current = !0, ke();
	}
	let H = te(), Ae = de ?? `${H}-search`, U = `${H}-selected`, W = b ?? Ee, G = d.find((e) => e.value === F) ?? (x?.value === F ? x : void 0) ?? (R?.value === F ? R : void 0), K = G?.label ?? F, q = a("Combobox", p, _, fe), J = q || (p && !_ ? N : void 0), Y = me ? d.filter((e) => e.label.toLowerCase().includes(W.toLowerCase())) : d, X = Math.min(De, Math.max(Y.length - 1, 0)), Z = Y[X]?.disabled ? Y.findIndex((e) => !e.disabled) : X, Q = Y[Z];
	function je(e) {
		b === void 0 && I(e), pe?.(e), L(0), V();
		let t = M.current?.ownerDocument.getElementById(P);
		t && (t.scrollTop = 0);
	}
	function $(e) {
		e.disabled || (Oe(e), Te(e.value), ue?.(e), A("select"));
	}
	function Me(e) {
		if ([
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End"
		].includes(e.key)) {
			e.preventDefault();
			let t = e.key === "ArrowUp" || e.key === "End" ? -1 : 1, n = e.key === "Home" ? 0 : e.key === "End" ? Y.length - 1 : Z + t;
			for (; n >= 0 && n < Y.length && Y[n].disabled;) n += t;
			n >= 0 && n < Y.length && (L(n), V());
		} else e.key === "Enter" ? (e.preventDefault(), Q && $(Q)) : e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), A("escape"));
	}
	function Ne(e) {
		xe(e), b === void 0 && I("");
		let t = (b === void 0 ? d : Y).findIndex((e) => e.value === F && !e.disabled);
		L(Math.max(t, 0)), V(), setTimeout(() => z.current?.focus(), 0);
	}
	o(() => {
		g && A("disabled");
	}, [
		g,
		k,
		A
	]), o(() => {
		if (!k || !B.current) return;
		B.current = !1;
		let e = M.current?.ownerDocument, t = e?.getElementById(P), n = e?.getElementById(`${P}-${Z}`);
		if (!t || !n) return;
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect(), a = t.offsetHeight ? r.height / t.offsetHeight : 1;
		i.top < r.top ? t.scrollTop -= (r.top - i.top) / a : i.bottom > r.bottom && (t.scrollTop += (i.bottom - r.bottom) / a);
	});
	let Pe = ne(() => n(j, D), [j, D]);
	return /* @__PURE__ */ u("div", {
		...be,
		className: e("flex flex-col gap-1.5", m),
		ref: Pe,
		onBlur: (e) => {
			ye?.(e), !e.defaultPrevented && k && !e.currentTarget.contains(e.relatedTarget) && A("blur");
		},
		children: [
			p && /* @__PURE__ */ l("span", {
				id: N,
				className: "ui-field-label font-label text-xs font-medium",
				children: p
			}),
			h && /* @__PURE__ */ l("input", {
				type: "hidden",
				name: h,
				value: F,
				disabled: g
			}),
			/* @__PURE__ */ u("div", {
				className: "relative",
				ref: Se,
				children: [
					/* @__PURE__ */ l("button", {
						ref: Ce,
						id: we,
						"data-control-size": O,
						type: "button",
						disabled: g,
						"aria-label": _ && K ? `${_} ${K}` : _ ?? (p ? void 0 : f),
						"aria-labelledby": J && `${J} ${U}`,
						"aria-describedby": v,
						"aria-invalid": y,
						"aria-expanded": k,
						"aria-haspopup": "listbox",
						"aria-controls": k ? P : void 0,
						onClick: () => k ? A("toggle") : Ne("toggle"),
						onKeyDown: (e) => {
							(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), Ne("keyboard"));
						},
						className: e("ui-sized-control font-control flex h-7 w-full cursor-pointer items-center rounded-md px-2 pr-7 text-xs", "bg-bg-secondary border-border text-text-primary border", "hover:bg-bg-hover hover:border-border-strong", "transition-colors duration-[100ms] disabled:cursor-not-allowed disabled:opacity-40", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"),
						children: /* @__PURE__ */ l("span", {
							id: U,
							children: G ? G.label : /* @__PURE__ */ l("span", {
								className: "text-text-placeholder",
								children: F || f
							})
						})
					}),
					/* @__PURE__ */ l(ae, {
						"aria-hidden": "true",
						className: e("text-text-tertiary pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 transition-transform", k && "rotate-180")
					}),
					k && /* @__PURE__ */ u("div", {
						ref: M,
						className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "flex flex-col overflow-hidden"),
						onMouseDown: (e) => {
							e.target.closest("input, textarea, select, [contenteditable]") || e.preventDefault();
						},
						children: [
							/* @__PURE__ */ l("div", {
								className: "border-border shrink-0 border-b p-1.5",
								children: /* @__PURE__ */ u("div", {
									className: "relative",
									children: [/* @__PURE__ */ l(oe, {
										"aria-hidden": "true",
										className: "text-text-tertiary absolute top-1/2 left-2 h-3 w-3 -translate-y-1/2"
									}), /* @__PURE__ */ l("input", {
										ref: z,
										"data-control-size": O,
										"data-has-icon": "true",
										id: Ae,
										type: "text",
										role: "combobox",
										"aria-labelledby": q,
										"aria-label": _ ?? (p ? `Search ${p}` : "Search options"),
										"aria-expanded": "true",
										"aria-controls": P,
										"aria-activedescendant": Q && !Q.disabled ? `${P}-${Z}` : void 0,
										"aria-autocomplete": "list",
										"aria-describedby": v,
										"aria-invalid": y,
										value: W,
										onChange: (e) => je(e.target.value),
										onKeyDown: Me,
										placeholder: "Search...",
										className: "ui-sized-control bg-bg-secondary text-text-primary border-border placeholder:text-text-placeholder focus:border-accent font-control h-7 w-full rounded border pr-2 pl-7 text-xs focus:outline-none"
									})]
								})
							}),
							C && /* @__PURE__ */ l("div", {
								role: "status",
								className: "text-text-tertiary shrink-0 px-3 py-2 text-xs",
								children: he
							}),
							w && /* @__PURE__ */ u("div", {
								role: "alert",
								className: "text-text-secondary shrink-0 px-3 py-2 text-xs",
								children: [w, T && /* @__PURE__ */ l("button", {
									type: "button",
									onClick: T,
									className: "text-accent-fg ml-2",
									children: "Retry"
								})]
							}),
							/* @__PURE__ */ l("ul", {
								id: P,
								className: "max-h-48 min-h-0 overflow-y-auto py-1",
								role: "listbox",
								"aria-labelledby": q,
								"aria-label": p ?? _ ?? "Options",
								"aria-busy": C,
								children: Y.map((t, n) => /* @__PURE__ */ u("li", {
									id: `${P}-${n}`,
									role: "option",
									"aria-selected": t.value === F,
									"aria-disabled": t.disabled || void 0,
									onClick: () => $(t),
									onMouseEnter: () => {
										t.disabled || L(n);
									},
									className: e("font-control flex w-full items-center gap-2 px-3 py-1.5 text-xs", "transition-colors duration-[100ms]", t.disabled ? "text-text-disabled cursor-not-allowed" : "cursor-pointer", !t.disabled && (n === Z ? "bg-accent-muted text-accent-fg" : t.value === F ? "text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover")),
									children: [/* @__PURE__ */ l("span", {
										className: "flex-1",
										children: S ? S(t) : t.label
									}), t.value === F && /* @__PURE__ */ l(ie, {
										"aria-hidden": "true",
										className: "h-3 w-3 shrink-0"
									})]
								}, t.value))
							}),
							Y.length === 0 && !C && !w && /* @__PURE__ */ l("div", {
								role: "status",
								className: "text-text-tertiary shrink-0 px-3 py-2 text-center text-xs",
								children: ge
							}),
							E && /* @__PURE__ */ l("div", {
								className: "border-border shrink-0 border-t p-1.5",
								children: E
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
export { d as Combobox };
