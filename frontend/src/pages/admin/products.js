import { useState, useEffect } from 'react';
import { Table, Button, Badge, Spinner, Modal, Card } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/Admin/AdminLayout';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';

export default function AdminProducts() {
  const { user } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/');
      return;
    }
    fetchProducts();
  }, [user]);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/admin/products');
      setProducts(response.data.products);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/admin/products/${selectedProduct._id}`);
      toast.success('Product deleted successfully');
      fetchProducts();
      setShowDelete(false);
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  if (loading) return <AdminLayout><div className="text-center py-5"><Spinner animation="border" variant="danger" /></div></AdminLayout>;

  return (
    <AdminLayout>
      <Card>
        <Card.Header as="h4" className="bg-danger text-white d-flex justify-content-between align-items-center">
          <span>Manage Products</span>
          <Button variant="light" size="sm" onClick={() => router.push('/admin/add-product')}>
            + Add New Product
          </Button>
        </Card.Header>
        <Card.Body>
          <div className="table-responsive">
            <Table striped bordered hover>
              <thead className="bg-dark text-white">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Brand</th>
                  <th>Category</th>
                  <th>Gender</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product._id}>
                    <td style={{ width: '80px' }}>
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} 
                        />
                      ) : (
                        <div style={{ width: '60px', height: '60px', background: '#ddd', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          No img
                        </div>
                      )}
                    </td>
                    <td style={{ maxWidth: '200px' }}>{product.name.substring(0, 40)}</td>
                    <td>{product.brand}</td>
                    <td><Badge bg="secondary">{product.category}</Badge></td>
                    <td>
                      {product.gender === 'men' ? '👨 Men' : 
                       product.gender === 'women' ? '👩 Women' : 
                       product.gender === 'kids' ? '👧 Kids' : '👥 Unisex'}
                    </td>
                    <td>₹{product.price}</td>
                    <td>
                      <Badge bg={product.stockQuantity < 20 ? 'danger' : 'success'}>
                        {product.stockQuantity} left
                      </Badge>
                    </td>
                    <td>{product.featured ? '⭐ Yes' : 'No'}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button 
                          variant="warning" 
                          size="sm"
                          onClick={() => router.push(`/admin/edit-product/${product._id}`)}
                        >
                          <FaEdit /> Edit
                        </Button>
                        <Button 
                          variant="danger" 
                          size="sm" 
                          onClick={() => {
                            setSelectedProduct(product);
                            setShowDelete(true);
                          }}
                        >
                          <FaTrash /> Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showDelete} onHide={() => setShowDelete(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>"{selectedProduct?.name}"</strong>?
          <br />
          This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDelete(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </AdminLayout>
  );
}
