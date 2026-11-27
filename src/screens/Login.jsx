import { useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { EtiquetaLogo } from '../components/Icons.jsx'

function traduzir(msg = '') {
  const m = msg.toLowerCase()
  if (m.includes('invalid login')) return 'E-mail ou senha incorretos.'
  if (m.includes('not confirmed')) return 'Confirme seu e-mail antes de entrar (veja sua caixa de entrada).'
  if (m.includes('already registered')) return 'Esse e-mail já tem conta. Use "Entrar".'
  if (m.includes('at least 6')) return 'A senha precisa ter pelo menos 6 caracteres.'
  if (m.includes('rate limit')) return 'Muitas tentativas. Aguarde um pouco e tente de novo.'
  if (m.includes('valid email') || m.includes('invalid format')) return 'Digite um e-mail válido.'
  if (m.includes('fetch')) return 'Sem conexão com o Supabase. Verifique a internet e a URL do projeto.'
  return msg
}

export default function Login({ avisar }) {
  const [modo, setModo] = useState('entrar')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      if (modo === 'entrar') {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: senha })
        if (error) throw error
      } else {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password: senha })
        if (error) throw error
        if (!data.session) {
          avisar('Conta criada! Confirme o e-mail e depois entre.')
          setModo('entrar')
        }
      }
    } catch (err) {
      setErro(traduzir(err.message))
    } finally {
      setEnviando(false)
    }
  }

  const campo = 'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none focus:border-tinta-2 focus:bg-white focus:ring-2 focus:ring-tinta-2/20'

  return (
    <main className="flex flex-1 flex-col bg-tinta">
      <header className="flex flex-1 flex-col items-center justify-center gap-4 px-6 pt-10 text-center text-white">
        <EtiquetaLogo />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Achados &amp; Perdidos</h1>
          <p className="mt-1 text-white/70">Achou algo? Perdeu algo? Veja aqui.</p>
        </div>
      </header>

      <form onSubmit={enviar} className="subir space-y-3 rounded-t-[2rem] bg-white px-6 pt-7 pb-8 shadow-2xl">
        <h2 className="text-xl font-bold text-tinta">{modo === 'entrar' ? 'Entrar na conta' : 'Criar conta'}</h2>
        <input type="email" inputMode="email" autoComplete="email" required placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} className={campo} />
        <input type="password" autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'} required minLength={6} placeholder="Senha (mín. 6 caracteres)" value={senha} onChange={(e) => setSenha(e.target.value)} className={campo} />
        {erro && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-perigo">{erro}</p>}
        <button disabled={enviando} className="w-full rounded-2xl bg-etiqueta py-4 text-lg font-bold text-tinta shadow-md active:brightness-95 disabled:opacity-60">
          {enviando ? 'Aguarde…' : modo === 'entrar' ? 'Entrar' : 'Criar conta'}
        </button>
        <button type="button" onClick={() => { setModo(modo === 'entrar' ? 'cadastro' : 'entrar'); setErro('') }} className="w-full py-2 text-sm font-medium text-tinta-2">
          {modo === 'entrar' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entrar'}
        </button>
      </form>
    </main>
  )
}
