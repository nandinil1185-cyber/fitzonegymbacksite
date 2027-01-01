
const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        trim: true
    },

    phone: {
        type: String
    },

    specialization: {
        type: String
    },

    experience: {
        type: Number
    },

    rating: {
        type: Number,
        min: 1,
        max: 5,
        default: 4.5
    },

    salary: {
        type: Number
    },

    description: {
        type: String
    },

    image: {
        type: String
    }

}, { timestamps: true });

module.exports = mongoose.model('Trainer', trainerSchema);
