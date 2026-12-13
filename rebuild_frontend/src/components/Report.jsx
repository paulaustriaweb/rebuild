import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

export default function Report({ setMessage }) {
const navigate = useNavigate();

const [form, setForm] = useState({
    type: "lost",
    title: "",
    description: "",
    item_category: "",
    location: "",
    date_event: "",
});

const [loading, setLoading] = useState(false);

const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
};

const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.title.trim() || !form.description.trim() || !form.location.trim() || !form.date_event) {
        setMessage("All required fields must be filled out.");
        return;
    }

setLoading(true);

try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/reports`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
    });

    let data = null; //palalagyan ng message ng backend server
    try {
        data = await res.json(); // tatangalin ung string quotation para mabasa ung error
    } catch {
        // no op
    }

    if (!res.ok) {
        setMessage(data?.error || "Failed to submit report.");
        return;
    }

    setMessage("Report submitted successfully!");
    navigate("/reports");

} catch {
    setMessage("Error connecting to the server.");
} finally {
    setLoading(false);
}
};

// rendering the frontend
return (
    <section className="flex justify-center items-center min-h[calc(100vh-180px)] px-4">
        <form
        onSubmit={handleSubmit}
        aria-label="Report form"
        className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 border border-gray-100 space-y-4">
            <h1 className="text-2xl font-bold text-gray-800 text-center">
                Report an Item
            </h1>
            <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                    Type*
                </label>
                <select
                id="type"
                name="type"
                value={form.type}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-600">
                    <option value="lost">Lost</option>
                    <option value="found">Found</option>
                </select>
            </div>
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Item*
                </label>
                <input
                id="title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="Black leather wallet"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-[15px]
                placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600
                transition-all duration-150"
                />
            </div>
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Description*
                </label>
                <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Color, brand, marks, what was inside"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-[15px]
                placeholder-gray-400 focus:outline focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all duration-150"
                />
            </div>
            <div>
                <label htmlFor="item_category" className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                </label>
                <input
                id="item_category"
                name="item_category"
                type="text"
                value={form.item_category}
                onChange={handleChange}
                placeholder="e.g Wallet, Bag. Cellphone"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-[15px]
                placeholder-gray-400 focus:outline focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all duration-150"
                />
            </div>
            <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                    Location*
                </label>
                <input
                id="location"
                name="location"
                type="text"
                value={form.location}
                onChange={handleChange}
                required
                placeholder="PUP-SJ room 203"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-[15px]
                placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all duration-150"
                />
            </div>
            <div>
                <label htmlFor="date_event" className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Event*
                </label>
                <input 
                id="date_event"
                name="date_event"
                type="date"
                value={form.date_event}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-[15px]
                focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all duration-150"
                />
            </div>
            <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-md font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
            {loading ? "Submitting..." : "Submit Report"}
            </button>
        </form>
    </section>
);
}