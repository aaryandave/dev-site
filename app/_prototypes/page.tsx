// Staging route disabled — prototype was promoted to the homepage.
// Kept on disk for reference. The parent folder `_prototypes` is
// underscore-prefixed so Next.js App Router treats it as private
// and excludes it from routing.
import PortfolioHome from "../components/Home/PortfolioHome";

export const metadata = {
	title: "Portfolio Prototypes | Aaryan Dave",
	description: "Three barebones portfolio directions for Aaryan Dave.",
};

export default function PrototypesPage() {
	return <PortfolioHome />;
}
