import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold text-slate-600 tracking-tight"
        >
          FindIT
        </Link>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-10 text-gray-700 font-medium ml-auto mr-10">
          <a
            href="#home"
            className="hover:text-slate-600 transition"
          >
            Home
          </a>

          <a
            href="#about"
            className="hover:text-slate-600 transition"
          >
            About
          </a>

          <a
            href="#contact"
            className="hover:text-slate-600 transition"
          >
            Contact
          </a>

        </div>

        {/* Buttons */}
        <div className="flex gap-4">

          <Link
            to="/login"
            className="px-5 py-2 rounded-xl font-medium text-slate-600 hover:bg-slate-50 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-6 py-2 rounded-xl bg-slate-600 text-white font-semibold hover:bg-slate-700 transition shadow-lg shadow-slate-200"
          >
            Register
          </Link>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;