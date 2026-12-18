import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { navy: "#112B65", ink: "#0B1B3A", orange: "#F06E20", mist: "#F4F6FB" }, fontFamily: { sans: ["Manrope", "system-ui", "sans-serif"], serif: ["Newsreader", "Georgia", "serif"] } } }, plugins: [] };
export default config;
