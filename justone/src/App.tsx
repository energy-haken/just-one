import './App.css'
import PageJoueur from './components/Joueur'
import type { Joueur } from './types/Joueur'
import { JoueurLambda } from './types/JoueurLambda'

function App() {
  const joueur : Joueur = new JoueurLambda("PlayerTest");
  return (
    <PageJoueur joueur={joueur}/>
  )
}

export default App
