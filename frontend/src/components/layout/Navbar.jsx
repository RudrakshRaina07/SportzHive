import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  Hexagon,
  Heart,
  Menu,
  X,
  Radio
} from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Live Scores", path: "/live" },
  { name: "Upcoming", path: "/upcoming" },
  { name: "Results", path: "/results" },
];

function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  return (
<header className="sticky top-0 z-50 bg-secondary
                   border-b border-primary/15 shadow-sm">

<nav className="max-w-7xl mx-auto px-5 lg:px-8
                h-18 flex items-center justify-between">
        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => setIsOpen(false)}
        >
<Hexagon
  size={32}
  strokeWidth={2.5}
  className="text-primary"
/>
<h1 className="text-2xl font-extrabold tracking-tight text-foreground">
  Sportz<span className="text-primary">Hive</span>
</h1>
</Link>

        {/* Desktop Navigation */}

<div className="hidden md:flex items-center gap-3">

  {navLinks.map((link) => (
    <NavLink
      key={link.path}
      to={link.path}
      className={({ isActive }) =>
        `flex items-center gap-2 px-4 py-2 rounded-full
         text-sm font-semibold transition-colors duration-200 active:scale-95
         ${
           isActive
             ? "bg-primary text-white"
             : "text-foreground hover:bg-white/40 hover:text-hover"
         }`
      }
    >
      {({ isActive }) => (
        <>
          {link.path === "/live" && (
            <Radio
              size={17}
              className={isActive ? "text-white" : "text-live"}
            />
          )}

          {link.name}
        </>
      )}
    </NavLink>
  ))}

</div>

        {/* Right Section */}

        <div className="flex items-center gap-5">

<NavLink
  to="/favourites"
  aria-label="Favourites"
  onClick={() => setIsOpen(false)}
  className={({ isActive }) =>
    `p-2 rounded-full transition-colors duration-200
     ${
       isActive
         ? "bg-primary text-white"
         : "text-foreground hover:bg-white/40 hover:text-primary"
     }`
  }
>
  <Heart size={22} />
</NavLink>

          {/* Mobile Menu Button */}

 <button
  className="md:hidden text-foreground p-2
             rounded-full hover:bg-white/40
             transition-colors duration-200"
  onClick={() => setIsOpen(!isOpen)}
  aria-label="Toggle navigation"
  aria-expanded={isOpen}
>
  {isOpen ? <X size={26} /> : <Menu size={26} />}
</button>

        </div>

      </nav>

      {/* Mobile Navigation */}

{isOpen && (
  <div className="md:hidden flex flex-col gap-2
                  px-6 py-5 bg-secondary
                  border-t border-primary/15">

    {navLinks.map((link) => (
      <NavLink
        key={link.path}
        to={link.path}
        onClick={() => setIsOpen(false)}
        className={({ isActive }) =>
          `px-4 py-3 rounded-xl font-semibold
           transition-colors duration-200
           ${
             isActive
               ? "bg-primary text-white"
               : "text-foreground hover:bg-white/40"
           }`
        }
      >
        {link.name}
      </NavLink>
    ))}

  </div>
)}

    </header>
  );
}

export default Navbar;