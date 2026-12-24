import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { InternalButton as n } from "./InternalButton.js";
import { useLayoutEffect as r, useRef as i, useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { ArrowDown as c, ArrowUp as l, Trash2 as u } from "lucide-react";
//#region src/components/ui/ReorderList.tsx
function d({ items: d, getKey: f, renderItem: p, onReorder: m, onRemove: h, canRemove: g, getItemLabel: _, addButton: v, disabled: y = !1, className: b, ref: x, ...S }) {
	t("ReorderList", b);
	let [C, w] = a(""), T = i(/* @__PURE__ */ new Map()), E = i(null), D = i(null);
	r(() => {
		let e = E.current;
		e && d[e.index] !== void 0 && f(d[e.index]) === e.key && (T.current.get(e.key)?.[e.direction]?.focus(), E.current = null);
		let t = D.current;
		if (!t || d.some((e) => f(e) === t.key)) return;
		let n = d[Math.min(t.index, d.length - 1)];
		if (n !== void 0) {
			let e = T.current.get(f(n));
			(e?.remove ?? e?.down ?? e?.up)?.focus();
		}
		D.current = null;
	}, [d, f]);
	function O(e, t) {
		let n = e + t;
		if (y || n < 0 || n >= d.length) return;
		let r = [...d];
		[r[e], r[n]] = [r[n], r[e]], E.current = {
			key: f(d[e]),
			index: n,
			direction: t === -1 ? "up" : "down"
		}, m(r), w(`${_(d[e])} moved to position ${n + 1} of ${d.length}`);
	}
	return /* @__PURE__ */ s("div", {
		ref: x,
		...S,
		className: e("space-y-3", b),
		children: [
			/* @__PURE__ */ o("ol", {
				role: "list",
				className: "space-y-3",
				children: d.map((t, r) => {
					let i = f(t), a = _(t);
					return /* @__PURE__ */ s("li", {
						className: "border-border space-y-3 rounded-md border p-3",
						children: [/* @__PURE__ */ s("div", {
							className: "flex items-center justify-end gap-1.5",
							children: [
								/* @__PURE__ */ o(n, {
									ref: (e) => {
										let t = T.current.get(i) ?? {
											up: null,
											down: null,
											remove: null
										};
										t.up = e, t.up || t.down || t.remove ? T.current.set(i, t) : T.current.delete(i);
									},
									variant: "ghost",
									size: "sm",
									icon: l,
									"aria-label": `Move ${a} up`,
									disabled: y,
									"aria-disabled": r === 0 || y,
									className: e(r === 0 && "cursor-not-allowed opacity-40"),
									onClick: () => O(r, -1),
									children: "Up"
								}),
								/* @__PURE__ */ o(n, {
									ref: (e) => {
										let t = T.current.get(i) ?? {
											up: null,
											down: null,
											remove: null
										};
										t.down = e, t.up || t.down || t.remove ? T.current.set(i, t) : T.current.delete(i);
									},
									variant: "ghost",
									size: "sm",
									icon: c,
									"aria-label": `Move ${a} down`,
									disabled: y,
									"aria-disabled": r === d.length - 1 || y,
									className: e(r === d.length - 1 && "cursor-not-allowed opacity-40"),
									onClick: () => O(r, 1),
									children: "Down"
								}),
								h && (g?.(t, r) ?? !0) && /* @__PURE__ */ o(n, {
									ref: (e) => {
										let t = T.current.get(i) ?? {
											up: null,
											down: null,
											remove: null
										};
										t.remove = e, t.up || t.down || t.remove ? T.current.set(i, t) : T.current.delete(i);
									},
									variant: "ghost",
									size: "sm",
									icon: u,
									"aria-label": `Remove ${a}`,
									disabled: y,
									onClick: () => {
										D.current = {
											key: i,
											index: r
										}, h(t, r), w(`${a} removed`);
									},
									children: "Remove"
								})
							]
						}), p(t, r)]
					}, i);
				})
			}),
			/* @__PURE__ */ o("div", {
				role: "status",
				"aria-live": "polite",
				"aria-atomic": "true",
				className: "sr-only fixed",
				children: C
			}),
			v
		]
	});
}
//#endregion
export { d as ReorderList };
