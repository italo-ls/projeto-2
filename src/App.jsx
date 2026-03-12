import Header from './componets/Header'
import Footer from './componets/Footer'
import BemVindo from './componets/BemVindo'
import './App.css'

function App() {
    return (
        <div>
            <Header
                titulo="My Daily Habits"
                descricao="Construindo uma rotina melhor, um habito por vez."
            />
            <BemVindo nomeUsuario="Italo" totalhabitos={3} />
            <Footer />
        </div>
    )
}


export default App