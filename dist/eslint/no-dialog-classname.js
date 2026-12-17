import { libraryComponent as e } from "./utils.js";
//#region src/eslint/no-dialog-classname.ts
var t = { create(t) {
	return { "JSXAttribute[name.name=\"className\"]"(n) {
		e(t, n.parent) === "Dialog" && t.report({
			node: n,
			message: "Use Dialog size to set its width (D6)."
		});
	} };
} };
//#endregion
export { t as default };
