import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import {
  getEmployees, createEmployee, updateEmployee, deleteEmployee,
} from '../services/employeeService';
import EmployeeForm from '../components/EmployeeForm';
import ConfirmModal from '../components/ConfirmModal';

const DEPARTMENTS = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Other'];

const getInitials = (name) => name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase();

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchEmployees = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const res = await getEmployees({ search, department, status, page, limit: 8 });
      setEmployees(res.data.data);
      setPagination({ page: res.data.page, pages: res.data.pages, total: res.data.total });
    } catch (err) {
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, [search, department, status]);

  useEffect(() => {
    const timer = setTimeout(() => fetchEmployees(1), 300);
    return () => clearTimeout(timer);
  }, [fetchEmployees]);

  const handleCreate = async (data) => {
    setActionLoading(true);
    try {
      await createEmployee(data);
      toast.success('Employee added successfully! 🎉');
      setShowForm(false);
      fetchEmployees(1);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add employee');
    } finally { setActionLoading(false); }
  };

  const handleUpdate = async (data) => {
    setActionLoading(true);
    try {
      await updateEmployee(editData._id, data);
      toast.success('Employee updated successfully! ✅');
      setEditData(null);
      fetchEmployees(pagination.page);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update employee');
    } finally { setActionLoading(false); }
  };

  const handleDelete = async () => {
    setActionLoading(true);
    try {
      await deleteEmployee(deleteTarget._id);
      toast.success('Employee removed successfully');
      setDeleteTarget(null);
      fetchEmployees(1);
    } catch (err) {
      toast.error('Failed to delete employee');
    } finally { setActionLoading(false); }
  };

  const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Employees</h1>
        <p className="page-description">Manage your entire workforce in one place</p>
      </div>

      <div className="toolbar">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            className="form-control search-input"
            placeholder="Search by name, email, or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="form-control filter-select"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">All Departments</option>
          {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select
          className="form-control filter-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button
          className="btn btn-primary"
          id="add-employee-btn"
          onClick={() => { setEditData(null); setShowForm(true); }}
        >
          ➕ Add Employee
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div className="loading-overlay"><div className="spinner" /></div>
        ) : employees.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🧑‍💼</div>
            <h3>No Employees Found</h3>
            <p>Try adjusting your search or add a new employee.</p>
            <button className="btn btn-primary" style={{ marginTop: '1rem' }}
              onClick={() => { setEditData(null); setShowForm(true); }}>
              ➕ Add First Employee
            </button>
          </div>
        ) : (
          <>
            <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Status</th>
                    <th>Join Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp) => (
                    <tr key={emp._id}>
                      <td>
                        <div className="employee-cell">
                          <div className="avatar">{getInitials(emp.name)}</div>
                          <div>
                            <div className="employee-name">{emp.name}</div>
                            <div className="employee-email">{emp.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>{emp.role}</td>
                      <td><span className="badge badge-dept">{emp.department}</span></td>
                      <td style={{ fontWeight: 600 }}>{fmt(emp.salary)}</td>
                      <td>
                        <span className={`badge badge-${emp.status.toLowerCase()}`}>
                          {emp.status === 'Active' ? '● ' : '○ '}{emp.status}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-muted)' }}>
                        {emp.joinDate ? new Date(emp.joinDate).toLocaleDateString('en-IN') : '—'}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            className="btn btn-success btn-icon"
                            title="Edit employee"
                            onClick={() => { setEditData(emp); setShowForm(true); }}
                          >✏️</button>
                          <button
                            className="btn btn-danger btn-icon"
                            title="Delete employee"
                            onClick={() => setDeleteTarget(emp)}
                          >🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {pagination.pages > 1 && (
              <div className="pagination">
                <span className="pagination-info">
                  Showing {employees.length} of {pagination.total} employees
                </span>
                <div className="pagination-controls">
                  <button
                    className="page-btn"
                    onClick={() => fetchEmployees(pagination.page - 1)}
                    disabled={pagination.page === 1}
                  >‹</button>
                  {[...Array(pagination.pages)].map((_, i) => (
                    <button
                      key={i}
                      className={`page-btn ${pagination.page === i + 1 ? 'active' : ''}`}
                      onClick={() => fetchEmployees(i + 1)}
                    >{i + 1}</button>
                  ))}
                  <button
                    className="page-btn"
                    onClick={() => fetchEmployees(pagination.page + 1)}
                    disabled={pagination.page === pagination.pages}
                  >›</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {showForm && (
        <EmployeeForm
          initialData={editData}
          onClose={() => { setShowForm(false); setEditData(null); }}
          onSubmit={editData ? handleUpdate : handleCreate}
          isLoading={actionLoading}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete Employee"
          message={`Are you sure you want to remove "${deleteTarget.name}" from the system? This action cannot be undone.`}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
          isLoading={actionLoading}
        />
      )}
    </div>
  );
};

export default EmployeeList;
