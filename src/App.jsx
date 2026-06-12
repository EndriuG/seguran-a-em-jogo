import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Preparacao from './pages/Preparacao';
import Game from './pages/Game';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/preparacao" element={<Preparacao />} />
        {/* Rota atualizada para /game para bater com o botão de iniciar partida */}
        <Route path="/game" element={<Game />} />
      </Routes>
    </Router>
  );
}

export default App;