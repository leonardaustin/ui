import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { buttonBaseStyles as r, sizeStyles as i, variantStyles as a } from "./buttonStyles.js";
import { useFieldControl as o } from "./useFieldControl.js";
import { useEffect as s, useImperativeHandle as c, useRef as l, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/ui/FileInput.tsx
function p({ buttonLabel: p, emptyText: m = "No file chosen", multiple: h, disabled: g, onChange: _, onFilesChange: v, className: y, id: b, required: x, "aria-describedby": S, "aria-invalid": C, ref: w, ...T }) {
	t("FileInput", y);
	let E = l(null), [D, O] = u([]);
	c(w, () => E.current, []);
	let k = o({
		id: b,
		describedBy: S,
		invalid: C,
		required: x
	}), A = n();
	return s(() => {
		let e = E.current?.form;
		if (!e) return;
		let t, n = () => {
			t = setTimeout(() => O(Array.from(E.current?.files ?? [], (e) => e.name)));
		};
		return e.addEventListener("reset", n), () => {
			clearTimeout(t), e.removeEventListener("reset", n);
		};
	}, []), /* @__PURE__ */ f("label", {
		className: e("ui-file-input relative inline-flex max-w-full min-w-0 items-center gap-2", g ? "cursor-not-allowed" : "cursor-pointer", y),
		children: [
			/* @__PURE__ */ d("input", {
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
			/* @__PURE__ */ d("span", {
				"data-control-size": A,
				"data-variant": "secondary",
				"data-size": "md",
				className: e("ui-file-input-button ui-sized-control shrink-0", r, a.secondary, i.md, g && "cursor-not-allowed opacity-40"),
				children: p ?? (h ? "Choose files" : "Choose file")
			}),
			/* @__PURE__ */ d("span", {
				"aria-live": "polite",
				className: e("text-2xs min-w-0 truncate", D.length ? "text-text-secondary" : "text-text-tertiary"),
				children: D.length ? D.join(", ") : m
			})
		]
	});
}
//#endregion
export { p as FileInput };
