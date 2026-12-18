import { useState } from "react";
import { SunIcon, MoonIcon } from "./Icons.jsx";

// Switches between light and dark mode.
// The choice is saved in localStorage and applied as data-theme on the <html> tag.
function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(
    document.documentElement.getAttribute("data-theme") || "light"
  );

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch (error) {
      // saving is optional, so ignore errors
    }
    setTheme(nextTheme);
  }

  return (
    <button
      className={"theme-toggle " + className}
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
    >
      {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
    </button>
  );
}

export default ThemeToggle;
