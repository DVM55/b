const express = require("express");
const identificationController = require("../controller/identification.controller");
const sendIdentificationSchema = require("../schema/sendIdentification.schema");
const validate = require("../middleware/validate");

const router = express.Router();

router.post(
  "/",
  validate(sendIdentificationSchema),
  identificationController.sendIdentification
);

module.exports = router;