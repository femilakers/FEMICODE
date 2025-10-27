import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import pbSpace from "./Context";
import { FaBars, FaCartShopping } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [cart] = useContext(pbSpace);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className=" flex items-center  justify-between fixed z-20 w-full top-0 p-5 bg-gray-800 text-2xl font-bold px-15 ">
      <div className="text-blue-400">
        Femi<span className="text-amber-400">Code.</span>
      </div>

      <ul className="hidden md:flex items-center gap-5 list-none text-xl">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/about">About</NavLink>
        </li>

        <li>
          <NavLink to="/blog">Blog</NavLink>
        </li>

        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>

        <li>
          <NavLink to="/shop">Shop</NavLink>
        </li>

        <li>
          <Link to="/cart" className=" relative  ">
            <FaCartShopping></FaCartShopping>
            <span className="absolute -top-5 -right-3 border rounded-md border-blue-400 px-1 text-amber-300 -z-10">
              {" "}
              {cart.length}{" "}
            </span>
          </Link>
        </li>
      </ul>

      <div className="md:hidden flex items-center">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes size={25} /> : <FaBars size={25} className="text-blue-400" />}
        </button>
      </div>

      {menuOpen && (
        <ul className="absolute top-16 left-0 w-full bg-gray-900 flex flex-col items-center gap-6 py-6 text-lg md:hidden">
          <li>
            <NavLink to="/" onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/blog" onClick={() => setMenuOpen(false)}>
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" onClick={() => setMenuOpen(false)}>
              Shop
            </NavLink>
          </li>
          <li>
            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="relative"
            >
              <FaCartShopping size={22} />
              <span className="absolute -top-3 -right-3 border rounded-full border-blue-400 px-2 text-sm text-amber-300">
                {cart.length}
              </span>
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
