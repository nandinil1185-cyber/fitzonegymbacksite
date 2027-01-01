
const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema({
    batchName: {
        type: String,
        required: true
    },
    trainer: {
        type: String,
        required: true
    },
    timing: {
        type: String,
        required: true
    },
    days: {
        type: String,
        required: true
    },
    capacity: {
        type: Number,
        required: true
    },
    fees: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        default: 'Active'
    }
}, { timestamps: true });

module.exports = mongoose.model('Batch', batchSchema);
