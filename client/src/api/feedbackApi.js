const BASE_URL = "https://abhishek-tambare-project.onrender.com/api/feedbacks";

// Helper function for error handling
async function handleResponse(response) {
    if (!response.ok) {
        const error = await response.json().catch(() => ({
            success: false,
            message: `HTTP error! status: ${response.status}`
        }));
        throw new Error(error.message || 'Request failed');
    }
    return response.json();
}

export async function getFeedbacks(query = "") {
    try {
        const res = await fetch(`${BASE_URL}${query}`);
        return await handleResponse(res);
    } catch (error) {
        console.error('Error fetching feedbacks:', error);
        return { success: false, message: error.message, data: [] };
    }
}

export async function addFeedback(data) {
    try {
        const res = await fetch(BASE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        return await handleResponse(res);
    } catch (error) {
        console.error('Error adding feedback:', error);
        return { success: false, message: error.message };
    }
}

export async function updateFeedback(id, data) {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        return await handleResponse(res);
    } catch (error) {
        console.error('Error updating feedback:', error);
        return { success: false, message: error.message };
    }
}

export async function deleteFeedback(id) {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE"
        });
        return await handleResponse(res);
    } catch (error) {
        console.error('Error deleting feedback:', error);
        return { success: false, message: error.message };
    }
}

export async function getStats() {
    try {
        const res = await fetch(`${BASE_URL}/stats`);
        return await handleResponse(res);
    } catch (error) {
        console.error('Error fetching stats:', error);
        return { success: false, message: error.message, data: [] };
    }
}