import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import Loader from '../../components/Loader';
import api from '../../utils/api';

export default function Products() {
  const router = useRouter();
  const { category, search, gender: urlGender } = router.query;
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    sort: '',
    category: category || '',
    gender: urlGender || '',
    search: search || ''
  });

  useEffect(() => {
    fetchProducts();
  }, [filters, category, search, urlGender]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = '/products?';
      if (filters.category && filters.category !== 'all') url += `category=${filters.category}&`;
      if (filters.gender && filters.gender !== 'all') url += `gender=${filters.gender}&`;
      if (filters.search) url += `search=${filters.search}&`;
      if (filters.sort) url += `sort=${filters.sort}&`;
      
      const response = await api.get(url);
      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProductClick = (id) => {
    router.push(`/products/${id}`);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
    
    // Update URL
    const query = { ...router.query };
    if (value && value !== 'all') {
      query[name] = value;
    } else {
      delete query[name];
    }
    router.push({ pathname: '/products', query });
  };

  const handleSearch = () => {
    const query = { ...router.query };
    if (filters.search) {
      query.search = filters.search;
    } else {
      delete query.search;
    }
    router.push({ pathname: '/products', query });
  };

  if (loading) return <Loader />;

  return (
    <Layout>
      <Container className="py-5">
        <Row>
          {/* Sidebar Filters */}
          <Col md={3}>
            <div className="checkout-form mb-4">
              <h5 style={{ color: '#dc3545' }}>Filters</h5>
              <hr />
              
              {/* Gender Filter */}
              <Form.Group className="mb-3">
                <Form.Label style={{ fontWeight: 'bold' }}>Gender</Form.Label>
                <Form.Select 
                  name="gender" 
                  value={filters.gender} 
                  onChange={handleFilterChange}
                >
                  <option value="all">All</option>
                  <option value="men">👨 Men</option>
                  <option value="women">👩 Women</option>
                  <option value="kids">👧 Kids & Children</option>
                </Form.Select>
              </Form.Group>

              {/* Category Filter */}
              <Form.Group className="mb-3">
                <Form.Label style={{ fontWeight: 'bold' }}>Category</Form.Label>
                <Form.Select 
                  name="category" 
                  value={filters.category} 
                  onChange={handleFilterChange}
                >
                  <option value="all">All Categories</option>
                  <option value="sneakers">👟 Sneakers</option>
                  <option value="running">🏃 Running Shoes</option>
                  <option value="formal">👞 Formal Shoes</option>
                  <option value="boots">👢 Boots</option>
                  <option value="sandals">🩴 Sandals</option>
                  <option value="slippers">🩰 Slippers</option>
                </Form.Select>
              </Form.Group>

              {/* Sort Filter */}
              <Form.Group className="mb-3">
                <Form.Label style={{ fontWeight: 'bold' }}>Sort By</Form.Label>
                <Form.Select name="sort" value={filters.sort} onChange={handleFilterChange}>
                  <option value="">Default</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </Form.Select>
              </Form.Group>

              {/* Search */}
              <Form.Group className="mb-3">
                <Form.Label style={{ fontWeight: 'bold' }}>Search</Form.Label>
                <div className="d-flex">
                  <Form.Control
                    type="text"
                    name="search"
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    placeholder="Search products..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                  <Button variant="danger" onClick={handleSearch} className="ms-2">
                    🔍
                  </Button>
                </div>
              </Form.Group>

              {/* Active Filters */}
              {(filters.gender || filters.category || filters.sort) && (
                <div className="mt-3">
                  <Button 
                    variant="outline-danger" 
                    size="sm" 
                    onClick={() => {
                      setFilters({ sort: '', category: '', gender: '', search: '' });
                      router.push('/products');
                    }}
                  >
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>
          </Col>

          {/* Products Grid */}
          <Col md={9}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2>
                {filters.gender && filters.gender !== 'all' ? 
                  `${filters.gender === 'men' ? '👨 Men\'s' : filters.gender === 'women' ? '👩 Women\'s' : '👧 Kids\''} ` : 'All '}
                {filters.category && filters.category !== 'all' ? 
                  `${filters.category.toUpperCase()} ` : ''}
                <span style={{ color: '#dc3545' }}>FOOTWEAR</span>
              </h2>
              <span className="text-muted">{products.length} products found</span>
            </div>
            
            {products.length === 0 ? (
              <div className="text-center py-5">
                <h4>No products found</h4>
                <Button variant="outline-red" onClick={() => {
                  setFilters({ sort: '', category: '', gender: '', search: '' });
                  router.push('/products');
                }}>
                  Clear Filters
                </Button>
              </div>
            ) : (
              <Row>
                {products.map((product) => (
                  <Col key={product.id} xs={12} sm={6} lg={4} className="mb-4">
                    <ProductCard product={product} onClick={handleProductClick} />
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}
