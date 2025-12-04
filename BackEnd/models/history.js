import express from "express";
import User from '../schemas/User.js';
import Product from '../schemas/Product.js';

const router = express.Router();

// API endpoint to move an item to history
router.post('/move-item-to-history/:itemId', async (req, res) => {
    const itemId = req.params.itemId;

    if (!itemId) {
        return res.status(400).json({ error: "Item ID is required" });
    }

    try {
        // 1. Find the item
        const item = await Product.findById(itemId);
        if (!item) {
            return res.status(404).json({ error: "Item not found in active items" });
        }

        // 2. Update the item status to 'Closed' and set updatedAt
        item.status = 'Closed';
        item.updatedAt = Date.now();
        await item.save();

        res.json({ message: "Item moved to history successfully" });
    } catch (error) {
        console.error("Error moving item to history:", error);
        res.status(500).json({ error: "Failed to move item to history", details: error.message });
    }
});

// Modified API endpoint to get history items for a specific user
router.get('/history-items', async (req, res) => {
    const username = req.query.username; // Get username from query parameter

    if (!username) {
        return res.status(400).json({ error: "Username is required to fetch history" });
    }

    try {
        // 1. Find user by username
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(404).json({ message: "No history found for this user" });
        }

        // 2. Find all closed items for this user
        const historyItems = await Product.find({ 
            userId: user._id,
            status: 'Closed'
        }).sort({ updatedAt: -1 });

        if (historyItems.length === 0) {
            return res.json({ message: "No history for this user", historyItems: [] });
        }

        res.json({ historyItems });
    } catch (error) {
        console.error("Error fetching history items:", error);
        res.status(500).json({ error: "Failed to fetch history items", details: error.message });
    }
});

export default router;