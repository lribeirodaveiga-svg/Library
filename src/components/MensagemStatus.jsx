function MensagemStatus({ texto, tipo }) {
    if (!texto) {
        return null
    }

    return (
        <div className={tipo === 'erro' ? 'msg-erro' : 'msg-sucesso'}>
            {texto}
        </div>
    )
}

export default MensagemStatus