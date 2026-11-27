import { useState } from 'react'
import Login from './screens/Login.jsx'
import Mural from './screens/Mural.jsx'
import Cadastrar from './screens/Cadastrar.jsx'

export default function App() {
  const [tela, setTela] = useState('login')

  return (
    <div className="mx-auto flex h-full max-w-md flex-col bg-papel">
      {tela === 'login' && <Login onEntrar={() => setTela('mural')} />}
      {tela === 'mural' && <Mural onNovo={() => setTela('cadastrar')} onSair={() => setTela('login')} />}
      {tela === 'cadastrar' && <Cadastrar onVoltar={() => setTela('mural')} />}
    </div>
  )
}
