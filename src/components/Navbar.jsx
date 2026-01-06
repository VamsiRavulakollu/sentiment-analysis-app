import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white h-14 px-6 flex items-center justify-between shadow-md">
      
      {/* Logo */}
      <h2 className="text-lg font-semibold tracking-wide">
        Sentiment<span className="text-blue-400">AI</span>
      </h2>

      {/* Menu */}
      <ul className="flex items-center gap-5 text-sm font-medium">

        <li>
          <Link to="/" className="hover:text-blue-400 transition">
            Home
          </Link>
        </li>

        <li>
          <Link to="/about" className="hover:text-blue-400 transition">
            About
          </Link>
        </li>

        

        {user && (
          <>
            <li>
              <Link to="/analyze" className="hover:text-blue-400 transition">
                Analyze
              </Link>
            </li>

            <li>
              <Link to="/dashboard" className="hover:text-blue-400 transition">
                Dashboard
              </Link>
            </li>

            <li>
              <Link to="/history" className="hover:text-blue-400 transition">
                History
              </Link>
            </li>
            <li>
          <Link to="/contact" className="hover:text-blue-400 transition">
            Contact
          </Link>
        </li>

            {/* User Email */}
            <li className="text-xs text-gray-300 hidden md:block">
              {user.email}
            </li>

            {/* Logout */}
            <li>
              <button
                onClick={handleLogout}
                className="px-3 py-1 text-xs bg-red-500 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </li>
          </>
        )}

        {!user && (
          <>
            <li>
              <Link
                to="/login"
                className="px-3 py-1 text-xs border border-blue-400 rounded hover:bg-blue-400 hover:text-black transition"
              >
                Login
              </Link>
            </li>

            <li>
              <Link
                to="/signup"
                className="px-3 py-1 text-xs bg-blue-500 rounded hover:bg-blue-600 transition"
              >
                Sign Up
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
