
const Trainer = require('../models/Trainer');

// Add Trainer
exports.addTrainer = async (req, res) => {
    try {
        const trainer = new Trainer(req.body);
        await trainer.save();

        res.status(201).json({
            message: 'Trainer Added Successfully!',
            trainer
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get All Trainers
exports.getTrainers = async (req, res) => {
    try {
        const trainers = await Trainer.find();
        res.json(trainers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update Trainer
exports.updateTrainer = async (req, res) => {
    try {
        console.log('Update ID:', req.params.id);
        console.log('Update Data:', req.body);

        const trainer = await Trainer.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!trainer) {
            return res.status(404).json({
                message: 'Trainer not found!'
            });
        }

        res.status(200).json({
            message: 'Trainer Updated Successfully!',
            trainer: trainer
        });

    } catch (err) {
        console.log('Update Error:', err);

        res.status(500).json({
            message: err.message
        });
    }
};

// Delete Trainer
exports.deleteTrainer = async (req, res) => {
    try {
        const trainer = await Trainer.findByIdAndDelete(req.params.id);

        if (!trainer) {
            return res.status(404).json({ message: 'Trainer not found!' });
        }

        res.json({ message: 'Trainer Deleted Successfully!' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
