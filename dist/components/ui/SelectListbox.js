import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { mergeRefs as ee } from "../../lib/mergeRefs.js";
import { findTypeaheadMatch as i, isTypeaheadKey as a } from "../../lib/typeahead.js";
import { InternalBadge as te } from "./Badge.js";
import { InternalButton as ne } from "./InternalButton.js";
import { usePopover as re } from "../../hooks/usePopover.js";
import { useTypeahead as ie } from "../../hooks/useTypeahead.js";
import { useToolbar as ae } from "../../providers/ToolbarContext.js";
import { checkRequired as oe } from "./checkRequired.js";
import { FieldContext as se, describeField as ce } from "./FieldContext.js";
import { FilterButton as le } from "./FilterButton.js";
import { useSettingLabel as ue } from "./useNamedControl.js";
import { useContext as de, useEffect as o, useMemo as fe, useRef as s, useState as pe } from "react";
import { Fragment as me, jsx as c, jsxs as l } from "react/jsx-runtime";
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
function u(e) {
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
function d(e) {
	return /* @__PURE__ */ c(f, { ...e });
}
function f(d) {
	let { kind: f, defaultValue: be, options: p = [], value: m, disabled: h, className: xe, fixedWidth: Se, iconOnly: g, multiple: _, ref: Ce, searchable: v, label: y, icon: we, name: b, hint: x, error: S, "aria-label": C, "aria-labelledby": Te, "aria-describedby": Ee, "aria-required": De, id: Oe, onValueChange: ke, ...Ae } = d;
	n("Select", xe), oe("Select", "F1", {
		kind: f,
		options: d.options,
		value: m,
		onValueChange: ke
	});
	let w = r(), T = f === "filter", je = de(se), E = T ? null : je, D = T || E?.labelId ? void 0 : y, O = ue(T || D || E?.labelId, C, Te), Me = ae();
	T ? (t(Me, "Select:outside", "[ui/Select] Use kind=\"filter\" in Toolbar filters (F1). See RULEBOOK.md#f1."), t(!!y?.trim(), "Select:filterLabel", "[ui/Select] kind=\"filter\" requires a label (F1). See RULEBOOK.md#f1.")) : f === "field" && (oe("Select", "F6", { name: b }), t(!Me, "Select:inside", "[ui/Select] Use kind=\"filter\" instead of kind=\"field\" in a Toolbar (F1). See RULEBOOK.md#f1."), t(!!E?.labelId || !!D?.trim() || !!C?.trim() || !!O?.trim(), "Select:fieldLabel", "[ui/Select] kind=\"field\" needs a label or FormField. A SettingRow or ARIA name also works (F6). See RULEBOOK.md#f6."));
	let Ne = E?.placeholderLabel, [k, Pe] = pe(""), Fe = ye(p, k), A = u(Fe), j = _ ? m ?? [] : m == null || T && !m ? [] : [m], M = new Set(j), [N, Ie] = pe(-1), { open: P, show: F, close: I, rootRef: Le, anchorRef: Re, triggerRef: ze, popupRef: Be, labelId: Ve, popupId: L, triggerAria: R } = re({
		haspopup: "listbox",
		matchWidth: !T,
		onOpenChange: (e) => {
			!e && v && Pe("");
		},
		disabled: h
	}), He = fe(() => ee(Ce, Le), [Ce, Le]), z = ie(), B = s(!1), V = s(!1), H = (e) => `${L}-option-${e}`, U = !D && E?.id ? E.labelId : void 0, W = E?.claimLabel, G = D || !O && !U && C, K = O ?? U ?? (G ? Ve : void 0), q = E?.id ?? Oe ?? R.id;
	o(() => {
		if (U && W) return W();
	}, [U, W]), o(() => {
		h && I("disabled");
	}, [
		h,
		P,
		I
	]);
	let Ue = k ? u(p) : A, J = _ ? Ue.filter((e) => M.has(e.value)).map((e) => e.label).join(", ") || void 0 : T || Ne && !m ? void 0 : Ue.find((e) => e.value === m)?.label, We = s(!1);
	o(() => {
		We.current && !P && z.clear(), We.current = P;
	}), o(() => {
		!P || !B.current || (B.current = !1, document.getElementById(H(N))?.scrollIntoView({ block: "nearest" }));
	});
	function Ge() {
		let e = A.findIndex((e) => M.has(e.value) && !e.disabled);
		z.clear(), Y(e >= 0 ? e : Z(1)), F();
	}
	function Ke(e) {
		if (!(h || e.disabled)) {
			if (d.multiple) {
				d.onValueChange(M.has(e.value) ? d.value.filter((t) => t !== e.value) : [...d.value, e.value]);
				return;
			}
			e.value !== m && d.onValueChange(e.value), I("select");
		}
	}
	function qe(e) {
		h || V.current && (V.current = !1, e.detail === 0) || (P ? I("toggle") : Ge());
	}
	function Y(e) {
		B.current = !0, Ie(e);
	}
	function X(e, t) {
		for (let n = e + t; n >= 0 && n < A.length; n += t) if (!A[n].disabled) return n;
		return e;
	}
	function Z(e) {
		let t = X(e === 1 ? -1 : A.length, e);
		return t >= 0 && t < A.length ? t : -1;
	}
	function Je(e) {
		e.preventDefault();
		let t = z.push(e.key), n = A.map((e) => e.label), r = (e) => !!A[e].disabled;
		if (P || _) {
			P || F();
			let e = i(n, r, N, t);
			e !== -1 && Y(e);
		} else {
			let e = i(n, r, A.findIndex((e) => e.value === m), t);
			e !== -1 && A[e].value !== m && d.onValueChange(A[e].value);
		}
	}
	function Ye(e) {
		Pe(e), Y(u(ye(p, e)).findIndex((e) => !e.disabled));
	}
	function Xe(e) {
		e.key === " " && V.current && e.preventDefault();
	}
	function Ze(e) {
		if (!h && !e.nativeEvent.isComposing) {
			if (e.currentTarget instanceof HTMLInputElement) {
				if (e.key === "Tab" && e.shiftKey) {
					e.preventDefault(), I("blur"), ze.current?.focus();
					return;
				}
				if (![
					"ArrowDown",
					"ArrowUp",
					"Enter",
					"Escape"
				].includes(e.key)) return;
			} else if (v && a(e) && e.key !== " ") {
				e.preventDefault(), Ye(e.key), F();
				return;
			}
			if (V.current = !1, e.key === " " && (P || z.active()) && (V.current = !0), a(e) && (e.key !== " " || z.active())) {
				Je(e);
				return;
			}
			if (!P) {
				(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), Ge());
				return;
			}
			switch (e.key) {
				case "ArrowDown":
					e.preventDefault(), Y(X(N, 1));
					break;
				case "ArrowUp":
					e.preventDefault(), Y(X(N, -1));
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
					let t = A[N];
					t && !t.disabled && Ke(t);
					break;
				}
				case "Escape":
					e.preventDefault(), I("escape");
					break;
			}
		}
	}
	function Qe(t, n) {
		return /* @__PURE__ */ l("li", {
			id: H(n),
			role: "option",
			"data-control-size": w,
			"aria-selected": M.has(t.value),
			"aria-disabled": t.disabled || void 0,
			onClick: () => {
				t.disabled || Ke(t);
			},
			onMouseEnter: () => {
				t.disabled || Ie(n);
			},
			className: e("font-control flex h-7 w-full items-center gap-2 px-3 text-xs", w === "comfortable" && "ui-sized-control", !t.disabled && "cursor-pointer", "transition-colors duration-[100ms]", t.disabled ? "text-text-disabled cursor-not-allowed" : n === N ? "bg-accent-muted text-accent-fg" : M.has(t.value) ? "text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
			children: [/* @__PURE__ */ c("span", {
				className: "flex-1 truncate",
				children: t.label
			}), M.has(t.value) && /* @__PURE__ */ c(he, { className: "h-3 w-3 shrink-0" })]
		}, t.value);
	}
	let $e = ve(Fe), Q = E ? L : Oe ?? L, et = x ? `${Q}-hint` : void 0, tt = S ? `${Q}-error` : void 0, nt = P && A[N] && !A[N].disabled ? H(N) : void 0, rt = g ? ne : le, $ = T && !_ && m === be ? 0 : j.length, it = $ ? y + " (" + $ + ")" : y, at = {
		...R,
		role: v ? void 0 : "combobox",
		disabled: h,
		onClick: qe,
		onKeyDown: Ze,
		onKeyUp: Xe,
		ref: ze,
		"aria-activedescendant": v ? void 0 : nt
	}, ot = G && /* @__PURE__ */ c("span", {
		id: Ve,
		className: e("ui-field-label font-label text-xs font-medium", !D && "sr-only"),
		children: G
	});
	return /* @__PURE__ */ l("div", {
		...Ae,
		className: e("flex flex-col gap-1.5", Se && "w-28 shrink-0", xe),
		ref: He,
		children: [
			x && /* @__PURE__ */ c("p", {
				id: et,
				className: "text-text-secondary text-xs",
				children: x
			}),
			d.kind === "field" && (D || S) ? /* @__PURE__ */ l("div", {
				className: "flex items-center justify-between",
				children: [ot, S && /* @__PURE__ */ c("p", {
					id: tt,
					className: "text-2xs text-danger-fg",
					children: S
				})]
			}) : ot,
			d.kind === "field" && j.map((e) => /* @__PURE__ */ c("input", {
				type: "hidden",
				name: b,
				value: e,
				disabled: h
			}, e)),
			/* @__PURE__ */ l("div", {
				className: "relative",
				ref: Re,
				onBlur: (e) => {
					e.currentTarget.contains(e.relatedTarget) || I("blur");
				},
				children: [
					T ? /* @__PURE__ */ c(rt, {
						...g && {
							variant: "secondary",
							hideLabel: !0
						},
						...at,
						id: q,
						icon: we ?? _e,
						"aria-label": it,
						className: "ui-active-filter disabled:cursor-not-allowed disabled:opacity-40",
						children: it
					}) : /* @__PURE__ */ l(me, { children: [/* @__PURE__ */ c("button", {
						type: "button",
						...at,
						id: q,
						"data-control-size": w,
						"aria-labelledby": K ? `${K} ${q}` : void 0,
						"aria-describedby": ce(Ee, E?.describedBy, et, tt),
						"aria-required": E?.required || De,
						"aria-invalid": !!S || E?.invalid || void 0,
						className: e("font-control flex w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-border text-text-primary border", "transition-colors duration-[100ms]", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", S && "border-danger", "ui-sized-control h-7 px-2 pr-7", h ? "cursor-not-allowed opacity-40" : "hover:bg-bg-hover hover:border-border-strong"),
						children: J === void 0 ? /* @__PURE__ */ c("span", {
							className: "text-text-placeholder",
							"aria-hidden": "true",
							children: Ne ?? "Select..."
						}) : _ ? /* @__PURE__ */ c("span", {
							className: "truncate",
							children: J
						}) : J
					}), /* @__PURE__ */ c(ge, { className: e("text-text-tertiary pointer-events-none absolute top-1/2 h-3 w-3 -translate-y-1/2 transition-transform", "right-2", P && "rotate-180") })] }),
					g && $ > 0 && /* @__PURE__ */ c(te, {
						"aria-hidden": !0,
						size: "xs",
						tone: "accent",
						count: $,
						className: "pointer-events-none absolute top-0 right-0"
					}),
					P && !h && /* @__PURE__ */ l("div", {
						ref: Be,
						onMouseDown: (e) => {
							e.target instanceof HTMLInputElement || e.preventDefault();
						},
						className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "overflow-hidden", T && "w-48"),
						children: [
							v && /* @__PURE__ */ c("input", {
								autoFocus: !0,
								type: "search",
								role: "combobox",
								"aria-label": "Search options",
								"aria-controls": L,
								"aria-expanded": !0,
								"aria-autocomplete": "list",
								"aria-activedescendant": nt,
								placeholder: "Search…",
								"data-control-size": w,
								className: e("font-control border-border h-7 w-full border-b px-3 text-xs", w === "comfortable" && "ui-sized-control"),
								value: k,
								onChange: (e) => Ye(e.currentTarget.value),
								onKeyDown: Ze
							}),
							/* @__PURE__ */ c("ul", {
								id: L,
								"aria-multiselectable": _ || void 0,
								"aria-labelledby": T ? q : K,
								className: "max-h-48 overflow-y-auto py-1",
								role: "listbox",
								children: $e.map(({ entry: e, firstIndex: t }, n) => "options" in e ? /* @__PURE__ */ l("li", {
									role: "group",
									"aria-label": e.label,
									children: [/* @__PURE__ */ c("div", {
										"aria-hidden": "true",
										className: "text-text-tertiary px-3 py-1 text-2xs font-medium",
										children: e.label
									}), /* @__PURE__ */ c("ul", {
										role: "presentation",
										children: e.options.map((e, n) => Qe(e, t + n))
									})]
								}, `group-${n}`) : Qe(e, t))
							}),
							v && !A.length && /* @__PURE__ */ c("p", {
								role: "status",
								className: "text-text-secondary px-3 py-1 text-xs",
								children: "No matches"
							}),
							T && $ > 0 && /* @__PURE__ */ c("button", {
								type: "button",
								className: e("text-accent-fg border-border hover:bg-bg-hover h-7 w-full cursor-pointer border-t text-xs", w === "comfortable" && "ui-touch-target"),
								onClick: () => {
									d.multiple ? d.onValueChange([]) : d.onValueChange(be ?? ""), I("select");
								},
								children: "Clear"
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
export { f as InternalSelect, d as default };
