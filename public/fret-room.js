// ../core/src/notes.ts
var e = [
	40,
	45,
	50,
	55,
	59,
	64
], t = [
	"C",
	"C♯",
	"D",
	"D♯",
	"E",
	"F",
	"F♯",
	"G",
	"G♯",
	"A",
	"A♯",
	"B"
], n = [
	[0, 3],
	[0, 2],
	[0, 2],
	[0, 2],
	[0, 3],
	[0, 3]
].flatMap((n, r) => n.map((n) => {
	let i = e[r] + n;
	return {
		string: r,
		fret: n,
		name: `${t[i % 12]}${Math.floor(i / 12) - 1}`,
		frequency: 440 * 2 ** ((i - 69) / 12)
	};
})), r = .55, i = class {
	#e;
	constructor(e) {
		this.#e = n.map((t, r) => n.map((t, n) => e?.[r]?.[n] ?? 0));
	}
	get strengths() {
		return this.#e;
	}
	hear(e, t = 1) {
		for (let [n, r] of a(e)) {
			let e = this.#e[n];
			e[r] = Math.min(e[r] + t, 12);
		}
	}
	fade(e) {
		for (let t of this.#e) t.forEach((n, r) => t[r] = n * e);
	}
	confidence(e, t) {
		return 1 - .5 * r ** this.#e[e][t];
	}
	familiarity(e) {
		let t = a(e);
		return {
			known: t.filter(([e, t]) => this.#e[e][t] > 0).length,
			total: t.length
		};
	}
	accuracy(e) {
		let t = e.slice(1).flatMap((t, n) => t.map((t) => this.#t(e[n], t)));
		return t.reduce((e, t) => e + t, 0) / t.length;
	}
	perform(e, t = Math.random) {
		return e.map((n, r) => {
			let i = e[r - 1];
			return n.map((e) => ({
				note: !i || t() < this.#t(i, e) ? e : o(e),
				intended: e
			}));
		});
	}
	#t(e, t) {
		return e.reduce((e, n) => e + this.confidence(n, t), 0) / e.length;
	}
};
function a(e) {
	return e.slice(1).flatMap((t, n) => e[n].flatMap((e) => t.map((t) => [e, t])));
}
function o(e) {
	return e % 2 == 0 ? e + 1 : e - 1;
}
var s = .25;
function c(e) {
	return Math.floor(e / 2);
}
function l(e) {
	return Array.isArray(e) && e.length >= 3 && e.length <= 16 && e.every(u);
}
function u(e) {
	return Array.isArray(e) && e.length > 0 && e.every((t, r) => Number.isInteger(t) && n[t] !== void 0 && (r === 0 || c(t) > c(e[r - 1])));
}
function d(e) {
	if (typeof e != "object" || !e) return !1;
	let { notes: t, gaps: n } = e;
	return l(t) && Array.isArray(n) && n.length === t.length - 1 && n.every((e) => Number.isInteger(e) && e >= 1 && e <= 6);
}
function f(e) {
	return d(e) && typeof e.name == "string";
}
function p(e, t) {
	let n = Math.floor(Math.max(e.length, t.length) * s);
	return m(e.map(String), t.map(String)) <= n;
}
function m(e, t) {
	let n = Array.from({ length: t.length + 1 }, (e, t) => t);
	for (let [r, i] of e.entries()) {
		let e = [r + 1];
		for (let r = 1; r <= t.length; r++) {
			let a = n[r - 1] + (i === t[r - 1] ? 0 : 1);
			e.push(Math.min(a, n[r] + 1, e[r - 1] + 1));
		}
		n = e;
	}
	return n[t.length];
}
// src/api.ts
var h = 3e3, g = class {
	#e;
	constructor(e) {
		this.#e = e.replace(/\/+$/, "");
	}
	async state() {
		let e = await this.#t("GET", "/state");
		return _(e) ? e : void 0;
	}
	async sendRiff({ notes: e, gaps: t }) {
		let n = (await this.#t("POST", "/riffs", JSON.stringify({
			notes: e,
			gaps: t
		})))?.reply;
		return f(n) ? n : void 0;
	}
	async #t(e, t, n) {
		let r = new AbortController(), i = setTimeout(() => r.abort(), h);
		try {
			let i = await fetch(this.#e + t, {
				method: e,
				body: n,
				headers: n ? { "Content-Type": "application/json" } : void 0,
				signal: r.signal
			});
			return i.ok ? await i.json() ?? void 0 : void 0;
		} catch {
			return;
		} finally {
			clearTimeout(i);
		}
	}
};
function _(e) {
	if (!y(e)) return !1;
	let { strengths: t, day: r } = e;
	return Array.isArray(t) && t.length === n.length && t.every((e) => Array.isArray(e) && e.length === n.length && e.every((e) => typeof e == "number" && e >= 0 && e <= 12)) && (r === null || v(r));
}
function v(e) {
	if (!y(e)) return !1;
	let { date: t, practised: n, written: r, failed: i, usage: a } = e;
	return typeof t == "string" && typeof i == "boolean" && Array.isArray(n) && n.every((e) => y(e) && l(e.notes) && (e.reason === null || typeof e.reason == "string")) && (r === null || y(r) && typeof r.diary == "string" && f(r.riff)) && (a === null || y(a) && typeof a.model == "string" && Number.isInteger(a.inputTokens) && Number.isInteger(a.outputTokens));
}
function y(e) {
	return typeof e == "object" && !!e;
}
// src/pluck.ts
var b = 2.5, x = 1.6;
function S(e, t, n = Math.random) {
	let r = new Float32Array(Math.floor(t * b)), i = t / e - .5, a = Math.floor(i - .2), o = i - a, s = (1 - o) / (1 + o), c = C(a, n), l = .001 ** (1 / (e * x * 2)), u = 0, d = 0, f = 0;
	for (let e = 0; e < r.length; e++) {
		let t = c[e % a];
		r[e] = t;
		let n = l * .5 * (t + u);
		u = t, f = s * n + d - s * f, d = n, c[e % a] = f;
	}
	return w(function(e) {
		let t = e.reduce((e, t) => Math.max(e, Math.abs(t)), 0);
		return t > 0 ? e.map((e) => e / t * .8) : e;
	}(r), t);
}
function C(e, t) {
	let n = new Float32Array(e), r = 0;
	for (let i = 0; i < e; i++) r += .5 * (t() * 2 - 1 - r), n[i] = r;
	let i = n.reduce((e, t) => e + t, 0) / e;
	return n.map((e) => e - i);
}
function w(e, t) {
	let n = Math.floor(t * .1);
	for (let t = 0; t < n; t++) e[e.length - 1 - t] *= t / n;
	return e;
}
// src/guitar.ts
var T = class {
	#e;
	#t;
	#n = !1;
	#r = /* @__PURE__ */ new Map();
	#i = /* @__PURE__ */ new Map();
	get muted() {
		return this.#n;
	}
	set muted(e) {
		this.#n = e, this.#t && (this.#t.gain.value = +!e);
	}
	play(e) {
		let { context: t, output: r } = this.#a(), { string: i } = n[e];
		this.#i.get(i)?.stop();
		let a = t.createBufferSource();
		a.buffer = this.#o(e, t), a.connect(r), a.start(), this.#i.set(i, a);
	}
	close() {
		this.#e?.close(), this.#e = void 0, this.#t = void 0, this.#i.clear();
	}
	#a() {
		if (!this.#e || !this.#t) {
			let { audioSession: e } = navigator;
			e && (e.type = "playback"), this.#e = new AudioContext(), this.#t = this.#e.createGain(), this.#t.gain.value = +!this.#n;
			let t = this.#e.createDynamicsCompressor();
			this.#t.connect(t).connect(this.#e.destination);
		}
		return this.#e.state !== "running" && this.#e.resume(), {
			context: this.#e,
			output: this.#t
		};
	}
	#o(e, t) {
		let r = this.#r.get(e);
		if (!r) {
			let i = S(n[e].frequency, t.sampleRate);
			(r = t.createBuffer(1, i.length, t.sampleRate)).copyToChannel(i, 0), this.#r.set(e, r);
		}
		return r;
	}
}, E = "fret:v1", D = class {
	storage;
	learner = new i();
	riffs = [];
	constructor(e) {
		this.storage = e, this.#t();
	}
	hear({ notes: e, gaps: t }) {
		this.learner.hear(e);
		let n = this.riffs.find((t) => p(t.notes, e));
		return n ? (n.notes = e, n.gaps = t, n.heard++) : (n = {
			id: Math.max(0, ...this.riffs.map((e) => e.id)) + 1,
			notes: e,
			gaps: t,
			heard: 1
		}, this.riffs = [...this.riffs, n].slice(-5)), this.#e(), n;
	}
	forget() {
		this.learner = new i(), this.riffs = [], this.#e();
	}
	#e() {
		try {
			this.storage?.setItem(E, JSON.stringify({
				counts: this.learner.strengths,
				riffs: this.riffs
			}));
		} catch {}
	}
	#t() {
		try {
			let e = JSON.parse(this.storage?.getItem(E) ?? "null");
			if (!O(e)) return;
			this.learner = new i(e.counts), this.riffs = e.riffs.slice(-5).map((e) => ({
				...e,
				...A(e)
			}));
		} catch {
			this.riffs = [];
		}
	}
};
function O(e) {
	if (typeof e != "object" || !e) return !1;
	let { counts: t, riffs: n } = e;
	return Array.isArray(t) && t.every((e) => Array.isArray(e) && e.every((e) => Number.isInteger(e) && e >= 0)) && Array.isArray(n) && n.every(k);
}
function k(e) {
	if (typeof e != "object" || !e) return !1;
	let { id: t, notes: n, gaps: r, heard: i } = e;
	return Number.isInteger(t) && Number.isInteger(i) && Array.isArray(n) && d(A({
		notes: n,
		gaps: r
	}));
}
function A({ notes: e, gaps: t }) {
	let n = e.map(j);
	return {
		notes: n,
		gaps: t ?? n.slice(1).map(() => 2)
	};
}
function j(e) {
	return Array.isArray(e) ? e : [typeof e == "object" && e ? e.note : e];
}
// src/scene.ts
var M = "\n<svg class=\"scene\" viewBox=\"40 40 570 500\" role=\"img\" aria-label=\"Fret, a small round creature, sitting in his room with a guitar\">\n  <ellipse class=\"shade\" cx=\"325\" cy=\"497\" rx=\"275\" ry=\"36\"/>\n\n  <g class=\"window\">\n    <rect class=\"shade\" x=\"66\" y=\"66\" width=\"150\" height=\"176\" rx=\"14\"/>\n    <circle class=\"paper\" cx=\"168\" cy=\"118\" r=\"25\"/>\n    <circle class=\"shade\" cx=\"157\" cy=\"111\" r=\"22\"/>\n    <path class=\"wall-line\" d=\"M141 66V242M66 154H216\" stroke-width=\"7\"/>\n    <rect class=\"ink\" x=\"54\" y=\"238\" width=\"174\" height=\"13\" rx=\"6\"/>\n  </g>\n\n  <g class=\"shelf\">\n    <rect class=\"ink\" x=\"452\" y=\"196\" width=\"146\" height=\"12\" rx=\"5\"/>\n    <rect class=\"paper\" x=\"466\" y=\"128\" width=\"19\" height=\"68\" rx=\"3\"/>\n    <rect class=\"shade\" x=\"488\" y=\"138\" width=\"24\" height=\"58\" rx=\"3\"/>\n    <rect class=\"ink\" x=\"516\" y=\"120\" width=\"15\" height=\"76\" rx=\"3\"/>\n    <path class=\"paper\" d=\"M552 170h34l-5 26h-24z\"/>\n    <path class=\"ink\" d=\"M569 170C566 142 548 134 540 132C540 154 552 166 569 170C570 140 586 126 600 124C600 150 586 166 569 170Z\"/>\n  </g>\n\n  <g class=\"amp\">\n    <path class=\"paper-line\" d=\"M400 420C440 470 452 486 492 470\" stroke-width=\"5\"/>\n    <rect class=\"ink\" x=\"478\" y=\"350\" width=\"122\" height=\"138\" rx=\"14\"/>\n    <circle class=\"shade\" cx=\"539\" cy=\"430\" r=\"41\"/>\n    <circle class=\"ink\" cx=\"539\" cy=\"430\" r=\"15\"/>\n    <g class=\"paper\"><circle cx=\"502\" cy=\"371\" r=\"6\"/><circle cx=\"522\" cy=\"371\" r=\"6\"/><circle cx=\"542\" cy=\"371\" r=\"6\"/></g>\n  </g>\n\n  <g class=\"fret\">\n    <path class=\"ink\" d=\"M262 236C240 206 240 176 250 158C276 170 292 190 298 216ZM378 236C400 206 400 176 390 158C364 170 348 190 342 216Z\"/>\n    <path class=\"ink\" d=\"M196 486C176 332 216 204 320 204C424 204 464 332 444 486C410 506 230 506 196 486Z\"/>\n    <ellipse class=\"ink\" cx=\"240\" cy=\"492\" rx=\"44\" ry=\"21\"/>\n    <ellipse class=\"ink\" cx=\"402\" cy=\"492\" rx=\"44\" ry=\"21\"/>\n    <g class=\"eyes\">\n      <g class=\"paper\"><circle cx=\"284\" cy=\"280\" r=\"27\"/><circle cx=\"356\" cy=\"280\" r=\"27\"/></g>\n      <g class=\"pupils\">\n        <g class=\"ink\"><circle cx=\"277\" cy=\"288\" r=\"13\"/><circle cx=\"349\" cy=\"288\" r=\"13\"/></g>\n        <g class=\"paper\"><circle cx=\"282\" cy=\"283\" r=\"4\"/><circle cx=\"354\" cy=\"283\" r=\"4\"/></g>\n      </g>\n    </g>\n    <path class=\"mouth paper-line\" d=\"M304 318Q320 332 336 318\" stroke-width=\"6\"/>\n\n    <path class=\"ink-line\" d=\"M226 340Q206 392 176 356\" stroke-width=\"28\"/>\n    <g transform=\"translate(330 408) rotate(20)\">\n      <rect class=\"paper\" x=\"-226\" y=\"-9\" width=\"200\" height=\"18\"/>\n      <rect class=\"paper\" x=\"-272\" y=\"-15\" width=\"50\" height=\"30\" rx=\"6\"/>\n      <path class=\"ink-line\" d=\"M-262-15v-9M-248-15v-9M-234-15v-9M-262 15v9M-248 15v9M-234 15v9\" stroke-width=\"6\"/>\n      <path class=\"paper\" d=\"M-68 0C-68-34-44-50-20-46C0-43 8-52 28-60C70-74 112-44 112 0C112 44 70 74 28 60C8 52 0 43-20 46C-44 50-68 34-68 0Z\"/>\n      <circle class=\"shade\" cx=\"-8\" cy=\"0\" r=\"19\"/>\n      <rect class=\"ink\" x=\"62\" y=\"-19\" width=\"8\" height=\"38\" rx=\"3\"/>\n      <path class=\"shade-line\" d=\"M-200-9V9M-176-9V9M-152-9V9M-128-9V9M-104-9V9M-80-9V9\" stroke-width=\"3\"/>\n      <path class=\"shade-line\" d=\"M-222-4H62M-222 4H62\" stroke-width=\"1.5\"/>\n    </g>\n    <circle class=\"ink\" cx=\"176\" cy=\"356\" r=\"15\"/>\n    <path class=\"strumming-arm ink-line\" d=\"M432 340Q426 392 346 414\" stroke-width=\"28\"/>\n  </g>\n\n  <g class=\"music\">\n    <path class=\"paper-line\" d=\"M432 78V124M432 78L462 70V114\" stroke-width=\"7\"/>\n    <g class=\"paper\"><ellipse cx=\"423\" cy=\"125\" rx=\"13\" ry=\"10\"/><ellipse cx=\"453\" cy=\"115\" rx=\"13\" ry=\"10\"/></g>\n    <path class=\"ink-line\" d=\"M322 84V124\" stroke-width=\"7\"/>\n    <ellipse class=\"ink\" cx=\"313\" cy=\"125\" rx=\"13\" ry=\"10\"/>\n  </g>\n</svg>", N = ":host{--ink:var(--fret-ink,#17110f);--paper:var(--fret-paper,#fff);--shade:var(--fret-shade,#8f2012);--wall:var(--fret-wall,#c8321f);color:var(--paper);font-family:var(--fret-font,inherit);font-size:1rem;line-height:1.4;display:block;container-type:inline-size}:host([hidden]){display:none}.room{max-width:640px;margin-inline:auto}.stage{position:relative}.scene{width:100%;height:auto;display:block;overflow:visible}.open{background:var(--paper);min-height:40px;color:var(--ink);font:inherit;white-space:nowrap;cursor:pointer;border:0;border-radius:20px;padding:0 18px;font-weight:700;display:none;position:absolute;bottom:3%;left:50%;transform:translate(-50%)}.open:focus-visible{outline:3px solid var(--paper);outline-offset:3px}:host([collapsed]) .open{display:block}:host([collapsed]) .room>:not(.stage){display:none}.ink{fill:var(--ink)}.paper{fill:var(--paper)}.shade{fill:var(--shade)}.ink-line,.paper-line,.shade-line,.wall-line{fill:none;stroke-linecap:round}.ink-line{stroke:var(--ink)}.paper-line{stroke:var(--paper)}.shade-line{stroke:var(--shade);stroke-linecap:butt}.wall-line{stroke:var(--wall);stroke-linecap:butt}.pupils{transition:transform .12s ease-out}.eyes{transform-origin:320px 280px;animation:5s infinite blink}.fret,.strumming-arm,.music{transform-box:fill-box}.fret{transform-origin:50% 100%}.strumming-arm{transform-origin:100% 0}.music{opacity:0;transition:opacity .3s}[data-state=playing] .music{opacity:1;animation:1.2s ease-in-out infinite alternate float}[data-state=listening] .fret{transform:rotate(-2deg)}.fret{transition:transform .25s ease-out}@keyframes blink{0%,96%,to{transform:scaleY(1)}98%{transform:scaleY(.1)}}@keyframes float{to{transform:translateY(-10px)}}.says{text-align:center;text-wrap:balance;place-items:center;height:2.8em;margin:12px 0;font-size:1.25rem;font-weight:700;display:grid}.learned .says{background:var(--paper);color:var(--ink);border-radius:16px;animation:.45s ease-out pop}.learned .fret{animation:.45s ease-out 2 hop}.learned .music{opacity:1}@keyframes pop{0%{transform:scale(.8)}55%{transform:scale(1.06)}}@keyframes hop{40%{transform:translateY(-16px)}}.neck{background:var(--ink);touch-action:none;-webkit-user-select:none;user-select:none;border-radius:10px;grid-template-columns:1fr 1.6fr;display:grid;position:relative;overflow:hidden}.pad{height:32px;color:var(--paper);font:inherit;cursor:pointer;background:0 0;border:0;margin:0;padding:0;font-size:.8125rem;font-weight:700;position:relative}.pad:nth-child(odd){border-right:5px solid var(--paper)}.pad:before{content:\"\";inset:calc(50% - var(--gauge) / 2) 0 auto;height:var(--gauge);background:var(--paper);opacity:.55;position:absolute}.pad span{background:var(--ink);border-radius:12px;place-items:center;min-width:34px;height:24px;display:inline-grid;position:relative}.pad:nth-child(2n) span{background:var(--shade)}.pad:hover span{outline:2px solid var(--paper)}.pad:focus-visible{outline:none}.pad:focus-visible span{outline:3px solid var(--paper);outline-offset:1px}.pad.sounding span{background:var(--paper);color:var(--ink)}.pad.missed span{background:var(--ink);color:var(--paper);outline:2px dashed var(--paper)}.controls{flex-wrap:wrap;gap:8px;margin-top:12px;display:flex}.controls button{border:2px solid var(--paper);min-height:40px;color:inherit;font:inherit;cursor:pointer;background:0 0;border-radius:20px;padding:0 14px;font-size:.9375rem;font-weight:700}.controls button:hover,.controls button[aria-pressed=true]{background:var(--paper);color:var(--ink)}.controls button:focus-visible,summary:focus-visible{outline:3px solid var(--paper);outline-offset:3px}.mute{margin-left:auto}.his-tunes{display:contents}.his-tunes button{background:var(--paper);color:var(--ink);text-align:left;align-items:center;gap:8px;padding-left:6px;font-style:italic;display:inline-flex}.his-tunes button:before{content:\"♪\";content:\"♪\" / \"\";background:var(--shade);width:26px;color:var(--paper);text-align:center;border-radius:13px;flex:none;font-style:normal;line-height:26px}.his-tunes button:hover{outline:2px solid var(--paper);outline-offset:2px}.diary{margin:16px 0 0;font-style:italic}.head{background:var(--ink);border-radius:16px;margin-top:16px;font-size:.9375rem}.head summary{cursor:pointer;border-radius:16px;justify-content:space-between;align-items:center;gap:16px;min-height:56px;padding:10px 18px;font-size:1.0625rem;font-weight:700;list-style:none;display:flex}.head summary::-webkit-details-marker{display:none}.head summary small{opacity:.8;font-size:.875rem;font-weight:400;display:block}.head summary:after{content:\"\";border:solid var(--paper);border-width:0 3px 3px 0;flex:none;width:10px;height:10px;margin-top:-4px;transition:rotate .2s ease-out;rotate:45deg}.head[open] summary:after{margin-top:4px;rotate:225deg}.head summary:hover{outline:2px solid var(--paper)}.head p{max-width:60ch;margin:4px 0 12px}.head-body{gap:4px 24px;padding:4px 18px 18px;display:grid}.day ul{margin:0 0 1em;padding-left:1.2em}.usage{font-size:.8125rem}.moves{border-spacing:2px;table-layout:fixed;align-self:start;width:100%;max-width:300px;font-size:.6875rem}.moves th{text-align:center;padding:0;font-weight:400}.moves td{background:var(--shade);height:18px;padding:0}.moves td i{background:var(--paper);height:100%;display:block}@container (width>=520px){.head-body{grid-template-columns:1fr 300px}}@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}", P = 250, F = P / 2, I = 6 * P, L = 700, R = 2500, z = 350, B = 20, V = "123456", H = "qwerty", U = class extends HTMLElement {
	#e = new T();
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c = {
		notes: [],
		gaps: []
	};
	#l = 0;
	#u = [];
	#d = 0;
	#f;
	get memory() {
		if (!this.#t) return;
		let { learner: e, riffs: t } = this.#t;
		return {
			counts: e.strengths.map((e) => [...e]),
			riffs: structuredClone(t)
		};
	}
	connectedCallback() {
		if (this.shadowRoot) return;
		this.#t = new D(Q());
		let e = this.getAttribute("api");
		e && (this.#n = new g(e)), this.#s = this.attachShadow({ mode: "open" }), this.#s.innerHTML = W(), this.#p(), this.#P(), this.#n?.state().then((e) => {
			e && (this.#r = e, this.#P(), e.day && this.#I(e.day));
		});
	}
	disconnectedCallback() {
		this.#R(), this.#M("idle"), this.#e.close();
	}
	#p() {
		let e = this.#z(".neck");
		e.addEventListener("pointerdown", (e) => {
			e.button === 0 && (this.#f = void 0, this.#m(e));
		}), e.addEventListener("pointermove", (e) => {
			e.buttons & 1 && this.#m(e);
		}), e.addEventListener("click", (e) => {
			let t = Z(e.target);
			e.detail === 0 && t !== void 0 && this.#_(t);
		}), e.addEventListener("keydown", (e) => this.#g(e)), this.#s.addEventListener("keydown", (e) => this.#h(e)), this.#z(".open").addEventListener("click", () => {
			this.removeAttribute("collapsed"), this.#z(".pad[tabindex=\"0\"]").focus(), this.dispatchEvent(new Event("fret-open", { bubbles: !0 }));
		}), this.#z(".riffs").addEventListener("click", (e) => {
			let t = Number(e.target.dataset.riff), n = this.#t.riffs.find((e) => e.id === t);
			n && this.#y(n);
		}), this.#z(".replay").addEventListener("click", () => {
			this.#i && this.#T(this.#i);
		});
		let t = this.#z(".mute");
		t.addEventListener("click", () => {
			this.#e.muted = !this.#e.muted, t.setAttribute("aria-pressed", String(this.#e.muted));
		}), this.#z(".forget").addEventListener("click", () => {
			this.#R(), this.#t.forget(), this.#i = void 0, this.#o = void 0, this.#F(), this.#z(".replay").hidden = !0, this.#M("idle", "Who are you? Play me something."), this.#P(), this.#B(0).focus();
		});
	}
	#m(e) {
		let t = Z(this.#s.elementFromPoint(e.clientX, e.clientY));
		t !== void 0 && t !== this.#f && (this.#_(t, this.#f !== void 0), this.#f = t);
	}
	#h(e) {
		if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || this.hasAttribute("collapsed")) return;
		let t = e.key.toLowerCase();
		if (t.length !== 1) return;
		let n = V.indexOf(t), r = H.indexOf(t);
		n >= 0 ? this.#_(n * 2) : r >= 0 && this.#_(r * 2 + 1);
	}
	#g(e) {
		let t = Z(e.target);
		if (t === void 0) return;
		let r = {
			ArrowUp: 2,
			ArrowDown: -2,
			ArrowLeft: -(t % 2),
			ArrowRight: 1 - t % 2
		}[e.key];
		r !== void 0 && (e.preventDefault(), n[t + r] && (this.#B(t).tabIndex = -1, this.#B(t + r).tabIndex = 0, this.#B(t + r).focus()));
	}
	#_(e, t = !1) {
		this.#j !== "listening" && (this.#c = {
			notes: [],
			gaps: []
		});
		let { notes: n, gaps: r } = this.#c, i = n.at(-1), a = performance.now(), o = (t || a - this.#l < F) && i?.every((t) => c(t) !== c(e));
		if (!o && n.length === 16) return;
		this.#R(), this.#M("listening", "Listening…"), this.#D(e), o ? n[n.length - 1] = [...i, e].sort((e, t) => e - t) : (i && r.push(G(a - this.#l)), n.push([e]), this.#l = a);
		let s = n.length === 16;
		this.#L(s ? z : I, () => this.#v());
	}
	#v() {
		this.#c.notes.length < 3 ? this.#M("idle", "Give me at least three notes or strums.") : this.#C(this.#c, !0);
	}
	#y(e) {
		this.#R(), this.#M("playing", `Riff ${e.id}, as you played it.`), this.#x(e, () => this.#C(e));
	}
	#b(e) {
		this.#R(), this.#M("playing", `“${e.name}”. Claude wrote it.`), this.#x(e, () => this.#M("idle", "Your turn. Play me something."));
	}
	#x({ notes: e, gaps: t }, n) {
		let r = K(t);
		this.#S(r, e, (e) => this.#D(e)), this.#L(r.at(-1) + L, n);
	}
	#S(e, t, n) {
		t.forEach((t, r) => t.forEach((t, i) => this.#L(e[r] + i * B, () => n(t))));
	}
	#C(e, t = !1) {
		this.#R();
		let { known: n, total: r } = this.#N.familiarity(e.notes), i = this.#t.hear(e);
		this.dispatchEvent(new CustomEvent("fret-riff", {
			bubbles: !0,
			detail: structuredClone(i)
		})), this.#P(), this.#M("idle", q(i, n, r));
		let a = t ? this.#n?.sendRiff(e) : void 0;
		this.#L(L, () => this.#w(i, a));
	}
	#w(e, t) {
		this.#i = {
			riff: e.id,
			notes: this.#N.perform(e.notes),
			gaps: e.gaps
		}, this.#z(".replay").hidden = !1, this.#T(this.#i, Y(this.#i) ? void 0 : () => void this.#E(t));
	}
	#T(e, t) {
		let { notes: n, gaps: r } = e;
		this.#R(), this.#M("playing");
		let i = K(r);
		this.#S(i, n, ({ note: e, intended: t }) => this.#D(e, e !== t)), i.forEach((e) => this.#L(e, () => this.#O())), this.#L(i.at(-1) + L, () => {
			this.#M("idle", X(e)), this.#z(".room").classList.toggle("learned", !Y(e)), t?.();
		});
	}
	async #E(e) {
		let t = this.#d, n = await e;
		n && t === this.#d && this.#L(R, () => {
			this.#o = n, this.#F(), this.#b(n);
		});
	}
	#D(e, t = !1) {
		this.#e.play(e), this.#k(e);
		let n = this.#B(e);
		n.classList.toggle("missed", t), n.classList.toggle("sounding", !t), window.setTimeout(() => n.classList.remove("sounding", "missed"), 220), this.#A(n, [
			0,
			2,
			-2,
			1,
			-1,
			0
		].map((e) => ({ transform: `translateY(${e}px)` })), 260, "::before");
	}
	#O() {
		this.#A(this.#z(".strumming-arm"), [
			0,
			9,
			0
		].map((e) => ({ transform: `rotate(${e}deg)` })), 180);
	}
	#k(e) {
		let { string: t, fret: r } = n[e], i = r === 0 ? -3 : 9;
		this.#z(".pupils").style.transform = `translate(${i}px, ${6 - t}px)`;
	}
	#A(e, t, n, r) {
		matchMedia("(prefers-reduced-motion: reduce)").matches || e.animate(t, {
			duration: n,
			easing: "ease-out",
			pseudoElement: r
		});
	}
	get #j() {
		return this.#z(".room").dataset.state;
	}
	#M(e, t) {
		this.#z(".room").dataset.state = e, this.#z(".room").classList.remove("learned"), t && (this.#z(".says").textContent = t);
	}
	get #N() {
		let e = this.#t.learner;
		if (!this.#r) return e;
		let t = new i(this.#r.strengths);
		return e.strengths.forEach((e, n) => e.forEach((e, r) => {
			e && t.hear([[n], [r]], e);
		})), t;
	}
	#P() {
		let { riffs: e } = this.#t, t = this.#t.learner.strengths, r = this.#N;
		this.#z(".riffs").innerHTML = e.map((e) => `<button type="button" data-riff="${e.id}">Riff ${e.id}</button>`).join(" "), this.#z(".forget").hidden = e.length === 0;
		let i = r.strengths.flat().filter((e) => e > 0).length;
		this.#z(".known").textContent = `${i} of ${n.length ** 2}`, this.#s.querySelectorAll(".moves i").forEach((e, i) => {
			let a = Math.floor(i / n.length), o = i % n.length, s = r.strengths[a][o];
			e.style.opacity = s ? String(r.confidence(a, o) ** 3) : "0";
			let c = this.#r ? `, plus ${this.#r.strengths[a][o].toFixed(1)} from everyone` : "";
			e.parentElement.title = `${n[a].name} to ${n[o].name}: heard ${t[a][o]}× here${c}`;
		});
	}
	#F() {
		let e = [this.#a, this.#o].filter((e) => e !== void 0);
		this.#z(".his-tunes").replaceChildren(...e.map((e) => {
			let t = document.createElement("button");
			return t.type = "button", t.textContent = e.name, t.title = "A tune Claude wrote for him", t.addEventListener("click", () => this.#b(e)), t;
		}));
	}
	#I({ date: e, practised: t, written: n, failed: r, usage: i }) {
		n && (this.#a = n.riff, this.#F(), this.#z(".diary").textContent = n.diary, this.#z(".diary").hidden = !1, this.#z(".planned").hidden = !1), this.#z(".day-date").textContent = e, this.#z(".practised").replaceChildren(...t.map(({ notes: e, reason: t }) => {
			let n = document.createElement("li");
			return n.textContent = t ? `${J(e)}: ${t}` : J(e), n;
		})), this.#z(".no-practice").hidden = t.length > 0, this.#z(".turned-down").hidden = !r, i && (this.#z(".usage").textContent = `${i.model}: ${i.inputTokens} tokens in, ${i.outputTokens} out.`), this.#z(".day").hidden = !1;
	}
	#L(e, t) {
		this.#u.push(window.setTimeout(t, e));
	}
	#R() {
		this.#d++, this.#u.forEach((e) => window.clearTimeout(e)), this.#u = [];
	}
	#z(e) {
		return this.#s.querySelector(e);
	}
	#B(e) {
		return this.#z(`[data-note="${e}"]`);
	}
};
function W() {
	return `
<style>${N}</style>
<div class="room" data-state="idle">
  <div class="stage">
    ${M}
    <button type="button" class="open">Play with Fret</button>
  </div>
  <p class="says" aria-live="polite">Play me something. I'll try to copy you.</p>
  <div class="neck" role="group" aria-label="Guitar strings. Use the arrow keys to move and Enter to pluck.">${n.map((e, t) => ({
		...e,
		index: t
	})).sort((e, t) => t.string - e.string || e.fret - t.fret).map(({ index: e, name: t, string: n, fret: r }) => {
		let i = (r === 0 ? V : H)[n], a = 1 + (5 - n) * .5, o = r === 0 ? "open" : `fret ${r}`;
		return `<button type="button" class="pad" data-note="${e}" tabindex="${e === 0 ? 0 : -1}"
        aria-label="${t}, string ${6 - n}, ${o}" aria-keyshortcuts="${i}"
        style="--gauge: ${a}px"><span>${t}</span></button>`;
	}).join("")}</div>
  <div class="controls">
    <span class="riffs"></span>
    <span class="his-tunes"></span>
    <button type="button" class="replay" hidden>Replay</button>
    <button type="button" class="mute" aria-pressed="false">Mute</button>
    <button type="button" class="forget" hidden>Forget it all</button>
  </div>
  <p class="diary" hidden></p>
  <details class="head">
    <summary><span>Inside Fret's head<small>The table he plays from, and how he learns</small></span></summary>
    <div class="head-body">
      <div>
        <p>Fret counts how often he has heard each note follow another, and the more he has heard a move, the less often he gets it wrong. That part is counting, not an AI model.</p>
        <p>Moves he has heard: <strong class="known"></strong>. Rows are the note he's on, columns the note he's going to. Brighter means surer.</p>
        <div class="day" hidden>
          <p><strong>His last practice, <span class="day-date"></span></strong></p>
          <ul class="practised"></ul>
          <p class="no-practice">Nobody had played him anything lately, so he had nothing to practise.</p>
          <p class="planned" hidden>Claude chose these and wrote his diary line and tune. The code checked its choices, did the practice and worked out how good he is.</p>
          <p class="turned-down" hidden>Claude's plan never came or didn't pass the code's checks, so he practised what people have played most lately.</p>
          <p class="usage"></p>
        </div>
      </div>
      <table class="moves"><tr><th></th>${n.map(({ name: e }) => `<th scope="col">${e}</th>`).join("")}</tr>${n.map(({ name: e }) => `<tr><th scope="row">${e}</th>${"<td><i></i></td>".repeat(n.length)}</tr>`).join("")}</table>
    </div>
  </details>
</div>`;
}
function G(e) {
	return Math.min(6, Math.max(1, Math.round(e / P)));
}
function K(e) {
	let t = [0];
	for (let n of e) t.push(t.at(-1) + n * P);
	return t;
}
function q(e, t, n) {
	return e.heard > 1 ? `Riff ${e.id} again! My turn.` : t === n ? "New one, but I know all the moves." : t > 0 ? `New one. I know ${t} of the ${n} moves.` : "That's new to me. Here goes.";
}
function J(e) {
	return e.map((e) => e.map((e) => n[e].name).join("+")).join(" ");
}
function Y({ notes: e }) {
	return e.flat().filter(({ note: e, intended: t }) => e !== t).length;
}
function X(e) {
	let t = Y(e);
	if (!t) return `Got it! Riff ${e.riff}, every note right.`;
	let n = e.notes.flat().length;
	return `I got ${n - t} of ${n}. Show me again?`;
}
function Z(e) {
	let t = e?.closest("[data-note]")?.dataset.note;
	return t === void 0 ? void 0 : Number(t);
}
function Q() {
	try {
		return window.localStorage;
	} catch {}
}
customElements.get("fret-room") || customElements.define("fret-room", U);
export { U as FretRoom };
