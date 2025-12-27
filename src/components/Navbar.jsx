import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import cross_icon from "../assets/cross_icon.png";

const Navbar = () => {
  const [isShow, setIsShow] = useState(false);
  const navigate = useNavigate(null);

  return (
    <div className="md:mx-10 mx-4">
      <div className="flex justify-center items-center py-3">
        <h1 className="text-2xl font-medium text-primary cursor-pointer text-center" onClick={()=>navigate('/')}>News Aggregator</h1>
      </div>
      <hr className="h-[1.5px] bg-gray-400" />

      <div
        className={`${
          isShow ? "fixed w-full" : "h-0 w-0"
        } top-0 right-0 bg-white transition-all duration-500 z-10`}
      >
        <div
          className={`${
            isShow ? "flex flex-col mx-10 h-[100vh] mt-8 gap-6" : "hidden"
          }`}
        >
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-medium text-primary">
              News Aggregator
            </h1>
            <img
              src={cross_icon}
              alt="close"
              width="30px"
              onClick={() => setIsShow(false)}
              className="cursor-pointer"
            />
          </div>
          <ul className="flex flex-col items-center gap-2">
            <NavLink to="/home" onClick={() => setIsShow(false)}>
              <p>HOME</p>
            </NavLink>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

