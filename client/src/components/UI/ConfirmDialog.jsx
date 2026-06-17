import { HiOutlineExclamationTriangle } from 'react-icons/hi2';
import Modal from './Modal';
import './ConfirmDialog.css';

function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, loading }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title || 'Confirm Action'} size="sm">
      <div className="confirm-dialog">
        <div className="confirm-dialog__icon">
          <HiOutlineExclamationTriangle />
        </div>
        <p className="confirm-dialog__message">
          {message || 'Are you sure you want to proceed? This action cannot be undone.'}
        </p>
        <div className="confirm-dialog__actions">
          <button className="btn btn-secondary" onClick={onClose} disabled={loading}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? (
              <>
                <span className="spinner spinner-sm" />
                Deleting...
              </>
            ) : (
              'Delete'
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
