import { useState } from "react";
import { toast } from "react-toastify";

function TaskForm({ onAdd, user }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return toast.warn("Add a title");
        await onAdd({ title: title.trim(), description: description.trim() });
        setTitle("");
        setDescription("");
    };

    return (
        <form onSubmit={submit}>
            <div className="mb-2">
                <label className="form-label">Title</label>
                <input className="form-control" value={title} onChange={e => setTitle(e.target.value)} placeholder="Task name" />
            </div>
            <div className="mb-2">
                <label className="form-label">Description</label>
                <textarea
                    className="form-control"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Optional description"
                    rows={3}
                />
            </div>
            <div className="d-flex justify-content-end">
                <button className="btn btn-secondary me-2" type="button" onClick={() => { setTitle(""); setDescription(""); }}>Clear</button>
                <button className="btn btn-primary" type="submit" disabled={!user}>Add Task</button>
            </div>
            {!user && <small className="text-muted">Sign in to save tasks to your account</small>}
        </form>
    );
}

export default TaskForm;
