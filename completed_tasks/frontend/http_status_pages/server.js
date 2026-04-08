const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "200.html"));
});

app.listen(PORT, () => {
  console.log(`HTTP status pages running on http://localhost:${PORT}`);
});
