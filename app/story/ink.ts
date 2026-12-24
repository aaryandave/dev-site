export type Point = [number, number];

export const NS = "http://www.w3.org/2000/svg";
export const round = (n: number) => Math.round(n * 100) / 100;

export function stroke(width?: number): SVGPathElement {
	const e = document.createElementNS(NS, "path");
	e.setAttribute("fill", "none");
	e.setAttribute("stroke-linecap", "round");
	e.setAttribute("stroke-linejoin", "round");
	if (width) e.setAttribute("stroke-width", String(width));
	return e;
}

/** A color along the six, from 0 to 1. The colors are CSS variables, so they follow the theme. */
export function hue(u: number): string {
	const x = Math.max(0, Math.min(5, u * 5));
	const i = Math.min(4, Math.floor(x));
	return `color-mix(in oklab, var(--c${i + 2}) ${Math.round((x - i) * 100)}%, var(--c${i + 1}))`;
}

export const along = (p: Point[]) =>
	`M${p.map(([x, y]) => `${round(x)} ${round(y)}`).join(" L")}`;

export function length(p: Point[]): number {
	let sum = 0;
	for (let i = 1; i < p.length; i++)
		sum += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
	return sum;
}

const scratch = () => document.createElementNS(NS, "path");

export function sample(d: string, every: number): Point[] {
	const path = scratch();
	path.setAttribute("d", d);
	const total = path.getTotalLength();
	const n = Math.ceil(total / every);
	return Array.from({ length: n + 1 }, (_, i) => {
		const p = path.getPointAtLength((total * i) / n);
		return [p.x, p.y];
	});
}
