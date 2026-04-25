const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { upload, uploadImage } = require('../controllers/uploadController');

router.post('/', protect, admin, upload.single('image'), uploadImage);

module.exports = router;
