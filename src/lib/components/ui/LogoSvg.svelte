<script lang="ts">
	import { initGsap } from '$lib/gsap';

	interface Props {
		compact?: boolean;
	}

	let { compact = false }: Props = $props();

	let svgEl: SVGElement | null = $state(null);

	$effect(() => {
		if (compact || !svgEl) return;
		const el = svgEl;

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		let tl: any;
		let onEnter: (() => void) | undefined;
		let onLeave: (() => void) | undefined;

		initGsap().then((result) => {
			if (!result) return;
			const { gsap } = result;

			const letters = el.querySelectorAll('[data-letter]');

			tl = gsap.timeline();
			tl.from(letters, {
				opacity: 0,
				y: -20,
				stagger: 0.04,
				duration: 0.7,
				ease: 'power3.out'
			});

			onEnter = () => gsap.to(el, { filter: 'drop-shadow(0 0 8px #e7d469)', duration: 0.3 });
			onLeave = () => gsap.to(el, { filter: 'none', duration: 0.3 });
			el.addEventListener('mouseenter', onEnter);
			el.addEventListener('mouseleave', onLeave);
		});

		return () => {
			tl?.kill();
			if (onEnter) el.removeEventListener('mouseenter', onEnter);
			if (onLeave) el.removeEventListener('mouseleave', onLeave);
		};
	});

	$effect(() => {
		if (!compact || !svgEl) return;
		const el = svgEl;

		let onEnter: (() => void) | undefined;
		let onLeave: (() => void) | undefined;

		initGsap().then((result) => {
			if (!result) return;
			const { gsap } = result;
			onEnter = () => gsap.to(el, { filter: 'drop-shadow(0 0 6px #e7d469)', duration: 0.2 });
			onLeave = () => gsap.to(el, { filter: 'none', duration: 0.2 });
			el.addEventListener('mouseenter', onEnter);
			el.addEventListener('mouseleave', onLeave);
		});

		return () => {
			if (onEnter) el.removeEventListener('mouseenter', onEnter);
			if (onLeave) el.removeEventListener('mouseleave', onLeave);
		};
	});
</script>

{#if compact}
	<svg
		bind:this={svgEl}
		viewBox="0 0 60 40"
		width="60"
		height="40"
		aria-label="Irregular Instruments"
	>
		<text x="4" y="32" font-size="36" font-family="Anton, sans-serif" fill="#e7d469" letter-spacing="1"
			>IR</text
		>
	</svg>
{:else}
	<svg
		bind:this={svgEl}
		viewBox="0 0 480 100"
		width="100%"
		aria-label="Irregular Instruments"
		style="max-width: 680px; overflow: visible;"
	>
		<text y="48" font-size="52" font-family="Anton, sans-serif" fill="currentColor" letter-spacing="3">
			{#each 'IRREGULAR'.split('') as letter, i}
				<tspan data-letter={i} fill="#e7d469">{letter}</tspan>
			{/each}
		</text>
		<text y="96" font-size="44" font-family="Anton, sans-serif" fill="currentColor" letter-spacing="2">
			{#each 'INSTRUMENTS'.split('') as letter, i}
				<tspan data-letter={i}>{letter}</tspan>
			{/each}
		</text>
	</svg>
{/if}
