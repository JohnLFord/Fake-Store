import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ProductDetailsPage.css';

const ProductDetailsPage = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(response => {
        setProduct(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("There was an error fetching the product details!", error);
        setError(error);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      axios.delete(`https://fakestoreapi.com/products/${id}`)
        .then(response => {
          console.log("Product deleted successfully!", response);
          navigate('/products');
        })
        .catch(error => {
          console.error("There was an error deleting the product!", error);
        });
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Container className="error-container">
        <h3>⚠️ Error Loading Product</h3>
        <p>{error.message}</p>
        <Button className="btn-back" onClick={() => navigate('/products')}>
          ← Back to Products
        </Button>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="error-container">
        <h3>Product Not Found</h3>
        <Button className="btn-back" onClick={() => navigate('/products')}>
          ← Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <div className="product-details-page">
      <Container>
        <Button className="btn-back" onClick={() => navigate('/products')}>
          ← Back to Products
        </Button>
        <Row className="product-details">
          <Col lg={5} className="product-image-section">
            <div className="product-image-container">
              <img src={product.image} alt={product.title} className="detail-image" />
            </div>
          </Col>
          <Col lg={7} className="product-info-section">
            <div className="product-info">
              <span className="category-badge">{product.category}</span>
              <h1 className="product-title">{product.title}</h1>
              
              <div className="rating-section">
                <span className="stars">⭐⭐⭐⭐⭐</span>
                <span className="rating-count">(247 reviews)</span>
              </div>

              <div className="price-section">
                <span className="price">${product.price}</span>
                <span className="original-price">${(product.price * 1.2).toFixed(2)}</span>
                <span className="discount-badge">-17% OFF</span>
              </div>

              <div className="description-section">
                <h3>Description</h3>
                <p>{product.description}</p>
              </div>

              <div className="stock-section">
                <span className="stock-status">✓ In Stock</span>
                <span className="stock-count">20+ Items Available</span>
              </div>

              <div className="actions">
                <Button className="btn-add-cart" size="lg">
                  🛒 Add to Cart
                </Button>
                <Button className="btn-buy-now" size="lg">
                  💳 Buy Now
                </Button>
                <Button className="btn-edit" size="lg" onClick={() => navigate(`/products/${id}/edit`)}>
                  ✏️ Edit Product
                </Button>
                <Button className="btn-delete" size="lg" onClick={handleDelete}>
                  🗑️ Delete Product
                </Button>
              </div>

              <div className="shipping-info">
                <div className="info-item">
                  <span className="info-icon">🚚</span>
                  <div>
                    <strong>Free Shipping</strong>
                    <p>On orders over $50</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">↩️</span>
                  <div>
                    <strong>30-Day Returns</strong>
                    <p>No questions asked</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">🔒</span>
                  <div>
                    <strong>Secure Payment</strong>
                    <p>100% Protected</p>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ProductDetailsPage;
