import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { GenerateQR } from './pages/GenerateQR';
import { Scan } from './pages/Scan';
import { Pay } from './pages/Pay';
import { History } from './pages/History';
import { Navbar } from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/generate" element={<GenerateQR />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/pay" element={<Pay />} />
          <Route path="/history" element={<History />} />
        </Routes>
        <Navbar />
      </div>
    </Router>
  );
}

export default App;
