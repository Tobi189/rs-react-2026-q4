import { memo, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export const ThemeToggle = memo(function ThemeToggle() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('ThemeToggle must be used within ThemeProvider');
  }

  const { theme, toggleTheme } = context;

  return (
    <button type="button" onClick={toggleTheme}>
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  );
});
