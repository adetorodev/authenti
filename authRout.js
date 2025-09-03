import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { users } from './users.js';
import dotenv from 'dotenv'
import { authenticateToken } from './authMiddleware.js';

const router = express.Router();

// Register
router.post("/register", async(req, res) => {
    try {
        // Get user input
        const {username, password} = req.body;

        // check if user exists
        const existingUser = users.find(u => u.username === username);
        if(existingUser) {
            res.status(400).json({message: "Username already exists"})
        }
        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save the user
        const newUser = { id: 94559584304, username: username, password: hashedPassword}
        users.push(newUser)

        // return a success message
        res.status(201).json({message: "User registered successfully"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

router.post("/login", async(req, res) => {
    try {
        // Get user input
        const {username, password} = req.body;
        // Validate user input
        if(!(username && password)) {
            return res.status(400).json({message: "All input is required"});
        }
        console.log(users)

        // check if user exists
        const user = users.find(u => u.username === username);
        if(!user) return res.status(400).json({message: "Invalid Credentials"});
        console.log("Ade")
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({message: "Invalid Credentials"});

        // create JWT token
console.log("uriri")
        const token = jwt.sign(
            {id: user.id, username: user.username},
            process.env.jwtToken,
            {expiresIn: "2h"}
        )
        console.log(token)

        res.status(200).json({token})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

router.get("/profile", authenticateToken, (req, res) => {
    res.status(200).json({message: "This is the profile page", user: req.user})
})

export default router;