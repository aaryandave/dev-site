"use client";

import React, { type CSSProperties, type ReactNode } from "react";

export const mono: CSSProperties = {
	fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
};

export function Redacted({
	width = 80,
	className,
}: {
	width?: number | string;
	className?: string;
}) {
	return (
		<span
			className={className}
			style={{
				display: "inline-block",
				width,
				height: "0.9em",
				background: "var(--fg)",
				opacity: 0.85,
				borderRadius: 2,
				verticalAlign: "middle",
				margin: "0 2px",
			}}
		/>
	);
}

export function Frame({
	children,
	style,
}: {
	children: ReactNode;
	style?: CSSProperties;
}) {
	return (
		<div
			style={{
				width: "100%",
				padding: "14px 16px",
				background: "var(--popover)",
				border: "1px solid var(--line)",
				borderRadius: 8,
				boxShadow: "0 12px 28px -16px var(--shadow)",
				color: "var(--fg)",
				fontSize: 12.5,
				lineHeight: 1.5,
				...style,
			}}
		>
			{children}
		</div>
	);
}

export function dot(color: string): CSSProperties {
	return {
		width: 9,
		height: 9,
		borderRadius: "50%",
		background: color,
		display: "inline-block",
	};
}

export function MacChrome({
	title,
	dark,
	children,
}: {
	title: ReactNode;
	dark?: boolean;
	children: ReactNode;
}) {
	return (
		<div
			style={{
				border: `1px solid ${dark ? "#2a2c2f" : "#d4d4d4"}`,
				borderRadius: 8,
				overflow: "hidden",
				boxShadow: "0 6px 18px -10px rgba(0,0,0,0.45)",
				width: "100%",
			}}
		>
			<div
				style={{
					height: 22,
					background: dark ? "#2c2e31" : "#e4e4e4",
					display: "flex",
					alignItems: "center",
					gap: 6,
					padding: "0 10px",
					borderBottom: `1px solid ${dark ? "#1f2123" : "#cfcfcf"}`,
				}}
			>
				<span style={dot("#ff5f57")} />
				<span style={dot("#febc2e")} />
				<span style={dot("#28c840")} />
				<span
					style={{
						marginLeft: "auto",
						marginRight: "auto",
						paddingLeft: 24,
						...mono,
						fontSize: 10,
						color: dark ? "#9a9b9d" : "#7a7a7a",
						letterSpacing: "0.04em",
					}}
				>
					{title}
				</span>
			</div>
			{children}
		</div>
	);
}

// ──────────────── Audio ────────────────
// Shared AudioContext, lazy-initialized. Browsers gate audio behind a user
// gesture; we create on demand and reuse a single context across all clicks
// so we don't pay context-creation cost per keystroke.

let _ctx: AudioContext | null = null;
// Call inside a user-gesture handler (click/pointerdown/keydown) to create and
// resume the shared AudioContext. Browsers gate AudioContext creation and
// playback on a real user activation; hover events don't count.
export function unlockAudio() {
	const ctx = getCtx();
	if (!ctx) return;
	if (ctx.state === "suspended") ctx.resume().catch(() => {});
}
function getCtx(): AudioContext | null {
	if (typeof window === "undefined") return null;
	if (_ctx) return _ctx;
	const w = window as unknown as {
		AudioContext?: typeof AudioContext;
		webkitAudioContext?: typeof AudioContext;
	};
	const Ctx = w.AudioContext || w.webkitAudioContext;
	if (!Ctx) return null;
	try { _ctx = new Ctx(); } catch { return null; }
	return _ctx;
}

function makeNoiseBuffer(ctx: AudioContext, durationSec: number, decayShape = 0.5): AudioBuffer {
	const len = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
	const buf = ctx.createBuffer(1, len, ctx.sampleRate);
	const data = buf.getChannelData(0);
	for (let i = 0; i < len; i++) {
		const env = Math.pow(1 - i / len, 1 / Math.max(0.001, decayShape));
		data[i] = (Math.random() * 2 - 1) * env;
	}
	return buf;
}

// Realistic mechanical key click: filtered noise burst (the "tick") + brief
// low sine thump (the keycap "thock"). Two short layers ~20ms total so they
// don't bleed into the next character.
export function playKeyClick(soundEnabled: boolean) {
	if (!soundEnabled) return;
	const ctx = getCtx();
	if (!ctx) return;
	if (ctx.state === "suspended") ctx.resume().catch(() => {});
	const t = ctx.currentTime;
	const master = ctx.createGain();
	master.gain.value = 0.55;
	master.connect(ctx.destination);

	const noise = ctx.createBufferSource();
	noise.buffer = makeNoiseBuffer(ctx, 0.018, 0.28);
	const noiseFilt = ctx.createBiquadFilter();
	noiseFilt.type = "bandpass";
	noiseFilt.frequency.value = 3200 + Math.random() * 900;
	noiseFilt.Q.value = 2.2;
	const noiseGain = ctx.createGain();
	noiseGain.gain.setValueAtTime(0.16, t);
	noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.018);
	noise.connect(noiseFilt).connect(noiseGain).connect(master);
	noise.start(t);

	const body = ctx.createOscillator();
	body.type = "sine";
	body.frequency.setValueAtTime(220 + Math.random() * 40, t);
	body.frequency.exponentialRampToValueAtTime(140, t + 0.03);
	const bodyGain = ctx.createGain();
	bodyGain.gain.setValueAtTime(0.018, t);
	bodyGain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
	body.connect(bodyGain).connect(master);
	body.start(t);
	body.stop(t + 0.06);
}

// Confetti popper: a crack + downward-swept noise (the "pfft" of streamers).
export function playConfettiPop(soundEnabled: boolean) {
	if (!soundEnabled) return;
	const ctx = getCtx();
	if (!ctx) return;
	if (ctx.state === "suspended") ctx.resume().catch(() => {});
	const t = ctx.currentTime;
	const master = ctx.createGain();
	master.gain.value = 0.12;
	master.connect(ctx.destination);

	const noise = ctx.createBufferSource();
	noise.buffer = makeNoiseBuffer(ctx, 0.55, 1.2);
	const filt = ctx.createBiquadFilter();
	filt.type = "lowpass";
	filt.frequency.setValueAtTime(7500, t);
	filt.frequency.exponentialRampToValueAtTime(450, t + 0.45);
	const noiseGain = ctx.createGain();
	noiseGain.gain.setValueAtTime(0.12, t);
	noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
	noise.connect(filt).connect(noiseGain).connect(master);
	noise.start(t);

	const crack = ctx.createOscillator();
	crack.type = "triangle";
	crack.frequency.setValueAtTime(1400, t);
	crack.frequency.exponentialRampToValueAtTime(180, t + 0.08);
	const crackGain = ctx.createGain();
	crackGain.gain.setValueAtTime(0.13, t);
	crackGain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
	crack.connect(crackGain).connect(master);
	crack.start(t);
	crack.stop(t + 0.12);
}

// Clean tone for non-realistic chirps (radar pings, etc).
export function playBeep(freq = 800, duration = 0.08, type: OscillatorType = "sine") {
	const ctx = getCtx();
	if (!ctx) return;
	if (ctx.state === "suspended") ctx.resume().catch(() => {});
	const t = ctx.currentTime;
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	osc.type = type;
	osc.frequency.value = freq;
	gain.gain.value = 0.04;
	osc.connect(gain).connect(ctx.destination);
	osc.start(t);
	gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
	osc.stop(t + duration);
}

// Aliases preserved so existing variants don't break.
export function playClick(soundEnabled: boolean) { playKeyClick(soundEnabled); }
export function playPop(soundEnabled: boolean) { playConfettiPop(soundEnabled); }
export function playDing(soundEnabled: boolean, freq = 1320) {
	if (!soundEnabled) return;
	playBeep(freq, 0.12, "sine");
}
