import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import HomePage from './components/HomePage';
import ProductListingPage from './components/ProductListingPage';
import AddProductPage from './components/AddProductPage';
import ProductDetailsPage from './components/ProductDetailsPage';
import EditProductPage from './components/EditProductPage';

const App = () => {
  return (
    <Router>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductListingPage />} />
        <Route path="/add-product" element={<AddProductPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/products/:id/edit" element={<EditProductPage />} />
      </Routes>
    </Router>
  );
};

export default App;
