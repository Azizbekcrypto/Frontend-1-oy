import React, { useEffect, useState } from 'react';
import { TopNavbar } from './header/header';
import { Outlet } from 'react-router-dom';

export const MainLayout = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark-theme'));
    };

    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`app-wrapper min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-900' : 'bg-white'}`}
    >
      <TopNavbar />
      <main className="content-area">
        <Outlet />
      </main>
    </div>
  );
};
