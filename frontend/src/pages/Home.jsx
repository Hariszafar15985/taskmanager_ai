import { useEffect, useState } from "react";
import {
    auth,
    db,
    signInWithGoogle,
    signOutUser,
    onAuthStateChanged,
    collection,
    query,
    where,
    addDoc,
    onSnapshot,
    orderBy,
    serverTimestamp,
    doc,
    updateDoc,
    deleteDoc
} from "../firebase";
import { toast } from "react-toastify";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import Header from "../layout/Header";
import AISuggestionModal from "../components/AISuggestionModal";

function Home() {
    const [user, setUser] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loadingTasks, setLoadingTasks] = useState(true);
    const [loadingSuggestionId, setLoadingSuggestionId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [suggestion, setSuggestion] = useState("");

    useEffect(() => {
        const unsubAuth = onAuthStateChanged(auth, (u) => {
            setUser(u);
        });
        return () => unsubAuth();
    }, []);

    useEffect(() => {
        if (!user) {
            setTasks([]);
            setLoadingTasks(false);
            return;
        }
        setLoadingTasks(true);
        const tasksCol = collection(db, "tasks");
        const q = query(tasksCol, where("uid", "==", user.uid), orderBy("createdAt", "desc"));
        const unsub = onSnapshot(q, (snapshot) => {
            const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
            setTasks(items);
            setLoadingTasks(false);
        }, (err) => {
            console.error("tasks snapshot error", err);
            setLoadingTasks(false);
        });

        return () => unsub();
    }, [user]);

    const handleAddTask = async ({ title, description }) => {
        if (!user) return toast.error("Please sign in");
        const tasksCol = collection(db, "tasks");
        await addDoc(tasksCol, {
            title,
            description,
            completed: false,
            uid: user.uid,
            createdAt: serverTimestamp()
        });
    };

    const toggleComplete = async (task) => {
        const ref = doc(db, "tasks", task.id);
        await updateDoc(ref, { completed: !task.completed });
    };

    const removeTask = async (task) => {
        const ref = doc(db, "tasks", task.id);
        await deleteDoc(ref);
    };

    const getSuggestion = async (task) => {
        if (loadingSuggestionId === task.id) return;
        setLoadingSuggestionId(task.id);

        toast.promise(
            new Promise(async (resolve, reject) => {
                try {
                    const res = await fetch("/api/suggest", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ title: task.title, description: task.description }),
                    });

                    if (res.ok) {
                        const data = await res.json();
                        setSuggestion(data.text);
                        setShowModal(true);
                        resolve(); // ✅ Let toast know it succeeded
                    } else {
                        setSuggestion("No AI server configured. See README to enable.");
                        reject(new Error("AI server not configured"));
                    }
                } catch (err) {
                    console.error("AI Suggestion Error:", err);
                    setSuggestion("AI server not reachable.");
                    reject(err); // ✅ Let toast know it failed
                } finally {
                    setLoadingSuggestionId(null);
                }
            }),
            {
                loading: "Suggesting...",
                success: "Suggestion ready!",
                error: "Failed to load suggestion",
            }
        );
    };


    return (
        <div className={`container py-4 ${!user ? "grayscale-page" : ""}`}>
            <Header user={user} onSignIn={signInWithGoogle} onSignOut={signOutUser} />
            <div className="row mt-4">
                <div className="col-lg-6">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5 className="card-title">Add Task</h5>
                            <TaskForm onAdd={handleAddTask} user={user} />
                        </div>
                    </div>

                    <div className="mt-3 card shadow-sm">
                        <div className="card-body">
                            <h5 className="card-title">Your Tasks</h5>
                            {loadingTasks ? (
                                <div>Loading...</div>
                            ) : (
                                <TaskList
                                    tasks={tasks}
                                    onToggle={toggleComplete}
                                    onDelete={removeTask}
                                />
                            )}
                        </div>
                    </div>
                </div>

                <div className="col-lg-6">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5 className="card-title">Task Summary / AI Tip</h5>
                            <p className="text-muted">
                                Click the "✨ Suggest" button in any task to request an AI-generated tip or message.
                            </p>
                            <ul className="list-group">
                                {tasks.length === 0 ? (
                                    <li className="list-group-item">No tasks yet</li>
                                ) : (
                                    tasks.slice(0, 5).map(task => (
                                        <li key={task.id} className="list-group-item">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <strong>{task.title}</strong>
                                                    <div className="text-muted small">{task.description}</div>
                                                </div>
                                                <button
                                                    className="btn btn-sm btn-outline-secondary"
                                                    type="button"
                                                    disabled={loadingSuggestionId === task.id}
                                                    onClick={() => getSuggestion(task)}
                                                >
                                                    {loadingSuggestionId === task.id ? "⏳ Loading..." : "✨ Suggest"}
                                                </button>
                                            </div>
                                        </li>
                                    ))
                                )}
                            </ul>
                        </div>
                    </div>
                </div>

                <AISuggestionModal
                    show={showModal}
                    onClose={() => setShowModal(false)}
                    suggestion={suggestion}
                />
            </div>
        </div>
    );
}

export default Home;
