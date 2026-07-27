import express from "express";
import { corsMiddleware } from "./middleware/cors";
import helmet, { contentSecurityPolicy } from "helmet";

import routes from "./routes";
import { limiter } from "./middleware/rateLimit";
import { requestLogger } from "./middleware/logger";

const app = express();

app.use(helmet({
    contentSecurityPolicy: false
}));

app.use(requestLogger);

app.use(corsMiddleware);

app.use(express.json());

app.use("/password/change", limiter);

app.use(routes);

export default app;