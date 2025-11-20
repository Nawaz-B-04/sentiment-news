const express = require('express');
const router = express.Router();
const { fetchAndStore, getNews } = require('../controllers/newsController');

router.post('/refresh', fetchAndStore);
router.get('/', getNews);

module.exports = router;
