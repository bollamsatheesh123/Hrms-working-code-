const express = require('express');
const sql = require('mssql');
const dbConfig = require('../dbConfig');

const router = express.Router();

// Correct route parameter
router.get('/:username', async (req, res) => {
  const username = req.params.username;

  try {
    await sql.connect(dbConfig);
    const result = await sql.query`SELECT * FROM punchtable WHERE empname = ${username}`;
    res.json(result.recordset);
  } catch (err) {
    console.error('SQL error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
