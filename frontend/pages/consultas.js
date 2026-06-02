import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Consultas() {
  const [consultas, setConsultas] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [medicos, setMedicos] = useState([]);
  const [form, setForm] = useState({ paciente_id: '', medico_id: '', data: '', hora: '', status: 'agendada' });
  const [editando, setEditando] = useState(null);

  useEffect(() => { carregar(); }, []);

  const carregar = async () => {
    const [c, p, m] = await Promise.all([
      fetch('http://localhost:3001/api/consultas').then(r => r.json()),
      fetch('http://localhost:3001/api/pacientes').then(r => r.json()),
      fetch('http://localhost:3001/api/medicos').then(r => r.json()),
    ]);
    setConsultas(c);
    setPacientes(p);
    setMedicos(m);
  };

  const salvar = async () => {
    if (!form.paciente_id || !form.medico_id || !form.data || !form.hora) return alert('Preencha todos os campos!');
    if (editando) {
      await fetch(`http://localhost:3001/api/consultas/${editando}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    } else {
      await fetch('http://localhost:3001/api/consultas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    }
    setForm({ paciente_id: '', medico_id: '', data: '', hora: '', status: 'agendada' });
    setEditando(null);
    carregar();
  };

  const editar = (c) => { setForm(c); setEditando(c.id); };

  const deletar = async (id) => {
    if (!confirm('Deseja cancelar esta consulta?')) return;
    await fetch(`http://localhost:3001/api/consultas/${id}`, { method: 'DELETE' });
    carregar();
  };

  const statusCor = (s) => {
    if (s === 'agendada') return 'bg-blue-100 text-blue-700';
    if (s === 'realizada') return 'bg-green-100 text-green-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-purple-700 text-white p-6 shadow flex justify-between items-center">
        <h1 className="text-2xl font-bold">📅 Consultas</h1>
        <Link href="/" className="bg-white text-purple-700 px-4 py-2 rounded font-semibold hover:bg-purple-50">← Voltar</Link>
      </header>

      <main className="max-w-5xl mx-auto mt-8 px-4">
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-lg font-bold mb-4 text-gray-800">{editando ? 'Editar Consulta' : 'Nova Consulta'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select className="border border-gray-400 rounded p-2 text-gray-900 bg-white" value={form.paciente_id} onChange={e => setForm({ ...form, paciente_id: e.target.value })}>
              <option value="">Selecione o paciente</option>
              {pacientes.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
            </select>
            <select className="border border-gray-400 rounded p-2 text-gray-900 bg-white" value={form.medico_id} onChange={e => setForm({ ...form, medico_id: e.target.value })}>
              <option value="">Selecione o médico</option>
              {medicos.map(m => <option key={m.id} value={m.id}>{m.nome} - {m.especialidade}</option>)}
            </select>
            <input className="border border-gray-400 rounded p-2 text-gray-900 bg-white" type="date" value={form.data} onChange={e => setForm({ ...form, data: e.target.value })} />
            <input className="border border-gray-400 rounded p-2 text-gray-900 bg-white" type="time" value={form.hora} onChange={e => setForm({ ...form, hora: e.target.value })} />
            <select className="border border-gray-400 rounded p-2 text-gray-900 bg-white" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option value="agendada">Agendada</option>
              <option value="realizada">Realizada</option>
              <option value="cancelada">Cancelada</option>
            </select>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={salvar} className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 font-semibold">
              {editando ? 'Atualizar' : 'Agendar'}
            </button>
            {editando && <button onClick={() => { setEditando(null); setForm({ paciente_id: '', medico_id: '', data: '', hora: '', status: 'agendada' }); }} className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500">Cancelar</button>}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Lista de Consultas ({consultas.length})</h2>
          {consultas.length === 0 ? <p className="text-gray-600">Nenhuma consulta agendada.</p> : (
            <table className="w-full text-left">
              <thead><tr className="border-b"><th className="py-2 text-gray-700">Paciente</th><th className="text-gray-700">Médico</th><th className="text-gray-700">Especialidade</th><th className="text-gray-700">Data</th><th className="text-gray-700">Hora</th><th className="text-gray-700">Status</th><th className="text-gray-700">Ações</th></tr></thead>
              <tbody>
                {consultas.map(c => (
                  <tr key={c.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 text-gray-800">{c.paciente_nome}</td>
                    <td className="text-gray-800">{c.medico_nome}</td>
                    <td className="text-gray-800">{c.especialidade}</td>
                    <td className="text-gray-800">{c.data}</td>
                    <td className="text-gray-800">{c.hora}</td>
                    <td><span className={`px-2 py-1 rounded text-sm font-semibold ${statusCor(c.status)}`}>{c.status}</span></td>
                    <td className="flex gap-2 py-2">
                      <button onClick={() => editar(c)} className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 text-sm">Editar</button>
                      <button onClick={() => deletar(c.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">Excluir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}