import e from "./button-variant.js";
import t from "./card-title.js";
import n from "./no-framed-table-in-card.js";
import r from "./column-kind.js";
import { recommended as i } from "./configs.js";
import a from "./control-name.js";
import o from "./filter-controls.js";
import s from "./hand-built-badge.js";
import c from "./no-all-sentinel.js";
import l from "./no-visible-page-title.js";
import u from "./no-back-link.js";
import d from "./no-busy-label-ternary.js";
import f from "./no-card-in-link.js";
import p from "./no-chart-data-guard.js";
import m from "./no-classname-on-library.js";
import h from "./no-count-in-title.js";
import g from "./no-dialog-classname.js";
import _ from "./no-error-empty-state.js";
import v from "./no-free-chart-colors.js";
import y from "./no-hand-pagination.js";
import b from "./no-locale-string-in-jsx.js";
import x from "./no-navigate-onclick.js";
import S from "./no-nested-card.js";
import C from "./no-raw-colour.js";
import w from "./no-raw-heading.js";
import T from "./no-raw-html.js";
import E from "./no-style-on-library.js";
import D from "./no-styling-kit.js";
import O from "./no-ternary-loading.js";
import k from "./no-utility-classes.js";
import A from "./one-primary-action.js";
import j from "./use-page-section.js";
import M from "./page-root.js";
import N from "./sentence-case.js";
import P from "./table-state-in-url.js";
import F from "./title-icon.js";
import I from "./use-form.js";
//#region src/eslint/index.ts
var L = {
	"no-classname-on-library": m,
	"no-style-on-library": E,
	"no-raw-html": T,
	"no-styling-kit": D,
	"no-utility-classes": k
}, R = {
	...L,
	"page-root": M,
	"no-visible-page-title": l,
	"no-back-link": u,
	"no-raw-heading": w,
	"use-page-section": j,
	"no-navigate-onclick": x,
	"card-title": t,
	"title-icon": F,
	"no-nested-card": S,
	"no-card-in-link": f,
	"no-error-empty-state": _,
	"no-ternary-loading": O,
	"no-framed-table-in-card": n,
	"column-kind": r,
	"no-hand-pagination": y,
	"table-state-in-url": P,
	"filter-controls": o,
	"no-all-sentinel": c,
	"use-form": I,
	"control-name": a,
	"no-busy-label-ternary": d,
	"button-variant": e,
	"one-primary-action": A,
	"no-dialog-classname": g,
	"no-count-in-title": h,
	"no-locale-string-in-jsx": b,
	"hand-built-badge": s,
	"no-raw-colour": C,
	"sentence-case": N,
	"no-free-chart-colors": v,
	"no-chart-data-guard": p
}, z = {
	rules: R,
	configs: { recommended: i(R) }
};
//#endregion
export { z as default, L as foundation };
