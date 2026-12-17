import e from "./button-variant.js";
import t from "./card-title.js";
import n from "./no-framed-table-in-card.js";
import r from "./column-kind.js";
import { recommended as i } from "./configs.js";
import a from "./control-name.js";
import o from "./filter-controls.js";
import s from "./hand-built-badge.js";
import c from "./no-all-sentinel.js";
import l from "./no-busy-label-ternary.js";
import u from "./no-card-in-link.js";
import d from "./no-chart-data-guard.js";
import f from "./no-classname-on-library.js";
import p from "./no-count-in-title.js";
import m from "./no-dialog-classname.js";
import h from "./no-error-empty-state.js";
import g from "./no-free-chart-colors.js";
import _ from "./no-hand-pagination.js";
import v from "./no-locale-string-in-jsx.js";
import y from "./no-navigate-onclick.js";
import b from "./no-nested-card.js";
import x from "./no-raw-colour.js";
import S from "./no-raw-heading.js";
import C from "./no-raw-html.js";
import w from "./no-style-on-library.js";
import T from "./no-styling-kit.js";
import E from "./no-ternary-loading.js";
import D from "./no-utility-classes.js";
import O from "./one-primary-action.js";
import k from "./use-page-section.js";
import A from "./page-root.js";
import j from "./sentence-case.js";
import M from "./table-state-in-url.js";
import N from "./use-form.js";
//#region src/eslint/index.ts
var P = {
	"no-classname-on-library": f,
	"no-style-on-library": w,
	"no-raw-html": C,
	"no-styling-kit": T,
	"no-utility-classes": D
}, F = {
	...P,
	"page-root": A,
	"no-raw-heading": S,
	"use-page-section": k,
	"no-navigate-onclick": y,
	"card-title": t,
	"no-nested-card": b,
	"no-card-in-link": u,
	"no-error-empty-state": h,
	"no-ternary-loading": E,
	"no-framed-table-in-card": n,
	"column-kind": r,
	"no-hand-pagination": _,
	"table-state-in-url": M,
	"filter-controls": o,
	"no-all-sentinel": c,
	"use-form": N,
	"control-name": a,
	"no-busy-label-ternary": l,
	"button-variant": e,
	"one-primary-action": O,
	"no-dialog-classname": m,
	"no-count-in-title": p,
	"no-locale-string-in-jsx": v,
	"hand-built-badge": s,
	"no-raw-colour": x,
	"sentence-case": j,
	"no-free-chart-colors": g,
	"no-chart-data-guard": d
}, I = {
	rules: F,
	configs: { recommended: i(F) }
};
//#endregion
export { I as default, P as foundation };
