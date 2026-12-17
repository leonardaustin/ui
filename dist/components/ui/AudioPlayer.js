import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { Anchor as r } from "../../providers/LinkProvider.js";
import { createElement as i, useImperativeHandle as a, useRef as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/ui/AudioPlayer.tsx
var u = {
	xmlns: "http://www.w3.org/2000/svg",
	"aria-hidden": !0,
	focusable: !1
}, d = ({ forward: e, seconds: t, size: n }) => /* @__PURE__ */ l("svg", {
	...u,
	viewBox: "0 0 24 24",
	width: n,
	height: n,
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.8,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	children: [/* @__PURE__ */ l("g", {
		transform: e ? "translate(24 0) scale(-1 1)" : void 0,
		children: [/* @__PURE__ */ c("path", { d: "M12 4.2A8.6 8.6 0 1 0 20.6 12.8" }), /* @__PURE__ */ c("path", { d: "M14.6 1.8 12 4.3l2.6 2.5" })]
	}), /* @__PURE__ */ c("text", {
		x: "12",
		y: "16",
		textAnchor: "middle",
		fontSize: "8.6",
		fontWeight: "600",
		fill: "currentColor",
		stroke: "none",
		fontFamily: "inherit",
		children: t
	})]
}), f = {
	pill: {
		play: /* @__PURE__ */ c("svg", {
			...u,
			viewBox: "0 0 24 24",
			width: 20,
			height: 20,
			fill: "currentColor",
			children: /* @__PURE__ */ c("path", { d: "M8 5v14l11-7z" })
		}),
		pause: /* @__PURE__ */ c("svg", {
			...u,
			viewBox: "0 0 24 24",
			width: 20,
			height: 20,
			fill: "currentColor",
			children: /* @__PURE__ */ c("path", { d: "M6 19h4V5H6v14zm8-14v14h4V5h-4z" })
		}),
		volume: /* @__PURE__ */ c("svg", {
			...u,
			viewBox: "0 0 24 24",
			width: 20,
			height: 20,
			fill: "currentColor",
			children: /* @__PURE__ */ c("path", { d: "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" })
		}),
		muted: /* @__PURE__ */ c("svg", {
			...u,
			viewBox: "0 0 24 24",
			width: 20,
			height: 20,
			fill: "currentColor",
			children: /* @__PURE__ */ c("path", { d: "M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" })
		}),
		download: /* @__PURE__ */ c("svg", {
			...u,
			viewBox: "0 0 24 24",
			width: 20,
			height: 20,
			fill: "currentColor",
			children: /* @__PURE__ */ c("path", { d: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" })
		})
	},
	glass: {
		play: /* @__PURE__ */ c("svg", {
			...u,
			viewBox: "0 0 16 16",
			width: 16,
			height: 16,
			fill: "currentColor",
			stroke: "currentColor",
			strokeWidth: 1.2,
			strokeLinejoin: "round",
			children: /* @__PURE__ */ c("path", { d: "M2.6 1.4 13.2 8 2.6 14.6z" })
		}),
		pause: /* @__PURE__ */ l("svg", {
			...u,
			viewBox: "0 0 16 16",
			width: 16,
			height: 16,
			fill: "currentColor",
			children: [/* @__PURE__ */ c("rect", {
				x: "2.6",
				y: "1.6",
				width: "3.6",
				height: "12.8",
				rx: "1"
			}), /* @__PURE__ */ c("rect", {
				x: "9.8",
				y: "1.6",
				width: "3.6",
				height: "12.8",
				rx: "1"
			})]
		}),
		volume: /* @__PURE__ */ l("svg", {
			...u,
			viewBox: "0 0 22 16",
			width: 26,
			height: 18,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 1.3,
			strokeLinecap: "round",
			children: [
				/* @__PURE__ */ c("path", {
					d: "M1.5 5.6h3L8.6 2v12L4.5 10.4h-3z",
					fill: "currentColor",
					stroke: "none"
				}),
				/* @__PURE__ */ c("path", { d: "M11.4 5.6a3.4 3.4 0 0 1 0 4.8" }),
				/* @__PURE__ */ c("path", { d: "M14.2 3.8a6.4 6.4 0 0 1 0 8.4" }),
				/* @__PURE__ */ c("path", { d: "M17 2.2a9 9 0 0 1 0 11.6" })
			]
		}),
		muted: /* @__PURE__ */ l("svg", {
			...u,
			viewBox: "0 0 22 16",
			width: 26,
			height: 18,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 1.3,
			strokeLinecap: "round",
			children: [/* @__PURE__ */ c("path", {
				d: "M1.5 5.6h3L8.6 2v12L4.5 10.4h-3z",
				fill: "currentColor",
				stroke: "none"
			}), /* @__PURE__ */ c("path", { d: "m12 5.8 5 4.4M17 5.8l-5 4.4" })]
		}),
		download: /* @__PURE__ */ c("svg", {
			...u,
			viewBox: "0 0 16 16",
			width: 16,
			height: 16,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 1.4,
			strokeLinecap: "round",
			strokeLinejoin: "round",
			children: /* @__PURE__ */ c("path", { d: "M8 1.8v8M4.6 7l3.4 3.4L11.4 7M2.8 13.6h10.4" })
		})
	}
};
function p(e, t) {
	let n = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0, r = Math.floor(n / 3600), i = Math.floor(n % 3600 / 60), a = String(n % 60).padStart(2, "0");
	return r > 0 ? `${r}:${String(i).padStart(2, "0")}:${a}` : `${t ? String(i).padStart(2, "0") : i}:${a}`;
}
function m(e) {
	return n("AudioPlayer", e.className), t("AudioPlayer", "title", e.title, "A1"), /* @__PURE__ */ i(h, {
		...e,
		key: e.src
	});
}
function h({ src: t, title: n, preload: i = "metadata", onTimeUpdate: u, onError: m, downloadHref: h, downloadName: g, variant: _ = "pill", skipSeconds: v = !1, showMute: ee = !1, keyboardShortcuts: te = !0, playbackRates: ne = [
	1,
	1.25,
	1.5,
	2
], className: re, controls: y, ref: b, ...x }) {
	let S = _ === "glass" ? "glass" : "pill", C = o(null), w = o(!1), T = o(null), [E, D] = s(!1), [ie, O] = s(i !== "none"), [k, A] = s(), [j, M] = s(0), [N, P] = s(0), [F, I] = s(!1), [L, R] = s(1), [z, B] = s(1), V = [...new Set([1, ...ne.filter((e) => Number.isFinite(e) && e > 0)])].sort((e, t) => e - t), H = j <= 0 || !!k, U = j > 0 ? Math.min(100, Math.max(0, N / j * 100)) : 0, W = typeof v == "number" && Number.isFinite(v) && v > 0, G = W ? v : 10, K = S === "glass", q = f[S], ae = [...new Set(y ?? [
		...W ? ["skipBack"] : [],
		"play",
		...W ? ["skipForward"] : [],
		...S === "glass" ? [
			"currentTime",
			"progress",
			"duration"
		] : ["time", "progress"],
		...ee ? ["mute"] : [],
		"speed",
		...h ? ["download"] : []
	])];
	async function J() {
		let e = C.current;
		if (!(!e || k || !t)) {
			if (!e.paused) {
				e.pause();
				return;
			}
			try {
				await e.play();
			} catch (t) {
				C.current === e && !(t instanceof DOMException && t.name === "AbortError") && Y(t);
			}
		}
	}
	function Y(e) {
		C.current?.pause();
		let t = e instanceof Error ? e : /* @__PURE__ */ Error("Unable to load or play audio.");
		A(t.message), O(!1), D(!1), m?.(t);
	}
	function X(e) {
		let t = C.current;
		if (!t || !Number.isFinite(e) || k) return;
		if (!w.current) {
			let n = T.current === null && i === "none";
			T.current = e, n && (t.preload = "metadata", t.load());
			return;
		}
		let n = t.duration;
		if (!Number.isFinite(n) || n <= 0) return;
		let r = Math.min(n, Math.max(0, e));
		try {
			t.currentTime = r, P(r), u?.(r);
		} catch (e) {
			Y(e);
		}
	}
	a(b, () => ({ seekTo: X }));
	function Z() {
		let e = C.current?.duration;
		M(e && Number.isFinite(e) && e > 0 ? e : 0), O(!1);
	}
	function oe(e) {
		if (te && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && (e.key === " " || e.key.toLowerCase() === "k")) {
			e.preventDefault(), e.repeat || J();
			return;
		}
		let t = {
			ArrowRight: 5,
			ArrowUp: 5,
			ArrowLeft: -5,
			ArrowDown: -5,
			PageUp: 30,
			PageDown: -30
		}, n = e.key === "Home" ? 0 : e.key === "End" ? j : t[e.key] === void 0 ? void 0 : N + t[e.key];
		n !== void 0 && (e.preventDefault(), X(n));
	}
	let Q = p(N, K), $ = p(j, K);
	function se(e) {
		switch (e) {
			case "skipBack":
			case "skipForward": {
				let t = e === "skipForward";
				return /* @__PURE__ */ c("button", {
					type: "button",
					className: "ui-audio-icon-btn ui-audio-skip",
					"aria-label": `${t ? "Forward" : "Back"} ${G} seconds`,
					disabled: H,
					onClick: () => X(N + (t ? G : -G)),
					children: /* @__PURE__ */ c(d, {
						forward: t,
						seconds: G,
						size: S === "glass" ? 18 : 24
					})
				}, e);
			}
			case "play": return /* @__PURE__ */ c("button", {
				type: "button",
				className: "ui-audio-play",
				"aria-label": E ? "Pause" : "Play",
				disabled: !!k || !t,
				onClick: J,
				children: E ? q.pause : q.play
			}, e);
			case "time": return /* @__PURE__ */ l("span", {
				className: "ui-audio-clock ui-audio-time",
				children: [
					Q,
					" / ",
					$
				]
			}, e);
			case "currentTime": return /* @__PURE__ */ c("span", {
				className: "ui-audio-clock",
				children: Q
			}, e);
			case "duration": return /* @__PURE__ */ c("span", {
				className: "ui-audio-clock",
				children: $
			}, e);
			case "progress": return /* @__PURE__ */ c("div", {
				className: "ui-audio-progress",
				children: /* @__PURE__ */ l("div", {
					className: "ui-audio-track",
					children: [
						/* @__PURE__ */ c("input", {
							type: "range",
							className: "ui-audio-seek",
							"aria-label": "Seek",
							"aria-valuetext": `${Q} of ${$}`,
							min: 0,
							max: j,
							step: "any",
							value: N,
							disabled: H,
							onChange: (e) => X(Number(e.target.value)),
							onKeyDown: oe
						}),
						/* @__PURE__ */ c("div", {
							className: "ui-audio-fill",
							"aria-hidden": "true",
							style: { width: `${U}%` }
						}),
						/* @__PURE__ */ c("div", {
							className: "ui-audio-thumb",
							"aria-hidden": "true",
							style: { left: `calc(${U}% - var(--ui-audio-thumb) / 2)` }
						})
					]
				})
			}, e);
			case "speed": return /* @__PURE__ */ c("div", {
				className: "ui-audio-select",
				children: /* @__PURE__ */ c("select", {
					"aria-label": "Playback speed",
					value: String(z),
					disabled: !!k,
					onChange: (e) => {
						let t = Number(e.target.value);
						try {
							C.current && (C.current.playbackRate = t), B(t);
						} catch {
							e.target.value = String(z);
						}
					},
					children: V.map((e) => /* @__PURE__ */ c("option", {
						value: String(e),
						children: `${e}x`
					}, e))
				})
			}, e);
			case "mute":
			case "volume": {
				let n = /* @__PURE__ */ c("button", {
					type: "button",
					className: "ui-audio-icon-btn",
					"aria-label": F ? "Unmute" : "Mute",
					"aria-pressed": F,
					disabled: !!k || !t,
					onClick: () => {
						let e = C.current;
						e && (e.muted = !e.muted, I(e.muted));
					},
					children: F ? q.muted : q.volume
				}, "toggle");
				return e === "mute" ? /* @__PURE__ */ c("span", {
					className: "ui-audio-mute",
					children: n
				}, e) : /* @__PURE__ */ l("div", {
					className: "ui-audio-volume",
					children: [n, /* @__PURE__ */ c("div", {
						className: "ui-audio-volume-popup",
						children: /* @__PURE__ */ c("input", {
							className: "ui-audio-volume-slider",
							type: "range",
							min: 0,
							max: 1,
							step: .05,
							value: L,
							"aria-label": "Volume",
							"aria-valuetext": `${Math.round(L * 100)}%`,
							disabled: !!k || !t,
							onChange: (e) => {
								let t = C.current;
								if (!t) return;
								let n = Number(e.target.value);
								t.volume = n, n > 0 && t.muted && (t.muted = !1), R(t.volume), I(t.muted);
							}
						})
					})]
				}, e);
			}
			case "download": return h ? /* @__PURE__ */ c(r, {
				href: h,
				download: g ?? "",
				className: "ui-audio-icon-btn",
				"aria-label": "Download recording",
				title: "Download recording",
				children: q.download
			}, e) : null;
		}
	}
	return /* @__PURE__ */ l("div", {
		...x,
		role: "group",
		"aria-label": n,
		className: e("ui-audio", _ === "card" && "ui-audio-card", S === "glass" ? "ui-audio-glass" : "ui-audio-pill", re),
		children: [
			_ === "card" && /* @__PURE__ */ c("p", {
				className: "ui-audio-title",
				children: n
			}),
			/* @__PURE__ */ c("audio", {
				ref: C,
				src: t,
				preload: i,
				onLoadStart: () => {
					O(!0), A(void 0);
				},
				onLoadedMetadata: () => {
					w.current = !0, Z();
					let e = T.current;
					T.current = null, e !== null && X(e);
				},
				onDurationChange: Z,
				onCanPlay: () => O(!1),
				onSuspend: () => O(!1),
				onWaiting: () => O(!0),
				onPlaying: () => {
					D(!0), O(!1);
				},
				onVolumeChange: (e) => {
					I(e.currentTarget.muted), R(e.currentTarget.volume);
				},
				onPause: () => D(!1),
				onEnded: () => D(!1),
				onError: () => Y(/* @__PURE__ */ Error("Unable to load audio recording.")),
				onTimeUpdate: (e) => {
					let t = e.currentTarget.currentTime;
					P(t), u?.(t);
				}
			}),
			/* @__PURE__ */ c("div", {
				className: "ui-audio-row",
				children: ae.map((e) => se(e))
			}),
			k ? /* @__PURE__ */ c("p", {
				role: "alert",
				className: "ui-audio-error",
				children: k
			}) : ie ? /* @__PURE__ */ l("p", {
				role: "status",
				className: "ui-audio-status",
				children: [/* @__PURE__ */ c("span", {
					className: "ui-audio-spinner",
					"aria-hidden": "true"
				}), "Loading audio…"]
			}) : null
		]
	});
}
//#endregion
export { m as AudioPlayer };
