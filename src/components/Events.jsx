import React, { useEffect, useState } from 'react';
import { dunningService } from '../services/dunningService';
import { customerService } from '../services/customerService';
import './Events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customerId: '',
    paymentId: '',
    eventType: 'OVERDUE_PAYMENT',
    remarks: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [eventsData, customersData] = await Promise.all([
        dunningService.getAllEvents().catch(() => []),
        customerService.getAll().catch(() => []),
      ]);
      setEvents(Array.isArray(eventsData) ? eventsData : []);
      setCustomers(Array.isArray(customersData) ? customersData : []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setEvents([]);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const eventData = {
        ...formData,
        customerId: parseInt(formData.customerId),
        paymentId: formData.paymentId ? parseInt(formData.paymentId) : null,
      };
      await dunningService.recordEvent(eventData);
      setShowForm(false);
      setFormData({ customerId: '', paymentId: '', eventType: 'OVERDUE_PAYMENT', remarks: '' });
      fetchData();
    } catch (error) {
      console.error('Error creating event:', error);
      const errorMessage = error.message || 'Error creating event. Please try again.';
      alert(errorMessage);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <div className="loading-text">Loading events...</div>
      </div>
    );
  }

  return (
    <div className="events">
      <div className="page-header">
        <h1>Dunning Events</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : 'Record Event'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>Record New Event</h2>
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
            <div className="form-group">
              <label>Payment ID (Optional)</label>
              <input
                type="number"
                value={formData.paymentId}
                onChange={(e) => setFormData({ ...formData, paymentId: e.target.value })}
                placeholder="Leave empty if not applicable"
              />
            </div>
            <div className="form-group">
              <label>Event Type</label>
              <select
                value={formData.eventType}
                onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                required
              >
                <option value="OVERDUE_PAYMENT">Overdue Payment</option>
                <option value="REMINDER_SENT">Reminder Sent</option>
                <option value="PAYMENT_RECEIVED">Payment Received</option>
                <option value="SERVICE_SUSPENDED">Service Suspended</option>
                <option value="SERVICE_TERMINATED">Service Terminated</option>
              </select>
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
              <button type="submit" className="btn-primary">Create</button>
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
              <th>Payment ID</th>
              <th>Event Type</th>
              <th>Remarks</th>
              <th>Event Time</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">No events found</td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event.id}>
                  <td>{event.id}</td>
                  <td>{event.customerId}</td>
                  <td>{event.paymentId || 'N/A'}</td>
                  <td>{event.eventType}</td>
                  <td>{event.remarks}</td>
                  <td>{new Date(event.eventTime || event.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Events;

