import React from 'react';
import styles from '../../app/work-items/ItemDetail.module.css';

export default function ActionModal({
    showModal,
    setShowModal,
    reason,
    setReason,
    handleActionWithReason,
    actionLoading
}) {
    if (!showModal) return null;

    return (
        <div className={styles.modal}>
            <div className={styles.modalContent}>
                <h2>{showModal === 'block' ? 'Block Work Item' : 'Request Rework'}</h2>
                <p>Please providing a reason for this action:</p>
                <textarea
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Enter reason here..."
                />
                <div className={styles.modalActions}>
                    <button
                        onClick={() => { setShowModal(null); setReason(''); }}
                        className={`${styles.actionButton} ${styles.secondaryBtn}`}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleActionWithReason}
                        disabled={actionLoading}
                        className={`${styles.actionButton} ${showModal === 'block' ? styles.dangerBtn : styles.primaryBtn}`}
                    >
                        {actionLoading ? 'Processing...' : 'Confirm'}
                    </button>
                </div>
            </div>
        </div>
    );
}
