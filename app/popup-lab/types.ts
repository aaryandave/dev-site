import type { ComponentType } from "react";

export type VariantTag = "audio" | "desktop-only" | "framer" | "one-shot" | "loops";

export type VariantProps = {
	playing: boolean;
	playKey: number;
	soundEnabled: boolean;
	motionEnabled: boolean;
};

export type Variant = {
	id: string; // e.g. "V01"
	name: string;
	tags: VariantTag[];
	Component: ComponentType<VariantProps>;
};
