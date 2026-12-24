"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef } from "react";
import linkedinPhoto from "../../public/linkedin-avatar.jpeg";
import xPhoto from "../../public/x-avatar.jpeg";
import { LINKEDIN, X } from "../content.ts";
import css from "./cards.module.css";
import { deal } from "./deal.ts";

const LINKEDIN_LOGO =
	"M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56z";
const X_LOGO =
	"M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z";

// The card is a stack of thin layers, so it has a real edge when it tilts
const LAYERS = Array.from({ length: 20 }, (_, i) => i / 2 - 6);

function Card(props: {
	href: string;
	look: string;
	logo: string;
	children: ReactNode;
}) {
	// Hidden from screen readers: it is a picture of the tile, which is the real link
	return (
		<a
			className={`${css.card} ${props.look}`}
			href={props.href}
			target="_blank"
			rel="noopener"
			tabIndex={-1}
			aria-hidden="true"
			data-card
		>
			<div className={css.slab}>
				{LAYERS.map((z) => (
					<i key={z} style={{ transform: `translateZ(${z}px)` }} />
				))}
				<div className={css.face}>
					<div className={css.content}>
						<div>
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<path d={props.logo} />
							</svg>
						</div>
						{props.children}
					</div>
				</div>
			</div>
		</a>
	);
}

/** The links are the cards: small tiles that grow into the empty space beside them */
export default function Cards() {
	const box = useRef<HTMLDivElement>(null);
	useEffect(() => deal(box.current as HTMLDivElement, LINKEDIN.roles), []);

	return (
		<div className={css.links} ref={box}>
			<a
				className={css.tile}
				href={LINKEDIN.href}
				target="_blank"
				rel="noopener"
				data-tile
			>
				LinkedIn
			</a>
			<a
				className={`${css.tile} ${css.second}`}
				href={X.href}
				target="_blank"
				rel="noopener"
				data-tile
			>
				X
			</a>
			<Card href={LINKEDIN.href} look={css.linkedin} logo={LINKEDIN_LOGO}>
				<Image src={linkedinPhoto} alt="" width={68} height={68} />
				<div className={css.wide}>
					<b>{LINKEDIN.name}</b>
					<div className={css.live} data-live>
						<div>
							<small>{LINKEDIN.roles[0][0]}</small>
							<small>{LINKEDIN.roles[0][1]}</small>
						</div>
						<div />
					</div>
				</div>
				<div className={css.sheen} data-sheen />
			</Card>
			<Card href={X.href} look={css.x} logo={X_LOGO}>
				<Image src={xPhoto} alt="" width={68} height={68} />
				<div className={css.low}>
					<b>{X.name}</b>
					<small>{X.note}</small>
				</div>
				<div className={css.since}>
					{X.since[0]}
					<br />
					{X.since[1]}
				</div>
			</Card>
		</div>
	);
}
