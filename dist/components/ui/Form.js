import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { OverlayBodyContext as r } from "../../providers/SurfaceContext.js";
import { HeadingLevelContext as i, useHeadingLevel as a } from "../../providers/HeadingLevelContext.js";
import { FormActionsBase as o } from "./FormActions.js";
import { Card as s } from "./Card.js";
import { Grid as c } from "./Grid.js";
import { createElement as l, useContext as u, useEffect as d, useId as f, useReducer as p, useRef as m } from "react";
import { jsx as h, jsxs as g } from "react/jsx-runtime";
//#region src/components/ui/Form.tsx
function _({ onSubmit: i, actions: a, actionPlacement: s = "footer", errorSummary: c, children: l, className: f, ..._ }) {
	n("Form", f);
	let v = u(r);
	t(!!a || v, "Form:actions", "[ui/Form] Supply actions when the form is outside an overlay (D1). See RULEBOOK.md#d1.");
	let y = m(null), [b, x] = p((e) => e + 1, 0), S = m(0);
	d(() => {
		!y.current || S.current === b || (S.current = b, y.current.focus());
	}, [b, c]);
	let C = s === "header", w = a && /* @__PURE__ */ h(o, {
		actions: a,
		confirmation: !1,
		collapseLabels: C
	});
	return /* @__PURE__ */ g("form", {
		..._,
		className: e("space-y-6", f),
		onSubmit: (e) => {
			x(), i(e);
		},
		children: [
			C && w,
			c && /* @__PURE__ */ h("div", {
				role: "alert",
				tabIndex: -1,
				ref: y,
				className: "text-danger-fg text-xs",
				children: c
			}),
			l,
			!C && w
		]
	});
}
function v(e) {
	return n("SettingsSection", e.className), /* @__PURE__ */ h(y, { ...e });
}
function y({ title: t, cardIcon: n, description: r, divider: o, children: c, className: u, ...d }) {
	let p = Math.max(2, Math.min(6, a() + 1)), m = f();
	return n ? /* @__PURE__ */ h("section", {
		"aria-label": t,
		...d,
		className: u,
		children: /* @__PURE__ */ h(s, {
			icon: n,
			title: t,
			description: r,
			children: c
		})
	}) : /* @__PURE__ */ g("section", {
		"aria-labelledby": m,
		...d,
		className: e(o ? "space-y-4" : "space-y-3", u),
		children: [/* @__PURE__ */ g("div", {
			className: e("space-y-1", o && "border-border border-b pb-2"),
			children: [l("h" + p, {
				id: m,
				className: e("text-text-primary", o ? "font-heading text-xs font-semibold" : "text-sm font-medium")
			}, t), r && /* @__PURE__ */ h("p", {
				className: "text-text-secondary text-xs",
				children: r
			})]
		}), /* @__PURE__ */ h(i, {
			value: p,
			children: c
		})]
	});
}
function b({ columns: e, children: t, ...r }) {
	return n("FormSection", r.className), /* @__PURE__ */ h(y, {
		...r,
		children: /* @__PURE__ */ h(c, {
			columns: e === 2 ? {
				base: 1,
				sm: 2
			} : 1,
			gap: 4,
			children: t
		})
	});
}
//#endregion
export { _ as Form, b as FormSection, v as SettingsSection };
