"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
	palettes,
	paletteVars,
	type PaletteId,
	type ThemeMode,
} from "../lib/palettes";
import styles from "./lab.module.css";
import { VariantCard } from "./VariantCard";
import type { Variant } from "./types";

import { appleVariants } from "./variants/apple";
import { purdueVariants } from "./variants/purdue";
import { aplVariants } from "./variants/apl";
import { marriottVariants } from "./variants/marriott";
import { automationVariants } from "./variants/automation";
import { linkedinVariants } from "./variants/linkedin";
import { xVariants } from "./variants/x";
import { hereVariants } from "./variants/here";

type Section = {
	key: string;
	title: string;
	note: string;
	variants: Variant[];
};

const sections: Section[] = [
	{
		key: "apple",
		title: "Apple",
		note: "Slack channel for the agentic platform work — redacted, alive.",
		variants: appleVariants,
	},
	{
		key: "purdue",
		title: "Purdue",
		note: "B.S. Computer Science · Machine Intelligence · May 2025.",
		variants: purdueVariants,
	},
	{
		key: "apl",
		title: "APL",
		note: "Project access list — some open, some under NDA.",
		variants: aplVariants,
	},
	{
		key: "marriott",
		title: "Marriott",
		note: "Photo from the CEO 1:1.",
		variants: marriottVariants,
	},
	{
		key: "automation",
		title: "automation",
		note: "Terminal — same five clicks, one sentence.",
		variants: automationVariants,
	},
	{
		key: "linkedin",
		title: "LinkedIn",
		note: "Profile chip with brand strip.",
		variants: linkedinVariants,
	},
	{
		key: "x",
		title: "X",
		note: "Follow card on the X black background.",
		variants: xVariants,
	},
	{
		key: "here",
		title: "here",
		note: "The 🔒 coming-soon stub.",
		variants: hereVariants,
	},
];

export default function PopupLab() {
	const [paletteId, setPaletteId] = useState<PaletteId>("linen");
	const [mode, setMode] = useState<ThemeMode>("dark");
	const [soundEnabled, setSoundEnabled] = useState(false);
	const [motionEnabled, setMotionEnabled] = useState(true);

	useEffect(() => {
		try {
			const p = localStorage.getItem("popup-lab:palette");
			const m = localStorage.getItem("popup-lab:mode");
			if (p && palettes.some((pp) => pp.id === p))
				setPaletteId(p as PaletteId);
			if (m === "light" || m === "dark") setMode(m);
		} catch {}
	}, []);

	useEffect(() => {
		try {
			localStorage.setItem("popup-lab:palette", paletteId);
			localStorage.setItem("popup-lab:mode", mode);
		} catch {}
	}, [paletteId, mode]);

	const active =
		palettes.find((palette) => palette.id === paletteId) ?? palettes[0];
	const tokens = active[mode];
	const cssVars = useMemo(() => paletteVars(tokens), [tokens]);

	return (
		<main className={styles.shell} style={cssVars}>
			<header className={styles.header}>
				<div className={styles.headerTitle}>
					Popup Lab <small>{sections.length} popovers · {sections.reduce((sum, s) => sum + s.variants.length, 0)} variants</small>
				</div>
				<label className={styles.control}>
					Palette
					<select
						className={styles.select}
						value={paletteId}
						onChange={(e) => setPaletteId(e.target.value as PaletteId)}
					>
						{palettes.map((p) => (
							<option key={p.id} value={p.id}>
								{p.label}
							</option>
						))}
					</select>
				</label>
				<button
					type="button"
					className={styles.control}
					aria-pressed={mode === "dark"}
					onClick={() =>
						setMode((m) => (m === "light" ? "dark" : "light"))
					}
				>
					{mode === "dark" ? "🌙 dark" : "☀ light"}
				</button>
				<button
					type="button"
					className={styles.control}
					aria-pressed={soundEnabled}
					onClick={() => setSoundEnabled((s) => !s)}
				>
					{soundEnabled ? "🔊 sound on" : "🔇 sound off"}
				</button>
				<button
					type="button"
					className={styles.control}
					aria-pressed={motionEnabled}
					onClick={() => setMotionEnabled((m) => !m)}
				>
					{motionEnabled ? "⤳ motion on" : "▢ motion off"}
				</button>
			</header>

			<div className={styles.body}>
				{sections.map((section) => (
					<section key={section.key} className={styles.section}>
						<div className={styles.sectionHead}>
							<h2>{section.title}</h2>
							<p>{section.note}</p>
						</div>
						<div className={styles.grid}>
							{section.variants.map((variant) => (
								<VariantCard
									key={variant.id}
									popoverId={section.key}
									variant={variant}
									soundEnabled={soundEnabled}
									motionEnabled={motionEnabled}
								/>
							))}
						</div>
					</section>
				))}
			</div>
		</main>
	);
}
