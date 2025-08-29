const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");

router.get("/", categoryController.list);
router.get("/new", categoryController.createForm);
router.post("/new", categoryController.create);
router.get("/:id", categoryController.detail);
router.get("/:id/edit", categoryController.updateForm);
router.post("/:id/edit", categoryController.update);
router.post("/:id/delete", categoryController.delete);

module.exports = router;
