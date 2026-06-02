import React from "react";
import Logo from "../assets/logo.png";
import { Link, NavLink, useLocation } from "react-router-dom";
import Profile from "../assets/profile.jpg";

const NavBar: React.FC = () => {
  const location = useLocation();
  // useEffect(()=>{
  //   console.log(location.pathname);

  // })

  const allLinks = () => {
    return location.pathname === "/" ? (
      <>
        {" "}
        <NavLink to="/newtask">
          <h3 className="text-[22px] font-medium text-[#292929] ">New Task</h3>
        </NavLink>
        <NavLink to="/mytasks">
          <h3 className="text-[22px] font-medium text-[#292929] ">All Task</h3>
        </NavLink>
      </>
    ) : location.pathname === "/mytasks" ? (
      <NavLink to="/mytasks">
        <h3 className="text-[22px] font-medium text-[#292929] ">All Task</h3>
      </NavLink>
    ) : location.pathname === "/edittask" ? (
      <NavLink to="/mytasks">
        <h3 className="text-[22px] font-medium text-[#292929] ">All Task</h3>
      </NavLink>
    ) : location.pathname === "/newtask" ? (
      <NavLink to="/mytasks">
        <h3 className="text-[22px] font-medium text-[#292929] ">All Task</h3>
      </NavLink>
    ) : null;
  };

  return (
    <nav className="w-full border-b-[0.5px] border-[#B8B6B6] mx-auto px-20 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <img src={Logo} alt="" />

        <h3 className="font-semibold text-[27.37px] text-[#2D0050] ">
          TaskDuty
        </h3>
      </Link>

      <div className="flex items-center gap-6">
        {" "}
        {allLinks()}
        <div className="relative cursor-pointer">
          <img
            src={Profile}
            alt=""
            className="h-15 w-15 border-[3px] border-[#292929] rounded-full object-cover"
          />
          <div className="h-2.75 w-2.75 rounded-full bg-[#974FD0] absolute top-2 right-0 "></div>
        </div>{" "}
      </div>
    </nav>
  );
};

export default NavBar;
