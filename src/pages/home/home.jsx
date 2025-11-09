import React, { useState, useEffect } from 'react';
import heroBanner from '../../assets/png/banner.png';
import { SearchBar } from './components/search.jsx';
import { VehicleCard } from './components/car-card.jsx';
import { cars } from '../../data/product.js';

export const Home = () => {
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
    <main className="page-wrapper mx-auto flex flex-col items-center px-4">
      <div className="hero-section relative w-full max-w-[1440px] h-[300px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-lg mt-5">
        <img
          className="banner-image w-full h-full object-cover"
          src={heroBanner}
          alt="vehicle banner"
        />

        <div className="hero-content absolute top-1/5 left-1/2 transform -translate-x-1/2 text-center px-4">
          <h1 className="hero-title font-semibold text-xl sm:text-2xl lg:text-4xl text-white drop-shadow-lg">
            Ixcham Avtomobillar
          </h1>
          <p className="hero-description font-normal text-sm sm:text-base text-white mt-2 max-w-[500px] mx-auto drop-shadow-md">
            O'zingiz uchun qulay bo'lgan joyda va vaqtda avtomobil ijaraga oling
          </p>
        </div>

        <div className="search-wrapper absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[90%] max-w-[600px]">
          <SearchBar />
        </div>
      </div>

      <section
        className={`intro-section w-full max-w-[700px] mt-20 text-center pb-4 transition-colors duration-300`}
      >
        <h2
          className={`section-heading font-semibold text-2xl sm:text-3xl ${isDark ? 'text-white' : 'text-black'}`}
        >
          Orzuingizdagi avtomobilni tanlang
        </h2>
        <p
          className={`section-text text-sm sm:text-base mt-4 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
        >
          Biz mijozlarimizga eng ajoyib haydash tajribasini taqdim etamiz.
          Shuning uchun bizning parkimizda faqat jahon darajasidagi avtomobillar
          mavjud.
        </p>

        <div className="filter-tabs flex flex-wrap justify-center gap-3 mt-8">
          <button className="tab-button active-tab w-[106px] h-[45px] bg-[#1f7a55] border border-gray-300 text-white hover:text-black font-medium rounded-full hover:bg-white transition-all duration-300 cursor-pointer">
            Ixcham
          </button>

          <button className="tab-button w-[140px] h-[45px] border border-gray-300 text-red-400 hover:text-white font-medium rounded-full hover:bg-[#1f7a55] transition-all duration-300 cursor-pointer">
            Sport avtolar
          </button>

          <button className="tab-button w-[150px] h-[45px] border border-gray-300 text-red-400 hover:text-white font-medium rounded-full hover:bg-[#1f7a55] transition-all duration-300 cursor-pointer">
            Mikroavtobuslar
          </button>
        </div>
      </section>

      <div className="vehicles-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full max-w-[1200px] px-4">
        {cars.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            carName={vehicle.title}
            carType={vehicle.type}
            img={vehicle.img}
          />
        ))}
      </div>

      <button className="view-all-btn w-[180px] h-[58px] bg-[#1f7a55] rounded-full font-medium text-base text-white flex items-center justify-center mt-10 hover:bg-[#195f44] transition-all duration-300 mb-[50px] shadow-md">
        Barchasini ko'rish
      </button>
    </main>
  );
};
