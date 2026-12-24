import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { describeField as r } from "./FieldContext.js";
import { InlineFormContext as i } from "./InlineFormContext.js";
import { useControllableState as a } from "../../hooks/useControllableState.js";
import { useContext as o, useId as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
import { AlertTriangle as u, Search as d } from "lucide-react";
//#region src/components/ui/SearchInput.tsx
function f({ label: f, value: p, defaultValue: m = "", onValueChange: h, onChange: g, placeholder: _ = "Search...", className: v, icon: y = d, invalid: b = !1, errorMessage: x, "aria-invalid": S, "aria-describedby": C, ref: w, ...T }) {
	n("SearchInput", v), t(!!(f ?? T["aria-label"])?.trim(), "SearchInput:name", "[ui/SearchInput] Supply label or aria-label (F6). See RULEBOOK.md#f6.");
	let [E, D] = a({
		value: p,
		defaultValue: m,
		onChange: h
	}), O = s(), k = `${O}-error`, A = T.id ?? (f ? O : void 0), j = b || S != null && S !== !1 && S !== "false", M = j && x != null && typeof x != "boolean" && x !== "", N = o(i), P = M && /* @__PURE__ */ c("p", {
		id: k,
		className: "text-2xs text-danger-fg",
		children: x
	});
	return /* @__PURE__ */ l("div", {
		className: e("flex flex-col gap-1.5", v),
		children: [
			f && /* @__PURE__ */ c("label", {
				className: "ui-field-label font-label text-xs font-medium",
				htmlFor: A,
				children: f
			}),
			N && P,
			/* @__PURE__ */ l("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ c(y, {
						"aria-hidden": "true",
						className: "text-text-tertiary pointer-events-none absolute top-1/2 left-2 h-3.5 w-3.5 -translate-y-1/2"
					}),
					/* @__PURE__ */ c("input", {
						...T,
						id: A,
						ref: w,
						type: "search",
						value: E,
						onChange: (e) => {
							g?.(e), D(e.target.value);
						},
						placeholder: _,
						"aria-invalid": b ? !0 : S,
						"aria-describedby": r(C, M ? k : void 0),
						className: e("bg-bg-secondary text-text-primary h-7 w-full pl-7 text-xs", !j && "pr-2", "border-control rounded-md border", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "ui-text-field", j ? "border-danger focus:border-danger" : "focus:border-accent", j && "search-input-invalid")
					}),
					j && /* @__PURE__ */ c(u, {
						"aria-hidden": "true",
						className: "search-input-warning text-danger pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2"
					})
				]
			}),
			!N && P
		]
	});
}
//#endregion
export { f as SearchInput };
