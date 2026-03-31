import { Container, Row, Col } from 'react-bootstrap';
import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import SandalIcon from '../Icons/SandalIcon';

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col md={4} className="mb-4">
            <div className="d-flex align-items-center mb-3">
              <div style={{ 
                width: '45px', 
                height: '45px', 
                background: 'linear-gradient(135deg, #dc3545 0%, #ff4757 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '12px'
              }}>
                <SandalIcon size={24} color="#ffffff" />
              </div>
              <h5 className="mb-0" style={{ color: '#dc3545', fontWeight: '700' }}>FOOTWEAREX</h5>
            </div>
            <p style={{ color: '#cccccc', fontSize: '0.9rem' }}>
              Your premier destination for premium footwear. Style meets comfort with our extensive collection.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" style={{ color: '#cccccc', fontSize: '1.2rem' }}><FaFacebook /></a>
              <a href="#" style={{ color: '#cccccc', fontSize: '1.2rem' }}><FaTwitter /></a>
              <a href="#" style={{ color: '#cccccc', fontSize: '1.2rem' }}><FaInstagram /></a>
              <a href="#" style={{ color: '#cccccc', fontSize: '1.2rem' }}><FaYoutube /></a>
            </div>
          </Col>
          
          <Col md={2} className="mb-4">
            <h5 style={{ color: '#dc3545', fontWeight: '600', fontSize: '1.1rem' }}>Quick Links</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li className="mb-2"><Link href="/" style={{ color: '#cccccc' }}>Home</Link></li>
              <li className="mb-2"><Link href="/products" style={{ color: '#cccccc' }}>Products</Link></li>
              <li className="mb-2"><Link href="/about" style={{ color: '#cccccc' }}>About Us</Link></li>
              <li className="mb-2"><Link href="/contact" style={{ color: '#cccccc' }}>Contact</Link></li>
            </ul>
          </Col>
          
          <Col md={3} className="mb-4">
            <h5 style={{ color: '#dc3545', fontWeight: '600', fontSize: '1.1rem' }}>Categories</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li className="mb-2"><Link href="/products?category=sneakers" style={{ color: '#cccccc' }}>👟 Sneakers</Link></li>
              <li className="mb-2"><Link href="/products?category=running" style={{ color: '#cccccc' }}>🏃 Running</Link></li>
              <li className="mb-2"><Link href="/products?category=formal" style={{ color: '#cccccc' }}>👞 Formal</Link></li>
              <li className="mb-2"><Link href="/products?category=boots" style={{ color: '#cccccc' }}>👢 Boots</Link></li>
              <li className="mb-2"><Link href="/products?category=sandals" style={{ color: '#cccccc' }}>👡 Sandals</Link></li>
            </ul>
          </Col>
          
          <Col md={3} className="mb-4">
            <h5 style={{ color: '#dc3545', fontWeight: '600', fontSize: '1.1rem' }}>Contact Info</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li className="mb-2">
                <FaMapMarkerAlt className="me-2" style={{ color: '#dc3545' }} />
                <span style={{ color: '#cccccc' }}>123 Fashion Street, Mumbai</span>
              </li>
              <li className="mb-2">
                <FaPhone className="me-2" style={{ color: '#dc3545' }} />
                <span style={{ color: '#cccccc' }}>+91 98765 43210</span>
              </li>
              <li className="mb-2">
                <FaEnvelope className="me-2" style={{ color: '#dc3545' }} />
                <span style={{ color: '#cccccc' }}>support@footwearex.com</span>
              </li>
            </ul>
          </Col>
        </Row>
        
        <hr style={{ borderColor: '#333' }} />
        
        <div className="text-center">
          <small style={{ color: '#888' }}>
            &copy; 2024 FootwearEx. All rights reserved.
          </small>
        </div>
      </Container>
    </footer>
  );
}
