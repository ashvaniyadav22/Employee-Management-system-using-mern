import { useEffect, useState } from 'react';
import { getStats } from '../services/employeeService';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStats()
      .then((res) => setStats(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-description">An overview of your workforce</p>
      </div>

      {loading ? (
        <div className="loading-overlay"><div className="spinner" /></div>
      ) : (
        <>
          <div className="stats-grid">
            <StatCard icon="👥" label="Total Employees" value={stats?.total ?? 0} color="blue" />
            <StatCard icon="✅" label="Active" value={stats?.active ?? 0} color="green" />
            <StatCard icon="❌" label="Inactive" value={stats?.inactive ?? 0} color="red" />
            <StatCard icon="💰" label="Avg Salary" value={fmt(stats?.avgSalary ?? 0)} color="yellow" />
          </div>

          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="section-header">
              <div>
                <div className="section-title" style={{ fontSize: '1.05rem' }}>
                  🏢 Employees by Department
                </div>
              </div>
              <Link to="/employees" className="btn btn-secondary" style={{ fontSize: '0.82rem' }}>
                View All →
              </Link>
            </div>
            {stats?.byDepartment?.length ? (
              <div className="dept-grid">
                {stats.byDepartment.map((d) => (
                  <div key={d._id} className="dept-item">
                    <div className="dept-name">{d._id}</div>
                    <div className="dept-count">{d.count}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">📂</div>
                <h3>No data yet</h3>
                <p>Add some employees to see department stats.</p>
                <Link to="/employees" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                  ➕ Add Employees
                </Link>
              </div>
            )}
          </div>

          <div className="card" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(6,182,212,0.05))', border: '1px solid rgba(99,102,241,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontWeight: 700, marginBottom: '0.3rem' }}>👋 Manage Your Team</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Add, edit, or remove employees in your organization.</p>
              </div>
              <Link to="/employees" className="btn btn-primary">
                Go to Employees →
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
