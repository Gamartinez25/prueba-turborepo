export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-slate-900 text-white flex items-center px-6 z-[100] justify-between shadow-xl">
      <div className="flex items-center gap-4">
        <span className="font-bold text-xl tracking-tight uppercase">Plataforma</span>
      </div>
      <div className="flex gap-6 items-center">
        <a href="/" className="text-sm hover:text-blue-400 font-medium transition-colors">Home</a>
        <a href="/capital" className="text-sm hover:text-blue-400 font-medium transition-colors">Capital</a>
        <a href="/benefits" className="text-sm hover:text-blue-400 font-medium transition-colors">Benefits</a>
      </div>
    </nav>
  );
}