import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { placeHint as n } from "./placeHint.js";
import { useControllableState as r } from "../../hooks/useControllableState.js";
import { TextInput as i } from "./TextInput.js";
import { datePartsError as a } from "../../lib/dateParts.js";
import { useEffect as o, useId as s, useRef as c, useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import { ChevronDown as f } from "lucide-react";
//#region src/components/ui/DatePartsInput.tsx
var p = {
	day: "",
	month: "",
	year: ""
};
function m({ value: m, defaultValue: h = p, onValueChange: g, label: _, hint: v, hintPlacement: y, error: b, id: x, name: S, disabled: C, required: w, className: T, inputProps: E, minYear: D = 1900, maxYear: O = 2100, ref: k, ...A }) {
	t("DatePartsInput", T);
	let j = s(), [M, N] = r({
		value: m,
		defaultValue: h,
		onChange: g
	}), P = c({}), [F, I] = l(!1);
	if (!Number.isInteger(D) || !Number.isInteger(O) || D < 1 || O > 9999 || D > O) throw RangeError("DatePartsInput requires year bounds between 1 and 9999, with minYear <= maxYear");
	let L = a(M, {
		required: w,
		minYear: D,
		maxYear: O
	}), R = M.day !== "" && M.month !== "" && M.year.length >= 4, z = b || (F || R ? L : void 0);
	o(() => {
		Object.values(P.current).forEach((e) => e?.setCustomValidity(L ?? ""));
	}, [L]);
	let B = [
		31,
		Number(M.year) % 4 == 0 && (Number(M.year) % 100 != 0 || Number(M.year) % 400 == 0) ? 29 : 28,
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
	][Number(M.month) - 1] ?? 31, V = {
		day: Array.from({ length: B }, (e, t) => String(t + 1)),
		month: Array.from({ length: 12 }, (e, t) => String(t + 1)),
		year: Array.from({ length: O - D + 1 }, (e, t) => String(O - t))
	}, H = x ?? j, U = [v && `${H}-hint`, z && `${H}-error`].filter(Boolean).join(" ") || void 0, W = [A["aria-describedby"], U].filter(Boolean).join(" ") || void 0, [G, K] = n(v, `${H}-hint`, y, "text-text-tertiary");
	return /* @__PURE__ */ d("fieldset", {
		ref: k,
		...A,
		id: H,
		disabled: C,
		className: e("space-y-2", T),
		"aria-describedby": W,
		children: [
			/* @__PURE__ */ d("legend", {
				className: "ui-field-label text-xs font-medium",
				children: [_, w && /* @__PURE__ */ u("span", { children: " (required)" })]
			}),
			G,
			/* @__PURE__ */ u("div", {
				className: "ui-date-parts",
				children: [
					"day",
					"month",
					"year"
				].map((e) => /* @__PURE__ */ d("div", {
					className: "ui-date-part",
					children: [/* @__PURE__ */ u(i, {
						inputMode: "numeric",
						"data-1p-ignore": "true",
						...E?.[e],
						ref: (t) => {
							P.current[e] = t;
							let n = E?.[e]?.ref;
							if (typeof n == "function") return n(t);
							n && (n.current = t);
						},
						onBlur: (t) => {
							I(!0), E?.[e]?.onBlur?.(t);
						},
						onInvalid: (t) => {
							I(!0), E?.[e]?.onInvalid?.(t);
						},
						type: "text",
						id: `${H}-${e}`,
						label: e[0].toUpperCase() + e.slice(1),
						name: S ? `${S}.${e}` : void 0,
						value: M[e],
						required: w,
						"aria-invalid": z ? !0 : E?.[e]?.["aria-invalid"],
						"aria-describedby": [U, E?.[e]?.["aria-describedby"]].filter(Boolean).join(" ") || void 0,
						onChange: (t) => {
							N({
								...M,
								[e]: t.target.value
							}), E?.[e]?.onChange?.(t);
						}
					}), /* @__PURE__ */ d("div", {
						className: "ui-date-part-selector",
						children: [/* @__PURE__ */ u(f, {
							"aria-hidden": "true",
							className: "h-3.5 w-3.5"
						}), /* @__PURE__ */ d("select", {
							"aria-label": `Choose ${e}`,
							disabled: C || E?.[e]?.disabled || E?.[e]?.readOnly,
							value: V[e].includes(String(Number(M[e]))) ? String(Number(M[e])) : "",
							onChange: (t) => {
								N({
									...M,
									[e]: t.target.value
								});
							},
							children: [/* @__PURE__ */ d("option", {
								value: "",
								disabled: !0,
								children: ["Choose ", e]
							}), V[e].map((e) => /* @__PURE__ */ u("option", {
								value: e,
								children: e
							}, e))]
						})]
					})]
				}, e))
			}),
			K,
			z && /* @__PURE__ */ u("p", {
				id: `${H}-error`,
				className: "text-danger-fg text-xs",
				children: z
			})
		]
	});
}
//#endregion
export { m as DatePartsInput };
