import { useEffect, useRef } from "react";

const AISuggestionModal = ({ show, onClose, suggestion }) => {
    const modalRef = useRef(null);

    useEffect(() => {
        if (!modalRef.current) return;
        const modalEl = modalRef.current;
        const modal = new bootstrap.Modal(modalEl);

        if (show) {
            modal.show();
        } else {
            modal.hide();
        }

        return () => modal.hide();
    }, [show]);

    return (
        <div
            className="modal fade"
            ref={modalRef}
            tabIndex="-1"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">AI Suggestion</h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body" style={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}>
                        <p>{suggestion}</p>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AISuggestionModal;
