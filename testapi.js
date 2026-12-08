const express = require("express");
const app = express();

// Health check / home route
app.get("/", (req, res) => {
  res.json({
    status: "alive",
    usage: "GET /convert?celsius=100",
  });
});

// Celsius -> Fahrenheit
app.get("/convert", (req, res) => {
  const celsius = parseFloat(req.query.celsius);

  if (isNaN(celsius)) {
    return res.status(400).json({ error: "celsius must be a number" });
  }

  res.json({ celsius, fahrenheit: (celsius * 9) / 5 + 32 });
});

// Hosting platforms (Render, Railway) give you the port via an env variable
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
