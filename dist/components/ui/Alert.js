import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { toneClasses as r } from "../../lib/tones.js";
import { useSurface as i } from "../../providers/SurfaceContext.js";
import { ActionButtons as a } from "./ActionButton.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { AlertTriangle as c, CheckCircle2 as l, Info as u, X as d, XCircle as f } from "lucide-react";
//#region src/components/ui/Alert.tsx
var p = {
	neutral: u,
	success: l,
	warning: c,
	danger: f,
	info: u
};
function m({ tone: c, title: l, children: f, onDismiss: m, className: h, actions: g, toneBody: _ = !1, ref: v, ...y }) {
	n("Alert", h), t("Alert", "tone", c, "K2");
	let b = i(), x = r(c ?? "neutral"), S = p[c] ?? u, C = c === "neutral" ? "text-text-primary" : x.text;
	return /* @__PURE__ */ s("div", {
		...c === "danger" && { role: "alert" },
		ref: v,
		...y,
		className: e(b ? "flex gap-2.5" : "flex gap-2.5 rounded-md border p-3", !b && x.fill, !b && x.border, h),
		children: [
			/* @__PURE__ */ o(S, { className: e("mt-0.5 h-4 w-4 shrink-0", x.text) }),
			/* @__PURE__ */ s("div", {
				className: "min-w-0 flex-1",
				children: [l && /* @__PURE__ */ o("p", {
					className: e(_ ? C : "text-text-primary", "mb-0.5 text-xs font-semibold"),
					children: l
				}), /* @__PURE__ */ o("div", {
					className: e("ui-alert-body", _ ? C : "text-text-secondary", "text-xs"),
					children: f
				})]
			}),
			g && /* @__PURE__ */ o("div", {
				className: "flex flex-wrap items-center gap-2",
				children: /* @__PURE__ */ o(a, { actions: g })
			}),
			m && /* @__PURE__ */ o("button", {
				type: "button",
				onClick: m,
				className: "ui-alert-dismiss text-text-tertiary hover:text-text-primary flex shrink-0 cursor-pointer items-center justify-center self-start rounded-md transition-colors duration-[100ms]",
				"aria-label": "Dismiss",
				children: /* @__PURE__ */ o(d, { className: "h-3 w-3" })
			})
		]
	});
}
//#endregion
export { m as Alert };
