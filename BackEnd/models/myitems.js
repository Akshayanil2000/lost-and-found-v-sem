import express from "express";
import Product from '../schemas/Product.js';

const router = express.Router();

router.get("/:userId", async (req, res) => {
    const { userId } = req.params;

    try {
        const items = await Product.find({ userId })
            .sort({ createdAt: -1 });
        return res.json(items);
    } catch (error) {
        console.error("Failed to fetch user's items:", error);
        return res.status(500).json({ error: "Failed to fetch user's items", details: error.message });
    }
});

export default router;
