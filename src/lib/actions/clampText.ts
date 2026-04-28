import { prepare, layout } from '@chenglou/pretext';

export type ClampTextOptions = {
	text: string;
	lines: number;
	font: string;
	lineHeight: number;
};

export function clampText(el: HTMLElement, options: ClampTextOptions) {
	let current = options;
	let observer: ResizeObserver;

	async function measure(opts: ClampTextOptions) {
		await document.fonts.ready;
		const width = el.clientWidth;
		if (width === 0) return;

		const prepared = prepare(opts.text, opts.font);
		const { lineCount } = layout(prepared, width, opts.lineHeight);

		if (lineCount <= opts.lines) {
			el.textContent = opts.text;
			el.removeAttribute('aria-label');
			return;
		}

		el.setAttribute('aria-label', opts.text);
		let lo = 0,
			hi = opts.text.length;
		while (lo < hi - 1) {
			const mid = Math.floor((lo + hi) / 2);
			const candidate = opts.text.slice(0, mid) + '…';
			const { lineCount: lc } = layout(prepare(candidate, opts.font), width, opts.lineHeight);
			if (lc <= opts.lines) lo = mid;
			else hi = mid;
		}
		el.textContent = opts.text.slice(0, lo) + '…';
	}

	observer = new ResizeObserver(() => measure(current));
	observer.observe(el);
	measure(current);

	return {
		update(opts: ClampTextOptions) {
			current = opts;
			measure(opts);
		},
		destroy() {
			observer.disconnect();
			el.removeAttribute('aria-label');
		}
	};
}
