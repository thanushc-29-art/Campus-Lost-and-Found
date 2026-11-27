
const express = require('express');
const router = express.Router();

const Item = require('../models/item');
const authMiddleware = require('../middleware/auth');

// Add new lost or found item
router.post('/', authMiddleware, async (req, res) => {
    try {
        const item = new Item({
            ...req.body,
            reportedBy: req.user.id
        });

        await item.save();

        res.status(201).json({
            message: 'Item added successfully',
            item
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid input data'
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
});

// Get all items with search and filters
router.get('/', async (req, res) => {
    try {
        const { search, category, location, type } = req.query;

        let filter = {};

        if (search) {
            filter.itemName = {
                $regex: search,
                $options: 'i'
            };
        }

        if (category) filter.category = category;
        if (location) filter.location = location;
        if (type) filter.type = type;

        const items = await Item.find(filter)
            .populate('reportedBy', 'name email');

        res.json({
            message: 'Items fetched successfully',
            items
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get logged-in user's items
router.get('/my-items', authMiddleware, async (req, res) => {
    try {
        const items = await Item.find({
            reportedBy: req.user.id
        });

        res.json({
            message: 'My items fetched successfully',
            items
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get item by ID
router.get('/:id', async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: 'Item not found'
            });
        }

        res.json({ item });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid item ID'
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
});

// Update item
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const item = await Item.findOne({
            _id: req.params.id,
            reportedBy: req.user.id
        });

        if (!item) {
            return res.status(404).json({
                message: 'Item not found or unauthorized'
            });
        }

        const allowedFields = [
            'itemName',
            'description',
            'category',
            'type',
            'location',
            'date',
            'image',
            'status'
        ];

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                item[field] = req.body[field];
            }
        });

        await item.save();

        res.json({
            message: 'Item updated successfully',
            item
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid item ID or input data'
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
});

// Delete item
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const item = await Item.findOneAndDelete({
            _id: req.params.id,
            reportedBy: req.user.id
        });

        if (!item) {
            return res.status(404).json({
                message: 'Item not found or unauthorized'
            });
        }

        res.json({
            message: 'Item deleted successfully'
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid item ID'
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
