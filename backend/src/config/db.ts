import pg from "pg";
import dotenv from "dotenv";
import { Sequelize } from "sequelize";
dotenv.config();

const db = new pg.Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: "futsalhub",
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
  idleTimeoutMillis: 30000,
});


const sequelize = new Sequelize("futsalhub", process.env.DB_USER as string, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: "postgres",
  pool: {
    max: 10,
    min: 2,
    idle: 20000,
    acquire: 30000
  }
});
export { sequelize,db };