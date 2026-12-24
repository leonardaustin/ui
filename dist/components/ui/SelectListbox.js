import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { mergeRefs as ee } from "../../lib/mergeRefs.js";
import { findTypeaheadMatch as te, isTypeaheadKey as i } from "../../lib/typeahead.js";
import { InternalBadge as ne } from "./Badge.js";
import { InternalButton as re } from "./InternalButton.js";
import { usePopover as ie } from "../../hooks/usePopover.js";
import { useTypeahead as ae } from "../../hooks/useTypeahead.js";
import { useToolbar as oe } from "../../providers/ToolbarContext.js";
import { checkRequired as se } from "./checkRequired.js";
import { FieldContext as ce, describeField as le } from "./FieldContext.js";
import { FilterButton as ue } from "./FilterButton.js";
import { usePlacedHint as de } from "./placeHint.js";
import { useSettingLabel as fe } from "./useNamedControl.js";
import { useContext as pe, useEffect as a, useMemo as me, useRef as o, useState as he } from "react";
import { Fragment as ge, jsx as s, jsxs as c } from "react/jsx-runtime";
import { Check as _e, ChevronDown as ve, Filter as ye } from "lucide-react";
//#region src/components/ui/SelectListbox.tsx
function be(e) {
	let t = 0;
	return e.map((e) => {
		let n = t;
		return t += "options" in e ? e.options.length : 1, {
			entry: e,
			firstIndex: n
		};
	});
}
function l(e) {
	return e.flatMap((e) => "options" in e ? e.options : [e]);
}
function xe(e, t) {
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
function u(e) {
	return /* @__PURE__ */ s(d, { ...e });
}
function d(u) {
	let { kind: d, defaultValue: Se, options: f = [], value: p, disabled: m, className: h, fixedWidth: Ce, iconOnly: g, multiple: _, ref: we, searchable: v, label: y, icon: Te, name: b, hint: Ee, hintPlacement: De, error: x, "aria-label": S, "aria-labelledby": Oe, "aria-describedby": ke, "aria-required": Ae, id: je, onValueChange: Me, ...Ne } = u;
	n("Select", h), se("Select", "F1", {
		kind: d,
		options: u.options,
		value: p,
		onValueChange: Me
	});
	let C = r(), w = d === "filter", Pe = pe(ce), T = w ? null : Pe, E = w || T?.labelId ? void 0 : y, D = fe(w || E || T?.labelId, S, Oe), Fe = oe();
	w ? (t(Fe, "Select:outside", "[ui/Select] Use kind=\"filter\" in Toolbar filters (F1). See RULEBOOK.md#f1."), t(!!y?.trim(), "Select:filterLabel", "[ui/Select] kind=\"filter\" requires a label (F1). See RULEBOOK.md#f1.")) : d === "field" && (se("Select", "F6", { name: b }), t(!Fe, "Select:inside", "[ui/Select] Use kind=\"filter\" instead of kind=\"field\" in a Toolbar (F1). See RULEBOOK.md#f1."), t(!!T?.labelId || !!E?.trim() || !!S?.trim() || !!D?.trim(), "Select:fieldLabel", "[ui/Select] kind=\"field\" needs a label or FormField. A SettingRow or ARIA name also works (F6). See RULEBOOK.md#f6."));
	let Ie = T?.placeholderLabel, [O, Le] = he(""), Re = xe(f, O), k = l(Re), A = _ ? p ?? [] : p == null || w && !p ? [] : [p], j = new Set(A), [M, ze] = he(-1), { open: N, show: P, close: F, rootRef: Be, anchorRef: Ve, triggerRef: He, popupRef: Ue, labelId: I, popupId: L, triggerAria: R } = ie({
		haspopup: "listbox",
		matchWidth: !w,
		onOpenChange: (e) => {
			!e && v && Le("");
		},
		disabled: m
	}), We = me(() => ee(we, Be), [we, Be]), z = ae(), B = o(!1), V = o(!1), H = (e) => `${L}-option-${e}`, U = !E && T?.id ? T.labelId : void 0, W = T?.claimLabel, G = E || !D && !U && S, K = D ?? U ?? (G ? I : void 0), q = T?.id ?? je ?? R.id;
	a(() => {
		if (U && W) return W();
	}, [U, W]), a(() => {
		m && F("disabled");
	}, [
		m,
		N,
		F
	]);
	let Ge = O ? l(f) : k, J = _ ? Ge.filter((e) => j.has(e.value)).map((e) => e.label).join(", ") || void 0 : w || Ie && !p ? void 0 : Ge.find((e) => e.value === p)?.label, Ke = o(!1);
	a(() => {
		Ke.current && !N && z.clear(), Ke.current = N;
	}), a(() => {
		!N || !B.current || (B.current = !1, document.getElementById(H(M))?.scrollIntoView({ block: "nearest" }));
	});
	function qe() {
		let e = k.findIndex((e) => j.has(e.value) && !e.disabled);
		z.clear(), Y(e >= 0 ? e : Z(1)), P();
	}
	function Je(e) {
		if (!(m || e.disabled)) {
			if (u.multiple) {
				u.onValueChange(j.has(e.value) ? u.value.filter((t) => t !== e.value) : [...u.value, e.value]);
				return;
			}
			e.value !== p && u.onValueChange(e.value), F("select");
		}
	}
	function Ye(e) {
		m || V.current && (V.current = !1, e.detail === 0) || (N ? F("toggle") : qe());
	}
	function Y(e) {
		B.current = !0, ze(e);
	}
	function X(e, t) {
		for (let n = e + t; n >= 0 && n < k.length; n += t) if (!k[n].disabled) return n;
		return e;
	}
	function Z(e) {
		let t = X(e === 1 ? -1 : k.length, e);
		return t >= 0 && t < k.length ? t : -1;
	}
	function Xe(e) {
		e.preventDefault();
		let t = z.push(e.key), n = k.map((e) => e.label), r = (e) => !!k[e].disabled;
		if (N || _) {
			N || P();
			let e = te(n, r, M, t);
			e !== -1 && Y(e);
		} else {
			let e = te(n, r, k.findIndex((e) => e.value === p), t);
			e !== -1 && k[e].value !== p && u.onValueChange(k[e].value);
		}
	}
	function Ze(e) {
		Le(e), Y(l(xe(f, e)).findIndex((e) => !e.disabled));
	}
	function Qe(e) {
		e.key === " " && V.current && e.preventDefault();
	}
	function $e(e) {
		if (!m && !e.nativeEvent.isComposing) {
			if (e.currentTarget instanceof HTMLInputElement) {
				if (e.key === "Tab" && e.shiftKey) {
					e.preventDefault(), F("blur"), He.current?.focus();
					return;
				}
				if (![
					"ArrowDown",
					"ArrowUp",
					"Enter",
					"Escape"
				].includes(e.key)) return;
			} else if (v && i(e) && e.key !== " ") {
				e.preventDefault(), Ze(e.key), P();
				return;
			}
			if (V.current = !1, e.key === " " && (N || z.active()) && (V.current = !0), i(e) && (e.key !== " " || z.active())) {
				Xe(e);
				return;
			}
			if (!N) {
				(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), qe());
				return;
			}
			switch (e.key) {
				case "ArrowDown":
					e.preventDefault(), Y(X(M, 1));
					break;
				case "ArrowUp":
					e.preventDefault(), Y(X(M, -1));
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
					let t = k[M];
					t && !t.disabled && Je(t);
					break;
				}
				case "Escape":
					e.preventDefault(), F("escape");
					break;
			}
		}
	}
	function et(t, n) {
		return /* @__PURE__ */ c("li", {
			id: H(n),
			role: "option",
			"data-control-size": C,
			"aria-selected": j.has(t.value),
			"aria-disabled": t.disabled || void 0,
			onClick: () => {
				t.disabled || Je(t);
			},
			onMouseEnter: () => {
				t.disabled || ze(n);
			},
			className: e("font-control flex h-7 w-full items-center gap-2 px-3 text-xs", C === "comfortable" && "ui-sized-control", !t.disabled && "cursor-pointer", "transition-colors duration-[100ms]", t.disabled ? "text-text-disabled cursor-not-allowed" : n === M ? "bg-accent-muted text-accent-fg" : j.has(t.value) ? "text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
			children: [/* @__PURE__ */ s("span", {
				className: "flex-1 truncate",
				children: t.label
			}), j.has(t.value) && /* @__PURE__ */ s(_e, { className: "h-3 w-3 shrink-0" })]
		}, t.value);
	}
	let tt = be(Re), Q = T ? L : je ?? L, nt = Ee ? `${Q}-hint` : void 0, [rt, it] = de(Ee, nt, De), at = x ? `${Q}-error` : void 0, ot = N && k[M] && !k[M].disabled ? H(M) : void 0, st = g ? re : ue, $ = w && !_ && p === Se ? 0 : A.length, ct = $ ? y + " (" + $ + ")" : y, lt = {
		...R,
		role: v ? void 0 : "combobox",
		disabled: m,
		onClick: Ye,
		onKeyDown: $e,
		onKeyUp: Qe,
		ref: He,
		"aria-activedescendant": v ? void 0 : ot
	}, ut = G && /* @__PURE__ */ s("span", {
		id: I,
		className: e("ui-field-label font-label text-xs font-medium", !E && "sr-only"),
		children: G
	});
	return /* @__PURE__ */ c("div", {
		...Ne,
		className: e("flex flex-col gap-1.5", Ce && "w-28 shrink-0", h),
		ref: We,
		children: [
			rt,
			u.kind === "field" && (E || x) ? /* @__PURE__ */ c("div", {
				className: "flex items-center justify-between",
				children: [ut, x && /* @__PURE__ */ s("p", {
					id: at,
					className: "text-2xs text-danger-fg",
					children: x
				})]
			}) : ut,
			u.kind === "field" && A.map((e) => /* @__PURE__ */ s("input", {
				type: "hidden",
				name: b,
				value: e,
				disabled: m
			}, e)),
			/* @__PURE__ */ c("div", {
				className: "relative",
				ref: Ve,
				onBlur: (e) => {
					e.currentTarget.contains(e.relatedTarget) || F("blur");
				},
				children: [
					w ? /* @__PURE__ */ s(st, {
						...g && {
							variant: "secondary",
							hideLabel: !0
						},
						...lt,
						id: q,
						icon: Te ?? ye,
						"aria-label": ct,
						className: "ui-active-filter border-control hover:border-control disabled:cursor-not-allowed disabled:opacity-40",
						children: ct
					}) : /* @__PURE__ */ c(ge, { children: [/* @__PURE__ */ s("button", {
						type: "button",
						...lt,
						id: q,
						"data-control-size": C,
						"aria-labelledby": K ? `${K} ${q}` : void 0,
						"aria-describedby": le(ke, T?.describedBy, nt, at),
						"aria-required": T?.required || Ae,
						"aria-invalid": !!x || T?.invalid || void 0,
						className: e("font-control flex w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-control text-text-primary border", "transition-colors duration-[100ms]", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", x && "border-danger", "ui-sized-control h-7 px-2 pr-7", m ? "cursor-not-allowed opacity-40" : "hover:bg-bg-hover"),
						children: J === void 0 ? /* @__PURE__ */ s("span", {
							className: "text-text-placeholder",
							"aria-hidden": "true",
							children: Ie ?? "Select..."
						}) : _ ? /* @__PURE__ */ s("span", {
							className: "truncate",
							children: J
						}) : J
					}), /* @__PURE__ */ s(ve, { className: e("text-text-tertiary pointer-events-none absolute top-1/2 h-3 w-3 -translate-y-1/2 transition-transform", "right-2", N && "rotate-180") })] }),
					g && $ > 0 && /* @__PURE__ */ s(ne, {
						"aria-hidden": !0,
						size: "xs",
						tone: "accent",
						count: $,
						className: "pointer-events-none absolute top-0 right-0"
					}),
					N && !m && /* @__PURE__ */ c("div", {
						ref: Ue,
						onMouseDown: (e) => {
							e.target instanceof HTMLInputElement || e.preventDefault();
						},
						className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "overflow-hidden", w && "w-48"),
						children: [
							v && /* @__PURE__ */ s("div", {
								className: "border-border border-b p-1.5",
								children: /* @__PURE__ */ s("input", {
									autoFocus: !0,
									type: "search",
									role: "combobox",
									"aria-label": "Search options",
									"aria-controls": L,
									"aria-expanded": !0,
									"aria-autocomplete": "list",
									"aria-activedescendant": ot,
									placeholder: "Search…",
									"data-control-size": C,
									className: "ui-text-field ui-sized-control bg-bg-secondary text-text-primary border-control placeholder:text-text-placeholder focus:border-accent font-control h-7 w-full rounded border px-2 text-xs",
									value: O,
									onChange: (e) => Ze(e.currentTarget.value),
									onKeyDown: $e
								})
							}),
							/* @__PURE__ */ s("ul", {
								id: L,
								"aria-multiselectable": _ || void 0,
								"aria-labelledby": w ? q : K,
								className: "max-h-48 overflow-y-auto py-1",
								role: "listbox",
								children: tt.map(({ entry: e, firstIndex: t }, n) => "options" in e ? /* @__PURE__ */ c("li", {
									role: "group",
									"aria-label": e.label,
									children: [/* @__PURE__ */ s("div", {
										"aria-hidden": "true",
										className: "text-text-tertiary px-3 py-1 text-2xs font-medium",
										children: e.label
									}), /* @__PURE__ */ s("ul", {
										role: "presentation",
										children: e.options.map((e, n) => et(e, t + n))
									})]
								}, `group-${n}`) : et(e, t))
							}),
							v && !k.length && /* @__PURE__ */ s("p", {
								role: "status",
								className: "text-text-secondary px-3 py-1 text-xs",
								children: "No matches"
							}),
							w && $ > 0 && /* @__PURE__ */ s("button", {
								type: "button",
								className: e("text-accent-fg border-border hover:bg-bg-hover h-7 w-full cursor-pointer border-t text-xs", C === "comfortable" && "ui-touch-target"),
								onClick: () => {
									u.multiple ? u.onValueChange([]) : u.onValueChange(Se ?? ""), F("select");
								},
								children: "Clear"
							})
						]
					})
				]
			}),
			it
		]
	});
}
//#endregion
export { d as InternalSelect, u as default };
