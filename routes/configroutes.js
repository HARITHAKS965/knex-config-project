const express = require("express");
const router = express.Router();
const configController = require("../controllers/configcontroller");

// GET all configs
router.get("/", configController.getAllConfigs);

// GET config by id
router.get("/:id", configController.getConfigById);

// POST insert config
router.post("/", configController.createConfig);

// PUT update isActive true/false
router.put("/:id/active", configController.updateIsActive);

module.exports = router;
