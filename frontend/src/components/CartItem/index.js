import { Row, Col, Button, Form } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="cart-item">
      <Row className="align-items-center">
        <Col xs={3} md={2}>
          <img src={item.image} alt={item.title} className="cart-item-image" />
        </Col>
        <Col xs={5} md={5}>
          <h6 className="cart-item-title">{item.title}</h6>
          <div className="text-muted small">Size: {item.size}</div>
          <div className="text-danger fw-bold mt-1">₹{item.price.toLocaleString('en-IN')}</div>
        </Col>
        <Col xs={2} md={2}>
          <Form.Control
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => onUpdateQuantity(item._id || item.id, parseInt(e.target.value))}
            style={{ width: '70px' }}
          />
        </Col>
        <Col xs={2} md={2}>
          <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
        </Col>
        <Col xs={1} md={1}>
          <Button variant="link" className="text-danger" onClick={() => onRemove(item._id || item.id)}>
            <FaTrash />
          </Button>
        </Col>
      </Row>
    </div>
  );
}
