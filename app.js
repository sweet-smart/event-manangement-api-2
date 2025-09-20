import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/dbsql.js";
import userRoutes from "./routes/user.js";
import eventRoutes from "./routes/event.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);

sequelize
  .sync({ alter: true })
  .then(() => console.log("✅ MySQL Connected & Synced"))
  .catch((err) => console.error("❌ DB Error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
