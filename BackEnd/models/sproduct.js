import express from "express";
import Product from '../schemas/Product.js';

const router = express.Router();

router.get("/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findById(id)
            .populate('userId', 'username email');
            
        if (!product) {
            return res.status(404).json({ error: "Item not found" });
        }
        
        return res.json(product);
    } catch (error) {
        console.error("Failed to fetch item details:", error);
        return res.status(500).json({ 
            error: "Failed to fetch item details", 
            details: error.message 
        });
    }
});

export default router;