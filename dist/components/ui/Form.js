import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { OverlayBodyContext as r } from "../../providers/SurfaceContext.js";
import { HeadingLevelContext as i, useHeadingLevel as a } from "../../providers/HeadingLevelContext.js";
import { FormActions as o } from "./FormActions.js";
import { Grid as s } from "./Grid.js";
import { createElement as c, useContext as l, useEffect as u, useId as d, useReducer as f, useRef as p } from "react";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
//#region src/components/ui/Form.tsx
function g({ onSubmit: i, actions: a, errorSummary: s, children: c, className: d, ...g }) {
	n("Form", d);
	let _ = l(r);
	t(!!a || _, "Form:actions", "[ui/Form] Supply actions when the form is outside an overlay (D1). See RULEBOOK.md#d1.");
	let v = p(null), [y, b] = f((e) => e + 1, 0), x = p(0);
	return u(() => {
		!v.current || x.current === y || (x.current = y, v.current.focus());
	}, [y, s]), /* @__PURE__ */ h("form", {
		...g,
		className: e("space-y-6", d),
		onSubmit: (e) => {
			b(), i(e);
		},
		children: [
			s && /* @__PURE__ */ m("div", {
				role: "alert",
				tabIndex: -1,
				ref: v,
				className: "text-danger-fg text-xs",
				children: s
			}),
			c,
			a && /* @__PURE__ */ m(o, { actions: a })
		]
	});
}
function _(e) {
	return n("SettingsSection", e.className), /* @__PURE__ */ m(v, { ...e });
}
function v({ title: t, description: n, children: r, className: o, ...s }) {
	let l = Math.max(2, Math.min(6, a() + 1)), u = d();
	return /* @__PURE__ */ h("section", {
		"aria-labelledby": u,
		...s,
		className: e("space-y-3", o),
		children: [/* @__PURE__ */ h("div", {
			className: "space-y-1",
			children: [c("h" + l, {
				id: u,
				className: "text-text-primary text-sm font-medium"
			}, t), n && /* @__PURE__ */ m("p", {
				className: "text-text-secondary text-xs",
				children: n
			})]
		}), /* @__PURE__ */ m(i, {
			value: l,
			children: r
		})]
	});
}
function y({ columns: e, children: t, ...r }) {
	return n("FormSection", r.className), /* @__PURE__ */ m(v, {
		...r,
		children: /* @__PURE__ */ m(s, {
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
export { g as Form, y as FormSection, _ as SettingsSection };
