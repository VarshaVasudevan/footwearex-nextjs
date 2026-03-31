import { Container, Nav, Button } from 'react-bootstrap';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import { FaPlus, FaList, FaChartLine, FaHome, FaBox, FaUsers, FaCog } from 'react-icons/fa';
import SandalIcon from '../Icons/SandalIcon';

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div>
      {/* Admin Sidebar */}
      <div style={{ 
        position: 'fixed', 
        left: 0, 
        top: 0, 
        width: '280px', 
        height: '100vh', 
        background: 'linear-gradient(180deg, #000000 0%, #1a1a1a 100%)',
        color: '#ffffff',
        padding: '20px 0',
        zIndex: 1000,
        boxShadow: '2px 0 10px rgba(0,0,0,0.3)'
      }}>
        <div className="text-center mb-4 px-3">
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #dc3545 0%, #ff4757 100%)',
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 15px',
            boxShadow: '0 4px 10px rgba(220,53,69,0.3)'
          }}>
            <SandalIcon size={32} color="#ffffff" />
          </div>
          <h5 style={{ color: '#ffffff', fontWeight: '700' }}>Admin Panel</h5>
          <p style={{ color: '#dc3545', fontSize: '0.8rem', marginBottom: 0 }}>{user.name}</p>
          <hr style={{ borderColor: '#333', margin: '15px 0' }} />
        </div>
        
        <Nav className="flex-column">
          <Nav.Link 
            as={Link} 
            href="/admin/dashboard" 
            style={{ 
              color: router.pathname === '/admin/dashboard' ? '#dc3545' : '#ffffff',
              padding: '12px 20px',
              fontWeight: '500',
              fontSize: '0.95rem',
              borderLeft: router.pathname === '/admin/dashboard' ? '3px solid #dc3545' : 'none',
              backgroundColor: router.pathname === '/admin/dashboard' ? 'rgba(220,53,69,0.1)' : 'transparent'
            }}
          >
            <FaChartLine className="me-2" /> Dashboard
          </Nav.Link>
          <Nav.Link 
            as={Link} 
            href="/admin/add-product" 
            style={{ 
              color: router.pathname === '/admin/add-product' ? '#dc3545' : '#ffffff',
              padding: '12px 20px',
              fontWeight: '500',
              fontSize: '0.95rem',
              borderLeft: router.pathname === '/admin/add-product' ? '3px solid #dc3545' : 'none',
              backgroundColor: router.pathname === '/admin/add-product' ? 'rgba(220,53,69,0.1)' : 'transparent'
            }}
          >
            <FaPlus className="me-2" /> Add Product
          </Nav.Link>
          <Nav.Link 
            as={Link} 
            href="/admin/products" 
            style={{ 
              color: router.pathname === '/admin/products' ? '#dc3545' : '#ffffff',
              padding: '12px 20px',
              fontWeight: '500',
              fontSize: '0.95rem',
              borderLeft: router.pathname === '/admin/products' ? '3px solid #dc3545' : 'none',
              backgroundColor: router.pathname === '/admin/products' ? 'rgba(220,53,69,0.1)' : 'transparent'
            }}
          >
            <FaList className="me-2" /> Manage Products
          </Nav.Link>
          <Nav.Link 
            as={Link} 
            href="/orders" 
            style={{ 
              color: '#ffffff',
              padding: '12px 20px',
              fontWeight: '500',
              fontSize: '0.95rem'
            }}
          >
            <FaBox className="me-2" /> All Orders
          </Nav.Link>
        </Nav>
        
        <hr style={{ borderColor: '#333', margin: '20px' }} />
        
        <div className="text-center" style={{ position: 'absolute', bottom: '20px', width: '100%' }}>
          <Button 
            variant="outline-danger" 
            size="sm" 
            onClick={handleLogout}
            style={{ width: '90%', fontWeight: '500' }}
          >
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: '280px', padding: '20px', minHeight: '100vh', background: '#f5f5f5' }}>
        <Container fluid>
          {children}
        </Container>
      </div>
    </div>
  );
}
