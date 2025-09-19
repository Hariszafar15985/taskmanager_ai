import { toast } from "react-toastify";

function TaskList({ tasks, onToggle, onDelete }) {
    const confirmDelete = (task) => {
        toast(
            ({ closeToast }) => (
                <div>
                    <p className="mb-2">
                        Delete <strong>{task.title}</strong>?
                    </p>
                    <div className="d-flex justify-content-end">
                        <button
                            className="btn btn-sm btn-danger me-2"
                            onClick={() => {
                                onDelete(task);
                                closeToast();
                            }}
                        >
                            Yes, Delete
                        </button>
                        <button
                            className="btn btn-sm btn-secondary"
                            onClick={closeToast}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ),
            {
                autoClose: false,
                closeOnClick: false,
                closeButton: false,
                position: "top-center",
            }
        );
    };

    if (!tasks || tasks.length === 0) return <div>No tasks yet</div>;

    return (
        <>
            <div className="list-group">
                {tasks.map((t) => (
                    <div
                        key={t.id}
                        className="list-group-item d-flex justify-content-between align-items-start"
                    >
                        <div className="ms-2 me-auto">
                            <div
                                className="fw-bold"
                                style={{
                                    textDecoration: t.completed
                                        ? "line-through"
                                        : "none",
                                }}
                            >
                                {t.title}
                            </div>
                            <div className="small text-muted">{t.description}</div>
                            <div className="small text-muted">
                                Created:{" "}
                                {t.createdAt?.toDate
                                    ? new Date(t.createdAt.toDate()).toLocaleString()
                                    : "—"}
                            </div>
                        </div>
                        <div className="btn-group">
                            <button
                                className={`btn btn-sm ${t.completed
                                    ? "btn-success"
                                    : "btn-outline-success"
                                    }`}
                                onClick={() => onToggle(t)}
                            >
                                {t.completed ? "Completed" : "Mark"}
                            </button>
                            <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => confirmDelete(t)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

export default TaskList;
