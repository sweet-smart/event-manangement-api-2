import { DataTypes } from "sequelize";
import sequelize from "../config/dbsql.js";
import User from "./user.js";

const Event = sequelize.define("Event", {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  date: { type: DataTypes.DATE, allowNull: false },
  location: { type: DataTypes.STRING, allowNull: false },
});

// Relationships
Event.belongsTo(User, { as: "organizer", foreignKey: "organizerId" });

export default Event;
