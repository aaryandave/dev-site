const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./app/**/*.{js,ts,jsx,tsx}",
		"./mdx-components.tsx",
		"content/**/*.mdx",
	],

	theme: {
		extend: {
			colors: {
				// Warm Dark Mode Palette
				background: {
					DEFAULT: '#1a1816', // Deep warm charcoal
					deeper: '#0f0e0d',  // Deeper variant
				},
				surface: {
					DEFAULT: '#242220', // Chat container
					elevated: '#2d2a27', // Elevated surfaces
				},
				text: {
					primary: '#f5f3f0',   // Soft off-white
					secondary: '#d4cfc7', // Warm beige
					tertiary: '#8b7d6b',  // Subtle warm tan
					user: '#a8a099',      // Darker for user messages
				},
				accent: {
					neutral: '#d4cfc7',   // Neutral warm accent
					border: '#8b7d6b20',  // Warm tan with opacity
				},
				// Easter egg colors
				easter: {
					sage: '#98C379',      // Warm sage green for "code"
				},
			},
			fontFamily: {
				sans: ['JetBrains Mono', 'Menlo', 'Monaco', ...defaultTheme.fontFamily.mono],
				display: ['JetBrains Mono', 'Menlo', 'Monaco', ...defaultTheme.fontFamily.mono],
				mono: ['JetBrains Mono', 'Menlo', 'Monaco', ...defaultTheme.fontFamily.mono],
			},
			fontSize: {
				base: ['16px', { lineHeight: '1.6' }],
			},
			borderRadius: {
				'apple': '14px',
			},
			animation: {
				// Message animations
				'message-in': 'message-in 0.12s ease-out forwards',
				'fade-in': 'fade-in 0.3s ease-out forwards',
				'slide-up': 'slide-up 0.12s ease-out forwards',
				// Typewriter effect
				'typewriter': 'typewriter 0.05s steps(1) forwards',
				// Cursor
				'cursor-blink': 'cursor-blink 1s ease-in-out infinite',
				// Easter eggs
				'rainbow-sweep': 'rainbow-sweep 1s ease-in-out forwards',
				'shimmer': 'shimmer 1.2s ease-in-out forwards',
				'steam-train': 'steam-train 2s ease-out forwards',
			},
			keyframes: {
				'message-in': {
					'0%': {
						opacity: '0',
						transform: 'translateY(8px)',
					},
					'100%': {
						opacity: '1',
						transform: 'translateY(0)',
					},
				},
				'fade-in': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
				'slide-up': {
					'0%': {
						transform: 'translateY(8px)',
						opacity: '0',
					},
					'100%': {
						transform: 'translateY(0)',
						opacity: '1',
					},
				},
				'typewriter': {
					'0%': { width: '0' },
					'100%': { width: '100%' },
				},
				'rainbow-sweep': {
					'0%': {
						backgroundImage: 'linear-gradient(90deg, transparent 0%, transparent 100%)',
						backgroundSize: '200% 100%',
						backgroundPosition: '100% 0',
					},
					'50%': {
						backgroundImage: 'linear-gradient(90deg, #FF0000 0%, #FF7F00 16.67%, #FFFF00 33.33%, #00FF00 50%, #0000FF 66.67%, #4B0082 83.33%, #9400D3 100%)',
						backgroundSize: '200% 100%',
						backgroundPosition: '0% 0',
					},
					'100%': {
						backgroundImage: 'linear-gradient(90deg, transparent 0%, transparent 100%)',
						backgroundSize: '200% 100%',
						backgroundPosition: '-100% 0',
					},
				},
				'shimmer': {
					'0%, 100%': {
						backgroundPosition: '200% 0',
					},
					'50%': {
						backgroundPosition: '0% 0',
					},
				},
				'cursor-blink': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0' },
				},
				'steam-train': {
					'0%': {
						opacity: '0',
						transform: 'translateX(-20px)',
					},
					'50%': {
						opacity: '1',
					},
					'100%': {
						opacity: '0',
						transform: 'translateX(0)',
					},
				},
			},
			spacing: {
				// 8px grid system
				'grid': '8px',
				// iOS safe area
				'safe': 'env(safe-area-inset-bottom)',
			},
		},
	},
	plugins: [
		require("@tailwindcss/typography"),
		require("tailwindcss-debug-screens"),
	],
};
