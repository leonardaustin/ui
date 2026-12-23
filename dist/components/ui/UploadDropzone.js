import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useEffect as n, useId as r, useImperativeHandle as i, useRef as a, useState as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
import { UploadCloud as l } from "lucide-react";
//#region src/components/ui/UploadDropzone.tsx
function u({ title: u = "Drag and drop files here, or click to browse", description: d, icon: f, multiple: p, disabled: m, onChange: h, onFilesChange: g, className: _, id: v, "aria-describedby": y, ref: b, ...x }) {
	t("UploadDropzone", _);
	let S = a(null), [C, w] = o([]);
	i(b, () => S.current, []), n(() => {
		let e = S.current?.form;
		if (!e) return;
		let t, n = () => {
			t = setTimeout(() => w(Array.from(S.current?.files ?? [], (e) => e.name)));
		};
		return e.addEventListener("reset", n), () => {
			clearTimeout(t), e.removeEventListener("reset", n);
		};
	}, []);
	let T = r(), E = `${v ?? T}-description`;
	return /* @__PURE__ */ c("label", {
		className: e("ui-upload-dropzone border-border hover:border-border-strong relative block rounded-md border-2 border-dashed p-8 text-center transition-colors duration-[100ms]", m ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:bg-bg-hover", _),
		onDragOver: (e) => {
			e.preventDefault(), e.dataTransfer.dropEffect = m || S.current?.matches(":disabled") ? "none" : "copy";
		},
		onDrop: (e) => {
			e.preventDefault();
			let t = S.current;
			if (m || !t || t.matches(":disabled") || !e.dataTransfer.files.length) return;
			let n = new DataTransfer(), r = Array.from(e.dataTransfer.files);
			for (let e of p ? r : r.slice(0, 1)) n.items.add(e);
			t.files = n.files, t.dispatchEvent(new Event("change", { bubbles: !0 }));
		},
		children: [
			/* @__PURE__ */ s("input", {
				...x,
				id: v,
				ref: S,
				type: "file",
				multiple: p,
				disabled: m,
				className: "sr-only",
				"aria-describedby": [y, d && E].filter(Boolean).join(" ") || void 0,
				onChange: (e) => {
					h?.(e);
					let t = e.target.files;
					w(Array.from(t ?? [], (e) => e.name)), t && g?.(t, e);
				}
			}),
			/* @__PURE__ */ s("div", {
				"aria-hidden": "true",
				className: "text-text-tertiary mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-bg-tertiary",
				children: f ?? /* @__PURE__ */ s(l, { className: "h-4.5 w-4.5" })
			}),
			/* @__PURE__ */ s("span", {
				className: "text-text-secondary mb-1 block text-xs",
				children: u
			}),
			d && /* @__PURE__ */ s("span", {
				id: E,
				className: "text-2xs text-text-tertiary block",
				children: d
			}),
			/* @__PURE__ */ s("span", {
				"aria-live": "polite",
				className: e("text-2xs text-text-secondary block truncate", C.length > 0 && "mt-1"),
				children: C.length <= 1 ? C[0] : `${C.length} files selected: ${C.join(", ")}`
			})
		]
	});
}
//#endregion
export { u as UploadDropzone };
