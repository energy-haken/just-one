import JSLogo from '../assets/title_no_back.svg'
import '../styles/Signin.css'
import BackgroundTriangles from '../components/BackTriangles.tsx'
import { useNavigate } from 'react-router-dom';
export default function Signin() {
  
    const navigate = useNavigate();
  return (
    <>
    <BackgroundTriangles count={50} positioning={"random"} />
      <div className="header">
        <img src={JSLogo} className="logo" alt="Just One logo" />
        <div>
          <button className='btn-signup'
            onClick={() => navigate('/')}
          >S'inscrire</button>
        </div>
      </div>
      
      <div className="signup-form">
        <input type="text" placeholder='Pseudo' className="input" />
        <input type="password" placeholder='Mot de passe' className="input" />
        <div className="btn-create">
            <button >Se connecter</button>
        </div>
      </div>
    </>
  )
}

