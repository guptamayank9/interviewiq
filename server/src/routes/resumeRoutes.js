const express = require('express');
const {protect} = require('../middleware/auth');
const {uploadResumeFile} = require('../middleware/upload');
const {uploadResume, getLatestResume} = require('../controllers/resumeController');


const router = express.Router();


router.post('/', protect, uploadResumeFile, uploadResume);
router.get('/latest', protect, getLatestResume);


module.exports = router;