import "reflect-metadata";
import { AppDataSource } from "./data-source";
import app from "./app";
import * as dotenv from "dotenv";
dotenv.config();

AppDataSource.initialize().then(() => {
  app.listen(process.env.PORT || 3000, () =>
    console.log(`Server running on port ${process.env.PORT || 3000}`)
  );
}).catch(err => console.error("DB connection error:", err));
