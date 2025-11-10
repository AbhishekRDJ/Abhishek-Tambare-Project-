import { useState, useEffect } from "react";
import { addFeedback, updateFeedback } from "../api/feedbackApi";
import { toast } from "react-toastify";

export default function FeedbackForm({ editing, onSuccess, onCancel }) {
    const [form, setForm] = useState({
        courseName: "",
        studentName: "",
        rating: 1,
        comment: "",
    });
    const [loading, setLoading] = useState(false);
    const [hoveredStar, setHoveredStar] = useState(0);

    useEffect(() => {
        if (editing) {
            setForm(editing);
        } else {
            setForm({ courseName: "", studentName: "", rating: 1, comment: "" });
        }
    }, [editing]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const action = editing
                ? updateFeedback(editing._id, form)
                : addFeedback(form);

            const res = await action;

            if (res.success) {
                toast.success(editing ? "✅ Feedback updated!" : "✅ Feedback submitted!");
                setForm({ courseName: "", studentName: "", rating: 1, comment: "" });
                onSuccess();
            } else {
                toast.error(res.message || "Error saving feedback");
            }
        } catch (error) {
            toast.error("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const renderStarRating = () => {
        return (
            <div className="space-y-2">
                <label className="block font-medium text-gray-700 text-sm">
                    Rating <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setForm({ ...form, rating: star })}
                            onMouseEnter={() => setHoveredStar(star)}
                            onMouseLeave={() => setHoveredStar(0)}
                            className="focus:outline-none hover:scale-125 transition-transform"
                        >
                            <span
                                className={`text-3xl ${star <= (hoveredStar || form.rating)
                                    ? "text-yellow-400"
                                    : "text-gray-300"
                                    }`}
                            >
                                ★
                            </span>
                        </button>
                    ))}
                    <span className="ml-2 font-semibold text-gray-700">
                        {form.rating}/5
                    </span>
                </div>
            </div>
        );
    };

    return (
        <div className="bg-white shadow-lg mb-6 p-6 border border-gray-100 rounded-2xl">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="font-bold text-gray-800 text-2xl">
                        {editing ? "✏️ Edit Feedback" : "📝 Submit New Feedback"}
                    </h2>
                    <p className="text-gray-500 text-sm">
                        {editing ? "Update your feedback details" : "Share your course experience"}
                    </p>
                </div>
                {editing && (
                    <span className="bg-blue-100 px-3 py-1 rounded-full font-medium text-blue-800 text-xs">
                        Editing Mode
                    </span>
                )}
            </div>

            <div className="space-y-5">
                {/* Course Name */}
                <div>
                    <label className="block mb-2 font-medium text-gray-700 text-sm">
                        Course Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <span className="top-1/2 left-3 absolute text-gray-400 -translate-y-1/2 transform">
                            📚
                        </span>
                        <input
                            type="text"
                            name="courseName"
                            placeholder="e.g., Web Development 101"
                            value={form.courseName}
                            onChange={handleChange}
                            className="py-3 pr-4 pl-10 border border-gray-300 focus:border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 w-full transition"
                            required
                        />
                    </div>
                </div>

                {/* Student Name */}
                <div>
                    <label className="block mb-2 font-medium text-gray-700 text-sm">
                        Student Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <span className="top-1/2 left-3 absolute text-gray-400 -translate-y-1/2 transform">
                            👤
                        </span>
                        <input
                            type="text"
                            name="studentName"
                            placeholder="e.g., John Doe"
                            value={form.studentName}
                            onChange={handleChange}
                            className="py-3 pr-4 pl-10 border border-gray-300 focus:border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 w-full transition"
                            required
                        />
                    </div>
                </div>

                {/* Star Rating */}
                {renderStarRating()}

                {/* Comment */}
                <div>
                    <label className="block mb-2 font-medium text-gray-700 text-sm">
                        Comment <span className="text-gray-400 text-xs">(Optional)</span>
                    </label>
                    <textarea
                        name="comment"
                        placeholder="Share your thoughts about the course..."
                        value={form.comment}
                        onChange={handleChange}
                        className="px-4 py-3 border border-gray-300 focus:border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 w-full min-h-[100px] transition resize-none"
                        maxLength={500}
                    />
                    <div className="flex justify-between mt-1 text-gray-400 text-xs">
                        <span>💡 Tell us what you liked or what could be improved</span>
                        <span>{form.comment.length}/500</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-between items-center pt-2">
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="bg-gradient-to-r from-blue-600 hover:from-blue-700 to-blue-700 hover:to-blue-800 disabled:opacity-50 shadow-lg hover:shadow-blue-500/50 px-6 py-3 rounded-lg font-semibold text-white hover:scale-105 active:scale-95 transition-all disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <svg className="border-white border-t-2 border-r-2 rounded-full w-4 h-4 animate-spin" />
                                Saving...
                            </span>
                        ) : editing ? (
                            "💾 Update Feedback"
                        ) : (
                            "🚀 Submit Feedback"
                        )}
                    </button>

                    {editing && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="hover:bg-gray-100 px-4 py-2 rounded-lg font-medium text-gray-600 hover:scale-105 active:scale-95 transition"
                        >
                            ✕ Cancel
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}