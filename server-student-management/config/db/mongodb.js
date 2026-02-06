const mongoose = require('mongoose');

const connectionString = 'mongodb://localhost:27017/students_db';

const connectToDatabase = async () => {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.log('Error connecting to MongoDB', error);
    }
}

module.exports = connectToDatabase;