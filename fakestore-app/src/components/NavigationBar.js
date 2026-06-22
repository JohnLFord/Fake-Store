import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import './NavigationBar.css';

const NavigationBar = () => {
  return (
    <Navbar className="navbar-custom" sticky="top" expand="lg">
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand className="brand-custom">
            <span className="brand-icon">🛍️</span>
            FakeStore
          </Navbar.Brand>
        </LinkContainer>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <LinkContainer to="/products">
              <Nav.Link className="nav-link-custom">Products</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/add-product">
              <Nav.Link className="nav-link-custom">Add Product</Nav.Link>
            </LinkContainer>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;