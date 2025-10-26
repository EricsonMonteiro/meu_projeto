
import './App.css';
import SayMyName from './componentes/SayMyName'
import Pessoa from './componentes/Pessoa'
import Frase from './componentes/Frase';
import List from './componentes/List';


function App() {

  const nome = "João"

  return (
    <div className="App">
      <h1>Testando CSS</h1>
      <Frase/>
      <Frase/>
     <SayMyName nome= "Ericson"/>
     <SayMyName nome= "Dree"/>
     <SayMyName nome = {nome}/>
     <Pessoa 
     nome="Ericson "
     idade="22" 
     profissao="Desenvolvedor" 
     foto="https://picsum.photos/150"/>
    <List/>
    </div>
  );
}

export default App;
