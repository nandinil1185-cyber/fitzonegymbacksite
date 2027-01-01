
const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },

    memberName: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        trim: true
    },

    plan: {
        type: String,
        default: ''
    },

    amount: {
        type: Number,
        required: true,
        min: 1
    },

    method: {
        type: String,
        default: 'Cash'
    },

    receipt: {
        type: String,
        default: ''
    },

    date: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        default: 'Paid'
    }

}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
