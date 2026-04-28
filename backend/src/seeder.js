const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User'); // Adjust path
const Queue = require('./models/Queue');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Queue.deleteMany();

        const users = [
            {
                name: 'Admin User',
                email: 'admin@callcenter.com',
                password: 'password123',
                role: 'admin',
                extension: '1000',
                status: 'available'
            },
            {
                name: 'Agent Sarah',
                email: 'agent@callcenter.com',
                password: 'password123',
                role: 'agent',
                extension: '1001',
                sipPassword: 'supersecret1001',
                status: 'available'
            },
            {
                name: 'Supervisor Mike',
                email: 'supervisor@callcenter.com',
                password: 'password123',
                role: 'supervisor',
                extension: '1005',
                status: 'available'
            }
        ];

        const createdUsers = [];
        for (const u of users) {
            const user = new User(u);
            await user.save();
            createdUsers.push(user);
        }

        const queues = [
            {
                name: 'Sales',
                strategy: 'ringall',
                description: 'Inbound Sales Line',
                members: [createdUsers[1]._id]
            },
            {
                name: 'Support',
                strategy: 'roundrobin',
                description: 'Customer Support',
                members: [createdUsers[1]._id]
            }
        ];

        await Queue.create(queues);

        console.log('Data Imported with Hashed Passwords!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
