const mongoose = require('mongoose');
const User = require('./src/models/User');
const connectDB = require('./src/config/db');
const dotenv = require('dotenv');

dotenv.config();

const test = async () => {
    await connectDB();
    try {
        const user = await User.findOne({ email: 'agent@callcenter.com' });
        console.log('User found:', user ? user.email : 'No');
        console.log('Password hash:', user.password);
        if (user) {
            const isMatch = await user.matchPassword('password123');
            console.log('Match Result:', isMatch);
        }
    } catch (e) {
        console.error(e);
    }
    process.exit();
}
test();
