import React, { useEffect, useState } from 'react';
import { dunningService } from '../services/dunningService';
import { customerService } from '../services/customerService';
import './Curing.css';

const Curing = () => {
  const [curingActions, setCuringActions] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customerId: '',
    actionType: 'SMS',
    actionStatus: 'PENDING',
    remarks: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [actionsData, customersData] = await Promise.all([
        dunningService.getAllCuringActions().catch(() => []),
        customerService.getAll().catch(() => []),
      ]);
      setCuringActions(Array.isArray(actionsData) ? actionsData : []);
      setCustomers(Array.isArray(customersData) ? customersData : []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setCuringActions([]);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const actionData = {
        ...formData,
        customerId: parseInt(formData.customerId),
      };
      await dunningService.triggerCuring(actionData);
      setShowForm(false);
      setFormData({ customerId: '', actionType: 'SMS', actionStatus: 'PENDING', remarks: '' });
      fetchData();
    } catch (error) {
      console.error('Error triggering curing action:', error);
      const errorMessage = error.message || 'Error triggering curing action. Please try again.';
      alert(errorMessage);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <div className="loading-text">Loading curing actions...</div>
      </div>
    );
  }

  return (
    <div className="curing">
      <div className="page-header">
        <h1>Curing Actions</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : 'Trigger Curing Action'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>Trigger Curing Action</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Customer</label>
              <select
                value={formData.customerId}
                onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                required
              >
                <option value="">Select a customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name} ({customer.email})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Action Type</label>
                <select
                  value={formData.actionType}
                  onChange={(e) => setFormData({ ...formData, actionType: e.target.value })}
                  required
                >
                  <option value="SMS">SMS</option>
                  <option value="EMAIL">Email</option>
                  <option value="CALL">Call</option>
                </select>
              </div>
              <div className="form-group">
                <label>Action Status</label>
                <select
                  value={formData.actionStatus}
                  onChange={(e) => setFormData({ ...formData, actionStatus: e.target.value })}
                  required
                >
                  <option value="PENDING">Pending</option>
                  <option value="COMPLETED">Completed</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Remarks</label>
              <textarea
                value={formData.remarks}
                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                rows="4"
                required
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">Trigger</button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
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
              <th>Customer ID</th>
              <th>Action Type</th>
              <th>Action Status</th>
              <th>Remarks</th>
              <th>Action Time</th>
            </tr>
          </thead>
          <tbody>
            {curingActions.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">No curing actions found</td>
              </tr>
            ) : (
              curingActions.map((action) => (
                <tr key={action.id}>
                  <td>{action.id}</td>
                  <td>{action.customerId}</td>
                  <td>{action.actionType}</td>
                  <td>
                    <span className={`status-badge status-${action.actionStatus?.toLowerCase()}`}>
                      {action.actionStatus}
                    </span>
                  </td>
                  <td>{action.remarks}</td>
                  <td>{new Date(action.actionTime || action.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Curing;

