
const express = require('express');
const router = express.Router();

const {
    addPlan,
    getPlans,
    updatePlan,
    deletePlan
} = require('../controllers/planController');

router.get('/', getPlans);
router.post('/', addPlan);
router.put('/:id', updatePlan);
router.delete('/:id', deletePlan);

module.exports = router;
