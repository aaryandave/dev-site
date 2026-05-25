"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Variant, VariantProps } from "../types";
import { Frame } from "./shared";

const PRINT_DURATION = 2.6;
const POLAROID_SOUND = "/marriott-polaroid.mp3";

function Caption() {
	return (
		<>
			<p style={{ margin: "10px 0 0", fontSize: 12.5, color: "var(--fg)" }}>Discussed AI 1-on-1 with the CEO.</p>
			<p style={{ margin: "4px 0 0", fontSize: 11, color: "var(--muted)" }}>Intern → part-time · Platform Engineering</p>
		</>
	);
}

function Polaroid() {
	return (
		<div style={{ background: "#fafaf6", padding: "6px 6px 22px", borderRadius: 3, boxShadow: "0 4px 10px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.1)" }}>
			<div style={{ position: "relative", width: "100%", aspectRatio: "1 / 0.78", overflow: "hidden", background: "#222" }}>
				<Image src="/marriott-ceo.jpg" alt="" fill sizes="280px" quality={90} style={{ objectFit: "cover" }} />
			</div>
		</div>
	);
}

function PrintSlot() {
	return (
		<div style={{ height: 8, background: "linear-gradient(180deg, #1c1c1c, #0a0a0a)", borderRadius: "3px 3px 0 0", boxShadow: "inset 0 -2px 4px rgba(0,0,0,0.6)" }} />
	);
}

function PrintingPhoto({ playing, motionEnabled, soundEnabled }: VariantProps) {
	const animate = motionEnabled && playing;
	const audioRef = useRef<HTMLAudioElement | null>(null);
	useEffect(() => {
		if (!animate || !soundEnabled) return;
		const a = new Audio(POLAROID_SOUND);
		a.volume = 0.85;
		audioRef.current = a;
		a.play().catch(() => {});
		return () => {
			a.pause();
			a.currentTime = 0;
		};
	}, [animate, soundEnabled]);
	return (
		<div style={{ position: "relative", overflow: "hidden" }}>
			<motion.div
				initial={animate ? { y: "-100%", rotate: 0 } : false}
				animate={{
					y: ["-100%", "-10%", "5%", "-3%", "0%"],
					rotate: [0, -1.5, 1.5, -0.5, 0],
				}}
				transition={{ duration: PRINT_DURATION, times: [0, 0.65, 0.8, 0.92, 1], ease: "linear" }}
			>
				<motion.div
					initial={animate ? { filter: "sepia(1) contrast(0.4) brightness(1.5)" } : false}
					animate={{ filter: "sepia(0) contrast(1) brightness(1)" }}
					transition={{ delay: PRINT_DURATION, duration: 1.5 }}
				>
					<Polaroid />
				</motion.div>
			</motion.div>
		</div>
	);
}

function V01(p: VariantProps) {
	return (
		<Frame>
			<PrintSlot />
			<PrintingPhoto {...p} />
			<Caption />
		</Frame>
	);
}

export const marriottVariants: Variant[] = [
	{ id: "V01", name: "Print + dot-matrix audio", tags: ["one-shot", "framer", "audio"], Component: V01 },
];
