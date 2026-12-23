import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControllableState as n } from "../../hooks/useControllableState.js";
import { TextInput as r } from "./TextInput.js";
import { datePartsError as i } from "../../lib/dateParts.js";
import { useEffect as a, useId as o, useRef as s, useState as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { ChevronDown as d } from "lucide-react";
//#region src/components/ui/DatePartsInput.tsx
var f = {
	day: "",
	month: "",
	year: ""
};
function p({ value: p, defaultValue: m = f, onValueChange: h, label: g, hint: _, error: v, id: y, name: b, disabled: x, required: S, className: C, inputProps: w, minYear: T = 1900, maxYear: E = 2100, ref: D, ...O }) {
	t("DatePartsInput", C);
	let k = o(), [A, j] = n({
		value: p,
		defaultValue: m,
		onChange: h
	}), M = s({}), [N, P] = c(!1);
	if (!Number.isInteger(T) || !Number.isInteger(E) || T < 1 || E > 9999 || T > E) throw RangeError("DatePartsInput requires year bounds between 1 and 9999, with minYear <= maxYear");
	let F = i(A, {
		required: S,
		minYear: T,
		maxYear: E
	}), I = A.day !== "" && A.month !== "" && A.year.length >= 4, L = v || (N || I ? F : void 0);
	a(() => {
		Object.values(M.current).forEach((e) => e?.setCustomValidity(F ?? ""));
	}, [F]);
	let R = [
		31,
		Number(A.year) % 4 == 0 && (Number(A.year) % 100 != 0 || Number(A.year) % 400 == 0) ? 29 : 28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	][Number(A.month) - 1] ?? 31, z = {
		day: Array.from({ length: R }, (e, t) => String(t + 1)),
		month: Array.from({ length: 12 }, (e, t) => String(t + 1)),
		year: Array.from({ length: E - T + 1 }, (e, t) => String(E - t))
	}, B = y ?? k, V = [_ && `${B}-hint`, L && `${B}-error`].filter(Boolean).join(" ") || void 0, H = [O["aria-describedby"], V].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ u("fieldset", {
		ref: D,
		...O,
		id: B,
		disabled: x,
		className: e("space-y-2", C),
		"aria-describedby": H,
		children: [
			/* @__PURE__ */ u("legend", {
				className: "ui-field-label text-xs font-medium",
				children: [g, S && /* @__PURE__ */ l("span", { children: " (required)" })]
			}),
			_ && /* @__PURE__ */ l("p", {
				id: `${B}-hint`,
				className: "text-text-tertiary text-xs",
				children: _
			}),
			/* @__PURE__ */ l("div", {
				className: "ui-date-parts",
				children: [
					"day",
					"month",
					"year"
				].map((e) => /* @__PURE__ */ u("div", {
					className: "ui-date-part",
					children: [/* @__PURE__ */ l(r, {
						inputMode: "numeric",
						"data-1p-ignore": "true",
						...w?.[e],
						ref: (t) => {
							M.current[e] = t;
							let n = w?.[e]?.ref;
							if (typeof n == "function") return n(t);
							n && (n.current = t);
						},
						onBlur: (t) => {
							P(!0), w?.[e]?.onBlur?.(t);
						},
						onInvalid: (t) => {
							P(!0), w?.[e]?.onInvalid?.(t);
						},
						type: "text",
						id: `${B}-${e}`,
						label: e[0].toUpperCase() + e.slice(1),
						name: b ? `${b}.${e}` : void 0,
						value: A[e],
						required: S,
						"aria-invalid": L ? !0 : w?.[e]?.["aria-invalid"],
						"aria-describedby": [V, w?.[e]?.["aria-describedby"]].filter(Boolean).join(" ") || void 0,
						onChange: (t) => {
							j({
								...A,
								[e]: t.target.value
							}), w?.[e]?.onChange?.(t);
						}
					}), /* @__PURE__ */ u("div", {
						className: "ui-date-part-selector",
						children: [/* @__PURE__ */ l(d, {
							"aria-hidden": "true",
							className: "h-3.5 w-3.5"
						}), /* @__PURE__ */ u("select", {
							"aria-label": `Choose ${e}`,
							disabled: x || w?.[e]?.disabled || w?.[e]?.readOnly,
							value: z[e].includes(String(Number(A[e]))) ? String(Number(A[e])) : "",
							onChange: (t) => {
								j({
									...A,
									[e]: t.target.value
								});
							},
							children: [/* @__PURE__ */ u("option", {
								value: "",
								disabled: !0,
								children: ["Choose ", e]
							}), z[e].map((e) => /* @__PURE__ */ l("option", {
								value: e,
								children: e
							}, e))]
						})]
					})]
				}, e))
			}),
			L && /* @__PURE__ */ l("p", {
				id: `${B}-error`,
				className: "text-danger-fg text-xs",
				children: L
			})
		]
	});
}
//#endregion
export { p as DatePartsInput };
