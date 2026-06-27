const Restaurant = require("../models/Restaurant");

function formatRestaurantDoc(doc) {
  // keep response structure similar to old JSON: { info: {...} }
  if (!doc) return null;
  return {
    ...doc.toObject?.(),
  };
}

exports.getAll = async (req, res) => {
  const restaurants = await Restaurant.find({});
  res.status(200).json({
    status: "success",
    results: restaurants.length,
    data: restaurants,
  });
};

exports.getById = async (req, res) => {
  const { id } = req.params;

  const restaurant = await Restaurant.findOne({ "info.id": id });

  if (!restaurant) {
    return res.status(404).json({
      status: "fail",
      message: "Restaurant not found",
    });
  }

  return res.status(200).json({
    status: "success",
    data: restaurant,
  });
};

exports.create = async (req, res) => {
  const payload = {
    info: {
      id: req.body.id,
      name: req.body.name,
      locality: req.body.locality,
      areaName: req.body.areaName,
      costForTwo: req.body.costForTwo,
      cuisines: req.body.cuisines || [],
      avgRating: req.body.avgRating || 0,
      opened: req.body.opened !== undefined ? req.body.opened : true,
    },
  };

  if (!payload.info.id || !payload.info.name) {
    return res.status(400).json({
      status: "fail",
      message: "id and name are required",
    });
  }

  const exists = await Restaurant.findOne({ "info.id": payload.info.id });
  if (exists) {
    return res.status(409).json({
      status: "fail",
      message: "Restaurant with this id already exists",
    });
  }

  const created = await Restaurant.create(payload);

  return res.status(201).json({
    status: "success",
    message: "Restaurant added successfully",
    data: created,
  });
};

exports.patch = async (req, res) => {
  const { id } = req.params;

  const existing = await Restaurant.findOne({ "info.id": id });
  if (!existing) {
    return res.status(404).json({
      status: "fail",
      message: "Restaurant not found",
    });
  }

  const patchBody = req.body || {};
  const infoPatch = patchBody.info && typeof patchBody.info === "object" ? patchBody.info : patchBody;

  const updated = await Restaurant.findOneAndUpdate(
    { "info.id": id },
    { $set: { "info": { ...existing.info, ...infoPatch } } },
    { new: true }
  );

  return res.status(200).json({
    status: "success",
    message: "Restaurant updated successfully",
    data: updated,
  });
};

exports.put = async (req, res) => {
  const { id } = req.params;

  const existing = await Restaurant.findOne({ "info.id": id });
  if (!existing) {
    return res.status(404).json({
      status: "fail",
      message: "Restaurant not found",
    });
  }

  const body = req.body || {};
  const infoReplace = body.info && typeof body.info === "object" ? body.info : body;

  const updated = await Restaurant.findOneAndUpdate(
    { "info.id": id },
    {
      $set: {
        "info": {
          ...existing.info,
          ...infoReplace,
          id: id,
        },
      },
    },
    { new: true }
  );

  return res.status(200).json({
    status: "success",
    message: "Restaurant replaced successfully",
    data: updated,
  });
};

exports.remove = async (req, res) => {
  const { id } = req.params;

  const removed = await Restaurant.findOneAndDelete({ "info.id": id });

  if (!removed) {
    return res.status(404).json({
      status: "fail",
      message: "Restaurant not found",
    });
  }

  return res.status(200).json({
    status: "success",
    message: "Restaurant deleted successfully",
    data: removed,
  });
};


