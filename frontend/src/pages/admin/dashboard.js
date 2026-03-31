import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/Admin/AdminLayout';
import api from '../../utils/api';
import { FaPlus, FaList, FaChartLine, FaUsers } from 'react-icons/fa';

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalProducts: 0,
    menProducts: 0,
    womenProducts: 0,
    kidsProducts: 0,
    featuredProducts: 0
  });

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/');
      return;
    }
    fetchStats();
  }, [user, loading]);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data.stats);
    } catch (error) {
      console.error('Failed to fetch stats', error);
    }
  };

  if (loading) return <div className="text-center py-5">Loading...</div>;
  if (!user || user.role !== 'admin') return null;

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin Dashboard</h2>
        <div>
          <Button variant="danger" href="/admin/add-product" className="me-2">
            <FaPlus className="me-2" /> Add Product
          </Button>
          <Button variant="outline-danger" href="/admin/products">
            <FaList className="me-2" /> Manage Products
          </Button>
        </div>
      </div>

      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center border-danger">
            <Card.Body>
              <FaChartLine size={40} className="text-danger mb-2" />
              <h1 className="display-4 text-danger">{stats.totalProducts}</h1>
              <Card.Title>Total Products</Card.Title>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h1 className="display-4 text-primary">{stats.menProducts}</h1>
              <Card.Title>👨 Men's Products</Card.Title>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h1 className="display-4 text-danger">{stats.womenProducts}</h1>
              <Card.Title>👩 Women's Products</Card.Title>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h1 className="display-4 text-warning">{stats.kidsProducts}</h1>
              <Card.Title>👧 Kids' Products</Card.Title>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Card className="bg-success text-white">
            <Card.Body>
              <h3>⭐ Featured Products: {stats.featuredProducts}</h3>
              <p>Products marked as featured appear on homepage</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="bg-info text-white">
            <Card.Body>
              <h3>📊 Quick Actions</h3>
              <Button variant="light" href="/admin/add-product" className="me-2 mt-2">Add New Product</Button>
              <Button variant="light" href="/admin/products" className="mt-2">View All Products</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </AdminLayout>
  );
}
