require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const pool = require('./config/db'); // PostgreSQL pool
const cron = require('node-cron');

const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, { polling: true });

// ===================== START COMMAND =====================
bot.onText(/\/start/, async (msg) => {
  const chatId = msg.chat.id;
  const firstName = msg.from.first_name;

  try {
    const userQuery = await pool.query('SELECT id FROM users WHERE telegram_id = $1', [chatId]);
    const isRegistered = userQuery.rows.length > 0;

    const welcomeText = isRegistered
      ? `🎉 Welcome back ${firstName}! Choose an option below:`
      : `👋 Welcome ${firstName}!\nYou are not registered yet.\nPlease register using /register <phone>`;

    const buttons = isRegistered
      ? [
          [{ text: "Add Expense", callback_data: "add_expense" }],
          [{ text: "View Balance", callback_data: "view_balance" }],
          [{ text: "Categories", callback_data: "view_categories" }],
          [{ text: "Report", callback_data: "view_report" }]
        ]
      : [];

    bot.sendMessage(chatId, welcomeText, { reply_markup: { inline_keyboard: buttons } });
  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, '❌ Something went wrong. Please try again later.');
  }
});

// ===================== REGISTER =====================
bot.onText(/\/register (\d{10})/, async (msg, match) => {
  const chatId = msg.chat.id;
  const phone = match[1];

  try {
    const userQuery = await pool.query('SELECT id FROM users WHERE mobile = $1', [phone]);
    if (userQuery.rows.length === 0) {
      return bot.sendMessage(chatId, '⚠️ No account found with this phone. Please register in the app first.');
    }

    await pool.query('UPDATE users SET telegram_id = $1 WHERE mobile = $2', [chatId, phone]);
    bot.sendMessage(chatId, '✅ Telegram linked successfully! Use /start to see the menu.');
  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, '❌ Failed to link Telegram. Try again later.');
  }
});

// ===================== CALLBACK QUERY HANDLER =====================
bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  try {
    const userQuery = await pool.query('SELECT id FROM users WHERE telegram_id = $1', [chatId]);
    if (userQuery.rows.length === 0) return bot.sendMessage(chatId, '⚠️ Register first with /register <phone>');
    const user_id = userQuery.rows[0].id;

    // ---------- ADD EXPENSE FLOW ----------
    if (data === "add_expense") {
      bot.sendMessage(chatId, "💰 Enter the amount you want to add:");

      const onAmountMessage = async (msg) => {
        const amount = parseFloat(msg.text);
        if (isNaN(amount) || amount <= 0) {
          return bot.sendMessage(chatId, "❌ Invalid amount. Please try /start and select Add Expense again.");
        }

        // Send category buttons
        const categories = ["Food", "Transport", "Shopping", "Entertainment", "Other"];
        const keyboard = categories.map(cat => [{ text: cat, callback_data: `category_${cat}_${amount}` }]);
        bot.sendMessage(chatId, "Select a category:", { reply_markup: { inline_keyboard: keyboard } });

        // Remove listener after first use
        bot.removeListener("message", onAmountMessage);
      };

      bot.on("message", onAmountMessage);
    }

    // ---------- SELECT CATEGORY ----------
    if (data.startsWith("category_")) {
      const parts = data.split("_");
      const category = parts[1];
      const amount = parseFloat(parts[2]);

      await pool.query(
        'INSERT INTO expenses (user_id, category, amount, expense_date) VALUES ($1, $2, $3, $4)',
        [user_id, category, amount, new Date()]
      );

      bot.sendMessage(chatId, `✅ Expense added: $${amount} in ${category}`);
    }

    // ---------- VIEW BALANCE ----------
    if (data === "view_balance") {
      const result = await pool.query('SELECT SUM(amount) AS total FROM expenses WHERE user_id = $1', [user_id]);
      const total = result.rows[0].total || 0;
      bot.sendMessage(chatId, `💰 Your total expenses: $${total}`);
    }

    // ---------- VIEW CATEGORIES ----------
    if (data === "view_categories") {
      const result = await pool.query(
        'SELECT category, SUM(amount) AS total FROM expenses WHERE user_id = $1 GROUP BY category ORDER BY total DESC',
        [user_id]
      );

      if (result.rows.length === 0) return bot.sendMessage(chatId, '📭 No expenses yet.');
      let message = "📊 Expenses by category:\n";
      result.rows.forEach(row => message += `💸 ${row.category}: $${row.total}\n`);
      bot.sendMessage(chatId, message);
    }

    // ---------- VIEW REPORT ----------
    if (data === "view_report") {
      bot.sendMessage(chatId, "📄 Send report command like this:\n/report 2025-10\n/report 2025-10-01 to 2025-10-15");
    }

  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, '❌ Something went wrong.');
  }
});

// ===================== REPORT COMMAND =====================
bot.onText(/\/report (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const input = match[1].trim();

  try {
    const userQuery = await pool.query('SELECT id FROM users WHERE telegram_id = $1', [chatId]);
    if (userQuery.rows.length === 0) return bot.sendMessage(chatId, '⚠️ Register first with /register <phone>');
    const user_id = userQuery.rows[0].id;

    let query, params;
    if (/^\d{4}-\d{2}-\d{2}\s+to\s+\d{4}-\d{2}-\d{2}$/.test(input)) {
      const [start, end] = input.split('to').map(s => s.trim());
      query = `
        SELECT category, SUM(amount) AS total 
        FROM expenses 
        WHERE user_id = $1 AND expense_date BETWEEN $2 AND $3
        GROUP BY category ORDER BY total DESC
      `;
      params = [user_id, start, end];
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(input)) {
      query = `
        SELECT category, SUM(amount) AS total 
        FROM expenses 
        WHERE user_id = $1 AND to_char(expense_date, 'YYYY-MM-DD') = $2
        GROUP BY category ORDER BY total DESC
      `;
      params = [user_id, input];
    } else if (/^\d{4}-\d{2}$/.test(input)) {
      query = `
        SELECT category, SUM(amount) AS total 
        FROM expenses 
        WHERE user_id = $1 AND to_char(expense_date, 'YYYY-MM') = $2
        GROUP BY category ORDER BY total DESC
      `;
      params = [user_id, input];
    } else {
      return bot.sendMessage(chatId, '❌ Invalid format. Use YYYY-MM-DD, YYYY-MM, or YYYY-MM-DD to YYYY-MM-DD.');
    }

    const result = await pool.query(query, params);
    if (result.rows.length === 0) return bot.sendMessage(chatId, '📭 No expenses found for this period.');

    let message = `📅 Expense report for ${input}:\n\n`;
    result.rows.forEach(row => message += `💸 ${row.category}: $${row.total}\n`);

    bot.sendMessage(chatId, message);
  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, '❌ Failed to fetch report.');
  }
});

// ===================== DAILY REMINDERS =====================
cron.schedule('0 20 * * *', async () => {
  try {
    const users = await pool.query('SELECT telegram_id FROM users WHERE telegram_id IS NOT NULL');
    users.rows.forEach(user => {
      bot.sendMessage(user.telegram_id, '⏰ Don’t forget to log today’s expenses! Stay on track 💪');
    });
  } catch (err) {
    console.error('❌ Failed to send daily reminders:', err);
  }
});

console.log('💬 Telegram bot is running...');
