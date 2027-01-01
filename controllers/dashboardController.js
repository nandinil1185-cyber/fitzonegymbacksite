const Member = require('../models/Member');
const Trainer = require('../models/Trainer');
const Batch = require('../models/Batch');
const Plan = require('../models/Plan');
const Payment = require('../models/Payment');
const Feedback = require('../models/Feedback');

exports.getDashboard = async (req, res) => {
    try {
        const totalMembers = await Member.countDocuments();
        const totalTrainers = await Trainer.countDocuments();
        const totalBatches = await Batch.countDocuments();
        const totalPlans = await Plan.countDocuments();
        const totalFeedback = await Feedback.countDocuments();

        const payments = await Payment.find();
        const totalRevenue = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);

        const data = {
            totalMembers,
            totalTrainers,
            totalBatches,
            totalPlans,
            totalFeedback,
            totalRevenue,
            totalPayments: payments.length
        };

        res.json(data);
    } catch (err) {
        console.log('Dashboard Error:', err.message);
        res.status(500).json({ msg: err.message });
    }
};