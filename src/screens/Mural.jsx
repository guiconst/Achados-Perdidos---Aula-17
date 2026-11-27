const exemplos = [
  { id: 1, objeto: 'Garrafa azul', local: 'Bancada 3', devolvido: false },
  { id: 2, objeto: 'Carregador USB-C', local: 'Laboratório 2', devolvido: false },
  { id: 3, objeto: 'Crachá Senai', local: 'Corredor B', devolvido: true },
]

export default function Mural({ onNovo, onSair }) {
  return (
    <main className="flex flex-1 flex-col">
      <header className="flex items-center justify-between bg-tinta px-5 pt-10 pb-5 text-white">
        <h1 className="text-xl font-bold">Mural de objetos</h1>
        <button onClick={onSair} className="text-sm underline">Sair</button>
      </header>

      <ul className="flex-1 space-y-3 overflow-y-auto p-4">
        {exemplos.map((o) => (
          <li key={o.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-2xl">📷</div>
            <div className="flex-1">
              <p className="font-semibold">{o.objeto}</p>
              <p className="text-sm text-slate-500">Achado em: {o.local}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${o.devolvido ? 'bg-emerald-100 text-emerald-800' : 'bg-alerta/40 text-amber-900'}`}>
              {o.devolvido ? 'Devolvido' : 'Procurando dono'}
            </span>
          </li>
        ))}
      </ul>

      {/* Ação principal na base, alcançável pelo polegar */}
      <nav className="px-4 pb-6">
        <button onClick={onNovo} className="w-full rounded-xl bg-alerta py-4 text-lg font-bold text-tinta active:brightness-95">
          + Cadastrar objeto
        </button>
      </nav>
    </main>
  )
}
