import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 pt-20 px-4">
      <h2 className="text-xs font-bold text-slate-400 uppercase mb-4 px-2">Capital</h2>
      <nav className="space-y-1">
        <Link href="/" className="block px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg">Resumen</Link>
        <Link href="/inversiones" className="block px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg">Inversiones</Link>
      </nav>
    </aside>
  );
}