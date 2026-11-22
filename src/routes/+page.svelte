<script lang="ts">
	import { advisors, education, news, publications, service } from '$lib/data/profile';

	const email = 'saij@iiitd.ac.in';
	const orcid = 'https://orcid.org/0009-0001-7913-9907';
	const scholar = 'https://scholar.google.com/citations?user=0urOgxQAAAAJ&hl=en';

	let openBib = $state<string | null>(null);
	let copiedBib = $state<string | null>(null);

	async function copyBib(title: string, text: string) {
		try {
			await navigator.clipboard.writeText(text);
			copiedBib = title;
			setTimeout(() => (copiedBib = null), 1500);
		} catch {
			openBib = title;
		}
	}

	const advisorLinks = advisors
		.map(
			(advisor) =>
				`<a href="${advisor.url}" target="_blank" rel="noreferrer noopener">${advisor.name}</a>`
		)
		.join(' and ');

	function formatAuthors(authorsStr: string) {
		return authorsStr
			.split(',')
			.map((author) => {
				const trimmed = author.trim();
				if (trimmed === 'Sai Varun Jamalpoor') {
					return `<strong>${trimmed}</strong>`;
				}
				return trimmed;
			})
			.join(', ');
	}

	const kindLabel = {
		award: 'Award',
		paper: 'Paper',
		service: 'Service',
		milestone: 'Milestone'
	} as const;

	// Group news by year, keeping the order given in profile.ts (newest first).
	const newsByYear = news.reduce<{ year: string; items: typeof news }[]>((groups, item) => {
		const [month, year] = item.date.split(' ');
		const entry = { ...item, date: month };
		const last = groups.at(-1);
		if (last && last.year === year) last.items.push(entry);
		else groups.push({ year, items: [entry] });
		return groups;
	}, []);

	const canonicalName = 'Sai Varun Jamalpoor';
	const surnames = ['Jamalpoor', 'Jamalpur'];
	const nameVariants = Array.from(
		new Set([
			'Sai Varun',
			'Saivarun',
			'Sai Varun J',
			'SVJ',
			'Sai Varun IIITD',
			'Sai Varun IIIT Delhi',
			...surnames.flatMap((surname) => [
				`Sai Varun ${surname}`,
				`Saivarun ${surname}`,
				`Sai ${surname}`,
				`S V ${surname}`,
				`${surname} Sai Varun`,
				`Sai Varun ${surname} IIITD`
			])
		])
	).filter((name) => name !== canonicalName);

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: canonicalName,
		alternateName: nameVariants,
		url: 'https://thesvj.github.io',
		image: 'https://thesvj.github.io/profile_avatar.jpg',
		jobTitle: 'PhD Student',
		affiliation: {
			'@type': 'CollegeOrUniversity',
			name: 'IIIT-Delhi',
			url: 'https://www.iiitd.ac.in'
		},
		email: 'saij@iiitd.ac.in',
		sameAs: [
			'https://github.com/thesvj',
			'https://scholar.google.com/citations?user=0urOgxQAAAAJ',
			'https://orcid.org/0009-0001-7913-9907',
			'https://x.com/saij_029',
			'https://www.linkedin.com/in/sai-varun-jamalpoor-1020b1285/'
		]
	});
	const jsonLdScript = `<script type="application/ld+json">${jsonLd}</` + `script>`;
</script>

<svelte:head>
	<title>Sai Varun Jamalpoor | PhD Student at IIIT-Delhi</title>
	<link rel="canonical" href="https://thesvj.github.io/" />
	<meta
		name="description"
		content="Sai Varun Jamalpoor is a PhD Student at IIIT-Delhi working on the interpretability of vision and language models, and on world models that learn from visual data."
	/>
	<meta property="og:title" content="Sai Varun Jamalpoor | PhD Student at IIIT-Delhi" />
	<meta
		property="og:description"
		content="PhD Student at IIIT-Delhi working on the interpretability of vision and language models, and on world models that learn from visual data."
	/>
	<meta property="og:url" content="https://thesvj.github.io/" />
	<meta property="og:type" content="profile" />
	<meta name="twitter:title" content="Sai Varun Jamalpoor | PhD Student at IIIT-Delhi" />
	<meta
		name="twitter:description"
		content="PhD Student at IIIT-Delhi working on the interpretability of vision and language models, and on world models that learn from visual data."
	/>
	{@html jsonLdScript}
</svelte:head>

<div class="home-shell">
	<section class="intro container" id="about" style="scroll-margin-top: 88px;">
		<div class="profile-rail">
			<img
				class="portrait"
				src="/profile_avatar.jpg"
				alt="Sai Varun Jamalpoor portrait"
				width="220"
				height="220"
			/>
			<div class="contact-block">
				<p class="section-kicker">Contact</p>
				<p class="contact-line"><a href="mailto:{email}">{email}</a></p>
				<ul class="profile-links">
					<li><a href="/cv.pdf" target="_blank" rel="noreferrer noopener">CV</a></li>
					<li>
						<a href={scholar} target="_blank" rel="noreferrer noopener">Scholar</a>
					</li>
					<li>
						<a href="https://github.com/thesvj" target="_blank" rel="noreferrer noopener">GitHub</a>
					</li>
					<li><a href={orcid} target="_blank" rel="noreferrer noopener">ORCID</a></li>
					<li>
						<a
							href="https://www.linkedin.com/in/sai-varun-jamalpoor-1020b1285/"
							target="_blank"
							rel="noreferrer noopener">LinkedIn</a
						>
					</li>
					<li>
						<a href="https://x.com/saij_029" target="_blank" rel="noreferrer noopener">X</a>
					</li>
				</ul>
			</div>
		</div>

		<div class="identity">
			<p class="eyebrow">PhD Student, Computer Science, IIIT-Delhi</p>
			<h1>Sai Varun Jamalpoor</h1>
			<p class="summary">
				I am a PhD student in Computer Science at IIIT-Delhi, advised by {@html advisorLinks}. My
				research is on the interpretability of vision and language models. I want to understand how
				large vision and language models perform the tasks they do, by identifying the internal
				representations and mechanisms that produce their behaviour.
			</p>
			<p class="summary">
				My longer-term goal is to build world models: systems that develop a basic understanding of
				the world by learning from visual data alone, much as humans and animals learn by observing
				their surroundings.
			</p>

			<dl class="fact-list">
				<div>
					<dt>Affiliation</dt>
					<dd>Applied Data Science Lab, IIIT-Delhi</dd>
				</div>
				<div>
					<dt>Research</dt>
					<dd>Interpretability · Vision and language models · World models</dd>
				</div>
			</dl>
		</div>
	</section>

	<section class="container section-block" id="research" style="scroll-margin-top: 88px;">
		<div class="section-head">
			<h2>Publications</h2>
		</div>
		<div class="section-body">
	
			<div class="publication-list">
				{#each publications as pub (pub.title)}
					<article class="publication">
						<div class="publication-meta">
							<span>{pub.venue}</span>
							<span class="status" class:review={pub.status === 'under-review'}>
								{pub.status === 'published' ? 'Published' : 'Under review'} · {pub.year}
							</span>
						</div>
						<h3>{pub.title}</h3>
						<p class="authors">{@html formatAuthors(pub.authors)}</p>
						<p class="summary-text">{pub.tldr}</p>
						{#if pub.contribution}
							<p class="summary-text"><em>My part:</em> {pub.contribution}</p>
						{/if}
						{#if pub.links.paper || pub.links.code || pub.links.project || pub.bibtex}
							<div class="inline-links">
								{#if pub.links.paper}
									<a href={pub.links.paper} target="_blank" rel="noreferrer noopener">Paper</a>
								{/if}
								{#if pub.links.code}
									<a href={pub.links.code} target="_blank" rel="noreferrer noopener">Code</a>
								{/if}
								{#if pub.links.project}
									<a href={pub.links.project}>Project</a>
								{/if}
								{#if pub.bibtex}
									<button
										type="button"
										class="link-button"
										aria-expanded={openBib === pub.title}
										onclick={() => (openBib = openBib === pub.title ? null : pub.title)}
									>
										BibTeX
									</button>
								{/if}
							</div>
						{/if}
						{#if pub.bibtex && openBib === pub.title}
							<div class="bibtex">
								<button
									type="button"
									class="link-button copy"
									onclick={() => copyBib(pub.title, pub.bibtex ?? '')}
								>
									{copiedBib === pub.title ? 'Copied' : 'Copy'}
								</button>
								<pre>{pub.bibtex}</pre>
							</div>
						{/if}
					</article>
				{/each}
			</div>
		</div>
	</section>

	<section class="container section-block" id="updates" style="scroll-margin-top: 88px;">
		<div class="section-head">
			<h2>Recent Updates</h2>
		</div>
		<div class="section-body">
			<div class="news">
				{#each newsByYear as group (group.year)}
					<div class="news-year">
						<h3 class="news-year-label">{group.year}</h3>
						<ul class="news-list">
							{#each group.items as item, i (i)}
								<li>
									<span class="news-month">{item.date}</span>
									<p class="news-text">
										<span class="news-tag tag-{item.kind}">{kindLabel[item.kind]}</span>
										{item.text}
									</p>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="container section-block" id="teaching" style="scroll-margin-top: 88px;">
		<div class="section-head">
			<h2>Teaching and Service</h2>
		</div>
		<div class="section-body">
			<ul class="row-list">
				{#each service as item}
					<li>
						<span class="row-label">{item.role}</span>
						<span class="row-text">{item.details}</span>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="container section-block" id="education" style="scroll-margin-top: 88px;">
		<div class="section-head">
			<h2>Education</h2>
		</div>
		<div class="section-body">
			<div class="education-list">
				{#each education as item}
					<article class="education-item">
						<div class="education-head">
							<div>
								<h3>{item.institution}</h3>
								<p>{item.degree}</p>
							</div>
							<span>{item.period}</span>
						</div>
						{#if item.description}
						<p>{item.description}</p>
					{/if}
					</article>
				{/each}
			</div>
		</div>
	</section>
</div>

<style>
	.home-shell {
		padding: 1.5rem 0 4.5rem;
	}

	.intro {
		display: grid;
		grid-template-columns: 220px minmax(0, 1fr);
		gap: 2rem;
		align-items: start;
		padding-top: 1rem;
	}

	.profile-rail {
		display: grid;
		gap: 1rem;
	}

	.portrait {
		width: 100%;
		height: auto;
		aspect-ratio: 1;
		object-fit: cover;
		border: 1px solid var(--border);
		border-radius: 4px;
		filter: grayscale(0.08) contrast(1.02);
	}

	.contact-block {
		padding-top: 0.25rem;
		border-top: 1px solid var(--border);
	}

	.section-kicker,
	.eyebrow,
	.publication-meta,
	.education-item span,
	dt {
		font-family: var(--mono);
		font-size: 10px;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.eyebrow {
		margin: 0 0 0.75rem;
	}

	h1 {
		font-family: var(--serif);
		font-size: clamp(2.6rem, 4.2vw, 4.2rem);
		line-height: 0.96;
		letter-spacing: -0.04em;
		margin: 0;
		max-width: 9ch;
	}

	.summary {
		margin: 1rem 0 0;
		max-width: 68ch;
		font-size: 1.08rem;
		line-height: 1.8;
		color: var(--text-secondary);
	}

	.fact-list {
		display: grid;
		gap: 0.8rem;
		margin: 1.5rem 0 0;
	}

	.fact-list div {
		display: grid;
		grid-template-columns: 100px minmax(0, 1fr);
		gap: 1rem;
		align-items: start;
		padding-top: 0.8rem;
		border-top: 1px solid var(--border);
	}

	dt,
	.section-head h2,
	.education-item h3,
	.publication h3 {
		margin: 0;
	}

	dd {
		margin: 0;
		line-height: 1.7;
		color: var(--text-primary);
	}

	.section-block p,
	.row-text,
	.education-item p,
	.authors,
	.summary-text {
		color: var(--text-secondary);
		line-height: 1.75;
	}

	.section-block {
		display: grid;
		grid-template-columns: 220px minmax(0, 1fr);
		gap: 2rem;
		padding-top: 2.25rem;
		margin-top: 2.25rem;
		/* divider inset to the content edges, not the container padding */
		background: linear-gradient(var(--border), var(--border)) top center / calc(100% - 4rem) 1px
			no-repeat;
	}

	.identity {
		max-width: 760px;
	}

	.section-body {
		max-width: 760px;
	}

	.section-head h2 {
		position: sticky;
		top: 84px;
		font-family: var(--serif);
		font-size: 1.35rem;
		line-height: 1.2;
		letter-spacing: -0.02em;
		color: var(--text-primary);
	}

	.publication-list {
		display: grid;
		gap: 2.25rem;
	}

	.publication + .publication {
		padding-top: 2.25rem;
		border-top: 1px solid var(--border);
	}

	.status {
		color: var(--accent-teal);
		white-space: nowrap;
	}

	.status.review {
		color: var(--accent-amber);
	}

	.publication-meta {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 0.5rem;
	}

	.publication h3 {
		font-family: var(--serif);
		font-size: 1.2rem;
		line-height: 1.35;
		letter-spacing: -0.02em;
		color: var(--text-primary);
	}

	.authors {
		margin: 0.5rem 0 0;
		font-size: 0.98rem;
	}

	.summary :global(a) {
		color: var(--text-primary);
		border-bottom: 1px solid var(--border-hover);
		transition:
			color 0.15s,
			border-color 0.15s;
	}

	.summary :global(a:hover) {
		color: var(--accent-teal);
		border-bottom-color: var(--accent-teal);
	}

	.summary-text {
		margin: 0.75rem 0 0;
	}

	.inline-links {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
		margin-top: 1rem;
	}

	.inline-links a,
	.contact-line a {
		color: var(--text-primary);
		text-decoration: none;
		border-bottom: 1px solid transparent;
	}

	.link-button {
		font: inherit;
		background: none;
		border: none;
		border-bottom: 1px solid transparent;
		padding: 0;
		color: var(--text-primary);
		cursor: pointer;
	}

	.link-button:hover {
		border-bottom-color: var(--accent-teal);
		color: var(--accent-teal);
	}

	.bibtex {
		position: relative;
		margin-top: 0.75rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 6px;
	}

	.bibtex pre {
		margin: 0;
		padding: 0.9rem 1rem;
		overflow-x: auto;
		font-family: var(--mono);
		font-size: 12px;
		line-height: 1.5;
		white-space: pre;
	}

	.bibtex .copy {
		position: absolute;
		top: 0.5rem;
		right: 0.75rem;
		font-family: var(--mono);
		font-size: 11px;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		background: var(--bg-secondary);
	}

	.inline-links a:hover,
	.contact-line a:hover {
		border-bottom-color: var(--accent-teal);
		color: var(--accent-teal);
	}

	.row-list {
		list-style: none;
		display: grid;
	}

	.row-list li {
		display: grid;
		grid-template-columns: 9.5rem minmax(0, 1fr);
		gap: 1rem;
		padding: 0.7rem 0;
		border-top: 1px solid var(--border);
	}

	.row-list li:first-child {
		border-top: none;
		padding-top: 0.1rem;
	}

	.row-label {
		font-family: var(--mono);
		font-size: 11px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		padding-top: 0.3rem;
		line-height: 1.5;
	}

	.news {
		display: grid;
		gap: 1.75rem;
	}

	.news-year-label {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin: 0 0 0.4rem;
		font-family: var(--mono);
		font-size: 11px;
		font-weight: 500;
		letter-spacing: 0.14em;
		color: var(--text-primary);
	}

	.news-year-label::after {
		content: '';
		flex: 1;
		height: 1px;
		background: var(--border);
	}

	.news-list {
		list-style: none;
		display: grid;
	}

	.news-list li {
		display: grid;
		grid-template-columns: 3rem minmax(0, 1fr);
		gap: 0.75rem;
		padding: 0.55rem 0;
	}

	.news-month {
		font-family: var(--mono);
		font-size: 11px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		padding-top: 0.35rem;
		line-height: 1.5;
	}

	.news-text {
		margin: 0;
		color: var(--text-secondary);
		line-height: 1.7;
	}

	.news-tag {
		--tag: var(--text-muted);
		display: inline-block;
		margin-right: 0.45rem;
		padding: 0.05rem 0.45rem;
		border-radius: var(--radius-sm);
		font-family: var(--mono);
		font-size: 10px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		line-height: 1.6;
		vertical-align: 0.12em;
		color: var(--tag);
		background: color-mix(in srgb, var(--tag) 11%, transparent);
	}

	.tag-award {
		--tag: var(--accent-amber);
	}

	.tag-paper {
		--tag: var(--accent-teal);
	}

	.tag-service {
		--tag: var(--accent-blue);
	}

	.tag-milestone {
		--tag: var(--accent-purple);
	}

	.education-list {
		display: grid;
		gap: 1rem;
	}

	.education-item + .education-item {
		padding-top: 1rem;
		border-top: 1px solid var(--border);
	}

	.education-head {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		align-items: baseline;
		flex-wrap: wrap;
	}

	.education-head h3 {
		font-family: var(--serif);
		font-size: 1.08rem;
		line-height: 1.35;
		color: var(--text-primary);
	}

	.education-head p {
		margin: 0.25rem 0 0;
	}

	.contact-line {
		margin: 0.35rem 0 0;
		color: var(--text-secondary);
		overflow-wrap: anywhere;
	}

	.profile-links {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.9rem;
		margin-top: 0.6rem;
		font-family: var(--mono);
		font-size: 12px;
		letter-spacing: 0.04em;
	}

	.profile-links a {
		color: var(--text-primary);
		border-bottom: 1px solid var(--border-hover);
	}

	.profile-links a:hover {
		color: var(--accent-teal);
		border-bottom-color: var(--accent-teal);
	}

	@media (max-width: 900px) {
		.intro {
			grid-template-columns: 1fr;
		}

		.profile-rail {
			order: 2;
			grid-template-columns: 112px minmax(0, 1fr);
			align-items: start;
			gap: 1.25rem;
			max-width: 520px;
		}

		.contact-block {
			border-top: none;
			padding-top: 0;
		}

		.section-block {
			grid-template-columns: 1fr;
			gap: 0.9rem;
		}

		.section-head h2 {
			position: static;
		}
	}

	@media (max-width: 640px) {
		.home-shell {
			padding-top: 1rem;
		}

		.section-block {
			background-size: calc(100% - 2.5rem) 1px;
		}

		.fact-list div,
		.row-list li {
			grid-template-columns: 1fr;
			gap: 0.25rem;
		}
	}
</style>
