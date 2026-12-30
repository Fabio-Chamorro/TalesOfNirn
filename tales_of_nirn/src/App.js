import { Routes, Route } from 'react-router-dom';
import { Navbar } from './pages/Navbar/Navbar';
import { Home } from './pages/Home/Home';
import { Player } from './pages/Player/Player';

function App() {
  return <div className="App">
    <script src="https://bugdrop.neonwatty.workers.dev/widget.v1.56.4.js"
      data-repo="Fabio-Chamorro/TalesOfNirn"></script>
    <Routes>
      <Route path="/" element={<Navbar />}>
        <Route index element={<Home />} />
        <Route path="/player/:name" element={<Player />} />
        <Route path="/player-edit/:name" element={<Player editable />} />
      </Route>
    </Routes>
  </div>

}

export default App;
