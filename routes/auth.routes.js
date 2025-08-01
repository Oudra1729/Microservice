const express = require('express');
const router = express.Router();
const { register, login,getAllUsers, updateProfile, deleteProfile } = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.get('/', getAllUsers);


router.get('/', authMiddleware, getAllUsers);

router.get('/me', authMiddleware, (req, res) => {
  res.json(req.user);
});

router.put('/me', authMiddleware, updateProfile);


router.delete('/me', authMiddleware, deleteProfile);


router.get('/me', authMiddleware, (req, res) => {
  res.json(req.user);
});

module.exports = router;
