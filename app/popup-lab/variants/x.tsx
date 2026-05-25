"use client";

import React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Variant } from "../types";

// V01 Credit-card style 3D tilt — single flat rigid card, no glare.
function V01() {
	const mx = useMotionValue(0);
	const my = useMotionValue(0);
	const sx = useSpring(mx, { stiffness: 220, damping: 22 });
	const sy = useSpring(my, { stiffness: 220, damping: 22 });
	const rx = useTransform(sy, [-50, 50], [10, -10]);
	const ry = useTransform(sx, [-50, 50], [-12, 12]);

	return (
		<motion.div
			onPointerMove={(e) => {
				const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
				mx.set(e.clientX - r.left - r.width / 2);
				my.set(e.clientY - r.top - r.height / 2);
			}}
			onPointerLeave={() => { mx.set(0); my.set(0); }}
			style={{
				rotateX: rx,
				rotateY: ry,
				transformPerspective: 800,
				borderRadius: 12,
				overflow: "hidden",
				background: "#000",
				color: "#e7e9ea",
				padding: "14px 16px",
				border: "1px solid #1c1c1e",
				boxShadow: "0 14px 32px -16px rgba(0,0,0,0.7)",
			}}
		>
			<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
				<div style={{ display: "flex", gap: 10, alignItems: "center" }}>
					<Image src="/x-avatar.jpeg" alt="" width={38} height={38} quality={95} style={{ borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
					<div>
						<div style={{ fontSize: 14, fontWeight: 700, color: "#e7e9ea", lineHeight: 1.1 }}>Aaryan</div>
						<div style={{ fontSize: 11, color: "#71767b", marginTop: 2 }}>@aaryan_dv</div>
					</div>
				</div>
				<button type="button" style={{ padding: "6px 14px", background: "#fff", color: "#000", border: "none", borderRadius: 999, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Follow</button>
			</div>
			<p style={{ margin: "10px 0 0", fontSize: 12, color: "#71767b" }}>
				I mostly lurk. Software design, dev tools, and agents.
			</p>
		</motion.div>
	);
}

export const xVariants: Variant[] = [
	{ id: "V01", name: "Credit-card tilt", tags: ["desktop-only", "framer"], Component: V01 },
];
