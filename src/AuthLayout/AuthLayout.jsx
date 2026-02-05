import React from "react";
import { Link, Outlet } from "react-router";
import img from "../assets/hairr-shad.png";

const AuthLayout = () => {
  return (
    <div className="w-11/12 mx-auto">
      <Link to="/">
        <div className="mt-5">
          <h1 className="font-bold text-xl">
            HARIR <span className="text-amber-500">SHAD</span>
          </h1>
        </div>
      </Link>
      <div className="md:flex justify-center items-center bg-pink-50 mt-10 p-10 rounded gap-10">
        <div>
          <Outlet></Outlet>
        </div>
        <div className="flex mt-10 justify-center items-center">
          <img className="w-100 h-100 rounded-2xl" src={img} />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
