import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-700 text-white p-6 shadow">
        <h1 className="text-3xl font-bold">🏥 Sistema de Clínica</h1>
        <p className="text-blue-200 mt-1">Gerencie pacientes, médicos e consultas</p>
      </header>

      <main className="max-w-4xl mx-auto mt-10 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <Link href="/pacientes">
            <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg cursor-pointer border-l-4 border-blue-500 transition">
              <div className="text-4xl mb-3">👤</div>
              <h2 className="text-xl font-bold text-gray-800">Pacientes</h2>
              <p className="text-gray-500 mt-1">Cadastrar e gerenciar pacientes</p>
            </div>
          </Link>

          <Link href="/medicos">
            <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg cursor-pointer border-l-4 border-green-500 transition">
              <div className="text-4xl mb-3">👨‍⚕️</div>
              <h2 className="text-xl font-bold text-gray-800">Médicos</h2>
              <p className="text-gray-500 mt-1">Cadastrar e gerenciar médicos</p>
            </div>
          </Link>

          <Link href="/consultas">
            <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg cursor-pointer border-l-4 border-purple-500 transition">
              <div className="text-4xl mb-3">📅</div>
              <h2 className="text-xl font-bold text-gray-800">Consultas</h2>
              <p className="text-gray-500 mt-1">Agendar e gerenciar consultas</p>
            </div>
          </Link>

        </div>
      </main>
    </div>
  );
}