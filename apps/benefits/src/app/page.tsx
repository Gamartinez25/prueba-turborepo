export default function BenefitsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-blue-900">Mis Beneficios</h1>
        <p className="text-blue-600/70">Disfruta de tus seguros y recompensas exclusivas.</p>
      </header>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
        <h2 className="text-xl font-semibold mb-2">¡Tienes puntos disponibles!</h2>
        <p className="opacity-90 mb-6">Canjea tus 2,500 puntos por tarjetas de regalo o descuentos en salud.</p>
        <button className="bg-white text-blue-600 px-5 py-2 rounded-full font-bold hover:bg-blue-50 transition-colors">
          Canjear ahora
        </button>
      </div>

      <h3 className="text-xl font-bold text-slate-800 mt-8">Seguros Activos</h3>
      <div className="grid grid-cols-1 gap-4">
        {['Seguro de Vida', 'Seguro Dental', 'Seguro de Viaje'].map((item) => (
          <div key={item} className="flex justify-between items-center p-4 bg-white border border-slate-100 rounded-lg shadow-sm">
            <span className="font-medium">{item}</span>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Activo</span>
          </div>
        ))}
      </div>
    </div>
  );
}