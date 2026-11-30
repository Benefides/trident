import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import VendorPartners from './pages/VendorPartners.jsx';
import BecomeCustomer from './pages/BecomeCustomer.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        {/* Old address, kept so existing links still work. */}
        <Route path="categories" element={<Navigate to="/products" replace />} />
        <Route path="vendor-partners" element={<VendorPartners />} />
        <Route path="become-a-customer" element={<BecomeCustomer />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
