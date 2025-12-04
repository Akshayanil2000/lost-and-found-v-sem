import express from 'express';
import User from '../schemas/User.js';
import { comparePassword } from '../utils/userUtils.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Received login request for:", email);

    // Check for missing fields
    if (!email || !password) {
      console.log("Missing required fields");
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      console.log("User not found:", email);
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      console.log("Invalid password for user:", email);
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Return success response
    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    console.error("Error stack:", error.stack);
    res.status(500).json({ error: "Error during login" });
  }
});

export default router;
