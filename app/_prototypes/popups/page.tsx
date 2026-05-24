import type { CSSProperties, ReactNode } from "react";

const palette = {
	bg: "#f3eadc",
	fg: "#342a22",
	muted: "#74675b",
	soft: "#aa9d8f",
	line: "rgba(52, 42, 34, 0.16)",
	lineSoft: "rgba(52, 42, 34, 0.08)",
	accent: "#a98754",
	surface: "rgba(252, 247, 238, 0.78)",
	popover: "rgba(254, 249, 241, 0.96)",
	shadow: "rgba(71, 50, 26, 0.14)",
	fleck: "rgba(118, 89, 55, 0.13)",
};

// Real terminal palette — used inside the card-within-card "terminal" blocks
const term = {
	bg: "#0e0c10",
	chrome: "#1a1620",
	border: "#26222c",
	text: "#dcd6cc",
	dim: "#6b6571",
	green: "#8fd47a",
	cyan: "#74c7d4",
	yellow: "#e4c97a",
	red: "#df7a7a",
	magenta: "#c690d4",
	blue: "#7aa5df",
	accent: "#d4a86a",
};

const shellStyle: CSSProperties = {
	minHeight: "100vh",
	background: palette.bg,
	color: palette.fg,
	fontFamily:
		'"SF Pro Display", "Helvetica Neue", ui-sans-serif, system-ui, sans-serif',
	padding: "64px 48px 96px",
};

const introStyle: CSSProperties = { maxWidth: 720, margin: "0 auto 64px" };
const sectionStyle: CSSProperties = {
	maxWidth: 1280,
	margin: "0 auto 72px",
	paddingTop: 32,
	borderTop: `1px solid ${palette.line}`,
};
const sectionHeader: CSSProperties = {
	display: "flex",
	alignItems: "baseline",
	gap: 16,
	marginBottom: 24,
};
const anchorWord: CSSProperties = {
	fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
	fontSize: 22,
	letterSpacing: "-0.01em",
	color: palette.fg,
	borderBottom: `1px dotted ${palette.soft}`,
	paddingBottom: 2,
};
const sectionSub: CSSProperties = {
	fontSize: 13,
	color: palette.muted,
	fontStyle: "italic",
};
const grid: CSSProperties = {
	display: "grid",
	gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
	gap: 20,
	alignItems: "start",
};
const popoverBase: CSSProperties = {
	background: palette.popover,
	border: `1px solid ${palette.line}`,
	borderRadius: 10,
	boxShadow: `0 18px 40px -16px ${palette.shadow}`,
	padding: "16px 18px",
	fontSize: 13.5,
	lineHeight: 1.55,
	color: palette.fg,
	position: "relative",
	overflow: "hidden",
	backdropFilter: "blur(20px)",
};
const variantTag: CSSProperties = {
	position: "absolute",
	top: 8,
	right: 10,
	fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
	fontSize: 10,
	color: palette.soft,
	letterSpacing: "0.04em",
	textTransform: "uppercase",
};
const mono: CSSProperties = {
	fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
	fontSize: 12,
};

function Card({
	variant,
	children,
	style,
}: {
	variant: string;
	children: ReactNode;
	style?: CSSProperties;
}) {
	return (
		<div style={{ ...popoverBase, ...style }}>
			<span style={variantTag}>{variant}</span>
			{children}
		</div>
	);
}

// ───────── Terminal (card-within-card) ─────────
function Terminal({
	title,
	children,
	tight,
}: {
	title?: string;
	children: ReactNode;
	tight?: boolean;
}) {
	return (
		<div
			style={{
				background: term.bg,
				border: `1px solid ${term.border}`,
				borderRadius: 6,
				overflow: "hidden",
				boxShadow: "0 6px 18px -10px rgba(0,0,0,0.45)",
				margin: tight ? "4px 0" : "8px 0",
			}}
		>
			<div
				style={{
					height: 22,
					background: term.chrome,
					display: "flex",
					alignItems: "center",
					gap: 6,
					padding: "0 10px",
					borderBottom: `1px solid ${term.border}`,
				}}
			>
				<span
					style={{
						width: 9,
						height: 9,
						borderRadius: "50%",
						background: "#ff5f57",
					}}
				/>
				<span
					style={{
						width: 9,
						height: 9,
						borderRadius: "50%",
						background: "#febc2e",
					}}
				/>
				<span
					style={{
						width: 9,
						height: 9,
						borderRadius: "50%",
						background: "#28c840",
					}}
				/>
				{title ? (
					<span
						style={{
							marginLeft: "auto",
							marginRight: "auto",
							paddingLeft: 24,
							fontFamily:
								"ui-monospace, SFMono-Regular, Menlo, monospace",
							fontSize: 10,
							color: term.dim,
							letterSpacing: "0.04em",
						}}
					>
						{title}
					</span>
				) : null}
			</div>
			<pre
				style={{
					margin: 0,
					padding: "10px 12px",
					fontFamily:
						"ui-monospace, SFMono-Regular, Menlo, monospace",
					fontSize: 11.5,
					lineHeight: 1.65,
					color: term.text,
					whiteSpace: "pre-wrap",
				}}
			>
				{children}
			</pre>
		</div>
	);
}

const C = {
	g: (c: ReactNode) => <span style={{ color: term.green }}>{c}</span>,
	c: (c: ReactNode) => <span style={{ color: term.cyan }}>{c}</span>,
	y: (c: ReactNode) => <span style={{ color: term.yellow }}>{c}</span>,
	r: (c: ReactNode) => <span style={{ color: term.red }}>{c}</span>,
	m: (c: ReactNode) => <span style={{ color: term.magenta }}>{c}</span>,
	b: (c: ReactNode) => <span style={{ color: term.blue }}>{c}</span>,
	a: (c: ReactNode) => <span style={{ color: term.accent }}>{c}</span>,
	d: (c: ReactNode) => <span style={{ color: term.dim }}>{c}</span>,
};

function TermRedacted({ width = 90 }: { width?: number }) {
	return (
		<span
			style={{
				display: "inline-block",
				width,
				height: "0.85em",
				background: term.text,
				opacity: 0.85,
				borderRadius: 2,
				verticalAlign: "middle",
				margin: "0 2px",
			}}
		/>
	);
}

function Redacted({ width = 80 }: { width?: number }) {
	return (
		<span
			style={{
				display: "inline-block",
				width,
				height: "0.9em",
				background: palette.fg,
				borderRadius: 2,
				verticalAlign: "middle",
				margin: "0 2px",
			}}
		/>
	);
}

function PhotoPlaceholder({
	label,
	ratio = "16 / 10",
}: {
	label: string;
	ratio?: string;
}) {
	return (
		<div
			style={{
				width: "100%",
				aspectRatio: ratio,
				background: `repeating-linear-gradient(45deg, ${palette.fleck}, ${palette.fleck} 6px, transparent 6px, transparent 12px)`,
				border: `1px dashed ${palette.soft}`,
				borderRadius: 6,
				display: "grid",
				placeItems: "center",
				color: palette.muted,
				fontSize: 11,
				fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
				textAlign: "center",
				padding: 8,
			}}
		>
			[ {label} ]
		</div>
	);
}

const logoChip = (): CSSProperties => ({
	padding: "4px 10px",
	border: `1px solid ${palette.line}`,
	borderRadius: 4,
	fontSize: 11,
	fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
	color: palette.muted,
	letterSpacing: "0.02em",
});

export default function PopoverShowcase() {
	return (
		<main style={shellStyle}>
			<header style={introStyle}>
				<p style={{ ...mono, color: palette.muted, marginBottom: 8 }}>
					prototypes / popups · v2
				</p>
				<h1
					style={{
						fontSize: 28,
						margin: 0,
						letterSpacing: "-0.02em",
						fontWeight: 500,
					}}
				>
					Popover variants — review board
				</h1>
				<p
					style={{
						marginTop: 12,
						color: palette.muted,
						fontSize: 14,
						lineHeight: 1.6,
					}}
				>
					Six variants per anchor. Terminal blocks use a real terminal palette
					(card-within-card). Photo placeholders marked in brackets.
				</p>
			</header>

			{/* ═════════ APPLE ═════════ */}
			<section style={sectionStyle}>
				<div style={sectionHeader}>
					<span style={anchorWord}>Apple</span>
					<span style={sectionSub}>current role · secrets stay secret</span>
				</div>
				<div style={grid}>
					{/* A · redacted memo (kept, upgraded) */}
					<Card variant="A · redacted memo">
						<div
							style={{
								padding: "10px 12px",
								background: palette.surface,
								border: `1px solid ${palette.lineSoft}`,
								borderRadius: 6,
								...mono,
								fontSize: 11,
								lineHeight: 1.7,
							}}
						>
							<div style={{ color: palette.muted, marginBottom: 6 }}>
								// internal memo · 2025-Q3
							</div>
							<div>
								<span style={{ color: palette.muted }}>from: </span>
								<Redacted width={70} />
							</div>
							<div>
								<span style={{ color: palette.muted }}>to: </span>
								agentic-sdlc team
							</div>
							<div>
								<span style={{ color: palette.muted }}>re: </span>
								<Redacted width={120} />
							</div>
							<div
								style={{
									marginTop: 6,
									paddingTop: 6,
									borderTop: `1px dashed ${palette.lineSoft}`,
								}}
							>
								scope: <Redacted width={140} />
								<br />
								owners: <Redacted width={90} />
								<br />
								notes: <Redacted width={170} />
							</div>
						</div>
						<p
							style={{
								margin: "10px 0 0",
								fontSize: 12,
								color: palette.muted,
							}}
						>
							Apple&apos;s secrets stay secret 🤫
						</p>
					</Card>

					{/* B · terminal status (kept, upgraded to real terminal) */}
					<Card variant="B · terminal status">
						<Terminal title="apple-internal — zsh">
							{C.g("aaryan@apple")} {C.d("~")} ${" "}
							{C.c("apple")} --status
							{"\n"}
							{C.d("→")} agentic-sdlc{"      "}
							{C.g("● active")}
							{"\n"}
							{C.d("→")} platform-services{" "}
							{C.g("● active")}
							{"\n"}
							{C.d("→")} <TermRedacted width={120} />
							{"\n"}
							{C.d("→")} <TermRedacted width={90} />
							{"\n"}
							{C.y("!")} no further comment.
						</Terminal>
						<p
							style={{
								margin: "6px 0 0",
								fontSize: 12,
								color: palette.muted,
							}}
						>
							🤫 secrets stay secret.
						</p>
					</Card>

					{/* C · NEW · git log redacted */}
					<Card variant="C · git log">
						<Terminal title="git log --oneline">
							{C.y("a1b2c3d")} {C.g("(HEAD → main)")}{" "}
							<TermRedacted width={140} />
							{"\n"}
							{C.y("e4f5g6h")} feat: agent orchestration scaffolding{"\n"}
							{C.y("i7j8k9l")} <TermRedacted width={120} />
							{"\n"}
							{C.y("m0n1o2p")} chore: bump runtime{"\n"}
							{C.y("q3r4s5t")} <TermRedacted width={160} />
							{"\n"}
							{C.d("// 47 commits redacted")}
						</Terminal>
						<p
							style={{ margin: "6px 0 0", fontSize: 12, color: palette.muted }}
						>
							Most of the changelog stays internal.
						</p>
					</Card>

					{/* D · NEW · CI build pipeline */}
					<Card variant="D · build pipeline">
						<div style={{ display: "grid", gap: 6, marginBottom: 8 }}>
							{[
								["lint", "green", "1.2s"],
								["typecheck", "green", "3.4s"],
								["agent eval · ████████", "yellow", "redacted"],
								["deploy · ██████", "yellow", "redacted"],
								["ship", "green", "ok"],
							].map(([name, status, time]) => (
								<div
									key={name}
									style={{
										display: "flex",
										alignItems: "center",
										gap: 10,
										padding: "6px 10px",
										background: palette.surface,
										border: `1px solid ${palette.lineSoft}`,
										borderRadius: 4,
										...mono,
										fontSize: 11,
									}}
								>
									<span
										style={{
											width: 7,
											height: 7,
											borderRadius: "50%",
											background:
												status === "green"
													? "#5fa55a"
													: status === "yellow"
													? palette.accent
													: "#c97070",
										}}
									/>
									<span
										style={{
											flex: 1,
											color: name.includes("█")
												? palette.fg
												: palette.muted,
										}}
									>
										{name}
									</span>
									<span style={{ color: palette.soft, fontSize: 10 }}>
										{time}
									</span>
								</div>
							))}
						</div>
						<p style={{ margin: 0, fontSize: 12, color: palette.muted }}>
							CI passes. The interesting stages stay private.
						</p>
					</Card>

					{/* E · NEW · internal Slack channel */}
					<Card variant="E · internal channel">
						<div
							style={{
								padding: "10px 12px",
								background: palette.surface,
								border: `1px solid ${palette.lineSoft}`,
								borderRadius: 6,
							}}
						>
							<div
								style={{
									...mono,
									fontSize: 11,
									color: palette.accent,
									marginBottom: 8,
								}}
							>
								#agent-platform
							</div>
							<div style={{ fontSize: 12, lineHeight: 1.6 }}>
								<div>
									<strong>aaryan</strong>{" "}
									<span style={{ color: palette.soft, fontSize: 10 }}>
										2:14 PM
									</span>
									<br />
									<span style={{ color: palette.muted }}>
										wired up <Redacted width={70} /> — should unblock{" "}
										<Redacted width={50} />
									</span>
								</div>
								<div style={{ marginTop: 6 }}>
									<strong>
										<Redacted width={60} />
									</strong>{" "}
									<span style={{ color: palette.soft, fontSize: 10 }}>
										2:16 PM
									</span>
									<br />
									<span style={{ color: palette.muted }}>
										<Redacted width={150} />
									</span>
								</div>
							</div>
						</div>
						<p
							style={{ margin: "8px 0 0", fontSize: 12, color: palette.muted }}
						>
							Most of the day looks like this. 🤫
						</p>
					</Card>

					{/* F · NEW · macOS lock screen */}
					<Card variant="F · lock screen">
						<div
							style={{
								background: `linear-gradient(160deg, ${palette.fg}, #1a1410)`,
								borderRadius: 8,
								padding: "18px 14px",
								color: palette.bg,
								position: "relative",
								minHeight: 120,
							}}
						>
							<div
								style={{
									fontSize: 11,
									...mono,
									opacity: 0.7,
									letterSpacing: "0.04em",
								}}
							>
								Tuesday · Sep 23
							</div>
							<div
								style={{
									fontSize: 30,
									fontWeight: 200,
									letterSpacing: "-0.02em",
									marginTop: 2,
								}}
							>
								2:47
							</div>
							<div
								style={{
									marginTop: 10,
									padding: "8px 10px",
									background: "rgba(255,255,255,0.1)",
									borderRadius: 6,
									backdropFilter: "blur(6px)",
									fontSize: 11,
								}}
							>
								<div style={{ ...mono, opacity: 0.6, fontSize: 9 }}>
									APPLE INTERNAL · now
								</div>
								<div style={{ marginTop: 3 }}>
									1 notification ·{" "}
									<span style={{ opacity: 0.5 }}>locked</span>
								</div>
							</div>
						</div>
					</Card>
				</div>
			</section>

			{/* ═════════ PURDUE ═════════ */}
			<section style={sectionStyle}>
				<div style={sectionHeader}>
					<span style={anchorWord}>Purdue</span>
					<span style={sectionSub}>B.S. CS · three years · 2022 – 2025</span>
				</div>
				<div style={grid}>
					{/* A · mini transcript (kept, upgraded with grades) */}
					<Card variant="A · mini transcript">
						<div
							style={{
								padding: "10px 12px",
								background: palette.surface,
								border: `1px solid ${palette.lineSoft}`,
								borderRadius: 6,
								...mono,
								fontSize: 11.5,
								lineHeight: 1.95,
							}}
						>
							<div style={{ display: "flex", justifyContent: "space-between" }}>
								<span>CS 381 · algorithms</span>
								<span style={{ color: palette.accent }}>A</span>
							</div>
							<div style={{ display: "flex", justifyContent: "space-between" }}>
								<span>CS 373 · ML</span>
								<span style={{ color: palette.accent }}>A</span>
							</div>
							<div style={{ display: "flex", justifyContent: "space-between" }}>
								<span>CS 348 · databases</span>
								<span style={{ color: palette.accent }}>A</span>
							</div>
							<div style={{ display: "flex", justifyContent: "space-between" }}>
								<span>CS 471 · AI</span>
								<span style={{ color: palette.accent }}>A</span>
							</div>
							<div
								style={{
									marginTop: 6,
									paddingTop: 6,
									borderTop: `1px solid ${palette.lineSoft}`,
									display: "flex",
									justifyContent: "space-between",
								}}
							>
								<span>B.S. CS · Machine Intelligence</span>
								<span style={{ color: palette.accent }}>✓</span>
							</div>
							<div style={{ display: "flex", justifyContent: "space-between" }}>
								<span style={{ color: palette.muted }}>4-year program</span>
								<span style={{ color: palette.accent }}>3 yrs</span>
							</div>
						</div>
					</Card>

					{/* B · diploma (kept, upgraded) */}
					<Card variant="B · diploma">
						<div
							style={{
								padding: 14,
								border: `1px solid ${palette.lineSoft}`,
								borderRadius: 6,
								background: palette.surface,
								textAlign: "center",
							}}
						>
							<div
								style={{
									fontFamily: "Georgia, serif",
									fontSize: 11,
									color: palette.muted,
									letterSpacing: "0.15em",
									textTransform: "uppercase",
								}}
							>
								Purdue University
							</div>
							<div
								style={{
									width: 44,
									height: 44,
									borderRadius: "50%",
									border: `2px solid ${palette.accent}`,
									display: "grid",
									placeItems: "center",
									margin: "8px auto",
									color: palette.accent,
									fontFamily: "Georgia, serif",
									fontStyle: "italic",
									fontSize: 22,
								}}
							>
								P
							</div>
							<div
								style={{
									fontFamily: "Georgia, serif",
									fontSize: 16,
									fontStyle: "italic",
								}}
							>
								Bachelor of Science
							</div>
							<div
								style={{
									fontSize: 11.5,
									color: palette.muted,
									marginTop: 4,
								}}
							>
								Computer Science · Machine Intelligence
							</div>
							<div
								style={{
									fontSize: 10,
									color: palette.soft,
									...mono,
									marginTop: 8,
									letterSpacing: "0.04em",
								}}
							>
								CONFERRED · MAY 2025
							</div>
						</div>
					</Card>

					{/* C · NEW · course catalog grid */}
					<Card variant="C · course catalog">
						<div
							style={{
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: 6,
							}}
						>
							{[
								["CS 381", "algorithms · Valiant", true],
								["CS 373", "machine learning", true],
								["CS 471", "intro to AI", false],
								["CS 348", "databases", false],
								["CS 354", "operating systems", false],
								["CS 590", "research · eLab", true],
							].map(([code, name, star]) => (
								<div
									key={code as string}
									style={{
										padding: "8px 10px",
										background: star ? palette.surface : "transparent",
										border: `1px solid ${
											star ? palette.line : palette.lineSoft
										}`,
										borderRadius: 4,
										...mono,
										fontSize: 10.5,
									}}
								>
									<div
										style={{
											color: star ? palette.accent : palette.fg,
											fontSize: 11,
										}}
									>
										{star ? "★ " : ""}
										{code}
									</div>
									<div style={{ color: palette.muted, fontSize: 10 }}>
										{name}
									</div>
								</div>
							))}
						</div>
						<p style={{ margin: "10px 0 0", fontSize: 11.5, color: palette.muted }}>
							The ones with stars actually changed how I think.
						</p>
					</Card>

					{/* D · NEW · semester credit load (the gauntlet) */}
					<Card variant="D · credit load">
						<div
							style={{
								fontSize: 11,
								color: palette.muted,
								...mono,
								marginBottom: 8,
							}}
						>
							credits per semester
						</div>
						<div style={{ display: "grid", gap: 4 }}>
							{[
								["F22", 16],
								["S23", 21],
								["F23", 18],
								["S24", 18],
								["F24", 17],
								["S25", 15],
							].map(([sem, credits]) => (
								<div
									key={sem as string}
									style={{
										display: "grid",
										gridTemplateColumns: "32px 1fr 28px",
										gap: 8,
										alignItems: "center",
										fontSize: 10.5,
										...mono,
									}}
								>
									<span style={{ color: palette.muted }}>{sem}</span>
									<div
										style={{
											height: 8,
											background: palette.lineSoft,
											borderRadius: 2,
											overflow: "hidden",
										}}
									>
										<div
											style={{
												height: "100%",
												width: `${((credits as number) / 24) * 100}%`,
												background:
													credits === 21 ? palette.accent : palette.fg,
											}}
										/>
									</div>
									<span
										style={{
											color: credits === 21 ? palette.accent : palette.fg,
											textAlign: "right",
										}}
									>
										{credits}
									</span>
								</div>
							))}
						</div>
						<p style={{ margin: "10px 0 0", fontSize: 11.5, color: palette.muted }}>
							Spring 23 was the transfer-to-CS sprint. + 40 hrs/wk on a dance
							team.
						</p>
					</Card>

					{/* E · NEW · class registration terminal */}
					<Card variant="E · registration">
						<Terminal title="purdue · myCourses">
							{C.g("$")} purdue register{" "}
							{C.c("--major")} cs{" "}
							{C.c("--concentration")} machine-intelligence
							{"\n"}
							{C.d("→ checking prerequisites…")}
							{"\n"}
							{C.g("✓")} CS 251{"\n"}
							{C.g("✓")} CS 252{"\n"}
							{C.g("✓")} CS 373{"\n"}
							{C.y("!")} CS 381 {C.d("waitlist (12)")}
							{"\n"}
							{C.g("✓")} CS 471{"\n"}
							{C.g("→")} registration{" "}
							{C.g("complete")}{" "}
							<span style={{ color: term.dim }}>· grad 05/2025</span>
						</Terminal>
					</Card>

					{/* F · NEW · Boilermaker bus ticket */}
					<Card variant="F · bus ticket">
						<div
							style={{
								border: `1px dashed ${palette.soft}`,
								borderRadius: 6,
								padding: "12px 14px",
								background: palette.surface,
								...mono,
								fontSize: 11,
							}}
						>
							<div
								style={{
									display: "flex",
									justifyContent: "space-between",
									color: palette.muted,
									fontSize: 9.5,
									letterSpacing: "0.1em",
									marginBottom: 8,
								}}
							>
								<span>BOILERMAKER SPECIAL</span>
								<span>★★★</span>
							</div>
							<div
								style={{
									display: "grid",
									gridTemplateColumns: "1fr auto 1fr",
									gap: 8,
									alignItems: "center",
								}}
							>
								<div>
									<div style={{ fontSize: 9, color: palette.muted }}>
										DEP
									</div>
									<div style={{ fontSize: 13, color: palette.fg }}>
										08/2022
									</div>
								</div>
								<div style={{ color: palette.accent }}>→</div>
								<div style={{ textAlign: "right" }}>
									<div style={{ fontSize: 9, color: palette.muted }}>
										ARR
									</div>
									<div style={{ fontSize: 13, color: palette.fg }}>
										05/2025
									</div>
								</div>
							</div>
							<div
								style={{
									marginTop: 10,
									paddingTop: 8,
									borderTop: `1px dashed ${palette.lineSoft}`,
									fontSize: 10,
									color: palette.muted,
									display: "flex",
									justifyContent: "space-between",
								}}
							>
								<span>passenger: a. dave</span>
								<span style={{ color: palette.accent }}>
									EARLY · 1 yr saved
								</span>
							</div>
						</div>
					</Card>
				</div>
			</section>

			{/* ═════════ APL ═════════ */}
			<section style={sectionStyle}>
				<div style={sectionHeader}>
					<span style={anchorWord}>APL</span>
					<span style={sectionSub}>tactical intel · CV + scraping</span>
				</div>
				<div style={grid}>
					{/* A · CV bounding boxes (kept) */}
					<Card variant="A · CV detection">
						<div style={{ position: "relative", marginBottom: 10 }}>
							<PhotoPlaceholder label="frame · sample" ratio="16 / 9" />
							<div
								style={{
									position: "absolute",
									top: "18%",
									left: "12%",
									width: "32%",
									height: "44%",
									border: `1.5px solid ${palette.accent}`,
									borderRadius: 2,
								}}
							>
								<span
									style={{
										position: "absolute",
										top: -16,
										left: 0,
										fontSize: 9,
										...mono,
										color: palette.accent,
										background: palette.popover,
										padding: "1px 4px",
									}}
								>
									[REDACTED] 0.97
								</span>
							</div>
							<div
								style={{
									position: "absolute",
									top: "30%",
									left: "55%",
									width: "28%",
									height: "36%",
									border: `1.5px solid ${palette.fg}`,
									borderRadius: 2,
								}}
							>
								<span
									style={{
										position: "absolute",
										top: -16,
										left: 0,
										fontSize: 9,
										...mono,
										color: palette.fg,
										background: palette.popover,
										padding: "1px 4px",
									}}
								>
									vessel 0.94
								</span>
							</div>
						</div>
						<p style={{ margin: 0, fontSize: 12, color: palette.muted }}>
							Semantic segmentation w/ SAM. One project under NDA.
						</p>
					</Card>

					{/* B · scraper log (kept, upgraded to real terminal) */}
					<Card variant="B · scraper log">
						<Terminal title="scraper.py · live">
							{C.d("[14:02:11]")} fetched{" "}
							{C.y("1,247")} articles{"\n"}
							{C.d("[14:02:14]")} parsed{" "}
							{C.y("1,201")} entities{"\n"}
							{C.d("[14:02:31]")} supply-chain signals:{" "}
							{C.g("18")}
							{"\n"}
							{C.d("[14:03:02]")}{" "}
							{C.b("→")} <TermRedacted width={150} />
							{"\n"}
							{C.d("[14:03:48]")}{" "}
							{C.b("→")} <TermRedacted width={120} />
							{"\n"}
							{C.d("[14:04:23]")}{" "}
							{C.g("✓ done")} · Δ ={" "}
							{C.c("4m 12s")}
						</Terminal>
					</Card>

					{/* C · NDA badge (kept, upgraded with clearance tiers) */}
					<Card variant="C · project access">
						<div style={{ display: "grid", gap: 6 }}>
							{[
								["P-001 · web scraping pipeline", "open", "PUBLIC"],
								["P-002 · supply chain analytics", "open", "PUBLIC"],
								["P-014 · semantic segmentation", "nda", "RESTRICTED"],
								["P-019 · ████████████", "nda", "RESTRICTED"],
							].map(([name, status, level]) => (
								<div
									key={name}
									style={{
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										padding: "8px 10px",
										border: `1px solid ${
											status === "open" ? palette.line : palette.lineSoft
										}`,
										borderRadius: 4,
										...mono,
										fontSize: 11,
										color: status === "open" ? palette.fg : palette.muted,
									}}
								>
									<span>{name}</span>
									<span
										style={{
											fontSize: 9,
											padding: "2px 6px",
											borderRadius: 2,
											background:
												status === "open"
													? "rgba(95, 165, 90, 0.15)"
													: "rgba(169, 135, 84, 0.18)",
											color:
												status === "open" ? "#5fa55a" : palette.accent,
											letterSpacing: "0.05em",
										}}
									>
										{level}
									</span>
								</div>
							))}
						</div>
					</Card>

					{/* D · NEW · SAM segmentation mask */}
					<Card variant="D · SAM masks">
						<div style={{ position: "relative", marginBottom: 10 }}>
							<PhotoPlaceholder label="frame · pre-segmentation" ratio="16 / 9" />
							<div
								style={{
									position: "absolute",
									top: "20%",
									left: "15%",
									width: "30%",
									height: "44%",
									background: `radial-gradient(ellipse at center, ${palette.accent}66, ${palette.accent}22 70%, transparent)`,
									borderRadius: "50%",
									filter: "blur(2px)",
								}}
							/>
							<div
								style={{
									position: "absolute",
									top: "32%",
									left: "52%",
									width: "26%",
									height: "36%",
									background: `radial-gradient(ellipse at center, #7a9fc966, #7a9fc922 70%, transparent)`,
									borderRadius: "50%",
									filter: "blur(2px)",
								}}
							/>
							<div
								style={{
									position: "absolute",
									top: "55%",
									left: "30%",
									width: "20%",
									height: "28%",
									background: `radial-gradient(ellipse at center, #c47a9f66, #c47a9f22 70%, transparent)`,
									borderRadius: "50%",
									filter: "blur(2px)",
								}}
							/>
						</div>
						<div
							style={{
								display: "flex",
								gap: 10,
								fontSize: 10,
								...mono,
								color: palette.muted,
							}}
						>
							<span>
								<span
									style={{
										display: "inline-block",
										width: 8,
										height: 8,
										background: palette.accent,
										borderRadius: 2,
										marginRight: 4,
									}}
								/>
								[REDACTED]
							</span>
							<span>
								<span
									style={{
										display: "inline-block",
										width: 8,
										height: 8,
										background: "#7a9fc9",
										borderRadius: 2,
										marginRight: 4,
									}}
								/>
								vessel
							</span>
							<span>
								<span
									style={{
										display: "inline-block",
										width: 8,
										height: 8,
										background: "#c47a9f",
										borderRadius: 2,
										marginRight: 4,
									}}
								/>
								buoy
							</span>
						</div>
					</Card>

					{/* E · NEW · APL ID badge */}
					<Card variant="E · ID badge">
						<div
							style={{
								background: palette.surface,
								border: `1px solid ${palette.line}`,
								borderRadius: 6,
								padding: 12,
								display: "flex",
								gap: 12,
							}}
						>
							<div style={{ width: 56, flexShrink: 0 }}>
								<PhotoPlaceholder label="me" ratio="3 / 4" />
							</div>
							<div style={{ minWidth: 0, flex: 1 }}>
								<div
									style={{
										fontSize: 9,
										color: palette.muted,
										...mono,
										letterSpacing: "0.1em",
									}}
								>
									JOHNS HOPKINS APL
								</div>
								<div style={{ fontSize: 13, fontWeight: 500, marginTop: 4 }}>
									Aaryan Dave
								</div>
								<div style={{ fontSize: 10.5, color: palette.muted }}>
									Tactical Intelligence Systems
								</div>
								<div
									style={{
										marginTop: 6,
										fontSize: 9,
										...mono,
										color: palette.accent,
									}}
								>
									ML INTERN → PART-TIME
								</div>
								<div
									style={{
										marginTop: 8,
										height: 18,
										background: `repeating-linear-gradient(90deg, ${palette.fg}, ${palette.fg} 1px, transparent 1px, transparent 3px)`,
										opacity: 0.4,
									}}
								/>
							</div>
						</div>
					</Card>

					{/* F · NEW · intel dashboard */}
					<Card variant="F · intel board">
						<div
							style={{
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: 6,
							}}
						>
							{[
								["feed · web", "live", "1.2k/m"],
								["feed · social", "live", "847/m"],
								["model · ████", "redacted", "—"],
								["pipeline · cv", "live", "ok"],
							].map(([name, status, rate]) => (
								<div
									key={name}
									style={{
										padding: "8px 10px",
										background: palette.surface,
										border: `1px solid ${palette.lineSoft}`,
										borderRadius: 4,
										...mono,
										fontSize: 10,
									}}
								>
									<div
										style={{
											display: "flex",
											alignItems: "center",
											gap: 5,
										}}
									>
										<span
											style={{
												width: 6,
												height: 6,
												borderRadius: "50%",
												background:
													status === "live" ? "#5fa55a" : palette.soft,
											}}
										/>
										<span style={{ color: palette.fg }}>{name}</span>
									</div>
									<div
										style={{
											fontSize: 9,
											color: palette.muted,
											marginTop: 3,
										}}
									>
										{rate}
									</div>
								</div>
							))}
						</div>
						<p
							style={{ margin: "10px 0 0", fontSize: 11.5, color: palette.muted }}
						>
							Real-time supply-chain analytics from public sources.
						</p>
					</Card>
				</div>
			</section>

			{/* ═════════ MARRIOTT ═════════ */}
			<section style={sectionStyle}>
				<div style={sectionHeader}>
					<span style={anchorWord}>Marriott</span>
					<span style={sectionSub}>platform eng · CEO 1-on-1</span>
				</div>
				<div style={grid}>
					{/* A · photo with CEO (kept) */}
					<Card variant="A · photo · CEO">
						<PhotoPlaceholder label="photo · me + Marriott CEO" />
						<p style={{ margin: "10px 0 0", fontSize: 12.5, color: palette.fg }}>
							Discussed AI 1-on-1 with the CEO.
						</p>
						<p style={{ margin: "4px 0 0", fontSize: 11, color: palette.muted }}>
							Intern → part-time · Platform Engineering
						</p>
					</Card>

					{/* B · hotel keycard (kept) */}
					<Card variant="B · keycard">
						<div
							style={{
								background: `linear-gradient(135deg, ${palette.fg}, ${palette.accent})`,
								borderRadius: 8,
								padding: "16px 14px",
								color: palette.bg,
								position: "relative",
								marginBottom: 10,
								aspectRatio: "85.6 / 53.98",
							}}
						>
							<div
								style={{
									...mono,
									fontSize: 9,
									letterSpacing: "0.1em",
									opacity: 0.7,
								}}
							>
								MARRIOTT · INTERNAL
							</div>
							<div style={{ ...mono, fontSize: 13, marginTop: 18 }}>
								PLATFORM ENGINEERING
							</div>
							<div
								style={{
									position: "absolute",
									bottom: 12,
									right: 14,
									width: 28,
									height: 20,
									background: "rgba(255,255,255,0.25)",
									borderRadius: 3,
								}}
							/>
						</div>
						<p style={{ margin: 0, fontSize: 12, color: palette.muted }}>
							Built the agentic-tooling platform.
						</p>
					</Card>

					{/* C · NEW · calendar invite */}
					<Card variant="C · calendar invite">
						<div
							style={{
								padding: 12,
								background: palette.surface,
								border: `1px solid ${palette.line}`,
								borderLeft: `3px solid ${palette.accent}`,
								borderRadius: 4,
							}}
						>
							<div
								style={{
									fontSize: 10,
									color: palette.muted,
									...mono,
									letterSpacing: "0.06em",
								}}
							>
								TUE · OCT 22
							</div>
							<div style={{ fontSize: 14, fontWeight: 500, marginTop: 4 }}>
								AI 1:1 — Aaryan ↔ CEO
							</div>
							<div style={{ fontSize: 11, color: palette.muted, marginTop: 4 }}>
								3:00 – 3:30 PM · Marriott HQ
							</div>
							<div
								style={{
									marginTop: 10,
									display: "flex",
									gap: 6,
									flexWrap: "wrap",
								}}
							>
								<div
									style={{
										width: 22,
										height: 22,
										borderRadius: "50%",
										background: palette.fleck,
										border: `1px dashed ${palette.soft}`,
									}}
								/>
								<div
									style={{
										width: 22,
										height: 22,
										borderRadius: "50%",
										background: palette.fleck,
										border: `1px dashed ${palette.soft}`,
									}}
								/>
								<span style={{ fontSize: 11, color: palette.muted, alignSelf: "center" }}>
									2 attendees
								</span>
							</div>
						</div>
						<p
							style={{ margin: "8px 0 0", fontSize: 11.5, color: palette.muted }}
						>
							Somehow this happened. As an intern.
						</p>
					</Card>

					{/* D · NEW · service status board */}
					<Card variant="D · service status">
						<div
							style={{
								fontSize: 10,
								color: palette.muted,
								...mono,
								marginBottom: 8,
								letterSpacing: "0.06em",
							}}
						>
							AGENTIC PLATFORM · ALL SYSTEMS
						</div>
						<div style={{ display: "grid", gap: 4 }}>
							{[
								"agent-orchestrator",
								"tool-registry",
								"policy-engine",
								"eval-runner",
								"dev-portal",
							].map((s) => (
								<div
									key={s}
									style={{
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										padding: "5px 10px",
										background: palette.surface,
										border: `1px solid ${palette.lineSoft}`,
										borderRadius: 4,
										fontSize: 11,
										...mono,
									}}
								>
									<span>{s}</span>
									<span
										style={{
											fontSize: 9,
											color: "#5fa55a",
											letterSpacing: "0.05em",
										}}
									>
										● OPERATIONAL
									</span>
								</div>
							))}
						</div>
						<p
							style={{ margin: "10px 0 0", fontSize: 11.5, color: palette.muted }}
						>
							The platform other engineers build agentic tools on top of.
						</p>
					</Card>

					{/* E · NEW · Bonvoy elite card */}
					<Card variant="E · elite card">
						<div
							style={{
								background: `linear-gradient(135deg, #1a1410, ${palette.accent})`,
								borderRadius: 10,
								padding: "18px 16px",
								color: palette.bg,
								aspectRatio: "85.6 / 53.98",
								position: "relative",
							}}
						>
							<div
								style={{
									fontSize: 9,
									...mono,
									opacity: 0.65,
									letterSpacing: "0.18em",
								}}
							>
								MARRIOTT ENGINEERING
							</div>
							<div
								style={{
									fontFamily: "Georgia, serif",
									fontStyle: "italic",
									fontSize: 16,
									marginTop: 22,
								}}
							>
								Platform · Elite
							</div>
							<div
								style={{
									...mono,
									fontSize: 10,
									opacity: 0.8,
									marginTop: 2,
								}}
							>
								MEMBER · A. DAVE
							</div>
							<div
								style={{
									position: "absolute",
									bottom: 14,
									right: 16,
									fontSize: 9,
									...mono,
									opacity: 0.5,
								}}
							>
								MAY 2024 →
							</div>
						</div>
						<p
							style={{ margin: "10px 0 0", fontSize: 11.5, color: palette.muted }}
						>
							Bonvoy, but for the engineers under the hood.
						</p>
					</Card>

					{/* F · NEW · folio receipt */}
					<Card variant="F · folio">
						<div
							style={{
								padding: 12,
								background: palette.surface,
								border: `1px solid ${palette.lineSoft}`,
								borderRadius: 6,
								...mono,
								fontSize: 11,
								lineHeight: 1.8,
							}}
						>
							<div
								style={{
									fontSize: 10,
									color: palette.muted,
									letterSpacing: "0.08em",
									marginBottom: 6,
								}}
							>
								MARRIOTT · FOLIO #082
							</div>
							{[
								["python microservices", "12"],
								["agentic tool registry", "1"],
								["dev portal", "1"],
								["CEO 1-on-1", "1"],
								["lessons in scale", "∞"],
							].map(([item, n]) => (
								<div
									key={item}
									style={{
										display: "flex",
										justifyContent: "space-between",
									}}
								>
									<span style={{ color: palette.fg }}>{item}</span>
									<span style={{ color: palette.muted }}>{n}</span>
								</div>
							))}
							<div
								style={{
									marginTop: 6,
									paddingTop: 6,
									borderTop: `1px dashed ${palette.lineSoft}`,
									display: "flex",
									justifyContent: "space-between",
									color: palette.accent,
								}}
							>
								<span>total</span>
								<span>1 platform shipped</span>
							</div>
						</div>
					</Card>
				</div>
			</section>

			{/* ═════════ AUTOMATION ═════════ */}
			<section style={sectionStyle}>
				<div style={sectionHeader}>
					<span style={anchorWord}>automation</span>
					<span style={sectionSub}>agentic everything · NL &gt; menus</span>
				</div>
				<div style={grid}>
					{/* A · text */}
					<Card variant="A · text">
						<p style={{ margin: 0 }}>
							Agentic everything. Natural language interfaces &gt;&gt;&gt; menus.
						</p>
						<p style={{ margin: "8px 0 0", color: palette.muted }}>
							If a task is boring twice, I&apos;ll script it the third time.
						</p>
					</Card>

					{/* B · pipeline */}
					<Card variant="B · pipeline">
						<div
							style={{
								display: "flex",
								alignItems: "center",
								gap: 10,
								padding: "6px 0",
							}}
						>
							<div
								style={{
									padding: "6px 10px",
									border: `1px solid ${palette.line}`,
									borderRadius: 6,
									...mono,
									fontSize: 11,
								}}
							>
								input
							</div>
							<span style={{ color: palette.soft }}>→</span>
							<div
								style={{
									padding: "6px 10px",
									border: `1px solid ${palette.accent}`,
									borderRadius: 6,
									...mono,
									fontSize: 11,
									color: palette.accent,
								}}
							>
								agent
							</div>
							<span style={{ color: palette.soft }}>→</span>
							<div
								style={{
									padding: "6px 10px",
									border: `1px solid ${palette.line}`,
									borderRadius: 6,
									...mono,
									fontSize: 11,
								}}
							>
								just works
							</div>
						</div>
						<p
							style={{ margin: "10px 0 0", fontSize: 12, color: palette.muted }}
						>
							Boring twice → scripted on the third.
						</p>
					</Card>

					{/* C · before/after */}
					<Card variant="C · before / after">
						<div
							style={{
								display: "grid",
								gridTemplateColumns: "1fr auto 1fr",
								gap: 10,
								alignItems: "center",
								fontSize: 11,
								...mono,
							}}
						>
							<div style={{ color: palette.muted, lineHeight: 1.6 }}>
								open notion
								<br />
								find db
								<br />
								filter today
								<br />
								summarize
								<br />
								copy out
							</div>
							<span style={{ color: palette.accent, fontSize: 18 }}>→</span>
							<div style={{ color: palette.fg, lineHeight: 1.6 }}>
								$ notion today
							</div>
						</div>
						<p
							style={{ margin: "10px 0 0", fontSize: 12, color: palette.muted }}
						>
							Natural language interfaces &gt;&gt;&gt;
						</p>
					</Card>

					{/* D · terminal (upgraded) */}
					<Card variant="D · terminal">
						<Terminal title="~/aaryan">
							{C.g("$")} summarize my day{"\n"}
							{C.d("→ scanning notion · inbox · slack…")}
							{"\n"}
							{C.d("→ drafting…")}
							{"\n"}
							{C.g("✓")} saved to inbox{"\n"}
							{C.d("    /Inbox/2025-09-23.md")}
							{"\n\n"}
							{C.g("$")} _
						</Terminal>
						<p
							style={{ margin: "6px 0 0", fontSize: 11.5, color: palette.muted }}
						>
							Same five clicks, one sentence.
						</p>
					</Card>

					{/* E · NEW · cron schedule */}
					<Card variant="E · scheduled tasks">
						<div
							style={{
								padding: 10,
								background: palette.surface,
								border: `1px solid ${palette.lineSoft}`,
								borderRadius: 6,
								...mono,
								fontSize: 10.5,
								lineHeight: 1.85,
							}}
						>
							<div style={{ color: palette.muted, fontSize: 9.5, marginBottom: 6 }}>
								# crontab · personal
							</div>
							<div>
								<span style={{ color: palette.accent }}>0 9 * * *</span>{" "}
								summarize yesterday
							</div>
							<div>
								<span style={{ color: palette.accent }}>0 18 * * 5</span>{" "}
								weekly recap → notion
							</div>
							<div>
								<span style={{ color: palette.accent }}>*/15 * * * *</span>{" "}
								watch arxiv ai/agents
							</div>
							<div>
								<span style={{ color: palette.accent }}>@reboot</span>{" "}
								restore session
							</div>
						</div>
						<p style={{ margin: "8px 0 0", fontSize: 11.5, color: palette.muted }}>
							The boring stuff runs itself.
						</p>
					</Card>

					{/* F · NEW · Rube Goldberg micro-SVG */}
					<Card variant="F · chain reaction">
						<svg
							viewBox="0 0 280 110"
							style={{ width: "100%", height: 110 }}
							aria-hidden
						>
							<defs>
								<marker
									id="ah"
									viewBox="0 0 10 10"
									refX="8"
									refY="5"
									markerWidth="6"
									markerHeight="6"
									orient="auto"
								>
									<path d="M0,0 L10,5 L0,10 Z" fill={palette.accent} />
								</marker>
							</defs>
							<circle cx="20" cy="30" r="8" fill={palette.fg} />
							<path
								d="M28 32 Q60 60 100 70"
								stroke={palette.accent}
								strokeWidth="1.5"
								fill="none"
								markerEnd="url(#ah)"
							/>
							<rect
								x="100"
								y="62"
								width="40"
								height="14"
								fill="none"
								stroke={palette.fg}
								strokeWidth="1.5"
								rx="2"
							/>
							<path
								d="M140 69 L180 50"
								stroke={palette.accent}
								strokeWidth="1.5"
								fill="none"
								markerEnd="url(#ah)"
							/>
							<polygon
								points="180,40 195,55 165,55"
								fill="none"
								stroke={palette.fg}
								strokeWidth="1.5"
							/>
							<path
								d="M195 50 Q220 50 240 75"
								stroke={palette.accent}
								strokeWidth="1.5"
								fill="none"
								markerEnd="url(#ah)"
							/>
							<circle
								cx="248"
								cy="82"
								r="10"
								fill={palette.accent}
								opacity="0.4"
							/>
							<text
								x="248"
								y="86"
								fontSize="11"
								textAnchor="middle"
								fill={palette.fg}
								fontFamily="ui-monospace, monospace"
							>
								✓
							</text>
						</svg>
						<p style={{ margin: 0, fontSize: 11.5, color: palette.muted }}>
							One click in. Done somewhere else.
						</p>
					</Card>
				</div>
			</section>

			{/* ═════════ LINKEDIN ═════════ */}
			<section style={sectionStyle}>
				<div style={sectionHeader}>
					<span style={anchorWord}>LinkedIn</span>
					<span style={sectionSub}>profile preview · not activity feed</span>
				</div>
				<div style={grid}>
					{/* A · share card (kept, upgraded) */}
					<Card variant="A · share card">
						<div
							style={{
								height: 48,
								background: `linear-gradient(135deg, ${palette.accent}, ${palette.fg})`,
								borderRadius: "6px 6px 0 0",
								margin: "-16px -18px 0",
							}}
						/>
						<div
							style={{
								width: 52,
								height: 52,
								borderRadius: "50%",
								background: palette.bg,
								border: `3px solid ${palette.popover}`,
								marginTop: -26,
								marginLeft: -2,
								display: "grid",
								placeItems: "center",
								color: palette.muted,
								fontSize: 9,
								...mono,
							}}
						>
							[ me ]
						</div>
						<div style={{ marginTop: 6, fontWeight: 500, fontSize: 14 }}>
							Aaryan Dave
						</div>
						<div style={{ fontSize: 11.5, color: palette.muted }}>
							Software Engineer @ Apple
						</div>
						<div
							style={{
								marginTop: 8,
								fontSize: 10.5,
								color: palette.soft,
								...mono,
							}}
						>
							Austin, TX · ex-Marriott · ex-APL
						</div>
						<div
							style={{
								marginTop: 12,
								paddingTop: 10,
								borderTop: `1px solid ${palette.lineSoft}`,
								fontSize: 11,
								color: palette.accent,
								...mono,
							}}
						>
							view on linkedin →
						</div>
					</Card>

					{/* B · compact chip (kept) */}
					<Card variant="B · compact chip">
						<div style={{ display: "flex", gap: 12, alignItems: "center" }}>
							<div
								style={{
									width: 44,
									height: 44,
									borderRadius: "50%",
									background: palette.fleck,
									border: `1px dashed ${palette.soft}`,
									display: "grid",
									placeItems: "center",
									fontSize: 9,
									...mono,
									color: palette.muted,
									flexShrink: 0,
								}}
							>
								[me]
							</div>
							<div style={{ minWidth: 0 }}>
								<div style={{ fontSize: 13, fontWeight: 500 }}>Aaryan Dave</div>
								<div
									style={{
										fontSize: 11,
										color: palette.muted,
										whiteSpace: "nowrap",
										overflow: "hidden",
										textOverflow: "ellipsis",
									}}
								>
									SWE @ Apple · ex-APL, Marriott
								</div>
								<div
									style={{
										fontSize: 10,
										color: palette.accent,
										...mono,
										marginTop: 4,
									}}
								>
									view on linkedin →
								</div>
							</div>
						</div>
					</Card>

					{/* C · NEW · experience stack */}
					<Card variant="C · experience">
						<div style={{ display: "grid", gap: 8 }}>
							{[
								["Apple", "Software Engineer", "2025 — now"],
								["Marriott", "Platform Engineering", "2024 — 2025"],
								["Johns Hopkins APL", "Machine Learning", "2023 — 2024"],
							].map(([co, role, when]) => (
								<div
									key={co}
									style={{ display: "flex", gap: 10, alignItems: "center" }}
								>
									<div
										style={{
											width: 28,
											height: 28,
											borderRadius: 4,
											background: palette.fleck,
											border: `1px dashed ${palette.soft}`,
											display: "grid",
											placeItems: "center",
											fontSize: 9,
											...mono,
											color: palette.muted,
											flexShrink: 0,
										}}
									>
										[●]
									</div>
									<div style={{ flex: 1, minWidth: 0 }}>
										<div style={{ fontSize: 12, fontWeight: 500 }}>{co}</div>
										<div style={{ fontSize: 10.5, color: palette.muted }}>
											{role}
										</div>
									</div>
									<div
										style={{
											fontSize: 10,
											...mono,
											color: palette.soft,
										}}
									>
										{when}
									</div>
								</div>
							))}
						</div>
						<div
							style={{
								marginTop: 10,
								paddingTop: 8,
								borderTop: `1px solid ${palette.lineSoft}`,
								fontSize: 10.5,
								color: palette.accent,
								...mono,
							}}
						>
							view on linkedin →
						</div>
					</Card>

					{/* D · NEW · open-to / status pill */}
					<Card variant="D · open to">
						<div
							style={{ display: "flex", gap: 12, alignItems: "flex-start" }}
						>
							<div
								style={{
									width: 52,
									height: 52,
									borderRadius: "50%",
									background: palette.fleck,
									border: `2px solid ${palette.accent}`,
									flexShrink: 0,
									display: "grid",
									placeItems: "center",
									fontSize: 9,
									...mono,
									color: palette.muted,
								}}
							>
								[me]
							</div>
							<div>
								<div style={{ fontSize: 13, fontWeight: 500 }}>Aaryan Dave</div>
								<div style={{ fontSize: 11, color: palette.muted }}>
									SWE @ Apple
								</div>
							</div>
						</div>
						<div
							style={{
								marginTop: 10,
								padding: "8px 10px",
								background: `${palette.accent}1a`,
								border: `1px solid ${palette.accent}55`,
								borderRadius: 6,
								fontSize: 11.5,
							}}
						>
							<div
								style={{
									fontSize: 9.5,
									...mono,
									color: palette.accent,
									letterSpacing: "0.06em",
									marginBottom: 2,
								}}
							>
								OPEN TO
							</div>
							<div style={{ color: palette.fg }}>
								interesting conversations · agent infra · dev tools
							</div>
						</div>
					</Card>

					{/* E · NEW · resume download */}
					<Card variant="E · resume">
						<div
							style={{
								display: "flex",
								alignItems: "center",
								gap: 12,
								padding: 12,
								background: palette.surface,
								border: `1px solid ${palette.line}`,
								borderRadius: 6,
							}}
						>
							<div
								style={{
									width: 36,
									height: 44,
									background: palette.popover,
									border: `1px solid ${palette.line}`,
									borderRadius: 3,
									position: "relative",
									flexShrink: 0,
								}}
							>
								<div
									style={{
										position: "absolute",
										top: 6,
										left: 4,
										right: 4,
										height: 2,
										background: palette.lineSoft,
									}}
								/>
								<div
									style={{
										position: "absolute",
										top: 12,
										left: 4,
										right: 8,
										height: 2,
										background: palette.lineSoft,
									}}
								/>
								<div
									style={{
										position: "absolute",
										top: 18,
										left: 4,
										right: 6,
										height: 2,
										background: palette.lineSoft,
									}}
								/>
								<div
									style={{
										position: "absolute",
										bottom: 4,
										left: 4,
										fontSize: 7,
										...mono,
										color: palette.accent,
									}}
								>
									PDF
								</div>
							</div>
							<div style={{ flex: 1 }}>
								<div style={{ fontSize: 12.5, fontWeight: 500 }}>
									aaryan-dave-resume.pdf
								</div>
								<div style={{ fontSize: 10.5, color: palette.muted }}>
									1 page · updated this month
								</div>
							</div>
						</div>
						<div
							style={{
								marginTop: 8,
								fontSize: 11,
								color: palette.accent,
								...mono,
							}}
						>
							download → · view on linkedin →
						</div>
					</Card>

					{/* F · NEW · where I've worked (logo strip) */}
					<Card variant="F · workplaces">
						<div
							style={{
								fontSize: 11,
								color: palette.muted,
								marginBottom: 10,
							}}
						>
							Aaryan Dave · career so far
						</div>
						<div
							style={{
								display: "flex",
								gap: 8,
								alignItems: "center",
								flexWrap: "wrap",
							}}
						>
							<span style={logoChip()}> Apple</span>
							<span style={{ color: palette.soft }}>·</span>
							<span style={logoChip()}> Marriott</span>
							<span style={{ color: palette.soft }}>·</span>
							<span style={logoChip()}> APL</span>
							<span style={{ color: palette.soft }}>·</span>
							<span style={logoChip()}> Purdue</span>
						</div>
						<div
							style={{
								marginTop: 12,
								fontSize: 10.5,
								color: palette.accent,
								...mono,
							}}
						>
							view full profile →
						</div>
					</Card>
				</div>
			</section>

			{/* ═════════ X ═════════ */}
			<section style={sectionStyle}>
				<div style={sectionHeader}>
					<span style={anchorWord}>X</span>
					<span style={sectionSub}>profile · I lurk more than I post</span>
				</div>
				<div style={grid}>
					{/* A · profile preview (kept) */}
					<Card variant="A · profile">
						<div
							style={{
								height: 36,
								background: `linear-gradient(135deg, ${palette.fg}, ${palette.accent})`,
								borderRadius: "6px 6px 0 0",
								margin: "-16px -18px 0",
							}}
						/>
						<div
							style={{
								display: "flex",
								gap: 10,
								alignItems: "flex-end",
								marginTop: -20,
							}}
						>
							<div
								style={{
									width: 48,
									height: 48,
									borderRadius: "50%",
									background: palette.bg,
									border: `3px solid ${palette.popover}`,
									display: "grid",
									placeItems: "center",
									fontSize: 9,
									...mono,
									color: palette.muted,
								}}
							>
								[ me ]
							</div>
						</div>
						<div style={{ marginTop: 6, fontSize: 13, fontWeight: 500 }}>
							Aaryan
						</div>
						<div style={{ fontSize: 11, color: palette.soft, ...mono }}>
							@aaryan_dv
						</div>
						<p
							style={{ margin: "6px 0 0", fontSize: 12, color: palette.muted }}
						>
							swe @ apple · agentic sdlc · rust curious
						</p>
						<div
							style={{
								display: "flex",
								gap: 14,
								marginTop: 8,
								fontSize: 11,
								color: palette.muted,
								...mono,
							}}
						>
							<span>
								<strong style={{ color: palette.fg }}>312</strong> following
							</span>
							<span>
								<strong style={{ color: palette.fg }}>1.2k</strong> followers
							</span>
						</div>
					</Card>

					{/* B · NEW · bio + follow CTA */}
					<Card variant="B · follow card">
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								gap: 12,
							}}
						>
							<div style={{ display: "flex", gap: 10, alignItems: "center" }}>
								<div
									style={{
										width: 38,
										height: 38,
										borderRadius: "50%",
										background: palette.fleck,
										border: `1px dashed ${palette.soft}`,
										flexShrink: 0,
										display: "grid",
										placeItems: "center",
										fontSize: 8,
										...mono,
										color: palette.muted,
									}}
								>
									[me]
								</div>
								<div>
									<div style={{ fontSize: 13, fontWeight: 500 }}>Aaryan</div>
									<div style={{ fontSize: 10.5, color: palette.soft, ...mono }}>
										@aaryan_dv
									</div>
								</div>
							</div>
							<button
								type="button"
								style={{
									padding: "5px 12px",
									background: palette.fg,
									color: palette.bg,
									border: "none",
									borderRadius: 999,
									fontSize: 11.5,
									fontWeight: 500,
									cursor: "pointer",
									...mono,
								}}
							>
								follow
							</button>
						</div>
						<p style={{ margin: "10px 0 0", fontSize: 11.5, color: palette.muted }}>
							I mostly lurk. Occasional rust thoughts.
						</p>
					</Card>

					{/* C · NEW · who I follow */}
					<Card variant="C · who I follow">
						<div style={{ fontSize: 11, color: palette.muted, marginBottom: 8 }}>
							what my timeline looks like
						</div>
						<div style={{ display: "grid", gap: 6 }}>
							{[
								["@anthropicai", "Anthropic"],
								["@karpathy", "Andrej K."],
								["@levelsio", "@levelsio"],
								["@simonw", "Simon W."],
								["@swyx", "shawn swyx"],
							].map(([handle, name]) => (
								<div
									key={handle}
									style={{
										display: "flex",
										gap: 8,
										alignItems: "center",
										fontSize: 11,
									}}
								>
									<div
										style={{
											width: 22,
											height: 22,
											borderRadius: "50%",
											background: palette.fleck,
											border: `1px dashed ${palette.soft}`,
											flexShrink: 0,
										}}
									/>
									<span style={{ color: palette.fg }}>{name}</span>
									<span
										style={{
											color: palette.soft,
											...mono,
											fontSize: 10,
											marginLeft: "auto",
										}}
									>
										{handle}
									</span>
								</div>
							))}
						</div>
						<p
							style={{ margin: "10px 0 0", fontSize: 11.5, color: palette.muted }}
						>
							It&apos;s mostly an inbox. I read more than I write.
						</p>
					</Card>

					{/* D · NEW · lurker stamp */}
					<Card variant="D · lurker">
						<div
							style={{
								padding: "20px 12px",
								textAlign: "center",
								border: `1px dashed ${palette.soft}`,
								borderRadius: 6,
								position: "relative",
							}}
						>
							<div
								style={{
									position: "absolute",
									top: 10,
									left: 10,
									padding: "3px 8px",
									border: `1.5px solid ${palette.accent}`,
									color: palette.accent,
									...mono,
									fontSize: 9,
									letterSpacing: "0.18em",
									transform: "rotate(-8deg)",
									opacity: 0.85,
								}}
							>
								LURKER
							</div>
							<div
								style={{
									fontSize: 22,
									fontFamily: "Georgia, serif",
									fontStyle: "italic",
									color: palette.fg,
									marginTop: 10,
								}}
							>
								@aaryan_dv
							</div>
							<div
								style={{
									fontSize: 11,
									color: palette.muted,
									marginTop: 4,
								}}
							>
								reads everything · posts rarely
							</div>
						</div>
					</Card>

					{/* E · NEW · reading list */}
					<Card variant="E · reading list">
						<div style={{ fontSize: 11, color: palette.muted, marginBottom: 8 }}>
							recent bookmarks · 🔖
						</div>
						<div style={{ display: "grid", gap: 6, fontSize: 11.5 }}>
							{[
								"agentic SDLC patterns",
								"why rust async is hard",
								"on-device ML round-up",
								"sam 2 paper notes",
							].map((b) => (
								<div
									key={b}
									style={{
										padding: "6px 10px",
										background: palette.surface,
										border: `1px solid ${palette.lineSoft}`,
										borderRadius: 4,
										color: palette.fg,
									}}
								>
									{b}
								</div>
							))}
						</div>
						<p
							style={{ margin: "8px 0 0", fontSize: 11, color: palette.muted }}
						>
							What I read is more honest than what I&apos;d post.
						</p>
					</Card>

					{/* F · NEW · URL share preview */}
					<Card variant="F · url preview">
						<div
							style={{
								padding: 12,
								background: palette.surface,
								border: `1px solid ${palette.line}`,
								borderRadius: 8,
							}}
						>
							<div
								style={{
									fontSize: 9.5,
									...mono,
									color: palette.soft,
									letterSpacing: "0.06em",
								}}
							>
								X.COM
							</div>
							<div
								style={{
									fontSize: 14,
									fontWeight: 500,
									marginTop: 4,
								}}
							>
								Aaryan (@aaryan_dv)
							</div>
							<div
								style={{
									fontSize: 11.5,
									color: palette.muted,
									marginTop: 4,
								}}
							>
								swe @ apple · agentic sdlc · rust curious. mostly here to
								read.
							</div>
							<div
								style={{
									marginTop: 10,
									fontSize: 10,
									color: palette.accent,
									...mono,
								}}
							>
								x.com/aaryan_dv →
							</div>
						</div>
					</Card>
				</div>
			</section>

			{/* ═════════ HERE ═════════ */}
			<section style={sectionStyle}>
				<div style={sectionHeader}>
					<span style={anchorWord}>here</span>
					<span style={sectionSub}>hidden AI layer · coming soon</span>
				</div>
				<div style={grid}>
					{/* A · text (kept) */}
					<Card variant="A · text">
						<p style={{ margin: 0 }}>🔒 Coming soon.</p>
					</Card>

					{/* B · progress tease (kept) */}
					<Card variant="B · progress tease">
						<div
							style={{
								fontSize: 11,
								color: palette.muted,
								...mono,
								marginBottom: 8,
							}}
						>
							ai layer · initializing
						</div>
						<div
							style={{
								height: 6,
								width: "100%",
								background: palette.lineSoft,
								borderRadius: 3,
								overflow: "hidden",
							}}
						>
							<div
								style={{
									height: "100%",
									width: "8%",
									background: palette.accent,
								}}
							/>
						</div>
						<div
							style={{
								marginTop: 8,
								fontSize: 11,
								color: palette.soft,
								...mono,
								display: "flex",
								justifyContent: "space-between",
							}}
						>
							<span>coming soon</span>
							<span>🔒</span>
						</div>
					</Card>

					{/* C · sealed envelope (kept) */}
					<Card variant="C · sealed">
						<div
							style={{
								padding: 14,
								border: `1px dashed ${palette.soft}`,
								borderRadius: 6,
								display: "flex",
								alignItems: "center",
								gap: 12,
							}}
						>
							<div
								style={{
									width: 32,
									height: 32,
									borderRadius: "50%",
									background: palette.accent,
									opacity: 0.4,
									display: "grid",
									placeItems: "center",
									fontSize: 14,
								}}
							>
								🔒
							</div>
							<div>
								<div style={{ fontSize: 12.5, fontWeight: 500 }}>
									Coming soon
								</div>
								<div
									style={{
										fontSize: 11,
										color: palette.muted,
										...mono,
										marginTop: 2,
									}}
								>
									ai layer · sealed
								</div>
							</div>
						</div>
					</Card>

					{/* D · NEW · ssh refused */}
					<Card variant="D · ssh refused">
						<Terminal title="ssh aaryan@me.ai">
							{C.g("$")} ssh aaryan@me.ai{"\n"}
							{C.d("→ connecting…")}
							{"\n"}
							{C.r("ssh: connect to host me.ai port 22:")}
							{"\n"}
							{C.r("       connection refused")}
							{"\n\n"}
							{C.d("// hint: the daemon isn't up yet.")}
							{"\n"}
							{C.d("//       coming soon.")}
						</Terminal>
					</Card>

					{/* E · NEW · maintenance page */}
					<Card variant="E · maintenance">
						<div
							style={{
								padding: "18px 14px",
								textAlign: "center",
								background: palette.surface,
								border: `1px solid ${palette.lineSoft}`,
								borderRadius: 6,
							}}
						>
							<div
								style={{
									fontSize: 22,
									fontFamily: "Georgia, serif",
									fontStyle: "italic",
									color: palette.fg,
								}}
							>
								we&apos;ll be right back.
							</div>
							<div
								style={{
									marginTop: 8,
									fontSize: 10.5,
									color: palette.muted,
									...mono,
									letterSpacing: "0.05em",
								}}
							>
								ai layer · under construction
							</div>
							<div
								style={{
									marginTop: 12,
									height: 4,
									background: `repeating-linear-gradient(45deg, ${palette.accent}, ${palette.accent} 8px, transparent 8px, transparent 16px)`,
									borderRadius: 2,
									opacity: 0.55,
								}}
							/>
						</div>
					</Card>

					{/* F · NEW · roadmap locked */}
					<Card variant="F · roadmap">
						<div style={{ fontSize: 11, color: palette.muted, marginBottom: 8 }}>
							what&apos;s shipping
						</div>
						<div style={{ display: "grid", gap: 6, fontSize: 11.5 }}>
							{[
								["palette · linen", "done"],
								["timeline · magnetic", "done"],
								["popovers · v2", "now"],
								["ai layer · ask anything", "locked"],
							].map(([item, status]) => (
								<div
									key={item}
									style={{
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										padding: "6px 10px",
										background:
											status === "now" ? palette.surface : "transparent",
										border: `1px solid ${
											status === "now" ? palette.line : palette.lineSoft
										}`,
										borderRadius: 4,
										color:
											status === "locked" ? palette.muted : palette.fg,
									}}
								>
									<span>{item}</span>
									<span
										style={{
											fontSize: 9.5,
											...mono,
											letterSpacing: "0.05em",
											color:
												status === "done"
													? "#5fa55a"
													: status === "now"
													? palette.accent
													: palette.soft,
										}}
									>
										{status === "done"
											? "✓ DONE"
											: status === "now"
											? "● NOW"
											: "🔒 LOCKED"}
									</span>
								</div>
							))}
						</div>
					</Card>
				</div>
			</section>
		</main>
	);
}
