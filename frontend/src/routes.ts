import Signup from './pages/Signup';
import Signin from './pages/Signin';
import Game from "./pages/Game.tsx";
import Profile from "./pages/Profile.tsx";
import Leaderboard from "./pages/Leaderboard.tsx";
import Settings from "./pages/Settings.tsx";
import MainMenu from "./pages/MainMenu.tsx";
import PreGame from "./pages/PreGame.tsx";
import GameConfig from "./pages/GameConfig.tsx";

const routes = [
  { path: '/', element: Signup },
  { path: '/signup', element: Signup },
  { path: '/signin', element: Signin },
  {path:  '/menu' , element: MainMenu },
  { path: '/game' , element: GameConfig},
  {path:"/game/join", element: PreGame},
  { path: '/game/:codePartie', element: Game },
  { path: '/profile', element: Profile },
  { path: '/leaderboard', element: Leaderboard },
  { path: '/settings', element: Settings },
];

export default routes;