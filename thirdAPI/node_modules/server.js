const express = require('express');
const cors = require('cors');
require('dotenv').config();

const punchRoutes = require('./routes/punchRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/punchdata', punchRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Punch API running on port ${PORT}`);
});
