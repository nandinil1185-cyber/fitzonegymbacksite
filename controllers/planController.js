
const Plan = require('../models/Plan');

// Add Plan
exports.addPlan = async (req, res) => {
    try {
        const plan = new Plan(req.body);
        await plan.save();

        res.status(201).json({
            message: 'Plan Added Successfully!',
            plan
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get All Plans
exports.getPlans = async (req, res) => {
    try {
        const plans = await Plan.find();
        res.json(plans);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update Plan
exports.updatePlan = async (req, res) => {
    try {
        const plan = await Plan.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!plan) {
            return res.status(404).json({
                message: 'Plan not found!'
            });
        }

        res.json({
            message: 'Plan Updated Successfully!',
            plan
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete Plan
exports.deletePlan = async (req, res) => {
    try {
        const plan = await Plan.findByIdAndDelete(req.params.id);

        if (!plan) {
            return res.status(404).json({
                message: 'Plan not found!'
            });
        }

        res.json({
            message: 'Plan Deleted Successfully!'
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
