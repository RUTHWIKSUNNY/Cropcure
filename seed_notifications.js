import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Notification from './src/models/Notification.js';

dotenv.config();

const seedNotifications = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        await Notification.deleteMany({}); // Clear existing

        const notifications = [
            {
                title: 'New Policy for Rice Farmers',
                message: 'Government announces new subsidies for organic fertilizers.',
                type: 'news'
            },
            {
                title: 'Pest Alert: Fall Armyworm',
                message: 'Reports of Fall Armyworm in the northern districts. Inspect crops daily.',
                type: 'pest'
            },
            {
                title: 'Weather Update',
                message: 'Heavy rains expected this weekend. Ensure proper drainage.',
                type: 'general'
            },
            {
                title: 'Market Prices',
                message: 'Wheat prices have increased by 10% in the local market.',
                type: 'news'
            },
            {
                title: 'Fertilizer Tips',
                message: 'Use NPK 10-26-26 for better root development in early stages.',
                type: 'fertilizer'
            }
        ];

        await Notification.insertMany(notifications);
        console.log('Notifications seeded successfully');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedNotifications();
