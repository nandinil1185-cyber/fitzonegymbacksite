
const Batch = require('../models/Batch');

// Add Batch
exports.addBatch = async (req, res) => {
    try {
        const batch = new Batch(req.body);
        await batch.save();

        res.status(201).json({
            message: 'Batch Added Successfully!',
            batch
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get All Batches
exports.getBatches = async (req, res) => {
    try {
        const batches = await Batch.find();
        res.json(batches);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update Batch
exports.updateBatch = async (req, res) => {
    try {
        const batch = await Batch.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!batch) {
            return res.status(404).json({ message: 'Batch not found!' });
        }

        res.json({
            message: 'Batch Updated Successfully!',
            batch
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete Batch
exports.deleteBatch = async (req, res) => {
    try {
        const batch = await Batch.findByIdAndDelete(req.params.id);

        if (!batch) {
            return res.status(404).json({ message: 'Batch not found!' });
        }

        res.json({ message: 'Batch Deleted Successfully!' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
