import { useState } from "react";
import { useNavigate }  from "react-router-dom";
import { API_URL } from "../config";

// state and handleChange
export default function Login({setUser, setMessage, onGuestLogin}) {
const [form, setForm] = useState({ username: "", password: "" });
const [loading, setLoading] = useState(false);
const navigate = useNavigate();

const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
};

const resetForm = () => setForm({ username: "", password: ""});

// login handle
const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
        const res = await fetch (`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                usernameOrEmail: form.username,
                password: form.password,
            }),
        });

        let data = null;
        try {
            data = await res.json();
        } catch {
            /* no-op */
        }

        if (!res.ok) {
            setMessage(data?.error || "Login failed.");
            setLoading(false);
            return;
        }

        const token = data?.token;
        if (token) localStorage.setItem("token", token);

        let payload = data?.user;
        if (!payload && token) {
            try {
                payload = JSON.parse(atob(token.split(".")[1] || ""));
            } catch {
                // ignore
            }
        }

        if (!payload) {
            setMessage("Login succeeded but user payload missing.");
            setLoading(false);
            return;
        }

        setUser({
            user_id: payload.userid,
            username: payload.username,
            email: payload.email,
            role: payload.role,
        });

        // sucess, reset, redirect
        setMessage("Login successfully!");
        resetForm();

        navigate(payload.role === "admin" ? "/admin" : "/reports", { replace: true });
    } catch {
        setMessage("Error connecting to the server.");
    } finally {
        setLoading(false);
    }
};

// the frontend rendering

return (
    <section className="flex justify-center items-center min-h-[calc(100vh-180px)] px-4 bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200">
        <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 sm:p-10 border border-gray-100
        transition-all duration-300 hover:shadow-xl focus-within:shadow-xl"
        aria-label="Login form"
        >
            <header className="text-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
                    Welcome Back
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    Sign in to continue the Lost &amp; Found System
                </p>
            </header>

            <div className="space-y-4">
                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                        Username or Email
                    </label>
                    <input 
                    id="username"
                    name="username"
                    type="text"
                    value={form.username}
                    onChange={handleChange}
                    required
                    autoComplete="username"
                    placeholder="Enter your username or email"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-[15px]
                    placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600
                    transition-all duration-150"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                    </label>
                    <input 
                    id="password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-[15px]
                    placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600
                    transition-all duration-150"
                    />
                </div>
            </div>

            <div className="mt-6 space-y-3">
                <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-md font-semibold text-white bg-blue-600 hover:bg-blue-700
                shadow-md hover:shadow-lg transition-all duration-200
                disabled:opacity-70 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                {loading ? "Logging in..." : "Login"}
                </button>

                <button
                type="button"
                onClick={onGuestLogin}
                disabled={loading}
                className="w-full py-2.5 rounded-md font-medium border border-amber-400 bg-amber-50 text-amber-700
              hover:bg-amber-100 hover:border-amber-300 transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-amber-400 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    Continue as Guest
                </button>
            </div>

            <footer className="text-center mt-6 text-sm text-gray-500">
                Need an account?{" "}
                <button
                type="button"
                onClick={() => navigate('/register')}
                className="text-blue-600 hover:underline font-medium"
                >
                    Register here
                </button>
            </footer>
        </form>
    </section>
);

}