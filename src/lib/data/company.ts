/**
 * Legal / business identity used on the Impressum and Datenschutz pages.
 * Single source of truth — do not duplicate these values elsewhere.
 */

export interface Address {
	street: string;
	postalCode: string;
	city: string;
	country: string;
}

export type BusinessForm = 'kleingewerbe' | 'freelancer' | 'gmbh';

export interface Company {
	legalName: string;
	address: Address;
	email: string;
	phone?: string;
	businessForm: BusinessForm;
}

export const company: Company = {
	legalName: 'Marvin Hauke',
	address: {
		street: 'Wilbrandstraße 1a',
		postalCode: '33604',
		city: 'Bielefeld',
		country: 'Deutschland'
	},
	email: 'info@irregular-instruments.com',
	businessForm: 'kleingewerbe'
};
