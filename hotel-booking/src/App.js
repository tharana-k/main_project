import React from 'react';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import BookingConfirmation from './BookingConfirmation';
import HotelContextProvider from './HotelContext';
import './App.css';
import BookingPage from './Bookingpage';
import HomePage from './HomePage';






function App() {
  return (
    <HotelContextProvider>
     
        <div className="App">
        <BrowserRouter>
        <Routes>
            <Route exact path="/" element={<HomePage/>} />
            <Route path="/booking/:hotelId" element={<BookingPage/>} />
            <Route path="/confirmation" element={<BookingConfirmation/>} />
            </Routes>
            </BrowserRouter>
        </div>


    </HotelContextProvider>
  );
}

export default App;