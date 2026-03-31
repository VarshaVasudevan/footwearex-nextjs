import { Container, Navbar as BSNavbar, Nav, Button, NavDropdown, Badge } from 'react-bootstrap';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import { FaShoppingCart, FaUser, FaTachometerAlt, FaPlus, FaList, FaBox } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import SandalIcon from '../Icons/SandalIcon';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (user) {
      fetchCartCount();
    }
  }, [user]);

  const fetchCartCount = async () => {
    try {
      const response = await api.get('/cart');
      setCartCount(response.data.cart?.items?.length || 0);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const isAdmin = user?.role === 'admin';

  return (
    <BSNavbar bg="dark" variant="dark" expand="lg" className="navbar-black" style={{ background: '#000000 !important', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
      <Container fluid>
        <BSNavbar.Brand as={Link} href="/" className="d-flex align-items-center">
          <div className="brand-icon" style={{
            width: '45px',
            height: '45px',
            background: 'linear-gradient(135deg, #dc3545 0%, #ff4757 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '12px',
            boxShadow: '0 4px 10px rgba(220,53,69,0.3)'
          }}>
            <SandalIcon size={28} color="#ffffff" />
          </div>
          <div>
            <div className="brand-text" style={{ fontWeight: '800', fontSize: '1.6rem', lineHeight: 1, color: '#ffffff' }}>
              FOOTWEAR<span style={{ color: '#dc3545' }}>EX</span>
            </div>
            <div className="brand-sub" style={{ fontSize: '0.7rem', opacity: 0.8, color: '#cccccc' }}>
              Girls & Women's Footwear
            </div>
          </div>
        </BSNavbar.Brand>
        
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link as={Link} href="/" className={router.pathname === '/' ? 'active' : ''} style={{ color: '#ffffff', fontWeight: '500', fontSize: '1rem', padding: '0.5rem 1rem' }}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} href="/products" className={router.pathname === '/products' ? 'active' : ''} style={{ color: '#ffffff', fontWeight: '500', fontSize: '1rem', padding: '0.5rem 1rem' }}>
              Products
            </Nav.Link>
            
            {user && (
              <Nav.Link as={Link} href="/orders" className={router.pathname === '/orders' ? 'active' : ''} style={{ color: '#ffffff', fontWeight: '500', fontSize: '1rem', padding: '0.5rem 1rem' }}>
                <FaBox className="me-1" /> My Orders
              </Nav.Link>
            )}
            
            {isAdmin && (
              <NavDropdown 
                title={<span style={{ color: '#ffffff' }}>Admin Panel</span>} 
                id="admin-dropdown" 
                menuVariant="dark"
              >
                <NavDropdown.Item as={Link} href="/admin/dashboard">
                  <FaTachometerAlt className="me-2" /> Dashboard
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} href="/admin/add-product">
                  <FaPlus className="me-2" /> Add Product
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} href="/admin/products">
                  <FaList className="me-2" /> Manage Products
                </NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
          
          <Nav>
            {user ? (
              <>
                <Nav.Link as={Link} href="/cart" className="position-relative" style={{ color: '#ffffff' }}>
                  <FaShoppingCart size={20} />
                  {cartCount > 0 && (
                    <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle" style={{ fontSize: '10px' }}>
                      {cartCount}
                    </Badge>
                  )}
                </Nav.Link>
                
                <NavDropdown 
                  title={<span style={{ color: '#ffffff' }}><FaUser size={18} className="me-1" /> {user.name.split(' ')[0]}</span>} 
                  id="user-dropdown" 
                  align="end" 
                  menuVariant="dark"
                >
                  <NavDropdown.Item as={Link} href="/profile">My Profile</NavDropdown.Item>
                  <NavDropdown.Item as={Link} href="/orders">My Orders</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <div className="d-flex gap-2">
                <Button variant="outline-danger" size="sm" as={Link} href="/login" style={{ fontWeight: '500' }}>
                  Login
                </Button>
                <Button variant="danger" size="sm" as={Link} href="/register" style={{ fontWeight: '500' }}>
                  Register
                </Button>
              </div>
            )}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}
