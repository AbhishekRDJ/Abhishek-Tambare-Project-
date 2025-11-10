import { useEffect, useState } from "react";
import { getFeedbacks, deleteFeedback } from "../api/feedbackApi";
import ConfirmModal from "./ConfirmModal";
import { toast } from "react-toastify";

export default function FeedbackList({ onEdit, refreshTrigger }) {
    const [feedbacks, setFeedbacks] = useState([]);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("dateSubmitted");
    const [loading, setLoading] = useState(true);
    const [deleteId, setDeleteId] = useState(null);

    // Auto-load when search or sort changes
    useEffect(() => {
        const timer = setTimeout(() => {
            loadFeedbacks();
        }, 500); // Debounce search

        return () => clearTimeout(timer);
    }, [search, sort, refreshTrigger]);

    async function loadFeedbacks() {
        try {
            setLoading(true);
            const res = await getFeedbacks(`?q=${search}&sortBy=${sort}&order=desc`);
            if (res.success) {
                setFeedbacks(res.data);
            } else {
                toast.error("Failed to load feedbacks");
            }
        } catch (error) {
            toast.error("Network error loading feedbacks");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        try {
            const res = await deleteFeedback(id);
            if (res.success) {
                toast.success("Feedback deleted");
                loadFeedbacks();
            } else {
                toast.error("Error deleting feedback");
            }
        } catch (error) {
            toast.error("Network error deleting feedback");
            console.error(error);
        } finally {
            setDeleteId(null);
        }
    }

    const renderStars = (rating) => {
        return (
            <div className="flex justify-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                    <span
                        key={star}
                        className={star <= rating ? "text-yellow-400" : "text-gray-300"}
                    >
                        ★
                    </span>
                ))}
            </div>
        );
    };

    return (
        <div className="bg-white shadow-md p-6 rounded-xl">
            <h2 className="mb-4 font-semibold text-xl">📝 All Feedback</h2>

            <div className="flex flex-wrap gap-3 mb-4">
                <input
                    type="text"
                    placeholder="🔍 Search course or student..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 min-w-[200px]"
                />
                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                    <option value="dateSubmitted">📅 Newest First</option>
                    <option value="rating">⭐ Highest Rating</option>
                </select>
                <button
                    onClick={loadFeedbacks}
                    disabled={loading}
                    className="bg-gray-200 hover:bg-gray-300 disabled:opacity-50 px-4 py-2 rounded-lg transition"
                >
                    {loading ? "⏳" : "🔄"} Refresh
                </button>
            </div>

            {loading ? (
                <div className="py-8 text-center">
                    <div className="inline-block border-blue-600 border-b-2 rounded-full w-8 h-8 animate-spin"></div>
                    <p className="mt-2 text-gray-600">Loading feedbacks...</p>
                </div>
            ) : feedbacks.length === 0 ? (
                <div className="py-8 text-gray-500 text-center">
                    <p className="mb-2 text-4xl">📭</p>
                    <p>No feedbacks found.</p>
                    {search && <p className="mt-1 text-sm">Try adjusting your search.</p>}
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="p-3 border text-left">Course</th>
                                <th className="p-3 border text-left">Student</th>
                                <th className="p-3 border text-center">Rating</th>
                                <th className="p-3 border text-left">Comment</th>
                                <th className="p-3 border text-center">Date</th>
                                <th className="p-3 border text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {feedbacks.map((fb) => (
                                <tr key={fb._id} className="hover:bg-gray-50 transition">
                                    <td className="p-3 border font-medium">{fb.courseName}</td>
                                    <td className="p-3 border">{fb.studentName}</td>
                                    <td className="p-3 border">
                                        {renderStars(fb.rating)}
                                        <div className="mt-1 text-gray-500 text-xs text-center">
                                            {fb.rating}/5
                                        </div>
                                    </td>
                                    <td className="p-3 border max-w-xs">
                                        {fb.comment ? (
                                            <span className="line-clamp-2">{fb.comment}</span>
                                        ) : (
                                            <span className="text-gray-400 italic">No comment</span>
                                        )}
                                    </td>
                                    <td className="p-3 border text-center whitespace-nowrap">
                                        {new Date(fb.dateSubmitted).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </td>
                                    <td className="p-3 border text-center">
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => onEdit(fb)}
                                                className="bg-yellow-400 hover:bg-yellow-500 px-3 py-1 rounded font-medium text-white text-xs transition"
                                                title="Edit feedback"
                                            >
                                                ✏️ Edit
                                            </button>
                                            <button
                                                onClick={() => setDeleteId(fb._id)}
                                                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded font-medium text-white text-xs transition"
                                                title="Delete feedback"
                                            >
                                                🗑️ Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="mt-3 text-gray-600 text-sm text-center">
                        Showing {feedbacks.length} feedback{feedbacks.length !== 1 ? 's' : ''}
                    </div>
                </div>
            )}

            {deleteId && (
                <ConfirmModal
                    message="Are you sure you want to delete this feedback? This action cannot be undone."
                    onConfirm={() => handleDelete(deleteId)}
                    onCancel={() => setDeleteId(null)}
                />
            )}
        </div>
    );
}