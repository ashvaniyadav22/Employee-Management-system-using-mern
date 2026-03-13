const ConfirmModal = ({ title, message, onConfirm, onClose, isLoading }) => {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal confirm-modal">
        <div className="modal-body" style={{ textAlign: 'center', paddingTop: '2rem' }}>
          <div className="confirm-icon">🗑️</div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{title}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{message}</p>
        </div>
        <div className="modal-footer" style={{ justifyContent: 'center', paddingBottom: '1.75rem' }}>
          <button className="btn btn-secondary" onClick={onClose} disabled={isLoading}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={isLoading}>
            {isLoading ? '⏳ Deleting...' : '🗑️ Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
