import React from 'react';
import FacebookIcon from "../assets/Facebook_logo_(square).png";
import InstaLogo from "../assets/Instagram.png";


const Navbar = () => {
  return (
    <nav className="bg-blue-900 text-white px-4 py-2 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex flex-col items-start ">
          <div className="text-2xl  font-sans">EASI TEX</div>
          <div className="text-sm font-semibold text-white">Easitex Pvt. Ltd.</div>
        </div>
        <ul className="flex space-x-6 mr-40 justify-center flex-1">
          <li><a href="#" className="hover:text-blue-300 transition">Home</a></li>
          <li><a href="#" className="hover:text-blue-300 transition">Global</a></li>
          <li><a href="#" className="hover:text-blue-300 transition">Production</a></li>
          <li><a href="#" className="hover:text-blue-300 transition">Sustainablity</a></li>
        </ul>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto"
        >
          <img
            src={FacebookIcon}
            alt="Facebook"
            className="w-6 h-6 hover:opacity-70 transition"
          />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
