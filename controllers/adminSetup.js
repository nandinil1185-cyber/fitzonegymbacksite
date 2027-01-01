const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingAdmin = await User.findOne({
            username: 'admin'
        });

        if (existingAdmin) {
            console.log('Admin already exists!');
        } else {
            const admin = new User({
                username: 'admin',
                password: 'admin123',
                role: 'admin'
            });

            await admin.save();
            console.log('Admin Created Successfully!');
        }

        await mongoose.disconnect();

    } catch (err) {
        console.log(err);
    }
}

createAdmin();