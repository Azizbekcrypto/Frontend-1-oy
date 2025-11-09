import { useState } from 'react';
import logoImg from '../../assets/svg/logo.svg';
import { MenuIcon } from '../../assets/icons/menu-icon';
import themeIcon from '../../assets/svg/moon.svg';
import userIcon from '../../assets/svg/login.svg';

export const TopNavbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark-theme');
  };

  return (
    <div
      className={`site-header wrapper mx-auto flex items-center justify-between h-20 px-4 mt-5 w-full max-w-[1440px] transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}
    >
      <div className="brand-logo">
        <img src={logoImg} alt="Brand Logo" className="h-10 w-auto" />
      </div>

      <div className="navigation-menu hidden lg:flex items-center gap-8">
        <a
          className={`nav-link cursor-pointer transition-colors duration-200 ${isDarkMode ? 'text-gray-300 hover:text-[#1e7a52]' : 'text-gray-700 hover:text-[#1e7a52]'}`}
        >
          Kataloglar
        </a>
        <a
          className={`nav-link cursor-pointer transition-colors duration-200 ${isDarkMode ? 'text-gray-300 hover:text-[#1e7a52]' : 'text-gray-700 hover:text-[#1e7a52]'}`}
        >
          Biz Haqimizda
        </a>
        <a
          className={`nav-link cursor-pointer transition-colors duration-200 ${isDarkMode ? 'text-gray-300 hover:text-[#1e7a52]' : 'text-gray-700 hover:text-[#1e7a52]'}`}
        >
          Yordam Markazi
        </a>
      </div>

      <div className="header-actions hidden lg:flex items-center gap-6">
        <span
          className={`contact-number font-medium whitespace-nowrap ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}
        >
          +99 888 5 666 999
        </span>

        <div className="action-buttons flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className={`theme-toggle w-12 h-12 flex items-center justify-center rounded-full cursor-pointer transition-all duration-200 ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
          >
            <img src={themeIcon} alt="Theme toggle" className="w-5 h-5" />
          </button>

          <button className="login-btn flex items-center gap-2 px-5 h-12 bg-[#1e7a52] rounded-full text-white font-medium hover:bg-[#196641] transition-all duration-200 shadow-sm">
            <span className="btn-text">Kirish</span>
            <img src={userIcon} alt="User icon" className="w-5 h-5" />
          </button>
        </div>
      </div>

      <button className="mobile-menu-toggle lg:hidden cursor-pointer p-2">
        <MenuIcon />
      </button>
    </div>
  );
};
