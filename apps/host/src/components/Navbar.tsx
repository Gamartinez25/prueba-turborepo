export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full h-16 bg-slate-900 text-white flex items-center px-6 z-50 justify-between">
      <div className="font-bold text-xl">MI EMPRESA</div>
      <div className="flex gap-6">
        <a href="/" className="hover:text-blue-400">Home</a>
        <a href="/capital" className="hover:text-blue-400">Capital</a>
        <a href="/benefits" className="hover:text-blue-400">Benefits</a>
      </div>
    </nav>
  );
}