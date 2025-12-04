import express from "express";
import Product from '../schemas/Product.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const products = await Product.find()
            .populate('userId', 'username email')
            .sort({ createdAt: -1 });
        return res.json(products);
    } catch (error) {
        console.error('Failed to fetch products:', error);
        return res.status(500).json({ error: 'Failed to fetch products', details: error.message });
    }
});

export default router;