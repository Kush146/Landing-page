"use client";

/**
 * ThemeToggle Component
 * Fixed button for toggling dark/light mode
 * Uses client-side JavaScript to toggle the 'dark' class on <html>
 */
const ThemeToggle = () => {
  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      className="fixed bottom-6 right-6 w-12 h-12 bg-white dark:bg-zinc-800 text-slate-900 dark:text-white rounded-full shadow-2xl flex items-center justify-center border border-slate-200 dark:border-zinc-700 z-50 hover:scale-110 transition-transform"
      onClick={toggleDarkMode}
      aria-label="Toggle dark mode"
    >
      <span className="material-icons-outlined text-xl dark:hidden">
        dark_mode
      </span>
      <span className="material-icons-outlined text-xl hidden dark:block">
        light_mode
      </span>
    </button>
  );
};

export default ThemeToggle;
