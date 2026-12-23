import { DialogBodyContext as e } from "./ActionGroup.js";
import { Disclosure as t } from "./Disclosure.js";
import { Stack as n } from "./Stack.js";
import { Textarea as r } from "./Textarea.js";
import { TextInput as i } from "./TextInput.js";
import { Form as a } from "./Form.js";
import { useContext as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/MessageComposer.tsx
function l(e) {
	e?.scrollIntoView({ block: "center" });
}
function u({ id: u, defaultValue: d = {}, quotedText: f, defaultShowCopies: p = !!(d.cc || d.bcc), recipientPattern: m, attachments: h, scrollIntoView: g, onSend: _, onDiscard: v }) {
	let y = o(e), b = d.body ?? "";
	return /* @__PURE__ */ s(a, {
		id: u,
		ref: g ? l : void 0,
		onKeyDown: (e) => {
			!y && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), Array.from(e.currentTarget.elements).some((e) => (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement) && e.value !== e.defaultValue) || v());
		},
		actions: y ? void 0 : {
			confirm: {
				label: "Send",
				type: "submit"
			},
			cancel: {
				label: "Discard",
				onClick: v
			}
		},
		onSubmit: (e) => {
			e.preventDefault();
			let t = new FormData(e.currentTarget), n = (e) => String(t.get(e) ?? "").trim();
			_({
				to: n("to"),
				cc: n("cc"),
				bcc: n("bcc"),
				subject: n("subject"),
				body: n("body")
			});
		},
		children: /* @__PURE__ */ c(n, {
			gap: 3,
			children: [
				/* @__PURE__ */ s(i, {
					label: "To",
					name: "to",
					required: !0,
					pattern: m,
					defaultValue: d.to,
					placeholder: "recipient@example.com"
				}),
				/* @__PURE__ */ s(t, {
					variant: "plain",
					title: "Cc/Bcc",
					defaultOpen: p,
					children: /* @__PURE__ */ c(n, {
						gap: 3,
						children: [/* @__PURE__ */ s(i, {
							label: "Cc",
							name: "cc",
							defaultValue: d.cc,
							placeholder: "cc@example.com"
						}), /* @__PURE__ */ s(i, {
							label: "Bcc",
							name: "bcc",
							defaultValue: d.bcc,
							placeholder: "bcc@example.com"
						})]
					})
				}),
				/* @__PURE__ */ s(i, {
					label: "Subject",
					name: "subject",
					defaultValue: d.subject,
					placeholder: "Subject"
				}),
				/* @__PURE__ */ s(r, {
					label: "Message",
					name: "body",
					defaultValue: f ? b + "\n\n" + f : b,
					rows: y ? 9 : 5,
					placeholder: "Write your message…"
				}),
				h
			]
		})
	});
}
//#endregion
export { u as MessageComposer };
