const express = require("express");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  return res.json({ msg: "Hello from shopping" });
});

app.listen(8003, () => {
  console.log("shopping is running on port 8003, http://localhost:8003");
});
