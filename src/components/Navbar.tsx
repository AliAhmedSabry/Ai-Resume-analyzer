import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

interface UserType {
  name: string;
  profilePic?: string;
}

const Navbar = () => {
  const [user, setUser] = useState<UserType | null>(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("userInfo");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const handleUserChange = () => {
      const updatedUser = localStorage.getItem("userInfo");
      setUser(updatedUser ? JSON.parse(updatedUser) : null);
    };

    window.addEventListener("userChanged", handleUserChange);

    return () => {
      window.removeEventListener("userChanged", handleUserChange);
    };
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    navigate("/");
  };

  const navLinks = [
    { name: "Home", path: "/Home" },
    { name: "AI Chat", path: "/courses" },
    { name: "About", path: "/about" },
  ];

  return (
      <nav className="bg-white/80 backdrop-blur-lg shadow-md sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

          {/* Logo */}
          <h1
              onClick={() => navigate("/Home")}
              className="text-xl font-bold text-blue-900 cursor-pointer hover:scale-105 transition-transform"
          >
            AI Assistant ⚡
          </h1>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                  <Link key={link.path} to={link.path}>
                    <motion.span
                        whileHover={{ scale: 1.1 }}
                        className={`cursor-pointer font-medium transition-colors ${
                            isActive ? "text-blue-700" : "text-gray-600 hover:text-blue-700"
                        }`}
                    >
                      {link.name}
                    </motion.span>
                  </Link>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-4">
            {!user ? (
                <>
                  <Link to="/">
                    <button className="px-4 py-1 border rounded-lg hover:bg-gray-100 transition">
                      Login
                    </button>
                  </Link>

                  <Link to="/register">
                    <button className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                      Register
                    </button>
                  </Link>
                </>
            ) : (
                <div className="relative">
                  <div
                      onClick={() => setDropdown(!dropdown)}
                      className="flex items-center gap-2 cursor-pointer select-none"
                  >
                    <img
                        src={user?.profilePic || "https://i.pravatar.cc/40"}
                        className="w-10 h-10 rounded-full border-2 border-blue-500"
                    />
                    <span className="font-semibold text-blue-900">{user.name}</span>
                  </div>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {dropdown && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-xl p-2 z-50"
                        >
                          <Link to="/Profile">
                            <div className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                              Profile
                            </div>
                          </Link>

                          <Link to="/settings">
                            <div className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                              Settings
                            </div>
                          </Link>

                          <div
                              onClick={logoutHandler}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                          >
                            Logout
                          </div>
                        </motion.div>
                    )}
                  </AnimatePresence>
                </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setOpenMenu(!openMenu)}>
              {openMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {openMenu && (
              <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="md:hidden px-4 pb-4 bg-white shadow-inner"
              >
                {navLinks.map((link) => (
                    <Link key={link.path} to={link.path}>
                      <div
                          className={`py-2 border-b ${
                              location.pathname === link.path ? "text-blue-700" : "text-gray-700"
                          }`}
                      >
                        {link.name}
                      </div>
                    </Link>
                ))}

                {!user ? (
                    <>
                      <Link to="/">
                        <div className="py-2 border-b">Login</div>
                      </Link>
                      <Link to="/register">
                        <div className="py-2">Register</div>
                      </Link>
                    </>
                ) : (
                    <>
                      <div className="py-2 font-semibold">{user.name}</div>
                      <div
                          onClick={logoutHandler}
                          className="py-2 text-red-500 cursor-pointer"
                      >
                        Logout
                      </div>
                    </>
                )}
              </motion.div>
          )}
        </AnimatePresence>
      </nav>
  );
};

export default Navbar;
