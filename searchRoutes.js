/*jshint esversion: 8 */
const express = require('express');
const router = express.Router();
const connectToDatabase = require('../models/db');

// Search and filter gifts
router.get('/', async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection('gifts');
        const query = {};

        // Filter by category when provided
        if (req.query.category && req.query.category.trim() !== '') {
            query.category = req.query.category;
        }
        if (req.query.condition && req.query.condition.trim() !== '') {
            query.condition = req.query.condition;
        }
        if (req.query.age_years) {
            query.age_years = { $lte: parseFloat(req.query.age_years) };
        }
        if (req.query.name && req.query.name.trim() !== '') {
            query.name = { $regex: req.query.name, $options: 'i' };
        }

        const gifts = await collection.find(query).toArray();
        res.status(200).json(gifts);
    } catch (e) {
        next(e);
    }
});

module.exports = router;
