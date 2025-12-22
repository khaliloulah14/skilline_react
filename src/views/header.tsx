import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import Button from "../components/button";
import type { MenuItem } from "../lib/types";

const menuItems: MenuItem[] = [
  { name: "Home", link: "/home" },
  { name: "Careers", link: "/careers" },
  { name: "Blog", link: "/blog" },
  { name: "About us", link: "/about-us" },
];

export default function HeaderSection() {
  return (
    <div className="flex flex-col">
      <Header />  
      <Outlet />
    </div>
  );
}


function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#fff2e1]">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between py-6 lg:py-8">
        {/* LOGO + TEXT */}
        <div className="relative w-20 h-20">
          <img
            src="/images/imgi_25_default.png"
            alt="logo_skilline"
            className="w-[60%] h-full object-contain"
          />
          <h1 className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2 text-xl text-[#030541] font-bold pointer-events-none">
            Skilline
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-8 items-center">
          <ul className="flex gap-8">
            {menuItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.link}
                  className={({ isActive }) =>
                    isActive
                      ? "text-purple-700 font-bold underline"
                      : "text-black"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <a href="/login">
            <Button className="bg-white text-black w-30" text="login" />
          </a>

          <a href="/sign_up">
            <Button className="border-0 bg-[#f48c06] text-white w-30" text="Sign up" />
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-black focus:outline-none"
          >
            {isOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#fff2e1] px-4 pb-4">
          <ul className="flex flex-col gap-4">
            {menuItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.link}
                  className={({ isActive }) =>
                    isActive
                      ? "text-purple-700 font-bold underline"
                      : "text-black"
                  }
                  onClick={() => setIsOpen(false)} // Close menu on click
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 mt-4">
            <a href="/login">
              <Button className="bg-white text-black w-full" text="login" />
            </a>
            <a href="/sign_up">
              <Button className="border-0 bg-[#f48c06] text-white w-full" text="Sign up" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

