const router = require("express").Router();
const { AuthentificationController } = require("../controllers");
const { Middleware } = require("../middleware");

router.get(
  "/profile",
  Middleware.authenticate,
  AuthentificationController.profile
);
router.post("/login", AuthentificationController.login);
router.post("/register", AuthentificationController.register);
router.get("/activation", AuthentificationController.activation);
router.post(
  "/upload",
  Middleware.authenticate,
  Middleware.upload.single("file"),
  AuthentificationController.upload
);

module.exports = router;
