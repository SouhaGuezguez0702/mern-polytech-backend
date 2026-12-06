const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// 1. Protection des routes privées : vérifie la validité du JWT
const protect = async (req, res, next) => {
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        return res.status(401).json({ message: 'Non autorise, utilisateur introuvable' });
      }
      return next();
    } catch (err) {
  // Exercice 3 : jeton expiré
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Votre session a expire, veuillez vous reconnecter' });
  }
  return res.status(401).json({ message: 'Non autorise, token invalide ou expire' });
}
  }
  return res.status(401).json({ message: 'Non autorise, aucun token fourni' });
};

// 2. Contrôle d'accès basé sur les rôles (RBAC)
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ message: 'Acces refuse : droits administrateur requis' });
};

module.exports = { protect, adminOnly };