import { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import FeedbackStats from "./components/FeedbackStats";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [editing, setEditing] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const handleSuccess = () => {
    setEditing(null);
    setRefresh(refresh + 1);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 min-h-screen">
      <div className="mx-auto p-6 max-w-7xl container">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="drop-shadow-sm mb-2 font-bold text-gray-800 text-4xl">
            🎓 Student Feedback Management
          </h1>
          <p className="text-gray-600">
            Collect, manage, and analyze student feedback efficiently
          </p>
        </div>

        {/* Stats Section - Pass refresh trigger */}
        <FeedbackStats refreshTrigger={refresh} />

        {/* Form Section */}
        <FeedbackForm
          editing={editing}
          onSuccess={handleSuccess}
          onCancel={() => setEditing(null)}
        />

        {/* List Section */}
        <FeedbackList onEdit={setEditing} refreshTrigger={refresh} />

        {/* Toast Notifications */}
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="light"
        />

        {/* Footer */}
        <footer className="mt-8 text-gray-500 text-sm text-center">
          <p>Built with React + Node.js + MongoDB</p>
        </footer>
      </div>
    </div>
  );
}

export default App;