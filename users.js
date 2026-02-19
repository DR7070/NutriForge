import express from 'express';
import User from '../models/User.js';
import { authRequired } from '../middleware/auth.js';

const router = express.Router();

// Save/update user form data (authenticated required for persistent linkage)
router.post('/', authRequired, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const update = req.body;
    const user = await User.findByIdAndUpdate(userId, update, {
      new: true,
      runValidators: true
    });
    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', authRequired, async (req, res, next) => {
  try {
    if (req.params.id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
});

export default router;


