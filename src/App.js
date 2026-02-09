import React from 'react';  
import {   BrowserRouter, Routes, Route,} from 'react-router-dom';

import HomePage from "./pages/Home/HomePage";
import NosotrosPage from "./pages/Nosotros/NosotrosPageInfo/NosotrosPage";
import ServiciosPage from "./pages/Servicios/ServiciosPage";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/servicios" element={<ServiciosPage />} />
      </Routes>
    </BrowserRouter>
  );
  }
