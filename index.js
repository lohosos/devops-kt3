const express = require("express");
const app = express();
app.get("/", (req, res) => res.send("KT3 App"));
app.get("/health", (req, res) => res.json({ status: "ok" }));
if (require.main === module) {
  app.listen(process.env.PORT || 3000);
}
module.exports = app;
// feature kt3
