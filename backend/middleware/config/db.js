
require('dotenv').config();

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus_lost_found';

        await mongoose.connect(mongoURI);

        console.log('MongoDB Connected Successfully');
    } catch (error) {
        console.log('MongoDB Connection Failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
