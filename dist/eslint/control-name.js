import { libraryComponent as e } from "./utils.js";
//#region src/eslint/control-name.ts
var t = /^(TextInput|Textarea|PasswordInput|TimeInput|Checkbox|Select)$/, n = /^(Checkbox|Select|Slider|Toggle|ToggleGroup|TimeRangePicker|RadioPill|Combobox|DatePicker|DateRangePicker|DateTimePicker)$/;
function r(e) {
	if (e.type === "JSXSpreadAttribute") return !0;
	let t = e.value?.expression ?? e.value;
	if (!t || t.name === "undefined") return !1;
	let n = e.name?.name;
	return n === "type" ? t.value === "hidden" : /^(label|aria-label|aria-labelledby)$/.test(n ?? "") && (!("value" in t) || typeof t.value == "string" && !!t.value.trim());
}
var i = { create(i) {
	return { JSXOpeningElement(a) {
		let o = e(i, a);
		if (typeof o != "string" || !t.test(o) && !n.test(o)) return;
		let { attributes: s } = a;
		if (s.some(r)) return;
		if (t.test(o)) {
			for (let t = a.parent?.parent; t; t = t.parent) if (String(t.type) === "JSXElement" && e(i, t) === "FormField") return;
		}
		let c = a.parent;
		for (; c?.parent?.type === "ConditionalExpression" && c.parent.test !== c || c?.parent?.type === "LogicalExpression" && c.parent.right === c;) c = c.parent;
		let l = c?.parent?.parent;
		n.test(o) && l && String(l.type) === "JSXAttribute" && i.sourceCode.getFirstToken(l)?.value === "action" && e(i, l.parent) === "SettingRow" || i.report({
			node: a,
			message: `Give ${o} a label, aria-label or aria-labelledby (F6).`
		});
	} };
} };
//#endregion
export { i as default };
