import React from 'react';
import { SearchIcon } from '../../../assets/icons/search-icon';

export const SearchBar = () => {
  return (
    <div className="search-container relative w-full h-[60px]">
      <input
        className="search-input h-full w-full rounded-full pl-5 pr-16 shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#1f7a55] bg-white text-gray-800 placeholder-gray-500"
        type="text"
        placeholder="Orzuingizdagi avtomobilni qidiring..."
      />
      <button className="search-btn absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#1f7a55] rounded-full p-3 hover:bg-[#195f44] transition-all duration-300 shadow-md">
        <SearchIcon />
      </button>
    </div>
  );
};
