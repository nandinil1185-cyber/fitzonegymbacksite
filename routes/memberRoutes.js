
const express = require('express');
const router = express.Router();

const {
    addMember,
    getMembers,
    getMemberByUser
} = require('../controllers/memberController');

router.get('/', getMembers);
router.get('/:userId', getMemberByUser);
router.put('/:userId', addMember);

module.exports = router;
