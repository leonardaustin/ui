import { useEffect as e, useState as t } from "react";
//#region src/components/charts/useChartSize.ts
function n(n) {
	let [r, i] = t();
	return e(() => {
		if (!n.current || typeof ResizeObserver > "u") return;
		let e = new ResizeObserver(([e]) => {
			let { width: t, height: n } = e.contentRect;
			t > 0 && n > 0 && i({
				width: t,
				height: n
			});
		});
		return e.observe(n.current), () => e.disconnect();
	}, [n]), r;
}
//#endregion
export { n as useChartSize };
