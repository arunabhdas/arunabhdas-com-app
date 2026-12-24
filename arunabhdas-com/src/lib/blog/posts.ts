/**
 * Blog post registry.
 * To add a post, create its route at src/routes/blog/<slug>/ and add an entry here.
 */
export const SITE_URL = 'https://arunabhdas.vercel.app';

export type BlogPost = {
	slug: string;
	title: string;
	description: string;
	/** ISO date, for example 2026-11-05 */
	date: string;
	readingMinutes: number;
	tags: string[];
	cover: string;
	coverAlt: string;
};

const allPosts: BlogPost[] = [
	{
		slug: 'how-to-setup-unity-game-dev-environment-on-mac',
		title: 'How to Setup Unity Game Dev Environment on Mac',
		description:
			'Fourteen steps to Unity 6.7 LTS on a Mac: Xcode, the Hub, the editor and its Apple modules, then a box cart you drive on your own iPhone, with a script to check the result.',
		date: '2026-12-23',
		readingMinutes: 15,
		tags: ['Unity', 'Game Dev', 'macOS', 'Xcode', 'iOS'],
		cover: '/blog/covers/how-to-setup-unity-game-dev-environment-on-mac.jpg',
		coverAlt: 'A box cart with a green lantern on a grid plane at night, facing a city of cubes, with the post title.'
	},
	{
		slug: 'how-to-setup-godot-game-dev-environment-on-mac',
		title: 'How to Setup Godot Game Dev Environment on Mac',
		description:
			'Twelve steps to Godot 4.7 on a Mac: the engine, a project made from the terminal, and the Android tools that turn it into a Meta Quest APK, with a script to check the result.',
		date: '2026-12-01',
		readingMinutes: 12,
		tags: ['Godot', 'Game Dev', 'macOS', 'Android', 'Meta Quest'],
		cover: '/blog/covers/how-to-setup-godot-game-dev-environment-on-mac.jpg',
		coverAlt: 'A bare tree with a green lantern beside a country road at night, with the post title.'
	},
	{
		slug: 'how-to-setup-android-dev-environment-on-mac',
		title: 'How to Setup Android Dev Environment on Mac',
		description:
			'Thirteen steps to Android development on a Mac: Android Studio, the SDK, one JDK, an emulator, and a real phone, with a script to check the result.',
		date: '2026-12-01',
		readingMinutes: 16,
		tags: ['Android', 'Android Studio', 'macOS', 'Gradle', 'Kotlin'],
		cover: '/blog/covers/how-to-setup-android-dev-environment-on-mac.jpg',
		coverAlt: 'A glass greenhouse lit green from inside at night, with a beacon on its roof, with the post title.'
	},
	{
		slug: 'how-to-setup-game-dev-environment-on-mac',
		title: 'How to Setup Unreal Game Dev Environment on Mac',
		description:
			'Ten steps to Unreal Engine 5.8 on a Mac: the launcher, the engine, the Xcode it expects, and the Metal toolchain, with a script to check the result.',
		date: '2026-11-21',
		readingMinutes: 10,
		tags: ['Unreal Engine', 'Game Dev', 'macOS', 'Xcode', 'Metal'],
		cover: '/blog/covers/how-to-setup-game-dev-environment-on-mac.jpg',
		coverAlt: 'A rocket on a launch pad at night with a green beacon on its tower, with the post title.'
	},
	{
		slug: 'how-to-optimize-dev-env-for-maximum-dev-productivity',
		title: 'How to Optimize Dev Env for Maximum Dev Productivity',
		description:
			'Fifteen stops in System Settings that give a Mac more room, a faster pointer, and fewer interruptions, with a script to check yours.',
		date: '2026-11-20',
		readingMinutes: 14,
		tags: ['macOS', 'Productivity', 'Displays', 'Trackpad', 'System Settings'],
		cover: '/blog/covers/how-to-optimize-dev-env-for-maximum-dev-productivity.jpg',
		coverAlt: 'A canoe with a green lantern crossing a still mountain lake at night, with the post title.'
	},
	{
		slug: 'how-to-build-an-open-harness-for-agentic-engineering',
		title: 'How to Build an Open Harness for Agentic Engineering',
		description:
			'Fifteen steps from stock Pi to OpenHarness, a package that will not let an agent finish until the checks pass and a second agent signs off.',
		date: '2026-11-05',
		readingMinutes: 30,
		tags: ['Agentic Engineering', 'Pi', 'OhMyPi', 'TypeScript', 'AI Agents'],
		cover: '/blog/covers/how-to-build-an-open-harness-for-agentic-engineering.jpg',
		coverAlt: 'A roped climbing route with lit anchors up a mountain face at night, with the post title.'
	},
	{
		slug: 'agentic-ai-without-the-token-tax',
		title: 'Agentic AI Without the Token Tax: Building a Deterministic, On-Device Action Engine',
		description:
			'Fifteen steps to a Swift engine that answers known requests with rules, sends the rest to a local model, and checks every plan before it runs.',
		date: '2026-11-05',
		readingMinutes: 25,
		tags: ['Agentic AI', 'On-Device AI', 'Swift', 'llama.cpp', 'Gemma'],
		cover: '/blog/covers/agentic-ai-without-the-token-tax.jpg',
		coverAlt: 'Rail tracks converging under a signal gantry at night, with the post title.'
	},
	{
		slug: 'how-to-setup-dream-swe-dev-environment-on-macos',
		title: 'How to Setup Dream SWE Dev Environment on macOS',
		description:
			'Fourteen steps from a factory-fresh Mac to a terminal, editor, and agent setup you will want to live in.',
		date: '2026-11-05',
		readingMinutes: 14,
		tags: ['macOS', 'WezTerm', 'Neovim', 'Herdr', 'AI Agents'],
		cover: '/blog/covers/how-to-setup-dream-swe-dev-environment-on-macos.jpg',
		coverAlt: 'The guide title over a foggy teal forest at night, below a terminal prompt.'
	}
];

/** Newest first. */
export const posts = [...allPosts].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
	const post = allPosts.find((candidate) => candidate.slug === slug);
	if (!post) throw new Error(`Unknown blog post: ${slug}`);
	return post;
}

export function formatDate(date: string) {
	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(date));
}
