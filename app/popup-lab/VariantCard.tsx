"use client";

import React, { useEffect, useState } from "react";
import styles from "./lab.module.css";
import type { Variant } from "./types";

type FavState = "up" | "down" | null;

export function VariantCard({
	popoverId,
	variant,
	soundEnabled,
	motionEnabled,
}: {
	popoverId: string;
	variant: Variant;
	soundEnabled: boolean;
	motionEnabled: boolean;
}) {
	const [playing, setPlaying] = useState(false);
	const [playKey, setPlayKey] = useState(0);
	const [fav, setFav] = useState<FavState>(null);

	const storageKey = `popup-lab:fav:${popoverId}:${variant.id}`;

	useEffect(() => {
		try {
			const raw = localStorage.getItem(storageKey);
			if (raw === "up" || raw === "down") setFav(raw);
		} catch {}
	}, [storageKey]);

	const setFavPersist = (next: FavState) => {
		setFav(next);
		try {
			if (next === null) localStorage.removeItem(storageKey);
			else localStorage.setItem(storageKey, next);
		} catch {}
	};

	const play = () => {
		setPlayKey((k) => k + 1);
		setPlaying(true);
	};

	const stop = () => setPlaying(false);

	const Component = variant.Component;

	return (
		<div className={styles.card}>
			<div className={styles.cardMeta}>
				<span className={styles.cardId}>{variant.id}</span>
				<span className={styles.cardName}>{variant.name}</span>
				{variant.tags.map((tag) => (
					<span key={tag} className={styles.tag}>
						{tag}
					</span>
				))}
				<button
					type="button"
					className={styles.favBtn}
					data-fav={fav === "up" ? "up" : undefined}
					onClick={() => setFavPersist(fav === "up" ? null : "up")}
					aria-label="Mark as favorite"
				>
					▲
				</button>
				<button
					type="button"
					className={styles.favBtn}
					data-fav={fav === "down" ? "down" : undefined}
					onClick={() => setFavPersist(fav === "down" ? null : "down")}
					aria-label="Mark as disliked"
				>
					▼
				</button>
			</div>
			<div
				className={styles.cardStage}
				onMouseEnter={play}
				onMouseLeave={stop}
				onFocus={play}
				onBlur={stop}
				onPointerDown={(event) => {
					if (event.pointerType === "touch") play();
				}}
				tabIndex={0}
				role="button"
				aria-label={`Play ${variant.name}`}
			>
				<div className={styles.stageInner}>
					<Component
						key={playKey}
						playing={playing}
						playKey={playKey}
						soundEnabled={soundEnabled}
						motionEnabled={motionEnabled}
					/>
				</div>
			</div>
			<div className={styles.cardFootHint}>hover · tap · focus to replay</div>
		</div>
	);
}
