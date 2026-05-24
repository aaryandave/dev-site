"use client";

import {
	createContext,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { MutableRefObject, RefObject } from "react";
import styles from "./home.module.css";

type PaletteId =
	| "notion"
	| "obsidian"
	| "linen"
	| "clay"
	| "graphiteSage"
	| "oatMilk"
	| "walnut"
	| "boneSlate"
	| "sepia"
	| "moss"
	| "cocoa"
	| "rice";

type ThemeMode = "light" | "dark";

type PaletteTokens = {
	bg: string;
	fg: string;
	muted: string;
	soft: string;
	line: string;
	lineSoft: string;
	accent: string;
	surface: string;
	popover: string;
	grid: string;
	fleck: string;
	shadow: string;
};

type Palette = {
	id: PaletteId;
	label: string;
	note: string;
	swatches: [string, string, string];
	light: PaletteTokens;
	dark: PaletteTokens;
};

const palettes: Palette[] = [
	{
		id: "notion",
		label: "Notion Paper",
		note: "warm white, quiet ink",
		swatches: ["#f6f1e8", "#2f2a24", "#b48b63"],
		light: {
			bg: "#f6f1e8",
			fg: "#2f2a24",
			muted: "#70685e",
			soft: "#a3998b",
			line: "rgba(47, 42, 36, 0.16)",
			lineSoft: "rgba(47, 42, 36, 0.08)",
			accent: "#9f7b57",
			surface: "rgba(255, 252, 246, 0.7)",
			popover: "rgba(255, 252, 246, 0.92)",
			grid: "rgba(80, 68, 54, 0.034)",
			fleck: "rgba(90, 74, 56, 0.13)",
			shadow: "rgba(67, 52, 35, 0.13)",
		},
		dark: {
			bg: "#171512",
			fg: "#f3ecdf",
			muted: "#afa598",
			soft: "#756d62",
			line: "rgba(243, 236, 223, 0.15)",
			lineSoft: "rgba(243, 236, 223, 0.075)",
			accent: "#c2a17c",
			surface: "rgba(34, 31, 27, 0.72)",
			popover: "rgba(27, 25, 22, 0.94)",
			grid: "rgba(255, 244, 224, 0.026)",
			fleck: "rgba(246, 226, 195, 0.11)",
			shadow: "rgba(0, 0, 0, 0.32)",
		},
	},
	{
		id: "obsidian",
		label: "Obsidian Cork",
		note: "charcoal, notebook warmth",
		swatches: ["#1c1a17", "#e8dfd0", "#8e8a73"],
		light: {
			bg: "#ede7dc",
			fg: "#2b2925",
			muted: "#68635b",
			soft: "#9d9487",
			line: "rgba(43, 41, 37, 0.15)",
			lineSoft: "rgba(43, 41, 37, 0.07)",
			accent: "#807b63",
			surface: "rgba(247, 243, 235, 0.68)",
			popover: "rgba(249, 245, 238, 0.93)",
			grid: "rgba(41, 37, 31, 0.03)",
			fleck: "rgba(65, 54, 40, 0.12)",
			shadow: "rgba(57, 45, 30, 0.12)",
		},
		dark: {
			bg: "#11100e",
			fg: "#e8dfd0",
			muted: "#a79f92",
			soft: "#696257",
			line: "rgba(232, 223, 208, 0.14)",
			lineSoft: "rgba(232, 223, 208, 0.07)",
			accent: "#9e9878",
			surface: "rgba(30, 28, 24, 0.72)",
			popover: "rgba(22, 21, 18, 0.94)",
			grid: "rgba(238, 226, 207, 0.024)",
			fleck: "rgba(226, 206, 172, 0.1)",
			shadow: "rgba(0, 0, 0, 0.34)",
		},
	},
	{
		id: "linen",
		label: "Linen Desk",
		note: "woven cream, soft brass",
		swatches: ["#f3eadc", "#342a22", "#b79a68"],
		light: {
			bg: "#f3eadc",
			fg: "#342a22",
			muted: "#74675b",
			soft: "#aa9d8f",
			line: "rgba(52, 42, 34, 0.15)",
			lineSoft: "rgba(52, 42, 34, 0.075)",
			accent: "#a98754",
			surface: "rgba(252, 247, 238, 0.64)",
			popover: "rgba(254, 249, 241, 0.93)",
			grid: "rgba(86, 70, 50, 0.032)",
			fleck: "rgba(118, 89, 55, 0.13)",
			shadow: "rgba(71, 50, 26, 0.12)",
		},
		dark: {
			bg: "#1a1511",
			fg: "#f0e2cc",
			muted: "#b4a58f",
			soft: "#756957",
			line: "rgba(240, 226, 204, 0.14)",
			lineSoft: "rgba(240, 226, 204, 0.07)",
			accent: "#c0a36b",
			surface: "rgba(39, 32, 26, 0.7)",
			popover: "rgba(27, 22, 18, 0.94)",
			grid: "rgba(255, 233, 199, 0.025)",
			fleck: "rgba(242, 209, 160, 0.1)",
			shadow: "rgba(0, 0, 0, 0.35)",
		},
	},
	{
		id: "clay",
		label: "Clay Slip",
		note: "rose-gray, handmade paper",
		swatches: ["#eee3dc", "#332725", "#b47d6c"],
		light: {
			bg: "#eee3dc",
			fg: "#332725",
			muted: "#73615c",
			soft: "#a9948c",
			line: "rgba(51, 39, 37, 0.15)",
			lineSoft: "rgba(51, 39, 37, 0.075)",
			accent: "#a87060",
			surface: "rgba(249, 242, 238, 0.66)",
			popover: "rgba(251, 244, 240, 0.93)",
			grid: "rgba(83, 55, 48, 0.032)",
			fleck: "rgba(127, 73, 58, 0.12)",
			shadow: "rgba(73, 42, 35, 0.12)",
		},
		dark: {
			bg: "#191211",
			fg: "#f0ded5",
			muted: "#b19d95",
			soft: "#74615b",
			line: "rgba(240, 222, 213, 0.14)",
			lineSoft: "rgba(240, 222, 213, 0.07)",
			accent: "#c38b78",
			surface: "rgba(39, 28, 26, 0.7)",
			popover: "rgba(27, 20, 19, 0.94)",
			grid: "rgba(255, 224, 211, 0.024)",
			fleck: "rgba(230, 169, 145, 0.1)",
			shadow: "rgba(0, 0, 0, 0.34)",
		},
	},
	{
		id: "graphiteSage",
		label: "Graphite Sage",
		note: "mono base, muted green",
		swatches: ["#e8e5dc", "#252723", "#7f9278"],
		light: {
			bg: "#e8e5dc",
			fg: "#252723",
			muted: "#62675d",
			soft: "#94998d",
			line: "rgba(37, 39, 35, 0.15)",
			lineSoft: "rgba(37, 39, 35, 0.07)",
			accent: "#728468",
			surface: "rgba(246, 244, 238, 0.64)",
			popover: "rgba(248, 246, 241, 0.93)",
			grid: "rgba(48, 57, 44, 0.032)",
			fleck: "rgba(76, 93, 68, 0.11)",
			shadow: "rgba(40, 49, 35, 0.11)",
		},
		dark: {
			bg: "#121410",
			fg: "#e5e2d7",
			muted: "#a0a696",
			soft: "#62675c",
			line: "rgba(229, 226, 215, 0.14)",
			lineSoft: "rgba(229, 226, 215, 0.07)",
			accent: "#849a78",
			surface: "rgba(28, 31, 26, 0.72)",
			popover: "rgba(19, 21, 17, 0.94)",
			grid: "rgba(226, 237, 213, 0.024)",
			fleck: "rgba(164, 184, 143, 0.09)",
			shadow: "rgba(0, 0, 0, 0.34)",
		},
	},
	{
		id: "oatMilk",
		label: "Oat Milk",
		note: "pale oat, pencil gray",
		swatches: ["#f7f0e3", "#3b352c", "#c1a47a"],
		light: {
			bg: "#f7f0e3",
			fg: "#3b352c",
			muted: "#756d61",
			soft: "#ada295",
			line: "rgba(59, 53, 44, 0.14)",
			lineSoft: "rgba(59, 53, 44, 0.07)",
			accent: "#ae8f62",
			surface: "rgba(255, 251, 244, 0.68)",
			popover: "rgba(255, 251, 245, 0.93)",
			grid: "rgba(93, 77, 55, 0.03)",
			fleck: "rgba(140, 106, 66, 0.11)",
			shadow: "rgba(83, 61, 32, 0.11)",
		},
		dark: {
			bg: "#181510",
			fg: "#f5e8d5",
			muted: "#b3a895",
			soft: "#766c5c",
			line: "rgba(245, 232, 213, 0.14)",
			lineSoft: "rgba(245, 232, 213, 0.07)",
			accent: "#c4a66f",
			surface: "rgba(36, 31, 24, 0.72)",
			popover: "rgba(25, 22, 17, 0.94)",
			grid: "rgba(255, 237, 207, 0.024)",
			fleck: "rgba(232, 195, 137, 0.1)",
			shadow: "rgba(0, 0, 0, 0.35)",
		},
	},
	{
		id: "walnut",
		label: "Walnut Margin",
		note: "brown-black, parchment",
		swatches: ["#eadfce", "#2d2119", "#9b7550"],
		light: {
			bg: "#eadfce",
			fg: "#2d2119",
			muted: "#6e5d50",
			soft: "#a18f7d",
			line: "rgba(45, 33, 25, 0.15)",
			lineSoft: "rgba(45, 33, 25, 0.075)",
			accent: "#926b48",
			surface: "rgba(248, 241, 231, 0.66)",
			popover: "rgba(250, 244, 235, 0.93)",
			grid: "rgba(72, 48, 29, 0.033)",
			fleck: "rgba(99, 58, 28, 0.12)",
			shadow: "rgba(65, 39, 17, 0.12)",
		},
		dark: {
			bg: "#130e0b",
			fg: "#eadcca",
			muted: "#ad9b88",
			soft: "#6c5a49",
			line: "rgba(234, 220, 202, 0.14)",
			lineSoft: "rgba(234, 220, 202, 0.07)",
			accent: "#b3885d",
			surface: "rgba(30, 22, 17, 0.72)",
			popover: "rgba(20, 15, 12, 0.94)",
			grid: "rgba(246, 221, 188, 0.024)",
			fleck: "rgba(205, 150, 93, 0.1)",
			shadow: "rgba(0, 0, 0, 0.36)",
		},
	},
	{
		id: "boneSlate",
		label: "Bone Slate",
		note: "cooler neutral, still soft",
		swatches: ["#eceae4", "#282a2b", "#8d8b80"],
		light: {
			bg: "#eceae4",
			fg: "#282a2b",
			muted: "#666866",
			soft: "#9a9b96",
			line: "rgba(40, 42, 43, 0.15)",
			lineSoft: "rgba(40, 42, 43, 0.07)",
			accent: "#7d7d72",
			surface: "rgba(248, 247, 243, 0.64)",
			popover: "rgba(249, 248, 245, 0.93)",
			grid: "rgba(42, 45, 46, 0.029)",
			fleck: "rgba(65, 68, 66, 0.1)",
			shadow: "rgba(37, 39, 40, 0.1)",
		},
		dark: {
			bg: "#101112",
			fg: "#e7e4dc",
			muted: "#a4a39c",
			soft: "#62635f",
			line: "rgba(231, 228, 220, 0.14)",
			lineSoft: "rgba(231, 228, 220, 0.07)",
			accent: "#939186",
			surface: "rgba(27, 28, 28, 0.72)",
			popover: "rgba(18, 19, 19, 0.94)",
			grid: "rgba(231, 228, 220, 0.023)",
			fleck: "rgba(194, 189, 175, 0.085)",
			shadow: "rgba(0, 0, 0, 0.34)",
		},
	},
	{
		id: "sepia",
		label: "Sepia Index",
		note: "old page, measured contrast",
		swatches: ["#efe4cf", "#332719", "#aa8053"],
		light: {
			bg: "#efe4cf",
			fg: "#332719",
			muted: "#766653",
			soft: "#aa9982",
			line: "rgba(51, 39, 25, 0.15)",
			lineSoft: "rgba(51, 39, 25, 0.075)",
			accent: "#9e7448",
			surface: "rgba(250, 243, 231, 0.66)",
			popover: "rgba(252, 245, 233, 0.93)",
			grid: "rgba(88, 61, 29, 0.032)",
			fleck: "rgba(126, 78, 34, 0.12)",
			shadow: "rgba(78, 49, 19, 0.12)",
		},
		dark: {
			bg: "#17100a",
			fg: "#f1dfc1",
			muted: "#b5a080",
			soft: "#736047",
			line: "rgba(241, 223, 193, 0.14)",
			lineSoft: "rgba(241, 223, 193, 0.07)",
			accent: "#bd8d58",
			surface: "rgba(36, 26, 16, 0.72)",
			popover: "rgba(24, 17, 11, 0.94)",
			grid: "rgba(255, 224, 177, 0.024)",
			fleck: "rgba(230, 164, 89, 0.1)",
			shadow: "rgba(0, 0, 0, 0.36)",
		},
	},
	{
		id: "moss",
		label: "Moss Paper",
		note: "olive warmth, low color",
		swatches: ["#e9e7d9", "#2a2b20", "#829061"],
		light: {
			bg: "#e9e7d9",
			fg: "#2a2b20",
			muted: "#686b59",
			soft: "#999d86",
			line: "rgba(42, 43, 32, 0.15)",
			lineSoft: "rgba(42, 43, 32, 0.07)",
			accent: "#78865a",
			surface: "rgba(247, 246, 237, 0.64)",
			popover: "rgba(249, 248, 240, 0.93)",
			grid: "rgba(61, 69, 35, 0.03)",
			fleck: "rgba(90, 105, 52, 0.11)",
			shadow: "rgba(44, 50, 26, 0.11)",
		},
		dark: {
			bg: "#12130d",
			fg: "#e9e5cf",
			muted: "#a8aa8f",
			soft: "#676b51",
			line: "rgba(233, 229, 207, 0.14)",
			lineSoft: "rgba(233, 229, 207, 0.07)",
			accent: "#91a06b",
			surface: "rgba(28, 30, 20, 0.72)",
			popover: "rgba(18, 20, 13, 0.94)",
			grid: "rgba(239, 238, 205, 0.023)",
			fleck: "rgba(178, 196, 123, 0.09)",
			shadow: "rgba(0, 0, 0, 0.35)",
		},
	},
	{
		id: "cocoa",
		label: "Cocoa Quartz",
		note: "soft brown, pink stone",
		swatches: ["#eee1d7", "#302521", "#b78a7a"],
		light: {
			bg: "#eee1d7",
			fg: "#302521",
			muted: "#70615b",
			soft: "#a7958d",
			line: "rgba(48, 37, 33, 0.15)",
			lineSoft: "rgba(48, 37, 33, 0.075)",
			accent: "#a9796a",
			surface: "rgba(250, 243, 238, 0.66)",
			popover: "rgba(252, 245, 240, 0.93)",
			grid: "rgba(80, 54, 47, 0.031)",
			fleck: "rgba(124, 73, 61, 0.11)",
			shadow: "rgba(70, 42, 35, 0.12)",
		},
		dark: {
			bg: "#16100e",
			fg: "#efddd4",
			muted: "#b19d94",
			soft: "#705f58",
			line: "rgba(239, 221, 212, 0.14)",
			lineSoft: "rgba(239, 221, 212, 0.07)",
			accent: "#c08f7f",
			surface: "rgba(34, 25, 22, 0.72)",
			popover: "rgba(23, 17, 15, 0.94)",
			grid: "rgba(255, 224, 211, 0.023)",
			fleck: "rgba(226, 163, 141, 0.09)",
			shadow: "rgba(0, 0, 0, 0.35)",
		},
	},
	{
		id: "rice",
		label: "Rice Fiber",
		note: "nearly white, carbon ink",
		swatches: ["#f4f2ea", "#242421", "#9c927b"],
		light: {
			bg: "#f4f2ea",
			fg: "#242421",
			muted: "#68665e",
			soft: "#a09d93",
			line: "rgba(36, 36, 33, 0.14)",
			lineSoft: "rgba(36, 36, 33, 0.07)",
			accent: "#8e846e",
			surface: "rgba(255, 254, 249, 0.62)",
			popover: "rgba(255, 254, 250, 0.93)",
			grid: "rgba(42, 41, 35, 0.026)",
			fleck: "rgba(84, 76, 58, 0.09)",
			shadow: "rgba(45, 42, 34, 0.1)",
		},
		dark: {
			bg: "#0f0f0d",
			fg: "#eeeae0",
			muted: "#a6a197",
			soft: "#626057",
			line: "rgba(238, 234, 224, 0.14)",
			lineSoft: "rgba(238, 234, 224, 0.07)",
			accent: "#a09782",
			surface: "rgba(25, 25, 22, 0.72)",
			popover: "rgba(16, 16, 14, 0.94)",
			grid: "rgba(238, 234, 224, 0.022)",
			fleck: "rgba(196, 185, 159, 0.085)",
			shadow: "rgba(0, 0, 0, 0.34)",
		},
	},
];

type TimelineItem = {
	range: string;
	kind: "company" | "school" | "course" | "project";
	label: string;
	title: string;
	body: string;
};

const timeline: TimelineItem[] = [
	{
		range: "06/2025 – Now",
		kind: "company",
		label: "Apple",
		title: "Software Engineer · Agentic SDLC, Platform Engineering",
		body: "Multi-platform agent orchestration, SDLC automation, agentic platform services, dev tooling. Agent power user. Specifics stay secret 🤐.",
	},
	{
		range: "05/2025",
		kind: "school",
		label: "Purdue",
		title: "B.S. Computer Science · Machine Intelligence",
		body: "Graduated after 3 years @ Purdue. Grinded through a stretch of LLM research, two part-time engineering jobs, and a competitive dance team + competition board. Worth it.",
	},
	{
		range: "05/2024 – 05/2025",
		kind: "company",
		label: "Marriott",
		title: "Intern → Part-Time · Platform Engineering",
		body: "Python microservices for the agentic-tooling platform Marriott builds on. Drove adoption and standardization of dev tooling across the org. Somehow: ended up 1-on-1 with the CEO talking AI.",
	},
	{
		range: "12/2024 – Now",
		kind: "project",
		label: "Dev Site",
		title: "Next.js · TS · Tailwind",
		body: "This site. Built with ❤️ (and Claude). Redesign 4 of n.",
	},
	{
		range: "11/2020 – 07/2024",
		kind: "project",
		label: "Notion CLI",
		title: "Python · Notion API · pre-GPT agents",
		body: "Terminal-first productivity layer over Notion. Custom-synced with every school database I touched. Pre-GPT agents doing fuzzy search and routing. Ran daily for almost four years. Finally sunset in the LLM era.",
	},
	{
		range: "06/2023 – 02/2024",
		kind: "company",
		label: "Johns Hopkins APL",
		title: "Intern → Part-Time · Applied Machine Learning",
		body: "Tactical Intelligence Systems team. Semantic segmentation with Meta's SAM, real-time web and social scraping for supply-chain analytics. Learned from a genius team of industry experts. Also managed to get secret clearance.",
	},
	{
		range: "08/2022 – 05/2023, revived 02/2024",
		kind: "project",
		label: "Wave",
		title: "CV for HCI · MediaPipe + custom gestures",
		body: "Hand-gesture control for desktop UIs. Sub-second latency, user-trainable gestures, voice integration. Yes, I am Iron Man.",
	},
	{
		range: "Spring 2024",
		kind: "course",
		label: "CS 381",
		title: "Analysis of Algorithms · Purdue",
		body: "The best course of my degree. Greedy algos, DP, NP-completeness, reductions, computational complexity. The class where I truly learned how to think. Kicked my ass repeatedly, 10/10 would take again.",
	},
	{
		range: "08/2022",
		kind: "school",
		label: "Purdue",
		title: "Started · B.S. Computer Science",
		body: "Admitted into First-Year Engineering, transferred to CS after two semesters. Took 21 credits during competition season to make the switch work. Worth the gauntlet.",
	},
	{
		range: "01/2022 – 05/2022",
		kind: "project",
		label: "Buoy",
		title: "CV for autonomous boats · TJHSST ML2",
		body: "CNN + semantic segmentation for buoy detection in messy maritime conditions. Senior research project in the Autonomous Robotics Lab. Great people, great project.",
	},
	{
		range: "08/2018 – 06/2022",
		kind: "school",
		label: "TJHSST",
		title: "Thomas Jefferson HS for Science & Technology",
		body: "Public STEM magnet in NoVA. Coursework in CS, math, and robotics. 4 years with some of the smartest people I've ever met. Consistently humbled. Loved it.",
	},
];

// Timeline indexes for inline-anchor cues
const cueIndex = {
	apple: 0,
	purdue: 1,
	marriott: 2,
	notionCli: 4,
	apl: 5,
};

// Theme context — lets portal'd popups inherit palette tokens (--fg, --bg, etc.)
// and the current mode (for popovers that need light/dark variants like Apple Slack).
const ThemeContext = createContext<{ vars: CSSProperties; mode: ThemeMode }>({
	vars: {},
	mode: "light",
});

export default function PortfolioPrototypes() {
	const [mode, setMode] = useState<ThemeMode>("dark");
	const active =
		palettes.find((palette) => palette.id === "linen") ?? palettes[0];
	const tokens = active[mode];
	const paletteVars = useMemo(
		() =>
			({
				"--bg": tokens.bg,
				"--fg": tokens.fg,
				"--muted": tokens.muted,
				"--soft": tokens.soft,
				"--line": tokens.line,
				"--line-soft": tokens.lineSoft,
				"--accent": tokens.accent,
				"--surface": tokens.surface,
				"--popover": tokens.popover,
				"--grid": tokens.grid,
				"--fleck": tokens.fleck,
				"--shadow": tokens.shadow,
			}) as CSSProperties,
		[tokens],
	);

	const themeValue = useMemo(
		() => ({ vars: paletteVars, mode }),
		[paletteVars, mode],
	);

	return (
		<ThemeContext.Provider value={themeValue}>
		<main
			className={`${styles.shell} ${styles.magnetic} ${styles[mode]}`}
			style={paletteVars}
		>
			<div className={styles.paletteTools}>
				<button
					type="button"
					className={styles.modeToggle}
					role="switch"
					aria-checked={mode === "dark"}
					aria-label="Toggle color mode"
					onClick={() =>
						setMode((current) => (current === "light" ? "dark" : "light"))
					}
				>
					<span className={styles.toggleThumb} aria-hidden />
					<span className={styles.sunIcon} aria-hidden>
						<svg viewBox="0 0 24 24">
							<circle cx="12" cy="12" r="4" />
							<path d="M12 2.5v3M12 18.5v3M4.58 4.58l2.12 2.12M17.3 17.3l2.12 2.12M2.5 12h3M18.5 12h3M4.58 19.42l2.12-2.12M17.3 6.7l2.12-2.12" />
						</svg>
					</span>
					<span className={styles.moonIcon} aria-hidden>
						<svg viewBox="0 0 24 24">
							<path d="M20.2 14.1A7.6 7.6 0 0 1 9.9 3.8 8.4 8.4 0 1 0 20.2 14.1Z" />
						</svg>
					</span>
				</button>
			</div>

			<div className={styles.stage} aria-live="polite">
				<TimelinePrototype paletteName={active.label} />
			</div>
		</main>
		</ThemeContext.Provider>
	);
}

function TimelinePrototype({ paletteName }: { paletteName: string }) {
	const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
	const scrollerRef = useRef<HTMLDivElement>(null);
	const scrollFrameRef = useRef<number | null>(null);
	const [activeIndex, setActiveIndex] = useState(0);

	const scrollToTimelineItem = (index: number, duration = 420) => {
		const item = itemRefs.current[index];
		const scroller = scrollerRef.current;
		if (!item || !scroller) return;

		if (scrollFrameRef.current) cancelAnimationFrame(scrollFrameRef.current);
		scroller.dataset.programmaticScroll = "true";

		const scrollerRect = scroller.getBoundingClientRect();
		const itemRect = item.getBoundingClientRect();
		const start = scroller.scrollTop;
		const target =
			start +
			itemRect.top -
			scrollerRect.top -
			scroller.clientHeight / 2 +
			item.clientHeight / 2;
		const startedAt = performance.now();
		const ease = (progress: number) => 1 - Math.pow(1 - progress, 3);

		const tick = (now: number) => {
			const progress = Math.min(1, (now - startedAt) / duration);
			scroller.scrollTop = start + (target - start) * ease(progress);
			if (progress < 1) {
				scrollFrameRef.current = requestAnimationFrame(tick);
			} else {
				delete scroller.dataset.programmaticScroll;
				scrollFrameRef.current = null;
			}
		};

		scrollFrameRef.current = requestAnimationFrame(tick);
	};

	return (
		<section
			className={styles.prototypePage}
			aria-label={`${paletteName} palette prototype`}
		>
			<LivingCopy onCue={(index) => scrollToTimelineItem(index, 1050)} />
			<CareerTimeline
				activeIndex={activeIndex}
				itemRefs={itemRefs}
				scrollerRef={scrollerRef}
				onActiveIndex={setActiveIndex}
				onSelect={(index) => scrollToTimelineItem(index, 420)}
			/>
		</section>
	);
}

function LivingCopy({ onCue }: { onCue: (index: number) => void }) {
	const noop = () => {};
	return (
		<article className={styles.livingCopy}>
			<h1>Aaryan Dave</h1>
			<p>
				I'm a software engineer @{" "}
				<InlineDetail
					label="Apple"
					popup={<ApplePopover />}
					wide
					onCue={() => onCue(cueIndex.apple)}
				/>{" "}
				in Austin. I work on the quiet machinery that helps my team ship
				faster.
			</p>
			<p>
				Earlier, I studied CS @{" "}
				<InlineDetail
					label="Purdue"
					popup={<PurduePopover />}
					onCue={() => onCue(cueIndex.purdue)}
				/>
				. Before Apple, I worked on applied ML @{" "}
				<InlineDetail
					label="APL"
					popup={<APLPopover />}
					onCue={() => onCue(cueIndex.apl)}
				/>{" "}
				and agentic platform services @{" "}
				<InlineDetail
					label="Marriott"
					popup={<MarriottPopover />}
					onCue={() => onCue(cueIndex.marriott)}
				/>
				.
			</p>
			<p>
				What I really love is{" "}
				<InlineDetail
					label="automation"
					popup={<AutomationPopover />}
					onCue={() => onCue(cueIndex.notionCli)}
				/>
				: analyzing a system, empowering the user, and watching it just work.
				The best ideas get the Apple-esque polish that make them feel
				inevitable.
			</p>
			<p>
				Find me on{" "}
				<InlineDetail
					label="LinkedIn"
					popup={<LinkedInPopover />}
					asLink
					href="https://www.linkedin.com/in/aaryandave/"
					onCue={noop}
				/>{" "}
				or{" "}
				<InlineDetail
					label="X"
					popup={<XPopover />}
					asLink
					href="https://x.com/aaryan_dv"
					onCue={noop}
				/>
				. Or press{" "}
				<InlineDetail
					label="here"
					popup={<HerePopover />}
					compact
					onCue={noop}
				/>{" "}
				if the page isn't saying enough.
			</p>
		</article>
	);
}

function CareerTimeline({
	activeIndex,
	itemRefs,
	scrollerRef,
	onActiveIndex,
	onSelect,
}: {
	activeIndex: number;
	itemRefs: MutableRefObject<Array<HTMLButtonElement | null>>;
	scrollerRef: RefObject<HTMLDivElement>;
	onActiveIndex: (index: number) => void;
	onSelect: (index: number) => void;
}) {
	const frameRef = useRef<number | null>(null);

	useEffect(() => {
		const scroller = scrollerRef.current;
		if (!scroller) return;

		const updateActiveItem = () => {
			const center =
				scroller.getBoundingClientRect().top + scroller.clientHeight / 2;
			let nextIndex = 0;
			let bestDistance = Number.POSITIVE_INFINITY;

			itemRefs.current.forEach((item, index) => {
				if (!item) return;
				const rect = item.getBoundingClientRect();
				const distance = Math.abs(rect.top + rect.height / 2 - center);
				if (distance < bestDistance) {
					bestDistance = distance;
					nextIndex = index;
				}
			});

			onActiveIndex(nextIndex);
		};

		const onScroll = () => {
			if (frameRef.current) cancelAnimationFrame(frameRef.current);
			frameRef.current = requestAnimationFrame(updateActiveItem);
		};

		updateActiveItem();
		scroller.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			scroller.removeEventListener("scroll", onScroll);
			if (frameRef.current) cancelAnimationFrame(frameRef.current);
		};
	}, [itemRefs, onActiveIndex, scrollerRef]);

	return (
		<div className={`${styles.timelineWrap} ${styles.magneticTimeline}`}>
			<div className={styles.timelineFade} aria-hidden />
			<div ref={scrollerRef} className={styles.timelineScroller}>
				<div className={styles.timelineSpacer} aria-hidden />
				{timeline.map((item, index) => (
					<button
						key={`${item.range}-${item.label}-${index}`}
						ref={(element) => {
							itemRefs.current[index] = element;
						}}
						type="button"
						className={`${styles.timelineItem} ${
							activeIndex === index ? styles.timelineActive : ""
						}`}
						onClick={() => onSelect(index)}
					>
						<span>{item.range}</span>
						<strong>{item.label}</strong>
						<em>{item.title}</em>
						<p>{item.body}</p>
					</button>
				))}
				<div className={styles.timelineSpacer} aria-hidden />
			</div>
		</div>
	);
}

function InlineDetail({
	label,
	popup,
	asLink = false,
	href,
	compact = false,
	wide = false,
	onCue,
}: {
	label: string;
	popup: ReactNode;
	asLink?: boolean;
	href?: string;
	compact?: boolean;
	wide?: boolean;
	onCue: () => void;
}) {
	const triggerRef = useRef<HTMLElement | null>(null);
	const [popupPosition, setPopupPosition] = useState({
		left: 0,
		top: 0,
		placement: "above" as "above" | "below",
	});
	const [open, setOpen] = useState(false);
	const [mounted, setMounted] = useState(false);
	useEffect(() => {
		setMounted(true);
	}, []);
	const show = () => {
		const rect = triggerRef.current?.getBoundingClientRect();
		if (rect) {
			const estimatedPopupHeight = 280;
			const flipBelow = rect.top < estimatedPopupHeight + 16;
			setPopupPosition({
				left: rect.left + rect.width / 2,
				top: flipBelow ? rect.bottom + 12 : rect.top - 12,
				placement: flipBelow ? "below" : "above",
			});
		}
		setOpen(true);
		onCue();
	};
	const hide = () => setOpen(false);
	const cueProps = {
		onMouseEnter: show,
		onMouseLeave: hide,
		onFocus: show,
		onBlur: hide,
	};

	const { vars: themeVars } = useContext(ThemeContext);
	const popupNode =
		mounted &&
		createPortal(
			<div
				className={`${styles.detailPopup} ${open ? styles.detailPopupOpen : ""} ${
				compact ? styles.detailPopupCompact : ""
			} ${wide ? styles.detailPopupWide : ""} ${
				popupPosition.placement === "below" ? styles.detailPopupBelow : ""
			}`}
				role="tooltip"
				style={
					{
						...themeVars,
						"--popup-left": `${popupPosition.left}px`,
						"--popup-top": `${popupPosition.top}px`,
					} as CSSProperties
				}
			>
				{popup}
			</div>,
			document.body,
		);

	if (asLink) {
		return (
			<>
				<a
					className={styles.inlineDetail}
					href={href ?? "#"}
					target="_blank"
					rel="noopener noreferrer"
					ref={(element) => {
						triggerRef.current = element;
					}}
					{...cueProps}
				>
					{label}
				</a>
				{popupNode}
			</>
		);
	}

	return (
		<>
			<span
				className={styles.inlineDetail}
				tabIndex={0}
				ref={(element) => {
					triggerRef.current = element;
				}}
				{...cueProps}
			>
				{label}
			</span>
			{popupNode}
		</>
	);
}

// ───────── Popover components ─────────

const mono: CSSProperties = {
	fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
};

function Redacted({ width = 80 }: { width?: number }) {
	return (
		<span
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

// Apple — Slack-styled internal channel
function ApplePopover() {
	const { mode } = useContext(ThemeContext);
	const slackAubergine = "#3F0E40";
	const slackPlum = "#350D36";
	const isDark = mode === "dark";
	const channelBg = isDark ? "#1a1d21" : "#ffffff";
	const channelFg = isDark ? "#d1d2d3" : "#1d1c1d";
	const channelHeaderFg = isDark ? "#ffffff" : "#1d1c1d";
	const channelDivider = isDark ? "#35373a" : "#e8e6e6";
	const channelMuted = isDark ? "#9a9b9d" : "#616061";
	return (
		<div>
			{/* macOS-style app window */}
			<div
				style={{
					border: `1px solid ${isDark ? "#2a2c2f" : "#d4d4d4"}`,
					borderRadius: 8,
					overflow: "hidden",
					boxShadow: "0 6px 18px -10px rgba(0,0,0,0.45)",
				}}
			>
				{/* Title bar with traffic lights */}
				<div
					style={{
						height: 22,
						background: isDark ? "#2c2e31" : "#e4e4e4",
						display: "flex",
						alignItems: "center",
						gap: 6,
						padding: "0 10px",
						borderBottom: `1px solid ${isDark ? "#1f2123" : "#cfcfcf"}`,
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
							color: isDark ? "#9a9b9d" : "#7a7a7a",
							letterSpacing: "0.04em",
						}}
					>
						Slack — agent-platform
					</span>
				</div>
				{/* Body: sidebar + channel */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "44px 1fr",
						minHeight: 130,
					}}
				>
					<div
						style={{
							background: `linear-gradient(180deg, ${slackAubergine}, ${slackPlum})`,
							padding: "10px 6px",
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 6,
						}}
					>
						<div
							style={{
								width: 26,
								height: 26,
								borderRadius: 6,
								background: "#ECB22E",
								color: slackPlum,
								display: "grid",
								placeItems: "center",
								fontWeight: 700,
								fontSize: 13,
								...mono,
							}}
						>
							A
						</div>
						<div
							style={{
								width: 22,
								height: 22,
								borderRadius: 4,
								background: "rgba(255,255,255,0.16)",
								color: "#fff",
								display: "grid",
								placeItems: "center",
								fontSize: 11,
							}}
						>
							#
						</div>
						<div
							style={{
								width: 22,
								height: 22,
								borderRadius: 4,
								background: "rgba(255,255,255,0.06)",
								color: "rgba(255,255,255,0.55)",
								display: "grid",
								placeItems: "center",
								fontSize: 11,
							}}
						>
							#
						</div>
					</div>
					<div
						style={{
							background: channelBg,
							color: channelFg,
							padding: "10px 12px",
						}}
					>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								gap: 6,
								borderBottom: `1px solid ${channelDivider}`,
								paddingBottom: 6,
								marginBottom: 8,
							}}
						>
							<span style={{ color: channelMuted, fontSize: 13 }}>#</span>
							<span
								style={{
									fontSize: 13,
									fontWeight: 700,
									color: channelHeaderFg,
								}}
							>
								agent-platform
							</span>
						</div>
						<SlackLine
							initial="A"
							color="#1264A3"
							name="aaryan"
							time="2:14 PM"
							fg={channelFg}
							muted={channelMuted}
						>
							wired up <Redacted width={70} /> — should unblock{" "}
							<Redacted width={50} />. fully automated
						</SlackLine>
						<SlackLine
							initial="?"
							color="#7C3085"
							name={<Redacted width={60} />}
							time="2:16 PM"
							fg={channelFg}
							muted={channelMuted}
						>
							<Redacted width={140} />
						</SlackLine>
					</div>
				</div>
			</div>
			<p
				style={{
					margin: "10px 0 0",
					fontSize: 12,
					color: "var(--muted)",
				}}
			>
				Most days look like this. Apple's secrets stay secret 🤫
			</p>
		</div>
	);
}

function dot(color: string): CSSProperties {
	return {
		width: 9,
		height: 9,
		borderRadius: "50%",
		background: color,
		display: "inline-block",
	};
}

function SlackLine({
	initial,
	color,
	name,
	time,
	fg,
	muted,
	children,
}: {
	initial: string;
	color: string;
	name: ReactNode;
	time: string;
	fg: string;
	muted: string;
	children: ReactNode;
}) {
	return (
		<div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
			<div
				style={{
					width: 22,
					height: 22,
					borderRadius: 4,
					background: color,
					color: "#fff",
					display: "grid",
					placeItems: "center",
					fontSize: 11,
					fontWeight: 700,
					flexShrink: 0,
				}}
			>
				{initial}
			</div>
			<div style={{ minWidth: 0, fontSize: 12, lineHeight: 1.45 }}>
				<div>
					<strong style={{ color: fg }}>{name}</strong>{" "}
					<span style={{ color: muted, fontSize: 10 }}>{time}</span>
				</div>
				<div style={{ color: fg }}>{children}</div>
			</div>
		</div>
	);
}

// Purdue — diploma (logo placeholder until real Purdue logo provided)
function PurduePopover() {
	return (
		<div
			style={{
				padding: 14,
				border: "1px solid var(--line-soft)",
				borderRadius: 6,
				background: "var(--surface)",
				textAlign: "center",
			}}
		>
			<div
				style={{
					fontFamily: "Georgia, serif",
					fontSize: 11,
					color: "var(--muted)",
					letterSpacing: "0.15em",
					textTransform: "uppercase",
				}}
			>
				Purdue University
			</div>
			<Image
				src="/purdue-seal.jpg"
				alt="Purdue University seal"
				width={44}
				height={44}
				quality={95}
				style={{
					borderRadius: "50%",
					objectFit: "cover",
					margin: "8px auto",
					display: "block",
				}}
			/>
			<div
				style={{
					fontFamily: "Georgia, serif",
					fontSize: 16,
					fontStyle: "italic",
					color: "var(--fg)",
				}}
			>
				Bachelor of Science
			</div>
			<div
				style={{
					fontSize: 11.5,
					color: "var(--muted)",
					marginTop: 4,
				}}
			>
				Computer Science · Machine Intelligence
			</div>
			<div
				style={{
					fontSize: 10,
					color: "var(--soft)",
					...mono,
					marginTop: 8,
					letterSpacing: "0.04em",
				}}
			>
				CONFERRED · MAY 2025
			</div>
		</div>
	);
}

// APL — project access (NDA labels)
function APLPopover() {
	const rows: Array<[string, "open" | "nda", string]> = [
		["P-001 · web scraping pipeline", "open", "PUBLIC"],
		["P-002 · supply chain analytics", "open", "PUBLIC"],
		["P-014 · semantic segmentation", "nda", "NDA"],
		["P-019 · ████████████", "nda", "NDA"],
	];
	return (
		<div style={{ display: "grid", gap: 6 }}>
			{rows.map(([name, status, level]) => (
				<div
					key={name}
					style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						gap: 8,
						padding: "8px 10px",
						border: `1px solid ${
							status === "open" ? "var(--line)" : "var(--line-soft)"
						}`,
						borderRadius: 4,
						...mono,
						fontSize: 11,
						color: status === "open" ? "var(--fg)" : "var(--muted)",
					}}
				>
					<span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
						{name}
					</span>
					<span
						style={{
							fontSize: 9,
							padding: "2px 6px",
							borderRadius: 2,
							background:
								status === "open"
									? "rgba(95, 165, 90, 0.15)"
									: "rgba(169, 135, 84, 0.18)",
							color: status === "open" ? "#5fa55a" : "var(--accent)",
							letterSpacing: "0.05em",
							flexShrink: 0,
						}}
					>
						{level}
					</span>
				</div>
			))}
		</div>
	);
}

// Marriott — vertical photo with CEO
function MarriottPopover() {
	return (
		<div>
			<div
				style={{
					position: "relative",
					width: "100%",
					aspectRatio: "16 / 10",
					borderRadius: 6,
					overflow: "hidden",
				}}
			>
				<Image
					src="/marriott-ceo.jpg"
					alt="Aaryan with Marriott CEO"
					fill
					sizes="320px"
					quality={90}
					style={{ objectFit: "cover" }}
				/>
			</div>
			<p style={{ margin: "10px 0 0", fontSize: 12.5, color: "var(--fg)" }}>
				Discussed AI 1-on-1 with the CEO.
			</p>
			<p style={{ margin: "4px 0 0", fontSize: 11, color: "var(--muted)" }}>
				Intern → part-time · Platform Engineering
			</p>
		</div>
	);
}

// automation — terminal
function AutomationPopover() {
	const term = {
		bg: "#0e0c10",
		chrome: "#1a1620",
		border: "#26222c",
		text: "#dcd6cc",
		dim: "#6b6571",
		green: "#8fd47a",
	};
	return (
		<div>
			<div
				style={{
					background: term.bg,
					border: `1px solid ${term.border}`,
					borderRadius: 6,
					overflow: "hidden",
					boxShadow: "0 6px 18px -10px rgba(0,0,0,0.45)",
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
					<span
						style={{
							marginLeft: "auto",
							marginRight: "auto",
							paddingLeft: 24,
							...mono,
							fontSize: 10,
							color: term.dim,
							letterSpacing: "0.04em",
						}}
					>
						~/aaryan
					</span>
				</div>
				<pre
					style={{
						margin: 0,
						padding: "10px 12px",
						...mono,
						fontSize: 11.5,
						lineHeight: 1.65,
						color: term.text,
						whiteSpace: "pre-wrap",
					}}
				>
					<span style={{ color: term.green }}>$</span> summarize my day{"\n"}
					<span style={{ color: term.dim }}>
						→ scanning notion · inbox · slack…
					</span>
					{"\n"}
					<span style={{ color: term.dim }}>→ drafting…</span>
					{"\n"}
					<span style={{ color: term.green }}>✓</span> saved to inbox{"\n"}
					<span style={{ color: term.dim }}>    /Inbox/2025-09-23.md</span>
					{"\n\n"}
					<span style={{ color: term.green }}>$</span> _
				</pre>
			</div>
			<p
				style={{ margin: "6px 0 0", fontSize: 11.5, color: "var(--muted)" }}
			>
				Same five clicks, one sentence.
			</p>
		</div>
	);
}

// LinkedIn — compact chip with LinkedIn brand color
function LinkedInPopover() {
	const linkedinBlue = "#0a66c2";
	return (
		<div
			style={{
				margin: "-14px -16px",
				borderRadius: 12,
				overflow: "hidden",
			}}
		>
			{/* Brand strip */}
			<div
				style={{
					background: linkedinBlue,
					padding: "6px 12px",
					display: "flex",
					alignItems: "center",
					gap: 6,
				}}
			>
				<span
					style={{
						display: "inline-grid",
						placeItems: "center",
						width: 18,
						height: 18,
						borderRadius: 3,
						background: "#ffffff",
						color: linkedinBlue,
						fontFamily: '"Helvetica Neue", Arial, sans-serif',
						fontWeight: 800,
						fontSize: 11,
						letterSpacing: "-0.04em",
					}}
				>
					in
				</span>
				<span
					style={{
						color: "#ffffff",
						fontSize: 11,
						fontWeight: 600,
						letterSpacing: "0.01em",
					}}
				>
					LinkedIn
				</span>
			</div>
			<div
				style={{
					display: "flex",
					gap: 12,
					alignItems: "center",
					padding: "12px 14px",
					background: "var(--popover)",
				}}
			>
				<Image
					src="/linkedin-avatar.jpeg"
					alt="Aaryan Dave"
					width={44}
					height={44}
					quality={95}
					style={{
						borderRadius: "50%",
						objectFit: "cover",
						flexShrink: 0,
						display: "block",
					}}
				/>
				<div style={{ minWidth: 0 }}>
					<div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>
						Aaryan Dave
					</div>
					<div
						style={{
							fontSize: 11,
							color: "var(--muted)",
							whiteSpace: "nowrap",
							overflow: "hidden",
							textOverflow: "ellipsis",
						}}
					>
						Software @ Apple
					</div>
					<div
						style={{
							fontSize: 10.5,
							color: linkedinBlue,
							fontWeight: 600,
							marginTop: 4,
						}}
					>
						view on LinkedIn →
					</div>
				</div>
			</div>
		</div>
	);
}

// X — follow card with X brand black
function XPopover() {
	return (
		<div
			style={{
				margin: "-14px -16px",
				borderRadius: 12,
				overflow: "hidden",
				background: "#000000",
				color: "#e7e9ea",
				padding: "14px 16px",
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 12,
				}}
			>
				<div style={{ display: "flex", gap: 10, alignItems: "center" }}>
					<Image
						src="/x-avatar.jpeg"
						alt="Aaryan"
						width={38}
						height={38}
						quality={95}
						style={{
							borderRadius: "50%",
							objectFit: "cover",
							flexShrink: 0,
							display: "block",
						}}
					/>
					<div>
						<div
							style={{
								fontSize: 14,
								fontWeight: 700,
								color: "#e7e9ea",
								display: "flex",
								alignItems: "center",
								gap: 4,
								lineHeight: 1.1,
							}}
						>
							Aaryan
							<span
								style={{
									display: "inline-grid",
									placeItems: "center",
									width: 14,
									height: 14,
									fontSize: 11,
									fontWeight: 900,
									color: "#e7e9ea",
									lineHeight: 1,
								}}
							>
								𝕏
							</span>
						</div>
						<div
							style={{ fontSize: 11, color: "#71767b", marginTop: 2 }}
						>
							@aaryan_dv
						</div>
					</div>
				</div>
				<button
					type="button"
					style={{
						padding: "6px 14px",
						background: "#ffffff",
						color: "#000000",
						border: "none",
						borderRadius: 999,
						fontSize: 12,
						fontWeight: 700,
						cursor: "pointer",
					}}
				>
					Follow
				</button>
			</div>
			<p style={{ margin: "10px 0 0", fontSize: 12, color: "#71767b" }}>
				I mostly lurk. Software design, dev tools, and agents.
			</p>
		</div>
	);
}

// here — compact centered "Coming soon"
function HerePopover() {
	return (
		<p
			style={{
				margin: 0,
				fontSize: 13,
				color: "var(--fg)",
				textAlign: "center",
				whiteSpace: "nowrap",
			}}
		>
			🔒 Coming soon.
		</p>
	);
}
