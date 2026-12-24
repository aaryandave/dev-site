import assert from "node:assert/strict";
import { test } from "node:test";
import {
	geometry,
	naturalTops,
	openness,
	openPlaceAt,
	openScrollAt,
	placeAt,
	readingAt,
	rise,
	scrollAt,
	step,
	still,
} from "./math.ts";

const g = geometry({
	titles: Array(11).fill(45),
	bodies: [82, 82, 170, 200, 110, 140, 170, 230, 140, 140, 110],
	listTop: 560,
	view: 660,
});

/** Where title i sits in the window when the reader is at story f and the list is pinned */
const titleTop = (i: number, f: number) => {
	let y = g.spot - rise(g, f);
	for (let j = 0; j < i; j++) y += g.titles[j] + g.bodies[j] * openness(f, j);
	return y;
};

test("place and scroll undo each other", () => {
	for (let p = -1; p <= 10; p += 0.13)
		assert.ok(Math.abs(placeAt(g, scrollAt(g, p)) - p) < 1e-9);
});

test("the next story moves exactly as far as the visitor scrolls", () => {
	for (let i = 0; i < 10; i++) {
		const moved = titleTop(i + 1, i) - titleTop(i + 1, i + 1);
		assert.ok(Math.abs(moved - (g.stops[i + 1] - g.stops[i])) < 1e-9);
	}
});

test("each story opens at its reading spot", () => {
	for (let i = 0; i < 11; i++)
		assert.ok(Math.abs(titleTop(i, i) - (g.spot + g.drift * i)) < 1e-9);
});

function settle(from: number, to: number) {
	let m = still(Math.round(placeAt(g, from)), placeAt(g, from), from);
	const seen: number[] = [];
	for (let k = 1; k <= 400; k++) {
		m = step(m, g, from + (to - from) * Math.min(1, k / 20), 1 / 60);
		seen.push(m.f);
	}
	return { m, seen };
}

test("it always comes to rest on a whole story", () => {
	for (let s = 0; s < g.lead + g.stops[10]; s += 61) {
		const { m } = settle(g.lead, s);
		assert.ok(m.resting, `still moving at ${s}`);
		assert.equal(m.f, Math.round(m.f));
	}
});

test("small scrolls with pauses still reach every story", () => {
	const end = g.lead + g.stops[10] + 60;
	for (const nudge of [6, 20, 45]) {
		let m = still(0, 0, g.lead);
		const seen = new Set([0]);
		for (let s = g.lead; s < end + nudge; s += nudge) {
			for (let k = 0; k < 90; k++) m = step(m, g, Math.min(s, end), 1 / 60);
			seen.add(m.f);
			assert.ok(Math.abs(m.f - m.raw) < 0.63);
		}
		assert.equal(m.f, 10);
		assert.equal(seen.size, 11, `skipped a story at ${nudge}px`);
	}
});

test("scrolling down never moves the list back up before it settles", () => {
	const { seen } = settle(g.lead, g.lead + g.stops[5]);
	for (let k = 1; k < seen.length; k++)
		assert.ok(seen[k] >= seen[k - 1] - 1e-6);
});

test("with every story open, place and scroll undo each other", () => {
	for (let p = -1; p <= 10.9; p += 0.13)
		assert.ok(Math.abs(openPlaceAt(g, openScrollAt(g, p)) - p) < 1e-9);
});

test("rotating to a short window and back keeps the story", () => {
	const flat = geometry({
		...g,
		bodies: g.bodies.map((b) => b * 0.7),
		view: 340,
	});
	assert.ok(!flat.fits);
	for (let i = 0; i < 11; i++) {
		// Browsers keep whole pixels
		const s = Math.floor(openScrollAt(flat, i));
		assert.equal(readingAt(openPlaceAt(flat, s)), i);
		const top = naturalTops(flat)[i] - s;
		assert.ok(top > 0 && top < flat.view * 0.6);
	}
});

test("a story that is too tall is noticed", () => {
	assert.ok(g.fits);
	assert.ok(!geometry({ ...g, view: 400 }).fits);
});
