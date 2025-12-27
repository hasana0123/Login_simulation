const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const pool = require('../config/db');

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { first_name, last_name, user_name, password, mob_no } = req.body;
    
    // Check if user exists
    const userCheck = await pool.query(
      'SELECT * FROM users WHERE user_name = $1',
      [user_name]
    );
    
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Insert user
    const result = await pool.query(
      'INSERT INTO users (first_name, last_name, user_name, password, mob_no) VALUES ($1, $2, $3, $4, $5) RETURNING id, first_name, last_name, user_name',
      [first_name, last_name, user_name, hashedPassword, mob_no]
    );
    
    res.status(201).json({ 
      message: 'Account created successfully!',
      user: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { user_name, password } = req.body;
    
    const result = await pool.query(
      'SELECT * FROM users WHERE user_name = $1',
      [user_name]
    );
    
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const user = result.rows[0];
    const validPassword = await bcrypt.compare(password, user.password);
    
    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    req.session.userId = user.id;
    req.session.user = {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      user_name: user.user_name
    };
    
    res.json({ 
      message: 'Login successful',
      user: req.session.user
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get current user
router.get('/user', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  res.json({ user: req.session.user });
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Could not log out' });
    }
    res.json({ message: 'Logged out successfully' });
  });
});

module.exports = router;