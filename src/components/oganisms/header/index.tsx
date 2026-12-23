import { useState } from "react";
import { FiBriefcase, FiFolder, FiPhoneCall, FiSend } from "react-icons/fi";
import ButtonProps from "../../atoms/button";
import { useTheme } from "../../../ThemeContext.tsx";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isDarkTheme = theme === "dark";
  const controlColors = isDarkTheme
    ? "!text-slate-100 hover:!bg-white/10"
    : "!text-slate-800 hover:!bg-blue-100/70";

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 w-full flex flex-row items-center justify-between border-b px-4 py-4 backdrop-blur-lg max-md:h-[var(--mobile-navbar-height)] max-md:!py-1.5 md:px-8 ${
        isDarkTheme
          ? "border-slate-700/70 bg-[#0d1829]/90 text-slate-100"
          : "border-blue-100 bg-[#f6f9ff]/90 text-slate-900"
      }`}
    >
      <div className="flex items-center">
        <p className="text-base font-bold tracking-wider md:text-xl">
          Tiarro.dev
        </p>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-4">
        <ButtonProps
          text
          icon={isDarkTheme ? "pi pi-sun" : "pi pi-moon"}
          onClick={toggleTheme}
          className={`rounded-full !bg-transparent font-bold transition-colors ${controlColors}`}
        />
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex items-center !gap-1">
        <ButtonProps
          text
          icon={isDarkTheme ? "pi pi-sun" : "pi pi-moon"}
          onClick={toggleTheme}
          className={`!grid size-11 place-items-center rounded-full !bg-transparent !p-0 text-sm transition-colors ${controlColors}`}
        />
        <button
          type="button"
          aria-label="Navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`!grid size-11 place-items-center rounded-lg !p-0 transition-colors ${controlColors}`}
        >
          <i
            className={`pi ${isMenuOpen ? "pi-times" : "pi-bars"} text-lg`}
          ></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`absolute top-full left-0 right-0 max-h-[calc(100dvh-var(--mobile-navbar-height))] overflow-y-auto border-b backdrop-blur-lg md:hidden ${
            isDarkTheme
              ? "border-slate-700/70 bg-[#0d1829]/95"
              : "border-blue-100 bg-[#f6f9ff]/95"
          }`}
        >
          <div className="flex flex-col p-4 space-y-2">
            <a
              href="#home"
              className={`py-2 transition-colors ${
                isDarkTheme
                  ? "text-white hover:text-purple-400"
                  : "text-black hover:text-purple-600"
              }`}
            >
              Home
            </a>
            <a
              href="#experience"
              className={`flex items-center !gap-2 py-2 transition-colors ${
                isDarkTheme
                  ? "text-white hover:text-purple-400"
                  : "text-black hover:text-purple-600"
              }`}
            >
              <FiBriefcase aria-hidden="true" />
              Experience
            </a>
            <a
              href="#projects"
              className={`flex items-center !gap-2 py-2 transition-colors ${
                isDarkTheme
                  ? "text-white hover:text-purple-400"
                  : "text-black hover:text-purple-600"
              }`}
            >
              <FiFolder aria-hidden="true" />
              Projects
            </a>
            <a
              href="#contact"
              className={`flex items-center !gap-2 py-2 transition-colors ${
                isDarkTheme
                  ? "text-white hover:text-purple-400"
                  : "text-black hover:text-purple-600"
              }`}
            >
              <FiPhoneCall aria-hidden="true" />
              Contact
            </a>
            <a
              href="#about"
              className={`flex items-center !gap-2 py-2 transition-colors ${
                isDarkTheme
                  ? "text-white hover:text-purple-400"
                  : "text-black hover:text-purple-600"
              }`}
            >
              <FiSend aria-hidden="true" />
              Work Together
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
