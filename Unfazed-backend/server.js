require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB before starting the server.
    await connectDB();

    const server = app.listen(PORT,"0.0.0.0", () => {
      console.log("---------------------------------------");
      console.log("       UNFAZED BACKEND SERVER");
      console.log("---------------------------------------");
      console.log(`Server running on port: ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log("---------------------------------------");
    });

    // Graceful shutdown
    const shutdown = (signal) => {
      console.log(`${signal} received. Closing server...`);

      server.close(() => {
        console.log("HTTP server closed.");
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));

  } catch (error) {
    console.error("Unable to start UNFAZED backend:", error.message);
    process.exit(1);
  }
};

startServer();