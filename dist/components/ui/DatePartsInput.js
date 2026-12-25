import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControllableState as n } from "../../hooks/useControllableState.js";
import { InlineFormContext as r } from "./InlineFormContext.js";
import { usePlacedHint as i } from "./placeHint.js";
import { TextInput as a } from "./TextInput.js";
import { datePartsError as o } from "../../lib/dateParts.js";
import { useContext as s, useEffect as c, useId as l, useRef as u, useState as d } from "react";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
import { ChevronDown as m } from "lucide-react";
//#region src/components/ui/DatePartsInput.tsx
var h = {
	day: "",
	month: "",
	year: ""
};
function g({ value: g, defaultValue: _ = h, onValueChange: v, label: y, hint: b, hintPlacement: x, error: S, id: C, name: w, disabled: T, required: E, className: D, inputProps: O, minYear: k = 1900, maxYear: A = 2100, ref: j, ...M }) {
	t("DatePartsInput", D);
	let N = l(), [P, F] = n({
		value: g,
		defaultValue: _,
		onChange: v
	}), I = u({}), [L, R] = d(!1);
	if (!Number.isInteger(k) || !Number.isInteger(A) || k < 1 || A > 9999 || k > A) throw RangeError("DatePartsInput requires year bounds between 1 and 9999, with minYear <= maxYear");
	let z = o(P, {
		required: E,
		minYear: k,
		maxYear: A
	}), B = P.day !== "" && P.month !== "" && P.year.length >= 4, V = S || (L || B ? z : void 0);
	c(() => {
		Object.values(I.current).forEach((e) => e?.setCustomValidity(z ?? ""));
	}, [z]);
	let H = [
		31,
		Number(P.year) % 4 == 0 && (Number(P.year) % 100 != 0 || Number(P.year) % 400 == 0) ? 29 : 28,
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
	][Number(P.month) - 1] ?? 31, U = {
		day: Array.from({ length: H }, (e, t) => String(t + 1)),
		month: Array.from({ length: 12 }, (e, t) => String(t + 1)),
		year: Array.from({ length: A - k + 1 }, (e, t) => String(A - t))
	}, W = C ?? N, G = [b && `${W}-hint`, V && `${W}-error`].filter(Boolean).join(" ") || void 0, K = [M["aria-describedby"], G].filter(Boolean).join(" ") || void 0, [q, J] = i(b, `${W}-hint`, x, "text-text-tertiary"), Y = s(r), X = V && /* @__PURE__ */ f("p", {
		id: `${W}-error`,
		className: "text-danger-fg text-xs",
		children: V
	});
	return /* @__PURE__ */ p("fieldset", {
		ref: j,
		...M,
		id: W,
		disabled: T,
		className: e("space-y-2", D),
		"aria-describedby": K,
		children: [
			/* @__PURE__ */ p("legend", {
				className: "ui-field-label text-xs font-medium",
				children: [y, E && /* @__PURE__ */ f("span", { children: " (required)" })]
			}),
			q,
			Y && X,
			/* @__PURE__ */ f("div", {
				className: "ui-date-parts",
				children: [
					"day",
					"month",
					"year"
				].map((e) => /* @__PURE__ */ p("div", {
					className: "ui-date-part",
					children: [/* @__PURE__ */ f(a, {
						inputMode: "numeric",
						"data-1p-ignore": "true",
						...O?.[e],
						ref: (t) => {
							I.current[e] = t;
							let n = O?.[e]?.ref;
							if (typeof n == "function") return n(t);
							n && (n.current = t);
						},
						onBlur: (t) => {
							R(!0), O?.[e]?.onBlur?.(t);
						},
						onInvalid: (t) => {
							R(!0), O?.[e]?.onInvalid?.(t);
						},
						type: "text",
						id: `${W}-${e}`,
						label: e[0].toUpperCase() + e.slice(1),
						name: w ? `${w}.${e}` : void 0,
						value: P[e],
						required: E,
						"aria-invalid": V ? !0 : O?.[e]?.["aria-invalid"],
						"aria-describedby": [G, O?.[e]?.["aria-describedby"]].filter(Boolean).join(" ") || void 0,
						onChange: (t) => {
							F({
								...P,
								[e]: t.target.value
							}), O?.[e]?.onChange?.(t);
						}
					}), /* @__PURE__ */ p("div", {
						className: "ui-date-part-selector",
						children: [/* @__PURE__ */ f(m, {
							"aria-hidden": "true",
							className: "h-3.5 w-3.5"
						}), /* @__PURE__ */ p("select", {
							"aria-label": `Choose ${e}`,
							disabled: T || O?.[e]?.disabled || O?.[e]?.readOnly,
							value: U[e].includes(String(Number(P[e]))) ? String(Number(P[e])) : "",
							onChange: (t) => {
								F({
									...P,
									[e]: t.target.value
								});
							},
							children: [/* @__PURE__ */ p("option", {
								value: "",
								disabled: !0,
								children: ["Choose ", e]
							}), U[e].map((e) => /* @__PURE__ */ f("option", {
								value: e,
								children: e
							}, e))]
						})]
					})]
				}, e))
			}),
			J,
			!Y && X
		]
	});
}
//#endregion
export { g as DatePartsInput };
