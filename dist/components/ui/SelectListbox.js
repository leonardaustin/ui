import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { mergeRefs as ee } from "../../lib/mergeRefs.js";
import { useSettingLabel as te } from "./useNamedControl.js";
import { findTypeaheadMatch as i, isTypeaheadKey as a } from "../../lib/typeahead.js";
import { InternalBadge as ne } from "./Badge.js";
import { InternalButton as re } from "./InternalButton.js";
import { usePopover as ie } from "../../hooks/usePopover.js";
import { useTypeahead as ae } from "../../hooks/useTypeahead.js";
import { useToolbar as oe } from "../../providers/ToolbarContext.js";
import { checkRequired as se } from "./checkRequired.js";
import { FieldContext as ce, describeField as le } from "./FieldContext.js";
import { FilterButton as ue } from "./FilterButton.js";
import { usePlacedHint as de } from "./placeHint.js";
import { useContext as fe, useEffect as o, useMemo as pe, useRef as s, useState as c } from "react";
import { Fragment as me, jsx as l, jsxs as u } from "react/jsx-runtime";
import { Check as he, ChevronDown as ge, Filter as _e } from "lucide-react";
//#region src/components/ui/SelectListbox.tsx
function ve(e) {
	let t = 0;
	return e.map((e) => {
		let n = t;
		return t += "options" in e ? e.options.length : 1, {
			entry: e,
			firstIndex: n
		};
	});
}
function d(e) {
	return e.flatMap((e) => "options" in e ? e.options : [e]);
}
function ye(e, t) {
	if (!t) return e;
	let n = t.toLocaleLowerCase(), r = (e) => e.label.toLocaleLowerCase().includes(n);
	return e.flatMap((e) => {
		if (!("options" in e)) return r(e) ? [e] : [];
		let t = e.options.filter(r);
		return t.length ? [{
			...e,
			options: t
		}] : [];
	});
}
function f(e) {
	return /* @__PURE__ */ l(p, { ...e });
}
function p(f) {
	let { kind: p, defaultValue: be, options: m = [], value: h, disabled: g, className: xe, fixedWidth: Se, iconOnly: _, multiple: v, ref: Ce, searchable: y, label: b, icon: we, name: Te, hint: Ee, hintPlacement: De, error: x, "aria-label": S, "aria-labelledby": Oe, "aria-describedby": ke, "aria-required": Ae, id: C, onValueChange: je, ...Me } = f;
	n("Select", xe), se("Select", "F1", {
		kind: p,
		options: f.options,
		value: h,
		onValueChange: je
	});
	let w = r(), T = p === "filter", Ne = fe(ce), E = T ? null : Ne, D = T || E?.labelId ? void 0 : b, O = te(T || D || E?.labelId, S, Oe), k = oe();
	T ? (t(k, "Select:outside", "[ui/Select] Use kind=\"filter\" in Toolbar filters (F1). See RULEBOOK.md#f1."), t(!!b?.trim(), "Select:filterLabel", "[ui/Select] kind=\"filter\" requires a label (F1). See RULEBOOK.md#f1.")) : p === "field" && (se("Select", "F6", { name: Te }), t(!k, "Select:inside", "[ui/Select] Use kind=\"filter\" instead of kind=\"field\" in a Toolbar (F1). See RULEBOOK.md#f1."), t(!!E?.labelId || !!D?.trim() || !!S?.trim() || !!O?.trim(), "Select:fieldLabel", "[ui/Select] kind=\"field\" needs a label or FormField. A SettingRow or ARIA name also works (F6). See RULEBOOK.md#f6."));
	let Pe = E?.placeholderLabel, [A, Fe] = c(""), Ie = ye(m, A), j = d(Ie), M = v ? h ?? [] : h == null || T && !h ? [] : [h], N = new Set(M), [P, Le] = c(-1), { open: F, show: I, close: L, rootRef: Re, anchorRef: ze, triggerRef: Be, popupRef: Ve, labelId: He, popupId: R, triggerAria: Ue } = ie({
		haspopup: "listbox",
		matchWidth: !T,
		onOpenChange: (e) => {
			!e && y && Fe("");
		},
		disabled: g
	}), We = pe(() => ee(Ce, Re), [Ce, Re]), z = ae(), B = s(!1), V = s(!1), H = (e) => `${R}-option-${e}`, U = !D && E?.id ? E.labelId : void 0, W = E?.claimLabel, G = D || !O && !U && S, K = O ?? U ?? (G ? He : void 0), q = E?.id ?? C ?? Ue.id;
	o(() => {
		if (U && W) return W();
	}, [U, W]), o(() => {
		g && L("disabled");
	}, [
		g,
		F,
		L
	]);
	let Ge = A ? d(m) : j, J = v ? Ge.filter((e) => N.has(e.value)).map((e) => e.label).join(", ") || void 0 : T || Pe && !h ? void 0 : Ge.find((e) => e.value === h)?.label, Ke = s(!1);
	o(() => {
		Ke.current && !F && z.clear(), Ke.current = F;
	}), o(() => {
		!F || !B.current || (B.current = !1, document.getElementById(H(P))?.scrollIntoView({ block: "nearest" }));
	});
	function qe() {
		let e = j.findIndex((e) => N.has(e.value) && !e.disabled);
		z.clear(), Y(e >= 0 ? e : Z(1)), I();
	}
	function Je(e) {
		if (!(g || e.disabled)) {
			if (f.multiple) {
				f.onValueChange(N.has(e.value) ? f.value.filter((t) => t !== e.value) : [...f.value, e.value]);
				return;
			}
			e.value !== h && f.onValueChange(e.value), L("select");
		}
	}
	function Ye(e) {
		g || V.current && (V.current = !1, e.detail === 0) || (F ? L("toggle") : qe());
	}
	function Y(e) {
		B.current = !0, Le(e);
	}
	function X(e, t) {
		for (let n = e + t; n >= 0 && n < j.length; n += t) if (!j[n].disabled) return n;
		return e;
	}
	function Z(e) {
		let t = X(e === 1 ? -1 : j.length, e);
		return t >= 0 && t < j.length ? t : -1;
	}
	function Xe(e) {
		e.preventDefault();
		let t = z.push(e.key), n = j.map((e) => e.label), r = (e) => !!j[e].disabled;
		if (F || v) {
			F || I();
			let e = i(n, r, P, t);
			e !== -1 && Y(e);
		} else {
			let e = i(n, r, j.findIndex((e) => e.value === h), t);
			e !== -1 && j[e].value !== h && f.onValueChange(j[e].value);
		}
	}
	function Ze(e) {
		Fe(e), Y(d(ye(m, e)).findIndex((e) => !e.disabled));
	}
	function Qe(e) {
		e.key === " " && V.current && e.preventDefault();
	}
	function $e(e) {
		if (!g && !e.nativeEvent.isComposing) {
			if (e.currentTarget instanceof HTMLInputElement) {
				if (e.key === "Tab" && e.shiftKey) {
					e.preventDefault(), L("blur"), Be.current?.focus();
					return;
				}
				if (![
					"ArrowDown",
					"ArrowUp",
					"Enter",
					"Escape"
				].includes(e.key)) return;
			} else if (y && a(e) && e.key !== " ") {
				e.preventDefault(), Ze(e.key), I();
				return;
			}
			if (V.current = !1, e.key === " " && (F || z.active()) && (V.current = !0), a(e) && (e.key !== " " || z.active())) {
				Xe(e);
				return;
			}
			if (!F) {
				(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), qe());
				return;
			}
			switch (e.key) {
				case "ArrowDown":
					e.preventDefault(), Y(X(P, 1));
					break;
				case "ArrowUp":
					e.preventDefault(), Y(X(P, -1));
					break;
				case "Home":
					e.preventDefault();
					{
						let e = Z(1);
						e !== -1 && Y(e);
					}
					break;
				case "End":
					e.preventDefault();
					{
						let e = Z(-1);
						e !== -1 && Y(e);
					}
					break;
				case "Enter":
				case " ": {
					e.preventDefault();
					let t = j[P];
					t && !t.disabled && Je(t);
					break;
				}
				case "Escape":
					e.preventDefault(), L("escape");
					break;
			}
		}
	}
	function et(t, n) {
		return /* @__PURE__ */ u("li", {
			id: H(n),
			role: "option",
			"data-control-size": w,
			"aria-selected": N.has(t.value),
			"aria-disabled": t.disabled || void 0,
			onClick: () => {
				t.disabled || Je(t);
			},
			onMouseEnter: () => {
				t.disabled || Le(n);
			},
			className: e("font-control flex h-7 w-full items-center gap-2 px-3 text-xs", w === "comfortable" && "ui-sized-control", !t.disabled && "cursor-pointer", "transition-colors duration-[100ms]", t.disabled ? "text-text-disabled cursor-not-allowed" : n === P ? "bg-accent-muted text-accent-fg" : N.has(t.value) ? "text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
			children: [/* @__PURE__ */ l("span", {
				className: "flex-1 truncate",
				children: t.label
			}), N.has(t.value) && /* @__PURE__ */ l(he, { className: "h-3 w-3 shrink-0" })]
		}, t.value);
	}
	let tt = ve(Ie), nt = E ? R : C ?? R, rt = Ee ? `${nt}-hint` : void 0, [it, at] = de(Ee, rt, De), ot = x ? `${nt}-error` : void 0, st = F && j[P] && !j[P].disabled ? H(P) : void 0, ct = _ ? re : ue, Q = T && !v && h === be ? 0 : M.length, lt = Q ? b + " (" + Q + ")" : b, ut = {
		...Ue,
		role: y ? void 0 : "combobox",
		disabled: g,
		onClick: Ye,
		onKeyDown: $e,
		onKeyUp: Qe,
		ref: Be,
		"aria-activedescendant": y ? void 0 : st
	}, $ = G && /* @__PURE__ */ l("span", {
		id: He,
		className: e("ui-field-label font-label text-xs font-medium", !D && "sr-only"),
		children: G
	});
	return /* @__PURE__ */ u("div", {
		...Me,
		className: e("flex flex-col gap-1.5", Se && "w-28 shrink-0", xe),
		ref: We,
		children: [
			it,
			f.kind === "field" && (D || x) ? /* @__PURE__ */ u("div", {
				className: "flex items-center justify-between",
				children: [$, x && /* @__PURE__ */ l("p", {
					id: ot,
					className: "text-2xs text-danger-fg",
					children: x
				})]
			}) : $,
			f.kind === "field" && M.map((e) => /* @__PURE__ */ l("input", {
				type: "hidden",
				name: Te,
				value: e,
				disabled: g
			}, e)),
			/* @__PURE__ */ u("div", {
				className: "relative",
				ref: ze,
				onBlur: (e) => {
					e.currentTarget.contains(e.relatedTarget) || L("blur");
				},
				children: [
					T ? /* @__PURE__ */ l(ct, {
						..._ && {
							variant: "secondary",
							hideLabel: !0
						},
						...ut,
						id: q,
						icon: we ?? _e,
						"aria-label": lt,
						className: "ui-active-filter border-control hover:border-control disabled:cursor-not-allowed disabled:opacity-40",
						children: lt
					}) : /* @__PURE__ */ u(me, { children: [/* @__PURE__ */ l("button", {
						type: "button",
						...ut,
						id: q,
						"data-control-size": w,
						"aria-labelledby": K ? `${K} ${q}` : void 0,
						"aria-describedby": le(ke, E?.describedBy, rt, ot),
						"aria-required": E?.required || Ae,
						"aria-invalid": !!x || E?.invalid || void 0,
						className: e("font-control flex w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-control text-text-primary border", "transition-colors duration-[100ms]", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", x && "border-danger", "ui-sized-control h-7 px-2 pr-7", g ? "cursor-not-allowed opacity-40" : "hover:bg-bg-hover"),
						children: J === void 0 ? /* @__PURE__ */ l("span", {
							className: "text-text-placeholder",
							"aria-hidden": "true",
							children: Pe ?? "Select..."
						}) : v ? /* @__PURE__ */ l("span", {
							className: "truncate",
							children: J
						}) : J
					}), /* @__PURE__ */ l(ge, { className: e("text-text-tertiary pointer-events-none absolute top-1/2 h-3 w-3 -translate-y-1/2 transition-transform", "right-2", F && "rotate-180") })] }),
					_ && Q > 0 && /* @__PURE__ */ l(ne, {
						"aria-hidden": !0,
						size: "xs",
						tone: "accent",
						count: Q,
						className: "pointer-events-none absolute top-0 right-0"
					}),
					F && !g && /* @__PURE__ */ u("div", {
						ref: Ve,
						onMouseDown: (e) => {
							e.target instanceof HTMLInputElement || e.preventDefault();
						},
						className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "overflow-hidden", T && "w-48"),
						children: [
							y && /* @__PURE__ */ l("div", {
								className: "border-border border-b p-1.5",
								children: /* @__PURE__ */ l("input", {
									autoFocus: !0,
									type: "search",
									role: "combobox",
									"aria-label": "Search options",
									"aria-controls": R,
									"aria-expanded": !0,
									"aria-autocomplete": "list",
									"aria-activedescendant": st,
									placeholder: "Search…",
									"data-control-size": w,
									className: "ui-text-field ui-sized-control bg-bg-secondary text-text-primary border-control placeholder:text-text-placeholder focus:border-accent font-control h-7 w-full rounded border px-2 text-xs",
									value: A,
									onChange: (e) => Ze(e.currentTarget.value),
									onKeyDown: $e
								})
							}),
							/* @__PURE__ */ l("ul", {
								id: R,
								"aria-multiselectable": v || void 0,
								"aria-labelledby": T ? q : K,
								className: "max-h-48 overflow-y-auto py-1",
								role: "listbox",
								children: tt.map(({ entry: e, firstIndex: t }, n) => "options" in e ? /* @__PURE__ */ u("li", {
									role: "group",
									"aria-label": e.label,
									children: [/* @__PURE__ */ l("div", {
										"aria-hidden": "true",
										className: "text-text-tertiary px-3 py-1 text-2xs font-medium",
										children: e.label
									}), /* @__PURE__ */ l("ul", {
										role: "presentation",
										children: e.options.map((e, n) => et(e, t + n))
									})]
								}, `group-${n}`) : et(e, t))
							}),
							y && !j.length && /* @__PURE__ */ l("p", {
								role: "status",
								className: "text-text-secondary px-3 py-1 text-xs",
								children: "No matches"
							}),
							T && Q > 0 && /* @__PURE__ */ l("button", {
								type: "button",
								className: e("text-accent-fg border-border hover:bg-bg-hover h-7 w-full cursor-pointer border-t text-xs", w === "comfortable" && "ui-touch-target"),
								onClick: () => {
									f.multiple ? f.onValueChange([]) : f.onValueChange(be ?? ""), L("select");
								},
								children: "Clear"
							})
						]
					})
				]
			}),
			at
		]
	});
}
//#endregion
export { p as InternalSelect, f as default };
