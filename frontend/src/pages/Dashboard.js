import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI, productAPI } from '../services/api';
import { toast } from 'react-toastify';
import Loading from '../components/Loading';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsResponse, lowStockResponse] = await Promise.all([
        orderAPI.getDashboardStats(),
        productAPI.getLowStock(10),
      ]);
      setStats(statsResponse.data);
      setLowStockProducts(lowStockResponse.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Dashboard</h2>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card text-white bg-primary">
            <div className="card-body">
              <h5 className="card-title">Total Products</h5>
              <h2 className="mb-0">{stats?.total_products || 0}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-success">
            <div className="card-body">
              <h5 className="card-title">Total Customers</h5>
              <h2 className="mb-0">{stats?.total_customers || 0}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-info">
            <div className="card-body">
              <h5 className="card-title">Total Orders</h5>
              <h2 className="mb-0">{stats?.total_orders || 0}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-warning">
            <div className="card-body">
              <h5 className="card-title">Total Revenue</h5>
              <h2 className="mb-0">${stats?.total_revenue?.toFixed(2) || '0.00'}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="card border-danger mb-4">
          <div className="card-header bg-danger text-white">
            <h5 className="mb-0">
              <i className="bi bi-exclamation-triangle me-2"></i>
              Low Stock Alert ({stats?.low_stock_count || 0} items)
            </h5>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Product Name</th>
                    <th>Current Stock</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStockProducts.map((product) => (
                    <tr key={product.id}>
                      <td>{product.sku}</td>
                      <td>{product.name}</td>
                      <td>
                        <span className="badge bg-danger">{product.stock_quantity}</span>
                      </td>
                      <td>${product.price.toFixed(2)}</td>
                      <td>
                        <Link to="/products" className="btn btn-sm btn-primary">
                          View Products
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body text-center">
              <i className="bi bi-box-seam display-4 text-primary"></i>
              <h5 className="card-title mt-3">Manage Products</h5>
              <p className="card-text">Add, edit, or delete products from your inventory</p>
              <Link to="/products" className="btn btn-primary">
                Go to Products
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body text-center">
              <i className="bi bi-people display-4 text-success"></i>
              <h5 className="card-title mt-3">Manage Customers</h5>
              <p className="card-text">View and manage your customer database</p>
              <Link to="/customers" className="btn btn-success">
                Go to Customers
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body text-center">
              <i className="bi bi-cart display-4 text-info"></i>
              <h5 className="card-title mt-3">Manage Orders</h5>
              <p className="card-text">Create new orders and view order history</p>
              <Link to="/orders" className="btn btn-info">
                Go to Orders
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
