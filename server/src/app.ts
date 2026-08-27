import express, {
  type Request,
  type Response,
  type Application,
} from "express";
import cors from "cors";
import facilitiesRoutes from "./routes/facilitiesRoutes.js";
import unitsRoutes from "./routes/unitsRoutes.js";

const app: Application = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from TS!");
});

app.use("/api/facilities", facilitiesRoutes);
app.use("/api/units", unitsRoutes);

export default app;
