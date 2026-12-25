import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useId as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/ProgressBar.tsx
function o({ label: o, value: s, min: c = 0, max: l = 100, tone: u, striped: d = !1, animated: f = !1, id: p, className: m, ref: h, ...g }) {
	n("ProgressBar", m), t("ProgressBar", "tone", u, "K2");
	let _ = r(), v = p ?? _;
	if (!Number.isFinite(c) || !Number.isFinite(l) || l <= c) throw RangeError("ProgressBar requires a finite max greater than min");
	if (s !== void 0 && !Number.isFinite(s)) throw RangeError("ProgressBar value must be finite");
	let y = s === void 0 ? void 0 : Math.min(l, Math.max(c, s));
	return /* @__PURE__ */ a("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ i("label", {
			htmlFor: v,
			className: "text-text-secondary text-xs",
			children: o
		}), /* @__PURE__ */ a("div", {
			className: "ui-progress-track",
			"data-color": u,
			"data-striped": d || void 0,
			"data-animated": f || void 0,
			"data-indeterminate": y === void 0 || void 0,
			children: [/* @__PURE__ */ i("span", {
				"aria-hidden": "true",
				className: "ui-progress-fill",
				style: {
					backgroundColor: u && `var(--${u === "neutral" || u === "gray" ? "text-tertiary" : u})`,
					width: y === void 0 ? "35%" : `${(y - c) / (l - c) * 100}%`
				}
			}), /* @__PURE__ */ i("progress", {
				...g,
				ref: h,
				id: v,
				className: e("ui-progress-bar", m),
				max: l - c,
				value: y === void 0 ? void 0 : y - c,
				"aria-valuemin": c,
				"aria-valuemax": l,
				"aria-valuenow": y,
				children: y === void 0 ? "In progress" : `${Math.round((y - c) / (l - c) * 100)}%`
			})]
		})]
	});
}
//#endregion
export { o as ProgressBar };
