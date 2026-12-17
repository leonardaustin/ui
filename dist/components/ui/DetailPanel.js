import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { OverlayBodyContext as r, SurfaceContext as ee } from "../../providers/SurfaceContext.js";
import { DialogBodyContext as i } from "./ActionGroup.js";
import { OverlayContext as te, useOverlayEscape as ne } from "../../hooks/useOverlayStack.js";
import { mergeRefs as re } from "../../lib/mergeRefs.js";
import { ResizeHandle as a } from "./ResizeHandle.js";
import { ToolbarContext as ie } from "../../providers/ToolbarContext.js";
import { ActionButtons as o } from "./ActionButton.js";
import { useContext as s, useEffect as c, useId as l, useLayoutEffect as u, useMemo as ae, useRef as d, useState as f } from "react";
import { Fragment as oe, jsx as p, jsxs as m } from "react/jsx-runtime";
import { PanelRightClose as se, PanelRightOpen as ce, X as le } from "lucide-react";
//#region src/components/ui/DetailPanel.tsx
function h({ open: h, onOpenChange: g, actions: _, title: v, children: ue, className: y, sticky: b = !1, resizable: de = !0, defaultWidth: x = 360, minWidth: fe = 260, maxWidth: pe = 700, fraction: S, defaultFraction: C, minFraction: w, maxFraction: T, onFractionChange: E, collapsed: D = !1, onCollapsedChange: O, railIndicator: me, overlay: k = !1, autoFocus: A = !0, ref: j, id: M, ...N }) {
	let P = s(r);
	n("DetailPanel", y), t(typeof g == "function", "DetailPanel:onOpenChange", "[ui/DetailPanel] Supply onOpenChange (D1). See RULEBOOK.md#d1.");
	let F = () => g(!1), I = d(null), L = ae(() => re(j, I), [j]), R = d(null), z = d(null), B = d(null), V = d(null), H = d(!1), U = d(D), W = l(), G = l(), he = l(), K = M ?? he, [q, ge] = f(x), [_e, ve] = f(C ?? .5), [ye, be] = f(!1), J = S !== void 0 || C !== void 0 || w !== void 0 || T !== void 0 || E !== void 0, Y = J ? Math.max(0, Math.min(1, w ?? .3)) : fe, X = J ? Math.max(Y, Math.min(1, T ?? .7)) : Math.max(Y, pe), Z = (e) => Math.max(Y, Math.min(X, e)), Q = J ? Z(S ?? _e) : q, xe = J ? C ?? .5 : x, Se = J ? `${Q * 100}%` : q, Ce = ne(h && !D, () => F(), I), $ = d(!1);
	c(() => {
		let e = I.current;
		if (!e) return;
		let t = () => {
			H.current = e.contains(e.ownerDocument.activeElement);
		};
		return t(), e.ownerDocument.addEventListener("focusin", t), () => e.ownerDocument.removeEventListener("focusin", t);
	}, []), u(() => {
		h || (H.current = !1), h && U.current !== D && H.current && (D ? B : V).current?.focus(), U.current = D;
	}, [D, h]), c(() => {
		let e = I.current, t = e?.ownerDocument.activeElement;
		h && !$.current && A && !e?.contains(t ?? null) && !t?.closest("[role=\"dialog\"][aria-modal=\"true\"], dialog[open]") && R.current?.focus(), $.current = h;
	}, [h, A]), u(() => {
		if (!h || D || !J) return;
		let e = I.current?.parentElement, t = z.current;
		if (!e || !t) return;
		let n = (e) => {
			t.style.width = `${e * Q}px`;
		};
		n(e.getBoundingClientRect().width);
		let r = new ResizeObserver(([e]) => {
			n(e.contentRect.width);
		});
		return r.observe(e), () => r.disconnect();
	}, [
		h,
		D,
		J,
		Q
	]);
	function we(e) {
		let t = Z(e);
		J ? (S === void 0 && ve(t), E?.(t)) : ge(t);
	}
	return /* @__PURE__ */ p("section", {
		...N,
		ref: L,
		id: K,
		role: "region",
		"aria-labelledby": h ? G : void 0,
		"aria-hidden": !h || void 0,
		className: e("border-border relative shrink-0 border-l", k ? "ui-glass ui-glass-popover bg-bg-secondary" : "bg-bg-pinned", !(ye && h && !D) && "transition-[width] duration-[200ms] ease-out", y),
		style: {
			width: h ? D ? "3rem" : Se : 0,
			position: k ? "absolute" : b ? "sticky" : void 0,
			top: k ? 0 : b ? "var(--detail-panel-top, 0px)" : void 0,
			right: k ? 0 : void 0,
			bottom: k ? 0 : void 0,
			height: b && !k ? "calc(100vh - var(--detail-panel-top, 0px))" : void 0,
			alignSelf: b && !k ? "flex-start" : void 0,
			zIndex: k ? 10 : void 0
		},
		children: h && /* @__PURE__ */ m(te.Provider, {
			value: Ce,
			children: [de && !D && /* @__PURE__ */ p(a, {
				controls: K,
				value: Q,
				min: Y,
				max: X,
				fraction: J,
				onResize: (e) => we(e ?? xe),
				onResizing: be
			}), /* @__PURE__ */ p("div", {
				className: "h-full overflow-hidden",
				children: /* @__PURE__ */ m("div", {
					ref: z,
					className: "animate-fade-in flex h-full flex-col",
					style: { width: D ? "3rem" : J ? void 0 : q },
					children: [/* @__PURE__ */ m("div", {
						className: e("border-border flex shrink-0 items-center justify-between border-b px-3", D ? "flex-col gap-2 py-3" : "h-10"),
						children: [/* @__PURE__ */ p("h3", {
							ref: R,
							id: G,
							tabIndex: -1,
							className: "text-text-primary truncate text-xs font-semibold",
							style: D ? {
								writingMode: "vertical-rl",
								maxHeight: "12rem"
							} : void 0,
							children: v
						}), D ? /* @__PURE__ */ m(oe, { children: [me, O && /* @__PURE__ */ m("button", {
							type: "button",
							onClick: () => O(!1),
							ref: B,
							"aria-labelledby": `${W} ${G}`,
							className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 shrink-0 items-center justify-center rounded",
							children: [/* @__PURE__ */ p("span", {
								id: W,
								className: "sr-only",
								children: "Expand"
							}), /* @__PURE__ */ p(ce, { className: "h-3.5 w-3.5" })]
						})] }) : /* @__PURE__ */ m("div", {
							className: "flex shrink-0 items-center gap-1",
							children: [
								O && /* @__PURE__ */ m("button", {
									type: "button",
									onClick: () => O(!0),
									ref: V,
									"aria-labelledby": `${W} ${G}`,
									className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 items-center justify-center rounded",
									children: [/* @__PURE__ */ p("span", {
										id: W,
										className: "sr-only",
										children: "Collapse"
									}), /* @__PURE__ */ p(se, { className: "h-3.5 w-3.5" })]
								}),
								_ && /* @__PURE__ */ p(i, {
									value: !1,
									children: /* @__PURE__ */ p(o, { actions: _.map((e) => ({
										...e,
										disabled: e.disabled || e.loading
									})) })
								}),
								/* @__PURE__ */ p("button", {
									type: "button",
									onClick: F,
									className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded",
									"aria-label": "Close panel",
									children: /* @__PURE__ */ p(le, { className: "h-3.5 w-3.5" })
								})
							]
						})]
					}), /* @__PURE__ */ p("div", {
						hidden: D,
						inert: D,
						className: "min-h-0 flex-1 overflow-y-auto p-3",
						children: /* @__PURE__ */ p(ee, {
							value: "detail-panel",
							children: /* @__PURE__ */ p(r, {
								value: k || P,
								children: /* @__PURE__ */ p(ie, {
									value: !1,
									children: ue
								})
							})
						})
					})]
				})
			})]
		})
	});
}
//#endregion
export { h as DetailPanel };
