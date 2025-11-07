import React, { useEffect, useState } from 'react';
import { paymentService } from '../services/paymentService';
import { customerService } from '../services/customerService';
import './Payments.css';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [formData, setFormData] = useState({
    customerId: '',
    amount: '',
    paymentMode: 'CREDIT_CARD',
    paymentStatus: 'PENDING',
    billReference: '',
    remarks: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [paymentsData, customersData] = await Promise.all([
        paymentService.getAll().catch(() => []),
        customerService.getAll().catch(() => []),
      ]);
      setPayments(Array.isArray(paymentsData) ? paymentsData : []);
      setCustomers(Array.isArray(customersData) ? customersData : []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setPayments([]);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const paymentData = {
        ...formData,
        customerId: parseInt(formData.customerId),
        amount: parseFloat(formData.amount),
        billReference: formData.billReference || null,
        remarks: formData.remarks || null,
      };
      if (editingPayment) {
        await paymentService.update(editingPayment.id, paymentData);
      } else {
        await paymentService.create(paymentData);
      }
      setShowForm(false);
      setEditingPayment(null);
      setFormData({ customerId: '', amount: '', paymentMode: 'CREDIT_CARD', paymentStatus: 'PENDING', billReference: '', remarks: '' });
      fetchData();
    } catch (error) {
      console.error('Error saving payment:', error);
      const errorMessage = error.message || 'Error saving payment. Please try again.';
      alert(errorMessage);
    }
  };

  const handleEdit = (payment) => {
    setEditingPayment(payment);
    setFormData({
      customerId: payment.customerId || '',
      amount: payment.amount || '',
      paymentMode: payment.paymentMode || 'CREDIT_CARD',
      paymentStatus: payment.paymentStatus || 'PENDING',
      billReference: payment.billReference || '',
      remarks: payment.remarks || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this payment?')) {
      try {
        await paymentService.delete(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting payment:', error);
        const errorMessage = error.message || 'Error deleting payment. Please try again.';
        alert(errorMessage);
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <div className="loading-text">Loading payments...</div>
      </div>
    );
  }

  return (
    <div className="payments">
      <div className="page-header">
        <h1>Payments</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : 'Add Payment'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>{editingPayment ? 'Edit Payment' : 'Add New Payment'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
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
              <div className="form-group">
                <label>Amount</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Payment Mode</label>
                <select
                  value={formData.paymentMode}
                  onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
                  required
                >
                  <option value="CREDIT_CARD">Credit Card</option>
                  <option value="DEBIT_CARD">Debit Card</option>
                  <option value="UPI">UPI</option>
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                  <option value="CASH">Cash</option>
                </select>
              </div>
              <div className="form-group">
                <label>Payment Status</label>
                <select
                  value={formData.paymentStatus}
                  onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value })}
                  required
                >
                  <option value="PENDING">Pending</option>
                  <option value="PAID">Paid</option>
                  <option value="FAILED">Failed</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Bill Reference (Optional)</label>
                <input
                  type="text"
                  value={formData.billReference}
                  onChange={(e) => setFormData({ ...formData, billReference: e.target.value })}
                  placeholder="Link to billing event"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Remarks (Optional)</label>
              <textarea
                value={formData.remarks}
                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                rows="3"
                placeholder="Additional notes"
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingPayment ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingPayment(null);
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
              <th>Customer ID</th>
              <th>Amount</th>
              <th>Payment Mode</th>
              <th>Payment Status</th>
              <th>Bill Reference</th>
              <th>Payment Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan="8" className="no-data">No payments found</td>
              </tr>
            ) : (
              payments.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.id}</td>
                  <td>{payment.customerId}</td>
                  <td>${payment.amount}</td>
                  <td>{payment.paymentMode}</td>
                  <td>
                    <span className={`status-badge status-${payment.paymentStatus?.toLowerCase()}`}>
                      {payment.paymentStatus}
                    </span>
                  </td>
                  <td>{payment.billReference || 'N/A'}</td>
                  <td>{new Date(payment.paymentDate || payment.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button onClick={() => handleEdit(payment)} className="btn-edit">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(payment.id)} className="btn-delete">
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

export default Payments;

