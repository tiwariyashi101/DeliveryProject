// Navbar.jsx
import React, { useEffect, useState } from "react";
import { FaLocationDot, FaMagnifyingGlass, FaChevronDown } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import { Link, NavLink } from "react-router-dom";
import {useSelector} from 'react-redux';

const Navbar = () => {
  const [userAddress, setUserAddress] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);
  useEffect(() => {
    const savedAddress = localStorage.getItem("userAddress");
    if (savedAddress) setUserAddress(savedAddress);

    const handler = (e) => {
      const addr = e?.detail || localStorage.getItem("userAddress") || "";
      setUserAddress(addr);
    };

    window.addEventListener("addressUpdated", handler);
    return () => window.removeEventListener("addressUpdated", handler);
  }, []);

  const shortAddress = (addr) => {
    if (!addr) return "";
    return addr.length > 38 ? addr.slice(0, 35) + "..." : addr;
  };

  // initials for avatar fallback
  const avatarInitials = (addr) => {
    if (!addr) return "U";
    const parts = addr.split(",")[0].trim().split(" ");
    if (parts.length === 1) return parts[0].substring(0, 1).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  return (
    <header className="w-full sticky top-0 z-40">
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500/90 backdrop-blur-sm shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Logo */}
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <img
                    src="/images/JOJj79gp_Djhwdp_ZOKLL.png"
                    alt="logo"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <span className="text-white font-extrabold text-xl tracking-tight">
                  Pizzaia
                </span>
              </Link>
              {/* Desktop nav links */}
              <nav className="hidden lg:flex items-center space-x-4 ml-6">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `text-sm font-medium px-3 py-1 rounded-md transition ${
                      isActive ? "bg-white/20 text-white" : "text-white/90 hover:bg-white/10"
                    }`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/cart"
                  className="text-sm font-medium text-white/90 px-3 py-1 rounded-md hover:bg-white/10 transition"
                >
                  Cart{cartItems.length > 0 ? ` (${cartItems.length})` : ""}
                </NavLink>
                <NavLink
                  to="/orders"
                  className="text-sm font-medium text-white/90 px-3 py-1 rounded-md hover:bg-white/10 transition"
                >
                  Orders
                </NavLink>
              </nav>
            </div>

            {/* Center / Search */}
            <div className="flex-1 hidden md:flex justify-center px-4">
              <div className="w-full max-w-md">
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-white/80">
                    <FaMagnifyingGlass />
                  </span>
                  <input
                    type="search"
                    placeholder="Search dishes, pizzas, addresses..."
                    className="w-full py-2.5 pl-10 pr-4 rounded-lg bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/5"
                    aria-label="Search"
                  />
                </div>
              </div>
            </div>

            {/* Right: Address + Profile */}
            <div className="flex items-center gap-4">
              {/* Address pill */}
              <Link
                to="/location"
                title={userAddress || "Set your location"}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition px-3 py-2 rounded-lg text-white max-w-xs"
              >
                <span className="p-1.5 rounded-full bg-white/20">
                  <FaLocationDot />
                </span>
                <div className="flex flex-col leading-tight text-left overflow-hidden">
                  <span className="text-xs text-white/90">Delivery to</span>
                  <span className="text-sm font-medium text-white truncate max-w-[220px]">
                    {userAddress ? shortAddress(userAddress) : "Set location"}
                  </span>
                </div>
                <span className="ml-2 text-white/70">
                  <FaChevronDown />
                </span>
              </Link>

              {/* Profile button */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen((s) => !s)}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg text-white transition"
                  aria-expanded={profileOpen}
                  aria-haspopup="true"
                >
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-semibold">
                    <CgProfile />
                  </div>
                  <span className="hidden sm:inline text-sm">Account</span>
                </button>

                {/* Profile dropdown */}
                {profileOpen && (
                  <div
                    className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg py-1 overflow-hidden"
                    onMouseLeave={() => setProfileOpen(false)}
                  >
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => {
                        // placeholder logout logic
                        localStorage.removeItem("userAddress");
                        setUserAddress("");
                        setProfileOpen(false);
                      }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile hamburger */}
              <button
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-white/90 hover:bg-white/10"
                onClick={() => setMobileOpen((s) => !s)}
                aria-label="Toggle menu"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden px-4 pb-4">
            <div className="flex flex-col gap-2">
              <NavLink to="/" className="text-white/90 px-3 py-2 rounded-md hover:bg-white/10">Home</NavLink>
              <NavLink to="/cart" className="text-white/90 px-3 py-2 rounded-md hover:bg-white/10">Menu</NavLink>
              <NavLink to="/orders" className="text-white/90 px-3 py-2 rounded-md hover:bg-white/10">Orders</NavLink>
              <Link to="/location" className="text-white/90 px-3 py-2 rounded-md hover:bg-white/10">Set location</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
