import { jsx as e } from "react/jsx-runtime";
//#region src/components/ui/Masonry.tsx
function t({ children: t, fade: n }) {
	return /* @__PURE__ */ e("div", {
		className: "ui-masonry",
		"data-fade": n || void 0,
		children: /* @__PURE__ */ e("div", { children: t })
	});
}
//#endregion
export { t as Masonry };
