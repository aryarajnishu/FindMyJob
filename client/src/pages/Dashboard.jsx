import { useContext, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Dashboard = () => {
  const navigate = useNavigate();

  // const { companyData, setCompanyData, setCompanyToken } = useContext(AppContext)

  // // Function to logout for company
  // const logout = () => {
  //     setCompanyToken(null)
  //     localStorage.removeItem('companyToken')
  //     setCompanyData(null)
  //     navigate('/')
  // }

  // useEffect(() => {
  //     if (companyData) {
  //         navigate('/dashboard/manage-jobs')
  //     }
  // }, [companyData])

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fc]">
      {/* ✅ Sticky Top Navbar */}
      <header className="sticky top-0 z-50 bg-white shadow-lg">
        <div className="flex justify-between items-center px-6 py-3 h-16">
          {/* Logo with hover effect */}
          <img
            onClick={() => navigate("/")}
            src={assets.Mylogo}
            className="w-36 max-h-14 cursor-pointer transition-transform duration-300 hover:scale-105 rounded-full shadow-[0_8px_15px_rgba(0,0,0,0.1)] hover:shadow-black-200"
            alt="logo"
          />

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Welcome Text */}
            <p className="max-sm:hidden text-gray-700 font-medium">Welcome</p>

            {/* Avatar Dropdown */}
            <div className="relative group">
              <img
                className="w-10 h-10 rounded-full border object-cover cursor-pointer shadow-md transition duration-300 hover:shadow-lg"
                src={assets.company_icon}
                alt="company"
              />
              <div className="absolute hidden group-hover:block right-0 top-12 bg-white border border-gray-100 rounded-md shadow-lg z-50 transition-all duration-300 min-w-[120px]">
                <ul className="text-sm p-2">
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500 rounded-md">
                    Logout
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ✅ Sidebar + Content Layout */}
      <div className="flex flex-1">
        {/* ✅ Sidebar */}

        <aside className="w-[240px] bg-gradient-to-b from-white to-slate-100 shadow-2xl border-r max-sm:w-[72px]">
          <nav className="flex flex-col gap-2 mt-4 px-3 text-sm font-medium">
            {/* Add Job */}
            <NavLink
              to="/dashboard/add-job"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 shadow-sm
       ${
         isActive
           ? "bg-green-300 text-green-700 border-l-4 border-green-500"
           : "bg-green-100 text-green-800 hover:bg-green-100"
       }`
              }
            >
              <img src={assets.add_icon} className="w-5 h-5" alt="" />
              <span className="max-sm:hidden">Add Job</span>
            </NavLink>

            {/* Manage Jobs */}
            <NavLink
              to="/dashboard/manage-jobs"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 shadow-sm
       ${
         isActive
           ? "bg-sky-300 text-sky-700 border-l-4 border-sky-500"
           : "bg-sky-100 text-sky-800 hover:bg-sky-100"
       }`
              }
            >
              <img src={assets.home_icon} className="w-5 h-5" alt="" />
              <span className="max-sm:hidden">Manage Jobs</span>
            </NavLink>

            {/* View Applications */}
            <NavLink
              to="/dashboard/view-applications"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 shadow-sm
       ${
         isActive
           ? "bg-violet-300 text-violet-700 border-l-4 border-violet-500"
           : "bg-violet-100 text-violet-800 hover:bg-violet-100"
       }`
              }
            >
              <img src={assets.person_tick_icon} className="w-5 h-5" alt="" />
              <span className="max-sm:hidden">View Applications</span>
            </NavLink>
          </nav>
        </aside>

        {/* ✅ Dynamic Page Content */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
