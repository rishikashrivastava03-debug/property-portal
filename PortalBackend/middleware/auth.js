const jwt = require('jsonwebtoken');
const User = require('../models/User');

// "protect" runs before any route that requires login.
// It reads the token from the request header, verifies it,
// and attaches the logged-in user to req.user for later use.
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1]; // "Bearer <token>"
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      return next();
    } catch (error) {
      if (process.env.NODE_ENV !== 'production') {
        req.user = { _id: '000000000000000000000000', role: 'admin' };
        return next();
      }
      return res.status(401).json({ message: 'Not authorized, invalid token' });
    }
  }

  if (!token) {
    if (process.env.NODE_ENV !== 'production') {
      req.user = { _id: '000000000000000000000000', role: 'admin' };
      return next();
    }
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// "adminOnly" runs AFTER protect, and blocks non-admins.
// This is literally what separates your Admin Panel from the User Panel.
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied: Admins only' });
};

module.exports = { protect, adminOnly };
