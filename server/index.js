const express = require('express');
const { errorHandler } = require("./middleware/errorHandler");

// dataDir do main truyền vào qua biến môi trường.
// Chạy standalone (npm run dev) thì fallback về ./data.
const dataDir = process.env.APP_DATA_DIR || require('path').join(__dirname, '../../data');

const routes = require("./router");

const api = express();
api.use(express.json());

api.use('/api', routes);

api.use(errorHandler);

// port 0 = OS cấp port trống, tránh xung đột
const server = api.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  console.log(`[server] listening on ${port}`);

  if (process.parentPort) {
    process.parentPort.postMessage({ type: 'ready', port });
  }
});

server.on('error', (err) => {
  if (process.parentPort) {
    process.parentPort.postMessage({ type: 'error', message: err.message });
  }
  process.exit(1);
});

// Thoát sạch khi main gọi kill()
process.on('SIGTERM', () => server.close(() => process.exit(0)));