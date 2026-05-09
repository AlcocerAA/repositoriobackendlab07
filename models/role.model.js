import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Role = sequelize.define("role", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING
  }
});

export default Role;