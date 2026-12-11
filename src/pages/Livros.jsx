import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'
import InputLivro from '../components/InputLivro'
import MensagemStatus from '../components/MensagemStatus'

function Livros({ abrirDetalhes }) {
    const [acervo, setAcervo] = useState([])
    const [livroEditandoId, setLivroEditandoId] = useState(null)

    const [livro, setLivro] = useState('')
    const [descricao, setDescricao] = useState('')
    const [autor, setAutor] = useState('')
    const [editora, setEditora] = useState('')
    const [categoria, setCategoria] = useState('')

    const [aviso, setAviso] = useState('')
    const [tipoAviso, setTipoAviso] = useState('')

    useEffect(() => {
        buscarLivros()
    }, [])

    async function buscarLivros() {
        const { data, error } = await supabase
            .from('livros')
            .select('*')
            .order('id')

        if (error) {
            exibirAviso('Erro ao carregar livros: ' + error.message, 'erro')
        } else if (data) {
            setAcervo(data)
        }
    }

    function exibirAviso(texto, tipo) {
        setAviso(texto)
        setTipoAviso(tipo)
    }

    function limparCampos() {
        setLivroEditandoId(null)
        setLivro('')
        setDescricao('')
        setAutor('')
        setEditora('')
        setCategoria('')
    }

    function selecionarLivro(item) {
        setLivroEditandoId(item.id)
        setLivro(item.livro)
        setDescricao(item.descricao)
        setAutor(item.autor)
        setEditora(item.editora)
        setCategoria(item.categoria)
        setAviso('')
    }

    async function salvarLivro(evento) {
        evento.preventDefault()

        if (
            !livro.trim() ||
            !descricao.trim() ||
            !autor.trim() ||
            !editora.trim() ||
            !categoria.trim()
        ) {
            exibirAviso('Todos os campos são obrigatórios!', 'erro')
            return
        }

        const dadosLivro = {
            livro: livro,
            descricao: descricao,
            autor: autor,
            editora: editora,
            categoria: categoria
        }

        if (livroEditandoId) {
            const { error } = await supabase
                .from('livros')
                .update(dadosLivro)
                .eq('id', livroEditandoId)

            if (error) {
                exibirAviso('Erro ao atualizar livro: ' + error.message, 'erro')
            } else {
                exibirAviso('Livro atualizado com sucesso!', 'sucesso')
                limparCampos()
                buscarLivros()
            }
        } else {
            const { error } = await supabase
                .from('livros')
                .insert([dadosLivro])

            if (error) {
                exibirAviso('Erro ao cadastrar livro: ' + error.message, 'erro')
            } else {
                exibirAviso('Livro cadastrado com sucesso!', 'sucesso')
                limparCampos()
                buscarLivros()
            }
        }
    }

    async function removerLivro(id) {
        const { error } = await supabase.from('livros').delete().eq('id', id)

        if (error) {
            exibirAviso('Erro ao excluir livro: ' + error.message, 'erro')
        } else {
            exibirAviso('Livro excluído do acervo.', 'sucesso')
            buscarLivros()
        }
    }

    return (
        <div>
            <h2>Cadastro e Gestão de Livros</h2>

            <MensagemStatus texto={aviso} tipo={tipoAviso} />

            <form className="formulario-livro" onSubmit={salvarLivro}>
                <h3>{livroEditandoId ? 'Atualizar Livro Selecionado' : 'Cadastrar Novo Livro'}</h3>

                <InputLivro
                    label="Título do Livro"
                    placeholder="Ex: Capitães da Areia"
                    value={livro}
                    onChange={(e) => setLivro(e.target.value)}
                />

                <InputLivro
                    label="Descrição / Sinopse"
                    placeholder="Resumo da obra"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                />

                <div className="duas-colunas">
                    <InputLivro
                        label="Autor"
                        placeholder="Nome do autor"
                        value={autor}
                        onChange={(e) => setAutor(e.target.value)}
                    />

                    <InputLivro
                        label="Editora"
                        placeholder="Nome da editora"
                        value={editora}
                        onChange={(e) => setEditora(e.target.value)}
                    />
                </div>

                <div className="grupo-campo">
                    <label>Categoria</label>
                    <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                        <option value="">Escolha uma categoria</option>
                        <option value="Literatura Brasileira">Literatura Brasileira</option>
                        <option value="Literatura Estrangeira">Literatura Estrangeira</option>
                        <option value="Infantojuvenil">Infantojuvenil</option>
                        <option value="Tecnologia">Tecnologia</option>
                        <option value="História">História</option>
                        <option value="Ciências">Ciências</option>
                    </select>
                </div>

                <div className="linha-botoes">
                    <button type="submit" className="btn-vinho">
                        {livroEditandoId ? 'Salvar Atualização' : 'Cadastrar Livro'}
                    </button>

                    {livroEditandoId && (
                        <button
                            type="button"
                            className="btn-limpar"
                            onClick={limparCampos}
                        >
                            Cancelar Edição
                        </button>
                    )}
                </div>
            </form>

            <h3>Acervo Cadastrado</h3>
            <table className="tabela-livros">
                <thead>
                    <tr>
                        <th>Livro</th>
                        <th>Autor</th>
                        <th>Editora</th>
                        <th>Categoria</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {acervo.map((item) => (
                        <tr key={item.id}>
                            <td>{item.livro}</td>
                            <td>{item.autor}</td>
                            <td>{item.editora}</td>
                            <td>{item.categoria}</td>
                            <td className="acoes-livro">
                                <button
                                    className="btn-ver"
                                    onClick={() => abrirDetalhes(item)}
                                >
                                    Detalhes
                                </button>
                                <button
                                    className="btn-selecionar"
                                    onClick={() => selecionarLivro(item)}
                                >
                                    Editar
                                </button>
                                <button
                                    className="btn-apagar"
                                    onClick={() => removerLivro(item.id)}
                                >
                                    Excluir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Livros