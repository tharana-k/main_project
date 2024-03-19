import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { HotelContext } from './HotelContext';

function BookingPage() {
  const { hotelId } = useParams();
  const { hotels } = useContext(HotelContext);
  const hotel = hotels.find(h => h.id === parseInt(hotelId));

  return (
    <div>
      <h1>Booking Page</h1>
      <h2>{hotel.name}</h2>
      <p>Location: {hotel.location}</p>
      <p>Price: {hotel.price}</p>
      <p>Amenities: {hotel.amenities.join(', ')}</p>
      {/* Implement calendar and room options */}
    </div>
  );
}

export default BookingPage;