import express from 'express';
const Router = express.Router();
import { User } from '../Model/user.js'; 
import connectDB from '../db.js';

Router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  await connectDB();
  try {
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.send('User Registered Successfully');
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

Router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  await connectDB();
  try {
    const user = await User.findOne({ email, password });
    if (user) {
      res.send(user);
    } else {
      return res.status(400).json({ message: 'Login failed' });
    }
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

export default Router;

