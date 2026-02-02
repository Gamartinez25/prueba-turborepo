import { Navbar } from "@repo/ui/navbar";
import Sidebar from "@/components/Sidebar"; 
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased bg-white">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 pt-16 min-h-screen">
            <div className="p-8">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}