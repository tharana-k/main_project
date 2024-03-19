import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { HotelContext } from './HotelContext';

import FilterOptions from './FilterOptions';
import HotelList from './HotelList';


function HomePage() {
  const { hotels } = useContext(HotelContext);
  const [filteredHotels, setFilteredHotels] = useState(hotels);

  const filterHotels = (criteria) => {
    const filtered = hotels.filter(hotel => {
      if (criteria.location && hotel.location !== criteria.location) return false;
      
      if (criteria.priceRange && (hotel.price < criteria.priceRange.min || hotel.price > criteria.priceRange.max)) return false;
      if (criteria.amenities && criteria.amenities.length > 0) {
        const matchedAmenities = criteria.amenities.every(amenity => hotel.amenities.includes(amenity));
        if (!matchedAmenities) return false;
      }
      return true;
    });
    setFilteredHotels(filtered);
  };

  return (
    <div>
      <h1>Hotel Booking Application</h1>
      <FilterOptions filterHotels={filterHotels} />
      <HotelList hotels={filteredHotels} />
    </div>
  );
}

export default HomePage;