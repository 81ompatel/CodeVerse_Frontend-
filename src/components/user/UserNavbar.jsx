import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const UserNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/user/home" className="text-2xl font-extrabold text-[#0b4f6c] hover:text-[#083a50] transition-colors flex items-center gap-2">
              🚀 CODEVERSE
            </Link>
          </div>

          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/user/home" className="text-gray-600 hover:text-[#0b4f6c] font-semibold transition-colors duration-200">Home</Link>
            <Link to="/user/about" className="text-gray-600 hover:text-[#0b4f6c] font-semibold transition-colors duration-200">About Us</Link>
            <Link to="/user/hackathons" className="text-gray-600 hover:text-[#0b4f6c] font-semibold transition-colors duration-200">Hackathons</Link>
            <Link to="/user/teams" className="text-gray-600 hover:text-[#0b4f6c] font-semibold transition-colors duration-200">Teams</Link>
            <Link to="/user/submissions" className="text-gray-600 hover:text-[#0b4f6c] font-semibold transition-colors duration-200">Submissions</Link>
            <Link to="/user/contact" className="text-gray-600 hover:text-[#0b4f6c] font-semibold transition-colors duration-200">Contact Us</Link>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium shadow hover:shadow-lg transition-all duration-300 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;