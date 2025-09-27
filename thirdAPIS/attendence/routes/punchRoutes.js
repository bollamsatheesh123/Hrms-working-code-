const express = require('express');
const sql = require('mssql');
const dbConfig = require('../dbConfig');

const router = express.Router();

router.get('/:username', async (req, res) => {
  const username = req.params.username?.trim().toLowerCase();

  try {
    const pool = await sql.connect(dbConfig); // ✅ Await the connection and store the pool

    const result = await pool.request()
      .input('username', sql.VarChar, username)
      .query('SELECT * FROM punchtable WHERE LOWER(empname) = @username');

    if (!result.recordset || result.recordset.length === 0) {
      return res.status(404).json({ message: 'No records found for user' });
    }

    res.json(result.recordset);
  } catch (err) {
    console.error('SQL error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
