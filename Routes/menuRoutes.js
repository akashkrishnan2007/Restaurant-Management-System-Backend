const express = require("express");
const router = express.Router();
const menuController = require("../controllers/menuController");

router.post("/", menuController.addMenu);
router.get("/", menuController.getMenu);
router.delete("/:id", menuController.deleteMenu);

module.exports = router;
