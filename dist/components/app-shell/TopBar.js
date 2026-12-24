import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { drawerVisibilityClass as r, handleAppShellNavigate as i, isAppShellPathActive as a } from "./navigation.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { DEFAULT_COMMAND_PALETTE_SHORTCUT as s, openCommandPalette as c } from "./commandPaletteEvents.js";
import { useSettings as l } from "../../hooks/useSettings.js";
import { ColorModeSwitch as u } from "./ColorModeSwitch.js";
import { Brand as d } from "./MobileDrawer.js";
import { ButtonBase as f } from "../ui/Button.js";
import { DropdownMenu as p } from "../ui/DropdownMenu.js";
import { useOverflowItems as m } from "../ui/useOverflowItems.js";
import { Breadcrumbs as h } from "./Breadcrumbs.js";
import { ThemeMenu as g } from "./ThemeMenu.js";
import { useRef as _ } from "react";
import { Fragment as v, jsx as y, jsxs as b } from "react/jsx-runtime";
import { Ellipsis as x, Menu as S, PanelLeft as C, PanelLeftDashed as w, Search as T } from "lucide-react";
//#region src/components/app-shell/TopBar.tsx
function E({ onMobileMenuToggle: a, brand: f, showSidebar: p = !0, breadcrumbs: m, navItems: _ = [], navLabel: x = "Primary", showCommandTrigger: E = !0, commandTriggerLabel: O = "Search", commandShortcut: k = s, currentPath: A, onNavigate: j, onCommandTrigger: M, actions: N, className: P, ref: F, ...I }) {
	n("TopBar", P), t(_.every((e) => !!e.icon), "TopBar:icon", "[ui/TopBar] Provide an icon for every link (N4). See RULEBOOK.md#n4.");
	let { sidebarCollapsed: L, setSidebarCollapsed: R, hideColorModeToggle: z, fixedThemePair: B } = l(), V = _.length > 0;
	return /* @__PURE__ */ b("header", {
		ref: F,
		...I,
		className: e("ui-top-bar ui-glass ui-glass-chrome border-border bg-bg-secondary font-navigation flex shrink-0 items-center justify-between border-b px-3", P),
		children: [/* @__PURE__ */ b("div", {
			className: e("flex min-w-0 items-center gap-2", V && "mr-2 flex-1"),
			children: [
				/* @__PURE__ */ y("button", {
					type: "button",
					onClick: a,
					className: e("ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded", r(V, p)),
					"aria-label": "Toggle menu",
					children: /* @__PURE__ */ y(S, { className: "h-4 w-4" })
				}),
				p && /* @__PURE__ */ y("button", {
					type: "button",
					onClick: () => R(!L),
					className: "ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover hidden h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded md:flex",
					"aria-label": L ? "Expand sidebar" : "Collapse sidebar",
					children: y(L ? w : C, { className: "h-4 w-4" })
				}),
				f && !p && m === !1 && (f.logo ? /* @__PURE__ */ y(d, { brand: f }) : /* @__PURE__ */ y(o, {
					href: "/",
					onClick: (e) => i(e, "/", j),
					className: "min-w-0 max-w-48",
					children: /* @__PURE__ */ y(d, { brand: f })
				})),
				m !== !1 && /* @__PURE__ */ b(v, { children: [/* @__PURE__ */ y("div", { className: "bg-border hidden h-4 w-px shrink-0 md:block" }), /* @__PURE__ */ y(h, {
					...m ?? { homeLabel: "Dashboard" },
					currentPath: A,
					onNavigate: j
				})] }),
				V && /* @__PURE__ */ y(D, {
					alignLeft: !p,
					items: _,
					label: x,
					currentPath: A,
					onNavigate: j
				})
			]
		}), /* @__PURE__ */ b("div", {
			className: "flex shrink-0 items-center gap-1",
			children: [
				N,
				E && /* @__PURE__ */ b("button", {
					type: "button",
					"aria-label": O,
					title: O,
					onClick: M ?? (() => c()),
					className: e("ui-command-trigger text-text-tertiary bg-bg-primary border-border hover:border-border-strong hover:text-text-secondary font-navigation h-6 cursor-pointer items-center gap-2 rounded-md border px-2 transition-colors duration-[100ms]", p ? "hidden sm:flex" : "ui-command-wide flex"),
					children: [
						/* @__PURE__ */ y(T, { className: "h-3 w-3" }),
						/* @__PURE__ */ y("span", {
							className: "text-2xs",
							children: O
						}),
						/* @__PURE__ */ y("kbd", {
							className: "text-2xs font-mono opacity-60",
							children: k.label
						})
					]
				}),
				!z && /* @__PURE__ */ y(u, { compact: !0 }),
				!B && /* @__PURE__ */ y(g, {})
			]
		})]
	});
}
function D({ alignLeft: t, items: n, label: r, currentPath: s, onNavigate: c }) {
	let l = _(null), u = (e) => `${e.label}-${e.path}`, d = (e) => a(e, s), { overflow: h, hidden: g, moreProps: v } = m(l, n, u, d), S = `More ${r} links`;
	function C(e) {
		return {
			href: e.href ?? e.path,
			target: e.target,
			rel: e.rel ?? (e.target === "_blank" ? "noreferrer" : void 0),
			"aria-current": d(e) ? "page" : void 0
		};
	}
	let w = h.map((e) => ({
		...C(e),
		label: e.label,
		icon: e.icon && /* @__PURE__ */ y(e.icon, { className: "h-3.5 w-3.5" }),
		badge: e.badge
	})), T = /* @__PURE__ */ y("div", {
		ref: l,
		className: "relative flex min-w-0 items-center gap-1",
		children: n.map((t, n) => {
			let r = t.icon, a = C(t);
			return /* @__PURE__ */ b(o, {
				...a,
				reloadDocument: t.reloadDocument,
				onClick: (e) => {
					t.reloadDocument || i(e, t.path, c);
				},
				className: e("ui-top-bar-link font-navigation flex h-6 w-max max-w-40 shrink-0 items-center gap-1 rounded px-2 text-xs transition-colors duration-[100ms]", g(t, n) && "invisible absolute left-0", a["aria-current"] ? "bg-accent-muted text-accent-fg" : "text-text-tertiary hover:bg-bg-hover hover:text-text-primary"),
				children: [
					r && /* @__PURE__ */ y(r, { className: "h-3 w-3 shrink-0" }),
					/* @__PURE__ */ y("span", {
						className: "truncate",
						children: t.label
					}),
					t.badge && /* @__PURE__ */ y("span", {
						className: "shrink-0",
						children: t.badge
					})
				]
			}, u(t));
		})
	});
	return /* @__PURE__ */ b("nav", {
		className: e("hidden w-10 shrink-0 grow items-center gap-1 overflow-hidden py-1 lg:flex", !t && "justify-end"),
		"aria-label": r,
		children: [T, h.length > 0 && /* @__PURE__ */ y(p, {
			trigger: /* @__PURE__ */ y(f, {
				...v,
				variant: "icon",
				size: "xs",
				hideLabel: !0,
				icon: x,
				"aria-label": S,
				title: S
			}),
			items: w,
			align: "left",
			renderLink: (e, t) => {
				let n = h[w.indexOf(t)];
				return /* @__PURE__ */ y(o, {
					...e,
					reloadDocument: n.reloadDocument,
					onClick: (t) => {
						e.onClick?.(t), n.reloadDocument || i(t, n.path, c);
					}
				});
			}
		})]
	});
}
//#endregion
export { E as TopBar };
