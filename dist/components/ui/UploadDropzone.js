import { cn as e } from "../../lib/cn.js";
import { useEffect as t, useId as n, useImperativeHandle as r, useRef as i, useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { UploadCloud as c } from "lucide-react";
//#region src/components/ui/UploadDropzone.tsx
function l({ title: l = "Drag and drop files here, or click to browse", description: u, icon: d, multiple: f, disabled: p, onChange: m, onFilesChange: h, className: g, id: _, "aria-describedby": v, ref: y, ...b }) {
	let x = i(null), [S, C] = a([]);
	r(y, () => x.current, []), t(() => {
		let e = x.current?.form;
		if (!e) return;
		let t, n = () => {
			t = setTimeout(() => C(Array.from(x.current?.files ?? [], (e) => e.name)));
		};
		return e.addEventListener("reset", n), () => {
			clearTimeout(t), e.removeEventListener("reset", n);
		};
	}, []);
	let w = n(), T = `${_ ?? w}-description`;
	return /* @__PURE__ */ s("label", {
		className: e("ui-upload-dropzone border-border hover:border-border-strong relative block rounded-md border-2 border-dashed p-8 text-center transition-colors duration-[100ms]", p ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:bg-bg-hover", g),
		onDragOver: (e) => {
			e.preventDefault(), e.dataTransfer.dropEffect = p || x.current?.matches(":disabled") ? "none" : "copy";
		},
		onDrop: (e) => {
			e.preventDefault();
			let t = x.current;
			if (p || !t || t.matches(":disabled") || !e.dataTransfer.files.length) return;
			let n = new DataTransfer(), r = Array.from(e.dataTransfer.files);
			for (let e of f ? r : r.slice(0, 1)) n.items.add(e);
			t.files = n.files, t.dispatchEvent(new Event("change", { bubbles: !0 }));
		},
		children: [
			/* @__PURE__ */ o("input", {
				...b,
				id: _,
				ref: x,
				type: "file",
				multiple: f,
				disabled: p,
				className: "sr-only",
				"aria-describedby": [v, u && T].filter(Boolean).join(" ") || void 0,
				onChange: (e) => {
					m?.(e);
					let t = e.target.files;
					C(Array.from(t ?? [], (e) => e.name)), t && h?.(t, e);
				}
			}),
			/* @__PURE__ */ o("div", {
				"aria-hidden": "true",
				className: "text-text-tertiary mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-bg-tertiary",
				children: d ?? /* @__PURE__ */ o(c, { className: "h-4.5 w-4.5" })
			}),
			/* @__PURE__ */ o("span", {
				className: "text-text-secondary mb-1 block text-xs",
				children: l
			}),
			u && /* @__PURE__ */ o("span", {
				id: T,
				className: "text-2xs text-text-tertiary block",
				children: u
			}),
			/* @__PURE__ */ o("span", {
				"aria-live": "polite",
				className: e("text-2xs text-text-secondary block truncate", S.length > 0 && "mt-1"),
				children: S.length <= 1 ? S[0] : `${S.length} files selected: ${S.join(", ")}`
			})
		]
	});
}
//#endregion
export { l as UploadDropzone };
