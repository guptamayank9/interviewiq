const express = require("express");
const { protect } = require("../middleware/auth");
const {
  createInterview,
  getInterview,
  listInterviews,
  submitAnswer,
  scoreInterview,
  getStats,

} = require("../controllers/interviewController");


const router = express.Router();


router.post('/', protect, createInterview);

router.get('/', protect, listInterviews);

router.get("/stats", protect, getStats); 

router.get("/:id", protect, getInterview);

router.post("/:id/answers", protect, submitAnswer);

router.post("/:id/score", protect, scoreInterview);

module.exports = router;