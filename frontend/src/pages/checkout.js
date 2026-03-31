import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, ListGroup, Modal } from 'react-bootstrap';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FaMapMarkerAlt, FaPlus, FaGooglePay, FaPhone, FaAmazon, FaRupeeSign } from 'react-icons/fa';
import AddressForm from '../components/Address/AddressForm';

export default function Checkout() {
  const { user } = useAuth();
  const router = useRouter();
  const [cart, setCart] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [showUPIApps, setShowUPIApps] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchData();
    
    // Load Razorpay script
    if (!window.Razorpay) {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => setRazorpayLoaded(true);
      document.body.appendChild(script);
    } else {
      setRazorpayLoaded(true);
    }
  }, [user]);

  const fetchData = async () => {
    try {
      const [cartRes, addressRes] = await Promise.all([
        api.get('/cart'),
        api.get('/address')
      ]);
      setCart(cartRes.data.cart);
      setAddresses(addressRes.data.addresses);
      const defaultAddr = addressRes.data.addresses.find(addr => addr.isDefault);
      if (defaultAddr) {
        setSelectedAddress(defaultAddr);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRazorpayPayment = async () => {
    if (!selectedAddress) {
      toast.error('Please select a shipping address');
      return;
    }

    if (!razorpayLoaded) {
      toast.error('Payment system loading. Please try again.');
      return;
    }

    setSubmitting(true);
    
    try {
      // Create order first
      const orderResponse = await api.post('/orders', {
        shippingAddress: selectedAddress,
        paymentMethod: 'razorpay'
      });

      if (!orderResponse.data.success) {
        throw new Error('Failed to create order');
      }

      const order = orderResponse.data.order;

      // Create Razorpay order
      const razorpayOrder = await api.post('/payment/create-order', {
        amount: cart.totalPrice,
        receipt: order.orderId
      });

      // Get Razorpay key from backend
      const keyResponse = await api.get('/payment/get-key');
      
      const options = {
        key: keyResponse.data.key,
        amount: razorpayOrder.data.amount,
        currency: razorpayOrder.data.currency,
        name: 'FootwearEx',
        description: `Order #${order.orderId}`,
        order_id: razorpayOrder.data.orderId,
        handler: async (response) => {
          // Verify payment
          const verifyResponse = await api.post('/payment/verify-payment', {
            orderId: razorpayOrder.data.orderId,
            paymentId: response.razorpay_payment_id,
            signature: response.razorpay_signature,
            orderData: order
          });

          if (verifyResponse.data.success) {
            toast.success('Payment successful! Order placed.');
            router.push('/orders');
          } else {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: selectedAddress.phone
        },
        theme: {
          color: '#dc3545'
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
            toast.error('Payment cancelled');
          }
        }
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
      
    } catch (error) {
      console.error('Payment error:', error);
      toast.error(error.response?.data?.message || 'Failed to initiate payment');
      setSubmitting(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error('Please select a shipping address');
      return;
    }

    if (paymentMethod === 'razorpay') {
      await handleRazorpayPayment();
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post('/orders', {
        shippingAddress: selectedAddress,
        paymentMethod: 'cod'
      });

      if (response.data.success) {
        toast.success('Order placed successfully!');
        router.push('/orders');
      }
    } catch (error) {
      toast.error('Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  const upiApps = [
    { name: 'Google Pay', icon: <FaGooglePay size={24} />, color: '#4285F4' },
    { name: 'PhonePe', icon: <FaPhone size={24} />, color: '#5F259F' },
    { name: 'Paytm', icon: '🟦', color: '#00BAF2' },
    { name: 'BHIM', icon: '🇮🇳', color: '#1B77B3' },
    { name: 'Amazon Pay', icon: <FaAmazon size={24} />, color: '#FF9900' }
  ];

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-5">
          <div className="spinner-red mx-auto"></div>
        </div>
      </Layout>
    );
  }

  if (!cart || cart.items?.length === 0) {
    return (
      <Layout>
        <Container className="py-5 text-center">
          <h2>Your Cart is Empty</h2>
          <Button variant="danger" onClick={() => router.push('/products')} className="mt-3">
            Continue Shopping
          </Button>
        </Container>
      </Layout>
    );
  }

  return (
    <Layout title="Checkout - FootwearEx">
      <Container className="py-5">
        <h2 className="mb-4">Checkout</h2>
        <Row>
          <Col lg={7}>
            {/* Shipping Address Section */}
            <Card className="mb-4">
              <Card.Header className="bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Shipping Address</h5>
                <Button 
                  variant="outline-danger" 
                  size="sm"
                  onClick={() => setShowAddressForm(true)}
                >
                  <FaPlus className="me-1" /> Add New Address
                </Button>
              </Card.Header>
              <Card.Body>
                {addresses.length === 0 ? (
                  <div className="text-center py-4">
                    <FaMapMarkerAlt size={40} className="text-muted mb-3" />
                    <p>No saved addresses. Please add an address to continue.</p>
                    <Button 
                      variant="danger" 
                      onClick={() => setShowAddressForm(true)}
                    >
                      Add Address
                    </Button>
                  </div>
                ) : (
                  <ListGroup variant="flush">
                    {addresses.map((address) => (
                      <ListGroup.Item key={address._id} className="d-flex justify-content-between align-items-start">
                        <div className="flex-grow-1">
                          <Form.Check
                            type="radio"
                            name="address"
                            id={`address-${address._id}`}
                            label={
                              <div>
                                <strong>{address.fullName}</strong>
                                {address.isDefault && <span className="text-danger ms-2">(Default)</span>}
                                <br />
                                <span className="text-muted small">
                                  {address.addressLine1}
                                  {address.addressLine2 && <><br />{address.addressLine2}</>}
                                  <br />
                                  {address.city}, {address.state} - {address.pincode}
                                  <br />
                                  Phone: {address.phone}
                                </span>
                              </div>
                            }
                            checked={selectedAddress?._id === address._id}
                            onChange={() => setSelectedAddress(address)}
                          />
                        </div>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                )}
              </Card.Body>
            </Card>

            {/* Payment Method Section */}
            <Card className="mb-4">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Payment Method</h5>
              </Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <Form.Check
                    type="radio"
                    id="payment-cod"
                    label="Cash on Delivery"
                    name="paymentMethod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mb-2"
                  />
                  <Form.Check
                    type="radio"
                    id="payment-razorpay"
                    label={
                      <div className="d-flex align-items-center">
                        <span>UPI / Cards / Netbanking</span>
                        <div className="ms-3 d-flex gap-2">
                          <span style={{ fontSize: '14px' }}>🔵 Google Pay</span>
                          <span style={{ fontSize: '14px' }}>�� PhonePe</span>
                          <span style={{ fontSize: '14px' }}>🔷 Paytm</span>
                        </div>
                      </div>
                    }
                    name="paymentMethod"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                  />
                </div>

                {paymentMethod === 'razorpay' && (
                  <div className="mt-3 p-3 bg-light rounded">
                    <div className="d-flex justify-content-between align-items-center flex-wrap">
                      <div className="mb-2">
                        <strong>🔒 Secure Payment via Razorpay</strong>
                        <div className="small text-muted">Supports all UPI apps, Cards, and Netbanking</div>
                      </div>
                      <Button 
                        variant="danger" 
                        size="sm"
                        onClick={() => setShowUPIApps(true)}
                      >
                        View Supported Apps
                      </Button>
                    </div>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col lg={5}>
            <Card className="checkout-form">
              <Card.Body>
                <h5>Order Summary</h5>
                <hr />
                {cart.items?.map((item, idx) => (
                  <div key={idx} className="d-flex justify-content-between mb-2">
                    <div>
                      <span>{item.name}</span>
                      <br />
                      <small className="text-muted">Qty: {item.quantity} | Size: {item.size}</small>
                    </div>
                    <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
                <hr />
                <div className="d-flex justify-content-between mb-2">
                  <strong>Subtotal</strong>
                  <strong>₹{cart.totalPrice?.toLocaleString('en-IN') || 0}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping</span>
                  <span className="text-success">Free</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <h6>Total</h6>
                  <h6 className="text-danger">₹{cart.totalPrice?.toLocaleString('en-IN') || 0}</h6>
                </div>
                
                <Button 
                  variant="danger" 
                  className="w-100" 
                  onClick={handlePlaceOrder}
                  disabled={submitting || addresses.length === 0 || !selectedAddress}
                >
                  {submitting ? 'Processing...' : `Place Order (${paymentMethod === 'razorpay' ? 'Pay Online' : 'Cash on Delivery'})`}
                </Button>

                {paymentMethod === 'razorpay' && (
                  <div className="text-center mt-3">
                    <small className="text-muted">
                      <FaRupeeSign className="me-1" />
                      You will be redirected to secure payment page
                    </small>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* UPI Apps Modal */}
      <Modal show={showUPIApps} onHide={() => setShowUPIApps(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Supported UPI Apps</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            {upiApps.map((app, idx) => (
              <div key={idx} className="text-center p-3 rounded" style={{ minWidth: '100px', background: '#f8f9fa' }}>
                <div className="mb-2" style={{ fontSize: '28px', color: app.color }}>
                  {typeof app.icon === 'string' ? app.icon : app.icon}
                </div>
                <div className="small fw-bold">{app.name}</div>
              </div>
            ))}
          </div>
          <hr />
          <div className="text-center">
            <p className="mb-0">Also supports:</p>
            <small className="text-muted">Netbanking, Credit/Debit Cards, EMI, Wallets</small>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={() => setShowUPIApps(false)}>
            Got it
          </Button>
        </Modal.Footer>
      </Modal>

      <AddressForm
        show={showAddressForm}
        onHide={() => {
          setShowAddressForm(false);
          fetchData();
        }}
        onSuccess={fetchData}
        editAddress={null}
      />
    </Layout>
  );
}
