import express from "express";
import User from '../schemas/User.js';
import Product from '../schemas/Product.js';
import upload from "../middleware/multer.js";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

router.post('/', upload.single('image'), async (req, res) => {
    const { type, name, location, date, description, phone, username } = req.body;
    
    if (!username || !name || !location || !date) {
        return res.status(400).json({ 
            error: 'Username, item name, location, and date are required' 
        });
    }
    
    try {
        // Find user by username
        const user = await User.findOne({ username });
        if (!user) {
            console.error("User not found:", username);
            return res.status(400).json({ error: 'User not found' });
        }

        let imageUrl = null;
        if (req.file) {
            imageUrl = req.file.path; // Use the Cloudinary URL
        }

        // Create new product
        const product = new Product({
            userId: user._id,
            type,
            name,
            location,
            date: new Date(date),
            description,
            phone,
            imageUrl
        });

        await product.save();
        
        console.log("Item inserted successfully:", product);
        return res.json({ 
            message: 'Item added successfully', 
            itemId: product._id 
        });
    } catch (error) {
        console.error("Failed to add item:", error);
        return res.status(500).json({ 
            error: 'Failed to add item', 
            details: error.message 
        });
    }
});

export default router;