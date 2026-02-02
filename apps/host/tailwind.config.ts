import type { Config } from "tailwindcss";

const config: Config = {
  // Extiende tu config compartida si la tienes
  
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    
    // 🔥 ESTA LÍNEA ES LA CLAVE:
    // Apunta a tu paquete UI para que Tailwind genere el CSS de esos componentes
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;