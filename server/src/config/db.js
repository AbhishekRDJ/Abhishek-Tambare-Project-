import mongoose from 'mongoose';
// Load environment variables from .env

async function connectDB() {
    const uri = 'mongodb+srv://abhisheksangule6_db_user:9PZ73r4iJyPk84e7@cluster0.yv6uo1r.mongodb.net/Students'

    if (!uri) {
        console.error('❌ MONGO_URI not found in .env file');
        process.exit(1);
    }

    try {
        await mongoose.connect(uri, {
            autoIndex: true
        });
        console.log('✅ MongoDB (Cloud) connected successfully');
    } catch (err) {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    }
}

export default connectDB;
