import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";

const app: Express = express();

// Fix pino-http for Vercel
const httpLogger =
  (pinoHttp as any).default ? (pinoHttp as any).default() : pinoHttp();

app.use(httpLogger);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
