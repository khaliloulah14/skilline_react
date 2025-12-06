import { NavLink } from "react-router-dom";
import Button from "../components/button";
import type { MenuItem } from "../lib/types";

const menuItems: MenuItem[] = [
  { name: "Home", link: "/Home" },
  { name: "Careers", link: "/Careers" },
  { name: "Blog", link: "/Blog" },
  { name: "About us", link: "/About us" },
];

export default function Header() {
  return (
   <header className="bg-[#fff2e1]">
  <div className="max-w-6xl mx-auto px-4 flex items-center justify-between py-8">
    
    {/* LOGO + TEXTE SUPERPOSÉS */}
    <div className="relative w-20 h-20">
      <img
        src="public/images/imgi_25_default.png"
        alt="logo_skilline"
        className="w-[60%] h-full object-contain"
      />

      <h1 className="absolute top-1/2 left-13 -translate-x-1/2 -translate-y-1/2 
                     text-xl text-[#030541] font-bold pointer-events-none">Skilline
      </h1>
    </div>

    {/* NAVIGATION */}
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

  </div>
</header>
  );
}
