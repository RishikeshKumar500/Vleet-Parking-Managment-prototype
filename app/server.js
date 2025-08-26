// server.js or index.js
import express from "express";

const app = express();
app.use(express.json());

app.post("/api/contact", (req, res) => {
  const data = req.body;
  // process data
  res.json({ success: true });
});

app.listen(3000, () => console.log("Server running on port 3000"));
