"use client";

import React, { useEffect, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Variant, VariantProps } from "../types";
import { Frame, mono, playConfettiPop } from "./shared";

function DiplomaBody() {
	return (
		<>
			<div style={{ fontFamily: "Georgia, serif", fontSize: 11, color: "var(--muted)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Purdue University</div>
			<Image src="/purdue-seal.jpg" alt="Purdue seal" width={44} height={44} quality={95} style={{ borderRadius: "50%", objectFit: "cover", margin: "8px auto", display: "block" }} />
			<div style={{ fontFamily: "Georgia, serif", fontSize: 16, fontStyle: "italic", color: "var(--fg)" }}>Bachelor of Science</div>
			<div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 4 }}>Computer Science · Machine Intelligence</div>
			<div style={{ fontSize: 10, color: "var(--soft)", ...mono, marginTop: 8, letterSpacing: "0.04em" }}>CONFERRED · MAY 2025</div>
		</>
	);
}

const purdueColors = ["#CFB991", "#9D7B5A", "#000000", "#daa520", "#fff1c8"];

// One-shot popper on first play; confetti loops visually without further audio.
function Confetti({ playing, soundEnabled, motionEnabled }: VariantProps) {
	const pieces = useMemo(() => Array.from({ length: 32 }, (_, i) => ({
		i,
		left: Math.random() * 100 + "%",
		duration: 3.5 + Math.random() * 3,
		delay: Math.random() * 5,
		color: purdueColors[i % purdueColors.length],
		rotate: 180 + Math.random() * 540,
	})), []);

	useEffect(() => {
		if (!motionEnabled || !playing) return;
		const t = setTimeout(() => playConfettiPop(soundEnabled), 80);
		return () => clearTimeout(t);
	}, [motionEnabled, playing, soundEnabled]);

	if (!motionEnabled || !playing) return null;
	return (
		<div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
			{pieces.map((p) => (
				<motion.span key={p.i}
					initial={{ y: -20, rotate: 0, opacity: 1 }}
					animate={{ y: 260, rotate: p.rotate, opacity: [1, 1, 0.85] }}
					transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
					style={{ position: "absolute", top: -10, left: p.left, width: 5, height: 9, background: p.color, borderRadius: 1 }} />
			))}
		</div>
	);
}

function V01(p: VariantProps) {
	return (
		<Frame style={{ textAlign: "center", padding: 14, position: "relative", overflow: "hidden", minHeight: 200 }}>
			<DiplomaBody />
			<Confetti {...p} />
		</Frame>
	);
}

export const purdueVariants: Variant[] = [
	{ id: "V01", name: "Confetti drop", tags: ["loops", "audio", "framer"], Component: V01 },
];
