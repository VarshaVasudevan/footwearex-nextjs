import { Card, Badge, Button } from 'react-bootstrap';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/router';

export default function ProductCard({ product, onClick }) {
  const { user } = useAuth();
  const router = useRouter();

  const discount = product.originalPrice && product.originalPrice > product.price ? 
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    
    if (!user) {
      toast.error('Please login to add items to cart');
      router.push('/login');
      return;
    }

    try {
      const response = await api.post('/cart/add', {
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        size: product.sizes?.[0] || '8',
        quantity: 1
      });

      if (response.data.success) {
        toast.success(`${product.name} added to cart!`);
      }
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  return (
    <Card className="product-card" onClick={() => onClick(product._id)}>
      <Card.Img variant="top" src={product.image} className="product-image" />
      <Card.Body className="product-info">
        <Card.Title className="product-title">{product.title || product.name}</Card.Title>
        <div className="product-brand">{product.brand}</div>
        
        <div className="product-price">
          <span className="current-price">₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              <Badge className="discount-badge">{discount}% OFF</Badge>
            </>
          )}
        </div>
        
        <div className="rating">
          <FaStar className="text-warning" /> {product.rating || 4.5} 
          <span className="text-muted ms-1">({product.reviewsCount || 100} reviews)</span>
        </div>
        
        <Button 
          variant="dark" 
          className="btn-add-cart mt-3"
          onClick={handleAddToCart}
        >
          <FaShoppingCart /> Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
}
