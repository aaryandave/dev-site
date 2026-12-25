import { createLine } from "./line.ts";
import {
	clamp,
	drawnAt,
	type Geometry,
	geometry,
	type Motion,
	mix,
	naturalTops,
	openness,
	openPlaceAt,
	openScrollAt,
	placeAt,
	readingAt,
	rise,
	scrollAt,
	spring,
	step,
	still,
	storyAt,
} from "./math.ts";

export type Mode = "one" | "all";

/** Where a visitor was when they left */
type Reading = { wanted: Mode; mode: Mode | null; place: number; f: number };

const UNFOLD_MS = 620;
const FOLD_MS = 480;

/** Takes over a page the server already sent. Returns a way to switch modes, and a way to let go. */
export function roll(onMode: (mode: Mode, canSwitch: boolean) => void) {
	const root = document.documentElement;
	const find = (q: string) => document.querySelector(q) as HTMLElement;
	const every = (q: string) => [...document.querySelectorAll<HTMLElement>(q)];
	const track = find("[data-track]");
	const page = find("[data-page]");
	const list = find("[data-list]");
	const items = every("[data-story]");
	const heads = items.map((li) => li.querySelector("h3") as HTMLElement);
	const links = items.map((li) => li.querySelector("h3 a") as HTMLElement);
	const names = items.map((li) => li.querySelector("h3 b") as HTMLElement);
	const bodies = every("[data-body]");
	const inners = bodies.map((b) => b.firstElementChild as HTMLElement);
	const calm = matchMedia("(prefers-reduced-motion: reduce)");
	const canFind = "onbeforematch" in document.body;
	const line = createLine(
		document.querySelector("[data-line]") as SVGSVGElement,
		find("[data-hello]"),
		items.map((li) => li.dataset.shape ?? ""),
	);
	const off = new AbortController();
	const on = { signal: off.signal };

	// Two hidden rulers: the window with the phone's address bar showing, and without it. Neither changes as the bar moves.
	const [small, large] = ["svh", "lvh"].map((unit) => {
		const e = document.createElement("div");
		e.style.cssText = `position:fixed;top:0;width:0;height:100${unit};visibility:hidden`;
		document.body.append(e);
		return e;
	});

	let mode: Mode | null = null;
	let wanted: Mode = "one";
	let g: Geometry;
	let m: Motion = still(-1, -1, 0);
	let place = -1;
	let width = 0;
	let frame = 0;
	let then = 0;
	let drawn: { up: string; items: string[][] };
	let size = "";
	let tall = 0;
	// How far the line is: down to the first story, and through the objects when every story is open
	let lead = 0;
	let leadV = 0;
	let objects = 0;
	let objectsV = 0;
	let jump = 0;
	let hold: AbortController | null = null;
	/** Between the two modes. un: 0 is one story, 1 is all of them. still: the story that stays put. gap: how far it has to travel. */
	let fold: { un: number; still: number; gap: number; to: 0 | 1 } | null = null;

	const scrollNow = () => Math.max(0, scrollY);
	const set = (i: number, k: number, v: string, write: () => void) => {
		if (drawn.items[i][k] === v) return;
		drawn.items[i][k] = v;
		write();
	};

	function measure(): Geometry {
		for (const b of bodies) b.removeAttribute("hidden");
		return geometry({
			titles: heads.map((h) => h.offsetHeight),
			bodies: inners.map((b) => b.offsetHeight),
			listTop: list.offsetTop,
			view: small.offsetHeight,
		});
	}

	function paint() {
		const un = mode === "all" ? 1 : (fold?.un ?? 0);
		const { f } = m;
		const open = items.map((_, i) =>
			Math.max(
				mode === "all" ? 1 : openness(f, i),
				fold ? clamp(un * 1.6 - Math.abs(i - fold.still) * 0.06) : 0,
			),
		);
		if (mode === "one") arrange(f, un, open);
		const tops: number[] = [];
		let y = g.listTop;
		items.forEach((_, i) => {
			tops.push(y);
			y += g.titles[i] + g.bodies[i] * open[i];
		});
		line.paint({
			tops,
			titles: g.titles,
			open,
			drawn: mix(f + 1, objects, un),
			lead,
		});
	}

	/** Titles slide, and each story is uncovered in place. Nothing changes size. */
	function arrange(f: number, un: number, open: number[]) {
		let rose = rise(g, f);
		if (fold) {
			for (let j = 0; j < fold.still; j++) rose += g.bodies[j] * open[j];
			rose -= fold.gap * un;
		}
		const up = `translateY(${(-rose).toFixed(2)}px)`;
		if (up !== drawn.up) {
			drawn.up = up;
			page.style.transform = up;
		}
		let y = 0;
		items.forEach((li, i) => {
			const w = open[i];
			const hidden = g.bodies[i] * (1 - w);
			const body = bodies[i].style;
			const at = `translateY(${y.toFixed(2)}px)`;
			set(i, 0, at, () => {
				li.style.transform = at;
			});
			set(i, 1, w.toFixed(3), () => {
				body.clipPath = w < 1 ? `inset(0 0 ${hidden.toFixed(2)}px 0)` : "";
				inners[i].style.opacity = w.toFixed(3);
				// A story leaving upward slides under its own title, so its words move the way the page does
				inners[i].style.transform =
					f > i && w < 1 ? `translateY(${(-hidden).toFixed(2)}px)` : "";
			});
			set(i, 2, w > 0 ? "open" : "closed", () => {
				links[i].setAttribute("aria-expanded", String(w > 0));
				if (canFind) {
					if (w > 0) bodies[i].removeAttribute("hidden");
					else bodies[i].setAttribute("hidden", "until-found");
				} else body.visibility = w > 0 ? "" : "hidden";
			});
			const ink = mix(1, mix(0.67, 1, w), clamp(f + 1) * (1 - un)).toFixed(3);
			set(i, 3, ink, () => {
				names[i].style.opacity = ink;
			});
			y += g.bodies[i] * w;
		});
	}

	function clear() {
		page.style.cssText = track.style.cssText = "";
		items.forEach((li, i) => {
			li.style.cssText = names[i].style.cssText = "";
			bodies[i].style.cssText = inners[i].style.cssText = "";
			bodies[i].removeAttribute("hidden");
			links[i].removeAttribute("aria-expanded");
		});
	}

	const measured = () =>
		[
			list.clientWidth,
			small.offsetHeight,
			large.offsetHeight,
			...heads.map((h) => h.offsetHeight),
		].join();

	const objectsAt = (scroll: number) =>
		scroll >= tall - innerHeight - 2 ? items.length : drawnAt(g, scroll);

	/** Measures again and puts the reader back where they were, or at a given scroll */
	function layout(to?: number) {
		const before = mode;
		width = root.clientWidth;
		clear();
		g = measure();
		size = measured();
		const can = !calm.matches && g.fits;
		mode = wanted === "one" && can ? "one" : "all";
		// Turning a phone sideways can leave too little room for one story at a time. It is still the same story.
		if (before === "one" && mode === "all" && m.f >= 0) place = Math.round(m.f);
		if (before === "all" && mode === "one" && place >= 0)
			place = readingAt(place);
		if (before !== mode && mode === "one") {
			const at = Math.round(storyAt(place));
			m = still(at, at, 0);
		}
		root.dataset.mode = mode;
		root.dataset.ready = "";
		onMode(mode, can);
		if (mode === "one") {
			page.style.top = `${-g.pin}px`;
			page.style.height = `${g.view + g.pin}px`;
			track.style.height = `${g.lead + g.stops[items.length - 1] + 60 + large.offsetHeight}px`;
			drawn = { up: "", items: items.map(() => []) };
		}
		tall = root.scrollHeight;
		const s =
			to ?? (mode === "one" ? scrollAt(g, place) : openScrollAt(g, place));
		if (Math.abs(s - scrollY) > 1) scrollTo({ top: s, behavior: "instant" });
		const scroll = scrollNow();
		if (mode === "one") {
			place = placeAt(g, scroll);
			const raw = storyAt(place);
			m = { ...m, raw, held: m.f - raw, scroll, resting: false };
		} else {
			place = openPlaceAt(g, scroll);
			objects = objectsAt(scroll);
			objectsV = 0;
		}
		lead = clamp(scroll / g.lead);
		leadV = 0;
		line.layout(matchMedia("(max-width: 760px)").matches);
		paint();
		kick();
	}

	function kick() {
		if (!frame && !fold) frame = requestAnimationFrame(tick);
	}

	// The page is short until this script runs, so on a reload or Back the browser cannot put the reader back by itself.
	// The place is kept with the history entry, so each visit has its own. Next.js keeps its state there too.
	// Saved whenever the page comes to rest: Chromium drops what is saved while the page is closing.
	function remember() {
		const reading: Reading = { wanted, mode, place, f: m.f };
		try {
			history.replaceState({ ...history.state, reading }, "");
		} catch {
			// Safari limits how often this may be called. Losing the place is fine.
		}
	}

	function tick(now: number) {
		frame = 0;
		if (fold) return;
		// The window just changed width, so this scroll position belongs to the old layout
		if (root.clientWidth !== width) return layout();
		const dt = clamp((now - then) / 1000, 0.004, 0.034);
		then = now;
		const scroll = scrollNow();
		const leadTo = clamp(scroll / g.lead);
		[lead, leadV] = spring(lead, leadV, leadTo, 30, dt);
		let resting = Math.abs(leadTo - lead) < 0.0008 && Math.abs(leadV) < 0.004;
		if (mode === "one") {
			place = placeAt(g, scroll);
			m = step(m, g, scroll, dt);
			resting &&= m.resting;
		} else {
			place = openPlaceAt(g, scroll);
			const to = objectsAt(scroll);
			[objects, objectsV] = spring(objects, objectsV, to, 16, dt);
			resting &&= Math.abs(to - objects) < 0.001;
			if (resting || calm.matches) {
				objects = to;
				objectsV = 0;
			}
		}
		if (resting || calm.matches) {
			lead = leadTo;
			leadV = 0;
		}
		paint();
		if (!resting && !(calm.matches && mode === "all")) kick();
		else remember();
	}

	function go(i: number, behavior: ScrollBehavior) {
		land();
		cancelAnimationFrame(jump);
		const top =
			mode === "one" ? g.lead + g.stops[i] + 1 : openScrollAt(g, i) + 1;
		scrollTo({ top, behavior });
	}

	/** For jumps the browser also tries to make by itself: ours has to be the last one */
	function insist(i: number) {
		go(i, "instant");
		jump = requestAnimationFrame(() => {
			go(i, "instant");
			jump = requestAnimationFrame(() => go(i, "instant"));
		});
	}

	const fromHash = () => items.findIndex((li) => `#${li.id}` === location.hash);

	const titleTop = (i: number) => heads[i].getBoundingClientRect().top;

	/** Moves between the two modes, from wherever it is now, so it can be turned around halfway */
	function turn(to: 0 | 1) {
		if (!fold) return;
		cancelAnimationFrame(frame);
		hold?.abort();
		hold = new AbortController();
		// Only while it moves: listening for these all the time would slow down every scroll
		for (const type of ["wheel", "touchmove"])
			addEventListener(type, (e) => e.preventDefault(), {
				passive: false,
				signal: hold.signal,
			});
		fold.to = to;
		const from = fold.un;
		const halfway = from > 0 && from < 1;
		const ms = (to ? UNFOLD_MS : FOLD_MS) * Math.sqrt(Math.abs(to - from));
		const began = performance.now();
		frame = requestAnimationFrame(function step(now) {
			if (!fold) return;
			const t = clamp((now - began) / ms);
			if (t === 1) return land();
			const e = halfway
				? 1 - (1 - t) ** 3
				: t < 0.5
					? 4 * t ** 3
					: 1 - (2 - 2 * t) ** 3 / 2;
			fold.un = mix(from, to, e);
			paint();
			frame = requestAnimationFrame(step);
		});
	}

	/** Ends the move at once. Anything that sends the reader somewhere does this first, so the move cannot pull them back. */
	function land() {
		if (!fold) return;
		cancelAnimationFrame(frame);
		frame = 0;
		hold?.abort();
		const { still: i, to } = fold;
		fold.un = to;
		paint();
		const top = titleTop(i);
		fold = null;
		// The window may have changed size meanwhile
		if (root.clientWidth !== width || measured() !== size) layout();
		else if (to) layout(Math.max(0, naturalTops(g)[i] - top));
		else kick();
	}

	/** Opens every story or goes back to one. The story being read stays where it is meanwhile. */
	function switchTo(next: Mode) {
		if (next === wanted) return;
		wanted = next;
		if (fold) {
			onMode(next, true);
			return turn(next === "all" ? 1 : 0);
		}
		cancelAnimationFrame(frame);
		frame = 0;
		if (next === "all") {
			const at = Math.round(m.f);
			const i = Math.max(0, at);
			m = still(at, storyAt(place), scrollNow());
			paint();
			// Titles sit on fractions of a pixel and their measured places do not. Taking that for scrolling would draw the
			// line a little too far, and landing would take it back.
			const to = Math.max(0, naturalTops(g)[i] - titleTop(i));
			const now = scrollNow();
			objects = drawnAt(g, Math.abs(to - now) > 1 ? to : now);
			fold = { un: 0, still: i, gap: 0, to: 1 };
			onMode("all", true);
			turn(1);
		} else {
			const at = Math.min(readingAt(place), items.length - 1);
			const i = Math.max(0, at);
			const top = titleTop(i);
			const was = objects;
			layout(
				at < 0 ? Math.min(scrollNow(), g.lead * 0.3) : g.lead + g.stops[at] + 1,
			);
			cancelAnimationFrame(frame);
			frame = 0;
			m = still(at, m.raw, scrollNow());
			paint();
			objects = was;
			fold = { un: 1, still: i, gap: top - titleTop(i), to: 0 };
			paint();
			turn(0);
		}
	}

	links.forEach((a, i) => {
		a.addEventListener(
			"click",
			(e) => {
				if (e.metaKey || e.ctrlKey || e.shiftKey) return;
				e.preventDefault();
				history.replaceState(history.state, "", `#${items[i].id}`);
				go(i, calm.matches ? "instant" : "smooth");
			},
			on,
		);
		// Tabbing to a title opens it, so the keyboard sees what the scroll sees
		a.addEventListener(
			"focus",
			() => {
				if (mode === "one" && a.matches(":focus-visible")) go(i, "instant");
			},
			on,
		);
		bodies[i].addEventListener("beforematch", () => insist(i), on);
	});
	addEventListener("scroll", kick, { passive: true, signal: off.signal });
	addEventListener(
		"hashchange",
		() => {
			const i = fromHash();
			if (i >= 0) insist(i);
		},
		on,
	);
	calm.addEventListener(
		"change",
		() => {
			land();
			if (calm.matches) line.finish();
			layout();
		},
		on,
	);

	addEventListener("pagehide", remember, on);
	g = measure();
	const saved = history.state?.reading as Reading | undefined;
	if (saved) {
		wanted = saved.wanted;
		mode = saved.mode;
		place = saved.place;
		m = still(saved.f, storyAt(place), 0);
	} else {
		mode = "one";
		if (scrollNow()) place = placeAt(g, scrollNow());
		const f = Math.round(storyAt(place));
		m = still(f, f, 0);
	}
	layout();
	const start = saved ? -1 : fromHash();
	if (start >= 0) insist(start);
	if (scrollNow() < 40 && !calm.matches) line.hello();

	// Sizes that matter: the column, the titles, and the two rulers. The address bar changes none of them.
	const watch = new ResizeObserver(() => {
		if (!fold && measured() !== size) layout();
	});
	for (const e of [list, heads[0], small, large]) watch.observe(e);

	return {
		switchTo,
		wanted: () => wanted,
		stop() {
			off.abort();
			hold?.abort();
			watch.disconnect();
			cancelAnimationFrame(frame);
			cancelAnimationFrame(jump);
			fold = null;
			clear();
			line.stop();
			small.remove();
			large.remove();
			delete root.dataset.ready;
		},
	};
}
