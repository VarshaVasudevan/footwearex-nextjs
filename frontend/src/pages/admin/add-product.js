import { useState, useRef, useEffect } from 'react';
import { Form, Button, Row, Col, Spinner, Card, Alert } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/Admin/AdminLayout';
import api from '../../utils/api';
import toast from 'react-hot-toast';

export default function AddProduct() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  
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
    }
  }, [user]);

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
    setLoading(true);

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
      } else {
        toast.error('Please select an image');
        setLoading(false);
        return;
      }

      const response = await api.post('/admin/products', formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        toast.success('Product added successfully!');
        router.push('/admin/products');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <Card>
        <Card.Header as="h4" className="bg-danger text-white">Add New Product</Card.Header>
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
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Product Image *</Form.Label>
              
              {/* Paste/Drop Zone */}
              <div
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
                <div className="mt-3 text-center">
                  <Alert variant="success">
                    <strong>Image ready!</strong> Click Update to save.
                  </Alert>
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

            <Button variant="danger" type="submit" disabled={loading} size="lg">
              {loading ? <Spinner animation="border" size="sm" /> : 'Add Product'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </AdminLayout>
  );
}
