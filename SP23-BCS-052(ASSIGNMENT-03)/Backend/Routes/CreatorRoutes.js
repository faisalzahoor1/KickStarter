const express = require('express');
const router = express.Router();

// Creator Routes
router.get('/home', (req, res) => res.send('Creator Dashboard'));
router.get('/new-campaign', (req, res) => res.send('Create a new campaign'));
router.get('/campaign/:campaignId/edit', (req, res) => res.send(`Edit campaign ${req.params.campaignId}`));
router.get('/campaign/:campaignId/perks', (req, res) => res.send(`Manage perks for campaign ${req.params.campaignId}`));
router.get('/campaign/:campaignId/news', (req, res) => res.send(`Campaign updates for ${req.params.campaignId}`));
router.get('/campaign/:campaignId/feedback', (req, res) => res.send(`Feedback/comments for ${req.params.campaignId}`));
router.get('/campaign/:campaignId/stats', (req, res) => res.send(`Analytics for campaign ${req.params.campaignId}`));
router.get('/account', (req, res) => res.send('Creator account management'));

module.exports = router;