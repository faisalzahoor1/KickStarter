const express = require('express');
const router = express.Router();

// Visitor Routes
router.get('/', (req, res) => res.send('Visitor Homepage'));
router.get('/browse', (req, res) => res.send('Browse all projects'));
router.get('/browse/trending', (req, res) => res.send('Trending projects'));
router.get('/topics', (req, res) => res.send('All categories/topics'));
router.get('/topics/:topic', (req, res) => res.send(`Projects in topic ${req.params.topic}`));
router.get('/campaign/:campaignId', (req, res) => res.send(`Campaign details for ${req.params.campaignId}`));
router.get('/search-projects', (req, res) => res.send('Search projects'));
router.get('/support', (req, res) => res.send('Help and support'));

module.exports = router;