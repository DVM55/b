const axios = require("axios");
const WebSocket = require("ws");

const getDevices = async () => {
  const response = await axios.get("http://localhost:7171/devices");

  return response.data;
};

const checkCard = async (request) => {
  const response = await axios.post(
    "http://localhost:7171/card/checkCardPresent",
    request
  );

  return response.data;
};

const getCardInfo = async (req) => {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(
      "ws://localhost:7171/finger-icao-ws"
    );

    let result = null;

    ws.on("open", () => {
      console.log("Connected to finger-icao-ws");
    });

    ws.on("message", (message) => {
      try {
        result = JSON.parse(message.toString());

        console.log("Received:", result);
      } catch (error) {
        reject(error);
      }
    });

    ws.on("error", (error) => {
      reject(error);
    });

    ws.on("close", () => {
      console.log("finger-icao-ws closed");

      resolve(result);
    });
  });
};

module.exports = {
  getDevices,
  checkCard,
  getCardInfo,
};