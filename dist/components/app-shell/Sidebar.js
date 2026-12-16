import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { handleAppShellNavigate as n, isAppShellPathActive as r, navigateToPath as i } from "./navigation.js";
import { usePortalContainer as a } from "../../hooks/usePortalContainer.js";
import { accentItems as o } from "../../config/theme.js";
import { useAnchoredPopup as s } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as c } from "../../hooks/useDismiss.js";
import { useSettings as l } from "../../hooks/useSettings.js";
import { usesThemeAccent as u } from "../../providers/accentColors.js";
import { Avatar as d } from "../ui/Avatar.js";
import { useToast as f } from "../ui/Toast.js";
import { useCallback as p, useMemo as m, useRef as h, useState as g } from "react";
import { Fragment as _, jsx as v, jsxs as y } from "react/jsx-runtime";
import { Accessibility as b, Check as x, ChevronDown as S, ChevronsUpDown as C, LogOut as w, Monitor as T, Moon as E, Settings as D, Sun as O } from "lucide-react";
import { createPortal as k } from "react-dom";
//#region src/components/app-shell/Sidebar.tsx
var A = 140, j = 400, M = 48, N = {
	side: "right",
	align: "end",
	gap: 6
};
function P({ item: t, collapsed: i, currentPath: a, onNavigate: o }) {
	let s = r(t, a);
	return /* @__PURE__ */ y("a", {
		href: t.path,
		onClick: (e) => n(e, t.path, o),
		"aria-current": s ? "page" : void 0,
		className: e("font-navigation relative flex items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", i ? "mx-auto w-[2em] justify-center" : "", s ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: i ? t.label : void 0,
		children: [
			s && /* @__PURE__ */ v("div", {
				className: "bg-accent absolute left-0 w-0.5 rounded-md",
				style: {
					top: "0.3em",
					bottom: "0.3em"
				}
			}),
			/* @__PURE__ */ v("span", {
				className: "shrink-0",
				children: /* @__PURE__ */ v(t.icon, { className: "h-3.5 w-3.5" })
			}),
			!i && /* @__PURE__ */ v("span", {
				className: "min-w-0 flex-1 truncate text-xs",
				children: t.label
			}),
			!i && t.badge && /* @__PURE__ */ v("span", {
				className: "ml-auto shrink-0",
				children: t.badge
			})
		]
	});
}
function F({ brand: t, collapsed: n }) {
	let r = t.icon, i = t.name.trim().charAt(0).toUpperCase();
	return t.logo && !n ? /* @__PURE__ */ v("div", {
		className: "flex min-w-0 items-center gap-2 px-2",
		children: t.logo
	}) : /* @__PURE__ */ y("div", {
		className: e("flex min-w-0 items-center gap-2 px-2", n && "mx-auto justify-center px-0"),
		children: [r ? /* @__PURE__ */ v(r, { className: "text-accent h-3.5 w-3.5 shrink-0" }) : n && i && /* @__PURE__ */ v("span", {
			className: "text-accent-fg shrink-0 text-xs font-bold",
			children: i
		}), !n && /* @__PURE__ */ v("span", {
			className: "text-text-primary truncate text-xs font-semibold",
			children: t.name
		})]
	});
}
function I(e) {
	return e.role ?? e.email;
}
function L({ collapsed: t, accounts: n, initialAccountIndex: r = 0, onAccountChange: o, onSignOut: l, signOutPath: u, signOutLabel: f = "Sign out", onNavigate: m }) {
	let [b, S] = g(!1), T = a(), [E, D] = g(() => Math.min(r, Math.max(n.length - 1, 0))), O = h(null), A = h(null), j = p(() => S(!1), []);
	c(b, j, [A], [O]), s(b, O, A, {
		...N,
		onAnchorHidden: j
	});
	let M = n[E] ?? n[0], P = !!(l || u);
	function F() {
		S(!b);
	}
	function L(e, t) {
		D(t), o?.(e, t), S(!1);
	}
	function R() {
		S(!1), l ? l() : u && i(u, m);
	}
	return M ? /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ y("button", {
		type: "button",
		ref: O,
		onClick: F,
		className: e("font-navigation flex w-full cursor-pointer items-center gap-2 rounded px-2 transition-colors duration-[100ms]", "text-text-secondary hover:text-text-primary hover:bg-bg-hover", t && "justify-center px-0"),
		style: { height: "2.5em" },
		title: t ? M.name : void 0,
		children: [/* @__PURE__ */ v(d, {
			name: M.name,
			src: M.avatarSrc,
			size: "sm"
		}), !t && /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ y("div", {
			className: "min-w-0 flex-1 text-left",
			children: [/* @__PURE__ */ v("p", {
				className: "text-text-primary truncate text-xs leading-tight font-medium",
				children: M.name
			}), I(M) && /* @__PURE__ */ v("p", {
				className: "text-2xs text-text-tertiary truncate leading-tight",
				children: I(M)
			})]
		}), /* @__PURE__ */ v(C, { className: "text-text-tertiary h-3 w-3 shrink-0" })] })]
	}), b && k(/* @__PURE__ */ y("div", {
		ref: A,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-56 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ v("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Accounts"
			}),
			n.map((e, t) => /* @__PURE__ */ y("button", {
				type: "button",
				onClick: () => L(e, t),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-8 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ v(d, {
						name: e.name,
						src: e.avatarSrc,
						size: "sm"
					}),
					/* @__PURE__ */ y("div", {
						className: "min-w-0 flex-1 text-left",
						children: [/* @__PURE__ */ v("p", {
							className: "text-text-primary truncate text-xs leading-tight",
							children: e.name
						}), e.email && /* @__PURE__ */ v("p", {
							className: "text-2xs text-text-tertiary truncate leading-tight",
							children: e.email
						})]
					}),
					t === E && /* @__PURE__ */ v(x, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, `${e.name}-${e.email ?? t}`)),
			P && /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ v("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ y("button", {
				type: "button",
				onClick: R,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ v(w, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ v("span", { children: f })]
			})] })
		]
	}), T ?? document.body)] }) : null;
}
function R({ collapsed: t, settingsPath: n, settingsLabel: r = "All Settings", onOpenSettings: d, onNavigate: m }) {
	let [S, C] = g(!1), w = a(), A = h(null), j = h(null), { resolvedTheme: M, accentColor: P, setAccentColor: F, reducedMotion: I, setReducedMotion: L, colorMode: R, setColorMode: z } = l(), B = u(M), { toast: V } = f(), H = !!(n || d), U = p(() => C(!1), []);
	c(S, U, [j], [A]), s(S, A, j, {
		...N,
		onAnchorHidden: U
	});
	function W() {
		C(!S);
	}
	function G() {
		C(!1), d ? d() : n && i(n, m);
	}
	return /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ y("button", {
		type: "button",
		ref: A,
		onClick: W,
		className: e("font-navigation relative flex w-full items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", t ? "mx-auto w-[2em] justify-center" : "", S ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: t ? "Settings" : void 0,
		children: [/* @__PURE__ */ v(D, { className: "h-3.5 w-3.5 shrink-0" }), !t && /* @__PURE__ */ v("span", {
			className: "truncate text-xs",
			children: "Settings"
		})]
	}), S && k(/* @__PURE__ */ y("div", {
		ref: j,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-64 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ v("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Mode"
			}),
			[
				{
					value: "dark",
					label: "Dark",
					Icon: E
				},
				{
					value: "light",
					label: "Light",
					Icon: O
				},
				{
					value: "system",
					label: "System",
					Icon: T
				}
			].map(({ value: e, label: t, Icon: n }) => /* @__PURE__ */ y("button", {
				type: "button",
				onClick: () => z(e),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ v(n, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ v("span", {
						className: "flex-1 text-left",
						children: t
					}),
					R === e && /* @__PURE__ */ v(x, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, e)),
			!B && /* @__PURE__ */ y(_, { children: [
				/* @__PURE__ */ v("div", { className: "border-border my-1 border-t" }),
				/* @__PURE__ */ v("p", {
					className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
					children: "Accent"
				}),
				/* @__PURE__ */ v("div", {
					className: "flex flex-wrap gap-1.5 px-3 pb-2",
					children: o.map((t) => /* @__PURE__ */ v("button", {
						type: "button",
						onClick: () => F(t.value),
						className: e("h-5 w-5 cursor-pointer rounded-full transition-transform duration-[100ms] hover:scale-110", P === t.value && "ring-offset-bg-tertiary scale-110 ring-2 ring-offset-1"),
						style: {
							backgroundColor: t.color,
							...P === t.value ? { "--utility-ring-color": t.color } : {}
						},
						title: t.value.charAt(0).toUpperCase() + t.value.slice(1)
					}, t.value))
				})
			] }),
			/* @__PURE__ */ v("div", { className: "border-border my-1 border-t" }),
			/* @__PURE__ */ y("button", {
				type: "button",
				onClick: () => {
					L(!I), V("info", I ? "Animations enabled" : "Animations disabled");
				},
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ v(b, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ v("span", {
						className: "flex-1 text-left",
						children: "Reduced Motion"
					}),
					I && /* @__PURE__ */ v(x, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}),
			H && /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ v("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ y("button", {
				type: "button",
				onClick: G,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ v(D, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ v("span", {
					className: "flex-1 text-left",
					children: r
				})]
			})] })
		]
	}), w ?? document.body)] });
}
function z({ navSections: n, brand: r, accounts: i = [], initialAccountIndex: a, onAccountChange: o, onSignOut: s, signOutPath: c, signOutLabel: u, hideSettingsFooter: d, settingsPath: f, settingsLabel: _, onOpenSettings: b, currentPath: x, onNavigate: C, headerActions: w, className: T, style: E, ref: D, ...O }) {
	let { sidebarCollapsed: k, sidebarWidth: N, setSidebarWidth: I } = l(), [z, B] = g(/* @__PURE__ */ new Set()), V = h(null), H = m(() => t(V, D), [D]), U = h(!1), [W, G] = g(!1), K = p((e) => {
		if (k) return;
		e.preventDefault(), U.current = !0, G(!0), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none";
		let t = (e) => {
			if (!U.current || !V.current) return;
			let t = V.current.getBoundingClientRect(), n = e.clientX - t.left;
			I(Math.max(A, Math.min(n, j)));
		}, n = () => {
			U.current = !1, G(!1), document.body.style.cursor = "", document.body.style.userSelect = "", document.removeEventListener("mousemove", t), document.removeEventListener("mouseup", n);
		};
		document.addEventListener("mousemove", t), document.addEventListener("mouseup", n);
	}, [k, I]);
	function q(e) {
		B((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}
	return /* @__PURE__ */ y("aside", {
		...O,
		ref: H,
		className: e("ui-glass ui-glass-chrome bg-bg-secondary relative hidden shrink-0 flex-col border-r md:flex", !W && "transition-[width] duration-[200ms] ease-out", "border-border", T),
		style: {
			width: k ? M : N,
			...E
		},
		children: [
			!k && /* @__PURE__ */ v("div", {
				onMouseDown: K,
				className: "hover:bg-accent/30 active:bg-accent/50 absolute top-0 right-0 bottom-0 z-10 w-1 cursor-col-resize"
			}),
			/* @__PURE__ */ v("div", {
				className: "border-border flex shrink-0 items-center border-b px-2",
				style: { height: "var(--topbar-height)" },
				children: /* @__PURE__ */ v(F, {
					brand: r,
					collapsed: k
				})
			}),
			!k && w && /* @__PURE__ */ v("div", {
				className: "border-border shrink-0 border-b px-2 py-2",
				children: w
			}),
			/* @__PURE__ */ v("nav", {
				className: "flex-1 overflow-y-auto px-2 py-2",
				children: n.map((t, n) => {
					let r = z.has(t.title);
					return /* @__PURE__ */ y("div", {
						className: "mb-4",
						children: [k ? n > 0 && /* @__PURE__ */ v("hr", { className: "border-border mx-auto my-1.5 w-4/5" }) : /* @__PURE__ */ y("button", {
							type: "button",
							onClick: () => q(t.title),
							className: "text-2xs-f text-text-tertiary hover:text-text-secondary font-label flex w-full cursor-pointer items-center gap-1 px-2 text-left font-semibold tracking-wider uppercase",
							style: {
								paddingTop: "0.35em",
								paddingBottom: "0.35em"
							},
							children: [/* @__PURE__ */ v("span", {
								className: "min-w-0 flex-1",
								children: t.title
							}), /* @__PURE__ */ v(S, { className: e("h-3 w-3 shrink-0 transition-transform", r && "-rotate-90") })]
						}), (!r || k) && /* @__PURE__ */ v("ul", {
							className: "flex flex-col gap-1",
							children: t.items.map((e) => /* @__PURE__ */ v("li", { children: /* @__PURE__ */ v(P, {
								item: e,
								collapsed: k,
								currentPath: x,
								onNavigate: C
							}) }, e.path))
						})]
					}, t.title);
				})
			}),
			(!d || i.length > 0) && /* @__PURE__ */ y("div", {
				className: "shrink-0 px-2 py-1.5",
				children: [!d && /* @__PURE__ */ v(R, {
					collapsed: k,
					settingsPath: f,
					settingsLabel: _,
					onOpenSettings: b,
					onNavigate: C
				}), i.length > 0 && /* @__PURE__ */ v("div", {
					className: e(!d && "border-border mt-2 border-t pt-2"),
					children: /* @__PURE__ */ v(L, {
						collapsed: k,
						accounts: i,
						initialAccountIndex: a,
						onAccountChange: o,
						onSignOut: s,
						signOutPath: c,
						signOutLabel: u,
						onNavigate: C
					})
				})]
			})
		]
	});
}
//#endregion
export { z as Sidebar };
