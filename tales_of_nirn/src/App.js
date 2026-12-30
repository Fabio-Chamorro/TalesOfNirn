//import logo from './logo.svg';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './pages/Navbar/Navbar';
import { Home } from './pages/Home/Home';

function App() {
  return <div className="App">
    <script src="https://bugdrop.neonwatty.workers.dev/widget.v1.56.4.js"
      data-repo="Fabio-Chamorro/TalesOfNirn"></script>
    <Routes>
      <Route path="/" element={<Navbar />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  </div>

}

export default App;
