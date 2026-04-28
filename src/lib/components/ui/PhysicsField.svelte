<script lang="ts">
	import { browser } from '$app/environment';

	interface Props {
		bodyCount?: number;
		repelRadius?: number;
		class?: string;
	}

	let { bodyCount = 40, repelRadius = 100, class: className = '' }: Props = $props();

	let canvas: HTMLCanvasElement;
	let container: HTMLDivElement;

	const COLORS = [
		{ r: 231, g: 212, b: 105 }, // gold #e7d469
		{ r: 182, g: 1, b: 4 }, // red #b60104
		{ r: 193, g: 107, b: 55 } // orange #c16b37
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
			const { Engine, Runner, Bodies, Body, Composite, Events } = Matter;

			engine = Engine.create({ gravity: { x: 0, y: 0 } });
			runner = Runner.create();

			const W = canvas.offsetWidth;
			const H = canvas.offsetHeight;
			canvas.width = W;
			canvas.height = H;
			const ctx = canvas.getContext('2d')!;

			const wallOpts = { isStatic: true, restitution: 0.5, friction: 0 };
			const thick = 50;
			const walls = [
				Bodies.rectangle(W / 2, -thick / 2, W + thick * 2, thick, wallOpts),
				Bodies.rectangle(W / 2, H + thick / 2, W + thick * 2, thick, wallOpts),
				Bodies.rectangle(-thick / 2, H / 2, thick, H + thick * 2, wallOpts),
				Bodies.rectangle(W + thick / 2, H / 2, thick, H + thick * 2, wallOpts)
			];
			Composite.add(engine.world, walls);

			const bodyList: import('matter-js').Body[] = [];
			for (let i = 0; i < bodyCount; i++) {
				const x = Math.random() * W;
				const y = Math.random() * H;
				const size = 6 + Math.random() * 8;
				const isDiamond = Math.random() > 0.5;
				const color = COLORS[Math.floor(Math.random() * COLORS.length)];
				const body = isDiamond
					? Bodies.polygon(x, y, 4, size, {
							restitution: 0.4,
							frictionAir: 0.015,
							angle: Math.PI / 4,
							render: { fillStyle: '' }
						})
					: Bodies.rectangle(x, y, size, size, {
							restitution: 0.4,
							frictionAir: 0.015,
							render: { fillStyle: '' }
						});
				(body as any)._color = color;
				Body.setVelocity(body, {
					x: (Math.random() - 0.5) * 1.5,
					y: (Math.random() - 0.5) * 1.5
				});
				bodyList.push(body);
			}
			Composite.add(engine.world, bodyList);

			Runner.run(runner, engine);

			function render() {
				animFrameId = requestAnimationFrame(render);
				if (!running) return;

				// Apply repel force
				for (const body of bodyList) {
					const dx = body.position.x - mouseX;
					const dy = body.position.y - mouseY;
					const dist = Math.sqrt(dx * dx + dy * dy);
					if (dist < repelRadius && dist > 0.1) {
						const strength = (1 - dist / repelRadius) * 0.0008;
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
					ctx.fillStyle = `rgba(${r},${g},${b},0.32)`;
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
			import('matter-js').then(({ Runner, Engine }) => {
				Runner.stop(runner);
				Engine.clear(engine);
			});
		};
	});
</script>

<div bind:this={container} class="pointer-events-none absolute inset-0 {className}">
	<canvas bind:this={canvas} class="h-full w-full" style="pointer-events: auto;"></canvas>
</div>
