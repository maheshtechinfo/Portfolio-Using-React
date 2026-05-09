import { useContext } from "react";

import ThemeContext from "../context/theme-context";

function ThemeToggle() {

  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-outline-info"
    >

      {darkMode ? (
        <>
          <i className="bi bi-sun-fill me-2"></i>
          Light
        </>
      ) : (
        <>
          <i className="bi bi-moon-fill me-2"></i>
          Dark
        </>
      )}

    </button>
  );
}

export default ThemeToggle;