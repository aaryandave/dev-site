// Where things go, as plain numbers. Nothing in here touches the page.

export const clamp = (x: number, lo = 0, hi = 1) =>
	Math.max(lo, Math.min(hi, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export type Measured = {
	/** Height of the title, and of the text under it, for each story */
	titles: number[];
	bodies: number[];
	/** Top of the list on the page */
	listTop: number;
	/** Window height with the phone's address bar showing. It never changes while scrolling. */
	view: number;
};

export type Geometry = Measured & {
	/** Scroll distance before the list is pinned */
	pin: number;
	/** Scroll distance to the first story */
	lead: number;
	/** The reading spot of the first story, and how far it moves down with each one */
	spot: number;
	drift: number;
	/** Scroll distance from the first story to each one. The list moves exactly as far as the visitor scrolls. */
	stops: number[];
	/** Whether every story fits between its reading spot and the bottom of the window */
	fits: boolean;
};

export function geometry(m: Measured): Geometry {
	const n = m.titles.length;
	const spot = Math.max(68, m.view * 0.3);
	const pin = Math.max(0, m.listTop - spot);
	const drift = Math.min(m.view * 0.25, m.titles[0] * 0.8 * (n - 1)) / (n - 1);
	const stops = [0];
	for (let i = 1; i < n; i++)
		stops.push(stops[i - 1] + m.titles[i - 1] + m.bodies[i - 1] - drift);
	const fits = m.titles.every(
		(t, i) => spot + drift * i + t + m.bodies[i] <= m.view,
	);
	return { ...m, pin, lead: Math.max(pin, 200), spot, drift, stops, fits };
}

/** The visitor's place: -1 is the top of the page, 0 the first story, 1.5 halfway from the second to the third. */
export function placeAt(g: Geometry, scroll: number): number {
	const x = scroll - g.lead;
	if (x <= 0) return clamp(scroll / g.lead) - 1;
	const last = g.stops.length - 1;
	let i = 0;
	while (i < last - 1 && x > g.stops[i + 1]) i++;
	return i + clamp((x - g.stops[i]) / (g.stops[i + 1] - g.stops[i]));
}

export function scrollAt(g: Geometry, place: number): number {
	if (place <= 0) return (place + 1) * g.lead;
	const i = Math.min(Math.floor(place), g.stops.length - 2);
	return g.lead + mix(g.stops[i], g.stops[i + 1], place - i);
}

/** Where each title sits on the page when every story is open */
export function naturalTops(g: Geometry): number[] {
	const tops = [g.listTop];
	for (let i = 1; i < g.titles.length; i++)
		tops.push(tops[i - 1] + g.titles[i - 1] + g.bodies[i - 1]);
	return tops;
}

// With every story open, a place is how far through a story the reader is: 4.7 is still the fifth story.
const marks = (g: Geometry) => {
	const at = naturalTops(g).map((y, i) =>
		Math.max(i + 1, y - g.spot - g.drift * i),
	);
	const last = at.length - 1;
	return [0, ...at, at[last] + g.titles[last] + g.bodies[last]];
};

export function openPlaceAt(g: Geometry, scroll: number): number {
	const at = marks(g);
	let i = 0;
	while (i < at.length - 2 && scroll >= at[i + 1]) i++;
	return i - 1 + clamp((scroll - at[i]) / (at[i + 1] - at[i]), 0, 0.999);
}

export function openScrollAt(g: Geometry, place: number): number {
	const at = marks(g);
	const i = clamp(Math.floor(place + 1), 0, at.length - 2);
	return mix(at[i], at[i + 1], clamp(place + 1 - i));
}

/** The story being read. Browsers round the scroll, so a hair before a story counts as being on it. */
export const readingAt = (place: number) => Math.floor(place + 0.03);

/** With every story open, how many objects the line has drawn */
export function drawnAt(g: Geometry, scroll: number): number {
	const head = scroll + g.view * 0.72;
	return (
		naturalTops(g).reduce(
			(sum, y, i) =>
				sum + clamp((head - y - 10) / (g.titles[i] + g.bodies[i] * 0.6)),
			0,
		) * clamp(scroll / 160)
	);
}

/** Which story a place stands for. The first one opens on the way to the list, before it is pinned. */
export const storyAt = (place: number) =>
	place < 0 ? -1 + clamp((place + 0.75) / 0.55) : place;

/** How open story i is when the reader is at story f */
export const openness = (f: number, i: number) => clamp(1 - Math.abs(f - i));

/** How far the page has moved up at story f, beyond being pinned */
export function rise(g: Geometry, f: number): number {
	let up = 0;
	for (let j = 0; j < g.titles.length - 1; j++)
		up += (g.titles[j] - g.drift) * clamp(f - j);
	return up;
}

/** A spring with no bounce, which keeps its speed when the target moves */
export function spring(
	x: number,
	v: number,
	to: number,
	stiffness: number,
	dt: number,
): [number, number] {
	const d = x - to;
	const t = (v + stiffness * d) * dt;
	const e = Math.exp(-stiffness * dt);
	return [to + (d + t) * e, (v - stiffness * t) * e];
}

/** Everything that changes from frame to frame */
export type Motion = {
	/** The story on screen, and how fast it is changing */
	f: number;
	v: number;
	/** The gap between the scroll and the story we came to rest on. Scrolling uses it up a little at a time, so the
	 * list starts moving with the first pixel, in the right direction, and never jumps. */
	held: number;
	raw: number;
	dir: number;
	speed: number;
	scroll: number;
	resting: boolean;
};

export const still = (f: number, raw: number, scroll: number): Motion => ({
	f,
	v: 0,
	held: f - raw,
	raw,
	dir: 0,
	speed: 0,
	scroll,
	resting: true,
});

/** The furthest a story may rest from where the scroll is. Over 0.5, so there is always one in reach. */
const REACH = 0.62;

/** One frame: follow the scroll, and settle on the nearest story as it runs out */
export function step(
	m: Motion,
	g: Geometry,
	scroll: number,
	dt: number,
): Motion {
	const last = g.titles.length - 1;
	const raw = storyAt(placeAt(g, scroll));
	const moved = raw - m.raw;
	const dir = moved ? Math.sign(moved) : m.dir;
	let speed =
		m.speed +
		(Math.abs(scroll - m.scroll) / dt - m.speed) * Math.min(1, dt * 14);
	let held = m.held * Math.exp(-1.5 * Math.abs(moved));
	// Settling never holds a story the reader has clearly scrolled past. Without this limit, many small scrolls with
	// pauses between them each settle back a little, and the last story can never be reached.
	const near = clamp(
		Math.round(raw + held + 0.12 * dir),
		Math.ceil(raw - REACH),
		Math.floor(raw + REACH),
	);
	const goal = scroll <= 0 ? -1 : clamp(near, -1, last);
	const pull = clamp(1 - speed / 160);
	held += (goal - raw - held) * (1 - Math.exp(-9 * pull * pull * dt));
	const to = clamp(raw + held, -1, last);
	let [f, v] = spring(m.f, m.v, to, 45, dt);
	const resting =
		speed < 4 &&
		Math.abs(goal - to) < 0.0008 &&
		Math.abs(goal - f) < 0.0008 &&
		Math.abs(v) < 0.004;
	if (resting) {
		f = goal;
		held = goal - raw;
		v = speed = 0;
	}
	return { f, v, held, raw, dir, speed, scroll, resting };
}
