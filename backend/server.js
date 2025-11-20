require("dotenv").config();

const summarizeRoute = require("./src/routes/summarize");
const app = require("./src/app");

const PORT = process.env.PORT || 5000;

// 🔥 Correct API route
app.use("/api/summarize", summarizeRoute);

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
