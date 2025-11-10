// Centralized error handler
function errorHandler(err, req, res, next) {
    console.error('Error:', err);

    // Mongoose validation errors
    if (err.name === 'ValidationError') {
        const issues = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({ success: false, message: 'Validation error', errors: issues });
    }

    // CastError for invalid ObjectId
    if (err.name === 'CastError') {
        return res.status(400).json({ success: false, message: 'Invalid id format' });
    }

    const status = err.statusCode || 500;
    res.status(status).json({
        success: false,
        message: err.message || 'Server error'
    });
}

export { errorHandler };
