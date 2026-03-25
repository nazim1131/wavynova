import express from "express";
import { expressLoader } from "./loaders/expressLoader.js";

const app = express();

expressLoader(app);

export default app;
