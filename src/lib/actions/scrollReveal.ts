import { initGsap } from '$lib/gsap';

interface ScrollRevealOptions {
	y?: number;
	delay?: number;
	duration?: number;
	ease?: string;
}

export function scrollReveal(node: HTMLElement, options: ScrollRevealOptions = {}) {
	let ctx: { revert: () => void } | undefined;

	initGsap().then((result) => {
		if (!result) return;
		const { gsap, ScrollTrigger } = result;
		const { y = 30, delay = 0, duration = 0.7, ease = 'power2.out' } = options;
		ctx = gsap.context(() => {
			gsap.from(node, {
				opacity: 0,
				y,
				duration,
				delay,
				ease,
				scrollTrigger: { trigger: node, start: 'top 85%', once: true }
			});
		});
	});

	return {
		destroy() {
			ctx?.revert();
		}
	};
}
