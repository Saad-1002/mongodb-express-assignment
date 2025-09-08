const express = require('express');
const { resolve } = require('path');
const mongoose = require('mongoose');   
require('dotenv').config();

const app = express();
const port = 4000;

app.use(express.static('static'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB!");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
  });

app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

app.listen(port, () => {
  console.log(`🚀 Example app listening at http://localhost:${port}`);
});
