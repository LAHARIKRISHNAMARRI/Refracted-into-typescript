import express from "express";
import cors from "cors";

import fundRoute from "./routes/fundRoute";
import sipRoute from "./routes/sipRoute";
import investorRoute from "./routes/investorRoute";

import db  from "./utility/dbManager";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/funds", fundRoute);

app.use("/api/sips", sipRoute);

app.use("/api/investor", investorRoute);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});