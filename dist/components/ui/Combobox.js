import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { mergeRefs as r } from "../../lib/mergeRefs.js";
import { usePopover as i } from "../../hooks/usePopover.js";
import { useControlName as a } from "./useNamedControl.js";
import { useControllableState as ee } from "../../hooks/useControllableState.js";
import { useEffect as o, useId as te, useMemo as ne, useReducer as re, useRef as s, useState as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { Check as ie, ChevronDown as ae, Search as oe } from "lucide-react";
//#region src/components/ui/Combobox.tsx
function d({ options: d, value: se, defaultValue: ce = "", onValueChange: le, onOptionChange: ue, placeholder: f = "Select...", label: p, className: m, id: de, name: h, disabled: g, "aria-label": _, "aria-labelledby": fe, "aria-describedby": pe, "aria-invalid": v, query: y, onQueryChange: me, filterOptions: he = !0, selectedOption: b, renderOption: x, loading: S = !1, loadingMessage: ge = "Loading results…", error: C, onRetry: w, emptyMessage: _e = "No results", footer: T, onOpenChange: ve, flip: ye = !0, ref: E, onBlur: be, ...xe }) {
	t("Combobox", m);
	let D = n(), { open: O, show: Se, close: k, rootRef: A, anchorRef: Ce, triggerRef: we, popupRef: j, labelId: M, triggerId: Te, popupId: N } = i({
		haspopup: "listbox",
		matchWidth: !0,
		disabled: g,
		flip: ye,
		onOpenChange: ve
	}), [P, Ee] = ee({
		value: se,
		defaultValue: ce,
		onChange: le
	}), [De, F] = c(""), [Oe, I] = c(0), [L, ke] = c(() => d.find((e) => e.value === P)), R = s(null), z = s(!1), [, Ae] = re((e) => e + 1, 0);
	function B() {
		z.current = !0, Ae();
	}
	let V = te(), je = de ?? `${V}-search`, H = `${V}-selected`, U = y ?? De, W = d.find((e) => e.value === P) ?? (b?.value === P ? b : void 0) ?? (L?.value === P ? L : void 0), G = W?.label ?? P, K = a("Combobox", p, _, fe), q = K || (p && !_ ? M : void 0), J = he ? d.filter((e) => e.label.toLowerCase().includes(U.toLowerCase())) : d, Y = Math.min(Oe, Math.max(J.length - 1, 0)), X = J[Y]?.disabled ? J.findIndex((e) => !e.disabled) : Y, Z = J[X];
	function Me(e) {
		y === void 0 && F(e), me?.(e), I(0), B();
		let t = j.current?.ownerDocument.getElementById(N);
		t && (t.scrollTop = 0);
	}
	function Q(e) {
		e.disabled || (ke(e), Ee(e.value), ue?.(e), k("select"));
	}
	function Ne(e) {
		if ([
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End"
		].includes(e.key)) {
			e.preventDefault();
			let t = e.key === "ArrowUp" || e.key === "End" ? -1 : 1, n = e.key === "Home" ? 0 : e.key === "End" ? J.length - 1 : X + t;
			for (; n >= 0 && n < J.length && J[n].disabled;) n += t;
			n >= 0 && n < J.length && (I(n), B());
		} else e.key === "Enter" ? (e.preventDefault(), Z && Q(Z)) : e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), k("escape"));
	}
	function $(e) {
		Se(e), y === void 0 && F("");
		let t = (y === void 0 ? d : J).findIndex((e) => e.value === P && !e.disabled);
		I(Math.max(t, 0)), B(), setTimeout(() => R.current?.focus(), 0);
	}
	o(() => {
		g && k("disabled");
	}, [
		g,
		O,
		k
	]), o(() => {
		if (!O || !z.current) return;
		z.current = !1;
		let e = j.current?.ownerDocument, t = e?.getElementById(N), n = e?.getElementById(`${N}-${X}`);
		if (!t || !n) return;
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect(), a = t.offsetHeight ? r.height / t.offsetHeight : 1;
		i.top < r.top ? t.scrollTop -= (r.top - i.top) / a : i.bottom > r.bottom && (t.scrollTop += (i.bottom - r.bottom) / a);
	});
	let Pe = ne(() => r(A, E), [A, E]);
	return /* @__PURE__ */ u("div", {
		...xe,
		className: e("flex flex-col gap-1.5", m),
		ref: Pe,
		onBlur: (e) => {
			be?.(e), !e.defaultPrevented && O && !e.currentTarget.contains(e.relatedTarget) && k("blur");
		},
		children: [
			p && /* @__PURE__ */ l("span", {
				id: M,
				className: "ui-field-label font-label text-xs font-medium",
				children: p
			}),
			h && /* @__PURE__ */ l("input", {
				type: "hidden",
				name: h,
				value: P,
				disabled: g
			}),
			/* @__PURE__ */ u("div", {
				className: "relative",
				ref: Ce,
				children: [
					/* @__PURE__ */ l("button", {
						ref: we,
						id: Te,
						"data-control-size": D,
						type: "button",
						disabled: g,
						"aria-label": _ && G ? `${_} ${G}` : _ ?? (p ? void 0 : f),
						"aria-labelledby": q && `${q} ${H}`,
						"aria-describedby": pe,
						"aria-invalid": v,
						"aria-expanded": O,
						"aria-haspopup": "listbox",
						"aria-controls": O ? N : void 0,
						onClick: () => O ? k("toggle") : $("toggle"),
						onKeyDown: (e) => {
							(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), $("keyboard"));
						},
						className: e("ui-sized-control font-control flex h-7 w-full cursor-pointer items-center rounded-md px-2 pr-7 text-xs", "bg-bg-secondary border-border text-text-primary border", "hover:bg-bg-hover hover:border-border-strong", "transition-colors duration-[100ms] disabled:cursor-not-allowed disabled:opacity-40", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"),
						children: /* @__PURE__ */ l("span", {
							id: H,
							children: W ? W.label : /* @__PURE__ */ l("span", {
								className: "text-text-placeholder",
								children: P || f
							})
						})
					}),
					/* @__PURE__ */ l(ae, {
						"aria-hidden": "true",
						className: e("text-text-tertiary pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 transition-transform", O && "rotate-180")
					}),
					O && /* @__PURE__ */ u("div", {
						ref: j,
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
										ref: R,
										"data-control-size": D,
										"data-has-icon": "true",
										id: je,
										type: "text",
										role: "combobox",
										"aria-labelledby": K,
										"aria-label": _ ?? (p ? `Search ${p}` : "Search options"),
										"aria-expanded": "true",
										"aria-controls": N,
										"aria-activedescendant": Z && !Z.disabled ? `${N}-${X}` : void 0,
										"aria-autocomplete": "list",
										"aria-describedby": pe,
										"aria-invalid": v,
										value: U,
										onChange: (e) => Me(e.target.value),
										onKeyDown: Ne,
										placeholder: "Search...",
										className: "ui-sized-control bg-bg-secondary text-text-primary border-border placeholder:text-text-placeholder focus:border-accent font-control h-7 w-full rounded border pr-2 pl-7 text-xs focus:outline-none"
									})]
								})
							}),
							S && /* @__PURE__ */ l("div", {
								role: "status",
								className: "text-text-tertiary shrink-0 px-3 py-2 text-xs",
								children: ge
							}),
							C && /* @__PURE__ */ u("div", {
								role: "alert",
								className: "text-text-secondary shrink-0 px-3 py-2 text-xs",
								children: [C, w && /* @__PURE__ */ l("button", {
									type: "button",
									onClick: w,
									className: "text-accent-fg ml-2",
									children: "Retry"
								})]
							}),
							/* @__PURE__ */ l("ul", {
								id: N,
								className: "max-h-48 min-h-0 overflow-y-auto py-1",
								role: "listbox",
								"aria-labelledby": K,
								"aria-label": p ?? _ ?? "Options",
								"aria-busy": S,
								children: J.map((t, n) => /* @__PURE__ */ u("li", {
									id: `${N}-${n}`,
									role: "option",
									"data-control-size": D,
									"aria-selected": t.value === P,
									"aria-disabled": t.disabled || void 0,
									onClick: () => Q(t),
									onMouseEnter: () => {
										t.disabled || I(n);
									},
									className: e("font-control flex w-full items-center gap-2 px-3 py-1.5 text-xs", D === "comfortable" && "ui-sized-control", "transition-colors duration-[100ms]", t.disabled ? "text-text-disabled cursor-not-allowed" : "cursor-pointer", !t.disabled && (n === X ? "bg-accent-muted text-accent-fg" : t.value === P ? "text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover")),
									children: [/* @__PURE__ */ l("span", {
										className: "flex-1",
										children: x ? x(t) : t.label
									}), t.value === P && /* @__PURE__ */ l(ie, {
										"aria-hidden": "true",
										className: "h-3 w-3 shrink-0"
									})]
								}, t.value))
							}),
							J.length === 0 && !S && !C && /* @__PURE__ */ l("div", {
								role: "status",
								className: "text-text-tertiary shrink-0 px-3 py-2 text-center text-xs",
								children: _e
							}),
							T && /* @__PURE__ */ l("div", {
								className: "border-border shrink-0 border-t p-1.5",
								children: T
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
