import Item from './Item'
function List (){
    return(
        <>
            <h1>Minha Lista de Tarefas</h1>
            <ul>
                <Item marca ="Audi" ano_lancamento={1985}/>
                <Item marca = "Lambo" ano_lancamento= {1982}/>
                <Item marca = "Ferrari" ano_lancamento={1800} />
                 <Item />

            </ul>
        </>
        
    )
}

export default List;