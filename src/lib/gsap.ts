import { browser } from '$app/environment';

let registered = false;

export async function initGsap() {
	if (!browser || registered) return null;
	const { gsap } = await import('gsap');
	const { ScrollTrigger } = await import('gsap/ScrollTrigger');
	gsap.registerPlugin(ScrollTrigger);
	registered = true;
	return { gsap, ScrollTrigger };
}
