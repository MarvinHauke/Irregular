<!--
  Placeholder until the real SVG logo is provided.
  When the SVG file arrives, replace the <image> tag with the actual <path> elements
  and target them with [data-letter] for the GSAP stagger animation.
-->
<script lang="ts">
	import { initGsap } from '$lib/gsap';

	interface Props {
		/** Width of the SVG in px. Height scales proportionally. */
		width?: number;
		/** If true, skips the entrance animation (use in nav). */
		compact?: boolean;
		class?: string;
	}

	let { width = 240, compact = false, class: className = '' }: Props = $props();

	let svgEl: SVGSVGElement | null = $state(null);

	$effect(() => {
		if (!svgEl) return;
		const el = svgEl;

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		let tl: any;

		initGsap().then((result) => {
			if (!result) return;
			const { gsap } = result;

			if (!compact) {
				// Entrance: fade + slide the whole logo in once
				tl = gsap.timeline();
				tl.from(el, { opacity: 0, y: -16, duration: 0.7, ease: 'power3.out' });
			}

			// Hover glow on the image — subtle teal tint
			const onEnter = () =>
				gsap.to(el, { filter: 'drop-shadow(0 2px 8px rgba(15,118,110,0.35))', duration: 0.25 });
			const onLeave = () => gsap.to(el, { filter: 'none', duration: 0.25 });
			el.addEventListener('mouseenter', onEnter);
			el.addEventListener('mouseleave', onLeave);

			return () => {
				tl?.kill();
				el.removeEventListener('mouseenter', onEnter);
				el.removeEventListener('mouseleave', onLeave);
			};
		});
	});
</script>

<!--
  Currently renders the Logo.jpg placeholder.
  When the SVG is ready: remove the <image> tag, add <path data-letter="..."> elements,
  and update the viewBox / dimensions to match the artwork.
-->
<svg
	bind:this={svgEl}
	{width}
	height={width * 0.22}
	viewBox="0 0 240 53"
	aria-label="Irregular Instruments"
	class={className}
	style="overflow: visible; display: block;"
>
	<image href="/projects/Logo.jpg" x="0" y="0" width="240" height="53" preserveAspectRatio="xMidYMid meet" />
</svg>
