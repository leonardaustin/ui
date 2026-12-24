import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { defaultPasswordRequirements as n } from "../../lib/passwordRequirements.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { Check as a, X as o } from "lucide-react";
//#region src/components/ui/PasswordRequirements.tsx
function s({ password: s, requirements: c = n, showWhenEmpty: l = !1, className: u, ref: d, ...f }) {
	return t("PasswordRequirements", u), !l && s.length === 0 ? null : /* @__PURE__ */ r("ul", {
		ref: d,
		...f,
		"aria-label": "Password requirements",
		className: e("space-y-1", u),
		children: c.map((t) => {
			let n = t.test(s);
			return /* @__PURE__ */ i("li", {
				className: "flex items-center gap-1.5",
				children: [n ? /* @__PURE__ */ r(a, {
					"aria-hidden": "true",
					className: "text-success h-3 w-3"
				}) : /* @__PURE__ */ r(o, {
					"aria-hidden": "true",
					className: "text-text-tertiary h-3 w-3"
				}), /* @__PURE__ */ i("span", {
					className: e("text-2xs", n ? "text-success-fg" : "text-text-tertiary"),
					children: [t.label, /* @__PURE__ */ r("span", {
						className: "sr-only fixed",
						children: n ? " (met)" : " (not met)"
					})]
				})]
			}, t.label);
		})
	});
}
//#endregion
export { s as PasswordRequirements };
