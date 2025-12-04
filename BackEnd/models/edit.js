import express from "express";
import Product from '../schemas/Product.js';

const router = express.Router();

router.put('/:id', async (req, res) => {
    const itemId = req.params.id;
    const { name, location, date, description, type, image_url, phone } = req.body;
    
    try {
        const result = await Product.findByIdAndUpdate(
            itemId,
            {
                name,
                location,
                date: new Date(date),
                description,
                type,
                imageUrl: image_url,
                phone,
                updatedAt: Date.now()
            },
            { new: true }
        );
        
        if (!result) {
            return res.status(404).json({ error: 'Item not found' });
        }
        
        return res.json({ 
            message: 'Item updated successfully',
            id: itemId,
            item: result
        });
    } catch (error) {
        console.error("Failed to update item:", error);
        return res.status(500).json({ 
            error: 'Failed to update item', 
            details: error.message 
        });
    }
});

export default router;