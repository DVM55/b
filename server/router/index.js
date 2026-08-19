const express = require("express");

const mkRouter = require("./mk.route");

const router = express.Router();

router.use("/mk", mkRouter);

module.exports = router;