//#region src/lib/proseHeadings.ts
function e(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = !1;
	for (let i of e.split(/\r?\n/)) {
		if (i.startsWith("```")) {
			r = !r;
			continue;
		}
		if (r) continue;
		let e = i.match(/^#{2,3}\s+(.+)$/);
		if (!e) continue;
		let a = e[1].replace(/`/g, ""), o = a.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_\s-]/gu, "").trim().replace(/[\s-]+/g, "-") || "section", s = o;
		for (let e = 1; n.has(s); e++) s = `${o}-${e}`;
		n.add(s), t.push({
			id: s,
			text: a,
			nested: i.startsWith("### ")
		});
	}
	return t;
}
//#endregion
export { e as extractProseHeadings };
