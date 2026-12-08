import { BrowserRouter } from 'react-router-dom';
import SitePreloader from './components/common/SitePreloader';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  return (
    <BrowserRouter>
      <SitePreloader />
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
