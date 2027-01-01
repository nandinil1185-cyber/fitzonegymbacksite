
const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 1
    },

    duration: {
        type: String,
        required: true,
        enum: ['1 Month', '3 Months', '6 Months', '1 Year']
    },

    features: {
        type: [String],
        default: []
    },

    status: {
        type: String,
        default: 'Active'
    }

}, { timestamps: true });

module.exports = mongoose.model('Plan', planSchema);
