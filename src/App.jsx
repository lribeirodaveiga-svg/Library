import { useEffect, useState } from 'react'
import { supabase } from './services/supabaseClient'
import './App.css'

import CabecalhoBiblioteca from './components/CabecalhoBiblioteca'
import Login from './pages/Login'
import Livros from './pages/Livros'
import DetalhesLivro from './pages/DetalhesLivro'

function App() {
  const [usuario, setUsuario] = useState(null)
  const [telaAtual, setTelaAtual] = useState('livros')
  const [livroSelecionado, setLivroSelecionado] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUsuario(data.session?.user ?? null)
    })
  }, [])

  async function sairDoSistema() {
    await supabase.auth.signOut()
    setUsuario(null)
    setTelaAtual('livros')
  }

  function visualizarLivro(livro) {
    setLivroSelecionado(livro)
    setTelaAtual('detalhes')
  }

  if (!usuario) {
    return <Login aoAutenticar={(user) => setUsuario(user)} />
  }

  return (
    <div>
      <CabecalhoBiblioteca
        email={usuario.email}
        aoSair={sairDoSistema}
        irParaLivros={() => setTelaAtual('livros')}
      />

      <main className="container-biblioteca">
        {telaAtual === 'livros' && <Livros abrirDetalhes={visualizarLivro} />}

        {telaAtual === 'detalhes' && (
          <DetalhesLivro
            livro={livroSelecionado}
            voltar={() => setTelaAtual('livros')}
          />
        )}
      </main>
    </div>
  )
}

export default App