const express = require('express');
const router = express.Router();
const {
  getAllArticles, getArticleById, createArticle, updateArticle, deleteArticle, getMyArticles
} = require('../Controller/ArticleController');
const { protect } = require('../middlewares/authMiddleware');

// Consultation publique
router.get('/', getAllArticles);

// Exercice 2 : articles de l'utilisateur connecté (AVANT /:id)
router.get('/my-articles', protect, getMyArticles);

router.get('/:id', getArticleById);

// Écriture protégée par JWT
router.post('/', protect, createArticle);
router.put('/:id', protect, updateArticle);
router.delete('/:id', protect, deleteArticle);

module.exports = router;