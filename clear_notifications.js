import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Notification from './src/models/Notification.js';

dotenv.config();

const cleanNotifications = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        console.log('Clearing old notifications...');
        await Notification.deleteMany({});
        console.log('All notifications deleted. Fresh start for RSS feeds.');

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

cleanNotifications();
