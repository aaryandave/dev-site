"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import type { Variant, VariantProps } from "../types";
import { Frame, mono, playBeep } from "./shared";

// Modern intelligence-UI feel: deep slate, soft cyan accents, no CRT grit.
const surface: React.CSSProperties = {
	background: "linear-gradient(180deg, #0e1622 0%, #0a1018 100%)",
	border: "1px solid #1a2433",
};

const aerial: React.CSSProperties = {
	background:
		"radial-gradient(ellipse at 30% 40%, rgba(120,140,90,0.55), transparent 50%), radial-gradient(ellipse at 70% 65%, rgba(80,100,70,0.45), transparent 55%), radial-gradient(ellipse at 50% 80%, rgba(60,80,90,0.4), transparent 60%), linear-gradient(135deg, #1f2a1c 0%, #2b3a2c 60%, #1c252d 100%)",
	backgroundColor: "#1c2620",
};

const cyan = "#5fb3d4";
const cyanMuted = "rgba(95,179,212,0.65)";
const amber = "#d4b260";

function V01({ playing, motionEnabled, soundEnabled }: VariantProps) {
	const boxes = [
		{ x: 18, y: 22, w: 24, h: 16, label: "vehicle", conf: 0.87, redact: false },
		{ x: 54, y: 36, w: 22, h: 14, label: "████", conf: 0.92, redact: true },
		{ x: 30, y: 60, w: 30, h: 18, label: "structure", conf: 0.79, redact: false },
		{ x: 70, y: 70, w: 18, h: 12, label: "████", conf: 0.88, redact: true },
	];

	useEffect(() => {
		if (!motionEnabled || !playing) return;
		boxes.forEach((_, i) => setTimeout(() => playBeep(1000 + i * 60, 0.035, "sine"), 380 + i * 240));
	}, [motionEnabled, playing, soundEnabled]);

	return (
		<Frame style={{ ...surface, padding: 12, color: "#cfd7e3" }}>
			{/* Header */}
			<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
				<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
					<motion.span animate={motionEnabled && playing ? { opacity: [1, 0.3, 1] } : { opacity: 1 }} transition={{ duration: 1.6, repeat: Infinity }}
						style={{ width: 6, height: 6, borderRadius: "50%", background: cyan, boxShadow: `0 0 8px ${cyan}` }} />
					<span style={{ ...mono, fontSize: 10, color: "#8a9bb0", letterSpacing: "0.08em" }}>SAM · TASKED</span>
				</div>
				<span style={{ ...mono, fontSize: 9, color: "#5a6779", letterSpacing: "0.06em" }}>sat-recon-014</span>
			</div>

			{/* Image with detections */}
			<div style={{ position: "relative", aspectRatio: "16/10", borderRadius: 6, overflow: "hidden", ...aerial }}>
				<svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
					{boxes.map((b, i) => (
						<motion.rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill="none"
							stroke={b.redact ? amber : cyan} strokeWidth="0.45" rx="0.4"
							initial={motionEnabled && playing ? { pathLength: 0, opacity: 0 } : false}
							animate={{ pathLength: 1, opacity: 1 }}
							transition={{ delay: 0.35 + i * 0.22, duration: 0.5, ease: "easeOut" }} />
					))}
				</svg>
				{boxes.map((b, i) => (
					<motion.div key={`l${i}`}
						initial={motionEnabled && playing ? { opacity: 0, y: -4 } : false}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.6 + i * 0.22 }}
						style={{
							position: "absolute",
							left: `${b.x}%`,
							top: `calc(${b.y}% - 14px)`,
							display: "flex",
							alignItems: "center",
							gap: 4,
							fontSize: 8.5,
							color: b.redact ? amber : cyan,
							background: "rgba(8,14,22,0.78)",
							padding: "2px 5px",
							borderRadius: 3,
							border: `1px solid ${b.redact ? "rgba(212,178,96,0.4)" : "rgba(95,179,212,0.4)"}`,
							...mono,
							backdropFilter: "blur(4px)",
							WebkitBackdropFilter: "blur(4px)",
						}}>
						<span>{b.label}</span>
						<span style={{ opacity: 0.65, fontWeight: 600 }}>{b.conf.toFixed(2)}</span>
					</motion.div>
				))}
			</div>

			{/* Footer stats */}
			<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, ...mono, fontSize: 9, letterSpacing: "0.04em" }}>
				<div style={{ display: "flex", gap: 12 }}>
					<span style={{ color: cyanMuted }}>4 detected</span>
					<span style={{ color: "rgba(212,178,96,0.7)" }}>2 redacted</span>
				</div>
				<span style={{ color: "#5a6779" }}>v2.4.1</span>
			</div>
		</Frame>
	);
}

export const aplVariants: Variant[] = [
	{ id: "V01", name: "Satellite + segmentation", tags: ["one-shot", "audio", "framer"], Component: V01 },
];
