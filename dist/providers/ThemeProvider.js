import { SettingsContext as e } from "./SettingsContext.js";
import { applyThemeClasses as t } from "./themeClasses.js";
import { ThemeContext as n } from "./ThemeContext.js";
import { useContext as r, useEffect as i } from "react";
import { jsx as a } from "react/jsx-runtime";
//#region src/providers/ThemeProvider.tsx
function o({ children: o }) {
	let { resolvedTheme: s } = r(e);
	return i(() => {
		t(document.documentElement.classList, s);
	}, [s]), /* @__PURE__ */ a(n.Provider, {
		value: { theme: s },
		children: o
	});
}
//#endregion
export { o as ThemeProvider };
