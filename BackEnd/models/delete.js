import express from "express";
import Product from '../schemas/Product.js';

const router = express.Router();

router.delete('/:id', async (req, res) => {
    const itemId = req.params.id;
    
    try {
        const result = await Product.findByIdAndDelete(itemId);
        
        if (!result) {
            return res.status(404).json({ error: 'Item not found' });
        }
        
        return res.json({ 
            message: 'Item deleted successfully',
            id: itemId
        });
    } catch (error) {
        console.error("Failed to delete item:", error);
        return res.status(500).json({ 
            error: 'Failed to delete item', 
            details: error.message 
        });
    }
});

export default router;