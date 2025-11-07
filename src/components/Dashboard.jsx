import React, { useEffect, useState } from 'react';
import { customerService } from '../services/customerService';
import { paymentService } from '../services/paymentService';
import { dunningService } from '../services/dunningService';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    customers: 0,
    payments: 0,
    rules: 0,
    events: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const [customers, payments, rules, events] = await Promise.all([
          customerService.getAll().catch(() => []),
          paymentService.getAll().catch(() => []),
          dunningService.getAllRules().catch(() => []),
          dunningService.getAllEvents().catch(() => []),
        ]);

        setStats({
          customers: Array.isArray(customers) ? customers.length : 0,
          payments: Array.isArray(payments) ? payments.length : 0,
          rules: Array.isArray(rules) ? rules.length : 0,
          events: Array.isArray(events) ? events.length : 0,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        setStats({ customers: 0, payments: 0, rules: 0, events: 0 });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <div className="loading-text">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Customers</h3>
          <p className="stat-number">{stats.customers}</p>
        </div>
        <div className="stat-card">
          <h3>Payments</h3>
          <p className="stat-number">{stats.payments}</p>
        </div>
        <div className="stat-card">
          <h3>Dunning Rules</h3>
          <p className="stat-number">{stats.rules}</p>
        </div>
        <div className="stat-card">
          <h3>Events</h3>
          <p className="stat-number">{stats.events}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

