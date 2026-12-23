import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { describeField as r } from "./FieldContext.js";
import { useControllableState as i } from "../../hooks/useControllableState.js";
import { useId as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { AlertTriangle as c, Search as l } from "lucide-react";
//#region src/components/ui/SearchInput.tsx
function u({ label: u, value: d, defaultValue: f = "", onValueChange: p, onChange: m, placeholder: h = "Search...", className: g, icon: _ = l, invalid: v = !1, errorMessage: y, "aria-invalid": b, "aria-describedby": x, ref: S, ...C }) {
	n("SearchInput", g), t(!!(u ?? C["aria-label"])?.trim(), "SearchInput:name", "[ui/SearchInput] Supply label or aria-label (F6). See RULEBOOK.md#f6.");
	let [w, T] = i({
		value: d,
		defaultValue: f,
		onChange: p
	}), E = a(), D = `${E}-error`, O = C.id ?? (u ? E : void 0), k = v || b != null && b !== !1 && b !== "false", A = k && y != null && typeof y != "boolean" && y !== "";
	return /* @__PURE__ */ s("div", {
		className: e("flex flex-col gap-1.5", g),
		children: [
			u && /* @__PURE__ */ o("label", {
				className: "ui-field-label font-label text-xs font-medium",
				htmlFor: O,
				children: u
			}),
			/* @__PURE__ */ s("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ o(_, {
						"aria-hidden": "true",
						className: "text-text-tertiary pointer-events-none absolute top-1/2 left-2 h-3.5 w-3.5 -translate-y-1/2"
					}),
					/* @__PURE__ */ o("input", {
						...C,
						id: O,
						ref: S,
						type: "search",
						value: w,
						onChange: (e) => {
							m?.(e), T(e.target.value);
						},
						placeholder: h,
						"aria-invalid": v ? !0 : b,
						"aria-describedby": r(x, A ? D : void 0),
						className: e("bg-bg-secondary text-text-primary h-7 w-full pl-7 text-xs", !k && "pr-2", "border-border rounded-md border", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "focus:outline-none", k ? "border-danger focus:border-danger" : "focus:border-accent", k && "search-input-invalid")
					}),
					k && /* @__PURE__ */ o(c, {
						"aria-hidden": "true",
						className: "search-input-warning text-danger pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2"
					})
				]
			}),
			A && /* @__PURE__ */ o("p", {
				id: D,
				className: "text-2xs text-danger-fg",
				children: y
			})
		]
	});
}
//#endregion
export { u as SearchInput };
