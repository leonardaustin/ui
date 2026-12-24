import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { OverlayBodyContext as r } from "../../providers/SurfaceContext.js";
import { InlineFormContext as i } from "./InlineFormContext.js";
import { HeadingLevelContext as a, useHeadingLevel as o } from "../../providers/HeadingLevelContext.js";
import { FormActionsBase as s } from "./FormActions.js";
import { Card as c } from "./Card.js";
import { Grid as l } from "./Grid.js";
import { createElement as u, useContext as d, useEffect as f, useId as p, useReducer as m, useRef as h } from "react";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
//#region src/components/ui/Form.tsx
function v({ onSubmit: a, actions: o, actionPlacement: c = "footer", errorSummary: l, children: u, className: p, ...v }) {
	n("Form", p);
	let y = d(r);
	t(!!o || y, "Form:actions", "[ui/Form] Supply actions when the form is outside an overlay (D1). See RULEBOOK.md#d1.");
	let b = h(null), [x, S] = m((e) => e + 1, 0), C = h(0);
	f(() => {
		!b.current || C.current === x || (C.current = x, b.current.focus());
	}, [x, l]);
	let w = c === "header", T = c === "inline", E = o && /* @__PURE__ */ g(s, {
		actions: o,
		confirmation: !1,
		collapseLabels: w
	});
	return /* @__PURE__ */ _("form", {
		...v,
		className: e(T ? "ui-form-inline" : "space-y-6", p),
		onSubmit: (e) => {
			S(), a(e);
		},
		children: [
			w && E,
			l && /* @__PURE__ */ g("div", {
				role: "alert",
				tabIndex: -1,
				ref: b,
				className: "text-danger-fg text-xs",
				children: l
			}),
			/* @__PURE__ */ g(i, {
				value: T,
				children: u
			}),
			!w && E
		]
	});
}
function y(e) {
	return n("SettingsSection", e.className), /* @__PURE__ */ g(b, { ...e });
}
function b({ title: t, cardIcon: n, description: r, divider: i, children: s, className: l, ...d }) {
	let f = Math.max(2, Math.min(6, o() + 1)), m = p();
	return n ? /* @__PURE__ */ g("section", {
		"aria-label": t,
		...d,
		className: l,
		children: /* @__PURE__ */ g(c, {
			icon: n,
			title: t,
			description: r,
			children: s
		})
	}) : /* @__PURE__ */ _("section", {
		"aria-labelledby": m,
		...d,
		className: e(i ? "space-y-4" : "space-y-3", l),
		children: [/* @__PURE__ */ _("div", {
			className: e("space-y-1", i && "border-border border-b pb-2"),
			children: [u("h" + f, {
				id: m,
				className: e("text-text-primary", i ? "font-heading text-xs font-semibold" : "text-sm font-medium")
			}, t), r && /* @__PURE__ */ g("p", {
				className: "text-text-secondary text-xs",
				children: r
			})]
		}), /* @__PURE__ */ g(a, {
			value: f,
			children: s
		})]
	});
}
function x({ columns: e, children: r, ...a }) {
	return n("FormSection", a.className), t(!d(i), "FormSection:inline", "[ui/FormSection] Pass fields directly to a Form with actionPlacement=\"inline\" (F5). See RULEBOOK.md#f5."), /* @__PURE__ */ g(b, {
		...a,
		children: /* @__PURE__ */ g(l, {
			columns: e === 2 ? {
				base: 1,
				sm: 2
			} : 1,
			gap: 4,
			children: r
		})
	});
}
//#endregion
export { v as Form, x as FormSection, y as SettingsSection };
