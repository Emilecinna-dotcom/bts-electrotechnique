import { createContext, useState, useEffect, useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cours from "./pages/Cours";
import Quiz from "./pages/Quiz";
import Dashboard from "./pages/Dashboard";

export const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("bts_theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("bts_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <BrowserRouter>
        <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cours" element={<Cours />} />
            <Route path="/cours/:matiereId" element={<Cours />} />
            <Route path="/cours/:matiereId/:chapitreId" element={<Cours />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeContext.Provider>
  );
}
