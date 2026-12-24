import Cards from "./cards/Cards.tsx";
import { BLURB, LEAD, STORIES } from "./content.ts";
import css from "./page.module.css";
import Roll from "./story/Roll.tsx";
import { HELLO } from "./story/shapes.ts";

export default function Home() {
	return (
		<div className={css.track} data-track>
			<main className={css.page} data-page>
				<svg className={css.line} data-line aria-hidden="true" />
				<section className={css.bio}>
					<div className={css.hello} data-hello>
						<noscript>
							<svg viewBox="-12 -6 300 116" aria-hidden="true">
								<linearGradient id="six">
									{[6, 5, 4, 3, 2, 1].map((c, i) => (
										<stop key={c} offset={i / 5} stopColor={`var(--c${c})`} />
									))}
								</linearGradient>
								<path d={HELLO} stroke="url(#six)" />
							</svg>
						</noscript>
					</div>
					<h1>{LEAD}</h1>
					<p>{BLURB}</p>
					<Cards />
				</section>
				<div className={css.top}>
					<h2>How I got here</h2>
					<Roll />
				</div>
				<ol className={css.list} data-list>
					{STORIES.map((s) => (
						<li key={s.id} id={s.id} data-story data-shape={s.shape}>
							<h3>
								<a href={`#${s.id}`}>
									<b>{s.title}</b>
									<span>{s.when}</span>
								</a>
							</h3>
							<div className={css.body} data-body>
								<div>
									{s.text.map((p) => (
										<p key={p}>{p}</p>
									))}
								</div>
							</div>
						</li>
					))}
				</ol>
			</main>
		</div>
	);
}
