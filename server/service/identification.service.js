require("dotenv").config();
const axios = require("axios");
const { AppException } = require("../middleware/errorHandler");

const sendIdentification = async (req) => {

    const token = await getAuthentication();

    const response = await axios.post(
        `${process.env["URL-EKYC"]}/api/nfc-scanner/send-data`,
        req.body,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            timeout: 30000,
        }
    );
    if (response.data?.status !== 1) {
        throw new AppException(
            response.data?.msg || "Gửi không thành công",
            response.data?.status || 400
    );
    }
    return response.data.data;
};


const getAuthentication = async () => {
  const response = await axios.post(
    `${process.env["URL-EKYC"]}/api/authenticate`,
    {
      username: process.env.USERNAME,
      password: process.env.PASSWORD,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 30000, 
    }
  );

  if (response.data?.status !== 1) {
    throw new AppException(
      response.data?.msg || "Xác thực không thành công",
      response.data?.status || 401
    );
  }

  return response.data.data.token;
};

module.exports = {
  sendIdentification,
};