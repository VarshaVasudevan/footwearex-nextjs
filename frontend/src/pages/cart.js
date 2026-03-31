import { Container, Row, Col, Button, Table } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Loader from '../components/Loader';
import CartItem from '../components/CartItem';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Cart() {
  const router = useRouter();
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchCart();
  }, [user]);

  const fetchCart = async () => {
    try {
      const response = await api.get('/cart');
      if (response.data.success) {
        setCart(response.data.cart);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;
    try {
      const response = await api.put(`/cart/update/${itemId}`, { quantity });
      if (response.data.success) {
        setCart(response.data.cart);
        toast.success('Cart updated');
      }
    } catch (error) {
      toast.error('Failed to update cart');
    }
  };

  const removeItem = async (itemId) => {
    try {
      const response = await api.delete(`/cart/remove/${itemId}`);
      if (response.data.success) {
        setCart(response.data.cart);
        toast.success('Item removed');
      }
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const clearCart = async () => {
    try {
      const response = await api.delete('/cart/clear');
      if (response.data.success) {
        setCart({ items: [], totalPrice: 0, totalItems: 0 });
        toast.success('Cart cleared');
      }
    } catch (error) {
      toast.error('Failed to clear cart');
    }
  };

  if (loading) return <Loader />;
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
    <Layout>
      <Container className="py-5">
        <h2 className="mb-4">Shopping Cart</h2>
        <Row>
          <Col lg={8}>
            {cart.items.map((item) => (
              <CartItem
                key={item._id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
            <Button variant="outline-danger" onClick={clearCart} className="mt-3">
              Clear Cart
            </Button>
          </Col>
          <Col lg={4}>
            <div className="checkout-form">
              <h5>Order Summary</h5>
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal ({cart.totalItems} items)</span>
                <strong>₹{cart.totalPrice}</strong>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <h6>Total</h6>
                <h6 className="text-danger">₹{cart.totalPrice}</h6>
              </div>
              <Button 
                variant="danger" 
                className="w-100" 
                onClick={() => router.push('/checkout')}
              >
                Proceed to Checkout
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}
