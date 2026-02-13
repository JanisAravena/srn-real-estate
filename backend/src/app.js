const express = require("express");
const cors = require("cors");
const spaceshipsRoutes = require("./routes/spaceships.routes");

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.use(spaceshipsRoutes);

  return app;
}

module.exports = { createApp };
