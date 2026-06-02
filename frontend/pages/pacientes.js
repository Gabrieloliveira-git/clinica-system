import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Pacientes() {
  const [pacientes, setPacientes] = useState([]);
  const [form, setForm] = useState({ nome: '', cpf: '', telefone: '', data_nascimento: '' });
  const [editando, setEditando] = useState(null);

  const API = 'http://localhost:3001/api/pacientes';

  useEffect(() => { carregar(); }, []);

  const carregar = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setPacientes(data);
  };

  const salvar = async () => {
    if (!form.nome || !form.cpf) return alert('Nome e CPF são obrigatórios!');
    if (editando) {
      await fetch(`${API}/${editando}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    } else {
      await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    }
    setForm({ nome: '', cpf: '', telefone: '', data_nascimento: '' });
    setEditando(null);
    carregar();
  };

  const editar = (p) => { setForm(p); setEditando(p.id); };

  const deletar = async (id) => {
    if (!confirm('Deseja remover este paciente?')) return;
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    carregar();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-700 text-white p-6 shadow flex justify-between items-center">
        <h1 className="text-2xl font-bold">👤 Pacientes</h1>
        <Link href="/" className="bg-white text-blue-700 px-4 py-2 rounded font-semibold hover:bg-blue-50">← Voltar</Link>
      </header>

      <main className="max-w-4xl mx-auto mt-8 px-4">
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-lg font-bold mb-4 text-gray-800">{editando ? 'Editar Paciente' : 'Novo Paciente'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="border border-gray-400 rounded p-2 text-gray-900 bg-white placeholder-gray-500" placeholder="Nome completo" value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} />
            <input className="border border-gray-400 rounded p-2 text-gray-900 bg-white placeholder-gray-500" placeholder="CPF" value={form.cpf} onChange={e => setForm({ ...form, cpf: e.target.value })} />
            <input className="border border-gray-400 rounded p-2 text-gray-900 bg-white placeholder-gray-500" placeholder="Telefone" value={form.telefone} onChange={e => setForm({ ...form, telefone: e.target.value })} />
            <input className="border border-gray-400 rounded p-2 text-gray-900 bg-white" type="date" value={form.data_nascimento} onChange={e => setForm({ ...form, data_nascimento: e.target.value })} />
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={salvar} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-semibold">
              {editando ? 'Atualizar' : 'Cadastrar'}
            </button>
            {editando && <button onClick={() => { setEditando(null); setForm({ nome: '', cpf: '', telefone: '', data_nascimento: '' }); }} className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500">Cancelar</button>}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Lista de Pacientes ({pacientes.length})</h2>
          {pacientes.length === 0 ? <p className="text-gray-600">Nenhum paciente cadastrado.</p> : (
            <table className="w-full text-left">
              <thead><tr className="border-b"><th className="py-2 text-gray-700">Nome</th><th className="text-gray-700">CPF</th><th className="text-gray-700">Telefone</th><th className="text-gray-700">Nascimento</th><th className="text-gray-700">Ações</th></tr></thead>
              <tbody>
                {pacientes.map(p => (
                  <tr key={p.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 text-gray-800">{p.nome}</td>
                    <td className="text-gray-800">{p.cpf}</td>
                    <td className="text-gray-800">{p.telefone}</td>
                    <td className="text-gray-800">{p.data_nascimento}</td>
                    <td className="flex gap-2 py-2">
                      <button onClick={() => editar(p)} className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 text-sm">Editar</button>
                      <button onClick={() => deletar(p.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">Excluir</button>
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