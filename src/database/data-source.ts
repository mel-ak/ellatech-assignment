
import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import { User } from 'src/users/entities/user.entity';
import { Product } from 'src/products/entities/product.entity';
import { Transaction } from 'src/transactions/entities/transaction.entity';

dotenv.config();

export default new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432", 10),
    username: process.env.DB_USERNAME || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_NAME || "ellatech",

    entities: [User, Product, Transaction],
    migrations: ["src/database/migrations/*.ts"],
    subscribers: ["src/database/subscribers/*.ts"],

    synchronize: false,
    logging: process.env.NODE_ENV !== "production",
    migrationsRun: false, // Set to true for auto-run on app start
    migrationsTransactionMode: "each",
});