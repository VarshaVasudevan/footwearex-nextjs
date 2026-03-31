import { Container, Row, Col, Button, Form, Badge } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import Loader from '../../components/Loader';
import api from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { FaStar, FaShoppingCart } from 'react-icons/fa';

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      if (response.data.success) {
        setProduct(response.data.product);
        setSelectedSize(response.data.product.sizes?.[0] || '');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Product not found');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      router.push('/login');
      return;
    }

    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }

    try {
      const response = await api.post('/cart/add', {
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
        size: selectedSize,
        quantity
      });

      if (response.data.success) {
        toast.success('Item added to cart!');
      }
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  if (loading) return <Loader />;
  if (!product) return <Loader />;

  const discount = product.originalPrice && product.originalPrice > product.price ? 
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <Layout>
      <Container className="py-5">
        <Row>
          <Col md={6}>
            <img 
              src={product.image} 
              alt={product.title} 
              className="product-detail-image"
            />
          </Col>
          <Col md={6}>
            <h2 className="mb-3">{product.title}</h2>
            <p className="text-muted mb-2">{product.brand}</p>
            
            <div className="mb-3">
              <FaStar className="text-warning" /> {product.rating} 
              <span className="text-muted ms-2">({product.reviewsCount || 100} reviews)</span>
            </div>

            {/* Price Section - Fixed duplicate */}
            <div className="mb-4">
              <span className="current-price fs-2">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="original-price fs-5 ms-2">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  <Badge className="discount-badge ms-2">{discount}% OFF</Badge>
                </>
              )}
            </div>

            {/* Gender Badge */}
            {product.gender && (
              <div className="mb-3">
                <Badge bg="secondary" className="me-2">
                  {product.gender === 'men' ? '👨 Men\'s' : product.gender === 'women' ? '👩 Women\'s' : '👧 Kids\'')
                </Badge>
              </div>
            )}

            <p className="mb-4">{product.description}</p>

            <Form.Group className="mb-3">
              <Form.Label>Select Size</Form.Label>
              <div className="d-flex flex-wrap gap-2">
                {product.sizes?.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "danger" : "outline-secondary"}
                    onClick={() => setSelectedSize(size)}
                    className="size-btn"
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Quantity</Form.Label>
              <Form.Control
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                style={{ width: '100px' }}
              />
            </Form.Group>

            <Button variant="danger" size="lg" onClick={addToCart} className="w-100">
              <FaShoppingCart className="me-2" /> Add to Cart
            </Button>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}
