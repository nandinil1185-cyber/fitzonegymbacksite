
const express = require('express');
const router = express.Router();

const {
    addBatch,
    getBatches,
    updateBatch,
    deleteBatch
} = require('../controllers/batchcontroller');

router.post('/', addBatch);

router.get('/', getBatches);

router.put('/:id', updateBatch);

router.delete('/:id', deleteBatch);

module.exports = router;
