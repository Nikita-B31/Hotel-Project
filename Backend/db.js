import mongoose from 'mongoose';

var mongoURL = 'mongodb+srv://shri-aansh:database123@cluster0.a6ny3js.mongodb.net/shri-rooms?retryWrites=true&w=majority'

const connectDB = async () => {
    try {
        await mongoose.connect(mongoURL); 
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;
