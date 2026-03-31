import { useState, useEffect, useRef } from 'react';
import { Form, Button, Row, Col, Spinner, Card, Alert } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useAuth } from '../../../context/AuthContext';
import AdminLayout from '../../../components/Admin/AdminLayout';
import api from '../../../utils/api';
import toast from 'react-hot-toast';

export default function EditProduct() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const pasteAreaRef = useRef(null);
  
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: 'sneakers',
    gender: 'men',
    price: '',
    originalPrice: '',
    description: '',
    sizes: '',
    colors: '',
    stockQuantity: '50',
    featured: false
  });

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/');
      return;
    }
    if (id) {
      fetchProduct();
    }
  }, [id, user]);

  // Handle paste event
  useEffect(() => {
    const handlePaste = (e) => {
      const items = e.clipboardData.items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            handleImageFile(file);
            toast.success('Image pasted successfully!');
          }
          break;
        }
      }
    };

    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, []);

  // Handle drag and drop
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        handleImageFile(file);
        toast.success('Image dropped successfully!');
      } else {
        toast.error('Please drop an image file');
      }
    }
  };

  const handleImageFile = (file) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      if (response.data.success) {
        const product = response.data.product;
        setFormData({
          name: product.name || '',
          brand: product.brand || '',
          category: product.category || 'sneakers',
          gender: product.gender || 'men',
          price: product.price || '',
          originalPrice: product.originalPrice || '',
          description: product.description || '',
          sizes: product.sizes ? product.sizes.join(',') : '',
          colors: product.colors ? product.colors.join(',') : '',
          stockQuantity: product.stockQuantity || '50',
          featured: product.featured || false
        });
        if (product.image) {
          setImagePreview(product.image);
        }
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to fetch product');
      router.push('/admin/products');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckbox = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.checked });
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('brand', formData.brand);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('gender', formData.gender);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('originalPrice', formData.originalPrice);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('sizes', formData.sizes);
      formDataToSend.append('colors', formData.colors);
      formDataToSend.append('stockQuantity', formData.stockQuantity);
      formDataToSend.append('featured', formData.featured);
      
      if (imageFile) {
        formDataToSend.append('image', imageFile);
      }

      const response = await api.put(`/admin/products/${id}`, formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        toast.success('Product updated successfully!');
        router.push('/admin/products');
      }
    } catch (error) {
      console.error('Update error:', error);
      toast.error(error.response?.data?.message || 'Failed to update product');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-5">
          <Spinner animation="border" variant="danger" />
          <p className="mt-3">Loading product details...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Card>
        <Card.Header as="h4" className="bg-warning text-dark">
          ✏️ Edit Product
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Product Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Brand *</Form.Label>
                  <Form.Control
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Category *</Form.Label>
                  <Form.Select name="category" value={formData.category} onChange={handleChange} required>
                    <option value="sneakers">👟 Sneakers</option>
                    <option value="running">🏃 Running</option>
                    <option value="formal">👞 Formal</option>
                    <option value="casual">👟 Casual</option>
                    <option value="boots">👢 Boots</option>
                    <option value="sandals">🩴 Sandals</option>
                    <option value="slippers">🩰 Slippers</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Gender *</Form.Label>
                  <Form.Select name="gender" value={formData.gender} onChange={handleChange} required>
                    <option value="men">👨 Men</option>
                    <option value="women">👩 Women</option>
                    <option value="kids">👧 Kids</option>
                    <option value="unisex">👥 Unisex</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Stock Quantity</Form.Label>
                  <Form.Control
                    type="number"
                    name="stockQuantity"
                    value={formData.stockQuantity}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Selling Price (₹) *</Form.Label>
                  <Form.Control
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Original Price (₹)</Form.Label>
                  <Form.Control
                    type="number"
                    name="originalPrice"
                    value={formData.originalPrice}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Sizes (comma separated)</Form.Label>
                  <Form.Control
                    type="text"
                    name="sizes"
                    placeholder="6,7,8,9,10,11"
                    value={formData.sizes}
                    onChange={handleChange}
                  />
                  <Form.Text className="text-muted">Example: 6,7,8,9,10</Form.Text>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Colors (comma separated)</Form.Label>
                  <Form.Control
                    type="text"
                    name="colors"
                    placeholder="Black,White,Blue"
                    value={formData.colors}
                    onChange={handleChange}
                  />
                  <Form.Text className="text-muted">Example: Black,White,Red</Form.Text>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Product Image</Form.Label>
              
              {/* Paste/Drop Zone */}
              <div
                ref={pasteAreaRef}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                style={{
                  border: `2px dashed ${isDragging ? '#dc3545' : '#ccc'}`,
                  borderRadius: '8px',
                  padding: '20px',
                  textAlign: 'center',
                  backgroundColor: isDragging ? '#f8d7da' : '#f8f9fa',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  marginBottom: '15px'
                }}
                onClick={() => fileInputRef.current.click()}
              >
                <div>
                  <i className="bi bi-image" style={{ fontSize: '40px', color: '#dc3545' }}></i>
                  <p className="mt-2 mb-0">
                    <strong>Click to browse</strong> or <strong>drag & drop</strong> an image
                  </p>
                  <p className="text-muted small mb-0">
                    Or press <kbd>Ctrl+V</kbd> to paste an image from clipboard
                  </p>
                  <p className="text-muted small">
                    Supports: JPG, PNG, GIF, WebP (Max 5MB)
                  </p>
                </div>
              </div>
              
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              
              {/* Image Preview */}
              {imagePreview && (
                <div className="mt-3">
                  <Alert variant="info" className="d-flex justify-content-between align-items-center">
                    <div>
                      <strong>Current Image:</strong>
                    </div>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={() => {
                        setImagePreview(null);
                        setImageFile(null);
                      }}
                    >
                      Remove Image
                    </Button>
                  </Alert>
                  <div className="text-center">
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      style={{ 
                        maxWidth: '300px', 
                        maxHeight: '300px', 
                        objectFit: 'contain',
                        borderRadius: '8px',
                        border: '1px solid #ddd',
                        padding: '10px'
                      }} 
                    />
                    {imageFile && (
                      <p className="text-success mt-2">
                        ✓ New image ready to upload
                      </p>
                    )}
                  </div>
                </div>
              )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="featured"
                label="⭐ Feature this product (appears on homepage)"
                checked={formData.featured}
                onChange={handleCheckbox}
              />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="warning" type="submit" disabled={submitting} size="lg">
                {submitting ? <Spinner animation="border" size="sm" /> : '✏️ Update Product'}
              </Button>
              <Button variant="secondary" onClick={() => router.push('/admin/products')} size="lg">
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </AdminLayout>
  );
}
