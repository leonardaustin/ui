import { createContext as e, useContext as t, useLayoutEffect as n, useRef as r } from "react";
import { jsx as i } from "react/jsx-runtime";
//#region src/components/ui/Masonry.tsx
var a = e(!1), o = 4;
function s({ span: e, children: s }) {
	let c = t(a), l = r(null);
	return n(() => {
		if (!c) return;
		let e = l.current, t = new ResizeObserver(([t]) => {
			let n = Math.ceil(t.borderBoxSize[0].blockSize / o);
			e.style.gridRowEnd = `span ${n}`;
		});
		return t.observe(e, { box: "border-box" }), () => {
			t.disconnect(), e.style.gridRowEnd = "";
		};
	}, [c]), /* @__PURE__ */ i("div", {
		ref: l,
		"data-span": e,
		children: s
	});
}
function c({ children: e, fade: t, layout: n }) {
	let r = n === "bricks";
	return /* @__PURE__ */ i("div", {
		className: "ui-masonry",
		"data-fade": t || void 0,
		children: /* @__PURE__ */ i("div", {
			"data-bricks": r || void 0,
			style: r ? { gridAutoRows: `minmax(${o}px, auto)` } : void 0,
			children: /* @__PURE__ */ i(a, {
				value: r,
				children: e
			})
		})
	});
}
//#endregion
export { c as Masonry, s as MasonryItem };
