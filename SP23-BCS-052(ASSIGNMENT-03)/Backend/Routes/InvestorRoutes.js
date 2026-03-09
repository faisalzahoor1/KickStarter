const express = require('express');
const router = express.Router();

// Investor Routes
router.get('/home', (req, res) => res.send('Investor Dashboard'));
router.get('/explore', (req, res) => res.send('Discover campaigns'));
router.get('/campaign/:campaignId/fund', (req, res) => res.send(`Fund campaign ${req.params.campaignId}`));
router.get('/portfolio', (req, res) => res.send('Investor portfolio'));
router.get('/payments', (req, res) => res.send('Transaction history'));
router.get('/favorites', (req, res) => res.send('Saved/favorite campaigns'));
router.get('/chat', (req, res) => res.send('Investor messages'));
router.get('/account', (req, res) => res.send('Investor account management'));

module.exports = router;