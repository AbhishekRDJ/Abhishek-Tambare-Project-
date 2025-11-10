import mongoose from 'mongoose';
async function connectDB() {
    const uri = 'mongodb://127.0.0.1:27017/Students';
    try {
        await mongoose.connect(uri, {
            autoIndex: true
        });
        console.log('✅ MongoDB connected -> Students');
    } catch (err) {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    }
}

export default connectDB;
