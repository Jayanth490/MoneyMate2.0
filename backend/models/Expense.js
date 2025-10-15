const pool = require('./config/db');

const createExpense = async ({ user_id, category, amount, expense_date }) => {
  const result = await pool.query(
    `INSERT INTO expenses (user_id, category, amount, expense_date) 
     VALUES ($1, $2, $3, $4) 
     RETURNING *`,
    [user_id, category, amount, expense_date || new Date()]
  );
  return result.rows[0];
};

const getExpensesByUser = async (user_id) => {
  const result = await pool.query(
    'SELECT * FROM expenses WHERE user_id = $1 ORDER BY expense_date DESC',
    [user_id]
  );
  return result.rows;
};

module.exports = { createExpense, getExpensesByUser };
