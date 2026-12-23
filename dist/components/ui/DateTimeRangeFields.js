import e from "./SelectListbox.js";
import { dateAtMinutes as t, formatTime as n, minutesOfDay as r } from "../../lib/calendar.js";
import { DatePicker as i } from "./DatePicker.js";
import { Grid as a } from "./Grid.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/DateTimeRangeFields.tsx
var l = (e) => e.toLocaleDateString("en-GB", {
	weekday: "short",
	day: "numeric",
	month: "short",
	year: "numeric"
});
function u(e) {
	let t = Math.floor(e / 60), n = e % 60;
	return t ? n ? `${t} h ${n} min` : `${t} h` : `${n} min`;
}
function d({ start: d, end: f, onChange: p, startHour: m = 7, endHour: h = 20, stepMinutes: g = 15 }) {
	let _ = t(d, 0).getTime(), v = (e) => Math.floor((e.getTime() - _) / 6e4), y = (e) => new Date(_ + e * 6e4), b = v(d), x = v(f), S = f.getTime() - d.getTime(), C = (e) => p(e, new Date(e.getTime() + S));
	if (!(g > 0 && m >= 0 && h <= 24 && m < h)) throw RangeError("Invalid time window or step");
	function w(e) {
		let r = e === "end", i = new Set([r ? x : b]), a = r ? b + g : v(t(d, m * 60)), o = v(t(d, h * 60)), s = r ? Math.max(o, x) : o - 1;
		for (let e = a; e <= s; e += g) i.add(e);
		return [...i].sort((e, t) => e - t).map((e) => ({
			value: String(e),
			label: n(y(e)) + (r ? " (" + u(e - b) + ")" : "")
		}));
	}
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s(i, {
		label: "Date",
		value: d,
		format: l,
		onValueChange: (e) => e && C(t(e, Math.floor(r(d))))
	}), /* @__PURE__ */ c(a, {
		columns: 2,
		gap: 3,
		children: [/* @__PURE__ */ s(e, {
			kind: "field",
			name: "start",
			label: "Start",
			value: String(b),
			onValueChange: (e) => C(y(Number(e))),
			options: w("start")
		}), /* @__PURE__ */ s(e, {
			kind: "field",
			name: "end",
			label: "End",
			value: String(x),
			onValueChange: (e) => p(d, y(Number(e))),
			options: w("end")
		})]
	})] });
}
//#endregion
export { d as DateTimeRangeFields };
