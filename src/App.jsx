import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase.js'
import Login from './screens/Login.jsx'
import Mural from './screens/Mural.jsx'
import Cadastrar from './screens/Cadastrar.jsx'

export default function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [tela, setTela] = useState('mural')
  const [aviso, setAviso] = useState('')

  useEffect(() => {
    if (!supabase) return setCarregando(false)
    supabase.auth.getSession().then(({ data }) => {
      setSessao(data.session)
      setCarregando(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_evento, nova) => {
      setSessao(nova)
      if (!nova) setTela('mural')
    })
    return () => data.subscription.unsubscribe()
  }, [])

  function avisar(texto) {
    setAviso(texto)
    setTimeout(() => setAviso(''), 3000)
  }

  if (!supabase) return <SemConfig />
  if (carregando) return <div className="flex h-full items-center justify-center bg-tinta text-white">Carregando…</div>

  return (
    <div className="mx-auto flex h-full max-w-md flex-col overflow-hidden bg-fundo shadow-xl">
      {aviso && (
        <div className="toast fixed top-4 left-1/2 z-50 w-[90%] max-w-sm -translate-x-1/2 rounded-xl bg-tinta px-4 py-3 text-center text-sm font-medium text-white shadow-lg">
          {aviso}
        </div>
      )}
      {!sessao && <Login avisar={avisar} />}
      {sessao && tela === 'mural' && <Mural user={sessao.user} onNovo={() => setTela('cadastrar')} avisar={avisar} />}
      {sessao && tela === 'cadastrar' && <Cadastrar user={sessao.user} onVoltar={() => setTela('mural')} avisar={avisar} />}
    </div>
  )
}

function SemConfig() {
  return (
    <div className="mx-auto flex h-full max-w-md flex-col justify-center gap-3 p-8">
      <h1 className="text-2xl font-bold text-tinta">Supabase não configurado</h1>
      <p className="text-slate-700">
        Crie o arquivo <b>.env</b> na raiz do projeto (copie o <b>.env.example</b>) com <b>VITE_SUPABASE_URL</b> e{' '}
        <b>VITE_SUPABASE_ANON_KEY</b>. Depois pare o <b>npm run dev</b> e rode de novo.
      </p>
      <p className="text-sm text-slate-500">No APK: crie esses dois valores em Secrets do GitHub Actions e rode o build de novo.</p>
    </div>
  )
}
