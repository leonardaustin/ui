import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { toneClasses as r } from "../../lib/tones.js";
import { useControlSize as i } from "../../providers/ControlSizeContext.js";
import { useSurface as a } from "../../providers/SurfaceContext.js";
import { ActionButtons as o } from "./ActionButton.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
import { AlertTriangle as l, CheckCircle2 as u, Info as d, X as f, XCircle as p } from "lucide-react";
//#region src/components/ui/Alert.tsx
var m = {
	neutral: d,
	success: u,
	warning: l,
	danger: p,
	info: d
};
function h({ tone: l, title: u, children: p, onDismiss: h, className: g, actions: _, toneBody: v = !1, ref: y, ...b }) {
	n("Alert", g), t("Alert", "tone", l, "K2");
	let x = a(), S = i(), C = r(l ?? "neutral"), w = m[l] ?? d, T = l === "neutral" ? "text-text-primary" : C.text;
	return /* @__PURE__ */ c("div", {
		...l === "danger" && { role: "alert" },
		ref: y,
		...b,
		className: e(x ? "flex gap-2.5" : "flex gap-2.5 rounded-md border p-3", !x && C.fill, !x && C.border, g),
		children: [
			/* @__PURE__ */ s(w, { className: e("mt-0.5 h-4 w-4 shrink-0", C.text) }),
			/* @__PURE__ */ c("div", {
				className: "min-w-0 flex-1",
				children: [u && /* @__PURE__ */ s("p", {
					className: e(v ? T : "text-text-primary", "mb-0.5 text-xs font-semibold"),
					children: u
				}), /* @__PURE__ */ s("div", {
					className: e("ui-alert-body", v ? T : "text-text-secondary", "text-xs"),
					children: p
				})]
			}),
			_ && /* @__PURE__ */ s("div", {
				className: "flex flex-wrap items-center gap-2",
				children: /* @__PURE__ */ s(o, { actions: _ })
			}),
			h && /* @__PURE__ */ s("button", {
				"data-control-size": S,
				type: "button",
				onClick: h,
				className: "ui-alert-dismiss text-text-tertiary hover:text-text-primary flex shrink-0 cursor-pointer items-center justify-center self-start rounded-md transition-colors duration-[100ms]",
				"aria-label": "Dismiss",
				children: /* @__PURE__ */ s(f, { className: "h-3 w-3" })
			})
		]
	});
}
//#endregion
export { h as Alert };
