import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Badge, Modal } from 'react-bootstrap';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { FaPlus, FaEdit, FaTrash, FaMapMarkerAlt, FaPhone, FaEnvelope, FaUser } from 'react-icons/fa';
import AddressForm from '../components/Address/AddressForm';

export default function Profile() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [addressToDelete, setAddressToDelete] = useState(null);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchAddresses();
  }, [user]);

  const fetchAddresses = async () => {
    try {
      const response = await api.get('/address');
      setAddresses(response.data.addresses);
    } catch (error) {
      console.error('Error fetching addresses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAddress = async () => {
    try {
      await api.delete(`/address/${addressToDelete._id}`);
      toast.success('Address deleted successfully!');
      fetchAddresses();
      setShowDeleteModal(false);
    } catch (error) {
      toast.error('Failed to delete address');
    }
  };

  const handleSetDefault = async (addressId) => {
    try {
      await api.put(`/address/${addressId}/default`);
      toast.success('Default address set successfully!');
      fetchAddresses();
    } catch (error) {
      toast.error('Failed to set default address');
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-5">
          <div className="spinner-red mx-auto"></div>
          <p className="mt-3">Loading profile...</p>
        </div>
      </Layout>
    );
  }

  const defaultAddress = addresses.find(addr => addr.isDefault);

  return (
    <Layout title="My Profile - FootwearEx">
      <Container className="py-5">
        <Row>
          <Col md={4}>
            <Card className="mb-4">
              <Card.Body className="text-center">
                <div className="mb-3">
                  <div className="bg-danger rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                    <span className="text-white fs-1">{user?.name?.charAt(0)}</span>
                  </div>
                </div>
                <h5>{user?.name}</h5>
                <p className="text-muted">
                  <FaEnvelope className="me-1" /> {user?.email}
                </p>
                {user?.phone && (
                  <p className="text-muted">
                    <FaPhone className="me-1" /> {user?.phone}
                  </p>
                )}
                <Button variant="outline-danger" onClick={handleLogout}>
                  Logout
                </Button>
              </Card.Body>
            </Card>

            {defaultAddress && (
              <Card>
                <Card.Header className="bg-white">
                  <h6 className="mb-0">Default Address</h6>
                </Card.Header>
                <Card.Body>
                  <div className="small">
                    <strong>{defaultAddress.fullName}</strong>
                    <br />
                    {defaultAddress.addressLine1}
                    {defaultAddress.addressLine2 && <><br />{defaultAddress.addressLine2}</>}
                    <br />
                    {defaultAddress.city}, {defaultAddress.state} - {defaultAddress.pincode}
                    <br />
                    Phone: {defaultAddress.phone}
                  </div>
                </Card.Body>
              </Card>
            )}
          </Col>

          <Col md={8}>
            <Card>
              <Card.Header className="bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">My Addresses</h5>
                <Button 
                  variant="danger" 
                  size="sm" 
                  onClick={() => {
                    setEditingAddress(null);
                    setShowAddressForm(true);
                  }}
                >
                  <FaPlus className="me-1" /> Add Address
                </Button>
              </Card.Header>
              <Card.Body>
                {addresses.length === 0 ? (
                  <div className="text-center py-4">
                    <FaMapMarkerAlt size={50} className="text-muted mb-3" />
                    <p>No addresses saved yet.</p>
                    <Button 
                      variant="outline-danger" 
                      onClick={() => {
                        setEditingAddress(null);
                        setShowAddressForm(true);
                      }}
                    >
                      Add Your First Address
                    </Button>
                  </div>
                ) : (
                  addresses.map((address) => (
                    <Card key={address._id} className="mb-3">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h6 className="mb-1">
                              {address.fullName}
                              {address.isDefault && (
                                <Badge bg="danger" className="ms-2">Default</Badge>
                              )}
                            </h6>
                            <p className="mb-1 small">
                              {address.addressLine1}
                              {address.addressLine2 && <><br />{address.addressLine2}</>}
                              <br />
                              {address.city}, {address.state} - {address.pincode}
                              <br />
                              Phone: {address.phone}
                            </p>
                          </div>
                          <div>
                            {!address.isDefault && (
                              <Button 
                                variant="outline-success" 
                                size="sm" 
                                className="me-2"
                                onClick={() => handleSetDefault(address._id)}
                              >
                                Set Default
                              </Button>
                            )}
                            <Button 
                              variant="outline-warning" 
                              size="sm" 
                              className="me-2"
                              onClick={() => {
                                setEditingAddress(address);
                                setShowAddressForm(true);
                              }}
                            >
                              <FaEdit />
                            </Button>
                            <Button 
                              variant="outline-danger" 
                              size="sm"
                              onClick={() => {
                                setAddressToDelete(address);
                                setShowDeleteModal(true);
                              }}
                            >
                              <FaTrash />
                            </Button>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  ))
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Address Form Modal */}
      <AddressForm
        show={showAddressForm}
        onHide={() => {
          setShowAddressForm(false);
          setEditingAddress(null);
        }}
        onSuccess={fetchAddresses}
        editAddress={editingAddress}
      />

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Address</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this address?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteAddress}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </Layout>
  );
}
