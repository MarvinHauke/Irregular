import { initGsap } from '$lib/gsap';

interface ParallaxOptions {
	speed?: number;
	y?: number;
}

export function parallax(node: HTMLElement, { speed = 0.4, y = 80 }: ParallaxOptions = {}) {
	let ctx: { revert: () => void } | undefined;

	initGsap().then((result) => {
		if (!result) return;
		const { gsap } = result;
		ctx = gsap.context(() => {
			gsap.to(node, {
				y: -y * speed,
				ease: 'none',
				scrollTrigger: {
					trigger: node.parentElement ?? node,
					start: 'top top',
					end: 'bottom top',
					scrub: 0.6
				}
			});
		});
	});

	return {
		destroy() {
			ctx?.revert();
		}
	};
}
