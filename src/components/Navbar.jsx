import { Link } from "react-router-dom";
import logo from "../assets/NIMMS LOGO.png"; // 👈 Import your logo

const Navbar = () => {
  return (
    <nav className="bg-blue-800 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="Logo"
            className="h-2 w-auto mr-3"
          />
          <span className="text-xl font-bold tracking-wide">NIMMS Institute</span>
        </div>

        {/* MENU LINKS */}
        <div className="space-x-6 hidden md:flex">
          <Link to="/" className="hover:text-yellow-300 font-medium">Home</Link>
          <Link to="/courses" className="hover:text-yellow-300 font-medium">Courses</Link>
          <Link to="/gallery" className="hover:text-yellow-300 font-medium">Gallery</Link>
          <Link to="/admission" className="hover:text-yellow-300 font-medium">Admission</Link>
          <Link to="/contact" className="hover:text-yellow-300 font-medium">Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
