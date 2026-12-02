
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";
const API_URL = import.meta.env.VITE_API_URL;

function Register() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await axios.post(
                `${API_URL}/api/auth/register`,
                {
                    email,
                    password
                }
            );

            alert("Account created successfully!");
            navigate("/login");

        } catch (error: any) {
            alert(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <h2>Create Account</h2>

            <form onSubmit={handleRegister}>

                <label>Email</label>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                />

                <button type="submit">
                    Register
                </button>

            </form>

            <p className="auth-link">
                Already have an account? <Link to="/login">Login</Link>
            </p>

        </div>
    );
}

export default Register;
