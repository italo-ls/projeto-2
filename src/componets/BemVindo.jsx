const BemVindo = ({ nomeUsuario, totalhabitos }) => {
    const nomeFormatado = nomeUsuario.toUpperCase();

    const mensagem = totalhabitos > 0
        ? `VOCE TEM ${totalhabitos} HABITO(S) CADASTRADO(S).`
        : 'Nenhum habito cadastrado ainda. Que tal comecar?';

    return (
        <div>
            <h2>Ola, {nomeFormatado}!</h2>
            <p>{mensagem}</p>
        </div>
    );
};

export default BemVindo;