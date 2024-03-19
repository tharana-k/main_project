import React, { useState } from 'react';

function FilterOptions({ filterHotels }) {
  const [location, setLocation] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: Infinity });
  const [amenities, setAmenities] = useState([]);

  const handleFilter = () => {
    filterHotels({ location, priceRange, amenities });
  };

  return (
    <div>
      <h2>Filter Options</h2>
      <div>
        <label>Location: </label>
        <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} />
      </div>
      <div>
        <label>Price Range: </label>
        <input type="number" value={priceRange.min} onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })} />
        <span> - </span>
        <input type="number" value={priceRange.max} onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })} />
      </div>
      <div>
        <label>Amenities: </label>
        <input type="checkbox" value="Wifi" onChange={(e) => setAmenities([...amenities, e.target.value])} /> Wifi
        <input type="checkbox" value="Parking" onChange={(e) => setAmenities([...amenities, e.target.value])} /> Parking
        <input type="checkbox" value="Pool" onChange={(e) => setAmenities([...amenities, e.target.value])} /> Pool
        <input type="checkbox" value="Gym" onChange={(e) => setAmenities([...amenities, e.target.value])} /> Gym
        <input type="checkbox" value="Spa" onChange={(e) => setAmenities([...amenities, e.target.value])} /> Spa
        <input type="checkbox" value="Restaurant" onChange={(e) => setAmenities([...amenities, e.target.value])} /> Restaurant
      </div>
      <button onClick={handleFilter}>Apply Filter</button>
    </div>
  );
}

export default FilterOptions;