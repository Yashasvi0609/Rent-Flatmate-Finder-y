const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const listingRoutes = require("./routes/listingRoutes");
const tenantRoutes = require("./routes/tenantRoutes");
const matchRoutes = require("./routes/matchRoutes");


const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/tenant", tenantRoutes);
app.use("/api/match", matchRoutes);
// TEST ROUTE
app.get("/test", (req, res) => {
  res.send("OK");
});

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Rent & Flatmate Finder Backend Running 🚀",
  });
});

module.exports = app;