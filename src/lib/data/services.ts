/**
 * Services Data Structure
 *
 * Centralized configuration for all Irregular Instruments services.
 * Used across homepage, services overview, and individual service pages.
 */

export type ServiceCategory = 'hardware' | 'development';

export interface Service {
	id: string; // URL slug
	title: string;
	shortDescription: string; // For cards
	longDescription: string[]; // For detail pages (array of paragraphs)
	icon: string; // lucide-svelte icon name
	iconColor: 'cyan' | 'magenta';
	category: ServiceCategory;
	featured: boolean; // Show on homepage
	capabilities?: string[];
	process?: string[];
	examples?: Array<{ title: string; description: string }>;
	pricing?: string;
	timeline?: string;
}

export const services: Service[] = [
	{
		id: 'repair',
		title: 'Repair & Maintenance',
		shortDescription:
			'Expert diagnosis and repair of vintage and modern synthesizers. From simple fixes to complex circuit care and board-level repairs.',
		longDescription: [
			'When your synthesizer stops working or doesn\'t sound quite right, our expert repair and maintenance services can help. We specialize in diagnosing and fixing issues across a wide range of vintage and modern synthesizers.',
			'From simple power supply problems to complex circuit board failures, we have the knowledge and tools to get your instrument back in working order. Our approach combines thorough diagnosis, quality components, and meticulous attention to detail to ensure reliable, long-lasting repairs.'
		],
		icon: 'Wrench',
		iconColor: 'cyan',
		category: 'hardware',
		featured: true,
		capabilities: [
			'Power supply repair and regulation',
			'Voice board and oscillator repair',
			'Filter and envelope circuit repair',
			'Keyboard and controller repair',
			'MIDI interface troubleshooting',
			'Component-level diagnosis and repair',
			'Preventative maintenance and cleaning',
			'Calibration and tuning'
		],
		process: [
			'Initial consultation and symptom analysis',
			'Comprehensive diagnosis and fault identification',
			'Repair estimate and parts sourcing',
			'Circuit repair and component replacement',
			'Testing, calibration, and quality assurance'
		],
		examples: [
			{
				title: 'Vintage Analog Repair',
				description: 'Full restoration of voice boards, power supplies, and control circuits'
			},
			{
				title: 'Modern Digital Repair',
				description: 'Microcontroller replacement, display repair, and interface fixes'
			},
			{
				title: 'Preventative Care',
				description: 'Regular maintenance, cleaning, and calibration services'
			}
		]
	},
	{
		id: 'restoration',
		title: 'Restoration',
		shortDescription:
			'Complete restoration services to bring your classic synthesizers back to their original glory and sonic character.',
		longDescription: [
			'Classic synthesizers deserve to be preserved and brought back to their original condition. Our restoration services go beyond simple repairs to fully restore vintage instruments to their factory specifications and sonic character.',
			'We carefully source period-correct components when possible, clean and refurbish cosmetic elements, and ensure that every aspect of the instrument functions as it did when it first left the factory. The result is a fully restored instrument that looks, feels, and sounds exactly as intended.'
		],
		icon: 'Sparkles',
		iconColor: 'magenta',
		category: 'hardware',
		featured: true,
		capabilities: [
			'Complete circuit restoration to factory spec',
			'Capacitor replacement and aging component refresh',
			'Contact cleaning and switch restoration',
			'Cosmetic restoration and panel cleaning',
			'Original component sourcing',
			'Historical research and documentation',
			'Full calibration to original specifications',
			'Detailed restoration documentation'
		],
		process: [
			'Comprehensive assessment and documentation',
			'Historical research and parts sourcing',
			'Complete disassembly and cleaning',
			'Circuit restoration and component replacement',
			'Reassembly, calibration, and final testing'
		],
		examples: [
			{
				title: 'Vintage Polysynth Restoration',
				description: 'Complete restoration of classic polyphonic synthesizers'
			},
			{
				title: 'Modular System Restoration',
				description: 'Individual module restoration and system integration'
			},
			{
				title: 'Rare Instrument Preservation',
				description: 'Careful restoration of uncommon and prototype instruments'
			}
		]
	},
	{
		id: 'modifications',
		title: 'Modifications',
		shortDescription:
			"Custom modifications and upgrades to enhance your synth's capabilities and expand its sonic palette.",
		longDescription: [
			'Many classic synthesizers can benefit from carefully designed modifications that expand their capabilities while respecting the original design. We offer custom modifications that enhance functionality, improve usability, or add new sonic possibilities.',
			'Whether you want to add MIDI control to a vintage synth, expand the range of a filter, or add new modulation capabilities, we can design and implement modifications that integrate seamlessly with the original instrument. All modifications are carefully documented and can be reversed if desired.'
		],
		icon: 'Zap',
		iconColor: 'cyan',
		category: 'hardware',
		featured: false,
		capabilities: [
			'MIDI interface installation and upgrade',
			'Filter and envelope modifications',
			'Oscillator range expansion',
			'CV/Gate conversion and integration',
			'Control voltage input/output additions',
			'Audio path upgrades and improvements',
			'Custom control interfaces',
			'Reversible modification design'
		],
		process: [
			'Consultation on modification goals',
			'Circuit analysis and modification design',
			'Testing and prototyping',
			'Installation and integration',
			'Documentation and testing'
		],
		examples: [
			{
				title: 'MIDI Retrofit',
				description: 'Adding modern MIDI control to vintage instruments'
			},
			{
				title: 'Filter Modifications',
				description: 'Expanding filter range and resonance capabilities'
			},
			{
				title: 'Modular Integration',
				description: 'Adding CV/Gate connectivity to standalone synthesizers'
			}
		]
	},
	{
		id: 'electronic-development',
		title: 'Electronic Development & Prototyping',
		shortDescription:
			'Custom PCB design and audio circuit development. From concept to production-ready designs for music hardware and specialized electronics.',
		longDescription: [
			'Bring your electronic music hardware ideas to life with our custom PCB design and audio circuit development services. We specialize in translating concepts into functional hardware, with a focus on audio circuits and music production equipment.',
			'Whether you need a complete custom synthesizer module, a specialized audio effect circuit, or a MIDI-controlled hardware interface, we can design and develop the electronics you need. Our expertise spans both analog and digital design, allowing us to create hybrid systems that leverage the best of both worlds.'
		],
		icon: 'Cpu',
		iconColor: 'magenta',
		category: 'hardware',
		featured: true,
		capabilities: [
			'Custom PCB design and layout',
			'Schematic capture and component selection',
			'Audio circuit design (filters, oscillators, amplifiers)',
			'Analog and digital circuit integration',
			'Prototype development and testing',
			'Production-ready file preparation',
			'Design for manufacturability'
		],
		process: [
			'Consultation and requirements gathering',
			'Schematic design and component selection',
			'PCB layout and design review',
			'Prototype fabrication and testing',
			'Refinement and production preparation'
		],
		examples: [
			{
				title: 'Custom Synthesizer Modules',
				description: 'Eurorack and standalone synthesizer module design'
			},
			{
				title: 'Audio Effect Circuits',
				description: 'Custom effects pedals and rack-mount processors'
			},
			{
				title: 'MIDI-Controlled Hardware',
				description: 'Hardware interfaces with MIDI and CV/Gate control'
			}
		]
	},
	{
		id: 'software-development',
		title: 'Software Development',
		shortDescription:
			'Embedded software, hardware integration, and custom applications. Building the software bridge between hardware and users.',
		longDescription: [
			'Modern music hardware requires sophisticated software to reach its full potential. We develop embedded software, hardware integration solutions, and custom applications that bring your hardware to life and make it accessible to users.',
			'Our expertise spans the full software stack, from low-level firmware running on microcontrollers to desktop and web applications for configuration and control. We understand the unique requirements of music production software, including real-time performance, MIDI protocols, and audio processing.'
		],
		icon: 'Code',
		iconColor: 'cyan',
		category: 'development',
		featured: false,
		capabilities: [
			'Embedded software and firmware development',
			'Microcontroller programming (ARM, AVR, ESP32)',
			'Hardware integration and control software',
			'Desktop applications for music production tools',
			'Web-based hardware configuration interfaces',
			'MIDI and audio protocol implementation',
			'Real-time audio processing',
			'Cross-platform development'
		],
		process: [
			'Requirements analysis and system architecture',
			'Development and testing cycles',
			'Hardware integration and validation',
			'User interface development',
			'Documentation and deployment'
		],
		examples: [
			{
				title: 'Firmware for MIDI Controllers',
				description: 'Custom firmware for hardware controllers and interfaces'
			},
			{
				title: 'Hardware Configuration Apps',
				description: 'Desktop and web applications for device configuration'
			},
			{
				title: 'Musical Device Interfaces',
				description: 'Web-based control interfaces for electronic instruments'
			}
		]
	}
];
