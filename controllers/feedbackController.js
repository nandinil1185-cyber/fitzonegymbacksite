
const Feedback = require('../models/Feedback');

// Add Feedback
exports.addFeedback = async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();

    res.status(201).json({
      message: 'Feedback Added Successfully!',
      feedback
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get All Feedback
exports.getFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Feedback
exports.deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found!' });
    }

    res.json({ message: 'Feedback Deleted Successfully!' });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
