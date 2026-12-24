import { useEffect as e } from "react";
//#region src/lib/useTooltipEscape.ts
function t(t, n) {
	e(() => {
		if (!t) return;
		let e = (e) => {
			e.key === "Escape" && (e.preventDefault(), n(!1));
		};
		return document.addEventListener("keydown", e, !0), () => document.removeEventListener("keydown", e, !0);
	}, [t, n]);
}
//#endregion
export { t as useTooltipEscape };
