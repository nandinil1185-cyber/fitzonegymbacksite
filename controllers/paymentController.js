
const Payment = require('../models/Payment');

// Add Payment
exports.addPayment = async (req, res) => {
    try {
        const payment = new Payment(req.body);
        await payment.save();

        res.status(201).json({
            message: 'Payment Added Successfully!',
            payment
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Admin - Get All Payments With Member Name
exports.getPayments = async (req, res) => {
    try {
        const payments = await Payment.find({
            memberName: {
                $exists: true,
                $ne: ''
            }
        }).sort({ date: -1 });

        res.json(payments);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// User - Get Only Own Payments With Member Name
exports.getUserPayments = async (req, res) => {
    try {
        const payments = await Payment.find({
            userId: req.params.userId,
            memberName: {
                $exists: true,
                $ne: ''
            }
        }).sort({ date: -1 });

        res.json(payments);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete Payment
exports.deletePayment = async (req, res) => {
    try {
        const payment = await Payment.findByIdAndDelete(req.params.id);

        if (!payment) {
            return res.status(404).json({
                message: 'Payment not found!'
            });
        }

        res.json({ message: 'Payment Deleted Successfully!' });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
