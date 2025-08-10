import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/images/horilogo.png"; // ✅ Ensure this path is correct

const Header = () => {
  return (
    <div className="flex h-20 w-full items-center px-10 bg-[#3F8EFC]">
      {/* Left: Logo */}
      <div className="flex-1 flex items-center">
        <img
          src={logo}
          alt="Samadhan Logo"
          className="rounded-ful w-40 border-white border-2"
        />
      </div>

      {/* Center: Title */}
      {/* <div className="flex justify-center">
        <div className="text-3xl font-bold text-white">Title?</div>
      </div> */}

      {/* Right: Navbar */}
      <nav className="flex-1 flex justify-end">
        <ul className="flex space-x-6 items-center">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-lg text-white font-bold border-b-2 border-white"
                  : "text-lg text-white/80 hover:text-white font-semibold"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/FindADoctor"
              className={({ isActive }) =>
                isActive
                  ? "text-lg text-white font-bold border-b-2 border-white"
                  : "text-lg text-white/80 hover:text-white font-semibold"
              }
            >
              FindaDoctor
            </NavLink>
          </li>
  

          <li>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive
                  ? "text-white"
                  : "text-white/80 hover:text-white"
              }
            >
              <i className="fa-regular text-3xl fa-circle-user"></i>
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
