import { clamp as e } from "./math.js";
import { MONTHS_SHORT as t } from "./months.js";
//#region src/lib/calendar.ts
var n = /* @__PURE__ */ new Map();
function r(e, t) {
	if (!t) return {
		year: e.getFullYear(),
		month: e.getMonth() + 1,
		day: e.getDate(),
		hour: e.getHours(),
		minute: e.getMinutes(),
		second: e.getSeconds(),
		millisecond: e.getMilliseconds()
	};
	let r = n.get(t);
	r || (r = new Intl.DateTimeFormat("en-GB-u-ca-iso8601-nu-latn", {
		timeZone: t,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hourCycle: "h23"
	}), n.set(t, r));
	let i = {};
	for (let t of r.formatToParts(e)) t.type !== "literal" && (i[t.type] = Number(t.value));
	return {
		year: i.year,
		month: i.month,
		day: i.day,
		hour: i.hour,
		minute: i.minute,
		second: i.second,
		millisecond: e.getUTCMilliseconds()
	};
}
function i(e) {
	let t = /* @__PURE__ */ new Date(0);
	return t.setUTCFullYear(e.year, e.month - 1, e.day), t.setUTCHours(e.hour, e.minute, e.second, e.millisecond), t.getTime();
}
function a(e, t, n = "compatible") {
	let a = i(e), o = new Date(a);
	if (!Object.values(e).every(Number.isInteger) || o.getUTCFullYear() !== e.year || o.getUTCMonth() + 1 !== e.month || o.getUTCDate() !== e.day || o.getUTCHours() !== e.hour || o.getUTCMinutes() !== e.minute || o.getUTCSeconds() !== e.second || o.getUTCMilliseconds() !== e.millisecond) throw RangeError("Invalid civil date and time");
	if (!t) {
		let t = /* @__PURE__ */ new Date(0);
		return t.setFullYear(e.year, e.month - 1, e.day), t.setHours(e.hour, e.minute, e.second, e.millisecond), t;
	}
	let s = /* @__PURE__ */ new Set();
	for (let e of [
		-48,
		-24,
		0,
		24,
		48
	]) {
		let n = a + e * 36e5;
		s.add(i(r(new Date(n), t)) - n);
	}
	let c = [...s].map((e) => a - e).sort((e, t) => e - t), l = c.filter((e) => i(r(new Date(e), t)) === a);
	if (l.length === 1) return new Date(l[0]);
	if (n === "reject") throw RangeError(l.length ? "This time occurs twice in the selected timezone" : "This time does not exist in the selected timezone");
	return l.length ? new Date(n === "later" ? l[l.length - 1] : l[0]) : new Date(n === "earlier" ? c[0] : c[c.length - 1]);
}
var o = 1440, s = 6e4, c = [
	1,
	2,
	3,
	4,
	5
];
function l(e) {
	return new Date(e.getFullYear(), e.getMonth(), e.getDate());
}
function u(e, t) {
	return new Date(e.getFullYear(), e.getMonth(), e.getDate() + t, e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds());
}
function d(e, t) {
	return new Date(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes() + t, e.getSeconds(), e.getMilliseconds());
}
function f(e, t) {
	let n = new Date(e.getFullYear(), e.getMonth() + t, 1), r = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate();
	return new Date(n.getFullYear(), n.getMonth(), Math.min(e.getDate(), r), e.getHours(), e.getMinutes());
}
function p(e, t = 1) {
	let n = l(e);
	return u(n, -((n.getDay() - t + 7) % 7));
}
function m(e) {
	return new Date(e.getFullYear(), e.getMonth(), 1);
}
function h(e, t) {
	return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function g(e, t) {
	let n = Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()), r = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate());
	return Math.round((n - r) / 864e5);
}
function _(e) {
	return e.getHours() * 60 + e.getMinutes() + e.getSeconds() / 60 + e.getMilliseconds() / s;
}
function v(e, t) {
	let n = y(e, t);
	if (!h(n, e) || _(n) <= t) return n;
	let r = Math.floor(t);
	for (; r > 0 && _(y(e, r - 1)) !== r - 1;) r--;
	return /* @__PURE__ */ new Date(n.getTime() - (t - r) * s);
}
function y(e, t) {
	let n = Math.floor(t);
	return new Date(e.getFullYear(), e.getMonth(), e.getDate(), 0, n, Math.round((t - n) * 60));
}
function b(e) {
	let t = /^(\d{1,2}):(\d{2})$/.exec(e.trim());
	if (!t) throw RangeError(`Invalid time "${e}", expected HH:mm`);
	let n = Number(t[1]), r = Number(t[2]);
	if (r > 59 || n > 24 || n === 24 && r > 0) throw RangeError(`Invalid time "${e}"`);
	return n * 60 + r;
}
function x(e) {
	let t = Math.round(e), n = Math.floor(t / 60), r = t % 60;
	return `${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
function S(e) {
	return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
function C(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
	if (!t) throw RangeError(`Invalid date key "${e}"`);
	let n = new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3]));
	if (S(n) !== e) throw RangeError(`Invalid date key "${e}"`);
	return n;
}
function w(e, t, n = "round") {
	if (t <= 0) return e;
	let r = n === "floor" ? Math.floor : n === "ceil" ? Math.ceil : Math.round, i = e / t;
	return r(n === "floor" ? i + 1e-9 : n === "ceil" ? i - 1e-9 : i) * t;
}
function T(e, t, n = "round") {
	return y(l(e), w(_(e), t, n));
}
function E(e) {
	return e === "day" || e === "threeDay" || e === "workWeek" || e === "week";
}
function D(e, t, n = {}) {
	let r = n.weekStartsOn ?? 1, i = l(t);
	switch (e) {
		case "day":
		case "timeline": return [i];
		case "threeDay": return [
			i,
			u(i, 1),
			u(i, 2)
		];
		case "week": {
			let e = p(i, r);
			return Array.from({ length: 7 }, (t, n) => u(e, n));
		}
		case "workWeek": {
			let e = new Set(n.workWeekDays ?? c), t = p(i, r), a = Array.from({ length: 7 }, (e, n) => u(t, n)).filter((t) => e.has(t.getDay()));
			return a.length ? a : [i];
		}
		case "agenda": {
			let e = Math.max(1, Math.floor(n.agendaDays ?? 7));
			return Array.from({ length: e }, (e, t) => u(i, t));
		}
		case "month": return O(t, r).flat();
	}
}
function O(e, t = 1) {
	let n = m(e), r = new Date(n.getFullYear(), n.getMonth() + 1, 0), i = p(n, t), a = [], o = i;
	for (; o <= r || a.length === 0;) {
		let e = Array.from({ length: 7 }, (e, t) => u(o, t));
		a.push(e), o = u(o, 7);
	}
	return a;
}
function k(e, t, n = {}) {
	let r = D(e, t, n);
	return {
		start: r[0],
		end: u(r[r.length - 1], 1)
	};
}
function A(e, t, n, r = {}) {
	switch (e) {
		case "day":
		case "timeline": return u(t, n);
		case "threeDay": return u(t, 3 * n);
		case "week":
		case "workWeek": return u(t, 7 * n);
		case "agenda": return u(t, Math.max(1, r.agendaDays ?? 7) * n);
		case "month": return f(t, n);
	}
}
function j(e, n) {
	let { year: i, month: a, day: o } = r(e, n);
	return `${o} ${t[a - 1]} ${i}`;
}
var M = /* @__PURE__ */ new Map();
function N(e, t) {
	let n = `${e}|${JSON.stringify(t)}`, r = M.get(n);
	return r || (r = new Intl.DateTimeFormat(e, t), M.set(n, r)), r;
}
function P(e, t = {}) {
	return N(t.locale ?? "en-GB", {
		timeZone: t.timeZone,
		timeZoneName: t.timeZone ? "short" : void 0,
		hour: t.hour12 ? "numeric" : "2-digit",
		minute: "2-digit",
		hourCycle: t.hour12 ? "h12" : "h23"
	}).format(e);
}
function F(e, t, n = {}) {
	return `${P(e, n)}–${P(t, n)}`;
}
function I(e, t = {}) {
	if (!t.hour12) return x(e);
	let n = y(new Date(2e3, 0, 1), e);
	return N(t.locale ?? "en-GB", {
		hour: "numeric",
		minute: e % 60 ? "2-digit" : void 0,
		hour12: !0
	}).format(n);
}
function L(e, t = "en-GB") {
	return N(t, {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric"
	}).format(e);
}
function R(e, t, n = {}) {
	let r = n.locale ?? "en-GB";
	if (e === "month") return N(r, {
		month: "long",
		year: "numeric"
	}).format(t);
	let i = D(e, t, n), a = i[0], o = i[i.length - 1];
	if (i.length === 1) return L(a, r);
	let s = a.getFullYear() === o.getFullYear(), c = s && a.getMonth() === o.getMonth(), l = N(r, {
		day: "numeric",
		month: "long",
		year: "numeric"
	});
	if (c) return `${a.getDate()} – ${l.format(o)}`;
	let u = N(r, s ? {
		day: "numeric",
		month: "short"
	} : {
		day: "numeric",
		month: "short",
		year: "numeric"
	}), d = N(r, {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
	return `${u.format(a)} – ${d.format(o)}`;
}
function z(e, t, n, r) {
	return e < r && n < t;
}
function B(e, t, n) {
	let r = l(n), i = u(r, 1), a = e.getTime(), s = Math.max(t.getTime(), a);
	if (s === a) {
		if (a < r.getTime() || a >= i.getTime()) return null;
	} else if (!z(a, s, r.getTime(), i.getTime())) return null;
	let c = a < r.getTime(), d = s > i.getTime();
	return {
		startMinute: c ? 0 : _(e),
		endMinute: s >= i.getTime() ? o : Math.max(_(t), c ? 0 : _(e)),
		continuesBefore: c,
		continuesAfter: d
	};
}
function V(e) {
	let t = e.filter(([e, t]) => t > e).map(([e, t]) => [e, t]).sort((e, t) => e[0] - t[0]), n = [];
	for (let [e, r] of t) {
		let t = n[n.length - 1];
		t && e <= t[1] ? t[1] = Math.max(t[1], r) : n.push([e, r]);
	}
	return n;
}
function H(e, t, n) {
	let r = [], i = e;
	for (let [e, a] of V(n)) if (!(a <= i) && (e >= t || (e > i && r.push([i, Math.min(e, t)]), i = Math.max(i, a), i >= t))) break;
	return i < t && r.push([i, t]), r;
}
function U(e, t = 0) {
	let n = e.map((e) => ({
		id: e.id,
		start: e.start,
		end: Math.max(e.end, e.start + t)
	})).sort((e, t) => e.start - t.start || t.end - e.end || (e.id < t.id ? -1 : 1)), r = /* @__PURE__ */ new Map(), i = [], a = [], o = -Infinity, s = () => {
		let e = a.length;
		for (let t of i) {
			let n = 1;
			for (let r = t.column + 1; r < e && !i.some((e) => e.column === r && z(t.start, t.end, e.start, e.end)); r++) n++;
			r.set(t.id, {
				column: t.column,
				columns: e,
				span: n
			});
		}
		i = [], a = [], o = -Infinity;
	};
	for (let e of n) {
		e.start >= o && s();
		let t = a.findIndex((t) => t <= e.start);
		t === -1 ? (t = a.length, a.push(e.end)) : a[t] = e.end, i.push({
			...e,
			column: t
		}), o = Math.max(o, e.end);
	}
	return s(), r;
}
function W(e) {
	let t = [...e].sort((e, t) => e.start - t.start || t.end - e.end || (e.id < t.id ? -1 : 1)), n = [], r = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = Math.max(e.end, e.start + 1e-6), i = n.findIndex((t) => t <= e.start);
		i === -1 ? (i = n.length, n.push(t)) : n[i] = t, r.set(e.id, i);
	}
	return {
		lanes: r,
		count: n.length
	};
}
function G(e) {
	return e === void 0 ? [] : typeof e == "string" ? [e] : e;
}
function K(e, t, { emptyMatchesAll: n }) {
	if (t === void 0) return !0;
	let r = G(e);
	return r.length === 0 ? n : r.includes(t);
}
function q(e, t, n) {
	let r = G(e);
	if (t === void 0 || n === void 0 || t === n) return r.length ? [...r] : void 0;
	if (r.length === 0) return;
	let i = r.map((e) => e === t ? n : e);
	return [...new Set(i)];
}
function J(e, t, n = []) {
	let r = /* @__PURE__ */ new Set(), i = e.start.getTime(), a = e.end.getTime();
	for (let e of [...t, ...n]) if (z(e.start.getTime(), e.end.getTime(), i, a) && !("kind" in e && e.kind === "unavailable")) for (let t of G(e.resourceId)) r.add(t);
	return r;
}
function Y(e, t, n = {}) {
	let { fromDateKey: r, wallDateAtMinutes: i, toDateKey: a, startOfWeek: s, startOfDay: c, addDays: l, differenceInDays: u, weekday: d } = $(n.timeZone), f = n.weekStartsOn ?? 1, p = [], m = t.start.getTime(), h = t.end.getTime();
	for (let n of e) {
		let e = b(n.startTime), g = b(n.endTime);
		g <= e && (g += o);
		let _ = r(n.startDate), v = (t) => {
			let r = i(t, e), o = i(t, g);
			if (o <= r || !z(r.getTime(), o.getTime(), m, h)) return;
			let s = a(t);
			p.push({
				id: n.recurrence ? `${n.id}@${s}` : n.id,
				start: r,
				end: o,
				kind: n.kind ?? "available",
				resourceId: n.resourceId,
				label: n.label,
				color: n.color,
				editable: n.editable,
				seriesId: n.recurrence ? n.id : void 0,
				occurrenceKey: n.recurrence ? s : void 0,
				data: n.data
			});
		}, y = n.recurrence;
		if (!y) {
			v(_);
			continue;
		}
		let x = Math.max(1, Math.floor(y.interval ?? 1)), S = new Set(y.weekdays);
		if (S.size === 0) continue;
		let C = new Set(y.exclusions ?? []), w = y.until ? r(y.until) : null, T = s(_, f), E = c(t.start);
		E = l(E, -1), E < _ && (E = _);
		let D = c(t.end);
		for (; E <= D && (!w || E <= w);) S.has(d(E)) && Math.floor(u(s(E, f), T) / 7) % x === 0 && !C.has(a(E)) && v(E), E = l(E, 1);
	}
	return p.sort((e, t) => e.start.getTime() - t.start.getTime());
}
function X(t, n, r, i, a) {
	let o = w(n, i, "floor"), c = w(r, i, "floor"), l = e(Math.min(o, c), a.min, a.max - i), u = e(Math.max(o, c) + i, l + i, a.max), d = v(t, l), f = v(t, u);
	return f <= d && (f = new Date(d.getTime() + i * s)), {
		start: d,
		end: f
	};
}
function Z(t, n, r, i, a, o) {
	let c = (t.end.getTime() - t.start.getTime()) / s, l = w(r - i, a), u = _(t.start);
	u >= o.min && u + c <= o.max && (l = e(l, o.min, o.max - c));
	let d = y(n, l);
	return {
		start: d,
		end: new Date(d.getTime() + c * s)
	};
}
function Q(t, n, r, i, a) {
	let s = l(n), c = t.start.getTime() >= s.getTime() ? _(t.start) + i : i;
	return v(s, e(w(r, i), Math.min(c, o), Math.max(a.max, c)));
}
function ee(e, t) {
	return {
		start: u(e.start, t),
		end: u(e.end, t)
	};
}
function te(e, t) {
	return e.start.getTime() === t.start.getTime() && e.end.getTime() === t.end.getTime();
}
function ne(e) {
	return e.allDay ? !0 : e.end.getTime() >= u(e.start, 1).getTime();
}
function $(t) {
	let n = (e) => r(e, t), i = (e) => a(e, t), l = (e) => {
		let t = n(e);
		return `${String(t.year).padStart(4, "0")}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
	}, u = (e) => i({
		...n(e),
		hour: 0,
		minute: 0,
		second: 0,
		millisecond: 0
	}), f = (e, t) => {
		if (t === 0) return new Date(e);
		let r = n(e), a = new Date(Date.UTC(r.year, r.month - 1, r.day + t));
		return i({
			...r,
			year: a.getUTCFullYear(),
			month: a.getUTCMonth() + 1,
			day: a.getUTCDate()
		});
	}, p = (e, t) => {
		let r = n(e), a = new Date(Date.UTC(r.year, r.month - 1 + t, 1)), o = new Date(Date.UTC(a.getUTCFullYear(), a.getUTCMonth() + 1, 0)).getUTCDate();
		return i({
			...r,
			year: a.getUTCFullYear(),
			month: a.getUTCMonth() + 1,
			day: Math.min(r.day, o)
		});
	}, m = (e) => {
		let t = n(e);
		return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
	}, h = (e, t = 1) => f(u(e), -((m(e) - t + 7) % 7)), g = (e) => i({
		...n(u(e)),
		day: 1
	}), v = (e, t) => {
		let r = n(e), i = n(t);
		return Math.round((Date.UTC(r.year, r.month - 1, r.day) - Date.UTC(i.year, i.month - 1, i.day)) / 864e5);
	}, b = (e, t) => {
		let r = n(e), a = new Date(Date.UTC(r.year, r.month - 1, r.day, 0, Math.floor(t), 0, Math.round((t - Math.floor(t)) * s)));
		return i({
			year: a.getUTCFullYear(),
			month: a.getUTCMonth() + 1,
			day: a.getUTCDate(),
			hour: a.getUTCHours(),
			minute: a.getUTCMinutes(),
			second: a.getUTCSeconds(),
			millisecond: a.getUTCMilliseconds()
		});
	}, x = (e, t) => {
		let r = n(e);
		return v(e, t) * o + r.hour * 60 + r.minute + r.second / 60 + r.millisecond / s;
	}, S = (e, n) => {
		let r = b(e, n), i = x(r, e);
		if (!t || i <= n + 1e-8) return r;
		let a = Math.floor(r.getTime() - (i - n) * s), o = r.getTime();
		for (; a < o;) {
			let t = Math.floor((a + o) / 2);
			x(new Date(t), e) < n ? a = t + 1 : o = t;
		}
		return new Date(o);
	}, C = (e) => {
		if (!Number.isFinite(e.min) || !Number.isFinite(e.max) || e.max <= e.min) throw RangeError("Calendar time bounds must contain a positive interval of real instants");
	}, T = t ? (e, t) => new Date(u(e).getTime() + t * s) : y, E = t ? (e) => (e.getTime() - u(e).getTime()) / s : _, D = t ? (e, t) => new Date(e.getTime() + t * s) : d, O = (e) => {
		let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
		if (!t) throw RangeError(`Invalid date key "${e}"`);
		let n = i({
			year: +t[1],
			month: +t[2],
			day: +t[3],
			hour: 0,
			minute: 0,
			second: 0,
			millisecond: 0
		});
		if (l(n) !== e) throw RangeError(`Invalid date key "${e}"`);
		return n;
	}, k = (e, t = 1) => {
		let n = g(e), r = p(n, 1), i = [];
		for (let e = h(n, t); e < r; e = f(e, 7)) i.push(Array.from({ length: 7 }, (t, n) => f(e, n)));
		return i;
	}, A = (e, t, n = {}) => {
		let r = u(t);
		if (e === "month") return k(r, n.weekStartsOn).flat();
		if (e === "week" || e === "workWeek") {
			let t = h(r, n.weekStartsOn), i = Array.from({ length: 7 }, (e, n) => f(t, n));
			if (e === "week") return i;
			let a = new Set(n.workWeekDays ?? c), o = i.filter((e) => a.has(m(e)));
			return o.length ? o : [r];
		}
		let i = e === "threeDay" ? 3 : e === "agenda" ? Math.max(1, Math.floor(n.agendaDays ?? 7)) : 1;
		return Array.from({ length: i }, (e, t) => f(r, t));
	}, j = (e, n, r) => {
		if (!t) return B(e, n, r);
		let i = u(r).getTime(), a = f(u(r), 1).getTime(), o = e.getTime(), c = Math.max(o, n.getTime());
		return (c === o ? o < i || o >= a : !z(o, c, i, a)) ? null : {
			startMinute: Math.max(0, (o - i) / s),
			endMinute: Math.min(a - i, c - i) / s,
			continuesBefore: o < i,
			continuesAfter: c > a
		};
	}, M = (e) => !!e.allDay || e.end >= f(e.start, 1), P = (e, n) => N(e, {
		...n,
		...t ? { timeZone: t } : {}
	}), F = (e, t = "en-GB") => P(t, {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric"
	}).format(e), I = (e, r, i = {}) => {
		if (!t) return R(e, r, i);
		let a = i.locale ?? "en-GB";
		if (e === "month") return P(a, {
			month: "long",
			year: "numeric"
		}).format(r);
		let o = A(e, r, i), s = o[0], c = o[o.length - 1];
		if (o.length === 1) return F(s, a);
		let l = n(s), u = n(c);
		return l.year === u.year && l.month === u.month ? `${l.day} – ${P(a, {
			day: "numeric",
			month: "long",
			year: "numeric"
		}).format(c)}` : `${P(a, {
			day: "numeric",
			month: "short",
			...l.year === u.year ? {} : { year: "numeric" }
		}).format(s)} – ${P(a, {
			day: "numeric",
			month: "short",
			year: "numeric"
		}).format(c)}`;
	}, L = (r, i, a, c, l, u) => {
		if (!t) return Z(r, i, a, c, l, u);
		C(u);
		let d = (r.end.getTime() - r.start.getTime()) / s, f = w(a - c, l), p = (e) => {
			let t = T(i, e), r = n(t);
			return v(t, i) * o + r.hour * 60 + r.minute;
		}, m = b(r.start, p(u.min)), h = b(r.start, p(u.max));
		r.start >= m && r.end <= h && d <= u.max - u.min && (f = e(f, u.min, u.max - d));
		let g = T(i, f);
		return {
			start: g,
			end: D(g, d)
		};
	};
	return {
		parts: n,
		weekday: m,
		startOfDay: u,
		addDays: f,
		addMonths: p,
		addMinutes: D,
		startOfWeek: h,
		startOfMonth: g,
		toDateKey: l,
		fromDateKey: O,
		differenceInDays: v,
		isSameDay: (e, t) => l(e) === l(t),
		dateAtMinutes: T,
		wallDateAtMinutes: b,
		minutesOfDay: E,
		getMonthWeeks: k,
		getVisibleDays: A,
		getViewRange: (e, t, n = {}) => {
			let r = A(e, t, n);
			return {
				start: r[0],
				end: f(r[r.length - 1], 1)
			};
		},
		shiftDate: (e, t, n, r = {}) => e === "month" ? p(t, n) : f(t, n * (e === "threeDay" ? 3 : e === "week" || e === "workWeek" ? 7 : e === "agenda" ? Math.max(1, r.agendaDays ?? 7) : 1)),
		getFormatter: P,
		formatLongDate: F,
		formatRangeTitle: I,
		daySegment: j,
		isAllDayLike: M,
		eventsOnDay: (e, t) => e.filter((e) => j(e.start, e.end, t)).sort((e, t) => Number(M(t)) - Number(M(e)) || e.start.getTime() - t.start.getTime() || t.end.getTime() - e.end.getTime() || e.title.localeCompare(t.title)),
		computeCreateRange: (n, r, i, a, o) => {
			if (!t) return X(n, r, i, a, o);
			let s = w(r, a, "floor"), c = w(i, a, "floor");
			C(o);
			let l = Math.min(a, o.max - o.min), u = e(Math.min(s, c), o.min, o.max - l);
			return {
				start: T(n, u),
				end: T(n, e(Math.max(s, c) + a, u + l, o.max))
			};
		},
		computeMoveRange: L,
		computeResizeEnd: (n, r, i, a, o) => {
			if (!t) return Q(n, r, i, a, o);
			C(o);
			let c = Math.max(0, (n.start.getTime() - u(r).getTime()) / s) + a;
			return T(r, e(w(i, a), c, Math.max(o.max, c)));
		},
		computeNudgeRange: (e, t, n) => L(e, u(e.start), E(e.start) + t, 0, 1, n),
		shiftRangeDays: (e, n) => {
			if (!t) return ee(e, n);
			if (e.allDay) return {
				start: f(e.start, n),
				end: f(e.end, n)
			};
			let r = f(e.start, n);
			return {
				start: r,
				end: new Date(r.getTime() + e.end.getTime() - e.start.getTime())
			};
		},
		dayBounds: (e, n) => {
			if (!t) return n;
			let r = u(e).getTime(), i = {
				min: (S(e, n.min).getTime() - r) / s,
				max: (S(e, n.max).getTime() - r) / s
			};
			return C(i), i;
		}
	};
}
function re(e, t, n, r, i = !0) {
	let a = Math.max(5, t), o = (e) => Array.from({ length: Math.ceil((e.max - e.min) / a) }, (t, n) => e.min + n * a);
	if (!i) return {
		reference: void 0,
		axes: e.map(({ day: e, bounds: t }) => ({
			day: e,
			bounds: t,
			minutes: o(t),
			matchesReference: !1
		}))
	};
	let s = $(n.timeZone), c = /* @__PURE__ */ new Map(), l = e.map(({ day: e, bounds: t }) => {
		let i = s.toDateKey(e), a = c.get(i);
		if (a) return a;
		let l = o(t), u = l.map((t) => s.dateAtMinutes(e, t)), d = u.map((e) => P(e, n)), f = N(n.locale ?? "en-GB", {
			timeZone: n.timeZone,
			timeZoneName: "short"
		}), p = new Set(u.map((e) => f.formatToParts(e).find((e) => e.type === "timeZoneName")?.value)), m = t.max - t.min === r.max - r.min && p.size === 1, h = {
			day: e,
			bounds: t,
			minutes: l,
			signature: JSON.stringify([t.max - t.min, d]),
			regular: m
		};
		return c.set(i, h), h;
	}), u = /* @__PURE__ */ new Map(), d = [...c.values()].filter((e) => e.regular);
	for (let e of d) u.set(e.signature, (u.get(e.signature) ?? 0) + 1);
	let f = d.reduce((e, t) => !e || u.get(t.signature) > u.get(e.signature) || u.get(t.signature) === u.get(e.signature) && t.day < e.day ? t : e, void 0);
	return {
		reference: f,
		axes: l.map((e) => ({
			...e,
			matchesReference: !!f && e.signature === f.signature
		}))
	};
}
//#endregion
export { u as addDays, d as addMinutes, f as addMonths, a as calendarDateFromParts, r as calendarDateParts, $ as createCalendarDateMath, y as dateAtMinutes, g as differenceInDays, Y as expandAvailabilityRules, I as formatHourLabel, j as formatPickerDate, R as formatRangeTitle, P as formatTime, x as formatTimeOfDay, F as formatTimeRange, C as fromDateKey, J as getActiveResourceIds, k as getViewRange, D as getVisibleDays, ne as isAllDayLike, h as isSameDay, E as isTimeGridView, U as layoutOverlaps, K as matchesResource, _ as minutesOfDay, W as packLanes, b as parseTime, z as rangesOverlap, q as replaceResource, G as resourceIdsOf, te as sameRange, re as selectCalendarTimeAxis, A as shiftDate, T as snapDate, w as snapMinutes, l as startOfDay, m as startOfMonth, p as startOfWeek, H as subtractIntervals, S as toDateKey };
