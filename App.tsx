import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Bai1_Weather from './Pages/Bai1_Weather';
import Bai2_Students from './Pages/Bai2_Students';
import Bai3_News from './Pages/Bai3_News';

const App: React.FC = () => {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Bai1_Weather />} />
        <Route path="/students" element={<Bai2_Students />} />
        <Route path="/news" element={<Bai3_News />} />
      </Routes>
    </>
  );
};

export default App;
