import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { OverlayBodyContext as ee, SurfaceContext as te, useSurface as ne } from "../../providers/SurfaceContext.js";
import { OverlayContext as re, useBodyScrollLock as ie, useOverlayEscape as ae } from "../../hooks/useOverlayStack.js";
import { focusPanel as oe, useOverlayFocusTrap as se } from "../../hooks/useFocusTrap.js";
import { PageRegistration as ce } from "../../providers/PageRegistration.js";
import { DialogBodyContext as le } from "./ActionGroup.js";
import { mergeRefs as ue } from "../../lib/mergeRefs.js";
import { PortalContainerContext as de, usePortalContainer as fe, usePortalContainerRef as pe } from "../../hooks/usePortalContainer.js";
import { ResizeHandle as me } from "./ResizeHandle.js";
import { ToolbarContext as he } from "../../providers/ToolbarContext.js";
import { InlineFormContext as ge } from "./InlineFormContext.js";
import { ActionButtons as _e } from "./ActionButton.js";
import { useContext as i, useEffect as a, useId as o, useLayoutEffect as s, useMemo as ve, useRef as c, useState as l } from "react";
import { Fragment as ye, jsx as u, jsxs as d } from "react/jsx-runtime";
import { PanelRightClose as be, PanelRightOpen as xe, X as Se } from "lucide-react";
//#region src/components/ui/DetailPanel.tsx
function f({ open: f, onOpenChange: Ce, actions: p, actionPlacement: m = "header", title: we, icon: h, children: Te, className: g, sticky: _ = !1, resizable: Ee = !0, showResizeHandle: De, defaultWidth: v = 360, minWidth: y = 260, maxWidth: Oe, fraction: b, defaultFraction: x, minFraction: S, maxFraction: C, onFractionChange: w, collapsed: T = !1, onCollapsedChange: E, railIndicator: ke, overlay: D = !1, sheetWhenNarrow: Ae = !1, onNarrowChange: O, autoFocus: k = !0, ref: A, id: je, ...Me }) {
	let Ne = i(ee), Pe = i(ce);
	r("DetailPanel", g), t("DetailPanel", "icon", h, "D14"), n(typeof Ce == "function", "DetailPanel:onOpenChange", "[ui/DetailPanel] Supply onOpenChange (D1). See RULEBOOK.md#d1.");
	let j = () => Ce(!1), M = c(null), N = ne() === "table-page" || Ae, [P, Fe] = l(), [F, Ie] = l({
		width: 0,
		max: 0,
		layout: 0
	});
	s(() => {
		if (!N && !D) return;
		let e = M.current?.parentElement;
		if (!e) return;
		let t = () => {
			let t = parseFloat(getComputedStyle(e.ownerDocument.documentElement).fontSize);
			Fe(e.clientWidth < 56 * t);
			let n = e.ownerDocument.defaultView.innerWidth;
			Ie({
				width: n,
				max: n - 2 * t,
				layout: e.clientWidth
			});
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), n.observe(e.ownerDocument.documentElement), () => n.disconnect();
	}, [N, D]), s(() => {
		N && P !== void 0 && O?.(P);
	}, [
		N,
		P,
		O
	]);
	let I = N && !!P && f && !T, Le = fe(), [Re, L] = pe(M), ze = ve(() => ue(A, L), [A, L]), R = c(null), z = ae(f && !T, () => j(), M);
	se(z, M, I, { initialFocusRef: R }), ie(I, M);
	let B = c(null), V = c(null), H = c(null), U = c(!1), Be = c(T), W = o(), G = o(), Ve = o(), He = je ?? Ve, [Ue, We] = l(v), [Ge, Ke] = l(x ?? .5), [qe, Je] = l(!1), K = b !== void 0 || x !== void 0 || S !== void 0 || C !== void 0 || w !== void 0, q = N && !P ? F.layout : 0, Ye = q ? Math.min(q * .7, q - 320) : 700, Xe = D && F.width ? F.width : Infinity, J = K ? Math.max(0, Math.min(1, S ?? (q ? y / q : .3))) : Math.min(y, Xe), Y = K ? Math.max(J, Math.min(1, C ?? (q ? Ye / q : .7))) : Math.max(J, Math.min(Xe, Oe ?? Ye)), Ze = (e) => Math.max(J, Math.min(Y, e)), X = Ze(K ? b ?? Ge : Ue), Qe = K ? x ?? .5 : v, $e = K ? `${X * 100}%` : X, Z = I && K ? F.width : 1, Q = I ? Math.min(Y * Z, F.max) : Y, et = c(!1);
	a(() => {
		let e = M.current;
		if (!e) return;
		let t = () => {
			U.current = e.contains(e.ownerDocument.activeElement);
		};
		return t(), e.ownerDocument.addEventListener("focusin", t), () => e.ownerDocument.removeEventListener("focusin", t);
	}, []), s(() => {
		f || (U.current = !1), f && Be.current !== T && U.current && (T ? V : H).current?.focus(), Be.current = T;
	}, [T, f]), a(() => {
		if (N && P === void 0) return;
		let e = M.current, t = e?.ownerDocument.activeElement;
		f && !et.current && k && !e?.contains(t ?? null) && !t?.closest("[role=\"dialog\"][aria-modal=\"true\"], dialog[open]") && oe(R.current), et.current = f;
	}, [
		f,
		k,
		N,
		P
	]), s(() => {
		if (!f || T || !K || I) return;
		let e = M.current?.parentElement, t = B.current;
		if (!e || !t) return;
		let n = (e) => {
			t.style.width = `${e * X}px`;
		};
		if (n(e.getBoundingClientRect().width), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(([e]) => {
			n(e.contentRect.width);
		});
		return r.observe(e), () => r.disconnect();
	}, [
		f,
		T,
		K,
		X,
		I
	]);
	function tt(e) {
		let t = Ze(e);
		K ? (b === void 0 && Ke(t), w?.(t)) : We(t);
	}
	let $ = p?.length ? /* @__PURE__ */ u(le, {
		value: !1,
		children: /* @__PURE__ */ u(_e, { actions: p.map((e) => ({
			...e,
			disabled: e.disabled || "href" in e && e.loading
		})) })
	}) : null, nt = /* @__PURE__ */ u("section", {
		...Me,
		ref: ze,
		id: He,
		role: I ? "dialog" : "region",
		"data-detail-panel": f && !T ? "" : void 0,
		"aria-modal": I || void 0,
		"aria-labelledby": f ? G : void 0,
		"aria-hidden": !f || void 0,
		hidden: N && P && !f,
		className: e("border-border shrink-0 border-l", I ? "ui-glass ui-sheet-full-narrow bg-bg-secondary animate-slide-in-right fixed inset-y-0 right-0 z-50 mt-[var(--titlebar-height,0px)] shadow-lg" : D ? "ui-glass ui-glass-popover bg-bg-secondary" : "relative bg-bg-pinned", !I && !(qe && f && !T) && "transition-[width] duration-[200ms] ease-out", g),
		style: I ? {
			width: $e,
			maxWidth: "calc(100vw - 2rem)"
		} : {
			width: f ? T ? "3rem" : $e : 0,
			position: D ? "absolute" : _ ? "sticky" : void 0,
			top: D ? 0 : _ ? Pe ? "var(--detail-panel-top, 0px)" : "calc(var(--detail-panel-top, 0px) + var(--titlebar-height, 0px))" : void 0,
			right: D ? 0 : void 0,
			bottom: D ? 0 : void 0,
			height: _ && !D ? "calc(100vh - var(--detail-panel-top, 0px) - var(--titlebar-height, 0px))" : void 0,
			alignSelf: _ && !D ? "flex-start" : void 0,
			zIndex: D ? 10 : void 0
		},
		children: f && /* @__PURE__ */ d(re.Provider, {
			value: z,
			children: [Ee && !T && (!I || F.width >= 640) && /* @__PURE__ */ u(me, {
				controls: He,
				showGrip: De,
				value: Math.min(X * Z, Q),
				min: Math.min(J * Z, Q),
				max: Q,
				fraction: K && !I,
				onResize: (e) => tt(e === null ? Qe : Math.min(e, Q) / Z),
				onResizing: Je
			}), /* @__PURE__ */ u("div", {
				className: "h-full overflow-hidden",
				children: /* @__PURE__ */ d("div", {
					ref: B,
					className: "animate-fade-in flex h-full flex-col",
					style: { width: I ? "100%" : T ? "3rem" : K ? void 0 : X },
					children: [/* @__PURE__ */ d("div", {
						className: e("border-border flex shrink-0 items-center justify-between border-b px-3", T ? "flex-col gap-2 py-3" : "h-10", I && "ui-sheet-header"),
						children: [/* @__PURE__ */ d("h3", {
							ref: R,
							id: G,
							tabIndex: -1,
							className: "text-text-primary flex min-w-0 items-center gap-2 text-xs font-semibold",
							style: T ? {
								writingMode: "vertical-rl",
								maxHeight: "12rem"
							} : void 0,
							children: [h && /* @__PURE__ */ u(h, {
								"aria-hidden": "true",
								className: "h-4 w-4 shrink-0"
							}), /* @__PURE__ */ u("span", {
								className: "truncate",
								children: we
							})]
						}), T ? /* @__PURE__ */ d(ye, { children: [ke, E && /* @__PURE__ */ d("button", {
							type: "button",
							onClick: () => E(!1),
							ref: V,
							"aria-labelledby": `${W} ${G}`,
							className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 shrink-0 items-center justify-center rounded",
							children: [/* @__PURE__ */ u("span", {
								id: W,
								className: "sr-only",
								children: "Expand"
							}), /* @__PURE__ */ u(xe, { className: "h-3.5 w-3.5" })]
						})] }) : /* @__PURE__ */ d("div", {
							className: "flex shrink-0 items-center gap-1",
							children: [
								E && /* @__PURE__ */ d("button", {
									type: "button",
									onClick: () => E(!0),
									ref: H,
									"aria-labelledby": `${W} ${G}`,
									className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 items-center justify-center rounded",
									children: [/* @__PURE__ */ u("span", {
										id: W,
										className: "sr-only",
										children: "Collapse"
									}), /* @__PURE__ */ u(be, { className: "h-3.5 w-3.5" })]
								}),
								m === "header" && $,
								/* @__PURE__ */ u("button", {
									type: "button",
									onClick: j,
									className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded",
									"data-variant": "icon",
									"aria-label": "Close panel",
									children: /* @__PURE__ */ u(Se, { className: "h-3.5 w-3.5" })
								})
							]
						})]
					}), /* @__PURE__ */ d("div", {
						hidden: T,
						inert: T,
						className: "min-h-0 flex-1 overflow-y-auto p-3",
						children: [/* @__PURE__ */ u(te, {
							value: "detail-panel",
							children: /* @__PURE__ */ u(ee, {
								value: I || D || Ne,
								children: /* @__PURE__ */ u(he, {
									value: !1,
									children: /* @__PURE__ */ u(ge, {
										value: !1,
										children: Te
									})
								})
							})
						}), m === "footer" && $ && /* @__PURE__ */ u("div", {
							className: "border-border mt-4 flex flex-wrap gap-2 border-t pt-3",
							children: $
						})]
					})]
				})
			})]
		})
	});
	return /* @__PURE__ */ d(de, {
		value: I ? Re : Le,
		children: [I && /* @__PURE__ */ u("div", {
			className: "bg-bg-overlay animate-fade-in fixed inset-0 z-50",
			onClick: j
		}), nt]
	});
}
//#endregion
export { f as DetailPanel };
