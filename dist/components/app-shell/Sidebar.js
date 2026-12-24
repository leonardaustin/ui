import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { isContentOnly as r } from "./navContent.js";
import { handleAppShellNavigate as i, isAppShellPathActive as a, navigateToPath as o } from "./navigation.js";
import { NavigateContext as s } from "../../providers/NavigateContext.js";
import { Anchor as c } from "../../providers/LinkProvider.js";
import { usePortalContainer as l } from "../../hooks/usePortalContainer.js";
import { NavSection as u } from "./NavSection.js";
import { useAnchoredPopup as d } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as f } from "../../hooks/useDismiss.js";
import { useSettings as p } from "../../hooks/useSettings.js";
import { usesThemeAccent as m } from "../../providers/accentColors.js";
import { Avatar as h } from "../ui/Avatar.js";
import { ResizeHandle as g } from "../ui/ResizeHandle.js";
import { useToast as _ } from "../ui/Toast.js";
import { StudioAccentControls as v } from "./StudioAccentControls.js";
import { use as y, useCallback as b, useId as x, useRef as S, useState as C } from "react";
import { Fragment as w, jsx as T, jsxs as E } from "react/jsx-runtime";
import { Accessibility as D, Check as O, ChevronsUpDown as k, LogOut as A, Monitor as j, Moon as M, Settings as N, Sun as P } from "lucide-react";
import { createPortal as F } from "react-dom";
//#region src/components/app-shell/Sidebar.tsx
var I = 48, L = {
	side: "right",
	align: "end",
	gap: 6
};
function R({ item: t, collapsed: n, currentPath: r, onNavigate: o }) {
	let s = a(t, r);
	return /* @__PURE__ */ E(c, {
		href: t.path,
		onClick: (e) => i(e, t.path, o),
		"aria-current": s ? "page" : void 0,
		className: e("ui-sidebar-link font-navigation relative flex items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", n ? "mx-auto w-[2em] justify-center" : "", s ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: n ? t.label : void 0,
		children: [
			s && /* @__PURE__ */ T("div", {
				className: "ui-sidebar-link-marker bg-accent absolute left-0 w-0.5 rounded-md",
				style: {
					top: "0.3em",
					bottom: "0.3em"
				}
			}),
			/* @__PURE__ */ T("span", {
				className: "shrink-0",
				children: /* @__PURE__ */ T(t.icon, { className: "h-3.5 w-3.5" })
			}),
			!n && /* @__PURE__ */ T("span", {
				className: "ui-sidebar-link-label min-w-0 flex-1 truncate text-xs",
				children: t.label
			}),
			!n && t.badge && /* @__PURE__ */ T("span", {
				className: "ml-auto shrink-0",
				children: t.badge
			})
		]
	});
}
function z({ brand: t, collapsed: n }) {
	let r = t.icon, i = t.name.trim().charAt(0).toUpperCase();
	return t.logo && !n ? /* @__PURE__ */ T("div", {
		className: "flex min-w-0 items-center gap-2 px-2",
		children: t.logo
	}) : /* @__PURE__ */ E("div", {
		className: e("flex min-w-0 items-center gap-2 px-2", n && "mx-auto justify-center px-0"),
		children: [r ? /* @__PURE__ */ T(r, { className: "text-accent h-3.5 w-3.5 shrink-0" }) : n && i && /* @__PURE__ */ T("span", {
			className: "text-accent-fg shrink-0 text-xs font-bold",
			children: i
		}), !n && /* @__PURE__ */ T("span", {
			className: "text-text-primary truncate text-xs font-semibold",
			children: t.name
		})]
	});
}
function B(e) {
	return e.role ?? e.email;
}
function V({ collapsed: t, accounts: n, initialAccountIndex: r = 0, onAccountChange: i, onSignOut: a, signOutPath: s, signOutLabel: c = "Sign out", onNavigate: u }) {
	let [p, m] = C(!1), g = l(), [_, v] = C(() => Math.min(r, Math.max(n.length - 1, 0))), y = S(null), x = S(null), D = b(() => m(!1), []);
	f(p, D, [x], [y]), d(p, y, x, {
		...L,
		onAnchorHidden: D
	});
	let j = n[_] ?? n[0], M = !!(a || s);
	function N() {
		m(!p);
	}
	function P(e, t) {
		v(t), i?.(e, t), m(!1);
	}
	function I() {
		m(!1), a ? a() : s && o(s, u);
	}
	return j ? /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ E("button", {
		type: "button",
		ref: y,
		onClick: N,
		className: e("font-navigation flex w-full cursor-pointer items-center gap-2 rounded px-2 transition-colors duration-[100ms]", "text-text-secondary hover:text-text-primary hover:bg-bg-hover", t && "justify-center px-0"),
		style: { height: "2.5em" },
		title: t ? j.name : void 0,
		children: [/* @__PURE__ */ T(h, {
			name: j.name,
			src: j.avatarSrc,
			size: "sm"
		}), !t && /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ E("div", {
			className: "min-w-0 flex-1 text-left",
			children: [/* @__PURE__ */ T("p", {
				className: "text-text-primary truncate text-xs leading-tight font-medium",
				children: j.name
			}), B(j) && /* @__PURE__ */ T("p", {
				className: "text-2xs text-text-tertiary truncate leading-tight",
				children: B(j)
			})]
		}), /* @__PURE__ */ T(k, { className: "text-text-tertiary h-3 w-3 shrink-0" })] })]
	}), p && F(/* @__PURE__ */ E("div", {
		ref: x,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-56 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ T("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Accounts"
			}),
			n.map((e, t) => /* @__PURE__ */ E("button", {
				type: "button",
				onClick: () => P(e, t),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-8 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ T(h, {
						name: e.name,
						src: e.avatarSrc,
						size: "sm"
					}),
					/* @__PURE__ */ E("div", {
						className: "min-w-0 flex-1 text-left",
						children: [/* @__PURE__ */ T("p", {
							className: "text-text-primary truncate text-xs leading-tight",
							children: e.name
						}), e.email && /* @__PURE__ */ T("p", {
							className: "text-2xs text-text-tertiary truncate leading-tight",
							children: e.email
						})]
					}),
					t === _ && /* @__PURE__ */ T(O, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, `${e.name}-${e.email ?? t}`)),
			M && /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ T("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ E("button", {
				type: "button",
				onClick: I,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ T(A, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ T("span", { children: c })]
			})] })
		]
	}), g ?? document.body)] }) : null;
}
function H({ collapsed: t, settingsPath: n, settingsLabel: r = "All Settings", onOpenSettings: i, onNavigate: a }) {
	let [s, c] = C(!1), u = l(), h = S(null), g = S(null), { resolvedTheme: y, fixedAccent: x, reducedMotion: k, setReducedMotion: A, colorMode: I, setColorMode: R } = p(), { toast: z } = _(), B = !!(n || i), V = b(() => c(!1), []);
	f(s, V, [g], [h]), d(s, h, g, {
		...L,
		onAnchorHidden: V
	});
	function H() {
		c(!s);
	}
	function U() {
		c(!1), i ? i() : n && o(n, a);
	}
	return /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ E("button", {
		type: "button",
		ref: h,
		onClick: H,
		className: e("font-navigation relative flex w-full items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", t ? "mx-auto w-[2em] justify-center" : "", s ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: t ? "Settings" : void 0,
		children: [/* @__PURE__ */ T(N, { className: "h-3.5 w-3.5 shrink-0" }), !t && /* @__PURE__ */ T("span", {
			className: "truncate text-xs",
			children: "Settings"
		})]
	}), s && F(/* @__PURE__ */ E("div", {
		ref: g,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-64 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ T("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Mode"
			}),
			[
				{
					value: "dark",
					label: "Dark",
					Icon: M
				},
				{
					value: "light",
					label: "Light",
					Icon: P
				},
				{
					value: "system",
					label: "System",
					Icon: j
				}
			].map(({ value: e, label: t, Icon: n }) => /* @__PURE__ */ E("button", {
				type: "button",
				onClick: () => R(e),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ T(n, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ T("span", {
						className: "flex-1 text-left",
						children: t
					}),
					I === e && /* @__PURE__ */ T(O, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, e)),
			!x && !m(y) && /* @__PURE__ */ E(w, { children: [
				/* @__PURE__ */ T("div", { className: "border-border my-1 border-t" }),
				/* @__PURE__ */ T("p", {
					className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
					children: "Accent"
				}),
				/* @__PURE__ */ T("div", {
					className: "flex flex-col gap-2 px-3 pb-2",
					children: /* @__PURE__ */ T(v, { compact: !0 })
				})
			] }),
			/* @__PURE__ */ T("div", { className: "border-border my-1 border-t" }),
			/* @__PURE__ */ E("button", {
				type: "button",
				onClick: () => {
					A(!k), z({
						tone: "info",
						message: k ? "Animations enabled" : "Animations disabled"
					});
				},
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ T(D, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ T("span", {
						className: "flex-1 text-left",
						children: "Reduced Motion"
					}),
					k && /* @__PURE__ */ T(O, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}),
			B && /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ T("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ E("button", {
				type: "button",
				onClick: U,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ T(N, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ T("span", {
					className: "flex-1 text-left",
					children: r
				})]
			})] })
		]
	}), u ?? document.body)] });
}
function U({ navSections: i, brand: a, accounts: o = [], initialAccountIndex: c, onAccountChange: l, onSignOut: d, signOutPath: f, signOutLabel: m, hideSettingsFooter: h, showResizeHandle: _, settingsPath: v, settingsLabel: b, onOpenSettings: S, currentPath: w, onNavigate: D, headerActions: O, className: k, ref: A, id: j, ...M }) {
	t("Sidebar", k);
	let N = D ?? y(s), { sidebarCollapsed: P, sidebarWidth: F, setSidebarWidth: L } = p(), B = x(), U = j ?? B, [W, G] = C(!1);
	return /* @__PURE__ */ E("aside", {
		...M,
		ref: A,
		id: U,
		className: e("ui-glass ui-glass-chrome bg-bg-secondary relative hidden shrink-0 flex-col border-r md:flex", !W && "transition-[width] duration-[200ms] ease-out", "border-border", k),
		style: { width: P ? I : F },
		children: [
			!P && /* @__PURE__ */ T(g, {
				controls: U,
				showGrip: _,
				label: "Resize sidebar",
				side: "left",
				value: F,
				min: 140,
				max: 400,
				onResize: (e) => L(n(e ?? 220, 140, 400)),
				onResizing: G
			}),
			/* @__PURE__ */ T("div", {
				className: "border-border flex shrink-0 items-center border-b px-2",
				style: { height: "var(--topbar-height)" },
				children: /* @__PURE__ */ T(z, {
					brand: a,
					collapsed: P
				})
			}),
			!P && O && /* @__PURE__ */ T("div", {
				className: "border-border shrink-0 border-b px-2 py-2",
				children: O
			}),
			/* @__PURE__ */ T("nav", {
				className: "flex-1 overflow-y-auto px-2 py-2",
				children: i.map((e, t) => /* @__PURE__ */ E(u, {
					section: e,
					currentPath: w,
					rail: P,
					children: [P && !i.slice(0, t).every(r) && /* @__PURE__ */ T("hr", { className: "border-border mx-auto my-1.5 w-4/5" }), e.items.length > 0 && /* @__PURE__ */ T("ul", {
						className: "flex flex-col gap-1",
						children: e.items.map((e) => /* @__PURE__ */ T("li", { children: /* @__PURE__ */ T(R, {
							item: e,
							collapsed: P,
							currentPath: w,
							onNavigate: D
						}) }, e.path))
					})]
				}, e.title))
			}),
			(!h || o.length > 0) && /* @__PURE__ */ E("div", {
				className: "shrink-0 px-2 py-1.5",
				children: [!h && /* @__PURE__ */ T(H, {
					collapsed: P,
					settingsPath: v,
					settingsLabel: b,
					onOpenSettings: S,
					onNavigate: N
				}), o.length > 0 && /* @__PURE__ */ T("div", {
					className: e(!h && "border-border mt-2 border-t pt-2"),
					children: /* @__PURE__ */ T(V, {
						collapsed: P,
						accounts: o,
						initialAccountIndex: c,
						onAccountChange: l,
						onSignOut: d,
						signOutPath: f,
						signOutLabel: m,
						onNavigate: N
					})
				})]
			})
		]
	});
}
//#endregion
export { U as Sidebar };
