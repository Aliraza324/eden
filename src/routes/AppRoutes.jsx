import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Home />} />
      <Route path="/skincare" element={<Home />} />
      <Route path="/wellness" element={<Home />} />
      <Route path="/organic-food" element={<Home />} />
      <Route path="/about" element={<Home />} />
      <Route path="/contact" element={<Home />} />
      <Route path="/collections" element={<Home />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;
