const express = require('express');
const URL  = require('../models/url');
const {handleGenerateNewShortUrl, handleRedirectToUrl} = require('../controllers/url');
const router = express.Router();
router.post('/', handleGenerateNewShortUrl);
router.get('/:shortID', handleRedirectToUrl);

module.exports = router;