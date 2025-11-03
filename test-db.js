const pool = require("./config/database");

(async () => {
  try {
    const result = await pool.query("SELECT column_name FROM information_schema.columns WHERE table_name='users'");
    console.log(result.rows);
  } catch (err) {
    console.error("DB ERROR:", err);
  } finally {
    pool.end();
  }
})();
