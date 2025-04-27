import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./packages/**/*.{js,ts,jsx,tsx,mdx}",
    "./library/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./partials/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.scss",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          regular: "var(--background)",
          light: "var(--background-light)",
          dark: "var(--background-dark)",
        },
        fg: {
          regular: "var(--foreground)",
          light: "var(--foreground-light)",
          dark: "var(--foreground-dark)",
        },
        bor: {
          regular: "var(--border)",
          light: "var(--border-light)",
          dark: "var(--border-dark)",
        },
        primary: "var(--primary)",
        "primary-dark": {
          1: "var(--primary-dark-1)",
          2: "var(--primary-dark-2)",
          3: "var(--primary-dark-3)",
          4: "var(--primary-dark-4)",
          5: "var(--primary-dark-5)",
          6: "var(--primary-dark-6)",
          7: "var(--primary-dark-7)",
          8: "var(--primary-dark-8)",
          9: "var(--primary-dark-9)",
          10: "var(--primary-dark-10)",
        },
        "primary-light": {
          1: "var(--primary-light-1)",
          2: "var(--primary-light-2)",
          3: "var(--primary-light-3)",
          4: "var(--primary-light-4)",
          5: "var(--primary-light-5)",
          6: "var(--primary-light-6)",
          7: "var(--primary-light-7)",
          8: "var(--primary-light-8)",
          9: "var(--primary-light-9)",
          10: "var(--primary-light-10)",
        },
        secondary: "var(--secondary)",
        "secondary-dark": {
          1: "var(--secondary-dark-1)",
          2: "var(--secondary-dark-2)",
          3: "var(--secondary-dark-3)",
          4: "var(--secondary-dark-4)",
          5: "var(--secondary-dark-5)",
          6: "var(--secondary-dark-6)",
          7: "var(--secondary-dark-7)",
          8: "var(--secondary-dark-8)",
          9: "var(--secondary-dark-9)",
          10: "var(--secondary-dark-10)",
        },
        "secondary-light": {
          1: "var(--secondary-light-1)",
          2: "var(--secondary-light-2)",
          3: "var(--secondary-light-3)",
          4: "var(--secondary-light-4)",
          5: "var(--secondary-light-5)",
          6: "var(--secondary-light-6)",
          7: "var(--secondary-light-7)",
          8: "var(--secondary-light-8)",
          9: "var(--secondary-light-9)",
          10: "var(--secondary-light-10)",
        },
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      const createScrollbarSize = (size: string) => ({
        [`&::-webkit-scrollbar`]: {
          width: size,
          height: size,
          backgroundColor: "transparent",
        },
      });

      const scrollbarUtilities = {
        ".scrollbar": {
          "scrollbar-width": "auto",
          "&::-webkit-scrollbar": {
            width: "0.25rem",
            backgroundColor: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "transparent",
          },
          "&:hover::-webkit-scrollbar-track": {
            boxShadow: "inset 0 0 6px rgba(0, 0, 0, 0.1)",
            backgroundColor: "var(--background-dark)",
            borderRadius: "8px",
          },
          "&:hover::-webkit-scrollbar-thumb": {
            borderRadius: "10px",
            backgroundColor: "var(--background-dark)",
            backgroundImage: `-webkit-linear-gradient(
              top,
              var(--primary-dark-6, #fe5e1f2a) 0%,
              var(--primary-dark-4, #fe5e1fdc) 50%,
              var(--primary-dark-2, #fe5e1fe5) 51%,
              var(--primary, #fe5d1f) 100%
            )`,
          },
        },
        ".scrollbar-1": createScrollbarSize("0.25rem"),
        ".scrollbar-2": createScrollbarSize("0.5rem"),
        ".scrollbar-3": createScrollbarSize("0.75rem"),
      };

      addUtilities(scrollbarUtilities);
    }),
  ],
};

export default config;
