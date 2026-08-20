const express = require("express");
const mkController = require("../controller/mk.controller");

const router = express.Router();

router.get("/devices", mkController.getDevices);
router.post("/checkCard", mkController.checkCard);
router.post("/getCardInfo", mkController.getCardInfo);

module.exports = router;