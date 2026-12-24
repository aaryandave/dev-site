// All the words on the site. Written as of January 19, 2027. Still a draft.

export const LEAD =
	"I'm Aaryan, a software engineer @ Apple in Seattle. I work on developer experience, making software development more intelligent.";

export const BLURB =
	"Some tools you use. Some you love. And some ruin everything that came before them. I've been ruined by a few. Now I'm trying to make more.";

export const LINKEDIN = {
	href: "https://www.linkedin.com/in/aaryandave/",
	name: "Aaryan Dave",
	/** The card moves through these while it is open */
	roles: [
		["Software @ Apple", "2025 – now"],
		["Platform @ Marriott", "2024 – 2025"],
		["CS @ Purdue", "2022 – 2025"],
		["ML @ Johns Hopkins APL", "2023 – 2024"],
	],
};

export const X = {
	href: "https://x.com/aaryan_dv",
	name: "@aaryan_dv",
	note: "I mostly lurk",
	since: ["Member", "since 25"],
};

export type Story = {
	/** The address of the story, as in /#marriott */
	id: string;
	/** The object the line draws */
	shape: string;
	title: string;
	when: string;
	text: string[];
};

// Newest first
export const STORIES: Story[] = [
	{
		id: "seattle",
		shape: "needle",
		title: "Seattle",
		when: "2027 – now",
		text: [
			"A new role in developer experience, still at Apple, in a new city. This part is just getting started.",
		],
	},
	{
		id: "apple",
		shape: "mac",
		title: "Apple",
		when: "2025 – 2027",
		text: [
			"I'd wanted to work here since I was seven. I joined right out of college and started in Austin.",
		],
	},
	{
		id: "marriott",
		shape: "bubbles",
		title: "Marriott",
		when: "2024 – 2025",
		text: [
			"An internship that turned into a part-time job. I built services for their agent platform and helped teams across the company adopt shared developer tools.",
			"Somehow I ended up one-on-one with the CEO, talking about AI.",
		],
	},
	{
		id: "purdue",
		shape: "cap",
		title: "Purdue",
		when: "2022 – 2025",
		text: [
			"I started in engineering and switched to computer science, which took a 21-credit semester in the middle of dance competition season. Finished in three years.",
			"Analysis of Algorithms is the class where I truly learned how to think. It kicked my ass repeatedly. 10/10, would take again.",
		],
	},
	{
		id: "apl",
		shape: "satellite",
		title: "Johns Hopkins APL",
		when: "2023 – 2024",
		text: [
			"My first internship that turned into a part-time job. Applied machine learning, mostly teaching computers to pick things out of images. I learned from a genius team.",
		],
	},
	{
		id: "wave",
		shape: "hand",
		title: "Wave",
		when: "2022 – 2024",
		text: [
			"Control your computer with your hands. Gestures you can train yourself, quick enough to feel direct, with voice when you want it.",
			"Yes, I am Iron Man.",
		],
	},
	{
		id: "tracker",
		shape: "terminal",
		title: "A tracker for my school life",
		when: "2020 – 2024",
		text: [
			"I ran all of school out of Notion, so I used an unofficial API to pull in my grades and assignments. It grew into a command line tool I used daily for almost four years.",
			"It was the first time I took real pride in building something for myself. I never stopped.",
		],
	},
	{
		id: "tjhsst",
		shape: "robot",
		title: "TJHSST",
		when: "2018 – 2022",
		text: [
			"A public STEM high school in Northern Virginia. Four years with some of the smartest people I've ever met. Consistently humbled. Loved it.",
			"Coding finally clicked here. It felt like building with my hands, on a vastly larger canvas. I finished in the robotics lab, run by a teacher who used to work at Apple.",
		],
	},
	{
		id: "imac",
		shape: "imac",
		title: "An iMac for my birthday",
		when: "2011",
		text: [
			"My dad brought home an iMac when I was seven. I still remember how it looked, and that startup sound.",
			"I've been an Apple nerd ever since, and wanted to work there from that day on.",
		],
	},
	{
		id: "shoelaces",
		shape: "jordan",
		title: "Faster shoelaces",
		when: "Early on",
		text: [
			"I've always wanted to understand how things around me work, then make them a little better. When I was seven or eight, that meant learning the ninja knot to shave a few seconds off tying my shoes.",
		],
	},
	{
		id: "hot-wheels",
		shape: "porsche",
		title: "Hot Wheels",
		when: "Earlier",
		text: [
			"I built the coolest tracks I could, for cars I could only dream about. I still dream about one: a Porsche 918 Spyder.",
		],
	},
];
