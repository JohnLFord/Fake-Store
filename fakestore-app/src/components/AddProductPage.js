import React, { useState } from 'react';
import { Container, Form, Button, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddProductPage.css';

const AddProductPage = () => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    axios.post('https://fakestoreapi.com/products', { 
      title, 
      price: parseFloat(price), 
      description, 
      image,
      category 
    })
      .then(response => {
        console.log("Product added successfully!", response);
        setSuccess(true);
        setTimeout(() => {
          navigate('/products');
        }, 1500);
      })
      .catch(error => {
        console.error("There was an error adding the product!", error);
        setLoading(false);
      });
  };

  return (
    <div className="add-product-page">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="form-container">
              <div className="form-header">
                <h1>➕ Add New Product</h1>
                <p>Fill in the details below to add a new product to our store</p>
              </div>

              {success && (
                <div className="success-message">
                  ✓ Product added successfully! Redirecting...
                </div>
              )}

              <Form onSubmit={handleSubmit} className="add-product-form">
                <Form.Group className="mb-4">
                  <Form.Label>Product Title *</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Enter product title" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="form-input"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Category</Form.Label>
                  <Form.Select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="form-input"
                  >
                    <option value="">Select a category</option>
                    <option value="electronics">Electronics</option>
                    <option value="clothing">Clothing</option>
                    <option value="books">Books</option>
                    <option value="home">Home & Garden</option>
                    <option value="sports">Sports</option>
                    <option value="other">Other</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Price *</Form.Label>
                  <Form.Control 
                    type="number" 
                    placeholder="Enter price" 
                    value={price} 
                    onChange={(e) => setPrice(e.target.value)}
                    step="0.01"
                    min="0"
                    required
                    className="form-input"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Description *</Form.Label>
                  <Form.Control 
                    as="textarea"
                    rows={4}
                    placeholder="Enter product description" 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    className="form-input"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Image URL *</Form.Label>
                  <Form.Control 
                    type="url"
                    placeholder="Enter image URL (e.g., https://example.com/image.jpg)" 
                    value={image} 
                    onChange={(e) => setImage(e.target.value)}
                    required
                    className="form-input"
                  />
                  {image && (
                    <div className="image-preview">
                      <img src={image} alt="Preview" className="preview-image" onError={(e) => e.target.style.display = 'none'} />
                    </div>
                  )}
                </Form.Group>

                <div className="form-actions">
                  <Button 
                    className="btn-submit" 
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? '⏳ Adding Product...' : '✓ Add Product'}
                  </Button>
                  <Button 
                    className="btn-cancel" 
                    onClick={() => navigate('/products')}
                  >
                    Cancel
                  </Button>
                </div>
              </Form>

              <div className="form-note">
                <p>💡 <strong>Note:</strong> All fields marked with * are required. The product will be added to the fake API for demonstration purposes.</p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AddProductPage;
