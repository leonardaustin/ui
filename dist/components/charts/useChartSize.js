import { useCallback as e, useImperativeHandle as t, useRef as n, useState as r } from "react";
//#region src/components/charts/useChartSize.ts
function i(i) {
	let [a, o] = r(), s = n(null);
	return t(i, () => s.current, []), {
		rootRef: e((e) => {
			if (s.current = e, !e || typeof ResizeObserver > "u") return;
			let t = new ResizeObserver(([e]) => {
				let { width: t, height: n } = e.contentRect;
				t > 0 && n > 0 && o((e) => e?.width === t && e.height === n ? e : {
					width: t,
					height: n
				});
			});
			return t.observe(e), () => {
				t.disconnect(), s.current = null;
			};
		}, []),
		size: a,
		viewBoxWidth: a?.width ?? 600
	};
}
var a = i;
//#endregion
export { a as useBarChartSize, i as useChartSize };
