import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { QrCapacityError as r, encodeQrCode as i } from "../../lib/qrCode.js";
import { useMemo as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/QrCode.tsx
function l({ value: l, errorCorrection: u = "M", size: d = 160, framed: f, margin: p = 4, "aria-label": m, fallback: h = null, className: g, ref: _, ...v }) {
	n("QrCode", g), t("QrCode", "aria-label", m, "A1");
	let y = a(() => {
		if (!l) return null;
		try {
			return i(l, u);
		} catch (e) {
			if (e instanceof r) return "too-long";
			throw e;
		}
	}, [l, u]);
	if (!y) return null;
	if (y === "too-long") return /* @__PURE__ */ s(o, { children: h });
	let b = Math.max(0, Math.floor(p)), x = y.size + b * 2, S = "";
	y.modules.forEach((e, t) => {
		for (let n = 0; n < y.size; n++) {
			if (!e[n]) continue;
			let r = n;
			for (; n + 1 < y.size && e[n + 1];) n++;
			S += `M${r + b} ${t + b}h${n - r + 1}v1h-${n - r + 1}z`;
		}
	});
	let C = /* @__PURE__ */ c("svg", {
		ref: _,
		...v,
		role: "img",
		"aria-label": m,
		width: d,
		height: d,
		viewBox: `0 0 ${x} ${x}`,
		shapeRendering: "crispEdges",
		className: e("block", g),
		children: [/* @__PURE__ */ s("rect", {
			width: x,
			height: x,
			fill: "var(--qr-background)"
		}), /* @__PURE__ */ s("path", {
			d: S,
			fill: "var(--qr-foreground)"
		})]
	});
	return f ? /* @__PURE__ */ s("div", {
		className: "border-border w-fit overflow-hidden rounded-md border",
		children: C
	}) : C;
}
//#endregion
export { l as QrCode };
