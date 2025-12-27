import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate(null);

  return (
    <div className="md:mx-10 mx-4">
      <div className="flex justify-center items-center py-3">
        <h1 className="text-2xl font-medium text-primary cursor-pointer text-center" onClick={()=>navigate('/')}>News Aggregator</h1>
      </div>
      <hr className="h-[1.5px] bg-gray-400" />
    </div>
  );
};

export default Navbar;

