const express = require("express");
const { protect } = require("../middleware/auth");
const {
  createInterview,
  getInterview,
  listInterviews,
} = require("../controllers/interviewController");


const router = express.Router();


router.post('/', protect, createInterview);

router.get('/', protect, listInterviews);

router.get("/:id", protect, getInterview);


module.exports = router;