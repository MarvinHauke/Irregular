<script lang="ts">
	import { browser } from '$app/environment';

	interface Props {
		bodyCount?: number;
		repelRadius?: number;
		class?: string;
	}

	let { bodyCount = 35, repelRadius = 110, class: className = '' }: Props = $props();

	let canvas: HTMLCanvasElement;
	let container: HTMLDivElement;

	// Muted colors that work on a light (#fafaf9) background
	const COLORS = [
		{ r: 15, g: 118, b: 110 },   // teal accent
		{ r: 87, g: 83, b: 78 },     // warm stone
		{ r: 161, g: 155, b: 150 }   // stone-300
	];

	$effect(() => {
		if (!browser) return;

		let animFrameId: number;
		let mouseX = -9999;
		let mouseY = -9999;
		let engine: import('matter-js').Engine;
		let runner: import('matter-js').Runner;
		let observer: IntersectionObserver;
		let running = true;

		async function setup() {
			const Matter = await import('matter-js');
			const { Engine, Runner, Bodies, Body, Composite } = Matter;

			engine = Engine.create({ gravity: { x: 0, y: 0 } });
			runner = Runner.create();

			const W = canvas.offsetWidth || 800;
			const H = canvas.offsetHeight || 400;
			canvas.width = W;
			canvas.height = H;
			const ctx = canvas.getContext('2d')!;

			const thick = 50;
			const wallOpts = { isStatic: true, restitution: 0.4, friction: 0 };
			Composite.add(engine.world, [
				Bodies.rectangle(W / 2, -thick / 2, W + thick * 2, thick, wallOpts),
				Bodies.rectangle(W / 2, H + thick / 2, W + thick * 2, thick, wallOpts),
				Bodies.rectangle(-thick / 2, H / 2, thick, H + thick * 2, wallOpts),
				Bodies.rectangle(W + thick / 2, H / 2, thick, H + thick * 2, wallOpts)
			]);

			const bodyList: import('matter-js').Body[] = [];
			for (let i = 0; i < bodyCount; i++) {
				const x = Math.random() * W;
				const y = Math.random() * H;
				const size = 5 + Math.random() * 7;
				const isDiamond = Math.random() > 0.5;
				const color = COLORS[Math.floor(Math.random() * COLORS.length)];
				const body = isDiamond
					? Bodies.polygon(x, y, 4, size, {
							restitution: 0.4,
							frictionAir: 0.018,
							angle: Math.PI / 4
						})
					: Bodies.rectangle(x, y, size, size, {
							restitution: 0.4,
							frictionAir: 0.018
						});
				(body as any)._color = color;
				Body.setVelocity(body, {
					x: (Math.random() - 0.5) * 1.2,
					y: (Math.random() - 0.5) * 1.2
				});
				bodyList.push(body);
			}
			Composite.add(engine.world, bodyList);
			Runner.run(runner, engine);

			function render() {
				animFrameId = requestAnimationFrame(render);
				if (!running) return;

				for (const body of bodyList) {
					const dx = body.position.x - mouseX;
					const dy = body.position.y - mouseY;
					const dist = Math.sqrt(dx * dx + dy * dy);
					if (dist < repelRadius && dist > 0.1) {
						const strength = (1 - dist / repelRadius) * 0.0006;
						Body.applyForce(body, body.position, {
							x: (dx / dist) * strength,
							y: (dy / dist) * strength
						});
					}
				}

				ctx.clearRect(0, 0, W, H);
				for (const body of bodyList) {
					const { r, g, b } = (body as any)._color;
					ctx.save();
					ctx.translate(body.position.x, body.position.y);
					ctx.rotate(body.angle);
					ctx.beginPath();
					const verts = body.vertices;
					ctx.moveTo(verts[0].x - body.position.x, verts[0].y - body.position.y);
					for (let j = 1; j < verts.length; j++) {
						ctx.lineTo(verts[j].x - body.position.x, verts[j].y - body.position.y);
					}
					ctx.closePath();
					ctx.fillStyle = `rgba(${r},${g},${b},0.13)`;
					ctx.fill();
					ctx.restore();
				}
			}

			render();

			observer = new IntersectionObserver(
				([entry]) => {
					running = entry.isIntersecting;
					if (running) Runner.run(runner, engine);
					else Runner.stop(runner);
				},
				{ threshold: 0.1 }
			);
			observer.observe(canvas);
		}

		setup();

		function onMouseMove(e: MouseEvent) {
			const rect = canvas.getBoundingClientRect();
			mouseX = e.clientX - rect.left;
			mouseY = e.clientY - rect.top;
		}

		container.addEventListener('mousemove', onMouseMove);

		return () => {
			cancelAnimationFrame(animFrameId);
			observer?.disconnect();
			container.removeEventListener('mousemove', onMouseMove);
			import('matter-js').then(({ Runner: R, Engine: E }) => {
				R.stop(runner);
				E.clear(engine);
			});
		};
	});
</script>

<div bind:this={container} class="pointer-events-none absolute inset-0 {className}">
	<canvas bind:this={canvas} class="h-full w-full" style="pointer-events: auto;"></canvas>
</div>
