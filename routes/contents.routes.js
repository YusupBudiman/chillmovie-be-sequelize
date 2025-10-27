const router = require("express").Router();
const { ContentsController } = require("../controllers");
const { Middleware } = require("../middleware");

// GET all
router.get(
  "/contents",
  Middleware.authenticate,
  ContentsController.getContents
);

// GET by ID
router.get(
  "/contents/:id",
  Middleware.authenticate,
  ContentsController.getContentById
);

// CREATE
router.post(
  "/contents",
  Middleware.authenticate,
  ContentsController.createContent
);

// UPDATE by ID
router.put(
  "/contents/:id",
  Middleware.authenticate,
  ContentsController.updateContent
);

// DELETE by ID
router.delete(
  "/contents/:id",
  Middleware.authenticate,
  ContentsController.deleteContent
);

module.exports = router;
