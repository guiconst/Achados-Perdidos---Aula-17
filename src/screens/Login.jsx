export default function Login({ onEntrar }) {
  return (
    <main className="flex flex-1 flex-col justify-between px-6 pt-16 pb-8">
      <header>
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-tinta text-3xl">🎒</div>
        <h1 className="text-3xl font-bold text-tinta">Achados &amp; Perdidos</h1>
        <p className="mt-2 text-slate-600">Perdeu algo na bancada? Veja se alguém já encontrou.</p>
      </header>

      {/* Campos no meio, botão principal embaixo (zona do polegar) */}
      <section className="space-y-3">
        <input type="email" placeholder="E-mail" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3" />
        <input type="password" placeholder="Senha" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3" />
      </section>

      <footer className="space-y-3">
        <button onClick={onEntrar} className="w-full rounded-xl bg-tinta py-4 font-semibold text-white active:bg-tinta-claro">
          Entrar
        </button>
        <button className="w-full py-2 text-sm text-tinta underline">Criar conta</button>
      </footer>
    </main>
  )
}
