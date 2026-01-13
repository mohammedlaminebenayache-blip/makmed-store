import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // قراءة الإعداد المحفوظ
  const savedTheme = localStorage.getItem('makmed_theme') || 'light';
  const [theme, setTheme] = useState(savedTheme);
  const [darkMode, setDarkMode] = useState(savedTheme === 'dark');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    setDarkMode(newTheme === 'dark');
    localStorage.setItem('makmed_theme', newTheme);
  };

  // تغيير كلاس الـ body للتحكم في الألوان عبر CSS
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};