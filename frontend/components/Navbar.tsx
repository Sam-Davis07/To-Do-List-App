import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <h2>Todo App</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/add-task">Add Task</Link>
                <button onClick={handleLogout}>Logout</button>
            </div>
        </nav>
    );
}

export default Navbar;