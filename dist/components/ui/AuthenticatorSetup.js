import { Text as e } from "./Text.js";
import { Button as t } from "./Button.js";
import { CopyButton as n } from "./CopyButton.js";
import { Grid as r } from "./Grid.js";
import { Stack as i } from "./Stack.js";
import { QrCode as a } from "./QrCode.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Download as c } from "lucide-react";
//#region src/components/ui/AuthenticatorSetup.tsx
function l({ uri: t, setupKey: c, "aria-label": l }) {
	return /* @__PURE__ */ s(i, {
		gap: 4,
		children: [/* @__PURE__ */ o(i, {
			gap: 2,
			align: "center",
			children: /* @__PURE__ */ o(a, {
				framed: !0,
				value: t,
				size: 176,
				"aria-label": l
			})
		}), /* @__PURE__ */ s(i, {
			gap: 1.5,
			children: [/* @__PURE__ */ o(e, {
				as: "p",
				tone: "secondary",
				children: "Can't scan? Enter this key manually."
			}), /* @__PURE__ */ s(r, {
				inset: !0,
				columns: "minmax(0, 1fr) auto",
				gap: 2,
				align: "center",
				role: "group",
				"aria-label": "Setup key",
				children: [/* @__PURE__ */ o(e, {
					as: "code",
					children: c
				}), /* @__PURE__ */ o(n, {
					iconOnly: !0,
					value: c.replace(/\s/g, ""),
					label: "Copy setup key"
				})]
			})]
		})]
	});
}
function u({ codes: a }) {
	let l = a.join("\n");
	return /* @__PURE__ */ s(i, {
		gap: 4,
		children: [
			/* @__PURE__ */ o(r, {
				inset: !0,
				columns: 2,
				gap: 1.5,
				justify: "center",
				role: "group",
				"aria-label": "Backup codes",
				children: a.map((t) => /* @__PURE__ */ o(e, {
					as: "code",
					children: t
				}, t))
			}),
			/* @__PURE__ */ o(e, {
				as: "p",
				size: "2xs",
				tone: "muted",
				children: "Each code can be used once. Store them somewhere safe, like a password manager."
			}),
			/* @__PURE__ */ s(r, {
				columns: 2,
				gap: 2,
				children: [/* @__PURE__ */ o(n, {
					value: l,
					label: "Copy",
					"aria-label": "Copy backup codes"
				}), /* @__PURE__ */ o(t, {
					variant: "secondary",
					icon: c,
					href: `data:text/plain;charset=utf-8,${encodeURIComponent(l + "\n")}`,
					download: "backup-codes.txt",
					"aria-label": "Download backup codes",
					children: "Download"
				})]
			})
		]
	});
}
//#endregion
export { l as AuthenticatorSetup, u as RecoveryCodes };
