function DetalhesLivro({ livro, voltar }) {
    if (!livro) {
        return null
    }

    return (
        <div className="box-detalhes-livro">
            <span className="selo-categoria">{livro.categoria}</span>
            <h2>{livro.livro}</h2>
            <p className="sinopse-livro">{livro.descricao}</p>

            <div className="ficha-tecnica">
                <div>
                    <span>Registro no Acervo:</span>
                    <strong>#{livro.id}</strong>
                </div>
                <div>
                    <span>Autor(a):</span>
                    <strong>{livro.autor}</strong>
                </div>
                <div>
                    <span>Editora:</span>
                    <strong>{livro.editora}</strong>
                </div>
            </div>

            <button className="btn-vinho" onClick={voltar}>
                Voltar para o Acervo
            </button>
        </div>
    )
}

export default DetalhesLivro