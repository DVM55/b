const identificationService = require("../service/identification.service");

const sendIdentification = async (req, res) => {
  const data = await identificationService.sendIdentification(req);

  const result = {
    status: 1,
    data,
    message: null,
  };

    return res.status(200).json(result);    
};

module.exports = {
  sendIdentification,
};