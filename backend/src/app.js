const express = require('express');
const cors = require('cors');
const newsRoutes = require('./routes/news');
const runCron = require('./cron/autoScrape');

const app = express();
app.use(cors());
app.use(express.json());
const analyzeRoute = require("./routes/analyze");
app.use("/api/analyze", analyzeRoute);

app.use('/api/news', newsRoutes);

runCron();

module.exports = app;
