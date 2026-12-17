import { useSettings as e } from "./useSettings.js";
import { isLightTheme as t } from "../config/theme.js";
import { useCallback as n } from "react";
//#region src/hooks/useApplyTheme.ts
function r() {
	let { setPreferredDarkTheme: r, setPreferredLightTheme: i, setColorMode: a } = e();
	return n((e) => {
		t(e) ? (i(e), a("light")) : (r(e), a("dark"));
	}, [
		r,
		i,
		a
	]);
}
//#endregion
export { r as useApplyTheme };
