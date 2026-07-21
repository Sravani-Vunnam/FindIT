import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-pink-500">
              FindIT
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              Helping students reconnect with their lost belongings through a
              secure and community-driven lost & found platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              <Link
                to="/"
                className="hover:text-pink-400 transition duration-300"
              >
                Home
              </Link>

              <Link
                to="/dashboard"
                className="hover:text-pink-400 transition duration-300"
              >
                Browse Items
              </Link>

              <Link
                to="/login"
                className="hover:text-pink-400 transition duration-300"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="hover:text-pink-400 transition duration-300"
              >
                Register
              </Link>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-5">
              Connect
            </h3>

            <p className="text-gray-400">
              Built with ❤️ for campus communities.
            </p>

            <div className="flex gap-5 mt-6 text-2xl">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition duration-300"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} FindIT. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;