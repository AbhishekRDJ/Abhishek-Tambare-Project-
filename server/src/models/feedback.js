import { Schema, model } from 'mongoose';
const FeedbackSchema = new Schema(
    {
        courseName: {
            type: String,
            required: [true, 'courseName is required'],
            trim: true
        },
        studentName: {
            type: String,
            required: [true, 'studentName is required'],
            trim: true
        },
        rating: {
            type: Number,
            required: [true, 'rating is required'],
            min: [1, 'rating must be >= 1'],
            max: [5, 'rating must be <= 5']
        },
        comment: {
            type: String,
            maxlength: [500, 'comment must be <= 500 characters'],
            trim: true
        },
        dateSubmitted: {
            type: Date,
            default: Date.now // Auto-populated
        }
    },
    {
        collection: 'feedbacks'
    }
);

export default model('Feedback', FeedbackSchema);   