import { useEffect, useState } from "react";

import ThemeContext from "./theme-context";

function ThemeProvider({ children }) {

    const [darkMode, setDarkMode] = useState(() => {

        const savedTheme = localStorage.getItem("theme");

        return savedTheme ? JSON.parse(savedTheme) : true;
    });

    useEffect(() => {

        localStorage.setItem("theme", JSON.stringify(darkMode));

        if (darkMode) {
            document.body.classList.add("dark-mode");
            document.body.classList.remove("light-mode");
        } else {
            document.body.classList.add("light-mode");
            document.body.classList.remove("dark-mode");
        }

    }, [darkMode]);

    const toggleTheme = () => {
        setDarkMode(!darkMode);
    };

    return (
        <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;