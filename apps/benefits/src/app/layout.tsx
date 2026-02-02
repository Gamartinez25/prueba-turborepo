import { Navbar } from "@repo/ui/navbar";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="m-0 p-0">
        <Navbar />
        {/* Este contenedor flex es lo que pone el Sidebar a la izquierda */}
        <div className="flex min-h-screen pt-16">
          <Sidebar />
          <main className="flex-1 bg-white p-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}