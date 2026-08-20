require("dotenv").config();

const express = require("express");
const { errorHandler } = require("./middleware/errorHandler");
const cors = require("cors");

const routes = require("./router");

const api = express();

api.use(express.json());

api.use(cors());

api.use("/api", routes);

api.use(errorHandler);

const PORT = process.env.PORT;
const HOST = process.env.HOST;

const server = api.listen(PORT, HOST, () => {
  console.log(`[server] listening on ${HOST}:${PORT}`);
});

// Electron/Main process yêu cầu BE dừng
process.on("SIGTERM", () => {
  server.close(() => {
    process.exit(0);
  });
});