import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { mergeRefs as r } from "../../lib/mergeRefs.js";
import { useControlSize as ee } from "../../providers/ControlSizeContext.js";
import { usePopover as te } from "../../hooks/usePopover.js";
import { findTypeaheadMatch as i, isTypeaheadKey as a } from "../../lib/typeahead.js";
import { useTypeahead as ne } from "../../hooks/useTypeahead.js";
import { useToolbar as re } from "../../providers/ToolbarContext.js";
import { checkRequired as ie } from "./checkRequired.js";
import { FieldContext as ae, describeField as oe } from "./FieldContext.js";
import { FilterButton as se } from "./FilterButton.js";
import { useSettingLabel as ce } from "./useNamedControl.js";
import { useContext as le, useEffect as o, useMemo as ue, useRef as s, useState as de } from "react";
import { Fragment as fe, jsx as c, jsxs as l } from "react/jsx-runtime";
import { Check as pe, ChevronDown as me, Filter as he } from "lucide-react";
//#region src/components/ui/SelectListbox.tsx
function ge(e) {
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
function _e(e, t) {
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
	let { kind: f, options: p = [], value: m, disabled: h, className: ve, fixedWidth: ye, multiple: g, ref: be, searchable: _, label: v, icon: xe, name: Se, hint: y, error: b, "aria-label": x, "aria-labelledby": Ce, "aria-describedby": we, "aria-required": Te, id: S, onValueChange: Ee, ...De } = d;
	n("Select", ve), ie("Select", "F1", {
		kind: f,
		options: d.options,
		value: m,
		onValueChange: Ee
	});
	let Oe = ee(), C = f === "filter", ke = le(ae), w = C ? null : ke, T = C || w ? void 0 : v, E = ce(C || T || w?.labelId, x, Ce), D = re();
	C ? (t(D, "Select:outside", "[ui/Select] Use kind=\"filter\" in Toolbar filters (F1). See RULEBOOK.md#f1."), t(!!v?.trim(), "Select:filterLabel", "[ui/Select] kind=\"filter\" requires a label (F1). See RULEBOOK.md#f1.")) : f === "field" && (ie("Select", "F6", { name: Se }), t(!D, "Select:inside", "[ui/Select] Use kind=\"filter\" instead of kind=\"field\" in a Toolbar (F1). See RULEBOOK.md#f1."), t(!!w || !!T?.trim() || !!x?.trim() || !!E?.trim(), "Select:fieldLabel", "[ui/Select] kind=\"field\" needs a label or FormField. A SettingRow or ARIA name also works (F6). See RULEBOOK.md#f6."));
	let O = w?.placeholderLabel, [k, A] = de(""), j = _e(p, k), M = u(j), N = g ? m ?? [] : m == null || C && !m ? [] : [m], P = new Set(N), [F, Ae] = de(-1), { open: I, show: L, close: R, rootRef: je, anchorRef: Me, triggerRef: Ne, popupRef: Pe, labelId: Fe, popupId: z, triggerAria: Ie } = te({
		haspopup: "listbox",
		matchWidth: !C,
		onOpenChange: (e) => {
			!e && _ && A("");
		},
		disabled: h
	}), Le = ue(() => r(be, je), [be, je]), B = ne(), V = s(!1), H = s(!1), U = (e) => `${z}-option-${e}`, W = !T && w?.id ? w.labelId : void 0, G = w?.claimLabel, K = T || !E && !W && x, q = E ?? W ?? (K ? Fe : void 0), J = w?.id ?? S ?? Ie.id;
	o(() => {
		if (W && G) return G();
	}, [W, G]), o(() => {
		h && R("disabled");
	}, [
		h,
		I,
		R
	]);
	let Re = k ? u(p) : M, Y = g ? Re.filter((e) => P.has(e.value)).map((e) => e.label).join(", ") || void 0 : C || O && !m ? void 0 : Re.find((e) => e.value === m)?.label, ze = s(!1);
	o(() => {
		ze.current && !I && B.clear(), ze.current = I;
	}), o(() => {
		!I || !V.current || (V.current = !1, document.getElementById(U(F))?.scrollIntoView({ block: "nearest" }));
	});
	function Be() {
		let e = M.findIndex((e) => P.has(e.value) && !e.disabled);
		B.clear(), Z(e >= 0 ? e : $(1)), L();
	}
	function X(e) {
		if (!(h || e.disabled)) {
			if (d.multiple) {
				d.onValueChange(P.has(e.value) ? d.value.filter((t) => t !== e.value) : [...d.value, e.value]);
				return;
			}
			d.onValueChange(e.value), R("select");
		}
	}
	function Ve(e) {
		h || H.current && (H.current = !1, e.detail === 0) || (I ? R("toggle") : Be());
	}
	function Z(e) {
		V.current = !0, Ae(e);
	}
	function Q(e, t) {
		for (let n = e + t; n >= 0 && n < M.length; n += t) if (!M[n].disabled) return n;
		return e;
	}
	function $(e) {
		let t = Q(e === 1 ? -1 : M.length, e);
		return t >= 0 && t < M.length ? t : -1;
	}
	function He(e) {
		e.preventDefault();
		let t = B.push(e.key), n = M.map((e) => e.label), r = (e) => !!M[e].disabled;
		if (I || g) {
			I || L();
			let e = i(n, r, F, t);
			e !== -1 && Z(e);
		} else {
			let e = i(n, r, M.findIndex((e) => e.value === m), t);
			e !== -1 && M[e].value !== m && d.onValueChange(M[e].value);
		}
	}
	function Ue(e) {
		A(e), Z(u(_e(p, e)).findIndex((e) => !e.disabled));
	}
	function We(e) {
		e.key === " " && H.current && e.preventDefault();
	}
	function Ge(e) {
		if (!h && !e.nativeEvent.isComposing) {
			if (e.currentTarget instanceof HTMLInputElement) {
				if (e.key === "Tab" && e.shiftKey) {
					e.preventDefault(), R("blur"), Ne.current?.focus();
					return;
				}
				if (![
					"ArrowDown",
					"ArrowUp",
					"Enter",
					"Escape"
				].includes(e.key)) return;
			} else if (_ && a(e) && e.key !== " ") {
				e.preventDefault(), Ue(e.key), L();
				return;
			}
			if (H.current = !1, e.key === " " && (I || B.active()) && (H.current = !0), a(e) && (e.key !== " " || B.active())) {
				He(e);
				return;
			}
			if (!I) {
				(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), Be());
				return;
			}
			switch (e.key) {
				case "ArrowDown":
					e.preventDefault(), Z(Q(F, 1));
					break;
				case "ArrowUp":
					e.preventDefault(), Z(Q(F, -1));
					break;
				case "Home":
					e.preventDefault();
					{
						let e = $(1);
						e !== -1 && Z(e);
					}
					break;
				case "End":
					e.preventDefault();
					{
						let e = $(-1);
						e !== -1 && Z(e);
					}
					break;
				case "Enter":
				case " ": {
					e.preventDefault();
					let t = M[F];
					t && !t.disabled && X(t);
					break;
				}
				case "Escape":
					e.preventDefault(), R("escape");
					break;
			}
		}
	}
	function Ke(t, n) {
		return /* @__PURE__ */ l("li", {
			id: U(n),
			role: "option",
			"aria-selected": P.has(t.value),
			"aria-disabled": t.disabled || void 0,
			onClick: () => {
				t.disabled || X(t);
			},
			onMouseEnter: () => {
				t.disabled || Ae(n);
			},
			className: e("font-control flex h-7 w-full items-center gap-2 px-3 text-xs", !t.disabled && "cursor-pointer", "transition-colors duration-[100ms]", t.disabled ? "text-text-disabled cursor-not-allowed" : n === F ? "bg-accent-muted text-accent-fg" : P.has(t.value) ? "text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
			children: [/* @__PURE__ */ c("span", {
				className: "flex-1 truncate",
				children: t.label
			}), P.has(t.value) && /* @__PURE__ */ c(pe, { className: "h-3 w-3 shrink-0" })]
		}, t.value);
	}
	let qe = ge(j), Je = w ? z : S ?? z, Ye = y ? `${Je}-hint` : void 0, Xe = b ? `${Je}-error` : void 0, Ze = I && M[F] && !M[F].disabled ? U(F) : void 0, Qe = N.length ? v + " (" + N.length + ")" : v, $e = {
		...Ie,
		role: _ ? void 0 : "combobox",
		disabled: h,
		onClick: Ve,
		onKeyDown: Ge,
		onKeyUp: We,
		ref: Ne,
		"aria-activedescendant": _ ? void 0 : Ze
	}, et = K && /* @__PURE__ */ c("span", {
		id: Fe,
		className: e("ui-field-label font-label text-xs font-medium", !T && "sr-only"),
		children: K
	});
	return /* @__PURE__ */ l("div", {
		...De,
		className: e("flex flex-col gap-1.5", ye && "w-28 shrink-0", ve),
		ref: Le,
		children: [
			y && /* @__PURE__ */ c("p", {
				id: Ye,
				className: "text-text-secondary text-xs",
				children: y
			}),
			d.kind === "field" && (T || b) ? /* @__PURE__ */ l("div", {
				className: "flex items-center justify-between",
				children: [et, b && /* @__PURE__ */ c("p", {
					id: Xe,
					className: "text-2xs text-danger-fg",
					children: b
				})]
			}) : et,
			d.kind === "field" && N.map((e) => /* @__PURE__ */ c("input", {
				type: "hidden",
				name: Se,
				value: e,
				disabled: h
			}, e)),
			/* @__PURE__ */ l("div", {
				className: "relative",
				ref: Me,
				onBlur: (e) => {
					e.currentTarget.contains(e.relatedTarget) || R("blur");
				},
				children: [C ? /* @__PURE__ */ c(se, {
					...$e,
					id: J,
					icon: xe ?? he,
					"aria-label": Qe,
					className: "ui-active-filter disabled:cursor-not-allowed disabled:opacity-40",
					children: Qe
				}) : /* @__PURE__ */ l(fe, { children: [/* @__PURE__ */ c("button", {
					type: "button",
					...$e,
					id: J,
					"data-control-size": Oe,
					"aria-labelledby": q ? `${q} ${J}` : void 0,
					"aria-describedby": oe(we, w?.describedBy, Ye, Xe),
					"aria-required": w?.required || Te,
					"aria-invalid": !!b || w?.invalid || void 0,
					className: e("font-control flex w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-border text-text-primary border", "transition-colors duration-[100ms]", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", b && "border-danger", "ui-sized-control h-7 px-2 pr-7", h ? "cursor-not-allowed opacity-40" : "hover:bg-bg-hover hover:border-border-strong"),
					children: Y === void 0 ? /* @__PURE__ */ c("span", {
						className: "text-text-placeholder",
						"aria-hidden": "true",
						children: O ?? "Select..."
					}) : g ? /* @__PURE__ */ c("span", {
						className: "truncate",
						children: Y
					}) : Y
				}), /* @__PURE__ */ c(me, { className: e("text-text-tertiary pointer-events-none absolute top-1/2 h-3 w-3 -translate-y-1/2 transition-transform", "right-2", I && "rotate-180") })] }), I && !h && /* @__PURE__ */ l("div", {
					ref: Pe,
					onMouseDown: (e) => {
						e.target instanceof HTMLInputElement || e.preventDefault();
					},
					className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "overflow-hidden", C && "w-48"),
					children: [
						_ && /* @__PURE__ */ c("input", {
							autoFocus: !0,
							type: "search",
							role: "combobox",
							"aria-label": "Search options",
							"aria-controls": z,
							"aria-expanded": !0,
							"aria-autocomplete": "list",
							"aria-activedescendant": Ze,
							placeholder: "Search…",
							className: "font-control border-border h-7 w-full border-b px-3 text-xs",
							value: k,
							onChange: (e) => Ue(e.currentTarget.value),
							onKeyDown: Ge
						}),
						/* @__PURE__ */ c("ul", {
							id: z,
							"aria-multiselectable": g || void 0,
							"aria-labelledby": C ? J : q,
							className: "max-h-48 overflow-y-auto py-1",
							role: "listbox",
							children: qe.map(({ entry: e, firstIndex: t }, n) => "options" in e ? /* @__PURE__ */ l("li", {
								role: "group",
								"aria-label": e.label,
								children: [/* @__PURE__ */ c("div", {
									"aria-hidden": "true",
									className: "text-text-tertiary px-3 py-1 text-2xs font-medium",
									children: e.label
								}), /* @__PURE__ */ c("ul", {
									role: "presentation",
									children: e.options.map((e, n) => Ke(e, t + n))
								})]
							}, `group-${n}`) : Ke(e, t))
						}),
						_ && !M.length && /* @__PURE__ */ c("p", {
							role: "status",
							className: "text-text-secondary px-3 py-1 text-xs",
							children: "No matches"
						}),
						C && N.length > 0 && /* @__PURE__ */ c("button", {
							type: "button",
							className: "text-accent-fg border-border hover:bg-bg-hover h-7 w-full cursor-pointer border-t text-xs",
							onClick: () => {
								d.multiple ? d.onValueChange([]) : d.onValueChange(""), R("select");
							},
							children: "Clear"
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { f as InternalSelect, d as default };
