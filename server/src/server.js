require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const uploadRoutes = require("./routes/uploadRoutes");

const app = express();

app.use(express.json());

// Upload routes
app.use("/api/uploads", uploadRoutes);

app.get("/", (req, res) => {
  res.send("Printora backend is running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Printora server running on port ${PORT}`);
  });
};

startServer();
