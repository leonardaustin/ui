import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { QrCapacityError as r, encodeQrCode as i } from "../../lib/qrCode.js";
import { useMemo as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/QrCode.tsx
function l({ value: l, errorCorrection: u = "M", size: d = 160, margin: f = 4, "aria-label": p, fallback: m = null, className: h, ref: g, ..._ }) {
	n("QrCode", h), t("QrCode", "aria-label", p, "A1");
	let v = a(() => {
		if (!l) return null;
		try {
			return i(l, u);
		} catch (e) {
			if (e instanceof r) return "too-long";
			throw e;
		}
	}, [l, u]);
	if (!v) return null;
	if (v === "too-long") return /* @__PURE__ */ s(o, { children: m });
	let y = Math.max(0, Math.floor(f)), b = v.size + y * 2, x = "";
	return v.modules.forEach((e, t) => {
		for (let n = 0; n < v.size; n++) {
			if (!e[n]) continue;
			let r = n;
			for (; n + 1 < v.size && e[n + 1];) n++;
			x += `M${r + y} ${t + y}h${n - r + 1}v1h-${n - r + 1}z`;
		}
	}), /* @__PURE__ */ c("svg", {
		ref: g,
		..._,
		role: "img",
		"aria-label": p,
		width: d,
		height: d,
		viewBox: `0 0 ${b} ${b}`,
		shapeRendering: "crispEdges",
		className: e("block", h),
		children: [/* @__PURE__ */ s("rect", {
			width: b,
			height: b,
			fill: "var(--qr-background)"
		}), /* @__PURE__ */ s("path", {
			d: x,
			fill: "var(--qr-foreground)"
		})]
	});
}
//#endregion
export { l as QrCode };
