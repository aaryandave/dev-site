import { clamp, mix } from "../story/math.ts";

const HIDE_MS = 220;
const SWEEP_MS = 1300;
const COIL = 44;

/** Everything the cards do: grow, tilt, shake, and wait for the pointer. Returns a way to let go. */
export function deal(box: HTMLElement, roles: string[][]) {
	const all = (q: string) => [...box.querySelectorAll<HTMLElement>(q)];
	const tiles = all("[data-tile]");
	const cards = all("[data-card]");
	const [live] = all("[data-live]");
	const [sheen] = all("[data-sheen]");
	const calm = matchMedia("(prefers-reduced-motion: reduce)");
	const off = new AbortController();
	const on = { signal: off.signal };

	let open: number | null = null;
	let touch = false;
	let hideTimer = 0;
	let wantTimer = 0;
	let left = 0;
	let height = 0;

	const fit = () => {
		const width = cards[0].offsetWidth;
		left = Number.parseFloat(getComputedStyle(box).getPropertyValue("--left"));
		let scale = Math.min(0.78, (box.clientWidth - left) / width);
		// On a wide phone a full-width card would reach down over the coil
		if (left + width * scale > box.clientWidth - COIL) {
			const room =
				box.clientHeight +
				Number.parseFloat(getComputedStyle(box).marginBottom);
			scale = Math.min(scale, ((room - 6) * 1.586) / width);
		}
		height = (width * scale) / 1.586;
		box.style.setProperty("--grown", String(scale));
	};

	function wait() {
		clearTimeout(hideTimer);
		clearTimeout(wantTimer);
	}

	function show(i: number) {
		wait();
		if (open === i) return;
		close();
		open = i;
		cards[i].dataset.on = "";
		// It lands with a shake, then settles flat. That is the only hint that it tilts.
		x = y = toX = toY = 0;
		vx = calm.matches ? 0 : 9;
		vy = calm.matches ? 0 : -4;
		if (i === 0) startRoles();
		tilt();
	}

	function close() {
		wait();
		if (open === null) return;
		clearTimeout(roleTimer);
		run++;
		const card = cards[open];
		delete card.dataset.on;
		card.style.setProperty("--rx", "0deg");
		card.style.setProperty("--ry", "0deg");
		open = null;
	}

	function later(ms = HIDE_MS) {
		wait();
		hideTimer = window.setTimeout(close, ms);
	}

	// Tilt: a spring, with the light moving across the metal
	let x = 0;
	let y = 0;
	let vx = 0;
	let vy = 0;
	let toX = 0;
	let toY = 0;
	let frame = 0;
	let then = 0;

	function tilt() {
		if (frame) return;
		then = performance.now();
		frame = requestAnimationFrame(swing);
	}

	function swing(now: number) {
		frame = 0;
		if (open === null) return;
		if (calm.matches) {
			x = toX;
			y = toY;
			vx = vy = 0;
		}
		// Fixed steps, so it feels the same on a 60 and a 120 Hz screen
		for (let n = Math.min(4, (now - then) / 16.7); n > 0; n--) {
			const part = Math.min(1, n);
			vx = (vx + (toX - x) * 0.13 * part) * 0.84 ** part;
			vy = (vy + (toY - y) * 0.13 * part) * 0.84 ** part;
			x += vx * part;
			y += vy * part;
		}
		then = now;
		const style = cards[open].style;
		style.setProperty("--ry", `${x.toFixed(2)}deg`);
		style.setProperty("--rx", `${y.toFixed(2)}deg`);
		style.setProperty("--gx", `${(50 + x * 2.4).toFixed(1)}%`);
		style.setProperty("--gy", `${(40 - y * 2.4).toFixed(1)}%`);
		const moving =
			Math.abs(vx) + Math.abs(vy) + Math.abs(toX - x) + Math.abs(toY - y);
		if (moving > 0.03) frame = requestAnimationFrame(swing);
	}

	// A safe area for reaching the card: a triangle from where the pointer left the tile to the near side of the card.
	// While the pointer moves through it, crossing the other tile does not switch. A pause there does.
	let apex: { x: number; y: number } | null = null;
	let lastX = 0;
	let heading = false;

	function track(e: PointerEvent) {
		const r = box.getBoundingClientRect();
		const edge = r.left + left;
		heading = false;
		if (
			apex &&
			e.clientX >= lastX &&
			e.clientX >= apex.x - 2 &&
			e.clientX <= edge + 4
		) {
			const u = clamp((e.clientX - apex.x) / Math.max(1, edge - apex.x));
			heading =
				e.clientY >= mix(apex.y - 8, r.top - 14, u) &&
				e.clientY <= mix(apex.y + 8, r.top + height + 14, u);
		}
		lastX = e.clientX;
	}

	function soon(i: number) {
		clearTimeout(wantTimer);
		if (open === i) return;
		if (open !== null && !heading) return show(i);
		wantTimer = window.setTimeout(() => show(i), open === null ? 60 : 130);
	}

	document.addEventListener(
		"pointermove",
		(e) => {
			if (e.pointerType !== "mouse" || open === null) return;
			track(e);
			const over = e.target as Node;
			if (tiles[open].contains(over)) {
				apex = { x: e.clientX, y: e.clientY };
				wait();
			} else if (cards[open].contains(over)) {
				apex = null;
				wait();
			} else if (tiles[1 - open].contains(over)) {
				clearTimeout(hideTimer);
				soon(1 - open);
			} else if (heading) later(320);
		},
		on,
	);

	tiles.forEach((tile, i) => {
		tile.addEventListener(
			"pointerdown",
			(e) => {
				touch = e.pointerType !== "mouse";
			},
			on,
		);
		tile.addEventListener(
			"pointerenter",
			(e) => {
				if (e.pointerType !== "mouse") return;
				touch = false;
				track(e);
				clearTimeout(hideTimer);
				soon(i);
			},
			on,
		);
		tile.addEventListener(
			"pointerleave",
			(e) => {
				if (e.pointerType === "mouse") later();
			},
			on,
		);
		tile.addEventListener("focus", () => !touch && show(i), on);
		tile.addEventListener("blur", () => !touch && later(), on);
		// On touch, the first tap opens the card and the second follows the link
		tile.addEventListener(
			"click",
			(e) => {
				if (!touch || open === i || e.detail === 0) return;
				e.preventDefault();
				show(i);
			},
			on,
		);
	});

	for (const card of cards) {
		card.addEventListener("pointerenter", wait, on);
		card.addEventListener(
			"pointermove",
			(e) => {
				const r = card.getBoundingClientRect();
				toX = ((e.clientX - r.left) / r.width - 0.5) * 36;
				toY = -((e.clientY - r.top) / r.height - 0.5) * 30;
				tilt();
			},
			on,
		);
		card.addEventListener(
			"pointerleave",
			(e) => {
				toX = toY = 0;
				tilt();
				if (e.pointerType === "mouse") later();
			},
			on,
		);
	}

	addEventListener(
		"keydown",
		(e) => {
			touch = false;
			if (e.key === "Escape") close();
		},
		on,
	);
	document.addEventListener(
		"pointerdown",
		(e) => {
			const at = e.target as Node;
			if (![...tiles, ...cards].some((c) => c.contains(at))) close();
		},
		on,
	);

	// The LinkedIn card rewrites its role under a sweep of light
	let role = 0;
	let run = 0;
	let roleTimer = 0;
	const [front, back] = [...live.children] as HTMLElement[];
	const fill = (e: HTMLElement, i: number) => {
		e.replaceChildren(
			...roles[i].map((t) => {
				const small = document.createElement("small");
				small.textContent = t;
				return small;
			}),
		);
		e.style.maskImage = "";
	};

	function startRoles() {
		role = 0;
		fill(front, 0);
		back.replaceChildren();
		sheen.style.opacity = "0";
		clearTimeout(roleTimer);
		roleTimer = window.setTimeout(nextRole, calm.matches ? 3500 : 1500);
	}

	function nextRole() {
		role = (role + 1) % roles.length;
		const mine = ++run;
		const done = () => {
			fill(front, role);
			back.replaceChildren();
			sheen.style.opacity = "0";
			roleTimer = window.setTimeout(nextRole, calm.matches ? 3500 : 2100);
		};
		if (calm.matches) return done();
		fill(back, role);
		const began = performance.now();
		const sweep = (now: number) => {
			if (mine !== run) return;
			if (calm.matches) return done();
			const t = clamp((now - began) / SWEEP_MS);
			const e = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
			const at = -16 + e * 132;
			const edge = at * 1.45 - 6;
			sheen.style.setProperty("--p", String(at));
			back.style.maskImage = `linear-gradient(105deg, #000 ${edge - 14}%, transparent ${edge}%)`;
			front.style.maskImage = `linear-gradient(105deg, transparent ${edge - 14}%, #000 ${edge}%)`;
			sheen.style.opacity = "1";
			if (t < 1) requestAnimationFrame(sweep);
			else done();
		};
		sweep(began);
	}

	fit();
	const watch = new ResizeObserver(fit);
	watch.observe(box);

	return () => {
		close();
		off.abort();
		watch.disconnect();
		cancelAnimationFrame(frame);
	};
}
