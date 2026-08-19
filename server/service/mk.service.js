const axios = require("axios");

const getDevices = async () => {
  const response = await axios.get("http://localhost:7171/devices");

  return response.data;
};

const checkCard = async (req) => {
  const response = await axios.post(
    "http://localhost:7171/card/checkCardPresent",
    {
      req,
    }
  );

  return response.data;
};

module.exports = {
  getDevices,
  checkCard,
};