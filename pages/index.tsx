import React from 'react';
import { HERO_IMAGE_URL, PROPERTYLISTINGSAMPLE } from '@/constants'; // Import the data
import Pill from '@/components/common/Pill';
import Card from '@/components/common/Card'; // Import the Card

const FILTERS = [
  "Top Villa", "Self Checkin", "Luxury", "Beachfront", 
  "Mountain View", "Pet Friendly", "Free WiFi", "Discounted"
];

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      
      {/* Hero Section */}
      <div 
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE_URL})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Find your favorite place here!
          </h1>
          <p className="text-lg md:text-2xl font-light">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="py-6 px-4 md:px-10 bg-gray-50 border-b">
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {FILTERS.map((filter, index) => (
            <Pill key={index} label={filter} onClick={() => console.log(filter)} />
          ))}
        </div>
      </div>

      {/* Listing Section - The New Part */}
      <div className="py-10 px-4 md:px-10 bg-white">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Discover your next home
        </h2>
        
        {/* Grid Layout: 1 col on mobile, 2 on tablet, 3 on desktop, 4 on large screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {PROPERTYLISTINGSAMPLE.map((property, index) => (
            <Card 
              key={index}
              {...property} // Pass all properties (name, price, etc.) automatically
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export default Home;