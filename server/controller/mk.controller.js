const deviceService = require("../service/mk.service");

const getDevices = async (req, res) => {
  const data = await deviceService.getDevices();

  res.json(data);
};

const checkCard = async (req, res) => {
  const data = await deviceService.checkCard(req.body);

  return res.json(data);
};

module.exports = {
  getDevices,
  checkCard,
};