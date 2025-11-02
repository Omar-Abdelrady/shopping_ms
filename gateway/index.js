const express = require("express");
const cors = require("cors");
const proxy = require("express-http-proxy");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/customer", proxy("http://localhost:8001")); // customer
app.use("/shopping", proxy("http://localhost:8003")); // shopping
app.use("/", proxy("http://localhost:8002")); // product

app.use((req, res, next) => {
  return res.json({ msg: "Hello from gateway" });
});

app.listen(8000, () => {
  console.log("gateway is running on port 8001, http://localhost:8000");
});
