const express = require("express");
const app = express();
const path = require("path");

require("dotenv").config();
const cors = require("cors");

app.use(cors());

const PORT = process.env.PORT || 5000;

require("./config/db")();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.send("Server created");
});

const taskRoute = require("./routes/taskRoutes");
const blogRoute = require("./routes/blog.route");

app.use("/api/task", taskRoute);
app.use("/api/blog", blogRoute);

app.listen(PORT, () => {
  console.log(`Server is created => http://localhost:${PORT}`);
});
