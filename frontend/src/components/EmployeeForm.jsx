import { useState, useEffect } from 'react';

const DEPARTMENTS = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Other'];

const validate = (data) => {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) errors.email = 'Enter a valid email address';
  if (!data.role || data.role.trim() === '') errors.role = 'Role is required';
  if (!data.department) errors.department = 'Select a department';
  if (!data.salary || isNaN(data.salary) || Number(data.salary) < 0) errors.salary = 'Enter a valid salary (≥ 0)';
  return errors;
};

const EmployeeForm = ({ onClose, onSubmit, initialData, isLoading }) => {
  const isEdit = !!initialData;
  const [form, setForm] = useState({
    name: '', email: '', role: '', department: '', salary: '',
    phone: '', status: 'Active', joinDate: '',
    ...initialData,
    salary: initialData?.salary ?? '',
    joinDate: initialData?.joinDate ? initialData.joinDate.substring(0, 10) : '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => { const next = { ...e }; delete next[name]; return next; });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({ ...form, salary: Number(form.salary) });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {isEdit ? '✏️ Edit Employee' : '➕ Add Employee'}
          </h2>
          <button className="btn btn-secondary btn-icon" onClick={onClose} title="Close">✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name <span>*</span></label>
                <input name="name" className={`form-control ${errors.name ? 'error' : ''}`}
                  value={form.name} onChange={handleChange} placeholder="John Doe" />
                {errors.name && <div className="form-error">⚠ {errors.name}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Email <span>*</span></label>
                <input name="email" type="email" className={`form-control ${errors.email ? 'error' : ''}`}
                  value={form.email} onChange={handleChange} placeholder="john@company.com" />
                {errors.email && <div className="form-error">⚠ {errors.email}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Job Role <span>*</span></label>
                <input name="role" className={`form-control ${errors.role ? 'error' : ''}`}
                  value={form.role} onChange={handleChange} placeholder="e.g. Frontend Developer" />
                {errors.role && <div className="form-error">⚠ {errors.role}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Department <span>*</span></label>
                <select name="department" className={`form-control ${errors.department ? 'error' : ''}`}
                  value={form.department} onChange={handleChange}>
                  <option value="">Select department</option>
                  {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.department && <div className="form-error">⚠ {errors.department}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Salary (₹) <span>*</span></label>
                <input name="salary" type="number" min="0" className={`form-control ${errors.salary ? 'error' : ''}`}
                  value={form.salary} onChange={handleChange} placeholder="e.g. 75000" />
                {errors.salary && <div className="form-error">⚠ {errors.salary}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input name="phone" className="form-control" value={form.phone}
                  onChange={handleChange} placeholder="+91 9876543210" />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select name="status" className="form-control" value={form.status} onChange={handleChange}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Join Date</label>
                <input name="joinDate" type="date" className="form-control"
                  value={form.joinDate} onChange={handleChange} />
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? '⏳ Saving...' : isEdit ? '💾 Save Changes' : '➕ Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
