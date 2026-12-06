const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, getAllUsers, updatePassword, updateUserRole } = require('../Controller/userController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes publiques
router.post('/register', registerUser);
router.post('/login', loginUser);

// Route privée (JWT)
router.get('/profile', protect, getUserProfile);

// Route admin (JWT + rôle admin)
router.get('/', protect, adminOnly, getAllUsers);
// ...
router.put('/update-password', protect, updatePassword);   // Exercice 1
router.put('/:id/role', protect, adminOnly, updateUserRole); // Exercice 2
module.exports = router;