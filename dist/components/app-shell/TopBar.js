import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { Anchor as r } from "../../providers/LinkProvider.js";
import { handleAppShellNavigate as i, isAppShellPathActive as a } from "./navigation.js";
import { DEFAULT_COMMAND_PALETTE_SHORTCUT as o, openCommandPalette as s } from "./commandPaletteEvents.js";
import { useSettings as c } from "../../hooks/useSettings.js";
import { Breadcrumbs as l } from "./Breadcrumbs.js";
import { ThemeMenu as u } from "./ThemeMenu.js";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
import { Menu as m, Monitor as h, Moon as g, PanelLeft as _, PanelLeftDashed as v, Search as y, Sun as b } from "lucide-react";
//#region src/components/app-shell/TopBar.tsx
var x = [
	"dark",
	"light",
	"system"
], S = {
	dark: g,
	light: b,
	system: h
}, C = {
	dark: "Dark",
	light: "Light",
	system: "System"
};
function w({ onMobileMenuToggle: r, breadcrumbs: i, navItems: a = [], navLabel: h = "Primary", showCommandTrigger: g = !0, commandTriggerLabel: b = "Search", commandShortcut: w = o, currentPath: E, onNavigate: D, onCommandTrigger: O, actions: k, className: A, ref: j, ...M }) {
	n("TopBar", A), t(a.every((e) => !!e.icon), "TopBar:icon", "[ui/TopBar] Provide an icon for every link (N4). See RULEBOOK.md#n4.");
	let { sidebarCollapsed: N, setSidebarCollapsed: P, colorMode: F, setColorMode: I, fixedThemePair: L } = c();
	function R() {
		I(x[(x.indexOf(F) + 1) % x.length]);
	}
	let z = S[F], B = a.length > 0, V = B || i !== !1;
	return /* @__PURE__ */ p("header", {
		ref: j,
		...M,
		className: e("ui-glass ui-glass-chrome border-border bg-bg-secondary font-navigation flex h-9 shrink-0 items-center justify-between border-b px-3", A),
		style: { height: "var(--topbar-height)" },
		children: [/* @__PURE__ */ p("div", {
			className: "flex min-w-0 items-center gap-2",
			children: [
				/* @__PURE__ */ f("button", {
					type: "button",
					onClick: r,
					className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded md:hidden",
					"aria-label": "Toggle menu",
					children: /* @__PURE__ */ f(m, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ f("button", {
					type: "button",
					onClick: () => P(!N),
					className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover hidden h-7 w-7 cursor-pointer items-center justify-center rounded md:flex",
					"aria-label": N ? "Expand sidebar" : "Collapse sidebar",
					children: f(N ? v : _, { className: "h-4 w-4" })
				}),
				V && /* @__PURE__ */ p(d, { children: [/* @__PURE__ */ f("div", { className: "bg-border hidden h-4 w-px md:block" }), B ? /* @__PURE__ */ f(T, {
					items: a,
					label: h,
					currentPath: E,
					onNavigate: D
				}) : i === !1 ? null : /* @__PURE__ */ f(l, {
					...i ?? { homeLabel: "Dashboard" },
					currentPath: E,
					onNavigate: D
				})] })
			]
		}), /* @__PURE__ */ p("div", {
			className: "flex shrink-0 items-center gap-1",
			children: [
				k,
				g && /* @__PURE__ */ p("button", {
					type: "button",
					onClick: O ?? (() => s()),
					className: "text-text-tertiary bg-bg-primary border-border hover:border-border-strong hover:text-text-secondary font-navigation hidden h-6 cursor-pointer items-center gap-2 rounded-md border px-2 transition-colors duration-[100ms] sm:flex",
					children: [
						/* @__PURE__ */ f(y, { className: "h-3 w-3" }),
						/* @__PURE__ */ f("span", {
							className: "text-2xs",
							children: b
						}),
						/* @__PURE__ */ f("kbd", {
							className: "text-2xs font-mono opacity-60",
							children: w.label
						})
					]
				}),
				/* @__PURE__ */ f("button", {
					type: "button",
					onClick: R,
					className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded",
					"aria-label": `Color mode: ${C[F]}. Click to cycle.`,
					title: C[F],
					children: /* @__PURE__ */ f(z, { className: "h-4 w-4" })
				}),
				!L && /* @__PURE__ */ f(u, {})
			]
		})]
	});
}
function T({ items: t, label: n, currentPath: o, onNavigate: s }) {
	return /* @__PURE__ */ f("nav", {
		className: "hidden min-w-0 items-center gap-1 md:flex",
		"aria-label": n,
		children: t.map((t) => {
			let n = t.icon, c = a(t, o), l = t.rel ?? (t.target === "_blank" ? "noreferrer" : void 0);
			return /* @__PURE__ */ p(r, {
				href: t.href ?? t.path,
				reloadDocument: t.reloadDocument,
				target: t.target,
				rel: l,
				"aria-current": c ? "page" : void 0,
				onClick: (e) => {
					t.reloadDocument || i(e, t.path, s);
				},
				className: e("font-navigation flex h-6 max-w-40 items-center gap-1 rounded px-2 text-xs transition-colors duration-[100ms]", c ? "bg-accent-muted text-accent-fg" : "text-text-tertiary hover:bg-bg-hover hover:text-text-primary"),
				children: [
					n && /* @__PURE__ */ f(n, { className: "h-3 w-3 shrink-0" }),
					/* @__PURE__ */ f("span", {
						className: "truncate",
						children: t.label
					}),
					t.badge && /* @__PURE__ */ f("span", {
						className: "shrink-0",
						children: t.badge
					})
				]
			}, `${t.label}-${t.path}`);
		})
	});
}
//#endregion
export { w as TopBar };
