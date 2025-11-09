import React from 'react';
import { PersonIcon } from '../../../assets/icons/person-icon';
import { CarIcon } from '../../../assets/icons/car-icon';
import { GasolineIcon } from '../../../assets/icons/gasoline-icon';
import { CardIcon } from '../../../assets/icons/card-icon';

export const VehicleCard = ({ carName, carType, img }) => {
  return (
    <article className="vehicle-item bg-gray-100 rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 pb-3 pt-4 w-full max-w-[380px] mx-auto transform hover:-translate-y-1">
      <div className="card-header px-5 pt-4">
        <h3 className="vehicle-title font-semibold text-lg text-gray-900">
          {carName}
        </h3>
        <p className="vehicle-category text-sm text-gray-600 mt-1">{carType}</p>
      </div>

      <div className="vehicle-preview w-full h-[200px] flex justify-center items-center mt-3 px-3">
        <img
          src={img}
          alt={carName}
          className="preview-img object-contain h-full"
        />
      </div>

      <div className="card-specs px-5 py-4 border-t border-gray-300 text-sm text-gray-700">
        <div className="specs-row flex justify-between items-center mb-2">
          <div className="spec-item flex items-center gap-2">
            <PersonIcon />
            <span className="spec-label">5 o'rindiq</span>
          </div>
          <div className="spec-item flex items-center gap-2">
            <CarIcon />
            <span className="spec-label">Avtomat</span>
          </div>
        </div>

        <div className="specs-row flex justify-between items-center">
          <div className="spec-item flex items-center gap-2">
            <CardIcon />
            <span className="spec-label">21+ yosh</span>
          </div>
          <div className="spec-item flex items-center gap-2">
            <GasolineIcon />
            <span className="spec-label">1L / 2.5km</span>
          </div>
        </div>
      </div>
    </article>
  );
};
