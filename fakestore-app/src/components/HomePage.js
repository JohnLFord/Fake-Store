import React from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="hero-content">
              <h1 className="hero-title">Welcome to FakeStore</h1>
              <p className="hero-subtitle">
                Discover a world of amazing products. Browse our collection, add items to your cart, and experience seamless shopping.
              </p>
              <LinkContainer to="/products">
                <Button size="lg" className="btn-hero">
                  🛒 Shop Now
                </Button>
              </LinkContainer>
            </Col>
            <Col lg={6} className="hero-image">
              <div className="hero-illustration">
                <div className="shopping-bag-icon">🛍️</div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="features-section">
        <Container>
          <h2 className="features-title">Why Choose Us?</h2>
          <Row className="features-grid">
            <Col md={4} className="feature-item">
              <div className="feature-icon">📦</div>
              <h5>Wide Selection</h5>
              <p>Browse thousands of products across various categories</p>
            </Col>
            <Col md={4} className="feature-item">
              <div className="feature-icon">💰</div>
              <h5>Great Prices</h5>
              <p>Competitive pricing and regular deals on popular items</p>
            </Col>
            <Col md={4} className="feature-item">
              <div className="feature-icon">⚡</div>
              <h5>Fast & Easy</h5>
              <p>Simple checkout process with a smooth user experience</p>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default HomePage;
