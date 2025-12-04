import express from "express";
import User from '../schemas/User.js';
import Product from '../schemas/Product.js';

const router = express.Router();

router.get('/:username', async (req, res) => {
    const username = req.params.username;
    console.log("Fetching user ID for:", username);

    try {
        // Find user by username
        const user = await User.findOne({ username });
        if (!user) {
            console.log("User not found:", username);
            return res.status(404).json({ error: "User not found" });
        }

        console.log("User found:", user._id);

        // Find all items for this user
        const items = await Product.find({ userId: user._id })
            .sort({ createdAt: -1 });

        console.log("Items found:", items.length);
        return res.json(items);
    } catch (error) {
        console.error("Error fetching items:", error);
        return res.status(500).json({ 
            error: 'Failed to fetch user items', 
            details: error.message 
        });
    }
});

export default router;