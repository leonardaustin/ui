import { mergeRefs as e } from "../../lib/mergeRefs.js";
import { useCallback as t, useEffect as n, useRef as r, useState as i } from "react";
//#region src/components/charts/useChartSize.ts
function a(e) {
	let [t, r] = i();
	return n(() => {
		if (!e.current || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(([e]) => {
			let { width: t, height: n } = e.contentRect;
			t > 0 && n > 0 && r({
				width: t,
				height: n
			});
		});
		return t.observe(e.current), () => t.disconnect();
	}, [e]), t;
}
function o(n) {
	let i = r(null), o = t((t) => e(i, n)(t), [n]), s = a(i);
	return {
		rootRef: o,
		size: s,
		viewBoxWidth: s?.width ?? 600
	};
}
//#endregion
export { o as useBarChartSize, a as useChartSize };
