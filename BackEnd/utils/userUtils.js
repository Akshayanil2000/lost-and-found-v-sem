import bcrypt from 'bcrypt';
import User from '../schemas/User.js';

// Function to hash password
export const hashPassword = async (password) => {
  try {
    console.log("Generating salt...");
    const salt = await bcrypt.genSalt(10);
    console.log("Salt generated:", salt);
    
    console.log("Hashing password...");
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log("Password hashed successfully");
    
    return hashedPassword;
  } catch (error) {
    console.error("Error hashing password:", error);
    console.error("Error stack:", error.stack);
    throw error;
  }
};

// Function to create a new user
export const createUser = async (username, email, password) => {
  try {
    console.log("Creating new user...");
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("Email already exists:", email);
      throw new Error("Email already registered");
    }
    
    // Hash the password
    const hashedPassword = await hashPassword(password);
    
    // Create new user
    const user = new User({
      username,
      email,
      password: hashedPassword
    });
    
    // Save the user
    await user.save();
    console.log("User registered successfully:", user);
    
    return user;
  } catch (error) {
    console.error("Error creating user:", error);
    console.error("Error stack:", error.stack);
    throw error;
  }
};

// Function to compare password
export const comparePassword = async (candidatePassword, hashedPassword) => {
  try {
    return await bcrypt.compare(candidatePassword, hashedPassword);
  } catch (error) {
    console.error("Error comparing passwords:", error);
    console.error("Error stack:", error.stack);
    throw error;
  }
}; 