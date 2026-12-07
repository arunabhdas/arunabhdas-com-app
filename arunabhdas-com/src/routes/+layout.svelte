<script lang="ts">
	/**
	 * Root Layout Component
	 * This wraps all pages and provides global styles
	 */
	import '../app.css';
	import { afterNavigate, beforeNavigate } from '$app/navigation';

	// Import child content using Svelte 5 snippet syntax
	const { children } = $props();

	/**
	 * app.css gives html smooth scrolling for the in-page anchor links. On a move to
	 * another page that would turn SvelteKit's jump to the top into an animation, which
	 * starts from wherever the new page happened to land (often its footer) and can
	 * stall there while a long page is still loading. So page changes scroll instantly.
	 */
	beforeNavigate((navigation) => {
		if (navigation.to && navigation.to.url.pathname !== navigation.from?.url.pathname) {
			document.documentElement.style.scrollBehavior = 'auto';
		}
	});

	afterNavigate(() => {
		// Wait for the frame after SvelteKit has set the scroll position.
		requestAnimationFrame(() => document.documentElement.style.removeProperty('scroll-behavior'));
	});
</script>

<!-- 
	Root layout wrapper
	All pages will be rendered within this structure
-->
<div class="min-h-screen bg-portfolio-bg selection:bg-white selection:text-black">
	{@render children()}
</div>
