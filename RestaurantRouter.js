const express = require("express");

const restaurantController = require("./controllers/RestaurantController");

const router = express.Router();


router.get("/", restaurantController.getAll);


router.get("/:id", restaurantController.getById);


router.post("/", restaurantController.create);


router.patch("/:id", restaurantController.patch);


router.put("/:id", restaurantController.put);


router.delete("/:id", restaurantController.remove);

module.exports = router;


