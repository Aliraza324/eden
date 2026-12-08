import { Route, Routes } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Home from '../pages/Home';

const AppRoutes = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Home />} />
          <Route path="/skincare" element={<Home />} />
          <Route path="/wellness" element={<Home />} />
          <Route path="/organic-food" element={<Home />} />
          <Route path="/about" element={<Home />} />
          <Route path="/contact" element={<Home />} />
          <Route path="/collections" element={<Home />} />
          <Route path="/privacy-policy" element={<Home />} />
          <Route path="/terms" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default AppRoutes;
