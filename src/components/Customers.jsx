import React, { useEffect, useState } from 'react';
import { customerService } from '../services/customerService';
import { planService } from '../services/planService';
import { handleApiError } from '../utils/errorHandler';
import './Customers.css';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    status: 'ACTIVE',
    address: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [customersData, plansData] = await Promise.all([
        customerService.getAll().catch(() => []),
        planService.getAll().catch(() => []),
      ]);
      setCustomers(Array.isArray(customersData) ? customersData : []);
      setPlans(Array.isArray(plansData) ? plansData : []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setCustomers([]);
      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const customerData = {
        ...formData,
      };
      if (editingCustomer) {
        await customerService.update(editingCustomer.id, customerData);
      } else {
        await customerService.create(customerData);
      }
      setShowForm(false);
      setEditingCustomer(null);
      setFormData({
        name: '',
        email: '',
        phoneNumber: '',
        status: 'ACTIVE',
        address: '',
      });
      fetchData();
    } catch (error) {
      const errorMessage = handleApiError(error, 'saving customer');
      alert(errorMessage);
    }
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name || '',
      email: customer.email || '',
      phoneNumber: customer.phoneNumber || '',
      status: customer.status || 'ACTIVE',
      address: customer.address || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await customerService.delete(id);
        fetchData();
      } catch (error) {
        const errorMessage = handleApiError(error, 'deleting customer');
        alert(errorMessage);
      }
    }
  };

  const handleAssignPlan = async (customerId, planId) => {
    if (!planId || planId === '') {
      // If no plan selected, don't make API call
      return;
    }
    try {
      await customerService.assignPlan(customerId, parseInt(planId));
      fetchData();
    } catch (error) {
      const errorMessage = handleApiError(error, 'assigning plan');
      alert(errorMessage);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <div className="loading-text">Loading customers...</div>
      </div>
    );
  }

  return (
    <div className="customers">
      <div className="page-header">
        <h1>Customers</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : 'Add Customer'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  required
                >
                  <option value="ACTIVE">Active</option>
                  <option value="THROTTLED">Throttled</option>
                  <option value="BARRED">Barred</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingCustomer ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingCustomer(null);
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Address</th>
              <th>Plan</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan="8" className="no-data">No customers found</td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phoneNumber}</td>
                  <td>{customer.status}</td>
                  <td>{customer.address}</td>
                  <td>
                    <select
                      value={customer.plan?.id || ''}
                      onChange={(e) => {
                        const selectedPlanId = e.target.value;
                        if (selectedPlanId) {
                          handleAssignPlan(customer.id, selectedPlanId);
                        }
                      }}
                      className="plan-select"
                    >
                      <option value="">No Plan</option>
                      {plans.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button onClick={() => handleEdit(customer)} className="btn-edit">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(customer.id)} className="btn-delete">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;

