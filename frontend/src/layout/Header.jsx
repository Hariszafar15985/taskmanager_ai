import { FcGoogle } from "react-icons/fc";

function Header({ user, onSignIn, onSignOut }) {
    return (
        <nav className="d-flex justify-content-between align-items-center">
            <div>
                <h2 className="h4">Task Manager</h2>
            </div>

            <div>
                {user ? (
                    <div className="d-flex align-items-center">
                        <img src={user.photoURL} alt="avatar" style={{ width: 36, height: 36, borderRadius: '50%' }} className="me-2" />
                        <div className="me-3">
                            <div>{user.displayName}</div>
                            <small className="text-muted">{user.email}</small>
                        </div>
                        <button className="btn btn-outline-danger btn-sm" onClick={() => onSignOut()}>
                            Sign out
                        </button>
                    </div>
                ) : (
                    <button
                        className="btn btn-light border d-flex align-items-center gap-2 google-login-btn"
                        style={{
                            fontWeight: "500",
                            padding: "0.5rem 1rem",
                            borderRadius: "8px",
                        }}
                        onClick={onSignIn}
                    >
                        <FcGoogle size={20} />
                        <span>Sign in with Google</span>
                    </button>
                )}
            </div>
        </nav>
    );
}

export default Header;
