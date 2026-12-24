import "../global.css";
import type { Metadata, Viewport } from "next";
import { LEAD } from "./content.ts";

export const metadata: Metadata = {
	metadataBase: new URL("https://aaryandave.dev"),
	title: "Aaryan Dave",
	description: LEAD,
	openGraph: {
		title: "Aaryan Dave",
		description: LEAD,
		url: "/",
		siteName: "Aaryan Dave",
		images: [
			{
				url: "/og.png",
				width: 1200,
				height: 630,
				alt: "aaryan dave, handwritten in one line of six colors. Software Engineer @ Apple",
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: { card: "summary_large_image", creator: "@aaryan_dv" },
	alternates: { canonical: "/" },
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#e9e8e5" },
		{ media: "(prefers-color-scheme: dark)", color: "#161617" },
	],
};

// Runs before the first paint, so the list never flashes open. Without JavaScript every story stays open,
// and if the rest of the code has not arrived after a few seconds, they open again.
const MODE = `document.documentElement.dataset.mode=matchMedia("(prefers-reduced-motion:reduce)").matches?"all":"one";setTimeout(function(){var d=document.documentElement.dataset;if(!("ready" in d))d.mode="all"},4000)`;

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed string */}
				<script dangerouslySetInnerHTML={{ __html: MODE }} />
			</head>
			<body>{children}</body>
		</html>
	);
}
