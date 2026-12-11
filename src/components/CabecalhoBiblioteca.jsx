function CabecalhoBiblioteca({ email, aoSair, irParaLivros }) {
    return (
        <header className="cabecalho-bib">
            <div className="titulo-bib" onClick={irParaLivros}>
                <h1>Biblioteca Municipal</h1>
                <span>Acervo e Empréstimos</span>
            </div>
            <div className="area-sair">
                <span>{email}</span>
                <button onClick={aoSair}>Sair</button>
            </div>
        </header>
    )
}

export default CabecalhoBiblioteca