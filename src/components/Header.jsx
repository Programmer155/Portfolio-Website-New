import { Menu } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "Projects", id: "projects" },
  ];

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setIsOpen(false);
  };

  return (
    <div className="w-full px-2 md:px-8 lg:px-32 xl:px-42 py-4 md:py-6 flex items-center justify-between fixed top-0 left-0 bg-zinc-800 z-50">
      <div>Abdullah.dev</div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center justify-center gap-6">
  {navItems.map((item, key) => (
    <li key={key} className="relative group">
      <button
        onClick={() => handleScroll(item.id)}
        className="cursor-pointer transition duration-200"
      >
        {item.label}
      </button>

      {/* underline animation */}
      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
    </li>
  ))}
</ul>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <Menu size={18} onClick={() => setIsOpen(!isOpen)} />

        <ul
  className={`flex flex-col items-center gap-6 absolute top-16 w-full bg-zinc-800 border-t border-zinc-500 py-8 ${
    isOpen ? "flex" : "hidden"
  }`}
>
  {navItems.map((item, key) => (
    <li key={key} className="relative group">
      <button
        onClick={() => handleScroll(item.id)}
        className="cursor-pointer transition duration-200"
      >
        {item.label}
      </button>

      {/* underline animation */}
      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
    </li>
  ))}
</ul>
      </div>
    </div>
  );
};

export default Header;