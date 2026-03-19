import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Guild from './pages/Guild';
import Recruitment from './pages/Recruitment';
import Ranking from './pages/Ranking';
import News from './pages/News';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guilde" element={<Guild />} />
          <Route path="/recrutement" element={<Recruitment />} />
          <Route path="/classement" element={<Ranking />} />
          <Route path="/actualites" element={<News />} />
          <Route path="/galerie" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}
