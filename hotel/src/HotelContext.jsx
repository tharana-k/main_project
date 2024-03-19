import React, { createContext, useState } from 'react';
import { hotelsData } from './Data';

export const HotelContext = createContext();

const HotelContextProvider = ({ children }) => {
  const [hotels] = useState(hotelsData);

  return (
    <HotelContext.Provider value={{ hotels }}>
      {children}
    </HotelContext.Provider>
  );
};

export default HotelContextProvider;