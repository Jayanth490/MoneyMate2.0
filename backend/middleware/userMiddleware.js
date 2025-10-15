const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const userQuery = await pool.query(
        'SELECT id, name, email, mobile FROM users WHERE id = $1',
        [decoded.id]
      );

      if (userQuery.rows.length === 0) {
        return res.status(401).json({ msg: 'Not authorized, user not found' });
      }

      req.user = userQuery.rows[0];
      next();
    } catch (err) {
      console.error(err);
      return res.status(401).json({ msg: 'Not authorized, token failed' });
    }
  } else {
    return res.status(401).json({ msg: 'No token, not authorized' });
  }
};

module.exports = { protect };
