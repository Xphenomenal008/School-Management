const express = require('express');
const dotenv = require('dotenv');
const db = require('./config/db');
const schoolRoutes=require('./routes/schoolRoutes')

dotenv.config();

const app = express();
app.use(express.json());
app.use('/api',schoolRoutes)
// Test DB connection
db.getConnection()
  .then(conn => {
    console.log("Database connected successfully!");
    conn.release();
  })
  .catch(err => {
    console.error("Database connection failed:", err);
  });

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});