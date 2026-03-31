import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Spinner, Button } from 'react-bootstrap';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { FaBox, FaRupeeSign, FaCalendar, FaMapMarkerAlt, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import OrderStatusTracker from '../components/Order/OrderStatusTracker';

export default function Orders() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }
    if (user) {
      fetchOrders();
    }
  }, [user, authLoading]);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders/my-orders');
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ffc107',
      confirmed: '#17a2b8',
      processing: '#007bff',
      shipped: '#6f42c1',
      delivered: '#28a745',
      cancelled: '#dc3545'
    };
    return colors[status] || '#6c757d';
  };

  const toggleExpand = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  if (authLoading || loading) {
    return (
      <Layout>
        <div className="text-center py-5">
          <div className="spinner-red mx-auto"></div>
          <p className="mt-3">Loading your orders...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="My Orders - FootwearEx">
      <Container className="py-5">
        <h2 className="mb-4">My Orders</h2>
        
        {orders.length === 0 ? (
          <Card className="text-center p-5">
            <Card.Body>
              <FaBox size={60} className="text-muted mb-3" />
              <h4>No Orders Yet</h4>
              <p className="text-muted">You haven't placed any orders yet.</p>
              <Button variant="danger" onClick={() => router.push('/products')}>
                Start Shopping
              </Button>
            </Card.Body>
          </Card>
        ) : (
          <Row>
            {orders.map((order) => (
              <Col md={12} key={order._id} className="mb-4">
                <Card className="order-card">
                  <Card.Body>
                    {/* Order Header */}
                    <div className="d-flex justify-content-between align-items-start flex-wrap mb-3">
                      <div>
                        <div className="order-id">Order #{order.orderId}</div>
                        <div className="text-muted small mt-1">
                          <FaCalendar className="me-1" />
                          {new Date(order.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </div>
                      </div>
                      <div className="text-end">
                        <div className="text-muted small">Total Amount</div>
                        <div className="fw-bold fs-5 text-danger">
                          <FaRupeeSign className="me-1" />{order.totalAmount.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>

                    {/* Order Status Tracker */}
                    <OrderStatusTracker currentStatus={order.orderStatus} />

                    {/* Order Items Summary */}
                    <div className="mt-3">
                      <div className="text-muted small mb-2">Items ({order.items.length}):</div>
                      <div className="d-flex flex-wrap gap-2">
                        {order.items.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="d-flex align-items-center bg-light p-2 rounded" style={{ minWidth: '150px' }}>
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '6px', marginRight: '8px' }} 
                            />
                            <div className="small">
                              <div className="fw-bold">{item.name.substring(0, 20)}</div>
                              <div className="text-muted">Qty: {item.quantity}</div>
                            </div>
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <div className="d-flex align-items-center bg-light p-2 rounded">
                            <div className="small text-muted">
                              +{order.items.length - 3} more items
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Expand/Collapse Button */}
                    <div className="text-center mt-3">
                      <Button 
                        variant="link" 
                        size="sm" 
                        onClick={() => toggleExpand(order._id)}
                        style={{ color: '#dc3545', textDecoration: 'none' }}
                      >
                        {expandedOrder === order._id ? (
                          <>View Less <FaChevronUp /></>
                        ) : (
                          <>View Details <FaChevronDown /></>
                        )}
                      </Button>
                    </div>

                    {/* Expanded Details */}
                    {expandedOrder === order._id && (
                      <div className="mt-3 pt-3 border-top">
                        <Row>
                          <Col md={6}>
                            <h6 className="mb-2">Order Items</h6>
                            {order.items.map((item, idx) => (
                              <div key={idx} className="d-flex justify-content-between align-items-center mb-2 p-2 bg-light rounded">
                                <div className="d-flex align-items-center">
                                  <img 
                                    src={item.image} 
                                    alt={item.name} 
                                    style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px', marginRight: '10px' }} 
                                  />
                                  <div>
                                    <div className="fw-bold small">{item.name}</div>
                                    <div className="text-muted small">Size: {item.size} | Qty: {item.quantity}</div>
                                  </div>
                                </div>
                                <div className="fw-bold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                              </div>
                            ))}
                          </Col>
                          <Col md={6}>
                            <h6 className="mb-2">Shipping Address</h6>
                            {order.shippingAddress && (
                              <div className="p-2 bg-light rounded">
                                <div><strong>{order.shippingAddress.fullName}</strong></div>
                                <div className="small">{order.shippingAddress.address}</div>
                                <div className="small">{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</div>
                                <div className="small">Phone: {order.shippingAddress.phone}</div>
                              </div>
                            )}
                            
                            <h6 className="mt-3 mb-2">Payment Information</h6>
                            <div className="p-2 bg-light rounded">
                              <div>Method: {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment'}</div>
                              <div>Status: <Badge bg={order.paymentStatus === 'completed' ? 'success' : 'warning'}>{order.paymentStatus}</Badge></div>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </Layout>
  );
}
