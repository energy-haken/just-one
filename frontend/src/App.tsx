import JSLogo from './assets/title_no_back.svg'
import './styles/App.css'
import BackgroundTriangles from './components/BackTriangles.tsx'

function App() {
  
  return (
    <>
    <BackgroundTriangles count={50} />
      <div className="header">
        <img src={JSLogo} className="logo" alt="Just One logo" />
        <button className='btn-signin'>Se connecter</button>

      </div>
      
      <div className="signup-form">
        <input type="text" placeholder='Pseudo' className="input" />
        <input type="password" placeholder='Mot de passe' className="input" />
        <input type="password" placeholder='Confirmation du mot de passe' className="input" />
        <div className="btn-create">
        <button >S'inscrire</button>
      </div>
      </div>
    </>
  )
}

export default App
