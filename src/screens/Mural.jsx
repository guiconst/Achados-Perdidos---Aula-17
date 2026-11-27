import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { IconBox, IconCheck, IconOut, IconPin, IconPlus, IconTrash } from '../components/Icons.jsx'

const filtros = [
  { id: 'todos', nome: 'Todos' },
  { id: 'procurando', nome: 'Sem dono' },
  { id: 'devolvido', nome: 'Devolvidos' },
]

export default function Mural({ user, onNovo, avisar }) {
  const [itens, setItens] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [filtro, setFiltro] = useState('todos')

  const carregar = useCallback(async () => {
    setCarregando(true)
    // tenta ordenar por data; se a coluna created_at não existir, busca sem ordem
    let r = await supabase.from('objetos_encontrados').select('*').order('created_at', { ascending: false })
    if (r.error) r = await supabase.from('objetos_encontrados').select('*')
    if (r.error) avisar('Erro ao carregar: ' + r.error.message)
    else setItens(r.data)
    setCarregando(false)
  }, [avisar])

  useEffect(() => { carregar() }, [carregar])

  async function devolver(item) {
    const { error } = await supabase.from('objetos_encontrados').update({ devolvido: !item.devolvido }).eq('id', item.id)
    if (error) return avisar('Erro: ' + error.message)
    setItens((l) => l.map((i) => (i.id === item.id ? { ...i, devolvido: !i.devolvido } : i)))
  }

  async function apagar(item) {
    if (!window.confirm(`Excluir "${item.objeto}"?`)) return
    const { error } = await supabase.from('objetos_encontrados').delete().eq('id', item.id)
    if (error) return avisar('Erro: ' + error.message)
    setItens((l) => l.filter((i) => i.id !== item.id))
    avisar('Objeto excluído.')
  }

  const semDono = itens.filter((i) => !i.devolvido).length
  const lista = itens.filter((i) => filtro === 'todos' || (filtro === 'devolvido' ? i.devolvido : !i.devolvido))

  return (
    <main className="flex flex-1 flex-col overflow-hidden">
      <header className="bg-tinta px-5 pt-[max(env(safe-area-inset-top),2.5rem)] pb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold">Mural</h1>
            <p className="text-sm text-white/70">{semDono === 0 ? 'Nenhum objeto esperando dono' : `${semDono} ${semDono === 1 ? 'objeto espera' : 'objetos esperam'} o dono`}</p>
          </div>
          <button onClick={() => supabase.auth.signOut()} aria-label="Sair" className="rounded-full bg-white/10 p-2.5 active:bg-white/20"><IconOut /></button>
        </div>
        <div className="mt-5 flex gap-2">
          {filtros.map((f) => (
            <button key={f.id} onClick={() => setFiltro(f.id)} className={`rounded-full px-4 py-2 text-sm font-medium ${filtro === f.id ? 'bg-etiqueta text-tinta' : 'bg-white/10 text-white'}`}>
              {f.nome}
            </button>
          ))}
        </div>
      </header>

      <ul className="flex-1 space-y-3 overflow-y-auto px-4 pt-4 pb-28">
        {carregando && <li className="py-10 text-center text-slate-500">Carregando…</li>}
        {!carregando && lista.length === 0 && (
          <li className="flex flex-col items-center gap-3 py-16 text-center text-slate-500">
            <div className="rounded-full bg-white p-5 text-tinta-2"><IconBox width={36} height={36} /></div>
            <p>{itens.length === 0 ? 'Nada no mural ainda. Achou algo? Cadastre.' : 'Nenhum objeto nesse filtro.'}</p>
          </li>
        )}
        {lista.map((o) => {
          const meu = o.user_id === user.id
          return (
            <li key={o.id} className="rounded-3xl bg-white p-3 shadow-sm">
              <div className="flex gap-3">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                  {o.foto_base64 ? <img src={o.foto_base64} alt={o.objeto} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-slate-400"><IconBox width={30} height={30} /></div>}
                </div>
                <div className="min-w-0 flex-1 py-1">
                  <p className="truncate text-lg font-semibold">{o.objeto}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-500"><IconPin width={15} height={15} />{o.local_encontrado}</p>
                  <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${o.devolvido ? 'bg-emerald-100 text-emerald-800' : 'bg-etiqueta/30 text-amber-900'}`}>
                    {o.devolvido ? 'Devolvido ao dono' : 'Procurando dono'}
                  </span>
                </div>
              </div>
              {meu && (
                <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
                  <button onClick={() => devolver(o)} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-tinta/5 py-2.5 text-sm font-semibold text-tinta active:bg-tinta/10">
                    <IconCheck width={18} height={18} />{o.devolvido ? 'Reabrir' : 'Marcar devolvido'}
                  </button>
                  <button onClick={() => apagar(o)} aria-label="Excluir" className="rounded-xl bg-red-50 px-4 text-perigo active:bg-red-100"><IconTrash width={18} height={18} /></button>
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 mx-auto max-w-md bg-gradient-to-t from-fundo via-fundo/90 to-transparent px-4 pt-6 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
        <button onClick={onNovo} className="pointer-events-auto flex w-full items-center justify-center gap-2 rounded-2xl bg-etiqueta py-4 text-lg font-bold text-tinta shadow-lg active:brightness-95">
          <IconPlus /> Cadastrar objeto
        </button>
      </div>
    </main>
  )
}
