import { mergeRefs as e } from "../../lib/mergeRefs.js";
import { useLayoutEffect as t, useMemo as n, useRef as r } from "react";
import { jsx as i } from "react/jsx-runtime";
//#region src/components/app-shell/TitleBarSpace.tsx
function a({ height: a, dragStyle: o, ref: s, ...c }) {
	let l = r(null), u = n(() => e(l, s), [s]);
	return t(() => {
		let { style: e } = l.current.ownerDocument.documentElement;
		return e.setProperty("--titlebar-height", `${a}px`), () => void e.removeProperty("--titlebar-height");
	}, [a]), /* @__PURE__ */ i("div", {
		...c,
		ref: u,
		"aria-hidden": "true",
		className: "ui-title-bar-space",
		style: {
			...o,
			height: a
		}
	});
}
//#endregion
export { a as TitleBarSpace };
