import { cn as e } from "../../lib/cn.js";
import { toneClasses as t } from "../../lib/tones.js";
import { Avatar as n } from "./Avatar.js";
import { Button as r } from "./Button.js";
import { Badge as i } from "./Badge.js";
import { DateTime as a } from "./DateTime.js";
import { useHeadingLevel as o } from "../../providers/HeadingLevelContext.js";
import { Tile as s } from "./Tile.js";
import { useRef as c, useState as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
import { ListTodo as p, Plus as m } from "lucide-react";
//#region src/components/ui/KanbanBoard.tsx
function h({ "aria-label": e, columns: t, selectedId: n, onSelect: i, onAdd: a, onMove: u }) {
	let h = [
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6"
	][Math.min(6, Math.max(1, o()) + 1) - 1], _ = c(null), [v, y] = l(null);
	function b() {
		_.current = null, y(null);
	}
	return /* @__PURE__ */ d("div", {
		role: "region",
		"aria-label": e,
		className: "ui-kanban flex gap-3 overflow-x-auto",
		children: t.map(({ id: e, title: t, items: o, wipLimit: c }) => /* @__PURE__ */ f("section", {
			"aria-label": t,
			className: "flex shrink-0 flex-col gap-2",
			"data-over": v === e || void 0,
			onDragOver: (t) => {
				!_.current || _.current.column === e || (t.preventDefault(), t.dataTransfer.dropEffect = "move", y(e));
			},
			onDragLeave: (e) => {
				e.currentTarget.contains(e.relatedTarget) || y(null);
			},
			onDrop: (t) => {
				let n = _.current;
				!n || n.column === e || (t.preventDefault(), b(), u?.(n.id, e));
			},
			children: [/* @__PURE__ */ f("header", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ d(h, {
						className: "text-text-primary text-sm font-semibold",
						children: t
					}),
					/* @__PURE__ */ d("span", {
						className: "text-text-tertiary text-xs",
						children: o.length
					}),
					c !== void 0 && o.length >= c && /* @__PURE__ */ f("span", {
						className: "text-danger-fg text-xs font-medium",
						children: [
							"WIP ",
							o.length,
							"/",
							c
						]
					}),
					a && /* @__PURE__ */ d("div", {
						className: "ml-auto",
						children: /* @__PURE__ */ d(r, {
							variant: "ghost",
							size: "sm",
							icon: m,
							hideLabel: !0,
							"aria-label": `Add task to ${t}`,
							onClick: () => a(e),
							children: "Add"
						})
					})
				]
			}), o.length === 0 ? /* @__PURE__ */ d("p", {
				className: "text-text-tertiary py-8 text-center text-xs",
				children: "No tasks"
			}) : /* @__PURE__ */ d("ul", {
				className: "flex flex-col gap-2 overflow-y-auto",
				children: o.map((t) => /* @__PURE__ */ d("li", {
					draggable: !!u,
					onDragStart: (n) => {
						_.current = {
							id: t.id,
							column: e
						}, n.dataTransfer.effectAllowed = "move", n.dataTransfer.setData("text/plain", t.title);
					},
					onDragEnd: b,
					children: /* @__PURE__ */ d(s, {
						icon: p,
						title: t.title,
						selected: t.id === n,
						onClick: () => i(t.id),
						footer: /* @__PURE__ */ d(g, { ...t })
					})
				}, t.id))
			})]
		}, e))
	});
}
function g({ labels: r, assignee: o, priority: s, dueDate: c }) {
	return /* @__PURE__ */ f(u, { children: [!!r?.length && /* @__PURE__ */ d("span", {
		className: "flex flex-wrap gap-1",
		children: r.map((e) => /* @__PURE__ */ d(i, {
			tone: "neutral",
			children: e
		}, e))
	}), (o || s || c) && /* @__PURE__ */ f("span", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			o && /* @__PURE__ */ d("span", {
				title: o,
				children: /* @__PURE__ */ d(n, {
					as: "span",
					size: "sm",
					name: o
				})
			}),
			s && /* @__PURE__ */ f(u, { children: [s.tone !== "neutral" && /* @__PURE__ */ d("span", {
				"aria-hidden": "true",
				className: e("ui-kanban-accent", t(s.tone).dot)
			}), /* @__PURE__ */ d(i, {
				tone: s.tone,
				children: s.label
			})] }),
			c && /* @__PURE__ */ f("span", {
				className: "text-text-tertiary ml-auto text-xs",
				children: [/* @__PURE__ */ d("span", {
					className: "sr-only",
					children: "Due "
				}), /* @__PURE__ */ d(a, {
					compact: !0,
					value: c
				})]
			})
		]
	})] });
}
//#endregion
export { h as KanbanBoard };
