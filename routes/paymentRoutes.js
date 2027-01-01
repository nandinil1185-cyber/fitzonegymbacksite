
const express = require('express');
const router = express.Router();

const {
    addPayment,
    getPayments,
    getUserPayments,
    deletePayment
} = require('../controllers/paymentController');

// Admin - All Payments
router.get('/', getPayments);

// User - Own Payment History
router.get('/user/:userId', getUserPayments);

// Add Payment
router.post('/', addPayment);

// Delete Payment
router.delete('/:id', deletePayment);

module.exports = router;
