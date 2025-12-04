import express from 'express';
import { createUser } from '../utils/userUtils.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    console.log("Received signup request for:", { username, email });

    // Check for missing fields
    if (!username || !email || !password) {
      console.log("Missing required fields");
      return res.status(400).json({ error: "All fields are required" });
    }

    // Create new user using utility function
    const user = await createUser(username, email, password);
    
    // Return success response
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Signup error:", error);
    console.error("Error stack:", error.stack);
    
    // Handle specific errors
    if (error.message === "Email already registered") {
      return res.status(400).json({ error: "Email already registered" });
    }
    
    // Generic error response
    res.status(500).json({ error: "Error registering user" });
  }
});

export default router;
