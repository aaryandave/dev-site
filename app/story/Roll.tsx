"use client";

import { useEffect, useRef, useState } from "react";
import css from "../page.module.css";
import { createCoil } from "./coil.ts";
import { type Mode, roll } from "./scroll.ts";

/** Starts the scroll, and is the button that opens every story */
export default function Roll() {
	const [mode, setMode] = useState<Mode>("one");
	const [can, setCan] = useState(false);
	const engine = useRef<ReturnType<typeof roll>>(null);
	const coil = useRef<ReturnType<typeof createCoil>>(null);
	const icon = useRef<SVGSVGElement>(null);

	useEffect(() => {
		let e: ReturnType<typeof roll>;
		try {
			e = roll((next, canSwitch) => {
				setMode(next);
				setCan(canSwitch);
			});
		} catch (error) {
			// The page reads fine without any of this
			document.documentElement.dataset.mode = "all";
			console.error(error);
			return;
		}
		engine.current = e;
		const c = createCoil(icon.current as SVGSVGElement, e.wanted() === "all");
		coil.current = c;
		return () => {
			e.stop();
			c.stop();
		};
	}, []);

	return (
		<button
			type="button"
			className={css.coil}
			hidden={!can}
			aria-label={
				mode === "one" ? "Show every story" : "Show one story at a time"
			}
			onClick={() => {
				const next = mode === "one" ? "all" : "one";
				engine.current?.switchTo(next);
				coil.current?.turn(next === "all");
			}}
			onPointerEnter={(e) => {
				if (e.pointerType === "mouse") coil.current?.lean(1);
			}}
			onPointerLeave={() => coil.current?.lean(0)}
		>
			<svg ref={icon} viewBox="0 0 30 30" aria-hidden="true" />
		</button>
	);
}
