const pool = require('.=./config/db');

// Create a new user
const createUser = async ({ name, email, password, mobile }) => {
  const result = await pool.query(
    'INSERT INTO users (name, email, password, mobile) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, email, password, mobile]
  );
  return result.rows[0];
};

// Find a user by mobile
const getUserByMobile = async (mobile) => {
  const result = await pool.query('SELECT * FROM users WHERE mobile = $1', [mobile]);
  return result.rows[0];
};

// Find a user by ID
const getUserById = async (id) => {
  const result = await pool.query('SELECT id, name, email, mobile FROM users WHERE id = $1', [id]);
  return result.rows[0];
};

module.exports = { createUser, getUserByMobile, getUserById };
