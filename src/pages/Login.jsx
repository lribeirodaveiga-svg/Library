import { useState } from 'react'
import { supabase } from '../services/supabaseClient'
import InputLivro from '../components/InputLivro'
import MensagemStatus from '../components/MensagemStatus'

function Login({ aoAutenticar }) {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erroLogin, setErroLogin] = useState('')

    async function validarLogin(evento) {
        evento.preventDefault()

        if (!email.trim() || !senha.trim()) {
            setErroLogin('Preencha e-mail e senha para entrar!')
            return
        }

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: senha
        })

        if (error) {
            setErroLogin('E-mail ou senha inválidos!')
        } else {
            aoAutenticar(data.user)
        }
    }

    return (
        <div className="fundo-login-bib">
            <form className="card-login-bib" onSubmit={validarLogin}>
                <h2>Biblioteca Municipal</h2>
                <p>Acesso ao sistema do acervo</p>

                <MensagemStatus texto={erroLogin} tipo="erro" />

                <InputLivro
                    label="E-mail"
                    type="email"
                    placeholder="Digite seu e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <InputLivro
                    label="Senha"
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />

                <button type="submit" className="btn-vinho">
                    Entrar no Acervo
                </button>
            </form>
        </div>
    )
}

export default Login