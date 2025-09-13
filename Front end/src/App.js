import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import Home from './components/Home';
import Banner from './components/Banner';
import ThankYou from './components/ThankYou';

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
         <Route path="/products" element={<Home/>} />
         <Route path="/"  element={<Banner />} />
         <Route path="/final"  element={<ThankYou/>} />
    </Routes>
  </BrowserRouter>
  );
}

export default App