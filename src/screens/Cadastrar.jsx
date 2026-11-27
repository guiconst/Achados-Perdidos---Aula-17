import { useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { pegarFoto, notificar } from '../lib/nativo.js'
import { IconBack, IconCamera } from '../components/Icons.jsx'

export default function Cadastrar({ user, onVoltar, avisar }) {
  const [objeto, setObjeto] = useState('')
  const [local, setLocal] = useState('')
  const [foto, setFoto] = useState(null)
  const [salvando, setSalvando] = useState(false)

  async function tirar() {
    const f = await pegarFoto()
    if (f) setFoto(f)
  }

  async function salvar(e) {
    e.preventDefault()
    setSalvando(true)
    const { error } = await supabase.from('objetos_encontrados').insert({
      user_id: user.id,
      objeto: objeto.trim(),
      local_encontrado: local.trim(),
      foto_base64: foto,
    })
    setSalvando(false)
    if (error) return avisar('Erro ao salvar: ' + error.message)
    await notificar('Objeto cadastrado', `"${objeto.trim()}" já está no mural.`)
    avisar('Objeto cadastrado no mural!')
    onVoltar()
  }

  const campo = 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none focus:border-tinta-2 focus:ring-2 focus:ring-tinta-2/20'

  return (
    <form onSubmit={salvar} className="flex flex-1 flex-col overflow-hidden">
      <header className="flex items-center gap-3 bg-tinta px-4 pt-[max(env(safe-area-inset-top),2.5rem)] pb-5 text-white">
        <button type="button" onClick={onVoltar} aria-label="Voltar" className="rounded-full bg-white/10 p-2.5 active:bg-white/20"><IconBack /></button>
        <h1 className="text-xl font-bold">Cadastrar objeto</h1>
      </header>

      <section className="flex-1 space-y-4 overflow-y-auto p-4">
        <button type="button" onClick={tirar} className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-tinta-2/40 bg-white text-tinta-2 active:bg-slate-50">
          {foto ? (
            <img src={foto} alt="Foto do objeto" className="h-full w-full object-cover" />
          ) : (
            <span className="flex flex-col items-center gap-2 font-medium"><IconCamera width={40} height={40} />Toque para fotografar</span>
          )}
        </button>
        <input required placeholder="O que você achou? (ex.: garrafa azul)" value={objeto} onChange={(e) => setObjeto(e.target.value)} className={campo} />
        <input required placeholder="Onde achou? (ex.: bancada 3)" value={local} onChange={(e) => setLocal(e.target.value)} className={campo} />
      </section>

      <footer className="space-y-2 px-4 pt-2 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
        {foto && <button type="button" onClick={tirar} className="w-full rounded-2xl border-2 border-tinta py-3 font-semibold text-tinta">Tirar outra foto</button>}
        <button disabled={salvando} className="w-full rounded-2xl bg-etiqueta py-4 text-lg font-bold text-tinta shadow-lg active:brightness-95 disabled:opacity-60">
          {salvando ? 'Salvando…' : 'Salvar e avisar'}
        </button>
      </footer>
    </form>
  )
}
