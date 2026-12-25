import {
	along,
	hue,
	length,
	NS,
	type Point,
	round,
	sample,
	stroke,
} from "./ink.ts";
import { clamp, mix } from "./math.ts";
import { FLOURISH, HELLO, SHAPES } from "./shapes.ts";

export type Scene = {
	/** Top and height of each title on the page, and how open its story is */
	tops: number[];
	titles: number[];
	open: number[];
	/** How many objects are drawn, as in 2.5 */
	drawn: number;
	/** 0 to 1: how far down the margin the line has come before the first story */
	lead: number;
};

type Stop = {
	joint: SVGPathElement;
	group: SVGGElement;
	outline: SVGPathElement;
	details: SVGPathElement[];
	points: Point[];
	length: number;
};

const WRITE_MS = 1700;
const CATCH_UP_MS = 500;

/** Goes in at the top of the outline, all the way round, then on to where the line leaves */
function walk(name: string): Point[] {
	const { o, t, b } = SHAPES[name];
	const ring = sample(o, 0.7);
	ring.pop();
	const n = ring.length;
	const nearest = ([x, y]: Point) => {
		let best = 0;
		let least = Number.POSITIVE_INFINITY;
		ring.forEach((p, i) => {
			const d = Math.hypot(p[0] - x, p[1] - y);
			if (d < least) {
				least = d;
				best = i;
			}
		});
		return best;
	};
	const from = nearest(t);
	const path = Array.from({ length: n + 1 }, (_, j) => ring[(from + j) % n]);
	if (b) {
		const ahead = (nearest(b) - from + n) % n;
		const way = ahead <= n - ahead ? 1 : -1;
		for (let j = 1; j <= Math.min(ahead, n - ahead); j++)
			path.push(ring[(from + way * j + n) % n]);
	}
	return path;
}

/** Shows the first part of a path, from 0 to 1 */
function show(path: SVGPathElement, u: number) {
	const dash = u <= 0 ? "" : u >= 1 ? "none" : `${u.toFixed(4)} 2`;
	if (path.dataset.dash === dash) return;
	path.dataset.dash = dash;
	path.style.visibility = dash ? "" : "hidden";
	if (dash) path.setAttribute("stroke-dasharray", dash);
}

/** One pen: the pieces share one distance, and a piece starts only when the one before it is finished */
function pen(distance: number, pieces: number[]): number[] {
	let left = distance;
	return pieces.map((size) => {
		const u = clamp(left / size);
		left = Math.max(0, left - size);
		return u;
	});
}

export function createLine(
	svg: SVGSVGElement,
	hello: HTMLElement,
	names: string[],
) {
	const walks = names.map(walk);
	let ink: { end: number; path: SVGPathElement }[] = [];
	let shown = 0;
	let word = 0;
	let total = 0;
	let start: Point = [0, 0];
	let x = 0;
	let compact = false;
	let built = "";
	let thin = 2;
	let stops: Stop[] = [];
	let scene: Scene | null = null;
	let written = 1;
	let caught = 1;
	let frame = 0;

	function layout(small: boolean) {
		// Drawing it again takes about 200 ms, which freezes anything moving, so only when it has changed place or size
		const key = [small, hello.offsetLeft, hello.offsetTop].join();
		if (key === built) return;
		built = key;
		compact = small;
		thin = small ? 2 : 2.6;
		x = small ? 28 : 86;
		const fat = small ? 6.5 : 8.5;
		const size = small ? 0.8 : 0.94;
		const place = (p: Point): Point => [
			hello.offsetLeft + 4 + p[0] * size,
			hello.offsetTop - 8 + p[1] * size,
		];
		const letters = sample(HELLO, 2.2).map(place);
		const tail = sample(FLOURISH, 3).map(place);
		const [ex, ey] = tail[tail.length - 1];
		const turn = sample(
			`M${ex} ${ey} C${ex - (small ? 14 : 62)} ${ey + 2} ${x} ${ey + 2} ${x} ${ey + 90}`,
			3,
		);
		const all = [...letters, ...tail.slice(1), ...turn.slice(1)];
		word = length(letters);
		total = length(all);
		start = all[all.length - 1];

		svg.replaceChildren();
		ink = [];
		shown = 0;
		let run = 0;
		for (let i = 1; i < all.length; i++) {
			const after = clamp(1 - ((run - word) / (total - word)) * 1.25);
			const width = run < word ? fat : thin + (fat - thin) * after ** 1.5;
			const path = stroke(round(width));
			path.setAttribute("d", along([all[i - 1], all[i]]));
			path.style.stroke = hue(1 - Math.min(1, run / word));
			path.style.visibility = "hidden";
			run += length([all[i - 1], all[i]]);
			ink.push({ end: run, path });
			svg.append(path);
		}
		const last = names.length - 1;
		stops = walks.map((points, i) => {
			const color = hue(i / last);
			const piece = (d?: string) => {
				const e = stroke();
				e.setAttribute("pathLength", "1");
				if (d) e.setAttribute("d", d);
				e.style.stroke = color;
				show(e, 0);
				e.style.visibility = "hidden";
				return e;
			};
			const joint = piece();
			joint.style.stroke = hue(Math.max(0, i - 0.5) / last);
			joint.setAttribute("stroke-width", String(thin));
			const group = document.createElementNS(NS, "g");
			const outline = piece(along(points));
			const details = SHAPES[names[i]].d.map(piece);
			group.append(outline, ...details);
			svg.append(joint, group);
			return { joint, group, outline, details, points, length: length(points) };
		});
		if (scene) paint(scene);
	}

	function write(to: number) {
		while (shown < ink.length && ink[shown].end <= to + 0.5)
			ink[shown++].path.style.visibility = "";
		while (shown > 0 && ink[shown - 1].end > to + 0.5)
			ink[--shown].path.style.visibility = "hidden";
	}

	function paint(next: Scene) {
		scene = next;
		const big = compact ? 0.5 : 1;
		const little = compact ? 0.27 : 0.33;
		let from = start;
		stops.forEach((s, i) => {
			const w = next.open[i];
			const k = mix(little, big, w);
			const middle = next.tops[i] + mix(next.titles[i] / 2, 7 + 40 * big, w);
			const ox = x - 50 * k;
			const oy = middle - 40 * k;
			const on = (p: Point): Point => [ox + p[0] * k, oy + p[1] * k];
			const to = on(s.points[0]);
			const pieces = [
				i ? 0.001 : total - word,
				Math.max(1, Math.hypot(to[0] - from[0], to[1] - from[1])),
				s.length * k,
				s.length * k * 0.35,
			];
			const whole = pieces.reduce((a, b) => a + b);
			const part = clamp(next.drawn - i);
			// Before the first story opens, scrolling brings the line as far as the first object
			const approach = i
				? 0
				: clamp(next.lead / 0.8) * (pieces[0] + pieces[1] * 0.92);
			const distance =
				mix(approach, whole, part) * clamp(caught * (stops.length + 1) - i);
			const u = pen(distance, pieces);
			if (!i) write(written < 1 ? word * written : word + u[0] * pieces[0]);
			show(s.joint, u[1]);
			show(s.outline, u[2]);
			for (const d of s.details) show(d, u[3]);
			if (u[1] > 0) {
				const bend = Math.max(2, (to[1] - from[1]) * 0.5);
				s.joint.setAttribute(
					"d",
					`M${from.map(round)} C${[from[0], from[1] + bend, to[0], to[1] - bend, ...to].map(round)}`,
				);
			}
			if (u[2] > 0) {
				s.group.setAttribute(
					"transform",
					`translate(${round(ox)} ${round(oy)}) scale(${k.toFixed(4)})`,
				);
				s.group.setAttribute(
					"stroke-width",
					String(round(mix(thin * 0.72, thin, w) / k)),
				);
				const detail = String(round(clamp(w * 1.6 - 0.3)));
				for (const d of s.details) d.style.opacity = detail;
			}
			from = on(s.points[s.points.length - 1]);
		});
	}

	function play(ms: number, each: (t: number) => void, end?: () => void) {
		const began = performance.now();
		frame = requestAnimationFrame(function go(now) {
			const t = clamp((now - began) / ms);
			each(t);
			if (scene) paint(scene);
			if (t < 1) frame = requestAnimationFrame(go);
			else end?.();
		});
	}

	return {
		layout,
		paint,
		/** Writes hello. If the visitor scrolls meanwhile, the line waits for it, then catches up. */
		hello() {
			written = caught = 0;
			play(
				WRITE_MS,
				(t) => {
					written = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
				},
				() =>
					play(CATCH_UP_MS, (t) => {
						caught = t;
					}),
			);
		},
		/** Skips to the end of the writing */
		finish() {
			cancelAnimationFrame(frame);
			written = caught = 1;
			if (scene) paint(scene);
		},
		stop() {
			cancelAnimationFrame(frame);
			svg.replaceChildren();
		},
	};
}
