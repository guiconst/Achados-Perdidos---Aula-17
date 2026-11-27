export default function Cadastrar({ onVoltar }) {
  return (
    <main className="flex flex-1 flex-col">
      <header className="flex items-center gap-3 bg-tinta px-5 pt-10 pb-5 text-white">
        <button onClick={onVoltar} aria-label="Voltar" className="text-2xl">←</button>
        <h1 className="text-xl font-bold">Cadastrar objeto</h1>
      </header>

      <section className="flex-1 space-y-3 p-4">
        <div className="flex h-40 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white text-slate-500">
          Foto do objeto
        </div>
        <input placeholder="O que você achou?" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3" />
        <input placeholder="Onde achou?" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3" />
      </section>

      <footer className="space-y-3 px-4 pb-6">
        <button className="w-full rounded-xl border-2 border-tinta py-3 font-semibold text-tinta">📷 Tirar foto</button>
        <button onClick={onVoltar} className="w-full rounded-xl bg-alerta py-4 text-lg font-bold text-tinta">Salvar e avisar</button>
      </footer>
    </main>
  )
}
