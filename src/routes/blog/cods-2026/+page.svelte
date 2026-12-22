<svelte:head>
	<title>Three days at CODS 2026 | Sai Varun Jamalpoor</title>
	<meta
		name="description"
		content="Notes from CODS 2026 at Dhirubhai Ambani University, Gandhinagar, which I attended on a student travel grant."
	/>
	<meta property="og:title" content="Three days at CODS 2026" />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://thesvj.github.io/blog/cods-2026/" />
	<link rel="canonical" href="https://thesvj.github.io/blog/cods-2026/" />
</svelte:head>

<article class="container post">
	<p class="meta">December 2026 · Gandhinagar</p>
	<h1>Three days at CODS 2026</h1>

	<p>
		I work on the interpretability of vision and language models, so most of my reading sits in one
		narrow corner of machine learning. CODS, the ACM India conference on data science, is much wider
		than that. This year it was held at Dhirubhai Ambani University in Gandhinagar from 13 to 16
		December. I joined from the 14th, on a student travel grant.
	</p>

	<img
		class="wide"
		src="/blog/cods-2026/hall.jpg"
		width="800"
		height="450"
		alt="A speaker in front of the CODS 2026 screen, seen from the audience in the lecture theatre"
	/>

	<h2>Day one: people and AI</h2>
	<p>
		The first keynote was by Nisheeth Vishnoi from Yale, on AI, work and human ability. The question
		is simple to state: when should a person hand a task to an AI? His models separate two skills,
		doing the work and checking the work. What you delegate depends on both, and over time
		delegating also changes the skills you keep.
	</p>
	<p>
		In the afternoon, Christina Leslie from Memorial Sloan Kettering spoke about AI for single-cell
		and spatial biology. One of the models, DynaVelo, uses a neural ODE to describe how cells change
		over time. Learning the dynamics of a system from data is close to what world models try to do
		with video, so there is a clear link to the problems I read about.
	</p>
	<p>
		That evening there was also a mentorship session, with small tables of students and mentors
		discussing research direction, publishing and collaboration. The themes were the ones every PhD
		student worries about: how to pick a direction, where to publish, and how to find people to work
		with.
	</p>

	<h2>Day two: small models, big models and posters</h2>
	<p>
		Ganesh Ramakrishnan from IIT Bombay spoke about BharatGen, which builds foundation models across
		22 Indian languages. His point was that small and large models are not separate choices, and
		that work on one feeds the other. I was part of a team that built an English–Manipuri
		translation system this year, so building for Indian languages with limited resources is a
		problem I know a little from the inside.
	</p>
	<p>
		Manohar Swaminathan from Microsoft Research India then asked how research should be judged in
		the age of AI, and argued for looking at impact and not only at papers.
	</p>
	<p>
		The main track posters came after that. Two titles from the accepted list are close to my area:
		<em
			>Beyond Explainability: Towards Justifiable ViTs by Redirecting Feature Focus to Rare Patches</em
		>
		by Thomas John and Mrinal Das, and
		<em>Auditing and Suppressing Targeted Reconstruction in Diffusion Language Models</em> by Devansh
		Chaudhary and co-authors. One is about where a vision model puts its attention, the other about what
		a diffusion language model can be made to reconstruct. Both topics come back to what a model has really
		learned, which is the question I care about most.
	</p>

	<h2>Day three: choosing the right data</h2>
	<p>
		The last keynote was by Anirban Dasgupta from IIT Gandhinagar, on coresets. A coreset is a small
		summary of a dataset, chosen so that solving your problem on the summary gives nearly the same
		answer as solving it on the full data. The talk covered recent results, including fair machine
		learning and privacy. The day ended with early career talks and the awards session.
	</p>

	<div class="pair">
		<img
			src="/blog/cods-2026/group.jpg"
			width="800"
			height="800"
			loading="lazy"
			alt="Five attendees standing in front of the CODS 2026 banner"
		/>
		<img
			src="/blog/cods-2026/selfie.jpg"
			width="800"
			height="800"
			loading="lazy"
			alt="A selfie of three attendees in front of the CODS 2026 banner"
		/>
	</div>

	<h2>What I am taking back</h2>
	<p>
		The idea I want to keep is from the first keynote: doing a task and checking a task are
		different skills. Models are getting better at the doing, so more of our work becomes checking.
		But a correct answer does not tell you how the model reached it. For me, that is the case for
		interpretability: it gives us something to check besides the final answer.
	</p>
	<p>
		Thank you to ACM IKDD and the CODS 2026 organisers for the travel grant, and to the team at DAU
		for hosting us. If you are a student in India working on data science or machine learning, look
		out for the grant call next year. You do not need an accepted paper to apply.
	</p>
	<p class="links">
		<a href="https://ikdd.acm.org/cods-2026/" target="_blank" rel="noreferrer noopener"
			>CODS 2026 website</a
		>
	</p>
</article>

<style>
	.post {
		max-width: 740px;
		padding-top: 4rem;
		padding-bottom: 3rem;
	}
	.meta {
		font-family: var(--mono);
		font-size: 12px;
		color: var(--text-muted);
	}
	h1 {
		font: 500 clamp(2.2rem, 5vw, 3.2rem)/1.2 var(--serif);
		color: var(--text-primary);
		letter-spacing: -0.02em;
		margin: 0.75rem 0 2rem;
	}
	h2 {
		font: 500 1.5rem/1.3 var(--serif);
		color: var(--text-primary);
		margin: 2.5rem 0 0.75rem;
	}
	p + p {
		margin-top: 1.1rem;
	}
	img {
		width: 100%;
		height: auto;
		border-radius: var(--radius-md);
	}
	.wide {
		margin-top: 2rem;
	}
	.pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
		margin-top: 2rem;
	}
	.links a {
		color: var(--accent-teal);
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	@media (max-width: 640px) {
		.post {
			padding-top: 2.5rem;
		}
	}
</style>
