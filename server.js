const express = require("express");
const app = express();
const poseRoutes = require("./routes/poseRoutes");
require("./nosql/mongo");

app.use(express.json());
app.use("/api", poseRoutes);

app.listen(5000, () => console.log("Server running on 5000"));
