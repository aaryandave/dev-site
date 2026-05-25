"use client";

import React, { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import type { Variant, VariantProps } from "../types";
import { MacChrome, mono, playClick } from "./shared";

const aubergine = "#3F0E40";
const plum = "#350D36";

// 3 agent-coded reactions with Slack-style counts (no labels).
const reactions: { emoji: string; count: number }[] = [
	{ emoji: "🤖", count: 7 },
	{ emoji: "🚀", count: 4 },
	{ emoji: "🧠", count: 3 },
];

function SlackShell({ children }: { children: ReactNode }) {
	return (
		<MacChrome title="Slack — agent-platform" dark>
			<div style={{ display: "grid", gridTemplateColumns: "44px 1fr", minHeight: 160, background: "#1a1d21" }}>
				<div style={{ background: `linear-gradient(180deg, ${aubergine}, ${plum})`, padding: "10px 6px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
					<div style={{ width: 26, height: 26, borderRadius: 6, background: "#ECB22E", color: plum, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13, ...mono }}>A</div>
					<div style={{ width: 22, height: 22, borderRadius: 4, background: "rgba(255,255,255,0.16)", color: "#fff", display: "grid", placeItems: "center", fontSize: 11 }}>#</div>
					<div style={{ width: 22, height: 22, borderRadius: 4, background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.55)", display: "grid", placeItems: "center", fontSize: 11 }}>#</div>
				</div>
				<div style={{ padding: "10px 12px", color: "#d1d2d3" }}>
					<div style={{ display: "flex", alignItems: "center", gap: 6, borderBottom: "1px solid #35373a", paddingBottom: 6, marginBottom: 8 }}>
						<span style={{ color: "#9a9b9d", fontSize: 13 }}>#</span>
						<span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>agent-platform</span>
					</div>
					{children}
				</div>
			</div>
		</MacChrome>
	);
}

function Avatar({ initial, color }: { initial: string; color: string }) {
	return (
		<div style={{ width: 22, height: 22, borderRadius: 4, background: color, color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
			{initial}
		</div>
	);
}

function MsgRow({ avatar, name, time, children }: { avatar: ReactNode; name: ReactNode; time: string; children: ReactNode }) {
	return (
		<div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
			{avatar}
			<div style={{ minWidth: 0, fontSize: 12, lineHeight: 1.45 }}>
				<div><strong style={{ color: "#fff" }}>{name}</strong>{" "}<span style={{ color: "#9a9b9d", fontSize: 10 }}>{time}</span></div>
				<div>{children}</div>
			</div>
		</div>
	);
}

type Seg =
	| { kind: "text"; text: string }
	| { kind: "redact"; width: number };

function usePacedTyping({ segs, charDelay = 55, blockPause = 600, playing, soundEnabled, motionEnabled, onDone }: {
	segs: Seg[];
	charDelay?: number;
	blockPause?: number;
	playing: boolean;
	soundEnabled: boolean;
	motionEnabled: boolean;
	onDone?: () => void;
}) {
	const [state, setState] = useState<{ i: number; c: number }>(() => motionEnabled && playing ? { i: 0, c: 0 } : { i: segs.length, c: 0 });
	const doneRef = useRef(false);
	useEffect(() => {
		if (!motionEnabled || !playing) { if (!doneRef.current) { doneRef.current = true; onDone?.(); } return; }
		let cancel = false;
		const timers: ReturnType<typeof setTimeout>[] = [];
		const wait = (ms: number) => new Promise<void>((r) => { const id = setTimeout(r, ms); timers.push(id); });
		(async () => {
			for (let i = 0; i < segs.length; i++) {
				if (cancel) return;
				const seg = segs[i];
				if (seg.kind === "text") {
					for (let c = 1; c <= seg.text.length; c++) {
						if (cancel) return;
						setState({ i, c });
						if (seg.text[c - 1] !== " ") playClick(soundEnabled);
						await wait(charDelay);
					}
				} else {
					setState({ i, c: 1 });
					await wait(charDelay * 4);
				}
				setState({ i: i + 1, c: 0 });
				if (i < segs.length - 1) await wait(blockPause);
			}
			if (!cancel && !doneRef.current) { doneRef.current = true; onDone?.(); }
		})();
		return () => { cancel = true; timers.forEach(clearTimeout); };
	}, [motionEnabled, playing, soundEnabled]);
	return state;
}

function RenderSegs({ segs, state }: { segs: Seg[]; state: { i: number; c: number } }) {
	return (
		<>
			{segs.map((seg, idx) => {
				if (idx > state.i) return null;
				if (seg.kind === "text") {
					const shown = idx < state.i ? seg.text : seg.text.slice(0, state.c);
					const isTyping = idx === state.i && shown.length < seg.text.length;
					return (
						<span key={idx}>
							{shown}
							{isTyping && <span style={{ display: "inline-block", width: 6, height: "0.9em", background: "#d1d2d3", marginLeft: 1, verticalAlign: "middle" }} />}
						</span>
					);
				}
				return (
					<motion.span key={idx} initial={{ width: 0 }} animate={{ width: seg.width }} transition={{ duration: 0.22, ease: "easeOut" }}
						style={{ display: "inline-block", height: "0.9em", background: "#d1d2d3", borderRadius: 2, verticalAlign: "middle", margin: "0 2px", overflow: "hidden" }} />
				);
			})}
		</>
	);
}

function ReactionRow({ start }: { start: boolean }) {
	return (
		<div style={{ display: "flex", gap: 4, marginLeft: 30, marginTop: 4 }}>
			{reactions.map((r, i) => (
				<motion.div key={r.emoji} initial={{ scale: 0, y: 14 }} animate={start ? { scale: 1, y: 0 } : { scale: 0, y: 14 }} transition={{ delay: 0.12 * i, type: "spring", stiffness: 420, damping: 18 }}
					style={{ background: "rgba(29,155,209,0.12)", border: "1px solid rgba(29,155,209,0.35)", borderRadius: 10, padding: "1px 6px", fontSize: 10, color: "#fff", display: "flex", gap: 4, alignItems: "center" }}>
					<span style={{ fontSize: 11 }}>{r.emoji}</span>
					<span style={{ color: "#9a9b9d", fontSize: 10, fontWeight: 600 }}>{r.count}</span>
				</motion.div>
			))}
		</div>
	);
}

const coreSegs: Seg[] = [
	{ kind: "text", text: "wired up " },
	{ kind: "redact", width: 64 },
	{ kind: "text", text: " — should unblock " },
	{ kind: "redact", width: 52 },
	{ kind: "text", text: ". fully automated." },
];

function V01(p: VariantProps) {
	const [reacted, setReacted] = useState(false);
	const state = usePacedTyping({ segs: coreSegs, playing: p.playing, soundEnabled: p.soundEnabled, motionEnabled: p.motionEnabled, onDone: () => setTimeout(() => setReacted(true), 250) });
	return (
		<SlackShell>
			<MsgRow avatar={<Avatar initial="A" color="#1264A3" />} name="aaryan" time="2:14 PM">
				<RenderSegs segs={coreSegs} state={state} />
			</MsgRow>
			<ReactionRow start={reacted} />
		</SlackShell>
	);
}

export const appleVariants: Variant[] = [
	{ id: "V01", name: "Paced typer + 3 reactions", tags: ["one-shot", "audio"], Component: V01 },
];
