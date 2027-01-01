
const Member = require('../models/Member');

// Save or Update Member Profile
exports.addMember = async (req, res) => {
    try {
        const { userId } = req.params;

        const member = await Member.findOneAndUpdate(
            { userId: userId },
            { ...req.body, userId: userId },
            { new: true, upsert: true, runValidators: true }
        );

        res.status(200).json({
            message: 'Profile saved successfully!',
            member
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get Member Profile
exports.getMemberByUser = async (req, res) => {
    try {
        const member = await Member.findOne({
            userId: req.params.userId
        });

        res.json(member);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get All Members for Admin
exports.getMembers = async (req, res) => {
    try {
        const members = await Member.find();
        res.json(members);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
