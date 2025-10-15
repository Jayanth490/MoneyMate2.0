const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
  const { name, email, password, phone } = req.body;
  try {
    const userCheck = await pool.query(
      'SELECT * FROM users WHERE mobile = $1',
      [phone]
    );
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ msg: 'User with this phone exists!' });
    }

    const passhash = await bcrypt.hash(password, 10);

    const newUser = await pool.query(
      'INSERT INTO users (name, email, mobile, password) VALUES ($1, $2, $3, $4) RETURNING id, name, email, mobile',
      [name, email, phone, passhash]
    );

    const user = newUser.rows[0];
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ user, token });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

const login = async (req, res) => {
  const { phone, password } = req.body;
  try {
    const userQuery = await pool.query('SELECT * FROM users WHERE mobile = $1', [phone]);
    if (userQuery.rows.length === 0) {
      return res.status(400).json({ msg: 'Account not found, register!' });
    }

    const user = userQuery.rows[0];
    const isCorrect = await bcrypt.compare(password, user.password);
    if (!isCorrect) return res.status(400).json({ msg: 'Wrong password! Try again' });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(200).json({ user: { id: user.id, phone: user.mobile, name: user.name, email: user.email }, token });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

module.exports = { register, login };
