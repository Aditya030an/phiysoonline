import React , { useEffect , useState} from "react";
import { Link, useNavigate , useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hideNavbar = location.pathname.startsWith("/dashboard");

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const loggedIn = token !== null;
    setIsLoggedIn(loggedIn);
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };
  if(hideNavbar) {
    return null;
  }
  return (
    <div>
      <nav className="absolute top-0 left-0 w-full flex items-center justify-between p-6 px-12 bg-transparent z-50">
        <div className="text-yellow-400 text-3xl font-bold flex items-center gap-2">
          <span className="text-5xl">Logo</span>
        </div>

        <ul className="hidden md:flex gap-10 text-xl uppercase items-center">
          <li className="py-2">
            <Link to="/" className="text-black">Home</Link>
          </li>
          <li className="py-2">
            <Link to="/Service" className="text-black">Services</Link>
          </li>
       
          <li className="py-2">
            <Link to="/About" className="text-black">About</Link>
          </li>
          <li className="py-2">
            <Link to="/Appointment" className="text-black">Home Care</Link>
          </li>
          <li className="py-2">
            <Link to="/Book" className="text-black">Book Online</Link>
          </li>
          <li className="py-2">
            <Link to="/dashboard" className="text-black">Dashboard</Link>
          </li>
           {/* Auth Buttons */}
           {!isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <button className="bg-yellow-400 text-black px-4 py-2 rounded-[12px] hover:bg-yellow-500 transition-all duration-300">
                  Login
                </button>
              </Link>
              <Link to="/signup">
                <button className="bg-green-600 text-white px-5 py-2 rounded-[12px] font-semibold hover:bg-green-700 transition duration-300">
                  Signup
                </button>
              </Link>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-5 py-2 rounded-[12px] font-semibold hover:bg-red-600 transition duration-300"
            >
              Logout
            </button>
          )}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;