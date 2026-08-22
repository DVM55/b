const express = require("express");

const mkRouter = require("./mk.route");
const identificationRouter = require("./identification.route");

const router = express.Router();

router.use("/mk", mkRouter);
router.use("/mk/sendIdentification", identificationRouter);

module.exports = router;