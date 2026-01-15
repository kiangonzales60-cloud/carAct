import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, List, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const links = [
    { to: "/", label: "Home", icon: <Home size={22} /> },
    { to: "/cars", label: "Cars", icon: <List size={22} /> },
    { to: "/order", label: "Order", icon: <ShoppingBag size={22} /> },
  ];

  return (
    <nav className="fixed z-50">
<div className="hidden md:flex justify-between items-center bg-white/80 backdrop-blur-xl border border-sky-200
  rounded-2xl shadow-xl shadow-sky-300/40 px-6 py-3 top-4 left-1/2 -translate-x-1/2 fixed w-[95%] max-w-7xl">
  <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-cyan-500 text-transparent bg-clip-text drop-shadow-sm">
    SkyDrive
  </h1>

  <div className="flex space-x-6 font-medium">
    {links.map(({ to, label, icon }) => (
      <Link
        key={to}
        to={to}
        className={`flex items-center gap-2 transition-all duration-300 px-4 py-2 rounded-xl ${
          location.pathname === to
            ? "text-white bg-gradient-to-r from-sky-500 to-cyan-500 shadow-lg shadow-sky-300/50"
            : "text-gray-700 hover:text-sky-600 hover:bg-sky-50"
        }`}
      >
        {icon}
        {label}
      </Link>
    ))}
  </div>
</div>

      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-md 
        bg-white/90 backdrop-blur-xl border border-sky-200 rounded-2xl shadow-xl shadow-sky-300/40 
        flex justify-around items-center py-3 px-4 transition-all duration-300">
        {links.map(({ to, label, icon }) => {
          const isActive = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "text-sky-600 scale-110"
                  : "text-gray-600 hover:text-sky-500"
              }`}
            >
              <div
                className={`relative flex items-center justify-center p-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-br from-sky-400/30 to-cyan-400/30 shadow-lg shadow-sky-300/50"
                    : "hover:bg-sky-50"
                }`}
              >
                {icon}
              </div>
              <span className="text-xs mt-1">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
