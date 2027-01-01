
const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    name: {
        type: String,
        required: true
    },
    email: String,
    phone: String,
    age: Number,
    weight: Number,
    height: Number,
    goal: String,
    trainer: String,
    membership: String,
    plan: String
}, { timestamps: true });

module.exports = mongoose.model('Member', memberSchema);
