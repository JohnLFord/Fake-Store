import React, { useEffect, useState } from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import axios from 'axios';
import { LinkContainer } from 'react-router-bootstrap';
import './ProductListingPage.css';

const ProductListingPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("There was an error fetching the products!", error);
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Container className="error-container">
        <h3>⚠️ Error Loading Products</h3>
        <p>{error.message}</p>
      </Container>
    );
  }

  return (
    <div className="product-listing-page">
      <Container>
        <div className="page-header">
          <h1>🛍️ Our Products</h1>
          <p>Browse our amazing collection of products</p>
        </div>
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-col">
              <Card className="product-card">
                <div className="product-image-wrapper">
                  <Card.Img variant="top" src={product.image} className="product-image" />
                  <div className="price-badge">${product.price}</div>
                </div>
                <Card.Body className="product-body">
                  <Card.Title className="product-title">{product.title}</Card.Title>
                  <div className="product-rating">
                    <span className="stars">⭐⭐⭐⭐⭐</span>
                    <span className="rating-text">(4.5)</span>
                  </div>
                  <Card.Text className="product-category">
                    Category: {product.category}
                  </Card.Text>
                  <LinkContainer to={`/products/${product.id}`}>
                    <Button className="btn-view-details">
                      View Details →
                    </Button>
                  </LinkContainer>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default ProductListingPage;
