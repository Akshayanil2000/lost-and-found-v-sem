import express from "express";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import { CloudinaryStorage } from "multer-storage-cloudinary";

const router = express.Router();

// Multer storage using Cloudinary
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "lost-and-found",
        allowed_formats: ["jpg", "png", "jpeg"],
        transformation: [{ width: 500, height: 500, crop: "limit" }]
    },
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});

router.post("/", upload.single("image"), async (req, res) => {
    try {
        console.log("Received file upload request");
        
        if (!req.file) {
            console.log("No file received in request");
            return res.status(400).json({ error: "No file uploaded" });
        }

        console.log("File uploaded successfully:", req.file);
        
        // Return the secure URL of the uploaded image
        res.json({ 
            success: true,
            imageUrl: req.file.path,
            public_id: req.file.filename
        });
    } catch (error) {
        console.error("Error uploading image:", error);
        res.status(500).json({ 
            success: false,
            error: "Image upload failed",
            details: error.message 
        });
    }
});

export default router;
