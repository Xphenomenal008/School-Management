const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Add a new school
router.post('/addSchool', async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    if (!name || !address || !latitude || !longitude) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const [result] = await db.query(
      "INSERT INTO schoolss (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
      [name, address, latitude, longitude]
    );

    res.status(201).json({ message: "School added successfully", schoolId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// List all schools
router.get('/listSchools', async (req, res) => {
  try {
    let { latitude, longitude } = req.query;

    let query = "SELECT * FROM schoolss";
    let params = [];

    if (latitude && longitude) {
      latitude = parseFloat(latitude);
      longitude = parseFloat(longitude);

      query = `
        SELECT *, 
        (6371 * acos(
          cos(radians(?)) * cos(radians(latitude)) *
          cos(radians(longitude) - radians(?)) +
          sin(radians(?)) * sin(radians(latitude))
        )) AS distance
        FROM schoolss
        ORDER BY distance ASC
      `;
      params = [latitude, longitude, latitude];
    }

    const [rows] = await db.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;