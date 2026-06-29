const express = require('express');
const router = express.Router();
const {
  startInterview,
  submitAnswer,
  endInterview,
  getHistory,
  getInterviewDetails,
} = require('../controllers/interview.controller');
const { protect } = require('../middleware/auth.middleware');

// All interview routes require token authentication
router.use(protect);

router.post('/start', startInterview);
router.post('/message', submitAnswer);
router.post('/end', endInterview);
router.get('/history', getHistory);
router.get('/:id', getInterviewDetails);

module.exports = router;
