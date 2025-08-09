import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        '2xl': '1780px',  // default is 1280px;
        'xl': '1400px',   // default is 1124px;
        'lg': '1100px',    // default is 1024px;
        'md': '800px',    // default is 768px;
        'sm': '640px',    // default is 640px;
      },
    },
    extend: {
	    fontFamily: {
        playfair: ['Playfair_Display', 'serif'],
        'playfair-medium': ['Playfair_Display_Medium', 'serif'],
      },
      backgroundImage: {
        'gradient-default': 'linear-gradient(135deg, #A77327 0%, #B07F31 3%, #E9CE74 25%, #F0DA95 35%, #F5E3AF 43%, #F8E7B9 48%, #F6E3AC 54%, #F1DA8A 63%, #EFD67B 67%, #E5C970 73%, #CDA753 85%, #A77327 100%)',
        'gradient-secondary': 'linear-gradient(to right, #ff7327, pink)',
        'blue-gradient': 'linear-gradient(61deg, rgba(123, 184, 255, 100%) 0%, rgba(10, 82, 220, 100%) 100%)',
      },
      boxShadow: {
        'deep-blue': '0 4px 24px rgba(80, 120, 200, 0.10)',
        analytics: '0 2px 12px rgba(80, 120, 200, 0.06)',
      },      
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
	    overscrollBehavior: {
        none: "none",
        contain: "contain",
        auto: "auto",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
};

export default config;
