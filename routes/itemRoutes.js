const express = require("express");
const router = express.Router();
const itemController = require("../controllers/itemController");

// READ
router.get("/", itemController.list);

// CREATE
router.get("/new", itemController.createForm);
router.post("/new", itemController.create);
router.get("/:id", itemController.detail);
// UPDATE
router.get("/:id/edit", itemController.updateForm);
router.post("/:id/edit", itemController.update);

// DELETE
router.post("/:id/delete", itemController.delete);

module.exports = router;
