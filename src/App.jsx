import React, { useEffect } from 'react';
import AOS from 'aos';
import VendorList from './Pages/VendorList';
import VendorDetails from './Pages/VendorDetails';
import BookingForm from './Pages/BookingForm';

import { HashRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true
    });
  }, []);

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<VendorList />} />
        <Route path="/vendors/:serviceId" element={<VendorList />} />
        <Route path="/vendorDetails/:vendorId" element={<VendorDetails />} />
        <Route path="/BookingForm/:vendorId" element={<BookingForm />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
