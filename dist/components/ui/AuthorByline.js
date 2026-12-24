import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Avatar as n } from "./Avatar.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/ui/AuthorByline.tsx
function a({ name: a, meta: o, nameAppend: s, size: c = "sm", className: l, ref: u, ...d }) {
	return t("AuthorByline", l), /* @__PURE__ */ i("div", {
		ref: u,
		...d,
		className: e("flex items-center gap-2", l),
		children: [/* @__PURE__ */ r(n, {
			name: a,
			size: "sm"
		}), /* @__PURE__ */ i("div", { children: [/* @__PURE__ */ i("p", {
			className: e("text-text-primary font-label font-medium", c === "md" ? "text-xs" : "text-2xs"),
			children: [a, s]
		}), o && /* @__PURE__ */ r("p", {
			className: "text-text-tertiary font-label text-2xs",
			children: o
		})] })]
	});
}
//#endregion
export { a as AuthorByline };
