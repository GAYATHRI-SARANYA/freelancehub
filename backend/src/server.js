const app = require("./app");
const env = require("./config/env");
const connectDatabase = require("./config/db");

const startServer = async () => {
  await connectDatabase();

  app.listen(env.port, () => {
    console.log(`FreelanceHub backend running on port ${env.port}`);
  });
};

startServer().catch((error) => {
  console.error("Unable to start server", error);
  process.exit(1);
});
