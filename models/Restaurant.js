const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema(
  {
    info: {
      id: { type: String, required: true, unique: true },
      name: { type: String, required: true },
      locality: { type: String },
      areaName: { type: String },
      costForTwo: { type: String },
      cuisines: { type: [String], default: [] },
      avgRating: { type: Number, default: 0 },
      opened: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Restaurant", RestaurantSchema);

