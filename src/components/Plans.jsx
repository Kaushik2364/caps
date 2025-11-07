import React, { useEffect, useState } from 'react';
import { planService } from '../services/planService';
import './Plans.css';

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    monthlyCharge: '',
    validityDays: '',
    description: '',
    billingType: 'PREPAID',
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const data = await planService.getAll();
      setPlans(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching plans:', error);
      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const planData = {
        ...formData,
        monthlyCharge: parseFloat(formData.monthlyCharge),
        validityDays: parseInt(formData.validityDays),
      };
      if (editingPlan) {
        await planService.update(editingPlan.id, planData);
      } else {
        await planService.create(planData);
      }
      setShowForm(false);
      setEditingPlan(null);
      setFormData({ name: '', monthlyCharge: '', validityDays: '', description: '', billingType: 'PREPAID' });
      fetchPlans();
    } catch (error) {
      console.error('Error saving plan:', error);
      const errorMessage = error.message || 'Error saving plan. Please try again.';
      alert(errorMessage);
    }
  };

  const handleEdit = (plan) => {
    setEditingPlan(plan);
    setFormData({
      name: plan.name || '',
      monthlyCharge: plan.monthlyCharge || '',
      validityDays: plan.validityDays || '',
      description: plan.description || '',
      billingType: plan.billingType || 'PREPAID',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      try {
        await planService.delete(id);
        fetchPlans();
      } catch (error) {
        console.error('Error deleting plan:', error);
        const errorMessage = error.message || 'Error deleting plan. Please try again.';
        alert(errorMessage);
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <div className="loading-text">Loading plans...</div>
      </div>
    );
  }

  return (
    <div className="plans">
      <div className="page-header">
        <h1>Plans</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : 'Add Plan'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>{editingPlan ? 'Edit Plan' : 'Add New Plan'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Monthly Charge</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.monthlyCharge}
                  onChange={(e) => setFormData({ ...formData, monthlyCharge: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Validity Days</label>
                <input
                  type="number"
                  value={formData.validityDays}
                  onChange={(e) => setFormData({ ...formData, validityDays: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Billing Type</label>
                <select
                  value={formData.billingType}
                  onChange={(e) => setFormData({ ...formData, billingType: e.target.value })}
                  required
                >
                  <option value="PREPAID">Prepaid</option>
                  <option value="POSTPAID">Postpaid</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows="4"
                required
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingPlan ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingPlan(null);
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="plans-grid">
        {plans.length === 0 ? (
          <div className="no-data">No plans found</div>
        ) : (
          plans.map((plan) => (
            <div key={plan.id} className="plan-card">
              <h3>{plan.name}</h3>
              <p className="plan-price">${plan.monthlyCharge}</p>
              <p className="plan-details">
                <span>Validity: {plan.validityDays} days</span>
                <span>Type: {plan.billingType}</span>
              </p>
              <p className="plan-description">{plan.description}</p>
              <div className="plan-actions">
                <button onClick={() => handleEdit(plan)} className="btn-edit">
                  Edit
                </button>
                <button onClick={() => handleDelete(plan.id)} className="btn-delete">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Plans;

