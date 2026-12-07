import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Destinations from './pages/Destinations.jsx';
import DestinationDetail from './pages/DestinationDetail.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="destinos" element={<Destinations />} />
        <Route path="destinos/:id" element={<DestinationDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
