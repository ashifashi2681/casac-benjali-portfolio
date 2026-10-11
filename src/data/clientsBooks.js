/**
 * Content for the Clients & Books page.
 * One export per section — add new sections alongside TRUSTED.
 */

export const TRUSTED = {
	eyebrow: "Clients & Collaborations",
	heading: "Trusted by Businesses. Driven by Results.",
	paragraphs: [
		`From established corporations to growing businesses, <strong class="font-semibold text-foreground">Casac Benjali</strong> has worked with organisations and business leaders to strengthen <strong class="font-semibold text-foreground">sales performance</strong>, develop <strong class="font-semibold text-foreground">leadership capabilities</strong>, and support sustainable business growth.`,
		`Through strategic consulting, corporate training, and performance coaching, he has supported professionals and teams across diverse industries in <strong class="font-semibold text-foreground">India and the GCC</strong>. His experience includes engagements with recognised organisations such as <strong class="font-semibold text-foreground">Lulu, Popular Hyundai, EVM Skoda, SBI, SBI Life, and LIC</strong>.`,
	],
	/*
	 * Client logo wall. `logo` paths point at /public/images/clients/ —
	 * drop the authorised brand assets there and reference them from the
	 * commented <img> block in Trusted.jsx. Alt text stays descriptive and
	 * the copy is limited to actual engagements (no implied endorsements).
	 */
	clients: [
		{
			name: "Lulu",
			logo: "/images/clients/lulu.svg",
			alt: "Lulu — Organisation featured in Casac Benjali's client portfolio",
		},
		{
			name: "Popular Hyundai",
			logo: "/images/clients/popular-hyundai.svg",
			alt: "Popular Hyundai — Organisation featured in Casac Benjali's client portfolio",
		},
		{
			name: "EVM Skoda",
			logo: "/images/clients/evm-skoda.svg",
			alt: "EVM Skoda — Organisation featured in Casac Benjali's client portfolio",
		},
		{
			name: "SBI",
			logo: "/images/clients/sbi.svg",
			alt: "SBI — Organisation featured in Casac Benjali's client portfolio",
		},
		{
			name: "SBI Life",
			logo: "/images/clients/sbi-life.svg",
			alt: "SBI Life — Organisation featured in Casac Benjali's client portfolio",
		},
		{
			name: "LIC",
			logo: "/images/clients/lic.svg",
			alt: "LIC — Organisation featured in Casac Benjali's client portfolio",
		},
	],
	note: "Organisation names reference past professional engagements and do not imply endorsement or partnership.",
	impact: [
		{ value: 2500, suffix: "+", label: "Projects" },
		{ value: 500000, suffix: "+", label: "People Trained" },
		{ value: null, display: "India & GCC", label: "Experience" },
	],
};