import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import './EditProductPage.css';

export default function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [updating, setUpdating] = useState(false);

  // Fetch product data on component mount
  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        const product = response.data;
        setTitle(product.title);
        setPrice(product.price.toString());
        setDescription(product.description);
        setCategory(product.category);
        setImage(product.image);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load product. Please try again.');
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setUpdating(true);

    axios
      .put(`https://fakestoreapi.com/products/${id}`, {
        title,
        price: parseFloat(price),
        description,
        image,
        category,
      })
      .then((response) => {
        setSuccess(true);
        setUpdating(false);
        setTimeout(() => navigate(`/products/${id}`), 1500);
      })
      .catch((err) => {
        setError('Failed to update product. Please try again.');
        setUpdating(false);
      });
  };

  const handleCancel = () => {
    navigate(`/products/${id}`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading product...</p>
      </div>
    );
  }

  if (error && !success) {
    return (
      <div className="error-container">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="edit-product-page">
      <Container className="edit-container">
        <Row className="justify-content-center">
          <Col lg={8}>
            {success && (
              <div className="success-message">
                ✓ Product updated successfully! Redirecting...
              </div>
            )}

            <div className="form-container">
              <div className="form-header">
                <h1>✏️ Edit Product</h1>
                <p>Update the product details below</p>
              </div>

              <form className="edit-product-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Product Title *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter product title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-input"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="">Select a category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Books">Books</option>
                    <option value="Home & Garden">Home & Garden</option>
                    <option value="Sports">Sports</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Price *</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="0.00"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    className="form-input"
                    placeholder="Enter product description"
                    rows="4"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">Image URL *</label>
                  <input
                    type="url"
                    className="form-input"
                    placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    required
                  />
                  {image && (
                    <div className="image-preview">
                      <img src={image} alt="Preview" className="preview-image" onError={(e) => e.target.style.display = 'none'} />
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn-submit"
                    disabled={updating}
                  >
                    {updating ? '⏳ Updating...' : '✓ Update Product'}
                  </button>
                  <button
                    type="button"
                    className="btn-cancel"
                    onClick={handleCancel}
                    disabled={updating}
                  >
                    Cancel
                  </button>
                </div>
              </form>

              <p className="form-note">
                <span>💡</span>
                <strong>Note:</strong> All fields marked with * are required. The product will be
                updated on the fake API for demonstration purposes.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
