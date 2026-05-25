"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Variant, VariantProps } from "../types";

const linkedinBlue = "#0a66c2";

type Role = { label: string; org: string; years: string };

// Ordered by ending date descending (ongoing > 2025 > 2024).
const roles: Role[] = [
	{ label: "Software", org: "Apple", years: "2025 — now" },
	{ label: "Platform Engineering", org: "Marriott", years: "2024 — 2025" },
	{ label: "CS", org: "Purdue", years: "2022 — 2025" },
	{ label: "ML", org: "Johns Hopkins APL", years: "2023 — 2024" },
];

function Strip() {
	return (
		<div style={{ background: linkedinBlue, padding: "6px 12px", display: "flex", alignItems: "center", gap: 6 }}>
			<span style={{ display: "inline-grid", placeItems: "center", width: 18, height: 18, borderRadius: 3, background: "#ffffff", color: linkedinBlue, fontFamily: '"Helvetica Neue", Arial, sans-serif', fontWeight: 800, fontSize: 11, letterSpacing: "-0.04em" }}>in</span>
			<span style={{ color: "#ffffff", fontSize: 11, fontWeight: 600 }}>LinkedIn</span>
		</div>
	);
}

function V01({ playing, motionEnabled }: VariantProps) {
	const [i, setI] = useState(0);
	useEffect(() => {
		if (!motionEnabled || !playing) return;
		const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2000);
		return () => clearInterval(id);
	}, [motionEnabled, playing]);

	const mx = useMotionValue(0);
	const my = useMotionValue(0);
	const sx = useSpring(mx, { stiffness: 220, damping: 22 });
	const sy = useSpring(my, { stiffness: 220, damping: 22 });
	const rx = useTransform(sy, [-50, 50], [10, -10]);
	const ry = useTransform(sx, [-50, 50], [-12, 12]);

	const r = roles[i];

	return (
		<motion.div
			onPointerMove={(e) => {
				const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
				mx.set(e.clientX - rect.left - rect.width / 2);
				my.set(e.clientY - rect.top - rect.height / 2);
			}}
			onPointerLeave={() => { mx.set(0); my.set(0); }}
			style={{
				rotateX: rx,
				rotateY: ry,
				transformPerspective: 800,
				width: "100%",
				background: "var(--popover)",
				border: "1px solid var(--line)",
				borderRadius: 8,
				boxShadow: "0 12px 28px -16px var(--shadow)",
				color: "var(--fg)",
				fontSize: 12.5,
				lineHeight: 1.5,
				padding: 0,
				overflow: "hidden",
			}}
		>
			<Strip />
			<div style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 14px", background: "var(--popover)" }}>
				<Image src="/linkedin-avatar.jpeg" alt="" width={44} height={44} quality={95} style={{ borderRadius: "50%", objectFit: "cover", flexShrink: 0, display: "block" }} />
				<div style={{ minWidth: 0, flex: 1 }}>
					<div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>Aaryan Dave</div>
					<div style={{ height: 28, overflow: "hidden" }}>
						<AnimatePresence mode="wait">
							<motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.32 }}>
								<div style={{ fontSize: 11, color: "var(--muted)" }}>{r.label} @ {r.org}</div>
								<div style={{ fontSize: 9, color: "var(--soft)", fontFamily: "ui-monospace, monospace", letterSpacing: "0.04em" }}>{r.years}</div>
							</motion.div>
						</AnimatePresence>
					</div>
				</div>
			</div>
		</motion.div>
	);
}

export const linkedinVariants: Variant[] = [
	{ id: "V01", name: "Career rotator + dates", tags: ["loops", "framer"], Component: V01 },
];
