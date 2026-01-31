/**
 * The Solar Wind Application Script with Express Server Configuration and Route Registry
 *
 * Sets up EJS view engine, static assets, middleware, and routes.
 *
 * Copyright © Vladislav Kazantsev
 * All rights reserved.
 * This code is the intellectual property of Vladislav Kazantsev.
 * You are welcome to clone the related repository and use the code for exploratory purposes.
 * However, unauthorized reproduction, modification, or redistribution of this code (including cloning of related repository or altering it for activities beyond exploratory use) is strictly prohibited.
 * Code snippets may be shared only when the original author is explicitly credited and a direct link to the original source of the code is provided alongside the code snippet.
 * Sharing the link to the file is permitted, except when directed toward retrieval purposes.
 * Any form of interaction with this file is strictly prohibited when facilitated by the code, except when such interaction is for discussion or exchange purposes with others.
 * This copyright notice applies globally.
 * For inquiries about collaboration, usage outside exploratory purposes, or permissions, please contact: hypervisor7@pm.me
 */

import express from "express";
import path from "path";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import dotenv from "dotenv";
import webRoutes from "./routes/web.js";
import { fileURLToPath } from "url";
import expressLayouts from 'express-ejs-layouts';

dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(expressLayouts);
app.set('layout', 'layouts/base');

// Security & performance middleware
app.use(helmet());
app.use(compression());
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

// View engine & static
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public"), { maxAge: "1d" }));

// Basic middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Routes
app.use("/", webRoutes);

// 404
app.use((req, res) =>
  res.status(404).render("404.ejs", { title: "Not found" })
);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("404", { title: "Server error" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
