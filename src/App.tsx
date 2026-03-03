import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppBar from './components/AppBar';
import Accueil from './pages/Accueil';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* L'AppBar est en dehors des Routes pour apparaître partout */}
        <AppBar />
        
        <main>
          <Routes>
            <Route path="/" element={<Accueil />} />
            {/* Ajoute d'autres routes ici plus tard */}
           
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;