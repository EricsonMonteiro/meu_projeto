function Evento ({numero}){

    function meuEvento(){
        console.log('Ativando o evento ' + numero)
    }
    return(
        <div>
            <p>Clique para dispapar um Evento</p>
            <button onClick={meuEvento}> Ativar</button>
        </div>
    )
}

export default Evento