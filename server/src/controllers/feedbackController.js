import Feedback from '../models/feedback.js';
// Create (POST /api/feedbacks)
async function createFeedback(req, res, next) {
    try {
        const { courseName, studentName, rating, comment } = req.body;

        // Basic guards (Mongoose will enforce too)
        if (!courseName || !studentName || rating == null) {
            return res.status(400).json({
                success: false,
                message: 'courseName, studentName, and rating are required'
            });
        }

        const doc = await Feedback.create({ courseName, studentName, rating, comment });
        res.status(201).json({ success: true, data: doc });
    } catch (err) {
        next(err);
    }
}

// Read All (GET /api/feedbacks)
async function getAllFeedbacks(req, res, next) {
    try {
        // Optional server-side sorting support via query params (not required, but handy)
        const { sortBy, order } = req.query; // sortBy: 'dateSubmitted' | 'rating'
        let sort = {};
        if (sortBy) {
            const dir = order === 'asc' ? 1 : -1;
            sort[sortBy] = dir;
        } else {
            sort = { dateSubmitted: -1 }; // default newest first
        }

        // Optional simple search by courseName or studentName
        const { q } = req.query;
        let filter = {};
        if (q) {
            const regex = new RegExp(q, 'i');
            filter = { $or: [{ courseName: regex }, { studentName: regex }] };
        }

        const list = await Feedback.find(filter).sort(sort);
        res.json({ success: true, count: list.length, data: list });
    } catch (err) {
        next(err);
    }
}

// Read One (GET /api/feedbacks/:id)
async function getFeedbackById(req, res, next) {
    try {
        const doc = await Feedback.findById(req.params.id);
        if (!doc) return res.status(404).json({ success: false, message: 'Feedback not found' });
        res.json({ success: true, data: doc });
    } catch (err) {
        next(err);
    }
}

// Update (PUT /api/feedbacks/:id)
async function updateFeedback(req, res, next) {
    try {
        const { courseName, studentName, rating, comment } = req.body;

        const updated = await Feedback.findByIdAndUpdate(
            req.params.id,
            { courseName, studentName, rating, comment },
            { new: true, runValidators: true }
        );

        if (!updated) return res.status(404).json({ success: false, message: 'Feedback not found' });
        res.json({ success: true, data: updated });
    } catch (err) {
        next(err);
    }
}

// Delete (DELETE /api/feedbacks/:id)
async function deleteFeedback(req, res, next) {
    try {
        const deleted = await Feedback.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Feedback not found' });
        res.json({ success: true, message: 'Feedback deleted' });
    } catch (err) {
        next(err);
    }
}

// Enhancement: Aggregation (GET /api/feedbacks/stats)
async function getStats(req, res, next) {
    try {
        const agg = await Feedback.aggregate([
            {
                $group: {
                    _id: '$courseName',
                    averageRating: { $avg: '$rating' },
                    totalFeedbacks: { $count: {} },
                    highestRating: { $max: '$rating' },
                    lowestRating: { $min: '$rating' },
                    latestSubmission: { $max: '$dateSubmitted' }
                }
            },
            {
                $project: {
                    _id: 0,
                    courseName: '$_id',
                    averageRating: { $round: ['$averageRating', 2] },
                    totalFeedbacks: 1,
                    highestRating: 1,
                    lowestRating: 1,
                    latestSubmission: 1
                }
            },
            { $sort: { averageRating: -1 } }
        ]);

        res.json({ success: true, data: agg });
    } catch (err) {
        next(err);
    }
}

export {
    createFeedback,
    getAllFeedbacks,
    getFeedbackById,
    updateFeedback,
    deleteFeedback,
    getStats

}