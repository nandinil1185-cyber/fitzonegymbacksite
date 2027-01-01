
const express = require('express');
const router = express.Router();

const {
    addFeedback,
    getFeedback,
    deleteFeedback
} = require('../controllers/feedbackController');

// Add Feedback
router.post('/', addFeedback);

// Display Feedback
router.get('/', getFeedback);

// Delete Feedback
router.delete('/:id', deleteFeedback);

module.exports = router;
