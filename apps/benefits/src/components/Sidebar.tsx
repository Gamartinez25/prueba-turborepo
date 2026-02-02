import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-blue-50 border-r border-blue-100 h-screen sticky top-0 pt-20 px-4">
      <h2 className="text-xs font-bold text-blue-400 uppercase mb-4 px-2">Benefits</h2>
      <nav className="space-y-1">
        <Link href="/" className="block px-4 py-2 text-blue-900 hover:bg-white rounded-lg">Mis Seguros</Link>
        <Link href="/puntos" className="block px-4 py-2 text-blue-900 hover:bg-white rounded-lg">Puntos</Link>
      </nav>
    </aside>
  );
}