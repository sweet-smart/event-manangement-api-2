import mysql from "mysql2/promise";
import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();


const { DB_NAME, DB_USER, DB_PASS, DB_HOST, DB_DIALECT } = process.env;

// Ensure DB exists
const createDatabase = async () => {
  const connection = await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASS,
  });
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
};

await createDatabase();

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  dialect: DB_DIALECT,
});

export default sequelize;
