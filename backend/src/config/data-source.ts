import "reflect-metadata";
import { DataSource } from "typeorm";
import { Store } from "../entities/Store";
import * as dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
    type: "mysql",
    host: process.env.DB_HOST || "mainline.proxy.rlwy.net",
    port: parseInt(process.env.DB_PORT || "57032"),
    username: process.env.DB_USER || "root",
    password: process.env.DB_PASS,
    database: process.env.DB_NAME || "railway",
    synchronize: true,
    logging: false,
    entities: [Store],
    subscribers: [],
    migrations: [],
});
