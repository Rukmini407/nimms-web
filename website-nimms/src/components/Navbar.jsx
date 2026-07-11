import { Link } from 'react-router-dom';
import logo from '../assets/nimms-logo.png';

export default function Navbar() {
  return (
    <nav className="bg-[#0F3D57] text-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-[1280px] mx-auto px-4 py-3 flex items-center justify-between bg-red-200">
        
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="NIMMS Logo"
            className="h-10 w-auto object-contain"
            style={{ maxWidth: '100px' }}
          />
        </Link>

        <div className="flex gap-6 text-base font-medium">
          <Link to="/courses" className="hover:text-blue-300 transition">Courses</Link>
          <Link to="/admissions" className="hover:text-blue-300 transition">Admissions</Link>
          <Link to="/placements" className="hover:text-blue-300 transition">Placements</Link>
          <Link to="/contact" className="hover:text-blue-300 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
