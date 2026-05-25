"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Variant, VariantProps } from "../types";
import { Frame } from "./shared";

const messages = ["🔒 Coming soon.", "Almost there.", "Soon-ish.", "Not yet.", "Stay tuned.", "Patience."];

// Duplicate first message at the end so we can animate forward past the last
// real entry into the clone, then snap silently back to 0.
const reel = [...messages, messages[0]];
const ROW = 22;

function V01({ playing, motionEnabled }: VariantProps) {
	const [i, setI] = useState(0);
	const [animated, setAnimated] = useState(true);

	useEffect(() => {
		if (!motionEnabled || !playing) return;
		const id = setInterval(() => setI((n) => n + 1), 1600);
		return () => clearInterval(id);
	}, [motionEnabled, playing]);

	useEffect(() => {
		if (i !== messages.length) return;
		// After the spring settles on the clone, snap back to 0 without animation.
		const t = setTimeout(() => {
			setAnimated(false);
			setI(0);
			requestAnimationFrame(() => requestAnimationFrame(() => setAnimated(true)));
		}, 650);
		return () => clearTimeout(t);
	}, [i]);

	return (
		<Frame style={{ textAlign: "center", padding: 24, minHeight: 80, display: "flex", alignItems: "center", justifyContent: "center" }}>
			<div style={{ height: ROW, overflow: "hidden", position: "relative", width: "100%" }}>
				<motion.div
					animate={{ y: -i * ROW }}
					transition={animated ? { type: "spring", stiffness: 260, damping: 28 } : { duration: 0 }}
				>
					{reel.map((m, idx) => (
						<div key={idx} style={{ height: ROW, fontSize: 14, color: "var(--fg)", lineHeight: `${ROW}px` }}>{m}</div>
					))}
				</motion.div>
			</div>
		</Frame>
	);
}

export const hereVariants: Variant[] = [
	{ id: "V01", name: "Vertical slot reel", tags: ["loops", "framer"], Component: V01 },
];
