const express = require("express");

const app = express();

const restaurantRouter = require("./RestaurantRouter");

app.use(express.json());

app.use("/api/v1/restaurant", restaurantRouter);

const { connectDB } = require("./utils/db");

const PORT = process.env.PORT_NO || process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect MongoDB:", err.message || err);
    // Still start server (in case they want to test without DB)
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT} (Mongo not connected)`);
    });
  });


