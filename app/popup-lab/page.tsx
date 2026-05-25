import { notFound } from "next/navigation";
import PopupLab from "./PopupLab";

export const metadata = {
	title: "Popup Lab — Aaryan Dave",
	description: "Animation prototypes for the homepage popovers.",
};

export default function PopupLabPage() {
	if (process.env.NODE_ENV === "production") notFound();
	return <PopupLab />;
}
