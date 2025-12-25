const express = require('express');
const router = express.Router();
const { handleGenerateShortUrl, visitedClicks } = require('../controllers/url');

router.post('/', handleGenerateShortUrl);
router.get('/visits/:shortID', visitedClicks);

module.exports = router;