/*jshint esversion: 8 */
const express = require('express');
const router = express.Router();
const connectToDatabase = require('../models/db');

// Get all gifts
router.get('/api/gifts', async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection('gifts');
        const gifts = await collection.find({}).toArray();
        res.status(200).json(gifts);
    } catch (e) {
        next(e);
    }
});

// Get a single gift by ID
router.get('/api/gifts/:id', async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection('gifts');
        const gift = await collection.findOne({ id: req.params.id });

        if (!gift) {
            return res.status(404).json({ error: 'Gift not found' });
        }

        res.status(200).json(gift);
    } catch (e) {
        next(e);
    }
});

module.exports = router;
