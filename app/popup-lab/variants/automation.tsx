"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Variant, VariantProps } from "../types";
import { MacChrome, mono, playKeyClick } from "./shared";

const term = { bg: "#0e0c10", text: "#dcd6cc", dim: "#6b6571", green: "#8fd47a" };

function Term({ children }: { children: React.ReactNode }) {
	return (
		<MacChrome title="~/aaryan" dark>
			<pre style={{ margin: 0, padding: "10px 12px", ...mono, fontSize: 11, lineHeight: 1.65, color: term.text, whiteSpace: "pre-wrap", background: term.bg, minHeight: 140 }}>
				{children}
			</pre>
		</MacChrome>
	);
}

function BlinkCursor() {
	return <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} style={{ display: "inline-block", width: 6, height: 11, background: term.text, verticalAlign: "middle", marginLeft: 1 }} />;
}

type Seg = { text: string; color: string; typing?: boolean };

const baseSegs: Seg[] = [
	{ text: "$ ", color: term.green, typing: true },
	{ text: "summarize my day\n", color: term.text, typing: true },
	{ text: "→ scanning notion · inbox · slack…\n", color: term.dim },
	{ text: "→ drafting…\n", color: term.dim },
	{ text: "✓", color: term.green },
	{ text: " saved to inbox\n", color: term.text },
	{ text: "    /Inbox/2025-09-23.md\n\n", color: term.dim },
];

function useTypeStream({ segs, playing, motionEnabled, soundEnabled, charDelay, linePause, onDone }: {
	segs: Seg[];
	playing: boolean;
	motionEnabled: boolean;
	soundEnabled: boolean;
	charDelay: number;
	linePause: number;
	onDone?: () => void;
}) {
	const total = segs.reduce((s, p) => s + p.text.length, 0);
	const [n, setN] = useState(motionEnabled && playing ? 0 : total);
	const doneRef = useRef(false);
	useEffect(() => {
		if (!motionEnabled || !playing) { if (!doneRef.current) { doneRef.current = true; onDone?.(); } return; }
		let cancel = false;
		let pos = 0;
		let segIdx = 0;
		let segPos = 0;
		const step = () => {
			if (cancel) return;
			if (segIdx >= segs.length) { if (!doneRef.current) { doneRef.current = true; onDone?.(); } return; }
			const seg = segs[segIdx];
			segPos += 1;
			pos += 1;
			setN(pos);
			const ch = seg.text[segPos - 1];
			if (seg.typing && ch !== " " && ch !== "\n") playKeyClick(soundEnabled);
			const justEndedLine = ch === "\n";
			if (segPos >= seg.text.length) { segIdx += 1; segPos = 0; }
			setTimeout(step, justEndedLine ? linePause : charDelay);
		};
		const t = setTimeout(step, 80);
		return () => { cancel = true; clearTimeout(t); };
	}, [motionEnabled, playing, soundEnabled, charDelay, linePause]);
	let acc = 0;
	return segs.map((seg) => {
		const start = acc;
		acc += seg.text.length;
		const visible = Math.max(0, Math.min(seg.text.length, n - start));
		return { color: seg.color, text: seg.text.slice(0, visible) };
	});
}

function V01(p: VariantProps) {
	const [done, setDone] = useState(false);
	const stream = useTypeStream({ segs: baseSegs, ...p, charDelay: 65, linePause: 520, onDone: () => setDone(true) });
	return (
		<Term>
			{stream.map((s, i) => <span key={i} style={{ color: s.color }}>{s.text}</span>)}
			{done && <><span style={{ color: term.green }}>$ </span><BlinkCursor /></>}
		</Term>
	);
}

export const automationVariants: Variant[] = [
	{ id: "V01", name: "Slow steady + cursor", tags: ["one-shot", "audio"], Component: V01 },
];
