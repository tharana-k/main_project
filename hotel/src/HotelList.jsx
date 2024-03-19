import React from 'react';
import { Link } from 'react-router-dom';

function HotelList({ hotels }) {
  return (
    <div>
      {hotels.map(hotel => (
        <div key={hotel.id}>
          <h2>{hotel.name}</h2>
          <p>Location: {hotel.location}</p>
          <p>Price: {hotel.price}</p>
          <p>Amenities: {hotel.amenities.join(', ')}</p>
          <Link to={`/booking/${hotel.id}`}>Book Now</Link>
        </div>
      ))}
    </div>
  );
}

export default HotelList;