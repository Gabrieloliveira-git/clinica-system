import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Medicos() {
  const [medicos, setMedicos] = useState([]);
  const [form, setForm] = useState({ nome: '', especialidade: '', crm: '' });
  const [editando, setEditando] = useState(null);

  const API = 'http://localhost:3001/api/medicos';

  useEffect(() => { carregar(); }, []);

  const carregar = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setMedicos(data);
  };

  const salvar = async () => {
    if (!form.nome || !form.crm) return alert('Nome e CRM são obrigatórios!');
    if (editando) {
      await fetch(`${API}/${editando}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    } else {
      await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    }
    setForm({ nome: '', especialidade: '', crm: '' });
    setEditando(null);
    carregar();
  };

  const editar = (m) => { setForm(m); setEditando(m.id); };

  const deletar = async (id) => {
    if (!confirm('Deseja remover este médico?')) return;
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    carregar();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-green-700 text-white p-6 shadow flex justify-between items-center">
        <h1 className="text-2xl font-bold">👨‍⚕️ Médicos</h1>
        <Link href="/" className="bg-white text-green-700 px-4 py-2 rounded font-semibold hover:bg-green-50">← Voltar</Link>
      </header>

      <main className="max-w-4xl mx-auto mt-8 px-4">
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-lg font-bold mb-4 text-gray-800">{editando ? 'Editar Médico' : 'Novo Médico'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input className="border border-gray-400 rounded p-2 text-gray-900 bg-white placeholder-gray-500" placeholder="Nome completo" value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} />
            <input className="border border-gray-400 rounded p-2 text-gray-900 bg-white placeholder-gray-500" placeholder="Especialidade" value={form.especialidade} onChange={e => setForm({ ...form, especialidade: e.target.value })} />
            <input className="border border-gray-400 rounded p-2 text-gray-900 bg-white placeholder-gray-500" placeholder="CRM" value={form.crm} onChange={e => setForm({ ...form, crm: e.target.value })} />
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={salvar} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 font-semibold">
              {editando ? 'Atualizar' : 'Cadastrar'}
            </button>
            {editando && <button onClick={() => { setEditando(null); setForm({ nome: '', especialidade: '', crm: '' }); }} className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500">Cancelar</button>}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Lista de Médicos ({medicos.length})</h2>
          {medicos.length === 0 ? <p className="text-gray-600">Nenhum médico cadastrado.</p> : (
            <table className="w-full text-left">
              <thead><tr className="border-b"><th className="py-2 text-gray-700">Nome</th><th className="text-gray-700">Especialidade</th><th className="text-gray-700">CRM</th><th className="text-gray-700">Ações</th></tr></thead>
              <tbody>
                {medicos.map(m => (
                  <tr key={m.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 text-gray-800">{m.nome}</td>
                    <td className="text-gray-800">{m.especialidade}</td>
                    <td className="text-gray-800">{m.crm}</td>
                    <td className="flex gap-2 py-2">
                      <button onClick={() => editar(m)} className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 text-sm">Editar</button>
                      <button onClick={() => deletar(m.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">Excluir</button>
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