const path = require("path");
const version = process.env.MODEL_VERSION;

module.exports = {
  AuthentificationController: require(path.join(
    __dirname,
    version,
    "auth.controller"
  )),
  ContentsController: require(path.join(
    __dirname,
    version,
    "contents.controller"
  )),
};
