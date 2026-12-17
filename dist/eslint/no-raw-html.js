//#region src/eslint/no-raw-html.ts
var e = {
	div: "Stack or Inline",
	section: "PageSection",
	main: "Page",
	header: "Page or PageSection",
	aside: "MainAsideLayout",
	nav: "NavTabs",
	footer: "Stack",
	article: "Card",
	p: "Text",
	span: "Text",
	strong: "Text",
	em: "Text",
	small: "Text",
	button: "Button",
	a: "Button with href",
	input: "TextInput or a field control",
	select: "Select",
	option: "Select",
	textarea: "Textarea",
	label: "FormField",
	form: "Form",
	fieldset: "Fieldset",
	legend: "Fieldset",
	dialog: "Dialog",
	ul: "List",
	ol: "ProseList",
	li: "ListItem",
	dl: "MetadataGrid",
	dt: "MetadataGrid",
	dd: "MetadataGrid",
	table: "Table",
	thead: "Table",
	tbody: "Table",
	tfoot: "Table",
	tr: "Table",
	th: "Table",
	td: "Table",
	details: "Disclosure",
	summary: "Disclosure",
	pre: "CodeBlock",
	code: "CodeBlock",
	kbd: "Kbd",
	progress: "ProgressBar",
	meter: "Meter",
	audio: "AudioPlayer"
}, t = { create(t) {
	return { "JSXOpeningElement[name.type='JSXIdentifier']"(n) {
		let r = t.sourceCode.getFirstToken(n, 1).value;
		Object.hasOwn(e, r) && t.report({
			node: n,
			message: `Use ${e[r]} instead of <${r}>.`
		});
	} };
} };
//#endregion
export { t as default };
