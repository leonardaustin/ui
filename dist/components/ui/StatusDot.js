import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { toneClasses as r } from "../../lib/tones.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/StatusDot.tsx
function o({ tone: o, label: s, className: c, pulse: l = !1, ref: u, ...d }) {
	n("StatusDot", c), t("StatusDot", "tone", o, "K2"), t("StatusDot", "name", s ?? d["aria-label"], "A2");
	let f = r(o ?? "default");
	return /* @__PURE__ */ a("span", {
		role: d["aria-label"] || d["aria-labelledby"] ? "img" : void 0,
		ref: u,
		...d,
		className: e("inline-flex items-center gap-1.5", c),
		children: [/* @__PURE__ */ i("span", { className: e("h-2 w-2 rounded-full", f.dot, l ? e("status-dot-pulse relative", f.text) : void 0) }), s && /* @__PURE__ */ i("span", {
			className: e("text-xs", f.text),
			children: s
		})]
	});
}
//#endregion
export { o as StatusDot };
