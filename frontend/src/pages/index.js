import { Container, Row, Col, Button } from 'react-bootstrap';
import Link from 'next/link';
import Layout from '../components/Layout';
import { FaArrowRight, FaTruck, FaShieldAlt, FaUndo, FaStar } from 'react-icons/fa';
import SandalIcon from '../components/Icons/SandalIcon';

export default function Home() {
  const features = [
    { icon: <FaTruck size={30} />, title: 'Free Shipping', desc: 'On orders over ₹999' },
    { icon: <FaShieldAlt size={30} />, title: 'Secure Payment', desc: '100% secure transactions' },
    { icon: <FaUndo size={30} />, title: 'Easy Returns', desc: '30 days return policy' },
    { icon: <FaStar size={30} />, title: 'Premium Quality', desc: 'Best quality products' }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <div className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="hero-title text-white">
                Step Into <span style={{ color: '#dc3545' }}>Comfort</span>
                <br />
                Walk With <span style={{ color: '#dc3545' }}>Style</span>
              </h1>
              <p className="hero-subtitle text-white-50">
                Discover the perfect pair of footwear that combines luxury, comfort, and durability. 
                Shop the latest collection from top brands.
              </p>
              <div className="d-flex gap-3">
                <Button variant="danger" size="lg" as={Link} href="/products">
                  Shop Now <FaArrowRight className="ms-2" />
                </Button>
                <Button variant="outline-light" size="lg" as={Link} href="/products?featured=true">
                  View Collections
                </Button>
              </div>
            </Col>
            <Col lg={6} className="d-none d-lg-block">
              <div className="text-center">
                <div style={{
                  width: '200px',
                  height: '200px',
                  background: 'linear-gradient(135deg, #dc3545 0%, #ff4757 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  boxShadow: '0 20px 40px rgba(220,53,69,0.3)'
                }}>
                  <SandalIcon size={100} color="#ffffff" />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="py-5">
        <Row>
          {features.map((feature, index) => (
            <Col md={3} key={index} className="mb-4">
              <div className="text-center p-3">
                <div className="text-danger mb-3">{feature.icon}</div>
                <h5>{feature.title}</h5>
                <p className="text-muted">{feature.desc}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Categories Section */}
      <Container className="py-4">
        <h2 className="text-center mb-4">
          Shop by <span style={{ color: '#dc3545' }}>Category</span>
        </h2>
        <Row>
          {[
            { name: 'Sneakers', icon: '👟', color: '#FF6B6B' },
            { name: 'Running', icon: '🏃', color: '#4ECDC4' },
            { name: 'Formal', icon: '👞', color: '#45B7D1' },
            { name: 'Casual', icon: '👟', color: '#96CEB4' },
            { name: 'Boots', icon: '👢', color: '#FFEAA7' },
            { name: 'Sandals', icon: '👡', color: '#DDA0DD' }
          ].map((category, index) => (
            <Col md={2} key={index} className="mb-3">
              <Link href={`/products?category=${category.name.toLowerCase()}`} style={{ textDecoration: 'none' }}>
                <div className="category-card">
                  <div className="category-icon">{category.icon}</div>
                  <h6 className="category-name">{category.name}</h6>
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </Layout>
  );
}
