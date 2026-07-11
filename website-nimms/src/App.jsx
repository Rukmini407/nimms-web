import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Placements from './pages/Placements';
import Contact from './pages/Contact';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div>
      <Navbar /> {/* ✅ This brings navbar at top */}
      <div className="pt-20"> {/* Push content below fixed navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/placements" element={<Placements />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <div className="bg-red-400 text-white p-4 text-xl">Tailwind is working</div>
    </div>
  );
}

export default App;
