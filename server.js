
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "WINGO AI PRO",
    status: "Online",
    message: "Prediction API Ready"
  });
});

app.post("/api/wingo/analyze", (req, res) => {
  const { period, results } = req.body;

  if (!period || !Array.isArray(results) ||
      results.length < 5 ||
      !results.every(n => Number.isInteger(n) && n >= 0 && n <= 9)) {
    return res.status(400).json({
      error: "Enter period and at least 5 valid results (0-9)"
    });
  }

  const counts = Array(10).fill(0);
  results.forEach(n => counts[n]++);

  const ranked = counts
    .map((count, number) => ({ number, count }))
    .sort((a, b) => b.count - a.count);

  const big = results.filter(n => n >= 5).length;
  const small = results.length - big;

  res.json({
    name: "WINGO AI PRO",
    period,
    analysis: "Historical Statistical Analysis",
    numberFrequency: counts,
    mostFrequentNumbers: ranked.slice(0, 3),
    bigSmall: {
      big,
      small,
      trend: big > small ? "Big" :
             small > big ? "Small" : "Equal"
    },
    nextRound: "No guaranteed prediction",
    note: "Past results do not guarantee future outcomes."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("WINGO AI PRO running on port " + PORT);
});
