import { cn as e } from "../../lib/cn.js";
import { useControlSize as t } from "../../providers/ControlSizeContext.js";
import { buttonBaseStyles as n, sizeStyles as r, variantStyles as i } from "./buttonStyles.js";
import { useFieldControl as a } from "./useFieldControl.js";
import { useEffect as o, useImperativeHandle as s, useRef as c, useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/ui/FileInput.tsx
function f({ buttonLabel: f, emptyText: p = "No file chosen", controlSize: m, multiple: h, disabled: g, onChange: _, onFilesChange: v, className: y, id: b, required: x, "aria-describedby": S, "aria-invalid": C, ref: w, ...T }) {
	let E = c(null), [D, O] = l([]);
	s(w, () => E.current, []);
	let k = a({
		id: b,
		describedBy: S,
		invalid: C,
		required: x
	}), A = t(m);
	return o(() => {
		let e = E.current?.form;
		if (!e) return;
		let t, n = () => {
			t = setTimeout(() => O(Array.from(E.current?.files ?? [], (e) => e.name)));
		};
		return e.addEventListener("reset", n), () => {
			clearTimeout(t), e.removeEventListener("reset", n);
		};
	}, []), /* @__PURE__ */ d("label", {
		className: e("ui-file-input inline-flex max-w-full min-w-0 items-center gap-2", g ? "cursor-not-allowed" : "cursor-pointer", y),
		children: [
			/* @__PURE__ */ u("input", {
				...T,
				id: k.inputId,
				ref: E,
				type: "file",
				multiple: h,
				disabled: g,
				required: k.required,
				"aria-invalid": k.invalid,
				"aria-describedby": k.describedBy,
				className: "sr-only",
				onChange: (e) => {
					_?.(e);
					let t = e.target.files;
					O(Array.from(t ?? [], (e) => e.name)), t && v?.(t, e);
				}
			}),
			/* @__PURE__ */ u("span", {
				"data-control-size": A,
				"data-variant": "secondary",
				"data-size": "md",
				className: e("ui-file-input-button ui-sized-control shrink-0", n, i.secondary, r.md, g && "cursor-not-allowed opacity-40"),
				children: f ?? (h ? "Choose files" : "Choose file")
			}),
			/* @__PURE__ */ u("span", {
				"aria-live": "polite",
				className: e("text-2xs min-w-0 truncate", D.length ? "text-text-secondary" : "text-text-tertiary"),
				children: D.length ? D.join(", ") : p
			})
		]
	});
}
//#endregion
export { f as FileInput };
