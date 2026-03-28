import '../styles/SubmissionModal.css'

interface SubmissionModalProps {
  sender: string
  message: string
  onClose: () => void
}

export default function SubmissionModal({ sender, message, onClose }: SubmissionModalProps) {
  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-icon" aria-hidden="true">✉️</span>
          <h2 className="modal-title" id="modal-title">Message Received!</h2>
        </div>
        <div className="modal-body">
          <div className="modal-field">
            <span className="modal-label">From</span>
            <p className="modal-value">{sender}</p>
          </div>
          <div className="modal-divider" />
          <div className="modal-field">
            <span className="modal-label">Message</span>
            <p className="modal-value modal-message">{message}</p>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
