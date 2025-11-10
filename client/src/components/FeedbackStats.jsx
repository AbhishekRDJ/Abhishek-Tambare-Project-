import { useEffect, useState } from "react";
import { getStats } from "../api/feedbackApi";
import { toast } from "react-toastify";

export default function FeedbackStats({ refreshTrigger }) {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, [refreshTrigger]);

    async function loadStats() {
        try {
            setLoading(true);
            const res = await getStats();
            if (res.success) {
                setStats(res.data);
            } else {
                toast.error("Failed to load stats");
            }
        } catch (error) {
            toast.error("Network error loading stats");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        return (
            <div className="flex justify-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                    <span
                        key={star}
                        className={
                            star <= fullStars
                                ? "text-yellow-400"
                                : star === fullStars + 1 && hasHalfStar
                                    ? "text-yellow-400"
                                    : "text-gray-300"
                        }
                    >
                        {star <= fullStars ? "★" : star === fullStars + 1 && hasHalfStar ? "⯨" : "★"}
                    </span>
                ))}
            </div>
        );
    };

    const getRatingColor = (rating) => {
        if (rating >= 4.5) return "text-green-600 font-semibold";
        if (rating >= 3.5) return "text-blue-600 font-semibold";
        if (rating >= 2.5) return "text-yellow-600 font-semibold";
        return "text-red-600 font-semibold";
    };

    return (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md mb-6 p-6 border border-blue-100 rounded-xl">
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-gray-800 text-xl">
                    📊 Course Feedback Statistics
                </h2>
                <button
                    onClick={loadStats}
                    disabled={loading}
                    className="bg-white hover:bg-gray-50 disabled:opacity-50 shadow-sm px-3 py-1 border rounded-lg text-sm transition"
                >
                    {loading ? "⏳" : "🔄"} Refresh
                </button>
            </div>

            {loading ? (
                <div className="py-8 text-center">
                    <div className="inline-block border-blue-600 border-b-2 rounded-full w-8 h-8 animate-spin"></div>
                    <p className="mt-2 text-gray-600">Loading statistics...</p>
                </div>
            ) : stats.length === 0 ? (
                <div className="bg-white py-8 rounded-lg text-gray-500 text-center">
                    <p className="mb-2 text-4xl">📈</p>
                    <p>No feedback data available yet.</p>
                    <p className="mt-1 text-sm">Submit some feedback to see statistics!</p>
                </div>
            ) : (
                <>
                    <div className="bg-white shadow-sm rounded-lg overflow-x-auto">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                                <tr className="bg-gradient-to-r from-gray-100 to-gray-50">
                                    <th className="p-3 border font-semibold text-gray-700 text-left">
                                        Course Name
                                    </th>
                                    <th className="p-3 border font-semibold text-gray-700 text-center">
                                        Average Rating
                                    </th>
                                    <th className="p-3 border font-semibold text-gray-700 text-center">
                                        Total Feedback
                                    </th>
                                    <th className="p-3 border font-semibold text-gray-700 text-center">
                                        Range
                                    </th>
                                    <th className="p-3 border font-semibold text-gray-700 text-center">
                                        Last Updated
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.map((s, idx) => (
                                    <tr
                                        key={s.courseName}
                                        className={`hover:bg-blue-50 transition ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                            }`}
                                    >
                                        <td className="p-3 border font-medium text-gray-800">
                                            {s.courseName}
                                        </td>
                                        <td className="p-3 border">
                                            {renderStars(s.averageRating)}
                                            <div className={`text-center text-base mt-1 ${getRatingColor(s.averageRating)}`}>
                                                {s.averageRating.toFixed(2)}
                                            </div>
                                        </td>
                                        <td className="p-3 border text-center">
                                            <span className="inline-flex justify-center items-center bg-blue-100 px-3 py-1 rounded-full font-semibold text-blue-800">
                                                {s.totalFeedbacks}
                                            </span>
                                        </td>
                                        <td className="p-3 border text-center">
                                            <div className="flex justify-center items-center gap-2">
                                                <span className="font-medium text-green-600">
                                                    ↑{s.highestRating}
                                                </span>
                                                <span className="text-gray-400">-</span>
                                                <span className="font-medium text-red-600">
                                                    ↓{s.lowestRating}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-3 border text-gray-600 text-xs text-center">
                                            {new Date(s.latestSubmission).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric'
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Summary Cards */}
                    <div className="gap-4 grid grid-cols-1 md:grid-cols-3 mt-4">
                        <div className="bg-white shadow-sm p-4 border border-gray-200 rounded-lg">
                            <div className="text-gray-600 text-sm">Total Courses</div>
                            <div className="font-bold text-blue-600 text-2xl">{stats.length}</div>
                        </div>
                        <div className="bg-white shadow-sm p-4 border border-gray-200 rounded-lg">
                            <div className="text-gray-600 text-sm">Total Feedbacks</div>
                            <div className="font-bold text-green-600 text-2xl">
                                {stats.reduce((sum, s) => sum + s.totalFeedbacks, 0)}
                            </div>
                        </div>
                        <div className="bg-white shadow-sm p-4 border border-gray-200 rounded-lg">
                            <div className="text-gray-600 text-sm">Overall Average</div>
                            <div className="font-bold text-purple-600 text-2xl">
                                {(
                                    stats.reduce((sum, s) => sum + s.averageRating, 0) / stats.length
                                ).toFixed(2)}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}