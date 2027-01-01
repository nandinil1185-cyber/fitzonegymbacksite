const User = require('../models/User');
const Member = require('../models/Member');
const Trainer = require('../models/Trainer');
const Payment = require('../models/Payment');

exports.getDashboard = async (req, res) => {
    try {
        const totalMembers = await Member.countDocuments();
        const totalTrainers = await Trainer.countDocuments();
        const totalUsers = await User.countDocuments();

        // Total Payment chi beriij
        const payments = await Payment.find();
        const totalCollection = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

        res.json({
            totalMembers,
            totalTrainers,
            totalUsers,
            totalCollection
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};