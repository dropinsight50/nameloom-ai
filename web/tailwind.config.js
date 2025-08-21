/****************
Tailwind CSS Config
****************/
/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./index.html',
		'./src/**/*.{js,jsx,ts,tsx}',
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				serif: ['Playfair Display', 'ui-serif', 'Georgia', 'serif'],
			},
			colors: {
				accent: {
					warm: '#f5576c',
					soft: '#764ba2',
				},
			},
		},
	},
	plugins: [],
};
