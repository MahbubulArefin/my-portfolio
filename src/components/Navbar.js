import React, { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
      aria-label="Toggle color theme"
    >
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>
  );
};

const Navbar = () => {
  useEffect(() => {
    const navbar = document.querySelector(".navbar");
    if (navbar) {
      document.documentElement.style.scrollPaddingTop = `${navbar.offsetHeight}px`;
    }
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#hero" className="logo">
          Mahbubul Arefin
        </a>
        <ul className="nav-links">
          <li>
            <a href="#hero">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;