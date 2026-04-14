function Navbar({ darkMode, toggleTheme }) {
  return (
    <nav className="navbar">
      <div>
        <h1>Planora</h1>
        <p className="tagline">Smart weather-based travel planner</p>
      </div>
      <button className="theme-btn" onClick={toggleTheme}>
        {darkMode ? "☀️" : "🌙"}
      </button>
    </nav>
  );
}

export default Navbar;