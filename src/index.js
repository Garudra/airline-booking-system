import express from "express";
import * as ServerConfig from "./config/index.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ msg: "hello" });
});

app.listen(ServerConfig.PORT, () => {
  ServerConfig.logger.info(`server running on ${ServerConfig.PORT}`);
});
