import { Navigate, Route, Routes } from 'react-router-dom';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductEditPage from './pages/ProductEditPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/list" replace />} />
      <Route path="/list" element={<ProductListPage />} />
      <Route path="/detail/:id" element={<ProductDetailPage />} />
      <Route path="/edit/:id" element={<ProductEditPage />} />
      <Route path="/edit/new" element={<ProductEditPage />} />
    </Routes>
  );
}
