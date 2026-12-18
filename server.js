const path = require("path");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Sportpix99 rodando na porta ${PORT}`);
});
