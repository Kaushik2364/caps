import React, { useEffect, useState } from 'react';
import { dunningService } from '../services/dunningService';
import './DunningRules.css';

const DunningRules = () => {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [formData, setFormData] = useState({
    ruleName: '',
    overdueDays: '',
    action: 'SEND_SMS',
    description: '',
  });

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    setLoading(true);
    try {
      const data = await dunningService.getAllRules();
      setRules(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching rules:', error);
      setRules([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const ruleData = {
        ...formData,
        overdueDays: parseInt(formData.overdueDays),
      };
      if (editingRule) {
        await dunningService.updateRule(editingRule.id, ruleData);
      } else {
        await dunningService.createRule(ruleData);
      }
      setShowForm(false);
      setEditingRule(null);
      setFormData({ ruleName: '', overdueDays: '', action: 'SEND_SMS', description: '' });
      fetchRules();
    } catch (error) {
      console.error('Error saving rule:', error);
      const errorMessage = error.message || 'Error saving rule. Please try again.';
      alert(errorMessage);
    }
  };

  const handleEdit = (rule) => {
    setEditingRule(rule);
    setFormData({
      ruleName: rule.ruleName || '',
      overdueDays: rule.overdueDays || '',
      action: rule.action || 'SEND_SMS',
      description: rule.description || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this rule?')) {
      try {
        await dunningService.deleteRule(id);
        fetchRules();
      } catch (error) {
        console.error('Error deleting rule:', error);
        const errorMessage = error.message || 'Error deleting rule. Please try again.';
        alert(errorMessage);
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <div className="loading-text">Loading rules...</div>
      </div>
    );
  }

  return (
    <div className="dunning-rules">
      <div className="page-header">
        <h1>Dunning Rules</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : 'Add Rule'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>{editingRule ? 'Edit Rule' : 'Add New Rule'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Rule Name</label>
                <input
                  type="text"
                  value={formData.ruleName}
                  onChange={(e) => setFormData({ ...formData, ruleName: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Overdue Days</label>
                <input
                  type="number"
                  value={formData.overdueDays}
                  onChange={(e) => setFormData({ ...formData, overdueDays: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Action</label>
              <select
                value={formData.action}
                onChange={(e) => setFormData({ ...formData, action: e.target.value })}
                required
              >
                <option value="SEND_SMS">Send SMS</option>
                <option value="SEND_EMAIL">Send Email</option>
                <option value="SUSPEND_SERVICE">Suspend Service</option>
                <option value="TERMINATE_SERVICE">Terminate Service</option>
              </select>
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
                {editingRule ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingRule(null);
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
              <th>Rule Name</th>
              <th>Overdue Days</th>
              <th>Action</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rules.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">No rules found</td>
              </tr>
            ) : (
              rules.map((rule) => (
                <tr key={rule.id}>
                  <td>{rule.id}</td>
                  <td>{rule.ruleName}</td>
                  <td>{rule.overdueDays}</td>
                  <td>{rule.action}</td>
                  <td>{rule.description}</td>
                  <td>
                    <button onClick={() => handleEdit(rule)} className="btn-edit">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(rule.id)} className="btn-delete">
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

export default DunningRules;

