import { useState, useRef, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import RecalimoLogo from "./RecalimoLogo";

const getInitials = (name) => {
  if (!name) return "?";
  const parts = name.trim().split(" ");
  return parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : parts[0][0].toUpperCase();
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
      isActive
        ? "bg-violet-50 text-violet-700 font-semibold"
        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="app-container">
        <div className="flex items-center justify-between h-15">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0" aria-label="Recalimo Home">
            <RecalimoLogo variant="full" size="sm" className="hidden sm:inline-flex" />
            <RecalimoLogo variant="icon" size="sm" className="sm:hidden" />
          </Link>

          {/* Center nav desktop */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/items" className={navLinkClass}>
              Lost & Found
            </NavLink>
            <NavLink to="/post-item" className={navLinkClass}>
              Report Item
            </NavLink>
            <a
              href="/#how-it-works"
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100/80 transition-colors duration-150"
            >
              How It Works
            </a>
          </div>

          {/* Right desktop */}
          <div className="hidden md:flex items-center gap-2.5">
            {user ? (
              <>
                <NavLink
                  to="/my-posts"
                  className={navLinkClass}
                >
                  My Posts
                </NavLink>
                <Link
                  to="/post-item"
                  className="btn-primary text-sm font-semibold px-3.5 py-1.5 rounded-lg"
                >
                  + Report Item
                </Link>

                {/* Avatar dropdown */}
                <div className="relative ml-1" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="w-8 h-8 rounded-full bg-violet-700 text-white text-xs font-semibold flex items-center justify-center hover:bg-violet-800 transition-colors ring-2 ring-violet-100"
                    title={user.name}
                    aria-label="Account menu"
                  >
                    {getInitials(user.name)}
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-200 py-1.5 animate-scale-in">
                      <div className="px-4 py-2.5 border-b border-gray-100 mb-1">
                        <p className="text-xs font-semibold text-gray-900 truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {user.email}
                        </p>
                      </div>
                      <Link
                        to="/my-posts"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-violet-50 hover:text-violet-700 transition-colors"
                      >
                        My Posts
                      </Link>
                      <Link
                        to="/my-claims"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-violet-50 hover:text-violet-700 transition-colors"
                      >
                        My Claims
                      </Link>
                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 rounded-lg text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100/80 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-primary text-sm font-semibold px-4 py-1.5 rounded-lg"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition"
            aria-label="Toggle navigation menu"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 flex flex-col gap-1.5 animate-fade-in">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/items"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Lost & Found
            </NavLink>
            <NavLink
              to="/post-item"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Report Item
            </NavLink>
            <a
              href="/#how-it-works"
              onClick={() => setMenuOpen(false)}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
            >
              How It Works
            </a>

            {user ? (
              <>
                <NavLink
                  to="/my-posts"
                  onClick={() => setMenuOpen(false)}
                  className={navLinkClass}
                >
                  My Posts
                </NavLink>
                <NavLink
                  to="/my-claims"
                  onClick={() => setMenuOpen(false)}
                  className={navLinkClass}
                >
                  My Claims
                </NavLink>
                <div className="flex items-center justify-between pt-3 mt-1.5 border-t border-gray-100 px-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-violet-700 text-white text-xs font-semibold flex items-center justify-center shrink-0">
                      {getInitials(user.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-xs font-semibold text-red-600 hover:underline shrink-0 ml-2"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2 pt-3 mt-1.5 border-t border-gray-100">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="btn-outline flex-1 text-sm font-semibold py-2 rounded-lg text-center"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary flex-1 text-sm font-semibold py-2 rounded-lg text-center"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
