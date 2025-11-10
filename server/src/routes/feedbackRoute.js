import express from 'express';
import {
    createFeedback,
    getAllFeedbacks,
    getFeedbackById,
    updateFeedback,
    deleteFeedback,
    getStats
} from '../controllers/feedbackController.js';

const router = express.Router();

// Base: /api/feedbacks
router.get('/', getAllFeedbacks);
router.get('/stats', getStats);
router.get('/:id', getFeedbackById);
router.post('/', createFeedback);
router.put('/:id', updateFeedback);
router.delete('/:id', deleteFeedback);

export default router;