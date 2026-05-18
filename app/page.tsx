

export default async function SSRPage() {
  const hora = new Date().toLocaleTimeString('es-ES', {
    timeZone: 'America/Lima',
  });

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white rounded-2xl shadow-md p-10 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Ejemplo SSR</h1>
        <p className="text-gray-500 mb-6">Hora generada en el servidor</p>
        <span className="text-4xl font-mono font-semibold text-blue-600">{hora}</span>
        <p className="text-sm text-gray-400 mt-6">Recarga la página para actualizar</p>
      </div>
    </main>
  );
}