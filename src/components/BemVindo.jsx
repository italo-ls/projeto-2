const BemVindo = ({ nomeUsuario, totalhabitos }) => {
    const nomeFormatado = nomeUsuario.toUpperCase()

    const mensagem =
        totalhabitos > 0
            ? `Você tem ${totalhabitos} hábito(s) cadastrado(s).`
            : 'Nenhum hábito cadastrado ainda. Que tal começar?'

    return (
        <div>
            <h2>Olá, {nomeFormatado}!</h2>
            <p>{mensagem}</p>
        </div>
    )
}

export default BemVindo
