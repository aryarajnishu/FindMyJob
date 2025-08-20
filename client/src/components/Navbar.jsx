import { useContext } from "react";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();

  const navigate = useNavigate();

  const { setShowRecruiterLogin } = useContext(AppContext);

  return (
    <div className="shadow-lg px-6  bg-white z-50">
      <div className="container  2xl:px-20 mx-auto flex justify-between items-center h-16">
        {/* Logo */}
        <img
          onClick={() => navigate("/")}
          className="cursor-pointer h-full w-auto max-h-10 sm:max-h-12 transition-transform duration-300 hover:scale-105 rounded-full shadow-[0_8px_15px_rgba(0,0,0,0.1)] hover:shadow-black-200"
          src={assets.Mylogo}
          alt="JobFinder Logo"
        />

        {/* Right Section */}
        {user ? (
          <div className="flex items-center gap-4">
            {/* Applied Jobs Button */}
            <Link
              to={"/applications"}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-600 hover:text-white hover:shadow-xl transition-all duration-300"
            >
              Applied Jobs
            </Link>

            <p className="text-gray-400">|</p>

            {/* Username Display */}
            <p className="max-sm:hidden text-sm font-semibold text-blue-700 flex items-center gap-1">
              <span className="text-base">👤</span>
              {user.firstName} {user.lastName}
            </p>

            <UserButton />
          </div>
        ) : (
          <div className="flex gap-4 items-center max-sm:text-xs">
            {/* Recruiter Login Link as Button */}
            <Link
              to="/recruiter-login"
              className="border border-blue-600 text-blue-600 px-4 sm:px-7 py-1 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-blue-100"
            >
              Recruiter Login
            </Link>

            {/* Login Button */}
            <button
              onClick={() => openSignIn()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-7 py-1 rounded-full shadow-xl hover:shadow-lg transition-all duration-300"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
