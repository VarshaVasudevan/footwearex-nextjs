import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Table } from 'react-bootstrap';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { FaRupeeSign, FaCalendar, FaMapMarkerAlt, FaBox, FaTruck, FaCheckCircle, FaArrowLeft } from 'react-icons/fa';
import OrderStatusTracker from '../../components/Order/OrderStatusTracker';

export default function OrderDetails() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }
    if (id && user) {
      fetchOrder();
    }
  }, [id, user, authLoading]);

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/${id}`);
      setOrder(response.data.order);
    } catch (error) {
      console.error('Error fetching order:', error);
      router.push('/orders');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <Layout>
        <div className="text-center py-5">
          <div className="spinner-red mx-auto"></div>
          <p className="mt-3">Loading order details...</p>
        </div>
      </Layout>
    );
  }

  if (!order) return null;

  return (
    <Layout title={`Order #${order.orderId} - FootwearEx`}>
      <Container className="py-5">
        <Button variant="outline-danger" onClick={() => router.push('/orders')} className="mb-4">
          <FaArrowLeft className="me-2" /> Back to Orders
        </Button>

        <Card className="mb-4">
          <Card.Header className="bg-white">
            <div className="d-flex justify-content-between align-items-center flex-wrap">
              <div>
                <h4 className="mb-0">Order #{order.orderId}</h4>
                <div className="text-muted small mt-1">
                  <FaCalendar className="me-1" />
                  {new Date(order.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
              <Badge bg={order.orderStatus === 'delivered' ? 'success' : 'warning'} className="p-2">
                {order.orderStatus.toUpperCase()}
              </Badge>
            </div>
          </Card.Header>
          <Card.Body>
            {/* Order Status Tracker */}
            <OrderStatusTracker currentStatus={order.orderStatus} />
          </Card.Body>
        </Card>

        <Row>
          <Col lg={8}>
            <Card className="mb-4">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Order Items</h5>
              </Card.Header>
              <Card.Body>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Size</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>
                          <div className="d-flex align-items-center">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', marginRight: '15px' }} 
                            />
                            <div>
                              <div className="fw-bold">{item.name}</div>
                              <div className="text-muted small">{item.brand}</div>
                            </div>
                          </div>
                        </td>
                        <td>{item.size || 'N/A'}</td>
                        <td>{item.quantity}</td>
                        <td>₹{item.price.toLocaleString('en-IN')}</td>
                        <td className="fw-bold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="mb-4">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Order Summary</h5>
              </Card.Header>
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>₹{order.totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping:</span>
                  <span className="text-success">Free</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Payment Method:</span>
                  <span>{order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment'}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Payment Status:</span>
                  <Badge bg={order.paymentStatus === 'completed' ? 'success' : 'warning'}>
                    {order.paymentStatus.toUpperCase()}
                  </Badge>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <strong className="fs-5">Total:</strong>
                  <strong className="fs-5 text-danger">₹{order.totalAmount.toLocaleString('en-IN')}</strong>
                </div>
              </Card.Body>
            </Card>

            {order.shippingAddress && (
              <Card>
                <Card.Header className="bg-white">
                  <h5 className="mb-0">Shipping Address</h5>
                </Card.Header>
                <Card.Body>
                  <div className="fw-bold">{order.shippingAddress.fullName}</div>
                  <div>{order.shippingAddress.address}</div>
                  <div>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</div>
                  <div>Phone: {order.shippingAddress.phone}</div>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}
