const deviceService = require("../service/mk.service");

const getDevices = async (req, res) => {
  const data = await deviceService.getDevices();

  const result = {
    status: 1,
    data,
    message: null,
  };

  return res.status(200).json(result);
};

const checkCard = async (req, res) => {
  const data = await deviceService.checkCard(req.body);

  const result = {
    status: 1,
    data,
    message: null,
  };

  return res.status(200).json(result);
};

const getCardInfo = async (req, res) => {
  const data = await deviceService.getCardInfo(req.body);

  const result = {
    status: 1,
    data,
    message: null,
  };

  return res.status(200).json(result);
};

module.exports = {
  getDevices,
  checkCard,
  getCardInfo,
};