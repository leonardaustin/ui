import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { Anchor as r } from "../../providers/LinkProvider.js";
import { handleAppShellNavigate as i, isAppShellPathActive as a, navigateToPath as o } from "./navigation.js";
import { usePortalContainer as s } from "../../hooks/usePortalContainer.js";
import { accentItems as c } from "../../config/theme.js";
import { useAnchoredPopup as l } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as u } from "../../hooks/useDismiss.js";
import { useSettings as d } from "../../hooks/useSettings.js";
import { usesThemeAccent as f } from "../../providers/accentColors.js";
import { Avatar as p } from "../ui/Avatar.js";
import { ResizeHandle as m } from "../ui/ResizeHandle.js";
import { useToast as h } from "../ui/Toast.js";
import { useCallback as g, useId as _, useRef as v, useState as y } from "react";
import { Fragment as b, jsx as x, jsxs as S } from "react/jsx-runtime";
import { Accessibility as C, Check as w, ChevronDown as T, ChevronsUpDown as E, LogOut as D, Monitor as O, Moon as k, Settings as A, Sun as j } from "lucide-react";
import { createPortal as M } from "react-dom";
//#region src/components/app-shell/Sidebar.tsx
var N = 48, P = {
	side: "right",
	align: "end",
	gap: 6
};
function F({ item: t, collapsed: n, currentPath: o, onNavigate: s }) {
	let c = a(t, o);
	return /* @__PURE__ */ S(r, {
		href: t.path,
		onClick: (e) => i(e, t.path, s),
		"aria-current": c ? "page" : void 0,
		className: e("font-navigation relative flex items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", n ? "mx-auto w-[2em] justify-center" : "", c ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: n ? t.label : void 0,
		children: [
			c && /* @__PURE__ */ x("div", {
				className: "bg-accent absolute left-0 w-0.5 rounded-md",
				style: {
					top: "0.3em",
					bottom: "0.3em"
				}
			}),
			/* @__PURE__ */ x("span", {
				className: "shrink-0",
				children: /* @__PURE__ */ x(t.icon, { className: "h-3.5 w-3.5" })
			}),
			!n && /* @__PURE__ */ x("span", {
				className: "min-w-0 flex-1 truncate text-xs",
				children: t.label
			}),
			!n && t.badge && /* @__PURE__ */ x("span", {
				className: "ml-auto shrink-0",
				children: t.badge
			})
		]
	});
}
function I({ brand: t, collapsed: n }) {
	let r = t.icon, i = t.name.trim().charAt(0).toUpperCase();
	return t.logo && !n ? /* @__PURE__ */ x("div", {
		className: "flex min-w-0 items-center gap-2 px-2",
		children: t.logo
	}) : /* @__PURE__ */ S("div", {
		className: e("flex min-w-0 items-center gap-2 px-2", n && "mx-auto justify-center px-0"),
		children: [r ? /* @__PURE__ */ x(r, { className: "text-accent h-3.5 w-3.5 shrink-0" }) : n && i && /* @__PURE__ */ x("span", {
			className: "text-accent-fg shrink-0 text-xs font-bold",
			children: i
		}), !n && /* @__PURE__ */ x("span", {
			className: "text-text-primary truncate text-xs font-semibold",
			children: t.name
		})]
	});
}
function L(e) {
	return e.role ?? e.email;
}
function R({ collapsed: t, accounts: n, initialAccountIndex: r = 0, onAccountChange: i, onSignOut: a, signOutPath: c, signOutLabel: d = "Sign out", onNavigate: f }) {
	let [m, h] = y(!1), _ = s(), [C, T] = y(() => Math.min(r, Math.max(n.length - 1, 0))), O = v(null), k = v(null), A = g(() => h(!1), []);
	u(m, A, [k], [O]), l(m, O, k, {
		...P,
		onAnchorHidden: A
	});
	let j = n[C] ?? n[0], N = !!(a || c);
	function F() {
		h(!m);
	}
	function I(e, t) {
		T(t), i?.(e, t), h(!1);
	}
	function R() {
		h(!1), a ? a() : c && o(c, f);
	}
	return j ? /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ S("button", {
		type: "button",
		ref: O,
		onClick: F,
		className: e("font-navigation flex w-full cursor-pointer items-center gap-2 rounded px-2 transition-colors duration-[100ms]", "text-text-secondary hover:text-text-primary hover:bg-bg-hover", t && "justify-center px-0"),
		style: { height: "2.5em" },
		title: t ? j.name : void 0,
		children: [/* @__PURE__ */ x(p, {
			name: j.name,
			src: j.avatarSrc,
			size: "sm"
		}), !t && /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ S("div", {
			className: "min-w-0 flex-1 text-left",
			children: [/* @__PURE__ */ x("p", {
				className: "text-text-primary truncate text-xs leading-tight font-medium",
				children: j.name
			}), L(j) && /* @__PURE__ */ x("p", {
				className: "text-2xs text-text-tertiary truncate leading-tight",
				children: L(j)
			})]
		}), /* @__PURE__ */ x(E, { className: "text-text-tertiary h-3 w-3 shrink-0" })] })]
	}), m && M(/* @__PURE__ */ S("div", {
		ref: k,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-56 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ x("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Accounts"
			}),
			n.map((e, t) => /* @__PURE__ */ S("button", {
				type: "button",
				onClick: () => I(e, t),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-8 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ x(p, {
						name: e.name,
						src: e.avatarSrc,
						size: "sm"
					}),
					/* @__PURE__ */ S("div", {
						className: "min-w-0 flex-1 text-left",
						children: [/* @__PURE__ */ x("p", {
							className: "text-text-primary truncate text-xs leading-tight",
							children: e.name
						}), e.email && /* @__PURE__ */ x("p", {
							className: "text-2xs text-text-tertiary truncate leading-tight",
							children: e.email
						})]
					}),
					t === C && /* @__PURE__ */ x(w, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, `${e.name}-${e.email ?? t}`)),
			N && /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ S("button", {
				type: "button",
				onClick: R,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ x(D, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ x("span", { children: d })]
			})] })
		]
	}), _ ?? document.body)] }) : null;
}
function z({ collapsed: t, settingsPath: n, settingsLabel: r = "All Settings", onOpenSettings: i, onNavigate: a }) {
	let [p, m] = y(!1), _ = s(), T = v(null), E = v(null), { resolvedTheme: D, accentColor: N, setAccentColor: F, reducedMotion: I, setReducedMotion: L, colorMode: R, setColorMode: z } = d(), B = f(D), { toast: V } = h(), H = !!(n || i), U = g(() => m(!1), []);
	u(p, U, [E], [T]), l(p, T, E, {
		...P,
		onAnchorHidden: U
	});
	function W() {
		m(!p);
	}
	function G() {
		m(!1), i ? i() : n && o(n, a);
	}
	return /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ S("button", {
		type: "button",
		ref: T,
		onClick: W,
		className: e("font-navigation relative flex w-full items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", t ? "mx-auto w-[2em] justify-center" : "", p ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: t ? "Settings" : void 0,
		children: [/* @__PURE__ */ x(A, { className: "h-3.5 w-3.5 shrink-0" }), !t && /* @__PURE__ */ x("span", {
			className: "truncate text-xs",
			children: "Settings"
		})]
	}), p && M(/* @__PURE__ */ S("div", {
		ref: E,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-64 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ x("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Mode"
			}),
			[
				{
					value: "dark",
					label: "Dark",
					Icon: k
				},
				{
					value: "light",
					label: "Light",
					Icon: j
				},
				{
					value: "system",
					label: "System",
					Icon: O
				}
			].map(({ value: e, label: t, Icon: n }) => /* @__PURE__ */ S("button", {
				type: "button",
				onClick: () => z(e),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ x(n, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ x("span", {
						className: "flex-1 text-left",
						children: t
					}),
					R === e && /* @__PURE__ */ x(w, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, e)),
			!B && /* @__PURE__ */ S(b, { children: [
				/* @__PURE__ */ x("div", { className: "border-border my-1 border-t" }),
				/* @__PURE__ */ x("p", {
					className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
					children: "Accent"
				}),
				/* @__PURE__ */ x("div", {
					className: "flex flex-wrap gap-1.5 px-3 pb-2",
					children: c.map((t) => /* @__PURE__ */ x("button", {
						type: "button",
						onClick: () => F(t.value),
						className: e("h-5 w-5 cursor-pointer rounded-full transition-transform duration-[100ms] hover:scale-110", N === t.value && "ring-offset-bg-tertiary scale-110 ring-2 ring-offset-1"),
						style: {
							backgroundColor: t.color,
							...N === t.value ? { "--utility-ring-color": t.color } : {}
						},
						title: t.value.charAt(0).toUpperCase() + t.value.slice(1)
					}, t.value))
				})
			] }),
			/* @__PURE__ */ x("div", { className: "border-border my-1 border-t" }),
			/* @__PURE__ */ S("button", {
				type: "button",
				onClick: () => {
					L(!I), V({
						tone: "info",
						message: I ? "Animations enabled" : "Animations disabled"
					});
				},
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ x(C, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ x("span", {
						className: "flex-1 text-left",
						children: "Reduced Motion"
					}),
					I && /* @__PURE__ */ x(w, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}),
			H && /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ S("button", {
				type: "button",
				onClick: G,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ x(A, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ x("span", {
					className: "flex-1 text-left",
					children: r
				})]
			})] })
		]
	}), _ ?? document.body)] });
}
function B({ navSections: r, brand: i, accounts: a = [], initialAccountIndex: o, onAccountChange: s, onSignOut: c, signOutPath: l, signOutLabel: u, hideSettingsFooter: f, settingsPath: p, settingsLabel: h, onOpenSettings: g, currentPath: v, onNavigate: b, headerActions: C, className: w, ref: E, id: D, ...O }) {
	t("Sidebar", w);
	let { sidebarCollapsed: k, sidebarWidth: A, setSidebarWidth: j } = d(), [M, P] = y(/* @__PURE__ */ new Set()), L = _(), B = D ?? L, [V, H] = y(!1);
	function U(e) {
		P((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}
	return /* @__PURE__ */ S("aside", {
		...O,
		ref: E,
		id: B,
		className: e("ui-glass ui-glass-chrome bg-bg-secondary relative hidden shrink-0 flex-col border-r md:flex", !V && "transition-[width] duration-[200ms] ease-out", "border-border", w),
		style: { width: k ? N : A },
		children: [
			!k && /* @__PURE__ */ x(m, {
				controls: B,
				label: "Resize sidebar",
				side: "left",
				value: A,
				min: 140,
				max: 400,
				onResize: (e) => j(n(e ?? 220, 140, 400)),
				onResizing: H
			}),
			/* @__PURE__ */ x("div", {
				className: "border-border flex shrink-0 items-center border-b px-2",
				style: { height: "var(--topbar-height)" },
				children: /* @__PURE__ */ x(I, {
					brand: i,
					collapsed: k
				})
			}),
			!k && C && /* @__PURE__ */ x("div", {
				className: "border-border shrink-0 border-b px-2 py-2",
				children: C
			}),
			/* @__PURE__ */ x("nav", {
				className: "flex-1 overflow-y-auto px-2 py-2",
				children: r.map((t, n) => {
					let r = M.has(t.title);
					return /* @__PURE__ */ S("div", {
						className: "mb-4",
						children: [k ? n > 0 && /* @__PURE__ */ x("hr", { className: "border-border mx-auto my-1.5 w-4/5" }) : /* @__PURE__ */ S("button", {
							type: "button",
							onClick: () => U(t.title),
							className: "text-2xs-f text-text-tertiary hover:text-text-secondary font-label flex w-full cursor-pointer items-center gap-1 px-2 text-left font-semibold tracking-wider uppercase",
							style: {
								paddingTop: "0.35em",
								paddingBottom: "0.35em"
							},
							children: [/* @__PURE__ */ x("span", {
								className: "min-w-0 flex-1",
								children: t.title
							}), /* @__PURE__ */ x(T, { className: e("h-3 w-3 shrink-0 transition-transform", r && "-rotate-90") })]
						}), (!r || k) && /* @__PURE__ */ x("ul", {
							className: "flex flex-col gap-1",
							children: t.items.map((e) => /* @__PURE__ */ x("li", { children: /* @__PURE__ */ x(F, {
								item: e,
								collapsed: k,
								currentPath: v,
								onNavigate: b
							}) }, e.path))
						})]
					}, t.title);
				})
			}),
			(!f || a.length > 0) && /* @__PURE__ */ S("div", {
				className: "shrink-0 px-2 py-1.5",
				children: [!f && /* @__PURE__ */ x(z, {
					collapsed: k,
					settingsPath: p,
					settingsLabel: h,
					onOpenSettings: g,
					onNavigate: b
				}), a.length > 0 && /* @__PURE__ */ x("div", {
					className: e(!f && "border-border mt-2 border-t pt-2"),
					children: /* @__PURE__ */ x(R, {
						collapsed: k,
						accounts: a,
						initialAccountIndex: o,
						onAccountChange: s,
						onSignOut: c,
						signOutPath: l,
						signOutLabel: u,
						onNavigate: b
					})
				})]
			})
		]
	});
}
//#endregion
export { B as Sidebar };
