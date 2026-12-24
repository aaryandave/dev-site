import { along, hue, length, type Point, stroke } from "./ink.ts";
import { clamp, mix } from "./math.ts";

// The toggle is a short piece of the line. Coiled, it stands for one story at a time. Undone, it is three lines of text.
// It lets go the way thread does: the loose outer end first, then the release travels in to the center.
// Curling up is quicker, and pulls a little too tight before it relaxes.

const N = 96;
const PIECES = 16;
const OPEN_MS = 1150;
const CLOSE_MS = 540;

/** The same thread, as evenly spaced points */
function even(p: Point[]): Point[] {
	const gap = length(p) / N;
	const out: Point[] = [p[0]];
	let run = 0;
	for (let i = 1; i < p.length; i++) {
		const d = length([p[i - 1], p[i]]);
		while (d && out.length < N && run + d >= out.length * gap - 1e-9) {
			const t = (out.length * gap - run) / d;
			out.push([mix(p[i - 1][0], p[i][0], t), mix(p[i - 1][1], p[i][1], t)]);
		}
		run += d;
	}
	out.push(p[p.length - 1]);
	return out;
}

/** Described by its turns, so it can bend from one form into another without stretching */
function thread(points: Point[]) {
	const p = even(points);
	const turns: number[] = [];
	for (let i = 1; i < p.length; i++) {
		let a = Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]);
		if (turns.length) {
			const last = turns[turns.length - 1];
			while (a - last > Math.PI) a -= 2 * Math.PI;
			while (a - last < -Math.PI) a += 2 * Math.PI;
		}
		turns.push(a);
	}
	const mean = (k: 0 | 1) => p.reduce((s, q) => s + q[k], 0) / p.length;
	return { turns, step: length(p) / N, center: [mean(0), mean(1)] };
}

function coiled(): Point[] {
	return Array.from({ length: 301 }, (_, i) => {
		const a = (Math.PI * 3.2 * i) / 300 - 1.2;
		const r = 2.6 + (8.6 * i) / 300;
		return [15 + r * Math.cos(a), 15 + r * Math.sin(a)];
	});
}

function text(): Point[] {
	const p: Point[] = [];
	for (let x = 4; x <= 22; x += 0.25) p.push([x, 7]);
	for (let a = -Math.PI / 2; a <= Math.PI / 2; a += 0.06)
		p.push([22 + 4 * Math.cos(a), 11 + 4 * Math.sin(a)]);
	for (let x = 22; x >= 8; x -= 0.25) p.push([x, 15]);
	for (let a = 0; a <= Math.PI; a += 0.06)
		p.push([8 - 4 * Math.sin(a), 19 - 4 * Math.cos(a)]);
	for (let x = 8; x <= 19; x += 0.25) p.push([x, 23]);
	return p;
}

const soft = (x: number) => {
	const t = clamp(x);
	return t * t * (3 - 2 * t);
};

const COIL = thread(coiled());
const TEXT = thread(text());

function bend(u: number, tight: number): Point[] {
	const all = soft(u);
	const step = mix(COIL.step, TEXT.step, all);
	let a = mix(COIL.turns[0], TEXT.turns[0], all);
	let x = 0;
	let y = 0;
	const p: Point[] = [[0, 0]];
	for (let i = 0; i < N; i++) {
		if (i) {
			const inner = 1 - i / N;
			a +=
				(COIL.turns[i] - COIL.turns[i - 1]) *
					(1 + tight) *
					(1 - soft((u - inner * 0.42) / 0.5)) +
				(TEXT.turns[i] - TEXT.turns[i - 1]) *
					soft((u - 0.26 - inner * 0.14) / 0.6);
		}
		x += step * Math.cos(a);
		y += step * Math.sin(a);
		p.push([x, y]);
	}
	const xs = p.map((q) => q[0]);
	const ys = p.map((q) => q[1]);
	const mean = (v: number[]) => v.reduce((s, n) => s + n, 0) / v.length;
	const widest = Math.max(
		Math.max(...xs) - Math.min(...xs),
		Math.max(...ys) - Math.min(...ys),
	);
	// Halfway undone it is long, so it shrinks a little to stay near its place
	const fit = (w: number) => 1 / (1 + (w / 38) ** 8) ** (1 / 8);
	const scale = Math.min(1, fit(widest) / fit(24));
	const cx = mix(COIL.center[0], TEXT.center[0], all);
	const cy = mix(COIL.center[1], TEXT.center[1], all);
	const mx = mean(xs);
	const my = mean(ys);
	return p.map(([px, py]) => [cx + (px - mx) * scale, cy + (py - my) * scale]);
}

const unfurl = (t: number) => 1 - (1 - t ** 0.85) ** 1.4;
const curl = (t: number) => 1 - (1 - t ** 1.25) ** 2.1;
const pull = (t: number) =>
	0.24 * Math.sin(Math.PI * clamp((t - 0.3) / 0.7) ** 0.7) ** 2;

export function createCoil(svg: SVGSVGElement, open: boolean) {
	const paths = Array.from({ length: PIECES }, (_, i) => {
		const e = stroke(2.3);
		e.style.stroke = hue(1 - i / (PIECES - 1));
		return e;
	});
	svg.replaceChildren(...paths);
	let state = open ? 1 : 0;
	let tight = 0;
	let peek = 0;
	let peekTo = 0;
	let turning = 0;
	let peeking = 0;

	function draw() {
		const p = bend(mix(state, state > 0.5 ? 0.9 : 0.16, peek), tight);
		const n = N / PIECES;
		paths.forEach((e, i) => {
			e.setAttribute("d", along(p.slice(i * n, i * n + n + 1)));
		});
	}

	function lean(to: number) {
		peekTo = to;
		if (peeking) return;
		peeking = requestAnimationFrame(function go() {
			peek += (peekTo - peek) * 0.16;
			if (Math.abs(peekTo - peek) < 0.004) peek = peekTo;
			draw();
			peeking = peek === peekTo ? 0 : requestAnimationFrame(go);
		});
	}

	draw();
	return {
		/** Pointing at it loosens it a little */
		lean,
		turn(to: boolean) {
			lean(0);
			cancelAnimationFrame(turning);
			const from = state;
			const began = performance.now();
			turning = requestAnimationFrame(function go(now) {
				const t = clamp((now - began) / (to ? OPEN_MS : CLOSE_MS));
				state = mix(from, to ? 1 : 0, to ? unfurl(t) : curl(t));
				tight = to ? 0 : pull(t) * clamp(from * 2);
				draw();
				if (t < 1) turning = requestAnimationFrame(go);
			});
		},
		stop() {
			cancelAnimationFrame(turning);
			cancelAnimationFrame(peeking);
		},
	};
}
