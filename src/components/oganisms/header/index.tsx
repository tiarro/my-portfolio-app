import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../../../ThemeContext.tsx";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  const isDarkTheme = theme === "dark";
  const controlColors = isDarkTheme
    ? "border-slate-600/80 bg-slate-800/80 text-blue-200 hover:bg-slate-700"
    : "border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100";
  const themeAction = isDarkTheme ? "Switch to light theme" : "Switch to dark theme";
  const ThemeIcon = isDarkTheme ? FiSun : FiMoon;

  return (
    <header
      id="header"
      className={`fixed inset-x-0 top-0 z-50 w-full border-b !px-5 backdrop-blur-lg max-md:h-[var(--mobile-navbar-height)] sm:!px-8 md:!py-4 lg:!px-12 ${
        isDarkTheme
          ? "border-slate-700/70 bg-[#0d1829]/90 text-slate-100"
          : "border-blue-100 bg-[#f6f9ff]/90 text-slate-900"
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between !gap-4">
        <p className="text-lg font-bold leading-none tracking-tight md:text-xl">
          Tiarro.dev
        </p>
        <button
          type="button"
          aria-label={themeAction}
          title={themeAction}
          onClick={toggleTheme}
          className={`flex size-11 shrink-0 items-center justify-center rounded-xl border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${controlColors}`}
        >
          <ThemeIcon aria-hidden="true" className="text-lg" />
        </button>
      </div>
    </header>
  );
};

export default Header;
