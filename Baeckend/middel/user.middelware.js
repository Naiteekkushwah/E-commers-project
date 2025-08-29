const Jwt = require('jsonwebtoken');
const usermodel = require('../models/user.model'); // सही path रखें

module.exports.Loggined = async function (req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect('/E-/commers')
  }

  try {
    const decoded = Jwt.verify(token, process.env.JWT_SECRET);
    const user = await usermodel.findOne({ email: decoded.email });

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (err) {
    req.flash('validetion', '🔐 Token verification failed. Please log in again to continue.');
  return res.redirect('/E-/commers');
  }
};