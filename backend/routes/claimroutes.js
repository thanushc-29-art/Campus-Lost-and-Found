
const express = require('express');
const router = express.Router();

console.log("CLAIM ROUTES LOADED");

router.get('/test', (req, res) => {
    res.send('Claim route is working');
});


const Claim = require('../models/claim');
const Item = require('../models/item');
const authMiddleware = require('../middleware/auth');

// Submit a claim
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { itemId, message } = req.body;

        if (!itemId || !message || !message.trim()) {
            return res.status(400).json({
                message: 'Item ID and message are required'
            });
        }

        if (!require('mongoose').isValidObjectId(itemId)) {
            return res.status(400).json({
                message: 'Invalid item ID'
            });
        }

        const item = await Item.findById(itemId);

        if (!item) {
            return res.status(404).json({
                message: 'Item not found'
            });
        }

        if (item.reportedBy.toString() === req.user.id) {
            return res.status(400).json({
                message: 'You cannot claim your own item'
            });
        }

        if (item.type !== 'found' || item.status !== 'active') {
            return res.status(400).json({
                message: 'This item is not available for claiming'
            });
        }

        const existingClaim = await Claim.findOne({
            item: itemId,
            claimedBy: req.user.id,
            status: 'pending'
        });

        if (existingClaim) {
            return res.status(400).json({
                message: 'You already submitted a pending claim'
            });
        }

        const claim = await Claim.create({
            item: itemId,
            claimedBy: req.user.id,
            message
        });

        res.status(201).json({
            message: 'Claim submitted successfully',
            claim
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// View logged-in user's claims
router.get('/my-claims', authMiddleware, async (req, res) => {
    try {
        const claims = await Claim.find({
            claimedBy: req.user.id
        })
        .populate('item')
        .sort({ createdAt: -1 });

        res.json({ claims });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Admin authorization middleware
const adminOnly = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({
            message: 'Admin access required'
        });
    }

    next();
};

// Admin: View all claims
router.get('/', authMiddleware, adminOnly, async (req, res) => {
    try {
        const claims = await Claim.find()
            .populate('item')
            .populate('claimedBy', 'name email')
            .sort({ createdAt: -1 });

        res.json({ claims });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Admin: Approve or reject a claim
router.patch('/:id/review', authMiddleware, adminOnly, async (req, res) => {
    try {
        const { status } = req.body;

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({
                message: 'Status must be approved or rejected'
            });
        }

        const claim = await Claim.findById(req.params.id);

        if (!claim) {
            return res.status(404).json({
                message: 'Claim not found'
            });
        }

        if (claim.status !== 'pending') {
            return res.status(400).json({
                message: 'This claim has already been reviewed'
            });
        }

        if (status === 'approved') {
            const item = await Item.findOneAndUpdate(
                { _id: claim.item, status: 'active' },
                { status: 'claimed' },
                { new: true }
            );

            if (!item) {
                return res.status(409).json({
                    message: 'Item is no longer available'
                });
            }

            await Claim.updateMany(
                {
                    item: claim.item,
                    _id: { $ne: claim._id },
                    status: 'pending'
                },
                { status: 'rejected' }
            );
        }

        claim.status = status;
        await claim.save();

        res.json({
            message: `Claim ${status} successfully`,
            claim
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
