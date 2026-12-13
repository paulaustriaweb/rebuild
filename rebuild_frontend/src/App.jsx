import { Routes, Route, Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Register from "./components/Register";
import Login from "./components/Login";
import Report from "./components/Report";
import { useState, useEffect } from "react";

// temporary page

function Placeholder({ title }) {
    return (
        <h2 className="text-xl font-semibold text-gray-800">
            {title} page (coming soon)
        </h2>
    );
}

function NavLink({ to, label }) {
    const location = useLocation();
    const active = location.pathname === to;

    return (
        <Link
        to={to}
        className={`px-3 py-2 text-sm font-medium rounded-md transition-all ${
            active
            ? "bg-primary text-white shadow-sm"
            : "text-gray-700 hover:text-primary hover:bg-gray-100"
        }`}
        >
            {label}
        </Link>
    );
}

export default function App() {

    const [user, setUser ] = useState(null);
    const [message, setMessage ] = useState("");

    // saving the username
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) return;
        try {
            const payload = JSON.parse(atob(token.split(".")[1]));
            if (payload.exp * 1000 < Date.now()) {
                localStorage.removeItem("token");
                return;
            }
            setUser({
                user_id: payload.user_id,
                username: payload.username,
                email: payload.email,
                role: payload.role,
            });
        } catch {
            localStorage.removeItem("token");
        }
    }, []);

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(""), 3000);
        return () => clearTimeout(timer);
    }, [message]);

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUser(null);
        navigate("/login", { replace: true });
    };

    // guest button
    const handleGuestLogin = () => {
        localStorage.removeItem("token");
        setUser(null);
        navigate("/reports", { replace: true });
    };
    
    return (
        <div className="min-h-dvh flex flex-col bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200">
            <Header />
            <main className="max-w-[1100px] w-full mx-auto mt-10 mb-12 px-6 sm:px-10 py-8 rounded-2xl min-h-[400px] bg-white/95 backdrop-blur-sm shadow-lg ring-1 ring-gray-200">
                <nav className="flex flex-wrap items-center gap-3 border-b border-gray-200 pb-3">
                    {!user && <NavLink to="/login" label="Login" />}
                    {!user && <NavLink to="/register" label="Register" />}
                    {user && <NavLink to="/report" label="Report" />}
                    <NavLink to="/reports" label="View Reports" />
                    {user && <NavLink to="/myreports" label="My Reports" />}
                    {user?.role === "admin" && <NavLink to="/admin" label="Admin" />}
                   
                    {user &&(
                       <div className="ml-auto flex items-center gap-3">
                       <span className="ml-auto text-sm text-gray-600">
                            Hi, {user.username}
                        </span>
                        <button
                        type="button"
                        onClick={handleLogout}
                        className="px-3 py-2 text-sm font-medium rounded-md text-red-600 hover:bg-red-50 transition-all"
                        >
                            Logout
                        </button>
                       </div>
                    )}
                </nav>
                
                {message && (
                    <p role="alert" className="mt-4 rounded-md bg-blue-50 px-4 py-2 text-sm text-blue-700">
                        {message}
                    </p>
                )}
                <div className="mt-8">
                    <Routes>
                        <Route path="/" element={<Navigate to="/login" replace />} />
                        <Route path="/login" element={<Login setUser={setUser} setMessage={setMessage} onGuestLogin={handleGuestLogin} />} />
                        <Route path="/register" element={<Register setMessage={setMessage} />} />
                        <Route path="/report" element={<Report setMessage={setMessage} />} />
                        <Route path="/reports" element={<Placeholder title="View Reports" />} />
                        <Route path="/myreports" element={<Placeholder title="My Reports" />} />
                        <Route path="/admin" element={<Placeholder title="Admin" />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}