import React from 'react';
import { PropertyProps } from '@/interfaces';

const Card: React.FC<PropertyProps> = ({ name, address, rating, price, image }) => {
  return (
    <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer bg-white">
      {/* Property Image */}
      <div className="relative h-48 w-full bg-gray-200">
        {/* We use a standard img tag here to avoid Next.js config complexity for external URLs */}
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover" 
        />
      </div>

      {/* Property Details */}
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-900 truncate w-3/4">
            {name}
          </h3>
          <div className="flex items-center gap-1">
            <span>⭐</span>
            <span className="text-sm font-medium">{rating}</span>
          </div>
        </div>

        <p className="text-gray-500 text-sm mt-1">
          {address.city}, {address.country}
        </p>

        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-xl font-bold text-gray-900">${price}</span>
          <span className="text-gray-500 text-sm">/ night</span>
        </div>
      </div>
    </div>
  );
}

export default Card;