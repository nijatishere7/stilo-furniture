// Hooks
import { useEffect, useRef, useState } from "react";

// Components
import Link from "./Link";

// Data
import { navItems } from "../constant/data";

// Icons
import { Menu, ShoppingCart, User, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const headerRef = useRef(null);

  useEffect(() => {
    const headerSlideIn = function () {
      if (this.scrollY > 50) {
        headerRef.current.classList.add("active");
      } else {
        headerRef.current.classList.remove("active");
      }
    };

    window.addEventListener("scroll", headerSlideIn);
    return () => {
      window.removeEventListener("scroll", headerSlideIn);
    };
  }, []);

  return (
    <header className="header" ref={headerRef}>
      <div className="container flex items-center justify-between py-6">
        <a href="#" className="text-3xl font-bold">
          Stilo
        </a>
        <nav className={`navbar ${isMenuOpen ? "active" : ""}`}>
          <button className="ml-auto block" onClick={handleClick}>
            <X size={30} />
          </button>
          <ul className="mt-10 grid gap-8">
            {navItems.map((item) => (
              <li key={item.id} onClick={handleClick}>
                <Link label={item.label} path={item.path} />
              </li>
            ))}
          </ul>
        </nav>

        <ul className="hidden md:flex md:gap-12">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link label={item.label} path={item.path} />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button className="hover:text-secondaryClr transition-colors duration-300">
            <ShoppingCart size={30} />
          </button>
          <button className="hover:text-secondaryClr transition-colors duration-300">
            <User size={30} />
          </button>
          <button
            className="md:hidden hover:text-secondaryClr transition-colors duration-300"
            onClick={handleClick}
          >
            <Menu size={30} />
          </button>
        </div>

        <div
          onClick={handleClick}
          className={`overlay ${isMenuOpen ? "active" : ""}`}
        ></div>
      </div>
    </header>
  );
};

export default Header;
